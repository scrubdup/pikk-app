import test from 'node:test';
import assert from 'node:assert/strict';
import { runPhase1 } from '../scripts/phase1-readiness.mjs';

const api = 'https://api.example.invalid';
const app = 'https://app.example.invalid';
const keys = ['email_delivery','media_storage','media_backup','vault_signing','payments_webhook','membership_billing'];
function fixture({ missing = [], guestStatus = 401, wrongCors = false, attackerAllowed = false, unhealthy = false, malformed = false, networkDown = false } = {}) {
  const sent = [];
  const fetcher = async (url, opt) => {
    sent.push([url, opt]);
    assert.equal(opt.credentials, 'omit');
    assert.equal(opt.redirect, 'error');
    assert.ok(['GET','OPTIONS'].includes(opt.method));
    assert.equal(url.origin, api);
    assert.ok(!opt.headers.Cookie && !opt.headers.Authorization && !opt.body);
    if (networkDown) throw Error('secret-test-string');
    if (opt.method === 'OPTIONS') {
      const approved = opt.headers.Origin === app;
      const ok = approved || attackerAllowed;
      return new Response(null, { status: approved ? 204 : ok ? 204 : 403, headers: ok ? {
        'Access-Control-Allow-Origin': wrongCors ? '*' : opt.headers.Origin, 'Access-Control-Allow-Credentials': 'true'
      } : {} });
    }
    const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
    if (url.pathname === '/health') return new Response(JSON.stringify({
      ok: !unhealthy, service:'pikk-api', capabilities: { database:true, auth:true },
      activation_readiness: Object.fromEntries(keys.filter(k => !(malformed && k === 'vault_signing')).map(k => [k, { configured: !missing.includes(k), missing: ['secret-test-string'] }]))
    }), {headers});
    return new Response(JSON.stringify({error:{ code: 'unauthenticated', message:'secret-test-string' }}), {status:guestStatus,headers});
  };
  return {fetcher,sent};
}
async function run(options) {
  const {fetcher,sent}=fixture(options);
  const result=await runPhase1({api,app,fetcher});
  assert.equal(sent.length,9);
  assert.equal(result.launchVerified,false);
  assert.doesNotMatch(JSON.stringify(result), /secret-test-string/);
  return result;
}
test('configured public checks pass but launch is never certified', async () => {
  const r=await run({missing:['membership_billing','payments_webhook']});
  assert.equal(r.result,'public_preflight_passed');
  assert.equal(r.checks.filter(c=>c.status==='deferred').length,2);
});
test('missing email and Vault signing block release',async()=>{
  const r=await run({missing:['email_delivery','vault_signing']});
  assert.equal(r.result,'configuration_blocked');
  assert.equal(r.checks.filter(c=>c.status==='blocked').length,2);
});
for (const [name,options] of Object.entries({ guestExposure:{guestStatus:200}, missingSchema:{malformed:true}, badIdentity:{unhealthy:true}, wildcard:{wrongCors:true}, unapprovedOrigin:{attackerAllowed:true}, unavailable:{networkDown:true} })) {
  test(name+' fails closed',async()=>assert.equal((await run(options)).result,'failed_or_unverified'));
}
test('invalid input rejects before any request',async()=>{
  for (const value of ['http://example.invalid','https://user:password@example.invalid','https://example.invalid/path','https://example.invalid?token=x',undefined]) {
    await assert.rejects(runPhase1({api:value,app,fetcher:async()=>assert.fail('unexpected request')}));
  }
});
