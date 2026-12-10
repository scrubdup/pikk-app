import test from 'node:test';
import assert from 'node:assert/strict';
const mem={};globalThis.localStorage={getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=String(v),removeItem:k=>delete mem[k]};
globalThis.window=globalThis;globalThis.sessionStorage=globalThis.localStorage;
const {sendCreatorSupport,signInLocal,buyCoins,getCoinBalance,getState,signOut}=await import('../src/store.js');
const {supportHref}=await import('../src/creator-support.js');
const {renderHome}=await import('../src/pages/home.js');
test('Home includes eight additional videos beneath the two featured videos, plus category navigation',()=>{
 const home=renderHome();assert.equal((home.match(/class="pikk-home-media-card /g)||[]).length,10);
 assert.match(home,/category=Tennis/);assert.match(home,/Documentaries/);assert.match(home,/Reactions/);
 assert.match(home,/No verified active broadcasts available/);
});
test('support demo deducts exact coins, records recipient and content, rejects self and invalid amounts',()=>{
 signOut();assert.equal(sendCreatorSupport({recipient:'artist',coins:1}).error,'signin');
 signInLocal('support_qa');buyCoins(100);const before=getCoinBalance();
 assert.equal(sendCreatorSupport({recipient:'support_qa',coins:1}).error,'self');
 assert.equal(sendCreatorSupport({recipient:'artist',coins:1.5}).error,'invalid_amount');
 assert.equal(sendCreatorSupport({recipient:'artist',coins:before+1}).error,'insufficient');
 for(const kind of ['profile','post','picture','short','video','live'])assert.ok(sendCreatorSupport({recipient:'artist',kind,content:'abc',coins:5}).ok);
 assert.equal(getCoinBalance(),before-30);
 assert.equal(getState().creatorSupportLedger[0].mode,'test');
 assert.equal(getState().creatorSupportLedger[0].recipient,'artist');
 assert.match(supportHref('artist','short','abc'),/to=artist&kind=short&content=abc/);
});
