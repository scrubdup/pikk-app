import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../src/pages/'+p,import.meta.url),'utf8');
test('actual account creation and role signup both show the shared security notice',()=>{
  const profile=read('profile.js'), shells=read('shells.js');
  assert.match(profile,/\$\{renderSignupSecurityNotice\(\)\}\s*<button[^>]*id="signupAccountBtn"/);
  assert.match(shells,/export function renderSignup\(\)[\s\S]*?\$\{renderSignupSecurityNotice\(\)\}/);
});
test('notice is a draft, limits liability only as permitted, preserves rights and required notification',()=>{
  const legal=read('legal.js');
  assert.match(legal,/Draft — pending legal review/);
  assert.match(legal,/To the extent permitted by applicable law/);
  assert.match(legal,/Nothing in this notice waives rights or remedies/);
  assert.match(legal,/notifications when required by law/);
  assert.match(legal,/data-signup-security-notice/);
  assert.match(legal,/Terms \(draft\)/);
  assert.match(legal,/Privacy \(draft\)/);
});
