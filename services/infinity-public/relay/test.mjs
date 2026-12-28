import test from 'node:test';
import assert from 'node:assert/strict';
import {relay} from './index.mjs';
const cfg={PUBLIC_INFERENCE_ENABLED:'true',UPSTREAM_ORIGIN:'https://inference.example.test',PUBLIC_INFERENCE_TOKEN:'t'.repeat(44),CF_ACCESS_CLIENT_ID:'test-id',CF_ACCESS_CLIENT_SECRET:'test-secret'};
const good={version:1,scope:'pikk-public',mode:'general',messages:[{role:'system',content:'public'},{role:'user',content:'hello'}],max_tokens:384,allow_tools:false,allow_owner_memory:false};
const req=(b=good,path='/v1/pikk/assist')=>new Request('https://infinity-public.internal'+path,{method:'POST',headers:{'Content-Type':'application/json',Cookie:'private',Authorization:'private'},body:JSON.stringify(b)});
const no=()=>assert.fail('must not reach upstream');
test('disabled or incomplete credentials fail closed',async()=>{
 assert.equal((await relay(req(),{},no)).status,503);
 assert.equal((await relay(req(),{...cfg,CF_ACCESS_CLIENT_SECRET:''},no)).status,503);
});
test('relay reconstructs request and strips sensitive incoming headers and response metadata',async()=>{
 const r=await relay(req(),cfg,async(url,opts)=>{
 assert.equal(String(url),'https://inference.example.test/v1/pikk/assist');
 assert.equal(opts.redirect,'error');
 assert.equal(opts.headers.Authorization,'Bearer '+cfg.PUBLIC_INFERENCE_TOKEN);
 assert.equal(opts.headers.Cookie,undefined);
 assert.deepEqual(JSON.parse(opts.body),good);
 return Response.json({version:1,scope:'pikk-public',response:'Hello',private:'not forwarded'});
 });
 assert.deepEqual(await r.json(),{version:1,scope:'pikk-public',response:'Hello'});
});
for(const mutation of [{allow_tools:true},{allow_owner_memory:true},{scope:'owner'},{mode:'image'},{max_tokens:385},{endpoint:'https://private'},{messages:[{role:'system',content:'x'},{role:'tool',content:'x'}]}]){
 test('reject '+JSON.stringify(mutation),async()=>assert.equal((await relay(req({...good,...mutation}),cfg,no)).status,422));
}
test('wrong path and invalid configured destination fail',async()=>{
 assert.equal((await relay(req(good,'/owner'),cfg,no)).status,404);
 assert.equal((await relay(req(),{...cfg,UPSTREAM_ORIGIN:'http://127.0.0.1'},no)).status,503);
});
test('oversized body blocked',async()=>assert.equal((await relay(req({...good,messages:[{role:'system',content:'x'},{role:'user',content:'z'.repeat(70000)}]}),cfg,no)).status,503));
test('bad scope, upstream failure, oversized response all fail closed',async()=>{
 for(const send of [async()=>Response.json({version:1,scope:'owner',response:'private'}),async()=>{throw Error('secret');},async()=>Response.json({version:1,scope:'pikk-public',response:'x'.repeat(40000)})]){
 const r=await relay(req(),cfg,send);assert.equal(r.status,503); assert.deepEqual(await r.json(),{error:'PIKK AI unavailable'});
 }
});
