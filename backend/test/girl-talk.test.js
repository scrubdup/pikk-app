import { describe,it,expect } from 'vitest';
import { env } from 'cloudflare:test';
import { call,newUser } from './helpers.js';
describe('Girl Talk server-gated directory',()=>{
  it('rejects guests and sandbox bearer identities',async()=>{
    for(const path of ['eligibility','categories']){
      expect((await call('GET','/api/girl-talk/'+path)).status).toBe(401);
      expect((await call('GET','/api/girl-talk/'+path,{headers:{Authorization:'Bearer test-eligible'}})).status).toBe(401);
    }
  });
  it('uses server-stored female account, verified email and verified adult status',async()=>{
    const unverified=await newUser({gender:'female',verify:false});
    const woman=await newUser({gender:'female'});
    const other=await newUser({gender:'male'});
    const legacy=await newUser();
    await env.DB.prepare('UPDATE users SET age_verified_18=1, age_verification_method=\'test-provider\', age_verified_at=\'2026-12-04T00:00:00.000Z\' WHERE id IN (?,?,?)').bind(unverified.id,other.id,legacy.id).run();
    for(const [u,reason] of [[unverified,'email_verification_required'],[woman,'age_verification_required'],[other,'not_eligible'],[legacy,'not_eligible']]){
      expect((await call('GET','/api/girl-talk/eligibility',{cookie:u.cookie})).json).toEqual({isEligible:false,reason});
      expect((await call('GET','/api/girl-talk/categories',{cookie:u.cookie})).status).toBe(403);
    }
    await env.DB.prepare('UPDATE users SET age_verified_18=1, age_verification_method=\'test-provider\', age_verified_at=\'2026-12-04T00:00:00.000Z\' WHERE id=?').bind(woman.id).run();
    const result=await call('GET','/api/girl-talk/categories',{cookie:woman.cookie});
    expect(result.status).toBe(200);
    expect(result.res.headers.get('Cache-Control')).toBe('no-store');
    expect(result.json.categories.map(c=>c.slug)).toContain('motherhood');
    expect(result.json.categories.map(c=>c.slug)).toContain('wellness-tracker');
    expect(result.json.categories.map(c=>c.slug)).toContain('dancer-community');
    expect(result.json.capabilities.privatePosts).toBe(false);
    expect((await call('GET','/api/girl-talk/eligibility',{cookie:woman.cookie})).json).toEqual({isEligible:true,reason:null});
    expect((await call('GET','/girl-talk/categories',{cookie:woman.cookie})).status).toBe(200);
    expect((await call('POST','/api/girl-talk/posts',{cookie:woman.cookie,body:{body:'test'}})).status).toBe(404);
    expect((await call('GET','/api/girl-talk/categories',{cookie:other.cookie})).status).toBe(403);
  });
});
