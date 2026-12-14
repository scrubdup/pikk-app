import test from 'node:test';
import assert from 'node:assert/strict';
import { PIKK_GAMES } from '../src/games/arcade-catalog.js';
import { readFileSync } from 'node:fs';
const { renderHomeShowcase, renderHomeShop, renderHomePosts, SHOWCASE_ORDER, SHOWCASE_SEE_ALL } = await import('../src/home-showcase.js');
const html = renderHomeShowcase();
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const routeExists = (h) => { const p = '/' + h.replace(/^#\/?/, '').split(/[?#]/)[0]; return main.includes(`'${p}': {`); };
test('showcase sections render in owner order', () => {
  const order = [...html.matchAll(/data-hs="([\w-]+)"/g)].map((m) => m[1]);
  assert.deepEqual(order, SHOWCASE_ORDER);
  const core = order.filter((k) => !['live', 'battles', 'contest', 'matchup', 'more'].includes(k));
  assert.equal(order.indexOf('battles'), order.indexOf('contest')+1);
  assert.ok(!html.includes('data-hs="shop"'));
  assert.equal((renderHomeShop().match(/data-hs="shop"/g)||[]).length,1);
  const home=readFileSync(new URL('../src/pages/home.js',import.meta.url),'utf8');
  assert.match(home,/id="homeTodayEngagement"[\s\S]*?<\/section>\s*\$\{renderHomeShop\(\)\}/);
  assert.deepEqual(core, ['connect', 'videos', 'music', 'dating']);
});
test('every See all and every card link resolves to a real route', () => {
  for (const [k, h] of Object.entries(SHOWCASE_SEE_ALL)) assert.ok(routeExists(h), `${k} ${h}`);
  for (const [, h] of (html+renderHomeShop()+renderHomePosts()).matchAll(/href="(#\/[^"]+)"/g)) assert.ok(routeExists(h), h);
});
test('t392u single Games area (#homeArcade carousel, Block Wars excluded from Home); Dating 18+; lazy images; no promote/pink/YouTube branding', () => {
  // t392u: ONE Games area on Home = the #homeArcade carousel (Block Wars excluded from Home); showcase Games row removed.
  const home = readFileSync(new URL('../src/pages/home.js', import.meta.url), 'utf8');
  assert.ok(!html.includes('data-hs="games"'));
  assert.equal((home.match(/id="homeArcade"/g) || []).length, 1);
  assert.equal((home.match(/home-blockwars-preview"/g) || []).length, 1, 'bwPreview defined once');
  assert.ok(!home.slice(home.indexOf('const body = `'), home.indexOf("return shellPage('Home'")).includes('${bwPreview}'));
  assert.equal(PIKK_GAMES[0].name, 'Block Wars');
  assert.match(html, /18\+ · safety-gated/); assert.match(html, /No profiles shown/);
  for (const m of html.matchAll(/<img [^>]*>/g)) assert.match(m[0], /loading="lazy"/);
  assert.doesNotMatch(html, /Sponsored|Promoted|pikk-ad-slot|YouTube/);
});
test("Home renders visual feed, then ranked stage (t385u), then showcase", () => {
  assert.match(readFileSync(new URL("../src/pages/home.js", import.meta.url), "utf8"), /\$\{visualFeed\}\n    \$\{stageBlock\}\s+[\s\S]*?\$\{renderHomeShowcase\(/);
});
test('t391u/t392u: Posts follows What’s Hot; remaining showcase starts Live → Connect → Videos → Music', () => {
  assert.deepEqual(SHOWCASE_ORDER.slice(0, 5), ['live', 'connect', 'videos', 'music', 'dating']);
  const h = renderHomeShowcase();
  assert.ok(!h.includes('id="hs-posts"'));
  assert.equal((renderHomePosts().match(/id="hs-posts"/g)||[]).length,1);
  const home=readFileSync(new URL('../src/pages/home.js',import.meta.url),'utf8');
  assert.match(home, /What's Hot[\s\S]*?<\/section>\s*\$\{renderHomePosts\(\)\}\s*<section[^>]*id="homeTodayEngagement"/);
  assert.ok(h.indexOf('id="hs-videos"') < h.indexOf('id="hs-music"'));
});
test('t395: 14 games render inside the single #homeArcade, Block Wars excluded from Home with its preview', async () => {
  const home = readFileSync(new URL('../src/pages/home.js', import.meta.url), 'utf8');
  assert.equal((home.match(/id="homeArcade"/g) || []).length, 1);
  const a = home.indexOf('id="homeArcade"'), b = home.indexOf('</section>', a);
  const arcadeTpl = home.slice(a, b);
  assert.ok(arcadeTpl.includes("PIKK_GAMES.filter(game => game.name !== 'Block Wars').map("));
  assert.match(arcadeTpl, /data-game-slide="\$\{index\}"/);
  assert.ok(arcadeTpl.includes("OF ${PIKK_GAMES.filter(game => game.name !== 'Block Wars').length}"));
  assert.equal(PIKK_GAMES.length, 15);
  assert.equal(PIKK_GAMES[0].name, 'Block Wars');
  assert.ok(PIKK_GAMES[0].artwork, 'Block Wars preview art');
  // render the slides exactly as Home does and check every game appears, Block Wars excluded from Home
  const esc = (x) => String(x);
  const slides = PIKK_GAMES.filter(g=>g.name!=='Block Wars').map((g, i) => `<article data-game-slide="${i}"><h3>${esc(g.name)}</h3></article>`).join('');
  const names = [...slides.matchAll(/<h3>([^<]+)<\/h3>/g)].map((m) => m[1]);
  assert.equal(names.length, 14); assert.ok(!names.includes('Block Wars')); assert.ok(home.indexOf('aria-label="What You Need"') < a);
  assert.match(home, /<h3>\$\{esc\(game\.name\)\}<\/h3>/);
  assert.match(home, /arcadeArtSrc\(game\)/);
  assert.ok(!home.slice(home.indexOf('const body = `'), home.indexOf("return shellPage('Home'")).includes('${bwPreview}'));
});
