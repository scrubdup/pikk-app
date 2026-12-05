import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/pages/shells.js',import.meta.url),'utf8');
test('launch and phase screens distinguish deployed interfaces from unverified services',()=>{
 const launch=src.slice(src.indexOf('export function renderLaunch()'),src.indexOf('export {',src.indexOf('export function renderLaunch()')));
 const phases=src.slice(src.indexOf('export function renderPhases()'),src.indexOf('export function renderNotFound'));
 assert.match(launch,/141 server topic/);assert.match(launch,/ACTIVATION HOLD/);assert.match(launch,/No real charges/);assert.match(launch,/mastermind/);
 assert.doesNotMatch(phases,/status: 'DONE'|status:'DONE'/);
 assert.match(phases,/No phase is marked complete/);assert.match(phases,/TEST MODE/);assert.match(phases,/DISABLED/);
});
