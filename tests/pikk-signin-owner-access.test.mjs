import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parseHTML} from 'linkedom';
import {renderMastermind, bindMastermind} from '../src/pages/mastermind.js';
import {loadOpsSummary} from '../src/mastermind.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('guest account route gives visible sign-in first and keeps approved header icons',()=>{
  const page=read('src/pages/profile.js');
  const guest=page.slice(page.indexOf('// Own profile / sign-in'),page.indexOf('const myPosts'));
  assert.ok(guest.indexOf('id="loginEmail"')>=0);
  assert.ok(guest.indexOf('id="loginEmail"')<guest.indexOf('id="signupEmail"'));
  assert.doesNotMatch(guest,/Master Mind|OWNER ONLY/);
  assert.match(read('index.html'),/id="pikkSignInLink" href="#\/sign-in">Sign in/);
  assert.match(read('src/main.js'),/'\/sign-in': \{ render: renderProfile, bind: bindProfile \}/);
  assert.match(page,/getLiveAuthMeUserId\(\) !== cached\?\.id/);
  assert.match(page,/session\.roles\.includes\('owner'\)/);
});
test('guest and ordinary users cannot see Master Mind branding or controls on private route',async()=>{
  const previousFetch=globalThis.fetch;
  const oldWindow=globalThis.window;
  const oldDocument=globalThis.document;
  try{
    for(const status of [401,403]){
      const {window,document}=parseHTML('<html><body><main id="app"></main></body></html>');
      globalThis.window=window; globalThis.document=document;
      window.__PIKK_API_BASE__='https://api.test';
      const root=document.getElementById('app');
      root.innerHTML=renderMastermind();
      const calls=[];
      globalThis.fetch=async(url,opts)=>{calls.push(url);assert.equal(opts.credentials,'include');return new Response('{}',{status});};
      assert.doesNotMatch(root.innerHTML,/PIKK Master Mind|OWNER ONLY|mastermindAgentControls/);
      await bindMastermind(root);
      assert.doesNotMatch(root.innerHTML,/PIKK Master Mind|OWNER ONLY|mastermindAgentControls/);
      assert.equal(calls.length,1);
      assert.ok(root.querySelector(status===401?'a[href="#/sign-in"]':'a[href="#/profile"]'));
    }
  } finally {
    globalThis.fetch=previousFetch;globalThis.window=oldWindow;globalThis.document=oldDocument;
  }
});
test('malformed owner summary fails closed',async()=>{
  for(const panels of [null,[],undefined]){
    assert.equal((await loadOpsSummary('https://api.test',async()=>new Response(JSON.stringify({panels}),{status:200}))).state,'error');
  }
});
