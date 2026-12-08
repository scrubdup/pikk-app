import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Girl Talk is a separate account-backed route with scoped pink controls',()=>{
  assert.match(read('src/main.js'), /'\/girl-talk':\s*\{ render: renderGirlTalk, bind: bindGirlTalk \}/);
  assert.match(read('src/pages/connect.js'), /href="#\/girl-talk"/);
  const ui=read('src/pages/girl-talk.js');
  assert.match(ui, /#pikkGirlTalk \.girl-action/);
  assert.match(ui, /background:#be185d/);
  assert.match(ui, /client\.eligibility\(signal\)/);
  assert.match(ui, /access\?\.isEligible!==true/);
  assert.match(ui, /client\.categories\(signal\)/);
  assert.match(ui, /directory\.hidden=true;list\.replaceChildren\(\)/);
  assert.match(ui, /onLiveAuthChange/);
  assert.match(ui, /title\.textContent=c\.name/);
  assert.doesNotMatch(ui, /localStorage|sessionStorage|test-eligible/);
  assert.match(read('src/api/girl-talk-client.js'), /credentials:'include',cache:'no-store'/);
});
