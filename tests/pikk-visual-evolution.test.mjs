import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('visual evolution preserves approved navigation, home order and link destinations',()=>{
 const home=read('src/pages/home.js'), explore=read('src/pages/explore.js'), css=read('src/pikk-visual-evolution.css'), main=read('src/main.js');
 assert.match(home,/\$\{appGoalCard\}\s+\$\{visualFeed\}\s+\$\{stageBlock\}/);
 for (const link of ['#/interests','#/posts?tab=artists','#/live','#/girl-talk']) assert.ok(home.includes('href="'+link+'"'));
 assert.match(explore,/pikk-search-intro/);
 assert.match(css,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
 assert.match(css,/aspect-ratio:16\/9/);
 assert.ok(main.indexOf('pikk-visual-evolution.css')<main.indexOf('pikk-chips.css'));
 assert.doesNotMatch(css,/#tabbar|#topBar|#dbs-sticky-player/);
});
