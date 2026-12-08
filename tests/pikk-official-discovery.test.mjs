import test from 'node:test';
import assert from 'node:assert/strict';
import {OFFICIAL_VIDEOS,OFFICIAL_LINKS,renderOfficialDiscovery} from '../src/official-discovery.js';
test('real editorial sources are external HTTPS and have valid unique video IDs',()=>{
 assert.equal(new Set(OFFICIAL_VIDEOS.map(x=>x[2])).size,OFFICIAL_VIDEOS.length);
 for(const [artist,title,id,source] of OFFICIAL_VIDEOS){assert.ok(artist&&title&&source);assert.match(id,/^[A-Za-z0-9_-]{11}$/);}
 for(const [name,desc,url] of OFFICIAL_LINKS){assert.ok(name&&desc);assert.equal(new URL(url).protocol,'https:');}
 const html=renderOfficialDiscovery();
 assert.match(html,/Not live streams, PIKK accounts, endorsements or in-app music licenses/);
 assert.match(html,/noopener noreferrer/);assert.match(html,/Jrey Cash/);assert.match(html,/4K Turk/);assert.match(html,/Tha Landlord catalog/);
 assert.doesNotMatch(html,/autoplay|<iframe|<audio/);
});
