import test from 'node:test';
import assert from 'node:assert/strict';
import {sectionGroups,sectionItems,drawerGroups,TAB_KEYS} from '../src/nav-sections.js';
import {DIRECTORY_GROUPS,renderDirectory} from '../src/pages/directory.js';
test('each bottom section has the same subgroup order and items in the drawer and directory',()=>{
 for(const key of TAB_KEYS){
  const drawer=drawerGroups().find(g=>g.id===key);
  const groups=sectionGroups(key);
  assert.ok(groups.length>=2,key);
  assert.deepEqual(drawer.links.map(i=>[i.group,i.label,i.href]),sectionItems(key).map(i=>[i.group,i.title,i.href]));
  assert.deepEqual(DIRECTORY_GROUPS.filter(g=>g.tab===drawer.label).map(g=>[g.title,g.items.map(i=>i[0])]),groups.map(g=>[g.title,g.items.filter(i=>i.href!=='#/directory').map(i=>i.title)]).filter(g=>g[1].length));
  const links=sectionItems(key).filter(i=>i.href).map(i=>i.href);
  assert.equal(new Set(links).size,links.length,key+' no repeated destination inside a tab');
 }
 assert.match(renderDirectory(),/<details class="card directory-group" open>/);
});
test('the primary purpose of each section is obvious and new communities remain reachable',()=>{
 const has=(key,href)=>sectionItems(key).some(i=>i.href===href);
 for(const h of ['#/girl-talk','#/mens-room','#/money-watch','#/topics','#/interests','#/messages','#/posts'])assert.ok(has('connect',h),h);
 for(const h of ['#/videos','#/shorts','#/live','#/viral-live'])assert.ok(has('videos',h),h);
 for(const h of ['#/music?view=upload','#/posts?type=video','#/connect#connect-multistream','#/clippers','#/earnings']){assert.ok(has('create',h),h);for(const k of ['music','videos','connect'])assert.ok(!has(k,h),k+' '+h);}
 assert.ok(has('games','#/topics?topic=gaming'));assert.ok(has('games','#/topics?topic=pokemon'));
 assert.ok(has('shop','#/marketplace'));assert.ok(has('shop','#/wallet'));
 assert.ok(!drawerGroups().some(g=>g.id==='more'));
});
