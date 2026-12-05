// Owner-only agent management UI. No credential issue, token storage, job dispatch or restart action.
export const AGENT_LABELS=Object.freeze({
  'master-mind':'Master Mind','pikk-supervisor':'PIKK Supervisor','broadcast':'Broadcast / AI Supervisor',
  'vault':'Vault','shield':'Shield','ai-support':'AI Support','payments':'Payments & Payouts',
  'revenue':'Revenue Dashboard','engine':'Engine','trust-safety':'Trust & Safety','bug-fix':'Bug-fixing agent'
});
const own=(id)=>typeof id==='string'&&Object.hasOwn(AGENT_LABELS,id);
const time=(v)=>typeof v==='string'&&!Number.isNaN(Date.parse(v))?v:null;
async function request(base,path,fetchImpl,body) {
  if(!base||typeof fetchImpl!=='function')return {state:'not_connected'};
  try{
    const opts={credentials:'include',headers:{Accept:'application/json'}};
    if(body!==undefined){opts.method='POST';opts.headers['Content-Type']='application/json';opts.body=JSON.stringify(body);}
    const r=await fetchImpl(base+path,opts);
    if(r.status===401)return {state:'unauthenticated'};
    if(r.status===403)return {state:'forbidden'};
    let data;try{data=await r.json();}catch{return {state:'error'};}
    if(r.status===503&&data?.error?.code==='agent_security_disabled')return {state:'inactive'};
    if(!r.ok)return {state:'error'};
    return {state:'ok',data};
  }catch{return {state:'not_connected'};}
}
export async function loadAgentSnapshot(base,fetchImpl=globalThis.fetch) {
  const status=await request(base,'/admin/agents',fetchImpl);
  if(status.state!=='ok')return status;
  const d=status.data;
  if(!['test-work-control-only','read-only'].includes(d?.mode)||typeof d.kill_switch!=='boolean'||!Array.isArray(d.agents)||d.agents.length!==Object.keys(AGENT_LABELS).length)return {state:'error'};
  const ids=new Set();
  const agents=[];
  for(const a of d.agents){
    if(!own(a?.id)||ids.has(a.id)||![0,1,false,true].includes(a.enabled)||typeof a.capability!=='string'||!/^[a-z.]{1,40}$/.test(a.capability))return {state:'error'};
    ids.add(a.id);
    agents.push({id:a.id,capability:a.capability,enabled:!!a.enabled,expiresAt:Number.isFinite(a.expires_at)?a.expires_at:null});
  }
  const [events,work]=await Promise.all([request(base,'/admin/agents/audit',fetchImpl),request(base,'/admin/agents/jobs',fetchImpl)]);
  const eventKinds=new Set(['credential_issued','disabled','global_kill','global_reset','capability_denied','human_route_denied','work_queued','work_running','work_succeeded','work_cancelled','work_denied']);
  const states=new Set(['queued','running','succeeded','cancelled']);
  const audit=events.state==='ok'&&Array.isArray(events.data?.entries)?events.data.entries.slice(0,20).filter(e=>e&&eventKinds.has(e.action)).map(e=>({agent:own(e.agent_id)?e.agent_id:null,action:e.action,at:time(e.at)})):null;
  const jobs=work.state==='ok'&&Array.isArray(work.data?.jobs)?work.data.jobs.slice(0,50).filter(j=>j&&own(j.agent_id)&&states.has(j.state)).map(j=>({agent:j.agent_id,state:j.state,at:time(j.updated_at)})):null;
  return {state:'ok',readOnly:d.mode==='read-only',killSwitch:d.kill_switch,agents,audit,jobs};
}
export async function stopAgentWork(base,action,id,fetchImpl=globalThis.fetch) {
  // Deliberately allow only reducing authority; no issuance, reset or job dispatch in web UI.
  const path=action==='stop-all'?'/admin/agents/kill':action==='disable'&&own(id)?'/admin/agents/'+id+'/disable':null;
  if(!path)return {state:'invalid_action'};
  const r=await request(base,path,fetchImpl,action==='stop-all'?{enabled:true}:{});
  if(r.state!=='ok')return r;
  return (action==='stop-all'?r.data?.kill_switch===true:r.data?.disabled===true)?{state:'ok'}:{state:'error'};
}
