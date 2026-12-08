import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DIRECTORY_GROUPS} from '../src/pages/directory.js';
import {SECTION_MENU_ITEMS} from '../src/section-menus.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Men’s Room replaces Man Cave and stays on the standard PIKK palette',()=>{
 const items=DIRECTORY_GROUPS.flatMap(g=>g.items);
 assert.equal(items.filter(i=>i[0]==='Men’s Room'&&i[1]==='#/mens-room').length,1);
 assert.ok(!items.some(i=>/man cave/i.test(i[0])));
 assert.ok(SECTION_MENU_ITEMS.connect.some(i=>i.title==='Men’s Room'&&i.href==='#/mens-room'));
 assert.match(read('src/main.js'),/'\/mens-room':\s*\{ render: renderMensRoom, bind: bindMensRoom \}/);
 assert.match(read('src/pages/connect.js'),/href="#\/mens-room"/);
 const page=read('src/pages/mens-room.js');
 assert.match(page,/class="btn ghost"/);
 assert.match(page,/bindPrivateCommunity\(root,client/);
 assert.doesNotMatch(read('src/section-accents.css'),/mens-room|pikkMensRoom/);
 assert.match(read('src/api/mens-room-client.js'),/credentials:'include',cache:'no-store'/);
});
