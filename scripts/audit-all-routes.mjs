import assert from 'node:assert/strict';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { chromium, webkit } from 'playwright';

// Read-only guest UI review. No production API, payment, camera, microphone,
// external embeds, sign-in, message sends, or actual publishing is invoked.
process.env.PW_TEST_SCREENSHOT_NO_FONTS_READY = '1';
const base = 'http://127.0.0.1:5173/';
const source = await readFile(new URL('../src/main.js', import.meta.url), 'utf8');
const start = source.indexOf('const ROUTES = {');
const end = source.indexOf('\n};', start);
assert.ok(start !== -1 && end > start, 'Could not identify the route registry');
const routes = [...new Set([...source.slice(start, end).matchAll(/^\s{2}'(\/[^']*)':\s*\{/gm)].map(m => m[1]))];
assert.ok(routes.length >= 60, 'Route registry unexpectedly incomplete');
const mainTabs = ['/music','/videos','/connect','/create','/dating','/games','/shop'];
for (const path of mainTabs) assert.ok(routes.includes(path), 'Missing tab route: ' + path);
const sizes = [
  { name: 'mobile', width: 390, height: 844, paths: routes },
  { name: 'desktop', width: 1440, height: 900, paths: routes },
  { name: 'small-phone', width: 320, height: 720, paths: ['/home', ...mainTabs] },
];
const browser = await chromium.launch({ headless: true });
const rows = [];
await mkdir('visual-review/full-app', { recursive: true });
const folder = 'visual-review/full-app';
async function inspectStory(page) {
  const images = page.locator('#pikkHomeStoryRail .pikk-home-circle-ring > img');
  await images.first().waitFor({state:'attached',timeout:8000});
  assert.ok(await images.count() > 0, 'Home story artwork missing');
  const styles = await images.evaluateAll(nodes => nodes.map(el => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect(), p = el.parentElement.getBoundingClientRect();
    return { fit:s.objectFit, clip:s.clipPath, width:r.width, height:r.height,
      failed: el.hasAttribute('data-story-image-failed'), fallback: !!el.parentElement.querySelector('.pikk-home-circle-avatar'),
      inside: r.left >= p.left && r.right <= p.right + .5 && r.top >= p.top && r.bottom <= p.bottom + .5 };
  }));
  assert.ok(styles.every(s => s.fit === 'contain' && s.clip === 'none'), 'Story images still cover-cropped or clipped: '+JSON.stringify(styles.slice(0,3))); 
  assert.ok(styles.filter(s => s.failed).every(s=>!s.width && s.fallback), 'Unavailable artwork should show the existing avatar');
  assert.ok(styles.filter(s => s.width && s.height).every(s => s.inside), 'Story artwork exceeds its frame');
  // Check rectangular source artwork in a real frame without changing production media.
  const first = images.first();
  for (const [width, height] of [[120,240],[240,120]]) {
    const result = await first.evaluate(async (img, [w,h]) => {
      const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d'); ctx.fillStyle = '#162a64'; ctx.fillRect(0,0,w,h);
      ctx.fillStyle = '#ff3137'; ctx.fillRect(0,0,8,8); ctx.fillRect(w-8,h-8,8,8);
      // A test-only image in the real story frame avoids mutating its original external
      // content or racing its error listener when the external origin is blocked.
      const fixture = document.createElement('img');
      fixture.alt = ''; fixture.src = canvas.toDataURL();
      img.parentElement.append(fixture);
      try {
        await fixture.decode();
        const cs = getComputedStyle(fixture), r = fixture.getBoundingClientRect();
        return {w:fixture.naturalWidth,h:fixture.naturalHeight,fit:cs.objectFit,clip:cs.clipPath,visible:r.width>0&&r.height>0};
      } finally { fixture.remove(); }
    }, [width,height]);
    assert.deepEqual(result, {w:width,h:height,fit:'contain',clip:'none',visible:true});
  }
}
async function inspectStoryPagination(page) {
  const rail = page.locator('#pikkHomeStoryRail');
  const get = () => rail.evaluate(el => {
    const view = el.getBoundingClientRect();
    const cards = [...el.querySelectorAll(':scope > .pikk-home-circle')];
    const entries = cards.map((card,index)=>{
      const r = card.getBoundingClientRect(), frame = card.querySelector('.pikk-home-circle-ring').getBoundingClientRect();
      return {index,left:r.left,right:r.right,width:r.width,frameWidth:frame.width,frameHeight:frame.height};
    });
    return {left:el.scrollLeft,width:el.clientWidth,max:el.scrollWidth-el.clientWidth,
      full:entries.filter(x=>x.left>=view.left-2&&x.right<=view.right+2).map(x=>x.index),
      partial:entries.filter(x=>x.right>view.left+2&&x.left<view.right-2&&(x.left<view.left-2||x.right>view.right+2)).map(x=>x.index),
      entries};
  });
  await rail.evaluate(el=>{el.scrollLeft=0;});
  await page.waitForTimeout(130);
  const initial = await get(), seen = new Set(initial.full);
  const width = initial.entries[0].width;
  assert.ok(initial.entries.length>6,'Story rail lacks later picks');
  assert.ok(initial.entries.every(e=>Math.abs(e.width-width)<1.5 && Math.abs(e.frameWidth-e.frameHeight)<1.5 && Math.abs(e.frameWidth-width)<1.5),'All cards, including off-screen picks, must have the same square frame');
  assert.deepEqual(initial.partial,[],'Initial row must not cut the next card in half');
  const next=page.locator('[data-story-next]'), prev=page.locator('[data-story-prev]');
  for(let i=0;i<initial.entries.length && !(await next.isDisabled());i++){
    const before=(await get()).left;
    await next.click();
    await page.waitForFunction(old=>document.getElementById('pikkHomeStoryRail').scrollLeft>old+1,before,{timeout:5000});
    await page.waitForTimeout(150);
    const view=await get();
    assert.deepEqual(view.partial,[],'Later story page has a clipped card: '+JSON.stringify(view.partial));
    for(const index of view.full)seen.add(index);
  }
  assert.equal(seen.size,initial.entries.length,'Every story card must become completely visible via the arrows');
  assert.ok(await next.isDisabled(),'Next should disable at the end');
  for(let i=0;i<initial.entries.length && !(await prev.isDisabled());i++){
    await prev.click();await page.waitForTimeout(160);
  }
  assert.ok((await get()).left<=2,'Previous should return to the start');
  const donate=await page.locator('#home-app-goal').evaluate(el=>{
    const p=el.getBoundingClientRect(), b=el.querySelector('.home-goal-slim-btn').getBoundingClientRect();
    return {right:p.right-b.right,left:b.left-p.left};
  });
  assert.ok(donate.right>=0&&donate.right<18&&donate.left>0,'Donate should sit at the right inner edge');
  assert.match(await page.locator('.pikk-ai-engine-note').first().textContent(),/INFINITY engine connection pending/i);
}
async function inspectPlayer(page) {
  const misplaced = await page.evaluate(() => {
    const player = document.querySelector('#dbs-sticky-player .sp-row');
    if (!player || !player.getClientRects().length) return [];
    const rect = player.getBoundingClientRect();
    return [...player.querySelectorAll('.sp-tag,.sp-title,.sp-plays,.sp-progress,.sp-times')].filter(el=>{
      if (getComputedStyle(el).display === 'none' || !el.getClientRects().length) return false;
      const r = el.getBoundingClientRect();
      return r.height>0 && (r.top<rect.top-2 || r.bottom>rect.bottom+2);
    }).map(el=>el.className);
  });
  assert.deepEqual(misplaced,[],'Player labels extend outside the player row');
}
async function inspectGames(page) {
  const title = page.locator('.pikk-arcade-release');
  await title.waitFor({state:'visible', timeout:5000});
  assert.match(await title.textContent(), /Coming Soon/i);
  const cards = page.locator('.pikk-arcade-card');
  assert.equal(await cards.count(), 15);
  for (const t of await cards.locator('.pikk-arcade-action').allTextContents()) assert.match(t, /Coming Soon/i);
  assert.equal(await cards.locator('[data-game-preview]').count(),15,'Artwork previews must remain available');
}
try {
  for (const size of sizes) {
    const context = await browser.newContext({viewport:{width:size.width,height:size.height}, reducedMotion:'reduce', serviceWorkers:'block'});
    // The layout and local assets are tested without relying on unconnected services or consuming API quota.
    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin === new URL(base).origin || url.protocol === 'data:' || url.protocol === 'blob:') return route.continue();
      return route.abort();
    });
    const page = await context.newPage();
    let errors = [];
    page.on('pageerror', e => errors.push(String(e.message)));
    await page.goto(base+'#/home',{waitUntil:'domcontentloaded'});
    await page.locator('#app .page').first().waitFor({state:'attached',timeout:20000});
    await page.locator('#splash').waitFor({state:'hidden',timeout:15000});
    let current = '/home';
    for (const path of size.paths) {
      if (path !== '/home') errors = [];
      const row = { viewport:size.name, route:path, errors:[], overflow:0, brokenLocalImages:[], observations:[] };
      try {
        if (current !== path) {
          await page.evaluate(path => { window.__pikkAuditPrev = document.getElementById('app')?.firstElementChild; location.hash = path; }, path);
          await page.waitForFunction(() => document.getElementById('app')?.firstElementChild && document.getElementById('app').firstElementChild !== window.__pikkAuditPrev, undefined, {timeout:6000});
        }
        await page.locator('#app').waitFor({state:'visible',timeout:6000});
        await page.waitForTimeout(360);
        current = await page.evaluate(() => location.hash.replace(/^#/, '').split(/[?#]/)[0]);
        assert.ok(current === path || (path === '/restream' && current === '/connect'), 'Unexpected route: '+current);
        const report = await page.evaluate(() => {
          const app = document.getElementById('app');
          const viewport = document.documentElement.clientWidth;
          const tabs = [...document.querySelectorAll('#tabbar a')].map(el => ({ label:el.textContent.trim(), rect:el.getBoundingClientRect() }));
          const broken = [...app.querySelectorAll('img')].filter(img => {
            const src = img.currentSrc || img.src;
            return src && src.startsWith(location.origin+'/') && img.complete && img.naturalWidth===0 && img.getClientRects().length && !img.hasAttribute('data-story-image-failed');
          }).map(img => new URL(img.currentSrc || img.src).pathname);
          const overflow = Math.max(0, document.documentElement.scrollWidth - viewport, document.body.scrollWidth - viewport);
          const heading = app.querySelector('h1')?.textContent.trim() || document.title;
          const outliers = [...app.querySelectorAll('h1,h2,h3,button,input,select,textarea,.card')].filter(el => {
            const r = el.getBoundingClientRect();
            if (!r.width || !r.height || r.right <= viewport+2 && r.left >= -2) return false;
            // Horizontally scrollable carousels/menus intentionally extend past the viewport.
            for (let p = el.parentElement; p && p !== app; p = p.parentElement) {
              if (['auto','scroll','hidden','clip'].includes(getComputedStyle(p).overflowX) && p.scrollWidth > p.clientWidth+2) return false;
            }
            return true;
          }).slice(0,12).map(el => ({tag:el.tagName, class:String(el.className).slice(0,100)}));
          return {heading, overflow, broken:[...new Set(broken)], outliers,
            tabs:tabs.map(t=>t.label), tabOverflow:tabs.some(t=>t.rect.left < -2 || t.rect.right>viewport+2),
            appText:app.textContent.trim().length};
        });
        row.heading = report.heading;
        row.overflow = report.overflow;
        row.brokenLocalImages = report.broken;
        row.observations = report.outliers;
        assert.ok(report.appText>0, 'Route rendered empty');
        assert.equal(report.tabs.length,7,'Seven bottom tabs missing');
        assert.ok(!report.tabOverflow,'Bottom tab navigation overflows viewport');
        if (report.overflow>2) row.errors.push('Document horizontal overflow: '+report.overflow+'px');
        if (report.broken.length) row.observations.push({brokenLocalImages: report.broken});
        if (path === '/home') { await inspectStory(page); await inspectStoryPagination(page); await inspectPlayer(page); }
        if (path === '/games') await inspectGames(page);
      } catch (e) {
        row.errors.push(String(e.message));
      }
      try {
        await page.evaluate(()=>window.scrollTo(0,0));
        await page.screenshot({path:folder+'/'+size.name+'-'+path.slice(1).replaceAll('/','-')+'.png',animations:'disabled',timeout:10000});
      } catch (e) { row.errors.push('Screenshot: '+String(e.message)); }
      row.errors.push(...errors);
      rows.push(row);
      console.log(size.name+' '+path+': '+(row.errors.length ? row.errors.join('; ') : 'PASS')+(row.observations.length?' · '+row.observations.length+' layout observations':''));
    }
    await context.close();
  }
} finally {
  await browser.close();
  await writeFile(folder+'/audit.json',JSON.stringify({ routes:routes.length, routeViewportPairs:rows.length, rows },null,2));
}
// iPhone screenshots exposed a case Chromium alone could not cover. Check actual
// WebKit layout, complete story pages and Donate placement at iPhone-like widths.
const safari=await webkit.launch({headless:true});
try {
  for(const width of [320,390,430]){
    const context=await safari.newContext({viewport:{width,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    await context.route('**/*',route=>{
      const url=new URL(route.request().url());
      return url.origin===new URL(base).origin||['data:','blob:'].includes(url.protocol)?route.continue():route.abort();
    });
    const page=await context.newPage();
    await page.goto(base+'#/home',{waitUntil:'domcontentloaded'});
    await page.locator('#pikkHomeStoryRail').waitFor({state:'visible',timeout:20000});
    await page.locator('#splash').waitFor({state:'hidden',timeout:15000});
    await inspectStory(page);
    await inspectStoryPagination(page);
    await inspectPlayer(page);
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.screenshot({path:folder+'/webkit-home-'+width+'.png',animations:'disabled',timeout:10000});
    console.log('WebKit Home '+width+'px: PASS (all story pages, Donate, player, INFINITY identity)');
    await context.close();
  }
} finally {await safari.close();}
const failed = rows.filter(r=>r.errors.length);
console.log('Audited '+rows.length+' guest route/viewport pairs; '+failed.length+' failed; '+rows.filter(r=>r.brokenLocalImages.length).length+' have local image observations.');
assert.equal(failed.length,0,failed.map(r=>r.viewport+' '+r.route+': '+r.errors.join('; ')).join('\n'));
