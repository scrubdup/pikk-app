import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('saved posts view uses canonical server APIs and does not publish',()=>{
 const page=read('src/pages/topic-posts.js');
 assert.match(page,/clients\.posts\.savedPosts\(\)/);
 assert.match(page,/clients\.posts\.bookmark\(id\)/);
 assert.match(page,/clients\.posts\.unbookmark\(id\)/);
 assert.match(page,/form.hidden=personalized\|\|saved/);
 assert.doesNotMatch(page,/localStorage|sessionStorage/);
});
