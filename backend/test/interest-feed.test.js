import {describe,it,expect} from 'vitest';
import {call,newUser} from './helpers.js';
describe('private interest feed',()=>{
 it('uses only saved interests, includes descendants, respects blocks and clearing preferences',async()=>{
  const a=await newUser(),b=await newUser(),c=await newUser();
  const post=async(user,topic,body)=>(await call('POST','/posts',{cookie:user.cookie,body:{kind:'text',topic,body}})).json.post.id;
  const g=await post(b,'gaming-fps-and-shooters','FPS news'), h=await post(c,'history','History news');
  const unrelated=await post(c,'music','Music news');
  expect((await call('GET','/posts?interests=1')).status).toBe(401);
  const feed=async(user)=>(await call('GET','/posts?interests=1',{cookie:user.cookie})).json.posts;
  const save=async(user,interests)=>call('PUT','/interests/me',{cookie:user.cookie,body:{interests}});
  expect(await feed(a)).toEqual([]);
  expect((await save(a,['gaming','history'])).status).toBe(200);
  expect((await feed(a)).map(p=>p.id)).toEqual(expect.arrayContaining([g,h]));
  expect((await feed(a)).some(p=>p.id===unrelated)).toBe(false);
  expect(await feed(b)).toEqual([]);
  expect((await save(b,['music'])).status).toBe(200);
  expect((await feed(b)).map(p=>p.id)).toEqual([unrelated]);
  expect((await call('POST','/blocks',{cookie:a.cookie,body:{handle:b.handle}})).status).toBe(200);
  expect((await feed(a)).some(p=>p.id===g)).toBe(false);
  expect((await feed(a)).some(p=>p.id===h)).toBe(true);
  expect((await save(a,[])).status).toBe(200);expect(await feed(a)).toEqual([]);
  expect((await call('GET','/posts?interests=1&topic=gaming',{cookie:a.cookie})).status).toBe(422);
  expect((await call('GET','/posts?interests=invalid',{cookie:a.cookie})).status).toBe(422);
 });
});
