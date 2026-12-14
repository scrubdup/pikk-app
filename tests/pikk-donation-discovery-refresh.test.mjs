import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('community donations only display progress when a target is configured',()=>{
 const store=read('src/store.js'), home=read('src/pages/home.js');
 assert.match(store,/name: 'PIKK Community Donations',\s*targetAmount: 0,/);
 assert.match(store,/goalConfigured: true/);
 assert.match(home,/configured \? `<span class="home-goal-slim-bar"/);
 assert.match(home,/No community target is set/);
 assert.match(home,/Girl Talk','#\/girl-talk/); assert.doesNotMatch(home,/<h2>What You Need<\/h2>/);
});
test('Explore uses canonical navigation and shows actual media links',()=>{
 const source=read('src/pages/explore.js');
 assert.match(source,/sectionGroups\(key\)/);assert.match(source,/OFFICIAL_VIDEOS.slice/);
 assert.match(source,/Full PIKK Directory/);
});
test('disc animation is based on actual playback and respects reduced motion',()=>{
 assert.match(read('src/player.js'),/art.dataset.spinning = !interrupted && isYtPlaying\(\)/);
 const css=read('src/pikk-pages.css');assert.match(css,/animation-play-state:paused/);assert.match(css,/data-spinning="1"/);assert.match(css,/prefers-reduced-motion:reduce/);
});
