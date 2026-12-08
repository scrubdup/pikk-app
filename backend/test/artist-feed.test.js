import {describe,it,expect} from 'vitest';
import {call,newUser,post} from './helpers.js';
describe('artist posts feed',()=>{
 it('filters declared artists, excludes blocked accounts, rejects conflicting filters',async()=>{
  const viewer=await newUser(), artist=await newUser(), member=await newUser();
  expect((await call('POST','/account/signup-roles',{cookie:artist.cookie,body:{signup_roles:['member','artist']}})).status).toBe(200);
  const artistPost=await post(artist,'Studio update'), memberPost=await post(member,'Regular update');
  const feed=()=>call('GET','/posts?artists=1',{cookie:viewer.cookie});
  expect((await feed()).json.posts.map(p=>p.id)).toContain(artistPost);
  expect((await feed()).json.posts.map(p=>p.id)).not.toContain(memberPost);
  expect((await call('GET','/posts?artists=1')).status).toBe(401);
  expect((await call('GET','/posts?artists=1&interests=1',{cookie:viewer.cookie})).status).toBe(422);
  expect((await call('POST','/blocks',{cookie:viewer.cookie,body:{handle:artist.handle}})).status).toBe(200);
  expect((await feed()).json.posts.map(p=>p.id)).not.toContain(artistPost);
 });
});
