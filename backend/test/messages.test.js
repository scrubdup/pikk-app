import { describe, it, expect } from 'vitest';
import { env } from 'cloudflare:test';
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

  it('allows signed-in unverified accounts to start and send both ways with persistence', async () => {
    const a=await newUser({verify:false}), b=await newUser({verify:false});
    const r=await start(a,b.handle);
    expect(r.status).toBe(201);
    const id=r.json.conversation.id;
    const reverse=await start(b,a.handle);
    expect(reverse.status).toBe(200); expect(reverse.json.conversation.id).toBe(id);
    for(const [sender,message] of [[a,'Message from A'],[b,'Message from B']]) {
      expect((await call('POST','/messages/conversations/'+id+'/messages',{cookie:sender.cookie,body:{message}})).status).toBe(201);
    }
    for(const user of [a,b]) {
      const view=await call('GET','/messages/conversations/'+id,{cookie:user.cookie});
      expect(view.status).toBe(200);
      expect(view.json.messages.map(m=>m.body)).toEqual(expect.arrayContaining(['Message from A','Message from B']));
    }
    expect((await call('POST','/messages/conversations',{body:{handle:b.handle}})).status).toBe(401);
    expect((await call('POST','/messages/conversations/'+id+'/messages',{body:{message:'Guest'}})).status).toBe(401);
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

describe('persistent message safety and history', () => {
  it('shows latest 200, pages back in chronological order, and rejects a foreign cursor', async () => {
    const a=await newUser(), b=await newUser(), outsider=await newUser();
    const id=(await start(a,b.handle)).json.conversation.id;
    const foreign=(await start(a,outsider.handle)).json.conversation.id;
    const stamp=new Date(Date.now()+1000).toISOString();
    const insert=(conversation,n)=>env.DB.prepare('INSERT INTO messages(id,conversation_id,sender_id,body,created_at) VALUES (?,?,?,?,?)').bind('msg_'+conversation+'_'+String(n).padStart(3,'0'),conversation,a.id,'Message '+n,stamp);
    // Keep D1 batch small, with identical timestamps to exercise tie ordering.
    for(let first=0;first<205;first+=40) {
      await env.DB.batch(Array.from({length:Math.min(40,205-first)},(_,i)=>insert(id,first+i)));
    }
    await insert(foreign,0).run();
    const page=await call('GET','/messages/conversations/'+id,{cookie:b.cookie});
    expect(page.status).toBe(200);
    expect(page.json.messages).toHaveLength(200);
    expect(page.json.messages[0].body).toBe('Message 5');
    expect(page.json.messages.at(-1).body).toBe('Message 204');
    expect(page.json.before).toBe(page.json.messages[0].id);
    const older=await call('GET','/messages/conversations/'+id+'?before='+encodeURIComponent(page.json.before),{cookie:b.cookie});
    expect(older.status).toBe(200);
    expect(older.json.messages.map(m=>m.body)).toEqual(Array.from({length:5},(_,i)=>'Message '+i));
    expect(older.json.before).toBeNull();
    expect((await call('GET','/messages/conversations/'+id+'?before=msg_'+foreign+'_000',{cookie:b.cookie})).status).toBe(404);
  });

  it('counts same-timestamp messages deterministically in both unread views', async()=>{
    const a=await newUser(), b=await newUser();
    const id=(await start(a,b.handle)).json.conversation.id;
    const stamp=new Date(Date.now()+1000).toISOString();
    const insert=n=>env.DB.prepare('INSERT INTO messages(id,conversation_id,sender_id,body,created_at) VALUES (?,?,?,?,?)').bind('msg_'+id+'_'+n,id,b.id,'Message',stamp).run();
    await insert('001');
    expect((await call('POST','/messages/conversations/'+id+'/read',{cookie:a.cookie,body:{}})).status).toBe(200);
    await insert('002');
    const count=await call('GET','/messages/unread-count',{cookie:a.cookie});
    const list=await call('GET','/messages/conversations',{cookie:a.cookie});
    expect(count.json.unread).toBe(1);
    expect(Number(list.json.conversations.find(c=>c.id===id).unread_count)).toBe(1);
  });

  it('denies direct thread access and read-marker writes after a block',async()=>{
    const a=await newUser(), b=await newUser();
    const id=(await start(a,b.handle)).json.conversation.id;
    await call('POST','/blocks',{cookie:b.cookie,body:{handle:a.handle}});
    expect((await call('GET','/messages/conversations/'+id,{cookie:a.cookie})).status).toBe(404);
    expect((await call('POST','/messages/conversations/'+id+'/read',{cookie:a.cookie,body:{}})).status).toBe(404);
  });

  it('hides inactive peer threads and unread counts, and prevents further sends',async()=>{
    const a=await newUser(), b=await newUser();
    const id=(await start(a,b.handle)).json.conversation.id;
    const stamp=new Date(Date.now()+1000).toISOString();
    await env.DB.prepare('INSERT INTO messages(id,conversation_id,sender_id,body,created_at) VALUES (?,?,?,?,?)').bind('msg_'+id,id,b.id,'Unread',stamp).run();
    expect((await call('GET','/messages/unread-count',{cookie:a.cookie})).json.unread).toBe(1);
    await env.DB.prepare('UPDATE users SET disabled_at=? WHERE id=?').bind(stamp,b.id).run();
    expect((await call('GET','/messages/unread-count',{cookie:a.cookie})).json.unread).toBe(0);
    expect((await call('GET','/messages/conversations',{cookie:a.cookie})).json.conversations).toEqual([]);
    expect((await call('GET','/messages/conversations/'+id,{cookie:a.cookie})).status).toBe(404);
    expect((await call('POST','/messages/conversations/'+id+'/read',{cookie:a.cookie,body:{}})).status).toBe(404);
    expect((await call('POST','/messages/conversations/'+id+'/messages',{cookie:a.cookie,body:{message:'No'}})).status).toBe(404);
  });
});
