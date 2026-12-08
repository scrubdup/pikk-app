import { shellPage, esc } from '../ui.js';
import { sectionGroups, TAB_KEYS, UTILITY_GROUPS } from '../nav-sections.js';
import { TABBAR } from '../data.js';
export const DIRECTORY_GROUPS=Object.freeze([
 ...TAB_KEYS.flatMap(key=>{const tab=TABBAR.find(t=>t.href==='#/'+key);return sectionGroups(key).map(g=>({tab:tab.label,title:g.title,items:g.items.filter(i=>i.href!=='#/directory').map(i=>[i.title,i.href||null,i.detail])})).filter(g=>g.items.length);}),
 ...UTILITY_GROUPS.map(g=>({tab:g.label,title:g.label,items:g.links.map(i=>[i.label,i.href||null,i.detail||'Open '+i.label])}))
]);
export function renderDirectory(){
 const tabs=[...new Set(DIRECTORY_GROUPS.map(g=>g.tab))];
 const grid=tabs.map(tab=>`<details class="card directory-group"${tab==='Connect'?' open':''}><summary class="directory-heading">${esc(tab)}</summary>
 ${DIRECTORY_GROUPS.filter(g=>g.tab===tab).map(group=>`<section class="directory-subgroup"><h3>${esc(group.title)}</h3><div class="directory-grid">${group.items.map(([title,href,detail])=>{const content=`<strong>${esc(title)}</strong><small>${esc(detail)}</small>`;return href?`<a class="btn ghost directory-tile" href="${esc(href)}">${content}</a>`:`<span class="btn ghost directory-tile directory-planned" aria-disabled="true">${content}</span>`;}).join('')}</div></section>`).join('')}</details>`).join('');
 return shellPage('PIKK Directory',`<section id="pikkDirectory" aria-label="All PIKK sections"><p>Expand a main section to find its related features. The directory follows the same groups as the bottom menus; planned tools are clearly marked.</p>${grid}<a class="btn ghost" href="#/connect">Back to Connect</a></section>`);
}
