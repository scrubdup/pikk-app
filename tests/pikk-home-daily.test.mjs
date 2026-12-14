import test from 'node:test';
import assert from 'node:assert/strict';
import {dailyEdition,renderHomeDaily,DAILY_SHELVES} from '../src/home-daily.js';
import {readFileSync} from 'node:fs';
test('Home daily cards rotate on the local calendar day without claiming external news',()=>{
 const a=new Date(2026,11,10,8),b=new Date(2026,11,11,8);
 const first=dailyEdition(a),second=dailyEdition(b);
 assert.equal(first.length,8);assert.equal(DAILY_SHELVES.length,8);
 assert.ok(first.every((s,i)=>s.pick[0]!==second[i].pick[0]));
 assert.deepEqual(dailyEdition(new Date(2026,11,10,23)).map(s=>s.pick),first.map(s=>s.pick));
 assert.match(renderHomeDaily(a),/Original editorial picks rotate each day/);
 for(const href of ['#/topics?topic=cooking','#/topics?topic=fitness-workouts','#/talk?topic=news','#/topics?feed=personalized'])assert.ok(renderHomeDaily(a).includes(href));
});
test('Home puts Explore and Live in shortcuts, keeps Girl Talk below, and includes daily and feature directory',()=>{
 const s=readFileSync(new URL('../src/pages/home.js',import.meta.url),'utf8');
 const shortcuts=s.match(/<nav class="pikk-premium-shortcuts"[\s\S]*?<\/nav>/)[0];
 assert.match(shortcuts,/Find live room/);assert.match(shortcuts,/href="#\/explore"/);assert.doesNotMatch(shortcuts,/Girl Talk/);
 assert.match(s,/Girl Talk','#\/girl-talk/); assert.doesNotMatch(s,/<h2>What You Need<\/h2>/);assert.match(s,/\$\{renderHomeDaily\(\)\}/);
 assert.equal((s.match(/\$\{renderHomeEcosystem\(\)\}/g)||[]).length,1);
});
