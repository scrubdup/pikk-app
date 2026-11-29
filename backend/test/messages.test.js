import { describe, it, expect } from 'vitest';
import { call, newUser, freshIp } from './helpers.js';

async function start(a, handle) {
  return call('POST', '/messages/conversations', {
    cookie: a.cookie,
    ip: freshIp(),
    body: { handle },
  });
}

describe('persistent messages', () => {
  it('creates and reuses a two-person conversation', async () => {
    const a = await newUser();
    const b = await newUser();
    const first = await start(a, b.handle);
    expect(first.status).toBe(201);
    expect(first.json.conversation.peer.handle).toBe(b.handle);
    const again = await start(a, b.handle);
    expect(again.status).toBe(200);
    expect(again.json.conversation.id).toBe(first.json.conversation.id);
  });

  it('persists messages and exposes them only to conversation members', async () => {
    const a = await newUser();
    const b = await newUser();
    const outsider = await newUser();
    const convo = await start(a, b.handle);
    const id = convo.json.conversation.id;

    const sent = await call('POST', '/messages/conversations/' + id + '/messages', {
      cookie: a.cookie,
      ip: freshIp(),
      body: { message: 'Persistent private message from A.' },
    });
    expect(sent.status).toBe(201);

    const bView = await call('GET', '/messages/conversations/' + id, { cookie: b.cookie, ip: freshIp() });
    expect(bView.status).toBe(200);
    expect(bView.json.messages.some(m => m.body === 'Persistent private message from A.')).toBe(true);

    const outsiderView = await call('GET', '/messages/conversations/' + id, { cookie: outsider.cookie, ip: freshIp() });
    expect(outsiderView.status).toBe(404);

    const outsiderSend = await call('POST', '/messages/conversations/' + id + '/messages', {
      cookie: outsider.cookie,
      ip: freshIp(),
      body: { message: 'Should never enter this thread.' },
    });
    expect(outsiderSend.status).toBe(404);
  });

  it('lists conversations with latest-message preview and marks read', async () => {
    const a = await newUser();
    const b = await newUser();
    const convo = await start(a, b.handle);
    const id = convo.json.conversation.id;
    await call('POST', '/messages/conversations/' + id + '/messages', {
      cookie: b.cookie,
      ip: freshIp(),
      body: { message: 'Latest message preview.' },
    });

    const list = await call('GET', '/messages/conversations', { cookie: a.cookie, ip: freshIp() });
    expect(list.status).toBe(200);
    const row = list.json.conversations.find(c => c.id === id);
    expect(row).toBeTruthy();
    expect(row.peer_handle).toBe(b.handle);
    expect(row.last_message).toBe('Latest message preview.');

    const read = await call('POST', '/messages/conversations/' + id + '/read', {
      cookie: a.cookie,
      ip: freshIp(),
      body: {},
    });
    expect(read.status).toBe(200);
    expect(read.json.last_read_message_id).toBeTruthy();
  });

  it('enforces block relationships on conversation creation and sending', async () => {
    const a = await newUser();
    const b = await newUser();

    const convo = await start(a, b.handle);
    const id = convo.json.conversation.id;

    const blocked = await call('POST', '/blocks', {
      cookie: b.cookie,
      ip: freshIp(),
      body: { handle: a.handle },
    });
    expect(blocked.status).toBe(200);

    const newAttempt = await start(a, b.handle);
    expect(newAttempt.status).toBe(403);
    expect(newAttempt.json.error.code).toBe('blocked');

    const sendAttempt = await call('POST', '/messages/conversations/' + id + '/messages', {
      cookie: a.cookie,
      ip: freshIp(),
      body: { message: 'Blocked message must not send.' },
    });
    expect(sendAttempt.status).toBe(403);
    expect(sendAttempt.json.error.code).toBe('blocked');
  });

  it('requires a session and persists messages in both directions for unverified users', async () => {
    async function signIn(handle) {
      const email = handle + '@example.com';
      const password = 'local test passphrase 42';
      const signup = await call('POST', '/auth/signup', {
        ip: freshIp(), body: { handle, email, password, display_name: handle, gender: 'undisclosed' },
      });
      expect(signup.status).toBe(201);
      const login = await call('POST', '/auth/login', { ip: freshIp(), body: { email, password } });
      expect(login.status).toBe(200);
      return { handle, cookie: login.cookie };
    }
    const a = await signIn('pikk_tester_01');
    const b = await signIn('pikk_tester_02');
    expect((await start({}, b.handle)).status).toBe(401);
    const first = await start(a, b.handle);
    expect(first.status).toBe(201);
    const { id } = first.json.conversation;
    const reverse = await start(b, a.handle);
    expect(reverse.status).toBe(200);
    expect(reverse.json.conversation.id).toBe(id);

    const thread = '/messages/conversations/' + id;
    for (const sender of [a, b]) {
      const sent = await call('POST', thread + '/messages', {
        cookie: sender.cookie, ip: freshIp(), body: { message: 'From ' + sender.handle },
      });
      expect(sent.status).toBe(201);
    }
    expect((await call('POST', thread + '/messages', {
      ip: freshIp(), body: { message: 'Anonymous' },
    })).status).toBe(401);

    for (const reader of [a, b]) {
      const refreshed = await call('GET', thread, { cookie: reader.cookie, ip: freshIp() });
      expect(refreshed.status).toBe(200);
      expect(refreshed.json.messages.map(m => m.body).sort()).toEqual(
        [a, b].map(sender => 'From ' + sender.handle).sort(),
      );
    }
  });

  it('tracks persistent unread counts and clears them after mark read', async () => {
    const a=await newUser();
    const b=await newUser();
    const convo=await start(a,b.handle);
    const id=convo.json.conversation.id;

    await call('POST','/messages/conversations/'+id+'/messages',{
      cookie:b.cookie,ip:freshIp(),body:{message:'Unread backend message.'}
    });

    let count=await call('GET','/messages/unread-count',{cookie:a.cookie,ip:freshIp()});
    expect(count.status).toBe(200);
    expect(count.json.unread).toBe(1);

    const list=await call('GET','/messages/conversations',{cookie:a.cookie,ip:freshIp()});
    const row=list.json.conversations.find(c=>c.id===id);
    expect(Number(row.unread_count)).toBe(1);

    await call('POST','/messages/conversations/'+id+'/read',{cookie:a.cookie,ip:freshIp(),body:{}});
    count=await call('GET','/messages/unread-count',{cookie:a.cookie,ip:freshIp()});
    expect(count.json.unread).toBe(0);
  });

});
