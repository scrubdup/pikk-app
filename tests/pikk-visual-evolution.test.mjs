import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('visual evolution preserves approved navigation, home order and link destinations',()=>{
 const home=read('src/pages/home.js'), explore=read('src/pages/explore.js'), css=read('src/pikk-visual-evolution.css'), main=read('src/main.js');
 assert.match(home,/\$\{appGoalCard\}\s+\$\{visualFeed\}/);
 assert.match(home,/id="pikkHomeStoryRail"[\s\S]*?aria-label="PIKK AI Super Assistant"[\s\S]*?id="homeMorningBriefing"[\s\S]*?What's Hot[\s\S]*?id="homeTodayEngagement"[\s\S]*?aria-label="Daily news and discussions"/);
 assert.match(home,/\$\{visualFeed\}\s+\$\{stageBlock\}/);
 for (const link of ['#/interests','#/posts?tab=artists','#/live','#/explore']) assert.ok(home.includes('href="'+link+'"'));
 assert.match(home,/Girl Talk','#\/girl-talk/); assert.doesNotMatch(home,/<h2>What You Need<\/h2>/);
 assert.match(explore,/pikk-search-intro/);
 assert.match(css,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
 assert.match(css,/aspect-ratio:16\/9/);
 assert.ok(main.indexOf('pikk-visual-evolution.css')<main.indexOf('pikk-chips.css'));
 assert.doesNotMatch(css,/#tabbar|#topBar|#dbs-sticky-player/);
});

test('desktop width expands without changing mobile shell or route order',()=>{
 const css=read('src/pikk-visual-evolution.css');
 assert.match(css,/@media \(min-width: 900px\)[\s\S]*?max-width:1180px/);
 assert.match(css,/@media \(min-width: 1600px\)[\s\S]*?max-width:1480px/);
 assert.match(css,/linear-gradient\(115deg,#ff3137,#707984 47%,#2f6bff\)/);
 const review=read('scripts/visual-review-evolution.mjs');
 assert.match(review,/desktop content is too narrow/);
 assert.match(review,/ultrawide content is too narrow/);
});

test('reference neon finish keeps the original clickable surfaces and section accents',()=>{
 const css=read('src/pikk-visual-evolution.css');
 const neon=css.split('/* Reference-inspired neon finish.')[1].split('/* A compact, clearly separated')[0];
 assert.ok(neon);
 assert.match(neon,/clip-path:polygon\(evenodd,/);
 assert.match(neon,/pointer-events:none/);
 assert.match(neon,/a:not\(\[href="#\/girl-talk"\]\)/);
 assert.match(neon,/not\(\[href="#\/money-watch"\]\)/);
 assert.doesNotMatch(neon,/grid-template|flex-direction|(?:^|[;{])\s*order:|margin:|visibility:|transform:/);
});

test('home stories use square beveled frames while retaining their original routes',()=>{
 const css=read('src/pikk-visual-evolution.css');
 const correction=css.split('/* Reference correction:')[1];
 assert.match(correction,/background-color:#020305/);
 assert.match(correction,/\.pikk-home-circle-ring \{\s*border-radius:0!important/);
 assert.match(correction,/clip-path:polygon/);
 assert.match(correction,/#76d7ff/);
 assert.match(read('src/pages/home.js'),/pikk-home-circle-ring/);
});

 test('story shelf uses verified editorial videos and never seeded online indicators',()=>{
 const home=read('src/pages/home.js'), css=read('src/pikk-visual-evolution.css');
 assert.match(home,/officialStoryPicks = carouselMVs.slice\(0, 6\)/);
 assert.match(home,/activeOwnDemo.*live.hostId === getState\(\).user.id/);
 assert.match(home,/LIVE · TEST/);
 assert.match(home,/href="#\/story" aria-label="Add a story"/);
 assert.match(css,/pikk-home-circle-strip \{justify-content:flex-start/);
 });

test('rectangular shape and keyboard/arrow story scroll preserve original controls',()=>{
 const home=read('src/pages/home.js'),chips=read('src/pikk-chips.css');
 assert.match(home,/data-story-prev aria-label="Scroll stories left"/);
 assert.match(home,/data-story-next aria-label="Scroll stories right"/);
 assert.match(home,/rail.scrollBy\(/);
 assert.match(home,/ArrowLeft.*ArrowRight/);
 assert.match(chips,/border-radius: 3px !important/);
 assert.match(chips,/\.sp-btn\.sp-play,html body #dbs-sticky-player #spArt \{border-radius:3px!important/);
});
