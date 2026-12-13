import {esc} from '../ui.js';
import {AGENT_LABELS,loadAgentSnapshot,stopAgentWork} from '../agent-controls.js';
const states={
  loading:'Checking agent security…',
  inactive:'Agent security is not activated. No agent controls are available until production schema and activation have been approved.',
  unauthenticated:'Sign in with the owner account to view agent security.',
  forbidden:'Owner permission and verified email are required.',
  not_connected:'Agent security is not connected. No information or controls are available.',
  error:'Agent security status could not be verified. No controls are available.'
};
const supervisorAreas = {
  'master-mind': 'Owner dashboard and agent coordination',
  'pikk-supervisor': 'Discovery, daily publishers, and communities',
  broadcast: 'Live rooms, external broadcasts, voice, and battles',
  vault: 'Camera media, uploads, playback, and backups',
  shield: 'Spam, abuse, and security alerts',
  'ai-support': 'Help, ticket guidance, and staff escalation',
  payments: 'Gifts, paid rooms, purchases, and payouts',
  revenue: 'Usage, earnings, and streaming cost reports',
  engine: 'Backend health and recovery',
  'trust-safety': 'Moderation, account safety, and rights intake',
  'bug-fix': 'Regression reports and test fixes',
};
const stamp=(v)=>v?new Date(v).toLocaleString():'—';
const label=(id)=>AGENT_LABELS[id]||'Owner / system';
export function renderAgentControls(s,now=Math.floor(Date.now()/1000)) {
  if(s.state!=='ok')return `<section class="card" aria-label="Agent security"><h2>Agent security &amp; emergency stop</h2><p class="muted" role="status">${esc(states[s.state]||states.error)}</p>${s.state==='loading'?'':'<button type="button" class="btn ghost" data-agent-action="refresh">Refresh status</button>'}</section>`;
  const readOnly=s.readOnly===true;
  const rows=s.agents.map(a=>{
    const valid=a.enabled&&a.expiresAt>now&&!s.killSwitch;
    const status=s.killSwitch?'Emergency stop active':!a.enabled?'Disabled':valid?'Credential issued · execution not verified':'Credential expired';
    return `<li class="card"><strong>${esc(label(a.id))}</strong><p>${esc(supervisorAreas[a.id])}</p><p class="muted">${esc(status)} · ${esc(a.capability)}${a.expiresAt?' · expires '+esc(stamp(a.expiresAt*1000)):''}</p>${!readOnly&&a.enabled&&!s.killSwitch?`<button type="button" class="btn ghost" data-agent-action="disable" data-agent-id="${esc(a.id)}">Pause this supervisor</button>`:''}</li>`;
  }).join('');
  const jobs=s.jobs===null?'<p class="muted">Work history unavailable.</p>':s.jobs.length?`<ul>${s.jobs.map(j=>`<li>${esc(label(j.agent))} · ${esc(j.state)} · ${esc(stamp(j.at))}</li>`).join('')}</ul>`:'<p class="muted">No work records.</p>';
  const audit=s.audit===null?'<p class="muted">Audit history unavailable.</p>':s.audit.length?`<ul>${s.audit.map(e=>`<li>${esc(label(e.agent))} · ${esc(e.action.replaceAll('_',' '))} · ${esc(stamp(e.at))}</li>`).join('')}</ul>`:'<p class="muted">No recorded security events.</p>';
  return `<section class="card" aria-label="Agent security"><h2>Agent security &amp; emergency stop</h2>
    <p class="muted">${readOnly?'Read-only inventory from the production agent-security schema. All execution and credential controls are disabled.':'Test-work controls only. Credential status does not prove an active bot or live 24/7 patrol. Stopping cancels tracked work; it cannot interrupt an already-running external operation.'}</p>
    <p><strong>${s.killSwitch?'Emergency stop is active':'Emergency stop is not active'}</strong></p>
    <div class="row wrap"><button type="button" class="btn ghost" data-agent-action="refresh">Refresh status</button>${!readOnly&&!s.killSwitch?'<button type="button" class="btn primary" data-agent-action="stop-all">Emergency stop all agents</button>':''}</div>
    <ul class="list">${rows}</ul><details><summary>Recent work records</summary>${jobs}</details><details><summary>Recent audited security events</summary>${audit}</details>
    <p class="muted">Pausing one supervisor revokes its credential and cancels its tracked work. Other supervisors and PIKK features keep their existing state.</p></section>`;
}
export async function bindAgentControls(el,base,opts={}) {
  if(!el)return;
  const fetchImpl=opts.fetchImpl||globalThis.fetch;
  const confirmAction=opts.confirmAction||((message)=>window.confirm(message));
  let busy=false,snapshot={state:'loading'};
  const render=()=>{if(el.isConnected!==false)el.innerHTML=renderAgentControls(snapshot);};
  const refresh=async()=>{snapshot=await loadAgentSnapshot(base,fetchImpl);render();};
  render(); await refresh();
  el.addEventListener('click',async event=>{
    const b=event.target.closest?.('button[data-agent-action]');
    if(!b||!el.contains(b)||busy)return;
    const action=b.dataset.agentAction,id=b.dataset.agentId;
    if(action==='refresh'){busy=true;try{await refresh();}finally{busy=false;}return;}
    if(snapshot.state!=='ok'||snapshot.killSwitch||snapshot.readOnly||!['disable','stop-all'].includes(action))return;
    if(action==='disable'&&!snapshot.agents.some(a=>a.id===id&&a.enabled))return;
    const message=action==='stop-all'?'Emergency stop all agents? This revokes their credentials and cancels queued or running test-work records.':'Disable '+label(id)+'? This revokes its credential and cancels queued or running test-work records.';
    if(!confirmAction(message))return;
    busy=true;
    el.querySelectorAll('button').forEach(button=>button.disabled=true);
    try{
      const result=await stopAgentWork(base,action,id,fetchImpl);
      await refresh();
      const p=document.createElement('p');p.setAttribute('role','status');p.className='muted';p.textContent=result.state==='ok'?'Stop request confirmed by server.':'Stop request could not be confirmed. Check refreshed server status before taking further action.';el.appendChild(p);
    }finally{busy=false;}
  });
}
