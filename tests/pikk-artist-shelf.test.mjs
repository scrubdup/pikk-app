import test from 'node:test';
import assert from 'node:assert/strict';
import {parseHTML} from 'linkedom';
import {renderArtistShelf,bindArtistShelf,OFFICIAL_VIDEOS,OFFICIAL_LINKS} from '../src/official-discovery.js';
test('artist shelves share real external picks and work across discovery sections',()=>{
 for(const surface of ['posts','music','videos','explore']){
  const {document,window}=parseHTML('<main>'+renderArtistShelf(surface)+'</main>');
  const root=document.querySelector('main');
  bindArtistShelf(root);
  const cards=[...root.querySelectorAll('[data-artist-term]')];
  assert.equal(cards.length,OFFICIAL_VIDEOS.length+OFFICIAL_LINKS.length);
  const input=root.querySelector('input');
  input.value='Jrey Cash';input.dispatchEvent(new window.Event('input'));
  assert.equal(cards.filter(c=>!c.hidden).length,1);
  input.value='no-match-xyz';input.dispatchEvent(new window.Event('input'));
  assert.equal(cards.filter(c=>!c.hidden).length,0);
  assert.match(root.querySelector('[data-artist-status]').textContent,/No matching/);
  input.value='';input.dispatchEvent(new window.Event('input'));
  assert.equal(cards.filter(c=>!c.hidden).length,cards.length);
  assert.ok(root.querySelector('a[href="#/posts?tab=artists"]'));
 }
});
