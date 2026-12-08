import {esc,shellPage} from '../ui.js';
import {apiBase} from '../mastermind.js';
import {currentAuthGeneration,isAuthGenerationCurrent,onLiveAuthChange} from '../auth/readiness.js';
import {loadPolls,changePoll,normalizePoll} from '../api/polls-client.js';
import {safetyApi,REPORT_CATEGORIES} from '../api/safety-client.js';
const messages={loading:'Checking poll availability…',inactive:'Persistent polls are not activated. The production schema and feature flag are pending approval.',unauthenticated:'Sign in to view PIKK polls.',forbidden:'This account cannot access the poll service.',error:'Poll service could not be verified.',not_connected:'Poll service is not connected.'};
export function renderPollCards(s){
 if(s.state!=='ok')return `<p role="status">${esc(messages[s.state]||messages.error)}</p>${s.state==='unauthenticated'?'<a href="#/profile" class="btn ghost">Sign in</a>':''}<button type="button" class="btn ghost" data-poll-action="refresh">Refresh status</button>`;
 const form=`<form id="pikkPollCreate"><h3>Create a poll</h3><div class="field"><label for="pollQuestion">Question</label><textarea id="pollQuestion" name="question" maxlength="500" required></textarea></div>
 ${Array.from({length:6},(_,i)=>`<div class="field"><label for="pollOption${i}">Option ${i+1}${i>1?' (optional)':''}</label><input id="pollOption${i}" name="option" maxlength="120" ${i<2?'required':''}></div>`).join('')}
 <button type="submit" class="btn primary">Publish poll</button></form>`;
 return `<p class="muted">One vote per verified account. Votes cannot be changed. Results are aggregate only, with no prizes or payments.</p><button type="button" class="btn ghost" data-poll-action="refresh">Refresh results</button>${form}<h3>Community polls</h3>${s.polls.length?s.polls.map(p=>{
 const total=p.options.reduce((n,o)=>n+o.votes,0);
 return `<article class="card" data-poll-id="${esc(p.id)}"><strong>${esc(p.question)}</strong><p class="muted">@${esc(p.author)} · ${p.closed_at?'Closed':'Open'} · ${total} votes</p>
 ${p.options.map(o=>`<div class="row wrap"><span>${esc(o.label)} · ${o.votes} (${total?Math.round(o.votes*100/total):0}%)</span>${p.closed_at===null&&p.voted_option===null?`<button class="btn ghost" type="button" data-poll-action="vote" data-option="${o.id}">Vote</button>`:p.voted_option===o.id?'<span class="chip">Your vote</span>':''}</div>`).join('')}
 ${p.owned&&p.closed_at===null?'<button class="btn ghost" type="button" data-poll-action="close">Close poll</button>':''}
 <button class="btn ghost" type="button" data-poll-action="report">Report</button>
 <form class="pikk-poll-report" hidden><label>Reason<select name="category">${REPORT_CATEGORIES.map(c=>`<option value="${esc(c)}">${esc(c.replaceAll('_',' '))}</option>`).join('')}</select></label><button type="submit" class="btn ghost">Submit report</button></form>
 </article>`;
 }).join(''):'<p>No polls are available yet.</p>'}`;
}
export function renderPolls(){return shellPage('PIKK Polls',`<section class="card"><p class="kicker">PIKK CONNECT · COMMUNITY VOTES</p><h2>Ask PIKK</h2><p>Post a question and vote on community polls. Server status determines availability.</p><div id="pikkPollPanel">${renderPollCards({state:'loading'})}</div><a class="btn ghost" href="#/topics">Topic discussions</a></section>`);}
export function bindPolls(root,opts={}){
 const panel=root.querySelector('#pikkPollPanel');if(!panel)return;
 const base=opts.base||apiBase(import.meta.env||{}),fetchImpl=opts.fetchImpl||globalThis.fetch,confirmAction=opts.confirmAction||((m)=>window.confirm(m)),authGen=currentAuthGeneration();
 let s={state:'loading'},busy=false;
 const alive=()=>panel.isConnected&&isAuthGenerationCurrent(authGen);
 const render=()=>{if(alive())panel.innerHTML=renderPollCards(s);};
 const status=m=>{if(alive()){const p=document.createElement('p');p.setAttribute('role','status');p.textContent=m;panel.append(p);}};
 async function refresh(){const r=await loadPolls(base,fetchImpl);if(alive()){s=r;render();}}
 const off=onLiveAuthChange(()=>{if(panel.isConnected&&!alive()){panel.innerHTML='<p>Account changed. Reopen Polls.</p>';}});
 const observer=new MutationObserver(()=>{if(!panel.isConnected){off();observer.disconnect();}});observer.observe(panel.ownerDocument.body,{childList:true,subtree:true});
 panel.addEventListener('click',async e=>{
  const b=e.target.closest('[data-poll-action]');if(!b||!alive()||busy)return;
  const action=b.dataset.pollAction,card=b.closest('[data-poll-id]'),id=card?.dataset.pollId;
  if(action==='report'){card.querySelector('.pikk-poll-report').hidden=!card.querySelector('.pikk-poll-report').hidden;return;}
  busy=true;try{
   if(action==='refresh'){await refresh();return;}
   if(s.state!=='ok'||!s.polls.some(p=>p.id===id))return;
   if(action==='vote'&&!confirmAction('Record this vote? It cannot be changed.'))return;
   if(action==='close'&&!confirmAction('Close this poll? It will accept no new votes.'))return;
   if(!alive())return;
   const r=await changePoll(base,action,{id,option_id:Number(b.dataset.option)},fetchImpl);
   await refresh();status(r.state==='ok'?'Confirmed by the server.':'Action not confirmed; verify refreshed status.');
  }finally{busy=false;}
 });
 panel.addEventListener('submit',async e=>{
  const f=e.target;if(!f.matches('#pikkPollCreate,.pikk-poll-report'))return;e.preventDefault();if(!alive()||busy||s.state!=='ok')return;
  busy=true;try{
   const data=new FormData(f);
   if(f.id==='pikkPollCreate'){
    const p=normalizePoll(data.get('question'),data.getAll('option'));
    const r=await changePoll(base,'create',p,fetchImpl);if(r.state==='ok'){await refresh();status('Poll published by server.');}else status('Poll was not confirmed. Sign in and verify your account.');
   }else{
    await (opts.safety||safetyApi).report({targetType:'post',targetId:f.closest('[data-poll-id]').dataset.pollId,category:data.get('category')});
    if(alive()){f.hidden=true;status('Report submitted.');}
   }
  }catch(err){status(err?.message||'Request failed.');}finally{busy=false;}
 });
 void refresh();
}
