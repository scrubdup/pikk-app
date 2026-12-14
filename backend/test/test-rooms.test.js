import {expect,it} from 'vitest';
import {newUser,call} from './helpers.js';

it('discovers paid tennis rooms, charges once, retains private chat and protects other rooms from overspend',async()=>{
  const seller=await newUser(), buyer=await newUser(), guest=await newUser();
  const request=(user,method,path,body)=>call(method,'/test-rooms'+path,{cookie:user.cookie,body});
  const listing={category:'Tennis',title:'Match discussion',kind:'room',price:60};
  const {json:{id}}=await request(seller,'POST','',listing);
  expect((await request(buyer,'GET','?category=tennis')).json.rooms.map(r=>r.id)).toContain(id);
  expect((await request(buyer,'GET','?owner='+seller.handle)).json.rooms.map(r=>r.id)).toContain(id);
  const path='/'+id;
  await Promise.all([request(buyer,'POST',path+'/join'),request(buyer,'POST',path+'/join')]);
  const account=(await request(buyer,'GET','')).json;
  expect(account.wallet.balance).toBe(40);expect(account.receipts).toHaveLength(1);
  expect((await request(seller,'GET','')).json.wallet.earnings).toBe(60);
  expect((await request(buyer,'POST',path+'/messages',{body:'First serve'})).status).toBe(201);
  expect((await request(seller,'POST',path+'/messages',{body:'Ready'})).status).toBe(201);
  expect((await request(buyer,'GET',path)).json.messages.map(m=>m.body)).toEqual(['First serve','Ready']);
  expect((await request(guest,'GET',path)).json).toMatchObject({admitted:false,messages:[]});
  expect((await request(guest,'POST',path+'/messages',{body:'No access'})).status).toBe(403);
  const second=await request(seller,'POST','',{...listing,kind:'topic'});
  expect((await request(buyer,'POST','/'+second.json.id+'/join')).status).toBe(409);
});
it('shares channel messages and replies across sessions while isolating channels',async()=>{
 const a=await newUser(),b=await newUser(),path='/test-rooms/lounge/conversation';
 await call('POST',path,{cookie:a.cookie,body:{body:'Community question'}});
 const original=(await call('GET',path,{cookie:b.cookie})).json.messages.at(-1);
 expect(original.handle).toBe(a.handle);
 expect((await call('POST',path,{cookie:b.cookie,body:{body:'Answer',reply_to:original.id}})).status).toBe(201);
 expect((await call('GET',path,{cookie:a.cookie})).json.messages.at(-1)).toMatchObject({handle:b.handle,reply_to:original.id});
 expect((await call('POST','/test-rooms/lounge/listening',{cookie:b.cookie,body:{body:'Wrong channel',reply_to:original.id}})).status).toBe(422);
 expect((await call('GET','/test-rooms/lounge/backstage',{cookie:b.cookie})).status).toBe(404);
});
it('shows all shared media types and scheduled rooms in the chosen category and creator profile',async()=>{
 const a=await newUser(),b=await newUser();
 for(const kind of ['post','video','short','photo']){
  expect((await call('POST','/test-rooms/posts',{cookie:a.cookie,body:{kind,title:kind+' about tennis',category:'Tennis',url:'https://example.org/media'}})).status).toBe(201);
 }
 await call('POST','/test-rooms',{cookie:a.cookie,body:{kind:'room',title:'Watch along',category:'Tennis',price:0,starts_at:'2027-01-01T14:00:00Z'}});
 for(const q of ['category=tennis','owner='+a.handle]){
  const {json}=await call('GET','/test-rooms?'+q,{cookie:b.cookie});
  expect(json.posts.map(p=>p.kind).sort()).toEqual(['photo','post','short','video']);
  expect(json.rooms[0].starts_at).toBe('2027-01-01T14:00:00.000Z');
 }
 expect((await call('GET','/test-rooms?category=Gaming',{cookie:b.cookie})).json.posts).toHaveLength(0);
});

it('keeps external broadcasts on supported providers without starting paid streams', async () => {
  const host = await newUser(), viewer = await newUser();
  const body = {category:'external live', title:'Test broadcast', kind:'video'};
  const publish = url => call('POST','/test-rooms/posts',{cookie:host.cookie,body:{...body,url}});
  expect((await publish('https://customer.example.cloudflarestream.com/video')).status).toBe(422);
  expect((await publish('https://www.youtube.com.example.org/live/abcdefghijk')).status).toBe(422);
  expect((await publish('https://youtube.com/live/abcdefghijk?source=test')).status).toBe(201);
  const {json} = await call('GET','/test-rooms?category=External%20Live',{cookie:viewer.cookie});
  expect(json.posts).toHaveLength(1);
  expect(json.posts[0].url).toBe('https://www.youtube.com/live/abcdefghijk');
});

it('shares public Facebook, TikTok and X broadcast links across accounts', async () => {
  const host = await newUser(), viewer = await newUser();
  const options = url => ({cookie:host.cookie,body:{category:'External Live',kind:'video',title:'Live test',url}});
  for (const url of [
    'https://www.facebook.com/watch/?v=1234',
    'https://fb.watch/abCdef_/',
    'https://www.tiktok.com/@pikk/live?share=1',
    'https://twitter.com/i/broadcasts/AbCdE123',
  ]) expect((await call('POST','/test-rooms/posts',options(url))).status).toBe(201);
  expect((await call('POST','/test-rooms/posts',options('https://x.com/pikk'))).status).toBe(422);
  const {json} = await call('GET','/test-rooms?category=External%20Live',{cookie:viewer.cookie});
  expect(json.posts.filter(post => post.handle === host.handle).map(post => post.url).sort()).toEqual([
    'https://fb.watch/abCdef_/',
    'https://www.facebook.com/watch/?v=1234',
    'https://www.tiktok.com/@pikk/live',
    'https://x.com/i/broadcasts/AbCdE123',
  ]);
});

it('keeps the broadcast room link stable when its host changes provider', async () => {
  const host = await newUser(), viewer = await newUser();
  const link = (url) => ({category:'External Live',kind:'video',title:'Marathon',url});
  const start = await call('POST','/test-rooms/posts',{cookie:host.cookie,body:link('https://www.kick.com/Pikk_Test/?source=x')});
  expect(start.status).toBe(201);
  const room = '/test-rooms/broadcasts/'+start.json.id;
  const read = await call('GET',room,{cookie:viewer.cookie});
  expect(read.json.broadcast).toMatchObject({url:'https://kick.com/pikk_test',can_edit:0});
  const update = {title:'Marathon',url:'https://twitch.tv/pikk_test'};
  expect((await call('PUT',room,{cookie:viewer.cookie,body:update})).status).toBe(404);
  expect((await call('PUT',room,{cookie:host.cookie,body:update})).status).toBe(200);
  expect((await call('GET',room,{cookie:viewer.cookie})).json.broadcast.url).toBe('https://www.twitch.tv/pikk_test');
});

it('connects a followed creator to broadcast activity, Lounge, music and merch across accounts', async () => {
  const creator = await newUser(), fan = await newUser(), other = await newUser();
  const send = (user, method, path, body) => call(method, path, {cookie:user.cookie, body});
  expect((await send(fan,'POST','/follows',{handle:creator.handle})).status).toBe(200);
  const music = {category:'Music',kind:'post',title:'New song',url:'https://example.org/song'};
  const merch = {category:'Merch',kind:'post',title:'Tour hoodie',url:'https://example.org/hoodie'};
  const live = {category:'External Live',kind:'video',title:'Listening party',url:'https://twitch.tv/pikk_test'};
  for (const post of [music,merch]) {
    expect((await send(creator,'POST','/test-rooms/posts',post)).status).toBe(201);
  }
  const broadcast = await send(creator,'POST','/test-rooms/posts',live);
  expect(broadcast.status).toBe(201);
  const lounge = await send(creator,'POST','/test-rooms',{category:'Lounge',kind:'room',title:'Creator Lounge',price:0});
  expect(lounge.status).toBe(201);
  const path = '/test-rooms/followed-broadcasts';
  const {json: {alerts}} = await send(fan,'GET',path);
  expect(alerts).toEqual([expect.objectContaining({id:broadcast.json.id,title:live.title})]);
  expect((await send(other,'GET',path)).json.alerts).toEqual([]);
  expect((await send(fan,'GET','/test-rooms/broadcasts/'+alerts[0].id)).json.broadcast.title).toBe(live.title);
  expect((await send(fan,'GET','/test-rooms/'+lounge.json.id)).json.admitted).toBe(true);
  const profile = (await send(fan,'GET','/test-rooms?owner='+creator.handle)).json;
  expect((await send(fan,'GET','/test-rooms?q=hoodie')).json.posts.map(post => post.title)).toEqual(['Tour hoodie']);
  expect(profile.posts).toEqual(expect.arrayContaining([
    expect.objectContaining({category:'Music',url:music.url}),
    expect.objectContaining({category:'Merch',url:merch.url}),
  ]));
});
