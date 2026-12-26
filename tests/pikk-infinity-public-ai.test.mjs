import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {askInfinityPublic,infinityConfigured} from '../backend/src/infinity-public-ai.js';

const messages=[{role:'user',content:'Help write a caption',ownerId:'not-forwarded',apiKey:'not-forwarded'}];
const payload=(body)=>new Response(JSON.stringify(body),{headers:{'Content-Type':'application/json'}});
test('fixed service binding sends only public payload fields and strips arbitrary input fields',async()=>{
  const env={INFINITY_PUBLIC_AI:{fetch:async req=>{
    assert.equal(req.url,'https://infinity-public.internal/v1/pikk/assist');
    assert.equal(req.method,'POST');
    assert.equal(req.headers.get('Cookie'),null);
    assert.equal(req.headers.get('Authorization'),null);
    const b=await req.json();
    assert.equal(b.scope,'pikk-public');
    assert.equal(b.allow_tools,false);
    assert.equal(b.allow_owner_memory,false);
    assert.deepEqual(b.messages,[{role:'user',content:'Help write a caption'}]);
    assert.doesNotMatch(JSON.stringify(b),/not-forwarded|accountSession/);
    return payload({version:1,scope:'pikk-public',response:'Caption example',internal:'must not be forwarded'});
  }}};
  assert.equal(infinityConfigured(env),true);
  assert.deepEqual(await askInfinityPublic(env,{mode:'general',messages,accountSession:'not-forwarded'}),{response:'Caption example'});
});
test('missing binding fails closed, never calls older Workers AI',async()=>{
  const env={AI:{run:()=>assert.fail('fallback must never run')}};
  assert.equal(infinityConfigured(env),false);
  await assert.rejects(askInfinityPublic(env,{mode:'general',messages}),err=>err.status===503&&err.code==='infinity_not_connected');
});
for(const [name,body] of Object.entries({wrongScope:{version:1,scope:'owner',response:'private'},badVersion:{version:0,scope:'pikk-public',response:'x'},empty:{version:1,scope:'pikk-public',response:''},oversized:{version:1,scope:'pikk-public',response:'x'.repeat(40000)}})){
  test(name+' fails without returning service data',async()=>{
    await assert.rejects(askInfinityPublic({INFINITY_PUBLIC_AI:{fetch:async()=>payload(body)}},{mode:'general',messages}),err=>err.code==='pikk_ai_unavailable'&&!err.message.includes('private'));
  });
}
test('network error sanitized',async()=>{
  await assert.rejects(askInfinityPublic({INFINITY_PUBLIC_AI:{fetch:async()=>{throw Error('secret-internal-detail')}}},{mode:'general',messages}),err=>err.code==='pikk_ai_unavailable'&&!err.message.includes('secret'));
});
test('image output must meet constrained format',async()=>{
  const good={INFINITY_PUBLIC_AI:{fetch:async()=>payload({version:1,scope:'pikk-public',image:'/9j/4AAQ'})}};
  assert.deepEqual(await askInfinityPublic(good,{mode:'image',messages}),{image:'/9j/4AAQ'});
  await assert.rejects(askInfinityPublic({INFINITY_PUBLIC_AI:{fetch:async()=>payload({version:1,scope:'pikk-public',image:'https://unknown.invalid/image.jpg'})}},{mode:'image',messages}),err=>err.code==='pikk_ai_unavailable');
});
test('PIKK AI route retains verified-user, per-user/platform limits, and no direct alternate inference',()=>{
  const src=readFileSync(new URL('../backend/src/pikk-ai.js',import.meta.url),'utf8');
  assert.match(src,/requireVerified\(ctx\)/);assert.match(src,/pikk-ai:user:/);assert.match(src,/pikk-ai:platform/);
  assert.match(src,/askInfinityPublic/);assert.doesNotMatch(src,/env\.AI\.run|createPikkImage/);
});
