import { describe,it,expect } from 'vitest';
import { env } from 'cloudflare:test';
import { call,newUser } from './helpers.js';
const age=async (...users)=>{for(const u of users)await env.DB.prepare('UPDATE users SET age_verified_18=1,age_verification_method=?,age_verified_at=? WHERE id=?').bind('test-provider','2026-12-04T00:00:00.000Z',u.id).run()};
describe('Men’s Room private directory',()=>{
 it('requires a real session; sandbox bearer identity does not grant access',async()=>{
   for(const p of ['eligibility','categories']){
     expect((await call('GET','/api/mens-room/'+p)).status).toBe(401);
     expect((await call('GET','/api/mens-room/'+p,{headers:{Authorization:'Bearer test-eligible'}})).status).toBe(401);
   }
 });
 it('keeps the male and female spaces separate and requires verified adults',async()=>{
   const man=await newUser({gender:'male'}),unverified=await newUser({gender:'male',verify:false}),woman=await newUser({gender:'female'}),legacy=await newUser();
   await age(unverified,woman,legacy);
   for(const [u,reason] of [[man,'age_verification_required'],[unverified,'email_verification_required'],[woman,'not_eligible'],[legacy,'not_eligible']]){
     expect((await call('GET','/api/mens-room/eligibility',{cookie:u.cookie})).json).toEqual({isEligible:false,reason});
     expect((await call('GET','/api/mens-room/categories',{cookie:u.cookie})).status).toBe(403);
   }
   await age(man);
   const result=await call('GET','/api/mens-room/categories',{cookie:man.cookie});
   expect(result.status).toBe(200);
   expect(result.res.headers.get('Cache-Control')).toBe('no-store');
   expect(result.json.categories).toHaveLength(32);
   expect(result.json.categories.map(c=>c.slug)).toEqual(expect.arrayContaining(['entertainment','fashion','fitness','fatherhood','fashion','mental-health','mentorship','wellness-tracker']));
   expect(result.json.capabilities.privateChat).toBe(false);
   expect((await call('GET','/mens-room/eligibility',{cookie:man.cookie})).json).toEqual({isEligible:true,reason:null});
   expect((await call('GET','/api/girl-talk/categories',{cookie:man.cookie})).status).toBe(403);
   expect((await call('GET','/api/mens-room/categories',{cookie:woman.cookie})).status).toBe(403);
   expect((await call('GET','/api/girl-talk/categories',{cookie:woman.cookie})).status).toBe(200);
   expect((await call('POST','/api/mens-room/posts',{cookie:man.cookie,body:{body:'test'}})).status).toBe(404);
 });
});
