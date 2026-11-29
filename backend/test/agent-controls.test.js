import { env } from 'cloudflare:test';
import { expect, it } from 'vitest';
import { enqueue, claim } from '../src/jobs.js';
import { runScheduled } from '../src/heartbeat.js';
import { call, staff, newUser, post } from './helpers.js';

it('isolates service identities, records denials, revokes credentials and keeps PIKK online', async () => {
  const owner = await staff('owner');
  const admin = await staff('admin');
  const control = '/admin/ops/agents';
  const emergency = '/owner/emergency/agents';

  async function issue(id) {
    const response = await call('POST', control + '/' + id + '/credential', { cookie: owner.cookie });
    expect(response.status).toBe(201);
    return { Authorization: 'Bearer ' + response.json.token };
  }

  const support = await issue('ai-support');
  const supervisor = await issue('pikk-supervisor');
  expect(support.Authorization).not.toBe(supervisor.Authorization);
  expect((await call('POST', '/agents/heartbeat', { headers: support })).status).toBe(200);
  for (const path of ['/payments/payout-settings', '/auth/me', '/admin/audit']) {
    expect((await call('GET', path, { headers: support, cookie: owner.cookie })).status).toBe(403);
  }
  const denials = await env.DB.prepare(
    "SELECT COUNT(*) AS n FROM audit_log WHERE action='agent.denied' AND target='ai-support'",
  ).first();
  expect(denials.n).toBe(3);

  expect((await call('POST', control + '/ai-support/disable', { cookie: owner.cookie })).status).toBe(200);
  expect((await call('POST', '/agents/heartbeat', { headers: support })).status).toBe(401);
  expect((await call('POST', '/agents/heartbeat', { headers: supervisor })).status).toBe(200);
  const history = await env.DB.prepare("SELECT id FROM audit_log WHERE action='agent.heartbeat' AND target='ai-support'").first();
  expect(history).toBeTruthy();

  const master = await issue('master-mind');
  const job = await enqueue(env, { kind: 'db-check', key: 'beta-check' });
  expect(await claim(env, job.id)).toBeTruthy();
  expect((await call('POST', emergency + '/master-mind/disable', { cookie: admin.cookie })).status).toBe(403);
  expect((await call('POST', emergency + '/master-mind/disable', { cookie: owner.cookie })).status).toBe(200);
  expect((await call('GET', control, { cookie: owner.cookie })).status).toBe(409);
  expect((await runScheduled(env)).skipped).toBe('agent_disabled');
  expect((await env.DB.prepare('SELECT state FROM jobs WHERE id=?').bind(job.id).first()).state).toBe('dead');
  expect((await call('POST', '/agents/heartbeat', { headers: master })).status).toBe(401);
  expect((await call('POST', emergency + '/pikk-supervisor/disable', { cookie: owner.cookie })).status).toBe(200);
  expect((await call('POST', '/agents/heartbeat', { headers: supervisor })).status).toBe(401);
  expect((await call('GET', '/owner/emergency/alerts', { cookie: admin.cookie })).status).toBe(403);
  const alerts = await call('GET', '/owner/emergency/alerts', { cookie: owner.cookie });
  expect(alerts.json.alerts.map(alert => alert.agent_id).sort()).toEqual(['ai-support', 'master-mind', 'pikk-supervisor']);

  const a = await newUser();
  const b = await newUser({ verify: false });
  expect(await post(a)).toBeTruthy();
  const chat = await call('POST', '/messages/conversations', { cookie: b.cookie, body: { handle: a.handle } });
  expect(chat.status).toBe(201);
  const id = chat.json.conversation.id;
  expect((await call('POST', '/messages/conversations/' + id + '/messages', {
    cookie: b.cookie, body: { message: 'Chat remains online' },
  })).status).toBe(201);
});
