import { describe,it,expect } from 'vitest';
import { call,newUser } from './helpers.js';
describe('private interest preferences on the release Worker',()=>{
  it('lists catalog and denies signed-out private access',async()=>{
    expect((await call('GET','/interests/catalog')).json.interests).toContain('pokemon');
    expect((await call('GET','/interests/me')).status).toBe(401);
  });
  it('persists, isolates and clears two accounts without exposing user IDs',async()=>{
    const a=await newUser({verify:false}), b=await newUser({verify:false});
    expect((await call('GET','/interests/me',{cookie:a.cookie})).json.interests).toEqual([]);
    expect((await call('PUT','/interests/me',{cookie:a.cookie,body:{interests:['gaming','anime','gaming']}})).json.interests).toEqual(['gaming','anime']);
    expect((await call('GET','/interests/me',{cookie:a.cookie})).json.interests).toEqual(['gaming','anime']);
    expect((await call('GET','/interests/me',{cookie:b.cookie})).json.interests).toEqual([]);
    expect((await call('PUT','/interests/me',{cookie:a.cookie,body:{interests:['gaming'],userId:b.id}})).status).toBe(400);
    expect((await call('PUT','/interests/me',{cookie:a.cookie,body:{interests:['unknown']}})).status).toBe(400);
    expect((await call('PUT','/interests/me',{cookie:a.cookie,origin:'https://bad.example',body:{interests:['music']}})).status).toBe(403);
    expect((await call('PUT','/interests/me',{cookie:a.cookie,body:{interests:[]}})).status).toBe(200);
    expect((await call('GET','/interests/me',{cookie:a.cookie})).json.interests).toEqual([]);
  });
});
