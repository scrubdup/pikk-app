import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const page=readFileSync(new URL('../src/pages/creator-rights-policy.js',import.meta.url),'utf8');
const main=readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
test('creator rights route is registered',()=>{
 assert.match(main,/\/creator-rights/);
 assert.match(main,/renderCreatorRightsPolicy/);
 assert.match(main,/creator-rights-policy\.css/);
});
test('policy lists prohibited conduct and draft disclaimer',()=>{
 assert.match(page,/creator-rights-item/);
 assert.match(page,/Policy preview/);
 assert.match(page,/Unlicensed uploads/);
 assert.match(page,/Ban and takedown evasion/);
});
