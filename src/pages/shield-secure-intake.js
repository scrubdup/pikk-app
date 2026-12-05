import {esc} from '../ui.js';
import {getLiveAuthMeUserId} from '../auth/readiness.js';
import {apiBase} from '../mastermind.js';
import {WORK_TYPES,RIGHTS_BASES,normalizeIntake,eligibleEvidence,listIntakes,rightsRequest,mutateIntake} from '../api/rights-intake-client.js';
const messages={loading:'Checking secure intake availability…',inactive:'Secure rights intake is not activated. Local drafts remain device-only; no filing or claims can be submitted.',unauthenticated:'Sign in with a verified PIKK account to use secure intake.',forbidden:'A verified account or reviewer permission is required.',not_connected:'The secure intake server is not connected.',error:'Secure intake could not be verified. Try again later.'};
const labels={submitted:'Submitted for metadata review',needs_evidence:'More evidence requested',rejected:'Rejected',withdrawn:'Withdrawn'};
const options=o=>Object.entries(o).map(([k,v])=>`<option value="${esc(k)}">${esc(v)}</option>`).join('');
const records=(entries,staff=false)=>entries.length?entries.map(r=>`<article class="card" data-rights-id="${esc(r.id)}"><strong>${esc(r.title)}</strong><p class="muted">${esc(r.rights_holder)} · ${esc(WORK_TYPES[r.work_type])} · ${esc(RIGHTS_BASES[r.rights_basis])}</p><p>${esc(labels[r.status])} · Territories: ${esc(r.territories.join(', '))} · Evidence: ${esc(r.evidence_count)} · Third-party material: ${r.third_party_material?'Yes':'No'}</p>${r.review_reason&&!staff?`<p>Reviewer reason: ${esc(r.review_reason)}</p>`:''}${staff?`<form class="pikk-rights-review" data-rights-id="${esc(r.id)}"><div class="field"><label>Review decision<select name="decision" required><option value="needs_evidence">Request more evidence</option><option value="rejected">Reject submission</option></select></label></div><div class="field"><label>Reason<textarea name="reason" minlength="3" maxlength="500" required></textarea></label></div><button type="submit" class="btn ghost">Record review</button></form>`:['submitted','needs_evidence'].includes(r.status)?`<button type="button" class="btn ghost" data-rights-action="withdraw" data-rights-id="${esc(r.id)}">Withdraw submission</button>`:''}<p class="muted">External claims are not authorized.</p></article>`).join(''):'<p class="muted">No records.</p>';
export function renderSecureIntake(s){
 if(s.state!=='ok')return `<section class="card"><h3>Secure rights intake</h3><p role="status" class="muted">${esc(messages[s.state]||messages.error)}</p><button type="button" class="btn ghost" data-rights-action="refresh">Check availability</button></section>`;
 return `<section class="card"><h3>Secure rights intake</h3><p>Metadata review only. This does not register copyrights, verify ownership, or authorize an external claim.</p>
 <div class="row wrap"><button type="button" class="btn ghost" data-rights-action="refresh">Refresh records</button><button type="button" class="btn ghost" data-rights-action="staff">Check reviewer queue</button></div>
 <div id="secureRightsStaff"></div>
 <h4>File a rights declaration</h4>
 ${s.evidence?.length?`<form id="secureRightsForm" autocomplete="off">
 <div class="field"><label for="secureRightsTitle">Work title</label><input id="secureRightsTitle" name="title" maxlength="160" required></div>
 <div class="field"><label for="secureRightsHolder">Rights holder</label><input id="secureRightsHolder" name="rights_holder" maxlength="160" required></div>
 <div class="field"><label for="secureRightsWork">Work type</label><select id="secureRightsWork" name="work_type">${options(WORK_TYPES)}</select></div>
 <div class="field"><label for="secureRightsBasis">Rights basis</label><select id="secureRightsBasis" name="rights_basis">${options(RIGHTS_BASES)}</select></div>
 <div class="field"><label for="secureRightsTerritories">Territories (country codes separated by commas, or WORLDWIDE)</label><input id="secureRightsTerritories" name="territories" maxlength="150" required placeholder="US, CA"></div>
 <div class="field"><label for="secureRightsNotes">Rights details, license limitations and collaborators</label><textarea id="secureRightsNotes" name="rights_notes" minlength="5" maxlength="2000" required></textarea></div>
 <div class="field"><label for="secureRightsThird">Third-party material (samples, beats, or licensed material)</label><select id="secureRightsThird" name="third_party" required><option value="">Choose</option><option value="yes">Yes</option><option value="no">No</option></select></div>
 <fieldset><legend>Choose 1–6 private, ready Vault items</legend><div id="secureRightsEvidence">${s.evidence.map(m=>`<label class="shield-certify"><input type="checkbox" name="evidence" value="${esc(m.id)}"> ${esc(m.filename)} · ${esc(m.type)}</label>`).join('')}</div></fieldset>
 <label class="shield-certify"><input type="checkbox" name="attested" required> I attest that I have the rights or authority described and understand that this is a metadata review, not a claim.</label>
 <button type="submit" class="btn primary">Submit for review</button>
 </form>`:'<p class="muted">No eligible private ready Vault evidence is available in the loaded media. Upload privately in Vault after storage activation.</p>'}
 ${s.nextCursor?'<button type="button" class="btn ghost" data-rights-action="more">Load more Vault evidence</button>':''}
 <p><a href="#/music?view=vault">Go to Vault</a></p>
 <h4>My secure declarations</h4>${records(s.entries)}
 </section>`;
}
let generation=0;
export async function bindSecureIntake(el,{base=apiBase(import.meta.env||{}),fetchImpl=globalThis.fetch,confirmAction=(msg)=>window.confirm(msg),getUser=getLiveAuthMeUserId}={}){
 if(!el)return;
 const gen=++generation,uid=getUser(),current=()=>gen===generation&&el.isConnected&&getUser()===uid;
 let busy=false,s={state:'loading'};
 const render=()=>{if(current())el.innerHTML=renderSecureIntake(s);};
 const status=msg=>{if(current()){const p=document.createElement('p');p.setAttribute('role','status');p.className='muted';p.textContent=msg;el.append(p);}};
 async function refresh(){
   const r=await listIntakes(base,false,fetchImpl);
   if(!current())return;
   if(r.state!=='ok'){s=r;render();return;}
   if(!uid){s={state:'unauthenticated'};render();return;}
   const media=await rightsRequest(base,'/media?limit=100',fetchImpl);
   if(!current())return;
   s={...r,evidence:media.state==='ok'?eligibleEvidence(media.data?.media):[],nextCursor:media.state==='ok'&&typeof media.data?.next_cursor==='string'?media.data.next_cursor:null};
   render();
 }
 render();await refresh();
 el.addEventListener('click',async event=>{
   const b=event.target.closest?.('button[data-rights-action]');if(!b||!current()||busy)return;
   const action=b.dataset.rightsAction;
   busy=true;
   try{
    if(action==='refresh'){await refresh();return;}
    if(s.state!=='ok'||!uid)return;
    if(action==='staff'){
      const r=await listIntakes(base,true,fetchImpl);if(!current())return;
      const area=el.querySelector('#secureRightsStaff');
      area.innerHTML=r.state==='ok'?'<h4>Copyright reviewer queue</h4><p class="muted">Metadata only. Evidence bytes are not available. No approval or claim action is available.</p>'+records(r.entries,true):'<p role="status" class="muted">Reviewer queue unavailable for this account.</p>';return;
    }
    if(action==='more'&&s.nextCursor){
      const r=await rightsRequest(base,'/media?limit=100&cursor='+encodeURIComponent(s.nextCursor),fetchImpl);
      if(!current())return;
      if(r.state!=='ok'){status('Could not load more evidence.');return;}
      const extra=eligibleEvidence(r.data?.media).filter(m=>!s.evidence.some(x=>x.id===m.id));
      const form=el.querySelector('#secureRightsForm');
      s.evidence.push(...extra);s.nextCursor=typeof r.data?.next_cursor==='string'?r.data.next_cursor:null;
      if(form){const box=form.querySelector('#secureRightsEvidence');box.insertAdjacentHTML('beforeend',extra.map(m=>`<label class="shield-certify"><input type="checkbox" name="evidence" value="${esc(m.id)}"> ${esc(m.filename)} · ${esc(m.type)}</label>`).join(''));if(!s.nextCursor)b.remove();}
      else render();return;
    }
    if(action==='withdraw'&&s.entries.some(x=>x.id===b.dataset.rightsId&&['submitted','needs_evidence'].includes(x.status))&&confirmAction('Withdraw this declaration? It will no longer be reviewed.')){
      const r=await mutateIntake(base,'withdraw',b.dataset.rightsId,{},fetchImpl);await refresh();status(r.state==='ok'?'Withdrawal confirmed by server.':'Withdrawal was not confirmed. Check records.');
    }
   }finally{busy=false;}
 });
 el.addEventListener('submit',async event=>{
   const form=event.target;if(!form.matches?.('#secureRightsForm,.pikk-rights-review'))return;
   event.preventDefault();if(!current()||busy||s.state!=='ok'||!uid)return;
   busy=true;
   const f=new FormData(form);
   try{
    let r;
    if(form.id==='secureRightsForm'){
      const payload=normalizeIntake({...Object.fromEntries(f.entries()),evidence_ids:f.getAll('evidence'),attested:f.has('attested'),third_party_material:f.get('third_party')==='yes'?true:f.get('third_party')==='no'?false:undefined},new Set(s.evidence.map(x=>x.id)));
      if(!confirmAction('Submit your rights declaration and private Vault references to PIKK for metadata review? No copyright claim will be made.'))return;
      if(!current())return;
      r=await mutateIntake(base,'submit',null,payload,fetchImpl);
    }else{
      if(!confirmAction('Record this metadata-review decision? This cannot authorize a copyright claim.'))return;
      if(!current())return;
      r=await mutateIntake(base,'review',form.dataset.rightsId,{decision:f.get('decision'),reason:f.get('reason')},fetchImpl);
    }
    if(r.state==='ok'){await refresh();status('Saved by the server. No external claim was submitted.');}
    else status('Server did not confirm the action. Refresh records before retrying.');
   }catch(e){status(e.message||'Check the declaration fields.');}
   finally{busy=false;}
 });
}
