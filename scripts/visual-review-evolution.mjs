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
  for(const width of [320,390,1440]){
   const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   for(const [route,selector] of [['home','#pikkHomeVisual'],['explore','#exploreQ'],['posts','#artist-discovery'],['music','#artist-discovery'],['videos','#artist-discovery'],['interests','#pikkInterests']]){
    await page.goto(base+'#/'+route,{waitUntil:'domcontentloaded'});
    await page.locator(selector).waitFor({state:'visible',timeout:20000});
    await page.locator('#splash').waitFor({state:'hidden',timeout:20000});
    const size=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:innerWidth}));
    assert.ok(size.scroll<=width+3,route+' '+width+' overflow '+JSON.stringify(size));
    assert.equal(await page.locator('#tabbar a').count(),7);
    assert.ok(await page.locator('#dbs-sticky-player').isVisible());
    if(route==='home')assert.equal(await page.locator('.pikk-premium-shortcuts a').count(),4);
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
