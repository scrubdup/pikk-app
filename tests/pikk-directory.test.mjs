import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DIRECTORY_GROUPS,renderDirectory} from '../src/pages/directory.js';
import {MONEY_WATCH_OPTIONS,renderMoneyWatch} from '../src/pages/money-watch.js';
import { drawerGroups,sectionItems } from '../src/nav-sections.js';
import { TABBAR } from '../src/data.js';
import {TOPICS} from '../backend/src/interest-topics.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const main=read('src/main.js');
const knownRoutes=new Set([...main.matchAll(/^\s*'(\/[a-z0-9-]*)':\s*\{/gm)].map(m=>m[1]));
const topics=new Set(TOPICS.map(x=>x.id));
test('directory preserves bottom tabs and offers real destinations or clearly marked planned entries',()=>{
 const items=DIRECTORY_GROUPS.flatMap(g=>g.items);
 assert.ok(items.length>=33);
 assert.equal(new Set(items.map(x=>x[0])).size,items.length);
 for(const [title,href,detail] of [...items,...MONEY_WATCH_OPTIONS]){
  if(!href){assert.match(detail,/planned|coming soon/i,title);continue;}
  const path=href.slice(1).split(/[?#]/)[0],query=href.split('?')[1]?.split('#')[0];
  assert.ok(knownRoutes.has(path),title);
  const topic=new URLSearchParams(query).get('topic');
  if(topic)assert.ok(topics.has(topic),title);
 }
 const html=renderDirectory();
 assert.match(html,/class="btn ghost directory-tile"/);
 assert.match(html,/aria-disabled="true">/);
 assert.match(html,/href="#\/girl-talk"/);
 assert.match(html,/href="#\/money-watch"/);
 assert.match(renderMoneyWatch(),/not active/);
 assert.ok(sectionItems('connect').some(x=>x.href==='#/directory'));
 assert.ok(drawerGroups().some(x=>x.href==='#/directory'));
 assert.deepEqual(TABBAR.map(x=>x.label),['Music','Videos','Connect','Create','Dating','Games','Shop']);
});
test('only special destination links and section controls get accent colors',()=>{
 const styles=read('src/section-accents.css');
 assert.match(styles,/a\[href="#\/girl-talk"\].*#pikkGirlTalk.*#be185d/);
 assert.match(styles,/a\[href="#\/money-watch"\].*#pikkMoneyWatch.*#166534/);
 assert.match(styles,/#pikkGirlTalk :is\(\.girl-action,\.girl-category summary\)/);
 assert.match(styles,/#pikkMoneyWatch \.money-action/);
 assert.match(main,/import '\.\/section-accents\.css'/);
 assert.doesNotMatch(styles,/#pikkDirectory\s*\{[^}]*--pikk-special/);
});
