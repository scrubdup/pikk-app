// Secure metadata-intake foundation only. Never authorizes a claim, serves evidence bytes or submits a notice.
import {ApiError,json,readJson} from './http.js';
import {requireVerified} from './auth.js';
import {requirePermission} from './permissions.js';
import {requireString} from './validate.js';
import {newId} from './crypto.js';
import {rateLimit} from './ratelimit.js';

const WORK=['composition','recording'];
const BASIS=['original','exclusive_license','nonexclusive_license','representative','assignment'];
function choice(b,key,allowed){if(!allowed.includes(b[key]))throw new ApiError(422,'invalid_rights_scope','Invalid '+key);return b[key];}
function scope(b){
 const title=requireString(b,'title',{max:160}),rights_holder=requireString(b,'rights_holder',{max:160});
 const work_type=choice(b,'work_type',WORK),rights_basis=choice(b,'rights_basis',BASIS);
 const territories=b.territories;
 if(!Array.isArray(territories)||territories.length<1||territories.length>25||new Set(territories).size!==territories.length||territories.some(t=>typeof t!=='string'||!/^([A-Z]{2}|WORLDWIDE)$/.test(t))||(territories.includes('WORLDWIDE')&&territories.length!==1))throw new ApiError(422,'invalid_territory','Provide country codes or WORLDWIDE alone');
 const evidence=b.evidence_ids;
 if(!Array.isArray(evidence)||evidence.length<1||evidence.length>6||new Set(evidence).size!==evidence.length||evidence.some(x=>typeof x!=='string'||!/^med_[A-Za-z0-9_-]{1,70}$/.test(x)))throw new ApiError(422,'invalid_evidence','Choose one to six private ready Vault evidence items');
 if(b.attested!==true||typeof b.third_party_material!=='boolean')throw new ApiError(422,'attestation_required','Rights attestation and third-party material disclosure required');
 return {title,rights_holder,work_type,rights_basis,territories,rights_notes:requireString(b,'rights_notes',{min:5,max:2000}),third_party_material:+b.third_party_material,evidence};
}
const publicRow=r=>({id:r.id,title:r.title,rights_holder:r.rights_holder,work_type:r.work_type,rights_basis:r.rights_basis,territories:JSON.parse(r.territories_json),third_party_material:!!r.third_party_material,status:r.status,created_at:r.created_at,updated_at:r.updated_at,external_claims_allowed:false});
const ownRow=r=>({...publicRow(r),rights_notes:r.rights_notes,evidence_ids:JSON.parse(r.evidence_ids_json),review_reason:r.review_reason});
export async function rightsIntakeRoute(env,req,ctx,method,path){
 if(!path.startsWith('/rights/intakes')&&!path.startsWith('/admin/rights-intakes'))return null;
 if(env.RIGHTS_INTAKE_ENABLED!=='true')throw new ApiError(503,'rights_intake_disabled','Secure rights intake is not activated');
 const s=requireVerified(ctx),db=env.DB;
 if(path.startsWith('/admin/rights-intakes')){
   requirePermission(ctx,'copyright.takedown.review');
   if(method==='GET'&&path==='/admin/rights-intakes'){
     const q=await db.prepare("SELECT * FROM rights_intakes WHERE status='submitted' AND submitter_id<>? ORDER BY created_at LIMIT 100").bind(s.user.id).all();
     return json(200,{intakes:q.results.map(r=>({...publicRow(r),evidence_count:JSON.parse(r.evidence_ids_json).length})),mode:'metadata-review-only'});
   }
   const m=method==='POST'&&path.match(/^\/admin\/rights-intakes\/([A-Za-z0-9_-]{1,80})\/review$/);
   if(m){
     const b=await readJson(req),decision=choice(b,'decision',['needs_evidence','rejected']),reason=requireString(b,'reason',{min:3,max:500}),at=new Date().toISOString();
     const row=await db.prepare("UPDATE rights_intakes SET status=?,review_reason=?,reviewed_by=?,updated_at=? WHERE id=? AND status='submitted' AND submitter_id<>? RETURNING id,status").bind(decision,reason,s.user.id,at,m[1],s.user.id).first();
     if(!row)throw new ApiError(409,'review_unavailable','Submission cannot be reviewed by this account or in this state');
     return json(200,{intake:{...row,external_claims_allowed:false}});
   }
   throw new ApiError(404,'not_found','Unknown rights review route');
 }
 if(method==='POST'&&path==='/rights/intakes'){
   await rateLimit(env,'rights-intake:'+s.user.id,10,86400);
   const b=scope(await readJson(req)),id=newId('ri'),at=new Date().toISOString();
   const slots=b.evidence.map(()=>'?').join(',');
   // Check all evidence belongs to the submitter and is currently private, ready, and not a story.
   // No reference to object keys or byte access; future reviewer authorization needs separate design/review.
   const insert=await db.prepare(`INSERT INTO rights_intakes(id,submitter_id,title,rights_holder,work_type,rights_basis,territories_json,rights_notes,third_party_material,evidence_ids_json,attested,created_at,updated_at)
      SELECT ?,?,?,?,?,?,?,?,?,?,1,?,? WHERE (SELECT COUNT(*) FROM media WHERE owner_id=? AND state='ready' AND access_policy='private' AND is_story=0 AND deleted_at IS NULL AND id IN(${slots}))=?`)
     .bind(id,s.user.id,b.title,b.rights_holder,b.work_type,b.rights_basis,JSON.stringify(b.territories),b.rights_notes,b.third_party_material,JSON.stringify(b.evidence),at,at,s.user.id,...b.evidence,b.evidence.length).run();
   if(!insert.meta.changes)throw new ApiError(422,'evidence_unavailable','Evidence must be private, ready Vault media owned by your account');
   return json(201,{intake:{id,status:'submitted',external_claims_allowed:false}});
 }
 if(method==='GET'&&path==='/rights/intakes'){
   const q=await db.prepare('SELECT * FROM rights_intakes WHERE submitter_id=? ORDER BY created_at DESC LIMIT 100').bind(s.user.id).all();
   return json(200,{intakes:q.results.map(ownRow),mode:'metadata-review-only'});
 }
 const m=method==='POST'&&path.match(/^\/rights\/intakes\/([A-Za-z0-9_-]{1,80})\/withdraw$/);
 if(m){
   const row=await db.prepare("UPDATE rights_intakes SET status='withdrawn',updated_at=? WHERE id=? AND submitter_id=? AND status IN('submitted','needs_evidence') RETURNING id,status").bind(new Date().toISOString(),m[1],s.user.id).first();
   if(!row)throw new ApiError(404,'not_found','No withdrawable submission');
   return json(200,{intake:{...row,external_claims_allowed:false}});
 }
 throw new ApiError(404,'not_found','Unknown rights intake route');
}
