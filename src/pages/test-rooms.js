import {esc,shellPage} from '../ui.js';
import {getRoute,navigate} from '../router.js';
import {request} from '../api/auth-client.js';
import {currentAuthGeneration,isAuthGenerationCurrent,onLiveAuthChange} from '../auth/readiness.js';

const broadcastHref=id=>'#/test-rooms?broadcast='+encodeURIComponent(id);
const roomHref=id=>'#/test-rooms?id='+encodeURIComponent(id);
const roomLink=r=>`<a class="preview-card" href="${roomHref(r.id)}"><strong>${esc(r.title)}</strong><small>${esc(r.category)} · ${esc(r.kind)}${r.starts_at?' · '+esc(new Date(r.starts_at).toLocaleString()):''} · ${r.price?r.price+' test coins':'Free'}</small></a>`;

export function feed(data){
  const posts=data.posts.map(p=>`<article class="preview-card"><small>${esc(p.kind)} · @${esc(p.handle)}</small><strong>${esc(p.title)}</strong>${p.category==='External Live'?`<a href="${broadcastHref(p.id)}">Open broadcast room →</a> <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Watch on provider ↗</a>`:p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${p.category.toLowerCase() === 'music' ? 'Listen ↗' : p.category.toLowerCase() === 'merch' ? 'View merch ↗' : `Open ${esc(p.kind)} →`}</a>`:''}</article>`);
  return [...data.rooms.map(roomLink),...posts].join('')||'<p>No shared content yet.</p>';
}

export function roomShelf(category='',owner=''){
  return `<section class="card" data-room-shelf data-category="${esc(category)}" data-owner="${esc(owner)}"><h3>Rooms, topics &amp; posts</h3><div data-list class="grid-2"></div><a class="btn ghost" href="#/test-rooms?category=${encodeURIComponent(category)}&amp;owner=${encodeURIComponent(owner)}">Browse or create →</a></section>`;
}
export function creatorActivity(handle) {
  const owner = encodeURIComponent(handle);
  return `<section class="card" data-room-shelf data-creator-activity data-category="" data-owner="${esc(handle)}">
    <h3>Creator activity</h3>
    <nav class="row wrap" aria-label="Creator destinations">
      <a class="btn ghost" href="#/test-rooms?category=Lounge&amp;owner=${owner}">Creator Lounge</a>
      <a class="btn ghost" href="#/test-rooms?owner=${owner}">Creator rooms &amp; topics</a>
      <a class="btn ghost" href="#/test-rooms?category=External%20Live&amp;owner=${owner}">Creator broadcasts</a>
      <a class="btn ghost" href="#/test-rooms?category=Music&amp;owner=${owner}">Creator music</a>
      <a class="btn ghost" href="#/test-rooms?category=Merch&amp;owner=${owner}">Creator merch</a>
    </nav>
    <div data-list aria-live="polite"><p class="muted">Loading creator activity…</p></div>
  </section>`;
}

function creatorActivityFeed(data) {
  const scheduled = data.rooms.filter(room => room.starts_at && Date.parse(room.starts_at) > Date.now())
    .sort((first, second) => Date.parse(first.starts_at) - Date.parse(second.starts_at));
  const scheduledIds = new Set(scheduled.map(room => room.id));
  const broadcasts = data.posts.filter(post => post.category === 'External Live');
  const music = data.posts.filter(post => post.category.toLowerCase() === 'music' && post.url);
  const merch = data.posts.filter(post => post.category.toLowerCase() === 'merch' && post.url);
  const media = data.posts.filter(post => !['external live', 'music', 'merch'].includes(post.category.toLowerCase()));
  const section = (title, rooms, posts, empty) => `<section><h4>${esc(title)}</h4><div class="grid-2">${rooms.length || posts.length ? feed({ rooms, posts }) : `<p class="muted">${esc(empty)}</p>`}</div></section>`;
  return section('Music', [], music, 'No music links have been shared.') +
    section('Merch', [], merch, 'No merch links have been shared.') +
    section('Upcoming rooms, events & bookings', scheduled, [], 'No upcoming rooms are listed.') +
    section('Shared broadcasts', [], broadcasts, 'No external broadcasts are listed.') +
    section('Videos, photos & posts', [], media, 'No shared media is listed.') +
    section('Community rooms & topics', data.rooms.filter(room => !scheduledIds.has(room.id)), [], 'No rooms or topics are listed.');
}

export function bindRoomShelf(root){
  const host=root.querySelector('[data-room-shelf]');
  if(!host?.dataset)return;
  const generation=currentAuthGeneration();
  const params=new URLSearchParams({category:host.dataset.category,owner:host.dataset.owner});
  request('/test-rooms?'+params).then(data=>{
    if(host.isConnected&&isAuthGenerationCurrent(generation))host.querySelector('[data-list]').innerHTML=host.hasAttribute('data-creator-activity') ? creatorActivityFeed(data) : feed(data);
  }).catch(e=>{if(host.isConnected&&isAuthGenerationCurrent(generation))host.querySelector('[data-list]').textContent=e.status===401?'Sign in to browse shared content.':'Shared content is unavailable.'});
}
function chat(messages){return `<div>${messages.map(m=>`<p>#${m.id} · <strong>@${esc(m.handle)}</strong> ${m.reply_to?'↳ #'+m.reply_to+' ':''}${esc(m.body)}</p>`).join('')||'Start the conversation.'}</div><button class="btn ghost" data-refresh>Refresh messages</button><form data-reply><label>Reply to<select name="reply_to"><option value="">New message</option>${messages.map(m=>`<option value="${m.id}">#${m.id} · ${esc(m.handle)} · ${esc(m.body.slice(0,45))}</option>`).join('')}</select></label><label>Message<textarea name="body" required maxlength="2000"></textarea></label><button class="btn primary">Send</button></form>`}
export function renderTestRooms(){
  return shellPage('Rooms & topics','<section class="card" id="testRooms"><span class="chip">TEST COINS</span><p role="status">Loading shared rooms…</p><div data-content></div></section>');
}
export function bindTestRooms(root){
  const host=root.querySelector('#testRooms'),content=host.querySelector('[data-content]'),status=host.querySelector('[role=status]');
  const {id,channel,broadcast,category='',owner=''}=getRoute().query;
  const generation=currentAuthGeneration(),alive=()=>host.isConnected&&isAuthGenerationCurrent(generation);
  const off=onLiveAuthChange(()=>{if(!alive()){content.replaceChildren();status.textContent='Account changed. Reopen this page.'}});
  const observer=new MutationObserver(()=>{if(!host.isConnected){off();observer.disconnect()}});
  observer.observe(host.ownerDocument.body,{childList:true,subtree:true});
  const path='/test-rooms'+(broadcast?'/broadcasts/'+encodeURIComponent(broadcast):channel?'/lounge/'+encodeURIComponent(channel):id?'/'+encodeURIComponent(id):'');
  async function draw(){
    const data=await request(path+(id||channel||broadcast?'':'?'+new URLSearchParams({category,owner})));
    if(!alive())return;
    status.textContent='';
    if (broadcast) {
      const b = data.broadcast;
      content.innerHTML = `<article class="card"><p class="kicker">External broadcast · @${esc(b.handle)}</p><h2>${esc(b.title)}</h2>
        <p class="muted">Live status unconfirmed. The provider handles playback.</p>
        <div class="row wrap"><a class="btn primary" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">Watch on provider ↗</a>
        <a class="btn ghost" href="#/test-rooms?category=External%20Live">Browse broadcasts</a></div>
        ${b.can_edit ? `<form data-broadcast-update><label>Title<input name="title" value="${esc(b.title)}" required maxlength="100"></label>
          <label>Public broadcast link<input name="url" type="url" value="${esc(b.url)}" required maxlength="500"></label>
          <button class="btn" type="submit">Update playback link</button></form>` : ''}</article>`;
      content.querySelector('[data-broadcast-update]')?.addEventListener('submit', async event => {
        event.preventDefault();
        const form = event.currentTarget;
        const save = form.querySelector('button');
        save.disabled = true;
        try {
          await request(path,{method:'PUT',body:{title:form.elements.title.value,url:form.elements.url.value}});
          if (alive()) { await draw(); status.textContent = 'Broadcast link updated. Room link stays the same.'; }
        } catch (error) { if (alive()) status.textContent = error.message; }
        finally { save.disabled = false; }
      });
    } else if(channel){
      content.innerHTML=`<h2>Lounge · ${esc(channel)}</h2>${chat(data.messages)}`;
    }else if(id){
      const r=data.room;
      content.innerHTML=`<h2>${esc(r.title)}</h2><p>${esc(r.category)} · <a href="#/user?h=${encodeURIComponent(r.handle)}">@${esc(r.handle)}</a></p>`+(data.admitted?
        `${chat(data.messages)}`:
        `<button class="btn primary" data-pay>Buy access · ${r.price} test coins</button>`);
    }else{
      content.innerHTML=`<h2>${esc(category||'All rooms & topics')}</h2><p>Room test balance: ${data.wallet.balance} coins · Earnings: ${data.wallet.earnings} coins</p><div class="grid-2">${feed(data)}</div>
      <form data-create><h3>Publish a room or topic</h3><label>Title<input name="title" required maxlength="100"></label><label>Category<input name="category" value="${esc(category)}" required maxlength="80"></label><label>Type<select name="kind"><option value="room">Room</option><option value="topic">Topic</option></select></label><label>Admission in test coins<input name="price" type="number" value="0" min="0" max="100" required></label><label>Scheduled start (optional for rooms)<input type="datetime-local" name="starts_at"></label><button class="btn primary">Publish</button></form>
      <form data-post><h3>Share in a category</h3><label>Category<input required name="category" maxlength="80" value="${esc(category)}"></label><label>Type<select name="kind"><option value="post">Post</option><option value="video">Long-form video</option><option value="short">Short</option><option value="photo">Photo</option></select></label><label>Post or caption<textarea name="title" required maxlength="500"></textarea></label><label>Public link for a video, short, photo, Music or Merch listing<input name="url" type="url"></label><button class="btn primary">Share</button></form>
      <h3>Your receipts</h3>${data.receipts.map(r=>`<p><a href="${roomHref(r.id)}">${esc(r.title)}</a> · ${r.amount} test coins · ${esc(r.created.slice(0,10))}</p>`).join('')||'No purchases yet.'}`;
    }
  }
  function error(e){if(alive()){status.textContent=e.message;if(e.status===401)content.innerHTML='<a class="btn" href="#/profile">Sign in</a>'}}
  let busy=false;
  async function run(fn){if(busy||!alive())return;busy=true;try{await fn()}catch(e){error(e)}finally{busy=false}}
  host.addEventListener('click',e=>{
    if(e.target.closest('[data-pay]'))run(async()=>{await request(path+'/join',{method:'POST'});await draw()});
    if(e.target.closest('[data-refresh]'))run(draw);
  });
  host.addEventListener('submit',e=>{
    e.preventDefault();const form=e.target,data=Object.fromEntries(new FormData(form));
    run(async()=>{
      if(form.matches('[data-create]')){
        const room=await request(path,{method:'POST',body:{...data,price:Number(data.price),starts_at:data.starts_at?new Date(data.starts_at).toISOString():null}});
        if(alive())navigate(roomHref(room.id));
      }else if(form.matches('[data-post]')){await request('/test-rooms/posts',{method:'POST',body:data});await draw()}else{await request(channel?path:path+'/messages',{method:'POST',body:{body:data.body,reply_to:Number(data.reply_to)||null}});await draw()}
    });
  });
  run(draw);
}
