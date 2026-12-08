import {describe,it,expect} from 'vitest';
import {env} from 'cloudflare:test';
import {newUser,call,freshIp} from './helpers.js';
describe('account session security',()=>{
 it('requires authentication and current password, revokes only other sessions of the same account',async()=>{
   const u=await newUser(),other=await newUser();
   const second=await call('POST','/auth/login',{body:{email:u.email,password:u.password},ip:freshIp()});
   expect(second.status).toBe(200);
   const third=await call('POST','/auth/login',{body:{email:u.email,password:u.password},ip:freshIp()});
   expect(third.status).toBe(200);
   expect((await call('GET','/auth/sessions')).status).toBe(401);
   expect((await call('GET','/auth/sessions',{cookie:u.cookie})).json).toEqual({other_active_sessions:2});
   const post=(password,cookie=u.cookie)=>call('POST','/auth/sessions/revoke-others',{cookie,body:{password},ip:freshIp()});
   expect((await post('wrong password')).status).toBe(401);
   expect((await call('GET','/auth/me',{cookie:second.cookie})).status).toBe(200);
   expect((await call('POST','/auth/sessions/revoke-others',{cookie:u.cookie,body:{password:u.password},origin:'https://untrusted.example.test'})).status).toBe(403);
   const result=await post(u.password);expect(result.status).toBe(200);expect(result.json).toEqual({ok:true,revoked:2});
   expect((await call('GET','/auth/me',{cookie:second.cookie})).status).toBe(401);
   expect((await call('GET','/auth/me',{cookie:third.cookie})).status).toBe(401);
   expect((await call('GET','/auth/me',{cookie:u.cookie})).status).toBe(200);
   expect((await call('GET','/auth/me',{cookie:other.cookie})).status).toBe(200);
   expect((await call('GET','/auth/sessions',{cookie:u.cookie})).json).toEqual({other_active_sessions:0});
   expect((await post(u.password)).json).toEqual({ok:true,revoked:0});
   const audit=await env.DB.prepare("SELECT meta FROM audit_log WHERE action='auth.sessions_revoked' AND actor_id=?").bind(u.id).all();
   expect(audit.results.length).toBe(2);expect(JSON.stringify(audit.results)).not.toContain(u.password);
 });
 it('rejects invalid password input and limits repeated attempts',async()=>{
   const u=await newUser();
   const post=body=>call('POST','/auth/sessions/revoke-others',{cookie:u.cookie,body,ip:freshIp()});
   expect((await post({})).status).toBe(422);
   expect((await post({password:'x'.repeat(257)})).status).toBe(422);
   for(let i=0;i<3;i++)expect((await post({password:'bad'})).status).toBe(401);
   expect((await post({password:'bad'})).status).toBe(429);
 });
});
