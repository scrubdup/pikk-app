import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeTopics,pickTopic} from '../src/lib/interest-topics.js';
test('topic choice validates hierarchy and chooses a real catalog ID',()=>{
 const t=normalizeTopics({topics:[{id:'gaming',label:'Gaming',parent:null},{id:'gaming-fps',label:'FPS',parent:'gaming'}]});
 assert.equal(pickTopic(t,'gaming-fps'),'gaming-fps');assert.equal(pickTopic(t,'invalid'),'gaming');
 assert.throws(()=>normalizeTopics({topics:[{id:'evil',label:'X',parent:'missing'}]}));
});
test('topic page uses server endpoints and normal post data, not demo content',()=>{
 const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
 const page=read('src/pages/topic-posts.js');
 assert.doesNotMatch(page,/localStorage|sessionStorage/);assert.match(page,/clients\.posts\.createTopicText/);
 assert.match(read('src/main.js'),/'\/topics': \{ render: renderTopicPosts, bind: bindTopicPosts \}/);
 assert.match(read('src/api/posts-client.js'),/discoverTopic/);
});
