import { launchReadinessPanel } from './launch-readiness.js';
import { sentinelPanel } from './sentinel.js';
import { securityPatrolPanel } from './security-patrol.js';
import { jobsPanel } from './jobs.js';
import { workersPanel } from './heartbeat.js';
/**
 * PIKK Master Mind phase 1: GET /admin/ops/summary (owner-only via ops.view).
 * Strictly read-only: SELECTs only, no writes. Returns counts/status only, no PII
 * (no emails, names, handles, user ids, IPs or audit meta). Never reports "healthy" without a live check.
 */
const VERSION = 'mastermind-phase1';

function panel(status, source, freshnessLimitSec, detail, checkedAt = new Date().toISOString()) {
  return { status, checkedAt, source, freshnessLimitSec, detail };
}
const unknown = (source, reason) => panel('unknown', source, null, { reason }, null);

async function count(env, sql, ...args) {
  const r = await env.DB.prepare(sql).bind(...args).first();
  return r ? Number(r.n) : 0;
}

async function safe(fn, source, freshness) {
  try { return await fn(); } catch { return panel('down', source, freshness, { reason: 'query failed' }); }
}

const VAULT_SOURCE = 'GET /vault/health (in-process, PIKK Vault)';
const VAULT_FRESHNESS_SEC = 300;
const VAULT_STATES = ['pending_upload', 'uploaded', 'processing', 'ready', 'rejected', 'failed', 'deleted'];
const vaultUnavailable = (why) => panel('unknown', VAULT_SOURCE, VAULT_FRESHNESS_SEC, { reason: `Vault health isn't available (${why}).` }, null);

/** Maps a /vault/health JSON body to a panel. Passes through counts only; last_error keeps only
 *  state + at (media_id and message text are dropped as possible PII). */
export function mapVaultHealth(h, now = Date.now()) {
  if (!h || typeof h !== 'object' || !['ok', 'degraded'].includes(h.status)) return vaultUnavailable('unrecognized response');
  const counts = {};
  for (const k of VAULT_STATES) counts[k] = Number.isFinite(Number(h.counts_by_state?.[k])) ? Number(h.counts_by_state[k]) : 0;
  const le = h.last_error && typeof h.last_error === 'object'
    ? { state: VAULT_STATES.includes(h.last_error.state) ? h.last_error.state : 'unknown', at: typeof h.last_error.at === 'string' ? h.last_error.at : null }
    : null;
  const checkedAt = typeof h.checked_at === 'string' && !Number.isNaN(Date.parse(h.checked_at)) ? h.checked_at : null;
  let status = h.status === 'ok' ? 'healthy' : 'degraded';
  if (h.storage?.reachable === false) status = 'down';
  if (!checkedAt || (now - Date.parse(checkedAt)) / 1000 > VAULT_FRESHNESS_SEC) status = 'stale';
  return panel(status, VAULT_SOURCE, VAULT_FRESHNESS_SEC, {
    version: typeof h.version === 'string' ? h.version : null,
    storageConfigured: h.storage?.configured === true,
    storageReachable: h.storage?.reachable === true,
    countsByState: counts,
    lastError: le,
    cleanupPending: Number.isFinite(h.cleanup?.r2_pending) ? h.cleanup.r2_pending : null,
    quarantinedCount: Number.isFinite(h.cleanup?.quarantined_count) ? h.cleanup.quarantined_count : null,
  }, checkedAt);
}

/** vaultHealth: optional async () => Response, an in-process call into PIKK Vault's handler
 *  (never an external fetch with credentials). Absent, 404, non-2xx or throw => unknown. */
export async function vaultPanel(vaultHealth, now = Date.now()) {
  if (typeof vaultHealth !== 'function') return vaultUnavailable('/vault/health route/module not present in this build');
  try {
    const res = await vaultHealth();
    if (!res) return vaultUnavailable('route not found');
    if (res.status === 404) return vaultUnavailable('404 from /vault/health');
    if (!res.ok) return vaultUnavailable(`HTTP ${res.status} from /vault/health`);
    return mapVaultHealth(await res.json(), now);
  } catch { return vaultUnavailable('/vault/health threw'); }
}

const BACKUP_SOURCE = 'Vault backup health (in-process)';
const backupUnavailable = (reason) => unknown(BACKUP_SOURCE, reason);
const numeric = n => typeof n === 'number' && Number.isFinite(n) && n >= 0 ? n : null;
const validDate = s => typeof s === 'string' && !Number.isNaN(Date.parse(s)) ? s : null;
export function mapBackupHealth(h, now = Date.now()) {
  const b = h?.backup;
  if (!b || typeof b.configured !== 'boolean' || typeof b.reachable !== 'boolean') return backupUnavailable('Backup health is not available.');
  const checkedAt = validDate(h.checked_at);
  const successAt = validDate(b.last_success_at);
  const lastRunState = ['running','succeeded','failed','partial','skipped'].includes(b.last_run?.state) ? b.last_run.state : null;
  const targetHours = numeric(b.rpo_hours_target);
  const pending = numeric(b.objects_pending_backup);
  const status = !checkedAt || now - Date.parse(checkedAt) > 300000 ? 'stale'
    : (!b.configured || !b.reachable) ? 'down'
    : !successAt || targetHours === null ? 'unknown'
    : b.stale === true || now - Date.parse(successAt) > targetHours * 3600000 ? 'stale'
    : pending === null || pending > 0 || lastRunState !== 'succeeded' ? 'degraded' : 'healthy';
  return panel(status, BACKUP_SOURCE, 300, {
    configured: b.configured, reachable: b.reachable, lastSuccessAt: successAt,
    lastRunState, objectsPendingBackup: pending, rpoHoursTarget: targetHours,
    note: 'Backup status is a live probe and run history, not a verified disaster-recovery restore.',
  }, checkedAt);
}
async function vaultAndBackupPanels(vaultHealth) {
  if (typeof vaultHealth !== 'function') return { vault: vaultUnavailable('handler not configured'), backups: backupUnavailable('Vault handler not configured') };
  try {
    const res = await vaultHealth();
    if (!res?.ok) return { vault: vaultUnavailable('health request failed'), backups: backupUnavailable('Vault health request failed') };
    const health = await res.json();
    return { vault: mapVaultHealth(health), backups: mapBackupHealth(health) };
  } catch { return { vault: vaultUnavailable('health probe failed'), backups: backupUnavailable('Vault health probe failed') }; }
}

export async function opsSummary(env, { vaultHealth } = {}) {
  const panels = {};
  panels.api = panel('healthy', 'pikk-api (self: this request was served)', 60, { version: VERSION });

  panels.database = await safe(async () => {
    const t0 = Date.now();
    const r = await env.DB.prepare('SELECT 1 AS ok').first();
    if (!r || r.ok !== 1) return panel('down', 'D1 SELECT 1', 60, { reason: 'unexpected result' });
    return panel('healthy', 'D1 SELECT 1', 60, { latencyMs: Date.now() - t0 });
  }, 'D1 SELECT 1', 60);

  panels.shield = await safe(async () => panel('healthy', 'D1 reports/appeals/takedowns', 300, {
    openReports: await count(env, `SELECT COUNT(*) AS n FROM reports WHERE status = 'open'`),
    pendingAppeals: await count(env, `SELECT COUNT(*) AS n FROM appeals WHERE status = 'pending'`),
    openTakedowns: await count(env, `SELECT COUNT(*) AS n FROM takedowns WHERE status = 'received'`),
    note: 'Queue counts are live; automated enforcement is not verified.',
  }), 'D1 reports/appeals/takedowns', 300);

  panels.support = await safe(async () => panel('healthy', 'D1 tickets', 300, {
    openTickets: await count(env, `SELECT COUNT(*) AS n FROM tickets WHERE status = 'open'`),
    pendingUserTickets: await count(env, `SELECT COUNT(*) AS n FROM tickets WHERE status = 'pending_user'`),
    aiSupportBot: 'absent',
  }), 'D1 tickets', 300);

  panels.audit = await safe(async () => {
    const r = await env.DB.prepare(`SELECT action, created_at FROM audit_log ORDER BY created_at DESC LIMIT 20`).all();
    return panel('healthy', 'D1 audit_log (read-only)', 300, {
      total: await count(env, `SELECT COUNT(*) AS n FROM audit_log`),
      last24h: await count(env, `SELECT COUNT(*) AS n FROM audit_log WHERE created_at >= ?`, new Date(Date.now() - 864e5).toISOString()),
      recent: r.results.map(e => ({ action: e.action, at: e.created_at })),
    });
  }, 'D1 audit_log (read-only)', 300);

  panels.ledger = panel('demo', 'stub', null, { reason: 'Stripe is stubbed (webhook returns 503 without a secret); no real revenue is reported.' });
  const storagePanels = await vaultAndBackupPanels(vaultHealth);
  panels.vault = storagePanels.vault;
  panels.jobs = await safe(() => jobsPanel(env), 'D1 jobs (read-only)', 1800);
  panels.workers = await safe(() => workersPanel(env), 'D1 worker_heartbeats', 600);
  panels.sentinel = sentinelPanel();
  panels.securityPatrol = await safe(() => securityPatrolPanel(env), 'PIKK Engine scheduled aggregate security check', 600);
  panels['Launch readiness'] = await safe(() => launchReadinessPanel(env,panels.securityPatrol), 'Read-only configuration and schema checks', 300);
  panels.live = unknown('none', 'No server-side live/stream source yet.');
  panels.broadcast = unknown('none', 'Restream/broadcast is a client prototype; no server source.');
  panels.costs = unknown('none', 'No billing/usage source connected.');
  panels.backups = storagePanels.backups;

  return { generatedAt: new Date().toISOString(), readOnly: true, panels };
}
