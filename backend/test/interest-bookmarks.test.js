import {describe,it,expect} from 'vitest';
import {call,newUser} from './helpers.js';
describe('private canonical post bookmarks',()=>{
 it('saves idempotently, isolates accounts and hides inaccessible posts',async()=>{
  const a=await newUser(),b=await newUser();
  const p=await call('POST','/posts',{cookie:b.cookie,body:{kind:'text',topic:'gaming',body:'Save this gaming post'}});
  expect(p.status).toBe(201);const id=p.json.post.id;
  const act=(method,user)=>call(method,'/posts/'+id+'/bookmark',{cookie:user.cookie});
  const list=async(user)=>(await call('GET','/posts?bookmarks=1',{cookie:user.cookie})).json.posts;
  expect((await call('GET','/posts?bookmarks=1')).status).toBe(401);
  expect((await act('POST',a)).status).toBe(200);expect((await act('POST',a)).status).toBe(200);
  expect((await list(a)).map(p=>p.id)).toEqual([id]);expect(await list(b)).toEqual([]);
  expect((await call('GET','/posts?topic=gaming',{cookie:a.cookie})).json.posts.find(p=>p.id===id).bookmarked_by_me).toBe(1);
  expect((await act('DELETE',a)).status).toBe(200);expect(await list(a)).toEqual([]);
  await act('POST',a);
  expect((await call('POST','/blocks',{cookie:a.cookie,body:{handle:b.handle}})).status).toBe(200);
  expect(await list(a)).toEqual([]);expect((await act('POST',a)).status).toBe(403);
  expect((await act('DELETE',a)).status).toBe(200);
  expect((await call('GET','/posts?bookmarks=1&interests=1',{cookie:a.cookie})).status).toBe(422);
 });
});
