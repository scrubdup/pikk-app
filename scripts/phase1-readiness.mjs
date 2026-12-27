// Public, unauthenticated Phase 1 preflight; no accounts, uploads, or changes.
// Does not substitute for owner-authorized provider / two-account acceptance.
import { pathToFileURL } from 'node:url';

const REQUIRED = ['email_delivery', 'media_storage', 'media_backup', 'vault_signing'];
const OPTIONAL = ['payments_webhook', 'membership_billing'];
const PROTECTED = ['/auth/me', '/admin/ops/summary', '/vault/health', '/admin/audit', '/admin/agents', '/messages/conversations'];
const DENIED_ORIGIN = 'https://pikk-preflight.invalid';

function httpsOrigin(value) {
  const u = new URL(value);
  if (u.protocol !== 'https:' || u.username || u.password || u.pathname !== '/' || u.search || u.hash) {
    throw new Error('Use an explicit HTTPS origin without credentials, path, query or fragment.');
  }
  return u.origin;
}

export async function runPhase1({ api, app, fetcher = fetch, timeoutMs = 10000 }) {
  const base = httpsOrigin(api);
  const origin = httpsOrigin(app);
  if (origin === DENIED_ORIGIN) throw new Error('App origin cannot be the reserved negative-test origin.');
  const checks = [];
  const add = (name, status) => checks.push({ name, status });
  async function request(path, method = 'GET', source = origin) {
    return fetcher(new URL(path, base), {
      method, redirect: 'error', credentials: 'omit',
      signal: AbortSignal.timeout(timeoutMs),
      headers: { Accept: 'application/json', Origin: source, ...(method === 'OPTIONS' ? {
        'Access-Control-Request-Method': 'GET'
      } : {}) }
    });
  }
  async function inspect(name, fn) {
    try { add(name, (await fn()) ? 'pass' : 'fail'); }
    catch { add(name, 'fail'); } // Never print responses, exception strings, credentials or tokens.
  }
  let health;
  await inspect('Worker identity and database/auth capability', async () => {
    const res = await request('/health');
    if (res.status !== 200 || !/application\/json/i.test(res.headers.get('content-type') || '')) return false;
    const body = await res.json();
    if (body?.ok !== true || body?.service !== 'pikk-api' || body?.capabilities?.database !== true || body?.capabilities?.auth !== true) return false;
    health = body;
    return true;
  });
  for (const key of [...REQUIRED, ...OPTIONAL]) {
    const status = health?.activation_readiness?.[key]?.configured;
    add(key + ' configuration', status === true ? 'configured' : status === false ? (REQUIRED.includes(key) ? 'blocked' : 'deferred') : 'unknown');
  }
  for (const path of PROTECTED) {
    await inspect('Guest denied: ' + path, async () => {
      const res = await request(path);
      if (res.status !== 401 || !/application\/json/i.test(res.headers.get('content-type') || '')) return false;
      const body = await res.json();
      return body?.error?.code === 'unauthenticated' && /(?:^|,)\s*no-store(?:,|$)/i.test(res.headers.get('cache-control') || '');
    });
  }
  await inspect('Approved app origin and credentialed CORS', async () => {
    const res = await request('/health', 'OPTIONS');
    return res.status === 204 && res.headers.get('access-control-allow-origin') === origin &&
      res.headers.get('access-control-allow-credentials') === 'true';
  });
  await inspect('Unapproved origin denied by CORS', async () => {
    const res = await request('/health', 'OPTIONS', DENIED_ORIGIN);
    return res.status === 403 && !res.headers.has('access-control-allow-origin') &&
      !res.headers.has('access-control-allow-credentials');
  });
  const failed = checks.some(c => c.status === 'fail' || c.status === 'unknown');
  const blocked = checks.some(c => c.status === 'blocked');
  return { observedAt: new Date().toISOString(), checks,
    result: failed ? 'failed_or_unverified' : blocked ? 'configuration_blocked' : 'public_preflight_passed',
    launchVerified: false,
    stillRequired: ['real two-account signup/login/logout', 'email delivery and password recovery', 'owner and non-owner authorization', 'Vault signed upload/playback and backup restore', 'owner emergency controls and patrol execution']
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const report = await runPhase1({ api: process.env.PIKK_API_URL, app: process.env.PIKK_APP_ORIGIN });
    console.log(JSON.stringify(report, null, 2));
    process.exitCode = report.result === 'public_preflight_passed' ? 0 : report.result === 'configuration_blocked' ? 2 : 1;
  } catch {
    console.error('Set PIKK_API_URL and PIKK_APP_ORIGIN to explicit HTTPS origins. No credentials or paths.');
    process.exitCode = 64;
  }
}
