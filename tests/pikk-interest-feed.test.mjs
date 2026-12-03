import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('interest feed is server-filtered, uses existing topic route and never publishes without a topic',()=>{
 const page=read('src/pages/topic-posts.js');
 assert.match(page,/clients\.posts\.myInterestFeed\(\)/);
 assert.match(page,/form.hidden=personalized/);
 assert.match(page,/if\(personalized\|\|saved\|\|busy/);
 assert.match(read('src/pages/interests.js'),/href="#\/topics\?feed=personalized"/);
 assert.match(read('src/api/posts-client.js'),/request\('\/posts\?interests=1'\)/);
 assert.doesNotMatch(page,/localStorage|sessionStorage/);
});
