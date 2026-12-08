import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderMusicRightsNotice} from '../src/music-rights-notice.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('creator notice distinguishes release, copyright registration and eligible matching',()=>{
 const html=renderMusicRightsNotice();
 for(const s of ['YouTube','Spotify','Apple Music','Amazon Music','Tidal','exclusive rights','Upload','not register a copyright','device-local drafts','cannot guarantee','noopener noreferrer']) assert.ok(html.includes(s),s);
 assert.ok(html.includes('copyright.gov/register/pa-sr.html'));
 assert.ok(html.includes('support.google.com/youtube/answer/1311402'));
});
test('notice appears in Shield, beats, configured and unconfigured upload, and draft terms',()=>{
 assert.ok(read('src/pages/shield.js').includes('${renderMusicRightsNotice()}'));
 assert.equal((read('src/pages/music.js').match(/\$\{renderMusicRightsNotice\(\)\}/g)||[]).length,3);
 const legal=read('src/pages/legal.js');
 assert.ok(legal.includes('terms-music-rights'));
 assert.ok(legal.includes('pending legal review'));
 assert.ok(legal.includes('not an active DMCA agent designation'));
 assert.ok(read('docs/PIKK_MUSIC_RIGHTS_AND_DMCA_POLICY.md').includes('No registration or agent appointment has been performed'));
});
