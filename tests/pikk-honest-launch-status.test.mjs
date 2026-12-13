import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/pages/shells.js',import.meta.url),'utf8');
test('launch and phase screens distinguish deployed interfaces from unverified services',()=>{
 const launch=src.slice(src.indexOf('export function renderLaunch()'),src.indexOf('export {',src.indexOf('export function renderLaunch()')));
 const phases=src.slice(src.indexOf('export function renderPhases()'),src.indexOf('export function renderNotFound'));
 assert.match(launch,/141 server topic/);assert.match(launch,/Cross-account upload and playback testing is pending/);assert.match(launch,/Verified-account submission testing/);assert.match(launch,/No real charges/);assert.match(launch,/mastermind/);
 assert.doesNotMatch(phases,/status: 'DONE'|status:'DONE'/);
 assert.match(phases,/No phase is marked complete/);assert.match(phases,/TEST MODE/);assert.match(phases,/DISABLED/);
});

test('verified security milestones remain distinct from gated agent execution',()=>{
 assert.match(src,/PIKK Sentinel and security patrol/);assert.match(src,/first five-minute production patrol record verified/);
 assert.match(src,/Production migration 0020 installed with 11 disabled identities/);
 assert.match(src,/Credentials, autonomous execution and owner stop controls remain gated/);
 assert.match(src,/Signup security disclosure/);assert.match(src,/PUBLISHED DRAFT/);
});
