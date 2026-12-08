import {it,expect} from 'vitest';import {env} from 'cloudflare:test';import {newUser,call} from './helpers.js';import {pollsRoute} from '../src/polls.js';
it('canonical poll persists, allows one vote, hides blocked/deleted content and protects author close',async()=>{
 const a=await newUser(),b=await newUser(),c=await newUser({verify:false}),d=await newUser();
 const make=body=>call('POST','/polls',{cookie:a.cookie,body});
 expect((await make({question:'Song?',options:['One','one']})).status).toBe(422);
 const r=await make({question:'Song?',options:['One','Two'],topic:'music'});expect(r.status).toBe(201);const id=r.json.poll.id;
 expect((await call('GET','/posts?topic=music',{cookie:b.cookie})).json.posts.some(p=>p.id===id&&p.kind==='poll')).toBe(true);
 const vote=(u,n)=>call('POST','/polls/'+id+'/vote',{cookie:u.cookie,body:{option_id:n}});
 expect((await vote(c,0)).status).toBe(403);expect((await vote(b,0)).status).toBe(200);expect((await vote(b,0)).status).toBe(200);expect((await vote(b,1)).status).toBe(409);expect((await vote(a,1)).status).toBe(200);
 const view=async u=>(await call('GET','/polls/'+id,{cookie:u.cookie})).json.poll;
 expect((await view(b)).options.map(x=>x.votes)).toEqual([1,1]);expect((await view(b)).voted_option).toBe(0);expect(JSON.stringify(await view(b))).not.toContain(a.id);
 expect((await call('POST','/polls/'+id+'/close',{cookie:b.cookie,body:{}})).status).toBe(409);
 expect((await call('POST','/blocks',{cookie:d.cookie,body:{handle:a.handle}})).status).toBe(200);expect((await vote(d,0)).status).toBe(404);
 expect((await call('POST','/polls/'+id+'/close',{cookie:a.cookie,body:{}})).status).toBe(200);
 await env.DB.prepare("UPDATE posts SET deleted_at=? WHERE id=?").bind(new Date().toISOString(),id).run();expect((await call('GET','/polls/'+id,{cookie:b.cookie})).status).toBe(404);
});
it('production flag off',async()=>{await expect(pollsRoute({...env,PIKK_POLLS_ENABLED:'false'},new Request('https://api.test/polls'),{},'GET','/polls')).rejects.toMatchObject({status:503,code:'polls_disabled'});});
