import { describe, it, expect } from 'vitest';
import { env } from 'cloudflare:test';
import { signup, verifyEmail, login, loadSession } from '../src/auth.js';
import { randomToken } from '../src/crypto.js';
import { betaInviteDigest } from '../src/beta-registration.js';

describe('closed beta registration, local D1 only', () => {
  it('requires a matching unexpired invite, creates an ordinary account once, and leaves login and verification unaffected', async () => {
    const unique = crypto.randomUUID().replaceAll('-', '').slice(0, 20);
    const email = unique + '@example.invalid';
    const code = randomToken(32);
    const digest = await betaInviteDigest(email,code);
    const config = {
      DB:env.DB, COOKIE_SAMESITE:'None', EXPOSE_VERIFY_TOKEN:'true',
      PIKK_SIGNUP_INVITES_REQUIRED:'true',
      PIKK_SIGNUP_INVITE_MANIFEST:JSON.stringify([{digest,expiresAt:Date.now()+60000}]),
    };
    const req = new Request('https://test.invalid/auth/signup',{method:'POST'});
    const body={email,handle:'beta_'+unique,display_name:'Beta test',password:'testpassword9',gender:'undisclosed',invite_code:code,email_verified:true,roles:['owner']};
    await expect(signup(config,req,{...body,invite_code:'x'.repeat(43)})).rejects.toMatchObject({status:403,code:'beta_invite_required'});
    expect(await env.DB.prepare('SELECT 1 FROM credentials WHERE email=?').bind(email).first()).toBeNull();
    const created=await signup(config,req,body);
    expect(created.status).toBe(201);
    expect(created.body.roles).toEqual(['user']);
    expect(created.body.user.email_verified).toBe(false);
    expect(JSON.stringify(created.body)).not.toContain(code);
    await expect(signup(config,req,{...body,handle:'again_'+unique})).rejects.toMatchObject({status:409,code:'account_exists'});
    await verifyEmail(config,req,{token:created.body.verification.token});
    config.PIKK_SIGNUP_INVITE_MANIFEST='[]';
    const logged=await login(config,req,{email,password:body.password});
    const session=await loadSession(config,new Request('https://test.invalid/auth/me',{headers:{Cookie:logged.cookie.split(';')[0]}}));
    expect(session.user.email_verified).toBe(true);
    expect(session.roles).toEqual(['user']);
  });
});
