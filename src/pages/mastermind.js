import { bindLivePlan, renderLivePlan } from './live-plan.js';
import { esc, shellPage } from '../ui.js';
import { asset } from '../asset.js';
import { currentAuthGeneration, isAuthGenerationCurrent } from '../auth/readiness.js';
import { updateRouteIdentity } from '../page-announcement.js';
import { apiBase, loadOpsSummary, displayStatus, PANEL_LABELS } from '../mastermind.js';
import { getPikkApiBase } from '../api/auth-client.js';

import {bindAgentControls} from './mastermind-agent-controls.js';

const MESSAGES = {
  loading: ['Checking access…', 'Contacting the PIKK account service.'],
  not_connected: ['Not connected', 'The PIKK API is not connected to this build yet, so there is no live data to show. Nothing on this screen is simulated.'],
  unauthenticated: ['Not signed in', 'Sign in to your PIKK account to continue.'],
  forbidden: ['Not authorized', 'This account does not have access to the requested page.'],
  error: ['Unavailable', 'The PIKK API returned an error. No data is shown rather than guessing.'],
};

function stateCard(state) {
  const [title, body] = MESSAGES[state] || MESSAGES.error;
  const action = state === 'unauthenticated' ? '<a class="btn primary" href="#/sign-in">Sign in</a>' : state === 'forbidden' ? '<a class="btn ghost" href="#/profile">Back to Profile</a>' : '';
  return `<article class="card mastermind-state" data-mastermind-state="${esc(state)}"><strong>${esc(title)}</strong><p class="muted">${esc(body)}</p>${action}</article>`;
}

function detailRows(detail) {
  if (!detail || typeof detail !== 'object') return '';
  const workers = Array.isArray(detail.workers) ? detail.workers.map(w =>
    `<li><span class="muted">${esc(w.worker)}</span> <strong>${esc(w.status)}</strong> <span class="muted">${esc(w.lastBeatAt ? `last beat ${w.ageSec}s ago` : 'no heartbeat recorded')}</span></li>`).join('') : '';
  const failures = Array.isArray(detail.recentFailures) ? detail.recentFailures.map(f =>
    `<li><span class="muted">${esc(f.kind)}</span> <strong>${esc(f.state)}</strong> <span class="muted">attempts ${esc(f.attempts)} · ${esc(f.error_code || '')} · ${esc(f.at)}</span></li>`).join('') : '';
  const alertLabels={failedLogins:'Failed login spike',signups:'Signup spike',urgentReports:'Urgent safety reports'};
  const recentAlerts=Array.isArray(detail.recentAlerts)?detail.recentAlerts.slice(0,20):null;
  const alerts=recentAlerts===null?'':recentAlerts.length===0
    ? '<li><strong>Recent patrol alerts</strong> · None in the returned 24-hour history.</li>'
    : '<li><strong>Recent patrol alerts · up to 20 in 24 hours</strong></li>'+recentAlerts.map(a=>
      `<li><span class="muted">${esc(a?.checkedAt?new Date(a.checkedAt).toLocaleString():'Unknown time')}</span> <strong>${esc((Array.isArray(a?.signals)?a.signals:[]).filter(k=>Object.hasOwn(alertLabels,k)).map(k=>alertLabels[k]+' ('+String(a?.counts?.[k]??'—')+')').join(' · ')||'Signal unavailable')}</strong></li>`).join('');
  const guardian=detail.guardian;
  const guidance=guardian?.mode==='advisory-only' ? `<li><strong>PIKK Guardian · read-only triage</strong> · ${esc(guardian.status)}<ul>${(Array.isArray(guardian.recommendations)?guardian.recommendations:[]).slice(0,8).map(v=>`<li>${esc(v)}</li>`).join('')}<li>Recommended team: ${esc((Array.isArray(guardian.recommendedRoles)?guardian.recommendedRoles:[]).slice(0,8).join(', ')||'No escalation recommended')}</li>${(Array.isArray(guardian.patrolReports)?guardian.patrolReports:[]).slice(0,10).map(r=>`<li><strong>${esc(r.role)}</strong> · ${esc(r.status)} · ${esc((Array.isArray(r.signals)?r.signals:[]).join(', ')||'No signals')}</li>`).join('')}<li>Reserve workers recommended: ${esc(guardian.reserveSlotsRecommended??0)} · recommendations only</li><li>No automatic response, outside notification or confirmed breach is implied.</li></ul></li>` : '';
  return workers + failures + alerts + guidance + Object.entries(detail).filter(([k]) => k !== 'recent' && k !== 'workers' && k !== 'recentFailures' && k !== 'recentAlerts' && k !== 'guardian').map(([k, v]) =>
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

const plannedTeam = [
 ['PIKK Guardian','Read-only incident triage is deployed; assignment and automatic containment remain planned'],
 ['Guardian patrol agents','Network, account, media, data and dependency signals; report to Guardian'],
 ['PIKK Breach Alert','Owner incident notifications; external delivery requires configured provider'],
 ['PIKK Supervisor','Registered disabled identity; work assignment and acceptance evidence planned'],
 ['PIKK Broadcast Connector','Authorized livestream destination connections and reconnect'],
 ['PIKK Camera & Media','Camera permission, uploads, media validation and effects'],
 ['PIKK News Desk','Source-verified news ingestion, deduplication and correction'],
 ['PIKK Topic Scouts','Money, culture, sports, fashion, tech, recipes, fitness and vehicle topic discovery']
];
function renderPlannedTeam(){return '<section class="card"><h2>Security response and service team · mixed readiness</h2><p>Guardian may recommend additional isolated workers within an owner-approved limit. No autonomous credential issuance, network retaliation or production code deployment. Sentinel and the current patrol remain independent.</p><ul>'+plannedTeam.map(([name,job])=>'<li><strong>'+esc(name)+'</strong> · '+esc(job)+'</li>').join('')+'</ul></section>';}
export function renderMastermind() {
  // A private route must not render its title, panel names or controls before the
  // server has accepted the owner session. A guest sees only neutral account access.
  return shellPage('Account access', '<div class="mastermind" id="mastermindBody">'+stateCard('loading')+'</div>');
}

export async function bindMastermind(root = document) {
  const el = root.querySelector('#mastermindBody');
  if (!el) return;
  const base=apiBase({ VITE_PIKK_API_BASE: getPikkApiBase() });
  const generation = currentAuthGeneration();
  const r = await loadOpsSummary(base);
  if (el.isConnected === false || !isAuthGenerationCurrent(generation)) return;
  if (r.state !== 'ok') {
    el.innerHTML = stateCard(r.state);
    return;
  }
  const heading = el.closest('.page')?.querySelector('h1');
  if (heading) {
    heading.textContent = 'PIKK Master Mind ';
    heading.insertAdjacentHTML('beforeend', '<span class="badge-phase">OWNER ONLY</span>');
  }
  el.innerHTML = `<header class="row wrap mastermind-head"><img src="${esc(asset('brand/pikk-logo-official.png'))}" alt="PIKK" width="40" height="40" loading="eager"/>
    <p class="muted">Owner-only operations view. Monitoring is read-only; agent emergency controls are separate and available only when authorized by the server.</p></header>`
    +renderPanels(r.summary)+renderPlannedTeam()+renderLivePlan()+'<div id="mastermindAgentControls"></div>';
  const doc = el.ownerDocument;
  updateRouteIdentity({path:'/mastermind'}, el.closest('.page'), doc.getElementById('pikkRouteAnnouncer'), doc);
  bindLivePlan(el);
  if(r.state==='ok') await bindAgentControls(el.querySelector('#mastermindAgentControls'),base);
}
