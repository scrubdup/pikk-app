import test from 'node:test';
import assert from 'node:assert/strict';
import { runReleaseTasks, RELEASE_STEPS, releaseMain } from '../scripts/release-check.mjs';

test('one command runs all three established checks and does not authorize launch', () => {
  const calls = [];
  const report = runReleaseTasks({ execute: args => { calls.push(args); return 0; } });
  assert.deepEqual(calls, RELEASE_STEPS.map(s => s.args));
  assert.equal(report.passed, true);
  assert.equal(report.deployAuthorized, false);
  assert.equal(report.launchVerified, false);
});
test('a failed or unstartable command cannot pass and remaining checks still run', () => {
  let n = 0;
  const report = runReleaseTasks({ execute: () => { n++; if(n===1) throw Error('cannot launch'); return n===2 ? 1 : 0; } });
  assert.equal(n, 3);
  assert.deepEqual(report.results.map(r => r.status), ['fail','fail','pass']);
  assert.equal(report.passed, false);
});
test('explicit install mode installs both lockfile trees before checks, never deploys', () => {
  const args = [];
  const report = runReleaseTasks({ install: true, execute: a => {args.push(a);return 0;} });
  assert.deepEqual(args.slice(0,2), [['ci'],['--prefix','backend','ci']]);
  assert.equal(args.length, 5);
  assert.equal(args.flat().includes('deploy'),false);
  assert.equal(report.passed,true);
});
test('rejects unknown flags and direct execution before any command', async () => {
  await assert.rejects(releaseMain(['--deploy'],{}), /Usage/);
  await assert.rejects(releaseMain([],{}), /npm run release:check/);
});
