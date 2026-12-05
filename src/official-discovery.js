import {esc} from './ui.js';
// Editorial links, not PIKK accounts or claimed partnerships. Do not copy or rehost media.
// Public official artist/publisher/distributor sources verified 2026-12-05.
export const OFFICIAL_VIDEOS=Object.freeze([
 ['DatBoiSkeet','Dirty Money ft. Lil Baby','-rHDLWfiuDI','WORLDSTARHIPHOP'],
 ['Jrey Cash','Chips','IMboFsz0j-E','Jrey Cash'],
 ['4K Turk','Shark Remix','72sjFobYnBU','4K Turk'],
 ['Future','Mask Off','xvZqHgFz51I','Future'],
 ['Travis Scott','MO CITY FLEXOLOGIST','2JPIFEtMJ6o','Travis Scott'],
 ['Ice Spice','Munch (Feelin’ U)','yF-NC3eRsqc','WORLDSTARHIPHOP'],
 ['Rihanna','Diamonds','lWA2pjMjpBs','Rihanna'],
 ['A$AP Rocky','Praise The Lord (Da Shine)','gfIFUdFJdoM','Official release'],
 ['G Herbo','1 Chance','G2JMTwqD170','G Herbo'],
 ['Westside Gunn','LeSalle Station (Visualizer)','1BhT7pk0j84','WestsideGunn'],
 ['YFN Lucci','ON MY MIND.','ICpxWJ_f4Ds','YFN Lucci'],
 ['Lil Baby','Dead Fresh','PXxbEfhtDiM','Lil Baby Official'],
 ['Babyface Ray','#1 Fan','sCtvpxpGE3w','Babyface Ray']
]);
export const OFFICIAL_LINKS=Object.freeze([
 ['Drake','Official video channel','https://www.youtube.com/channel/UCQznUf1SjfDqx65hX3zRDiA'],
 ['Latto','Official artist channel','https://www.youtube.com/channel/UCRQ6wJbGwbF9Wmvp5HfT7Pg'],
 ['Mike Epps','Official comedy and interview channel','https://www.youtube.com/channel/UCTelpYBQRu9xXdkxuBLfDyA'],
 ['Gillie & Wallo','Million Dollaz Worth of Game · publisher','https://www.barstoolsports.com/bios/million-dollaz-worth-of-game'],
 ['Yistol','Artist website','https://www.yistol.com/'],
 ['Big 5ive','Apple Music artist catalog','https://music.apple.com/us/artist/big-5ive/1696359708'],
 ['Pooh Pistols','Apple Music artist catalog','https://music.apple.com/us/artist/pooh-pistols/928246550']
]);
export function renderOfficialDiscovery(){
 return `<section class="card" aria-label="Official artist discovery"><p class="kicker">PIKK CULTURE · EDITORIAL PICKS</p><h2>Music and entertainment</h2><p class="muted">Actual artist releases and official source links. Not live streams, PIKK accounts, endorsements or in-app music licenses.</p><div class="pikk-home-discover-links" style="display:flex;overflow-x:auto;gap:12px;padding:6px 0 12px">${OFFICIAL_VIDEOS.map(([artist,title,id,source])=>`<a class="preview-card" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer" style="flex:0 0 170px;min-width:170px;display:flex;flex-direction:column;gap:5px"><img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" width="170" height="96" alt="" loading="lazy" style="width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:8px"/><strong>${esc(artist)}</strong><span>${esc(title)}</span><small class="muted">YouTube · ${esc(source)} ↗</small></a>`).join('')}</div><div class="grid-2">${OFFICIAL_LINKS.map(([name,desc,url])=>`<a class="preview-card" target="_blank" rel="noopener noreferrer" href="${esc(url)}"><strong>${esc(name)}</strong><small>${esc(desc)} ↗</small></a>`).join('')}</div><p class="muted">Tha Landlord catalog: artist identity and official releases still need confirmation. No sample tracks represented as real music.</p></section>`;
}
