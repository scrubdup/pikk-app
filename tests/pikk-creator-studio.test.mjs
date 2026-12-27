import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CREATE_MENU_ITEMS } from '../src/create-menu.js';
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('Creator Studio has one Create entry and a real renderer and binder',()=>{
  const entries=CREATE_MENU_ITEMS.filter(item=>item.title==='PIKK Creator Studio');
  assert.equal(entries.length,1); assert.equal(entries[0].href,'#/creator-studio');
  assert.match(read('src/main.js'), /'\/creator-studio':\s*\{ render: renderCreatorStudio, bind: bindCreatorStudio \}/);
});
test('existing guarded Vault media UI is reused without a second upload implementation',()=>{
  const c=read('src/pages/creator-studio.js');
  assert.match(c,/renderVaultMediaPanelHtml\(\)/);
  assert.match(c,/bindVaultMediaPanel\(root\)/);
  assert.doesNotMatch(c,/fetch\(|localStorage|MediaRecorder|\.upload\(/);
  assert.match(c,/Nothing is published or streamed/);
  assert.match(c,/RTMP relay and platform account connections are not active/);
});
test('creator layout scopes mobile rules and controls to the new route only',()=>{
  const c=read('src/pikk-creator-studio.css');
  assert.match(c,/repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(c,/@media \(max-width: 620px\)/);
  assert.match(c,/grid-template-columns: minmax\(0,1fr\)/);
  assert.match(c,/min-height: 44px/);
});
