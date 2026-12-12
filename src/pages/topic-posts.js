import { esc,shellPage } from '../ui.js';
import { getRoute,navigate } from '../router.js';
import { interestApi } from '../api/interests-client.js';
import { postsApi } from '../api/posts-client.js';
import { safetyApi,REPORT_CATEGORIES } from '../api/safety-client.js';
import { currentAuthGeneration,isAuthGenerationCurrent,onLiveAuthChange } from '../auth/readiness.js';
import { normalizeTopics,pickTopic } from '../lib/interest-topics.js';

const TALK_ROOTS=new Set(['talk','news','politics','entertainment']);
const TALK_LINKS=[['Daily talk','talk'],['World news','news-world'],['National news','news-national'],['Local news','news-local'],['Politics','politics'],['Entertainment','entertainment'],['Stock news','news-stocks'],['Crypto news','news-crypto'],['Hip-hop','news-hip-hop'],['Film & acting','news-film'],['Podcasts','news-podcasts'],['Streamers','news-streamers'],['Fashion','news-fashion'],['Cars & bikes','news-automotive'],['Technology','news-technology'],['AI','news-ai']];
export function renderTalk(){return renderTopicPosts({talk:true})}
export function renderTopicPosts(opts={}){
 const talk=opts.talk===true;
 return shellPage(talk?'PIKK Talk':'PIKK Topic Discussions',`
  <section class="card" id="pikkTopicDiscussions">
    <p class="kicker">PIKK CONNECT · ${talk?'TALK':'INTERESTS'}</p>
    <h2>${talk?'What’s happening?':'Find the conversation'}</h2>
    ${talk?`<p>Short posts, discussions and updates from PIKK members. News and political posts are community contributions, not a verified 24/7 newsroom. Cite trustworthy sources and report suspicious content.</p><nav class="row wrap" aria-label="Talk communities" style="gap:8px;margin:12px 0"><a class="btn ghost" href="#/girl-talk">Girl Talk</a><a class="btn ghost" href="#/mens-room">Men’s Room</a></nav><div class="row wrap" style="gap:8px;margin:12px 0">${TALK_LINKS.map(([label,id])=>`<a class="btn ghost" href="#/talk?topic=${esc(id)}">${esc(label)}</a>`).join('')}<a class="btn ghost" href="#/money-watch">Money Watch</a></div>`:'<p>Browse interests and gaming genres. Discuss games; third-party games are not playable inside PIKK. Community posts are not verified news, financial advice, job offers or ticket sales.</p>'}
    <div class="row wrap" style="gap:8px;margin:12px 0"><a class="btn primary" href="#/topics?feed=personalized">My interest feed</a><a class="btn ghost" href="#/topics">Browse topics</a><a class="btn ghost" href="#/topics?feed=saved">Saved posts</a></div>
    <label for="topicChoice">Discussion topic</label>
    <select id="topicChoice" disabled></select>
    <p id="topicStatus" role="status" aria-live="polite">Loading topics…</p>
    <a class="btn ghost" href="#/profile" id="topicSignIn" hidden>Sign in</a>
    <form id="topicCompose" hidden>
      <label for="topicBody">Write a text post</label>
      <textarea id="topicBody" required maxlength="2000" placeholder="Start a discussion…"></textarea>
      <button class="btn primary" type="submit">Post to this topic</button>
    </form>
    <div id="topicFeed" aria-live="polite"></div>
    <a class="btn ghost" href="#/interests">My interests</a>
  </section>`)
}
export function bindTopicPosts(root, clients={interests:interestApi,posts:postsApi,safety:safetyApi}){
 const panel=root.querySelector('#pikkTopicDiscussions');if(!panel)return;
 const choice=panel.querySelector('#topicChoice'),status=panel.querySelector('#topicStatus'),feed=panel.querySelector('#topicFeed'),form=panel.querySelector('#topicCompose'),sign=panel.querySelector('#topicSignIn');
 const authGen=currentAuthGeneration(); const talkMode=getRoute().path==='/talk'; const personalized=getRoute().query.feed==='personalized', saved=getRoute().query.feed==='saved'; let topics=[],generation=0,busy=false;
 const alive=v=>panel.isConnected&&v===generation&&isAuthGenerationCurrent(authGen);
 const error=e=>{
  status.textContent=e?.status===401?'Sign in to read and participate.': e?.code==='email_unverified'?'Verify your email before posting.':'Request failed. Please retry.';
  if(e?.status===401){sign.hidden=false;form.hidden=true;feed.replaceChildren()}
 };
 const invalidate=()=>{if(!panel.isConnected||isAuthGenerationCurrent(authGen))return;generation++;feed.replaceChildren();form.hidden=true;choice.disabled=true;status.textContent='Account changed. Reopen this page.'};
 const off=onLiveAuthChange(invalidate);const observer=new MutationObserver(()=>{if(!panel.isConnected){off();observer.disconnect()}});observer.observe(panel.ownerDocument.body,{childList:true,subtree:true});
 function draw(posts){
  feed.innerHTML=posts.length?posts.map(p=>`<article class="card topic-post" data-id="${esc(p.id)}">
   <strong>@${esc(p.author||'member')}</strong><p class="body-text">${esc(p.body)}</p>
   <div class="row wrap" style="gap:8px">
    <button type="button" class="btn ghost" data-action="like" data-liked="${Number(p.liked_by_me)?1:0}">${Number(p.liked_by_me)?'Unlike':'Like'} · ${Number(p.like_count)||0}</button>
    <button type="button" class="btn ghost" data-action="comments">Comments · ${Number(p.comment_count)||0}</button>
    <button type="button" class="btn ghost" data-action="bookmark" data-saved="${Number(p.bookmarked_by_me)?1:0}">${Number(p.bookmarked_by_me)?'Unsave':'Save'}</button>
    <button type="button" class="btn ghost" data-action="report">Report</button>
   </div>
   <div class="topic-comments" hidden><div class="topic-comment-list"></div><form class="topic-comment-form"><label>Comment <input name="body" required maxlength="2000"></label><button class="btn ghost" type="submit">Send</button></form></div>
   <form class="topic-report-form" hidden><label>Report reason <select name="category">${REPORT_CATEGORIES.map(c=>`<option value="${esc(c)}">${esc(c.replaceAll('_',' '))}</option>`).join('')}</select></label><button class="btn ghost" type="submit">Submit report</button></form>
  </article>`).join('') : saved ? '<p class="muted">No accessible saved posts yet.</p>' : personalized ? '<p class="muted">No posts match your saved interests yet. <a href="#/interests">Choose interests</a> or <a href="#/topics">browse topics</a>.</p>' : '<p class="muted">No posts in this topic yet. Start the conversation.</p>';
 }
 async function load(){
  const v=++generation;feed.replaceChildren();form.hidden=true;status.textContent='Loading posts…';
  try{const data=await (saved ? clients.posts.savedPosts() : personalized ? clients.posts.myInterestFeed() : clients.posts.discoverTopic(choice.value));if(!alive(v))return;
   if(!Array.isArray(data?.posts))throw new Error();draw(data.posts);form.hidden=personalized||saved;sign.hidden=true;status.textContent=saved?'Your private saved posts.':personalized?'Latest posts matching your saved interests.':'Showing latest posts in this topic.';
  }catch(e){if(alive(v))error(e)}
 }
 async function init(){
  const v=++generation;
  if(personalized||saved){choice.hidden=true;panel.querySelector('label[for="topicChoice"]').hidden=true;await load();return}
  try{topics=normalizeTopics(await clients.interests.topics());if(!alive(v))return;
   if(talkMode)topics=topics.filter(t=>TALK_ROOTS.has(t.parent||t.id));
   choice.innerHTML=topics.map(t=>`<option value="${esc(t.id)}">${t.parent?' — ':''}${esc(t.label)}</option>`).join('');
   choice.value=pickTopic(topics,getRoute().query.topic||(talkMode?'talk':''));choice.disabled=false;await load();
  }catch(e){if(alive(v))error(e)}
 }
 choice.addEventListener('change',()=>{if(isAuthGenerationCurrent(authGen))navigate((talkMode?'#/talk':'#/topics')+'?topic='+encodeURIComponent(choice.value))});
 form.addEventListener('submit',async e=>{e.preventDefault();if(personalized||saved||busy||!isAuthGenerationCurrent(authGen)||form.hidden)return;
  const body=panel.querySelector('#topicBody'), text=body.value.trim(),topic=choice.value,v=generation;if(!text)return;
  busy=true;form.querySelector('button').disabled=true;
  try{await clients.posts.createTopicText(topic,text);if(alive(v)){body.value='';await load()}}catch(err){if(alive(v))error(err)}finally{busy=false;form.querySelector('button').disabled=false}
 });
 feed.addEventListener('click',async e=>{
  const btn=e.target.closest('[data-action]'),post=btn?.closest('.topic-post');if(!post||!isAuthGenerationCurrent(authGen))return;
  const v=generation,id=post.dataset.id,action=btn.dataset.action;btn.disabled=true;
  try{
   if(action==='like'){await (btn.dataset.liked==='1'?clients.posts.unlike(id):clients.posts.like(id));if(alive(v))await load()}
   if(action==='bookmark'){await (btn.dataset.saved==='1'?clients.posts.unbookmark(id):clients.posts.bookmark(id));if(alive(v))await load()}
   if(action==='report')post.querySelector('.topic-report-form').hidden=!post.querySelector('.topic-report-form').hidden;
   if(action==='comments'){const box=post.querySelector('.topic-comments');box.hidden=!box.hidden;if(!box.hidden){const d=await clients.posts.comments(id);if(alive(v)&&post.isConnected)box.querySelector('.topic-comment-list').innerHTML=(d.comments||[]).map(c=>`<p><strong>@${esc(c.author||'member')}</strong> ${esc(c.body)}</p>`).join('')||'<p>No comments yet.</p>'}}
  }catch(err){if(alive(v))error(err)}finally{btn.disabled=false}
 });
 feed.addEventListener('submit',async e=>{
  const f=e.target,post=f.closest('.topic-post');if(!post||!isAuthGenerationCurrent(authGen))return;
  e.preventDefault();const btn=f.querySelector('button');if(btn.disabled)return;btn.disabled=true;const v=generation;
  try{
   if(f.classList.contains('topic-comment-form')){const input=f.elements.body,t=input.value.trim();if(!t)return;await clients.posts.comment(post.dataset.id,t);if(alive(v)){input.value='';await load()}}
   if(f.classList.contains('topic-report-form')){await clients.safety.report({targetType:'post',targetId:post.dataset.id,category:f.elements.category.value});if(alive(v)){f.hidden=true;status.textContent='Report submitted to PIKK.'}}
  }catch(err){if(alive(v))error(err)}finally{btn.disabled=false}
 });
 void init();
}
