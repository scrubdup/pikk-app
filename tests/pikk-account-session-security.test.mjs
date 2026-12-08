import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const page=readFileSync(new URL('../src/pages/settings.js',import.meta.url),'utf8');
const client=readFileSync(new URL('../src/api/auth-client.js',import.meta.url),'utf8');
test('account security uses real session API and current password, not mock sessions',()=>{
 assert.match(page,/Account security/);assert.match(page,/apiMode&&user\?\.authSource==='backend'/);
 assert.match(page,/type="password" autocomplete="current-password"/);
 assert.match(page,/authApi\.sessions\(\)/);assert.match(page,/authApi\.revokeOtherSessions\(value\)/);
 assert.match(page,/password\.value=''/);assert.match(page,/sessionForm\.hidden=true/);
 assert.match(client,/request\('\/auth\/sessions'\)/);assert.match(client,/request\('\/auth\/sessions\/revoke-others',\{method:'POST',body:\{password\}\}\)/);
});
