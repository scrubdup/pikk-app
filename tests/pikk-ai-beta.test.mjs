import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {betaIds,requirePikkAiBeta} from '../backend/src/pikk-ai-beta.js';
const id = n => 'usr_'+n.toString(36).padStart(22,'0');
const owner = {user:{id:id(1),email_verified:true},status:{banned:false,suspended_until:null},roles:['user','owner']};
const member = {user:{id:id(2),email_verified:true},status:{banned:false,suspended_until:null},roles:['user']};
const cfg = (...ids) => ({PIKK_AI_BETA_USER_IDS:JSON.stringify(ids)});
const denied = err=>err.status===403&&err.code==='pikk_ai_beta_required';
const invalid = err=>err.status===503&&err.code==='pikk_ai_beta_config';
test('unset and empty config permit verified active owner only',()=>{
  for (const env of [{},cfg(),{PIKK_AI_BETA_USER_IDS:''}]) {
    assert.doesNotThrow(()=>requirePikkAiBeta(env,owner));
    assert.throws(()=>requirePikkAiBeta(env,member),denied);
  }
});
test('only invited immutable user ID matches, not a display name or admin role',()=>{
  assert.doesNotThrow(()=>requirePikkAiBeta(cfg(id(2)),member));
  assert.throws(()=>requirePikkAiBeta(cfg(id(3)),{...member,user:{...member.user,handle:id(3)},roles:['admin']}),denied);
});
test('revocation takes effect when next deployment uses updated list',()=>{
  assert.doesNotThrow(()=>requirePikkAiBeta(cfg(id(2)),member));
  assert.throws(()=>requirePikkAiBeta(cfg(),member),denied);
});
test('50 invites maximum excluding sole owner',()=>{
  const ids=Array.from({length:50},(_,i)=>id(i+2));
  assert.equal(betaIds(JSON.stringify(ids)).size,50);
  assert.throws(()=>requirePikkAiBeta(cfg(...ids,id(99)),owner),invalid);
});
test('bad invite configuration fails closed even for owner',()=>{
  for (const raw of ['{','null','true','"'+id(2)+'"',JSON.stringify(['DatBoiSkeet']),JSON.stringify([id(2),id(2)]),JSON.stringify(['*']), 'x'.repeat(2049)]) {
    assert.throws(()=>requirePikkAiBeta({PIKK_AI_BETA_USER_IDS:raw},owner),invalid);
  }
});
test('no anonymous, unverified, banned or suspended access even for invited or owner roles',()=>{
  for (const bad of [null,{...owner,user:{...owner.user,email_verified:false}},{...owner,status:{banned:true,suspended_until:null}},{...member,status:{banned:false,suspended_until:'tomorrow'}},{...member,status:undefined},{...owner,user:{id:'not an ID',email_verified:true}}]) {
    assert.throws(()=>requirePikkAiBeta(cfg(id(1),id(2)),bad),denied);
  }
});
test('route gate is after verified session, before user prompt or transport',()=>{
  const s=readFileSync(new URL('../backend/src/pikk-ai.js',import.meta.url),'utf8');
  const flag=s.indexOf("env.PIKK_AI_ENABLED !== 'true'");
  const verified=s.indexOf('const session = requireVerified(ctx)');
  const beta=s.indexOf('requirePikkAiBeta(env, session)');
  const transport=s.indexOf('if (!infinityConfigured(env))');
  const body=s.indexOf('await readJson(req');
  assert.ok(flag>=0&&flag<verified&&verified<beta&&beta<transport&&transport<body);
  assert.match(s,/pikk-ai:user:' \+ session\.user\.id, 10, 86400/);
  assert.match(s,/pikk-ai:platform', 100, 86400/);
});
