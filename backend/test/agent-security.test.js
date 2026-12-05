import { it, expect } from 'vitest';
import { env } from 'cloudflare:test';
import { call,newUser,grantRole,freshIp,ORIGIN } from './helpers.js';
import worker from '../src/index.js';

it('separates verified owner controls from narrowly scoped, expiring agent credentials',async()=>{
  const owner=await newUser(), admin=await newUser();
  await grantRole(owner.id,'owner'); await grantRole(admin.id,'admin');
  const opts={cookie:owner.cookie,body:{}};
  const issue=async(id)=>call('POST','/admin/agents/'+id+'/issue',opts);
  expect((await call('GET','/admin/agents')).status).toBe(401);
  expect((await call('GET','/admin/agents',{cookie:admin.cookie})).status).toBe(403);
  const before=await call('GET','/admin/agents',{cookie:owner.cookie});
  expect(before.status).toBe(200); expect(before.json.agents.length).toBe(11);
  expect(before.json.agents.every(a=>a.enabled===0)).toBe(true);
  const a=await issue('ai-support'), b=await issue('shield');
  expect(a.status).toBe(200); expect(b.status).toBe(200);
  expect(a.json.token).not.toBe(b.json.token);
  const headers={Authorization:'Bearer '+a.json.token};
  const probe=path=>call('GET','/agent/capabilities/'+path,{headers});
  expect((await probe('support.monitor')).status).toBe(200);
  expect((await probe('payments.monitor')).status).toBe(403);
  expect((await probe('private.data')).status).toBe(403);
  expect((await call('GET','/admin/agents',{headers})).status).toBe(403);
  expect((await call('POST','/admin/agents/kill',{headers,body:{enabled:true}})).status).toBe(403);
  for (const route of ['/auth/me','/messages/conversations','/ledger/balance','/admin/ops/summary']) {
    expect((await call('GET',route,{headers})).status).toBe(403);
    expect((await call('GET',route,{headers,cookie:owner.cookie})).status).toBe(403);
  }
  expect((await call('POST','/ledger/transfer',{headers,body:{}})).status).toBe(403);
  expect((await call('POST','/admin/agents/ai-support/disable',opts)).status).toBe(200);
  expect((await probe('support.monitor')).status).toBe(401);
  const newA=await issue('ai-support'); expect(newA.status).toBe(200);
  expect((await probe('support.monitor')).status).toBe(401);
  const newHeaders={Authorization:'Bearer '+newA.json.token};
  expect((await call('GET','/agent/capabilities/support.monitor',{headers:newHeaders})).status).toBe(200);
  expect((await call('POST','/admin/agents/kill',{cookie:owner.cookie,body:{enabled:true}})).status).toBe(200);
  expect((await issue('shield')).status).toBe(409);
  expect((await call('GET','/agent/capabilities/support.monitor',{headers:newHeaders})).status).toBe(401);
  expect((await call('GET','/agent/capabilities/shield.monitor',{headers:{Authorization:'Bearer '+b.json.token}})).status).toBe(401);
  expect((await call('POST','/admin/agents/kill',{cookie:owner.cookie,body:{enabled:false}})).status).toBe(200);
  expect((await call('GET','/agent/capabilities/support.monitor',{headers:newHeaders})).status).toBe(401);
  const audit=await call('GET','/admin/agents/audit',{cookie:owner.cookie});
  expect(audit.json.entries.some(e=>e.action==='capability_denied')).toBe(true);
  expect(audit.json.entries.some(e=>e.action==='human_route_denied')).toBe(true);
  expect(audit.json.entries.some(e=>e.action==='global_kill')).toBe(true);
  expect(JSON.stringify(audit.json)).not.toContain(a.json.token);
  await expect(env.DB.prepare('DELETE FROM agent_security_audit').run()).rejects.toThrow();
  await expect(env.DB.prepare("UPDATE agent_security_audit SET action='tampered'").run()).rejects.toThrow();
});

it('isolates agent work and cancels queued/running work on rotation, disable or global stop',async()=>{
  const owner=await newUser(); await env.DB.prepare("DELETE FROM user_roles WHERE role='owner'").run(); await grantRole(owner.id,'owner');
  const ctl=(path,body={})=>call('POST','/admin/agents/'+path,{cookie:owner.cookie,body});
  const token=async id=>{const r=await ctl(id+'/issue');expect(r.status).toBe(200);return r.json.token;};
  const job=async id=>{const r=await ctl(id+'/enqueue');expect(r.status).toBe(201);return r.json.job_id;};
  const head=t=>({Authorization:'Bearer '+t});
  const act=(id,action,t)=>call('POST','/agent/jobs/'+id+'/'+action,{headers:head(t),body:{}});
  const a=await token('ai-support'), b=await token('shield');
  const w1=await job('ai-support'),w2=await job('ai-support'),w3=await job('shield');
  expect((await act(w1,'claim',b)).status).toBe(409);
  expect((await act(w1,'claim',a)).status).toBe(200);
  expect((await act(w1,'claim',a)).status).toBe(409);
  expect((await call('GET','/agent/jobs',{headers:head(b)})).json.jobs.map(j=>j.id)).toEqual([w3]);
  const rotated=await token('ai-support');
  expect((await act(w1,'complete',a)).status).toBe(401);
  expect((await act(w1,'complete',rotated)).status).toBe(409);
  const w4=await job('ai-support');
  expect((await act(w4,'claim',rotated)).status).toBe(200);
  expect((await act(w4,'complete',rotated)).status).toBe(200);
  const w5=await job('ai-support'); await ctl('ai-support/disable');
  expect((await act(w5,'claim',rotated)).status).toBe(401);
  expect((await act(w3,'claim',b)).status).toBe(200);
  await ctl('kill',{enabled:true});
  expect((await act(w3,'complete',b)).status).toBe(401);
  const r=await call('GET','/admin/agents/jobs',{cookie:owner.cookie});
  const states=Object.fromEntries(r.json.jobs.map(j=>[j.id,j.state]));
  expect(states).toMatchObject({[w1]:'cancelled',[w2]:'cancelled',[w3]:'cancelled',[w4]:'succeeded',[w5]:'cancelled'});
  expect((await ctl('shield/enqueue')).status).toBe(409);
  await ctl('kill',{enabled:false});
  expect((await act(w3,'complete',b)).status).toBe(401);
});

it('permits verified owner read-only inventory while all agent control and execution routes remain disabled',async()=>{
  const owner=await newUser(), admin=await newUser(), unverified=await newUser({verify:false});
  await env.DB.prepare("DELETE FROM user_roles WHERE role='owner'").run();
  await grantRole(owner.id,'owner'); await grantRole(admin.id,'admin');
  const cfg={...env,AGENT_SECURITY_ENABLED:'false'};
  const req=(path,cookie,method='GET',body)=>worker.fetch(new Request('https://api.test'+path,{method,headers:{Origin:ORIGIN,'CF-Connecting-IP':freshIp(),...(cookie?{Cookie:cookie}:{}),...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined}),cfg,{});
  for(const path of ['/admin/agents','/admin/agents/audit','/admin/agents/jobs']){
    expect((await req(path,null)).status).toBe(401);
    expect((await req(path,admin.cookie)).status).toBe(403);
    expect((await req(path,unverified.cookie)).status).toBe(403);
    const r=await req(path,owner.cookie);expect(r.status).toBe(200);
    const d=await r.json();
    if(path==='/admin/agents') {
      expect(d.mode).toBe('read-only');expect(d.agents).toHaveLength(11);
      expect(d.agents.every(a=>a.enabled===0)).toBe(true);
    }
    expect(JSON.stringify(d)).not.toMatch(/credential_hash|actor_id|email/);
  }
  for(const path of ['/admin/agents/shield/issue','/admin/agents/shield/disable','/admin/agents/shield/enqueue','/admin/agents/kill','/agent/jobs/x/claim']){
    expect((await req(path,owner.cookie,'POST',{enabled:true})).status).toBe(503);
  }
  expect((await req('/agent/jobs',owner.cookie)).status).toBe(503);
  expect((await req('/agent/capabilities/shield.monitor',owner.cookie)).status).toBe(503);
  expect((await env.DB.prepare('SELECT COUNT(*) AS n FROM agent_identities WHERE enabled=1 OR credential_hash IS NOT NULL').first()).n).toBe(0);
  expect((await env.DB.prepare('SELECT kill_switch FROM agent_owner_controls WHERE id=1').first()).kill_switch).toBe(0);
});
