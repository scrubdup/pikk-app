import { describe,it,expect } from 'vitest';
import { call,newUser } from './helpers.js';
describe('topic posts reuse canonical posts and moderation',()=>{
 it('catalog includes gaming subgenres and rejects bad topics',async()=>{
  const c=await call('GET','/interests/topics'); expect(c.status).toBe(200);expect(c.json.topics.some(t=>t.id==='gaming-fps-and-shooters'&&t.parent==='gaming')).toBe(true);
  const a=await newUser();expect((await call('GET','/posts?topic=invalid',{cookie:a.cookie})).status).toBe(422);
  expect((await call('POST','/posts',{cookie:a.cookie,body:{kind:'text',body:'bad',topic:'invalid'}})).status).toBe(422);
 });
 it('expanded community categories are persistent canonical posts',async()=>{
  const a=await newUser(),b=await newUser();
  const c=await call('GET','/interests/topics');
  for(const topic of ['talk','news-world','politics-elections','opportunities-jobs','events-concerts','reviews-music','financial-literacy-budgeting','talent-mixing','cooking-world-cuisine','technology-coding','technology-ai-agents','technology-prompts','news-crypto','news-hip-hop','news-streamers','news-fashion','news-automotive','fitness-workouts']){
   expect(c.json.topics.some(t=>t.id===topic)).toBe(true);
   const p=await call('POST','/posts',{cookie:a.cookie,body:{kind:'text',body:'Discussion in '+topic,topic}});expect(p.status).toBe(201);
   const feed=await call('GET','/posts?topic='+topic,{cookie:b.cookie});expect(feed.status).toBe(200);expect(feed.json.posts.some(x=>x.id===p.json.post.id)).toBe(true);
  }
 });
 it('filters topics, includes children in parent, uses same posts, likes, comments and blocks',async()=>{
  const a=await newUser(),b=await newUser();
  const p=await call('POST','/posts',{cookie:a.cookie,body:{kind:'text',body:'Gaming news discussion',topic:'gaming-fps-and-shooters'}});
  expect(p.status).toBe(201);const id=p.json.post.id;
  const q=await call('POST','/posts',{cookie:a.cookie,body:{kind:'text',body:'History',topic:'history'}});expect(q.status).toBe(201);
  const view=async(topic,cookie=b.cookie)=>(await call('GET','/posts?topic='+topic,{cookie})).json.posts;
  expect((await view('gaming')).some(x=>x.id===id)).toBe(true);
  expect((await view('gaming-fps-and-shooters')).some(x=>x.id===id)).toBe(true);
  expect((await view('history')).some(x=>x.id===id)).toBe(false);
  expect((await call('POST','/posts/'+id+'/like',{cookie:b.cookie,body:{}})).status).toBe(200);
  expect((await call('POST','/posts/'+id+'/comments',{cookie:b.cookie,body:{body:'Good topic'}})).status).toBe(201);
  expect((await view('gaming')).find(x=>x.id===id).comment_count).toBe(1);
  expect((await call('POST','/blocks',{cookie:b.cookie,body:{handle:a.handle}})).status).toBe(200);
  expect((await view('gaming')).some(x=>x.id===id)).toBe(false);
 });
});
