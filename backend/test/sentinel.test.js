import { describe,it,expect } from 'vitest';
import { env } from 'cloudflare:test';
import { call,newUser,grantRole } from './helpers.js';
import worker from '../src/index.js';
import { sentinelFirewall } from '../src/sentinel.js';

const req = (path, init={}) => new Request('https://api.test'+path,init);
describe('PIKK Sentinel firewall',()=>{
  it('accepts ordinary API requests and encoded unicode',()=>{
    expect(()=>sentinelFirewall(req('/health'))).not.toThrow();
    expect(()=>sentinelFirewall(req('/search?q=hello%20world'))).not.toThrow();
    expect(()=>sentinelFirewall(req('/some/%C3%A9'))).not.toThrow();
  });
  it('rejects malformed and encoded control paths before database access',async()=>{
    for(const path of ['/x/%ZZ','/x/%00','/x/%0a','/x/%7f']){
      const r=await worker.fetch(req(path),{},{});
      expect(r.status).toBe(400);
      expect((await r.json()).error.code).toBe('invalid_path');
    }
  });
  it('rejects oversized paths and credential headers without DB access',async()=>{
    const long=await worker.fetch(req('/'+ 'x'.repeat(2049)),{},{});
    expect(long.status).toBe(414);
    const header=await worker.fetch(req('/health',{headers:{Authorization:'Bearer '+'x'.repeat(4097)}}),{},{});
    expect(header.status).toBe(431);
  });
  it('rejects malformed preflight before normal routing',async()=>{
    const res=await worker.fetch(req('/%00',{method:'OPTIONS'}),{},{});
    expect(res.status).toBe(400);
  });
  it('normal health succeeds; origin protections and authentication still apply',async()=>{
    expect((await call('GET','/health')).status).toBe(200);
    expect((await call('POST','/auth/login',{origin:'https://untrusted.example',body:{}})).status).toBe(403);
    expect((await call('GET','/admin/ops/summary')).status).toBe(401);
  });
  it('owner sees actual firewall status, non-owner denied',async()=>{
    const u=await newUser();
    expect((await call('GET','/admin/ops/summary',{cookie:u.cookie})).status).toBe(403);
    await env.DB.prepare("DELETE FROM user_roles WHERE role='owner'").run();
    await grantRole(u.id,'owner');
    const r=await call('GET','/admin/ops/summary',{cookie:u.cookie});
    expect(r.status).toBe(200);
    expect(r.json.panels.sentinel).toMatchObject({status:'healthy',detail:{mode:'deterministic request enforcement'}});
  });
  it('limits configured payment and age webhooks before body processing',async()=>{
    const ip='198.51.100.50', win=Math.floor(Date.now()/60000)*60;
    for (const [route,bucket,secret] of [['stripe','stripe','STRIPE_WEBHOOK_SECRET'],['age-verification','age','AGE_VERIFY_WEBHOOK_SECRET']]){
      for(const t of [win,win+60]) await env.DB.prepare("INSERT OR REPLACE INTO rate_limits(bucket,window_start,count) VALUES(?,?,?)").bind('sentinel:'+bucket+':'+ip,t,300).run();
      const r=await worker.fetch(req('/webhooks/'+route,{method:'POST',headers:{'CF-Connecting-IP':ip},body:'{}'}),{...env,[secret]:'test-secret'},{});
      expect(r.status).toBe(429);
    }
  });
});
