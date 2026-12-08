import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderPartyLine} from '../src/pages/party-line.js';
import {renderCameraStudio,MAX_RECORD_MS} from '../src/pages/camera-studio.js';
import {renderAiHub} from '../src/pages/ai-hub.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Party Line contains all 50 states and accurately describes media status',()=>{
 const html=renderPartyLine();
 assert.equal((html.match(/<option>/g)||[]).length,50);
 assert.match(html,/Wyoming/);assert.match(html,/Alabama/);assert.match(html,/at least 20 participants/);assert.match(html,/Directory preview only/);
});
test('camera requires explicit permission, is local, and stops on route exit',()=>{
 const html=renderCameraStudio(), src=read('src/pages/camera-studio.js');
 assert.match(html,/Start camera/);assert.match(html,/Nothing is recorded, uploaded or streamed automatically/);
 assert.match(src,/start\.addEventListener\('click',async/);
 assert.match(src,/getUserMedia\(\{video:true,audio:false\}\)/);
 assert.match(src,/getTracks\(\)\.forEach\(t=>t\.stop\(\)\)/);
 assert.match(src,/hashchange/);assert.match(src,/pagehide/);
 assert.doesNotMatch(src,/fetch\(|XMLHttpRequest/);
 assert.equal(MAX_RECORD_MS,30000);
 assert.match(src,/recordTimer=setTimeout\(finish,MAX_RECORD_MS\)/);
 assert.match(src,/12\*1024\*1024/);
 assert.match(src,/URL\.revokeObjectURL/);
 assert.match(html,/Save video locally/); assert.match(html,/Chrome rails/);
});
test('AI hub and new destinations appear in canonical navigation',()=>{
 assert.match(renderAiHub(),/Prompt engineering/);
 const main=read('src/main.js'), menu=read('src/section-menus.js'), create=read('src/create-menu.js');
 for(const route of ['/party-line','/camera-studio','/ai-hub']) assert.ok(main.includes(route));
 assert.ok(menu.includes('#/party-line'));assert.ok(menu.includes('#/ai-hub'));assert.ok(create.includes('#/camera-studio'));
});
