import { esc } from './ui.js';
import { sectionGroups, UTILITY_GROUPS } from './nav-sections.js';
import { HOME_MORE } from './home-showcase.js';
// High-interest features first; preserve the approved featured-stage and media layout.
// Rich visual showcases already cover these direct destinations. All remaining navigation
// destinations are surfaced once in the extended Home shelves, not random duplicate tiles.
const showcased=new Set(['#/girl-talk','#/mens-room','#/money-watch','#/directory','#/explore','#/communities','#/community','#/live','#/messages','#/topics','#/connect#connect-random-chat','#/posts','#/videos','#/shorts','#/music','#/dating','#/games','#/blockwars','#/battles','#/roast-arena','#/shop',...HOME_MORE.map(i=>i[0]).filter(Boolean)]);
export const HOME_FEATURE_ORDER=Object.freeze(['connect','videos','music','games','dating','shop','create']);
export function homeFeatureGroups(){
 const seen=new Set(showcased),planned=new Set();
 const pick=(items)=>items.filter(i=>{if(i.href){if(seen.has(i.href))return false;seen.add(i.href);return true;}if(planned.has(i.title))return false;planned.add(i.title);return true;});
 return [...HOME_FEATURE_ORDER.flatMap(key=>sectionGroups(key).map(g=>({title:g.title,items:pick(g.items)}))),...UTILITY_GROUPS.filter(g=>g.id==='account').map(g=>({title:g.label,items:pick(g.links.map(i=>({title:i.label,href:i.href||'',detail:i.detail||'Open '+i.label})))}))].filter(g=>g.items.length);
}
export function renderHomeEcosystem(){
 return `<section class="home-ecosystem" id="homeEcosystem" aria-labelledby="homeEcosystemTitle">
 <div class="pikk-hs-head"><div><p class="kicker">Discover your world</p><h2 id="homeEcosystemTitle">Explore everything on PIKK</h2></div><a href="#/directory" class="btn ghost">View more sections →</a></div>
 <p class="muted">Find every kind of community, entertainment and opportunity. Unavailable services are marked Planned or Coming Soon.</p>
 ${homeFeatureGroups().map(g=>`<section class="card home-ecosystem-group"><div class="pikk-section-heading"><h3>${esc(g.title)}</h3><a href="#/directory">View more →</a></div><div class="home-ecosystem-grid">${g.items.map(i=>{const inner=`<strong>${esc(i.title)}</strong><small>${esc(i.detail)}</small>`;return i.href?`<a href="${esc(i.href)}" class="btn ghost home-ecosystem-tile">${inner}</a>`:`<span class="btn ghost home-ecosystem-tile home-ecosystem-planned" aria-disabled="true">${inner}</span>`;}).join('')}</div></section>`).join('')}
 </section>`;
}
