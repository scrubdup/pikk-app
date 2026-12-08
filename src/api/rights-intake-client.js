// Secure Shield intake: only server-owned records; no browser persistence, uploads, or claim routes.
export const WORK_TYPES={composition:'Musical composition',recording:'Sound recording'};
export const RIGHTS_BASES={original:'Original rights holder',exclusive_license:'Exclusive license',nonexclusive_license:'Nonexclusive license',representative:'Authorized representative',assignment:'Rights assignment'};
const statuses=['submitted','needs_evidence','rejected','withdrawn'];
const idOk=id=>typeof id==='string'&&/^ri_[A-Za-z0-9_-]{1,70}$/.test(id);
const evidenceOk=id=>typeof id==='string'&&/^med_[A-Za-z0-9_-]{1,70}$/.test(id);
const own=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k);
export function normalizeIntake(data,eligibleIds){
 const title=String(data.title||'').trim(),rights_holder=String(data.rights_holder||'').trim(),rights_notes=String(data.rights_notes||'').trim();
 const territories=String(data.territories||'').split(',').map(x=>x.trim().toUpperCase()).filter(Boolean);
 const evidence_ids=Array.isArray(data.evidence_ids)?data.evidence_ids:[];
 if(!title||title.length>160||!rights_holder||rights_holder.length>160||rights_notes.length<5||rights_notes.length>2000||!own(WORK_TYPES,data.work_type)||!own(RIGHTS_BASES,data.rights_basis))throw new Error('Complete work, holder, rights type and details.');
 if(!territories.length||territories.length>25||new Set(territories).size!==territories.length||territories.some(x=>!/^([A-Z]{2}|WORLDWIDE)$/.test(x))||(territories.includes('WORLDWIDE')&&territories.length!==1))throw new Error('Enter comma-separated country codes or WORLDWIDE alone.');
 if(!evidence_ids.length||evidence_ids.length>6||new Set(evidence_ids).size!==evidence_ids.length||evidence_ids.some(x=>!evidenceOk(x)||!eligibleIds.has(x)))throw new Error('Choose one to six eligible private Vault items.');
 if(data.attested!==true||typeof data.third_party_material!=='boolean')throw new Error('Disclose third-party material and confirm your rights declaration.');
 return {title,rights_holder,rights_notes,work_type:data.work_type,rights_basis:data.rights_basis,territories,evidence_ids,attested:true,third_party_material:data.third_party_material};
}
export function eligibleEvidence(rows){
 return Array.isArray(rows)?rows.filter(m=>m&&evidenceOk(m.id)&&m.state==='ready'&&m.access==='private'&&m.story===false).map(m=>({id:m.id,filename:String(m.filename||'Private Vault item').slice(0,120),type:String(m.type||'media')})):[];
}
function cleanRow(row,staff){
 if(!row||!idOk(row.id)||!statuses.includes(row.status)||row.external_claims_allowed!==false||typeof row.title!=='string'||typeof row.rights_holder!=='string'||!own(WORK_TYPES,row.work_type)||!own(RIGHTS_BASES,row.rights_basis)||!Array.isArray(row.territories)||!row.territories.every(t=>typeof t==='string'))return null;
 const r={id:row.id,title:row.title,rights_holder:row.rights_holder,status:row.status,work_type:row.work_type,rights_basis:row.rights_basis,territories:row.territories,third_party_material:row.third_party_material===true};
 if(staff)return {...r,evidence_count:Number.isInteger(row.evidence_count)?row.evidence_count:0};
 return {...r,review_reason:typeof row.review_reason==='string'?row.review_reason:'',evidence_count:Array.isArray(row.evidence_ids)?row.evidence_ids.length:0};
}
export async function rightsRequest(base,path,fetchImpl=globalThis.fetch,body){
 if(!/^https:\/\//.test(base||'')||typeof fetchImpl!=='function')return {state:'not_connected'};
 try{
  const opts={credentials:'include',headers:{Accept:'application/json'}};
  if(body!==undefined){opts.method='POST';opts.headers['Content-Type']='application/json';opts.body=JSON.stringify(body);}
  const r=await fetchImpl(base+path,opts);
  let data;try{data=await r.json();}catch{return {state:'error'};}
  if(r.status===503&&data?.error?.code==='rights_intake_disabled')return {state:'inactive'};
  if(r.status===401)return {state:'unauthenticated'};
  if(r.status===403)return {state:'forbidden'};
  if(!r.ok)return {state:'error',code:typeof data?.error?.code==='string'?data.error.code:null};
  return {state:'ok',data};
 }catch{return {state:'not_connected'};}
}
export async function listIntakes(base,staff=false,fetchImpl=globalThis.fetch){
 const r=await rightsRequest(base,staff?'/admin/rights-intakes':'/rights/intakes',fetchImpl);
 if(r.state!=='ok')return r;
 if(r.data?.mode!=='metadata-review-only'||!Array.isArray(r.data.intakes))return {state:'error'};
 const entries=r.data.intakes.map(x=>cleanRow(x,staff));
 if(entries.some(x=>x===null))return {state:'error'};
 return {state:'ok',entries};
}
export async function mutateIntake(base,action,id,body,fetchImpl=globalThis.fetch){
 let path,statuses;
 if(action==='submit'){path='/rights/intakes';statuses=['submitted'];}
 else if(action==='withdraw'&&idOk(id)){path='/rights/intakes/'+id+'/withdraw';body={};statuses=['withdrawn'];}
 else if(action==='review'&&idOk(id)&&['needs_evidence','rejected'].includes(body?.decision)&&typeof body.reason==='string'&&body.reason.trim().length>=3&&body.reason.length<=500){path='/admin/rights-intakes/'+id+'/review';statuses=[body.decision];body={decision:body.decision,reason:body.reason.trim()};}
 else return {state:'invalid_action'};
 const r=await rightsRequest(base,path,fetchImpl,body);
 if(r.state!=='ok')return r;
 const i=r.data?.intake;
 return i&&idOk(i.id)&&(!id||i.id===id)&&statuses.includes(i.status)&&i.external_claims_allowed===false?{state:'ok',id:i.id,status:i.status}:{state:'error'};
}
