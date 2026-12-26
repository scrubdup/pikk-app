import test from 'node:test';
import assert from 'node:assert/strict';
import {signInRetrySeconds} from '../src/api/auth-client.js';
test('sign-in cooldown honors the server duration and uses safe defaults',()=>{
  assert.equal(signInRetrySeconds({details:{retry_after_seconds:23},retryAfter:'99'}),23);
  assert.equal(signInRetrySeconds({retryAfter:'45'}),45);
  for(const value of [undefined,null,'invalid',0,-1,2.5,Infinity]) assert.equal(signInRetrySeconds({retryAfter:value}),60);
});
