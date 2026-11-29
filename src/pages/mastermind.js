import { esc, shellPage } from '../ui.js';
import { asset } from '../asset.js';
import { apiBase, loadOpsSummary, displayStatus, PANEL_LABELS } from '../mastermind.js';

const MESSAGES = {
  loading: ['Checking…', 'Contacting the PIKK API.'],
  not_connected: ['Not connected', 'The PIKK API is not connected to this build yet, so there is no live data to show. Nothing on this screen is simulated.'],
  unauthenticated: ['Not signed in', 'Sign in with the PIKK owner account to view Master Mind.'],
  forbidden: ['Not authorized', 'Master Mind is owner-only. The server refused this account.'],
  error: ['Unavailable', 'The PIKK API returned an error. No data is shown rather than guessing.'],
};

function stateCard(state) {
  const [title, body] = MESSAGES[state] || MESSAGES.error;
  return `<article class="card mastermind-state" data-mastermind-state="${esc(state)}"><strong>${esc(title)}</strong><p class="muted">${esc(body)}</p></article>`;
}

function detailRows(detail) {
  if (!detail || typeof detail !== 'object') return '';
  const workers = Array.isArray(detail.workers) ? detail.workers.map(w =>
    `<li><span class="muted">${esc(w.worker)}</span> <strong>${esc(w.status)}</strong> <span class="muted">${esc(w.lastBeatAt ? `last beat ${w.ageSec}s ago` : 'no heartbeat recorded')}</span></li>`).join('') : '';
  const failures = Array.isArray(detail.recentFailures) ? detail.recentFailures.map(f =>
    `<li><span class="muted">${esc(f.kind)}</span> <strong>${esc(f.state)}</strong> <span class="muted">attempts ${esc(f.attempts)} · ${esc(f.error_code || '')} · ${esc(f.at)}</span></li>`).join('') : '';
  return workers + failures + Object.entries(detail).filter(([k]) => k !== 'recent' && k !== 'workers' && k !== 'recentFailures').map(([k, v]) =>
    `<li><span class="muted">${esc(k)}</span> <strong>${esc(typeof v === 'object' ? JSON.stringify(v) : v)}</strong></li>`).join('');
}

export function renderPanels(summary, now = Date.now()) {
  return Object.entries(summary.panels).map(([name, p]) => {
    const st = displayStatus(p, now);
    return `<article class="card mastermind-panel" data-panel="${esc(name)}">
      <div class="row wrap"><strong>${esc(PANEL_LABELS[name] || name)}</strong><span class="chip mastermind-status-${esc(st)}">${esc(st)}</span></div>
      <p class="muted">Source: ${esc(p?.source || 'none')} · Checked: ${esc(p?.checkedAt ? new Date(p.checkedAt).toLocaleString() : 'never')}</p>
      <ul class="mastermind-detail">${detailRows(p?.detail)}</ul>
    </article>`;
  }).join('');
}

export function renderMastermind() {
  return shellPage('PIKK Master Mind', `
    <div class="mastermind">
      <header class="row wrap mastermind-head"><img src="${esc(asset('brand/pikk-logo-official.png'))}" alt="PIKK" width="40" height="40" loading="eager"/>
        <p class="muted">Owner-only operations view.</p></header>
      <a href="#/owner-emergency">Owner emergency controls and alerts</a>
      <div id="mastermindAgents"></div>
      <div id="mastermindBody">${stateCard('loading')}</div>
    </div>`);
}

export async function bindMastermind(root = document) {
  const el = root.querySelector('#mastermindBody');
  if (!el) return;
  const r = await loadOpsSummary(apiBase(import.meta.env || {}));
  el.innerHTML = r.state === 'ok' ? renderPanels(r.summary) : stateCard(r.state);
  const controls = root.querySelector('#mastermindAgents');
  if (r.state !== 'ok' || !controls) return;
  try {
    const { agents } = await ownerRequest('/admin/ops/agents');
    controls.innerHTML = `<div class="card"><h3>Agents</h3>${agentButtons(agents)}<p role="status"></p></div>`;
    bindDisable(controls, '/admin/ops/agents', () => bindMastermind(root));
  } catch (error) {
    controls.textContent = error.message;
  }
}

async function ownerRequest(path, method = 'GET') {
  const base = apiBase(import.meta.env || {});
  if (!base) throw new Error('PIKK API unavailable');
  const response = await fetch(base + path, { method, credentials: 'include' });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error?.message || 'Control unavailable');
  return result;
}

function agentButtons(agents) {
  return agents.map(agent => `<p><button type="button" class="btn danger" data-disable-agent="${esc(agent.id)}" ${agent.disabled_at ? 'disabled' : ''}>${agent.disabled_at ? 'Disabled' : 'Disable'} ${esc(agent.id)}</button></p>`).join('');
}

function bindDisable(host, endpoint, reload) {
  host.querySelectorAll('[data-disable-agent]').forEach(button => button.addEventListener('click', async () => {
    const id = button.dataset.disableAgent;
    if (!globalThis.confirm('Disable ' + id + '?')) return;
    button.disabled = true;
    try {
      await ownerRequest(endpoint + '/' + encodeURIComponent(id) + '/disable', 'POST');
      await reload();
    } catch (error) {
      host.querySelector('[role=status]').textContent = error.message;
      button.disabled = false;
    }
  }));
}

export function renderEmergency() {
  return shellPage('Owner emergency controls', '<div class="card" id="ownerEmergency"><p role="status">Checking owner access…</p></div>');
}

export async function bindEmergency(root = document) {
  const host = root.querySelector('#ownerEmergency');
  if (!host) return;
  try {
    const { alerts, agents } = await ownerRequest('/owner/emergency/alerts');
    host.innerHTML = agentButtons(agents) + `<h3>Owner alerts</h3><ul>${alerts.map(alert =>
      `<li>${esc(alert.agent_id)} disabled · ${esc(new Date(alert.created_at).toLocaleString())}</li>`
    ).join('')}</ul><p role="status"></p>`;
    bindDisable(host, '/owner/emergency/agents', () => bindEmergency(root));
  } catch (error) {
    host.querySelector('[role=status]').textContent = error.message;
  }
}
