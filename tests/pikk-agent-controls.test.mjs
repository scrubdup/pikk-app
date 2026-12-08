import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderAgentControls} from '../src/pages/mastermind-agent-controls.js';
import {AGENT_LABELS,loadAgentSnapshot,stopAgentWork} from '../src/agent-controls.js';
const response=(status,data)=>({status,ok:status>=200&&status<300,json:async()=>data});
const agents=Object.keys(AGENT_LABELS).map(id=>({id,capability:'ops.monitor',enabled:0,expires_at:null,credential_hash:'secret-never-display'}));
test('disabled, unauthorized and malformed status fail closed, no audit or jobs request',async()=>{
 for(const [code,data,state] of [[503,{error:{code:'agent_security_disabled'}},'inactive'],[401,{},'unauthenticated'],[403,{},'forbidden'],[200,{agents:[]},'error']]){
  let n=0;
  const r=await loadAgentSnapshot('https://api.test',async()=>{n++;return response(code,data);});
  assert.equal(r.state,state);assert.equal(n,1);
 }
});
test('owner snapshot whitelists server fields, no credentials, IDs or private data',async()=>{
 const requests=[];
 const r=await loadAgentSnapshot('https://api.test',async(url,opts)=>{
  requests.push(url);assert.equal(opts.credentials,'include');
  if(url.endsWith('/audit'))return response(200,{entries:[{agent_id:'shield',action:'capability_denied',at:'2026-12-04T00:00:00Z',token:'secret'}]});
  if(url.endsWith('/jobs'))return response(200,{jobs:[{id:'secret-job-id',agent_id:'shield',state:'cancelled',updated_at:'2026-12-04T00:00:00Z'}]});
  return response(200,{mode:'test-work-control-only',kill_switch:false,agents});
 });
 assert.equal(r.state,'ok');assert.equal(r.agents.length,11);assert.equal(requests.length,3);
 assert.equal(r.audit[0].action,'capability_denied');assert.equal(r.jobs[0].state,'cancelled');
 assert.doesNotMatch(JSON.stringify(r),/secret|credential_hash/);
});
test('only stop and disable are accepted, no token issuance or reset',async()=>{
 let requests=[];
 const f=async(url,opts)=>{requests.push([url,opts]);return response(200,url.endsWith('/kill')?{kill_switch:true}:{disabled:true});};
 for(const action of ['issue','reset','enqueue','start'])assert.equal((await stopAgentWork('https://api.test',action,'shield',f)).state,'invalid_action');
 assert.equal((await stopAgentWork('https://api.test','disable','../bad',f)).state,'invalid_action');
 assert.equal(requests.length,0);
 assert.equal((await stopAgentWork('https://api.test','disable','shield',f)).state,'ok');
 assert.equal((await stopAgentWork('https://api.test','stop-all',null,f)).state,'ok');
 assert.deepEqual(requests.map(([u,o])=>[u,o.method,JSON.parse(o.body)]),[['https://api.test/admin/agents/shield/disable','POST',{}],['https://api.test/admin/agents/kill','POST',{enabled:true}]]);
 assert.equal((await stopAgentWork('https://api.test','stop-all',null,async()=>response(403,{}))).state,'forbidden');
});
test('dashboard requires server owner summary and explicit confirmation; no local credential store',()=>{
 const page=readFileSync(new URL('../src/pages/mastermind.js',import.meta.url),'utf8');
 const view=readFileSync(new URL('../src/pages/mastermind-agent-controls.js',import.meta.url),'utf8');
 assert.match(page,/if\(r.state==='ok'\) await bindAgentControls/);
 assert.match(view,/if\(!confirmAction\(message\)\)return/);
 assert.match(view,/snapshot.state!=='ok'\|\|snapshot.killSwitch/);
 assert.doesNotMatch(view,/localStorage|sessionStorage|\/issue|\/enqueue/);
});

test('rendering exposes no emergency mutations for inactive or unauthorized status',()=>{
 for(const state of ['inactive','forbidden','unauthenticated','error','loading']){
   const html=renderAgentControls({state});
   assert.doesNotMatch(html,/data-agent-action="(disable|stop-all)"/);
 }
 const active={state:'ok',killSwitch:false,agents:[{id:'shield',capability:'shield.monitor',enabled:true,expiresAt:1000}],jobs:[],audit:[]};
 assert.match(renderAgentControls(active,500),/data-agent-action="disable"/);
 assert.match(renderAgentControls(active,500),/data-agent-action="stop-all"/);
 assert.doesNotMatch(renderAgentControls({...active,killSwitch:true},500),/data-agent-action="(disable|stop-all)"/);
 assert.match(renderAgentControls({...active,agents:[{...active.agents[0],expiresAt:100}]},500),/Credential expired/);
 assert.doesNotMatch(renderAgentControls(active,500),/data-agent-action="(issue|reset|start)"/);
});

test('read-only installed schema shows inventory, never a mutation control',async()=>{
 const snapshot=await loadAgentSnapshot('https://api.test',async url=>url.endsWith('/audit')?response(200,{entries:[]}):url.endsWith('/jobs')?response(200,{jobs:[]}):response(200,{mode:'read-only',agents,kill_switch:false}));
 assert.equal(snapshot.state,'ok');assert.equal(snapshot.readOnly,true);
 const html=renderAgentControls(snapshot);
 assert.match(html,/Read-only inventory/);assert.match(html,/All execution and credential controls are disabled/);
 assert.doesNotMatch(html,/data-agent-action="(disable|stop-all)"/);
 assert.doesNotMatch(renderAgentControls({...snapshot,agents:[{id:'shield',enabled:true,capability:'shield.monitor',expiresAt:9999999999}]}),/data-agent-action="(disable|stop-all)"/);
});
