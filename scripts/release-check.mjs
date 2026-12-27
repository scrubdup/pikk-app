// One-command release evidence collector. Never deploys, migrates, enables flags, or writes production data.
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { runPhase1 } from './phase1-readiness.mjs';

export const RELEASE_STEPS = Object.freeze([
  { name: 'Frontend regressions', args: ['test'] },
  { name: 'Production frontend build', args: ['run', 'build'] },
  { name: 'Worker and local D1 tests', args: ['--prefix', 'backend', 'test'] },
]);

export function runReleaseTasks({ execute, install = false, onResult = () => {} }) {
  const steps = install ? [
    { name: 'Frontend dependency install', args: ['ci'] },
    { name: 'Worker dependency install', args: ['--prefix', 'backend', 'ci'] },
    ...RELEASE_STEPS
  ] : RELEASE_STEPS;
  const results = [];
  for (const step of steps) {
    let passed = false;
    try { passed = execute([...step.args]) === 0; } catch { /* fail closed */ }
    const result = { name: step.name, status: passed ? 'pass' : 'fail' };
    results.push(result);
    onResult(result);
  }
  return { results, passed: results.every(r => r.status === 'pass'), deployAuthorized: false, launchVerified: false };
}

export async function releaseMain(args, env = process.env) {
  if (args.some(arg => !['--install', '--live'].includes(arg))) throw Error('Usage: npm run release:check -- [--install] [--live]');
  if (!env.npm_execpath) throw Error('Run via npm run release:check, not directly.');
  const report = runReleaseTasks({
    install: args.includes('--install'),
    execute: npmArgs => spawnSync(process.execPath, [env.npm_execpath, ...npmArgs], { stdio: 'inherit', cwd: process.cwd(), env }).status,
    onResult: result => console.log('[release]', result.name, result.status),
  });
  let live = null;
  if (args.includes('--live')) {
    try { live = await runPhase1({ api: env.PIKK_API_URL, app: env.PIKK_APP_ORIGIN }); }
    catch { live = { result: 'configuration_blocked', checks: [], launchVerified: false }; }
  }
  console.log(JSON.stringify({
    ...report, live,
    scope: [
      'Account security and agent permissions: review Worker auth/agent tests; verify real owner/non-owner roles and recovery separately.',
      'Profile, messaging and social: review regression/Worker tests; verify two independent signed-in accounts.',
      'Design and responsive UI: CI screenshots and human visual review required for affected routes.',
      'Creator Studio and media: verify disposable upload/playback/access/deletion and backup/restore; no real media used here.',
      'Livestream and Broadcast: real stream, provider consent, relay, disconnect/reconnect and viewing tests required; demos are not live.',
      'Final beta: verify email delivery, age/consent and moderation, invite enrollment, real-device and tester acceptance; no public activation here.'
    ],
    deployment: 'Manual GitHub review and passing affected CI gates before merge; verify Pages/Worker live separately.',
    deferred: 'Isolated INFINITY inference hardware, public AI, billing and paid infrastructure.'
  }, null, 2));
  return report.passed && (!args.includes('--live') || live?.result === 'public_preflight_passed') ? 0 : 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { process.exitCode = await releaseMain(process.argv.slice(2)); }
  catch (err) { console.error(err?.message || 'Release command failed'); process.exitCode = 64; }
}
