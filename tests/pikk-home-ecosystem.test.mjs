import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderHomeEcosystem,homeFeatureGroups,HOME_FEATURE_ORDER} from '../src/home-ecosystem.js';
import {renderHomeShowcase,renderHomeShop,renderHomePosts} from '../src/home-showcase.js';
import {sectionGroups} from '../src/nav-sections.js';
test('Home surfaces all seven navigation groups and new communities with honest availability',()=>{
 const html=renderHomePosts()+renderHomeShop()+renderHomeShowcase()+renderHomeEcosystem();
 assert.deepEqual(HOME_FEATURE_ORDER,['connect','videos','music','games','dating','shop','create']);
 for(const route of ['#/girl-talk','#/mens-room','#/money-watch','#/directory','#/topics?topic=gaming','#/topics?topic=history','#/topics?topic=business'])assert.ok(html.includes('href="'+route+'"'),route);
 for(const tab of HOME_FEATURE_ORDER)for(const group of sectionGroups(tab))for(const item of group.items)if(item.href)assert.ok(html.includes('href="'+item.href+'"')||['#/connect','#/shorts','#/games','#/blockwars','#/battles'].includes(item.href),item.href);
 const links=homeFeatureGroups().flatMap(g=>g.items).filter(i=>i.href).map(i=>i.href);
 assert.equal(new Set(links).size,links.length);
 assert.match(html,/aria-disabled="true"/);
 const home=readFileSync(new URL('../src/pages/home.js',import.meta.url),'utf8');
 const body=home.slice(home.indexOf('const body = `'),home.indexOf("return shellPage('Home'"));
 assert.ok(body.indexOf('${renderHomeShowcase(')<body.indexOf('${renderHomeEcosystem()}'));
 assert.ok(body.indexOf('id="home-live-activity"')<body.indexOf('${renderHomeEcosystem()}'));
});
