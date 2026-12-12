import { esc } from './ui.js';
import { request } from './api/auth-client.js';
import { MERCH, STREAMING_RELEASES } from './data.js';

export function publisherSection(){
 return '<section class="card" data-publisher-feed><div class="pikk-section-heading"><h2>Discover more</h2><label>Topic <select data-topic><option>All topics</option></select></label></div><p class="muted" data-feed-status role="status">Loading publisher updates…</p><div class="publisher-grid" data-feed-items></div><button class="btn ghost" data-feed-next type="button" hidden>View more</button></section>';
}
function publisherCard(item){
 const date=new Date(item.published).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});
 return `<article class="preview-card"><small>${esc(item.topic)} · ${esc(item.source)}</small><h3><a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.title)}</a></h3><time datetime="${esc(item.published)}">${esc(date)}</time></article>`;
}
const features=[
 ...STREAMING_RELEASES.map(r=>({image:r.cover,title:r.title,by:r.artist,href:'#/music',topic:'Artist spotlight'})),
 ...MERCH.map(m=>({image:m.image,title:m.name,by:'$'+m.price+' · Test shop',href:'#/shop',topic:'From the shop'}))
];
function featureCard(item){
 return `<a class="preview-card publisher-feature" href="${item.href}"><img src="${esc(item.image)}" alt="" loading="lazy"><span><small>${esc(item.topic)}</small><strong>${esc(item.title)}</strong><small>${esc(item.by)}</small></span></a>`;
}
export async function bindPublisherFeed(root){
 const host=root.querySelector('[data-publisher-feed]');
 if(!host)return;
 const status=host.querySelector('[data-feed-status]'), grid=host.querySelector('[data-feed-items]'), more=host.querySelector('[data-feed-next]'), select=host.querySelector('[data-topic]');
 let items=[],offset=0,feature=0,selected=[],observer;
 function add(){
   const page=selected.slice(offset,offset+12);
   offset+=page.length;
   grid.insertAdjacentHTML('beforeend',page.map(publisherCard).join(''));
   if(select.value==='All topics' && feature<Math.ceil(features.length/2)){
     const batch=[features[feature],features[(feature+Math.ceil(features.length/2))%features.length]];
     grid.insertAdjacentHTML('beforeend',[...new Set(batch)].map(featureCard).join(''));
     feature++;
   }
   more.hidden=offset>=selected.length;
   if(more.hidden)observer?.disconnect();
 }
 function reset(){
   offset=0;feature=0;grid.replaceChildren();
   selected=select.value==='All topics'?items:items.filter(i=>i.topic===select.value);
   add();
   if(!more.hidden)observer?.observe(more);
 }
 try{
   const data=await request('/daily-publishers');
   if(!host.isConnected)return;
   items=data.items.filter(i=>typeof i.url==='string'&&i.url.startsWith('https://'));
   for (const topic of [...new Set(items.map(i=>i.topic))].sort())select.add(new Option(topic,topic));
   const highlights=items.filter(i=>i.highlight);
   const spotlight=root.querySelector('[data-daily-highlights]');
   if(spotlight&&items.length){
     const top=[],topics=new Set();
     for(const item of [...highlights,...items])if(!topics.has(item.topic)){topics.add(item.topic);top.push(item);}
     spotlight.innerHTML=top.slice(0,4).map(publisherCard).join('');
   }
   status.textContent=items.length?'Publisher updates · Last collected '+new Date(data.refreshed).toLocaleString():'Waiting for the next publisher update.';
 }catch{if(!host.isConnected)return;status.textContent='Publisher updates are currently unavailable.';}
 if('IntersectionObserver' in window){
   observer=new IntersectionObserver(entries=>{
     if(!host.isConnected){observer.disconnect();return;}
     if(entries.some(e=>e.isIntersecting)&&!more.hidden)add();
   },{rootMargin:'200px'});
   window.addEventListener('hashchange',()=>observer.disconnect(),{once:true});
 }
 more.addEventListener('click',add);select.addEventListener('change',reset);reset();
}
