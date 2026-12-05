import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeIntake,eligibleEvidence,listIntakes,mutateIntake} from '../src/api/rights-intake-client.js';
import {renderSecureIntake} from '../src/pages/shield-secure-intake.js';
const response=(status,data)=>({status,ok:status>=200&&status<300,json:async()=>data});
const base='https://api.test';
const payload={title:'Song',rights_holder:'Artist',work_type:'recording',rights_basis:'nonexclusive_license',territories:'US, CA',rights_notes:'Permission details',third_party_material:true,attested:true,evidence_ids:['med_own']};
test('validate scope and only accept eligible distinct private Vault references',()=>{
 assert.deepEqual(normalizeIntake(payload,new Set(['med_own'])).territories,['US','CA']);
 for(const patch of [{attested:false},{territories:'WORLDWIDE, US'},{evidence_ids:['med_foreign']},{evidence_ids:['med_own','med_own']},{third_party_material:undefined}])assert.throws(()=>normalizeIntake({...payload,...patch},new Set(['med_own'])));
 const rows=[{id:'med_own',state:'ready',access:'private',story:false,filename:'test.mp3',type:'audio',object_key:'private-key'},{id:'med_public',state:'ready',access:'public',story:false},{id:'med_story',state:'ready',access:'private',story:true},{id:'med_pending',state:'processing',access:'private',story:false}];
 assert.deepEqual(eligibleEvidence(rows),[{id:'med_own',filename:'test.mp3',type:'audio'}]);
});
test('production disabled and unauthenticated views expose no submission or reviewer action',async()=>{
 for(const [code,data,state] of [[503,{error:{code:'rights_intake_disabled'}},'inactive'],[401,{},'unauthenticated'],[403,{},'forbidden']]){
  const r=await listIntakes(base,false,async()=>response(code,data));assert.equal(r.state,state);
  assert.doesNotMatch(renderSecureIntake(r),/secureRightsForm|data-rights-action="staff"|pikk-rights-review/);
 }
});
test('only known mutation routes permitted; external claims never allowed',async()=>{
 let calls=[];const f=async(url,opts)=>{calls.push([url,opts]);return response(200,{intake:{id:'ri_one',status:'needs_evidence',external_claims_allowed:false}});};
 for(const action of ['approve','claim','takedown'])assert.equal((await mutateIntake(base,action,'ri_one',{},f)).state,'invalid_action');
 assert.equal((await mutateIntake(base,'review','ri_one',{decision:'approved',reason:'Good'},f)).state,'invalid_action');
 assert.equal(calls.length,0);
 assert.equal((await mutateIntake(base,'review','ri_one',{decision:'needs_evidence',reason:'More evidence'},f)).state,'ok');
 assert.equal(calls[0][1].credentials,'include');
 assert.equal((await mutateIntake(base,'review','ri_one',{decision:'needs_evidence',reason:'More evidence'},async()=>response(200,{intake:{id:'ri_one',status:'needs_evidence',external_claims_allowed:true}}))).state,'error');
});
test('staff queue sanitizes private evidence and does not render raw data',async()=>{
 const row={id:'ri_one',title:'<script>',rights_holder:'Artist',work_type:'recording',rights_basis:'original',territories:['US'],status:'submitted',external_claims_allowed:false,evidence_count:1,evidence_ids:['med_secret'],rights_notes:'private notes'};
 const r=await listIntakes(base,true,async()=>response(200,{mode:'metadata-review-only',intakes:[row]}));
 assert.equal(r.state,'ok');assert.doesNotMatch(JSON.stringify(r),/med_secret|private notes/);
 const html=renderSecureIntake({state:'ok',entries:r.entries,evidence:[]});assert.doesNotMatch(html,/<script>/);assert.match(html,/&lt;script&gt;/);
});
