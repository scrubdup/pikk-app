import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { betaInviteDigest, requireBetaInvitation } from '../backend/src/beta-registration.js';
import { randomToken } from '../backend/src/crypto.js';
import { signup } from '../backend/src/auth.js';
import { authApi } from '../src/api/auth-client.js';

const email = 'tester@example.invalid';
const code = randomToken(32);
const now = 10000;
const digest = await betaInviteDigest(email, code);
const entry = { digest, expiresAt: now + 1000 };
const cfg = (items=[entry]) => ({ PIKK_SIGNUP_INVITES_REQUIRED:'true', PIKK_SIGNUP_INVITE_MANIFEST:JSON.stringify(items) });
const deny = p => assert.rejects(p, { status:403, code:'beta_invite_required' });
const unavailable = p => assert.rejects(p, { status:503, code:'signup_unavailable' });

test('default and explicitly disabled preserve ordinary signup', async () => {
  await requireBetaInvitation({}, email);
  await requireBetaInvitation({ PIKK_SIGNUP_INVITES_REQUIRED:'false' }, email);
});
test('valid invitation is bound to normalized email; code remains case sensitive', async () => {
  await requireBetaInvitation(cfg(), ' TESTER@example.invalid ', code, now);
  await deny(requireBetaInvitation(cfg(), 'other@example.invalid', code, now));
  await deny(requireBetaInvitation(cfg(), email, 'a'.repeat(43), now));
});
test('missing, malformed, expired codes denied without leaking configuration', async () => {
  for (const missing of [undefined, null, '', 'x', {}, 'a'.repeat(44)]) await deny(requireBetaInvitation(cfg(),email,missing,now));
  await deny(requireBetaInvitation(cfg(),email,code,entry.expiresAt));
  await deny(requireBetaInvitation(cfg([]),email,code,now));
});
test('missing or malformed configuration fails closed', async () => {
  for (const bad of [
    { PIKK_SIGNUP_INVITES_REQUIRED:'TRUE' },
    { PIKK_SIGNUP_INVITES_REQUIRED:'' },
    { PIKK_SIGNUP_INVITES_REQUIRED:'true' },
    { PIKK_SIGNUP_INVITES_REQUIRED:'true', PIKK_SIGNUP_INVITE_MANIFEST:'{' },
    cfg([entry, entry]), cfg([{ digest: 'x', expiresAt: 10001 }]), cfg([{ digest:{toString:null}, expiresAt:10001 }]),
    cfg([{ ...entry, extra: 'wrong' }]), cfg([{ ...entry, expiresAt: '99999999' }]),
    cfg(Array.from({length:51}, (_,i)=>({digest:i.toString(16).padStart(64,'0'),expiresAt:10001}))),
  ]) await unavailable(requireBetaInvitation(bad,email,code,now));
});
test('invalid or missing invite is denied before signup accesses any database', async () => {
  const body={email,handle:'beta_test',display_name:'Beta Test',password:'syntheticpassword9',gender:'undisclosed'};
  let calls=0;
  const env={...cfg(), DB:{prepare(){calls++;throw new Error('unexpected database access');}}};
  const req = new Request('https://test.invalid/auth/signup',{method:'POST'});
  await deny(signup(env,req,body));
  await deny(signup(env,req,{...body,invite_code:code})); // expiry 1970
  assert.equal(calls,0);
});
test('valid invite continues to the existing duplicate account guard', async () => {
  const body={email,handle:'beta_test',display_name:'Beta Test',password:'syntheticpassword9',gender:'undisclosed',invite_code:code};
  const env={...cfg([{digest,expiresAt:Date.now()+60000}]),DB:{prepare(sql){
    assert.match(sql,/SELECT 1 FROM credentials/);
    return {bind(a,b){assert.equal(a,email);assert.equal(b,body.handle);return {first:async()=>({exists:1})};}};
  }}};
  await assert.rejects(signup(env,new Request('https://test.invalid/auth/signup',{method:'POST'}),body),{status:409,code:'account_exists'});
});
test('browser sends invite only in signup body, not URL; no invite preserves original payload', async () => {
  const oldWindow=globalThis.window, oldFetch=globalThis.fetch;
  try {
    globalThis.window={__PIKK_API_BASE__:'https://test.invalid'};
    let sent=[];
    globalThis.fetch=async(url,options)=>{
      sent.push({url,options});
      return new Response('{"ok":true}',{status:200});
    };
    const args={email,handle:'beta_test',displayName:'Beta Test',password:'syntheticpassword9',gender:'undisclosed'};
    await authApi.signup(args); await authApi.signup({...args,inviteCode:code});
    assert.equal(sent[0].url,'https://test.invalid/auth/signup');
    assert.equal(sent[1].url,sent[0].url);
    assert.equal(JSON.parse(sent[0].options.body).invite_code,undefined);
    assert.equal(JSON.parse(sent[1].options.body).invite_code,code);
    assert.equal(sent[1].options.method,'POST');
  } finally {
    globalThis.window=oldWindow;globalThis.fetch=oldFetch;
  }
});
test('UI invitation input is optional, masked, and focuses on beta denial', async () => {
  const src=await readFile(new URL('../src/pages/profile.js',import.meta.url),'utf8');
  assert.match(src,/<details id="signupBetaInvite">/);
  assert.match(src,/<input id="signupInviteCode" type="password" autocomplete="off" spellcheck="false" maxlength="43" \/>/);
  assert.match(src,/inviteCode: root\.querySelector\('#signupInviteCode'\)/);
  assert.match(src,/err\?\.code === 'beta_invite_required'/);
});
test('local generator creates unique high-entropy codes and only hashes in deployment manifest', async () => {
  const data=JSON.parse(execFileSync(process.execPath,[new URL('../scripts/create-beta-signup-invitations.mjs',import.meta.url).pathname],{input:' FIRST@example.invalid\nsecond@example.invalid\nFIRST@example.invalid\n',encoding:'utf8'}));
  assert.equal(data.invitations.length,2);
  assert.equal(data.manifest.length,2);
  assert.notEqual(data.invitations[0].code,data.invitations[1].code);
  for (const [i,invite] of data.invitations.entries()) {
    assert.match(invite.code,/^[A-Za-z0-9_-]{43}$/);
    assert.equal(data.manifest[i].digest,await betaInviteDigest(invite.email,invite.code));
    assert.equal(Object.keys(data.manifest[i]).sort().join(','),'digest,expiresAt');
    await requireBetaInvitation(cfg(data.manifest),invite.email,invite.code);
  }
});
