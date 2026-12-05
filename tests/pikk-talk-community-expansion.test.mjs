import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {TOPICS} from '../backend/src/interest-topics.js';
import {sectionItems} from '../src/nav-sections.js';
import {renderTalk} from '../src/pages/topic-posts.js';
import {MONEY_WATCH_OPTIONS} from '../src/pages/money-watch.js';
const ids=new Set(TOPICS.map(t=>t.id));
test('Talk is a dedicated server-backed route with useful topics and clear limits',()=>{
 const h=renderTalk();assert.match(h,/PIKK Talk/);assert.match(h,/not a verified 24\/7 newsroom/);
 for(const t of ['talk','news-world','news-national','news-local','politics','entertainment']){assert.ok(ids.has(t));assert.match(h,new RegExp('topic='+t));}
 const main=readFileSync(new URL('../src/main.js',import.meta.url),'utf8');assert.match(main,/'\/talk': \{ render: renderTalk, bind: bindTopicPosts \}/);
 assert.ok(sectionItems('connect').some(i=>i.title==='PIKK Talk'&&i.href==='#/talk'));
 assert.ok(sectionItems('connect').some(i=>i.href==='#/posts'));
});
test('new community links use actual topics and do not claim commerce or external services',()=>{
 for(const [group,title] of [['connect','PIKK News 24/7'],['connect','PIKK Events'],['connect','PIKK Opportunities'],['connect','Financial Literacy'],['shop','PIKK Reviews'],['create','PIKK Talent Connect']]){
  const item=sectionItems(group).find(i=>i.title===title);assert.ok(item?.href,title);const topic=new URLSearchParams(item.href.split('?')[1]).get('topic');assert.ok(ids.has(topic),title);assert.match(item.detail,/planned/i);
 }
 for(const [title,href] of MONEY_WATCH_OPTIONS)if(href)assert.ok(ids.has(new URLSearchParams(href.split('?')[1]).get('topic')),title);
});
