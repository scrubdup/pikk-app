import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
const base='http://127.0.0.1:4173/pikk-app/';
const server=spawn('npx',['vite','preview','--host','127.0.0.1','--port','4173','--strictPort'],{env:{...process.env,VITE_BASE:'/pikk-app/'},stdio:'inherit'});
try {
 let ready=false;
 for(let i=0;i<80;i++){try{if((await fetch(base)).ok){ready=true;break}}catch{} await new Promise(r=>setTimeout(r,250))}
 assert.ok(ready);await mkdir('visual-review',{recursive:true});
 const browser=await chromium.launch({headless:true});
 try{
  for(const width of [320,390,1024,1440,1920]){
   const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   for(const [route,selector] of [['home','#pikkHomeVisual'],['explore','#exploreQ'],['posts','#artist-discovery'],['music','#artist-discovery'],['videos','#artist-discovery'],['interests','#pikkInterests']]){
    await page.goto(base+'#/'+route,{waitUntil:'domcontentloaded'});
    await page.locator(selector).waitFor({state:'visible',timeout:20000});
    await page.locator('#splash').waitFor({state:'hidden',timeout:20000});
    const size=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:innerWidth}));
    assert.ok(size.scroll<=width+3,route+' '+width+' overflow '+JSON.stringify(size));
    const appWidth=await page.locator('#app').evaluate(el=>el.getBoundingClientRect().width);
    if(width>=900) assert.ok(appWidth>=Math.min(width-48,1180)-2,route+' desktop content is too narrow: '+appWidth);
    if(width>=1600) assert.ok(appWidth>=1450,route+' ultrawide content is too narrow: '+appWidth);
    if(width<560) assert.ok(appWidth<=width,route+' mobile viewport overflow');
    assert.equal(await page.locator('#tabbar a').count(),7);
    assert.ok(await page.locator('#dbs-sticky-player').isVisible());
    assert.ok(await page.locator('#tabbar .tab-primary .tab-ico').evaluate(e=>getComputedStyle(e,'::after').backgroundImage.includes('linear-gradient')));
    if(route!=='home') assert.match(await page.locator('.pikk-explore-rail a').first().evaluate(e=>getComputedStyle(e).maskImage),/linear-gradient/);
    if(route==='videos') for(const selector of ['.pikk-ad-slot','.pikk-featured-inventory','.pikk-video-hero-preview']){
     const f=await page.locator(selector).first().evaluate(e=>({mask:getComputedStyle(e).maskImage,edgeWidth:parseFloat(getComputedStyle(e,'::after').width),width:e.clientWidth}));
     assert.match(f.mask,/linear-gradient/);assert.ok(Math.abs(f.edgeWidth-f.width)<=2,selector+' outline must span the full card');
    }
    if(route==='home'){
     assert.equal(await page.locator('.pikk-premium-shortcuts a').count(),4);
     assert.equal(await page.locator('.pikk-home-media-card').count(),12);
     if(width>=768){const rows=await page.locator('.pikk-home-media-card').evaluateAll(cards=>Object.values(cards.reduce((counts,card)=>{const y=Math.round(card.getBoundingClientRect().top);counts[y]=(counts[y]||0)+1;return counts},{})));assert.deepEqual(rows,[2,4,6]);}
     assert.equal(await page.locator('#homeDaily .home-daily-card').count(),8);
     assert.equal(await page.locator('#homeEcosystem').count(),1);
     assert.ok(await page.locator('#homeDaily a[href="#/topics?topic=fitness-workouts"]').isVisible());
     assert.equal(await page.locator('#paymentsBtn').getAttribute('href'),'#/donate');
     assert.equal(await page.locator('#dbs-sticky-player .sp-row').evaluate(e=>getComputedStyle(e).borderTopWidth),'0px');
     assert.equal(await page.locator('#tabbar .tab-primary .tab-ico').evaluate(e=>getComputedStyle(e).borderRadius),'0px');
     assert.ok(await page.locator('.pikk-home-circle-strip a').count()>=10);
     assert.ok(await page.locator('.pikk-story-divider').isVisible());
     assert.equal(await page.locator('.pikk-rail-tag.is-live-test').count(),0);
     const rail=page.locator('#pikkHomeStoryRail');
     if(await rail.evaluate(e=>e.scrollWidth>e.clientWidth+2)){
       assert.ok(await page.locator('[data-story-prev]').isDisabled());
       await page.locator('[data-story-next]').click();
       await page.waitForFunction(()=>document.querySelector('#pikkHomeStoryRail').scrollLeft>0);
       await page.locator('[data-story-prev]').click();
       await page.waitForFunction(()=>document.querySelector('#pikkHomeStoryRail').scrollLeft<=1);
     }
     assert.ok(await page.locator('.pikk-home-filterbar a').first().evaluate(e=>parseFloat(getComputedStyle(e).borderRadius)<=4));
     assert.equal(await page.locator('[data-story-next]').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(9, 11, 16)');
     if(width>=1024) assert.ok(await page.locator('.pikk-home-circle-strip').evaluate(e=>getComputedStyle(e).justifyContent)==='flex-start');
     const frame=await page.locator('#pikkHomeVisual').evaluate(el=>{const s=getComputedStyle(el,'::after');return {shape:s.clipPath,events:s.pointerEvents,background:s.backgroundImage}});
     assert.match(frame.shape,/polygon\(evenodd/);assert.equal(frame.events,'none');assert.match(frame.background,/linear-gradient/);assert.match(frame.background,/rgb\(255, 49, 55\)/);
     const innerEdge=await page.locator('.pikk-home-media-card').first().evaluate(el=>getComputedStyle(el,'::after').backgroundImage);assert.match(innerEdge,/rgb\(39, 138, 255\)/);assert.doesNotMatch(innerEdge,/rgb\(255, 49, 55\)/);assert.doesNotMatch(frame.background,/rgb\(255, 255, 255\)/);
     const link=page.locator('.pikk-premium-shortcuts a').first();
     assert.ok(await link.evaluate(el=>{const r=el.getBoundingClientRect();const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return hit===el||el.contains(hit)}),'neon outline intercepted a shortcut');
     assert.equal(await page.locator('.pikk-premium-shortcuts a[href="#/girl-talk"]').count(),0);
     assert.ok(await page.locator('.home-discovery-strip a[href="#/girl-talk"]').isVisible());
     assert.ok(await page.locator('.pikk-premium-shortcuts a[href="#/explore"]').evaluate(e=>getComputedStyle(e,'::after').backgroundImage.includes('linear-gradient') && getComputedStyle(e,'::after').pointerEvents==='none'));
     assert.ok(await page.locator('.pikk-home-filterbar a').first().evaluate(e=>getComputedStyle(e,'::after').backgroundImage.includes('linear-gradient')));
     if(width>=900){const side=await page.evaluate(()=>getComputedStyle(document.body).backgroundImage);assert.match(side,/radial-gradient/);assert.match(side,/rgb\(232, 237, 243\)/);assert.doesNotMatch(side,/repeating-linear-gradient|rgb\(16, 62, 145\)|rgb\(123, 15, 24\)/);}
     for(const selector of ['#pikkHomeVisual','.pikk-premium-shortcuts a','#homeFeaturedStage','.home-discovery-strip .preview-card','[aria-label="Official artist discovery"] .preview-card','#tabbar .tab-primary .tab-ico','#topBar #paymentsBtn']){
      const frame=await page.locator(selector).first().evaluate(e=>({mask:getComputedStyle(e).maskImage,composite:getComputedStyle(e).maskComposite,edge:getComputedStyle(e,'::after').clipPath}));
      assert.match(frame.mask,/linear-gradient/,selector+' missing silhouette');
      assert.match(frame.composite,/intersect/,selector+' missing corner intersection');
      assert.match(frame.edge,/polygon\(evenodd/,selector+' missing continuous outline');
     }
     const chip=await page.locator('.pikk-home-filterbar a').first().evaluate(e=>({mask:getComputedStyle(e).maskImage,edge:getComputedStyle(e,'::after').clipPath,border:getComputedStyle(e).borderImageSource,shadow:getComputedStyle(e).boxShadow}));
     assert.match(chip.border,/rgba\(0, 0, 0, 0\)/);assert.ok(chip.shadow.split('inset').length>=3);assert.equal(chip.mask,'none');assert.match(chip.edge,/polygon\(evenodd/);
     if(width>=1024){
       const layout=await page.locator('#homeTopLiveGrid').evaluate(e=>({width:e.getBoundingClientRect().width,available:e.parentElement.getBoundingClientRect().width}));
       assert.ok(layout.width>=layout.available-5,'Top Live grid must fill desktop section');
     }
     const story=await page.locator('.pikk-home-circle-ring').first().evaluate(el=>{const s=getComputedStyle(el);return {radius:s.borderRadius,shape:s.clipPath,background:s.backgroundImage}});
     assert.equal(story.radius,'0px');assert.match(story.shape,/polygon/);assert.match(story.background,/linear-gradient/);
     assert.equal(await page.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(2, 3, 5)');
    }
    if(route==='explore'){
     assert.ok(await page.locator('.pikk-search-intro').isVisible());
     await page.locator('#exploreQ').fill('Drake'); await page.locator('#exploreGo').click(); await page.locator('#exploreClear').click();
     assert.equal(await page.locator('#exploreQ').inputValue(),'');
    }
    if(['posts','music','videos'].includes(route)){
     await page.locator('[data-artist-search]').fill('Jrey Cash');
     assert.equal(await page.locator('[data-artist-term]:visible').count(),1);
     await page.locator('[data-artist-search]').fill('');
    }
    await page.screenshot({path:'visual-review/evolution-'+width+'-'+route+'.png',animations:'disabled'});
   }
   assert.deepEqual(errors,[]);await context.close();
  }
 }finally{await browser.close()}
}finally{server.kill()}
