(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function s(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function a(i){if(i.ep)return;i.ep=!0;const n=s(i);fetch(i.href,n)}})();function od(e,t=Date.now()){const s=new URL(e);return s.searchParams.set("refresh",String(t)),s.toString()}var rd;(rd=document.getElementById("pikk-refresh-link"))==null||rd.addEventListener("click",function(e){e.preventDefault(),window.location.assign(od(window.location.href))});let dl;function g(e){const t=document.getElementById("toast");t&&(t.textContent=e,t.classList.add("show"),clearTimeout(dl),dl=setTimeout(()=>t.classList.remove("show"),2400))}function l(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function z(e){const t=Math.max(0,Math.floor((Date.now()-e)/1e3));if(t<60)return t+"s";const s=Math.floor(t/60);if(s<60)return s+"m";const a=Math.floor(s/60);return a<24?a+"h":Math.floor(a/24)+"d"}function L(e,t,s={}){let a="";if(s.badgeHtml)a=s.badgeHtml;else if(s.badge){const n=l(s.badge),o=s.badgeAria?` aria-label="${l(s.badgeAria)}"`:"",r=s.badgeTitle||s.badgeAria?` title="${l(s.badgeTitle||s.badgeAria)}"`:"";s.badgeHref?a=`<a class="badge-phase"${o}${r} href="${l(s.badgeHref)}">${n}</a>`:a=`<span class="badge-phase"${o}${r}>${n}</span>`}const i=s.lead?`<p class="lead">${s.lead}</p>`:"";return`
    <section class="page">
      <header class="page-head">
        <h1>${l(e)} ${a}</h1>
        ${i}
      </header>
      ${t}
    </section>
  `}const Ks={heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.5c0 4.6-8.8 10.4-8.8 10.4S3.2 13.1 3.2 8.5a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',home:'<svg viewBox="0 0 24 24"><path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',posts:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 10h8M8 14h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',camera:'<svg viewBox="0 0 24 24"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2.1l1.2-1.8A1.5 1.5 0 0 1 11 3.5h2a1.5 1.5 0 0 1 1.2.7L15.4 6h2.1A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12.5" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',music:'<svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="7" cy="18" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17" cy="16" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',merch:'<svg viewBox="0 0 24 24"><path d="M6 8h12l1 12H5L6 8zm3-3a3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',explore:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',live:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".5"/></svg>',profile:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 19a7 7 0 0 1 14 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',videos:'<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 9.5v5l5-2.5-5-2.5z" fill="currentColor"/></svg>',chat:'<svg viewBox="0 0 24 24"><path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v5A2.5 2.5 0 0 1 16.5 14H11l-3.5 3v-3H7.5A2.5 2.5 0 0 1 5 11.5v-5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 17.5V19a1 1 0 0 0 1.5.85L14 17h2.5" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".55"/></svg>',msg:'<svg viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="12" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4.5 7.5 7.5 5.2L19.5 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',game:'<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 13h2.5M9.25 11.5v3M15.2 12.2h.01M17.3 14.2h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'};function $t(e,t="rel=0"){const s=String(e||"").trim();if(!s)return"";const a=s.includes("?")?"&":"?";return`${s}${a}${t}`}const ji=new Set;function xe(){const e=(location.hash||"").replace(/^#/,"")||"/home";let t="",s=e;const a=e.indexOf("#");a>=0&&(t=e.slice(a+1).split("?")[0],s=e.slice(0,a));const i=s.startsWith("/")?s:"/"+s,n=i.indexOf("?"),o=n===-1?i:i.slice(0,n),r=n===-1?"":i.slice(n+1),c=o.split("/").filter(Boolean).map((d,u)=>{if(u===0)return d;try{return decodeURIComponent(d)}catch{return d}});return{path:"/"+(c[0]||"home"),parts:c,query:Object.fromEntries(new URLSearchParams(r)),elementId:t,raw:i}}function H(e){const s=(e.startsWith("#")?e:"#"+(e.startsWith("/")?e:"/"+e)).replace(/^#/,"");if((location.hash||"").replace(/^#/,"")===s){ji.forEach(i=>i(xe()));return}location.hash=s}function Am(e){return ji.add(e),()=>ji.delete(e)}function Tm(){const e=()=>ji.forEach(t=>t(xe()));window.addEventListener("hashchange",e),location.hash?e():location.hash="/home"}const Pm="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Zr(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||Pm).replace(/\/$/,"")}function ys(){return Zr()}function ve(){return!!Zr()}async function te(e,{method:t="GET",body:s}={}){var o,r,c;const a=Zr();if(!a){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const i=await fetch(a+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await i.json()}catch{}if(!i.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${i.status})`);throw d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.status=i.status,d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d.requestId=(n==null?void 0:n.request_id)||null,d}return n}const Im={me:()=>te("/memberships/me")},De={health:()=>te("/health"),me:()=>te("/auth/me"),sessions:()=>te("/auth/sessions"),revokeOtherSessions:e=>te("/auth/sessions/revoke-others",{method:"POST",body:{password:e}}),signup:({email:e,handle:t,displayName:s,password:a,signupRoles:i=["member"],gender:n})=>te("/auth/signup",{method:"POST",body:{email:e,handle:t,display_name:s,password:a,signup_roles:i,...n?{gender:n}:{}}}),login:({email:e,password:t})=>te("/auth/login",{method:"POST",body:{email:e,password:t}}),logout:()=>te("/auth/logout",{method:"POST",body:{}}),verifyEmail:e=>te("/auth/verify",{method:"POST",body:{token:e}}),resendVerification:()=>te("/auth/resend-verification",{method:"POST",body:{}}),forgotPassword:e=>te("/auth/forgot-password",{method:"POST",body:{email:e}}),resetPassword:({token:e,password:t})=>te("/auth/reset-password",{method:"POST",body:{token:e,password:t}})},$i=Object.freeze({GUEST:"guest",DEMO:"demo",AUTHENTICATED:"authenticated"});let Ma=null;const yr=new Set;let Ns=0;function Xe(){return Ns}function se(e){return e===Ns}function Ei(){return Ns+=1,Ns}function zs(e){return yr.add(e),()=>yr.delete(e)}function ld(e){const t=Ma;if(Ma=e,t!==null&&t!==e&&(Ns+=1),t!==e)for(const s of[...yr])try{s(t,e)}catch{}}function xi(e){const t=e!=null&&e.id?String(e.id):"";return ld(t||null),Ma}function ds(){Ns+=1,ld(null)}function Ke(){return Ma}function Mm({demoUser:e=null,session:t=null}={}){var a;return((t==null?void 0:t.liveFromAuthMe)===!0&&((a=t==null?void 0:t.user)!=null&&a.id)?String(t.user.id):Ma)?$i.AUTHENTICATED:e?$i.DEMO:$i.GUEST}function Lm(e){return e===$i.AUTHENTICATED}const _m=e=>"#/test-rooms?broadcast="+encodeURIComponent(e),kr=e=>"#/test-rooms?id="+encodeURIComponent(e),Dm=e=>`<a class="preview-card" href="${kr(e.id)}"><strong>${l(e.title)}</strong><small>${l(e.category)} · ${l(e.kind)}${e.starts_at?" · "+l(new Date(e.starts_at).toLocaleString()):""} · ${e.price?e.price+" test coins":"Free"}</small></a>`;function cd(e){const t=e.posts.map(s=>`<article class="preview-card"><small>${l(s.kind)} · @${l(s.handle)}</small><strong>${l(s.title)}</strong>${s.category==="External Live"?`<a href="${_m(s.id)}">Open broadcast room →</a> <a href="${l(s.url)}" target="_blank" rel="noopener noreferrer">Watch on provider ↗</a>`:s.url?`<a href="${l(s.url)}" target="_blank" rel="noopener noreferrer">Open ${l(s.kind)} →</a>`:""}</article>`);return[...e.rooms.map(Dm),...t].join("")||"<p>No shared content yet.</p>"}function Ws(e="",t=""){return`<section class="card" data-room-shelf data-category="${l(e)}" data-owner="${l(t)}"><h3>Rooms, topics &amp; posts</h3><div data-list class="grid-2"></div><a class="btn ghost" href="#/test-rooms?category=${encodeURIComponent(e)}&amp;owner=${encodeURIComponent(t)}">Browse or create →</a></section>`}function Ys(e){const t=e.querySelector("[data-room-shelf]");if(!(t!=null&&t.dataset))return;const s=Xe(),a=new URLSearchParams({category:t.dataset.category,owner:t.dataset.owner});te("/test-rooms?"+a).then(i=>{t.isConnected&&se(s)&&(t.querySelector("[data-list]").innerHTML=cd(i))}).catch(i=>{t.isConnected&&se(s)&&(t.querySelector("[data-list]").textContent=i.status===401?"Sign in to browse shared content.":"Shared content is unavailable.")})}function ul(e){return`<div>${e.map(t=>`<p>#${t.id} · <strong>@${l(t.handle)}</strong> ${t.reply_to?"↳ #"+t.reply_to+" ":""}${l(t.body)}</p>`).join("")||"Start the conversation."}</div><button class="btn ghost" data-refresh>Refresh messages</button><form data-reply><label>Reply to<select name="reply_to"><option value="">New message</option>${e.map(t=>`<option value="${t.id}">#${t.id} · ${l(t.handle)} · ${l(t.body.slice(0,45))}</option>`).join("")}</select></label><label>Message<textarea name="body" required maxlength="2000"></textarea></label><button class="btn primary">Send</button></form>`}function Om(){return L("Rooms & topics",'<section class="card" id="testRooms"><span class="chip">TEST COINS</span><p role="status">Loading shared rooms…</p><div data-content></div></section>')}function qm(e){const t=e.querySelector("#testRooms"),s=t.querySelector("[data-content]"),a=t.querySelector("[role=status]"),{id:i,channel:n,broadcast:o,category:r="",owner:c=""}=xe().query,d=Xe(),u=()=>t.isConnected&&se(d),m=zs(()=>{u()||(s.replaceChildren(),a.textContent="Account changed. Reopen this page.")}),p=new MutationObserver(()=>{t.isConnected||(m(),p.disconnect())});p.observe(t.ownerDocument.body,{childList:!0,subtree:!0});const f="/test-rooms"+(o?"/broadcasts/"+encodeURIComponent(o):n?"/lounge/"+encodeURIComponent(n):i?"/"+encodeURIComponent(i):"");async function v(){var E;const S=await te(f+(i||n||o?"":"?"+new URLSearchParams({category:r,owner:c})));if(u())if(a.textContent="",o){const w=S.broadcast;s.innerHTML=`<article class="card"><p class="kicker">External broadcast · @${l(w.handle)}</p><h2>${l(w.title)}</h2>
        <p class="muted">Live status unconfirmed. The provider handles playback.</p>
        <div class="row wrap"><a class="btn primary" href="${l(w.url)}" target="_blank" rel="noopener noreferrer">Watch on provider ↗</a>
        <a class="btn ghost" href="#/test-rooms?category=External%20Live">Browse broadcasts</a></div>
        ${w.can_edit?`<form data-broadcast-update><label>Title<input name="title" value="${l(w.title)}" required maxlength="100"></label>
          <label>Public broadcast link<input name="url" type="url" value="${l(w.url)}" required maxlength="500"></label>
          <button class="btn" type="submit">Update playback link</button></form>`:""}</article>`,(E=s.querySelector("[data-broadcast-update]"))==null||E.addEventListener("submit",async C=>{C.preventDefault();const I=C.currentTarget,A=I.querySelector("button");A.disabled=!0;try{await te(f,{method:"PUT",body:{title:I.elements.title.value,url:I.elements.url.value}}),u()&&(await v(),a.textContent="Broadcast link updated. Room link stays the same.")}catch($){u()&&(a.textContent=$.message)}finally{A.disabled=!1}})}else if(n)s.innerHTML=`<h2>Lounge · ${l(n)}</h2>${ul(S.messages)}`;else if(i){const w=S.room;s.innerHTML=`<h2>${l(w.title)}</h2><p>${l(w.category)} · <a href="#/user?h=${encodeURIComponent(w.handle)}">@${l(w.handle)}</a></p>`+(S.admitted?`${ul(S.messages)}`:`<button class="btn primary" data-pay>Buy access · ${w.price} test coins</button>`)}else s.innerHTML=`<h2>${l(r||"All rooms & topics")}</h2><p>Room test balance: ${S.wallet.balance} coins · Earnings: ${S.wallet.earnings} coins</p><div class="grid-2">${cd(S)}</div>
      <form data-create><h3>Publish a room or topic</h3><label>Title<input name="title" required maxlength="100"></label><label>Category<input name="category" value="${l(r)}" required maxlength="80"></label><label>Type<select name="kind"><option value="room">Room</option><option value="topic">Topic</option></select></label><label>Admission in test coins<input name="price" type="number" value="0" min="0" max="100" required></label><label>Scheduled start (optional for rooms)<input type="datetime-local" name="starts_at"></label><button class="btn primary">Publish</button></form>
      <form data-post><h3>Share in a category</h3><label>Category<input required name="category" maxlength="80" value="${l(r)}"></label><label>Type<select name="kind"><option value="post">Post</option><option value="video">Long-form video</option><option value="short">Short</option><option value="photo">Photo</option></select></label><label>Post or caption<textarea name="title" required maxlength="500"></textarea></label><label>Public media link for a video, short or photo<input name="url" type="url"></label><button class="btn primary">Share</button></form>
      <h3>Your receipts</h3>${S.receipts.map(w=>`<p><a href="${kr(w.id)}">${l(w.title)}</a> · ${w.amount} test coins · ${l(w.created.slice(0,10))}</p>`).join("")||"No purchases yet."}`}function b(S){u()&&(a.textContent=S.message,S.status===401&&(s.innerHTML='<a class="btn" href="#/profile">Sign in</a>'))}let y=!1;async function k(S){if(!(y||!u())){y=!0;try{await S()}catch(E){b(E)}finally{y=!1}}}t.addEventListener("click",S=>{S.target.closest("[data-pay]")&&k(async()=>{await te(f+"/join",{method:"POST"}),await v()}),S.target.closest("[data-refresh]")&&k(v)}),t.addEventListener("submit",S=>{S.preventDefault();const E=S.target,w=Object.fromEntries(new FormData(E));k(async()=>{if(E.matches("[data-create]")){const C=await te(f,{method:"POST",body:{...w,price:Number(w.price),starts_at:w.starts_at?new Date(w.starts_at).toISOString():null}});u()&&H(kr(C.id))}else E.matches("[data-post]")?(await te("/test-rooms/posts",{method:"POST",body:w}),await v()):(await te(n?f:f+"/messages",{method:"POST",body:{body:w.body,reply_to:Number(w.reply_to)||null}}),await v())})}),k(v)}function Ea(){return`<details class="card pikk-rights-notice">
    <summary><strong>Protect your music &amp; beats before release</strong></summary>
    <div>
      <p>Original music may be protected by copyright as soon as it is recorded or otherwise fixed. For U.S. registration, consider both the musical composition and the sound recording. Uploading alone does not register a copyright.</p>
      <p>Release your authorized music through YouTube, Spotify, Apple Music, Amazon Music, Tidal and other legitimate services. Use YouTube Content ID or an authorized rights-management provider only if your work qualifies and you control the exclusive rights for the relevant territories. Distribution is not a guarantee against copying.</p>
      <p>Keep your original masters, producer and beat licenses, sample clearances, collaborator agreements, split sheets and distribution records. A beat or song purchase does not automatically transfer copyright. Do not submit nonexclusive beats or uncleared samples as exclusive references.</p>
      <p>PIKK Shield rights intake will verify evidence and authority before external claims. Today, Shield declarations are device-local drafts, not registration, matching or takedown requests. PIKK cannot guarantee that audio will never be copied or reuploaded.</p>
      <p>Learn more: <a href="https://www.copyright.gov/register/pa-sr.html" target="_blank" rel="noopener noreferrer">U.S. music copyright registration</a> · <a href="https://support.google.com/youtube/answer/1311402" target="_blank" rel="noopener noreferrer">YouTube Content ID eligibility</a> · <a href="#/shield">PIKK Shield</a> · <a href="#/terms">Draft PIKK policy</a>.</p>
    </div>
  </details>`}const dd="#/terms?s=security",ud="PIKK aims to protect personal information, but no online service can guarantee absolute security. By creating an account, you acknowledge that unauthorized access, cyberattacks and data breaches may occur. To the extent permitted by applicable law, PIKK and its owners seek to limit liability for losses caused by third-party attacks beyond PIKK’s reasonable control. Nothing in this notice waives rights or remedies that cannot lawfully be waived, excuses PIKK from its own applicable legal obligations, or limits liability where prohibited. PIKK will investigate security incidents and provide notifications when required by law.";function pd(){return`<section class="card pikk-legal-section" aria-label="Security and data breach notice" data-signup-security-notice>
      <h3>Security &amp; Data Breach Notice</h3>
      <p class="muted">Draft — pending legal review. ${ud}</p>
      <p><a href="${dd}">Security &amp; Limitation of Liability</a> · <a href="#/terms">Terms (draft)</a> · <a href="#/privacy">Privacy (draft)</a></p>
    </section>`}const Ci='<span class="chip pikk-legal-draft">Draft — pending legal review</span>';function Rm(){return L("Terms",`
    <div class="card"><p class="kicker">PIKK Terms of Service</p>${Ci}<p>Full Terms ship before public launch. See also <a href="#/guidelines">Community Guidelines</a> and <a href="#/privacy">Privacy</a>.</p></div>
    <section class="card pikk-legal-section" id="terms-security" aria-labelledby="terms-security-h">
      <h2 id="terms-security-h">Security &amp; Data Breach / Limitation of Liability</h2>${Ci}
      <p>${ud}</p>
    </section>
    <section class="card pikk-legal-section" id="terms-music-rights" aria-labelledby="terms-music-rights-h">
      <h2 id="terms-music-rights-h">Music, Beats &amp; Intellectual Property Protection</h2>${Ci}
      <p>Proposed policy: creators retain ownership except where a separate valid agreement transfers or licenses rights. A purchase is not an automatic copyright assignment. Uploaders must have permission for the rights they use. Rights verification and human review must precede external claims.</p>
      <p>PIKK plans a formal U.S. DMCA process, including a designated agent, public reporting instructions, notices and counter-notices, repeat-infringer procedures, appeals and secure review records. Designation and legal review are pending. This page is not an active DMCA agent designation or a final agreement.</p>
      <p><a href="https://www.copyright.gov/dmca-directory/" target="_blank" rel="noopener noreferrer">U.S. Copyright Office designated-agent directory</a></p>
      ${Ea()}
    </section>`,{badge:"DRAFT"})}function Km(){return L("Privacy",`
    <div class="card"><p class="kicker">PIKK Privacy</p>${Ci}<p>TEST MODE: PIKK account details and some activity are handled by the backend. The full Privacy Policy, including data collection, retention, rights and incident response, requires legal review before public launch.</p>
    <p><a href="${dd}">Security &amp; Data Breach / Limitation of Liability</a></p></div>`,{badge:"DRAFT"})}function Nm(){typeof location<"u"&&/[?&]s=security\b/.test(location.hash)&&setTimeout(()=>{var e;return(e=document.getElementById("terms-security"))==null?void 0:e.scrollIntoView({block:"start"})},50)}const eo=Object.freeze(["Long-form","Documentaries","Reactions","Tennis","Sports","Podcasts","Tutorials","Comedy","News & Commentary","Travel","Gaming","Food & Cooking","Technology"]),ge=[{id:"dirty-money",title:"Dirty Money ft. Lil Baby",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=-rHDLWfiuDI",embed:"https://www.youtube.com/embed/-rHDLWfiuDI"},{id:"93",title:"93 ft. DaBaby",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=zC0BYFxs5W0",embed:"https://www.youtube.com/embed/zC0BYFxs5W0"},{id:"no-love",title:"No Love ft. YFN Lucci",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=6pCVEIE9pB8",embed:"https://www.youtube.com/embed/6pCVEIE9pB8"},{id:"bouquet",title:"Bouquet",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=DTe4OiX2otg",embed:"https://www.youtube.com/embed/DTe4OiX2otg"},{id:"where-im-from",title:"Where I'm From ft. Tee Grizzley",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=BH7_Ttk86eQ",embed:"https://www.youtube.com/embed/BH7_Ttk86eQ"},{id:"gang-ties",title:"Gang Ties",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=0ikbrk901Kc",embed:"https://www.youtube.com/embed/0ikbrk901Kc"},{id:"go-2-work",title:"Go 2 Work",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=gRq8c2i4ESM",embed:"https://www.youtube.com/embed/gRq8c2i4ESM"},{id:"ramen-noodles",title:"Ramen Noodles",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=YNCdtAC273M",embed:"https://www.youtube.com/embed/YNCdtAC273M"},{id:"men-in-blacc",title:"Men In Blacc",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=MKyw-hzxQWY",embed:"https://www.youtube.com/embed/MKyw-hzxQWY"},{id:"king-city",title:"King City",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=wyNJYUqpRFM",embed:"https://www.youtube.com/embed/wyNJYUqpRFM"},{id:"in-her-bag",title:"In Her Bag",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=Dux8rm-pzRg",embed:"https://www.youtube.com/embed/Dux8rm-pzRg"},{id:"lonely",title:"Lonely",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=IVnDjPJ8dRg",embed:"https://www.youtube.com/embed/IVnDjPJ8dRg"},{id:"they-aint-coming-home",title:"They Ain't Coming Home",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=Yi4uBFkn0-o",embed:"https://www.youtube.com/embed/Yi4uBFkn0-o"},{id:"mind-on-a-licc",title:"Mind On A Licc",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=sADinuRcRr4",embed:"https://www.youtube.com/embed/sADinuRcRr4"},{id:"dbs-mix",title:"DatBoiSkeet Mix",artist:"DatBoiSkeet",category:"Mixes",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t",embed:"https://www.youtube.com/embed/videoseries?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t",openLink:"https://www.youtube.com/playlist?list=RDEMDYIvPhQWVGU3Zf3gcxT_4w"},{id:"on-the-radar",title:"On The Radar Interview — Talk of The Town",artist:"DatBoiSkeet",category:"Interviews",youtube:"https://www.youtube.com/watch?v=6IFiHo5HrdE",embed:"https://www.youtube.com/embed/6IFiHo5HrdE"}],to=[{id:"dbs-mix",title:"DatBoiSkeet Mix",blurb:"Official channel Music Videos playlist embed (stable). YouTube Radio Mix link kept as Play on YouTube — RD mixes often fail to embed.",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t",embed:"https://www.youtube.com/embed/videoseries?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t",openLink:"https://www.youtube.com/playlist?list=RDEMDYIvPhQWVGU3Zf3gcxT_4w",source:"channel-pl-music-videos + user-t96u openLink"}],wr=[{id:"pl-music-videos",title:"DatBoiSkeet Music Videos",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t"},{id:"pl-interviews",title:"DatBoiSkeet Interviews",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQHoRjRTD58TpLGqm0XMsa7U"},{id:"pl-vlogs",title:"DatBoiSkeet Vlogs",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQEqroQ8LYGLgpDfzK3pyutQ"}],Bm=[{category:"Interviews",title:"Off The Porch (no verified DatBoiSkeet YouTube URL yet — add via Admin)"},{category:"Behind the Scenes",title:"BTS clips (coming soon)"},{category:"Exclusive Videos",title:"Vault / member exclusives (coming soon)"}],Ee={youtube:"https://www.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA",youtubeHandle:"https://www.youtube.com/@DatBoiSkeet1",youtubeMusic:"https://music.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA",spotify:"https://open.spotify.com/artist/0Po64h8VleQOR97okM68zh",apple:"https://music.apple.com/us/artist/datboiskeet/1270542870"},lt=[{id:"stream-dirty-money",title:"Dirty Money (feat. Lil Baby)",artist:"DatBoiSkeet",type:"single",year:2018,albumNote:"From Broke Is the Root of All Evil",cover:"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2a/7a/67/2a7a676e-af85-489e-55fd-2bae2793948b/datboiskeet-bitroae-cover-3000px.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/track/17Pw88uBIWpgOVCfhEyszG",apple:"https://music.apple.com/us/song/dirty-money-feat-lil-baby/1395681218",youtubeMusic:"https://music.youtube.com/watch?v=-rHDLWfiuDI",youtube:"https://www.youtube.com/watch?v=-rHDLWfiuDI"}},{id:"stream-93",title:"93 (feat. DaBaby)",artist:"DatBoiSkeet",type:"single",year:2019,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/19/60/5f/19605f4c-7014-6dbc-ca18-baa2a672c697/194923194110.png/600x600bb.jpg",links:{spotify:"https://open.spotify.com/track/3gKwZybDOkUoz2wXquDHVZ",apple:"https://music.apple.com/us/album/93-feat-da-baby-single/1493456214",youtubeMusic:"https://music.youtube.com/watch?v=zC0BYFxs5W0",youtube:"https://www.youtube.com/watch?v=zC0BYFxs5W0"}},{id:"stream-no-love",title:"No Love (feat. YFN Lucci)",artist:"DatBoiSkeet",type:"single",year:2017,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/49/e5/62/49e56292-e427-3992-84bd-ead0b06fb06a/artwork.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/track/2KqnCXMM0lAMlEv1fDN63o",apple:"https://music.apple.com/us/album/no-love-feat-yfn-lucci-single/1317778810",youtubeMusic:"https://music.youtube.com/watch?v=6pCVEIE9pB8",youtube:"https://www.youtube.com/watch?v=6pCVEIE9pB8"}},{id:"stream-broke",title:"Broke Is the Root of All Evil",artist:"DatBoiSkeet",type:"album",year:2018,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2a/7a/67/2a7a676e-af85-489e-55fd-2bae2793948b/datboiskeet-bitroae-cover-3000px.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/album/51j6ReXYreCDV0ZwtPdj1Q",apple:"https://music.apple.com/us/album/broke-is-the-root-of-all-evil/1395680910",youtubeMusic:"https://music.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA"}},{id:"stream-talk",title:"Talk of the Town",artist:"DatBoiSkeet",type:"album",year:2020,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f6/0d/a0/f60da0bf-c3de-8b12-5cd8-e8c1d3c2053b/artwork.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/album/4OY5rM0TBPDsC4n8Dka4Gr",apple:"https://music.apple.com/us/album/talk-of-the-town/1541180619",youtubeMusic:"https://music.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA"}},{id:"stream-said-you-love-me",title:"Said You Love Me",artist:"DatBoiSkeet",type:"single",year:2025,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f4/4f/6b/f44f6b18-dff9-0486-e6e6-a615724e02fe/artwork.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/album/7FhoRIzhuGgmt2pZlWMc5c",apple:"https://music.apple.com/us/album/said-you-love-me-single/1835164001",youtubeMusic:"https://music.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA"}}],_s=[{id:"long-story-short",title:"Long Story Short",artist:"DatBoiSkeet",cover:"/music/01_Long_Story_Short_Coming_Soon.jpg",status:"Coming Soon",order:1},{id:"ladies-only",title:"Ladies Only",artist:"DatBoiSkeet",cover:"/music/02_Ladies_Only_Coming_Soon.jpg",status:"Coming Soon",order:2}],jm=[{id:"vault-long-story-short",title:"Long Story Short (Vault Preview)",artist:"DatBoiSkeet",cover:"/music/01_Long_Story_Short_Coming_Soon.jpg",tier:"skeet+",status:"Coming Soon"},{id:"vault-ladies-only",title:"Ladies Only (Vault Exclusive)",artist:"DatBoiSkeet",cover:"/music/02_Ladies_Only_Coming_Soon.jpg",tier:"backstage",status:"Coming Soon"}],pl=[{id:"long-story-short",title:"Long Story Short",artist:"DatBoiSkeet",cover:"/music/01_Long_Story_Short_Coming_Soon.jpg",price:1.29,status:"Coming Soon"},{id:"ladies-only",title:"Ladies Only",artist:"DatBoiSkeet",cover:"/music/02_Ladies_Only_Coming_Soon.jpg",price:1.29,status:"Coming Soon"}],Re=[{id:"hat-716-orange",name:"716 Buffalo Braves Snapback (Black/Orange)",price:30,category:"Hats",image:"/merch/01_black_orange_716_hat.jpeg",shopUrl:"https://foreignx-change.com"},{id:"hat-716-blue",name:"716 Buffalo Hat (Blue/Red)",price:30,category:"Hats",image:"/merch/02_blue_red_716_hat.jpeg",shopUrl:"https://foreignx-change.com"},{id:"jacket-blue",name:"Buffalo Sports Varsity Jacket (Blue/White)",price:200,category:"Jackets",image:"/merch/03_blue_buffalo_jacket.jpeg",shopUrl:"https://foreignx-change.com"},{id:"jacket-black",name:"Foreign X-Change Buffalo Varsity (Black/White)",price:200,category:"Jackets",image:"/merch/07_black_buffalo_jacket.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-fx-back",name:"Foreign X-Change Graphic Tee (Back)",price:65,category:"Shirts",image:"/merch/04_black_fx_tee_back_screenshot.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-fx-front",name:"Foreign X-Change Text Tee (Front)",price:65,category:"Shirts",image:"/merch/05_black_fx_tee_front_screenshot.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-ptsd",name:"PTSD Tee (Black)",price:65,category:"Shirts",image:"/merch/06_black_ptsd_tee.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-abstract",name:"Abstract FX Tee (White)",price:65,category:"Shirts",image:"/merch/08_white_abstract_fx_tee.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-dealer",name:"Support Your Local Dealer Tee (Navy)",price:65,category:"Shirts",image:"/merch/09_navy_dealer_tee.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-skulls",name:"Skulls FX Tee (White)",price:65,category:"Shirts",image:"/merch/10_white_skulls_tee.jpeg",shopUrl:"https://foreignx-change.com"}],Ai=[{id:"frame-chrome-crown",name:"Chrome Crown",category:"frames",rarity:"legendary",price:12.99,emoji:"👑"},{id:"frame-iced-out",name:"Iced Out",category:"frames",rarity:"epic",price:9.99,emoji:"💎"},{id:"frame-trap-flame",name:"Trap Flame",category:"frames",rarity:"epic",price:7.99,emoji:"🔥"},{id:"frame-rodeo-gold",name:"Rodeo Gold",category:"frames",rarity:"rare",price:5.99,emoji:"🤠"},{id:"frame-rose-petals",name:"Rose Petals",category:"frames",rarity:"rare",price:4.99,emoji:"🌹"},{id:"fx-bass-pulse",name:"Bass Pulse",category:"effects",rarity:"epic",price:8.99,emoji:"🎵"},{id:"fx-snowfall",name:"Snowfall",category:"effects",rarity:"rare",price:5.99,emoji:"❄️"},{id:"fx-city-lights",name:"City Lights",category:"effects",rarity:"epic",price:7.99,emoji:"🌃"},{id:"fx-holo-glitch",name:"Holographic Glitch",category:"effects",rarity:"legendary",price:14.99,emoji:"✨"},{id:"ban-skyline",name:"City Skyline",category:"banners",rarity:"rare",price:4.99,emoji:"🏙️"},{id:"ban-studio",name:"Studio Booth",category:"banners",rarity:"rare",price:4.99,emoji:"🎙️"},{id:"ban-arena",name:"Arena Lights",category:"banners",rarity:"epic",price:6.99,emoji:"🏟️"},{id:"ban-chrome",name:"Luxury Chrome",category:"banners",rarity:"legendary",price:11.99,emoji:"🪞"},{id:"name-chrome",name:"Chrome Name",category:"name styles",rarity:"epic",price:6.99,emoji:"🅰️"},{id:"name-neon",name:"Neon Name",category:"name styles",rarity:"rare",price:3.99,emoji:"💜"},{id:"name-varsity",name:"Bold Varsity",category:"name styles",rarity:"rare",price:3.99,emoji:"🏟️"},{id:"name-western",name:"Western Script",category:"name styles",rarity:"epic",price:5.99,emoji:"🏜️"},{id:"badge-dayone",name:"Day One (cosmetic style)",category:"badges",rarity:"rare",price:2.99,emoji:"1️⃣"},{id:"badge-topfan",name:"Top Fan (cosmetic style)",category:"badges",rarity:"epic",price:4.99,emoji:"⭐"},{id:"badge-backstage",name:"Backstage Glow",category:"badges",rarity:"epic",price:5.99,emoji:"🎫"}],Fm=[{id:"all",label:"All"},{id:"frames",label:"Frames"},{id:"effects",label:"Effects"},{id:"banners",label:"Banners"},{id:"name styles",label:"Name styles"},{id:"badges",label:"Badges"}],so=[{id:"skeet",name:"PIKK+",price:3.99,blurb:"Early releases · basic Vault"},{id:"backstage",name:"Backstage",price:7.99,blurb:"Deeper Vault · studio lives · listening rooms"},{id:"inner",name:"Inner Circle",price:12.99,blurb:"VIP drops · private Q&As · Inner Circle rooms"}],Um=[{label:"Long Story Short",src:"/music/01_Long_Story_Short_Coming_Soon.jpg"},{label:"Ladies Only",src:"/music/02_Ladies_Only_Coming_Soon.jpg"},{label:"716 Orange Hat",src:"/merch/01_black_orange_716_hat.jpeg"},{label:"716 Blue Hat",src:"/merch/02_blue_red_716_hat.jpeg"},{label:"Blue Jacket",src:"/merch/03_blue_buffalo_jacket.jpeg"},{label:"PTSD Tee",src:"/merch/06_black_ptsd_tee.jpeg"}],Gm=[{route:"/explore",title:"Explore",blurb:"Discover DatBoiSkeet · creators · drops"},{route:"/music",title:"Music",blurb:"Long Story Short · Ladies Only · Vault"},{route:"/videos",title:"Videos",blurb:"Official music videos"},{route:"/posts",title:"Posts",blurb:"Text · Picture · Short · Video"},{route:"/shorts",title:"Shorts",blurb:"Under Posts · quick clips"},{route:"/live",title:"Live",blurb:"Go live · TEST MODE demo"},{route:"/shop",title:"PIKK Shop",blurb:"Foreign X-Change merch · external checkout"},{route:"/community",title:"PIKK Lounge",blurb:"Artist-owned rooms · Phase 2"},{route:"/music",title:"Vault",blurb:"Member exclusives · Coming Soon",hash:"vault"},{route:"/marketplace",title:"Marketplace",blurb:"Brand ads & sponsored offers"},{route:"/missions",title:"Missions",blurb:"Clipper promo campaigns"},{route:"/clippers",title:"Clippers",blurb:"Apply · cut clips · earn"}],Vm=[{id:"home",label:"Home",href:"#/home"},{id:"explore",label:"Explore",href:"#/explore"},{id:"profile",label:"Profile / Sign in",href:"#/profile"},{id:"watch",label:"Watch",links:[{href:"#/videos",label:"Videos"},{href:"#/live",label:"Live"},{href:"#/openmic",label:"Open Mic / Talent Discovery (24/7)"},{href:"#/spotlight",label:"Spotlight (24/7)"},{href:"#/multiguest",label:"Multi-Guest Live"}]},{id:"music",label:"Music",links:[{href:"#/music",label:"Music & Vault"}]},{id:"social",label:"Social",links:[{href:"#/posts",label:"Posts"},{href:"#/posts?compose=1",label:"Post · Text / Picture / Short / Video"},{href:"#/shorts",label:"Shorts (in Posts)"},{href:"#/notifications",label:"Notifications"},{href:"#/connect",label:"Connect"},{href:"#/dating",label:"Dating & Connections"},{href:"#/community",label:"Community / Lounge"}]},{id:"messages",label:"Messages",href:"#/messages"},{id:"games",label:"Games",links:[{href:"#/games",label:"PIKK Arcade · 15 Games Coming Soon"},{href:"#/blockwars",label:"Block Wars · Coming Soon"}]},{id:"shop",label:"Shop",links:[{href:"#/merch",label:"Foreign X-Change Merch"},{href:"#/marketplace",label:"Marketplace"},{href:"#/shop",label:"PIKK Shop"},{href:"#/profile-shop",label:"Profile Shop · cosmetics"}]},{id:"earn",label:"Creators & Earnings",links:[{href:"#/wallet",label:"Wallet"},{href:"#/earnings",label:"Creator Earnings"},{href:"#/missions",label:"Missions"},{href:"#/clippers",label:"Clippers Apply"},{href:"#/share",label:"Share & Earn"},{href:"#/refer",label:"Refer & Earn"},{href:"#/pricing",label:"Pricing (rules & fees)"}]},{id:"account",label:"Account",links:[{href:"#/profile",label:"Profile"},{href:"#/signup",label:"Signup / Creator Apps"},{href:"#/loyalty",label:"Loyalty Club"},{href:"#/fanclubs",label:"Fan Clubs"},{href:"#/guidelines",label:"Community Guidelines"}]},{id:"studio",label:"Studio / Owner",links:[{href:"#/admin",label:"Admin"},{href:"#/phases",label:"Development Phases"},{href:"#/launch",label:"Launch Readiness"}]}];Vm.flatMap(e=>e.href?[{href:e.href,label:e.label}]:e.links||[]);const fn=[{href:"#/music",label:"Music",icon:"music"},{href:"#/videos",label:"Videos",icon:"videos"},{href:"#/connect",label:"Connect",icon:"profile"},{href:"#/create",label:"Create",icon:"live",primary:!0},{href:"#/dating",label:"Dating",icon:"heart"},{href:"#/games",label:"Games",icon:"game"},{href:"#/shop",label:"Shop",icon:"merch"}],md={DEV:!1,VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},hd="dbs_v1",xa=()=>({user:null,profiles:{dbs:{id:"dbs",username:"DatBoiSkeet",bio:"Official DatBoiSkeet · Long Story Short & Ladies Only Coming Soon · Vault · Foreign X-Change",avatar:"/brand/pikk-logo-square.png",followers:[],following:[],verified:!0}},posts:[],comments:{},likes:{},clipperApps:[],creatorSellApps:[],brandApps:[],listings:[],live:null,liveHistory:[],liveSongRequests:[],coins:{balance:0,history:[]},liveGiftLedger:[],liveGbChallengePop:null,threads:{},demoUnreadSeeded:!1,messagePrefs:{allowDMs:!0,allowRequests:!0},notifications:{releases:!0,lives:!0,messages:!0,quietHours:!1},wallet:{balance:0,history:[]},creatorWallet:{available:0,holds:0,threshold:25,verification:"demo_unverified",earnings:[],payouts:[]},catalog:[],missions:[],giftBattles:{active:null,history:[],champions:[],prefs:{invitationsEnabled:!0}},multiGuest:{active:null,history:[]},spotlight:{nowPlaying:null,queue:[],history:[],houseIndex:0},fanClubs:{clubs:[],posts:{},seeded:!1},shareEarn:{platformsLinked:[],challenge:null,submissions:[],rewardsClaimed:[]},referEarn:{code:"",invitees:[],milestonesClaimed:[]},restream:{platforms:{},selected:[],session:null,history:[],ingest:null,campaign:{tier:null,status:"none",enrolledAt:null,cancelledAt:null},campaignConfig:null},loyalty:{points:0,history:[],badges:[],publicVisible:!0,lastActionAt:{},dayCounts:{}},openMic:{applications:[],seeded:!1,houseIndex:0},profileShop:{owned:[],equipped:{},reduceMotion:!1},hotFeed:{lives:[],posts:[],seededLives:!1,seededPosts:!1,seededPostsVer:0},engagementAlerts:[],engagementAlertThresholds:{postScore:10,commentCount:5},postShares:{},splashSeenAt:0,dailyGoals:{app:null,liveByHost:{},history:[]}});function Hm(){var e,t,s,a,i,n,o,r,c,d,u,m,p,f,v,b,y,k,S,E,w,C,I,A,$,_,x,O,B,j,R,M,N,G,F,V,W,Y,J,X,re,je,Tt,es,ft,Pt,ts,oe,Fe,ze,ri;try{const oi=localStorage.getItem(hd);if(!oi)return xa();const T=JSON.parse(oi),P=xa();return{...P,...T,profiles:{...P.profiles,...T.profiles||{}},notifications:{...P.notifications,...T.notifications||{}},wallet:{...P.wallet,...T.wallet||{}},creatorWallet:{...P.creatorWallet,...T.creatorWallet||{},earnings:Array.isArray((e=T.creatorWallet)==null?void 0:e.earnings)?T.creatorWallet.earnings:[],payouts:Array.isArray((t=T.creatorWallet)==null?void 0:t.payouts)?T.creatorWallet.payouts:[],available:Number((s=T.creatorWallet)==null?void 0:s.available)||0,holds:Number((a=T.creatorWallet)==null?void 0:a.holds)||0,threshold:Number((i=T.creatorWallet)==null?void 0:i.threshold)>0?Number(T.creatorWallet.threshold):25,verification:((n=T.creatorWallet)==null?void 0:n.verification)==="demo_verified"?"demo_verified":"demo_unverified"},brandApps:T.brandApps||[],listings:Array.isArray(T.listings)?T.listings:[],live:T.live??null,liveHistory:Array.isArray(T.liveHistory)?T.liveHistory:[],liveSongRequests:Array.isArray(T.liveSongRequests)?T.liveSongRequests:[],coins:{balance:Number((o=T.coins)==null?void 0:o.balance)||0,history:Array.isArray((r=T.coins)==null?void 0:r.history)?T.coins.history:[]},liveGiftLedger:Array.isArray(T.liveGiftLedger)?T.liveGiftLedger:[],liveGbChallengePop:T.liveGbChallengePop||null,threads:{...T.threads||{}},demoUnreadSeeded:!!T.demoUnreadSeeded,messagePrefs:{...P.messagePrefs,...T.messagePrefs||{}},catalog:Array.isArray(T.catalog)?T.catalog:[],missions:Array.isArray(T.missions)?T.missions:[],giftBattles:{...P.giftBattles,...T.giftBattles||{},history:Array.isArray((c=T.giftBattles)==null?void 0:c.history)?T.giftBattles.history:[],champions:Array.isArray((d=T.giftBattles)==null?void 0:d.champions)?T.giftBattles.champions:[],prefs:{...P.giftBattles.prefs,...((u=T.giftBattles)==null?void 0:u.prefs)||{}},active:((m=T.giftBattles)==null?void 0:m.active)??null},multiGuest:{...P.multiGuest,...T.multiGuest||{},history:Array.isArray((p=T.multiGuest)==null?void 0:p.history)?T.multiGuest.history:[],active:((f=T.multiGuest)==null?void 0:f.active)??null},fanClubs:{...P.fanClubs,...T.fanClubs||{},clubs:Array.isArray((v=T.fanClubs)==null?void 0:v.clubs)?T.fanClubs.clubs:[],posts:(b=T.fanClubs)!=null&&b.posts&&typeof T.fanClubs.posts=="object"?T.fanClubs.posts:{},seeded:!!((y=T.fanClubs)!=null&&y.seeded)},shareEarn:{...P.shareEarn,...T.shareEarn||{},platformsLinked:Array.isArray((k=T.shareEarn)==null?void 0:k.platformsLinked)?T.shareEarn.platformsLinked:[],challenge:((S=T.shareEarn)==null?void 0:S.challenge)??null,submissions:Array.isArray((E=T.shareEarn)==null?void 0:E.submissions)?T.shareEarn.submissions:[],rewardsClaimed:Array.isArray((w=T.shareEarn)==null?void 0:w.rewardsClaimed)?T.shareEarn.rewardsClaimed:[]},referEarn:{...P.referEarn,...T.referEarn||{},code:typeof((C=T.referEarn)==null?void 0:C.code)=="string"?T.referEarn.code:"",invitees:Array.isArray((I=T.referEarn)==null?void 0:I.invitees)?T.referEarn.invitees:[],milestonesClaimed:Array.isArray((A=T.referEarn)==null?void 0:A.milestonesClaimed)?T.referEarn.milestonesClaimed:[]},restream:{...P.restream,...T.restream||{},platforms:($=T.restream)!=null&&$.platforms&&typeof T.restream.platforms=="object"?T.restream.platforms:{},selected:Array.isArray((_=T.restream)==null?void 0:_.selected)?T.restream.selected:[],session:((x=T.restream)==null?void 0:x.session)??null,history:Array.isArray((O=T.restream)==null?void 0:O.history)?T.restream.history:[],ingest:((B=T.restream)==null?void 0:B.ingest)??null,campaign:{...P.restream.campaign,...((j=T.restream)==null?void 0:j.campaign)||{}},campaignConfig:((R=T.restream)==null?void 0:R.campaignConfig)??null},loyalty:{...P.loyalty,...T.loyalty||{},points:Number((M=T.loyalty)==null?void 0:M.points)||0,history:Array.isArray((N=T.loyalty)==null?void 0:N.history)?T.loyalty.history:[],badges:Array.isArray((G=T.loyalty)==null?void 0:G.badges)?T.loyalty.badges:[],publicVisible:((F=T.loyalty)==null?void 0:F.publicVisible)===void 0?!0:!!T.loyalty.publicVisible,lastActionAt:(V=T.loyalty)!=null&&V.lastActionAt&&typeof T.loyalty.lastActionAt=="object"?T.loyalty.lastActionAt:{},dayCounts:(W=T.loyalty)!=null&&W.dayCounts&&typeof T.loyalty.dayCounts=="object"?T.loyalty.dayCounts:{}},openMic:{...P.openMic,...T.openMic||{},applications:Array.isArray((Y=T.openMic)==null?void 0:Y.applications)?T.openMic.applications:[],seeded:!!((J=T.openMic)!=null&&J.seeded),houseIndex:typeof((X=T.openMic)==null?void 0:X.houseIndex)=="number"?T.openMic.houseIndex:0},profileShop:{...P.profileShop,...T.profileShop||{},owned:Array.isArray((re=T.profileShop)==null?void 0:re.owned)?T.profileShop.owned:[],equipped:(je=T.profileShop)!=null&&je.equipped&&typeof T.profileShop.equipped=="object"?T.profileShop.equipped:{},reduceMotion:!!((Tt=T.profileShop)!=null&&Tt.reduceMotion)},hotFeed:{...P.hotFeed,...T.hotFeed||{},lives:Array.isArray((es=T.hotFeed)==null?void 0:es.lives)?T.hotFeed.lives:[],posts:Array.isArray((ft=T.hotFeed)==null?void 0:ft.posts)?T.hotFeed.posts:[],seededLives:!!((Pt=T.hotFeed)!=null&&Pt.seededLives),seededPosts:!!((ts=T.hotFeed)!=null&&ts.seededPosts),seededPostsVer:Number((oe=T.hotFeed)==null?void 0:oe.seededPostsVer)||0},engagementAlerts:Array.isArray(T.engagementAlerts)?T.engagementAlerts:[],postShares:T.postShares&&typeof T.postShares=="object"?T.postShares:{},creatorSellApps:Array.isArray(T.creatorSellApps)?T.creatorSellApps:[],dailyGoals:{...P.dailyGoals,...T.dailyGoals||{},app:((Fe=T.dailyGoals)==null?void 0:Fe.app)??null,liveByHost:(ze=T.dailyGoals)!=null&&ze.liveByHost&&typeof T.dailyGoals.liveByHost=="object"?T.dailyGoals.liveByHost:{},history:Array.isArray((ri=T.dailyGoals)==null?void 0:ri.history)?T.dailyGoals.history:[]}}}catch{return xa()}}function q(e){localStorage.setItem(hd,JSON.stringify(e))}let h=Hm();function D(){return h}function ml(e){return h={...h,...e},q(h),h}function zm(e){return h=e(h)||h,q(h),h}function Ct(e){e&&(h={...h,profiles:{...h.profiles,[e.id]:{id:e.id,username:e.username,bio:e.bio||"",avatar:e.avatar||"",followers:e.followers||[],following:e.following||[],memberships:e.memberships||{},verified:!!e.verified}}})}function gs(e){return e?h.user&&h.user.id===e?h.user:h.profiles[e]||null:null}function hl(e){const t=gs(e);return t?(t.followers||[]).map(s=>gs(s)||{id:s,username:s}).filter(Boolean):[]}function Sr(e){const t=gs(e);return t?(t.following||[]).map(s=>gs(s)||{id:s,username:s}).filter(Boolean):[]}function fd(){if(h.posts.length)return;const e=[{id:"p1",userId:"dbs",username:"DatBoiSkeet",text:"Long Story Short — cover is up. Coming Soon on DBS Music. Stay ready.",image:"/music/01_Long_Story_Short_Coming_Soon.jpg",at:Date.now()-864e5*2},{id:"p2",userId:"dbs",username:"DatBoiSkeet",text:"Foreign X-Change — hats, tees & jackets. Checkout on ForeignX-Change.com (not inside DBS).",image:"/merch/01_black_orange_716_hat.jpeg",at:Date.now()-864e5},{id:"p3",userId:"dbs",username:"DatBoiSkeet",text:"Ladies Only — cover art live. Official playback unlocks when the single drops.",image:"/music/02_Ladies_Only_Coming_Soon.jpg",at:Date.now()-864e5*3},{id:"p4",userId:"dbs",username:"DatBoiSkeet",text:"716 Buffalo Braves snapback on Foreign X-Change — shop the external store.",image:"/merch/02_blue_red_716_hat.jpeg",at:Date.now()-864e5*4}];h={...h,posts:e,likes:{p1:[],p2:[],p3:[],p4:[]},comments:{p1:[],p2:[],p3:[],p4:[]}},q(h)}function Va(e){const t=(e||"Fan").trim().slice(0,24)||"Fan",s="u_"+t.toLowerCase().replace(/\W+/g,"_")+"_"+Date.now().toString(36),a={id:s,username:t,bio:"DBS fan · local demo account (TEST MODE)",avatar:"",followers:[],following:["dbs"],membership:null,memberships:{skeetPlus:!1,backstage:!1,innerCircle:!1},purchasedTracks:[],createdAt:Date.now()},i=h.profiles.dbs||xa().profiles.dbs,n=new Set(i.followers||[]);return n.add(s),h={...h,user:a,profiles:{...h.profiles,dbs:{...i,followers:[...n]}}},Ct(a),q(h),a}function Wm(){rs={...La},h={...h,user:null},q(h)}function Is(e){if(!(e!=null&&e.id)||!(e!=null&&e.handle))return null;const t=h.user&&h.user.id===e.id?h.user:{},s={...t,id:e.id,username:e.display_name||e.handle,handle:e.handle,email:e.email||"",emailVerified:!!e.email_verified,authSource:"backend",bio:e.bio!==void 0?String(e.bio||"").slice(0,280):t.bio||"",avatar:e.avatar_url!==void 0?String(e.avatar_url||""):t.avatar||"",followers:t.followers||[],following:t.following||[],membership:t.membership??null,memberships:t.memberships||{skeetPlus:!1,backstage:!1,innerCircle:!1},purchasedTracks:t.purchasedTracks||[],createdAt:t.createdAt||Date.now()};return h={...h,user:s},Ct(s),q(h),s}function us(){ao=[],rs={...La},h={...h,user:null},q(h)}function Ym({bio:e,avatar:t,username:s}){const a=h.user;if(!a)return{error:"signin"};const i={...a,bio:e!==void 0?String(e).slice(0,280):a.bio,avatar:t!==void 0?String(t).trim():a.avatar,username:s!==void 0&&String(s).trim().slice(0,24)||a.username};return h={...h,user:i},Ct(i),q(h),i}function gn(e,t=!0){const s=h.user;if(!s)return{error:"signin"};if(Js())return{error:"server_authoritative",membership:Jt()};let a=s.membership??null;const i=d=>d==="skeet"||d==="skeetPlus"||d==="skeet+"?"skeet+":d==="backstage"?"backstage":d==="inner"||d==="innerCircle"?"inner":null,n={null:0,"skeet+":1,backstage:2,inner:3},o=i(e);t?o&&(a=o):a=null;const r={skeetPlus:n[a||"null"]>=1,backstage:n[a||"null"]>=2,innerCircle:n[a||"null"]>=3},c={...s,membership:a,memberships:r};return h={...h,user:c},Ct(c),q(h),c}function Js(){const e=typeof import.meta<"u"&&md||{};return!!(typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"&&window.__PIKK_API_BASE__.trim()||String(e.VITE_PIKK_API_BASE||"").trim())}const La=Object.freeze({status:"inactive",plan:null,authoritative:!0,userId:null,billing_configured:!1,activation:"not_available",source:"none",billing_reason:null,subscription_status:null,current_period_end:null,cancel_at_period_end:!1,entitlements:null,entitlement_policy:"unconfigured"});let rs={...La};function fa(e,{userId:t=null}={}){if(!e||typeof e!="object")return rs={...La},{...rs};const s=e.status==="active"&&typeof e.plan=="string"&&!!e.plan;return rs={...La,status:s?"active":"inactive",plan:s?e.plan:null,userId:t?String(t):null,billing_configured:e.billing_configured===!0,activation:typeof e.activation=="string"?e.activation:"not_available",source:typeof e.source=="string"?e.source:"none",billing_reason:typeof e.billing_reason=="string"?e.billing_reason:null,subscription_status:typeof e.subscription_status=="string"?e.subscription_status:null,current_period_end:typeof e.current_period_end=="string"?e.current_period_end:null,cancel_at_period_end:e.cancel_at_period_end===!0,entitlements:e.entitlements&&typeof e.entitlements=="object"?{...e.entitlements}:null,entitlement_policy:typeof e.entitlement_policy=="string"?e.entitlement_policy:"unconfigured"},{...rs}}function Ti(){return{...rs}}function Jt(){if(Js())return null;const e=h.user;if(!e)return null;if(e.membership)return e.membership;const t=e.memberships||{};return t.innerCircle?"inner":t.backstage?"backstage":t.skeetPlus?"skeet+":null}function $r(e="skeet"){const t=Jt(),s={null:0,"skeet+":1,backstage:2,inner:3},a=e==="backstage"?2:e==="inner"?3:1;return(s[t||"null"]||0)>=a}function Jm(e){const t=h.user;if(!t)return{error:"signin"};const s=new Set(t.purchasedTracks||[]);s.add(e);const a={...t,purchasedTracks:[...s]};return h={...h,user:a},Ct(a),q(h),a}function fl({text:e,image:t,mediaType:s,mediaUrl:a}){const i=h.user;if(!i)throw new Error("Sign in required");const n="p_"+Date.now().toString(36),o=["picture","short","video","image","text"].includes(s)?s==="image"?"picture":s:t?"picture":"text",r={id:n,userId:i.id,username:i.username,text:(e||"").trim(),image:(t||"").trim(),mediaType:o==="text"&&!(t||"").trim()?"text":o,mediaUrl:(a||"").trim(),at:Date.now()};return h={...h,posts:[r,...h.posts],likes:{...h.likes,[n]:[]},comments:{...h.comments,[n]:[]}},q(h),r}function Qm(e){const t=h.user;if(!t)return{error:"signin"};const s=new Set(h.likes[e]||[]);s.has(t.id)?s.delete(t.id):s.add(t.id),h={...h,likes:{...h.likes,[e]:[...s]}},q(h);try{Ze()}catch{}return{count:s.size,liked:s.has(t.id)}}function Xm(e,t){const s=h.user;if(!s)return{error:"signin"};const a={id:"c_"+Date.now().toString(36),userId:s.id,username:s.username,text:t.trim(),at:Date.now()},i=h.comments[e]||[];h={...h,comments:{...h.comments,[e]:[...i,a]}},q(h);try{Ze()}catch{}return a}function vn(e){const t=h.user;if(!t)return{error:"signin"};if(e===t.id)return{error:"self"};if(t.following.includes(e))return t;const s={...t,following:[...t.following,e]},a={...h.profiles},i=a[e]||gs(e);if(i){const n=new Set(i.followers||[]);n.add(t.id),a[e]={...i,followers:[...n]}}return h={...h,user:s,profiles:a},Ct(s),q(h),s}function bn(e){const t=h.user;if(!t)return{error:"signin"};const s={...t,following:(t.following||[]).filter(n=>n!==e)},a={...h.profiles},i=a[e]||gs(e);return i&&(a[e]={...i,followers:(i.followers||[]).filter(n=>n!==t.id)}),h={...h,user:s,profiles:a},Ct(s),q(h),s}function Zm(e){const t={id:"clip_"+Date.now().toString(36),...e,status:"pending",at:Date.now()};return h={...h,clipperApps:[t,...h.clipperApps]},q(h),t}function eh(e){const t=e||{},s=String(t.name||"").trim().slice(0,80),a=String(t.contact||t.email||t.handle||"").trim().slice(0,120),i=String(t.sells||"both").trim().slice(0,40),n=!!t.agreed;if(!s||!a)return{error:"missing"};if(!n)return{error:"rules"};const o={id:"csa_"+Date.now().toString(36),name:s,contact:a,sells:["music","merch","both"].includes(i)?i:"both",agreed:!0,status:"pending",at:Date.now()},r=[o,...h.creatorSellApps||[]].slice(0,40);return h={...h,creatorSellApps:r},q(h),{ok:!0,app:o}}function gd(e,t){if(!["pending","approved","rejected","waitlisted"].includes(t))return{error:"bad_status"};const a=h.clipperApps.map(i=>i.id===e?{...i,status:t,reviewedAt:Date.now()}:i);return h={...h,clipperApps:a},q(h),a.find(i=>i.id===e)}function Qn(e){h={...h,notifications:{...h.notifications,...e}},q(h)}function th(){h={...h,splashSeenAt:Date.now()},q(h)}function sh(){return!h.splashSeenAt}let ao=[];function gl(e){ao=Array.isArray(e)?e.map(String):[]}function Ha(){const e=typeof import.meta<"u"&&md||{},t=typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"&&window.__PIKK_API_BASE__.trim()||String(e.VITE_PIKK_API_BASE||"").trim();return e.DEV===!0&&!t}function ae(){return ao.includes("admin")?!0:Ha()&&!!(h.user&&h.user.role==="admin")}function yn(e=!0){if(e&&!Ha())return{error:"staff_only"};const t=h.user;if(!t)return{error:"signin"};const s={...t,role:e?"admin":"fan"};return h={...h,user:s},Ct(s),q(h),s}function vd(){var r;const e=h.posts||[],t=h.clipperApps||[],s={pending:0,approved:0,rejected:0,waitlisted:0};t.forEach(c=>{const d=c.status||"pending";s[d]!==void 0?s[d]+=1:s.pending+=1});let a=0;Object.values(h.likes||{}).forEach(c=>{a+=(c||[]).length});let i=0;Object.values(h.comments||{}).forEach(c=>{i+=(c||[]).length});let n=0;h.user&&(h.user.membership||(r=h.user.memberships)!=null&&r.skeetPlus)&&(n+=1),Object.values(h.profiles||{}).forEach(c=>{var d,u;c.id!==((d=h.user)==null?void 0:d.id)&&(c.membership||(u=c.memberships)!=null&&u.skeetPlus)&&(n+=1)});const o=h.catalog||[];return{posts:e.length,likes:a,comments:i,clippers:t.length,clipperByStatus:s,members:n,profiles:Object.keys(h.profiles||{}).length,catalogTotal:o.length,catalogPublished:o.filter(c=>c.published).length}}function bd(e){const t=["spotify","apple","youtubeMusic","youtube","tidal","amazon"],s={};if(!e||typeof e!="object")return s;for(const a of t){const i=String(e[a]||"").trim();(i.startsWith("http://")||i.startsWith("https://"))&&(s[a]=i.slice(0,500))}return s}function ps({publishedOnly:e=!1,types:t=null,includeUnpublishedForAdmin:s=!1}={}){let a=h.catalog||[];if(e?a=a.filter(i=>i.published):s||(a=a.filter(i=>i.published)),t&&t.length){const i=new Set(t);a=a.filter(n=>i.has(n.type))}return[...a].sort((i,n)=>(n.createdAt||0)-(i.createdAt||0))}function ah(e){var a;if(!ae())return{error:"forbidden"};const s={id:e.id||"cat_"+Date.now().toString(36),type:e.type,videoCategory:e.type==="video"&&eo.includes(e.videoCategory)?e.videoCategory:"Admin",title:String(e.title||"").trim().slice(0,120),artist:String(e.artist).trim().slice(0,80),coverRef:e.coverRef||"",mediaRef:e.mediaRef||"",youtube:String(e.youtube||"").trim(),embed:String(e.embed||"").trim(),streamingLinks:bd(e.streamingLinks),published:!!e.published,createdAt:Date.now(),updatedAt:Date.now(),createdBy:((a=h.user)==null?void 0:a.id)||null};return s.title?["song","album","video","picture"].includes(s.type)?(h={...h,catalog:[s,...h.catalog||[]]},q(h),s):{error:"type"}:{error:"title"}}function yd(e,t){if(!ae())return{error:"forbidden"};let s=null;const a=(h.catalog||[]).map(i=>{if(i.id!==e)return i;const n={...i,...t,id:i.id,updatedAt:Date.now()};return t&&Object.prototype.hasOwnProperty.call(t,"streamingLinks")&&(n.streamingLinks=bd(t.streamingLinks)),s=n,s});return s?(h={...h,catalog:a},q(h),s):{error:"missing"}}function ih(e,t){return yd(e,{published:!!t})}function nh(e){if(!ae())return{error:"forbidden"};const t=(h.catalog||[]).filter(s=>s.id!==e);return h={...h,catalog:t},q(h),!0}function vl(e,t={}){const s=h.user;if(!s)return{error:"signin"};if(h.live&&!h.live.endedAt)return{error:"already_live",live:h.live};const a={id:"live_"+Date.now().toString(36),hostId:s.id,hostName:s.username,title:(e||"DBS Live · TEST MODE").trim().slice(0,80),category:t.category||"",permissions:t.permissions||null,startedAt:Date.now(),viewers:0,giftsTotal:0,tipsTotal:0,giftLog:[],chat:[{id:"sys1",userId:"system",username:"DBS",text:"Welcome · Follow DatBoiSkeet · TEST MODE (no real stream)",at:Date.now()}],endedAt:null};return h={...h,live:a},q(h),a}function rh(){if(!h.live||h.live.endedAt)return h.live;const e={...h.live,endedAt:Date.now()},t=[e,...h.liveHistory||[]].slice(0,20);return h={...h,live:e,liveHistory:t},q(h),e}function oh(e){const t=h.user;if(!t)return{error:"signin"};if(!h.live||h.live.endedAt)return{error:"offline"};const s={id:"lc_"+Date.now().toString(36),userId:t.id,username:t.username,text:String(e||"").trim().slice(0,280),at:Date.now()};if(!s.text)return{error:"empty"};const a={...h.live,chat:[...h.live.chat||[],s]};return h={...h,live:a},q(h),s}function lh({kind:e="tip",amount:t=1,label:s=""}={}){var m;const a=h.user;if(!a)return{error:"signin"};if(!h.live||h.live.endedAt)return{error:"offline"};const i=Math.max(.5,Number(t)||1),n=e==="gift"?"gift":"tip",o=((m=h.wallet)==null?void 0:m.balance)||0;let r=h.wallet||{balance:0,history:[]};o>=i&&(r={balance:+(o-i).toFixed(2),history:[...r.history||[],{at:Date.now(),amount:-i,note:`Live ${n} · ${h.live.title}`}]});const c={id:"lg_"+Date.now().toString(36),userId:a.id,username:a.username,kind:n,amount:i,label:(s||(n==="gift"?"🔥 Fire":"Tip")).slice(0,40),at:Date.now()},d={id:"lc_"+Date.now().toString(36)+"g",userId:a.id,username:a.username,text:n==="gift"?`sent ${c.label} ($${i.toFixed(2)}) · TEST MODE`:`tipped $${i.toFixed(2)} · TEST MODE`,at:Date.now(),support:!0},u={...h.live,giftsTotal:(h.live.giftsTotal||0)+(n==="gift"?i:0),tipsTotal:(h.live.tipsTotal||0)+(n==="tip"?i:0),giftLog:[...h.live.giftLog||[],c],chat:[...h.live.chat||[],d]};return h={...h,live:u,wallet:r},q(h),o>=i&&mo({category:n==="gift"?"gifts":"tips",gross:i,note:`Live ${n} from @${a.username} · ${h.live.title}`,source:"live"}),{live:u,entry:c,wallet:h.wallet,creatorWallet:h.creatorWallet}}function ch(){return h.liveHistory||[]}const kd=[{pack:1,price:10,label:"1 song",save:0},{pack:2,price:25,label:"2 songs",save:0},{pack:3,price:45,label:"3 songs",save:5}];function Ca(){return Array.isArray(h.liveSongRequests)?h.liveSongRequests:[]}function dh(e){var s;const t=e||((s=h.live)==null?void 0:s.id);return t?Ca().filter(a=>a.liveId===t):[]}function io(e){const t=[];for(const s of dh(e))(s.titles||[]).forEach((a,i)=>{t.push({requestId:s.id,songIndex:i,title:a,status:s.songStatuses&&s.songStatuses[i]||"queued",username:s.username,userId:s.userId,pack:s.pack,price:s.price,at:s.at})});return t}function uh({pack:e,titles:t}={}){var u;const s=h.user;if(!s)return{error:"signin"};if(!h.live||h.live.endedAt)return{error:"offline"};const a=kd.find(m=>m.pack===Number(e));if(!a)return{error:"bad_pack"};const i=(Array.isArray(t)?t:[]).map(m=>String(m||"").trim().slice(0,80)).filter(Boolean);if(i.length!==a.pack)return{error:"title_count",need:a.pack,got:i.length};const n=Rh(a.price,`Song request ×${a.pack} · ${h.live.title} · TEST MODE`);if((n==null?void 0:n.error)==="insufficient")return{error:"insufficient",need:a.price,balance:Number(((u=h.wallet)==null?void 0:u.balance)||0)};const o={id:"lsr_"+Date.now().toString(36),liveId:h.live.id,hostId:h.live.hostId,userId:s.id,username:s.username,pack:a.pack,price:a.price,titles:i,songStatuses:i.map(()=>"queued"),status:"open",at:Date.now(),charged:a.price},r=[o,...Ca()].slice(0,200),c={id:"lc_"+Date.now().toString(36)+"sr",userId:s.id,username:s.username,text:`requested ${a.pack} song${a.pack>1?"s":""} ($${a.price}) · TEST MODE`,at:Date.now(),support:!0},d={...h.live,chat:[...h.live.chat||[],c]};return h={...h,liveSongRequests:r,live:d},q(h),mo({category:"tips",gross:a.price,note:`Song request ×${a.pack} from @${s.username} · ${h.live.title}`,source:"live_song_request"}),{ok:!0,entry:o,wallet:h.wallet,live:h.live}}function no(e,t,s){var v;const a=h.user;if(!a)return{error:"signin"};if(!["playing","played","skipped","queued"].includes(s))return{error:"bad_status"};const n=Ca().findIndex(b=>b.id===e);if(n<0)return{error:"missing"};const o=Ca()[n],r=h.live;if(!(r&&r.hostId===a.id&&r.id===o.liveId||a.id===o.hostId)&&!ae())return{error:"host_only"};const d=Number(t);if(!Number.isInteger(d)||d<0||d>=(o.titles||[]).length)return{error:"bad_index"};let u=[...o.songStatuses||o.titles.map(()=>"queued")];if(s==="playing"){const b=Ca().map(y=>{if(y.liveId!==o.liveId)return y;const k=[...y.songStatuses||(y.titles||[]).map(()=>"queued")];let S=!1;for(let w=0;w<k.length;w++)k[w]==="playing"&&(k[w]="played",S=!0);if(!S)return y;const E=k.every(w=>w==="played"||w==="skipped");return{...y,songStatuses:k,status:E?"done":"open"}});h={...h,liveSongRequests:b},u=[...((v=h.liveSongRequests[n])==null?void 0:v.songStatuses)||u]}u[d]=s;const m=u.every(b=>b==="played"||b==="skipped"),p={...h.liveSongRequests[n],songStatuses:u,status:m?"done":"open"},f=[...h.liveSongRequests];return f[n]=p,h={...h,liveSongRequests:f},q(h),{ok:!0,entry:p}}function ph(e,t){return no(e,t,"playing")}function mh(e,t){return no(e,t,"skipped")}function hh(e,t){return no(e,t,"played")}const ro=[{slug:"rose",name:"DBS Rose",coins:5,usd:.1,animation:"Rotating glossy rose and petals",tier:"small"},{slug:"big-love",name:"Big Love",coins:25,usd:.5,animation:"Pulsing luminous heart",tier:"small"},{slug:"turn-up",name:"Turn Up",coins:50,usd:1,animation:"Flame burst and DBS sparks",tier:"small"},{slug:"cash-rain",name:"Cash Rain",coins:150,usd:3,animation:"Stylized bills and confetti",tier:"mid"},{slug:"bottle-pop",name:"Bottle Pop",coins:300,usd:6,animation:"Bottle pop and confetti",tier:"mid"},{slug:"money-gun",name:"Money Gun",coins:750,usd:15,animation:"Stylized cash launcher",tier:"premium"},{slug:"diamond-drip",name:"Diamond Drip",coins:1500,usd:30,animation:"Rotating diamond",tier:"premium"},{slug:"foreign-whip",name:"Foreign Whip",coins:3e3,usd:60,animation:"Original luxury vehicle drives across screen",tier:"premium"},{slug:"helicopter",name:"Helicopter",coins:5e3,usd:100,animation:"Helicopter spotlight flyover",tier:"cinematic"},{slug:"private-jet",name:"Private Jet",coins:1e4,usd:200,animation:"Jet cinematic flyover",tier:"cinematic"},{slug:"dbs-crown",name:"DBS Crown",coins:25e3,usd:500,animation:"Gold diamond crown",tier:"cinematic"},{slug:"dbs-universe",name:"DBS Universe",coins:5e4,usd:1e3,animation:"Galaxy DBS logo reveal",tier:"cinematic"}],kn=[{coins:100,usd:2},{coins:500,usd:10},{coins:1e3,usd:20},{coins:2500,usd:50},{coins:5e3,usd:100},{coins:1e4,usd:200}],fh=750,Xn=80,bl=20;function za(e){return{balance:Math.max(0,Number(e==null?void 0:e.balance)||0),history:Array.isArray(e==null?void 0:e.history)?e.history:[]}}function Qs(){return za(h.coins).balance}function gh(){return kn.map(e=>({...e}))}function vh(){return ro.map(e=>({...e}))}function wd(e){const t=kn.find(n=>n.coins===Number(e));if(!t)return{error:"bad_package"};const s=za(h.coins),a={at:Date.now(),amount:t.coins,note:`Bought ${t.coins} coins ($${t.usd}) · TEST MODE`,kind:"buy",packageCoins:t.coins,usd:t.usd},i={balance:s.balance+t.coins,history:[a,...s.history].slice(0,200)};return h={...h,coins:i},q(h),{ok:!0,coins:i,pack:t,entry:a}}function oo(){return Array.isArray(h.liveGiftLedger)?h.liveGiftLedger:[]}function bh(e){var s;const t=e||((s=h.live)==null?void 0:s.id);return t?oo().filter(a=>a.liveId===t).map(a=>({id:a.id,liveId:a.liveId,giftSlug:a.giftSlug,giftName:a.giftName,coins:a.coins,usd:a.usd,fromUserId:a.fromUserId,fromUser:a.fromUser,at:a.at,animation:a.animation,tier:a.tier})):[]}function yh(e=10,t=Date.now()){const s=Math.min(Math.max(1,Number(e)||10),10),a=new Date(t);a.setHours(0,0,0,0);const i=a.getTime(),n=new Date(t);n.setHours(23,59,59,999);const o=n.getTime(),r={};for(const c of oo()){const d=Number(c.at||0);if(d<i||d>o)continue;const u=c.fromUserId||c.fromUser||"anon",m=r[u]||{userId:u,username:c.fromUser||u,usd:0,coins:0,gifts:0,lastSlug:c.giftSlug||"rose"};m.usd=+(m.usd+Number(c.usd||0)).toFixed(2),m.coins+=Number(c.coins||0),m.gifts+=1,m.username=c.fromUser||m.username,m.lastSlug=c.giftSlug||m.lastSlug,r[u]=m}return Object.values(r).sort((c,d)=>d.usd-c.usd||d.coins-c.coins||c.username.localeCompare(d.username)).slice(0,s)}function Sd(e){let s=(po(h.creatorWallet).earnings||[]).filter(a=>a.category==="gifts");return e&&(s=s.filter(a=>!a.hostId||a.hostId===e)),s.map(a=>({...a}))}function kh({liveId:e,slug:t}={}){const s=h.user;if(!s)return{error:"signin"};const a=h.live;if(!a||a.endedAt)return{error:"offline"};if(e&&e!==a.id)return{error:"live_mismatch"};const i=ro.find($=>$.slug===t);if(!i)return{error:"bad_gift"};const n=za(h.coins);if(n.balance<i.coins)return{error:"insufficient",need:i.coins,balance:n.balance};const o=U(i.usd),r=0,c=o,d=U(c*Xn/100),u=U(c-d),m=Date.now(),p="lgift_"+m.toString(36)+"_"+Math.random().toString(36).slice(2,6),f={at:m,amount:-i.coins,note:`Gift ${i.name} · ${a.title} · TEST MODE`,kind:"gift",giftSlug:i.slug,liveId:a.id,usd:o},v={balance:n.balance-i.coins,history:[f,...n.history].slice(0,200)},b={id:p,liveId:a.id,hostId:a.hostId,giftSlug:i.slug,giftName:i.name,coins:i.coins,usd:o,fees:r,net:c,creatorShare:d,platformShare:u,dbsShare:u,creatorPct:Xn,dbsPct:bl,fromUserId:s.id,fromUser:s.username,at:m,animation:i.animation,tier:i.tier,testModeNetAsListed:!0},y={id:p,userId:s.id,username:s.username,kind:"gift",giftSlug:i.slug,label:i.name,amount:o,coins:i.coins,at:m},k={id:"lc_"+m.toString(36)+"gf",userId:s.id,username:s.username,text:`sent ${i.name} (${i.coins} coins) · TEST MODE`,at:m,support:!0,giftSlug:i.slug},S={...a,giftsTotal:U((a.giftsTotal||0)+o),giftLog:[...a.giftLog||[],y],chat:[...a.chat||[],k]},E=[b,...oo()].slice(0,500),w=po(h.creatorWallet),C={id:"earn_"+m.toString(36)+"_"+Math.random().toString(36).slice(2,6),category:"gifts",label:"Live gifts",note:`Live gift ${i.name} from @${s.username} · ${a.title}`,gross:o,fees:r,net:c,creatorPct:Xn,dbsPct:bl,creatorShare:d,dbsShare:u,source:"live_gift",giftSlug:i.slug,giftId:p,liveId:a.id,hostId:a.hostId,fromUserId:s.id,at:m,payoutId:null},I={...w,available:U(w.available+d),earnings:[C,...w.earnings||[]]},A={id:"gbpop_"+m.toString(36),liveId:a.id,fromUserId:s.id,fromUser:s.username,giftSlug:i.slug,giftName:i.name,coins:i.coins,usd:o,at:m,expiresAt:m+6e4};return h={...h,coins:v,live:S,liveGiftLedger:E,creatorWallet:I,liveGbChallengePop:A},q(h),{ok:!0,entry:b,viewerEntry:y,coins:v,live:S,earning:C,creatorWallet:I,challengePop:A}}const $d=1440*60*1e3,yl=50;function wn(e){return{app:e!=null&&e.app&&typeof e.app=="object"?e.app:null,liveByHost:e!=null&&e.liveByHost&&typeof e.liveByHost=="object"?{...e.liveByHost}:{},history:Array.isArray(e==null?void 0:e.history)?e.history:[]}}function _a(e,t=Date.now()){return!e||typeof e!="object"?!1:(Number(e.endsAt)||0)>t}function Ds(e){return e?{...e}:null}function Ed(e){return"goal_"+e+"_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,6)}function lo(e,t){if(!t)return e;const s=[{...t,archivedAt:Date.now()},...e.history||[]].slice(0,40);return{...e,history:s}}function wh(e=Date.now()){return{id:Ed("app"),scope:"app",name:"PIKK Community Donations",targetAmount:0,goalConfigured:!1,raised:0,endsAt:e+$d,createdAt:e}}function Fi(e){return h={...h,dailyGoals:e},q(h),e}function Ui(e=Date.now()){let t=wn(h.dailyGoals),s=!1;return t.app&&!_a(t.app,e)&&(t={...lo(t,t.app),app:null},s=!0),_a(t.app,e)||(t={...t,app:wh(e)},s=!0),s&&Fi(t),t.app&&t.app.goalConfigured!==!0&&["DBS daily community goal","PIKK daily community goal"].includes(t.app.name)&&(t={...t,app:{...t.app,name:"PIKK Community Donations",targetAmount:0,goalConfigured:!1,completedAt:null}},Fi(t)),Ds(t.app)}function Sh(e,t=Date.now()){var n,o;const s=e||((n=h.live)==null?void 0:n.hostId)||((o=h.user)==null?void 0:o.id)||null;if(!s)return null;let a=wn(h.dailyGoals);const i=a.liveByHost[s]||null;if(i&&!_a(i,t)){const r={...a.liveByHost};return delete r[s],a={...lo(a,i),liveByHost:r},Fi(a),null}return Ds(_a(i,t)?i:null)}function xd({name:e,targetAmount:t}={}){const s=h.user;if(!s)return{error:"signin"};const a=String(e||"").trim().slice(0,80),i=Number(t);if(!a)return{error:"bad_name"};if(!Number.isFinite(i)||i<=0)return{error:"bad_amount"};const n=Date.now();let o=wn(h.dailyGoals);const r=o.liveByHost[s.id];r&&(o=lo(o,r));const c={id:Ed("live"),scope:"live",hostId:s.id,hostName:s.username,name:a,targetAmount:U(i),raised:0,endsAt:n+$d,createdAt:n};return o={...o,liveByHost:{...o.liveByHost,[s.id]:c}},Fi(o),{ok:!0,goal:Ds(c)}}function Gi(e,t,s={}){if(!h.user)return{error:"signin"};const i=Math.floor(Number(t));if(!Number.isFinite(i)||i<=0)return{error:"invalid_amount"};const n=String(e||"");if(!n)return{error:"unknown_goal"};const o=Date.now();let r=wn(h.dailyGoals),c=null,d=null,u=null;if(r.app&&r.app.id===n)c="app",u=r.app;else for(const[I,A]of Object.entries(r.liveByHost))if(A&&A.id===n){c="live",d=I,u=A;break}if(!u)return{error:"unknown_goal"};if(!_a(u,o))return{error:"expired"};const m=Number(u.targetAmount)||0,p=Number(u.raised)||0;if(u.completedAt||m>0&&p>=m)return{error:"completed",goal:Ds(u)};let f=i;if(m>0){const I=Math.max(0,U(m-p)),A=Math.ceil(I*yl);if(A<=0)return{error:"completed",goal:Ds(u)};f>A&&(f=A)}const v=za(h.coins);if(v.balance<f)return{error:"insufficient",need:f,balance:v.balance};const b=U(f/yl),y=U(p+b),k=m>0&&y>=m?o:u.completedAt,S={...u,raised:m>0?Math.min(y,U(m)):y,...k?{completedAt:k}:{}},E=String((s==null?void 0:s.message)||"").trim().slice(0,180),w={at:o,amount:-f,note:`Goal donate · ${u.name} · $${b.toFixed(2)} · TEST MODE`,kind:"goal",goalId:u.id,...E?{message:E}:{},usd:b},C={balance:v.balance-f,history:[w,...v.history].slice(0,200)};return c==="app"?r={...r,app:S}:r={...r,liveByHost:{...r.liveByHost,[d]:S}},h={...h,dailyGoals:r,coins:C},q(h),{ok:!0,goal:Ds(S),coins:C,donated:{coins:f,usd:b,requested:i,message:E}}}function $h(e){const t=h.user,s={id:"brand_"+Date.now().toString(36),brand:String(e.brand||"").trim().slice(0,80),contact:String(e.contact||"").trim().slice(0,120),email:String(e.email||"").trim().slice(0,120),campaign:String(e.campaign||"sponsored_post").trim().slice(0,40),budget:String(e.budget||"").trim().slice(0,40),pitch:String(e.pitch||"").trim().slice(0,500),url:String(e.url||"").trim().slice(0,300),applicantUserId:(t==null?void 0:t.id)||null,status:"pending",at:Date.now()};return!s.brand||!s.email?{error:"required"}:(h={...h,brandApps:[s,...h.brandApps]},q(h),s)}function Eh(e,t){if(!["pending","approved","rejected"].includes(t))return{error:"bad_status"};const a=h.brandApps.map(i=>i.id===e?{...i,status:t,reviewedAt:Date.now()}:i);return h={...h,brandApps:a},q(h),a.find(i=>i.id===e)}function kl(e){const t=h.user,s={id:"list_"+Date.now().toString(36),title:String(e.title||"").trim().slice(0,80),brand:String(e.brand||"").trim().slice(0,80),blurb:String(e.blurb||"").trim().slice(0,280),url:String(e.url||"").trim().slice(0,300),disclosure:String(e.disclosure||"Paid partnership · TEST MODE").trim().slice(0,120),brandAppId:e.brandAppId||null,createdBy:(t==null?void 0:t.id)||null,active:!0,at:Date.now()};return!s.title||!s.brand?{error:"required"}:(h={...h,listings:[s,...h.listings||[]]},q(h),s)}function xh(e,t){const s=(h.listings||[]).map(a=>a.id===e?{...a,active:!!t}:a);return h={...h,listings:s},q(h),s.find(a=>a.id===e)}function Ch({activeOnly:e=!1}={}){const t=h.listings||[];return e?t.filter(s=>s.active):t}function Ah(e){var s;return[((s=h.user)==null?void 0:s.id)||"guest",e].sort().join("__")}function co(){const e=h.user;return e?Object.values(h.threads||{}).filter(t=>{var s;return(s=t.participants)==null?void 0:s.includes(e.id)}).sort((t,s)=>(s.updatedAt||0)-(t.updatedAt||0)):[]}function Vi(e){const t=h.user;if(!t||!e||e.muted||e.blocked)return 0;const s=e.lastReadAt||0;return(e.messages||[]).filter(a=>a.from!==t.id&&(a.at||0)>s).length}function Kt(){return co().reduce((e,t)=>e+Vi(t),0)}function wl(e){const t=h.user;if(!t||!e)return null;const s=h.threads[e];if(!s||!(s.participants||[]).includes(t.id))return null;const a={...s,lastReadAt:Date.now()};h={...h,threads:{...h.threads,[a.id]:a},demoUnreadSeeded:!0},q(h);try{typeof window<"u"&&window.dispatchEvent&&window.dispatchEvent(new CustomEvent("dbs:messages-unread",{detail:{count:Kt()}}))}catch{}return h.threads[a.id]}function uo(){var d;const e=h.user;if(!e)return{seeded:!1};if(Wa(),h.demoUnreadSeeded)return{seeded:!1,count:Kt(),once:!0};if(Kt()>0)return h={...h,demoUnreadSeeded:!0},q(h),{seeded:!1,count:Kt()};const t="maya",s=(((d=h.profiles)==null?void 0:d.maya)||{}).username||"MayaBeats",a=Aa(t,s);if(a.error)return a;const i=h.threads[a.id];if((i.messages||[]).some(u=>u.from!==e.id)){const u=(i.messages||[]).filter(b=>b.from!==e.id).map(b=>b.at||0),m=i.lastReadAt||0;if(m>=Math.max(...u,0)||m>0)return h={...h,demoUnreadSeeded:!0},q(h),{seeded:!1,count:Kt()};const f=Math.min(...u),v={...i,lastReadAt:Math.max(0,f-1)};return h={...h,threads:{...h.threads,[v.id]:v},demoUnreadSeeded:!0},q(h),{seeded:!0,count:Kt()}}const o=Date.now(),r=[{id:"m_demo_unread_1",from:t,fromName:s,text:"Yo — drop coming Friday. You in for the listening party?",at:o-1e3*60*12},{id:"m_demo_unread_2",from:t,fromName:s,text:"Also sent a beat pack in the vault 🔥",at:o-1e3*60*5}],c={...i,messages:[...i.messages||[],...r],updatedAt:o-1e3*60*5,lastReadAt:0,request:!1};return h={...h,threads:{...h.threads,[c.id]:c},demoUnreadSeeded:!0},q(h),{seeded:!0,count:Kt()}}function Cd(e){return(h.threads||{})[e]||null}function Ad(e){var a;const t=h.user;if(!t||!e)return!1;const s=(a=h.profiles)==null?void 0:a[e];return s?(t.following||[]).includes(e)&&(s.following||[]).includes(t.id):!1}function Da(e){var a,i;if(!e||e.kind==="group")return"";const t=e.peerHandle||((i=(a=h.profiles)==null?void 0:a[e.peerId])==null?void 0:i.handle)||"",s=String(t).trim().replace(/^@/,"");return/^[A-Za-z0-9_]{3,30}$/.test(s)?s:""}function Aa(e,t,{peerHandle:s}={}){const a=h.user;if(!a)return{error:"signin"};const i=Ah(e);let n=h.threads[i];if(n){if(!n.peerHandle&&n.kind!=="group"){const o=Da({...n,peerHandle:s||""});o&&(n={...n,peerHandle:o},h={...h,threads:{...h.threads,[i]:n}},q(h))}}else{const o=e==="dbs"||Ad(e);n={id:i,kind:"dm",participants:[a.id,e],peerId:e,peerName:t||e,peerHandle:"",messages:[],updatedAt:Date.now(),request:!o,muted:!1,blocked:!1},n.peerHandle=Da({...n,peerHandle:s||""}),h={...h,threads:{...h.threads,[i]:n}},q(h)}return n}function Th(e,t,s,{priority:a=!1}={}){const i=h.user;if(!i)return{error:"signin"};const n=String(s||"").trim().slice(0,500);if(!n)return{error:"empty"};const o=Aa(e,t);if(o.error)return o;const r={id:"m_"+Date.now().toString(36),from:i.id,fromName:i.username,text:n,at:Date.now(),priority:!!a},c={...h.threads[o.id],messages:[...h.threads[o.id].messages||[],r],updatedAt:Date.now(),peerName:t||h.threads[o.id].peerName};if(h={...h,threads:{...h.threads,[c.id]:c}},a){const d=h.wallet||{balance:0,history:[]};h={...h,wallet:{balance:d.balance,history:[...d.history||[],{at:Date.now(),amount:0,note:"Priority message · TEST MODE $2.99 (not charged)"}]}}}return q(h),{thread:h.threads[c.id],message:r}}function Wa(){const e={...h.profiles||{}};let t=!1;e.maya||(e.maya={id:"maya",username:"MayaBeats",bio:"Creator · beats & live demos",avatar:"",followers:[],following:["dbs"],verified:!1},t=!0),e.fanjay||(e.fanjay={id:"fanjay",username:"FanJay",bio:"Day-one fan · playlist curator",avatar:"",followers:[],following:["dbs"],verified:!1},t=!0);const s=h.user;if(s){const a={...e.maya},i=new Set(a.following||[]),n=new Set(a.followers||[]);i.has(s.id)||(i.add(s.id),t=!0),n.has(s.id)||(n.add(s.id),t=!0),a.following=[...i],a.followers=[...n],e.maya=a;let o=s;(s.following||[]).includes("maya")||(o={...s,following:[...s.following||[],"maya"]},t=!0),t&&(h={...h,user:o,profiles:e},Ct(o),q(h))}else t&&(h={...h,profiles:e},q(h));return[{id:"dbs",username:"DatBoiSkeet",team:!0,bio:(h.profiles.dbs||{}).bio||""},{id:"maya",username:h.profiles.maya.username,team:!1,bio:h.profiles.maya.bio},{id:"fanjay",username:h.profiles.fanjay.username,team:!1,bio:h.profiles.fanjay.bio}]}function Ph(e,t=[]){const s=h.user;if(!s)return{error:"signin"};const a=String(e).trim().slice(0,60)||"Group",i=[...new Set([s.id,...t.filter(Boolean)])],n=a.toLowerCase().replace(/\W+/g,"_").slice(0,24)||"group",o=n==="dbs_fans"?"group_dbs_fans":"group_"+n+"_"+String(s.id).slice(-4);let r=h.threads[o];if(!r)r={id:o,kind:"group",peerId:o,peerName:a,participants:i,memberIds:i,messages:[],updatedAt:Date.now(),muted:!1,blocked:!1},h={...h,threads:{...h.threads,[o]:r}},q(h);else if(s&&!(r.participants||[]).includes(s.id)){const c=[...new Set([...r.participants||[],s.id])],d=[...new Set([...r.memberIds||c,s.id])];r={...r,participants:c,memberIds:d},h={...h,threads:{...h.threads,[o]:r}},q(h)}return h.threads[o]}function Ih(){return h.user?(Wa(),Ph("DBS Fans",["dbs","maya","fanjay"])):{error:"signin"}}function Mh(e,t){const s=h.user;if(!s)return{error:"signin"};const a=h.threads[e];if(!a||a.kind!=="group")return{error:"not_group"};if(!(a.participants||[]).includes(s.id))return{error:"forbidden"};const i=String(t||"").trim().slice(0,500);if(!i)return{error:"empty"};const n={id:"m_"+Date.now().toString(36),from:s.id,fromName:s.username,text:i,at:Date.now(),priority:!1},o={...a,messages:[...a.messages||[],n],updatedAt:Date.now()};return h={...h,threads:{...h.threads,[o.id]:o}},q(h),{thread:h.threads[o.id],message:n}}function Zn(e,t={}){const s=h.threads[e];if(!s)return{error:"missing"};const a={...s,muted:t.muted!==void 0?!!t.muted:!!s.muted,blocked:t.blocked!==void 0?!!t.blocked:!!s.blocked,reportedAt:t.report?Date.now():s.reportedAt||null};return h={...h,threads:{...h.threads,[a.id]:a}},q(h),a}function Sl(e={}){const t={...h.messagePrefs||{allowDMs:!0,allowRequests:!0},...e};return h={...h,messagePrefs:t},q(h),t}const os={gifts:{creatorPct:80,dbsPct:20,label:"Live gifts"},tips:{creatorPct:90,dbsPct:10,label:"Tips"},subscriptions:{creatorPct:85,dbsPct:15,label:"Subscriptions"},paid_content:{creatorPct:85,dbsPct:15,label:"Paid content"},referrals:{creatorPct:85,dbsPct:15,label:"Referrals"},clippers:{creatorPct:80,dbsPct:20,label:"Clippers"},sponsorships:{creatorPct:80,dbsPct:20,label:"Sponsorships"},merch:{creatorPct:85,dbsPct:15,label:"Merch / affiliate"}},Lh=[{category:"gifts",gross:40,note:"Live gifts · demo week"},{category:"tips",gross:22.5,note:"Live tips · demo week"},{category:"subscriptions",gross:29.99,note:"PIKK+ fan sub · demo"},{category:"referrals",gross:15,note:"Refer & Earn milestone · demo"},{category:"clippers",gross:50,note:"Clippers campaign payout · demo"},{category:"sponsorships",gross:100,note:"Sponsored livestream · demo"},{category:"merch",gross:35,note:"Foreign X-Change affiliate · demo"}];function U(e){return Math.round(Number(e)*100)/100}function po(e){const t=xa().creatorWallet;return!e||typeof e!="object"?{...t}:{...t,...e,available:U(e.available??0),holds:U(e.holds??0),threshold:Number(e.threshold)>0?Number(e.threshold):25,verification:e.verification==="demo_verified"?"demo_verified":"demo_unverified",earnings:Array.isArray(e.earnings)?e.earnings:[],payouts:Array.isArray(e.payouts)?e.payouts:[]}}function Qt(){const e=po(h.creatorWallet);return h.creatorWallet!==e&&(h={...h,creatorWallet:e}),e}function Td({category:e,gross:t,note:s,source:a="demo",at:i=Date.now()}){const n=os[e]||os.tips,o=U(Math.max(0,Number(t)||0)),r=U(o*.029+(o>0?.3:0)),c=U(Math.max(0,o-r)),d=U(c*n.creatorPct/100),u=U(c-d);return{id:"earn_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,6),category:e,label:n.label,note:String(s||n.label).slice(0,120),gross:o,fees:r,net:c,creatorPct:n.creatorPct,dbsPct:n.dbsPct,creatorShare:d,dbsShare:u,source:a,at:i,payoutId:null}}function _h(){return{...os}}function Oa(){return Qt()}function mo(e){const t=Td(e),s=Qt(),a={...s,available:U(s.available+t.creatorShare),earnings:[t,...s.earnings||[]]};return h={...h,creatorWallet:a},q(h),t}function Pd({force:e=!1}={}){const t=Qt();if(!e&&(t.earnings||[]).length>0)return{skipped:!0,creatorWallet:t};const s=Date.now()-6*864e5,i=Lh.map((r,c)=>Td({category:r.category,gross:r.gross,note:r.note,source:"seed",at:s+c*36e5})).map((r,c)=>({...r,id:"earn_seed_"+c+"_"+r.category})),n=U(i.reduce((r,c)=>r+c.creatorShare,0)),o={...t,available:e?n:U(t.available+n),earnings:e?i:[...i,...t.earnings||[]],holds:e?0:t.holds,payouts:e?[]:t.payouts};return e&&(o.available=n,o.holds=0,o.payouts=[],o.earnings=i),h={...h,creatorWallet:o},q(h),{seeded:i.length,creatorWallet:o}}function Dh({amount:e}={}){const t=Qt(),s=(t.payouts||[]).find(p=>p.status==="pending");if(s)return{error:"pending_exists",pending:s};const a=U(t.available);if(a<t.threshold)return{error:"below_threshold",available:a,threshold:t.threshold};const i=e!=null?U(e):a;if(i<=0||i>a)return{error:"bad_amount"};const n=(t.earnings||[]).filter(p=>!p.payoutId).sort((p,f)=>p.at-f.at),o=[];let r=0;for(const p of n){const f=U(p.creatorShare);if(!(f<=0)&&!(U(r+f)>i)&&(o.push(p.id),r=U(r+f),r>=i))break}if(!o.length){const p=n.find(f=>U(f.creatorShare)>0);if(!p)return{error:"no_earnings"};if(U(p.creatorShare)>a)return{error:"bad_amount"};o.push(p.id),r=U(p.creatorShare)}const c=r,d={id:"po_"+Date.now().toString(36),amount:c,status:"pending",at:Date.now(),earningIds:o,note:"TEST MODE payout request · not real money"},u=(t.earnings||[]).map(p=>o.includes(p.id)?{...p,payoutId:d.id}:p),m={...t,available:U(a-c),holds:U(t.holds+c),earnings:u,payouts:[d,...t.payouts||[]]};return h={...h,creatorWallet:m},q(h),d}function Oh(e,t){if(!["pending","completed","rejected"].includes(t))return{error:"bad_status"};const a=Qt(),i=(a.payouts||[]).find(u=>u.id===e);if(!i)return{error:"missing"};if(i.status!=="pending"&&t!=="pending")return{error:"already_final",payout:i};let n=a.available,o=a.holds,r=a.earnings||[];if(i.status==="pending"&&t==="completed")o=U(Math.max(0,o-i.amount));else if(i.status==="pending"&&t==="rejected"){o=U(Math.max(0,o-i.amount)),n=U(n+i.amount);const u=new Set(i.earningIds||[]);r=r.map(m=>u.has(m.id)?{...m,payoutId:null}:m)}const c=a.payouts.map(u=>u.id===e?{...u,status:t,reviewedAt:Date.now()}:u),d={...a,available:n,holds:o,earnings:r,payouts:c};return h={...h,creatorWallet:d},q(h),c.find(u=>u.id===e)}function qh(e){const s={...Qt(),verification:e?"demo_verified":"demo_unverified"};return h={...h,creatorWallet:s},q(h),s}function ho(){const e=Qt(),t={};for(const s of Object.keys(os))t[s]={category:s,label:os[s].label,creatorPct:os[s].creatorPct,dbsPct:os[s].dbsPct,gross:0,fees:0,net:0,creatorShare:0,dbsShare:0,count:0};for(const s of e.earnings||[]){const a=t[s.category]||(t[s.category]={category:s.category,label:s.label||s.category,creatorPct:s.creatorPct,dbsPct:s.dbsPct,gross:0,fees:0,net:0,creatorShare:0,dbsShare:0,count:0});a.gross=U(a.gross+s.gross),a.fees=U(a.fees+s.fees),a.net=U(a.net+s.net),a.creatorShare=U(a.creatorShare+s.creatorShare),a.dbsShare=U(a.dbsShare+s.dbsShare),a.count+=1}return Object.values(t)}function Er(e=5,t="Demo credit"){const s=h.wallet||{balance:0,history:[]},a=Number(s.balance||0)+Number(e),i=[...s.history||[],{at:Date.now(),amount:Number(e),note:t}];return h={...h,wallet:{balance:a,history:i}},q(h),h.wallet}function Rh(e,t="Demo spend"){const s=h.wallet||{balance:0,history:[]},a=Number(e);if(Number(s.balance||0)<a)return{error:"insufficient"};const i=Number(s.balance||0)-a,n=[...s.history||[],{at:Date.now(),amount:-a,note:t}];return h={...h,wallet:{balance:i,history:n}},q(h),h.wallet}function Q(e,t){return String(e||"").toLowerCase().includes(t)}function Kh(e){const t=String(e||"").trim().toLowerCase(),s={query:String(e||"").trim(),posts:[],profiles:[],music:[],videos:[],lives:[],products:[],pictures:[]};if(!t)return s;const a=(h.posts||[]).filter(p=>Q(p.text,t)||Q(p.username,t)),i=Object.values(h.profiles||{}).filter(p=>Q(p.username,t)||Q(p.bio,t));if(h.user){const p=h.user;(Q(p.username,t)||Q(p.bio,t))&&(i.find(f=>f.id===p.id)||i.push(p))}const n=(h.catalog||[]).filter(p=>p.published),o=n.filter(p=>(p.type==="song"||p.type==="album")&&(Q(p.title,t)||Q(p.artist,t)||Q(p.type,t))),r=n.filter(p=>p.type==="video"&&(Q(p.title,t)||Q(p.artist,t)||Q("video",t))),c=n.filter(p=>p.type==="picture"&&(Q(p.title,t)||Q(p.artist,t)||Q("picture",t))),d=[],u=h.live;u&&!u.endedAt&&(Q(u.title,t)||Q(u.hostName,t)||Q("live",t))&&d.push({...u,status:"live"}),(h.liveHistory||[]).forEach(p=>{(Q(p.title,t)||Q(p.hostName,t)||Q("live",t))&&d.push({...p,status:"ended"})});const m=(h.listings||[]).filter(p=>p.active!==!1&&(Q(p.title,t)||Q(p.brand,t)||Q(p.blurb,t)||Q("marketplace",t)||Q("product",t)));return{query:String(e||"").trim(),posts:a,profiles:i,music:o,videos:r,lives:d,products:m,pictures:c}}function Nh(e=8){const t=h.likes||{},s=(h.posts||[]).map(r=>({kind:"post",id:r.id,title:(r.text||"").slice(0,72)||"Post",subtitle:"@"+(r.username||"creator"),href:"#/posts",score:(t[r.id]||[]).length,image:r.image||""})).sort((r,c)=>c.score-r.score||(c.id>r.id?1:-1)),a=[{kind:"music",id:"trend_music",title:"Long Story Short",subtitle:"Coming Soon · Music",href:"#/music",score:3,image:"/music/01_Long_Story_Short_Coming_Soon.jpg"},{kind:"video",id:"trend_video",title:"Dirty Money ft. Lil Baby",subtitle:"Official MV",href:"#/videos",score:3,image:""},{kind:"live",id:"trend_live",title:"Go live on DBS",subtitle:"Creators · Live",href:"#/live",score:2,image:""},{kind:"market",id:"trend_mkt",title:"Sponsored Marketplace",subtitle:"Brand ads · demo",href:"#/marketplace",score:2,image:""},{kind:"spotlight",id:"trend_spot",title:"24/7 Spotlight",subtitle:"Stage · Discover",href:"#/spotlight",score:1,image:""}],i=h.live;return i&&!i.endedAt&&a.unshift({kind:"live",id:"trend_live_now",title:i.title||"Live now",subtitle:"@"+(i.hostName||"creator")+" · LIVE",href:"#/live",score:99,image:""}),(h.catalog||[]).filter(r=>r.published).slice(0,3).forEach(r=>{const c=r.type==="video"?"#/videos":r.type==="picture"?"#/home":"#/music";a.push({kind:r.type,id:"trend_cat_"+r.id,title:r.title,subtitle:(r.artist||"Admin")+" · From Admin",href:c,score:4,image:r.coverRef&&!String(r.coverRef).startsWith("idb:")?r.coverRef:""})}),[...s,...a].sort((r,c)=>c.score-r.score).slice(0,e)}function Bh(){const e=Object.values(h.profiles||{}).map(t=>({id:t.id,username:t.username,bio:t.bio||"",avatar:t.avatar||"",verified:!!t.verified,followers:(t.followers||[]).length}));return h.user&&!e.find(t=>t.id===h.user.id)&&e.push({id:h.user.id,username:h.user.username,bio:h.user.bio||"",avatar:h.user.avatar||"",verified:!!h.user.verified,followers:(h.user.followers||[]).length}),e.sort((t,s)=>s.followers-t.followers||t.username.localeCompare(s.username))}const Sn=6e4,fo=1440*60*1e3,jh=Object.freeze({voteSeconds:10}),qa=jh.voteSeconds*1e3,Id=Object.freeze(["test-viewer-1","test-viewer-2","test-viewer-3"]),er=10;function Fh(e){return Number(e)+fo}function Uh(e=Date.now()){const t=new Date(e);return t.setHours(23,59,59,999),t.getTime()}function Gh(e=Date.now()){const t=new Date(e);return t.setHours(0,0,0,0),t.getTime()}const go=[{id:"streamer_maya",name:"MayaBeats",bio:"Test streamer · live now",live:!0},{id:"streamer_jay",name:"JayOnAir",bio:"Test streamer · live now",live:!0}];function Ra(e,t=h){return e?go.some(s=>s.id===e&&s.live)?!0:!!(t.live&&!t.live.endedAt&&t.live.hostId===e):!1}function ye(){return h.giftBattles||{active:null,history:[],champions:[],prefs:{invitationsEnabled:!0}}}function ut(e){return h={...h,giftBattles:e},q(h),e}function vo(e,t=Date.now()){if(!e)return e;if(e.status==="active"){if(t<(e.endsAt||0))return e;const r=e.endsAt||t;e={...e,status:"voting",voteStartedAt:r,voteEndsAt:r+qa,votesA:0,votesB:0,voters:[]}}if(e.status!=="voting"||t<(e.voteEndsAt||0))return e;const s=Number(e.votesA||0),a=Number(e.votesB||0);let i="tie",n=null,o=null;return s>a?(i="win",n=e.challenger.id,o=e.challenger.name):a>s&&(i="win",n=e.opponent.id,o=e.opponent.name),{...e,status:"ended",endedAt:e.voteEndsAt,result:i,winnerId:n,winnerName:o,scoreA:s,scoreB:a,championUntil:n?Fh(e.voteEndsAt):null}}function bo(e,t=h){var a;const s=[...Id,(a=t.user)==null?void 0:a.id].filter(Boolean);return[...new Set(s)].filter(i=>i!==e.challenger.id&&i!==e.opponent.id&&!Ra(i,t))}function Vh(e){return{voted:(e.voters||[]).length,eligible:bo(e).length}}function Hh({viewerId:e,side:t}={}){let s=Bs();if(!s||s.status!=="voting")return{error:"not_voting"};if(!["challenger","opponent"].includes(t))return{error:"bad_side"};if(e===s.challenger.id||e===s.opponent.id||Ra(e))return{error:"streamer_cannot_vote"};if(!bo(s).includes(e))return{error:"not_eligible"};if((s.voters||[]).includes(e))return{error:"already_voted"};const a={...s,votesA:s.votesA+(t==="challenger"?1:0),votesB:s.votesB+(t==="opponent"?1:0),voters:[...s.voters,e]};return ut({...ye(),active:a}),{battle:a}}function zh(){return go.filter(e=>e.live).map(e=>({...e}))}function yo(){return{invitationsEnabled:!0,...ye().prefs||{}}}function Wh(e={}){const t=ye(),s={...t.prefs,...e};return ut({...t,prefs:s})}function Bs(){const e=ye();let t=e.active;if(!t)return null;if(t.status==="active"||t.status==="voting"){const s=vo(t);if(s!==t&&s.status==="ended")return ko(s);s.status==="voting"&&t.status==="active"&&ut({...e,active:s}),t=s}return t}function ko(e){const t=ye(),s=[e,...(t.history||[]).filter(i=>i.id!==e.id)].slice(0,40);let a=t.champions||[];return e.winnerId&&(a=[{battleId:e.id,userId:e.winnerId,username:e.winnerName,score:e.winnerId===e.challenger.id?e.scoreA:e.scoreB,opponentScore:e.winnerId===e.challenger.id?e.scoreB:e.scoreA,endedAt:e.endedAt,championUntil:e.championUntil,mode:e.mode},...a.filter(n=>n.battleId!==e.id)].slice(0,30)),ut({...t,active:e,history:s,champions:a}),e}function Yh({opponentId:e}={}){const t=h.user;if(!t)return{error:"signin"};if(!yo().invitationsEnabled)return{error:"invites_disabled"};if(!Ra(t.id))return{error:"not_streamer"};if(e===t.id)return{error:"self"};const a=go.find(r=>r.id===e&&r.live);if(!a||!Ra(a.id))return{error:"opponent_not_streamer"};const i=ye(),n=i.active;if(n&&["pending","active","voting"].includes(n.status))return{error:"battle_in_progress",battle:n};const o={id:"gb_"+Date.now().toString(36),status:"pending",mode:"streamer_vs_streamer",testMode:!0,liveId:h.live.id,liveTitle:h.live.title,challenger:{id:t.id,name:t.username},opponent:{id:a.id,name:a.name},createdAt:Date.now(),startedAt:null,endsAt:null,durationMs:Sn,scoreA:0,scoreB:0,giftA:0,giftB:0,votesA:0,votesB:0,voters:[],giftLog:[],result:null,winnerId:null,winnerName:null,endedAt:null,championUntil:null};return ut({...i,active:o}),{battle:o}}function Jh({actorId:e}={}){var o;const t=ye(),s=t.active;if(!s||s.status!=="pending")return{error:"no_pending"};if(!yo().invitationsEnabled)return{error:"invites_disabled"};const a=e||((o=h.user)==null?void 0:o.id);if(a!==s.opponent.id)return{error:"not_invitee"};if(!Ra(a))return{error:"not_streamer"};const i=Date.now(),n={...s,status:"active",startedAt:i,endsAt:i+(s.durationMs||Sn),scoreA:0,scoreB:0};return ut({...t,active:n}),{battle:n}}function Qh({actorId:e}={}){var n;const t=ye(),s=t.active;if(!s||s.status!=="pending")return{error:"no_pending"};if((e||((n=h.user)==null?void 0:n.id))!==s.opponent.id)return{error:"not_invitee"};const a={...s,status:"declined",endedAt:Date.now(),result:"declined"},i=[a,...t.history||[]].slice(0,40);return ut({...t,active:null,history:i}),{battle:a}}function Xh(){const e=ye(),t=e.active;return t&&["pending","active","voting"].includes(t.status)?{error:"still_running",battle:t}:(ut({...e,active:null}),{ok:!0})}function Md(e=Date.now()){const t=h.liveGbChallengePop;return t?t.expiresAt&&e>t.expiresAt?(h={...h,liveGbChallengePop:null},q(h),null):!h.live||h.live.endedAt||t.liveId&&t.liveId!==h.live.id?null:{...t}:null}function $l(e){const t=h.liveGbChallengePop;return t?e&&t.id!==e?{error:"mismatch"}:(h={...h,liveGbChallengePop:null},q(h),{ok:!0}):{ok:!0}}function Zh({side:e="challenger",kind:t="gift",amount:s=2,label:a=""}={}){const i=h.user;if(!i)return{error:"signin"};let n=Bs();if(!n||n.status!=="active")return{error:"no_active"};if(n=ye().active,!n||n.status!=="active")return{error:"ended"};if(!["challenger","opponent"].includes(e))return{error:"bad_side"};const o=Number(s);if(!(o>0))return{error:"bad_amount"};const r=e==="opponent",c=r?n.opponent:n.challenger,d=t==="tip"?"tip":"gift",u={id:"gbg_"+Date.now().toString(36)+"_"+(n.giftLog||[]).length,side:e,toStreamerId:c.id,fromUserId:i.id,fromUsername:i.username,kind:d,amount:o,label:(a||(d==="gift"?"TEST gift":"TEST tip")).slice(0,40),testMode:!0,at:Date.now()},m=Number(n.giftA||0)+(r?0:o),p=Number(n.giftB||0)+(r?o:0);let f={...n,giftA:+m.toFixed(2),giftB:+p.toFixed(2),giftLog:[...n.giftLog||[],u]};return f=vo(f),f.status==="ended"?ko(f):ut({...ye(),active:f}),{battle:f,entry:u}}function wo(){const e=ye(),t=e.active;if(!t||!["active","voting"].includes(t.status))return t;const s=vo(t);return s.status==="voting"&&t.status==="active"&&ut({...e,active:s}),s.status==="ended"&&t.status!=="ended"?ko(s):s}function ef(e=20){return(ye().history||[]).slice(0,e)}function tf(e=Date.now()){const t=ye(),s=t.active;return s&&s.status==="ended"&&s.winnerId&&s.championUntil&&e<s.championUntil?{battleId:s.id,userId:s.winnerId,username:s.winnerName,score:s.winnerId===s.challenger.id?s.scoreA:s.scoreB,endedAt:s.endedAt,championUntil:s.championUntil,mode:s.mode}:(t.champions||[]).find(i=>i.championUntil&&e<i.championUntil)||null}function sf(e=15){var s;const t={};for(const a of ye().history||[]){if(a.result!=="win"||!a.winnerId)continue;const i=t[a.winnerId]||{userId:a.winnerId,username:a.winnerName,wins:0,points:0};i.wins+=1;const n=a.winnerId===((s=a.challenger)==null?void 0:s.id)?Number(a.scoreA||0):Number(a.scoreB||0);i.points=+(i.points+n).toFixed(2),i.username=a.winnerName||i.username,t[a.winnerId]=i}return Object.values(t).sort((a,i)=>i.wins-a.wins||i.points-a.points||a.username.localeCompare(i.username)).slice(0,e)}function So(e=er,t=Date.now()){var c;const s=Math.min(Math.max(1,Number(e)||er),er),a=Gh(t),i=Uh(t),n=new Set,o=[],r=d=>{if(!(d!=null&&d.userId)||!(d!=null&&d.username)||n.has(d.userId))return;const u=Number(d.endedAt||0);u<a||u>i||d.championUntil&&t>d.championUntil||(n.add(d.userId),o.push({userId:d.userId,username:d.username,score:Number(d.score||0),endedAt:u,championUntil:d.championUntil||i,battleId:d.battleId||d.id||null,mode:d.mode||"demo"}))};for(const d of ye().champions||[])if(r(d),o.length>=s)return o;for(const d of ye().history||[])if(!(d.result!=="win"||!d.winnerId)&&(r({userId:d.winnerId,username:d.winnerName,score:d.winnerId===((c=d.challenger)==null?void 0:c.id)?d.scoreA:d.scoreB,endedAt:d.endedAt,championUntil:d.championUntil||i,battleId:d.id,mode:d.mode}),o.length>=s))break;return o}const vs=20,xr=[{id:"maya",username:"MayaBeats",bio:"Creator · beats & live demos"},{id:"fanjay",username:"FanJay",bio:"Day-one fan · playlist curator"},{id:"ria",username:"RiaLoops",bio:"Demo co-host · loops & hooks"},{id:"dez",username:"DezOnMic",bio:"Demo guest · freestyle nights"},...Array.from({length:17},(e,t)=>({id:"mg-demo-"+(t+5),username:"TestGuest"+(t+5),bio:"Simulated test participant · not a real account"}))];function He(){return h.multiGuest||{active:null,history:[]}}function pt(e){return h={...h,multiGuest:e},q(h),e}function Ya(e,t){const s=[e,...t],a=s.length||1,i=Math.floor(100/a*100)/100,n={};let o=0;return s.forEach((r,c)=>{c===s.length-1?n[r]=+(100-o).toFixed(2):(n[r]=i,o=+(o+i).toFixed(2))}),n}function $n(){Wa();const e={...h.profiles||{}};let t=!1;for(const s of xr)e[s.id]||(e[s.id]={id:s.id,username:s.username,bio:s.bio,avatar:"",followers:[],following:["dbs"],verified:!1},t=!0);return t&&(h={...h,profiles:e},q(h)),xr.map(s=>{const a=h.profiles[s.id]||s;return{id:s.id,username:a.username||s.username,bio:a.bio||s.bio,followers:(a.followers||[]).length}})}function af(){return $n()}function Ka(){return He().active||null}function nf(e=20){return(He().history||[]).slice(0,e)}function rf(e){const t=h.user;if(!t)return{error:"signin"};const s=He();if(s.active&&!s.active.endedAt)return{error:"session_in_progress",session:s.active};const a=String(e||"").trim().slice(0,80)||"Multi-Guest Live";$n();const i={id:"mg_"+Date.now().toString(36),title:a,hostId:t.id,hostName:t.username,startedAt:Date.now(),endedAt:null,maxGuests:vs,guests:[],chat:[{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:"Multi-guest session started · TEST MODE · no camera / WebRTC",at:Date.now(),system:!0}],giftSplit:{mode:"equal",shares:{[t.id]:100},disclosed:!1,disclosedAt:null},broadcastReady:!1};return pt({...s,active:i}),{session:i}}function of(e){var p;const t=h.user;if(!t)return{error:"signin"};const s=He(),a=s.active;if(!a||a.endedAt)return{error:"no_session"};if(a.hostId!==t.id)return{error:"host_only"};$n();const i=xr.find(f=>f.id===e),n=(p=h.profiles)==null?void 0:p[e];if(!i&&!n)return{error:"unknown_guest"};if(e===t.id||e===a.hostId)return{error:"self"};const o=(a.guests||[]).find(f=>f.id===e);if(o&&(o.status==="invited"||o.status==="joined"))return{error:"already_invited",session:a};if((a.guests||[]).filter(f=>f.status==="joined"||f.status==="invited").length>=(a.maxGuests||vs))return{error:"full"};const c={id:e,username:(n==null?void 0:n.username)||(i==null?void 0:i.username)||e,status:"invited",muted:!1,invitedAt:Date.now(),joinedAt:null},d=[...(a.guests||[]).filter(f=>f.id!==e),c],u=[...a.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`Invited @${c.username} to the stage`,at:Date.now(),system:!0}].slice(-80),m={...a,guests:d,chat:u,broadcastReady:!1};return m.giftSplit={...m.giftSplit,disclosed:!1,disclosedAt:null,shares:Ya(a.hostId,d.filter(f=>f.status==="joined").map(f=>f.id))},pt({...s,active:m}),{session:m,guest:c}}function lf(e){var u;const t=h.user;if(!t)return{error:"signin"};const s=He(),a=s.active;if(!a||a.endedAt)return{error:"no_session"};if(a.hostId!==t.id)return{error:"host_only"};const i=(a.guests||[]).map(m=>({...m})),n=i.findIndex(m=>m.id===e);if(n<0)return{error:"not_found"};if(i[n].status==="joined")return{session:a,guest:i[n]};if(i[n].status!=="invited")return{error:"not_invited"};if(i.filter(m=>m.status==="joined").length>=(a.maxGuests||vs))return{error:"full"};i[n]={...i[n],status:"joined",joinedAt:Date.now(),muted:!1};const r=i.filter(m=>m.status==="joined").map(m=>m.id),c=[...a.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`@${i[n].username} joined the stage`,at:Date.now(),system:!0}].slice(-80),d={...a,guests:i,chat:c,broadcastReady:!1,giftSplit:{mode:((u=a.giftSplit)==null?void 0:u.mode)||"equal",shares:Ya(a.hostId,r),disclosed:!1,disclosedAt:null}};return pt({...s,active:d}),{session:d,guest:i[n]}}function cf(e){var c;const t=h.user;if(!t)return{error:"signin"};const s=He(),a=s.active;if(!a||a.endedAt)return{error:"no_session"};if(a.hostId!==t.id)return{error:"host_only"};const i=(a.guests||[]).map(d=>d.id===e?{...d,status:"declined"}:d);if(!(a.guests||[]).some(d=>d.id===e))return{error:"not_found"};const n=((c=(a.guests||[]).find(d=>d.id===e))==null?void 0:c.username)||e,o=[...a.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`@${n} declined the invite`,at:Date.now(),system:!0}].slice(-80),r={...a,guests:i,chat:o};return pt({...s,active:r}),{session:r}}function df(e){var d,u;const t=h.user;if(!t)return{error:"signin"};const s=He(),a=s.active;if(!a||a.endedAt)return{error:"no_session"};if(a.hostId!==t.id&&t.id!==e)return{error:"forbidden"};const i=(a.guests||[]).map(m=>m.id===e?{...m,status:"left",muted:!1}:m);if(!(a.guests||[]).some(m=>m.id===e))return{error:"not_found"};const n=((d=(a.guests||[]).find(m=>m.id===e))==null?void 0:d.username)||e,o=i.filter(m=>m.status==="joined").map(m=>m.id),r=[...a.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`@${n} left the stage`,at:Date.now(),system:!0}].slice(-80),c={...a,guests:i,chat:r,broadcastReady:!1,giftSplit:{mode:((u=a.giftSplit)==null?void 0:u.mode)||"equal",shares:Ya(a.hostId,o),disclosed:!1,disclosedAt:null}};return pt({...s,active:c}),{session:c}}function uf(e){var d,u;const t=h.user;if(!t)return{error:"signin"};const s=He(),a=s.active;if(!a||a.endedAt)return{error:"no_session"};if(a.hostId!==t.id)return{error:"host_only"};const i=(a.guests||[]).map(m=>m.id===e?{...m,status:"removed",muted:!1}:m);if(!(a.guests||[]).some(m=>m.id===e))return{error:"not_found"};const n=((d=(a.guests||[]).find(m=>m.id===e))==null?void 0:d.username)||e,o=i.filter(m=>m.status==="joined").map(m=>m.id),r=[...a.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`Host removed @${n} from the stage`,at:Date.now(),system:!0}].slice(-80),c={...a,guests:i,chat:r,broadcastReady:!1,giftSplit:{mode:((u=a.giftSplit)==null?void 0:u.mode)||"equal",shares:Ya(a.hostId,o),disclosed:!1,disclosedAt:null}};return pt({...s,active:c}),{session:c}}function pf(e,t=!0){var d;const s=h.user;if(!s)return{error:"signin"};const a=He(),i=a.active;if(!i||i.endedAt)return{error:"no_session"};if(i.hostId!==s.id)return{error:"host_only"};const n=(i.guests||[]).map(u=>u.id===e&&u.status==="joined"?{...u,muted:!!t}:u);if(!(i.guests||[]).some(u=>u.id===e&&u.status==="joined"))return{error:"not_joined"};const o=((d=(i.guests||[]).find(u=>u.id===e))==null?void 0:d.username)||e,r=[...i.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:t?`Host muted @${o}`:`Host unmuted @${o}`,at:Date.now(),system:!0}].slice(-80),c={...i,guests:n,chat:r};return pt({...a,active:c}),{session:c}}function mf(e){const t=h.user;if(!t)return{error:"signin"};const s=He(),a=s.active;if(!a||a.endedAt)return{error:"no_session"};const i=String(e||"").trim().slice(0,280);if(!i)return{error:"empty"};const n={id:"c_"+Date.now().toString(36),userId:t.id,username:t.username,text:i,at:Date.now()},o=[...a.chat||[],n].slice(-80),r={...a,chat:o};return pt({...s,active:r}),{session:r,message:n}}function ga({mode:e="equal",shares:t=null,disclose:s=!1}={}){var p,f;const a=h.user;if(!a)return{error:"signin"};const i=He(),n=i.active;if(!n||n.endedAt)return{error:"no_session"};if(n.hostId!==a.id)return{error:"host_only"};const o=(n.guests||[]).filter(v=>v.status==="joined").map(v=>v.id),r=[n.hostId,...o];let c,d=e==="custom"?"custom":"equal";if(d==="equal")c=Ya(n.hostId,o);else{c={};let v=0;for(const b of r){const y=Math.max(0,Number(t==null?void 0:t[b])||0);c[b]=+y.toFixed(2),v+=c[b]}if(v=+v.toFixed(2),Math.abs(v-100)>.05)return{error:"split_total",total:v,expected:100}}const u={mode:d,shares:c,disclosed:!!s||!!((p=n.giftSplit)!=null&&p.disclosed),disclosedAt:s?Date.now():((f=n.giftSplit)==null?void 0:f.disclosedAt)||null};s&&(u.disclosed=!0),s&&(u.disclosedAt=Date.now());const m={...n,giftSplit:u,broadcastReady:!!u.disclosed};return pt({...i,active:m}),{session:m}}function hf(){var e,t,s,a;return ga({mode:((t=(e=Ka())==null?void 0:e.giftSplit)==null?void 0:t.mode)||"equal",shares:((a=(s=Ka())==null?void 0:s.giftSplit)==null?void 0:a.shares)||null,disclose:!0})}function ff(){const e=h.user;if(!e)return{error:"signin"};const t=He(),s=t.active;if(!s||s.endedAt)return{error:"no_session"};if(s.hostId!==e.id)return{error:"host_only"};const a={...s,endedAt:Date.now(),broadcastReady:!1},i=[a,...(t.history||[]).filter(n=>n.id!==a.id)].slice(0,20);return pt({active:null,history:i}),{session:a}}const Ld=["song","album","video","live","app","interview"],$o=["draft","active","paused","ended"];function ks(e){if(!e||typeof e!="object")return null;const t=e.fundSource==="third_party"?"third_party":"dbs",s=Ld.includes(e.promoteType)?e.promoteType:"app",a=$o.includes(e.status)?e.status:"draft",i=Number(e.deadline)||0;return{id:String(e.id||""),title:String(e.title||"").slice(0,120),promoteType:s,budget:Math.max(0,Number(e.budget)||0),deadline:i,fundSource:t,managementFeePct:t==="third_party"?20:0,reward:String(e.reward||"").slice(0,200),status:a,participants:Array.isArray(e.participants)?e.participants:[],submissions:Array.isArray(e.submissions)?e.submissions:[],createdAt:Number(e.createdAt)||Date.now(),createdBy:e.createdBy||null}}function Xs(e){h={...h,missions:e},q(h)}function En({status:e=null}={}){const t=(h.missions||[]).map(ks).filter(Boolean);if(!e)return t;const s=Array.isArray(e)?e:[e];return t.filter(a=>s.includes(a.status))}function gf(e){return En().find(t=>t.id===e)||null}function vf(e={}){var r;const t=String(e.title||"").trim().slice(0,120);if(!t)return{error:"required"};const s=Ld.includes(e.promoteType)?e.promoteType:"app",a=e.fundSource==="third_party"?"third_party":"dbs";let i=e.deadline;if(typeof i=="string"&&i){const c=Date.parse(i);i=Number.isFinite(c)?c:Date.now()+7*864e5}else i=Number(i)||Date.now()+7*864e5;const n=$o.includes(e.status)?e.status:"active",o=ks({id:"msn_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:t,promoteType:s,budget:Number(e.budget)||0,deadline:i,fundSource:a,reward:String(e.reward||"").trim().slice(0,200)||"Demo reward · TEST MODE",status:n,participants:[],submissions:[],createdAt:Date.now(),createdBy:((r=h.user)==null?void 0:r.id)||"demo_admin"});return Xs([o,...h.missions||[]]),o}function bf(e,t){if(!$o.includes(t))return{error:"bad_status"};let s=null;const a=(h.missions||[]).map(i=>{const n=ks(i);return!n||n.id!==e?i:(s={...n,status:t},s)});return s?(Xs(a),s):{error:"not_found"}}function yf(e){const t=h.user;if(!t)return{error:"signin"};let s=null;const a=(h.missions||[]).map(i=>{const n=ks(i);if(!n||n.id!==e)return i;if(n.status!=="active")return s={error:"not_active",mission:n},i;if((n.participants||[]).some(c=>c.userId===t.id))return s={error:"already_joined",mission:n},i;const r={userId:t.id,username:t.username||"creator",joinedAt:Date.now(),score:0,referralCode:"REF-"+t.id.slice(0,6).toUpperCase()+"-"+Math.random().toString(36).slice(2,5).toUpperCase()};return s={...n,participants:[...n.participants||[],r]},s});return s?(s.error||Xs(a),s):{error:"not_found"}}function kf(e,{proof:t=""}={}){const s=h.user;if(!s)return{error:"signin"};const a=String(t||"").trim().slice(0,400);if(!a)return{error:"required"};let i=null;const n=(h.missions||[]).map(o=>{const r=ks(o);if(!r||r.id!==e)return o;if(r.status!=="active")return i={error:"not_active",mission:r},o;if(!(r.participants||[]).some(m=>m.userId===s.id))return i={error:"not_joined",mission:r},o;const d={id:"sub_"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),userId:s.id,username:s.username||"creator",proof:a,at:Date.now(),status:"pending"},u=(r.participants||[]).map(m=>m.userId===s.id?{...m,score:(Number(m.score)||0)+10}:m);return i={...r,participants:u,submissions:[d,...r.submissions||[]]},i});return i?(i.error||Xs(n),i):{error:"not_found"}}function wf(e,t=5){const s=h.user;if(!s)return{error:"signin"};const a=Math.max(1,Math.min(50,Number(t)||5));let i=null;const n=(h.missions||[]).map(o=>{const r=ks(o);if(!r||r.id!==e)return o;if(!(r.participants||[]).some(u=>u.userId===s.id))return i={error:"not_joined",mission:r},o;const d=(r.participants||[]).map(u=>u.userId===s.id?{...u,score:(Number(u.score)||0)+a}:u);return i={...r,participants:d},i});return i?(i.error||Xs(n),i):{error:"not_found"}}function Sf(e){const t=gf(e);return t?[...t.participants||[]].map(s=>({userId:s.userId,username:s.username,score:Number(s.score)||0,referralCode:s.referralCode||"",joinedAt:s.joinedAt,submissions:(t.submissions||[]).filter(a=>a.userId===s.userId).length})).sort((s,a)=>a.score-s.score||(s.joinedAt||0)-(a.joinedAt||0)):[]}function $f({force:e=!1}={}){if((h.missions||[]).length&&!e)return{skipped:!0,missions:En()};const s=Date.now(),a=864e5,i=[{id:"msn_demo_song",title:"Push Long Story Short (clip challenge)",promoteType:"song",budget:2500,deadline:s+14*a,fundSource:"dbs",reward:"$50–$200 demo credits by rank · DBS-funded marketing",status:"active",participants:[{userId:"clipper_demo",username:"ClipQueen",joinedAt:s-2*a,score:42,referralCode:"REF-CLIP-AAA"},{userId:"dbs",username:"DatBoiSkeet",joinedAt:s-a,score:28,referralCode:"REF-DBS-001"}],submissions:[{id:"sub_demo1",userId:"clipper_demo",username:"ClipQueen",proof:"https://example.com/tiktok/lss-clip-1 · 12k views",at:s-a,status:"pending"}],createdAt:s-3*a,createdBy:"demo_admin"},{id:"msn_demo_live",title:"Boost Friday Night Live",promoteType:"live",budget:800,deadline:s+5*a,fundSource:"third_party",reward:"Share of $800 pot after 20% management fee",status:"active",participants:[],submissions:[],createdAt:s-a,createdBy:"demo_admin"},{id:"msn_demo_app",title:"Download DBS · invite 3 friends",promoteType:"app",budget:1200,deadline:s+30*a,fundSource:"dbs",reward:"Referral bonus stack · verified installs only",status:"active",participants:[],submissions:[],createdAt:s-5*a,createdBy:"demo_admin"},{id:"msn_demo_ended",title:"Ladies Only teaser push (ended)",promoteType:"video",budget:500,deadline:s-2*a,fundSource:"third_party",reward:"Completed · demo archive",status:"ended",participants:[{userId:"clipper_demo",username:"ClipQueen",joinedAt:s-10*a,score:90,referralCode:"REF-CLIP-OLD"}],submissions:[],createdAt:s-20*a,createdBy:"demo_admin"}].map(ks);return Xs(i),{seeded:i.length,missions:i}}const _d=60*1e3,Eo=60*1e3,Na=2,xn=3,Cn=3,Ja=3,Ef=["song","beat","music_video"],xf=[...Ef,"freestyle"];function Dd(){const e=h.spotlight||{};return{nowPlaying:e.nowPlaying||null,queue:Array.isArray(e.queue)?e.queue:[],history:Array.isArray(e.history)?e.history:[],houseIndex:typeof e.houseIndex=="number"?e.houseIndex:0}}function Ce(e){return h={...h,spotlight:e},q(h),e}function Cf(e){return e==="freestyle"?"Live Freestyle":e==="beat"?"Beat":e==="music_video"?"Music Video":"Song"}function Cr(e,t="ended"){return e?{id:e.id,userId:e.userId,username:e.username,type:e.type,title:e.title,artist:e.artist,startedAt:e.startedAt,endedAt:Date.now(),extensions:e.extensions||0,playCount:e.playCount||1,reason:t}:null}function he(e=Date.now()){let t=Dd(),s=t.nowPlaying;if(!s)return Af(t,e);if(s.house)return t;if(s.type==="freestyle"&&s.endsAt&&e>=s.endsAt&&!s.awaitingPlayAnother){if(Object.keys(s.keepGoingVotes||{}).length>=xn&&(s.extensions||0)<Na&&!s.extensionApplied){s={...s,extensions:(s.extensions||0)+1,endsAt:e+Eo,keepGoingVotes:{},extensionApplied:!1,voteWindowOpen:!0};const u={...t,nowPlaying:s};return Ce(u),u}const n=[Cr(s,"timer"),...t.history||[]].slice(0,30),o=[...t.queue||[]];let r=null,c=typeof t.houseIndex=="number"?t.houseIndex:0;if(o.length){const u=o.shift();r=Hi(u,e)}else r=zi(bs(c),e);const d={nowPlaying:r,queue:o,history:n,houseIndex:c};return Ce(d),d}if(s.awaitingPlayAnother&&s.playAnotherDeadline&&e>=s.playAnotherDeadline){const a=Object.keys(s.playAnotherVotes||{}).length,i=s.playCount||1;if(a>=Cn&&i<Ja){s={...s,awaitingPlayAnother:!1,playAnotherVotes:{},playAnotherDeadline:null,playCount:i+1,title:s.nextTitle||s.title,startedAt:e,endsAt:null,nextTitle:null};const u={...t,nowPlaying:s};return Ce(u),u}const n=[Cr(s,"play_another_fail"),...t.history||[]].slice(0,30),o=[...t.queue||[]];let r=null,c=typeof t.houseIndex=="number"?t.houseIndex:0;o.length?r=Hi(o.shift(),e):r=zi(bs(c),e);const d={nowPlaying:r,queue:o,history:n,houseIndex:c};return Ce(d),d}return t}function Hi(e,t=Date.now()){const s=e.type==="freestyle";return{id:"sp_"+t.toString(36)+"_"+Math.random().toString(36).slice(2,6),userId:e.userId,username:e.username,type:e.type,title:e.title||(s?"Live Freestyle":"Untitled"),artist:e.artist||e.username,cover:e.cover||"",startedAt:t,endsAt:s?t+_d:null,extensions:0,playCount:1,keepGoingVotes:{},playAnotherVotes:{},voteWindowOpen:s,awaitingPlayAnother:!1,playAnotherDeadline:null,reactions:{fire:0,heart:0,clap:0},chat:[{id:"c_"+t.toString(36),userId:"system",username:"DBS",text:`${e.username} took the Spotlight · ${Cf(e.type)} · TEST MODE`,at:t,system:!0}]}}function pe(){const e=he();return{nowPlaying:e.nowPlaying||null,queue:[...e.queue||[]],history:[...e.history||[]],houseIndex:typeof e.houseIndex=="number"?e.houseIndex:0,thresholds:{keepGoing:xn,playAnother:Cn,maxExtensions:Na,maxUploadStreak:Ja,freestyleMs:_d}}}function Od(){const e=[];for(const s of ge||[])!s||!s.embed||(s.category==="Music Videos"?e.push({id:s.id,title:s.title,artist:s.artist||"DatBoiSkeet",embed:s.embed,youtube:s.youtube||"",kind:"music_video",chipLabel:"House · Music Video",note:"DatBoiSkeet catalog · original YouTube · not a live act",cover:s.cover||""}):s.category==="Interviews"&&e.push({id:s.id,title:s.title,artist:s.artist||"DatBoiSkeet",embed:s.embed,youtube:s.youtube||"",kind:"interview",chipLabel:"House · Interview",note:"DatBoiSkeet interview · original YouTube · not a live act",cover:s.cover||""}));const t=(wr||[]).find(s=>s.id==="pl-vlogs");if(t&&t.youtube){const s=String(t.youtube).match(/[?&]list=([^&]+)/),a=s&&s[1];a&&e.push({id:"house-bts-vlogs",title:t.title||"DatBoiSkeet Vlogs",artist:"DatBoiSkeet",embed:"https://www.youtube.com/embed/videoseries?list="+a,youtube:t.youtube,kind:"bts",chipLabel:"House · BTS",note:"Channel vlogs · dedicated BTS clips thin · original YouTube · not a live act",cover:""})}return e}function qd(){const e=Od().length;return e>0?e:1}function bs(e){const t=Od();if(!t.length)return{id:"house_empty",title:"DatBoiSkeet catalog",artist:"DatBoiSkeet",embed:"",youtube:"https://www.youtube.com/@DatBoiSkeet1",kind:"music_video",chipLabel:"House · Music Video",note:"Catalog loading · not a live act",cover:"",status:"House rotation"};const s=(e%t.length+t.length)%t.length;return{...t[s],status:t[s].chipLabel}}function zi(e,t=Date.now()){return{id:"house_"+(e.id||"x")+"_"+t.toString(36),userId:"dbs",username:"DatBoiSkeet",type:"music_video",house:!0,houseKind:e.kind||"music_video",chipLabel:e.chipLabel||"House · Music Video",title:e.title,artist:e.artist||"DatBoiSkeet",embed:e.embed||"",youtube:e.youtube||"",note:e.note||"House catalog · not a live act",cover:e.cover||"",startedAt:t,endsAt:null,extensions:0,playCount:1,keepGoingVotes:{},playAnotherVotes:{},voteWindowOpen:!1,awaitingPlayAnother:!1,playAnotherDeadline:null,reactions:{fire:0,heart:0,clap:0},chat:[{id:"c_house_"+t.toString(36),userId:"system",username:"DBS",text:`House catalog · ${e.chipLabel||"House"} · ${e.title} · not a live act · TEST MODE`,at:t,system:!0}]}}function Af(e,t=Date.now()){if(e.nowPlaying)return e;const s=typeof e.houseIndex=="number"?e.houseIndex:0,a=bs(s),i=zi(a,t),n={...e,nowPlaying:i,houseIndex:s};return Ce(n),n}function Rd(){const e=Dd();return bs(typeof e.houseIndex=="number"?e.houseIndex:0)}function Tf({type:e="song",title:t="",artist:s=""}={}){const a=h.user;if(!a)return{error:"signin"};const i=xf.includes(e)?e:"song",n=he(),o=a.id,r=(n.queue||[]).some(b=>b.userId===o),c=n.nowPlaying&&!n.nowPlaying.house&&n.nowPlaying.userId===o&&!n.nowPlaying.awaitingPlayAnother;if(r||c)return{error:"already_queued",state:pe()};const d=String(t||"").trim().slice(0,80)||(i==="freestyle"?"Live Freestyle":i==="beat"?"Untitled Beat":i==="music_video"?"Untitled MV":"Untitled Song"),u=String(s||a.username||"").trim().slice(0,60),m={id:"q_"+Date.now().toString(36),userId:o,username:a.username,type:i,title:d,artist:u,cover:"",joinedAt:Date.now()};let p=n.nowPlaying,f=[...n.queue||[]],v=typeof n.houseIndex=="number"?n.houseIndex:0;return p?(p.house,f.push(m)):(p=Hi(m),f=[]),Ce({...n,nowPlaying:p,queue:f,houseIndex:v}),{ok:!0,state:pe()}}function El(){const e=h.user;if(!e)return{error:"signin"};const t=he(),s=(t.queue||[]).length,a=(t.queue||[]).filter(i=>i.userId!==e.id);return a.length===s?{error:"not_in_queue"}:(Ce({...t,queue:a}),{ok:!0,state:pe()})}function Pf(e){if(!h.user)return{error:"signin"};const s=he(),a=(s.queue||[]).filter(i=>i.id!==e);return Ce({...s,queue:a}),{ok:!0,state:pe()}}function Kd(e="advance"){if(!h.user)return{error:"signin"};const s=he(),a=s.nowPlaying,i=!!(a&&a.house),n=a&&!i?[Cr(a,e),...s.history||[]].slice(0,30):[...s.history||[]],o=[...s.queue||[]];let r=typeof s.houseIndex=="number"?s.houseIndex:0;i&&(r=(r+1)%qd());let c=null;return o.length?c=Hi(o.shift()):c=zi(bs(r)),Ce({nowPlaying:c,queue:o,history:n,houseIndex:r}),{ok:!0,state:pe()}}function If(){return Kd("skip")}function Mf(){const e=h.user;if(!e)return{error:"signin"};const t=he(),s=t.nowPlaying;if(!s)return{error:"empty_stage"};if(s.house)return{error:"house_use_skip"};if(s.type==="freestyle")return{error:"freestyle_use_timer"};if(s.awaitingPlayAnother)return{error:"already_voting"};!(s.userId===e.id)&&ae();const i=s.playCount||1;if(i>=Ja)return Kd("max_streak");const n={...s,awaitingPlayAnother:!0,playAnotherVotes:{},playAnotherDeadline:Date.now()+30*1e3,nextTitle:s.title+" (take "+(i+1)+")"};return Ce({...t,nowPlaying:n}),{ok:!0,state:pe()}}function Lf(){const e=h.user;if(!e)return{error:"signin"};const t=he(),s=t.nowPlaying;if(!s||s.type!=="freestyle")return{error:"no_freestyle"};if(!s.voteWindowOpen)return{error:"window_closed"};if(s.awaitingPlayAnother)return{error:"wrong_mode"};if((s.extensions||0)>=Na)return{error:"max_extensions"};const a={...s.keepGoingVotes||{}};if(a[e.id])return{error:"already_voted",state:pe()};a[e.id]=Date.now();let i={...s,keepGoingVotes:a};const n=Object.keys(a).length;return n>=xn&&(s.extensions||0)<Na&&(i={...i,extensions:(s.extensions||0)+1,endsAt:Date.now()+Eo,keepGoingVotes:{},voteWindowOpen:!0}),Ce({...t,nowPlaying:i}),{ok:!0,state:pe(),votes:Object.keys(i.keepGoingVotes||{}).length||n}}function _f(e=2){const t=he(),s=t.nowPlaying;if(!s||s.type!=="freestyle")return{error:"no_freestyle"};const a={...s.keepGoingVotes||{}},i=Object.keys(a).length;for(let r=0;r<e;r++){const c="fan_sim_"+(i+r)+"_"+Date.now().toString(36);a[c]=Date.now()}let n={...s,keepGoingVotes:a};return Object.keys(a).length>=xn&&(s.extensions||0)<Na&&(n={...n,extensions:(s.extensions||0)+1,endsAt:Date.now()+Eo,keepGoingVotes:{},voteWindowOpen:!0}),Ce({...t,nowPlaying:n}),{ok:!0,state:pe()}}function Df(){const e=h.user;if(!e)return{error:"signin"};const t=he(),s=t.nowPlaying;if(!s||!s.awaitingPlayAnother)return{error:"no_vote"};const a={...s.playAnotherVotes||{}};if(a[e.id])return{error:"already_voted",state:pe()};a[e.id]=Date.now();let i={...s,playAnotherVotes:a};const n=Object.keys(a).length,o=s.playCount||1;return n>=Cn&&o<Ja&&(i={...i,awaitingPlayAnother:!1,playAnotherVotes:{},playAnotherDeadline:null,playCount:o+1,title:s.nextTitle||s.title,startedAt:Date.now(),endsAt:null,nextTitle:null}),Ce({...t,nowPlaying:i}),{ok:!0,state:pe()}}function Of(e=2){const t=he(),s=t.nowPlaying;if(!s||!s.awaitingPlayAnother)return{error:"no_vote"};const a={...s.playAnotherVotes||{}},i=Object.keys(a).length;for(let c=0;c<e;c++)a["fan_pa_"+(i+c)+"_"+Date.now().toString(36)]=Date.now();let n={...s,playAnotherVotes:a};const o=Object.keys(a).length,r=s.playCount||1;return o>=Cn&&r<Ja&&(n={...n,awaitingPlayAnother:!1,playAnotherVotes:{},playAnotherDeadline:null,playCount:r+1,title:s.nextTitle||s.title,startedAt:Date.now(),endsAt:null,nextTitle:null}),Ce({...t,nowPlaying:n}),{ok:!0,state:pe()}}function qf(e="fire"){const t=he(),s=t.nowPlaying;if(!s)return{error:"empty_stage"};const a=["fire","heart","clap"].includes(e)?e:"fire",i={...s.reactions||{fire:0,heart:0,clap:0}};return i[a]=(i[a]||0)+1,Ce({...t,nowPlaying:{...s,reactions:i}}),{ok:!0,state:pe()}}function Rf(e){const t=h.user;if(!t)return{error:"signin"};const s=String(e||"").trim().slice(0,200);if(!s)return{error:"empty"};const a=he(),i=a.nowPlaying;if(!i)return{error:"empty_stage"};const n=[...i.chat||[],{id:"c_"+Date.now().toString(36),userId:t.id,username:t.username,text:s,at:Date.now()}].slice(-40);return Ce({...a,nowPlaying:{...i,chat:n}}),{ok:!0,state:pe()}}function Kf(e=20){return(he().history||[]).slice(0,e)}function mt(){const e=h.fanClubs||{clubs:[],posts:{},seeded:!1};return{clubs:Array.isArray(e.clubs)?e.clubs:[],posts:e.posts&&typeof e.posts=="object"?e.posts:{},seeded:!!e.seeded}}function Zs(e){h={...h,fanClubs:e},q(h)}function Nd(e){return e+"_"+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}function Bd(){return ht(),mt().clubs.slice().sort((e,t)=>e.official&&!t.official?-1:!e.official&&t.official?1:(t.memberCount||0)-(e.memberCount||0))}function Qa(e){return ht(),mt().clubs.find(t=>t.id===e)||null}function ht({force:e=!1}={}){const t=mt();if(t.seeded&&!e&&t.clubs.length>0)return{skipped:!0,clubs:t.clubs};const s=Date.now(),a=864e5,i=[{id:"fc_official_dbs",name:"DatBoiSkeet Official",description:"Official DatBoiSkeet fan club inside DBS Lounge. Music drops, Vault tips, Foreign X-Change, and community rules — DBS branding first. Follow optional.",graphic:"/brand/pikk-logo-square.png",hostId:"dbs",hostName:"DatBoiSkeet",privacy:"public",official:!0,members:["dbs"],followers:["dbs"],mods:["dbs"],memberCount:1,createdAt:s-14*a},{id:"fc_lss_crew",name:"Long Story Short Crew",description:"Creator club for LSS listeners. Public lounge chat + PIKK+ members-only drop room.",graphic:"/music/01_Long_Story_Short_Coming_Soon.jpg",hostId:"dbs",hostName:"DatBoiSkeet",privacy:"members",official:!1,members:["dbs"],followers:["dbs"],mods:["dbs"],memberCount:1,createdAt:s-7*a},{id:"fc_ladies_only",name:"Ladies Only Circle",description:"Paid / PIKK+ gated room demo for Ladies Only supporters. Unlock via membership TEST MODE.",graphic:"/music/02_Ladies_Only_Coming_Soon.jpg",hostId:"dbs",hostName:"DatBoiSkeet",privacy:"paid",official:!1,members:["dbs"],followers:[],mods:["dbs"],memberCount:1,createdAt:s-3*a}],n={fc_official_dbs:[{id:"fcp_welcome",userId:"dbs",username:"DatBoiSkeet",text:"Welcome to the official club. Discover music on #/music · explore more on #/explore. No forced follows.",at:s-2*a,pinned:!0,removed:!1},{id:"fcp_lounge",userId:"dbs",username:"DatBoiSkeet",text:"DBS Lounge rooms stay music-first. Keep it respectful — see Community Guidelines.",at:s-a,pinned:!1,removed:!1}],fc_lss_crew:[{id:"fcp_lss1",userId:"dbs",username:"DatBoiSkeet",text:"LSS cover art is live in Coming Soon. Members can discuss theories here.",at:s-a,pinned:!1,removed:!1}],fc_ladies_only:[{id:"fcp_lo1",userId:"dbs",username:"DatBoiSkeet",text:"PIKK+ members-only preview chat. Join PIKK+ on Pricing (TEST MODE) to unlock.",at:s-12*36e5,pinned:!0,removed:!1}]};return Zs({clubs:i,posts:n,seeded:!0}),{seeded:i.length,clubs:i}}function Nf({name:e,description:t,graphic:s,privacy:a="public"}={}){const i=h.user;if(!i)return{error:"signin"};const n=String(e||"").trim().slice(0,48);if(!n)return{error:"name"};const o=["public","members","paid"].includes(a)?a:"public";ht();const r=mt(),c={id:Nd("fc"),name:n,description:String(t||"").trim().slice(0,280),graphic:String(s||"/brand/pikk-logo-square.png").slice(0,200),hostId:i.id,hostName:i.username,privacy:o,official:!1,members:[i.id],followers:[i.id],mods:[i.id],memberCount:1,createdAt:Date.now()};return Zs({...r,clubs:[c,...r.clubs],posts:{...r.posts,[c.id]:[]},seeded:!0}),{ok:!0,club:c}}function An(e,t){ht();const s=mt(),a=s.clubs.findIndex(o=>o.id===e);if(a<0)return{error:"missing"};const i=t({...s.clubs[a]});if(i&&i.error)return i;const n=s.clubs.slice();return n[a]=i,Zs({...s,clubs:n}),{ok:!0,club:i}}function jd(e){const t=h.user;return t?An(e,s=>{const a=new Set(s.members||[]);return a.add(t.id),{...s,members:[...a],memberCount:a.size}}):{error:"signin"}}function Bf(e){const t=h.user;return t?An(e,s=>{if(s.hostId===t.id)return{error:"host"};const a=(s.members||[]).filter(i=>i!==t.id);return{...s,members:a,memberCount:a.length}}):{error:"signin"}}function jf(e){const t=h.user;return t?An(e,s=>{const a=new Set(s.followers||[]);return a.add(t.id),{...s,followers:[...a]}}):{error:"signin"}}function Ff(e){const t=h.user;return t?An(e,s=>{const a=(s.followers||[]).filter(i=>i!==t.id);return{...s,followers:a}}):{error:"signin"}}function Fd(e){const t=h.user;if(!t)return!1;const s=Qa(e);return!!(s&&(s.members||[]).includes(t.id))}function Uf(e){const t=h.user;if(!t)return!1;const s=Qa(e);return!!(s&&(s.followers||[]).includes(t.id))}function Ba(e){const t=h.user;if(!t)return!1;const s=Qa(e);return s?ae()||s.hostId===t.id||(s.mods||[]).includes(t.id):!1}function Ud(e){const t=Qa(e);if(!t)return{ok:!1,reason:"missing"};if(t.privacy==="public")return{ok:!0,reason:"public"};if(t.privacy==="members")return Fd(e)||Ba(e)?{ok:!0,reason:"member"}:{ok:!1,reason:"members"};if(t.privacy==="paid"){const s=Jt();return({null:0,"skeet+":1,backstage:2,inner:3}[s||"null"]||0)>=1||Ba(e)?{ok:!0,reason:"paid"}:{ok:!1,reason:"paid"}}return{ok:!0,reason:"public"}}function Gf(e){return ht(),(mt().posts[e]||[]).filter(s=>!s.removed).slice().sort((s,a)=>s.pinned&&!a.pinned?-1:!s.pinned&&a.pinned?1:(a.at||0)-(s.at||0))}function Vf(e,t){const s=h.user;if(!s)return{error:"signin"};const a=Ud(e);if(!a.ok)return{error:"gated",reason:a.reason};const i=String(t||"").trim().slice(0,500);if(!i)return{error:"empty"};const n=mt();if(!n.clubs.some(c=>c.id===e))return{error:"missing"};const o={id:Nd("fcp"),userId:s.id,username:s.username,text:i,at:Date.now(),pinned:!1,removed:!1},r=[o,...n.posts[e]||[]].slice(0,100);return Zs({...n,posts:{...n.posts,[e]:r}}),{ok:!0,post:o}}function Hf(e,t){if(!Ba(e))return{error:"mod"};const s=mt(),a=(s.posts[e]||[]).map(i=>i.id===t?{...i,pinned:!i.pinned}:i);return Zs({...s,posts:{...s.posts,[e]:a}}),{ok:!0}}function zf(e,t){if(!Ba(e))return{error:"mod"};const s=mt(),a=(s.posts[e]||[]).map(i=>i.id===t?{...i,removed:!0}:i);return Zs({...s,posts:{...s.posts,[e]:a}}),{ok:!0}}const xo=["instagram","tiktok","facebook","youtube","x","snapchat","other"],Gd=[{id:"badge",minVerified:1,label:"Exclusive DBS badge",kind:"badge"},{id:"decoration",minVerified:2,label:"Premium avatar decoration",kind:"decoration"},{id:"skeet7",minVerified:3,label:"7 days PIKK+ (TEST MODE)",kind:"membership_trial",membership:"skeet+",days:7},{id:"skeet30",minVerified:3,requireAllLinked:!0,label:"30 days PIKK+ (all linked · min 3)",kind:"membership_trial",membership:"skeet+",days:30}],Vd=[{n:1,id:"m1",label:"Profile decoration",kind:"decoration"},{n:3,id:"m3",label:"7 days PIKK+ (TEST MODE)",kind:"membership_trial",membership:"skeet+",days:7},{n:5,id:"m5",label:"30 days PIKK+ (TEST MODE)",kind:"membership_trial",membership:"skeet+",days:30},{n:10,id:"m10",label:"Premium profile bundle",kind:"bundle"},{n:25,id:"m25",label:"30 days Backstage (TEST MODE)",kind:"membership_trial",membership:"backstage",days:30},{n:50,id:"m50",label:"30 days Inner Circle (TEST MODE)",kind:"membership_trial",membership:"inner",days:30},{n:100,id:"m100",label:"Founder Promoter badge / VIP",kind:"badge"}];function Hd(){return{platformsLinked:[],challenge:null,submissions:[],rewardsClaimed:[]}}function zd(){return{code:"",invitees:[],milestonesClaimed:[]}}function Wd(e){const t=Hd();return!e||typeof e!="object"?t:{platformsLinked:Array.isArray(e.platformsLinked)?e.platformsLinked:[],challenge:e.challenge&&typeof e.challenge=="object"?e.challenge:null,submissions:Array.isArray(e.submissions)?e.submissions:[],rewardsClaimed:Array.isArray(e.rewardsClaimed)?e.rewardsClaimed:[]}}function Yd(e){const t=zd();return!e||typeof e!="object"?t:{code:typeof e.code=="string"?e.code:"",invitees:Array.isArray(e.invitees)?e.invitees:[],milestonesClaimed:Array.isArray(e.milestonesClaimed)?e.milestonesClaimed:[]}}function At(e){return h={...h,shareEarn:Wd(e)},q(h),h.shareEarn}function Xt(e){return h={...h,referEarn:Yd(e)},q(h),h.referEarn}function Jd(e){if(!e)return"DBS-GUEST";const t=String(e.username||"fan").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8)||"FAN",s=String(e.id||"").replace(/^u_/,"").slice(-4).toUpperCase()||"DEMO";return`DBS-${t}-${s}`}function ws(e){return e+"_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function va(e=Date.now()){return new Date(e).toISOString().slice(0,10)}function ne(){return Wd(h.shareEarn)}function xl(){return xo.slice()}function Wf(){return Gd.map(e=>({...e}))}function Yf({platform:e,handle:t="",url:s="",followers:a=""}={}){if(!h.user)return{error:"signin"};const n=String(e||"").toLowerCase().trim();if(!xo.includes(n))return{error:"bad_platform"};const o=String(t||"").trim().replace(/^@+/,"").slice(0,64),r=String(s||"").trim().slice(0,240);if(!o&&!r)return{error:"required"};const c=ne();if((c.platformsLinked||[]).some(m=>m.platform===n))return{error:"already_linked",shareEarn:c};const d={id:ws("plat"),platform:n,handle:o,url:r,followers:String(a||"").trim().slice(0,32),linkedAt:Date.now()},u={...c,platformsLinked:[...c.platformsLinked||[],d]};return At(u),{ok:!0,platform:d,shareEarn:ne()}}function Jf(e){const t=ne(),s={...t,platformsLinked:(t.platformsLinked||[]).filter(a=>a.id!==e)};return At(s),ne()}function Qf(){if(!h.user)return{error:"signin"};const t=ne();if(t.challenge&&t.challenge.status==="active")return{error:"already_active",shareEarn:t};const s=ea().code,a=Date.now(),i={id:ws("ch"),startedAt:a,endsAt:a+1440*60*1e3,adTitle:"DatBoiSkeet · Long Story Short & Ladies Only",caption:"🔥 Join me on DBS — music, live, vault & more. Long Story Short + Ladies Only Coming Soon. #DBS #PaidPartnership #ad",trackedLink:`https://dbs.app/s/${s}?utm=share24`,status:"active",disclosure:"Incentivized promotion · disclose #ad / Paid partnership"};return At({...t,challenge:i,submissions:[],rewardsClaimed:(t.rewardsClaimed||[]).filter(n=>n.challengeId!==i.id)}),{ok:!0,challenge:i,shareEarn:ne()}}function Xf(){const e=ne();if(!e.challenge||e.challenge.status!=="active")return{error:"no_active"};const t={...e.challenge,startedAt:Date.now()-1500*60*1e3,endsAt:Date.now()-3600*1e3,simulatedElapsed:!0};return At({...e,challenge:t}),{ok:!0,challenge:t,shareEarn:ne()}}function Zf(){const e=ne();if(!e.challenge)return{error:"none"};const t={...e.challenge,status:"ended",endedAt:Date.now()};return At({...e,challenge:t}),{ok:!0,challenge:t,shareEarn:ne()}}function eg({platform:e,postUrl:t=""}={}){if(!h.user)return{error:"signin"};const a=ne();if(!a.challenge||a.challenge.status!=="active")return{error:"no_challenge"};const i=String(e||"").toLowerCase().trim();if(!xo.includes(i))return{error:"bad_platform"};const n=String(t||"").trim().slice(0,400);if(!n)return{error:"required"};if((a.submissions||[]).some(c=>c.platform===i&&(c.status==="pending"||c.status==="verified")))return{error:"duplicate",shareEarn:a};const r={id:ws("sub"),platform:i,postUrl:n,submittedAt:Date.now(),status:"pending",note:"Awaiting 24h continuous visibility check (manual/demo)"};return At({...a,submissions:[r,...a.submissions||[]]}),{ok:!0,submission:r,shareEarn:ne()}}function Cl(e,t,{note:s=""}={}){if(!["pending","verified","rejected"].includes(t))return{error:"bad_status"};const a=ne();let i=null;const n=(a.submissions||[]).map(o=>o.id!==e?o:(i={...o,status:t,verifiedAt:t==="verified"?Date.now():o.verifiedAt||null,note:s||(t==="verified"?"Demo verified · 24h visibility assumed (manual)":t==="rejected"?"Rejected · ineligible / deleted / unverified":o.note)},i));return i?(At({...a,submissions:n}),{ok:!0,submission:i,shareEarn:ne()}):{error:"not_found"}}function Qd(){const e=ne();return new Set((e.submissions||[]).filter(s=>s.status==="verified").map(s=>s.platform)).size}function Xd(){const e=ne(),t=Qd(),s=(e.platformsLinked||[]).length,a=new Set((e.rewardsClaimed||[]).map(i=>i.tierId));return Gd.filter(i=>{if(a.has(i.id)||t<i.minVerified)return!1;if(i.requireAllLinked){if(s<3)return!1;const n=new Set((e.platformsLinked||[]).map(r=>r.platform)),o=new Set((e.submissions||[]).filter(r=>r.status==="verified").map(r=>r.platform));for(const r of n)if(!o.has(r))return!1}return!0}).map(i=>({...i,verifiedCount:t,linkedCount:s}))}function tg(e){var o;if(!h.user)return{error:"signin"};const a=Xd().find(r=>r.id===e);if(!a)return{error:"not_claimable"};const i=ne(),n={id:ws("srw"),tierId:a.id,label:a.label,kind:a.kind,at:Date.now(),challengeId:((o=i.challenge)==null?void 0:o.id)||null,testMode:!0};return a.membership&&gn(a.membership,!0),At({...i,rewardsClaimed:[n,...i.rewardsClaimed||[]]}),{ok:!0,claim:n,shareEarn:ne(),membership:Jt()}}function sg(){return At(Hd()),ne()}function Be(){return Yd(h.referEarn)}function ag(){return Vd.map(e=>({...e}))}function ea(){const e=h.user,t=Be();if(t.code)return t;const s=Jd(e);return Xt({...t,code:s})}function Zd(){return`https://dbs.app/r/${ea().code}`}function ig({username:e=""}={}){const t=h.user;if(!t)return{error:"signin"};const s=ea(),a=String(e||"").trim().slice(0,24)||"Invitee"+(s.invitees.length+1);if(a.toLowerCase()===String(t.username||"").toLowerCase())return{error:"self_referral"};const i={id:ws("inv"),username:a,signedUpAt:Date.now(),activeDays:[],status:"pending",welcomeClaimed:!1,flaggedFraud:!1};return Xt({...s,invitees:[i,...s.invitees||[]]}),{ok:!0,invitee:i,referEarn:Be()}}function ng(e){const t=Be();let s=null;const a=(t.invitees||[]).map(i=>i.id!==e?i:i.flaggedFraud?(s={error:"fraud",invitee:i},i):(s={...i,welcomeClaimed:!0,welcomeAt:Date.now()},s));return s?s.error?s:(Xt({...t,invitees:a}),{ok:!0,invitee:s,perk:"Welcome badge / profile decoration (TEST MODE)"}):{error:"not_found"}}function rg(e,{day:t=null}={}){const s=Be();let a=null;const i=(s.invitees||[]).map(n=>{if(n.id!==e)return n;if(n.flaggedFraud)return a={error:"fraud",invitee:n},n;const o=Number(n.signedUpAt)||Date.now(),r=o+7*864e5;let c=t;if(!c){const p=new Set(n.activeDays||[]);let f=null;for(let v=0;v<7;v++){const b=va(o+v*864e5);if(!p.has(b)){f=b;break}}if(!f)return a={error:"window_full",invitee:n},n;c=f}const d=Date.parse(c+"T12:00:00Z");if(!Number.isFinite(d)||d<o-864e5||d>r)return a={error:"outside_window",invitee:n},n;const u=Array.from(new Set([...n.activeDays||[],c])).sort();let m=n.status;return u.length>=3&&(m="active"),a={...n,activeDays:u,status:m},a});return a?a.error?a:(Xt({...s,invitees:i}),{ok:!0,invitee:a,referEarn:Be()}):{error:"not_found"}}function Al(e,t=!0){const s=Be();let a=null;const i=(s.invitees||[]).map(n=>{var o;return n.id!==e?n:(a={...n,flaggedFraud:!!t,status:t?"fraud":((o=n.activeDays)==null?void 0:o.length)>=3?"active":"pending"},a)});return a?(Xt({...s,invitees:i}),{ok:!0,invitee:a,referEarn:Be()}):{error:"not_found"}}function eu(){return(Be().invitees||[]).filter(t=>t.status==="active"&&!t.flaggedFraud).length}function tu(){const e=Be(),t=eu(),s=new Set((e.milestonesClaimed||[]).map(a=>a.milestoneId));return Vd.filter(a=>t>=a.n&&!s.has(a.id)).map(a=>({...a,activeCount:t}))}function og(e){if(!h.user)return{error:"signin"};const a=tu().find(o=>o.id===e);if(!a)return{error:"not_claimable"};const i=Be(),n={id:ws("rmw"),milestoneId:a.id,n:a.n,label:a.label,kind:a.kind,at:Date.now(),testMode:!0,note:"Distinct from Clippers commissions · TEST MODE · no real billing"};return a.membership&&gn(a.membership,!0),Xt({...i,milestonesClaimed:[n,...i.milestonesClaimed||[]]}),{ok:!0,claim:n,referEarn:Be(),membership:Jt()}}function lg(){const e=h.user;return Xt({...zd(),code:Jd(e)}),Be()}function cg({force:e=!1}={}){if(!h.user)return{error:"signin"};const s=ea();if(!e&&(s.invitees||[]).length>0)return{error:"already_seeded",referEarn:s};const a=Date.now(),i=864e5,n=[{id:"inv_demo_a",username:"NovaFan",signedUpAt:a-5*i,activeDays:[va(a-5*i),va(a-4*i),va(a-3*i)],status:"active",welcomeClaimed:!0,flaggedFraud:!1},{id:"inv_demo_b",username:"ClipCurious",signedUpAt:a-2*i,activeDays:[va(a-2*i)],status:"pending",welcomeClaimed:!0,flaggedFraud:!1},{id:"inv_demo_c",username:"BottyMcBot",signedUpAt:a-6*i,activeDays:[],status:"fraud",welcomeClaimed:!1,flaggedFraud:!0}];return Xt({...s,invitees:n,milestonesClaimed:s.milestonesClaimed||[]}),{ok:!0,seeded:n.length,referEarn:Be()}}const Tn=[{id:"youtube",label:"YouTube",color:"#ff4444",hint:"YouTube Live / Studio"},{id:"tiktok",label:"TikTok",color:"#69c9d0",hint:"TikTok LIVE"},{id:"twitch",label:"Twitch",color:"#9146ff",hint:"Twitch Dashboard"},{id:"facebook",label:"Facebook",color:"#1877f2",hint:"Facebook Live"},{id:"instagram",label:"Instagram",color:"#e1306c",hint:"IG Live (demo)"},{id:"kick",label:"Kick",color:"#53fc18",hint:"Kick Studio"},{id:"custom_rtmp",label:"Custom RTMP",color:"#ffb020",hint:"Any RTMP endpoint"}],dg=()=>({freeMaxDestinations:2,houseUnlimited:!0,houseUserIds:["dbs"],tiers:{bronze:{id:"bronze",label:"Bronze",price:4.99,maxDestinations:3,placement:!1,badge:"Bronze Streamer",perks:["3 destination slots","Campaign badge on Go Live"]},silver:{id:"silver",label:"Silver",price:9.99,maxDestinations:5,placement:!0,badge:"Silver Streamer",perks:["5 destination slots","Campaign badge","Explore / Live placement flag"]},gold:{id:"gold",label:"Gold",price:19.99,maxDestinations:7,placement:!0,badge:"Gold Streamer",perks:["All 7 destinations","Campaign badge","Priority Explore / Live placement"]}}});function Pi(){return{platforms:{},selected:[],session:null,history:[],ingest:null,campaign:{tier:null,status:"none",enrolledAt:null,cancelledAt:null},campaignConfig:null}}function Pn(){const e=h.restream||Pi();return{...Pi(),...e,platforms:e.platforms&&typeof e.platforms=="object"?e.platforms:{},selected:Array.isArray(e.selected)?e.selected:[],history:Array.isArray(e.history)?e.history:[],campaign:{...Pi().campaign,...e.campaign||{}}}}function ta(e){return h={...h,restream:e},q(h),h.restream}function ug(e){var s,a;if((s=e.ingest)!=null&&s.rtmpUrl&&((a=e.ingest)!=null&&a.streamKey))return e;const t="dbs_demo_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,10);return{...e,ingest:{rtmpUrl:"rtmp://ingest.dbs.local/live",streamKey:t,rotatedAt:Date.now(),note:"TEST MODE demo key · not a real media server"}}}function Zt(){let e=Pn();const t=e.ingest;return e=ug(e),e.ingest!==t&&ta(e),e}function su(){const e=Zt();return Tn.map(t=>{const s=e.platforms[t.id]||{};return{...t,connected:!!s.connected,connectedAt:s.connectedAt||null,handle:s.handle||"",lastError:s.lastError||null,enabled:s.enabled!==!1}})}function pg(e,t=""){const s=Tn.find(n=>n.id===e);if(!s)return{error:"unknown_platform"};const a=Zt(),i={...a.platforms,[e]:{id:e,connected:!0,connectedAt:Date.now(),handle:String(t||s.label+" Demo").slice(0,40),lastError:null,enabled:!0}};return ta({...a,platforms:i}),{ok:!0,platform:su().find(n=>n.id===e)}}function mg(e){var n;const t=Zt();if(!((n=t.platforms[e])!=null&&n.connected))return{error:"not_connected"};const s={...t.platforms,[e]:{...t.platforms[e],connected:!1,disconnectedAt:Date.now(),lastError:null}},a=(t.selected||[]).filter(o=>o!==e);let i=t.session;return i&&!i.endedAt&&(i={...i,destinations:(i.destinations||[]).map(o=>o.id===e?{...o,status:"disconnected",health:"error"}:o)}),ta({...t,platforms:s,selected:a,session:i}),{ok:!0}}function hg(e){const t=Zt(),s=new Set(Object.values(t.platforms).filter(i=>i.connected).map(i=>i.id)),a=(Array.isArray(e)?e:[]).filter(i=>s.has(i)).slice(0,7);return ta({...t,selected:a}),{ok:!0,selected:a}}function fg(e){var a;const t=Zt();if(!((a=t.platforms[e])!=null&&a.connected))return{error:"not_connected"};const s=new Set(t.selected||[]);return s.has(e)?s.delete(e):s.add(e),hg([...s])}function au(){var a,i,n;const e=Pn(),t=dg(),s=e.campaignConfig||{};return{...t,...s,tiers:{...t.tiers,...s.tiers||{},bronze:{...t.tiers.bronze,...((a=s.tiers)==null?void 0:a.bronze)||{}},silver:{...t.tiers.silver,...((i=s.tiers)==null?void 0:i.silver)||{}},gold:{...t.tiers.gold,...((n=s.tiers)==null?void 0:n.gold)||{}}},freeMaxDestinations:Number(s.freeMaxDestinations)>0?Number(s.freeMaxDestinations):t.freeMaxDestinations,houseUnlimited:s.houseUnlimited!==!1,houseUserIds:Array.isArray(s.houseUserIds)?s.houseUserIds:t.houseUserIds}}function iu(){return{...Pi().campaign,...Pn().campaign||{}}}function gg(){const e=h.user;if(!e)return!1;const t=au();return e.id==="dbs"||e.username==="DatBoiSkeet"?!0:(t.houseUserIds||[]).includes(e.id)}function nu(){const e=au();if(gg()&&e.houseUnlimited)return{max:Tn.length,source:"house_free",tier:null};const t=iu();if(t.status==="active"&&t.tier&&e.tiers[t.tier]){const s=e.tiers[t.tier];return{max:s.maxDestinations,source:"campaign",tier:t.tier,badge:s.badge,placement:!!s.placement}}return{max:e.freeMaxDestinations,source:"free_baseline",tier:null,badge:null,placement:!1}}function vg(){const e=h.user;if(!e)return{error:"signin"};const t=Zt();if(t.session&&!t.session.endedAt)return{error:"already_live"};const s=Object.values(t.platforms).filter(c=>c.connected).map(c=>c.id);if(!s.length)return{error:"no_platforms"};let a=(t.selected||[]).filter(c=>s.includes(c));if(!a.length)return{error:"none_selected"};const i=nu();if(a.length>i.max)return{error:"over_cap",max:i.max,selected:a.length,source:i.source};const n=a.map((c,d)=>{const u=Tn.find(p=>p.id===c),m=d===a.length-1&&a.length>2?"connecting":"streaming";return{id:c,label:(u==null?void 0:u.label)||c,status:m==="connecting"?"connecting":"streaming",health:m,startedAt:Date.now()}}),o=iu(),r={id:ws("rs"),hostId:e.id,hostName:e.username,startedAt:Date.now(),destinations:n,selected:a.slice(),campaignTier:o.status==="active"?o.tier:null,campaignBadge:i.badge||null,placement:!!i.placement,testMode:!0,endedAt:null};return ta({...t,session:r,selected:a}),{ok:!0,session:r}}function bg(){const e=Zt();if(!e.session||e.session.endedAt)return{error:"offline"};const t={...e.session,endedAt:Date.now(),destinations:(e.session.destinations||[]).map(a=>({...a,status:a.health==="error"?"error":"ended",health:a.health==="error"?"error":"ended"}))},s=[t,...e.history||[]].slice(0,20);return ta({...e,session:null,history:s}),{ok:!0,session:t,history:s}}function yg(){const e=Pn().session;return e&&!e.endedAt?e:null}function ru(){const e=D().connectPrefs||{};return{ageConfirmed:!!e.ageConfirmed,rulesAccepted:!!e.rulesAccepted}}function Tl(e={}){const t={...ru(),...e};return t.ageConfirmed||(t.rulesAccepted=!1),zm(s=>({...s,connectPrefs:t})),t}const ou=[{id:"day_one",name:"Day One",blurb:"Joined the Loyalty Club — recognition starts with showing up, not spending.",need:0,kind:"join"},{id:"listener",name:"Listener",blurb:"Logged authorized listening (demo tick). Not purchase-only.",need:1,kind:"listen"},{id:"live_attendee",name:"Live Regular",blurb:"Attended a livestream (demo stub). Healthy participation.",need:1,kind:"live"},{id:"club_member",name:"Club Member",blurb:"Joined a Fan Club discussion community.",need:1,kind:"club"},{id:"helper",name:"Helper",blurb:"Community-helper milestone (welcome tip / guidelines share demo).",need:1,kind:"help"},{id:"top_fan",name:"Top Fan",blurb:"Earned 50+ loyalty points from mixed healthy actions — gifts alone do not unlock this.",needPoints:50}];function lu(e=Date.now()){return new Date(e).toISOString().slice(0,10)}function Xa(){const e=h.loyalty||{};return{points:Number(e.points)||0,history:Array.isArray(e.history)?e.history:[],badges:Array.isArray(e.badges)?e.badges:[],publicVisible:e.publicVisible!==!1,lastActionAt:e.lastActionAt&&typeof e.lastActionAt=="object"?e.lastActionAt:{},dayCounts:e.dayCounts&&typeof e.dayCounts=="object"?e.dayCounts:{}}}function Co(e){h={...h,loyalty:e},q(h)}function kg(){return"loy_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function wg(e,{cooldownMs:t=8e3,dailyCap:s=8}={}){const a=Xa(),i=Date.now(),n=Number(a.lastActionAt[e])||0;if(i-n<t)return{ok:!1,reason:"cooldown"};const o=lu(i);return((a.dayCounts[o]||{})[e]||0)>=s?{ok:!1,reason:"daily_cap"}:{ok:!0}}function Sg(e){const t=new Set(e.badges||[]),s={};return(e.history||[]).forEach(a=>{s[a.kind]=(s[a.kind]||0)+1}),ou.forEach(a=>{if(!t.has(a.id)){if(a.needPoints!=null){e.points>=a.needPoints&&t.add(a.id);return}if(a.id==="day_one"){((e.history||[]).length>0||e.points>0)&&t.add(a.id);return}(s[a.kind]||0)>=(a.need||1)&&t.add(a.id)}}),[...t]}function Za(){return Xa()}function $g(e){const t=Xa();return Co({...t,publicVisible:!!e}),Za()}function Eg(e,{points:t=5,note:s=""}={}){if(!h.user)return{error:"signin"};const i=wg(e);if(!i.ok)return{error:i.reason};const n=Xa(),o=Date.now(),r=lu(o),c={...n.dayCounts,[r]:{...n.dayCounts[r]||{},[e]:((n.dayCounts[r]||{})[e]||0)+1}},d={id:kg(),at:o,kind:e,points:t,note:String(s||e).slice(0,120)},u={...n,points:n.points+t,history:[d,...n.history].slice(0,80),lastActionAt:{...n.lastActionAt,[e]:o},dayCounts:c};return u.badges.includes("day_one")||(u.history=u.history),u.badges=Sg(u),u.badges.includes("day_one")||(u.badges=["day_one",...u.badges]),Co(u),{ok:!0,loyalty:Za(),entry:d,newBadges:u.badges.filter(m=>!(n.badges||[]).includes(m))}}function cu(){const e=Za(),t=new Set(e.badges||[]);return ou.map(s=>({...s,unlocked:t.has(s.id)}))}function xg(){return Co({points:0,history:[],badges:[],publicVisible:!0,lastActionAt:{},dayCounts:{}}),Za()}function Ss(){const e=h.openMic||{};return{applications:Array.isArray(e.applications)?e.applications:[],seeded:!!e.seeded,houseIndex:typeof e.houseIndex=="number"?e.houseIndex:0}}function In(e){h={...h,openMic:e},q(h)}function Cg(){return"om_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function sa({force:e=!1}={}){const t=Ss();if(t.seeded&&!e&&t.applications.length>0)return{skipped:!0,applications:t.applications};const s=Date.now(),a=864e5,i=[{id:"om_demo_approved",userId:"u_ria",username:"RiaLoops",talent:"producer",trackTitle:"Midnight Pads (demo)",profileNote:"Beatmaker · looking to collab on LSS energy",rightsCertified:!0,status:"approved",at:s-10*a,reviewedAt:s-9*a},{id:"om_demo_pending",userId:"u_dez",username:"DezOnMic",talent:"rapper",trackTitle:"Porch Light Freestyle",profileNote:"Opt-in showcase · not pay-to-win",rightsCertified:!0,status:"pending",at:s-2*a},{id:"om_demo_rejected",userId:"u_spam",username:"SpamBeats",talent:"dj",trackTitle:"Untitled drop",profileNote:"No rights cert honesty",rightsCertified:!1,status:"rejected",at:s-5*a,reviewedAt:s-4*a,reviewNote:"Rights certification required"}],n=typeof t.houseIndex=="number"?t.houseIndex:0;return In({applications:i,seeded:!0,houseIndex:n}),{seeded:i.length,applications:i}}function Ar({status:e=null}={}){sa();let t=Ss().applications.slice();return e&&(t=t.filter(s=>s.status===e)),t.sort((s,a)=>(a.at||0)-(s.at||0))}function Ag(){return Ar({status:"approved"})}function Tg(){const e=Ss();return bs(typeof e.houseIndex=="number"?e.houseIndex:0)}function Pg(){const e=Ss(),t=((typeof e.houseIndex=="number"?e.houseIndex:0)+1)%qd();return In({...e,houseIndex:t}),bs(t)}function Ig({talent:e="rapper",trackTitle:t="",profileNote:s="",rightsCertified:a=!1}={}){const i=h.user;if(!i)return{error:"signin"};if(!a)return{error:"rights"};const n=String(t||"").trim().slice(0,80);if(!n)return{error:"title"};sa();const o=Ss();if(o.applications.some(c=>c.userId===i.id&&c.status==="pending"))return{error:"pending"};const r={id:Cg(),userId:i.id,username:i.username,talent:String(e||"other").slice(0,32),trackTitle:n,profileNote:String(s||"").trim().slice(0,240),rightsCertified:!0,status:"pending",at:Date.now()};return In({...o,applications:[r,...o.applications],seeded:!0}),{ok:!0,application:r}}function Tr(e,t,s=""){if(!ae())return{error:"admin"};if(!["pending","approved","rejected"].includes(t))return{error:"status"};const i=Ss();let n=null;const o=i.applications.map(r=>r.id!==e?r:(n={...r,status:t,reviewedAt:Date.now(),reviewNote:String(s||"").slice(0,160)},n));return n?(In({...i,applications:o}),{ok:!0,application:n}):{error:"missing"}}function Mg(){var S,E;sa(),ht();try{ei(),Ze()}catch{}const e=Ss().applications||[],t={pending:0,approved:0,rejected:0};e.forEach(w=>{const C=w.status||"pending";t[C]!==void 0?t[C]+=1:t.pending+=1});const s=e.filter(w=>w.status==="pending").sort((w,C)=>(C.at||0)-(w.at||0)),a=mt().clubs.slice().sort((w,C)=>(C.createdAt||0)-(w.createdAt||0)),i=a.slice(0,5).map(w=>({id:w.id,name:w.name,privacy:w.privacy,official:!!w.official,memberCount:w.memberCount||(w.members||[]).length||0,createdAt:w.createdAt||0})),n=Xa(),r=cu().filter(w=>w.unlocked),c=Qt(),d=ho();let u=0,m=0,p=0,f=0,v=0;d.forEach(w=>{u=U(u+(w.gross||0)),m=U(m+(w.fees||0)),p=U(p+(w.creatorShare||0)),f=U(f+(w.dbsShare||0)),v+=w.count||0});const b=h.wallet||{balance:0},y=h.catalog||[],k=vd();return{openMic:{total:e.length,byStatus:t,pending:s},fanClubs:{total:a.length,recent:i},loyalty:{points:n.points||0,badgeCount:r.length,badges:r.map(w=>w.name||w.id),publicVisible:n.publicVisible!==!1,historyCount:(n.history||[]).length,note:"Device-local loyalty for signed-in user · not a multi-fan leaderboard"},revenue:{demo:!0,chip:"demo figures · not production",gross:u,fees:m,creatorShare:p,dbsShare:f,earnCount:v,creatorAvailable:U(c.available||0),creatorHolds:U(c.holds||0),fanWalletBalance:Number(b.balance)||0,byCategory:d.filter(w=>w.count>0),catalogPublished:y.filter(w=>w.published).length,catalogTotal:y.length},moderation:{warnings:[],suspensions:[],note:"Stub · Content Polish owns Guidelines copy"},hotFeed:{openAlerts:(h.engagementAlerts||[]).filter(w=>!w.handledAt).length,totalAlerts:(h.engagementAlerts||[]).length,hotPosts:Array.isArray((S=h.hotFeed)==null?void 0:S.posts)?h.hotFeed.posts.length:0,hotLives:Array.isArray((E=h.hotFeed)==null?void 0:E.lives)?h.hotFeed.lives.length:0,note:"§38 · Build posts + Live Social lives"},stats:k}}const Lg={frames:"frame",effects:"effect",banners:"banner","name styles":"nameStyle",badges:"badge"},Pl=["frame-rodeo-gold","fx-snowfall","ban-skyline","name-neon","badge-dayone"];function _g(e){const t=e&&typeof e=="object"?e:{},s={};return["frame","effect","banner","nameStyle","badge"].forEach(a=>{typeof t[a]=="string"&&t[a]&&(s[a]=t[a])}),s}function aa(){const e=h.profileShop||{};return{owned:Array.isArray(e.owned)?[...new Set(e.owned.map(String))]:[],equipped:_g(e.equipped),reduceMotion:!!e.reduceMotion}}function ia(e){h={...h,profileShop:e},q(h)}function zt(){return aa()}function du(e){return e&&Lg[e.category]||null}function Dg(e){const t=String(e||"");if(!t)return{error:"missing"};const s=aa();return s.owned.includes(t)?{ok:!0,already:!0,shop:zt()}:(ia({...s,owned:[...s.owned,t]}),{ok:!0,shop:zt()})}function Og(){const e=aa(),t=new Set(e.owned);return Pl.forEach(s=>t.add(s)),ia({...e,owned:[...t]}),{ok:!0,unlocked:Pl,shop:zt()}}function qg(e){const t=String(e||"");return t.startsWith("frame-")?"frame":t.startsWith("fx-")?"effect":t.startsWith("ban-")?"banner":t.startsWith("name-")?"nameStyle":t.startsWith("badge-")?"badge":null}function Rg(e){const t=String(e||""),s=aa();if(!s.owned.includes(t))return{error:"not_owned"};const a=qg(t);if(!a)return{error:"unknown_item"};const i={...s.equipped,[a]:t};return ia({...s,equipped:i}),{ok:!0,slot:a,shop:zt()}}function Kg(e){const t=String(e||"");if(!["frame","effect","banner","nameStyle","badge"].includes(t))return{error:"bad_slot"};const s=aa(),a={...s.equipped};return delete a[t],ia({...s,equipped:a}),{ok:!0,shop:zt()}}function Ng(e){const t=aa();return ia({...t,reduceMotion:!!e}),zt()}function Bg(){return ia({owned:[],equipped:{},reduceMotion:!1}),zt()}const jg=5,Fg=8,Ug=[{id:"hp_maya_1",userId:"maya",username:"MayaBeats",text:"Studio loop dropping later — who wants the stem pack? 🔥",image:"/music/01_Long_Story_Short_Coming_Soon.jpg",mediaType:"image",atOffset:36e5*5,likeUsers:["dbs","fanjay","u_seed_a","u_seed_b","u_seed_c","u_seed_d","clipqueen"],comments:[{id:"hc_m1",userId:"fanjay",username:"FanJay",text:"Send it 🙌"},{id:"hc_m2",userId:"dbs",username:"DatBoiSkeet",text:"Pull up on Spotlight"},{id:"hc_m3",userId:"clipqueen",username:"ClipQueen",text:"Stem pack please"}],shares:5},{id:"hp_jay_1",userId:"fanjay",username:"FanJay",text:"Foreign X-Change fit check from the community — buffalo energy.",image:"/merch/03_blue_buffalo_jacket.jpeg",mediaType:"image",atOffset:36e5*8,likeUsers:["maya","dbs","u_seed_a","u_seed_c","u_seed_d","clipqueen","u_seed_b"],comments:[{id:"hc_j1",userId:"maya",username:"MayaBeats",text:"Jacket hits"},{id:"hc_j2",userId:"clipqueen",username:"ClipQueen",text:"Need this"}],shares:6},{id:"hp_clip_1",userId:"clipqueen",username:"ClipQueen",text:"New clip cut from last Live — tag @DatBoiSkeet if you remix 🎬",image:"/merch/06_black_ptsd_tee.jpeg",mediaType:"video",atOffset:36e5*12,likeUsers:["dbs","maya","fanjay","u_seed_a","u_seed_b","u_seed_c"],comments:[{id:"hc_c1",userId:"dbs",username:"DatBoiSkeet",text:"Clean edit"},{id:"hc_c2",userId:"maya",username:"MayaBeats",text:"Clipping goals"},{id:"hc_c3",userId:"fanjay",username:"FanJay",text:"Saved"},{id:"hc_c4",userId:"u_seed_a",username:"FanA",text:"Fire"}],shares:4},{id:"hp_dbs_boost",userId:"dbs",username:"DatBoiSkeet",text:"Community shoutout — Maya + Jay keeping the feed hot. Keep posting.",image:"/music/02_Ladies_Only_Coming_Soon.jpg",mediaType:"image",atOffset:36e5*3,likeUsers:["maya","fanjay","u_seed_a"],comments:[{id:"hc_d1",userId:"maya",username:"MayaBeats",text:"Grateful 💛"},{id:"hc_d2",userId:"fanjay",username:"FanJay",text:"Lets go"}],shares:2}];function Qe(){const e=h.hotFeed||{};return{lives:Array.isArray(e.lives)?e.lives:[],posts:Array.isArray(e.posts)?e.posts:[],seededLives:!!e.seededLives,seededPosts:!!e.seededPosts,seededPostsVer:Number(e.seededPostsVer)||0}}function uu(e){h={...h,hotFeed:e},q(h)}function Gg(){const e={...h.profiles};let t=!1;const s=(a,i,n)=>{e[a]||(e[a]={id:a,username:i,bio:n,avatar:"",followers:[],following:["dbs"],verified:!1},t=!0)};s("maya","MayaBeats","Creator · beats & live demos"),s("fanjay","FanJay","Day-one fan · playlist curator"),s("clipqueen","ClipQueen","Clipper · community edits"),t&&(h={...h,profiles:e})}function ei(){fd(),Gg();const e=Qe(),t=Number(e.seededPostsVer)||0;if(e.seededPosts&&t>=2)return Qe();if(e.seededPosts&&t<2){const c={...h.likes||{}},d={...h.comments||{}},u={...h.postShares||{}},m=(p,f,v,b)=>{c[p]=[...new Set([...c[p]||[],...f])];const y=new Set((d[p]||[]).map(S=>S.id)),k=[...d[p]||[]];(v||[]).forEach(S=>{y.has(S.id)||k.push({...S,at:S.at||Date.now()})}),d[p]=k,u[p]=Math.max(Number(u[p]||0),b)};return m("hp_maya_1",["dbs","fanjay","u_seed_a","u_seed_b","u_seed_c","u_seed_d","clipqueen"],[{id:"hc_m3",userId:"clipqueen",username:"ClipQueen",text:"Stem pack please"}],5),m("hp_jay_1",["maya","dbs","u_seed_a","u_seed_c","u_seed_d","clipqueen","u_seed_b"],[{id:"hc_j2",userId:"clipqueen",username:"ClipQueen",text:"Need this"}],6),m("hp_clip_1",["dbs","maya","fanjay","u_seed_a","u_seed_b","u_seed_c"],[{id:"hc_c4",userId:"u_seed_a",username:"FanA",text:"Fire"}],4),c.hp_dbs_boost&&(c.hp_dbs_boost=(c.hp_dbs_boost||[]).slice(0,3),u.hp_dbs_boost=Math.min(Number(u.hp_dbs_boost||0),2)),h={...h,likes:c,comments:d,postShares:u,hotFeed:{...e,seededPosts:!0,seededPostsVer:2}},q(h),Ze(),Qe()}const s=new Set((h.posts||[]).map(c=>c.id)),a=[...h.posts||[]],i={...h.likes||{}},n={...h.comments||{}},o={...h.postShares||{}},r=Date.now();return Ug.forEach(c=>{s.has(c.id)||(a.unshift({id:c.id,userId:c.userId,username:c.username,text:c.text,image:c.image||"",mediaType:c.mediaType||(c.image?"image":"text"),at:r-(c.atOffset||0),house:c.userId==="dbs"}),i[c.id]=[...c.likeUsers||[]],n[c.id]=(c.comments||[]).map(d=>({...d,text:d.text,at:r-(c.atOffset||0)+6e4})),c.shares&&(o[c.id]=c.shares))}),i.p1&&i.p1.length<3&&(i.p1=[...new Set([...i.p1||[],"maya","fanjay","u_seed_a"])]),i.p2&&i.p2.length<2&&(i.p2=[...new Set([...i.p2||[],"maya","fanjay"])]),(!n.p1||n.p1.length<2)&&(n.p1=[...n.p1||[],{id:"hc_p1a",userId:"maya",username:"MayaBeats",text:"Cover art goes crazy",at:r-8e7},{id:"hc_p1b",userId:"fanjay",username:"FanJay",text:"Been waiting on this",at:r-7e7}]),o.p1=Math.max(o.p1||0,2),o.p2=Math.max(o.p2||0,1),h={...h,posts:a,likes:i,comments:n,postShares:o,hotFeed:{...e,seededPosts:!0,seededPostsVer:2}},q(h),Ze(),Qe()}function Mn(e){const t=h.likes&&h.likes[e]||[],s=h.comments&&h.comments[e]||[],a=h.postShares&&h.postShares[e]||0;return t.length+s.length+Number(a||0)}function Ao(){const e=h.engagementAlertThresholds||{};return{postScore:Number.isInteger(e.postScore)&&e.postScore>0?e.postScore:10,commentCount:Number.isInteger(e.commentCount)&&e.commentCount>0?e.commentCount:5}}function Vg({postScore:e,commentCount:t}={}){if(!ae())return{error:"admin"};const s=a=>Number.isSafeInteger(Number(a))&&Number(a)>=1&&Number(a)<=1e6;return!s(e)||!s(t)?{error:"invalid_threshold"}:(h={...h,engagementAlertThresholds:{postScore:Number(e),commentCount:Number(t)}},q(h),Ze(),{ok:!0,thresholds:Ao()})}function Ze(){const e=Qe(),t=h.posts||[],s=t.map(r=>{const c=(h.likes&&h.likes[r.id]||[]).length,d=(h.comments&&h.comments[r.id]||[]).length,u=Number(h.postShares&&h.postShares[r.id]||0),m=c+d+u;return{id:r.id,postId:r.id,score:m,likes:c,comments:d,shares:u,username:r.username,userId:r.userId,preview:(r.text||"").slice(0,120),text:r.text||"",image:r.image||"",mediaType:r.mediaType||(r.image?"image":"text"),at:r.at||0,house:r.userId==="dbs"||!!r.house}}).filter(r=>r.score>=jg).sort((r,c)=>c.score-r.score||c.at-r.at).slice(0,Fg),a=Array.isArray(h.engagementAlerts)?[...h.engagementAlerts]:[],i=new Set(a.filter(r=>r.kind==="post").map(r=>r.refId)),n=Ao();for(const r of t){if(i.has(r.id))continue;const c=(h.likes&&h.likes[r.id]||[]).length,d=(h.comments&&h.comments[r.id]||[]).length,u=Number(h.postShares&&h.postShares[r.id]||0),m=c+d+u;m<n.postScore&&d<n.commentCount||(a.unshift({id:"ea_post_"+r.id+"_"+Date.now().toString(36),kind:"post",refId:r.id,title:String(r.text||"Engaging post").slice(0,80),username:r.username,score:m,mediaType:r.mediaType||"text",at:Date.now(),handledAt:null,handledNote:null}),i.add(r.id))}const o=a.slice(0,60);return h={...h,hotFeed:{lives:e.lives,seededLives:e.seededLives,posts:s,seededPosts:e.seededPosts||s.length>0,seededPostsVer:Number(e.seededPostsVer)||0},engagementAlerts:o},q(h),Qe()}function pu(e=8){return ei(),Qe().posts.length||Ze(),(Qe().posts||[]).slice(0,Math.max(1,Number(e)||8))}function mu(e){const t=String(e||"");if(!t)return{error:"missing"};if(!(h.posts||[]).find(i=>i.id===t))return{error:"missing"};const a={...h.postShares||{}};return a[t]=Number(a[t]||0)+1,h={...h,postShares:a},q(h),Ze(),{ok:!0,shares:a[t],score:Mn(t)}}function Hg(e){const t=e||{},s=t.kind==="live"?"live":"post",a=String(t.refId||t.id||"");if(!a)return{error:"missing"};const i=Array.isArray(h.engagementAlerts)?[...h.engagementAlerts]:[],n=i.find(r=>r.kind===s&&r.refId===a&&!r.handledAt);if(n)return{ok:!0,alert:n,deduped:!0};const o={id:t.id||"ea_"+s+"_"+a+"_"+Date.now().toString(36),kind:s,refId:a,title:String(t.title||"Hot item").slice(0,120),username:String(t.username||""),score:Number(t.score)||0,viewers:t.viewers!=null?Number(t.viewers):void 0,gifts:t.gifts!=null?Number(t.gifts):void 0,mediaType:t.mediaType||(s==="live"?"live":"text"),at:t.at||Date.now(),handledAt:t.handledAt||null,handledNote:t.handledNote||null};return h={...h,engagementAlerts:[o,...i].slice(0,60)},q(h),{ok:!0,alert:o}}function Il({openOnly:e=!0}={}){const t=Array.isArray(h.engagementAlerts)?h.engagementAlerts:[];return(e?t.filter(a=>!a.handledAt):t.slice()).sort((a,i)=>(i.at||0)-(a.at||0))}function ci(e,t){if(!ae())return{error:"admin"};const s=String(e||"");if(!s)return{error:"missing"};const a=Array.isArray(h.engagementAlerts)?h.engagementAlerts:[];let i=null;const n=a.map(o=>o.id!==s?o:(i={...o,handledAt:Date.now(),handledNote:t!=null?String(t):o.handledNote||"handled"},i));return i?(h={...h,engagementAlerts:n},q(h),{ok:!0,alert:i}):{error:"missing"}}function zg(e){if(!ae())return{error:"admin"};const t=h.user;if(!t)return{error:"signin"};const s=String(e||""),a=new Set(h.likes&&h.likes[s]||[]);return a.add(t.id),h={...h,likes:{...h.likes,[s]:[...a]}},q(h),Ze(),{ok:!0,count:a.size,score:Mn(s)}}function Wg(e,t){if(!ae())return{error:"admin"};const s=h.user;if(!s)return{error:"signin"};const a=String(e||""),i=t.trim();if(!i)return{error:"empty"};const n={id:"c_admin_"+Date.now().toString(36),userId:s.id,username:s.username,text:i,at:Date.now(),admin:!0},o=h.comments&&h.comments[a]||[];return h={...h,comments:{...h.comments,[a]:[...o,n]}},q(h),Ze(),{ok:!0,comment:n,score:Mn(a)}}function Yg(e){if(!ae())return{error:"admin"};const t=mu(e);return t.error?t:{ok:!0,shares:t.shares,link:"#/posts",score:t.score}}function To(e,t){return Math.max(0,Number(e)||0)+Math.max(0,Number(t)||0)*20}function Po(e){if(!e||typeof e!="object")return null;const t=String(e.id||e.liveId||"");if(!t)return null;const s=String(e.hostId||e.userId||""),a=String(e.hostName||e.username||e.handle||"Creator"),i=Math.max(0,Number(e.viewers)||0),n=Math.max(0,Number(e.giftsTotal??e.gifts)||0),o=e.score!=null&&Number.isFinite(Number(e.score))?Number(e.score):To(i,n);return{id:t,hostId:s,hostName:a,title:String(e.title||"Live"),viewers:i,giftsTotal:n,house:!!e.house,example:!0,spikedAt:e.spikedAt||null,score:o}}function hu({force:e=!1}={}){const t=Qe();if(t.seededLives&&!e&&(t.lives||[]).length>0)return{skipped:!0,lives:t.lives.map(Po).filter(Boolean)};const s=[{id:"hl_dbs_house",hostId:"dbs",hostName:"DatBoiSkeet",title:"DBS Live · Listening Session",viewers:8420,giftsTotal:186,house:!0},{id:"hl_dbs_vault",hostId:"dbs",hostName:"DatBoiSkeet",title:"Vault Drop Afterparty · House",viewers:3210,giftsTotal:94,house:!0},{id:"hl_skeetfan",hostId:"u_skeetfanatl",hostName:"SkeetFanATL",title:"ATL reacts · Long Story Short",viewers:1540,giftsTotal:42,house:!1},{id:"hl_vaultwatch",hostId:"u_vaultwatcher",hostName:"VaultWatcher",title:"Vault deep cut night",viewers:980,giftsTotal:61,house:!1},{id:"hl_fxclip",hostId:"u_fxclipper",hostName:"FXClipper",title:"Foreign X-Change clips live",viewers:2210,giftsTotal:28,house:!1},{id:"hl_nightowl",hostId:"u_nightowldbs",hostName:"NightOwlDBS",title:"Late night lounge · chill",viewers:412,giftsTotal:15,house:!1},{id:"hl_longstory",hostId:"u_longstorylistener",hostName:"LongStoryListener",title:"LSS theory hour",viewers:128,giftsTotal:7,house:!1},{id:"hl_ladies",hostId:"u_ladiesonlyfan",hostName:"LadiesOnlyFan",title:"Ladies Only countdown",viewers:67,giftsTotal:3,house:!1}].map(a=>({...a,spikedAt:null,score:To(a.viewers,a.giftsTotal)}));return uu({...t,lives:s,seededLives:!0}),{ok:!0,lives:s}}function ti(){return hu(),(Qe().lives||[]).map(Po).filter(Boolean).sort((t,s)=>(s.score||0)-(t.score||0)||(s.viewers||0)-(t.viewers||0))}function Jg(e){const t=String(e||"");if(!t)return{error:"missing"};hu();const s=Qe();let a=null;const i=(s.lives||[]).map(o=>{const r=Po(o);if(!r||r.id!==t)return o;const c=r.viewers,d=r.giftsTotal,u=To(c,d);return a={...r,viewers:c,giftsTotal:d,score:u,spikedAt:Date.now()},a});if(!a)return{error:"missing"};uu({...s,lives:i,seededLives:!0});const n=Hg({kind:"live",refId:a.id,title:a.title,username:a.hostName,score:a.score,viewers:a.viewers,gifts:a.giftsTotal});return{ok:!0,live:a,alert:(n==null?void 0:n.alert)||null,deduped:!!(n!=null&&n.deduped)}}function Qg(){return ti().filter(s=>s&&!s.house).sort((s,a)=>(a.score||0)-(s.score||0)||(a.viewers||0)-(s.viewers||0)).slice(0,6).map(s=>({id:s.id,hostId:s.hostId,hostName:s.hostName,title:s.title,viewers:s.viewers,giftsTotal:s.giftsTotal,house:!!s.house,score:s.score,spikedAt:s.spikedAt||null,playbacksToday:s.playbacksToday!=null?s.playbacksToday:Math.max(1,Math.round((s.viewers||0)/40))}))}function fu(){const e=new Date().toISOString().slice(0,10),s=(ps({publishedOnly:!0,types:["song"]})||[]).map(i=>{const n=Number(i.playsToday)||Number(i.playCount)||Number(i.plays)||0;let o="";return i.coverRef&&!String(i.coverRef).startsWith("idb:")&&(o=i.coverRef),{id:i.id,title:i.title||"Untitled",artist:i.artist||"DatBoiSkeet",cover:o,playsToday:n,href:"#/music",demo:!1,day:e,status:i.status||(i.published?"Published":"Catalog")}}).filter(i=>i.playsToday>0).sort((i,n)=>n.playsToday-i.playsToday||String(i.title).localeCompare(String(n.title)));return s[0]?s[0]:{id:"demo_most_played_lss",title:"Long Story Short",artist:"DatBoiSkeet",cover:"/music/01_Long_Story_Short_Coming_Soon.jpg",playsToday:900+e.split("-").reduce((i,n)=>i+Number(n),0)%400,href:"#/music",demo:!0,day:e,status:"Coming Soon"}}function Xg({recipient:e,kind:t="profile",content:s="",coins:a,message:i=""}={}){const n=h.user;if(!n)return{error:"signin"};const o=String(e||"").trim();if(!o||o.length>120||!["profile","post","picture","short","video","live"].includes(t))return{error:"invalid_target"};if([n.id,n.handle,n.username].some(u=>u&&String(u).toLowerCase()===o.toLowerCase()))return{error:"self"};const r=Number(a);if(!Number.isSafeInteger(r)||r<1||r>1e5)return{error:"invalid_amount"};const c=za(h.coins);if(c.balance<r)return{error:"insufficient"};const d={id:"support_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,8),at:Date.now(),sender:n.id,recipient:o,kind:t,content:String(s).slice(0,150),coins:r,message:String(i).trim().slice(0,180),mode:"test"};return h={...h,coins:{balance:c.balance-r,history:[{at:d.at,amount:-r,note:"Creator support · TEST MODE",kind:"creator-support",supportId:d.id},...c.history].slice(0,200)},creatorSupportLedger:[d,...Array.isArray(h.creatorSupportLedger)?h.creatorSupportLedger:[]].slice(0,200)},q(h),{ok:!0,record:d,balance:h.coins.balance}}const gu="pikk:membership-changed",Zg=/^[A-Za-z0-9][A-Za-z0-9_+.-]{0,63}$/,ev=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,3})?Z$/;function tv(e){if(typeof e!="string")return!1;const t=ev.exec(e);if(!t)return!1;const[s,a,i,n,o,r]=t.slice(1).map(Number);if(a<1||a>12||i<1||n>23||o>59||r>59)return!1;const c=new Date(Date.UTC(s,a-1,i,n,o,r));return c.getUTCFullYear()===s&&c.getUTCMonth()===a-1&&c.getUTCDate()===i}let Pr=0,ot="idle",Rt=null;function ba(){try{const e=typeof window<"u"?window:null;e&&typeof e.dispatchEvent=="function"&&typeof e.CustomEvent=="function"&&e.dispatchEvent(new e.CustomEvent(gu,{detail:Ln()}))}catch{}}function sv(e){const t=e&&typeof e=="object"?e.membership:null;return!t||typeof t!="object"||Array.isArray(t)||t.authoritative!==!0||t.status!=="active"&&t.status!=="inactive"||t.status==="active"&&(typeof t.plan!="string"||!Zg.test(t.plan))||t.status==="inactive"&&t.plan!==null&&t.plan!==void 0||t.billing_configured!==void 0&&typeof t.billing_configured!="boolean"||t.current_period_end!==void 0&&t.current_period_end!==null&&!tv(t.current_period_end)||t.entitlements!==void 0&&t.entitlements!==null&&(typeof t.entitlements!="object"||Array.isArray(t.entitlements))?null:t}function Io(e="idle"){Pr+=1,Rt=null,fa(null),ot=e,ba()}function Wi(){if(!Js())return Promise.resolve(null);const e=Ke();if(!e)return(ot!=="signed_out"||Ti().userId)&&Io("signed_out"),Promise.resolve(null);if(Rt&&Rt.userId===e)return Rt.promise;const t=++Pr;Ti().userId!==e&&fa(null),ot="loading",ba();const s=()=>t===Pr&&Ke()===e,a=Promise.resolve().then(()=>Im.me()).then(i=>{if(!s())return null;const n=sv(i);return n?(fa(n,{userId:e}),ot="ready",ba(),Ti()):(fa(null),ot="error",ba(),null)},i=>(s()&&(fa(null),ot=i&&i.status===401?"signed_out":"error",ba()),null)).finally(()=>{Rt&&Rt.gen===t&&(Rt=null)});return Rt={userId:e,gen:t,promise:a},a}function Ln(){if(!Js())return{mode:"demo"};const e=Ke();if(!e)return{mode:"api",phase:"signed_out"};const t=Ti();return ot==="loading"?{mode:"api",phase:"loading"}:ot==="error"?{mode:"api",phase:"error"}:ot==="signed_out"?{mode:"api",phase:"signed_out"}:ot!=="ready"||t.userId!==e?{mode:"api",phase:"loading"}:{mode:"api",phase:"ready",status:t.status,plan:t.plan,billing_configured:t.billing_configured,current_period_end:t.current_period_end,cancel_at_period_end:t.cancel_at_period_end,entitlements:t.entitlements}}zs(()=>Io(Ke()?"idle":"signed_out"));const av="Signed out",iv="Signed out on this device, but the server did not confirm sign-out. Reconnect, then sign in and sign out again to end the server session.";async function vu(){Ei();let e=!0;try{await De.logout()}catch{e=!1}return ds(),us(),Io("signed_out"),{serverConfirmed:e,message:e?av:iv}}const nv={BASE_URL:"/pikk-app/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BASE:"/pikk-app/",VITE_BUILD_SHA:"12a879421e4350e2ac5d51cc7528cafd57bc9baa",VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},bu="pikk.settings.v1",Ir=Object.freeze({notifyMessages:!0,notifyLive:!0,notifyDrops:!0,notifyPromos:!1,highContrast:!1,reduceMotion:!1,splashChime:!0,showSplash:!0}),_n=()=>{try{return globalThis.localStorage||null}catch{return null}};function js(){var e;try{return{...Ir,...JSON.parse(((e=_n())==null?void 0:e.getItem(bu))||"{}")}}catch{return{...Ir}}}function rv(e,t){var a;if(!(e in Ir))return js();const s={...js(),[e]:!!t};return(a=_n())==null||a.setItem(bu,JSON.stringify(s)),s}function yu(e=js(),t=(s=>(s=globalThis.document)==null?void 0:s.documentElement)()){t&&(t.classList.toggle("pikk-high-contrast",!!e.highContrast),t.classList.toggle("pikk-reduce-motion",!!e.reduceMotion))}const ku="pikk.membership.v1";function wu(){try{const e=typeof import.meta<"u"&&nv||{};return!!((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||String(e.VITE_PIKK_API_BASE||"").trim())}catch{return!1}}function Su(){var e;if(wu())return null;try{return JSON.parse(((e=_n())==null?void 0:e.getItem(ku))||"null")}catch{return null}}function ov(e){var s;if(wu()||!e||!e.id)return null;const t={id:e.id,name:e.name,price:e.price,at:Date.now(),testMode:!0};return(s=_n())==null||s.setItem(ku,JSON.stringify(t)),t}const Mo=e=>e?`${e.name} (test mode) — billing starts when Stripe is live`:"",lv="0.1.0",It=(e,t,s,a)=>`<label class="pikk-set-row"><span><strong>${l(t)}</strong>${s?`<small>${l(s)}</small>`:""}</span><input type="checkbox" class="pikk-switch" data-setting="${e}"${a[e]?" checked":""} /></label>`,gt=(e,t,s)=>`<a class="pikk-set-row pikk-set-link" href="${e}"><span><strong>${l(t)}</strong>${s?`<small>${l(s)}</small>`:""}</span><span aria-hidden="true">→</span></a>`,Mt=(e,t,s)=>`<section class="card pikk-set-group" id="set-${e}" aria-labelledby="set-${e}-h"><h2 id="set-${e}-h">${l(t)}</h2>${s}</section>`;function Mr(){var o;const e=js(),t=(o=D())==null?void 0:o.user,s=Su(),a=ve(),i=t?`<p class="pikk-set-who">Signed in as <strong>@${l(t.username)}</strong> · ${a&&t.authSource==="backend"?"PIKK account":"local demo account"}</p>${gt("#/profile","Edit profile","Name, bio, avatar")}<button type="button" class="btn pikk-set-btn" id="setSignOut">Sign out</button>`:`<p class="pikk-set-who">You're not signed in.</p><a class="btn primary pikk-set-btn" href="#/profile" id="setSignIn">Sign in / Create account</a>`,n=a&&(t==null?void 0:t.authSource)==="backend"?'<p id="pikkSessionStatus" class="muted" role="status" aria-live="polite">Checking active sessions…</p><form id="pikkSessionForm" hidden><label for="pikkSessionPassword">Confirm your current password</label><input id="pikkSessionPassword" type="password" autocomplete="current-password" maxlength="256" required /><p class="muted">This signs out every other active session on your PIKK account. This device stays signed in.</p><button type="submit" class="btn pikk-set-btn">Sign out other devices</button></form>':'<p class="muted">Sign in to a real PIKK account to check or revoke other sessions.</p>';return L("Settings",`
    ${Mt("account","Account",i+(s?`<p class="pikk-set-member" data-membership>${l(Mo(s))}</p>`:"")+gt("#/pricing","Memberships","PIKK+ · Backstage · Inner Circle"))}
    ${Mt("security","Account security",n)}
    ${Mt("notifications","Notifications",It("notifyMessages","Messages","New messages and requests",e)+It("notifyLive","Live","When creators you follow go live",e)+It("notifyDrops","Music drops","New releases from DatBoiSkeet",e)+It("notifyPromos","Promotions","Offers and PIKK news",e)+'<p class="muted pikk-set-note">Preferences only — push notifications arrive once the PIKK backend is live.</p>')}
    ${Mt("privacy","Privacy",gt("#/crew","PIKK Crew","Who sees your Crew stories")+gt("#/favorites","Favorites","People who rank first in your feeds")+gt("#/guidelines","Community guidelines","")+gt("#/privacy","Privacy","Draft — pending legal review")+gt("#/terms?s=security","Security &amp; data breach","Terms · draft"))}
    ${Mt("appearance","Appearance",It("highContrast","High contrast","Brighter text and borders",e)+It("reduceMotion","Reduce motion","Fewer animations",e))}
    ${Mt("sound","Sound & splash",It("splashChime","Splash chime","Tuning-fork chime when PIKK opens",e)+It("showSplash","Show opening splash","3-second PIKK logo on launch",e))}
    ${Mt("more","Payments & help",gt("#/payments","Payments","Donate, coins, wallet, memberships")+gt("#/support","Support","Help & tickets"))}
    ${Mt("about","About",`<p class="pikk-set-about">PIKK Network · version <strong data-version>${lv}</strong> · TEST MODE</p><p class="muted pikk-set-note">Settings are saved only on this device until PIKK accounts are live.</p>`)}
  `,{badge:"TEST MODE"})}function Lr(e=document.getElementById("app")){var a;e==null||e.querySelectorAll("[data-setting]").forEach(i=>i.addEventListener("change",()=>{const n=rv(i.dataset.setting,i.checked);yu(n),g("Saved on this device")}));const t=e==null?void 0:e.querySelector("#pikkSessionForm"),s=e==null?void 0:e.querySelector("#pikkSessionStatus");if(t&&s){const i=t.querySelector("#pikkSessionPassword"),n=t.querySelector('button[type="submit"]'),o=r=>{const c=r==null?void 0:r.other_active_sessions;if(!Number.isSafeInteger(c)||c<0)throw Error("Unverified session count");s.textContent=c+" other active session"+(c===1?"":"s")+".",t.hidden=c===0};De.sessions().then(o).catch(()=>{s.textContent="Could not verify active sessions. Sign in again or try later.",t.hidden=!0}),t.addEventListener("submit",async r=>{if(r.preventDefault(),n.disabled)return;const c=i.value;i.value="",n.disabled=!0;try{const d=await De.revokeOtherSessions(c);if((d==null?void 0:d.ok)!==!0||!Number.isSafeInteger(d.revoked)||d.revoked<0)throw Error("Unverified revocation");o(await De.sessions()),g(d.revoked+" other session(s) signed out.")}catch(d){s.textContent=(d==null?void 0:d.code)==="invalid_credentials"?"Current password is incorrect.":"Could not confirm session revocation. Sign in again or try later."}finally{n.disabled=!1}})}(a=e==null?void 0:e.querySelector("#setSignOut"))==null||a.addEventListener("click",async i=>{if(!ve()){Wm(),g("Signed out"),e.innerHTML=Mr(),Lr(e);return}i!=null&&i.currentTarget&&(i.currentTarget.disabled=!0);const{message:n}=await vu();g(n),e.innerHTML=Mr(),Lr(e)})}const cv=3e3,dv=500,uv=480,pv="modulepreload",mv=function(e){return"/pikk-app/"+e},Ml={},Ii=function(t,s,a){let i=Promise.resolve();if(s&&s.length>0){let c=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),r=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));i=c(s.map(d=>{if(d=mv(d),d in Ml)return;Ml[d]=!0;const u=d.endsWith(".css"),m=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${m}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":pv,u||(p.as="script"),p.crossOrigin="",p.href=d,r&&p.setAttribute("nonce",r),document.head.appendChild(p),u)return new Promise((f,v)=>{p.addEventListener("load",f),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${d}`)))})}))}function n(o){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=o,window.dispatchEvent(r),!r.defaultPrevented)throw o}return i.then(o=>{for(const r of o||[])r.status==="rejected"&&n(r.reason);return t().catch(n)})},$u="pikk.contest.twerk.age18",Eu=()=>{try{return globalThis.localStorage||null}catch{return null}},hv=()=>{var e;return((e=Eu())==null?void 0:e.getItem($u))==="yes"};function fv(){var e;(e=Eu())==null||e.setItem($u,"yes")}function gv(){return`<section class="pikk-contest pikk-contest-gate" aria-labelledby="twerkGateH">
    <p class="kicker">Twerk Contest · 18+</p>
    <h1 id="twerkGateH">Are you 18 or older?</h1>
    <p>This contest is for adults only. Confirm you are 18+ to continue. Your answer is saved only on this device.</p>
    <p class="muted">TEST MODE: this is a self-confirmation. Real age verification will be required once PIKK Safety and the backend are live. <a href="#/verify-age">Verify age / ID</a></p>
    <div class="pikk-contest-actions">
      <button type="button" class="pikk-contest-enter" id="twerkGateYes">I'm 18 or older</button>
      <a class="pikk-contest-leave" href="#/home">No, take me back</a>
    </div>
  </section>`}function xu(){return`<section class="pikk-contest pikk-contest-rules" aria-labelledby="twerkRulesH">
    <p class="kicker">Twerk Contest · 18+</p>
    <h1 id="twerkRulesH">Twerk Contest</h1>
    <h2>Rules</h2>
    <ul>
      <li>18+ only. Contestants are women 18+ whose account gender is female and who have completed ID/age verification on the server. Everyone shown in an entry must be 18 or older.</li>
      <li>Live, solo entries only. Contestants compete by going live alone. No recorded uploads, co-hosts, guests, duos or groups, and no one else on camera.</li>
      <li>Watching and voting are open to every viewer who confirms they are 18+. No ID check is needed to watch or vote.</li>
      <li>No nudity or sexual content. Keep clothing on and keep it dance-focused.</li>
      <li>Follow the <a href="#/guidelines">PIKK community guidelines</a>. No harassment, hate or minors.</li>
      <li>See something wrong? Use Report on the entry, or contact <a href="#/support">Support</a>. Reports are reviewed by moderators.</li>
    </ul>
    <div id="twerkEntry" aria-live="polite"><p class="pikk-contest-soon" role="status">Entries &amp; voting coming soon. Live, solo entries only. Contestant entries need a PIKK account checked by the server.</p></div>
  </section>`}const Ll=()=>hv()?xu():gv();function vv(e){return e?e.can_enter?`<form id="twerkEntryForm" class="card"><h2>Go live to compete</h2>
      <p class="muted">Live, solo entries only. Just you on camera.</p>
      <label>Title <input id="twerkEntryTitle" maxlength="120" required></label>
      <div class="pikk-contest-actions"><button type="submit" class="pikk-contest-enter" id="twerkGoLive">Go live (solo)</button></div></form>`:e.gender_ok?'<p>To enter as a contestant, complete ID/age verification first.</p><a class="pikk-contest-enter" href="#/verify-age">Verify age / ID</a>':`<p class="muted">This contest is for women contestants. You can watch and vote.</p>${e.gender_set?"":'<p class="muted">Account gender not set. <a href="#/profile">Set it on your profile</a> if you are a woman who wants to enter.</p>'}`:'<p class="muted">Sign in to see whether you can enter. Watching and voting stay open.</p>'}function _r(e=document.getElementById("app")){var s;(s=e==null?void 0:e.querySelector("#twerkGateYes"))==null||s.addEventListener("click",()=>{var a,i;fv(),e.innerHTML=xu(),(i=(a=e.querySelector("h1"))==null?void 0:a.focus)==null||i.call(a),_r(e)});const t=e==null?void 0:e.querySelector("#twerkEntry");t&&Ii(()=>Promise.resolve().then(()=>jr),void 0).then(async a=>{var o;if(!a.isVerificationApiConfigured())return;let i=null;try{i=await a.verificationApi.contestEligibility("twerk")}catch(r){if((r==null?void 0:r.status)!==401)return}t.innerHTML=vv(i);const n=async r=>{var d,u;const c=(u=(d=t.querySelector("#twerkEntryTitle"))==null?void 0:d.value)==null?void 0:u.trim();if(c)try{await a.verificationApi.submitEntry("twerk",c,r),t.innerHTML='<p role="status">Entry received. It will be reviewed by moderators before it appears.</p>'}catch(m){(m==null?void 0:m.code)==="age_verification_required"?location.hash="#/verify-age":t.insertAdjacentHTML("beforeend",`<p role="alert">${String((m==null?void 0:m.message)||"Could not submit").replace(/[<>&]/g,"")}</p>`)}};(o=t.querySelector("#twerkEntryForm"))==null||o.addEventListener("submit",r=>{r.preventDefault(),n(!0)})})}const bv={BASE_URL:"/pikk-app/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BASE:"/pikk-app/",VITE_BUILD_SHA:"12a879421e4350e2ac5d51cc7528cafd57bc9baa",VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},dt=Object.freeze([{name:"Block Wars",players:"1–2",icon:"🥊",theme:"fighters",artwork:"/games/approved/01_block_wars.jpg",description:"City-based fighters, combos and special moves.",href:"#/blockwars"},{name:"PIKK Playground",players:"1–8",icon:"🎈",theme:"playground",artwork:"/games/approved/02_pikk_playground.jpg",description:"Create your character, race, jump and explore with friends."},{name:"PIKK Clash",players:"1",icon:"💎",theme:"clash",artwork:"/games/approved/03_pikk_clash.jpg",description:"Original neighborhood-themed match puzzles and venue upgrades."},{name:"PIKK Knockout",players:"1",icon:"💥",theme:"knockout",artwork:"/games/approved/04_pikk_knockout.jpg",description:"Stylized physics challenges: launch, bounce and knock targets off moving platforms."},{name:"PIKK Bowling",players:"1–4",icon:"🎳",theme:"bowling",artwork:"/games/approved/05_pikk_bowling.jpg",description:"Compete for strikes, spares and high scores."},{name:"PIKK Pickleball",players:"2–4",icon:"🏓",theme:"pickleball",artwork:"/games/approved/06_pikk_pickleball.jpg",description:"Play singles or doubles on colorful courts."},{name:"PIKK Pool",players:"1–2",icon:"🎱",theme:"pool",artwork:"/games/approved/07_pikk_pool.jpg",description:"Play 8-ball pool against friends or the computer."},{name:"PIKK Cup Pong",players:"2–4",icon:"🥤",theme:"pong",artwork:"/games/approved/08_pikk_cup_pong.jpg",description:"Aim, throw and eliminate opponents’ cups."},{name:"PIKK Poker",players:"2–8",icon:"♠️",theme:"poker",artwork:"/games/approved/09_pikk_poker.jpg",description:"Social Texas Hold’em with nonredeemable Play Chips."},{name:"PIKK Blackjack",players:"1–5",icon:"🃏",theme:"blackjack",artwork:"/games/approved/10_pikk_blackjack.jpg",description:"Try for 21 against the dealer using Play Chips."},{name:"PIKK Slots",players:"1",icon:"🎰",theme:"slots",artwork:"/games/approved/11_pikk_slots.jpg",description:"Entertainment-only reels and virtual Play Chips."},{name:"PIKK Speed",players:"2",icon:"⚡",theme:"speed",artwork:"/games/approved/12_pikk_speed.jpg",description:"Race to play your cards before your opponent."},{name:"PIKK Spades",players:"4",icon:"♠",theme:"spades",artwork:"/games/approved/13_pikk_spades.jpg",description:"Partner strategy and card battles."},{name:"PIKK Dominoes",players:"2–4",icon:"🁢",theme:"dominoes",artwork:"/games/approved/14_pikk_dominoes.jpg",description:"Match tiles and outplay opponents."},{name:"PIKK Chess",players:"2",icon:"♟",theme:"chess",artwork:"/games/approved/15_pikk_chess.jpg",description:"Challenge opponents in a classic strategy game."}]);function ja(e){return e!=null&&e.artwork?(bv&&"/pikk-app/"||"/").replace(/\/?$/,"/")+String(e.artwork).replace(/^\/+/,""):""}const di={videos:[{title:"Watch & discover",items:[{title:"Video Feed",href:"#/videos",detail:"Watch and discover videos",icon:"▶"},{title:"Shorts & Reels",href:"#/shorts",detail:"Browse short-form clips",icon:"▣"},{title:"24/7 Viral Live",href:"#/viral-live",detail:"Rotating viral clips · preview",icon:"◉"},{title:"Live Rooms",href:"#/live",detail:"Live room directory · TEST MODE",icon:"●"},{title:"Spotlight",href:"#/spotlight",detail:"Featured creators · preview",icon:"✦"}]},{title:"Watch together",items:[{title:"PIKK Watch Parties",detail:"Planned · authorized shared viewing",icon:"explore"},{title:"Premieres",detail:"Video premieres · Coming Soon",icon:"▶"}]}],connect:[{title:"Start here",items:[{title:"Connect",href:"#/connect",detail:"Discover people and communities",icon:"♧"},{title:"PIKK Directory",href:"#/directory",detail:"All sections and planned features",icon:"▤"}]},{title:"People & communication",items:[{title:"Messages",href:"#/messages",detail:"Open your messages",icon:"✉"},{title:"Random Chat",href:"#/connect#connect-random-chat",detail:"Preview only · real matching unavailable",icon:"◉"},{title:"Party Line",href:"#/party-line",detail:"State room directory · voice/video connection pending",icon:"☎"},{title:"Group Video Rooms",href:"#/multiguest",detail:"Existing multi-guest room preview",icon:"live"},{title:"City Connect",detail:"City-based rooms · Coming Soon",icon:"⌂"},{title:"PIKK Crew",href:"#/crew",detail:"Private story list · TEST MODE",icon:"◎"},{title:"Favorites",href:"#/favorites",detail:"People who rank first · TEST MODE",icon:"★"},{title:"Fan Clubs",href:"#/fanclubs",detail:"Creator fan clubs · TEST MODE",icon:"♛"},{title:"PIKK Friendship Match",detail:"Planned · non-dating friendship matching",icon:"explore"}]},{title:"Communities & conversations",items:[{title:"Girl Talk",href:"#/girl-talk",detail:"Protected adult women’s directory",icon:"♡"},{title:"Men’s Room",href:"#/mens-room",detail:"Protected adult men’s directory",icon:"♧"},{title:"PIKK Talk",href:"#/talk",detail:"Short text posts and community news discussions",icon:"explore"},{title:"Posts",href:"#/posts",detail:"General text and media posts",icon:"explore"},{title:"PIKK Communities",href:"#/communities",detail:"Topic discussions, polls, votes and replies · TEST MODE",icon:"#"},{title:"PIKK Lounge",href:"#/community",detail:"Community area · preview",icon:"chat"},{title:"Topic Discussions",href:"#/topics",detail:"Browse all available discussions",icon:"explore"},{title:"My Interests",href:"#/interests",detail:"Private preferences",icon:"explore"},{title:"PIKK Saved Posts",href:"#/topics?feed=saved",detail:"Private saved posts",icon:"explore"},{title:"PIKK Polls",href:"#/polls",detail:"Persistent polls · TEST MODE",icon:"explore"},{title:"PIKK Memories",detail:"Planned · saved memories",icon:"explore"}]},{title:"News, sports & culture",items:[{title:"PIKK News 24/7",href:"#/talk?topic=news",detail:"Community news discussions · verified live news planned",icon:"explore"},{title:"AI & Technology",href:"#/ai-hub",detail:"Coding, tools, prompts and AI discussions",icon:"explore"},{title:"PIKK Sports Central",href:"#/topics?topic=sports",detail:"Sports discussion · scores and fixtures planned",icon:"explore"},{title:"PIKK Events",href:"#/topics?topic=events",detail:"Community event discussions · tickets planned",icon:"explore"},{title:"World History",href:"#/topics?topic=history",detail:"Global history and notable people",icon:"explore"},{title:"Food & Recipes",href:"#/topics?topic=cooking",detail:"Cooking discussions · recipe library planned",icon:"explore"},{title:"Anime",href:"#/topics?topic=anime",detail:"Anime, manga and cosplay",icon:"explore"},{title:"Comics",href:"#/topics?topic=comics",detail:"Comic fan discussions",icon:"explore"}]},{title:"Hobbies & lifestyles",items:[{title:"Car Culture",href:"#/topics?topic=cars",detail:"Cars, builds and restoration",icon:"explore"},{title:"Skateboarding",href:"#/topics?topic=skateboarding",detail:"Skater discussions",icon:"explore"},{title:"BMX",href:"#/topics?topic=bmx",detail:"BMX discussions",icon:"explore"},{title:"Dirt Bikes",href:"#/topics?topic=dirt-bikes",detail:"Dirt biking discussions",icon:"explore"},{title:"ATVs",href:"#/topics?topic=atvs",detail:"ATV discussions",icon:"explore"},{title:"Motorcycles",href:"#/topics?topic=motorcycles",detail:"Motorcycle discussions",icon:"explore"},{title:"Western Lifestyle",href:"#/topics?topic=western-lifestyle",detail:"Rodeo, ranching and country living",icon:"explore"}]},{title:"Money, learning & opportunities",items:[{title:"Money Watch",href:"#/money-watch",detail:"Financial discussion directory",icon:"$"},{title:"Business Connect",href:"#/topics?topic=business",detail:"Business discussions",icon:"explore"},{title:"Financial Literacy",href:"#/topics?topic=financial-literacy",detail:"Community financial education discussion · structured lessons planned",icon:"explore"},{title:"PIKK Education",href:"#/topics?topic=education",detail:"Education discussions · courses planned",icon:"explore"},{title:"PIKK Opportunities",href:"#/topics?topic=opportunities",detail:"Community job, grant and freelance leads · applications planned",icon:"explore"}]}],dating:[{title:"Dating & matches",items:[{title:"Discover Dating",href:"#/dating",detail:"Explore dating features · TEST MODE",icon:"♡"},{title:"Matches",detail:"Mutual matches · Coming Soon",icon:"♥"},{title:"Liked You",detail:"Who liked you · Coming Soon",icon:"♡"}]},{title:"Safety & verification",items:[{title:"Age & ID Verification",detail:"Verification settings · provider availability varies",icon:"✓",href:"#/verify-age"},{title:"Safety Guidelines",href:"#/guidelines",detail:"Review community safety rules",icon:"◇"},{title:"Report & Block",href:"#/shield",detail:"PIKK Shield safety tools · TEST MODE",icon:"⚑"}]}],shop:[{title:"Shop & marketplace",items:[{title:"PIKK Shop",href:"#/shop",detail:"Browse available products",icon:"▤"},{title:"Marketplace",href:"#/marketplace",detail:"Community listings · TEST MODE",icon:"◇"},{title:"Foreign X-Change",href:"#/merch",detail:"Official merchandise",icon:"✦"},{title:"Profile Shop",href:"#/profile-shop",detail:"Creator storefront · preview",icon:"▦"},{title:"PIKK Inspiration",detail:"Planned · inspiration boards",icon:"explore"},{title:"PIKK Reviews",href:"#/topics?topic=reviews",detail:"Community product, music, food and game reviews · dedicated ratings planned",icon:"explore"},{title:"Beauty Booking",detail:"Planned · appointments",icon:"explore"}]},{title:"Purchases & payments",items:[{title:"Wallet",href:"#/wallet",detail:"Balance & activity · TEST MODE",icon:"◎"},{title:"Payments",href:"#/payments",detail:"Payments hub · TEST MODE",icon:"merch"},{title:"Donate",href:"#/donate",detail:"PIKK goal · TEST MODE",icon:"heart"},{title:"Orders & Shipping",detail:"Order tracking · Coming Soon",icon:"⛟"},{title:"Refunds",detail:"Returns & disputes · Coming Soon",icon:"↺"}]}]},yv=dt.map(e=>({title:e.name,...e.href?{href:e.href}:{},detail:e.href?"Fighting game · development preview":e.description+" · planned",icon:"game"})),Lo=Object.freeze({videos:di.videos,connect:di.connect,dating:di.dating,games:[{title:"PIKK Arcade & games",items:[{title:"PIKK Arcade",href:"#/games",detail:"View the full game collection · preview",icon:"game"},...yv]},{title:"Battles, challenges & rewards",items:[{title:"Roast Arena",href:"#/roast-arena",detail:"Roast battles · preview",icon:"🔥"},{title:"PIKK Battles",href:"#/battles",detail:"Streamer vs streamer · audience votes decide · TEST MODE",icon:"⚔"},{title:"Missions & PIKK Challenges",href:"#/missions",detail:"Daily missions · TEST MODE",icon:"★"},{title:"Loyalty Rewards",href:"#/loyalty",detail:"Play Chips & rewards · no cash value",icon:"◆"}]},{title:"Gaming fan communities (discussions, not external games)",items:[{title:"Gaming Community",href:"#/topics?topic=gaming",detail:"Gaming discussions by genre",icon:"explore"},{title:"Pokémon Fans",href:"#/topics?topic=pokemon",detail:"Collecting and game discussions",icon:"explore"}]}],shop:di.shop}),Dr=Object.freeze(Object.fromEntries(Object.entries(Lo).map(([e,t])=>[e,t.flatMap(s=>s.items)]))),kv=Object.freeze({"Video Feed":"videos","Shorts & Reels":"videos",Posts:"posts","Upload Video":"videos",Connect:"profile","PIKK Communities":"chat",Communities:"chat",Messages:"msg","Random Chat":"camera",Multistream:"live","Discover Dating":"heart","My Profile":"profile","Safety Guidelines":"heart","PIKK Arcade":"game","PIKK Speed":"game","PIKK Blackjack":"game","PIKK Slots":"game","PIKK Poker":"game","PIKK Spades":"game","PIKK Dominoes":"game","PIKK Chess":"game","PIKK Clash":"game","PIKK Knockout":"game","PIKK Playground":"game","PIKK Bowling":"game","PIKK Pickleball":"game","PIKK Pool":"game","PIKK Cup Pong":"game","Block Wars":"game","24/7 Viral Live":"live",Spotlight:"videos",Clippers:"videos",Stories:"camera",Premieres:"videos",Explore:"explore","Live Rooms":"live","Fan Clubs":"heart","Party Line":"chat",Notifications:"msg","City Connect":"explore",Events:"explore",Matches:"heart","Liked You":"heart","Age & ID Verification":"profile","Report & Block":"heart","Roast Arena":"game","PIKK Battles":"live",Missions:"game","Loyalty Rewards":"game","Profile Shop":"merch",Wallet:"merch","Sell on PIKK":"merch","Orders & Shipping":"merch",Refunds:"merch","PIKK Shop":"merch",Marketplace:"merch","Foreign X-Change":"merch","Creator Pricing":"posts"}),Cu={videos:"pikkVideosMenu",connect:"pikkConnectMenu",dating:"pikkDatingMenu",games:"pikkGamesMenu",shop:"pikkShopMenu"};function ns(e=!1){for(const[t,s]of Object.entries(Cu)){const a=document.getElementById(s);if(!a||a.hidden)continue;a.hidden=!0;const i=document.querySelector(`#tabbar a[href="#/${t}"]`);i==null||i.setAttribute("aria-expanded","false"),e&&(i==null||i.focus())}}function wv(e,t){var r,c,d;if(!Object.hasOwn(Dr,e))return;const s=Cu[e];let a=document.getElementById(s);a||(a=document.createElement("div"),a.id=s,a.className="pikk-create-overlay",a.hidden=!0,a.innerHTML=`<div class="pikk-create-sheet" role="dialog" aria-modal="true" aria-labelledby="${s}Title">
      <div class="pikk-create-head"><strong id="${s}Title">${e[0].toUpperCase()+e.slice(1)} on PIKK</strong><button type="button" class="btn ghost" data-section-close aria-label="Close ${e} menu">✕</button></div>
      ${Lo[e].map(u=>`<section class="pikk-create-menu-group" aria-label="${l(u.title)}"><h3>${l(u.title)}</h3><div class="pikk-create-options pikk-create-grid">${u.items.map(m=>{const p=`<span class="pikk-menu-icon" aria-hidden="true">${Ks[kv[m.title]||m.icon||"explore"]||Ks.explore}</span><strong class="pikk-menu-title">${l(m.title)}</strong><small>${l(m.detail)}</small>`;return m.href?`<a class="pikk-create-tile" href="${l(m.href)}">${p}</a>`:`<div class="pikk-create-tile pikk-menu-planned" aria-disabled="true">${p}</div>`}).join("")}</div></section>`).join("")}
      <button type="button" class="pikk-menu-cancel" data-section-close>Cancel</button>
      <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · Production features are not enabled until secure services are available.</p>
    </div>`,document.body.appendChild(a),a.addEventListener("click",u=>{u.target===a||u.target.closest("[data-section-close]")?ns(!0):u.target.closest(".pikk-create-options a")&&ns()}),document.addEventListener("keydown",u=>{if(a.hidden)return;if(u.key==="Escape"){u.preventDefault(),ns(!0);return}if(u.key!=="Tab")return;const m=[...a.querySelectorAll("button:not([disabled]), a[href]")],p=m[0],f=m[m.length-1];if(!p){u.preventDefault();return}a.contains(document.activeElement)?u.shiftKey&&document.activeElement===p?(u.preventDefault(),f.focus()):!u.shiftKey&&document.activeElement===f&&(u.preventDefault(),p.focus()):(u.preventDefault(),(u.shiftKey?f:p).focus())}),window.addEventListener("hashchange",()=>ns()));const i=a.hidden;ns();const n=document.getElementById("pikkMusicMenu");n&&!n.hidden&&(n.hidden=!0,(r=document.querySelector('#tabbar a[href="#/music"]'))==null||r.setAttribute("aria-expanded","false"));const o=document.getElementById("pikkCreateMenu");o&&!o.hidden&&(o.hidden=!0,(c=document.querySelector('#tabbar a[href="#/create"]'))==null||c.setAttribute("aria-expanded","false")),a.hidden=!i,t==null||t.setAttribute("aria-expanded",String(i)),i?(d=a.querySelector("[data-section-close]"))==null||d.focus():t==null||t.focus()}const _o=Object.freeze([{title:"Create on PIKK",items:[{title:"Post Photos",href:"#/posts?type=picture",detail:"Add photos · TEST MODE",icon:"camera"},{title:"Story",href:"#/story",detail:"Everyone or Crew · TEST MODE",icon:"camera"},{title:"Shorts / Reels",href:"#/posts?type=short",detail:"Short video · TEST MODE",icon:"videos"},{title:"Upload Video",href:"#/posts?type=video",detail:"Long video · TEST MODE",icon:"videos"},{title:"Create Post",href:"#/posts?type=text",detail:"Text / poll / link · TEST MODE",icon:"posts"},{title:"Go Live",href:"#/live?go=1",detail:"Start a stream · TEST MODE",icon:"live"},{title:"Upload Music",href:"#/music?view=upload",detail:"Beat / song · planned",icon:"music"},{title:"Sell Something",href:"#/marketplace",detail:"List a product · TEST MODE",icon:"merch"},{title:"Paid Content",href:"#/pricing",detail:"Premium creator content · planned",icon:"merch"}]},{title:"Community creation",items:[{title:"Community Post",detail:"Community-specific publishing · Planned",icon:"chat"},{title:"Create Poll",href:"#/polls",detail:"Create a persistent poll · activation pending",icon:"posts"},{title:"Create Community",detail:"Community creation · Planned",icon:"chat"},{title:"Create Chatroom",detail:"Room creation · Planned",icon:"msg"},{title:"Create Event",detail:"Events · Planned",icon:"explore"}]},{title:"Music & video production",items:[{title:"Camera Studio",href:"#/camera-studio",detail:"Local camera preview and original effects",icon:"camera"},{title:"Upload Song",detail:"Song publishing · Planned",icon:"music"},{title:"Upload Album",detail:"Album publishing · Planned",icon:"music"},{title:"Upload EP",detail:"EP publishing · Planned",icon:"music"},{title:"Upload Beats",detail:"Beat publishing · Planned",icon:"music"},{title:"Create Playlist",detail:"Playlist creation · Planned",icon:"music"},{title:"Add to Vault",detail:"Vault publishing · Planned",icon:"music"},{title:"Clippers",href:"#/clippers",detail:"Clip creators · TEST MODE",icon:"videos"}]},{title:"Broadcast & sell",items:[{title:"Schedule Live",detail:"Live scheduling · Planned",icon:"live"},{title:"PIKK Broadcast",href:"#/restream",detail:"Connect streaming platforms · TEST MODE; no live relay",icon:"live"},{title:"Seller Store",detail:"Store creation · Planned",icon:"merch"},{title:"Exclusive Content",detail:"Exclusive publishing · Planned",icon:"heart"},{title:"Creator Pricing",href:"#/pricing?focus=sell",detail:"Seller rules & apply · TEST MODE",icon:"merch"}]},{title:"Creator tools & growth",items:[{title:"PIKK Creator Studio",detail:"Planned · production creator tools",icon:"explore"},{title:"PIKK Talent Connect",href:"#/topics?topic=talent",detail:"Talent and collaboration discussions · portfolios and hiring planned",icon:"explore"},{title:"Creator Dashboard",detail:"Dedicated creator dashboard · Planned",icon:"profile"},{title:"Manage Content",detail:"Creator content management · Planned",icon:"posts"},{title:"Drafts",detail:"Draft management · Planned",icon:"posts"},{href:"#/earnings",detail:"Creator earnings · TEST MODE",icon:"merch",title:"Artist Earnings"},{title:"Share & Earn",href:"#/share",detail:"Invite and share · TEST MODE",icon:"profile"},{title:"Refer & Earn",href:"#/refer",detail:"Referral program · TEST MODE",icon:"profile"},{title:"Artist Protection",href:"#/shield",detail:"PIKK Shield local rights drafts · TEST MODE",icon:"music"},{title:"AI Support",detail:"Support assistant · Planned",icon:"chat"}]}]);Object.freeze(_o.flatMap(e=>e.items));const Do=Object.freeze([{title:"Listen & discover",items:[{label:"Songs",href:"#/music?view=songs",detail:"Released singles and trending selections",icon:"♫"},{label:"Albums",href:"#/music?view=albums",detail:"Browse released albums",icon:"▣"},{label:"Playlists",href:"#/music?view=playlists",detail:"Verified YouTube playlists",icon:"▤"},{label:"Music Vault",href:"#/vault",detail:"Vault · preview",icon:"◈"}]},{title:"Artists & music culture",items:[{label:"Beats",href:"#/music?view=beats",detail:"Beat marketplace not yet available",icon:"◉"},{label:"AI Artists",href:"#/ai-artists",detail:"AI artist area · labelled AI",icon:"✦"},{label:"Open Mic",href:"#/openmic",detail:"Open mic sessions · TEST MODE",icon:"🎤"},{label:"PIKK Podcasts",href:"#/topics?topic=podcasts",detail:"Podcast discussions · channel publishing planned",icon:"music"}]}]);Object.freeze(Do.flatMap(e=>e.items));const Sv=Object.freeze({Songs:"music",Albums:"music",Beats:"music",Playlists:"videos","Upload Music":"music"});function ya(e=!1){const t=document.getElementById("pikkMusicMenu");if(!t||t.hidden)return;t.hidden=!0;const s=document.querySelector('#tabbar a[href="#/music"]');s==null||s.setAttribute("aria-expanded","false"),e&&(s==null||s.focus())}function $v(){let e=document.getElementById("pikkMusicMenu");return e||(e=document.createElement("div"),e.id="pikkMusicMenu",e.className="pikk-create-overlay",e.hidden=!0,e.innerHTML=`<div class="pikk-create-sheet" role="dialog" aria-modal="true" aria-labelledby="pikkMusicMenuTitle">
    <div class="pikk-create-head"><strong id="pikkMusicMenuTitle">Music on PIKK</strong><button type="button" class="btn ghost" data-music-close aria-label="Close music menu">✕</button></div>
    ${Do.map(t=>`<section class="pikk-create-menu-group" aria-label="${t.title}"><h3>${t.title}</h3><div class="pikk-create-options pikk-create-grid">${t.items.map(s=>`<a class="pikk-create-tile" href="${s.href}"><span class="pikk-menu-icon" aria-hidden="true">${Ks[Sv[s.label]||"music"]}</span><strong class="pikk-menu-title">${s.label}</strong><small>${s.detail}</small></a>`).join("")}</div></section>`).join("")}
    <button type="button" class="pikk-menu-cancel" data-music-close>Cancel</button>
    <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · Beat selling is not available yet · Upload Music is in Create</p>
  </div>`,document.body.appendChild(e),window.addEventListener("hashchange",()=>ya()),e.addEventListener("click",t=>{t.target===e||t.target.closest("[data-music-close]")?ya(!0):t.target.closest(".pikk-create-options a")&&ya()}),document.addEventListener("keydown",t=>{if(e.hidden||(t.key==="Escape"&&(t.preventDefault(),ya(!0)),t.key!=="Tab"))return;const s=[...e.querySelectorAll("a[href], button:not([disabled])")],a=s[0],i=s[s.length-1];if(!a){t.preventDefault();return}e.contains(document.activeElement)?t.shiftKey&&document.activeElement===a?(t.preventDefault(),i.focus()):!t.shiftKey&&document.activeElement===i&&(t.preventDefault(),a.focus()):(t.preventDefault(),(t.shiftKey?i:a).focus())}),e)}function Ev(e){var i,n;const t=$v(),s=t.hidden,a=document.getElementById("pikkCreateMenu");s&&a&&!a.hidden&&(a.hidden=!0,(i=document.querySelector('#tabbar a[href="#/create"]'))==null||i.setAttribute("aria-expanded","false")),t.hidden=!s,e==null||e.setAttribute("aria-expanded",String(s)),s?(n=t.querySelector("[data-music-close]"))==null||n.focus():e==null||e.focus()}const Mi=Object.freeze([{tier:"spotlight",name:"Premium Spotlight",slots:1,day:199,week:999},{tier:"featured",name:"Featured Box",slots:2,day:99,week:499},{tier:"promo",name:"Promo Box",slots:3,day:49,week:249}]),Ie=e=>Object.freeze(e),Yi=Object.freeze([{id:"featured",title:"Featured placements",link:"#/videos",items:Mi.map(e=>Ie({name:e.name,day:e.day,week:e.week,slots:e.slots}))},{id:"player",title:"Music Player placement",link:"#/home",items:[Ie({name:"Top PIKK Music Player on Home (Trending / Promoted slot)",day:149,week:699,slots:20})]},{id:"storyrail",title:"Story rail placement",link:"#/home",items:[Ie({name:"Home story rail (Trending / Promoted slot)",day:49,week:229,slots:20})]},{id:"music",title:"Music",link:"#/music",items:[Ie({name:"Trending Music boost (tracks, albums)",day:29,week:129})]},{id:"videos",title:"Videos and Clips",link:"#/videos",items:[Ie({name:"Video / Clip boost",day:19,week:89})]},{id:"live",title:"Live",link:"#/live",items:[Ie({name:"Live stream boost (pre-live + during the live)",perStream:25})]},{id:"shop",title:"Shop",link:"#/shop",items:[Ie({name:"Shop product boost",day:15,week:69}),Ie({name:"Store spotlight",week:59})]},{id:"posts",title:"Posts and Stories",link:"#/posts",items:[Ie({name:"Post / Story boost",day:9,week:39})]},{id:"profiles",title:"Profiles",link:"#/profile",items:[Ie({name:"Profile / Creator boost",day:19,week:89})]},{id:"events",title:"Events",link:"#/openmic",items:[Ie({name:"Event / Open Mic listing",perEvent:25})]},{id:"battles",title:"Battles and Roast",link:"#/giftbattles",items:[Ie({name:"Battles / Roast Arena matchup feature",perMatch:35})]},{id:"communities",title:"Communities",link:"#/communities",items:[Ie({name:"Community spotlight",week:29})]},{id:"dating",title:"Dating boost",link:"#/dating",gate:"18+ only · requires age & ID verification and safety review before launch",items:[Ie({name:"Dating profile boost",hour:4.99,day:14.99})]}]),$s=e=>"$"+(Number.isInteger(e)?e:e.toFixed(2));function xv(e){return[e.hour!=null&&`${$s(e.hour)} / hour`,e.day!=null&&`${$s(e.day)} / 24h`,e.week!=null&&`${$s(e.week)} / 7 days`,e.perStream!=null&&`${$s(e.perStream)} per stream`,e.perEvent!=null&&`${$s(e.perEvent)} per event`,e.perMatch!=null&&`${$s(e.perMatch)} per match`].filter(Boolean)}const Au=Object.freeze({player:20,storyrail:20,spotlight:1,featured:2,promo:3}),Cv=Object.freeze({player:0,storyrail:0,spotlight:0,featured:0,promo:0});function Av(e,t){const s=Math.max(0,e|0),a=Math.min(s,Math.max(0,t|0)),i=s-a;return{cap:s,booked:a,left:i,soldOut:i===0,label:i===0?"Sold out":`${i} of ${s} slots left`}}const Tv=e=>`#/promote?s=${e}`;function Pv(e={}){return e.promoted&&e.house?"Promoted · House demo":e.trending===!0?"Trending":"House pick"}const Iv=e=>({title:e.title||e.label,href:e.href||"",detail:e.detail||""});function Dn(e){return(e==="music"?Do:e==="create"?_o:Lo[e]||[]).map(s=>({title:s.title,items:s.items.map(Iv)}))}function Mv(e){return Dn(e).flatMap(t=>t.items.map(s=>({...s,group:t.title})))}const Tu=fn.map(e=>e.href.replace("#/","")),Lv=Object.freeze({id:"promote",label:"Promote",links:Yi.map(e=>({href:Tv(e.id),label:e.title}))}),Oo=Object.freeze([{id:"account",label:"Account & Settings",links:[{href:"#/profile",label:"Profile / Sign in"},{href:"#/signup",label:"Signup / Creator Apps"},{href:"#/notifications",label:"Notifications"},{label:"Settings",href:"#/settings"},{label:"PIKK Translation",detail:"Planned · translation"},{href:"#/support",label:"Support · Help & tickets"}]},{id:"owner",label:"Owner & App Progress",links:[{href:"#/admin",label:"Admin"},{href:"#/phases",label:"Development Phases"},{href:"#/launch",label:"Launch Readiness"}]}]);function _v(){const e=Tu.map(t=>{const s=fn.find(a=>a.href==="#/"+t);return{id:t,label:s.label,links:Mv(t).map(a=>({href:a.href,label:a.title,soon:!a.href,detail:a.detail,group:a.group}))}});return[{id:"home",label:"Home",href:"#/home"},...e,Lv,{id:"directory",label:"PIKK Directory · All Sections",href:"#/directory"},{id:"explore",label:"Explore / Search",href:"#/explore"},...Oo,{id:"updates",label:"What's New · App Updates",href:"#/updates"}]}const Dv=3,Ov=3e4,Pu="pikk.playCounts.v1";let Iu={};const Mu=()=>{try{return globalThis.localStorage||null}catch{return null}};function Lu(){const e=Mu();try{return JSON.parse((e?e.getItem(Pu):Iu.v)||"{}")}catch{return{}}}function qv(e){const t=JSON.stringify(e),s=Mu();s?s.setItem(Pu,t):Iu.v=t}const _l=new Map;function qo(e,{kind:t="audio",seconds:s=0,opened:a=!1,source:i="organic",now:n=Date.now()}={}){var u;const o=String(e||"").trim();if(!o||(t==="story"?!a:!(Number(s)>=Dv)))return!1;const r=_l.get(o);if(r!=null&&n-r<Ov)return!1;_l.set(o,n);const c=Lu(),d=c[o]||{total:0,promote:0};d.total+=1,i==="promote"&&(d.promote+=1),c[o]=d,qv(c);try{(u=globalThis.dispatchEvent)==null||u.call(globalThis,new CustomEvent("pikk:playcount",{detail:{id:o,count:d.total}}))}catch{}return!0}function _u(e){var t;return((t=Lu()[String(e||"").trim()])==null?void 0:t.total)||0}function Du(e,t="audio"){return`${e} ${t==="audio"?e===1?"play":"plays":e===1?"view":"views"} · this device`}function Ou(e=globalThis.document){var s,a;if(!(e!=null&&e.querySelectorAll))return;const t=i=>(String(i).match(/ytimg\.com\/vi(?:_webp)?\/([\w-]{6,})\//)||[])[1];for(const i of e.querySelectorAll('[data-yt], [data-video-id], img[src*="ytimg.com/vi"]')){const n=((s=i.dataset)==null?void 0:s.yt)||((a=i.dataset)==null?void 0:a.videoId)||t(i.getAttribute("src"));if(!n)continue;const o=i.tagName==="IMG"?i.parentElement:i;if(!o)continue;let r=o.querySelector(":scope > .pikk-play-count");const c=_u(n);if(!c){r==null||r.remove();continue}r||(r=e.createElement?e.createElement("small"):globalThis.document.createElement("small"),r.className="pikk-play-count",o.appendChild(r)),r.dataset.playCountFor=n,r.textContent=Du(c,"video")}}const Dl="https://www.youtube.com/iframe_api";let ee=[],ce=0,K=null,ui=!1,Ve=!1,et=!1;const ie=new Set;let Ol=!1,ql=null;const Rl=new Map;function wt(e){if(!e)return"";try{const t=new URL(e);if(t.hostname.includes("youtu.be"))return t.pathname.slice(1).split("/")[0]||"";const s=t.searchParams.get("v");if(s)return s;const a=t.pathname.match(/\/embed\/([^/?]+)/);if(a)return a[1]==="videoseries"?"":a[1]}catch{}return""}function Kl(e){if(!e)return"";try{return new URL(e).searchParams.get("list")||""}catch{return""}}function Os(e){return e?`https://i.ytimg.com/vi/${e}/hqdefault.jpg`:""}function Rv(){var n,o;const e=[],t=new Set,s=new Set,a=r=>{if(r.playlistId){if(s.has(r.playlistId))return;s.add(r.playlistId)}else if(r.youtubeId){if(t.has(r.youtubeId))return;t.add(r.youtubeId)}else return;e.push(r)};for(const r of lt){const c=((n=r.links)==null?void 0:n.youtube)||"",d=wt(c)||wt(((o=r.links)==null?void 0:o.youtubeMusic)||"");d&&a({id:r.id,title:r.title,artist:r.artist||"DatBoiSkeet",cover:r.cover||Os(d),youtubeId:d,youtube:c||`https://www.youtube.com/watch?v=${d}`,embed:`https://www.youtube.com/embed/${d}`,links:{...r.links||{},youtube:c||`https://www.youtube.com/watch?v=${d}`},kind:"track"})}for(const r of to){const c=Kl(r.youtube)||Kl(r.embed);c&&a({id:r.id,title:r.title,artist:"DatBoiSkeet",cover:Os("DTe4OiX2otg")||"/brand/pikk-logo-square.png",playlistId:c,youtube:r.youtube,embed:r.embed||`https://www.youtube.com/embed/videoseries?list=${c}`,links:{youtube:r.youtube,youtubeMusic:Ee.youtubeMusic,spotify:Ee.spotify,apple:Ee.apple},kind:"mix"})}const i=new Set(["Music Videos"]);for(const r of ge){if(!i.has(r.category||"Music Videos")||!r.featured&&!["dirty-money","93","no-love","bouquet","where-im-from","go-2-work"].includes(r.id)&&!r.featured)continue;const c=wt(r.youtube)||wt(r.embed);if(!c||t.has(c))continue;const d=lt.find(u=>{var m;return wt(((m=u.links)==null?void 0:m.youtube)||"")===c});a({id:r.id,title:r.title,artist:r.artist||"DatBoiSkeet",cover:(d==null?void 0:d.cover)||Os(c),youtubeId:c,youtube:r.youtube,embed:r.embed||`https://www.youtube.com/embed/${c}`,links:{youtube:r.youtube,youtubeMusic:`https://music.youtube.com/watch?v=${c}`,...(d==null?void 0:d.links)||{}},kind:"mv"})}return ee=e,ce>=ee.length&&(ce=0),ee}function vt(e){return String(e||"").toLowerCase().replace(/\(.*?\)/g,"").replace(/[^a-z0-9]+/g," ").trim()}function qu(){var a,i;const e=fu();if(!e)return{item:null,meta:null,playable:!1};const t=vt(e.title),s=ee.find(n=>vt(n.title)===t||vt(n.title).includes(t)||t.includes(vt(n.title)));if(s&&(s.youtubeId||s.playlistId))return{item:{...s},meta:e,playable:!0};for(const n of lt){if(vt(n.title)!==t&&!vt(n.title).startsWith(t)&&!t.startsWith(vt(n.title)))continue;const o=((a=n.links)==null?void 0:a.youtube)||"",r=wt(o)||wt(((i=n.links)==null?void 0:i.youtubeMusic)||"");return r?{item:{id:n.id,title:n.title,artist:n.artist||"DatBoiSkeet",cover:n.cover||Os(r),youtubeId:r,youtube:o||`https://www.youtube.com/watch?v=${r}`,embed:`https://www.youtube.com/embed/${r}`,links:{...n.links||{},youtube:o||`https://www.youtube.com/watch?v=${r}`},kind:"track"},meta:e,playable:!0}:{item:{id:n.id,title:n.title,artist:n.artist||"DatBoiSkeet",cover:n.cover||e.cover||"",youtube:o||Ee.youtube,embed:"",links:{...n.links||{}},kind:"track"},meta:e,playable:!1}}for(const n of ge){if(vt(n.title)!==t&&!vt(n.title).includes(t))continue;const o=wt(n.youtube)||wt(n.embed);if(o)return{item:{id:n.id,title:n.title,artist:n.artist||"DatBoiSkeet",cover:Os(o),youtubeId:o,youtube:n.youtube,embed:n.embed||`https://www.youtube.com/embed/${o}`,links:{youtube:n.youtube,youtubeMusic:`https://music.youtube.com/watch?v=${o}`},kind:"mv"},meta:e,playable:!0}}return{item:{id:e.id||"most-played",title:e.title||"Most played",artist:e.artist||"DatBoiSkeet",cover:e.cover||"",youtube:"",embed:"",links:{spotify:Ee.spotify,apple:Ee.apple,youtubeMusic:Ee.youtubeMusic,youtube:Ee.youtube},kind:"track"},meta:e,playable:!1}}function Ru(){const e=document.getElementById("spPlayNextMost"),t=document.getElementById("spPlayNextSub"),{meta:s,playable:a}=qu();if(e){if(!s){e.hidden=!0;return}if(e.hidden=!1,e.dataset.playable=a?"1":"0",e.dataset.demo=s.demo?"1":"0",e.title=a?`Most played today · ${s.title} → Play next`:`Most played today · ${s.title} (Coming Soon / open platform)`,e.setAttribute("aria-label",`Play next — ${s.title}`),t){const i=s.demo?"DEMO · ":"";t.textContent=`${i}Most played today · ${s.title}`}}}function Nl(e){if(!e)return-1;if(!ee.length)return ee.push(e),ce=0,0;let t=ee.findIndex(a=>e.youtubeId&&a.youtubeId===e.youtubeId||e.playlistId&&a.playlistId===e.playlistId||a.id===e.id);if(t===ce)return ce;if(t>=0){const[a]=ee.splice(t,1);t<ce&&(ce-=1),e=a}const s=Math.min(ce+1,ee.length);return ee.splice(s,0,e),s}function Kv(){var n,o,r,c;const{item:e,meta:t,playable:s}=qu();if(!t||!e){g("No most-played track yet");return}if(!s){const d=document.getElementById("spOpen"),u=((n=e.links)==null?void 0:n.apple)||((o=e.links)==null?void 0:o.youtubeMusic)||((r=e.links)==null?void 0:r.spotify)||((c=e.links)==null?void 0:c.youtube)||Ee.apple;d&&u&&(d.href=u),g(t.demo||t.status==="Coming Soon"?`${t.title} · Coming Soon — no in-app master. Open Music / Stream Everywhere when it drops.`:`${t.title} — open official platform (not in-app audio)`),Ru();return}if(Ua()||!!et&&Ve&&ie.size===0||ie.size>0){const d=Nl(e);g(d===ce?`Already playing · ${e.title}`:`Queued next · ${e.title}`),be();return}let i=ee.findIndex(d=>e.youtubeId&&d.youtubeId===e.youtubeId||e.playlistId&&d.playlistId===e.playlistId||d.id===e.id);i<0&&(i=Nl(e)),Uu(i),g(`Playing · ${e.title}`)}const ra=[];function Ku(){var e;return(e=window.YT)!=null&&e.Player?Promise.resolve(window.YT):new Promise(t=>{var a;if(ra.push(t),ui)return;ui=!0;const s=window.onYouTubeIframeAPIReady;if(window.onYouTubeIframeAPIReady=()=>{ui=!1;try{s==null||s()}catch{}const i=window.YT;for(;ra.length;)try{ra.shift()(i)}catch{}Fs()},document.querySelector(`script[src="${Dl}"]`)){if((a=window.YT)!=null&&a.Player){ui=!1;const i=window.YT;for(;ra.length;)try{ra.shift()(i)}catch{}Fs()}}else{const i=document.createElement("script");i.src=Dl,i.async=!0,document.head.appendChild(i)}})}function Nu(){Ku().then(()=>Fs()).catch(()=>{})}function Fs(){var n;if(!(document.getElementById("dbsStickyFrame")||document.getElementById("dbsYtHost"))||!((n=window.YT)!=null&&n.Player)||K)return;const t=ee[ce],s={autoplay:0,controls:0,rel:0,modestbranding:1,playsinline:1,enablejsapi:1,origin:location.origin},a={height:"1",width:"1",playerVars:s,events:{onReady:()=>{be()},onStateChange:o=>{var r;if(clearTimeout(ql),o.data===1){if(ie.size>0||!et){try{(r=K==null?void 0:K.pauseVideo)==null||r.call(K)}catch{}be();return}const c=ee[ce];ql=setTimeout(()=>{ee[ce]===c&&Ua()&&(qo((c==null?void 0:c.youtubeId)||(c==null?void 0:c.title),{kind:"audio",seconds:3,source:c!=null&&c.promoted?"promote":"organic"}),be())},3e3)}o.data===0&&Fu({auto:!0}),be()},onError:()=>{g("YouTube embed error — Open on YouTube"),be()}}};t!=null&&t.playlistId?a.playerVars={...s,listType:"playlist",list:t.playlistId}:t!=null&&t.youtubeId?a.videoId=t.youtubeId:a.videoId="DTe4OiX2otg";const i=document.getElementById("dbsStickyFrame")?"dbsStickyFrame":"dbsYtHost";K=new window.YT.Player(i,a)}function Fa({autoplay:e}={autoplay:!1}){const t=ee[ce];if(!t||!(K!=null&&K.cueVideoById)){Fs();return}try{t.playlistId?(typeof K.loadPlaylist=="function"?K.loadPlaylist({list:t.playlistId,listType:"playlist",index:0}):typeof K.cuePlaylist=="function"&&K.cuePlaylist({list:t.playlistId,listType:"playlist",index:0}),e&&Ve&&ie.size===0&&setTimeout(()=>{var s;if(!(ie.size>0||!Ve||!et))try{(s=K==null?void 0:K.playVideo)==null||s.call(K)}catch{}},250)):t.youtubeId&&(e&&Ve&&ie.size===0?K.loadVideoById(t.youtubeId):K.cueVideoById(t.youtubeId))}catch{}be()}function Ua(){var e;try{return((e=K==null?void 0:K.getPlayerState)==null?void 0:e.call(K))===1}catch{return!1}}function be(){var m,p,f;const e=ee[ce],t=document.getElementById("spArt"),s=document.getElementById("spTitle"),a=document.getElementById("spSub"),i=document.getElementById("spPlay"),n=document.getElementById("spOpen"),o=document.getElementById("spSource"),r=ie.size>0,c=!r&&(et||Ua());t&&(t.dataset.spinning=!r&&Ua()?"1":"0"),t&&e&&(t.src=e.cover||Os(e.youtubeId||"")||"/brand/pikk-logo-square.png",t.alt=e.title||""),s&&(s.textContent=(e==null?void 0:e.title)||"PIKK Music");const d=document.getElementById("spPlays");if(d){const v=e?_u(e.youtubeId||e.title):0;d.textContent=v?Du(v,"audio"):""}if(a&&(Ve?r?a.textContent=`Paused · ${[...ie][0]} interrupt`:a.textContent=`${(e==null?void 0:e.artist)||"DatBoiSkeet"} · via YouTube (not Spotify in-app)`:a.textContent="Tap Play · YouTube embed · Stream Everywhere"),i&&(i.textContent=c?"❚❚":"▶",i.setAttribute("aria-label",c?"Pause":"Play PIKK Music"),i.dataset.playing=c?"1":"0"),n&&e){const v=((m=e.links)==null?void 0:m.apple)||((p=e.links)==null?void 0:p.youtubeMusic)||((f=e.links)==null?void 0:f.spotify)||e.youtube||Ee.apple;n.href=v,n.title="Open on official platform"}o&&(o.textContent=(e==null?void 0:e.kind)==="mix"?"YT Mix":(e==null?void 0:e.kind)==="mv"?"YT MV":"YouTube");const u=document.getElementById("spBadge");u&&(u.textContent=r?"INTERRUPTED":Ve&&c?"PLAYING · YT":"TEST · YT EMBED"),Ru()}function Nv(){var e;if(ie.size>0){g("Paused for "+[...ie][0]+" — resume when done"),be();return}Ve=!0,et=!0,Nu(),Fs();try{if(K!=null&&K.playVideo){const t=(e=K.getPlayerState)==null?void 0:e.call(K);t===-1||t===5||t===void 0?Fa({autoplay:!0}):K.playVideo()}else{const t=setInterval(()=>{K!=null&&K.playVideo&&(clearInterval(t),Fa({autoplay:ie.size===0&&et}))},120);setTimeout(()=>clearInterval(t),8e3)}}catch{g("Tap Play PIKK Music again if autoplay blocked")}be()}function Bv({clearDesire:e}={}){var t;e&&(et=!1);try{(t=K==null?void 0:K.pauseVideo)==null||t.call(K)}catch{}be()}function si(e="user"){e&&e!=="user"&&ie.add(e),Bv({clearDesire:e==="user"}),be()}function Bu(e){var t;if(e?ie.delete(e):ie.clear(),ie.size===0&&Ve&&et)try{(t=K==null?void 0:K.playVideo)==null||t.call(K)}catch{}be()}function Ji(e){return Bu(e)}function Us(){si("video")}function tr(){si("live")}function ju(){Ji("live")}function Et(){Ji("video")}function Fu({auto:e}={}){ee.length&&(ce=(ce+1)%ee.length,et=!0,e||(Ve=!0),Fa({autoplay:Ve&&ie.size===0}),be())}function jv(){ee.length&&(ce=(ce-1+ee.length)%ee.length,Ve=!0,et=!0,Fa({autoplay:ie.size===0}),be())}function Uu(e){e<0||e>=ee.length||(ce=e,Ve=!0,et=!0,Fa({autoplay:ie.size===0}),be())}function Fv(){var e,t,s,a,i,n;Ol||(Ol=!0,(e=document.getElementById("spPlay"))==null||e.addEventListener("click",()=>{if(ie.size>0){g("Other audio is playing — PIKK music will resume afterward");return}Ua()?si("user"):Nv()}),(t=document.getElementById("spPrev"))==null||t.addEventListener("click",()=>{jv()}),(s=document.getElementById("spNext"))==null||s.addEventListener("click",()=>{Fu()}),Jv(),(a=document.getElementById("spOpen"))==null||a.addEventListener("click",o=>{g("Opening external music service (playback depends on provider)")}),(i=document.getElementById("spPlayNextMost"))==null||i.addEventListener("click",()=>{Kv()}),(n=document.getElementById("spQueueBtn"))==null||n.addEventListener("click",()=>{const o=document.getElementById("spQueuePanel");if(!o)return;o.hasAttribute("hidden")?(o.removeAttribute("hidden"),o.innerHTML=ee.map((c,d)=>`<button type="button" class="sp-q-item${d===ce?" on":""}" data-i="${d}">
              <img src="${c.cover||""}" alt="" width="36" height="36" />
              <span><b>${Bl(c.title)}</b><small>${Bl(c.artist)} · ${c.kind}</small></span>
            </button>`).join(""),o.querySelectorAll(".sp-q-item").forEach(c=>{c.addEventListener("click",()=>{Uu(Number(c.dataset.i)),o.setAttribute("hidden","")})})):o.setAttribute("hidden","")}),document.addEventListener("click",o=>{const r=document.getElementById("spQueuePanel");!r||r.hasAttribute("hidden")||!o.target.closest("#spQueuePanel")&&!o.target.closest("#spQueueBtn")&&r.setAttribute("hidden","")}))}function Bl(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}let jl=!1;function Uv(){jl||(jl=!0,window.addEventListener("dbs:interrupt-music",e=>{var s;const t=((s=e==null?void 0:e.detail)==null?void 0:s.reason)||"user";si(t)}))}function Gv(){Rv(),Fv(),Uv(),be(),Nu(),setTimeout(()=>Fs(),400)}function Vv(e){var a,i;const t=e==="/live",s=e==="/videos"||e==="/home"||e==="/music"||e==="/vault";!t&&ie.has("live")&&Ji("live");for(const[n,o]of[...le.entries()])if(!document.getElementById(n)){o.playing&&(ct=Math.max(0,ct-1));try{(i=(a=o.player)==null?void 0:a.destroy)==null||i.call(a)}catch{}le.delete(n)}ct===0&&!s&&ie.has("video")&&Ji("video"),be()}const le=new Map;let ct=0,Fl=0;function Or(e){var s;if(!e||!(e instanceof Element))return!0;const t=e.id||"";return!!(t==="dbsStickyFrame"||t==="dbsYtHost"||(s=e.closest)!=null&&s.call(e,"#dbs-sticky-player, #stickyPlayer, #dbsStickyFrame, #dbsYtHost"))}function Ro(e){return e?/youtube\.com\/embed|youtube-nocookie\.com\/embed|youtu\.be\//.test(e):!1}function Hv(e){let t=e.getAttribute("src")||e.src||"";if(!Ro(t))return!1;let s=!1;return/[?&]enablejsapi=1(?:&|$)/.test(t)||(t+=(t.includes("?")?"&":"?")+"enablejsapi=1",s=!0),/[?&]origin=/.test(t)||(t+=(t.includes("?")?"&":"?")+"origin="+encodeURIComponent(location.origin),s=!0),s&&(e.setAttribute("src",t),e.src=t),!0}function zv(e){if(e.id&&!le.has(e.id)&&e.id!=="dbsStickyFrame"&&e.id!=="dbsYtHost"||e.id&&le.has(e.id))return e.id;Fl+=1;const t=`dbs-page-yt-${Fl}`;return e.id=t,t}function Wv(e,t){var a,i,n;const s=le.get(e);if(s){if(clearTimeout(Rl.get(e)),t.data===1){const o=(n=(i=(a=t.target)==null?void 0:a.getVideoData)==null?void 0:i.call(a))==null?void 0:n.video_id;o&&Rl.set(e,setTimeout(()=>{var r,c;(r=le.get(e))!=null&&r.playing&&(qo(o,{kind:"video",seconds:3,source:(c=document.querySelector(`#${CSS.escape(e)}`))!=null&&c.closest("[data-promoted]")?"promote":"organic"}),Ou(document))},3e3))}t.data===1?(s.playing||(s.playing=!0,ct+=1),Us()):(t.data===0||t.data===2)&&(s.playing&&(s.playing=!1,ct=Math.max(0,ct-1)),ct===0&&Et())}}function Gu(e){var n,o;const t=typeof e=="string"?document.getElementById(e):e;if(!t||Or(t))return Promise.resolve(null);let s=t;if(t.tagName!=="IFRAME"&&(s=((n=t.querySelector)==null?void 0:n.call(t,"iframe"))||t),!s||s.tagName!=="IFRAME"||Or(s))return Promise.resolve(null);const a=s.getAttribute("src")||s.src||"";if(!Ro(a)||!Hv(s))return Promise.resolve(null);const i=zv(s);return le.has(i)&&((o=le.get(i))!=null&&o.player)?Promise.resolve(le.get(i).player):Ku().then(()=>new Promise(r=>{var m;if(le.has(i)&&((m=le.get(i))!=null&&m.player)){r(le.get(i).player);return}const c=()=>{var p;if(!document.getElementById(i)){r(null);return}if(le.has(i)&&((p=le.get(i))!=null&&p.player)){r(le.get(i).player);return}try{const f=new window.YT.Player(i,{events:{onReady:()=>{},onStateChange:v=>Wv(i,v),onError:()=>{}}});le.set(i,{player:f,el:s,playing:!1}),s.dataset.dbsYtBound="1",r(f)}catch(f){console.warn("[dbs] bindYoutubeInterrupt failed",i,f),r(null)}};if(s.dataset.dbsYtBound==="1"&&le.has(i)){r(le.get(i).player);return}let d=!1;const u=()=>{d||(d=!0,c())};s.addEventListener("load",u,{once:!0}),setTimeout(u,400)}))}function On(e){const s=[...(e&&e.querySelectorAll?e:document).querySelectorAll("iframe")].filter(a=>{if(Or(a))return!1;const i=a.getAttribute("src")||a.src||"";return Ro(i)});return Promise.all(s.map(a=>Gu(a)))}function Yv(e){var i,n;const t=typeof e=="string"?document.getElementById(e):e,s=typeof e=="string"?e:t==null?void 0:t.id;if(!s||s==="dbsStickyFrame"||s==="dbsYtHost")return;const a=le.get(s);if(a){a.playing&&(a.playing=!1,ct=Math.max(0,ct-1),ct===0&&Et());try{(n=(i=a.player)==null?void 0:i.destroy)==null||n.call(i)}catch{}le.delete(s)}}function pi(e){if(!Number.isFinite(e)||e<=0)return"--:--";const t=Math.floor(e);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}let sr=!1;function Jv(){var i;const e=document.getElementById("spSeek"),t=document.getElementById("spTimeCur"),s=document.getElementById("spTimeDur"),a=document.getElementById("spVol");!e||!t||!s||(e.addEventListener("input",()=>{sr=!0}),e.addEventListener("change",()=>{var o,r;const n=((o=K==null?void 0:K.getDuration)==null?void 0:o.call(K))||0;n>0&&((r=K.seekTo)==null||r.call(K,Number(e.value)/1e3*n,!0)),sr=!1}),a==null||a.addEventListener("input",()=>{var n;return(n=K==null?void 0:K.setVolume)==null?void 0:n.call(K,Number(a.value))}),(i=document.getElementById("spCast"))==null||i.addEventListener("click",()=>g("Cast is not available yet")),setInterval(()=>{var r,c;const n=((r=K==null?void 0:K.getDuration)==null?void 0:r.call(K))||0,o=((c=K==null?void 0:K.getCurrentTime)==null?void 0:c.call(K))||0;n>0?(e.disabled=!1,sr||(e.value=String(Math.round(o/n*1e3))),t.textContent=o>0?pi(o):"0:00",s.textContent=pi(n),e.setAttribute("aria-valuetext",`${pi(o)} of ${pi(n)}`),e.style.setProperty("--sp-pct",`${o/n*100}%`)):(e.disabled=!0,t.textContent="--:--",s.textContent="--:--")},500))}const Qv={BASE_URL:"/pikk-app/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BASE:"/pikk-app/",VITE_BUILD_SHA:"12a879421e4350e2ac5d51cc7528cafd57bc9baa",VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},ar=Qv&&"/pikk-app/"||"/",Ps=ar.endsWith("/")?ar.slice(0,-1):ar;function St(e){if(e==null||e==="")return e;const t=String(e);return/^(https?:|data:|blob:|idb:|#|\/\/)/i.test(t)||Ps&&(t===Ps||t.startsWith(Ps+"/"))?t:t.startsWith("/")?Ps+t:(Ps||"")+"/"+t}function Vu(e=document){Ps&&(e.querySelectorAll("[src]").forEach(t=>{const s=t.getAttribute("src");if(!s)return;const a=St(s);a!==s&&t.setAttribute("src",a)}),e.querySelectorAll("[srcset]").forEach(t=>{const s=t.getAttribute("srcset");if(!s||!s.includes("/"))return;const a=s.replace(/(^|,\s*)(\/(?!\/)[^\s,]+)/g,(i,n,o)=>n+St(o));a!==s&&t.setAttribute("srcset",a)}),e.querySelectorAll("[data-zoom]").forEach(t=>{const s=t.getAttribute("data-zoom");if(!s)return;const a=St(s);a!==s&&t.setAttribute("data-zoom",a)}),e.querySelectorAll("[poster]").forEach(t=>{const s=t.getAttribute("poster");if(!s)return;const a=St(s);a!==s&&t.setAttribute("poster",a)}))}function Hu(e,t){e&&e.querySelectorAll("a[data-path]").forEach(s=>{const a=s.getAttribute("data-path")===t;s.classList.toggle("on",a),a?s.setAttribute("aria-current","page"):s.removeAttribute("aria-current")})}function Xv(e,t){var i,n,o;const s=(o=(n=(i=t==null?void 0:t.querySelector)==null?void 0:i.call(t,"h1"))==null?void 0:n.textContent)==null?void 0:o.replace(/\s+/g," ").trim();return s?s.slice(0,80):(String((e==null?void 0:e.path)||"/home").split("/").filter(Boolean).pop()||"home").replace(/[-_]+/g," ").replace(/\b\w/g,r=>r.toUpperCase())}function Zv(e,t,s,a=document){const i=Xv(e,t);return a.title=`${i} | PIKK`,s&&(s.textContent=`${i} page loaded`),i}function eb({drawer:e,scrim:t,trigger:s},a,i=!1){var o;if(!e||!t||!s)return;const n=!!a;e.classList.toggle("open",n),e.setAttribute("aria-hidden",String(!n)),e.inert=!n,t.classList.toggle("show",n),s.setAttribute("aria-expanded",String(n)),s.setAttribute("aria-label",n?"Close navigation menu":"Open navigation menu"),n?(o=e.querySelector("button, a[href]"))==null||o.focus():i&&s.focus()}async function tb(){var s;if(!ve()){ds();return}const e=D().user;e&&e.authSource!=="backend"&&us();const t=Xe();try{const a=await De.me();if(!se(t))return;a!=null&&a.user?(Is(a.user),xi(a.user),Wi()):ds(),gl((a==null?void 0:a.roles)||[])}catch(a){if(!se(t))return;if((a==null?void 0:a.status)===401){gl([]),ds(),((s=D().user)==null?void 0:s.authSource)==="backend"&&us();return}console.warn("PIKK startup session check failed",a)}}function zu(e){return`plan ${String(e||"")}`}function sb(e){const t=new Date(e);return Number.isNaN(t.getTime())?"":t.toISOString().slice(0,10)}function Wu(e){if(!e||e.mode!=="api")return null;switch(e.phase){case"signed_out":return"Sign in to see your membership status.";case"loading":return"Checking membership status…";case"error":return"Membership status is unavailable right now."}if(e.status!=="active")return e.billing_configured?"No active membership.":"No active membership · memberships are not available yet.";let t=`Active membership · ${zu(e.plan)}`;const s=e.current_period_end?sb(e.current_period_end):"";return s&&(t+=e.cancel_at_period_end?` · ends ${s}`:` · current period ends ${s}`),t+=" · member perks are not enabled yet",t}function Yu(e){return!e||e.mode!=="api"?null:e.phase==="loading"?"Membership · checking…":e.phase==="error"?"Membership · unavailable":e.phase==="signed_out"?null:e.status==="active"?`Member · ${zu(e.plan)}`:"No membership"}function Ju(e,t){if(!e||typeof e.querySelectorAll!="function")return;const s=Wu(t),a=Yu(t);e.querySelectorAll("[data-server-membership]").forEach(i=>{const o=i.getAttribute("data-server-membership")==="chip"?a:s;i.textContent=o||"",i.hidden=!o,i.setAttribute("data-membership-phase",t&&t.phase?t.phase:"demo"),t&&t.phase==="ready"?i.setAttribute("data-membership-status",t.status):i.removeAttribute("data-membership-status")})}const ab="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Qu(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||ab).replace(/\/$/,"")}function qn(){return!!Qu()}async function Es(e,{method:t="GET",body:s}={}){var o,r,c;const a=Qu();if(!a){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const i=await fetch(a+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await i.json()}catch{}if(!i.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${i.status})`);throw d.status=i.status,d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d}return n}const Nt={list:()=>Es("/messages/conversations"),unreadCount:()=>Es("/messages/unread-count"),start:e=>Es("/messages/conversations",{method:"POST",body:{handle:e}}),get:e=>Es("/messages/conversations/"+encodeURIComponent(e)),send:(e,t)=>Es("/messages/conversations/"+encodeURIComponent(e)+"/messages",{method:"POST",body:{message:t}}),markRead:e=>Es("/messages/conversations/"+encodeURIComponent(e)+"/read",{method:"POST",body:{}})};function ib(){return'<section class="card" data-publisher-feed><div class="pikk-section-heading"><h2>Discover more</h2><label>Topic <select data-topic><option>All topics</option></select></label></div><p class="muted" data-feed-status role="status">Loading publisher updates…</p><div class="publisher-grid" data-feed-items></div><button class="btn ghost" data-feed-next type="button" hidden>View more</button></section>'}function Ul(e){const t=new Date(e.published).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"});return`<article class="preview-card"><small>${l(e.topic)} · ${l(e.source)}</small><h3><a href="${l(e.url)}" target="_blank" rel="noopener noreferrer">${l(e.title)}</a></h3><time datetime="${l(e.published)}">${l(t)}</time></article>`}const oa=[...lt.map(e=>({image:e.cover,title:e.title,by:e.artist,href:"#/music",topic:"Artist spotlight"})),...Re.map(e=>({image:e.image,title:e.name,by:"$"+e.price+" · Test shop",href:"#/shop",topic:"From the shop"}))];function nb(e){return`<a class="preview-card publisher-feature" href="${e.href}"><img src="${l(e.image)}" alt="" loading="lazy"><span><small>${l(e.topic)}</small><strong>${l(e.title)}</strong><small>${l(e.by)}</small></span></a>`}async function rb(e){const t=e.querySelector("[data-publisher-feed]");if(!t)return;const s=t.querySelector("[data-feed-status]"),a=t.querySelector("[data-feed-items]"),i=t.querySelector("[data-feed-next]"),n=t.querySelector("[data-topic]");let o=[],r=0,c=0,d=[],u;function m(){const f=d.slice(r,r+12);if(r+=f.length,a.insertAdjacentHTML("beforeend",f.map(Ul).join("")),n.value==="All topics"&&c<Math.ceil(oa.length/2)){const v=[oa[c],oa[(c+Math.ceil(oa.length/2))%oa.length]];a.insertAdjacentHTML("beforeend",[...new Set(v)].map(nb).join("")),c++}i.hidden=r>=d.length,i.hidden&&(u==null||u.disconnect())}function p(){r=0,c=0,a.replaceChildren(),d=n.value==="All topics"?o:o.filter(f=>f.topic===n.value),m(),i.hidden||u==null||u.observe(i)}try{const f=await te("/daily-publishers");if(!t.isConnected)return;o=f.items.filter(y=>typeof y.url=="string"&&y.url.startsWith("https://"));for(const y of[...new Set(o.map(k=>k.topic))].sort())n.add(new Option(y,y));const v=o.filter(y=>y.highlight),b=e.querySelector("[data-daily-highlights]");if(b&&o.length){const y=[],k=new Set;for(const S of[...v,...o])k.has(S.topic)||(k.add(S.topic),y.push(S));b.innerHTML=y.slice(0,4).map(Ul).join("")}s.textContent=o.length?"Publisher updates · Last collected "+new Date(f.refreshed).toLocaleString():"Waiting for the next publisher update."}catch{if(!t.isConnected)return;s.textContent="Publisher updates are currently unavailable."}"IntersectionObserver"in window&&(u=new IntersectionObserver(f=>{if(!t.isConnected){u.disconnect();return}f.some(v=>v.isIntersecting)&&!i.hidden&&m()},{rootMargin:"200px"}),window.addEventListener("hashchange",()=>u.disconnect(),{once:!0})),i.addEventListener("click",m),n.addEventListener("change",p),p()}const Qi=Object.freeze([["DatBoiSkeet","Dirty Money ft. Lil Baby","-rHDLWfiuDI","WORLDSTARHIPHOP"],["Jrey Cash","Chips","IMboFsz0j-E","Jrey Cash"],["4K Turk","Shark Remix","72sjFobYnBU","4K Turk"],["Future","Mask Off","xvZqHgFz51I","Future"],["Travis Scott","MO CITY FLEXOLOGIST","2JPIFEtMJ6o","Travis Scott"],["Ice Spice","Munch (Feelin’ U)","yF-NC3eRsqc","WORLDSTARHIPHOP"],["Rihanna","Diamonds","lWA2pjMjpBs","Rihanna"],["A$AP Rocky","Praise The Lord (Da Shine)","gfIFUdFJdoM","Official release"],["G Herbo","1 Chance","G2JMTwqD170","G Herbo"],["Westside Gunn","LeSalle Station (Visualizer)","1BhT7pk0j84","WestsideGunn"],["YFN Lucci","ON MY MIND.","ICpxWJ_f4Ds","YFN Lucci"],["Lil Baby","Dead Fresh","PXxbEfhtDiM","Lil Baby Official"],["Babyface Ray","#1 Fan","sCtvpxpGE3w","Babyface Ray"]]),qr=Object.freeze([["Drake","Official video channel","https://www.youtube.com/channel/UCQznUf1SjfDqx65hX3zRDiA"],["Latto","Official artist channel","https://www.youtube.com/channel/UCRQ6wJbGwbF9Wmvp5HfT7Pg"],["Mike Epps","Official comedy and interview channel","https://www.youtube.com/channel/UCTelpYBQRu9xXdkxuBLfDyA"],["Gillie & Wallo","Million Dollaz Worth of Game · publisher","https://www.barstoolsports.com/bios/million-dollaz-worth-of-game"],["Yistol","Artist website","https://www.yistol.com/"],["Big 5ive","Apple Music artist catalog","https://music.apple.com/us/artist/big-5ive/1696359708"],["Pooh Pistols","Apple Music artist catalog","https://music.apple.com/us/artist/pooh-pistols/928246550"]]);function ob(){return`<section class="card" aria-label="Official artist discovery"><p class="kicker">PIKK CULTURE · EDITORIAL PICKS</p><h2>Music and entertainment</h2><p class="muted">Actual artist releases and official source links. Not live streams, PIKK accounts, endorsements or in-app music licenses.</p><div class="pikk-home-discover-links" style="display:flex;overflow-x:auto;gap:12px;padding:6px 0 12px">${Qi.map(([e,t,s,a])=>`<a class="preview-card" href="https://www.youtube.com/watch?v=${s}" target="_blank" rel="noopener noreferrer" style="flex:0 0 170px;min-width:170px;display:flex;flex-direction:column;gap:5px"><img src="https://i.ytimg.com/vi/${s}/mqdefault.jpg" width="170" height="96" alt="" loading="lazy" style="width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:8px"/><strong>${l(e)}</strong><span>${l(t)}</span><small class="muted">YouTube · ${l(a)} ↗</small></a>`).join("")}</div><div class="grid-2">${qr.map(([e,t,s])=>`<a class="preview-card" target="_blank" rel="noopener noreferrer" href="${l(s)}"><strong>${l(e)}</strong><small>${l(t)} ↗</small></a>`).join("")}</div><p class="muted">Tha Landlord catalog: artist identity and official releases still need confirmation. No sample tracks represented as real music.</p></section>`}function Rn(e="posts"){const t={posts:"Artist spotlight",music:"Discover artists",videos:"Artist videos",explore:"Explore artists"},s=t[e]||t.posts;return`<section class="card pikk-artist-shelf" id="artist-discovery" aria-label="${s}">
 <header class="pikk-artist-heading"><div><p class="kicker">PIKK · ARTIST DISCOVERY</p><h2>${s}</h2></div><a class="btn ghost" href="#/interests">My interests</a></header>
 <p class="muted">Official releases and source links · editorial picks, not PIKK accounts or artist-authored posts.</p>
 <label class="pikk-artist-search">Find an artist or release <input type="search" data-artist-search placeholder="Search artists…" autocomplete="off"></label>
 <div class="pikk-artist-rail" data-artist-rail>${Qi.map(([a,i,n,o])=>`<article class="pikk-artist-tile" data-artist-term="${l(a+" "+i)}"><a href="https://www.youtube.com/watch?v=${n}" target="_blank" rel="noopener noreferrer"><img src="https://i.ytimg.com/vi/${n}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy"><strong>${l(a)}</strong><span>${l(i)}</span><small class="muted">${l(o)} · YouTube ↗</small></a></article>`).join("")}
 ${qr.map(([a,i,n])=>`<article class="pikk-artist-tile pikk-artist-source" data-artist-term="${l(a+" "+i)}"><a href="${l(n)}" target="_blank" rel="noopener noreferrer"><strong>${l(a)}</strong><span>${l(i)}</span><small class="muted">Official source ↗</small></a></article>`).join("")}</div>
 <p class="muted">Tha Landlord catalog still needs official source confirmation.</p><p data-artist-status role="status" class="muted">${Qi.length+qr.length} editorial picks</p>
 <nav class="row wrap" aria-label="Artist discovery destinations"><a class="btn ghost" href="#/posts?tab=artists">Artist posts</a><a class="btn ghost" href="#/music#artist-discovery">Music</a><a class="btn ghost" href="#/videos#artist-discovery">Videos</a><a class="btn ghost" href="#/topics?feed=personalized">My interest feed</a></nav>
 </section>`}function Kn(e){for(const t of e.querySelectorAll(".pikk-artist-shelf")){const s=t.querySelector("[data-artist-search]"),a=t.querySelector("[data-artist-status]"),i=[...t.querySelectorAll("[data-artist-term]")];s.addEventListener("input",()=>{const n=s.value.trim().toLowerCase();let o=0;for(const r of i)r.hidden=!r.dataset.artistTerm.toLowerCase().includes(n),r.hidden||o++;a.textContent=o?o+" editorial picks":"No matching artists or releases."})}}const lb="dbs_media_v1",Gs="blobs",cb=1;function Xu(){return new Promise((e,t)=>{const s=indexedDB.open(lb,cb);s.onupgradeneeded=()=>{const a=s.result;a.objectStoreNames.contains(Gs)||a.createObjectStore(Gs,{keyPath:"id"})},s.onsuccess=()=>e(s.result),s.onerror=()=>t(s.error||new Error("idb open failed"))})}async function db(e,t,s={}){const a=await Xu();return new Promise((i,n)=>{const o=a.transaction(Gs,"readwrite");o.objectStore(Gs).put({id:e,blob:t,mime:t.type||s.mime||"application/octet-stream",name:s.name||"",size:t.size||0,at:Date.now()}),o.oncomplete=()=>i(e),o.onerror=()=>n(o.error)})}async function ub(e){const t=await Xu();return new Promise((s,a)=>{const n=t.transaction(Gs,"readonly").objectStore(Gs).get(e);n.onsuccess=()=>s(n.result||null),n.onerror=()=>a(n.error)})}const ir=new Map;async function Nn(e){if(!e)return"";if(e.startsWith("idb:")){const t=e.slice(4);if(ir.has(t))return ir.get(t);const s=await ub(t);if(!(s!=null&&s.blob))return"";const a=URL.createObjectURL(s.blob);return ir.set(t,a),a}return e}function pb(e="blob"){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}function nr(e,t){return`<article class="pikk-ad-slot pikk-ad-${e.tier}" data-promo-tier="${e.tier}" aria-label="${e.name} slot ${t}, pricing preview">
    <span class="pikk-ad-slot-top"><span class="pikk-ad-slot-icon" aria-hidden="true">▶</span><span class="pikk-ad-slot-number">0${t}</span></span>
    <strong>${e.name}</strong>
    <span class="pikk-ad-slot-description">Available placement · booking coming soon</span>
    <span class="pikk-ad-slot-prices"><b>$${e.day}</b><small>/ 24 hours</small></span>
    <span class="pikk-ad-slot-week">$${e.week} / 7 days</span>
  </article>`}function Zu(){return`<section class="pikk-featured-inventory" aria-label="Featured on PIKK sponsored placement pricing">
      <div class="pikk-featured-heading"><div><p class="kicker">Creator &amp; brand visibility</p><h2>Featured on PIKK</h2></div><span class="pikk-featured-sponsored">Sponsored placements</span></div>
      <p class="pikk-featured-intro">Six premium advertising positions on each page. Preview pricing below; booking and checkout are not active yet.</p>
      <div class="pikk-featured-rows">
        <div class="pikk-featured-row pikk-featured-row-hero">${nr(Mi[0],1)}</div>
        <div class="pikk-featured-row pikk-featured-row-two">${[1,2].map(e=>nr(Mi[1],e)).join("")}</div>
        <div class="pikk-featured-row pikk-featured-row-three">${[1,2,3].map(e=>nr(Mi[2],e)).join("")}</div>
      </div>
      <p class="pikk-featured-footnote">Home and Videos placements are priced separately. Rates are introductory proposals; no paid placement or guaranteed views are currently offered.</p>
    </section>`}function mb(e){return`<div class="pikk-stories-promotions" data-featured-context="videos">
    <section class="pikk-stories-strip" aria-label="PIKK Stories preview">
      <div class="pikk-featured-heading"><div><p class="kicker">Connect in 24 hours</p><h2>PIKK Stories</h2></div><span class="pikk-featured-state">Coming soon</span></div>
      <div class="pikk-stories-preview">
        <div class="pikk-story-preview"><span class="pikk-story-ring"><span aria-hidden="true">＋</span></span><strong>Your Story</strong></div>
        <p>Share moments with your followers. Stories will disappear after 24 hours once publishing launches.</p>
      </div>
    </section>
    ${Zu()}
  </div>`}const hb=Object.freeze(["Music","Rap","Gaming","Dance","Comedy","Sports","Art","Fashion"]),Rr=15;function fb(){return`
  <section class="pikk-hs pikk-matchup" id="homeMatchUp" data-hs="matchup" data-test-mode aria-labelledby="homeMatchUpH">
    <div class="pikk-hs-head"><div><p class="kicker">Random 1-on-1 video chat</p>
      <h2 id="homeMatchUpH">PIKK Match Up <span class="pikk-badge-18" aria-label="18 plus only">18+</span> <span class="chip pikk-mu-test">TEST MODE</span></h2></div></div>
    <p class="pikk-mu-lead">Demo preview only — no camera or microphone is used and no real people are matched.</p>
    <div class="pikk-mu-tags" role="group" aria-label="Interest tags">${hb.map(t=>`<button type="button" class="pikk-mu-tag" data-mu-tag="${l(t)}" aria-pressed="false">${l(t)}</button>`).join("")}</div>
    <div class="pikk-mu-stage">
      <div class="pikk-mu-tile pikk-mu-you" aria-label="Your tile (placeholder)"><span aria-hidden="true">◉</span><small>You · camera off (demo)</small></div>
      <div class="pikk-mu-tile pikk-mu-them" aria-label="Match tile (placeholder)"><span aria-hidden="true">?</span><small data-mu-status>Demo match placeholder</small></div>
    </div>
    <div class="pikk-mu-timer" aria-live="polite"><span data-mu-time>${Rr}</span>s
      <button type="button" class="pikk-mu-btn" data-mu-add>+15s Add time</button></div>
    <div class="pikk-mu-actions">
      <button type="button" class="pikk-mu-btn pikk-mu-start" data-mu-start>Start matching</button>
      <button type="button" class="pikk-mu-btn" data-mu-next disabled>Skip / Next</button>
      <button type="button" class="pikk-mu-btn" data-mu-friend disabled>Add friend</button>
      <button type="button" class="pikk-mu-btn" data-mu-report disabled>Report</button>
      <button type="button" class="pikk-mu-btn" data-mu-block disabled>Block</button>
    </div>
    <p class="pikk-mu-safety" role="note"><strong>Safety:</strong> 18+ only. Never share personal info. Report or Block ends a chat right away. Live matching launches only after age verification and moderation are in place — this is a demo.</p>
  </section>`}function gb(e){const t=e.querySelector("#homeMatchUp");if(!t)return;const s=f=>t.querySelector(f),a=s("[data-mu-time]"),i=s("[data-mu-status]");let n=Rr,o=null,r=0;const c=()=>{o&&clearInterval(o),o=null},d=f=>["[data-mu-next]","[data-mu-friend]","[data-mu-report]","[data-mu-block]"].forEach(v=>{s(v).disabled=!f}),u=()=>[...t.querySelectorAll('.pikk-mu-tag[aria-pressed="true"]')].map(f=>f.dataset.muTag),m=()=>{c(),r+=1,n=Rr,a.textContent=n,d(!0);const f=u();i.textContent=`Demo round ${r}${f.length?" · "+f.join(", "):""} · placeholder, not a real user`,o=setInterval(()=>{if(!document.body.contains(t))return c();n-=1,a.textContent=Math.max(n,0),n<=0&&(c(),d(!1),i.textContent="Time up (demo). Tap Start matching again.")},1e3)};t.querySelectorAll(".pikk-mu-tag").forEach(f=>f.addEventListener("click",()=>{const v=f.getAttribute("aria-pressed")!=="true";f.setAttribute("aria-pressed",String(v)),f.classList.toggle("is-on",v)})),s("[data-mu-start]").addEventListener("click",m),s("[data-mu-next]").addEventListener("click",m),s("[data-mu-add]").addEventListener("click",()=>{o&&(n+=15,a.textContent=n)}),s("[data-mu-friend]").addEventListener("click",()=>{i.textContent="Friend request (demo) — not sent; no real user."});const p=f=>{c(),d(!1),i.textContent=`${f} (demo) — chat ended. Real reports go to moderation at launch.`};s("[data-mu-report]").addEventListener("click",()=>p("Reported")),s("[data-mu-block]").addEventListener("click",()=>p("Blocked"))}const vb=e=>(String(e||"").match(/(?:v=|embed\/|youtu\.be\/)([\w-]{6,})/)||[])[1]||"",Gl=e=>{const t=vb(e);return t?`https://i.ytimg.com/vi/${t}/hqdefault.jpg`:""},xs=(e,t="")=>e?`<img src="${l(e)}" alt="${l(t)}" loading="lazy" decoding="async"/>`:'<span class="hs-ph" aria-hidden="true">◆</span>',We=(e,t,s,a,i,n="")=>`
  <section class="pikk-hs" id="hs-${e}" data-hs="${e}" aria-labelledby="hs-${e}-h">
    <div class="pikk-hs-head"><div><p class="kicker">${l(a)}</p><h2 id="hs-${e}-h">${l(t)}</h2></div><a class="pikk-hs-all" href="${s}" data-see-all>View more →</a></div>
    <div class="pikk-hs-row" role="list">${i}</div>${n?`<p class="pikk-hs-note">${l(n)}</p>`:""}
  </section>`,Oe=(e,t,s,a,i="",n="")=>`<a class="pikk-hs-card ${i}" role="listitem" href="${e}"><span class="pikk-hs-media">${t}${n?`<span class="pikk-hs-badge">${l(n)}</span>`:""}</span><strong>${l(s)}</strong>${a?`<small>${l(a)}</small>`:""}</a>`,bb=["live","connect","posts","videos","music","dating","matchup","battles","shop","more","contest"],st=Object.freeze({music:"#/music",posts:"#/posts",videos:"#/videos",live:"#/live",connect:"#/connect",dating:"#/dating",games:"#/games",battles:"#/giftbattles",contest:"#/contest/twerk",shop:"#/shop"}),ep=Object.freeze([["#/clips","Clips","Short clips feed"],["#/openmic","Open Mic","24/7 category · TEST MODE"],["#/spotlight","Spotlight","Request a feature · TEST MODE"],["#/multiguest","Multi-guest Live","Coming soon"],["#/fanclubs","Fan clubs","Coming soon"],["","Events","Coming soon · no page yet"],["#/crew","PIKK Crew","Private story list"],["#/story","Stories","Post a story"],["#/favorites","Favorites","Saved on this device"],["#/payments","$ Payments","Hub · TEST MODE · not live"],["#/wallet","Wallet","Coins · TEST MODE"],["#/earnings","Earnings","Creator payouts · TEST MODE"],["#/loyalty","Loyalty","Rewards · Coming soon"],["#/refer","Refer a friend","Invite link"],["#/ai-artists","AI Artists","Coming soon"],["#/vault","Vault","Exclusive drops · Coming soon"],["#/shield","PIKK Shield","Safety tools"],["#/support","Support","Help & contact"],["#/settings","Settings","Your preferences"],["#/updates","Updates","What’s new"],["#/notifications","Notifications","Your alerts"],["#/profile-shop","Profile shop","Creator storefront · TEST MODE"],["#/share","Share PIKK","Invite & share links"],["#/launch","Launch","Launch plan · Coming soon"],["#/phases","Roadmap phases","What ships next"],["#/guidelines","Community guidelines","Rules & safety"],["#/terms","Terms","Draft terms"],["#/privacy","Privacy","Draft privacy policy"]]);function yb(){const e=lt.map(f=>Oe("#/music",xs(f.cover,f.title),f.title,`${f.artist} · ${f.type==="album"?"Album":"Single"}${f.year?" · "+f.year:""}`,"is-square",f.type==="album"?"Album":"Track")).join("")+[["#/music?view=playlists","Playlists","Curated lists"]].map(([f,v,b])=>Oe(f,'<span class="hs-ph" aria-hidden="true">♪</span>',v,b,"is-chip")).join(""),s=ge.filter(f=>f.category==="Music Videos").slice(0,6).map((f,v)=>Oe(v%3===1?"#/shorts":"#/posts",xs(Gl(f.youtube),f.title),f.title,v%3===0?"Picture · house":v%3===1?"Short · house":"Video · house",v%3===1?"is-tall":"is-square",v%3===0?"Photo":v%3===1?"Short":"Video")).join(""),a=ge.slice(0,8).map(f=>Oe("#/videos",xs(Gl(f.youtube),f.title),f.title,`${f.artist||"DatBoiSkeet"} · PIKK Official`,"is-wide")).join(""),i=[["#/live","Live Rooms","Directory preview · TEST MODE"],["#/live?go=1","Go Live","Start a stream · TEST MODE"],["#/viral-live","24/7 Viral Live","Rotating clips · preview"],...["Just Chatting","Gaming","IRL","Tennis","Basketball","Football","Food & Cooking","Podcasts & Talk Shows","Documentaries","Reactions & Commentary","Fitness","Education","City Connect"].map(f=>["#/live?tab=channels&category="+encodeURIComponent(f),f,"Browse topic · TEST MODE"])].map(([f,v,b])=>Oe(f,'<span class="hs-ph hs-live" aria-hidden="true">●</span>',v,b,"is-chip")).join(""),n=[["#/girl-talk","Girl Talk","Protected women’s directory"],["#/mens-room","Men’s Room","Protected men’s directory"],["#/money-watch","Money Watch","Financial discussion hub"],["#/directory","All PIKK sections","Organized feature directory"],["#/explore","People","Discover creators"],["#/communities","Communities","Topics & votes · TEST MODE"],["#/community","PIKK Lounge","Channel rooms"],["#/live","Live connections","Rooms · TEST MODE"],["#/messages","Messages","Your inbox"],["#/connect#connect-random-chat","Random Chat","18+ · TEST MODE"],["#/topics","Topic Discussions","Browse all discussions"]].map(([f,v,b])=>Oe(f,'<span class="hs-ph" aria-hidden="true">◎</span>',v,b,"is-chip")).join(""),o=Oe("#/dating",'<span class="hs-ph hs-18" aria-hidden="true">18+</span>',"PIKK Dating · pre-launch","Adults only · age & ID verification and safety review before launch. No profiles shown.","is-wide is-teaser"),c=Oe("#/blockwars",xs("/blockwars-preview/01-title.jpg","Block Wars"),"Block Wars","Coming Soon · gameplay paused","is-wide","Coming Soon")+dt.filter(f=>f.name!=="Block Wars").map(f=>Oe("#/games",xs(ja(f),f.name),f.name,"Coming Soon · concept art","is-square","Coming Soon")).join(""),d=[["#/giftbattles","Live Battles","Battle area · preview"],["#/roast-arena","Roast Arena","Matchups · preview"]].map(([f,v,b])=>Oe(f,'<span class="hs-ph" aria-hidden="true">⚔</span>',v,b,"is-chip")).join(""),u=Re.slice(0,8).map(f=>Oe("#/shop",xs(f.image,f.name),f.name,`$${f.price} · Foreign X-Change`,"is-square")).join("")+Oe("#/shop",'<span class="hs-ph" aria-hidden="true">⌂</span>',"Foreign X-Change store","Official merch store · checkout on merchant site","is-chip"),p={music:We("music","Music",st.music,"Tracks & albums",e),posts:We("posts","Posts",st.posts,"Pictures · shorts · videos",s,"House samples from official releases."),videos:We("videos","Videos",st.videos,"Long-form",a),live:We("live","Live",st.live,"Live now & go live",i,"Live streaming is TEST MODE; no viewer counts are shown."),connect:We("connect","Connect",st.connect,"People · communities · live",n),dating:We("dating","Dating",st.dating,"18+ · safety-gated",o),games:We("games","Games",st.games,"PIKK Arcade · all games",c,"Concept previews · games are not playable yet."),battles:We("battles","Battles & Roast",st.battles,"Head-to-head",d),contest:We("contest","Contests",st.contest,"18+ · community",'<div class="pikk-hs-contest" role="listitem"><strong class="pikk-contest-title">Twerk Contest</strong><span class="pikk-badge-18" aria-label="18 plus only">18+</span><a class="pikk-contest-enter" href="#/contest/twerk">Enter</a></div>'),matchup:fb(),more:We("more","App essentials","#/directory","Helpful shortcuts · one tap",ep.map(([f,v,b])=>f?Oe(f,'<span class="hs-ph" aria-hidden="true">◆</span>',v,b,"is-chip"):`<div class="pikk-hs-card is-chip is-soon" role="listitem"><span class="pikk-hs-media"><span class="hs-ph" aria-hidden="true">◆</span></span><strong>${l(v)}</strong><small>${l(b)}</small></div>`).join("")),shop:We("shop","Shop",st.shop,"Featured products & stores",u)};return`<div class="pikk-home-showcase" id="pikkHomeShowcase">${bb.map(f=>p[f]).join("")}</div>`}const kb=new Set(["#/girl-talk","#/mens-room","#/money-watch","#/directory","#/explore","#/communities","#/community","#/live","#/messages","#/topics","#/connect#connect-random-chat","#/posts","#/videos","#/shorts","#/music","#/dating","#/games","#/blockwars","#/battles","#/roast-arena","#/shop",...ep.map(e=>e[0]).filter(Boolean)]),wb=Object.freeze(["connect","videos","music","games","dating","shop","create"]);function Sb(){const e=new Set(kb),t=new Set,s=a=>a.filter(i=>i.href?e.has(i.href)?!1:(e.add(i.href),!0):t.has(i.title)?!1:(t.add(i.title),!0));return[...wb.flatMap(a=>Dn(a).map(i=>({title:i.title,items:s(i.items)}))),...Oo.filter(a=>a.id==="account").map(a=>({title:a.label,items:s(a.links.map(i=>({title:i.label,href:i.href||"",detail:i.detail||"Open "+i.label})))}))].filter(a=>a.items.length)}function $b(){return`<section class="home-ecosystem" id="homeEcosystem" aria-labelledby="homeEcosystemTitle">
 <div class="pikk-hs-head"><div><p class="kicker">Discover your world</p><h2 id="homeEcosystemTitle">Explore everything on PIKK</h2></div><a href="#/directory" class="btn ghost">View more sections →</a></div>
 <p class="muted">Find every kind of community, entertainment and opportunity. Unavailable services are marked Planned or Coming Soon.</p>
 ${Sb().map(e=>`<section class="card home-ecosystem-group"><div class="pikk-section-heading"><h3>${l(e.title)}</h3><a href="#/directory">View more →</a></div><div class="home-ecosystem-grid">${e.items.map(t=>{const s=`<strong>${l(t.title)}</strong><small>${l(t.detail)}</small>`;return t.href?`<a href="${l(t.href)}" class="btn ghost home-ecosystem-tile">${s}</a>`:`<span class="btn ghost home-ecosystem-tile home-ecosystem-planned" aria-disabled="true">${s}</span>`}).join("")}</div></section>`).join("")}
 </section>`}const Eb=Object.freeze([{name:"Daily article",icon:"▤",href:"#/topics?topic=education",items:[["Build a skill in small steps","Pick one skill you want to improve. Write down a specific practice task, set aside time, and finish by noting what worked. Return to that note tomorrow."],["Make your workspace work for you","Clear the surface you actually use, place your essential tools within reach, and keep a small list of the next three tasks. A simple setup can make starting easier."],["The art of asking better questions","Before asking for advice, explain your goal, what you tried and what is still confusing. Ask one concrete question and follow up with what you learned."],["Turn ideas into a project","Choose one idea and define a small finished result. List the materials, the first action and a way to share what you made."],["Find your creative routine","Save your ideas in one place. Make a short practice session a regular part of the week, then review your favorite results."],["How to evaluate a viral claim","Check who originally published the claim, the date and whether independent trustworthy sources agree. Separate what is known from what is opinion."],["Learn something from your community","Ask someone about a skill they enjoy, listen to their experience and share a helpful resource of your own."]]},{name:"Recipe of the day",icon:"♨",href:"#/topics?topic=cooking",items:[["Lemon chickpea wraps","Toss drained chickpeas with lemon juice, olive oil, chopped cucumber, tomato and parsley. Spoon into a tortilla with yogurt or hummus."],["Berry banana smoothie","Blend banana, berries, plain yogurt and milk or a preferred alternative until smooth. Add oats if you want more texture."],["Black bean rice bowl","Layer cooked rice, warmed black beans, corn, avocado and salsa. Finish with lime and a little cilantro."],["Caprese toast","Toast bread, add mozzarella, sliced tomato and basil, then finish with olive oil and a little balsamic vinegar."],["Garlic tomato pasta","Cook pasta according to the package. Sauté garlic and cherry tomatoes in olive oil, toss with pasta and season with basil."],["Apple cinnamon oatmeal","Cook oats in milk or water according to the package. Stir in chopped apple, cinnamon and a spoonful of nut butter."],["Greek-style cucumber salad","Combine cucumber, tomatoes, olives, feta and red onion. Dress with olive oil, lemon juice and oregano."]]},{name:"Daily movement",icon:"↗",href:"#/topics?topic=fitness-workouts",items:[["Easy full-body movement","Try a comfortable walk, gentle arm circles and a few slow sit-to-stands. Rest whenever needed and stop if a movement causes pain."],["Mobility break","Take a short break from sitting. Gently roll your shoulders, move your ankles and stretch your arms within a comfortable range."],["Walk and reset","Choose a comfortable walking route at your own pace. Take breaks, drink water as needed and enjoy the surroundings."],["Gentle strength practice","Practice a few controlled wall push-ups and chair sit-to-stands at an easy pace. Rest between movements and skip anything uncomfortable."],["Balance practice","Stand near a stable support and practice shifting weight from one foot to the other. Keep support within reach and stop if unsteady."],["Movement with music","Put on a favorite song and move gently in ways that feel comfortable. Take breaks instead of pushing through fatigue."],["Recovery day","Take time for rest, easy movement if you feel up to it, and regular meals and water. Choose a pace appropriate for you."]]},{name:"Sports spotlight",icon:"★",href:"#/topics?topic=sports",items:[["Read the rally","Watch one tennis rally. Which shot moved the opponent out of position?"],["Look off the ball","Follow one player without the ball. What space did their movement open?"],["Break down a comeback","Pick a comeback you remember and discuss the decision that turned it around."],["Compare playing styles","Choose two competitors in the same sport. What makes each instantly recognizable?"],["Call the next play","Pause a replay before a restart. What would you call and why?"],["Spot the assist","Give credit to the setup play that made a highlight possible."],["Local sports roll call","Which local team or athlete deserves more attention this week?"]]},{name:"Tech discussion",icon:"⌘",href:"#/topics?topic=technology",items:[["One shortcut worth sharing","Which keyboard or phone shortcut saves you time every day?"],["Design a better search","Think of the last thing you struggled to find in an app. Which filter would have helped?"],["A tool for creators","Share a tool you use to record, edit or publish and one thing you learned using it."],["Try captions","Watch a clip with the sound off. Which details need captions to come across?"],["Compare camera setups","Describe a shot you like. How would you recreate its framing with a phone?"],["Build a useful reminder","Name one recurring task and the exact moment a reminder would help."],["Pitch an accessibility improvement","Pick an everyday screen. What would make it easier to read or navigate?"]]},{name:"Creator tip",icon:"♫",href:"#/topics?topic=talent",items:[["Plan your next release","Write a short release description, choose a cover image you own or have permission to use, and make a checklist for your official links."],["Improve a video opening","Make the first moments clear. Show what the video is about, then remove unnecessary pauses before sharing."],["Build a portfolio","Choose a few examples of your work, describe your contribution and keep your contact details up to date."],["Make a useful caption","Give the audience context, credit collaborators and invite one meaningful response."],["Organize your recordings","Use clear filenames, keep notes on versions and back up your original recordings."],["Collaborate respectfully","Agree on responsibilities, credits, permissions and expectations before sharing a joint project."],["Learn from your audience","Review genuine comments and questions. Pick one useful suggestion for your next creation."]]},{name:"Daily conversation",icon:"▧",href:"#/talk?topic=talk-daily-conversation",items:[["What skill would you learn next?","Share a skill you want to practice and what makes it interesting."],["What is your favorite local spot?","Tell the community about a place you enjoy and what makes it special."],["What makes a great playlist?","Share a theme or mood and recommend tracks using their official sources."],["What meal reminds you of home?","Share a favorite food memory or recipe idea."],["What game brings friends together?","Discuss a game you enjoy and what makes it fun to play with others."],["What creative project inspired you?","Share an idea or a creator whose public work you appreciate."],["What is one good thing this week?","Share a positive moment, small achievement or helpful lesson."]]},{name:"Daily inspiration",icon:"✦",href:"#/topics?topic=home-and-lifestyle",items:[["Make room for what matters","Choose one small action that supports what you care about today."],["Progress is practice","Focus on showing up and learning, not on perfection."],["Celebrate a small win","Notice something you completed and give yourself credit for the effort."],["Make something yours","Use an idea as inspiration and add your own creative perspective."],["Take a moment to reset","Pause, reflect and choose the next useful thing to do."],["Share encouragement","Offer someone a sincere compliment or thoughtful message."],["Start with curiosity","Pick a question you want to explore, then make time to learn."]]}]);function xb(e=new Date){const t=Math.floor(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5);return Eb.map(s=>({...s,pick:s.items[(t%s.items.length+s.items.length)%s.items.length]}))}function Cb(e=new Date){const t=new Intl.DateTimeFormat(void 0,{dateStyle:"long"}).format(e);return`<section class="card home-daily" id="homeDaily" aria-label="PIKK daily editorial picks"><div class="pikk-section-heading"><div><p class="kicker">PIKK DAILY · ${l(t)}</p><h2>Daily posts & inspiration</h2></div><a class="btn ghost" href="#/topics?feed=personalized">My interest feed →</a></div><p class="muted">Original editorial picks rotate each day from the PIKK library. Join the community to share your own posts.</p><div class="home-daily-grid">${xb(e).map(s=>`<article class="preview-card home-daily-card"><span class="home-daily-icon" aria-hidden="true">${l(s.icon)}</span><p class="kicker">${l(s.name)}</p><h3>${l(s.pick[0])}</h3><p>${l(s.pick[1])}</p><a class="btn ghost" href="${l(s.href)}">More ${l(s.name==="Recipe of the day"?"recipes":s.name==="Daily movement"?"workouts & fitness":"discussions")} →</a></article>`).join("")}</div><div class="row wrap"><a class="btn ghost" href="#/talk?topic=news">News & articles →</a><a class="btn ghost" href="#/topics?topic=sports">Sports →</a><a class="btn ghost" href="#/topics?topic=technology">Technology →</a><a class="btn ghost" href="#/topics?topic=opportunities">Opportunities →</a><a class="btn ghost" href="#/posts?compose=1">Create your post →</a></div><nav class="row wrap" aria-label="Community conversations"><a class="btn ghost" href="#/posts">Message Board →</a><a class="btn ghost" href="#/community">PIKK Lounge · servers &amp; channels →</a><a class="btn ghost" href="#/communities">Topic forums →</a><a class="btn ghost" href="#/messages">Direct messages →</a></nav></section>`}const Ab=Object.freeze(["partyline","board","livechat","servers"]),Tb={partyline:{title:"Party Line",kicker:"Voice + chat rooms",detail:"Browse state-based group voice rooms, private breakout roadmap and camera preview. Live calls pending.",href:"#/party-line"},board:{title:"Message Board",kicker:"Public posts & replies",detail:"Short posts, replies and reposts from the community · TEST MODE",href:"#/posts"},livechat:{title:"Live Chat Room",kicker:"Chat during streams",detail:"Chat alongside live rooms · TEST MODE preview",href:"#/live"},servers:{title:"Community Servers",kicker:"Servers & channels",detail:"PIKK Lounge channel rooms and topic communities · TEST MODE",href:"#/community",extra:["#/communities","Browse communities"]}};function Pb(){return`<section class="pikk-hub" id="home-hub" aria-label="PIKK community">${Ab.map(t=>{const s=Tb[t],a=`<p class="kicker">${l(s.kicker)}</p><h3>${l(s.title)}</h3><p>${l(s.detail)}</p>`;return s.soon?`<div class="card pikk-hub-card is-soon" id="home-${t}" data-hub="${t}" data-coming-soon role="button" tabindex="0">${a}<span class="chip">Coming soon</span></div>`:`<div class="card pikk-hub-card" id="home-${t}" data-hub="${t}">${a}<div class="row wrap"><a class="btn primary" href="${s.href}">Open ${l(s.title)}</a>${s.extra?`<a class="btn ghost" href="${s.extra[0]}">${l(s.extra[1])}</a>`:""}</div></div>`}).join("")}</section>`}typeof document<"u"&&document.addEventListener("click",e=>{var i,n,o,r;const t=(n=(i=e.target).closest)==null?void 0:n.call(i,"[data-psv]");if(!t)return;const s=(o=t.closest(".pikk-psv"))==null?void 0:o.querySelector("[data-psv-track]");if(!s)return;const a=((r=s.querySelector(".pikk-psv-slide"))==null?void 0:r.getBoundingClientRect().width)||240;s.scrollBy({left:Number(t.dataset.psv)*(a+12),behavior:"smooth"})});const Ib={Explore:"🧭","Shorts / Clips":"▶",Music:"🎵",Videos:"🎬",Posts:"📸",Live:"🔴","PIKK Lounge":"💬",Vault:"🔐",Marketplace:"🛍️",Missions:"🎯"},Xi=[{id:"toplive",label:"Top live"},{id:"videos",label:"Videos"},{id:"rising",label:"Rising"},{id:"hot",label:"Hot lives"},{id:"songs",label:"Songs"}],Mb=8e3,Ko="dbs_home_stage_v2",Lb=["dbs_home_stage"],tp='<span class="chip pikk-example-tag" title="Example data · not real viewers">Example</span>';function sp(e){const t=Number(e)||0;return t>=1e3?`${(t/1e3).toFixed(t>=1e4?0:1)}k`:String(t)}function mi(e){return e?!!(e.house||e.hostId==="dbs"||e.hostName==="DatBoiSkeet"):!1}function Vl(e){return e?!!(e.house||e.userId==="dbs"||e.username==="DatBoiSkeet"):!1}function _b(e=3){const t=ti(),s=t.filter(n=>!mi(n)),a=t.filter(n=>mi(n)),i=s.slice(0,Math.max(2,e-1));for(a[0]&&i.push(a[0]);i.length<e&&s[i.filter(n=>!mi(n)).length];){const n=s[i.filter(o=>!mi(o)).length];if(!n||i.includes(n))break;i.push(n)}return i.slice(0,e)}function Db(e=4){const t=pu(Math.max(8,e+4)),s=t.filter(n=>!Vl(n)),a=t.filter(n=>Vl(n)),i=[...s.slice(0,3)];a[0]&&i.push(a[0]);for(const n of s.slice(3)){if(i.length>=e)break;i.includes(n)||i.push(n)}for(const n of a.slice(1)){if(i.length>=e)break;i.includes(n)||i.push(n)}return i.slice(0,e)}const Ob=["Just Chatting","Gaming","IRL","Basketball","Football","Tennis","Podcasts & Talk Shows","Food & Cooking","Fitness","Business & Money Talk","Education","Documentaries","Reactions & Commentary","Music","Comedy & Roast Battles","City Connect"];function ap(){const e=D().live;return`${e&&!e.endedAt?Kr(e):'<p class="muted">No verified active broadcasts available. Explore a live topic or start a test stream.</p>'}
    <div class="pikk-home-live-topics">${Ob.map(t=>`<a class="btn ghost" href="#/live?tab=channels&category=${encodeURIComponent(t)}">${l(t)}</a>`).join("")}</div>`}function Kr(e,{rising:t=!1}={}){const s=e.house?"House":t?"Rising":"Hot",a=Number(e.viewers)||0,i=sp(a),n=t&&e.playbacksToday!=null?` · ~${l(String(e.playbacksToday))} playbacks today`:"";return`
    <a class="home-live-card" href="#/live">
      <div class="live-hoodie" aria-hidden="false">
        <span class="live-hoodie-pill">LIVE</span>
        <span class="live-hoodie-viewers" title="${l(i)} watching · example">${l(i)}</span>${tp}
      </div>
      <div class="home-live-top">
        <span class="home-live-dot" aria-hidden="true"></span>
        <strong>@${l(e.hostName)}</strong>
        <span class="chip home-live-chip">${l(s)}</span>
      </div>
      <div class="home-live-title">${l(e.title||"Live now")}</div>
      <div class="home-live-stats muted">
        ${l(i)} watching (example) · ${l(String(e.giftsTotal||0))} gifts
        ${n}
      </div>
      <div class="home-live-score muted">Score ${l(String(e.score||0))} · TEST MODE seed</div>
    </a>`}function qb(e){return e.mediaType==="video"?"Video":e.image||e.mediaType==="image"?"Pic":"Post"}function Rb(e){if(!e)return"";const t=Number(e.playsToday)||0,s=t>=1e3?`${(t/1e3).toFixed(t>=1e4?0:1)}k`:String(t),a=e.cover?`<img class="la-thumb" src="${l(e.cover)}" alt="" loading="lazy" />`:'<span class="la-thumb la-thumb-empty" aria-hidden="true">♪</span>',i=e.demo?" · DEMO seed":"";return`
    <li class="la-row la-song">
      <a class="la-main" href="#/music">
        ${a}
        <span class="la-body">
          <strong>${l(e.title||"Track")}</strong>
          <span class="la-preview">${l(e.artist||"DatBoiSkeet")} · ${l(s)} plays today${l(i)}</span>
          <span class="la-stats muted">${l(e.status||"Music")} · ${l(e.day||"today")}</span>
        </span>
      </a>
      <span class="chip la-chip-played">Most played · today</span>
    </li>`}function Kb(e){const t=Number(e.viewers)||0,s=sp(t),a=e.house?"House":"Hot";return`
    <li class="la-row la-live">
      <a class="la-main" href="#/live">
        <span class="la-hoodie" aria-label="Live · ${l(s)} watching (example data)">
          <span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span>
          <span class="live-hoodie-viewers">${l(s)}</span>${tp}
        </span>
        <span class="la-body">
          <strong>@${l(e.hostName)}</strong>
          <span class="la-preview">${l(e.title||"Live now")}</span>
          <span class="la-stats muted">${l(s)} watching (example) · ${l(String(e.giftsTotal||0))} gifts · score ${l(String(e.score||0))}</span>
        </span>
      </a>
      <span class="chip">${l(a)}</span>
    </li>`}function Nb(e){const t=e.postId||e.id,s=qb(e),a=e.image?`<img class="la-thumb" src="${l(e.image)}" alt="" loading="lazy" />`:`<span class="la-thumb la-thumb-empty" aria-hidden="true">${l(((e.username||"?")[0]||"?").toUpperCase())}</span>`,i=e.house?" · house":"";return`
    <li class="la-row la-post">
      <a class="la-main" href="#/posts?focus=${l(t)}">
        ${a}
        <span class="la-body">
          <strong>@${l(e.username||"creator")}</strong>
          <span class="la-preview">${l((e.preview||e.text||"Hot post").slice(0,72))}</span>
          <span class="la-stats muted">♥ ${l(String(e.likes||0))} · 💬 ${l(String(e.comments||0))} · ↗ ${l(String(e.shares||0))} · score ${l(String(e.score||0))}${l(i)}</span>
        </span>
      </a>
      <span class="chip">${l(s)}</span>
    </li>`}function Bb(e){const t=e.coverRef&&!String(e.coverRef).startsWith("idb:")?e.coverRef:"";return`
    <li class="la-row la-pic">
      <a class="la-main" href="#/posts">
        ${t?`<img class="la-thumb" src="${l(t)}" alt="" loading="lazy" />`:'<span class="la-thumb la-thumb-empty" aria-hidden="true">📷</span>'}
        <span class="la-body">
          <strong>${l(e.title||"Picture")}</strong>
          <span class="la-preview">${l(e.artist||"DatBoiSkeet")} · from Admin catalog</span>
          <span class="la-stats muted">High-engagement pic · TEST MODE</span>
        </span>
      </a>
      <span class="chip">Pic</span>
    </li>`}function jb(){for(const e of Lb){try{sessionStorage.removeItem(e)}catch{}try{localStorage.removeItem(e)}catch{}}try{localStorage.removeItem(Ko)}catch{}}function ip(){jb();try{const e=sessionStorage.getItem(Ko);if(Xi.some(t=>t.id===e))return e}catch{}return"toplive"}function Fb(e){try{sessionStorage.setItem(Ko,e)}catch{}}function Zi(e){return Math.round(Number(e||0)*50).toLocaleString()+" coins"}function Ub(e){const t=Math.max(0,e-Date.now()),s=Math.floor(t/36e5),a=Math.floor(t%36e5/6e4);return t<=0?"Ended":`${s}h ${a}m left`}function Gb(e){const t=Number(e==null?void 0:e.targetAmount)>0,s=t?Math.min(100,Math.round(e.raised/e.targetAmount*100)):0;return`<a class="home-goal-slim" id="home-app-goal" href="#/donate" aria-label="PIKK Community Donations${t?" · "+s+"% funded":""}. Open Donate">
    <span class="home-goal-slim-label"><strong>PIKK Community Donations</strong><small>${t?`${l(e.name)} · ${Zi(e.raised)} of ${Zi(e.targetAmount)} · TEST MODE`:"Support PIKK · demo coins"}</small></span>
    ${t?`<span class="home-goal-slim-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s}"><span style="width:${s}%"></span></span>`:""}
    <span class="btn primary home-goal-slim-btn">Donate</span>
  </a>`}function np(e){if(!e)return'<p class="muted" style="margin:0">No daily app goal right now.</p>';const t=Number(e.targetAmount)>0,s=t?Math.min(100,Math.round(e.raised/e.targetAmount*100)):0;return`
    ${t?`<div class="home-goal-head"><strong class="home-goal-name">${l(e.name)}</strong>
      <span class="chip home-goal-time" id="homeGoalTimeLeft">${Ub(e.endsAt)}</span></div>
    <div class="home-goal-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s}">
      <div class="home-goal-fill" style="width:${s}%"></div></div>
    <p class="muted home-goal-amounts" style="margin:6px 0 10px">${Zi(e.raised)} raised of ${Zi(e.targetAmount)} · ${s}%</p>`:'<p class="muted">Support PIKK with any amount of demo coins. No community target is set.</p>'}
    <div class="row wrap" style="gap:8px">
      ${[50,100,250].map(a=>`<button type="button" class="btn ghost home-goal-donate" data-goal-id="${l(e.id)}" data-coins="${a}">Donate ${a} coins · USD ${(a/50).toFixed(2)} demo</button>`).join("")}
      <form class="home-goal-custom-form" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:end">
        <label style="flex:1;min-width:125px">Custom coins
          <input class="home-goal-custom-coins" type="number" inputmode="numeric" min="1" max="1000000" step="1" required placeholder="Enter coins" style="width:100%" />
        </label>
        <output class="home-goal-usd" aria-live="polite">USD estimate: $0.00</output>
        <button type="submit" class="btn primary">Donate custom</button>
      </form>
    </div>`}function Vb(){var T;const e=Gm.map(P=>`
    <a class="preview-card" href="#${P.route}${P.hash?"#"+P.hash:""}">
      <span class="pc-icon" aria-hidden="true">${Ib[P.title]||"◆"}</span>
      <strong>${l(P.title)}</strong>
      <span class="muted">${l(P.blurb)}</span>
    </a>`).join(""),t=_s.map(P=>`
    <a class="cover-card" href="#/music">
      <div class="cover-frame">
        <span class="badge-cs">${l(P.status)}</span>
        <img src="${l(P.cover)}" alt="${l(P.title)}" loading="lazy" />
      </div>
      <div class="t">${l(P.title)}</div>
      <div class="sub">${l(P.artist)}</div>
    </a>`).join(""),s=ge.filter(P=>(P.category||"Music Videos")==="Music Videos"),a=s.filter(P=>P.featured),i=[...a,...s.filter(P=>!a.includes(P))],n=i.slice(0,10),o=n[0]||s[0]||ge[0],r=to[0];n.map(P=>`
    <div class="vid">
      <a class="thumb" href="${l(P.youtube)}" target="_blank" rel="noopener" aria-label="Play ${l(P.title)}"><span>▶</span></a>
      <div>
        <strong>${l(P.title)}</strong>
        <div class="muted" style="font-size:12px;margin-top:4px">
          <a href="${l(P.youtube)}" target="_blank" rel="noopener">Watch on YouTube</a>
          · <a href="#/videos">Embed on Videos</a>
        </div>
      </div>
    </div>`).join("");const c=n.map((P,ke)=>`
    <button type="button" class="mv-pick${ke===0?" on":""}" data-embed="${l(P.embed)}" data-title="${l(P.title)}" data-yt="${l(P.youtube)}">
      <span class="mv-pick-play" aria-hidden="true">▶</span>
      <span class="mv-pick-t">${l(P.title)}</span>
    </button>`).join("");r&&`${l($t(r.embed))}${l(r.title)}${l(r.youtube)}`;const u=ps({publishedOnly:!0,types:["picture"]}).map(P=>`
    <div class="cover-card catalog-admin-home" data-id="${l(P.id)}">
      <div class="cover-frame">
        <span class="badge-cs">From Admin</span>
        <img data-idb-src="${l(P.coverRef&&P.coverRef.startsWith("idb:")?P.coverRef:"")}" src="${l(P.coverRef&&!P.coverRef.startsWith("idb:")?P.coverRef:"")}" alt="${l(P.title)}" loading="lazy" />
      </div>
      <div class="t">${l(P.title)}</div>
      <div class="sub">${l(P.artist)}</div>
    </div>`).join("");ps({publishedOnly:!0,types:["video"]}).slice(0,3).map(P=>`
    <div class="vid catalog-admin-home" data-id="${l(P.id)}">
      <a class="thumb" href="${l(P.youtube||"#/videos")}" ${P.youtube?'target="_blank" rel="noopener"':""}><span>▶</span></a>
      <div>
        <strong>${l(P.title)}</strong>
        <div class="muted" style="font-size:12px;margin-top:4px">${l(P.artist)} · Admin</div>
      </div>
    </div>`).join("");const p=D().live,f=p&&!p.endedAt?`<li class="la-row la-session"><a class="la-main" href="#/live"><span class="la-hoodie" aria-label="Live now"><span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span><span class="live-hoodie-viewers">Demo · no real viewers</span></span><span class="la-body"><strong>@${l(p.hostName)}</strong><span class="la-preview">${l(p.title||"Live now")}</span><span class="la-stats muted">${l(String(p.viewers||0))} watching · your session</span></span></a><span class="chip">Live</span></li>`:"",v=fu(),b=Rb(v),y=_b(3),k=Db(4),S=ps({publishedOnly:!0,types:["picture"]}).slice(0,2),E=y.map(Kb).join(""),w=k.map(Nb).join(""),C=S.map(Bb).join(""),$=`${b}${f}${E}${w}${C}
        <li class="la-row la-kicker"><span class="la-main la-kicker-main"><span class="la-body"><strong>Ladies Only</strong><span class="la-preview">Art live on Music · playback when it drops</span></span></span><span class="chip">Music</span></li>
        <li class="la-row la-kicker"><a class="la-main" href="#/restream"><span class="la-body"><strong>PIKK Restream</strong><span class="la-preview">Stream to YouTube, TikTok, Twitch &amp; more — free inside PIKK</span></span></a><span class="chip">Restream</span></li>${!b&&!E&&!w&&!C&&!f?'<li class="la-row"><span class="la-main la-kicker-main"><span class="la-body"><span class="la-preview muted">No hot activity yet — engage on Posts / go Live to spike the feed.</span></span></span><span class="chip">TEST</span></li>':""}`,_=ip(),x=Xi.map(P=>`
    <button type="button" class="home-stage-tab${P.id===_?" on":""}" role="tab"
      aria-selected="${P.id===_?"true":"false"}" data-stage="${P.id}" id="stage-tab-${P.id}">
      ${l(P.label)}
    </button>`).join(""),O=ti().slice(0,5),B=Qg().slice(0,5),j=O.map(P=>Kr(P)).join("")||'<p class="muted">No hot lives yet — seed from Live / Hot Feed.</p>',R=B.map(P=>Kr(P,{rising:!0})).join("")||'<p class="muted">No rising streamers yet.</p>',M=_s.map(P=>`
    <a class="home-song-card" href="#/music">
      <img src="${l(P.cover)}" alt="" loading="lazy" />
      <div>
        <strong>${l(P.title)}</strong>
        <div class="muted" style="font-size:12px">${l(P.artist)} · ${l(P.status)}</div>
        <span class="chip" style="margin-top:6px">Enhancement · Coming Soon</span>
      </div>
    </a>`).join(""),N=ap(),G=`
    <div class="home-stage-panel${_==="toplive"?" on":""}" data-panel="toplive" role="tabpanel" id="homeTopLivePanel" ${_==="toplive"?"":"hidden"}>
      <p class="muted home-stage-lead">Live broadcasts and topics · real broadcasts require a connected streaming provider.</p>
      <div class="home-live-grid" id="homeTopLiveGrid">${N}</div>
      <a class="btn ghost block" href="#/live" style="margin-top:10px">Open Live</a>
    </div>`,F=`
    <div class="home-stage-panel${_==="videos"?" on":""}" data-panel="videos" role="tabpanel" ${_==="videos"?"":"hidden"}>
      <div class="hero-video" id="homeFeaturedVideo">
        <iframe
          id="homeFeaturedIframe"
          src="${l($t(o.embed))}"
          title="${l(o.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          loading="lazy"></iframe>
      </div>
      <div class="hero-caption">
        <strong id="homeFeaturedTitle">${l(o.title)}</strong>
        <a href="#/videos">All videos →</a>
      </div>
      <div class="mv-carousel" role="tablist" aria-label="Official music videos">${c}</div>
    </div>`,V=`
    <div class="home-stage-panel${_==="rising"?" on":""}" data-panel="rising" role="tabpanel" ${_==="rising"?"":"hidden"}>
      <p class="muted home-stage-lead">Rising streamers · mid-tier creators from §38 Hot Feed signals (non-house). TEST MODE seeds.</p>
      <div class="home-live-grid">${R}</div>
      <a class="btn ghost block" href="#/live" style="margin-top:10px">Open Live</a>
    </div>`,W=`
    <div class="home-stage-panel${_==="hot"?" on":""}" data-panel="hot" role="tabpanel" ${_==="hot"?"":"hidden"}>
      <p class="muted home-stage-lead">Hot lives · ranked by viewers + gifts score (house OK). Strong playbacks / spikes from earlier today count.</p>
      <div class="home-live-grid">${j}</div>
      <a class="btn ghost block" href="#/live" style="margin-top:10px">Open Live</a>
    </div>`,Y=`
    <div class="home-stage-panel${_==="songs"?" on":""}" data-panel="songs" role="tabpanel" ${_==="songs"?"":"hidden"}>
      <p class="muted home-stage-lead">Enhancements &amp; songs · Coming Soon covers + featured tracks. Upload &amp; sell on Music when Commerce lands.</p>
      <div class="home-song-grid">${M}
        <a class="home-song-card home-song-promo" href="#/pricing?focus=sell">
          <div class="home-song-promo-icon" aria-hidden="true">♪</div>
          <div>
            <strong>Sell your music on PIKK</strong>
            <div class="muted" style="font-size:12px">Artists &amp; producers · creator-friendly · DEMO</div>
          </div>
        </a>
      </div>
      <div class="row wrap" style="gap:8px;margin-top:10px">
        <a class="btn ghost" href="#/music">Music</a>
        <a class="btn ghost" href="#/pricing?focus=sell">Start selling</a>
      </div>
    </div>`,J=`
    <div class="home-stage card" id="homeFeaturedStage" data-active="${l(_)}">
      <div class="home-stage-head">
        <div>
          <p class="kicker" style="margin:0">Featured stage</p>
          <h2 class="home-stage-title">Top live · Videos · Rising · Hot · Songs</h2>
        </div>
        <a class="btn ghost" href="#/live?tab=categories">View more Live →</a><span class="chip chip-audit">TEST MODE · auto-cycle</span>
      </div>
      <div class="home-stage-tabs" role="tablist" aria-label="Featured stage">${x}</div>
      <div class="home-stage-panels">
        ${G}
        ${F}
        ${V}
        ${W}
        ${Y}
      </div>
    </div>`,X=`
    <div class="card home-sell-promo" id="home-creator-sell-promo">
      <p class="kicker">Creators · sell on PIKK</p>
      <div class="home-sell-title-row">
        <h3 style="margin:0">Upload music, videos, beats &amp; list merch</h3>
        <span class="badge-cs badge-cs-inline" id="home-sell-coming-soon">Coming Soon</span>
      </div>
      <p style="margin:0 0 8px">Artists and producers can sell <strong>music, videos, beats,</strong> and merch on PIKK. We keep a fair, creator-friendly cut — and merch runs on <strong>your</strong> payments (PIKK is not the merchant of record).</p>
      <p class="muted" style="margin:0 0 12px;font-size:12px">Rules, fees, and the apply form live on Pricing — tap below. No fee numbers on Home.</p>
      <div class="row wrap" style="gap:8px;margin-top:4px">
        <a class="btn primary" href="#/pricing?focus=sell">Start selling · rules &amp; fees</a>
        <a class="btn ghost" href="#/music">Music</a>
        <a class="btn ghost" href="#/videos">Videos</a>
        <a class="btn ghost" href="#/music">Beats</a>
        <a class="btn ghost" href="#/merch">Merch</a>
      </div>
      <p class="chip" style="margin-top:10px">TEST MODE · no payment processing</p>
    </div>`,re=Gb(Ui()),je=i.slice(0,12).map((P,ke)=>{const li=new URL(P.youtube).searchParams.get("v")||"",cl=li?`https://i.ytimg.com/vi/${encodeURIComponent(li)}/hqdefault.jpg`:"";return`<a class="pikk-home-media-card ${ke<2?"is-featured":""}" href="${l(P.youtube)}" target="_blank" rel="noopener noreferrer"
       aria-label="Watch ${l(P.title)} on YouTube">
       ${cl?`<img src="${l(cl)}" alt="" loading="${ke<2?"eager":"lazy"}" decoding="async" referrerpolicy="no-referrer"/>`:'<span class="pikk-home-media-fallback" aria-hidden="true">♫</span>'}
       <span class="pikk-home-media-shadow"></span>
       <span class="pikk-home-media-badge">▶ OFFICIAL VIDEO</span>
       <span class="pikk-home-media-title">${l(P.title)}</span>
     </a>`}).join(""),Tt=[...lt.map(P=>P.cover),..._s.slice(0,4).map(P=>P.cover)].filter(Boolean),es=[{label:"For You",href:"#/explore"},{label:"Following",href:"#/posts"},{label:"Music",href:"#/music"},{label:"Nearby",href:"#/connect"},{label:"Live",href:"#/live"}],ft=D().live,Pt=!!(D().user&&ft&&!ft.endedAt&&ft.hostId===D().user.id),ts=Pt?"LIVE · TEST":"Live rooms",oe=n.slice(0,6).map(P=>{const ke=new URL(P.youtube).searchParams.get("v");return{label:P.title,href:P.youtube,cover:ke?`https://i.ytimg.com/vi/${encodeURIComponent(ke)}/hqdefault.jpg`:"",external:!0}}),ze=[...es,...oe].map((P,ke)=>`
    <a class="pikk-home-circle" href="${l(P.href)}" ${P.external?'target="_blank" rel="noopener noreferrer"':""} aria-label="Open ${l(P.label)}">
      <span class="pikk-home-circle-ring"><span class="pikk-home-circle-avatar" aria-hidden="true">${l(P.label.charAt(0))}</span>${P.cover||Tt[ke]?`<img src="${l(P.cover||Tt[ke])}" alt="" loading="lazy" decoding="async"/>`:""}</span>
      ${P.label==="Live"?`<small class="pikk-rail-tag${Pt?" is-live-test":""}">${l(ts)}</small>`:`<small class="pikk-rail-tag">${l(Pv(P))}</small>`}
      <span>${l(P.label)}</span>
    </a>`).join(""),ri=`
    <section class="pikk-home-visual" id="pikkHomeVisual" aria-labelledby="pikkHomeVisualTitle">
      <div class="pikk-home-visual-top">
        <div><p class="kicker">PIKK DISCOVER · ONE APP</p><h2 id="pikkHomeVisualTitle">Your music. <span>Your world.</span></h2><p class="pikk-premium-home-lead">Discover music, meet people and find what’s happening.</p></div>
        <div class="row wrap"><a class="btn primary" href="#/live?go=1">Go Live</a><a href="#/explore" class="pikk-home-visual-more">Explore ↗</a></div>
      </div>
      <nav class="pikk-premium-shortcuts" aria-label="Popular destinations"><a href="#/interests"><span aria-hidden="true">✦</span><strong>My interests</strong><small>Make PIKK yours</small></a><a href="#/posts?tab=artists"><span aria-hidden="true">♫</span><strong>Artists</strong><small>Discover new voices</small></a><a href="#/live"><span aria-hidden="true">◉</span><strong>Find live room</strong><small>Browse live categories</small></a><a href="#/explore"><span aria-hidden="true">⌕</span><strong>Explore</strong><small>Discover all of PIKK</small></a></nav>
      <div class="pikk-story-divider"><strong>Stories &amp; picks</strong><div class="pikk-story-scroll-actions"><a href="#/story">View stories ›</a><button type="button" data-story-prev aria-label="Scroll stories left" aria-controls="pikkHomeStoryRail">‹</button><button type="button" data-story-next aria-label="Scroll stories right" aria-controls="pikkHomeStoryRail">›</button></div></div>
      <nav id="pikkHomeStoryRail" class="pikk-home-circle-strip" tabindex="0" aria-label="Browse PIKK stories and house picks; swipe or use the scroll arrows">
        <a class="pikk-home-circle pikk-home-circle-me" href="#/posts?compose=1" aria-label="Create a post on PIKK">
          <span class="pikk-home-circle-ring"><span class="pikk-home-circle-avatar" aria-hidden="true"><svg viewBox="0 0 24 24" width="40" height="40"><circle cx="12" cy="8.5" r="4" fill="currentColor"/><path d="M4 21c1.4-4.2 4.6-6.3 8-6.3s6.6 2.1 8 6.3" fill="currentColor"/></svg></span>${(T=D().user)!=null&&T.avatar?`<img src="${l(D().user.avatar)}" alt="" loading="lazy" decoding="async"/>`:""}<span class="pikk-home-circle-plus" aria-hidden="true">+</span></span><span>Create</span>
        </a>
        <a class="pikk-home-circle pikk-home-story-add" href="#/story" aria-label="Add a story"><span class="pikk-home-circle-ring"><span class="pikk-home-circle-avatar" aria-hidden="true">＋</span></span><span>Add Story</span></a>
        ${ze}
      </nav>
      ${Cb()}
      <div class="publisher-grid" data-daily-highlights></div>
      <nav class="pikk-home-filterbar" aria-label="Discover categories">
        <a class="is-current" href="#/explore">All</a>
        <a href="#/videos">Videos</a>
        <a href="#/music">Music</a>
        <a href="#/posts">Photos</a>
        <a href="#/live">Live</a>
        <a href="#/shop">Shop</a>
        <a href="#/dating">Dating</a>
        <a class="pikk-home-promote" href="#/promote">Promote</a>
      </nav>
      <div class="pikk-home-media-grid" aria-label="Official DatBoiSkeet video selections">
        ${je}
      </div>
      <div class="pikk-home-media-footer">
        <p class="muted">Real official releases · Video thumbnails from YouTube · No fabricated views or live counts</p>
        <a href="#/videos">View more videos →</a>
      </div>
    </section>`,oi=`
    ${re}
    ${ri}
    ${J}
    <section class="card home-discovery-strip" aria-label="Explore news and conversations"><p class="kicker">News and conversations</p><div class="pikk-section-heading"><h2>What's happening</h2><a class="btn ghost" href="#/directory">View more →</a></div><div class="grid-2">
      ${[["Girl Talk","Women’s lifestyle, wellness & conversations","#/girl-talk"],["Money Watch","Market discussion, business & crypto","#/money-watch"],["Men’s Room","Lifestyle, fitness & conversations","#/mens-room"],["World news","Politics and international events","#/talk?topic=news-world"],["Entertainment","Music, film and culture","#/talk?topic=entertainment"],["Tech news","Devices and innovation","#/talk?topic=news-technology"],["AI & coding","Prompts, agents and tools","#/ai-hub"],["Party Line","Find your state room","#/party-line"],["Camera Studio","Try original PIKK effects","#/camera-studio"],["Sports Central","Sports discussion","#/live?tab=categories"],["Creator Studio","Create posts, pictures and shorts","#/posts?compose=1"],["PIKK Lounge","Chat and communities","#/community"],["Games & battles","Arcade and competition","#/games"],["Marketplace","Shop & discover","#/marketplace"],["Education","Learning and discussion","#/topics"],["Donate & gifts","Support creators · test coins","#/donate"]].map(([P,ke,li])=>`<a class="preview-card" href="${li}"><strong>${l(P)}</strong><span class="muted">${l(ke)}</span></a>`).join("")}
    </div><p class="muted">Community discussions</p></section>
    ${ob()}
    ${yb()}
    ${$b()}
    <section class="pikk-home-discover" aria-label="PIKK quick discovery">
      <div class="pikk-home-discover-heading">
        <div><p class="kicker">Your world on PIKK</p><h2>Discover what’s happening</h2></div>
        <a href="#/explore" class="pikk-home-explore-cta" aria-label="Open Explore search">⌕ Explore all</a>
      </div>
      <nav class="pikk-home-discover-links" aria-label="Explore PIKK categories">
        <a href="#/live"><span aria-hidden="true">●</span> Live</a>
        <a href="#/videos"><span aria-hidden="true">▶</span> Videos</a>
        <a href="#/music"><span aria-hidden="true">♫</span> Music</a>
        <a href="#/posts"><span aria-hidden="true">▧</span> Posts</a>
        <a href="#/community"><span aria-hidden="true">♧</span> Community</a>
        <a href="#/games"><span aria-hidden="true">♜</span> Arcade</a>
      </nav>
    </section>



    ${X}

    <section class="home-arcade card" id="homeArcade" aria-label="PIKK Games featured slideshow">
      <div class="home-arcade-top">
        <div><p class="kicker">Discover the arcade</p><h2>15 GAMES. ONE PIKK.</h2></div>
        <a href="#/games" class="btn ghost">All games →</a>
      </div>
      <div class="home-arcade-stage" aria-live="off">
        ${dt.map((P,ke)=>`<article class="home-arcade-slide pikk-game-${l(P.theme)}" data-game-slide="${ke}" ${ke?"hidden":""}>
          <div class="home-arcade-image">${P.artwork?`<img src="${l(ja(P))}" alt="" loading="lazy" decoding="async" />`:`<span class="home-arcade-symbol" aria-hidden="true">${P.icon}</span>`}</div>
          <div class="home-arcade-info">
            <span class="chip">GAME ${ke+1} OF 15 · COMING SOON</span>
            <h3>${l(P.name)}</h3>
            <p>${l(P.description)}</p>
            <small>${l(P.players)} ${P.players==="1"?"Player":"Players"} · Preview only</small>
            <a class="btn primary" href="${l(P.href||"#/games")}">View in Arcade</a>
          </div>
        </article>`).join("")}
      </div>
      <div class="home-arcade-controls">
        <button type="button" class="btn ghost" data-arcade-prev aria-label="Previous game">‹</button>
        <span id="homeArcadePosition" aria-live="polite">1 / 15</span>
        <button type="button" class="btn ghost" data-arcade-next aria-label="Next game">›</button>
      </div>
      <p class="muted" style="font-size:11px;margin:8px 0 0">Concept previews · Games are not playable yet</p>
    </section>



    <p class="kicker">Coming Soon</p>
    <h2 style="margin:0 0 8px;font-size:15px;text-transform:uppercase;letter-spacing:.04em">Upcoming Releases</h2>
    <div class="cover-row" style="margin-bottom:18px">${t}${u}</div>

    <p class="kicker">DatBoiSkeet Network</p>
    <h2 style="margin:0 0 8px;font-size:15px;text-transform:uppercase;letter-spacing:.04em">Explore PIKK</h2>
    <div class="section-swipe" style="margin-bottom:18px">${e}</div>

    ${Pb()}
    ${Ws()}

    <div class="card live-activity" id="home-live-activity">
      <div class="live-activity-head">
        <h3><span class="dot" aria-hidden="true"></span> Live activity</h3>
        <span class="chip">TEST MODE</span>
      </div>
      <p class="muted live-activity-lead">Most played today · hot lives · high-engagement posts from creators &amp; community · house updates.</p>
      <ul class="list-plain live-activity-list">
        ${$}
      </ul>
      <div class="row wrap live-activity-links">
        <a class="btn ghost" href="#/music">Music</a>
        <a class="btn ghost" href="#/live">Live</a>
        <a class="btn ghost" href="#/posts">Posts · Hot</a>
      </div>
    </div>
    ${ib()}
  `;return L("Home",oi,{lead:"Discover music, videos, communities, culture, games, shopping and creator tools — all in one PIKK. Features in development are marked TEST MODE or Planned."})}function Hb(e){var $,_,x,O,B,j;rb(e),Ys(e);const t=e.querySelector("#pikkHomeStoryRail");if(t){for(const F of t.querySelectorAll(".pikk-home-circle-ring img"))F.addEventListener("error",()=>F.remove(),{once:!0}),F.complete&&!F.naturalWidth&&F.remove();const R=e.querySelector("[data-story-prev]"),M=e.querySelector("[data-story-next]"),N=()=>{R.disabled=t.scrollLeft<=1,M.disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-2},G=F=>{var V,W;return t.scrollBy({left:F*Math.max(90,t.clientWidth*.75),behavior:(W=(V=window.matchMedia)==null?void 0:V.call(window,"(prefers-reduced-motion: reduce)"))!=null&&W.matches?"instant":"smooth"})};if(R.addEventListener("click",()=>G(-1)),M.addEventListener("click",()=>G(1)),t.addEventListener("scroll",N,{passive:!0}),t.addEventListener("keydown",F=>{F.target===t&&["ArrowLeft","ArrowRight"].includes(F.key)&&(F.preventDefault(),G(F.key==="ArrowLeft"?-1:1))}),typeof ResizeObserver<"u"){const F=new ResizeObserver(N);F.observe(t);const V=new MutationObserver(()=>{t.isConnected||(F.disconnect(),V.disconnect())});V.observe(document.body,{childList:!0,subtree:!0})}N()}const s=e.querySelector("#homeArcade");if(s){const R=[...s.querySelectorAll("[data-game-slide]")],M=s.querySelector("#homeArcadePosition");let N=0,G=null;const F=(_=($=window.matchMedia)==null?void 0:$.call(window,"(prefers-reduced-motion: reduce)"))==null?void 0:_.matches,V=J=>{N=(J+R.length)%R.length,R.forEach((X,re)=>{X.hidden=re!==N}),M&&(M.textContent=`${N+1} / ${R.length}`)},W=()=>{G!==null&&clearInterval(G),G=null};(x=s.querySelector("[data-arcade-prev]"))==null||x.addEventListener("click",()=>{W(),V(N-1)}),(O=s.querySelector("[data-arcade-next]"))==null||O.addEventListener("click",()=>{W(),V(N+1)}),F||(G=setInterval(()=>{if(!document.body.contains(s)){W();return}document.visibilityState==="visible"&&V(N+1)},6500));const Y=new MutationObserver(()=>{document.body.contains(s)||(W(),Y.disconnect())});Y.observe(document.body,{childList:!0,subtree:!0})}rp(e),gb(e);const a=e.querySelector(".page-head");if(a){a.querySelectorAll(".badge-phase, a.badge-phase, .live-hoodie-pill, .live-hoodie").forEach(M=>{M.remove()}),a.querySelectorAll("a, span, button").forEach(M=>{const N=(M.textContent||"").replace(/\s+/g," ").trim();(/^●?\s*LIVE$/i.test(N)||N==="LIVE")&&M.remove()});const R=a.querySelector("h1");R&&[...R.children].forEach(M=>{const N=(M.textContent||"").replace(/\s+/g," ").trim();(/LIVE/i.test(N)||M.classList.contains("badge-phase")||M.classList.contains("live-hoodie-pill"))&&M.remove()})}e.querySelectorAll("[data-idb-src]").forEach(async R=>{const M=R.getAttribute("data-idb-src");if(!M)return;const N=await Nn(M);N&&(R.tagName==="IMG"||R.tagName==="VIDEO"||R.tagName==="AUDIO")&&(R.src=N)});const i=e.querySelector("#homeFeaturedIframe"),n=e.querySelector("#homeFeaturedTitle");e.querySelectorAll(".mv-pick").forEach(R=>{R.addEventListener("click",()=>{e.querySelectorAll(".mv-pick").forEach(N=>N.classList.remove("on")),R.classList.add("on");const M=R.dataset.embed||"";i&&M&&(Yv(i),i.removeAttribute("data-dbs-yt-bound"),i.src=M+(M.includes("?")?"&":"?")+"rel=0",i.title=R.dataset.title||"",Gu(i)),n&&(n.textContent=R.dataset.title||"")})}),On(e);const o=e.querySelector("#bwPreviewVideo"),r=e.querySelector("#bwPreviewPlay");if(o){const R=()=>{if(!r)return;const M=o.paused||o.ended;r.hidden=!M,r.setAttribute("aria-hidden",M?"false":"true")};r==null||r.addEventListener("click",M=>{M.preventDefault(),o.play().catch(()=>{})}),o.addEventListener("play",()=>{Us(),R()}),o.addEventListener("pause",()=>{Et(),R()}),o.addEventListener("ended",()=>{Et(),R()}),o.addEventListener("pointerdown",()=>{o.paused||Us()}),R()}const c=2e4;function d(){const R=e.querySelector("#homeTopLiveGrid");return!R||!document.body.contains(R)?!1:(R.innerHTML=ap(),!0)}let u=setInterval(()=>{d()||(clearInterval(u),u=null)},c);const m=()=>{document.visibilityState==="visible"&&d()};document.addEventListener("visibilitychange",m),window.addEventListener("focus",d);const p=e.querySelector("#homeFeaturedStage");if(!p){const R=new MutationObserver(()=>{document.body.contains(e)||(u&&clearInterval(u),document.removeEventListener("visibilitychange",m),window.removeEventListener("focus",d),R.disconnect())});R.observe(document.body,{childList:!0,subtree:!0});return}const f=[...e.querySelectorAll(".home-stage-tab")],v=[...e.querySelectorAll(".home-stage-panel")];let b=!1,y=null;const k=typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||document.documentElement.classList.contains("reduce-motion")||((j=(B=document.body)==null?void 0:B.classList)==null?void 0:j.contains("reduce-motion"));function S(R){Xi.some(M=>M.id===R)||(R="toplive"),p.dataset.active=R,Fb(R),f.forEach(M=>{const N=M.dataset.stage===R;M.classList.toggle("on",N),M.setAttribute("aria-selected",N?"true":"false")}),v.forEach(M=>{const N=M.dataset.panel===R;M.classList.toggle("on",N),N?M.removeAttribute("hidden"):M.setAttribute("hidden","")})}function E(){const R=Xi.map(G=>G.id),M=p.dataset.active||"toplive",N=R.indexOf(M);S(R[(N+1)%R.length])}function w(){C(),!(b||k)&&(y=setInterval(E,Mb))}function C(){y&&(clearInterval(y),y=null)}f.forEach(R=>{R.addEventListener("click",()=>{b=!0,C(),S(R.dataset.stage)})});const I=ip()||"toplive";S(I),k||setTimeout(()=>{!document.body.contains(p)||b||w()},1e4);const A=new MutationObserver(()=>{document.body.contains(p)||(C(),u&&(clearInterval(u),u=null),document.removeEventListener("visibilitychange",m),window.removeEventListener("focus",d),A.disconnect())});A.observe(document.body,{childList:!0,subtree:!0})}function rp(e){const t=e.querySelector("#homeAppGoalBody");if(t){const s=()=>{document.body.contains(t)?t.innerHTML=np(Ui()):(clearInterval(i),document.removeEventListener("visibilitychange",a))},a=()=>{document.visibilityState==="visible"&&s()},i=setInterval(s,3e4);document.addEventListener("visibilitychange",a),t.addEventListener("input",n=>{var c;if(!n.target.matches(".home-goal-custom-coins"))return;const o=Number(n.target.value),r=(c=n.target.closest("form"))==null?void 0:c.querySelector(".home-goal-usd");r&&(r.textContent=`USD estimate: ${(Number.isSafeInteger(o)&&o>0&&o<=1e6?o/50:0).toFixed(2)}`)}),t.addEventListener("submit",n=>{var d,u;if(!n.target.matches(".home-goal-custom-form"))return;n.preventDefault();const o=Number((d=n.target.querySelector(".home-goal-custom-coins"))==null?void 0:d.value);if(!Number.isSafeInteger(o)||o<1||o>1e6)return g("Enter 1–1,000,000 whole coins");const r=(u=Ui())==null?void 0:u.id,c=Gi(r,o);g(c!=null&&c.ok?"Custom donation sent · TEST MODE":(c==null?void 0:c.error)==="insufficient"?"Not enough demo coins":(c==null?void 0:c.error)==="signin"?"Sign in first":"Donation unavailable · TEST MODE"),s()}),t.addEventListener("click",n=>{const o=n.target.closest(".home-goal-donate");if(!o)return;const r=Gi(o.dataset.goalId,Number(o.dataset.coins));g(r&&r.ok?`TEST MODE · ${o.dataset.coins} coins donated (no real payment)`:"TEST MODE · donate unavailable"),s()})}}const zb="12a879421e4350e2ac5d51cc7528cafd57bc9baa",Wb=Object.freeze([{title:"Support: Find Answers Faster",detail:"Search help guides with live match counts, clear your search by button or Escape, and browse consistent guide links. Tickets remain saved only on this device; AI agents are not connected.",route:"#/support",pr:276,kind:"SUPPORT · HELP CENTER"},{title:"Support: Accurate Saved-Draft Feedback",detail:"Saving an identical local ticket draft now says it was already saved rather than implying a new support request was submitted. No ticket is sent to staff.",route:"#/support",pr:274,kind:"SUPPORT · LOCAL DRAFTS"},{title:"Support: No Duplicate Drafts",detail:"Repeated saves of the same support issue no longer create duplicate browser-local drafts. Distinct issues can still be saved separately.",route:"#/support",pr:272,kind:"SUPPORT · LOCAL DRAFTS"},{title:"Communities: Accessible Reply Threads",detail:"After posting a local reply, the conversation stays expanded and keyboard focus returns to the correct thread control. Public community hosting is not connected.",route:"#/communities",pr:271,kind:"COMMUNITIES · ACCESSIBILITY"},{title:"Profile: Reliable Member Links",detail:"Follower, following and public-profile links now safely handle usernames and profile IDs containing reserved characters. Account data remains browser-local.",route:"#/profile",pr:270,kind:"PROFILE · NAVIGATION"}]);function Yb(){const e=zb.slice(0,8),t=Wb.map((s,a)=>`
    <article class="pikk-update-card">
      <span class="pikk-update-number" aria-hidden="true">${String(a+1).padStart(2,"0")}</span>
      <div class="pikk-update-card-copy">
        <span class="pikk-update-kind">${l(s.kind)}</span>${a===0?'<span class="pikk-update-latest">Latest release</span>':""}
        <h3>${l(s.title)}</h3>
        <p>${l(s.detail)}</p>
        <div class="pikk-update-links">
          <a class="btn primary" href="${l(s.route)}" aria-label="${l(`See ${s.title} in PIKK`)}">See in PIKK</a>
          <a class="pikk-update-source" href="https://github.com/scrubdup/pikk-app/pull/${s.pr}" target="_blank" rel="noopener noreferrer">Code update #${s.pr}</a>
        </div>
      </div>
    </article>`).join("");return L("PIKK Updates",`
    <section class="pikk-updates-hero" aria-label="PIKK app release information">
      <div>
        <p class="kicker">PIKK · WHAT'S NEW</p>
        <h2>See what changed. <span>Know what loaded.</span></h2>
        <p>Five recent, verified app improvements are below, newest first. Open each updated section to see what shipped. Local demos are not live backend services.</p>
        <div class="pikk-updates-build">
          <span>Version loaded on this device</span>
          <strong id="pikkLoadedBuild" data-build="${l(e)}">${l(e)}</strong>
        </div>
        <div class="pikk-updates-actions">
          <button class="btn primary" type="button" id="pikkUpdatesRefresh">Check for latest version</button>
          <a class="btn ghost" href="#/home">Return home</a>
        </div>
      </div>
      <div class="pikk-updates-hero-mark"><img src="${l(St("brand/pikk-logo-official.png"))}" alt="PIKK official chrome logo" loading="eager"></div>
    </section>
    <section class="pikk-updates-list" aria-label="Recent published updates">
      <h2>Latest verified improvements</h2>
      ${t}
    </section>
    <p class="pikk-updates-note">A refresh reloads this browser's app bundle; it does not clear your account or local demo data. If a change still does not appear, compare the version above with the published source commit.</p>
  `,{lead:"A clear record of recent PIKK improvements."})}function Jb(e){var t;(t=e.querySelector("#pikkUpdatesRefresh"))==null||t.addEventListener("click",()=>{window.location.assign(od(window.location.href))})}const Qb=1200,Xb=250*1024*1024;function Zb({duration:e,size:t,type:s}){return s!=null&&s.startsWith("video/")?!Number.isFinite(t)||t<=0||t>Xb?"Video must be under 250 MB for this device-local preview.":!Number.isFinite(e)||e<=0?"Unable to read video duration. Try another file.":e>Qb?"PIKKUP Phase 1 videos must be 20 minutes or shorter.":"":"Select a supported video file."}function ey(e){return new Promise((t,s)=>{const a=URL.createObjectURL(e),i=document.createElement("video");let n=!1;const o=setTimeout(()=>r(new Error("Video metadata timed out")),12e3);function r(c,d){n||(n=!0,clearTimeout(o),i.removeAttribute("src"),i.load(),URL.revokeObjectURL(a),c?s(c):t(d))}i.preload="metadata",i.onloadedmetadata=()=>r(null,i.duration),i.onerror=()=>r(new Error("Cannot read this video file")),i.src=a})}const op=[{id:"song",label:"Song",acceptCover:"image/*",acceptMedia:"audio/*,.mp3,.m4a,.wav,.aac"},{id:"album",label:"Album",acceptCover:"image/*",acceptMedia:"audio/*,.mp3,.m4a,.wav,.aac"},{id:"video",label:"Video",acceptCover:"image/*",acceptMedia:"video/*,.mp4,.mov,.webm"},{id:"picture",label:"Picture",acceptCover:"image/*",acceptMedia:"image/*"}];function ty(e){return L("Admin",`<div class="card admin-gate">
      <h3>Staff only</h3>
      <p class="muted">The admin dashboard is for PIKK staff. Access comes from your server-verified account role; it cannot be turned on from the browser.</p>
      <p>Signed in as: <strong>${l((e==null?void 0:e.username)||"guest")}</strong>
        ${e?"":'· <a class="btn" href="#/profile">Sign in</a>'}</p>
    </div>
    <div class="card muted">Full team roles, revenue, and moderation ship later phases.</div>`,{lead:"Gated demo dashboard."})}function sy(){return`
  <section class="card admin-add" id="adminAdd">
    <h3>Add Content</h3>
    <p class="muted admin-add-note">PIKKUP preview: video uploads must be 20 minutes or shorter and at most 250 MB. Device-local only, not public hosting. TEST MODE · no backend. Metadata → <code>localStorage dbs_v1.catalog</code>. Files → IndexedDB <code>dbs_media_v1</code>. Works on iPhone Safari &amp; desktop. Large files stay on this device only.</p>

    <div class="admin-type-tabs" role="tablist" aria-label="Content type">${op.map((t,s)=>`<button type="button" class="admin-type-tab${s===0?" on":""}" data-type="${l(t.id)}" role="tab">${l(t.label)}</button>`).join("")}</div>

    <form class="admin-add-form" id="adminAddForm" novalidate>
      <input type="hidden" name="type" id="adminType" value="song" />

      <div class="admin-field">
        <label for="adminTitle">Title *</label>
        <input id="adminTitle" name="title" required maxlength="120" placeholder="Track or release title" autocomplete="off" />
      </div>

      <div class="admin-field">
        <label for="adminArtist">Artist / credit</label>
        <input id="adminArtist" name="artist" maxlength="80" value="DatBoiSkeet" autocomplete="off" />
      </div>

      <div class="admin-field"><label for="adminVideoCategory">Video category (for video entries)</label><select id="adminVideoCategory"><option value="Admin">Uncategorized</option>${eo.map(t=>`<option value="${l(t)}">${l(t)}</option>`).join("")}</select></div>
      <div class="admin-field admin-field-cover">
        <label>Cover / image</label>
        <div class="admin-dropzone" data-zone="cover" tabindex="0">
          <input type="file" id="adminCoverFile" class="admin-file-input" accept="image/*" capture="environment" />
          <p class="admin-dropzone-label"><strong>Tap to upload cover</strong><span class="muted"> · photo library or camera (iPhone) · or paste URL below</span></p>
          <p class="admin-file-name muted" data-for="cover"></p>
        </div>
        <input id="adminCoverUrl" name="coverUrl" type="url" inputmode="url" placeholder="https://… or /music/…" class="admin-url-input" />
      </div>

      <div class="admin-field admin-field-media">
        <label id="adminMediaLabel">Media file (audio / video / image)</label>
        <div class="admin-dropzone" data-zone="media" tabindex="0">
          <input type="file" id="adminMediaFile" class="admin-file-input" accept="audio/*,video/*,image/*,.mp3,.m4a,.wav,.mp4,.mov,.webm" />
          <p class="admin-dropzone-label"><strong>Tap to upload media</strong><span class="muted"> · Files app / Photos on iPhone · desktop drag-drop</span></p>
          <p class="admin-file-name muted" data-for="media"></p>
        </div>
        <input id="adminMediaUrl" name="mediaUrl" type="url" inputmode="url" placeholder="https://… media URL (optional)" class="admin-url-input" />
      </div>

      <div class="admin-field admin-field-youtube">
        <label for="adminYoutube">YouTube link (optional)</label>
        <input id="adminYoutube" name="youtube" type="url" inputmode="url" placeholder="https://www.youtube.com/watch?v=…" />
      </div>

      <div class="admin-field admin-field-streaming" id="adminStreamingFields">
        <label>Streaming links (optional · song/album · official URLs only)</label>
        <p class="muted" style="margin:0 0 8px;font-size:12px">Leave blank if unknown — never invent. Shown on Music · Stream Everywhere when published.</p>
        <div class="admin-stream-grid">
          <input id="adminSpotify" name="spotify" type="url" inputmode="url" placeholder="Spotify https://open.spotify.com/…" />
          <input id="adminApple" name="apple" type="url" inputmode="url" placeholder="Apple Music https://music.apple.com/…" />
          <input id="adminYtm" name="youtubeMusic" type="url" inputmode="url" placeholder="YouTube Music https://music.youtube.com/…" />
          <input id="adminTidal" name="tidal" type="url" inputmode="url" placeholder="Tidal (optional)" />
          <input id="adminAmazon" name="amazon" type="url" inputmode="url" placeholder="Amazon Music (optional)" />
        </div>
      </div>

      <div class="admin-field admin-publish">
        <label class="admin-publish-toggle">
          <input type="checkbox" id="adminPublished" name="published" checked />
          <span>Publish now</span>
        </label>
        <p class="muted">Unpublished items stay admin-only. Published songs/albums appear on Music; videos on Videos &amp; Home; pictures on Home.</p>
      </div>

      <div class="admin-add-actions">
        <button type="submit" class="btn primary" id="adminSave">Save to catalog</button>
        <span class="chip">TEST MODE</span>
      </div>
      <p class="muted admin-add-status" id="adminAddStatus" aria-live="polite"></p>
    </form>
  </section>`}function ay(e){if(!e.length)return'<div class="card admin-catalog"><h3>Catalog</h3><p class="muted">No admin-added items yet.</p></div>';const t=e.map(s=>{const a=s.coverRef&&!s.coverRef.startsWith("idb:")?l(s.coverRef):"";return`<div class="admin-catalog-row" data-id="${l(s.id)}">
        <div class="admin-catalog-thumb">
          ${a?`<img src="${a}" alt="" />`:`<img data-idb-src="${l(s.coverRef||"")}" alt="" class="idb-pending" />`}
        </div>
        <div class="admin-catalog-meta">
          <strong>${l(s.title)}</strong>
          <span class="muted">${l(s.type)} · ${l(s.artist)}</span>
          <span class="chip">${s.published?"Published":"Draft"}</span>
          ${s.streamingLinks&&Object.keys(s.streamingLinks).length?'<span class="chip">Streaming links</span>':""}
        </div>
        <div class="admin-catalog-actions">
          <button type="button" class="btn ghost admin-cat-pub" data-id="${l(s.id)}" data-on="${s.published?"0":"1"}">${s.published?"Unpublish":"Publish"}</button>
          <button type="button" class="btn ghost admin-cat-del" data-id="${l(s.id)}">Delete</button>
        </div>
      </div>`}).join("");return`<div class="card admin-catalog"><h3>Catalog (${e.length})</h3>
    <p class="muted">Drafts are admin-only. Publish to show on Music / Videos / Home.</p>
    <div class="admin-catalog-list">${t}</div></div>`}function at(e){return"$"+(Number(e)||0).toFixed(2)}function iy(e){var i,n,o;const t=((i=e.openMic)==null?void 0:i.pending)||[],s=((n=e.openMic)==null?void 0:n.byStatus)||{},a=t.length?t.map(r=>`<div class="row wrap admin-om-row" data-om-id="${l(r.id)}">
            <span class="spacer"><strong>${l(r.username)}</strong> · ${l(r.talent)} · ${l(r.trackTitle)}
              <span class="chip">pending</span>
              ${r.rightsCertified?'<span class="chip">rights</span>':'<span class="chip">no rights</span>'}
            </span>
            <button type="button" class="btn primary admin-om" data-id="${l(r.id)}" data-status="approved">Approve</button>
            <button type="button" class="btn ghost admin-om" data-id="${l(r.id)}" data-status="rejected">Reject</button>
          </div>`).join(""):'<p class="muted">No pending applications. Seeded demos may already be approved/rejected — open <a href="#/openmic">Open Mic</a>.</p>';return`<section class="card admin-openmic" id="adminOpenMic">
    <h3>Open Mic queue</h3>
    <p class="muted">TEST MODE · reuse store Approve/Reject. Pending ${s.pending||0} · approved ${s.approved||0} · rejected ${s.rejected||0} · total ${((o=e.openMic)==null?void 0:o.total)||0}</p>
    ${a}
    <p class="admin-panel-links"><a class="btn" href="#/openmic">Full Open Mic page</a></p>
  </section>`}function ny(e){const t=e.fanClubs||{total:0,recent:[]},s=t.recent.length?`<ul class="list-plain">${t.recent.map(a=>`<li><span><strong>${l(a.name)}</strong> · ${l(a.privacy)}${a.official?" · official":""}</span><span class="muted">${a.memberCount} members</span></li>`).join("")}</ul>`:'<p class="muted">No clubs yet.</p>';return`<section class="card admin-fanclubs" id="adminFanClubs">
    <h3>Fan Clubs glance</h3>
    <div class="stats">
      <div><strong>${t.total}</strong><span>Clubs</span></div>
    </div>
    ${s}
    <p class="admin-panel-links"><a class="btn" href="#/fanclubs">Open Fan Clubs</a></p>
  </section>`}function ry(e){const t=e.loyalty||{},s=(t.badges||[]).slice(0,6).map(a=>`<span class="chip">${l(a)}</span>`).join(" ")||'<span class="muted">None unlocked</span>';return`<section class="card admin-loyalty" id="adminLoyalty">
    <h3>Loyalty glance</h3>
    <p class="muted">${l(t.note||"Device-local loyalty")}</p>
    <div class="stats">
      <div><strong>${t.points||0}</strong><span>Points</span></div>
      <div><strong>${t.badgeCount||0}</strong><span>Badges</span></div>
      <div><strong>${t.historyCount||0}</strong><span>Actions</span></div>
    </div>
    <p class="admin-badge-row">${s}</p>
    <p class="admin-panel-links"><a class="btn" href="#/loyalty">Open Loyalty Club</a></p>
  </section>`}function oy(){return`<section class="card admin-quicklinks" id="adminQuickLinks">
    <h3>Quick links</h3>
    <p class="muted">Deep-links only · page ownership stays with Live Social / Commerce / Build.</p>
    ${[{owner:"Live Social",links:[["#/live","Live"],["#/messages","Messages"],["#/giftbattles","Gift battles"],["#/multiguest","Multi-guest"],["#/spotlight","Spotlight"],["#/restream","Restream"],["#/connect","Connect"]]},{owner:"Commerce",links:[["#/marketplace","Marketplace"],["#/wallet","Wallet"],["#/earnings","Earnings"],["#/missions","Missions"],["#/share","Share & Earn"],["#/refer","Refer & Earn"]]},{owner:"Build",links:[["#/explore","Explore"],["#/notifications","Notifications"],["#/fanclubs","Fan Clubs"],["#/loyalty","Loyalty"],["#/openmic","Open Mic"]]}].map(s=>{const a=s.links.map(([i,n])=>`<a class="btn ghost admin-qlink" href="${i}">${l(n)}</a>`).join("");return`<div class="admin-ql-group"><span class="chip">${l(s.owner)}</span><div class="admin-ql-row">${a}</div></div>`}).join("")}
  </section>`}function ly(e){const t=e.revenue||{},s=(t.byCategory||[]).map(a=>`<li><span>${l(a.label||a.category)} ×${a.count}</span><span class="muted">gross ${at(a.gross)} · creator ${at(a.creatorShare)} · PIKK ${at(a.dbsShare)}</span></li>`).join("");return`<section class="card admin-revenue" id="adminRevenue">
    <h3>Revenue / analytics shell</h3>
    <div class="row wrap" style="gap:8px;margin-bottom:8px">
      <span class="chip">TEST MODE</span>
      <span class="chip">${l(t.chip||"demo figures · not production")}</span>
    </div>
    <div class="stats">
      <div><strong>${at(t.gross)}</strong><span>Gross</span></div>
      <div><strong>${at(t.fees)}</strong><span>Fees</span></div>
      <div><strong>${at(t.creatorShare)}</strong><span>Creator net</span></div>
      <div><strong>${at(t.dbsShare)}</strong><span>PIKK net</span></div>
    </div>
    <p class="muted">Creator available ${at(t.creatorAvailable)} · holds ${at(t.creatorHolds)} · fan wallet ${at(t.fanWalletBalance)} · catalog ${t.catalogPublished||0}/${t.catalogTotal||0} published · earning lines ${t.earnCount||0}</p>
    ${s?`<ul class="list-plain">${s}</ul>`:'<p class="muted">No creator earnings in store yet — open Wallet / Earnings (Commerce) to seed demos.</p>'}
    <p class="admin-panel-links">
      <a class="btn" href="#/wallet">Wallet</a>
      <a class="btn" href="#/earnings">Earnings</a>
    </p>
  </section>`}function cy(e){ei(),Ze();const t=Ao(),s=Il({openOnly:!0}),a=Il({openOnly:!1}).length,i=e.hotFeed||{},n=s.length?s.slice(0,12).map(o=>{const r=o.kind==="live"?'<span class="chip">live</span>':'<span class="chip">post</span>',c=o.kind==="live"?` · viewers ${o.viewers??"—"} · gifts ${o.gifts??"—"}`:` · score ${o.score??0}`,d=o.kind==="post"?`<button type="button" class="btn primary admin-ea-like" data-ref="${l(o.refId)}" data-alert="${l(o.id)}">Like</button>
                 <button type="button" class="btn ghost admin-ea-comment" data-ref="${l(o.refId)}" data-alert="${l(o.id)}">Comment</button>
                 <button type="button" class="btn ghost admin-ea-share" data-ref="${l(o.refId)}" data-alert="${l(o.id)}">Share</button>`:'<a class="btn ghost" href="#/live">Open Live</a>';return`<div class="admin-ea-row" data-alert-id="${l(o.id)}">
            <div class="admin-ea-main">
              <strong>${l(o.username||"creator")}</strong> ${r}
              <div class="muted">${l(o.title||"")}${c}</div>
            </div>
            <div class="admin-ea-actions row wrap">
              ${d}
              <button type="button" class="btn ghost admin-ea-handle" data-alert="${l(o.id)}">Mark handled</button>
            </div>
          </div>`}).join(""):'<p class="muted">No open engagement alerts. Hot posts/lives will appear here when score spikes (TEST MODE).</p>';return`<section class="card admin-engagement" id="adminEngagement">
    <h3>Engagement alerts</h3>
    <form id="adminEngagementThresholdForm" class="row wrap" style="gap:8px;align-items:end">
      <label>Post engagement score <input type="number" name="postScore" min="1" max="1000000" required value="${t.postScore}" style="width:110px"></label>
      <label>Comment count <input type="number" name="commentCount" min="1" max="1000000" required value="${t.commentCount}" style="width:110px"></label>
      <button class="btn primary" type="submit">Save alert thresholds</button>
    </form>
    <div class="row wrap" style="gap:8px;margin-bottom:8px">
      <span class="chip">TEST MODE</span>
      <span class="chip">§38 Hot Feed</span>
    </div>
    <p class="muted">When posts or lives go hot, alert Admin · one-tap Like / Comment / Share · mark handled. Persist <code>dbs_v1.engagementAlerts</code>.</p>
    <div class="stats">
      <div><strong>${s.length}</strong><span>Open</span></div>
      <div><strong>${a}</strong><span>Total alerts</span></div>
      <div><strong>${i.hotPosts||0}</strong><span>Hot posts</span></div>
      <div><strong>${i.hotLives||0}</strong><span>Hot lives</span></div>
    </div>
    ${n}
    <p class="admin-panel-links"><a class="btn" href="#/posts">Open Posts Hot strip</a><a class="btn" href="#/live">Open Live</a></p>
  </section>`}function dy(e){const t=e.moderation||{};return`<section class="card admin-moderation" id="adminModeration">
    <h3>Moderation stub</h3>
    <p class="muted">${l(t.note||"Stub")}</p>
    <div class="stats">
      <div><strong>${(t.warnings||[]).length}</strong><span>Warnings</span></div>
      <div><strong>${(t.suspensions||[]).length}</strong><span>Suspensions</span></div>
    </div>
    <p class="muted">Empty-state · no enforcement actions stored yet.</p>
    <p class="admin-panel-links"><a class="btn" href="#/guidelines">Community Guidelines</a></p>
  </section>`}function uy(){xe();const{posts:e,clipperApps:t,user:s}=D();if(!ae())return ty(s);sa(),ht(),ei();const a=vd(),i=Mg(),n=a.clipperByStatus,o=ps({includeUnpublishedForAdmin:!0});return L("Admin",`<div class="card admin-header">
      <div class="row wrap">
        <span class="chip">TEST MODE</span>
        <span class="chip">role=admin</span>
        <span class="spacer muted">Signed in as <strong>${l(s.username)}</strong></span>
        <button class="btn ghost" id="adminRevoke">Revoke admin</button>
      </div>
      <p class="muted admin-gate-hint">Gate: server-verified staff role (dev demo builds may use the local toggle). Phase 2 panels deep-link to owner pages.</p>
    </div>

    ${oy()}
    ${cy(i)}
    ${iy(i)}
    ${ny(i)}
    ${ry(i)}
    ${ly(i)}
    ${dy(i)}

    ${sy()}
    ${ay(o)}

    <div class="card admin-stats">
      <h3>Phase 1 stats</h3>
      <div class="stats">
        <div><strong>${a.posts}</strong><span>Posts</span></div>
        <div><strong>${a.likes}</strong><span>Likes</span></div>
        <div><strong>${a.comments}</strong><span>Comments</span></div>
        <div><strong>${a.clippers}</strong><span>Clipper apps</span></div>
        <div><strong>${a.catalogPublished||0}</strong><span>Published</span></div>
        <div><strong>${a.catalogTotal||0}</strong><span>Catalog</span></div>
      </div>
      <p class="muted">Clippers — pending ${n.pending} · approved ${n.approved} · waitlisted ${n.waitlisted} · rejected ${n.rejected}</p>
    </div>

    <div class="card admin-posts"><h3>Posts (${e.length})</h3>
      <ul class="list-plain">${e.slice(0,20).map(r=>`<li><span>${l(r.username)}: ${l((r.text||"").slice(0,48))}</span><span class="muted">${new Date(r.at).toLocaleDateString()}</span></li>`).join("")||'<li class="muted">None</li>'}</ul>
      <a class="btn" href="#/posts">Open Posts</a>
    </div>

    <div class="card admin-clippers"><h3>Clipper applications (${t.length})</h3>
      ${t.length?t.map(r=>`<div class="row wrap admin-clip-row">
                     <span class="spacer">${l(r.name)} · ${l(r.email)} <span class="chip">${l(r.status)}</span></span>
                     <button class="btn primary admin-clip" data-id="${l(r.id)}" data-status="approved">Approve</button>
                     <button class="btn ghost admin-clip" data-id="${l(r.id)}" data-status="waitlisted">Waitlist</button>
                     <button class="btn ghost admin-clip" data-id="${l(r.id)}" data-status="rejected">Reject</button>
                   </div>`).join(""):'<p class="muted">None yet — submit via <a href="#/clippers">Clippers</a>.</p>'}</div>`,{lead:"Phase 2 controls · Add Content · Clippers · catalog."})}async function Hl(e){if(!e)return"";const t=pb("media");return await db(t,e,{name:e.name,mime:e.type}),"idb:"+t}function zl(e){if(!e)return"";try{const t=new URL(e);let s=t.searchParams.get("v");return!s&&t.hostname.includes("youtu.be")&&(s=t.pathname.slice(1)),!s&&t.pathname.startsWith("/embed/")&&(s=t.pathname.split("/")[2]),s?`https://www.youtube.com/embed/${s}`:""}catch{return""}}function py(e){var i,n,o;(i=e.querySelector("#adminRevoke"))==null||i.addEventListener("click",()=>{yn(!1),g("Admin revoked"),H("#/admin")}),e.querySelectorAll(".admin-clip").forEach(r=>{r.addEventListener("click",()=>{gd(r.dataset.id,r.dataset.status),g("Clipper "+r.dataset.status),H("#/admin")})}),e.querySelectorAll(".admin-om").forEach(r=>{r.addEventListener("click",()=>{const c=Tr(r.dataset.id,r.dataset.status,r.dataset.status==="rejected"?"Admin reject":"");if(c!=null&&c.error){g(c.error==="admin"?"Admin required":"Open Mic update failed");return}g(r.dataset.status==="approved"?"Open Mic approved":"Open Mic rejected"),H("#/admin")})}),(n=e.querySelector("#adminEngagementThresholdForm"))==null||n.addEventListener("submit",r=>{r.preventDefault();const c=r.currentTarget,d=Vg({postScore:c.elements.postScore.value,commentCount:c.elements.commentCount.value});if(d.error)return g(d.error==="admin"?"Admin required":"Enter whole-number thresholds from 1 to 1,000,000");g("Engagement thresholds saved · TEST MODE"),H("#/admin")}),e.querySelectorAll(".admin-ea-like").forEach(r=>{r.addEventListener("click",()=>{const c=zg(r.dataset.ref);if(c!=null&&c.error)return g(c.error==="admin"?"Admin required":"Like failed");r.dataset.alert&&ci(r.dataset.alert,"liked"),g("Liked · TEST MODE"),H("#/admin")})}),e.querySelectorAll(".admin-ea-comment").forEach(r=>{r.addEventListener("click",()=>{const c=Wg(r.dataset.ref,"🔥 PIKK team — keep it up! (TEST MODE)");if(c!=null&&c.error)return g(c.error==="admin"?"Admin required":"Comment failed");r.dataset.alert&&ci(r.dataset.alert,"commented"),g("Comment posted · TEST MODE"),H("#/admin")})}),e.querySelectorAll(".admin-ea-share").forEach(r=>{r.addEventListener("click",async()=>{var u;const c=Yg(r.dataset.ref);if(c!=null&&c.error)return g(c.error==="admin"?"Admin required":"Share failed");const d=`${location.origin}${location.pathname}#/posts?focus=${encodeURIComponent(r.dataset.ref)}`;try{(u=navigator.clipboard)!=null&&u.writeText&&await navigator.clipboard.writeText(d),g("Link copied · share +1 (TEST MODE)")}catch{g("Share +1 (TEST MODE)")}r.dataset.alert&&ci(r.dataset.alert,"shared"),H("#/admin")})}),e.querySelectorAll(".admin-ea-handle").forEach(r=>{r.addEventListener("click",()=>{const c=ci(r.dataset.alert,"handled");if(c!=null&&c.error)return g("Could not mark handled");g("Alert handled"),H("#/admin")})}),e.querySelectorAll("img[data-idb-src]").forEach(async r=>{const c=r.getAttribute("data-idb-src");if(!c)return;const d=await Nn(c);d&&(r.src=d,r.classList.remove("idb-pending"))});const t=e.querySelector("#adminType"),s=e.querySelector("#adminMediaFile"),a=e.querySelector("#adminCoverFile");e.querySelectorAll(".admin-type-tab").forEach(r=>{r.addEventListener("click",()=>{e.querySelectorAll(".admin-type-tab").forEach(p=>p.classList.remove("on")),r.classList.add("on");const c=r.dataset.type;t&&(t.value=c);const d=op.find(p=>p.id===c);d&&s&&(s.accept=d.acceptMedia),d&&a&&(a.accept=d.acceptCover);const u=e.querySelector("#adminMediaLabel");u&&(u.textContent=c==="picture"?"Picture file (or use cover only)":c==="video"?"Video file (optional if YouTube link set)":"Audio / media file (optional)");const m=e.querySelector("#adminStreamingFields");m&&(m.style.display=c==="song"||c==="album"?"":"none")})}),e.querySelectorAll(".admin-dropzone").forEach(r=>{const c=r.querySelector(".admin-file-input"),d=r.querySelector(".admin-file-name");r.addEventListener("click",u=>{u.target!==c&&(c==null||c.click())}),r.addEventListener("keydown",u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),c==null||c.click())}),c==null||c.addEventListener("change",()=>{var m;const u=(m=c.files)==null?void 0:m[0];d&&(d.textContent=u?`${u.name} · ${(u.size/1024/1024).toFixed(2)} MB`:"")}),r.addEventListener("dragover",u=>{u.preventDefault(),r.classList.add("drag")}),r.addEventListener("dragleave",()=>r.classList.remove("drag")),r.addEventListener("drop",u=>{var f,v;u.preventDefault(),r.classList.remove("drag");const m=(v=(f=u.dataTransfer)==null?void 0:f.files)==null?void 0:v[0];if(!m||!c)return;const p=new DataTransfer;p.items.add(m),c.files=p.files,c.dispatchEvent(new Event("change"))})}),(o=e.querySelector("#adminAddForm"))==null||o.addEventListener("submit",async r=>{var w,C,I,A,$,_,x,O,B,j,R,M,N,G,F,V,W,Y,J,X,re,je,Tt,es,ft,Pt,ts;r.preventDefault();const c=e.querySelector("#adminAddStatus"),d=e.querySelector("#adminSave"),u=(C=(w=e.querySelector("#adminTitle"))==null?void 0:w.value)==null?void 0:C.trim(),m=((A=(I=e.querySelector("#adminArtist"))==null?void 0:I.value)==null?void 0:A.trim())||"DatBoiSkeet",p=(($=e.querySelector("#adminType"))==null?void 0:$.value)||"song",f=((x=(_=e.querySelector("#adminCoverUrl"))==null?void 0:_.value)==null?void 0:x.trim())||"",v=((B=(O=e.querySelector("#adminMediaUrl"))==null?void 0:O.value)==null?void 0:B.trim())||"",b=((R=(j=e.querySelector("#adminYoutube"))==null?void 0:j.value)==null?void 0:R.trim())||"",y={spotify:((N=(M=e.querySelector("#adminSpotify"))==null?void 0:M.value)==null?void 0:N.trim())||"",apple:((F=(G=e.querySelector("#adminApple"))==null?void 0:G.value)==null?void 0:F.trim())||"",youtubeMusic:((W=(V=e.querySelector("#adminYtm"))==null?void 0:V.value)==null?void 0:W.trim())||"",tidal:((J=(Y=e.querySelector("#adminTidal"))==null?void 0:Y.value)==null?void 0:J.trim())||"",amazon:((re=(X=e.querySelector("#adminAmazon"))==null?void 0:X.value)==null?void 0:re.trim())||"",youtube:b||""},k=!!((je=e.querySelector("#adminPublished"))!=null&&je.checked),S=(es=(Tt=e.querySelector("#adminCoverFile"))==null?void 0:Tt.files)==null?void 0:es[0],E=(Pt=(ft=e.querySelector("#adminMediaFile"))==null?void 0:ft.files)==null?void 0:Pt[0];if(!u){g("Title required");return}if(p==="video"&&E)try{const oe=await ey(E),Fe=Zb({duration:oe,size:E.size,type:E.type});if(Fe){g(Fe),c&&(c.textContent=Fe);return}}catch{const oe="Could not verify video duration. Upload canceled.";g(oe),c&&(c.textContent=oe);return}d&&(d.disabled=!0),c&&(c.textContent="Saving… (large files may take a moment on iPhone)");try{let oe=f,Fe=v;S&&(oe=await Hl(S)),E&&(Fe=await Hl(E)),p==="picture"&&!oe&&Fe&&(oe=Fe);const ze=ah({type:p,videoCategory:(ts=e.querySelector("#adminVideoCategory"))==null?void 0:ts.value,title:u,artist:m,coverRef:oe,mediaRef:Fe,youtube:b,streamingLinks:p==="song"||p==="album"?y:{},published:k,embed:zl(b)});if(ze!=null&&ze.error){g(ze.error==="forbidden"?"Admin required":"Could not save"),c&&(c.textContent=""),d&&(d.disabled=!1);return}b&&ze.id&&yd(ze.id,{embed:zl(b)}),g(k?"Published to catalog":"Saved as draft"),H("#/admin")}catch(oe){console.error(oe),g("Save failed — file may be too large for this browser"),c&&(c.textContent=String((oe==null?void 0:oe.message)||oe)),d&&(d.disabled=!1)}}),e.querySelectorAll(".admin-cat-pub").forEach(r=>{r.addEventListener("click",()=>{ih(r.dataset.id,r.dataset.on==="1"),g(r.dataset.on==="1"?"Published":"Unpublished"),H("#/admin")})}),e.querySelectorAll(".admin-cat-del").forEach(r=>{r.addEventListener("click",()=>{confirm("Delete this catalog item?")&&(nh(r.dataset.id),g("Deleted"),H("#/admin"))})})}const lp=744,my=1,hy=5,rr=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"});function fy(e,t,s){if(!Number.isFinite(e)||e<=0||e>lp||!Number.isSafeInteger(t)||t<0)return null;const a=Math.ceil(e*60),i=a*t;if(!Number.isSafeInteger(i))return null;const n=i*my/1e3,o=s?Math.ceil(a/1e3)*hy:0;return{broadcastMinutes:a,viewerMinutes:i,delivery:n,storage:o,total:n+o}}function gy(){return`<section class="card" aria-labelledby="live-plan-heading">
    <h3 id="live-plan-heading">Hosted streaming cost estimate</h3>
    <p>Estimate a month of browser streaming. Actual delivery depends on how long viewers watch. Estimates use Cloudflare Stream rates before tax and any PIKK fees.</p>
    <form data-live-plan>
      <div class="field"><label for="live-plan-hours">Broadcast hours per month</label><input id="live-plan-hours" name="hours" type="number" min="0.1" max="${lp}" step="0.1" value="10" required></div>
      <div class="field"><label for="live-plan-viewers">Average simultaneous viewers</label><input id="live-plan-viewers" name="viewers" type="number" min="0" step="1" value="10" required></div>
      <label><input type="checkbox" name="recording" checked> Estimate capacity for the live recordings</label>
      <button class="btn" type="submit">Calculate estimate</button>
      <p role="status" data-live-plan-result></p>
    </form>
    <p class="muted">Storage is purchased in account-wide blocks. This estimate assumes new recording capacity for all planned hours when selected. Existing recordings and replay viewing can add costs. Hosted checkout is unavailable in test mode.</p>
    <p>External broadcasts use the provider for video delivery.</p>
  </section>`}function vy(e){const t=e.querySelector("[data-live-plan]");if(!t)return;const s=t.querySelector("[data-live-plan-result]"),a=()=>{const i=fy(t.elements.hours.valueAsNumber,t.elements.viewers.valueAsNumber,t.elements.recording.checked);s.textContent=i?`${i.viewerMinutes.toLocaleString("en-US")} viewer-minutes · ${rr.format(i.delivery)} delivery + ${rr.format(i.storage)} recording capacity = ${rr.format(i.total)} estimated per month`:"Enter up to 744 broadcast hours and a nonnegative whole number of viewers."};t.addEventListener("submit",i=>{i.preventDefault(),a()}),t.addEventListener("input",a),a()}const by=["healthy","degraded","down","stale","unknown","demo"],yy={api:"API",database:"Database",shield:"PIKK Shield",support:"Support",audit:"Audit log",ledger:"Ledger / Revenue",vault:"Vault media",live:"Live",broadcast:"Broadcast",costs:"Costs",backups:"Backups",workers:"Workers (heartbeats)",jobs:"Jobs",securityPatrol:"Security patrol signals",sentinel:"PIKK Sentinel · internal firewall"};function No(e={}){const t=String(e.VITE_PIKK_API_BASE||"").trim();return/^https:\/\//.test(t)?t.replace(/\/+$/,""):""}async function ky(e,t=globalThis.fetch){if(!e||typeof t!="function")return{state:"not_connected"};let s;try{s=await t(`${e}/admin/ops/summary`,{credentials:"include",headers:{Accept:"application/json"}})}catch{return{state:"not_connected"}}if(s.status===401)return{state:"unauthenticated"};if(s.status===403)return{state:"forbidden"};if(!s.ok)return{state:"error",status:s.status};try{const a=await s.json();return!a||typeof a.panels!="object"?{state:"error",status:s.status}:{state:"ok",summary:a}}catch{return{state:"error",status:s.status}}}function wy(e,t=Date.now()){return!e||!by.includes(e.status)?"unknown":e.checkedAt&&e.freshnessLimitSec&&["healthy","degraded"].includes(e.status)&&!((t-Date.parse(e.checkedAt))/1e3<=e.freshnessLimitSec)?"stale":e.status}const Bo=Object.freeze({"master-mind":"Master Mind","pikk-supervisor":"PIKK Supervisor",broadcast:"Broadcast / AI Supervisor",vault:"Vault",shield:"Shield","ai-support":"AI Support",payments:"Payments & Payouts",revenue:"Revenue Dashboard",engine:"Engine","trust-safety":"Trust & Safety","bug-fix":"Bug-fixing agent"}),Li=e=>typeof e=="string"&&Object.hasOwn(Bo,e),Wl=e=>typeof e=="string"&&!Number.isNaN(Date.parse(e))?e:null;async function _i(e,t,s,a){var i;if(!e||typeof s!="function")return{state:"not_connected"};try{const n={credentials:"include",headers:{Accept:"application/json"}};a!==void 0&&(n.method="POST",n.headers["Content-Type"]="application/json",n.body=JSON.stringify(a));const o=await s(e+t,n);if(o.status===401)return{state:"unauthenticated"};if(o.status===403)return{state:"forbidden"};let r;try{r=await o.json()}catch{return{state:"error"}}return o.status===503&&((i=r==null?void 0:r.error)==null?void 0:i.code)==="agent_security_disabled"?{state:"inactive"}:o.ok?{state:"ok",data:r}:{state:"error"}}catch{return{state:"not_connected"}}}async function Sy(e,t=globalThis.fetch){var p,f;const s=await _i(e,"/admin/agents",t);if(s.state!=="ok")return s;const a=s.data;if(!["test-work-control-only","read-only"].includes(a==null?void 0:a.mode)||typeof a.kill_switch!="boolean"||!Array.isArray(a.agents)||a.agents.length!==Object.keys(Bo).length)return{state:"error"};const i=new Set,n=[];for(const v of a.agents){if(!Li(v==null?void 0:v.id)||i.has(v.id)||![0,1,!1,!0].includes(v.enabled)||typeof v.capability!="string"||!/^[a-z.]{1,40}$/.test(v.capability))return{state:"error"};i.add(v.id),n.push({id:v.id,capability:v.capability,enabled:!!v.enabled,expiresAt:Number.isFinite(v.expires_at)?v.expires_at:null})}const[o,r]=await Promise.all([_i(e,"/admin/agents/audit",t),_i(e,"/admin/agents/jobs",t)]),c=new Set(["credential_issued","disabled","global_kill","global_reset","capability_denied","human_route_denied","work_queued","work_running","work_succeeded","work_cancelled","work_denied"]),d=new Set(["queued","running","succeeded","cancelled"]),u=o.state==="ok"&&Array.isArray((p=o.data)==null?void 0:p.entries)?o.data.entries.slice(0,20).filter(v=>v&&c.has(v.action)).map(v=>({agent:Li(v.agent_id)?v.agent_id:null,action:v.action,at:Wl(v.at)})):null,m=r.state==="ok"&&Array.isArray((f=r.data)==null?void 0:f.jobs)?r.data.jobs.slice(0,50).filter(v=>v&&Li(v.agent_id)&&d.has(v.state)).map(v=>({agent:v.agent_id,state:v.state,at:Wl(v.updated_at)})):null;return{state:"ok",readOnly:a.mode==="read-only",killSwitch:a.kill_switch,agents:n,audit:u,jobs:m}}async function $y(e,t,s,a=globalThis.fetch){var o,r;const i=t==="stop-all"?"/admin/agents/kill":t==="disable"&&Li(s)?"/admin/agents/"+s+"/disable":null;if(!i)return{state:"invalid_action"};const n=await _i(e,i,a,t==="stop-all"?{enabled:!0}:{});return n.state!=="ok"?n:(t==="stop-all"?((o=n.data)==null?void 0:o.kill_switch)===!0:((r=n.data)==null?void 0:r.disabled)===!0)?{state:"ok"}:{state:"error"}}const Yl={loading:"Checking agent security…",inactive:"Agent security is not activated. No agent controls are available until production schema and activation have been approved.",unauthenticated:"Sign in with the owner account to view agent security.",forbidden:"Owner permission and verified email are required.",not_connected:"Agent security is not connected. No information or controls are available.",error:"Agent security status could not be verified. No controls are available."},Ey={"master-mind":"Owner dashboard and agent coordination","pikk-supervisor":"Discovery, daily publishers, and communities",broadcast:"Live rooms, external broadcasts, voice, and battles",vault:"Camera media, uploads, playback, and backups",shield:"Spam, abuse, and security alerts","ai-support":"Help, ticket guidance, and staff escalation",payments:"Gifts, paid rooms, purchases, and payouts",revenue:"Usage, earnings, and streaming cost reports",engine:"Backend health and recovery","trust-safety":"Moderation, account safety, and rights intake","bug-fix":"Regression reports and test fixes"},or=e=>e?new Date(e).toLocaleString():"—",Di=e=>Bo[e]||"Owner / system";function xy(e,t=Math.floor(Date.now()/1e3)){if(e.state!=="ok")return`<section class="card" aria-label="Agent security"><h2>Agent security &amp; emergency stop</h2><p class="muted" role="status">${l(Yl[e.state]||Yl.error)}</p>${e.state==="loading"?"":'<button type="button" class="btn ghost" data-agent-action="refresh">Refresh status</button>'}</section>`;const s=e.readOnly===!0,a=e.agents.map(o=>{const r=o.enabled&&o.expiresAt>t&&!e.killSwitch,c=e.killSwitch?"Emergency stop active":o.enabled?r?"Credential issued · execution not verified":"Credential expired":"Disabled";return`<li class="card"><strong>${l(Di(o.id))}</strong><p>${l(Ey[o.id])}</p><p class="muted">${l(c)} · ${l(o.capability)}${o.expiresAt?" · expires "+l(or(o.expiresAt*1e3)):""}</p>${!s&&o.enabled&&!e.killSwitch?`<button type="button" class="btn ghost" data-agent-action="disable" data-agent-id="${l(o.id)}">Pause this supervisor</button>`:""}</li>`}).join(""),i=e.jobs===null?'<p class="muted">Work history unavailable.</p>':e.jobs.length?`<ul>${e.jobs.map(o=>`<li>${l(Di(o.agent))} · ${l(o.state)} · ${l(or(o.at))}</li>`).join("")}</ul>`:'<p class="muted">No work records.</p>',n=e.audit===null?'<p class="muted">Audit history unavailable.</p>':e.audit.length?`<ul>${e.audit.map(o=>`<li>${l(Di(o.agent))} · ${l(o.action.replaceAll("_"," "))} · ${l(or(o.at))}</li>`).join("")}</ul>`:'<p class="muted">No recorded security events.</p>';return`<section class="card" aria-label="Agent security"><h2>Agent security &amp; emergency stop</h2>
    <p class="muted">${s?"Read-only inventory from the production agent-security schema. All execution and credential controls are disabled.":"Test-work controls only. Credential status does not prove an active bot or live 24/7 patrol. Stopping cancels tracked work; it cannot interrupt an already-running external operation."}</p>
    <p><strong>${e.killSwitch?"Emergency stop is active":"Emergency stop is not active"}</strong></p>
    <div class="row wrap"><button type="button" class="btn ghost" data-agent-action="refresh">Refresh status</button>${!s&&!e.killSwitch?'<button type="button" class="btn primary" data-agent-action="stop-all">Emergency stop all agents</button>':""}</div>
    <ul class="list">${a}</ul><details><summary>Recent work records</summary>${i}</details><details><summary>Recent audited security events</summary>${n}</details>
    <p class="muted">Pausing one supervisor revokes its credential and cancels its tracked work. Other supervisors and PIKK features keep their existing state.</p></section>`}async function Cy(e,t,s={}){if(!e)return;const a=s.fetchImpl||globalThis.fetch,i=s.confirmAction||(d=>window.confirm(d));let n=!1,o={state:"loading"};const r=()=>{e.isConnected!==!1&&(e.innerHTML=xy(o))},c=async()=>{o=await Sy(t,a),r()};r(),await c(),e.addEventListener("click",async d=>{var v,b;const u=(b=(v=d.target).closest)==null?void 0:b.call(v,"button[data-agent-action]");if(!u||!e.contains(u)||n)return;const m=u.dataset.agentAction,p=u.dataset.agentId;if(m==="refresh"){n=!0;try{await c()}finally{n=!1}return}if(o.state!=="ok"||o.killSwitch||o.readOnly||!["disable","stop-all"].includes(m)||m==="disable"&&!o.agents.some(y=>y.id===p&&y.enabled))return;const f=m==="stop-all"?"Emergency stop all agents? This revokes their credentials and cancels queued or running test-work records.":"Disable "+Di(p)+"? This revokes its credential and cancels queued or running test-work records.";if(i(f)){n=!0,e.querySelectorAll("button").forEach(y=>y.disabled=!0);try{const y=await $y(t,m,p,a);await c();const k=document.createElement("p");k.setAttribute("role","status"),k.className="muted",k.textContent=y.state==="ok"?"Stop request confirmed by server.":"Stop request could not be confirmed. Check refreshed server status before taking further action.",e.appendChild(k)}finally{n=!1}}})}const Ay={VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},Jl={loading:["Checking…","Contacting the PIKK API."],not_connected:["Not connected","The PIKK API is not connected to this build yet, so there is no live data to show. Nothing on this screen is simulated."],unauthenticated:["Not signed in","Sign in with the PIKK owner account to view Master Mind."],forbidden:["Not authorized","Master Mind is owner-only. The server refused this account."],error:["Unavailable","The PIKK API returned an error. No data is shown rather than guessing."]};function cp(e){const[t,s]=Jl[e]||Jl.error;return`<article class="card mastermind-state" data-mastermind-state="${l(e)}"><strong>${l(t)}</strong><p class="muted">${l(s)}</p></article>`}function Ty(e){if(!e||typeof e!="object")return"";const t=Array.isArray(e.workers)?e.workers.map(c=>`<li><span class="muted">${l(c.worker)}</span> <strong>${l(c.status)}</strong> <span class="muted">${l(c.lastBeatAt?`last beat ${c.ageSec}s ago`:"no heartbeat recorded")}</span></li>`).join(""):"",s=Array.isArray(e.recentFailures)?e.recentFailures.map(c=>`<li><span class="muted">${l(c.kind)}</span> <strong>${l(c.state)}</strong> <span class="muted">attempts ${l(c.attempts)} · ${l(c.error_code||"")} · ${l(c.at)}</span></li>`).join(""):"",a={failedLogins:"Failed login spike",signups:"Signup spike",urgentReports:"Urgent safety reports"},i=Array.isArray(e.recentAlerts)?e.recentAlerts.slice(0,20):null,n=i===null?"":i.length===0?"<li><strong>Recent patrol alerts</strong> · None in the returned 24-hour history.</li>":"<li><strong>Recent patrol alerts · up to 20 in 24 hours</strong></li>"+i.map(c=>`<li><span class="muted">${l(c!=null&&c.checkedAt?new Date(c.checkedAt).toLocaleString():"Unknown time")}</span> <strong>${l((Array.isArray(c==null?void 0:c.signals)?c.signals:[]).filter(d=>Object.hasOwn(a,d)).map(d=>{var u;return a[d]+" ("+String(((u=c==null?void 0:c.counts)==null?void 0:u[d])??"—")+")"}).join(" · ")||"Signal unavailable")}</strong></li>`).join(""),o=e.guardian,r=(o==null?void 0:o.mode)==="advisory-only"?`<li><strong>PIKK Guardian · read-only triage</strong> · ${l(o.status)}<ul>${(Array.isArray(o.recommendations)?o.recommendations:[]).slice(0,8).map(c=>`<li>${l(c)}</li>`).join("")}<li>Recommended team: ${l((Array.isArray(o.recommendedRoles)?o.recommendedRoles:[]).slice(0,8).join(", ")||"No escalation recommended")}</li>${(Array.isArray(o.patrolReports)?o.patrolReports:[]).slice(0,10).map(c=>`<li><strong>${l(c.role)}</strong> · ${l(c.status)} · ${l((Array.isArray(c.signals)?c.signals:[]).join(", ")||"No signals")}</li>`).join("")}<li>Reserve workers recommended: ${l(o.reserveSlotsRecommended??0)} · recommendations only</li><li>No automatic response, outside notification or confirmed breach is implied.</li></ul></li>`:"";return t+s+n+r+Object.entries(e).filter(([c])=>c!=="recent"&&c!=="workers"&&c!=="recentFailures"&&c!=="recentAlerts"&&c!=="guardian").map(([c,d])=>`<li><span class="muted">${l(c)}</span> <strong>${l(typeof d=="object"?JSON.stringify(d):d)}</strong></li>`).join("")}function Py(e,t=Date.now()){return Object.entries(e.panels).map(([s,a])=>{const i=wy(a,t);return`<article class="card mastermind-panel" data-panel="${l(s)}">
      <div class="row wrap"><strong>${l(yy[s]||s)}</strong><span class="chip mastermind-status-${l(i)}">${l(i)}</span></div>
      <p class="muted">Source: ${l((a==null?void 0:a.source)||"none")} · Checked: ${l(a!=null&&a.checkedAt?new Date(a.checkedAt).toLocaleString():"never")}</p>
      <ul class="mastermind-detail">${Ty(a==null?void 0:a.detail)}</ul>
    </article>`}).join("")}const Iy=[["PIKK Guardian","Read-only incident triage is deployed; assignment and automatic containment remain planned"],["Guardian patrol agents","Network, account, media, data and dependency signals; report to Guardian"],["PIKK Breach Alert","Owner incident notifications; external delivery requires configured provider"],["PIKK Supervisor","Registered disabled identity; work assignment and acceptance evidence planned"],["PIKK Broadcast Connector","Authorized livestream destination connections and reconnect"],["PIKK Camera & Media","Camera permission, uploads, media validation and effects"],["PIKK News Desk","Source-verified news ingestion, deduplication and correction"],["PIKK Topic Scouts","Money, culture, sports, fashion, tech, recipes, fitness and vehicle topic discovery"]];function My(){return'<section class="card"><h2>Security response and service team · mixed readiness</h2><p>Guardian may recommend additional isolated workers within an owner-approved limit. No autonomous credential issuance, network retaliation or production code deployment. Sentinel and the current patrol remain independent.</p><ul>'+Iy.map(([e,t])=>"<li><strong>"+l(e)+"</strong> · "+l(t)+"</li>").join("")+"</ul></section>"}function Ly(){return L("PIKK Master Mind",`
    <div class="mastermind">
      <header class="row wrap mastermind-head"><img src="${l(St("brand/pikk-logo-official.png"))}" alt="PIKK" width="40" height="40" loading="eager"/>
        <p class="muted">Owner-only operations view. Monitoring is read-only; agent emergency controls are separate and available only when authorized by the server.</p></header>
      <div id="mastermindBody">${cp("loading")}</div>
    </div>`,{badge:"OWNER ONLY"})}async function _y(e=document){const t=e.querySelector("#mastermindBody");if(!t)return;const s=No(Ay||{}),a=await ky(s);t.isConnected!==!1&&(t.innerHTML=a.state==="ok"?Py(a.summary)+My()+gy()+'<div id="mastermindAgentControls"></div>':cp(a.state),vy(t),a.state==="ok"&&await Cy(t.querySelector("#mastermindAgentControls"),s))}const Dy=Object.freeze(["profile","post","picture","short","video","live"]);function Oy(e,t="profile",s=""){return"#/donate?"+new URLSearchParams({to:String(e||""),kind:t,content:String(s||"")})}function tt(e,t="profile",s=""){return e?`<a class="btn ghost support-creator-link" href="${l(Oy(e,t,s))}">Gift / Donate</a>`:""}const qy="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function dp(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||qy).replace(/\/$/,"")}function Bn(){return!!dp()}async function we(e,{method:t="GET",body:s}={}){var o,r,c;const a=dp();if(!a){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const i=await fetch(a+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await i.json()}catch{}if(!i.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${i.status})`);throw d.status=i.status,d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d}return n}const _e={discover:()=>we("/posts"),artists:()=>we("/posts?artists=1"),discoverTopic:e=>we("/posts?topic="+encodeURIComponent(e)),myInterestFeed:()=>we("/posts?interests=1"),savedPosts:()=>we("/posts?bookmarks=1"),bookmark:e=>we("/posts/"+encodeURIComponent(e)+"/bookmark",{method:"POST"}),unbookmark:e=>we("/posts/"+encodeURIComponent(e)+"/bookmark",{method:"DELETE"}),createTopicText:(e,t)=>we("/posts",{method:"POST",body:{kind:"text",topic:e,body:t}}),following:()=>we("/feed"),createText:e=>we("/posts",{method:"POST",body:{kind:"text",body:e}}),user:e=>we("/users/"+encodeURIComponent(String(e||"").replace(/^@/,""))),follow:e=>we("/follows",{method:"POST",body:{handle:e}}),like:e=>we("/posts/"+encodeURIComponent(e)+"/like",{method:"POST",body:{}}),unlike:e=>we("/posts/"+encodeURIComponent(e)+"/like",{method:"DELETE",body:{}}),comments:e=>we("/posts/"+encodeURIComponent(e)+"/comments"),comment:(e,t)=>we("/posts/"+encodeURIComponent(e)+"/comments",{method:"POST",body:{body:t}})},Ry=Object.freeze(Object.defineProperty({__proto__:null,isPostsApiConfigured:Bn,postsApi:_e},Symbol.toStringTag,{value:"Module"}));function Cs(){H("#/posts")}function Ky(){ei();const e=pu(8);return e.length?`<section class="card hot-strip" id="hotStrip">
    <div class="row wrap hot-strip-head">
      <h3 class="hot-strip-title">🔥 Hot / Trending</h3>
      <span class="chip">TEST MODE</span>
      <span class="muted hot-strip-note">likes + comments + shares · house + community</span>
    </div>
    <div class="hot-rail" role="list">${e.map((s,a)=>{const i=a+1,n=s.image?`<img class="hot-thumb" src="${l(s.image)}" alt="" loading="lazy" />`:`<div class="hot-thumb hot-thumb-empty">${l((s.username||"?")[0].toUpperCase())}</div>`,o=s.mediaType==="video"?'<span class="chip">video</span>':s.image?'<span class="chip">pic</span>':'<span class="chip">text</span>',r=s.house?'<span class="chip">house</span>':'<span class="chip">community</span>';return`<a class="hot-card" href="#/posts?focus=${l(s.postId||s.id)}" data-hot-id="${l(s.postId||s.id)}">
        <span class="hot-rank">#${i}</span>
        ${n}
        <span class="hot-meta">
          <span class="hot-user">@${l(s.username)}</span>
          <span class="hot-preview">${l((s.preview||s.text||"").slice(0,64))}</span>
          <span class="hot-stats">♥ ${s.likes} · 💬 ${s.comments} · ↗ ${s.shares} · score ${s.score}</span>
          <span class="hot-chips">${o}${r}</span>
        </span>
      </a>`}).join("")}</div>
  </section>`:`<section class="card hot-strip" id="hotStrip">
      <div class="row wrap hot-strip-head">
        <h3 class="hot-strip-title">🔥 Hot / Trending</h3>
        <span class="chip">TEST MODE</span>
      </div>
      <p class="muted">No hot posts yet — engage (like · comment · share) to spike the feed.</p>
    </section>`}function Ql(e=[]){return e.length?e.map(t=>`<div class="comment"><strong>@${l(t.author||"user")}</strong> ${l(t.body)}<br/><small class="muted">${new Date(t.created_at).toLocaleString()}</small></div>`).join(""):'<p class="muted">No comments yet.</p>'}function Ny(e=[],{focusId:t="",currentHandle:s=""}={}){return e.length?e.map(a=>{const i=a.author||"creator",n=t&&t===a.id?" post-focus":"",o=s&&s.toLowerCase()!==String(i).toLowerCase();return`<article class="post persistent-post${n}" data-id="${l(a.id)}" id="post-${l(a.id)}">
      <div class="meta">
        <div class="avatar">${l((a.display_name||i)[0].toUpperCase())}</div>
        <div class="spacer">
          <div class="who"><a href="#/profile/${encodeURIComponent(i)}" data-user-link="${l(i)}">@${l(i)}</a> <span class="chip">Persistent</span> <span class="chip">${l(a.kind||"text")}</span></div>
          <div class="when">${new Date(a.created_at).toLocaleString()}</div>
        </div>
        ${o?`<button class="btn ghost persistent-follow" data-handle="${l(i)}">Follow</button>`:""}
      </div>
      <p class="body-text">${l(a.body)}</p>
      <div class="post-actions">
        <button class="btn ghost persistent-like" type="button" data-id="${l(a.id)}" data-liked="${Number(a.liked_by_me)?"1":"0"}">${Number(a.liked_by_me)?"♥":"♡"} ${Number(a.like_count)||0}</button>
        ${tt(i,a.kind==="image"||a.kind==="picture"?"picture":a.kind==="short"?"short":a.kind==="video"?"video":"post",a.id)}
        <button class="btn ghost persistent-comments-toggle" type="button" data-id="${l(a.id)}">💬 ${Number(a.comment_count)||0}</button>
      </div>
      <div class="comments persistent-comments" data-comments-for="${l(a.id)}" hidden>
        <div class="persistent-comments-list"><p class="muted">Loading comments…</p></div>
        <form class="persistent-comment-form" data-id="${l(a.id)}">
          <div class="row"><input class="persistent-comment-input" name="body" maxlength="2000" required placeholder="Add a comment…" /><button class="btn primary" type="submit">Comment</button></div>
        </form>
      </div>
      <p class="muted" style="font-size:11px;margin:8px 0 0">Saved to PIKK backend.</p>
    </article>`}).join(""):'<div class="card muted">No persistent posts yet.</div>'}function By(e){var E,w,C,I,A;const t=Bn(),{posts:s,likes:a,comments:i,user:n,postShares:o}=D(),r=["following","artists","interests"].includes((E=e==null?void 0:e.query)==null?void 0:E.tab)?e.query.tab:"discover",c=((w=e==null?void 0:e.query)==null?void 0:w.focus)||"",d=new Set((n==null?void 0:n.following)||[]),u=r==="following"&&n?s.filter($=>d.has($.userId)||$.userId===n.id):r==="artists"||r==="interests"?[]:s,m=Um.map($=>`<button type="button" class="chip preset-img" data-src="${l($.src)}" title="${l($.label)}">${l($.label)}</button>`).join(""),p=((C=e==null?void 0:e.query)==null?void 0:C.compose)==="1"||((I=e==null?void 0:e.query)==null?void 0:I.type),f=["text","picture","short","video"].includes((A=e==null?void 0:e.query)==null?void 0:A.type)?e.query.type:"",v=n?`
    <div class="card post-create" id="composer">
      <h3>Create</h3>
      <p class="muted" style="margin:0 0 10px">Pick what you’re posting — not separate tabs.</p>
      <div class="post-type-picker" role="group" aria-label="Post type">
        <button type="button" class="post-type-btn${f==="text"?" on":""}" data-type="text">
          <span class="post-type-ico" aria-hidden="true">Aa</span>
          <strong>Text</strong>
          <span class="muted">Words only</span>
        </button>
        <button type="button" class="post-type-btn${f==="picture"?" on":""}" data-type="picture">
          <span class="post-type-ico" aria-hidden="true">🖼</span>
          <strong>Picture</strong>
          <span class="muted">Photo / still</span>
        </button>
        <button type="button" class="post-type-btn${f==="short"?" on":""}" data-type="short">
          <span class="post-type-ico" aria-hidden="true">▶</span>
          <strong>Short</strong>
          <span class="muted">Vertical clip</span>
        </button>
        <button type="button" class="post-type-btn${f==="video"?" on":""}" data-type="video">
          <span class="post-type-ico" aria-hidden="true">🎬</span>
          <strong>Video</strong>
          <span class="muted">Full video</span>
        </button>
      </div>
      <div class="post-compose-body${f||p?"":" is-collapsed"}" id="postComposeBody" ${f?"":"hidden"}>
        <input type="hidden" id="postType" value="${l(f||"picture")}" />
        <p class="chip" id="postTypeChip">${l((f||"picture").charAt(0).toUpperCase()+(f||"picture").slice(1))} post</p>
        <div class="field"><label>Caption</label>
          <textarea id="postText" placeholder="Say something…" maxlength="2000"></textarea></div>
        <div class="field" id="postMediaField">
          <label id="postMediaLabel">Media link (demo)</label>
          <input id="postImg" placeholder="/music/… · YouTube URL · /merch/…" />
        </div>
        <div class="row wrap" id="postPresets" style="margin-bottom:10px">${m}</div>
        <p class="muted" id="postMediaNote" style="font-size:12px;margin:0 0 10px">${t?"Persistent text posting is live. Picture/Short/Video uploads are not connected yet.":"TEST MODE · no real upload — paste a path or YouTube link."}</p>
        <button class="btn primary" id="postSubmit">${t?"Post to PIKK":"Post"}</button>
      </div>
    </div>`:`<div class="card"><p class="muted">Sign in from Profile to post text, a picture, short, or video.</p>
       <a class="btn primary" href="#/profile">Sign in</a></div>`,b=`
    <div class="row wrap" style="margin-bottom:12px;gap:8px">
      <a class="chip pikk-chip${r==="discover"?" on":""}"${r==="discover"?' aria-current="page"':""} href="#/posts">Discover</a>
      <a class="chip pikk-chip${r==="following"?" on":""}"${r==="following"?' aria-current="page"':""} href="#/posts?tab=following">Following</a>
      <a class="chip pikk-chip${r==="artists"?" on":""}"${r==="artists"?' aria-current="page"':""} href="#/posts?tab=artists">Artists</a>
      <a class="chip pikk-chip${r==="interests"?" on":""}"${r==="interests"?' aria-current="page"':""} href="#/posts?tab=interests">My interests</a>
      <a class="btn ghost" href="#/interests">Edit interests</a>
      <a class="btn ghost" href="#/topics">Post to a topic</a>
      <a class="btn ghost" href="#/profile/dbs">@DatBoiSkeet</a>
    </div>`,y=u.map($=>{const _=a[$.id]||[],x=n&&_.includes(n.id),O=i[$.id]||[],B=o&&o[$.id]||0,j=Mn($.id),R=n&&d.has($.userId),M=c&&c===$.id?" post-focus":"",N=n&&$.userId!==n.id?`<button class="btn ghost follow-btn" data-uid="${l($.userId)}" data-on="${R?"1":"0"}">${R?"Following":"Follow"}</button>`:"",G=$.userId==="dbs"?'<span class="chip">house</span>':'<span class="chip">community</span>',F=$.mediaType||($.image?"picture":"text"),V=F==="short"?'<span class="chip">Short</span>':F==="video"?'<span class="chip">Video</span>':F==="picture"||F==="image"?'<span class="chip">Picture</span>':F==="text"?'<span class="chip">Text</span>':"",W=(()=>{const Y=($.mediaUrl||$.image||"").trim();if(!Y)return"";if(F==="short"||F==="video"){const J=/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{6,})/i.exec(Y);if(J)return`<div class="media media-video"><iframe src="https://www.youtube.com/embed/${J[1]}?rel=0" title="post video" allowfullscreen loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe></div>`;if(Y.startsWith("http")||Y.endsWith(".mp4")||Y.endsWith(".webm"))return`<video class="media" src="${l(Y)}" controls playsinline preload="metadata"></video>`}return`<img class="media" src="${l(Y)}" alt="" loading="lazy" />`})();return`
      <article class="post${M}" data-id="${l($.id)}" id="post-${l($.id)}">
        <div class="meta">
          <a class="avatar" href="#/profile/${l($.userId)}">${l(($.username||"?")[0].toUpperCase())}</a>
          <div class="spacer">
            <div class="who"><a href="#/profile/${l($.userId)}">${l($.username)}</a> ${G}${V}</div>
            <div class="when">${z($.at)}${j>=5?` · <span class="hot-inline">🔥 ${j}</span>`:""}</div>
          </div>
          ${N}
        </div>
        <p class="body-text">${l($.text)}</p>
        ${W}
        <div class="post-actions">
          <button class="btn like-btn ${x?"primary":""}" data-id="${l($.id)}">
            ♥ ${_.length}
          </button>
          <button class="btn ghost comment-toggle" data-id="${l($.id)}">💬 ${O.length}</button>
          ${tt($.username||$.userId,$.mediaType==="image"?"picture":$.mediaType==="short"?"short":$.mediaType==="video"?"video":"post",$.id)}
          <button class="btn ghost share-btn" data-id="${l($.id)}" title="Share (demo count)">↗ ${B}</button>
        </div>
        <div class="comments" id="c-${l($.id)}" hidden>
          ${O.map(Y=>`<div class="comment"><b>${l(Y.username)}</b> ${l(Y.text)}</div>`).join("")||'<div class="muted">No comments yet</div>'}
          ${n?`<div class="row" style="margin-top:8px">
                  <input class="c-input" data-id="${l($.id)}" placeholder="Add a comment…" style="flex:1;background:#0e0e14;border:1px solid var(--line);border-radius:12px;padding:8px 10px" />
                  <button class="btn primary c-send" data-id="${l($.id)}">Send</button>
                </div>`:""}
        </div>
      </article>`}).join(""),k=r==="following"?'<div class="card muted">No posts from people you follow yet. Discover feed has official drops.</div>':'<div class="card muted">No posts yet.</div>',S=t?'<section id="pikkPersistentPosts" aria-live="polite"><div class="card muted">Loading persistent posts…</div></section>':["artists","interests"].includes(r)?'<div class="card muted">Account-backed feeds require the PIKK API. Official artist picks are available above.</div>':y||k;return L("Posts",(t?"":Ky())+v+b+Rn("posts")+S,{lead:t?"Persistent PIKK text posts · Discover and Following load from the backend. Media uploads are next.":"Demo · this browser only (localStorage) · Post Text, Picture, Short, or Video · not shared across devices."})}function jy(e){var m;Kn(e);const t=Bn(),s=e.querySelector("#pikkPersistentPosts"),a=async()=>{var p;if(!(!t||!s))try{const f=new URLSearchParams(location.hash.split("?")[1]||"").get("tab"),v=f==="following"?await _e.following():f==="artists"?await _e.artists():f==="interests"?await _e.myInterestFeed():await _e.discover();if(!s.isConnected)return;if(!(v.posts||[]).length&&["artists","interests"].includes(f)){s.innerHTML=f==="artists"?'<div class="card muted">No posts from self-declared artist accounts yet.</div>':'<div class="card muted">No matching interest posts yet. <a href="#/interests">Edit interests</a> or <a href="#/topics">browse topics</a>.</div>';return}s.innerHTML=Ny(v.posts||[],{focusId:new URLSearchParams((location.hash.split("?")[1]||"").split("#")[0]).get("focus")||"",currentHandle:((p=D().user)==null?void 0:p.handle)||""})}catch(f){s.innerHTML=(f==null?void 0:f.status)===401?'<div class="card muted">Sign in from <a href="#/profile">Profile</a> to load persistent PIKK posts.</div>':`<div class="card muted">Could not load persistent posts: ${l((f==null?void 0:f.message)||"Unknown error")}</div>`}};a();const i=e.querySelector(".post-focus");if(i)try{i.scrollIntoView({behavior:"smooth",block:"center"})}catch{}else typeof location<"u"&&(location.hash.includes("compose=1")||location.hash.includes("type="))&&setTimeout(()=>{var p;return(p=e.querySelector("#composer"))==null?void 0:p.scrollIntoView({behavior:"smooth",block:"start"})},50);const n=e.querySelector("#postComposeBody"),o=e.querySelector("#postType"),r=e.querySelector("#postTypeChip"),c=e.querySelector("#postMediaLabel"),d=e.querySelector("#postPresets");function u(p){const f=p||"picture";e.querySelectorAll(".post-type-btn").forEach(k=>k.classList.toggle("on",k.dataset.type===f)),o&&(o.value=f),r&&(r.textContent=f.charAt(0).toUpperCase()+f.slice(1)+" post");const v=e.querySelector("#postMediaField"),b=e.querySelector("#postMediaNote"),y=f==="text";v&&(v.hidden=y),b&&(b.hidden=y),c&&!y&&(c.textContent=f==="short"?"Short clip link (YouTube / demo path)":f==="video"?"Video link (YouTube / demo path)":"Picture link (demo path)"),d&&(d.hidden=f!=="picture"),n&&(n.hidden=!1,n.classList.remove("is-collapsed"))}e.querySelectorAll(".post-type-btn").forEach(p=>{p.addEventListener("click",()=>u(p.dataset.type))}),o!=null&&o.value&&u(o.value),e.querySelectorAll(".preset-img").forEach(p=>{p.addEventListener("click",()=>{const f=e.querySelector("#postImg");f&&(f.value=p.dataset.src||""),g("Picture selected")})}),(m=e.querySelector("#postSubmit"))==null||m.addEventListener("click",async()=>{var p,f;try{const v=(p=e.querySelector("#postText"))==null?void 0:p.value,b=(o==null?void 0:o.value)||"picture",y=(((f=e.querySelector("#postImg"))==null?void 0:f.value)||"").trim();if(t){if(b!=="text")return g("Persistent Picture/Short/Video uploads are not connected yet");if(!(v!=null&&v.trim()))return g("Write some words for a Text post");await _e.createText(v.trim()),g("Text post saved to PIKK"),await a(),e.querySelector("#postText")&&(e.querySelector("#postText").value="");return}if(b==="text"){if(!(v!=null&&v.trim()))return g("Write some words for a Text post");fl({text:v.trim(),mediaType:"text"}),g("Text posted"),Cs();return}if(!(v!=null&&v.trim())&&!y)return g("Add a caption or media");if((b==="short"||b==="video")&&!y)return g("Add a "+b+" link (TEST MODE)");fl({text:v||(b==="picture"?"Photo":b==="short"?"Short":"Video"),image:b==="picture"?y:"",mediaType:b,mediaUrl:y}),g(b.charAt(0).toUpperCase()+b.slice(1)+" posted"),Cs()}catch(v){if((v==null?void 0:v.code)==="email_unverified")return g("Verify your email before posting");g(v.message||"Could not post")}}),e.querySelectorAll(".like-btn").forEach(p=>{p.addEventListener("click",()=>{if(Qm(p.dataset.id).error)return g("Sign in to like");Cs()})}),e.querySelectorAll(".comment-toggle").forEach(p=>{p.addEventListener("click",()=>{const f=e.querySelector("#c-"+p.dataset.id);f&&(f.hidden=!f.hidden)})}),e.querySelectorAll(".c-send").forEach(p=>{p.addEventListener("click",()=>{var k;const f=p.dataset.id,v=e.querySelector(`.c-input[data-id="${f}"]`),b=(k=v==null?void 0:v.value)==null?void 0:k.trim();if(!b)return;if(Xm(f,b).error)return g("Sign in to comment");g("Comment added"),Cs()})}),e.querySelectorAll(".share-btn").forEach(p=>{p.addEventListener("click",async()=>{var y;const f=p.dataset.id;if(mu(f).error)return g("Could not share");const b=`${location.origin}${location.pathname}#/posts?focus=${encodeURIComponent(f)}`;try{(y=navigator.clipboard)!=null&&y.writeText&&await navigator.clipboard.writeText(b),g("Shared · link copied (TEST MODE)")}catch{g("Shared · count +1 (TEST MODE)")}Cs()})}),e.addEventListener("click",async p=>{var y,k,S,E,w,C;if(!t)return;const f=(k=(y=p.target).closest)==null?void 0:k.call(y,".persistent-follow");if(f){try{await _e.follow(f.dataset.handle),g("Following @"+f.dataset.handle),await a()}catch(I){g((I==null?void 0:I.code)==="email_unverified"?"Verify your email before following":(I==null?void 0:I.message)||"Could not follow")}return}const v=(E=(S=p.target).closest)==null?void 0:E.call(S,".persistent-like");if(v){try{await(v.dataset.liked==="1"?_e.unlike(v.dataset.id):_e.like(v.dataset.id)),await a()}catch(I){g((I==null?void 0:I.code)==="email_unverified"?"Verify your email before liking posts":(I==null?void 0:I.message)||"Could not update like")}return}const b=(C=(w=p.target).closest)==null?void 0:C.call(w,".persistent-comments-toggle");if(b){const I=s==null?void 0:s.querySelector(`[data-comments-for="${CSS.escape(b.dataset.id)}"]`);if(!I)return;if(I.hidden=!I.hidden,!I.hidden){const A=I.querySelector(".persistent-comments-list");if(A)try{const $=await _e.comments(b.dataset.id);A.innerHTML=Ql($.comments||[])}catch($){A.innerHTML=`<p class="muted">Could not load comments: ${l(($==null?void 0:$.message)||"Unknown error")}</p>`}}}}),s==null||s.addEventListener("submit",async p=>{var y,k,S,E;const f=(k=(y=p.target).closest)==null?void 0:k.call(y,".persistent-comment-form");if(!f||!t)return;p.preventDefault();const v=f.querySelector(".persistent-comment-input"),b=(S=v==null?void 0:v.value)==null?void 0:S.trim();if(b)try{await _e.comment(f.dataset.id,b),v.value="";const w=await _e.comments(f.dataset.id),C=(E=f.closest(".persistent-comments"))==null?void 0:E.querySelector(".persistent-comments-list");C&&(C.innerHTML=Ql(w.comments||[])),await a(),g("Comment added")}catch(w){g((w==null?void 0:w.code)==="email_unverified"?"Verify your email before commenting":(w==null?void 0:w.message)||"Could not add comment")}}),e.querySelectorAll(".follow-btn").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.uid,v=p.dataset.on==="1";if((v?bn(f):vn(f)).error)return g("Sign in to follow");g(v?"Unfollowed":"Following"),Cs()})})}const Fy={"Premium Spotlight":"spotlight","Featured Box":"featured","Promo Box":"promo"},Uy=(e,t)=>Fy[t.name]||(Au[e.id]?e.id:null);function Gy(){const e=Yi.map(t=>`
    <section class="pikk-promote-group" id="promote-${t.id}" data-promote-section="${t.id}" aria-labelledby="promote-${t.id}-h">
      <div class="pikk-promote-head"><h3 id="promote-${t.id}-h">${l(t.title)}</h3>${t.gate?`<span class="chip pikk-promote-gate">${l(t.gate)}</span>`:""}</div>
      <ul class="pikk-promote-items">${t.items.map(s=>{const a=Uy(t,s),i=a?Av(Au[a],Cv[a]):null;return`<li data-promote-option${i?` data-slots="${a}" data-sold-out="${i.soldOut}"`:""}><span>${l(s.name)}</span><span class="pikk-promote-tiers">${xv(s).map(n=>`<small data-price>${l(n)}</small>`).join("")}${i?`<small class="pikk-promote-slots${i.soldOut?" is-sold-out":""}" data-slot-label>${l(i.label)} · TEST MODE (no bookings yet)</small>`:""}</span><button type="button" class="btn ghost" data-promote-book="${l(s.name)}"${i&&i.soldOut?' disabled aria-disabled="true"':""} aria-label="Promote ${l(s.name)} (${i&&i.soldOut?"sold out":"coming soon"})">${i&&i.soldOut?"Sold out":"Promote"}</button></li>`}).join("")}</ul>
      <a class="pikk-promote-open" href="${t.link}">Open ${l(t.title)} →</a>
    </section>`).join("");return L("Promote on PIKK",`
    <p class="pikk-promote-intro">Choose what to promote. Prices are introductory previews. <strong>Booking and checkout are Coming soon</strong> until secure payments (Stripe) are live; nothing is charged and no views are guaranteed.</p>
    <nav class="pikk-promote-jump" aria-label="Promote sections">${Yi.map(t=>`<a class="chip" href="#/promote?s=${t.id}">${l(t.title)}</a>`).join("")}</nav>
    ${Zu()}
    <div class="pikk-promote-groups">${e}</div>`,{badge:"TEST MODE · Coming soon"})}function Vy(e=document){e.addEventListener("click",s=>{const a=s.target.closest("[data-promote-book]");if(a){if(s.preventDefault(),a.disabled||a.closest('[data-sold-out="true"]')){g(`${a.dataset.promoteBook} · Sold out for this window`);return}g(`${a.dataset.promoteBook} · Coming soon, no payment taken`)}});const t=new URLSearchParams(location.hash.split("?")[1]||"").get("s");t&&Yi.some(s=>s.id===t)&&setTimeout(()=>{var s;return(s=document.getElementById("promote-"+t))==null?void 0:s.scrollIntoView({block:"start"})},60)}function Hy(e={}){const t=e.query||{},s=String(t.to||"").slice(0,120),a=Dy.includes(t.kind)?t.kind:"profile";return L("Donate & gifts",`<section class="card creator-support-panel">
    <p class="kicker">Support any creator</p><h2>Gift or donate</h2>
    <p>Support a profile, picture, post, short, video or live host using demo coins. <strong>TEST MODE · no money or real creator payout.</strong></p>
    <form id="creatorSupportForm" data-content="${l(String(t.content||"").slice(0,150))}" data-kind="${l(a)}">
      <label>Recipient (username or account ID)<input name="recipient" value="${l(s)}" required maxlength="120" ${s?"readonly":""}/></label>
      <p>Supporting: ${l(a)} · <span id="creatorSupportBalance">${Qs()}</span> demo coins available</p>
      <label>Gift / donation amount (coins)<input type="number" name="coins" min="1" max="100000" step="1" value="50" required/></label>
      <label>Message (optional)<textarea name="message" maxlength="180"></textarea></label>
      ${D().user?'<button type="submit" class="btn primary">Send demo gift / donation</button>':'<a class="btn primary" href="#/profile">Sign in to support</a>'}
      <a class="btn ghost" href="#/wallet">View wallet</a><a class="btn ghost" href="#/payments">View payments</a>
      <p role="status" id="creatorSupportStatus"></p>
    </form>
  </section><section class="card home-app-goal home-app-goal-full">
    <p class="kicker">PIKK Community Donations</p>
    <div id="homeAppGoalBody">${np(Ui())}</div>
    <p class="chip" style="margin-top:10px">TEST MODE · demo coins only · no real payments</p>
  </section>`,{badge:"TEST MODE"})}function zy(e){rp(e);const t=e.querySelector("#creatorSupportForm");t==null||t.addEventListener("submit",s=>{s.preventDefault();const a=new FormData(t),i=Xg({recipient:a.get("recipient"),kind:t.dataset.kind,content:t.dataset.content,coins:a.get("coins"),message:a.get("message")}),n=i.ok?"Demo support recorded on this device. No real money or payout.":{signin:"Sign in first.",self:"You cannot send a gift to yourself.",insufficient:"Not enough demo coins.",invalid_amount:"Enter a valid coin amount.",invalid_target:"Enter a valid recipient."}[i.error]||"Unable to send.";e.querySelector("#creatorSupportStatus").textContent=n,e.querySelector("#creatorSupportBalance").textContent=Qs(),g(n)})}const Wy=Object.freeze([{id:"donate",title:"Donate",detail:"PIKK daily app goal · TEST MODE demo coins",href:"#/donate"},{id:"donate-live",title:"Creator & host goals",detail:"Live goals on streams · TEST MODE",href:"#/live"},{id:"coins",title:"Buy coins & gifts",detail:"Coin packs and gifts · Coming soon until Stripe",soon:!0},{id:"promote",title:"Promote bookings",detail:"Placements and boosts · booking Coming soon",href:"#/promote"},{id:"shop",title:"Shop orders & checkout",detail:"Merch checkout on the merchant site; in-app orders Coming soon",href:"#/shop"},{id:"subs",title:"Subscriptions & fan clubs",detail:"Creator fan clubs · TEST MODE",href:"#/fanclubs"},{id:"membership",title:"PIKK memberships",detail:"Plans preview · no billing yet",href:"#/pricing"},{id:"tips",title:"Tips",detail:"Tip creators · Coming soon until Stripe",soon:!0},{id:"wallet",title:"Wallet balance",detail:"Demo coin balance · TEST MODE",href:"#/wallet"},{id:"payouts",title:"Payouts & earnings",detail:"Creator earnings preview · payouts Coming soon",href:"#/earnings"},{id:"history",title:"Payment history",detail:"Receipts and refunds · Coming soon until Stripe",soon:!0}]);function Yy(){const e=Wy.map(t=>t.href?`<a class="pikk-pay-item" href="${t.href}" data-pay="${t.id}"><span class="pikk-pay-ico" aria-hidden="true">$</span><span><strong>${l(t.title)}</strong><small>${l(t.detail)}</small></span><span aria-hidden="true">→</span></a>`:`<div class="pikk-pay-item is-soon" data-pay="${t.id}" data-coming-soon role="button" tabindex="0"><span class="pikk-pay-ico" aria-hidden="true">$</span><span><strong class="pikk-menu-title">${l(t.title)}</strong><small>${l(t.detail)}</small></span><span class="chip">Coming soon</span></div>`).join("");return L("Payments",`<p class="pikk-pay-intro">Everything money on PIKK in one place. <strong>No real payments are processed yet</strong>; secure checkout (Stripe) is Coming soon. Balances are TEST MODE demo coins.</p><div class="pikk-pay-list">${e}</div>`,{badge:"TEST MODE"})}function Jy(){}const Se={circle:"pikk.crew.v1",favorites:"pikk.favorites.v1",stories:"pikk.stories.v1"},up={},pp=()=>{try{return globalThis.localStorage||null}catch{return null}};function jn(e){const t=pp();try{const s=JSON.parse((t?t.getItem(e):up[e])||"[]");return Array.isArray(s)?s:[]}catch{return[]}}function ai(e,t){const s=JSON.stringify(t),a=pp();return a?a.setItem(e,s):up[e]=s,t}function Wt(e){const t=String(e||"").trim().replace(/^@+/,"").toLowerCase();return/^[a-z0-9_.]{2,30}$/.test(t)?t:""}const jt=e=>jn(e).filter(t=>typeof t=="string");function mp(e,t){const s=Wt(t);if(!s)return!1;const a=jt(e);return a.includes(s)||ai(e,[...a,s]),!0}function hp(e,t){const s=Wt(t);ai(e,jt(e).filter(a=>a!==s))}const ii={list:()=>jt(Se.circle),add:e=>mp(Se.circle,e),remove:e=>hp(Se.circle,e),has:e=>jt(Se.circle).includes(Wt(e))},Vt={list:()=>jt(Se.favorites),add:e=>mp(Se.favorites,e),remove:e=>hp(Se.favorites,e),has:e=>jt(Se.favorites).includes(Wt(e)),moveUp:e=>{const t=Wt(e),s=jt(Se.favorites),a=s.indexOf(t);return a>0&&([s[a-1],s[a]]=[s[a],s[a-1]],ai(Se.favorites,s)),jt(Se.favorites)},toggle:e=>Vt.has(e)?(Vt.remove(e),!1):Vt.add(e)},Xl=Object.freeze({everyone:"Everyone",crew:"PIKK Crew"});function Qy({text:e,audience:t="everyone",author:s="you"}){const a=String(e||"").trim().slice(0,280);if(!a)return null;const i={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),text:a,audience:t==="crew"?"crew":"everyone",author:Wt(s)||"you",at:Date.now()};return ai(Se.stories,[i,...jn(Se.stories)].slice(0,50)),i}const Xy=24*3600*1e3;function Zy(e=Date.now()){return jn(Se.stories).filter(t=>t&&typeof t.id=="string"&&typeof t.text=="string"&&Wt(t.author)&&e-t.at<Xy)}function ek(e){ai(Se.stories,jn(Se.stories).filter(t=>(t==null?void 0:t.id)!==e))}function tk(e,t=Vt.list(),s=a=>a.author){const a=i=>{const n=t.indexOf(Wt(s(i)));return n<0?1/0:n};return[...e].map((i,n)=>[i,n]).sort((i,n)=>a(i[0])-a(n[0])||(n[0].at||0)-(i[0].at||0)||i[1]-n[1]).map(i=>i[0])}const sk=e=>`${e} ${e===1?"person":"people"}`,jo='<p class="pikk-ic-test">TEST MODE · Saved only on this device until PIKK accounts are live. No one is notified.</p>',ak=e=>e==="crew"?'<span class="pikk-ic-badge" title="Crew only">◎ Crew</span>':'<span class="pikk-ic-everyone">Everyone</span>',fp='<span class="pikk-fav-star" aria-hidden="true">★</span>',Fo=e=>`<nav class="pikk-ic-subnav" aria-label="Stories and people">${[["#/story","New Story"],["#/crew","PIKK Crew"],["#/favorites","Favorites"]].map(([t,s])=>`<a href="${t}"${t===e?' aria-current="page" class="on"':""}>${s}</a>`).join("")}</nav>`;function Uo(e){const s=(e==="circle"?ii:Vt).list();return s.length?`<ul class="pikk-ic-people">${s.map(a=>`<li>${e==="fav"?fp:'<span class="pikk-ic-dot" aria-hidden="true"></span>'}<span>@${l(a)}</span>${e==="fav"?`<button type="button" class="btn ghost" data-up="${l(a)}" aria-label="Move @${l(a)} up">↑</button>`:""}<button type="button" class="btn ghost" data-remove="${l(a)}" aria-label="Remove @${l(a)}">Remove</button></li>`).join("")}</ul>`:`<p class="muted pikk-ic-empty">${e==="circle"?"Your Crew is empty. Add people by @handle.":"No favorites yet. Add people by @handle."}</p>`}function gp(e){return`<form class="pikk-ic-add" data-add-form="${e}"><label class="sr-only" for="ic-add-${e}">@handle</label><input id="ic-add-${e}" name="h" placeholder="@handle" autocomplete="off" maxlength="31" /><button class="btn primary" type="submit">${e==="circle"?"Add to Crew":"Add favorite"}</button></form>`}function ik(){return L("PIKK Crew",`${Fo("#/crew")}
    <section class="pikk-ic-hero"><span class="pikk-ic-ring-demo" aria-hidden="true"></span><div><h2>PIKK Crew</h2><p>Share stories with a private list you choose. Stories set to Crew show an electric-blue/red ring and only people on this list can view them.</p></div></section>
    <section class="card pikk-ic-panel"><h3>People in your Crew (<span data-count>${ii.list().length}</span>)</h3>${gp("circle")}<div data-people="circle">${Uo("circle")}</div>${jo}</section>`,{badge:"TEST MODE"})}function nk(){return L("Favorites",`${Fo("#/favorites")}
    <section class="pikk-ic-hero pikk-fav-hero"><span class="pikk-fav-star big" aria-hidden="true">★</span><div><h2>Favorites</h2><p>Posts and stories from people you favorite rank first in your feeds. Use ↑ to reorder; the first favorite ranks highest. Favorites show a ★ marker.</p></div></section>
    <section class="card pikk-ic-panel"><h3>Your favorites (<span data-count>${Vt.list().length}</span>)</h3>${gp("fav")}<div data-people="fav">${Uo("fav")}</div>${jo}</section>`,{badge:"TEST MODE"})}function Nr(){const e=tk(Zy());return e.length?`<ul class="pikk-story-list">${e.map(t=>`<li class="pikk-story-item${t.audience==="crew"?" is-circle":""}"><span class="pikk-story-ring${t.audience==="crew"?" circle":""}" aria-hidden="true">${l(t.author.slice(0,1).toUpperCase())}</span><div><p>${l(t.text)}</p><small>${Vt.has(t.author)?fp+" ":""}@${l(t.author)} · ${ak(t.audience)}</small></div><button type="button" class="btn ghost" data-del-story="${l(t.id)}" aria-label="Delete story">Delete</button></li>`).join("")}</ul>`:'<p class="muted pikk-ic-empty">No stories in the last 24 hours on this device.</p>'}function rk(){return L("New Story",`${Fo("#/story")}
    <form class="card pikk-story-form" data-story-form>
      <label for="story-text"><strong>Your story</strong></label>
      <textarea id="story-text" name="text" maxlength="280" rows="3" placeholder="What's happening?"></textarea>
      <fieldset class="pikk-audience"><legend>Who can see this?</legend>
        <label><input type="radio" name="audience" value="everyone" checked /> <span>${Xl.everyone}</span></label>
        <label><input type="radio" name="audience" value="crew" /> <span class="pikk-ic-badge">◎ ${Xl.crew}</span> <small data-circle-count>(${sk(ii.list().length)})</small></label>
      </fieldset>
      <p class="muted pikk-aud-hint"><a href="#/crew">Edit Crew list</a></p>
      <button class="btn primary" type="submit">Share story</button>
      ${jo}
    </form>
    <section class="card pikk-ic-panel"><h3>Your recent stories</h3><div data-stories>${Nr()}</div></section>`,{badge:"TEST MODE"})}function vp(e,t){var i;const s=t==="circle"?ii:Vt,a=()=>{e.querySelector(`[data-people="${t}"]`).innerHTML=Uo(t);const n=e.querySelector("[data-count]");n&&(n.textContent=s.list().length)};(i=e.querySelector(`[data-add-form="${t}"]`))==null||i.addEventListener("submit",n=>{n.preventDefault();const o=n.target.h;s.add(o.value)?(o.value="",a(),g(t==="circle"?"Added to Crew":"Added to Favorites")):g("Enter a valid @handle (2–30 letters, numbers, _ or .)")}),e.addEventListener("click",n=>{const o=n.target.closest("[data-up]");if(o&&s.moveUp){s.moveUp(o.dataset.up),a();return}const r=n.target.closest("[data-remove]");r&&(s.remove(r.dataset.remove),a())})}const ok=(e=document)=>vp(e,"circle"),lk=(e=document)=>vp(e,"fav");function ck(e=document){const t=e.querySelector("[data-story-form]");t&&(t.addEventListener("submit",s=>{var i;s.preventDefault();const a=(i=t.querySelector("input[name=audience]:checked"))==null?void 0:i.value;if(a==="crew"&&!ii.list().length){g("Add people to your Crew first");return}if(!Qy({text:t.text.value,audience:a})){g("Write something first");return}t.text.value="",e.querySelector("[data-stories]").innerHTML=Nr(),g(a==="crew"?"Shared to Crew · TEST MODE":"Shared to Everyone · TEST MODE")}),e.addEventListener("click",s=>{const a=s.target.closest("[data-del-story]");a&&(ek(a.dataset.delStory),e.querySelector("[data-stories]").innerHTML=Nr())}))}function Fn(){return ve()}async function bp(){if(!ve())return{apiConfigured:!1,mediaStorage:!1,reachable:!1,healthOk:!1};try{const e=ys(),t=await fetch(e+"/health",{credentials:"include"});if(!t.ok)return{apiConfigured:!0,mediaStorage:!1,reachable:!1,healthOk:!1};const s=await t.json().catch(()=>null);return s?{apiConfigured:!0,mediaStorage:!!(s.capabilities&&s.capabilities.media_storage),healthOk:!!s.ok,reachable:!0}:{apiConfigured:!0,mediaStorage:!1,reachable:!1,healthOk:!1}}catch{return{apiConfigured:!0,mediaStorage:!1,reachable:!1,healthOk:!1}}}async function bt(e,{method:t="GET",body:s,headers:a}={}){var d,u,m;const i=ys();if(!i){const p=new Error("PIKK API is not configured");throw p.code="api_not_configured",p}const n=s instanceof Uint8Array||s instanceof ArrayBuffer||s instanceof Blob,o=await fetch(i+e,{method:t,credentials:"include",headers:s===void 0?a:n?{...a||{}}:{"Content-Type":"application/json",...a||{}},body:s===void 0?void 0:n||typeof s=="string"?s:JSON.stringify(s)}),r=o.headers.get("Content-Type")||"";let c=null;if(r.includes("application/json"))try{c=await o.json()}catch{}if(!o.ok){const p=new Error(((d=c==null?void 0:c.error)==null?void 0:d.message)||`Request failed (${o.status})`);throw p.code=((u=c==null?void 0:c.error)==null?void 0:u.code)||"request_failed",p.status=o.status,p.details=((m=c==null?void 0:c.error)==null?void 0:m.details)||null,p}return c===null?{ok:!0,status:o.status}:c}async function Zl(e,t,s="application/octet-stream"){var r,c;const a=ys();if(!a){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const i=t instanceof Blob?t:new Blob([t instanceof Uint8Array?t:new Uint8Array(t)],{type:s}),n=await fetch(`${a}${e}`,{method:"PUT",credentials:"include",headers:{"Content-Type":s},body:i});let o=null;try{o=await n.json()}catch{}if(!n.ok){const d=new Error(((r=o==null?void 0:o.error)==null?void 0:r.message)||`Upload failed (${n.status})`);throw d.code=((c=o==null?void 0:o.error)==null?void 0:c.code)||"request_failed",d.status=n.status,d}return o}const ms=Object.freeze({photo:{maxBytes:20*1024*1024,contentTypes:["image/jpeg","image/png","image/gif","image/webp"],accept:"image/jpeg,image/png,image/gif,image/webp"},video:{maxBytes:500*1024*1024,contentTypes:["video/mp4","video/webm","video/quicktime"],accept:"video/mp4,video/webm,video/quicktime"},audio:{maxBytes:50*1024*1024,contentTypes:["audio/mpeg","audio/wav","audio/x-wav","audio/ogg","audio/flac","audio/mp4","audio/x-m4a"],accept:"audio/mpeg,audio/wav,audio/ogg,audio/flac,audio/mp4,audio/x-m4a"},multipartMinBytes:5*1024*1024,multipartPartBytes:8*1024*1024});function yp(e){const t=String((e==null?void 0:e.type)||"").toLowerCase();for(const[s,a]of Object.entries(ms))if(!(s==="multipartMinBytes"||s==="multipartPartBytes")&&a.contentTypes&&a.contentTypes.includes(t))return s;return null}const Ae={listMine:(e=50,{cursor:t}={})=>{const s=new URLSearchParams;return s.set("limit",String(e)),t&&s.set("cursor",t),bt(`/media?${s}`)},createUpload:e=>bt("/media/uploads",{method:"POST",body:e}),putBytes:(e,t)=>Zl(`/media/uploads/${encodeURIComponent(e)}`,t),putPart:(e,t,s)=>Zl(`/media/uploads/${encodeURIComponent(e)}/parts/${t}`,s),completeParts:e=>bt(`/media/uploads/${encodeURIComponent(e)}/parts/complete`,{method:"POST"}),complete:e=>bt(`/media/${encodeURIComponent(e)}/complete`,{method:"POST"}),cancel:e=>bt(`/media/uploads/${encodeURIComponent(e)}`,{method:"DELETE"}),delete:e=>bt(`/media/${encodeURIComponent(e)}`,{method:"DELETE"}),get:e=>bt(`/media/${encodeURIComponent(e)}`),accessUrl:(e,{download:t=!1}={})=>bt(`/media/${encodeURIComponent(e)}/access-url${t?"?download=1":""}`,{method:"POST"}),usage:()=>bt("/vault/usage")};async function dk(e,{access:t="private",onProgress:s,signal:a}={}){const i=yp(e);if(!i){const u=new Error("Unsupported file type");throw u.code="unsupported_type",u}const n=ms[i];if(e.size>n.maxBytes){const u=new Error(`File exceeds ${i} size limit`);throw u.code="payload_too_large",u}const o=e.size>=ms.multipartMinBytes;s==null||s({phase:"create"});const c=(await Ae.createUpload({type:i,content_type:e.type,filename:e.name||"file",size:e.size,access:t,multipart:o})).upload;if(a!=null&&a.aborted){try{await Ae.cancel(c.id)}catch{}const u=new Error("Upload cancelled");throw u.code="cancelled",u}if(o){const u=c.part_size||ms.multipartPartBytes,m=c.part_count||Math.ceil(e.size/u);for(let p=1;p<=m;p++){if(a!=null&&a.aborted){try{await Ae.cancel(c.id)}catch{}const b=new Error("Upload cancelled");throw b.code="cancelled",b}const f=(p-1)*u,v=Math.min(e.size,f+u);await Ae.putPart(c.id,p,e.slice(f,v)),s==null||s({phase:"upload",part:p,partCount:m})}s==null||s({phase:"assemble"}),await Ae.completeParts(c.id)}else s==null||s({phase:"upload"}),await Ae.putBytes(c.id,e);if(a!=null&&a.aborted){try{await Ae.cancel(c.id)}catch{}const u=new Error("Upload cancelled");throw u.code="cancelled",u}s==null||s({phase:"finalize"});const d=await Ae.complete(c.id);return s==null||s({phase:"processing",media:d.media}),d}async function uk(e,{timeoutMs:t=6e4,intervalMs:s=400,signal:a}={}){var o;const i=Date.now();for(;Date.now()-i<t;){if(a!=null&&a.aborted){const d=new Error("Cancelled");throw d.code="cancelled",d}const r=await Ae.get(e),c=(o=r==null?void 0:r.media)==null?void 0:o.state;if(c==="ready"||c==="failed"||c==="rejected"||c==="deleted")return r.media;await new Promise(d=>setTimeout(d,s))}const n=new Error("Processing timed out");throw n.code="processing_timeout",n}const pk=[ms.photo.accept,ms.video.accept,ms.audio.accept].join(",");let Lt=0,qe=null,_t=null;function hi(){var s,a;const e=Ke();if(e)return e;const t=(s=D())==null?void 0:s.session;return(t==null?void 0:t.liveFromAuthMe)===!0&&((a=t==null?void 0:t.user)!=null&&a.id)?String(t.user.id):null}function mk(){const{user:e,session:t}=D(),s=Mm({demoUser:e&&!(t!=null&&t.liveFromAuthMe)?e:null,session:t});return Lm(s)}function hk(e){const t=Number(e)||0;return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/(1024*1024)).toFixed(1)} MB`}function kp(e){const t=String(e||"");return/size (did not match|mismatch)/i.test(t)?"Stored size did not match":/type did not match|content does not match/i.test(t)?"File type did not match":/incomplete|object missing/i.test(t)?"Upload incomplete":"Processing failed"}function fk(e){return!e||!e.phase?"":e.phase==="create"?"Creating upload…":e.phase==="upload"&&e.part&&e.partCount?`Uploading part ${e.part} of ${e.partCount}…`:e.phase==="upload"?"Uploading…":e.phase==="assemble"?"Assembling parts…":e.phase==="finalize"?"Finalizing…":e.phase==="processing"?"Processing (probe only; no thumbnail)…":`${e.phase}…`}function gk(e){return e!=null&&e.length?`<div class="support-history">${e.map(t=>{const s=t.state==="pending_upload"||t.state==="uploaded",a=t.state==="ready",i=t.state==="processing",n=t.state==="failed"?kp(t.error):"";return`<article class="card" style="margin:0 0 8px" data-vault-media-id="${l(t.id)}">
      <div class="row wrap" style="gap:8px;align-items:center">
        <strong>${l(t.filename||t.id)}</strong>
        <span class="chip">${l(t.state)}</span>
        <span class="chip">${l(t.type||"")}</span>
      </div>
      <p class="muted" style="margin:5px 0;font-size:12px">${hk(t.size)} · ${l(t.access||"private")}
        ${n?` · ${l(n)}`:""}
        ${a?"":i?" · processing (no thumbnail yet)":""}
      </p>
      <div class="row wrap" style="gap:8px">
        ${a?`<button type="button" class="btn ghost vault-media-open" data-id="${l(t.id)}">Open (signed link)</button>`:""}
        ${a?`<button type="button" class="btn ghost vault-media-delete" data-id="${l(t.id)}">Delete</button>`:""}
        ${s?`<button type="button" class="btn ghost vault-media-cancel" data-id="${l(t.id)}">Cancel upload</button>`:""}
      </div>
    </article>`}).join("")}</div>`:'<p class="muted">No Vault media yet.</p>'}function vk(){return`
    <div class="card" id="vaultMediaPanel" style="margin-top:16px">
      <h3 style="margin:0 0 6px">My Vault media</h3>
      <p class="muted" style="font-size:12px;margin:0 0 10px" id="vaultMediaReadyStatus">
        ${Fn()?"Checking media storage readiness…":"API not configured · Vault media uploads unavailable."}
      </p>
      <p class="muted" style="font-size:11px;margin:0 0 10px">
        Private by default. Thumbnails and video/audio transcoding are <strong>not</strong> available yet
        (probe/checksum only). Signed links are short-lived and are not saved on this device.
      </p>
      <form id="vaultMediaUploadForm" hidden>
        <label class="muted" style="display:block;font-size:12px;margin-bottom:6px" for="vaultMediaFile">
          Photo, video, or audio (server size limits apply)
        </label>
        <input type="file" id="vaultMediaFile" accept="${pk}" style="margin-bottom:8px" />
        <div class="row wrap" style="gap:8px;margin-bottom:8px">
          <button type="submit" class="btn primary" id="vaultMediaSubmit">Upload to Vault</button>
          <button type="button" class="btn ghost" id="vaultMediaCancelInFlight" hidden>Cancel upload</button>
        </div>
      </form>
      <p class="muted" id="vaultMediaFormBlocked" style="font-size:12px"></p>
      <div id="vaultMediaProgress" class="muted" style="font-size:12px;margin:8px 0" hidden></div>
      <div id="vaultMediaList"><p class="muted">No media loaded yet.</p></div>
      <div class="row wrap" style="gap:8px;margin-top:8px">
        <button type="button" class="btn ghost" id="vaultMediaLoadMore" hidden>Load more</button>
      </div>
    </div>`}function it(e,t,s=!0){e&&(e.hidden=!s,e.textContent=t||"")}function bk(e,t){if(!t||e==null||e==="")return null;try{const s=new URL(String(e),t),a=new URL(t).origin;return s.origin!==a||!s.pathname.startsWith("/media/")?null:s.href}catch{return null}}function yk(e){const t=e&&e.querySelector?e.querySelector("#vaultMediaPanel"):null;if(!t)return;const s=++Lt,a=hi();if(qe){try{qe.abort()}catch{}const x=_t;qe=null,_t=null,x&&Ae.cancel(x).catch(()=>{})}const i=t.querySelector("#vaultMediaReadyStatus"),n=t.querySelector("#vaultMediaUploadForm"),o=t.querySelector("#vaultMediaFormBlocked"),r=t.querySelector("#vaultMediaList"),c=t.querySelector("#vaultMediaProgress"),d=t.querySelector("#vaultMediaCancelInFlight"),u=t.querySelector("#vaultMediaFile"),m=()=>s===Lt&&!!t.isConnected,p=()=>{const x=hi();return a!=null&&x!=null&&String(a)===String(x)},f=x=>{m()&&(n&&(n.hidden=!0),o&&(o.textContent=x))},v=()=>{!m()||!p()||(n&&(n.hidden=!1),o&&(o.textContent=""))};if(!Fn()){i&&(i.textContent="API not configured · Vault media uploads unavailable."),f("Configure the Worker API base to use Vault media. No local upload fallback.");return}if(!mk()||!a){i&&(i.textContent="Sign in with a verified account to upload or list Vault media."),f("Authenticated verified session required. Demo/local membership unlock is separate and does not grant uploads.");return}const b=t.querySelector("#vaultMediaLoadMore");let y=[],k=null,S=!1,E=0;function w(){r&&(r.innerHTML=gk(y),b&&(b.hidden=!k,b.disabled=!1,b.textContent="Load more"))}function C(x){const O=new Set,B=[];for(const j of x||[])!(j!=null&&j.id)||O.has(j.id)||(O.add(j.id),B.push(j));return B}async function I({append:x=!1,cursor:O=null}={}){if(!r)return;const B=s,j=a;let R;x?R=E:(E+=1,R=E,S=!1);try{const M=await Ae.listMine(50,{cursor:O||void 0});if(B!==Lt||!r.isConnected||String(j)!==String(hi()||"")||R!==E)return;const N=M.media||[];x?y=C(y.concat(N)):y=C(N),k=M.next_cursor||null,w()}catch(M){if(B!==Lt||!r.isConnected||String(j)!==String(hi()||"")||R!==E)return;x?g((M==null?void 0:M.message)||"Could not load more"):((M==null?void 0:M.status)===401||(M==null?void 0:M.code)==="unauthenticated"?r.innerHTML='<p class="muted">Sign in from <a href="#/profile">Profile</a> to see your Vault media.</p>':(M==null?void 0:M.status)===403||(M==null?void 0:M.code)==="email_unverified"?r.innerHTML='<p class="muted">Verify your email before using Vault media.</p>':r.innerHTML=`<p class="muted">Could not load media: ${l((M==null?void 0:M.message)||"error")}</p>`,b&&(b.hidden=!0))}}b==null||b.addEventListener("click",async()=>{if(!m()||!p()||!k||S)return;S=!0,b&&(b.disabled=!0,b.textContent="Loading…");const x=k,O=E;try{await I({append:!0,cursor:x})}finally{O===E&&(S=!1)}}),bp().then(async x=>{if(!(!m()||!p()||!(i!=null&&i.isConnected))){if(!x.reachable){i.textContent="Could not reach API /health · uploads disabled.",f("Could not reach API. No local fallback.");return}if(!x.mediaStorage){i.textContent="Media storage not ready (R2 unbound or Worker reports media_storage:false). Uploads disabled — nothing was saved locally.",f("Vault storage unavailable. Mutations are disabled until /health capabilities.media_storage is true.");return}i.textContent="Media storage ready · private uploads use your signed-in session. Thumbnails/transcoding unsupported.",v(),await I()}}).catch(()=>{!m()||!(i!=null&&i.isConnected)||(i.textContent="Could not reach API /health · uploads disabled.",f("Could not reach API. No local fallback."))});let A=null;const $=()=>{if(s===Lt&&qe){try{qe.abort()}catch{}const x=_t;qe=null,_t=null,x&&Ae.cancel(x).catch(()=>{})}},_=()=>{A&&clearInterval(A),A=setInterval(()=>{if(s!==Lt){clearInterval(A),A=null;return}t.isConnected||(clearInterval(A),A=null,$())},500)};d==null||d.addEventListener("click",()=>{qe&&s===Lt&&qe.abort()}),n==null||n.addEventListener("submit",async x=>{var R,M;if(x.preventDefault(),!m()||!p())return;const O=(R=u==null?void 0:u.files)==null?void 0:R[0];if(!O)return g("Choose a photo, video, or audio file");if(!yp(O))return g("Unsupported file type for Vault");if(qe)try{qe.abort()}catch{}qe=new AbortController,_t=null;const B=qe.signal;_(),d&&(d.hidden=!1);const j=t.querySelector("#vaultMediaSubmit");j&&(j.disabled=!0),it(c,"Creating upload…");try{const N=await dk(O,{access:"private",signal:B,onProgress:F=>{var V;m()&&((V=F==null?void 0:F.media)!=null&&V.id&&(_t=F.media.id),it(c,fk(F)))}});if(!m()||!p())return;const G=(M=N==null?void 0:N.media)==null?void 0:M.id;if(_t=G||null,it(c,"Waiting for ready…"),G)try{const F=await uk(G,{signal:B,timeoutMs:9e4});if(!m()||!p())return;if(F.state==="ready")it(c,`Ready: ${F.filename||G}`),g("Vault upload ready");else{const V=F.state==="failed"?kp(F.error):"";it(c,`Finished with state ${F.state}${V?": "+V:""}`),g(`Upload ended: ${F.state}`)}}catch(F){if(!m())return;if((F==null?void 0:F.code)==="processing_timeout")it(c,"Uploaded; processing still running — refresh list shortly.");else throw F}u&&(u.value=""),m()&&p()&&await I()}catch(N){if(!m())return;if((N==null?void 0:N.code)==="cancelled")it(c,"Upload cancelled."),g("Upload cancelled");else{const F={unauthenticated:"Sign in to upload.",email_unverified:"Verify your email before uploading.",vault_storage_not_configured:"Media storage not configured. Nothing was uploaded.",media_storage_not_configured:"Media storage not configured. Nothing was uploaded.",payload_too_large:"File exceeds the server size limit.",unsupported_type:"Unsupported file type.",quota_exceeded:"Vault quota exceeded."}[N==null?void 0:N.code]||"Upload failed";it(c,F),g(F)}m()&&p()&&await I().catch(()=>{})}finally{s===Lt&&(qe=null,_t=null,A&&(clearInterval(A),A=null)),m()&&(d&&(d.hidden=!0),j&&(j.disabled=!1))}}),r==null||r.addEventListener("click",async x=>{var R,M,N,G,F,V,W,Y;if(!m()||!p())return;const O=(M=(R=x.target).closest)==null?void 0:M.call(R,".vault-media-open"),B=(G=(N=x.target).closest)==null?void 0:G.call(N,".vault-media-cancel"),j=(V=(F=x.target).closest)==null?void 0:V.call(F,".vault-media-delete");if(O){const J=O.getAttribute("data-id");if(!J)return;O.disabled=!0;try{const X=await Ae.accessUrl(J);if(!m()||!p())return;const re=bk(X==null?void 0:X.url,ys());if(!re){g("Could not open media");return}const je=document.createElement("a");je.href=re,je.target="_blank",je.rel="noopener",je.click()}catch{m()&&g("Could not open media")}finally{m()&&(O.disabled=!1)}return}if(B){const J=B.getAttribute("data-id");if(!J)return;B.disabled=!0;try{const X=await Ae.cancel(J);if(!m()||!p())return;(W=X==null?void 0:X.media)!=null&&W.cleanup_pending?(g("Cancelled · storage cleanup pending"),it(c,"Cancelled · storage cleanup pending")):g("Upload cancelled"),await I()}catch(X){m()&&g((X==null?void 0:X.message)||"Cancel failed")}finally{m()&&(B.disabled=!1)}return}if(j){const J=j.getAttribute("data-id");if(!J||!(typeof window.confirm=="function"?window.confirm("Remove this ready media from your Vault library? Signed links will stop working. Storage cleanup may finish in the background if needed."):!1))return;j.disabled=!0;try{const re=await Ae.delete(J);if(!m()||!p())return;(Y=re==null?void 0:re.media)!=null&&Y.cleanup_pending?(g("Removed from library · storage cleanup pending"),it(c,"Removed from library · storage cleanup pending (bytes may still be queued)")):g("Media deleted"),await I()}catch(re){m()&&g((re==null?void 0:re.message)||"Delete failed")}finally{m()&&(j.disabled=!1)}}})}const kk="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Oi(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||kk).replace(/\/$/,"")}function wk(){return!!Oi()}async function lr(e){var s,a,i;let t=null;try{t=await e.json()}catch{}if(!e.ok){const n=new Error(((s=t==null?void 0:t.error)==null?void 0:s.message)||`Request failed (${e.status})`);throw n.status=e.status,n.code=((a=t==null?void 0:t.error)==null?void 0:a.code)||"request_failed",n.details=((i=t==null?void 0:t.error)==null?void 0:i.details)||null,n}return t}const cr={deleteDraft:async e=>{const t=Oi();if(!t){const a=new Error("PIKK API is not configured");throw a.code="api_not_configured",a}const s=await fetch(t+"/media/music/"+encodeURIComponent(e),{method:"DELETE",credentials:"include"});return lr(s)},list:async()=>{const e=await fetch(Oi()+"/media/music",{credentials:"include"});return lr(e)},upload:async({audio:e,title:t,artistName:s,albumTitle:a="",genre:i="",rightsCertified:n=!1,explicitContent:o=!1})=>{const r=Oi();if(!r){const u=new Error("PIKK API is not configured");throw u.code="api_not_configured",u}const c=new FormData;c.set("audio",e),c.set("title",t),c.set("artist_name",s),a&&c.set("album_title",a),i&&c.set("genre",i),c.set("rights_certified",n?"true":"false"),c.set("explicit_content",o?"true":"false");const d=await fetch(r+"/media/music",{method:"POST",credentials:"include",body:c});return lr(d)}},Sk="pikk_music_cleanup_pending:",$k="pikk_music_cleanup_pending",Go=/^[\w-]{1,80}$/;function wp(e){const t=e!=null?String(e):"";return!t||!Go.test(t)?null:Sk+t}function Sp(e){if(!Array.isArray(e))return[];const t=[],s=new Set;for(const a of e)typeof a!="string"||!Go.test(a)||s.has(a)||(s.add(a),t.push(a));return t}function la(e){const t=wp(e);if(!t)return[];try{return Sp(JSON.parse(sessionStorage.getItem(t)||"[]"))}catch{return[]}}function fi(e,t){const s=wp(e);if(s)try{sessionStorage.setItem(s,JSON.stringify(Sp(t)))}catch{}}function Ek(){try{sessionStorage.removeItem($k)}catch{}}let ca=0,ec=null;function tc(e){H(e)}const Br={apple:"Apple Music",spotify:"Spotify",youtubeMusic:"YouTube Music",youtube:"YouTube",tidal:"Tidal",amazon:"Amazon Music"};function $p(e){if(!e||typeof e!="object")return{};const t={};for(const s of Object.keys(Br)){const a=String(e[s]||"").trim();(a.startsWith("http://")||a.startsWith("https://"))&&(t[s]=a)}return t}function xk(e){const t=$p(e),s=Object.keys(Br).filter(a=>t[a]);return s.length?s.map(a=>`<a class="btn stream-plat stream-plat-${l(a)}" href="${l(t[a])}" target="_blank" rel="noopener">${l(Br[a])}</a>`).join(""):'<span class="muted" style="font-size:12px">No platform links yet</span>'}function Ck(e){try{const t=new URL(e);return t.protocol!=="https:"||t.hostname!=="music.apple.com"||!/^\/[a-z]{2}(?:-[a-z]{2})?\/(?:song|album)\//i.test(t.pathname)?"":"https://embed.music.apple.com"+t.pathname+t.search}catch{return""}}function dr(e){var o;const t=e.cover?`<img class="stream-cover" src="${l(e.cover)}" alt="${l(e.title)}" loading="lazy" referrerpolicy="no-referrer" />`:'<div class="stream-cover stream-cover-empty" aria-hidden="true">♪</div>',s=e.albumNote?`<div class="muted" style="font-size:11px">${l(e.albumNote)}</div>`:"",a=e.year?` · ${l(String(e.year))}`:"",i=Ck((o=e.links)==null?void 0:o.apple),n=i?`<details class="apple-music-embed"><summary>Play in PIKK · Apple Music</summary><iframe title="Apple Music player for ${l(e.title)}" src="${l(i)}" loading="lazy" allow="autoplay *; encrypted-media *; fullscreen *" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation" style="width:100%;height:175px;border:0;border-radius:12px"></iframe><small class="muted">Apple controls playback availability. Full listening may require Apple Music.</small></details>`:"";return`
    <article class="stream-release">
      ${t}
      <div class="stream-meta">
        <span class="chip">${l(e.type||"release")}</span>
        <strong>${l(e.title)}</strong>
        <div class="muted" style="font-size:12px">${l(e.artist||"DatBoiSkeet")}${a}</div>
        ${s}
        ${n}
        <div class="stream-plats">${xk(e.links)}</div>
      </div>
    </article>`}function sc(e){return e==="inner"?"Inner Circle":e==="backstage"?"Backstage":e==="skeet+"?"PIKK+":"None"}const Ak={skeet:"PIKK+","skeet+":"PIKK+",backstage:"Backstage",inner:"Inner Circle"},ac=e=>Ak[e]||e;function Tk(e){return jm.map(t=>{const s=t.tier==="backstage"||t.tier==="inner";return e&&$r(s?"backstage":"skeet")?`
      <article class="vault-card unlocked" data-id="${l(t.id)}">
        <img src="${l(t.cover)}" alt="${l(t.title)}" />
        <div class="vault-meta">
          <span class="chip" style="border-color:var(--line);color:var(--tx)">Unlocked</span>
          <strong>${l(t.title)}</strong>
          <div class="muted" style="font-size:12px">${l(t.artist)} · ${l(t.status)}</div>
          <div class="muted" style="font-size:11px">Requires ${l(ac(t.tier))} · no audio yet</div>
        </div>
      </article>`:`
      <article class="vault-card locked" data-id="${l(t.id)}">
        <div class="vault-art">
          <img src="${l(t.cover)}" alt="${l(t.title)}" />
          <div class="vault-lock-badge" aria-hidden="true">🔒</div>
        </div>
        <div class="vault-meta">
          <span class="chip">Locked</span>
          <strong>${l(t.title)}</strong>
          <div class="muted" style="font-size:12px">${l(t.artist)}</div>
          <div class="muted" style="font-size:11px">Join ${l(ac(t.tier))} to unlock</div>
        </div>
      </article>`}).join("")}function ic(e={}){var E;const t=["songs","albums","beats","playlists","upload"].includes((E=e.query)==null?void 0:E.view)?e.query.view:"",{user:s}=D(),a=Jt(),i=$r("skeet"),n=new Set((s==null?void 0:s.purchasedTracks)||[]),o=_s.map(w=>`
    <div class="cover-card" style="flex:0 0 160px">
      <span class="badge-cs">${l(w.status)}</span>
      <img src="${l(w.cover)}" alt="${l(w.title)}" style="width:160px;height:160px" />
      <div class="t">${l(w.title)}</div>
      <div class="muted" style="font-size:11px">${l(w.artist)}</div>
    </div>`).join(""),r=so.map(w=>{const C=w.id==="skeet"?"skeet+":w.id==="inner"?"inner":w.id,I=a===C;return`
    <div class="card" style="margin:0">
      <h3>${l(w.name)}</h3>
      <div class="price" style="font-size:22px;font-weight:900">$${w.price}<span class="muted" style="font-size:13px">/mo</span></div>
      <p class="muted">${l(w.blurb)}</p>
      ${s?I?`<button type="button" class="btn ghost block mem-toggle" data-tier="${l(w.id)}" data-on="1">Active · tap to cancel (demo)</button>`:`<button type="button" class="btn primary block mem-toggle" data-tier="${l(w.id)}" data-on="0">Join · TEST MODE</button>`:'<a class="btn primary block" href="#/profile">Sign in to join</a>'}
    </div>`}).join(""),c=pl.filter(w=>n.has(w.id)),d=pl.map(w=>{const C=n.has(w.id);return`
      <div class="card" style="margin:0;display:flex;gap:12px;align-items:center">
        <img src="${l(w.cover)}" alt="" style="width:72px;height:72px;border-radius:10px;object-fit:cover;flex:0 0 72px" />
        <div class="spacer">
          <strong>${l(w.title)}</strong>
          <div class="muted" style="font-size:12px">${l(w.artist)} · ${l(w.status)}</div>
          <div style="font-weight:800;margin-top:4px">$${w.price.toFixed(2)}</div>
        </div>
        ${s?C?'<span class="chip">In My Music</span>':`<button type="button" class="btn primary buy-track" data-id="${l(w.id)}">Buy · demo</button>`:'<a class="btn" href="#/profile">Sign in</a>'}
      </div>`}).join(""),u=ps({publishedOnly:!0,types:["song","album"]}),m=u.map(w=>{const C=$p(w.streamingLinks||{});return Object.keys(C).length?{id:w.id,title:w.title,artist:w.artist,type:w.type||"song",cover:w.coverRef&&!String(w.coverRef).startsWith("idb:")?w.coverRef:"",links:C,fromAdmin:!0}:null}).filter(Boolean),p=[...lt,...m];let f="";if(t==="songs"||t==="albums"){const w=t==="albums",C=p.filter(I=>w?I.type==="album":I.type==="single"||I.type==="song");f=`<div class="card" id="music-focused-view">
      <h2>${w?"Albums":"Songs"}</h2>
      <p class="muted">Verified releases and available official listening links.</p>
      <div class="stream-grid">${C.map(dr).join("")||'<p class="muted">No releases listed in this category yet.</p>'}</div>
      <a class="btn ghost" href="#/music">Music overview</a>
    </div>`}else t==="playlists"?f=`<div class="card" id="music-focused-view">
      <h2>Playlists</h2>
      <p class="muted">Official YouTube playlists open on YouTube. No rehosted audio.</p>
      <div class="row wrap" style="gap:8px">
        ${wr.map(w=>`<a class="btn ghost" href="${l(w.youtube)}" target="_blank" rel="noopener">${l(w.title)}</a>`).join("")}
      </div>
      <a class="btn ghost" href="#/music">Music overview</a>
    </div>`:(t==="beats"||t==="upload")&&(t==="upload"?wk()?f=`<section class="card" id="music-focused-view">
        <h2>Upload Music</h2>
        ${Ea()}
        <p class="muted">Create a private draft in PIKK. Creator/artist/producer role, verified email and rights certification are required. Drafts are not automatically published or monetized.</p>
        <form id="pikkMusicUploadForm" enctype="multipart/form-data">
          <div class="grid-2">
            <div class="field"><label for="musicUploadTitle">Track title *</label><input id="musicUploadTitle" name="title" maxlength="160" required /></div>
            <div class="field"><label for="musicUploadArtist">Artist / credit *</label><input id="musicUploadArtist" name="artistName" maxlength="120" value="${l((s==null?void 0:s.username)||"")}" required /></div>
            <div class="field"><label for="musicUploadAlbum">Album / project</label><input id="musicUploadAlbum" name="albumTitle" maxlength="160" /></div>
            <div class="field"><label for="musicUploadGenre">Genre</label><input id="musicUploadGenre" name="genre" maxlength="80" /></div>
          </div>
          <div class="field"><label for="musicUploadFile">Audio file *</label><input id="musicUploadFile" name="audio" type="file" accept="audio/mpeg,audio/mp4,audio/x-m4a,audio/wav,audio/aac,audio/flac,audio/ogg,.mp3,.m4a,.wav,.aac,.flac,.ogg" required /><small class="muted">MP3, M4A/MP4, WAV, AAC, FLAC or OGG · maximum 50 MB.</small></div>
          <label class="toggle" style="margin:8px 0"><input id="musicUploadExplicit" type="checkbox" /><span>Explicit content</span></label>
          <label class="toggle" style="margin:8px 0 14px"><input id="musicUploadRights" type="checkbox" required /><span>I certify that I own or control the rights needed to upload this audio, including applicable permissions for beats, samples and collaborators. This is not a copyright registration or claim. *</span></label>
          <button class="btn primary" type="submit" id="musicUploadSubmit">Upload private draft</button>
          <p class="muted" id="musicUploadStatus" role="status" aria-live="polite" style="margin:10px 0 0"></p>
        </form>
        <div style="margin-top:18px"><h3>My draft uploads</h3><div id="pikkMusicUploadList"><p class="muted">Loading drafts…</p></div></div>
        <a class="btn ghost" href="#/music">Music overview</a>
      </section>`:f=`<div class="card" id="music-focused-view">
        <h2>Upload Music</h2>
        ${Ea()}
        <p class="muted">The creator upload backend is being connected. This screen will not save audio locally or pretend a file was uploaded.</p>
        <a class="btn" href="#/profile">Account / creator profile</a>
        <a class="btn ghost" href="#/music">Music overview</a>
      </div>`:f=`<div class="card" id="music-focused-view">
        <h2>Beats</h2>
        ${Ea()}
        <p class="muted">Not available yet · TEST MODE. The producer beat marketplace and licensing checkout are still in development.</p>
        <a class="btn ghost" href="#/music">Music overview</a>
      </div>`);const v=u.length?`<div class="card catalog-admin-music">
        <h2>From Admin</h2>
        <p class="muted">Published songs &amp; albums added in Admin · TEST MODE (device-local).</p>
        <div class="cover-row">${u.map(w=>`
          <div class="cover-card catalog-item" data-id="${l(w.id)}" style="flex:0 0 160px">
            <span class="badge-cs">${l(w.type)}</span>
            <img data-idb-src="${l(w.coverRef||"")}" src="${l(w.coverRef&&!w.coverRef.startsWith("idb:")?w.coverRef:"")}" alt="${l(w.title)}" style="width:160px;height:160px;object-fit:cover;background:#111" />
            <div class="t">${l(w.title)}</div>
            <div class="muted" style="font-size:11px">${l(w.artist)}</div>
            ${w.mediaRef?`<audio class="catalog-audio" data-idb-src="${l(w.mediaRef)}" controls preload="none" style="width:100%;margin-top:6px"></audio>`:""}
          </div>`).join("")}</div>
      </div>`:"",b=lt.find(w=>w.cover)||null,y=lt.filter(w=>w.cover).slice(0,5),S=`
    ${`
    <section class="pikk-music-showcase card" aria-label="Official PIKK music discovery">
      <div class="pikk-music-showcase-copy">
        <p class="kicker">PIKK MUSIC · DISCOVER</p>
        <h2>Discover the sound.</h2>
        <p>Stream verified releases, browse albums and playlists, and explore the Vault.</p>
        <div class="pikk-music-showcase-actions">
          <a class="btn primary" href="#/music?view=songs">Listen to Songs</a>
          <a class="btn ghost" href="#/music?view=albums">Browse Albums</a>
        </div>
        <span class="pikk-music-showcase-note">Official listening destinations · TEST MODE for purchases and memberships</span>
      </div>
      ${b?`<div class="pikk-music-showcase-art"><img src="${l(b.cover)}" alt="${l(b.title)} official cover" decoding="async" loading="eager"/><span>${l(b.title)}</span></div>`:""}
    </section>
    <nav class="pikk-music-categories" aria-label="Music categories">
      <a href="#/music?view=songs" class="${t==="songs"?"on":""}">Songs</a>
      <a href="#/music?view=albums" class="${t==="albums"?"on":""}">Albums</a>
      <a href="#/music?view=beats" class="${t==="beats"?"on":""}">Beats</a>
      <a href="#/music?view=playlists" class="${t==="playlists"?"on":""}">Playlists</a>
      <a href="#/music#vault">Vault</a>
      <a href="#/ai-artists">AI Artists · Clearly labeled</a>
      <a href="#/shield">PIKK Shield · Rights preview</a>
      <a href="#/support">PIKK Support · Help & tickets</a>
    </nav>
    <section class="pikk-music-release-strip" aria-label="Official music covers">
      <div class="pikk-music-release-header"><h3>Listen &amp; discover</h3><a href="#/music#stream-everywhere">See all releases →</a></div>
      <div class="pikk-music-release-row">
        ${y.map(w=>`<a class="pikk-music-release-tile" href="#/music#stream-everywhere">
          <img src="${l(w.cover)}" alt="${l(w.title)} cover" loading="lazy" decoding="async"/>
          <strong>${l(w.title)}</strong>
          <small>${l(w.artist||"DatBoiSkeet")}</small>
        </a>`).join("")}
      </div>
    </section>`}
    ${Rn("music")}
    ${f}
    <div class="card">
      <h2>Upcoming Releases</h2>
      <p class="muted">Real DatBoiSkeet cover art · playback unlocks when released. No fake tracks.</p>
      <div class="cover-row">${o}</div>
    </div>
    ${v}


    <div class="card" id="youtube-mixes">
      <h2>YouTube Mixes · Channel</h2>
      <p class="muted">Dogs &amp; mixes stream from the <strong>original YouTube source</strong> (embeds / Play on YouTube). Not rehosted. Released catalog still uses Stream Everywhere below.</p>
      <div class="row wrap" style="gap:8px;margin:10px 0 14px">
        <a class="btn" href="${l(Ee.youtube)}" target="_blank" rel="noopener">Official channel</a>
        <a class="btn ghost" href="${l(Ee.youtubeHandle)}" target="_blank" rel="noopener">@DatBoiSkeet1</a>
        ${wr.map(w=>`<a class="btn ghost" href="${l(w.youtube)}" target="_blank" rel="noopener">${l(w.title)}</a>`).join("")}
      </div>
      <div class="yt-mix-grid">
        ${to.map(w=>`
          <article class="yt-mix-card">
            <div class="hero-video" style="margin:0 0 10px">
              <iframe src="${l($t(w.embed))}" title="${l(w.title)}" allowfullscreen loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
            </div>
            <h3 style="margin:0 0 6px">${l(w.title)}</h3>
            <p class="muted" style="margin:0 0 10px;font-size:13px">${l(w.blurb||"")}</p>
            <a class="btn" href="${l(w.youtube)}" target="_blank" rel="noopener">Play on YouTube</a>
          </article>`).join("")}
      </div>
    </div>

    <div class="card" id="stream-everywhere">
      <h2>Featured · Stream Everywhere</h2>
      <p class="muted">Official DatBoiSkeet releases — Apple Music is the primary listening destination: use the Apple-hosted player on supported releases or open the song in Apple Music. Other verified platforms are optional. Full Apple Music playback may require a subscription. External streams are not rehosted in-app. Separate from Vault &amp; purchases.</p>
      <div class="stream-artist row wrap" style="gap:8px;margin:10px 0 14px">
        <span class="chip">Artist</span>
        <a class="btn stream-plat stream-plat-apple" href="${l(Ee.apple)}" target="_blank" rel="noopener">Apple Music · Listen</a>
        <a class="btn ghost stream-plat stream-plat-spotify" href="${l(Ee.spotify)}" target="_blank" rel="noopener">Spotify · Alternative</a>
        <a class="btn stream-plat stream-plat-youtubeMusic" href="${l(Ee.youtubeMusic)}" target="_blank" rel="noopener">YouTube Music</a>
        <a class="btn stream-plat stream-plat-youtube" href="${l(Ee.youtube)}" target="_blank" rel="noopener">YouTube</a>
      </div>
      <div class="stream-grid">
        ${lt.map(dr).join("")}
        ${m.map(dr).join("")}
      </div>
      <p class="muted" style="margin-top:12px;font-size:12px">Tidal / Amazon Music omitted until official links are verified. Admin can add more via streaming link fields.</p>
    </div>

    <div class="card">
      <h2>My Music</h2>
      <p class="muted">Purchases stay here even if membership ends.</p>
      ${c.length?`<div class="cover-row">${c.map(w=>`
            <div class="cover-card" style="flex:0 0 120px">
              <img src="${l(w.cover)}" alt="${l(w.title)}" style="width:120px;height:120px" />
              <div class="t">${l(w.title)}</div>
              <div class="muted" style="font-size:11px">Owned · Coming Soon</div>
            </div>`).join("")}</div>`:'<p class="muted">Nothing purchased yet. Buy a Coming Soon cover below (demo · no charge).</p>'}
    </div>

    <div class="card">
      <h2>Buy (demo)</h2>
      <p class="muted">TEST MODE — no charges. Marks the cover as owned in My Music. Audio not available until release.</p>
      <div style="display:flex;flex-direction:column;gap:10px">${d}</div>
    </div>

    <div class="card" id="vault">
      <h2>Vault ${i?'<span class="chip" style="border-color:var(--line);color:var(--tx)">Unlocked · '+l(sc(a))+"</span>":'<span class="chip">Locked</span>'}</h2>
      <p class="muted" style="font-size:12px;margin:6px 0 0" id="vaultApiStatus">Demo membership cards below are separate from real Vault media.${Fn()?" Checking storage readiness…":" API not configured."}</p>
      <p class="muted">Exclusive unreleased tracks &amp; previews for members. Nested under Music — not a bottom-nav tab.</p>

      <div class="vault-grid" style="margin:12px 0">
        ${Tk(i)}
      </div>

      ${i?`<div class="vault-lock" style="border-style:solid;border-color:#2a4a3a;color:var(--tx)">
              ✅ Membership active: <strong>${l(sc(a))}</strong>. Exclusive cards above are unlocked.
              Cancel anytime with the tier button below (demo). Purchased My Music items are kept.
            </div>`:`<div class="vault-lock">
              🔒 Vault locked. Sign in, then tap <strong>Join · TEST MODE</strong> on PIKK+ or Backstage below.
              Locked cards show title/cover only — no exclusive content until you join.
            </div>`}

      ${vk()}

      <h3 style="margin:16px 0 8px">Membership (TEST MODE)</h3>
      <div class="grid-2">${r}</div>
    </div>

  `;return L("Music & Vault",S,{lead:"Singles, albums, Coming Soon, and member Vault."})}function Pk(e=[]){return e.length?`<div class="support-history">${e.map(t=>`<article class="card" style="margin:0 0 8px"><div class="row wrap"><strong>${l(t.title)}</strong><span class="chip">${l(t.status)}</span></div><p class="muted" style="margin:5px 0">${l(t.artist_name)}${t.album_title?" · "+l(t.album_title):""}</p><small class="muted">${l(t.original_name)} · ${Math.max(1,Math.round((Number(t.size_bytes)||0)/1024/1024*10)/10)} MB${t.explicit_content?" · Explicit":""}</small><div style="margin-top:8px"><button type="button" class="btn ghost music-draft-delete" data-id="${l(t.id)}">Delete draft</button></div></article>`).join("")}</div>`:'<p class="muted">No backend music drafts yet.</p>'}function nc(e){Kn(e);const t=document.getElementById("vaultApiStatus");t&&Fn()&&bp().then(m=>{t.isConnected&&(m.reachable?m.mediaStorage?t.textContent="Worker reports media storage ready · use My Vault media panel for private uploads (no thumbnails/transcoding yet).":t.textContent="API base set · media storage not ready (R2 unbound / media_storage:false) · My Vault media mutations disabled.":t.textContent="API base set · could not reach /health · My Vault media mutations disabled.")}).catch(()=>{t.isConnected&&(t.textContent="API base set · could not reach /health · My Vault media mutations disabled.")}),yk(e);const s=e.querySelector("#pikkMusicUploadForm"),a=e.querySelector("#pikkMusicUploadList"),i=e.querySelector("#musicUploadStatus");Ek();let n=0;const o=Ke()||null;ca+=1;const r=ca;String(o||"")!==String(ec||"")&&(ec=o,a&&(a.innerHTML=""));const c=()=>r===ca&&String(Ke()||"")===String(o||""),d=async()=>{if(!a)return;const m=++n,p=Ke()||null;if(!p){if(!c()||m!==n)return;a.innerHTML='<p class="muted">Sign in from <a href="#/profile">Profile</a> to view your music drafts.</p>';return}try{const f=await cr.list();if(!c()||m!==n||String(Ke()||"")!==String(p))return;const v=Array.isArray(f==null?void 0:f.uploads)?f.uploads:[];a.innerHTML=Pk(v);const b=la(p).filter(y=>!v.some(k=>k&&k.id===y));for(const y of b)a.insertAdjacentHTML("beforeend",`<article class="card" style="margin:0 0 8px" data-cleanup-pending="1"><div class="row wrap"><strong>Draft</strong><span class="chip">cleanup pending</span></div><p class="muted" style="margin:5px 0">Storage delete incomplete — retry required (no automatic sweeper).</p><div style="margin-top:8px"><button type="button" class="btn ghost music-draft-cleanup-retry" data-id="${l(y)}">Retry storage cleanup</button></div></article>`)}catch(f){if(!c()||m!==n)return;a.innerHTML=(f==null?void 0:f.status)===401?'<p class="muted">Sign in from <a href="#/profile">Profile</a> to view your music drafts.</p>':`<p class="muted">Could not load drafts: ${l((f==null?void 0:f.message)||"Unknown error")}</p>`}};a==null||a.addEventListener("click",async m=>{var k,S;const p=m.target.closest(".music-draft-delete,.music-draft-cleanup-retry");if(!p)return;const f=p.classList.contains("music-draft-cleanup-retry"),v=String(p.dataset.id||""),b=Ke()||null;if(!b){g("Sign in required");return}if(!Go.test(v)){fi(b,la(b).filter(E=>E!==v)),(k=p.closest("article"))==null||k.remove(),g("Invalid draft id");return}if(!f&&!confirm("Delete this private music draft?")||p.dataset.busy==="1")return;p.dataset.busy="1",p.disabled=!0;const y=r;try{const E=await cr.deleteDraft(v),w=y===ca,C=String(Ke()||"")===String(b);if(E!=null&&E.cleanup_pending||E!=null&&E.retry_required){if(fi(b,la(b).concat(v)),!w||!C)return;g(E.message||"Storage delete failed — retry Delete to finish. No automatic cleanup.");const I=p.closest("article");I&&(I.dataset.cleanupPending="1",p.textContent="Retry storage cleanup",p.classList.add("music-draft-cleanup-retry"),p.classList.remove("music-draft-delete"),p.disabled=!1,p.dataset.busy="0");return}if(fi(b,la(b).filter(I=>I!==v)),!w||!C)return;g(f?"Stored audio removed":"Music draft deleted"),await d()}catch(E){const w=y===ca,C=String(Ke()||"")===String(b);if((E==null?void 0:E.status)===404||(E==null?void 0:E.status)===409){if(fi(b,la(b).filter(I=>I!==v)),!w||!C)return;(S=p.closest("article"))==null||S.remove(),g((E==null?void 0:E.message)||((E==null?void 0:E.status)===409?"Only private drafts can be deleted":"Draft not found"));return}if(!w||!C)return;g((E==null?void 0:E.message)||"Could not delete music draft"),p.disabled=!1,p.dataset.busy="0"}}),s==null||s.addEventListener("submit",async m=>{var v,b,y,k,S,E,w,C,I,A,$,_;m.preventDefault();const p=(b=(v=e.querySelector("#musicUploadFile"))==null?void 0:v.files)==null?void 0:b[0];if(!p)return g("Choose an audio file");const f=e.querySelector("#musicUploadSubmit");f&&(f.disabled=!0),i&&(i.textContent="Uploading private draft…");try{const x=await cr.upload({audio:p,title:((k=(y=e.querySelector("#musicUploadTitle"))==null?void 0:y.value)==null?void 0:k.trim())||"",artistName:((E=(S=e.querySelector("#musicUploadArtist"))==null?void 0:S.value)==null?void 0:E.trim())||"",albumTitle:((C=(w=e.querySelector("#musicUploadAlbum"))==null?void 0:w.value)==null?void 0:C.trim())||"",genre:((A=(I=e.querySelector("#musicUploadGenre"))==null?void 0:I.value)==null?void 0:A.trim())||"",rightsCertified:!!(($=e.querySelector("#musicUploadRights"))!=null&&$.checked),explicitContent:!!((_=e.querySelector("#musicUploadExplicit"))!=null&&_.checked)});if(!c())return;i&&(i.textContent=`Draft uploaded: ${x.upload.title}. It is not published yet.`),g("Music draft uploaded"),s.reset(),await d()}catch(x){if(!c())return;const B={unauthenticated:"Sign in to upload music.",email_unverified:"Verify your email before uploading music.",creator_role_required:"Add Creator, Artist or Producer to your PIKK account before uploading.",media_storage_not_configured:"PIKK media storage is not connected yet. No file was uploaded.",rights_required:"Confirm that you own or control the rights to this audio."}[x==null?void 0:x.code]||(x==null?void 0:x.message)||"Could not upload music";i&&(i.textContent=B),g(B)}finally{f&&(f.disabled=!1)}}),a&&d();const u=e.querySelector("#youtube-mixes")||e;On(u),e.querySelectorAll(".mem-toggle").forEach(m=>{m.addEventListener("click",p=>{p.preventDefault();const f=m.dataset.on==="1",v=gn(m.dataset.tier,!f);if(v!=null&&v.error)return g("Sign in required — open Profile first");g(f?"Membership cancelled (demo) · My Music purchases kept":`Joined ${m.dataset.tier} (TEST MODE) · Vault unlocked`),tc("#/music"),setTimeout(()=>{var b;return(b=document.getElementById("vault"))==null?void 0:b.scrollIntoView({behavior:"smooth",block:"start"})},40)})}),e.querySelectorAll(".buy-track").forEach(m=>{m.addEventListener("click",p=>{p.preventDefault();const f=Jm(m.dataset.id);if(f!=null&&f.error)return g("Sign in required");g("Added to My Music (demo · no charge)"),tc("#/music")})}),e.querySelectorAll("[data-idb-src]").forEach(async m=>{const p=m.getAttribute("data-idb-src");if(!p)return;const f=await Nn(p);f&&(m.tagName==="IMG"||m.tagName==="AUDIO"||m.tagName==="VIDEO")&&(m.src=f)})}const Vo="pikk_ai_artists_local_drafts_v1",Ep=Object.freeze(["Fully AI-generated music","AI-assisted music with human performance","Human-made music with AI artwork only"]),Ik="AI-generated or AI-assisted";function Mk(e,t=Date.now()){const s=String(e.artist||"").trim().slice(0,80),a=String(e.track||"").trim().slice(0,120),i=String(e.creation||""),n=String(e.description||"").trim().slice(0,600),o=Number(e.price);if(!s||!a||!Ep.includes(i)||!e.confirmed)throw Error("Artist, title, creation type and honest AI disclosure are required.");if(!Number.isFinite(o)||o<0||o>100)throw Error("Preview price must be between $0 and $100.");return{id:"ai-draft-"+t+"-"+Math.random().toString(36).slice(2,8),artist:s,track:a,creation:i,description:n,price:o,createdAt:t,status:"Private local draft · not published",disclosure:Ik}}function Ho(e){try{const t=JSON.parse(e.getItem(Vo)||"[]");return Array.isArray(t)?t.filter(s=>s&&typeof s.id=="string").slice(0,40):[]}catch{return[]}}function Lk(e,t){const s=[t,...Ho(e)].slice(0,40);return e.setItem(Vo,JSON.stringify(s)),s}function _k(e,t){const s=Ho(e).filter(a=>a.id!==t);return e.setItem(Vo,JSON.stringify(s)),s}function Dk(){const e=Ho(window.localStorage),t=e.length?e.map(s=>`<article class="card ai-artist-draft"><div class="row wrap"><strong>${l(s.track)}</strong><span class="chip">AI · ${l(s.creation)}</span></div><p class="muted">by ${l(s.artist)} · Preview price $${s.price.toFixed(2)}</p><p class="muted">${l(s.status)}</p><button type="button" class="btn ghost ai-artist-delete" data-id="${l(s.id)}">Delete draft</button></article>`).join(""):'<p class="muted">No AI music drafts saved on this device. This is not a public music catalog.</p>';return L("PIKK AI Artists",`
  <div class="ai-artist-studio">
   <header class="ai-artist-hero"><span class="ai-artist-kicker">PIKK MUSIC · DISTINCT AI CREATOR SPACE</span><h2>AI creativity. Clearly labeled.</h2><p>AI artists can build communities and, once commerce launches, offer songs for purchase. Human musicians remain clearly distinguished in the main music experience.</p><p class="ai-artist-caution"><strong>EARLY ACCESS / TEST MODE:</strong> No AI audio uploads, public profiles, followers, streams or song sales are enabled here yet. Drafts are stored only on this device. Setting a price does not activate checkout.</p></header>
   <div class="ai-artist-policies">
    <article class="card"><h3>AI Artists discovery</h3><p>A separate, opt-in category for fully AI-generated songs and virtual performers, with obvious AI labels on tracks and profiles.</p></article>
    <article class="card"><h3>Real artists stay distinct</h3><p>Human-made music remains clearly identified. AI-assisted works are labeled by their actual contribution; declaring AI artwork alone does not make the song AI-generated.</p></article>
    <article class="card"><h3>Fans and music purchases</h3><p>Planned: follow AI artists, comment, share, listen and buy clearly licensed tracks to keep permanently. No live payments are available in this preview.</p></article>
    <article class="card"><h3>Ownership and safety</h3><p>Creators must disclose AI use, confirm commercial rights and avoid impersonating real artists or cloning voices without permission. Review and appeals will be required before sales. <a href="#/creator-rights">View prohibited conduct and creator rights policy</a>.</p></article>
   </div>
   <div class="ai-artist-columns">
    <section class="card ai-artist-panel"><h3>Prepare an AI artist listing</h3><p class="muted">Save a private demo draft. This does not upload music or make it searchable by other users.</p>
     <form id="aiArtistForm">
       <div class="field"><label for="aiArtistName">Artist / virtual artist name *</label><input id="aiArtistName" name="artist" maxlength="80" required /></div>
       <div class="field"><label for="aiTrackName">Song title *</label><input id="aiTrackName" name="track" maxlength="120" required /></div>
       <div class="field"><label for="aiCreationType">How was this made? *</label><select id="aiCreationType" name="creation">${Ep.map(s=>`<option value="${l(s)}">${l(s)}</option>`).join("")}</select></div>
       <div class="field"><label for="aiPreviewPrice">Planned purchase price in USD (preview only)</label><input id="aiPreviewPrice" name="price" type="number" min="0" max="100" step=".01" value="1.00" required /></div>
       <div class="field"><label for="aiDescription">Description (optional)</label><textarea id="aiDescription" name="description" maxlength="600"></textarea></div>
       <label class="ai-artist-certify"><input type="checkbox" id="aiArtistCertify" required /> I accurately disclosed the use of AI and confirm I hold or can obtain the necessary commercial rights, including voice and likeness permissions.</label>
       <button type="submit" class="btn primary">Save private AI music draft</button>
     </form>
    </section>
    <section class="card ai-artist-panel"><h3>My private drafts (${e.length})</h3><div class="ai-artist-drafts">${t}</div><p class="muted">A real AI Artist storefront, public discovery feed and licensed downloadable sales require backend, payments and rights verification.</p></section>
   </div>
  </div>`,{lead:"Dedicated AI music category · Disclosure first"})}function Ok(e){var t;(t=e.querySelector("#aiArtistForm"))==null||t.addEventListener("submit",s=>{s.preventDefault();const a=s.currentTarget;try{const i=Mk({artist:a.elements.artist.value,track:a.elements.track.value,creation:a.elements.creation.value,price:a.elements.price.value,description:a.elements.description.value,confirmed:e.querySelector("#aiArtistCertify").checked});Lk(window.localStorage,i),g("Private AI artist draft saved · not published"),location.hash==="#/ai-artists"&&(location.hash="#/ai-artists?updated=1"),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(i){g(i.message)}}),e.querySelectorAll(".ai-artist-delete").forEach(s=>s.addEventListener("click",()=>{_k(window.localStorage,s.dataset.id),window.dispatchEvent(new HashChangeEvent("hashchange"))}))}const Un="pikk_shield_intake_v1",en=30,zo=Object.freeze(["Original creator","Licensed with permission","Authorized representative"]);function qs(e){const t=String(e||"").trim();if(!t)return"";try{const s=new URL(t);return["https:","http:"].includes(s.protocol)?s.href:""}catch{return""}}function qk(e,t=Date.now()){const s=String(e.title||"").trim().slice(0,120),a=String(e.owner||"").trim().slice(0,100),i=String(e.rights||""),n=String(e.contact||"").trim().slice(0,180),o=String(e.notes||"").trim().slice(0,800),r=qs(e.source);if(!s||!a||!n||!zo.includes(i)||!e.certified)throw new Error("Complete title, rights holder, contact, ownership basis and certification.");if(String(e.source||"").trim()&&!r)throw new Error("Use a valid http or https link.");return{id:"shield-"+t+"-"+Math.random().toString(36).slice(2,8),type:"rights-declaration",title:s,owner:a,rights:i,contact:n,notes:o,source:r,at:t,status:"Local draft — not submitted"}}function Vs(e){try{const t=JSON.parse(e.getItem(Un)||"[]");return Array.isArray(t)?t.filter(s=>s&&s.type==="rights-declaration").slice(0,en):[]}catch{return[]}}function Rk(e,t){const s=[t,...Vs(e)].slice(0,en);return e.setItem(Un,JSON.stringify(s)),s}function Kk(e,t){const s=Vs(e).filter(a=>a.id!==t);return e.setItem(Un,JSON.stringify(s)),s}function Nk(e){const t=Vs(e).map(s=>({id:String(s.id||""),type:"rights-declaration",title:String(s.title||""),owner:String(s.owner||""),rights:String(s.rights||""),contact:String(s.contact||""),notes:String(s.notes||""),source:qs(s.source),at:Number.isFinite(s.at)?s.at:null,status:"Local draft — not submitted"}));return JSON.stringify({format:"PIKK Shield local rights drafts",version:1,drafts:t},null,2)}function Bk(e,t){if(typeof t!="string"||t.length>65536)throw new Error("Backup file must be under 64 KB.");let s;try{s=JSON.parse(t)}catch{throw new Error("Invalid JSON backup file.")}if(!s||s.format!=="PIKK Shield local rights drafts"||s.version!==1||!Array.isArray(s.drafts)||s.drafts.length>en)throw new Error("Not a supported PIKK Shield backup (maximum 30 drafts).");const a=s.drafts.map((c,d)=>{if(!c||typeof c!="object"||Array.isArray(c))throw new Error("Invalid draft in backup.");for(const u of["id","title","owner","rights","contact","notes","source"])if(typeof c[u]!="string")throw new Error("Invalid draft field: "+u);if(!/^shield-[a-zA-Z0-9-]{1,80}$/.test(c.id)||!c.title.trim()||c.title.length>120||!c.owner.trim()||c.owner.length>100||!zo.includes(c.rights)||!c.contact.trim()||c.contact.length>180||c.notes.length>800||c.source&&(!qs(c.source)||qs(c.source)!==c.source)||c.at!==null&&(!Number.isFinite(c.at)||c.at<0))throw new Error("Backup draft "+(d+1)+" contains invalid fields.");return{id:c.id,type:"rights-declaration",title:c.title.trim(),owner:c.owner.trim(),rights:c.rights,contact:c.contact.trim(),notes:c.notes,source:qs(c.source),at:c.at??Date.now(),status:"Local draft — not submitted"}}),i=Vs(e),n=new Set(i.map(c=>c.id)),o=[];for(const c of a)n.has(c.id)||(n.add(c.id),o.push(c));const r=o.slice(0,Math.max(0,en-i.length));return r.length&&e.setItem(Un,JSON.stringify([...r,...i])),{added:r.length,duplicates:a.length-o.length,total:Vs(e).length}}const Gn={composition:"Musical composition",recording:"Sound recording"},Vn={original:"Original rights holder",exclusive_license:"Exclusive license",nonexclusive_license:"Nonexclusive license",representative:"Authorized representative",assignment:"Rights assignment"},jk=["submitted","needs_evidence","rejected","withdrawn"],qi=e=>typeof e=="string"&&/^ri_[A-Za-z0-9_-]{1,70}$/.test(e),xp=e=>typeof e=="string"&&/^med_[A-Za-z0-9_-]{1,70}$/.test(e),tn=(e,t)=>typeof t=="string"&&Object.hasOwn(e,t);function Fk(e,t){const s=String(e.title||"").trim(),a=String(e.rights_holder||"").trim(),i=String(e.rights_notes||"").trim(),n=String(e.territories||"").split(",").map(r=>r.trim().toUpperCase()).filter(Boolean),o=Array.isArray(e.evidence_ids)?e.evidence_ids:[];if(!s||s.length>160||!a||a.length>160||i.length<5||i.length>2e3||!tn(Gn,e.work_type)||!tn(Vn,e.rights_basis))throw new Error("Complete work, holder, rights type and details.");if(!n.length||n.length>25||new Set(n).size!==n.length||n.some(r=>!/^([A-Z]{2}|WORLDWIDE)$/.test(r))||n.includes("WORLDWIDE")&&n.length!==1)throw new Error("Enter comma-separated country codes or WORLDWIDE alone.");if(!o.length||o.length>6||new Set(o).size!==o.length||o.some(r=>!xp(r)||!t.has(r)))throw new Error("Choose one to six eligible private Vault items.");if(e.attested!==!0||typeof e.third_party_material!="boolean")throw new Error("Disclose third-party material and confirm your rights declaration.");return{title:s,rights_holder:a,rights_notes:i,work_type:e.work_type,rights_basis:e.rights_basis,territories:n,evidence_ids:o,attested:!0,third_party_material:e.third_party_material}}function rc(e){return Array.isArray(e)?e.filter(t=>t&&xp(t.id)&&t.state==="ready"&&t.access==="private"&&t.story===!1).map(t=>({id:t.id,filename:String(t.filename||"Private Vault item").slice(0,120),type:String(t.type||"media")})):[]}function Uk(e,t){if(!e||!qi(e.id)||!jk.includes(e.status)||e.external_claims_allowed!==!1||typeof e.title!="string"||typeof e.rights_holder!="string"||!tn(Gn,e.work_type)||!tn(Vn,e.rights_basis)||!Array.isArray(e.territories)||!e.territories.every(a=>typeof a=="string"))return null;const s={id:e.id,title:e.title,rights_holder:e.rights_holder,status:e.status,work_type:e.work_type,rights_basis:e.rights_basis,territories:e.territories,third_party_material:e.third_party_material===!0};return t?{...s,evidence_count:Number.isInteger(e.evidence_count)?e.evidence_count:0}:{...s,review_reason:typeof e.review_reason=="string"?e.review_reason:"",evidence_count:Array.isArray(e.evidence_ids)?e.evidence_ids.length:0}}async function sn(e,t,s=globalThis.fetch,a){var i,n;if(!/^https:\/\//.test(e||"")||typeof s!="function")return{state:"not_connected"};try{const o={credentials:"include",headers:{Accept:"application/json"}};a!==void 0&&(o.method="POST",o.headers["Content-Type"]="application/json",o.body=JSON.stringify(a));const r=await s(e+t,o);let c;try{c=await r.json()}catch{return{state:"error"}}return r.status===503&&((i=c==null?void 0:c.error)==null?void 0:i.code)==="rights_intake_disabled"?{state:"inactive"}:r.status===401?{state:"unauthenticated"}:r.status===403?{state:"forbidden"}:r.ok?{state:"ok",data:c}:{state:"error",code:typeof((n=c==null?void 0:c.error)==null?void 0:n.code)=="string"?c.error.code:null}}catch{return{state:"not_connected"}}}async function oc(e,t=!1,s=globalThis.fetch){var n;const a=await sn(e,t?"/admin/rights-intakes":"/rights/intakes",s);if(a.state!=="ok")return a;if(((n=a.data)==null?void 0:n.mode)!=="metadata-review-only"||!Array.isArray(a.data.intakes))return{state:"error"};const i=a.data.intakes.map(o=>Uk(o,t));return i.some(o=>o===null)?{state:"error"}:{state:"ok",entries:i}}async function ur(e,t,s,a,i=globalThis.fetch){var d;let n,o;if(t==="submit")n="/rights/intakes",o=["submitted"];else if(t==="withdraw"&&qi(s))n="/rights/intakes/"+s+"/withdraw",a={},o=["withdrawn"];else if(t==="review"&&qi(s)&&["needs_evidence","rejected"].includes(a==null?void 0:a.decision)&&typeof a.reason=="string"&&a.reason.trim().length>=3&&a.reason.length<=500)n="/admin/rights-intakes/"+s+"/review",o=[a.decision],a={decision:a.decision,reason:a.reason.trim()};else return{state:"invalid_action"};const r=await sn(e,n,i,a);if(r.state!=="ok")return r;const c=(d=r.data)==null?void 0:d.intake;return c&&qi(c.id)&&(!s||c.id===s)&&o.includes(c.status)&&c.external_claims_allowed===!1?{state:"ok",id:c.id,status:c.status}:{state:"error"}}const Gk={VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},lc={loading:"Checking secure intake availability…",inactive:"Secure rights intake is not activated. Local drafts remain device-only; no filing or claims can be submitted.",unauthenticated:"Sign in with a verified PIKK account to use secure intake.",forbidden:"A verified account or reviewer permission is required.",not_connected:"The secure intake server is not connected.",error:"Secure intake could not be verified. Try again later."},Vk={submitted:"Submitted for metadata review",needs_evidence:"More evidence requested",rejected:"Rejected",withdrawn:"Withdrawn"},cc=e=>Object.entries(e).map(([t,s])=>`<option value="${l(t)}">${l(s)}</option>`).join(""),Cp=(e,t=!1)=>e.length?e.map(s=>`<article class="card" data-rights-id="${l(s.id)}"><strong>${l(s.title)}</strong><p class="muted">${l(s.rights_holder)} · ${l(Gn[s.work_type])} · ${l(Vn[s.rights_basis])}</p><p>${l(Vk[s.status])} · Territories: ${l(s.territories.join(", "))} · Evidence: ${l(s.evidence_count)} · Third-party material: ${s.third_party_material?"Yes":"No"}</p>${s.review_reason&&!t?`<p>Reviewer reason: ${l(s.review_reason)}</p>`:""}${t?`<form class="pikk-rights-review" data-rights-id="${l(s.id)}"><div class="field"><label>Review decision<select name="decision" required><option value="needs_evidence">Request more evidence</option><option value="rejected">Reject submission</option></select></label></div><div class="field"><label>Reason<textarea name="reason" minlength="3" maxlength="500" required></textarea></label></div><button type="submit" class="btn ghost">Record review</button></form>`:["submitted","needs_evidence"].includes(s.status)?`<button type="button" class="btn ghost" data-rights-action="withdraw" data-rights-id="${l(s.id)}">Withdraw submission</button>`:""}<p class="muted">External claims are not authorized.</p></article>`).join(""):'<p class="muted">No records.</p>';function Ap(e){var t;return e.state!=="ok"?`<section class="card"><h3>Secure rights intake</h3><p role="status" class="muted">${l(lc[e.state]||lc.error)}</p><button type="button" class="btn ghost" data-rights-action="refresh">Check availability</button></section>`:`<section class="card"><h3>Secure rights intake</h3><p>Metadata review only. This does not register copyrights, verify ownership, or authorize an external claim.</p>
 <div class="row wrap"><button type="button" class="btn ghost" data-rights-action="refresh">Refresh records</button><button type="button" class="btn ghost" data-rights-action="staff">Check reviewer queue</button></div>
 <div id="secureRightsStaff"></div>
 <h4>File a rights declaration</h4>
 ${(t=e.evidence)!=null&&t.length?`<form id="secureRightsForm" autocomplete="off">
 <div class="field"><label for="secureRightsTitle">Work title</label><input id="secureRightsTitle" name="title" maxlength="160" required></div>
 <div class="field"><label for="secureRightsHolder">Rights holder</label><input id="secureRightsHolder" name="rights_holder" maxlength="160" required></div>
 <div class="field"><label for="secureRightsWork">Work type</label><select id="secureRightsWork" name="work_type">${cc(Gn)}</select></div>
 <div class="field"><label for="secureRightsBasis">Rights basis</label><select id="secureRightsBasis" name="rights_basis">${cc(Vn)}</select></div>
 <div class="field"><label for="secureRightsTerritories">Territories (country codes separated by commas, or WORLDWIDE)</label><input id="secureRightsTerritories" name="territories" maxlength="150" required placeholder="US, CA"></div>
 <div class="field"><label for="secureRightsNotes">Rights details, license limitations and collaborators</label><textarea id="secureRightsNotes" name="rights_notes" minlength="5" maxlength="2000" required></textarea></div>
 <div class="field"><label for="secureRightsThird">Third-party material (samples, beats, or licensed material)</label><select id="secureRightsThird" name="third_party" required><option value="">Choose</option><option value="yes">Yes</option><option value="no">No</option></select></div>
 <fieldset><legend>Choose 1–6 private, ready Vault items</legend><div id="secureRightsEvidence">${e.evidence.map(s=>`<label class="shield-certify"><input type="checkbox" name="evidence" value="${l(s.id)}"> ${l(s.filename)} · ${l(s.type)}</label>`).join("")}</div></fieldset>
 <label class="shield-certify"><input type="checkbox" name="attested" required> I attest that I have the rights or authority described and understand that this is a metadata review, not a claim.</label>
 <button type="submit" class="btn primary">Submit for review</button>
 </form>`:'<p class="muted">No eligible private ready Vault evidence is available in the loaded media. Upload privately in Vault after storage activation.</p>'}
 ${e.nextCursor?'<button type="button" class="btn ghost" data-rights-action="more">Load more Vault evidence</button>':""}
 <p><a href="#/music?view=vault">Go to Vault</a></p>
 <h4>My secure declarations</h4>${Cp(e.entries)}
 </section>`}let dc=0;async function Hk(e,{base:t=No(Gk||{}),fetchImpl:s=globalThis.fetch,confirmAction:a=n=>window.confirm(n),getUser:i=Ke}={}){if(!e)return;const n=++dc,o=i(),r=()=>n===dc&&e.isConnected&&i()===o;let c=!1,d={state:"loading"};const u=()=>{r()&&(e.innerHTML=Ap(d))},m=f=>{if(r()){const v=document.createElement("p");v.setAttribute("role","status"),v.className="muted",v.textContent=f,e.append(v)}};async function p(){var b,y;const f=await oc(t,!1,s);if(!r())return;if(f.state!=="ok"){d=f,u();return}if(!o){d={state:"unauthenticated"},u();return}const v=await sn(t,"/media?limit=100",s);r()&&(d={...f,evidence:v.state==="ok"?rc((b=v.data)==null?void 0:b.media):[],nextCursor:v.state==="ok"&&typeof((y=v.data)==null?void 0:y.next_cursor)=="string"?v.data.next_cursor:null},u())}u(),await p(),e.addEventListener("click",async f=>{var y,k,S,E;const v=(k=(y=f.target).closest)==null?void 0:k.call(y,"button[data-rights-action]");if(!v||!r()||c)return;const b=v.dataset.rightsAction;c=!0;try{if(b==="refresh"){await p();return}if(d.state!=="ok"||!o)return;if(b==="staff"){const w=await oc(t,!0,s);if(!r())return;const C=e.querySelector("#secureRightsStaff");C.innerHTML=w.state==="ok"?'<h4>Copyright reviewer queue</h4><p class="muted">Metadata only. Evidence bytes are not available. No approval or claim action is available.</p>'+Cp(w.entries,!0):'<p role="status" class="muted">Reviewer queue unavailable for this account.</p>';return}if(b==="more"&&d.nextCursor){const w=await sn(t,"/media?limit=100&cursor="+encodeURIComponent(d.nextCursor),s);if(!r())return;if(w.state!=="ok"){m("Could not load more evidence.");return}const C=rc((S=w.data)==null?void 0:S.media).filter(A=>!d.evidence.some($=>$.id===A.id)),I=e.querySelector("#secureRightsForm");d.evidence.push(...C),d.nextCursor=typeof((E=w.data)==null?void 0:E.next_cursor)=="string"?w.data.next_cursor:null,I?(I.querySelector("#secureRightsEvidence").insertAdjacentHTML("beforeend",C.map($=>`<label class="shield-certify"><input type="checkbox" name="evidence" value="${l($.id)}"> ${l($.filename)} · ${l($.type)}</label>`).join("")),d.nextCursor||v.remove()):u();return}if(b==="withdraw"&&d.entries.some(w=>w.id===v.dataset.rightsId&&["submitted","needs_evidence"].includes(w.status))&&a("Withdraw this declaration? It will no longer be reviewed.")){const w=await ur(t,"withdraw",v.dataset.rightsId,{},s);await p(),m(w.state==="ok"?"Withdrawal confirmed by server.":"Withdrawal was not confirmed. Check records.")}}finally{c=!1}}),e.addEventListener("submit",async f=>{var y;const v=f.target;if(!((y=v.matches)!=null&&y.call(v,"#secureRightsForm,.pikk-rights-review"))||(f.preventDefault(),!r()||c||d.state!=="ok"||!o))return;c=!0;const b=new FormData(v);try{let k;if(v.id==="secureRightsForm"){const S=Fk({...Object.fromEntries(b.entries()),evidence_ids:b.getAll("evidence"),attested:b.has("attested"),third_party_material:b.get("third_party")==="yes"?!0:b.get("third_party")==="no"?!1:void 0},new Set(d.evidence.map(E=>E.id)));if(!a("Submit your rights declaration and private Vault references to PIKK for metadata review? No copyright claim will be made.")||!r())return;k=await ur(t,"submit",null,S,s)}else{if(!a("Record this metadata-review decision? This cannot authorize a copyright claim.")||!r())return;k=await ur(t,"review",v.dataset.rightsId,{decision:b.get("decision"),reason:b.get("reason")},s)}k.state==="ok"?(await p(),m("Saved by the server. No external claim was submitted.")):m("Server did not confirm the action. Refresh records before retrying.")}catch(k){m(k.message||"Check the declaration fields.")}finally{c=!1}})}const zk=()=>Vs(window.localStorage);function Wk(){const e=zk(),t=e.length?e.map(s=>{const a=qs(s.source);return`
    <article class="card shield-entry" data-shield-id="${l(s.id)}" data-shield-search="${l(`${s.title||""} ${s.owner||""}`.toLocaleLowerCase())}">
      <div class="row wrap"><strong>${l(s.title)}</strong><span class="chip">${l(s.status)}</span></div>
      <p class="muted">${l(s.owner)} · ${l(s.rights)}</p>
      <details class="shield-draft-details">
        <summary>Review saved draft details</summary>
        <p class="muted"><strong>Contact:</strong> ${l(s.contact||"Not provided")}</p>
        ${a?`<p class="muted"><strong>Source:</strong> <a href="${l(a)}" target="_blank" rel="noopener noreferrer">Open official source</a></p>`:""}
        ${s.notes?`<p class="muted"><strong>Rights details:</strong> ${l(s.notes)}</p>`:""}
        <p class="muted">Saved on this device only · Not submitted to PIKK</p>
      </details>
      <div class="row wrap"><small>${new Date(s.at).toLocaleDateString()}</small><button type="button" class="btn ghost shield-delete" data-id="${l(s.id)}">Delete local draft</button></div>
    </article>`}).join(""):'<p class="muted">No rights declarations saved on this device.</p>';return L("PIKK Shield",`
    <div class="shield-studio">
      <header class="shield-hero">
        <div class="shield-kicker">PIKK CREATOR PROTECTION · EARLY ACCESS</div>
        <h2>Your music. Your rights. Your control.</h2>
        <p>Record a draft ownership declaration for music you have rights to. Local drafts save information only on this device. Secure intake availability is checked separately. <a href="#/creator-rights">Creator rights & authenticity policy</a>.</p>
        <p class="shield-notice"><strong>TEST MODE:</strong> No upload scanning, automated fingerprinting, copyright registration, takedown, or staff review is active. Local draft records are not sent to PIKK.</p>
      </header>
      ${Ea()}
      <div class="shield-grid">
        <section class="card shield-panel">
          <h3>Rights declaration draft</h3>
          <p class="muted">Only certify work you own or are authorized to distribute. This is preparation for a future secure review, not permission to claim another upload. Do not enter confidential agreements or private documents.</p>
          <form id="shieldForm">
            <div class="field"><label for="shieldTitle">Song or album title *</label><input id="shieldTitle" name="title" maxlength="120" required /></div>
            <div class="field"><label for="shieldOwner">Rights holder / artist *</label><input id="shieldOwner" name="owner" maxlength="100" required /></div>
            <div class="field"><label for="shieldRights">Rights basis *</label><select id="shieldRights" name="rights" required>${zo.map(s=>`<option value="${l(s)}">${l(s)}</option>`).join("")}</select></div>
            <div class="field"><label for="shieldContact">Contact for future review *</label><input id="shieldContact" name="contact" maxlength="180" required placeholder="Artist email or business contact" /></div>
            <div class="field"><label for="shieldSource">Official public source link (optional)</label><input id="shieldSource" name="source" type="url" placeholder="https://..." /></div>
            <div class="field"><label for="shieldNotes">Rights details (optional)</label><textarea id="shieldNotes" name="notes" maxlength="800" placeholder="Describe your original work or license permission; note any co-owners, territory, samples or nonexclusive rights"></textarea></div>
            <label class="shield-certify"><input id="shieldCertify" type="checkbox" required /> I certify that I own or am authorized to use these rights, and understand that this is a local draft, not registration or a submitted claim.</label>
            <div class="row wrap shield-form-actions"><button type="submit" class="btn primary">Save rights draft on this device</button><button type="reset" class="btn ghost">Clear form</button></div>
          </form>
        </section>
        <section class="card shield-panel">
          <h3>Protection roadmap</h3>
          <div class="shield-roadmap">
            <div><strong>01 · Rights declarations</strong><span>Local drafts available now; secure intake requires server activation</span></div>
            <div><strong>02 · Audio fingerprinting</strong><span>Planned — no matching or altered-audio detection active</span></div>
            <div><strong>03 · Dispute and appeals</strong><span>Planned — no claim or takedown enforcement active</span></div>
            <div><strong>04 · External platform notices</strong><span>Planned — Rights intake, human review and external notices required; no automatic removal from YouTube, Apple or Spotify</span></div>
          </div>
          <div class="row wrap shield-drafts-header"><h3>My local drafts (${e.length})</h3><div class="row wrap shield-backup-actions">${e.length?'<button type="button" class="btn ghost" id="shieldExportDrafts">Download local backup (.json)</button>':""}<button type="button" class="btn ghost" id="shieldImportDrafts">Restore local backup (.json)</button><input id="shieldImportFile" type="file" accept=".json,application/json" hidden aria-label="Choose a PIKK Shield JSON backup" /></div></div>
          <p class="muted shield-backup-notice">Backups contain your contact and rights details. Store them privately. Restoring merges drafts on this device only; it does not register or submit copyright claims.</p>
          ${e.length?`<div class="field shield-search"><label for="shieldDraftSearch">Find a saved draft</label><input id="shieldDraftSearch" type="search" placeholder="Search song or artist" autocomplete="off" /><p class="muted shield-search-count" role="status" aria-live="polite" id="shieldSearchCount">Showing ${e.length} of ${e.length} drafts</p></div>`:""}
          <div class="shield-history">${t}</div>
          ${e.length?'<p class="muted" id="shieldSearchEmpty" hidden>No saved drafts match your search.</p>':""}
        </section>
      </div>
      <div id="shieldSecureIntake">${Ap({state:"loading"})}</div>
    </div>`,{lead:"Rights declaration preview · No official copyright protection is active yet"})}function Yk(e){var i,n,o;Hk(e.querySelector("#shieldSecureIntake")),(i=e.querySelector("#shieldForm"))==null||i.addEventListener("submit",r=>{r.preventDefault();const c=r.currentTarget;try{const d=qk({title:c.elements.title.value,owner:c.elements.owner.value,rights:c.elements.rights.value,contact:c.elements.contact.value,source:c.elements.source.value,notes:c.elements.notes.value,certified:e.querySelector("#shieldCertify").checked});Rk(window.localStorage,d),g("Local rights draft saved — not submitted"),location.hash="#/shield?updated=1",window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(d){g(d.message)}});const t=e.querySelector("#shieldImportFile");(n=e.querySelector("#shieldImportDrafts"))==null||n.addEventListener("click",()=>t==null?void 0:t.click()),t==null||t.addEventListener("change",async()=>{var c;const r=(c=t.files)==null?void 0:c[0];if(r)try{if(r.size>65536)throw new Error("Backup file must be under 64 KB.");const d=await r.text();if(!window.confirm("Restore PIKK Shield drafts from this file? Valid drafts will be merged into this browser, without replacing existing drafts."))return;const u=Bk(window.localStorage,d);g(`Restored ${u.added} local draft(s); ${u.duplicates} already saved`),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(d){g(d.message||"Unable to restore backup")}finally{t.value=""}}),(o=e.querySelector("#shieldExportDrafts"))==null||o.addEventListener("click",()=>{const r=Nk(window.localStorage),c=URL.createObjectURL(new Blob([r],{type:"application/json"})),d=document.createElement("a");d.href=c,d.download="pikk-shield-local-drafts.json",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(c),1e3),g("Local backup downloaded — store it privately")});const s=e.querySelector("#shieldDraftSearch"),a=[...e.querySelectorAll(".shield-entry")];s==null||s.addEventListener("input",()=>{const r=s.value.trim().toLocaleLowerCase();let c=0;a.forEach(m=>{const p=m.dataset.shieldSearch.includes(r);m.hidden=!p,p&&c++});const d=e.querySelector("#shieldSearchCount");d&&(d.textContent=`Showing ${c} of ${a.length} drafts`);const u=e.querySelector("#shieldSearchEmpty");u&&(u.hidden=c!==0)}),e.querySelectorAll(".shield-delete").forEach(r=>r.addEventListener("click",()=>{var d,u;const c=((u=(d=r.closest(".shield-entry"))==null?void 0:d.querySelector("strong"))==null?void 0:u.textContent)||"this rights draft";window.confirm(`Delete local rights draft "${c}"? This cannot be undone.`)&&(Kk(window.localStorage,r.dataset.id),g("Local draft deleted"),window.dispatchEvent(new HashChangeEvent("hashchange")))}))}const Jk=[["Unlicensed uploads","Uploading or selling other people's songs, beats, samples, videos, photos, art, writing or designs without permission or another valid legal basis."],["Counterfeit goods and piracy","Selling knockoff brands, copied products, pirated downloads or copied designs while suggesting they are genuine."],["False identity or affiliation","Impersonating artists, designers, creators, labels or brands; using logos, verified badges or handles to mislead fans."],["AI voice, face and identity misuse","Using realistic AI clones of a person's voice, face, name or likeness without required permission, particularly for fake endorsements or sales."],["Hidden AI content","Misrepresenting fully AI-generated music or virtual performers as human-made, or hiding required AI disclosures."],["Altered unauthorized copies","Reuploading protected music or video with speed, pitch, crops or filters to evade rights detection."],["Fake rights and complaints","Forging licenses, making false ownership claims or knowingly submitting false infringement notices or counter-notices."],["Misleading merchandise","Using stolen product photos, unlicensed trademarks or fabricated official partnerships to sell goods."],["Ban and takedown evasion","Reposting material already removed for rights violations or using new accounts to avoid enforcement."]];function Qk(){const e=Jk.map(([t,s],a)=>`<article class="card creator-rights-item"><strong>${a+1}. ${t}</strong><p>${s}</p></article>`).join("");return L("Creator Rights & Authenticity",`
 <div class="creator-rights-policy">
  <header class="creator-rights-header"><span class="chip">PIKK CREATOR PROTECTION · DRAFT POLICY</span><h2>Protect original creators. Keep PIKK authentic.</h2><p>Artists, designers and sellers must have the necessary permissions to upload, promote or sell other people's protected work. AI creators are welcome, but must identify AI use and avoid deceptive impersonation.</p><p class="creator-rights-warning"><strong>Policy preview:</strong> This explains proposed rules. Official legal terms, DMCA intake, human review and enforcement are not yet verified as active services. A platform rule does not eliminate anyone's legal liability.</p></header>
  <h3>Prohibited conduct</h3><div class="creator-rights-grid">${e}</div>
  <section class="card creator-rights-action"><h3>Possible consequences</h3><p>Depending on severity and evidence: warnings, correction of labels, limits on sales, removal, temporary suspension or account termination. Serious impersonation and counterfeiting may require immediate action. Disputes must have appropriate review and appeal procedures.</p></section>
  <section class="card creator-rights-action"><h3>Protection for PIKK and legitimate creators</h3><p>PIKK needs accurate rights declarations, versioned creator agreements, clear reporting and appeals, evidence records, a reasonably implemented repeat-infringer policy and a publicly registered DMCA agent. Contracts can include lawful warranties and indemnification, but cannot guarantee that PIKK will never face a claim.</p><p>Copyright, trademark, right-of-publicity and AI digital-replica issues may involve different laws. Authorized uses, including some fair-use cases, require individualized review.</p><div class="row wrap"><a class="btn" href="#/shield">PIKK Shield preview</a><a class="btn ghost" href="#/ai-artists">AI Artists disclosure</a></div></section>
 </div>`,{lead:"Draft creator rules · Pending legal review and production enforcement"})}function Xk(){}const Wo="pikk_support_local_tickets_v1",Tp=Object.freeze(["Account & login","Music & artist rights","Livestreams & gifts","Billing & purchases","Safety & reporting","Technical issue","Bug report","Other"]),Pp=40;function Zk(e,t=Date.now()){const s=String(e.category||""),a=String(e.subject||"").trim().slice(0,120),i=String(e.message||"").trim().slice(0,1500),n=String(e.contact||"").trim().slice(0,180);if(!Tp.includes(s)||a.length<4||i.length<10||!n)throw Error("Select a topic and enter a subject, contact and detailed message.");return{id:"draft-"+t+"-"+Math.random().toString(36).slice(2,7),category:s,subject:a,message:i,contact:n,createdAt:t,status:"Saved on this device — support inbox coming soon · not submitted"}}function Yo(e){try{const t=JSON.parse(e.getItem(Wo)||"[]");return Array.isArray(t)?t.filter(s=>s&&typeof s.id=="string").slice(0,Pp):[]}catch{return[]}}function ew(e,t){const s=Yo(e);if(s.some(n=>n.category===t.category&&n.subject===t.subject&&n.message===t.message&&n.contact===t.contact))return s;const i=[t,...s].slice(0,Pp);return e.setItem(Wo,JSON.stringify(i)),i}function tw(e,t){const s=Yo(e).filter(a=>a.id!==t);return e.setItem(Wo,JSON.stringify(s)),s}const an=Object.freeze([{topic:"Music & artist rights",answer:"For copyright protection, review PIKK Shield. Fingerprinting, review and takedowns are not yet operating.",href:"#/shield"},{topic:"Livestreams & gifts",answer:"Check the Live section for available demo features. Real payouts and broadcasts require production integrations.",href:"#/live"},{topic:"Billing & purchases",answer:"Wallet and payments shown in this preview may be demonstration values. Do not assume money was charged or refunded.",href:"#/wallet"},{topic:"Payments & refunds",answer:"No real payments are processed yet, so there is nothing to refund. See the Payments hub for what is live and what is Coming soon.",href:"#/payments"},{topic:"Safety & abuse",answer:"Read the Community Guidelines and use in-app report controls where available. For emergencies contact local authorities.",href:"#/guidelines"},{topic:"Account & login",answer:"This early version does not provide verified human account recovery or password reset via Support.",href:"#/profile"}]);function sw(e){const t=String(e||"").trim().toLowerCase();return t?an.filter(s=>(s.topic+" "+s.answer).toLowerCase().includes(t)):an.slice()}const aw=Object.freeze([{id:"faq",title:"Help / FAQ search",href:"#/support?s=faq"},{id:"contact",title:"Contact support",href:"#/support?s=contact"},{id:"bug",title:"Report a problem / bug",href:"#/support?s=bug"},{id:"abuse",title:"Report abuse / safety",href:"#/guidelines"},{id:"payments",title:"Payments & refunds help",href:"#/payments"},{id:"account",title:"Account & login help",href:"#/support?s=account"},{id:"tickets",title:"My tickets",href:"#/support?s=tickets"}]),iw="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Ip(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||iw).replace(/\/$/,"")}function Jo(){return!!Ip()}async function As(e,{method:t="GET",body:s}={}){var o,r,c;const a=Ip();if(!a){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const i=await fetch(a+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await i.json()}catch{}if(!i.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${i.status})`);throw d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.status=i.status,d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d}return n}const nw=Object.freeze({"Account & login":"account","Music & artist rights":"other","Livestreams & gifts":"other","Billing & purchases":"payments","Safety & reporting":"safety","Technical issue":"technical","Bug report":"technical",Other:"other"});function rw(e){return nw[e]||"other"}const rt={createTicket:({category:e,subject:t,message:s})=>As("/support/tickets",{method:"POST",body:{category:rw(e),subject:t,message:s}}),guide:e=>As("/support/tickets/"+encodeURIComponent(e)+"/guide",{method:"POST"}),listTickets:()=>As("/support/tickets"),staffList:()=>As("/support/staff/tickets"),getTicket:e=>As("/support/tickets/"+encodeURIComponent(e)),reply:(e,t)=>As("/support/tickets/"+encodeURIComponent(e)+"/messages",{method:"POST",body:{message:t}})};function Mp(e){return e.map(t=>`<a class="support-guide" href="${l(t.href)}"><strong>${l(t.topic)}</strong><span>${l(t.answer)}</span><span class="support-guide-link">View related page →</span></a>`).join("")}function Lp(e,t=""){return String(t).trim()?`${e} matching help ${e===1?"guide":"guides"}`:`Showing all ${e} help guides`}function ow(e=[]){return e.length?e.map(t=>`<article class="card support-ticket support-ticket-remote" data-id="${l(t.id)}"><strong>${l(t.subject)}</strong><span class="chip">${l(t.status)}</span><p class="muted">${l(t.category)} · ${new Date(t.created_at).toLocaleDateString()}</p><button class="btn ghost" type="button" data-open-ticket="${l(t.id)}">Open ticket</button></article>`).join(""):'<p class="muted">No submitted support tickets yet.</p>'}function uc(e){const t=e==null?void 0:e.ticket,s=(e==null?void 0:e.messages)||[];if(!t)return"";const a=s.map(i=>`<article class="support-thread-message ${i.is_staff?"is-staff":"is-user"}"><strong>${i.is_staff?"PIKK Support":"@"+l(i.handle||"you")}</strong><p>${l(i.body)}</p><small class="muted">${new Date(i.created_at).toLocaleString()}</small></article>`).join("");return`<div class="card support-ticket-detail" data-ticket-detail="${l(t.id)}"><div class="row wrap"><h3 style="margin:0">${l(t.subject)}</h3><span class="chip">${l(t.status)}</span></div><button class="btn ghost" type="button" data-ticket-guide="${l(t.id)}">Match my ticket subject to a help guide with AI</button><div data-guide-result role="status"></div><div class="support-thread">${a||'<p class="muted">No messages yet.</p>'}</div>${t.status==="closed"?'<p class="muted">This ticket is closed.</p>':`<form id="pikkSupportReplyForm" data-ticket-id="${l(t.id)}"><div class="field"><label for="pikkSupportReply">Reply</label><textarea id="pikkSupportReply" name="message" minlength="1" maxlength="5000" required></textarea></div><button class="btn primary" type="submit">Send reply</button></form>`}</div>`}function lw(){const e=Jo(),t=Yo(window.localStorage),s=Mp(an),a=t.length?t.map(r=>`<article class="card support-ticket" data-id="${l(r.id)}"><strong>${l(r.subject)}</strong><span class="chip">${l(r.status)}</span><p class="muted">${l(r.category)} · ${new Date(r.createdAt).toLocaleDateString()}</p><button class="btn ghost support-delete" type="button" data-id="${l(r.id)}">Delete local draft</button></article>`).join(""):'<p class="muted">No support drafts saved on this device.</p>',i=e?'<p>Find relevant help or submit a support ticket to the PIKK support queue. Submitted tickets are tied to your signed-in account.</p><p class="support-warning"><strong>ACCOUNT SUPPORT:</strong> Sign in before submitting. Never include passwords, payment card numbers, government IDs or confidential documents.</p>':'<p>Find relevant help and prepare a support ticket. Human agents, AI chat, account actions and backend tickets are not yet connected.</p><p class="support-warning"><strong>TEST MODE:</strong> Tickets are saved only in this browser. No request is sent to staff. For urgent safety concerns or unauthorized charges, contact the relevant service or authorities directly.</p>',n=e?"":'<div class="field"><label for="pikkSupportContact">Contact *</label><input id="pikkSupportContact" name="contact" maxlength="180" required placeholder="Email or username" /></div>',o=e?'<section class="card support-pane" id="support-tickets"><h3>My tickets</h3><div class="support-history" id="pikkSupportRemoteHistory" aria-live="polite"><p class="muted">Loading submitted tickets…</p></div><div id="pikkSupportRemoteDetail"></div></section>':`<section class="card support-pane" id="support-tickets"><h3>Saved drafts (${t.length})</h3><div class="support-history">${a}</div></section>`;return L("PIKK Support",`
  <div class="support-studio">
   <header class="support-hero"><span class="support-eyebrow">PIKK HELP CENTER · EARLY ACCESS</span><h2>Answers, guidance & support</h2>${i}</header>
   <nav class="support-jump" aria-label="Support sections">${aw.map(r=>`<a class="chip" href="${l(r.href)}" data-support-jump="${l(r.id)}">${l(r.title)}</a>`).join("")}</nav>
   <section class="card support-pane" id="support-faq"><h3>Help / FAQ search</h3><div class="support-search-row"><input id="pikkSupportSearch" type="search" aria-label="Search PIKK help guides" placeholder="Search help (e.g. refund, login, live)" aria-label="Search help" aria-controls="pikkSupportResults" aria-describedby="pikkSupportSearchStatus" /><button class="btn ghost support-search-clear" id="pikkSupportClear" type="button" hidden>Clear search</button></div><p class="support-search-status muted" id="pikkSupportSearchStatus" role="status" aria-live="polite" aria-atomic="true">${Lp(an.length)}</p><div class="support-guides" id="pikkSupportResults">${s}</div></section>
   <section class="card support-pane" id="support-account"><h3>Account &amp; login help</h3><p class="muted">Sign in or manage your profile from <a href="#/profile">Profile</a>. Password reset by Support is not live yet; never share your password with anyone.</p></section>
   <section class="card support-pane" id="support-links"><h3>Safety, payments &amp; bugs</h3><div class="support-guides"><a class="support-guide" href="#/guidelines"><strong>Report abuse / safety</strong><span>Community Guidelines and how reporting works.</span></a><a class="support-guide" href="#/payments"><strong>Payments &amp; refunds help</strong><span>Payments hub · real payments are Coming soon.</span></a><button type="button" class="support-guide" data-support-bug><strong>Report a problem / bug</strong><span>Prefills the ticket form with Bug report.</span></button></div></section>
   <div class="support-layout">
    <section class="card support-pane" hidden><h3>Find help</h3><div class="support-guides">${s}</div><p class="muted">These are general guides, not an automated resolution or personalized AI answer.</p></section>
    <section class="card support-pane" id="support-contact"><h3>Contact support</h3><p class="muted"><strong>${e?"Submitted to the PIKK support queue.":"Saved on this device — support inbox coming soon."}</strong></p><p class="muted">Do not include passwords, payment card numbers, government IDs or confidential documents.</p>
     <form id="pikkSupportForm">
      <div class="field"><label for="pikkSupportTopic">Issue category *</label><select id="pikkSupportTopic" name="category">${Tp.map(r=>`<option value="${l(r)}">${l(r)}</option>`).join("")}</select></div>
      <div class="field"><label for="pikkSupportSubject">Subject *</label><input id="pikkSupportSubject" name="subject" maxlength="120" minlength="4" required /></div>
      ${n}
      <div class="field"><label for="pikkSupportMessage">Describe the issue *</label><textarea id="pikkSupportMessage" name="message" minlength="10" maxlength="1500" required></textarea></div>
      <button class="btn primary" type="submit">${e?"Submit ticket to PIKK Support":"Save ticket draft locally"}</button>
     </form>
    </section>
   </div>
   ${o}
  </div>`,{lead:e?"Account-linked support tickets · PIKK support queue":"Local help preview · Ticket submission and AI agents are not yet live"})}function cw(e){var p,f;const t=Jo(),s=e.querySelector("#pikkSupportResults"),a=e.querySelector("#pikkSupportSearch"),i=e.querySelector("#pikkSupportClear"),n=e.querySelector("#pikkSupportSearchStatus"),o=e.querySelector("#pikkSupportRemoteHistory"),r=e.querySelector("#pikkSupportRemoteDetail");r==null||r.addEventListener("click",async v=>{const b=v.target.closest("[data-ticket-guide]");if(!b)return;const y=b.nextElementSibling;b.disabled=!0;try{const k=await rt.guide(b.dataset.ticketGuide);y.innerHTML="<p>"+l(k.method)+" · "+l(k.answer)+'</p><a href="'+l(k.href)+'">'+l(k.title)+" →</a>"}catch(k){y.textContent=k.message}finally{b.disabled=!1}});const c=v=>{const b=sw(v);s.innerHTML=b.length?Mp(b):t?'<p class="muted">No matching help yet. <a href="#/support?s=contact">Submit a support ticket</a> below.</p>':'<p class="muted">No matching help yet. <a href="#/support?s=contact">Prepare a local support draft</a> below.</p>',n&&(n.textContent=Lp(b.length,v)),i&&(i.hidden=!String(v).trim())},d=async()=>{if(!(!t||!o))try{const v=await rt.listTickets();o.innerHTML=ow(v.tickets||[])}catch(v){o.innerHTML=(v==null?void 0:v.status)===401?'<p class="muted">Sign in from <a href="#/profile">Profile</a> to view submitted tickets.</p>':`<p class="muted">Could not load tickets: ${l(v.message||"Unknown error")}</p>`}};a==null||a.addEventListener("input",()=>c(a.value)),a==null||a.addEventListener("keydown",v=>{v.key==="Escape"&&a.value&&(v.preventDefault(),a.value="",c(""))}),i==null||i.addEventListener("click",()=>{a&&(a.value="",c(""),a.focus())});const u=()=>{var b,y;const v=e.querySelector("#pikkSupportTopic");v&&(v.value="Bug report"),(b=e.querySelector("#support-contact"))==null||b.scrollIntoView({block:"start"}),(y=e.querySelector("#pikkSupportSubject"))==null||y.focus()};(p=e.querySelector("[data-support-bug]"))==null||p.addEventListener("click",u);const m=new URLSearchParams(location.hash.split("?")[1]||"").get("s");m==="bug"?setTimeout(u,80):m&&setTimeout(()=>{var v;return(v=e.querySelector("#support-"+m))==null?void 0:v.scrollIntoView({block:"start"})},80),(f=e.querySelector("#pikkSupportForm"))==null||f.addEventListener("submit",async v=>{var y;v.preventDefault();const b=v.currentTarget;if(t){try{await rt.createTicket({category:b.elements.category.value,subject:b.elements.subject.value,message:b.elements.message.value}),g("Ticket submitted to PIKK Support"),b.reset(),await d(),(y=e.querySelector("#support-tickets"))==null||y.scrollIntoView({block:"start"})}catch(k){g((k==null?void 0:k.status)===401?"Sign in to submit a support ticket":k.message||"Could not submit ticket")}return}try{const k=Zk({category:b.elements.category.value,subject:b.elements.subject.value,contact:b.elements.contact.value,message:b.elements.message.value}),E=ew(window.localStorage,k).some(w=>w.id===k.id);g(E?"Ticket draft saved locally · not sent":"An identical draft is already saved on this device · not sent"),location.hash==="#/support"&&(location.hash="#/support?updated=1"),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(k){g(k.message)}}),o==null||o.addEventListener("click",async v=>{const b=v.target.closest("[data-open-ticket]");if(!(!b||!r))try{const y=await rt.getTicket(b.dataset.openTicket);r.innerHTML=uc(y),r.scrollIntoView({block:"start"})}catch(y){g(y.message||"Could not open ticket")}}),r==null||r.addEventListener("submit",async v=>{if(v.target.id!=="pikkSupportReplyForm")return;v.preventDefault();const b=v.target,y=b.elements.message.value;try{await rt.reply(b.dataset.ticketId,y);const k=await rt.getTicket(b.dataset.ticketId);r.innerHTML=uc(k),await d(),g("Reply sent to PIKK Support")}catch(k){g(k.message||"Could not send reply")}}),e.querySelectorAll(".support-delete").forEach(v=>v.addEventListener("click",()=>{tw(window.localStorage,v.dataset.id),g("Local ticket draft deleted"),window.dispatchEvent(new HashChangeEvent("hashchange"))})),t&&d()}const dw="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function _p(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||dw).replace(/\/$/,"")}const nn=()=>!!_p();async function Dt(e,t="GET",s){var o,r;const a=_p();if(!a){const c=new Error("PIKK API is not configured");throw c.code="api_not_configured",c}const i=await fetch(a+e,{method:t,credentials:"include",headers:t==="GET"?void 0:{"Content-Type":"application/json"},body:t==="GET"?void 0:JSON.stringify(s||{})});let n=null;try{n=await i.json()}catch{}if(!i.ok){const c=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${i.status})`);throw c.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",c.status=i.status,c}return n}const rn=Object.freeze({not_connected:{label:"Not available yet",text:"ID verification provider not connected yet. Dating and 18+ contests stay locked until it is."},not_started:{label:"Not started",text:"Verify you are 18+ with a government ID and a selfie through our verification partner. PIKK keeps only the result."},pending:{label:"Pending",text:"Your verification is in progress. This page updates once the provider sends a result."},needs_review:{label:"Under review",text:"Your verification needs a manual review by the provider."},verified:{label:"Verified 18+",text:"You are verified 18+."},declined:{label:"Declined",text:"Verification was not approved. Contact Support if you think this is a mistake."},expired:{label:"Expired",text:"Your verification session expired. Start again."},signin:{label:"Sign in required",text:"Sign in with a verified email to verify your age."}}),ka={status:()=>Dt("/verification/age"),start:()=>Dt("/verification/age/start","POST"),consentText:()=>Dt("/verification/age/consent"),consent:({version:e,sha256:t,fullName:s})=>Dt("/verification/age/consent","POST",{agree:!0,version:e,sha256:t,full_name:s}),contestEligibility:e=>Dt(`/contests/${encodeURIComponent(e)}/eligibility`),submitEntry:(e,t,s=!1)=>Dt(`/contests/${encodeURIComponent(e)}/${s?"live":"entries"}`,"POST",{title:t}),getGender:()=>Dt("/account/gender"),setGender:e=>Dt("/account/gender","POST",{gender:e})};function Ri(e){return(e==null?void 0:e.code)==="api_not_configured"||(e==null?void 0:e.code)==="provider_not_connected"?"not_connected":(e==null?void 0:e.status)===401||(e==null?void 0:e.code)==="email_unverified"?"signin":"not_connected"}function Dp(e){try{const t=new URL(e);return t.protocol==="https:"?t.href:null}catch{return null}}function Op(e,t){return e===!0&&/\S+\s+\S+/.test(String(t||"").trim())&&String(t).trim().length>=3}const jr=Object.freeze(Object.defineProperty({__proto__:null,STATUS_COPY:rn,isVerificationApiConfigured:nn,safeHostedUrl:Dp,statusFromError:Ri,validConsentSignature:Op,verificationApi:ka},Symbol.toStringTag,{value:"Module"}));function qp(e,t=""){const s=rn[e]||rn.not_connected,a=["not_started","declined","expired"].includes(e);return`<div class="card" id="verifyAgeCard" data-status="${l(e)}">
    <h3>Status: <span class="chip">${l(s.label)}</span></h3>
    <p>${l(s.text)}</p>${t}
    ${a?'<button type="button" class="btn primary" id="verifyAgeStart">Verify age / ID</button>':""}
    ${e==="signin"?'<a class="btn primary" href="#/profile">Sign in</a>':""}
    ${e==="verified"?'<a class="btn" href="#/dating">Go to Dating</a>':""}
  </div>`}function uw(){return L("Verify age / ID",`
    <div id="verifyAgeRoot">${qp(nn()?"pending":"not_connected",nn()?'<p class="muted">Checking…</p>':"")}</div>
    <div class="card muted"><h3>Privacy</h3><p>Verification is done by an outside provider. PIKK stores only whether you are 18+, the method, the date and the provider reference. PIKK never stores your ID images or date of birth.</p></div>`,{lead:"Required for Dating and 18+ contests."})}async function pw(e){const t=e.querySelector("#verifyAgeRoot");if(!t||!nn())return;const s=async n=>{let o;try{o=await ka.consentText()}catch(m){return a(Ri(m))}t.innerHTML=`<div class="card" id="bioConsent">
      <h3>Biometric notice &amp; written consent</h3>
      <p class="chip">Draft · lawyer review required</p>
      <pre style="white-space:pre-wrap;font:inherit">${l(o.text)}</pre>
      <p><a href="#/biometric-policy">Read the PIKK Biometric Retention Policy</a></p>
      <label><input type="checkbox" id="bioAgree"> I have read this notice and I consent.</label>
      <label style="display:block;margin-top:8px">Type your full legal name as your signature
        <input type="text" id="bioName" autocomplete="name" maxlength="120"></label>
      <div class="row wrap" style="gap:8px;margin-top:8px">
        <button type="button" class="btn primary" id="bioSign" disabled>Sign and continue</button>
        <a class="btn ghost" href="#/dating">I decline</a>
      </div></div>`;const r=t.querySelector("#bioAgree"),c=t.querySelector("#bioName"),d=t.querySelector("#bioSign"),u=()=>{d.disabled=!Op(r.checked,c.value)};r.addEventListener("change",u),c.addEventListener("input",u),d.addEventListener("click",async()=>{d.disabled=!0;try{await ka.consent({version:o.version,sha256:o.sha256,fullName:c.value.trim()}),g("Consent recorded"),a(n,!0)}catch(m){g((m==null?void 0:m.message)||"Could not record consent"),u()}})},a=(n,o=!1)=>{var r;t.innerHTML=qp(n),(r=t.querySelector("#verifyAgeStart"))==null||r.addEventListener("click",async c=>{if(c.target.disabled=!0,i&&!o)return s(n);try{const d=await ka.start(),u=Dp(d==null?void 0:d.hosted_url);if(!u)throw Object.assign(new Error("bad url"),{code:"provider_error"});window.location.assign(u)}catch(d){if((d==null?void 0:d.code)==="biometric_consent_required")return s(n);g((d==null?void 0:d.code)==="provider_not_connected"?rn.not_connected.text:"Could not start verification. Try again later."),a(Ri(d)==="signin"?"signin":n)}})};let i=!0;try{const n=await ka.status();i=(n==null?void 0:n.consent_required)!==!1,a((n==null?void 0:n.status)||"not_connected")}catch(n){a(Ri(n))}}const mw="2026-11-02.draft1",hw=`PIKK Biometric Information Notice and Written Consent (DRAFT — lawyer review required)

1. What is collected. To verify that you are 18 or older, our vendor Persona Identities, Inc. ("Persona") collects a photo of your government ID and a selfie/liveness video, and creates face geometry (a biometric identifier) from them to compare your face with your ID photo.
2. Purpose. This is used only to verify your age (18+) and identity for PIKK Dating and as a contestant in 18+ contests. It is not used for advertising, profiling or any other purpose.
3. Who processes it. Persona processes this data as PIKK's vendor. PIKK itself never receives or stores your ID images, selfie, face geometry or date of birth. PIKK stores only: whether you are verified 18+, the method, the date and Persona's reference number.
4. Retention and destruction. Persona keeps the data only under the retention policy PIKK configures and destroys it when the verification purpose is satisfied, and in all cases no later than the earlier of (a) when the purpose is satisfied or (b) 3 years after your last interaction with PIKK (Illinois), or within the time required by Texas and Washington law, whichever is sooner. See the PIKK Biometric Retention Policy at #/biometric-policy.
5. No sale. PIKK and Persona will not sell, lease, trade or otherwise profit from your biometric data.
6. Your choice. You may decline. If you decline, you can still use PIKK, view and vote in contests, but you cannot use Dating or enter 18+ contests as a contestant.

By checking the box and typing your full legal name, you give written consent (electronic signature) to the collection, storage and use of your biometric identifiers and information as described above.`,fw=mw;function gw(){return L("Biometric Retention Policy",`<div class="card">
    <p class="chip">Draft · lawyer review required · v${fw}</p>
    <p class="muted" style="font-size:12px">Consent text SHA-256: <code id="consentHash">computing…</code></p>
    <h3>What is collected</h3><p>For 18+ age/identity verification only, our vendor Persona collects your government ID photo and a selfie/liveness capture and derives face geometry to match them.</p>
    <h3>What PIKK keeps</h3><p>PIKK stores no biometric identifiers or information: no ID images, selfies, face geometry or date of birth. PIKK keeps only the 18+ result, method, date, Persona's reference number and your signed consent record.</p>
    <h3>Retention and destruction</h3><p>Persona retains biometric data only under the retention policy PIKK configures and must destroy it when the initial purpose (age/identity verification) is satisfied, and in any case no later than 3 years after your last interaction with PIKK (Illinois 740 ILCS 14/15(a)), or sooner where Texas (Bus. &amp; Com. Code §503.001) or Washington (RCW 19.375) law requires.</p>
    <h3>No sale</h3><p>PIKK and Persona will not sell, lease, trade or otherwise profit from biometric data, and will not disclose it except as required by law.</p>
    <h3>Your choices</h3><p>Verification is optional. You may decline and still use PIKK, including watching and voting in contests. Questions or deletion requests: <a href="#/support">Support</a>.</p>
  </div>`,{lead:"Public policy for biometric data used in age verification."})}async function vw(e){var a;const t=e==null?void 0:e.querySelector("#consentHash");if(!t||!((a=globalThis.crypto)!=null&&a.subtle))return;const s=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(hw));t.textContent=[...new Uint8Array(s)].map(i=>i.toString(16).padStart(2,"0")).join("")}function bw(e=[]){return e.length?e.map(t=>`<button type="button" class="card support-staff-ticket" data-staff-ticket="${l(t.id)}">
    <div class="row wrap"><strong>${l(t.subject)}</strong><span class="chip">${l(t.status)}</span></div>
    <p class="muted" style="margin:5px 0">@${l(t.handle||"user")} · ${l(t.email||"")} · ${l(t.category)}</p>
    <small class="muted">${new Date(t.created_at).toLocaleString()}</small>
  </button>`).join(""):'<p class="muted">No support tickets in the queue.</p>'}function pc(e){const t=e==null?void 0:e.ticket,s=(e==null?void 0:e.messages)||[];return t?`<section class="card"><div class="row wrap"><h3 style="margin:0">${l(t.subject)}</h3><span class="chip">${l(t.status)}</span></div>
   <div class="support-thread" style="margin:12px 0">${s.map(a=>`<article class="support-thread-message ${a.is_staff?"is-staff":"is-user"}"><strong>${a.is_staff?"PIKK Support":"@"+l(a.handle||"user")}</strong><p>${l(a.body)}</p><small class="muted">${new Date(a.created_at).toLocaleString()}</small></article>`).join("")}</div>
   <form id="supportStaffReply" data-ticket-id="${l(t.id)}"><div class="field"><label for="supportStaffMessage">Staff reply</label><textarea id="supportStaffMessage" name="message" maxlength="5000" required></textarea></div><button class="btn primary" type="submit">Send support reply</button></form>
 </section>`:""}function yw(){return Jo()?L("Support Staff Queue",'<section class="card"><p class="kicker">PIKK SUPPORT · STAFF ONLY</p><h2>Submitted ticket queue</h2><p class="muted">Requires a real backend <code>support_agent</code> or <code>admin</code> role. Unauthorized accounts cannot read this queue.</p></section><div class="grid-2 support-staff-layout"><section class="card"><h3>Queue</h3><div id="supportStaffQueue"><p class="muted">Loading queue…</p></div></section><div id="supportStaffDetail"></div></div>',{lead:"Persistent account-linked support tickets"}):L("Support Staff Queue",'<div class="card"><h3>Backend support queue unavailable</h3><p class="muted">The production PIKK API endpoint is not configured in this build.</p></div>')}function kw(e){const t=e.querySelector("#supportStaffQueue"),s=e.querySelector("#supportStaffDetail");if(!t)return;const a=async()=>{try{const i=await rt.staffList();t.innerHTML=bw(i.tickets||[])}catch(i){t.innerHTML=(i==null?void 0:i.status)===403?'<p class="muted">Your account is signed in but does not have Support Staff permission.</p>':(i==null?void 0:i.status)===401?'<p class="muted">Sign in with a Support Staff account from <a href="#/profile">Profile</a>.</p>':`<p class="muted">Could not load staff queue: ${l((i==null?void 0:i.message)||"Unknown error")}</p>`}};t.addEventListener("click",async i=>{const n=i.target.closest("[data-staff-ticket]");if(!(!n||!s))try{const o=await rt.getTicket(n.dataset.staffTicket);s.innerHTML=pc(o),s.scrollIntoView({block:"start"})}catch(o){g((o==null?void 0:o.message)||"Could not open ticket")}}),s==null||s.addEventListener("submit",async i=>{if(i.target.id!=="supportStaffReply")return;i.preventDefault();const n=i.target,o=n.elements.message.value.trim();if(o)try{await rt.reply(n.dataset.ticketId,o);const r=await rt.getTicket(n.dataset.ticketId);s.innerHTML=pc(r),await a(),g("Support reply sent")}catch(r){g((r==null?void 0:r.message)||"Could not send support reply")}}),a()}const ww="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Rp(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||ww).replace(/\/$/,"")}function Qo(){return!!Rp()}async function Ts(e,{method:t="GET",body:s}={}){var o,r,c;const a=Rp();if(!a){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const i=await fetch(a+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await i.json()}catch{}if(!i.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${i.status})`);throw d.status=i.status,d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d}return n}const Hs={me:()=>Ts("/auth/me"),publicProfile:e=>Ts("/users/"+encodeURIComponent(String(e||"").replace(/^@/,""))),updateSignupRoles:e=>Ts("/account/signup-roles",{method:"POST",body:{signup_roles:e}}),updateProfile:({displayName:e,bio:t,avatarUrl:s})=>Ts("/account/profile",{method:"POST",body:{display_name:e,bio:t,avatar_url:s}}),listRoleReviews:(e="")=>Ts("/admin/signup-roles"+(e?"?status="+encodeURIComponent(e):"")),reviewRole:({handle:e,role:t,status:s,reason:a})=>Ts("/admin/signup-roles/review",{method:"POST",body:{handle:e,role:t,status:s,reason:a}})},mc=["","declared","pending_review","approved","rejected"];function Sw(e=[]){return e.length?e.map(t=>`<article class="card creator-review-row" data-review-row="${l(t.handle)}:${l(t.role)}">
    <div class="row wrap"><strong>@${l(t.handle)} · ${l(t.role)}</strong><span class="chip">${l(t.status)}</span></div>
    <p class="muted" style="margin:6px 0">${l(t.display_name||"")} · ${l(t.email||"")} · declared ${new Date(t.declared_at).toLocaleString()}</p>
    <div class="field"><label>Review reason</label><input class="creator-review-reason" maxlength="500" placeholder="Required reason for status change" /></div>
    <div class="row wrap">
      <button class="btn ghost creator-review-action" data-handle="${l(t.handle)}" data-role="${l(t.role)}" data-status="pending_review">Pending review</button>
      <button class="btn primary creator-review-action" data-handle="${l(t.handle)}" data-role="${l(t.role)}" data-status="approved">Approve</button>
      <button class="btn ghost creator-review-action" data-handle="${l(t.handle)}" data-role="${l(t.role)}" data-status="rejected">Reject</button>
    </div>
  </article>`).join(""):'<p class="muted">No role declarations match this filter.</p>'}function $w(e){var a;if(!Qo())return L("Creator Role Review",'<div class="card"><h3>Backend review unavailable</h3><p class="muted">The production PIKK API endpoint is not configured in this build.</p></div>');const t=mc.includes(((a=e==null?void 0:e.query)==null?void 0:a.status)||"")&&e.query.status||"",s=mc.map(i=>`<a class="chip${t===i?" on":""}" href="#/creator-review${i?"?status="+i:""}">${i||"All"}</a>`).join("");return L("Creator Role Review",`
    <section class="card"><p class="kicker">PIKK ADMIN · CREATOR TOOLS</p><h2>Review declared account roles</h2>
      <p class="muted">Requires a real backend Admin role. Approval here changes the account role review status only; payout eligibility, identity/tax checks and other provider approvals remain separate.</p>
      <div class="row wrap">${s}</div>
    </section>
    <section id="creatorReviewQueue" data-filter="${l(t)}"><div class="card muted">Loading creator role declarations…</div></section>
  `,{lead:"Admin-only creator role review queue"})}function Ew(e){const t=e.querySelector("#creatorReviewQueue");if(!t)return;const s=t.dataset.filter||"",a=async()=>{try{const i=await Hs.listRoleReviews(s);t.innerHTML=Sw(i.roles||[])}catch(i){t.innerHTML=(i==null?void 0:i.status)===403?'<div class="card muted">Your signed-in account does not have Admin permission to review creator roles.</div>':(i==null?void 0:i.status)===401?'<div class="card muted">Sign in with an Admin account from <a href="#/profile">Profile</a>.</div>':`<div class="card muted">Could not load role reviews: ${l((i==null?void 0:i.message)||"Unknown error")}</div>`}};t.addEventListener("click",async i=>{var c,d;const n=i.target.closest(".creator-review-action");if(!n)return;const o=n.closest(".creator-review-row"),r=((d=(c=o==null?void 0:o.querySelector(".creator-review-reason"))==null?void 0:c.value)==null?void 0:d.trim())||"";if(r.length<3)return g("Enter a review reason");n.disabled=!0;try{await Hs.reviewRole({handle:n.dataset.handle,role:n.dataset.role,status:n.dataset.status,reason:r}),g("Role review saved"),await a()}catch(u){g((u==null?void 0:u.message)||"Could not save role review"),n.disabled=!1}}),a()}function xw(){const t=`
    <div class="card merch-hero">
      <p class="kicker">Physical merch</p>
      <h2 style="margin:0 0 8px">Foreign X-Change</h2>
      <p class="muted">All orders, sizes, shipping, and payment happen on
        <a class="fx-link" href="https://foreignx-change.com" target="_blank" rel="noopener">foreignx-change.com</a>
        — not inside PIKK. Product links open the shop homepage until verified per-item URLs are provided.</p>
      <a class="btn primary" href="https://foreignx-change.com" target="_blank" rel="noopener">Visit Foreign X-Change</a>
      <p class="merch-note" style="margin-top:10px">Hats $30 · Tees $65 · Jackets $200 · prices exclude shipping</p>
    </div>
    <div class="merch-grid">${Re.map(s=>`
    <article class="merch-card">
      <div class="img-wrap" data-zoom="${l(s.image)}" role="button" tabindex="0" aria-label="Zoom ${l(s.name)}">
        <img src="${l(s.image)}" alt="${l(s.name)}" loading="lazy" />
      </div>
      <div class="body">
        <div class="cat">${l(s.category)}</div>
        <div class="name">${l(s.name)}</div>
        <div class="price">$${s.price}</div>
        <a class="btn primary block shop-link" href="${l(s.shopUrl)}" target="_blank" rel="noopener" data-name="${l(s.name)}">
          Shop on Foreign X-Change
        </a>
        <span class="merch-note">Redirects to Foreign X-Change for secure checkout · shipping &amp; tax calculated there</span>
        <span class="chip">TEST MODE · external checkout</span>
      </div>
    </article>`).join("")}</div>
    <div id="merchLightbox" class="lightbox" role="dialog" aria-modal="true" aria-label="Product image preview" aria-hidden="true"><button type="button" class="merch-lightbox-close" aria-label="Close product preview">×</button><img alt="" /></div>
  `;return L("Merch",t,{lead:"Foreign X-Change showcase · 10 products · external checkout only"})}function Cw(e){e.querySelectorAll(".shop-link").forEach(r=>{r.addEventListener("click",()=>{g("TEST MODE — opening Foreign X-Change")})});const t=e.querySelector("#merchLightbox"),s=t==null?void 0:t.querySelector("img"),a=t==null?void 0:t.querySelector(".merch-lightbox-close");let i=null;const n=r=>{var c,d;!t||!s||!a||(i=r,s.src=((c=r.querySelector("img"))==null?void 0:c.currentSrc)||r.dataset.zoom,s.alt=((d=r.querySelector("img"))==null?void 0:d.alt)||"Product preview",t.classList.add("show"),t.setAttribute("aria-hidden","false"),a.focus())},o=()=>{t!=null&&t.classList.contains("show")&&(t.classList.remove("show"),t.setAttribute("aria-hidden","true"),s==null||s.removeAttribute("src"),i!=null&&i.isConnected&&i.focus(),i=null)};e.querySelectorAll(".img-wrap").forEach(r=>{const c=()=>n(r);r.addEventListener("click",c),r.addEventListener("keydown",d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),c())})}),t==null||t.addEventListener("click",o),t==null||t.addEventListener("keydown",r=>{r.key==="Escape"?(r.preventDefault(),o()):r.key==="Tab"&&(r.preventDefault(),a==null||a.focus())})}const Aw=Object.freeze(["female","male","nonbinary","undisclosed"]),Kp=Object.freeze({female:"Female",male:"Male",nonbinary:"Non-binary",undisclosed:"Prefer not to say"}),hc=()=>'<option value="">Choose…</option>'+Aw.map(e=>`<option value="${e}">${Kp[e]}</option>`).join("");function on(e,t=""){const s="#/profile/"+encodeURIComponent(String(e));return t==="public"?s+"?view=public":s}function Ye(e){H(e||"#/profile")}function fc(e){return e.avatar?`<img class="avatar" src="${l(e.avatar)}" alt="" style="object-fit:cover" />`:`<div class="avatar">${l((e.username||"?")[0].toUpperCase())}</div>`}function gi(e,t){return t.length?`<div class="card"><h3>${l(e)}</h3>
    <ul class="list-plain">${t.map(s=>`<li><a href="${l(on(s.id))}"><span>${l(s.username)}</span></a>
           <a class="chip" href="${l(on(s.id))}">View</a></li>`).join("")}</ul></div>`:`<div class="card"><h3>${l(e)}</h3><p class="muted">None yet.</p></div>`}function Tw(e){var f,v;const t=((f=e==null?void 0:e.parts)==null?void 0:f[1])||null,s=D(),a=ve()&&s.user&&s.user.authSource!=="backend"?null:s.user,{posts:i}=s,n=!!(t&&a&&t===a.id&&((v=e==null?void 0:e.query)==null?void 0:v.view)==="public"),o=!!t&&(!a||t!==a.id);if(o||n){const b=gs(t);if(!b&&ve()&&o)return L("Profile",`<section id="backendPublicProfile" data-handle="${l(t)}"><div class="card muted">Loading @${l(t)}…</div></section>`,{lead:"Persistent PIKK account profile"});if(!b)return L("Profile",`<div class="card muted">User not found.</div>
         <a class="btn" href="#/profile">Back</a>`);const y=i.filter(C=>C.userId===b.id),k=a&&!n&&(a.following||[]).includes(b.id),S=hl(b.id),E=Sr(b.id),w=`
      <section class="pikk-profile-cover" aria-label="Public PIKK profile">
        <div class="pikk-profile-cover-inner">
          <span class="pikk-profile-cover-kicker">${ve()?"PIKK · LOCAL DEMO PROFILE":"PIKK · CREATOR PROFILE"}</span>
          ${fc(b)}
          <div>
            <h2 style="margin:0">${l(b.username)}${b.verified?" ✓":""}</h2>
            <p class="muted" style="margin:4px 0 0">${l(b.bio||"")}</p>
            ${b.verified?'<span class="chip">Verified</span>':""}
          </div>
        </div>
        <div class="stats pikk-profile-stats">
          <div><strong>${y.length}</strong><span>Posts</span></div>
          <div><strong>${(b.followers||[]).length}</strong><span>Followers</span></div>
          <div><strong>${(b.following||[]).length}</strong><span>Following</span></div>
        </div>
        <div class="row wrap pikk-profile-shortcuts">
          ${n?'<a class="btn primary" href="#/profile">Edit profile</a>':a?`<button class="btn ${k?"ghost":"primary"}" id="pubFollow" data-uid="${l(b.id)}" data-on="${k?"1":"0"}">${k?"Unfollow":"Follow"}</button>`:'<a class="btn primary" href="#/profile">Sign in to follow</a>'}
          <a class="btn ghost" href="#/posts">Posts feed</a>${n?"":tt(b.username||b.id)}
          ${n?"":'<a class="btn ghost" href="#/profile">My profile</a>'}
        </div>
      </section>
      <div class="card">
        <h3>Posts</h3>
        ${y.length?y.map(C=>`<div style="padding:8px 0;border-bottom:1px solid var(--line)">
                      <div class="muted" style="font-size:11px">${new Date(C.at).toLocaleString()}</div>
                      ${l(C.text)}
                      ${C.image?`<img src="${l(C.image)}" alt="" style="margin-top:8px;border-radius:12px;max-height:200px;object-fit:cover;width:100%" />`:""}
                    </div>`).join(""):'<p class="muted">No posts yet.</p>'}
      </div>
      ${gi("Followers",S)}
      ${gi("Following",E)}
    `;return L(b.username,w)}if(!a)return L("Profile",`
      <section class="pikk-profile-guest-hero" aria-label="Join PIKK">
        <p class="kicker">PIKK · YOUR PROFILE</p>
        <h2>Your space. Your people. <span>One PIKK.</span></h2>
        <p>Create your PIKK account or sign in to follow creators, post, message and use account tools.</p>
        <span class="chip">${ve()?"Account API configured · live availability not yet verified":"Account service configuration pending"}</span>
      </section>
      <div class="card">
        <p class="kicker">PIKK account</p>
        <h3>Create account</h3>
        <div class="field"><label>Display name</label><input id="signupDisplay" autocomplete="name" maxlength="60" /></div>
        <div class="field"><label>Username</label><input id="signupHandle" autocomplete="username" maxlength="30" placeholder="3–30 letters, numbers or _" /></div>
        <div class="field"><label>Email</label><input id="signupEmail" type="email" autocomplete="email" /></div>
        <div class="field"><label>Password</label><input id="signupPassword" type="password" autocomplete="new-password" minlength="10" placeholder="10+ chars · a letter + a number" /></div>
        <div class="field"><label for="signupGender">Gender</label><select id="signupGender" required>${hc()}</select><small class="muted">Chosen once at signup and cannot be changed later.</small></div>
        ${pd()}
        <button class="btn primary block" id="signupAccountBtn">Create PIKK account</button>
      </div>
      <div class="card">
        <h3>Sign in</h3>
        <div class="field"><label>Email</label><input id="loginEmail" type="email" autocomplete="email" /></div>
        <div class="field"><label>Password</label><input id="loginPassword" type="password" autocomplete="current-password" /></div>
        <button class="btn primary block" id="loginAccountBtn">Sign in</button>
        <p style="margin:10px 0 0"><a class="muted" href="#/forgot-password">Forgot password?</a></p>
        <p class="muted" style="margin:10px 0 0">PIKK uses a secure server session cookie. Your password is not stored in browser-local profile state.</p>
      </div>
      <div class="card">
        <h3>Official profile</h3>
        <p class="muted" style="margin:0 0 8px">Music, Vault Coming Soon, Foreign X-Change — start here.</p>
        <a class="btn" href="#/profile/dbs">@DatBoiSkeet</a>
      </div>
      <div class="card">
        <h3>Become a Creator</h3>
        <p class="muted">After you sign in, apply for Clipper, Creator/Streamer, Brand, Affiliate, or Seller. Admin review unlocks tools — no automatic earnings access.</p>
        <div class="pikk-profile-creator-actions">
          <a class="btn" href="#/signup">Creator applications</a>
          <a class="btn" href="#/clippers">Clippers apply</a>
          <a class="btn ghost" href="#/guidelines">Guidelines</a>
          <a class="btn ghost" href="#/support" data-profile-support>Support</a>
        </div>
      </div>`,{lead:"Free PIKK fan profile · follow · posts · role apps · TEST MODE."});const r=i.filter(b=>b.userId===a.id),c=hl(a.id),d=Sr(a.id),u=a.memberships||{};let m=`
    ${a!=null&&a.handle?Ws("",a.handle):""}
    <section class="pikk-profile-cover" aria-label="Your PIKK profile">
      <div class="pikk-profile-cover-inner">
        <span class="pikk-profile-cover-kicker">PIKK · MY PROFILE</span>
        ${fc(a)}
        <div>
          <h2 style="margin:0">${l(a.username)}</h2>
          <p class="muted" style="margin:4px 0 0">${l(a.bio)}</p>
          <span class="chip">${a.authSource==="backend"?a.emailVerified?"Backend account · email verified":"Backend account · verification pending":"Legacy demo account"}</span>
          ${ve()?(()=>{const b=Yu(Ln());return`<span class="chip" data-server-membership="chip"${b?"":" hidden"}>${l(b||"")}</span>`})():u.skeetPlus||u.backstage||u.innerCircle?`<span class="chip">${u.innerCircle?"Inner Circle":u.backstage?"Backstage":"PIKK+"}</span>`:""}
        </div>
      </div>
      <div class="stats pikk-profile-stats">
        <div><strong>${r.length}</strong><span>Posts</span></div>
        <div><strong>${(a.followers||[]).length}</strong><span>Followers</span></div>
        <div><strong>${(a.following||[]).length}</strong><span>Following</span></div>
      </div>
      <div class="row wrap pikk-profile-shortcuts">
        <a class="btn" href="#/posts">New post</a>
        <a class="btn" href="${l(on(a.id,"public"))}">Public view</a>
        <a class="btn" href="#/profile-shop">Profile Shop</a>
        <a class="btn" href="#/messages">Messages</a>
        ${a.authSource==="backend"&&!a.emailVerified?'<button class="btn ghost" id="resendVerifyBtn">Resend verification email</button>':""}
        <button class="btn ghost" id="signoutBtn">Sign out</button>
      </div>
    </section>

    <div class="card" id="editCard">
      <h3>Edit profile</h3>
      <div class="field"><label>Bio</label>
        <textarea id="editBio" maxlength="280">${l(a.bio||"")}</textarea></div>
      <div class="field"><label>Avatar URL</label>
        <input id="editAvatar" placeholder="/brand/… or https://…" value="${l(a.avatar||"")}" /></div>
      <button class="btn primary" id="saveProfile">Save</button>
    </div>

    <div class="card">
      <h3>Your posts</h3>
      ${r.length?r.map(b=>`<div style="padding:8px 0;border-bottom:1px solid var(--line)">
                    <div class="muted" style="font-size:11px">${new Date(b.at).toLocaleString()}</div>
                    ${l(b.text)}
                  </div>`).join(""):'<p class="muted">No posts yet.</p>'}
    </div>

    ${gi("Followers",c)}
    ${gi("Following",d)}

    <div class="card">
      <h3>Roles &amp; membership</h3>
      <p class="muted" style="margin:0 0 8px">Clipper campaigns, Live creator tools, brand ads, or PIKK+ / Backstage / Inner Circle for Vault access.</p>
      <a class="btn block" href="#/clippers">Apply as Clipper <span class="badge-cs badge-cs-inline">Coming Soon</span></a>
      <a class="btn block" href="#/signup" style="margin-top:8px">Other creator roles</a>
      <a class="btn block" href="#/music" style="margin-top:8px">Music &amp; Vault membership</a>
    </div>

    ${Ha()?`<div class="card">
      <h3>Demo Admin · DEV ONLY</h3>
      <p class="muted" style="font-size:12px">Sets <code>user.role='admin'</code> in localStorage <code>dbs_v1</code>. Dev builds without a backend only; real admin is staff-only.</p>
      <div class="row wrap" style="margin-top:8px">
        <span class="chip">${ae()?"role=admin":"role=fan"}</span>
        <button class="btn ${ae()?"ghost":"primary"}" id="toggleAdmin">${ae()?"Revoke admin":"Enable Demo Admin"}</button>
        <a class="btn" href="#/admin">Open Admin</a>
      </div>
    </div>`:""}
  `;const p=`<div class="card" id="accountGenderCard">
      <h3>Account gender</h3>
      <p id="accountGenderValue"><span class="chip">Loading…</span></p>
      <p class="muted" style="font-size:12px">Chosen at signup and saved on the PIKK server. It cannot be changed. If it was entered by mistake, contact <a href="#/support">Support</a>.</p>
      <div id="accountGenderLegacy" hidden>
        <p class="muted" style="font-size:12px">Your account was created before gender was asked at signup. You can set it once; it locks immediately.</p>
        <div class="row wrap" style="gap:8px"><select id="accountGender" aria-label="Account gender">${hc()}</select><button type="button" class="btn" id="saveAccountGender">Set once</button></div>
      </div></div>`;return m+=p,L("Profile",m)}function Pw(e){var s,a,i,n,o,r,c,d;Ys(e);const t=e.querySelector("#backendPublicProfile");if(t&&ve()){const u=t.dataset.handle||"";Hs.publicProfile(u).then(m=>{var b,y,k;const p=m==null?void 0:m.user;if(!(p!=null&&p.handle))throw new Error("User not found");const f=p.avatar_url?`<img class="avatar" src="${l(p.avatar_url)}" alt="" style="object-fit:cover" />`:`<div class="avatar">${l((p.display_name||p.handle||"?")[0].toUpperCase())}</div>`,v=((b=D().user)==null?void 0:b.authSource)==="backend"&&((y=D().user)==null?void 0:y.handle)&&D().user.handle.toLowerCase()!==String(p.handle).toLowerCase();t.innerHTML=`
        <section class="pikk-profile-cover" aria-label="Public PIKK profile">
          <div class="pikk-profile-cover-inner">
            <span class="pikk-profile-cover-kicker">PIKK · PUBLIC PROFILE</span>
            ${f}
            <div>
              <h2 style="margin:0">${l(p.display_name||p.handle)}</h2>
              <p class="muted" style="margin:4px 0 0">@${l(p.handle)}</p>
              <p class="muted" style="margin:6px 0 0">${l(p.bio||"")}</p>
            </div>
          </div>
          <div class="row wrap pikk-profile-shortcuts">
            ${v?`<button type="button" class="btn primary" id="backendPubFollow" data-handle="${l(p.handle)}">Follow</button>`:""}
            <a class="btn" href="#/posts">Posts feed</a>
            <a class="btn ghost" href="#/messages?view=new&handle=${encodeURIComponent(p.handle)}">Message</a>
            <a class="btn ghost" href="#/profile">My profile</a>
          </div>
        </section>`,(k=e.querySelector("#backendPubFollow"))==null||k.addEventListener("click",async S=>{const E=S.currentTarget;try{const{postsApi:w}=await Ii(async()=>{const{postsApi:C}=await Promise.resolve().then(()=>Ry);return{postsApi:C}},void 0);await w.follow(E.dataset.handle),g("Following @"+E.dataset.handle),E.textContent="Following",E.disabled=!0}catch(w){g((w==null?void 0:w.code)==="email_unverified"?"Verify your email before following":(w==null?void 0:w.message)||"Could not follow")}})}).catch(m=>{t.innerHTML=`<div class="card muted">${l((m==null?void 0:m.status)===404?"User not found":(m==null?void 0:m.message)||"Could not load profile")}<br/><a class="btn" href="#/profile">Back</a></div>`})}if(Ii(()=>Promise.resolve().then(()=>jr),void 0).then(async u=>{const m=e.querySelector("#accountGenderValue");if(m){if(!u.isVerificationApiConfigured()){m.innerHTML='<span class="chip">Account server not connected</span>';return}try{const p=await u.verificationApi.getGender();p!=null&&p.gender?m.innerHTML=`<span class="chip">${l(Kp[p.gender]||p.gender)} · locked</span>`:(m.innerHTML='<span class="chip">Not set</span>',e.querySelector("#accountGenderLegacy").hidden=!1)}catch{m.innerHTML='<span class="chip">Sign in to see</span>'}}}),(s=e.querySelector("#saveAccountGender"))==null||s.addEventListener("click",async()=>{var m;const u=(m=e.querySelector("#accountGender"))==null?void 0:m.value;if(u&&confirm("Gender can only be set once and cannot be changed. Continue?"))try{await(await Ii(()=>Promise.resolve().then(()=>jr),void 0)).verificationApi.setGender(u),g("Saved · locked"),Ye("#/profile")}catch(p){g((p==null?void 0:p.code)==="gender_locked"?"Gender is locked. Contact Support if it was entered by mistake.":(p==null?void 0:p.code)==="api_not_configured"?"Account server not connected yet":(p==null?void 0:p.message)||"Could not save")}}),ve()){const u=D().user;if(u&&u.authSource!=="backend"&&us(),!u||u.authSource==="backend"){const m=Xe();De.me().then(p=>{se(m)&&p!=null&&p.user&&(Is(p.user),xi(p.user),Wi(),(!u||u.id!==p.user.id||!u.emailVerified==!p.user.email_verified)&&Ye("#/profile"))}).catch(p=>{if(se(m)){if(ds(),(p==null?void 0:p.status)===401&&(u==null?void 0:u.authSource)==="backend"){us(),Ye("#/profile");return}(p==null?void 0:p.status)!==401&&console.warn("PIKK auth session check failed",p)}})}}(a=e.querySelector("#signupAccountBtn"))==null||a.addEventListener("click",async()=>{var p,f,v,b,y,k,S,E,w;const u=((p=e.querySelector("#signupGender"))==null?void 0:p.value)||"";if(!u){g("Choose your gender. It cannot be changed later.");return}const m=Ei();try{const C=await De.signup({gender:u,displayName:(v=(f=e.querySelector("#signupDisplay"))==null?void 0:f.value)==null?void 0:v.trim(),handle:(y=(b=e.querySelector("#signupHandle"))==null?void 0:b.value)==null?void 0:y.trim(),email:(S=(k=e.querySelector("#signupEmail"))==null?void 0:k.value)==null?void 0:S.trim(),password:((E=e.querySelector("#signupPassword"))==null?void 0:E.value)||""});if(!se(m))return;Ei(),Is(C.user),xi(C.user),g((w=C.user)!=null&&w.email_verified?"Account created":"Account created · email verification pending"),Ye("#/profile")}catch(C){g((C==null?void 0:C.message)||"Could not create account")}}),(i=e.querySelector("#loginAccountBtn"))==null||i.addEventListener("click",async()=>{var u,m,p;try{await De.login({email:(m=(u=e.querySelector("#loginEmail"))==null?void 0:u.value)==null?void 0:m.trim(),password:((p=e.querySelector("#loginPassword"))==null?void 0:p.value)||""});const f=Ei(),v=await De.me();if(!se(f))return;Is(v.user),xi(v.user),Wi(),g("Signed in"),Ye("#/profile")}catch(f){g((f==null?void 0:f.message)||"Could not sign in")}}),(n=e.querySelector("#resendVerifyBtn"))==null||n.addEventListener("click",async()=>{var u;try{const m=await De.resendVerification(),p=(u=m==null?void 0:m.verification)==null?void 0:u.delivery;g(p==="email_sent"?"Verification email sent":p==="already_verified"?"Email is already verified":p==="email_provider_not_configured"?"Verification email service is not configured yet":p==="email_send_failed"?"Verification email could not be sent":"Verification request created")}catch(m){g((m==null?void 0:m.message)||"Could not resend verification email")}}),(o=e.querySelector("#signoutBtn"))==null||o.addEventListener("click",async()=>{if(!ve()){ds(),us(),g("Signed out"),Ye("#/profile");return}const{message:u}=await vu();g(u),Ye("#/profile")}),(r=e.querySelector("#saveProfile"))==null||r.addEventListener("click",async()=>{var v,b;const u=D().user,m=((v=e.querySelector("#editBio"))==null?void 0:v.value)||"",p=((b=e.querySelector("#editAvatar"))==null?void 0:b.value)||"";if((u==null?void 0:u.authSource)==="backend"&&ve()){try{const y=await Hs.updateProfile({displayName:u.username||u.handle,bio:m,avatarUrl:p});Is(y.user),g("Profile saved to PIKK"),Ye("#/profile")}catch(y){g((y==null?void 0:y.message)||"Could not save profile")}return}if(Ym({bio:m,avatar:p}).error)return g("Sign in required");g("Profile saved locally"),Ye("#/profile")}),(c=e.querySelector("#pubFollow"))==null||c.addEventListener("click",u=>{const m=u.currentTarget,p=m.dataset.uid,f=m.dataset.on==="1";if((f?bn(p):vn(p)).error)return g("Sign in to follow");g(f?"Unfollowed":"Following"),Ye(on(p))}),(d=e.querySelector("#toggleAdmin"))==null||d.addEventListener("click",()=>{const u=!ae();if(yn(u).error)return g("Sign in required");g(u?"Demo Admin enabled":"Admin revoked"),Ye("#/profile")})}const Iw="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Np(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||Iw).replace(/\/$/,"")}function Mw(){return!!Np()}const Lw=Object.freeze(["user","post","message","live","room","listing","dating_profile","roast"]),ni=Object.freeze(["csam","ncii","self_harm","threat","underage","harassment","hate","sexual","violence","impersonation","fraud","copyright","spam","other"]),_w="Saved on this device only (demo). Not sent to PIKK moderators.",Dw="Hidden on this device only (demo). This does not block them across PIKK.";async function pr(e,{method:t="GET",body:s}={}){var o,r;const a=Np();if(!a){const c=new Error("PIKK API is not configured");throw c.code="api_not_configured",c}const i=await fetch(a+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await i.json()}catch{}if(!i.ok){const c=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${i.status})`);throw c.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",c.status=i.status,c}return n}function Ow({targetType:e,targetId:t,category:s,details:a}={}){return Lw.includes(e)?!t||String(t).length>64?"invalid_target_id":ni.includes(s)?a!=null&&String(a).length>2e3?"details_too_long":null:"invalid_category":"invalid_target_type"}const ln={report:({targetType:e,targetId:t,category:s,details:a})=>{const i=Ow({targetType:e,targetId:t,category:s,details:a});if(i)return Promise.reject(Object.assign(new Error(i),{code:"validation_failed"}));const n={target_type:e,target_id:String(t),category:s};return a&&(n.details=String(a)),pr("/reports",{method:"POST",body:n})},block:e=>pr("/blocks",{method:"POST",body:{handle:String(e||"").replace(/^@/,"")}}),listReports:()=>pr("/reports")};function gc(e){switch(e==null?void 0:e.code){case"duplicate_report":return"You already have an open report on this.";case"rate_limited":return"Too many reports right now. Try again later.";case"email_unverified":return"Verify your email before reporting or blocking.";case"unauthenticated":return"Sign in to report or block.";default:return(e==null?void 0:e.message)||"Something went wrong."}}const qw=/^[A-Za-z0-9_]{3,30}$/;function Hn(e){const t=String(e||"").trim().replace(/^@/,"");return qw.test(t)?t:""}function Rw(e){var t;return!!Hn(e)&&Mw()&&((t=D().user)==null?void 0:t.authSource)==="backend"}const Kw={csam:"Child sexual abuse material",ncii:"Non-consensual intimate imagery",self_harm:"Self-harm",threat:"Threat",underage:"Underage user",harassment:"Harassment",hate:"Hate",sexual:"Sexual content",violence:"Violence",impersonation:"Impersonation",fraud:"Fraud / scam",copyright:"Copyright",spam:"Spam",other:"Other"},vc="Choose a report category first.";function Xo(e="data-report-category"){return`<select ${e} class="pikk-safety-tap" aria-label="Report category" required><option value="" selected>Report reason…</option>${ni.map(t=>`<option value="${t}">${Kw[t]||t}</option>`).join("")}</select>`}function Nw(e){return ni.includes(e)}function Ta(e,t,{notify:s=g,details:a="Reported from Messages",category:i=""}={}){const n=Hn(t);if(e==="report"&&!Nw(i))return s(vc),Promise.resolve(vc);if(!Rw(n)){const r=e==="block"?"Blocked · "+Dw:"Reported · stub (Guidelines §13) · "+_w;return s(r),Promise.resolve(r)}return(e==="block"?ln.block(n).then(()=>"Blocked across PIKK",r=>"Hidden here only — server block failed: "+gc(r)):ln.report({targetType:"user",targetId:n,category:i,details:a}).then(()=>"Report sent to PIKK moderators",r=>"Report not sent: "+gc(r))).then(r=>(s(r),r))}function Bw(e,{selfHandle:t=""}={}){const s=Hn(e==null?void 0:e.handle);if(!s)return'<div class="card muted">User not found.</div>';const a=t&&t.toLowerCase()===s.toLowerCase();return`<section class="card pikk-server-user" data-server-user="${l(s)}">
    <h2 style="margin:0">${l(e.display_name||s)}</h2>
    <p class="muted" style="margin:4px 0">@${l(s)} <span class="chip">PIKK account</span></p>
    ${Ws("",s)}
    ${e.bio?`<p>${l(e.bio)}</p>`:""}
    ${a?"":`<div class="row wrap" style="gap:6px;margin-top:8px">
      ${tt(s)}
      <button type="button" class="btn primary" data-user-message="${l(s)}">Message</button>
      <button type="button" class="btn ghost pikk-safety-tap" data-user-flag="block" data-peer-handle="${l(s)}">Block</button>
      ${Xo("data-report-category")}
      <button type="button" class="btn ghost danger pikk-safety-tap" data-user-flag="report" data-peer-handle="${l(s)}">Report</button>
    </div>`}
  </section>`}function jw(e){var s;const t=Hn((s=e==null?void 0:e.query)==null?void 0:s.h);return Bn()?D().user?t?L("Profile",`<div id="serverUserHost" data-handle="${l(t)}"><div class="card muted">Loading @${l(t)}…</div></div>`):L("Profile",'<div class="card muted">User not found.</div>'):L("Profile",'<div class="card"><a class="btn primary" href="#/profile">Sign in to view PIKK profiles</a></div>'):L("Profile",'<div class="card muted">PIKK user profiles need the PIKK server, which is not connected in this build.</div>')}function Fw(e){Ys(e),e.querySelectorAll("[data-user-flag]").forEach(t=>t.addEventListener("click",()=>{var s;return Ta(t.dataset.userFlag==="block"?"block":"report",t.dataset.peerHandle,{details:"Reported from profile",category:((s=e.querySelector("[data-report-category]"))==null?void 0:s.value)||""})})),e.querySelectorAll("[data-user-message]").forEach(t=>t.addEventListener("click",async()=>{try{const s=await Nt.start(t.dataset.userMessage);H("#/messages?t="+encodeURIComponent(s.conversation.id))}catch(s){g((s==null?void 0:s.code)==="email_unverified"?"Verify your email before starting messages":(s==null?void 0:s.message)||"Could not start conversation")}}))}async function Uw(e){var s;const t=e.querySelector("#serverUserHost");if(t)try{const a=await _e.user(t.dataset.handle);t.innerHTML=Bw(a.user,{selfHandle:((s=D().user)==null?void 0:s.handle)||""}),Fw(t)}catch(a){t.innerHTML=(a==null?void 0:a.status)===404?'<div class="card muted">User not found.</div>':`<div class="card muted">Could not load profile: ${l((a==null?void 0:a.message)||"Unknown error")}</div>`}}function Gw(e){var s;const t=((s=e==null?void 0:e.query)==null?void 0:s.token)||"";return t?ve()?L("Verify email",`<div class="card" id="verifyEmailCard" data-token="${l(t)}"><h3>Verify your PIKK email</h3><p class="muted" id="verifyEmailStatus">Checking your verification link…</p><a class="btn" href="#/profile">Back to Profile</a></div>`):L("Verify email",'<div class="card"><h3>Account service not connected</h3><p class="muted">PIKK cannot verify this link until the production API endpoint is configured.</p><a class="btn" href="#/profile">Back to Profile</a></div>'):L("Verify email",'<div class="card"><h3>Verification link missing</h3><p class="muted">This verification link does not contain a token. Request a new verification email once email delivery is enabled.</p><a class="btn" href="#/profile">Back to Profile</a></div>')}function Vw(e){const t=e.querySelector("#verifyEmailCard");if(!t)return;const s=e.querySelector("#verifyEmailStatus"),a=t.dataset.token||"";De.verifyEmail(a).then(async()=>{try{const i=Xe(),n=await De.me();n!=null&&n.user&&se(i)&&Is(n.user)}catch{}s&&(s.textContent="Email verified. Your PIKK account is ready.")}).catch(i=>{s&&(s.textContent=(i==null?void 0:i.message)||"This verification link is invalid or expired.")})}function Hw(){return ve()?L("Reset password",`<div class="card">
      <p class="kicker">PIKK account</p>
      <h3>Forgot password</h3>
      <p class="muted">Enter your account email. If it matches a PIKK account, we send reset instructions. The response is the same either way.</p>
      <div class="field"><label for="forgotEmail">Email</label><input id="forgotEmail" type="email" autocomplete="email" /></div>
      <button class="btn primary block" id="forgotSubmit" type="button">Send reset link</button>
      <p class="muted" id="forgotStatus" style="margin:10px 0 0" hidden></p>
      <a class="btn ghost" href="#/profile" style="margin-top:12px">Back to Sign in</a>
    </div>`,{lead:"Secure password recovery"}):L("Reset password",'<div class="card"><h3>Account service not connected</h3><p class="muted">Password reset needs the PIKK API.</p><a class="btn" href="#/profile">Back to Profile</a></div>')}function zw(e){var t;(t=e.querySelector("#forgotSubmit"))==null||t.addEventListener("click",async()=>{var i,n;const s=((n=(i=e.querySelector("#forgotEmail"))==null?void 0:i.value)==null?void 0:n.trim())||"",a=e.querySelector("#forgotStatus");try{const o=await De.forgotPassword(s);a&&(a.hidden=!1,a.textContent=(o==null?void 0:o.message)||"If an account exists for that email, password reset instructions were sent."),g("Request received")}catch(o){g((o==null?void 0:o.message)||"Could not start password reset")}})}function Ww(){try{if(!String(location.hash||"").includes("token="))return;history.replaceState(null,"",`${location.pathname}${location.search}#/reset-password`)}catch{}}function Yw(e){var s;const t=((s=e==null?void 0:e.query)==null?void 0:s.token)||"";return t?ve()?L("Reset password",`<div class="card" id="resetPasswordCard" data-token="${l(t)}">
      <p class="kicker">PIKK account</p>
      <h3>Choose a new password</h3>
      <div class="field"><label for="resetPasswordInput">New password</label><input id="resetPasswordInput" type="password" autocomplete="new-password" minlength="10" placeholder="10+ chars · a letter + a number" /></div>
      <button class="btn primary block" id="resetSubmit" type="button">Update password</button>
      <p class="muted" id="resetStatus" style="margin:10px 0 0" hidden></p>
    </div>`,{lead:"Secure password recovery"}):L("Reset password",'<div class="card"><h3>Account service not connected</h3><p class="muted">PIKK cannot reset this password until the API endpoint is configured.</p><a class="btn" href="#/profile">Back to Profile</a></div>'):L("Reset password",'<div class="card"><h3>Reset link missing</h3><p class="muted">This reset link does not contain a token. Request a new one from Profile.</p><a class="btn" href="#/forgot-password">Forgot password</a></div>')}function Jw(e){var a;const t=e.querySelector("#resetPasswordCard");if(!t)return;const s=t.dataset.token||"";t.removeAttribute("data-token"),Ww(),(a=e.querySelector("#resetSubmit"))==null||a.addEventListener("click",async()=>{var o;const i=((o=e.querySelector("#resetPasswordInput"))==null?void 0:o.value)||"",n=e.querySelector("#resetStatus");try{const r=await De.resetPassword({token:s,password:i});ds(),us(),n&&(n.hidden=!1,n.textContent=(r==null?void 0:r.message)||"Password updated. Sign in with your new password."),g("Password updated"),setTimeout(()=>H("#/profile"),800)}catch(r){g((r==null?void 0:r.message)||"Could not reset password"),n&&(n.hidden=!1,n.textContent=(r==null?void 0:r.message)||"This reset link is invalid or expired.")}})}function bc(){H("#/clippers")}const Qw={pending:"Pending",approved:"Approved",rejected:"Rejected",waitlisted:"Waitlisted"};function Xw(){const{clipperApps:e,user:t}=D(),s=e.length,a=e.filter(o=>o.status==="approved").length,i=e.filter(o=>o.status==="pending").length,n=`
    <div class="clippers-studio">
      <header class="clippers-hero">
        <div class="clippers-hero-label">PIKK CREATOR STUDIO <span aria-hidden="true">◆</span> CLIPPER PROGRAM</div>
        <h2>Turn your edits into opportunities.</h2>
        <p>Apply to become a PIKK Clipper, share your work and track your application in one place.</p>
        <div class="clippers-hero-actions"><a class="btn primary" href="#clipper-application">Apply to clip</a><a class="btn ghost" href="#clipper-submissions">My applications</a></div>
        <div class="clippers-hero-disclaimer">TEST MODE · Applications saved on this device · No paid campaigns or payouts active</div>
      </header>
      <section class="clippers-stats" aria-label="Application overview">
        <div><span>Applications</span><strong>${s}</strong><small>On this device</small></div>
        <div><span>Pending review</span><strong>${i}</strong><small>Demo review queue</small></div>
        <div><span>Approved</span><strong>${a}</strong><small>Demo status only</small></div>
      </section>
    <div class="card clippers-panel" id="clipper-application">
      <div class="home-sell-title-row">
        <h3 style="margin:0">Clipper application</h3>
        <span class="badge-cs badge-cs-inline" id="clippers-coming-soon">Coming Soon</span>
      </div>
      <p class="chip" style="margin:0 0 8px">Clipper earnings not live yet · TEST MODE</p>
      <p class="muted">No minimum followers. Admin reviews every application. Analytics screenshots can be linked as URLs for this demo.</p>
      <div class="grid-2">
        <div class="field"><label>Name *</label><input id="cName" required /></div>
        <div class="field"><label>Email *</label><input id="cEmail" type="email" required /></div>
      </div>
      <div class="field"><label>Age</label><input id="cAge" type="number" min="13" max="120" /></div>
      <h3 style="margin-top:8px">Platforms</h3>
      <div class="grid-2">
        <div class="field"><label>TikTok</label><input id="cTiktok" placeholder="@ or URL" /></div>
        <div class="field"><label>Instagram</label><input id="cIg" placeholder="@ or URL" /></div>
        <div class="field"><label>YouTube</label><input id="cYt" /></div>
        <div class="field"><label>X / Twitter</label><input id="cX" /></div>
        <div class="field"><label>Facebook</label><input id="cFb" /></div>
        <div class="field"><label>Followers (total approx)</label><input id="cFollowers" /></div>
      </div>
      <h3 style="margin-top:8px">Analytics</h3>
      <div class="grid-2">
        <div class="field"><label>Monthly views</label><input id="cViews" /></div>
        <div class="field"><label>Avg views / post</label><input id="cAvgViews" /></div>
        <div class="field"><label>Engagement rate</label><input id="cEngage" placeholder="e.g. 4.2%" /></div>
        <div class="field"><label>Posting frequency</label><input id="cFreq" placeholder="e.g. 5× / week" /></div>
      </div>
      <div class="field"><label>Niche / promotional experience</label><textarea id="cNiche"></textarea></div>
      <div class="field"><label>Work sample links</label><textarea id="cSamples" placeholder="Paste URLs, one per line"></textarea></div>
      <div class="field"><label>Analytics notes / screenshot links</label><textarea id="cAnalytics" placeholder="Describe numbers or paste image URLs"></textarea></div>
      <button class="btn primary block" id="cSubmit">Submit application</button>
    </div>

    <div class="card clippers-panel" id="clipper-submissions">
      <h3>Submissions (this device)</h3>
      ${e.length?e.map(o=>`
            <div class="card" style="margin:0 0 10px;background:#12121a" data-app="${l(o.id)}">
              <div class="row wrap">
                <strong>${l(o.name)}</strong>
                <span class="chip">${l(Qw[o.status]||o.status)}</span>
                <span class="muted spacer" style="text-align:right">${z(o.at)}</span>
              </div>
              <p class="muted" style="margin:6px 0;font-size:12px">${l(o.email)} · ${l(o.niche||"—")}</p>
              <p style="font-size:12px;margin:0 0 8px">${l((o.samples||"").slice(0,120))}</p>
              <div class="row wrap admin-actions">
                <button class="btn primary clip-status" data-id="${l(o.id)}" data-status="approved">Approve</button>
                <button class="btn ghost clip-status" data-id="${l(o.id)}" data-status="waitlisted">Waitlist</button>
                <button class="btn ghost clip-status" data-id="${l(o.id)}" data-status="rejected">Reject</button>
              </div>
            </div>`).join(""):'<p class="muted">None yet.</p>'}
      <p class="muted" style="font-size:12px;margin-top:8px">Demo admin: approve / reject here or on <a href="#/admin" style="color:var(--sk)">Admin</a>. Signed in as ${l((t==null?void 0:t.username)||"guest")}.</p>
    </div>
    </div>
  `;return L("Clippers",n,{lead:"Apply → admin approve → paid campaigns & tracked links."})}function Zw(e){var t;(t=e.querySelector("#cSubmit"))==null||t.addEventListener("click",()=>{var i,n,o,r,c,d,u,m,p,f,v,b,y,k,S,E,w,C,I;const s=(n=(i=e.querySelector("#cName"))==null?void 0:i.value)==null?void 0:n.trim(),a=(r=(o=e.querySelector("#cEmail"))==null?void 0:o.value)==null?void 0:r.trim();if(!s||!a)return g("Name and email required");Zm({name:s,email:a,age:(c=e.querySelector("#cAge"))==null?void 0:c.value,tiktok:(d=e.querySelector("#cTiktok"))==null?void 0:d.value,instagram:(u=e.querySelector("#cIg"))==null?void 0:u.value,youtube:(m=e.querySelector("#cYt"))==null?void 0:m.value,x:(p=e.querySelector("#cX"))==null?void 0:p.value,facebook:(f=e.querySelector("#cFb"))==null?void 0:f.value,followers:(v=e.querySelector("#cFollowers"))==null?void 0:v.value,views:(b=e.querySelector("#cViews"))==null?void 0:b.value,avgViews:(y=e.querySelector("#cAvgViews"))==null?void 0:y.value,engagement:(k=e.querySelector("#cEngage"))==null?void 0:k.value,frequency:(S=e.querySelector("#cFreq"))==null?void 0:S.value,niche:(E=e.querySelector("#cNiche"))==null?void 0:E.value,samples:(w=e.querySelector("#cSamples"))==null?void 0:w.value,analyticsNotes:(C=e.querySelector("#cAnalytics"))==null?void 0:C.value,applicantUserId:((I=D().user)==null?void 0:I.id)||null}),g("Application saved for admin review"),bc()}),e.querySelectorAll(".clip-status").forEach(s=>{s.addEventListener("click",()=>{gd(s.dataset.id,s.dataset.status),g("Marked "+s.dataset.status),bc()})})}const Bp="External Live";function eS(e){try{const t=new URL(e);if(t.protocol!=="https:"||t.username||t.password||t.port)return null;if(["www.youtube.com","youtube.com"].includes(t.hostname)&&/^\/live\/[\w-]{11}\/?$/.test(t.pathname))return"https://www.youtube.com"+t.pathname.replace(/\/$/,"");if(["www.twitch.tv","twitch.tv"].includes(t.hostname)&&/^\/[a-z0-9_]{3,25}\/?$/i.test(t.pathname)&&!["directory","downloads","settings","subscriptions","inventory","dashboard","videos","wallet","drops","search"].includes(t.pathname.replaceAll("/","").toLowerCase()))return"https://www.twitch.tv/"+t.pathname.replaceAll("/","").toLowerCase();if(["kick.com","www.kick.com"].includes(t.hostname)&&/^\/[a-z0-9_][a-z0-9_-]{1,24}\/?$/i.test(t.pathname)&&!["browse","categories","dashboard","following","search","settings","terms","privacy","login","signup","about","community","help","partners","security","dmca"].includes(t.pathname.replaceAll("/","").toLowerCase()))return"https://kick.com/"+t.pathname.replaceAll("/","").toLowerCase();const s=t.pathname.replace(/\/$/,"");if(["tiktok.com","www.tiktok.com","m.tiktok.com"].includes(t.hostname)&&/^\/@[a-z0-9_.]{2,24}\/live$/i.test(s))return"https://www.tiktok.com"+s;if(["x.com","www.x.com","twitter.com","www.twitter.com"].includes(t.hostname)&&/^\/i\/broadcasts\/[a-z0-9]{5,40}$/i.test(s))return"https://x.com"+s;if(["facebook.com","www.facebook.com","m.facebook.com"].includes(t.hostname)){if(s==="/watch"||s==="/live"){const a=t.searchParams.get("v");if(/^\d+$/.test(a||""))return"https://www.facebook.com/watch/?v="+a}if(/^\/(?:[\w.-]+\/videos\/\d+|share\/v\/[\w-]+)$/.test(s))return"https://www.facebook.com"+s}if(t.hostname==="fb.watch"&&/^\/(?:v\/)?[a-z0-9_-]+$/i.test(s))return"https://fb.watch"+s+"/"}catch{}return null}const tS={rose:"🌹","big-love":"💖","turn-up":"🔥","cash-rain":"💵","bottle-pop":"🍾","money-gun":"💸","diamond-drip":"💎","foreign-whip":"🚗",helicopter:"🚁","private-jet":"✈️","dbs-crown":"👑","dbs-universe":"🌌","battle-win":"✅","battle-crown":"👑","battle-vs":"⚔️","battle-fire":"🔥"},sS={rose:"/gifts/rose.svg","big-love":"/gifts/big-love.svg","turn-up":"/gifts/turn-up.svg","cash-rain":"/gifts/cash-rain.svg","bottle-pop":"/gifts/bottle-pop.svg","money-gun":"/gifts/money-gun.svg","diamond-drip":"/gifts/diamond-drip.svg","foreign-whip":"/gifts/foreign-whip.svg",helicopter:"/gifts/helicopter.svg","private-jet":"/gifts/private-jet.svg","dbs-crown":"/gifts/dbs-crown.svg","dbs-universe":"/gifts/dbs-universe.svg","battle-win":"/gifts/battle-win.svg","battle-crown":"/gifts/battle-crown.svg","battle-vs":"/gifts/battle-vs.svg","battle-fire":"/gifts/battle-fire.svg"},yc="gift-sticker";function vi(e){return String(e??"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}function aS(e,t){return t&&typeof t=="object"&&t.className?t.className:`${yc} ${yc}--${e}`}function Ga(e,t={}){const s=String(e||""),a=aS(s||"unknown",t),i=tS[s]||"🎁",n=sS[s]||null;return n?{src:n,className:a,emoji:i,html:`<img class="${vi(a)}" src="${vi(n)}" alt="" width="48" height="48" decoding="async" draggable="false" data-gift-slug="${vi(s)}" />`}:{src:null,className:a,emoji:i,html:`<span class="${vi(a)} gift-sticker--emoji" aria-hidden="true">${i}</span>`}}function Yt(e,t){return Ga(e,t&&typeof t=="object"&&typeof t!="function"?t:{}).html}const zn=Object.freeze([{id:"women",title:"Women's Rooms",icon:"💗",description:"Conversations, style, wellness, business and community",names:["Ladies Lounge","Girl Talk","Tea Time","What's the Word?","Who Did What?","Beauty Bar","Girls' Night In","Love & Standards","Boss Ladies","Fashion & Fits","Ladies Only Live","Women in Business","Women's Mental Wellness","Dating From Her Side","The Hustle Room: Women"]},{id:"men",title:"Men's Rooms",icon:"🫱🏻‍🫲🏿",description:"Brotherhood, relationships, business, wellness and hobbies",names:["The Man Cave","The Barbershop","Fellas' Night","Men's Corner","Men in Business","Cars & Motors","Fitness & Brotherhood","Fatherhood","Men's Mental Wellness","Dating From His Side","Sports Debate","Gaming Brotherhood","Men's Style","The Hustle Room","Brotherhood & Mentorship"]},{id:"coed",title:"Coed Communities",icon:"🌐",description:"Shared conversations, learning and networking for everyone",names:["Let's Talk","The Hangout","Business Connect & Wealth Academy","Couples Corner","Conspiracy Room","Game Room","Why Are You Single?","What Are You Looking For?","Single & Ready to Mingle","City Connect"]},{id:"dating",title:"Singles & Dating",icon:"💘",description:"Opt-in conversations, introductions and relationship topics",names:["Looking for My Match","The Flirt Zone","Speed Connections","Poly Connections","Date Night Live","Love & Advice"]},{id:"sports",title:"Sports",icon:"🏆",description:"A separate place for every major sport",names:["Sports Central","Basketball","Football","Soccer","Baseball","Hockey","Tennis","Golf","Boxing & MMA","Motorsports","Track & Field","Volleyball","Wrestling"]},{id:"talent",title:"Music & Talent",icon:"🎙️",description:"Rappers, singers, bands, producers and city competitions",names:["The Booth","Producer Room","The Stage","City Takeover"]},{id:"news",title:"News & Innovation",icon:"📰",description:"World events, markets and new ideas",names:["World News","Economy & Markets","Startups & Innovation","Tech Talk","Money Talk"]},{id:"general",title:"General Live",icon:"📡",description:"IRL, gaming, shows, comedy, food, fitness and more",names:["Just Chatting","Gaming","Music","IRL","Sports","Creative","Podcasts & Talk Shows","Food & Cooking","Fitness","Beauty & Fashion","Business & Money Talk","Dating & Connections","Education","News & Commentary","Comedy & Entertainment","Comedy & Roast Battles","Creator Spotlight","Documentaries","Reactions & Commentary","Watch Parties","Travel & Adventure","Science & Technology","Art & Design","Parenting & Family","Cars & Customs","Music Production","DIY & Tutorials"]}]);function iS(e,t=""){if(e!=="channels")return"#/live?tab="+encodeURIComponent(e);const s=String(t||"").trim();return s?"#/live?tab=channels&category="+encodeURIComponent(s):"#/live"}function nS(e,t){const s=new Map(e.map(c=>[c[0],c])),a=new Set,i=([c,d,u])=>{const m=c==="Comedy & Roast Battles",p=m?"#/roast-arena":"#/live?tab=channels&category="+encodeURIComponent(c),f=m?"Preview Roast Arena":"Browse channels",v=m?"preview Roast Arena (coming soon)":"browse channels";return'<a class="live-cat-card pikk-live-room-card" href="'+p+'" aria-label="'+t(c)+": "+v+'"><span class="pikk-live-room-emoji" aria-hidden="true">'+t(u)+"</span><strong>"+t(c)+'</strong><p class="muted">'+t(d)+'</p><span class="pikk-live-room-action">'+f+' <span aria-hidden="true">›</span></span></a>'},n=[...zn].sort((c,d)=>+(d.id==="general")-+(c.id==="general")).map(c=>{const d=c.names.map(u=>s.get(u)).filter(Boolean);return d.forEach(u=>a.add(u[0])),'<details class="pikk-live-directory-group" id="pikk-live-group-'+c.id+'"'+(c.id==="coed"||c.id==="general"?" open":"")+'><summary class="pikk-live-directory-summary"><span class="pikk-live-directory-icon" aria-hidden="true">'+c.icon+'</span><span class="pikk-live-directory-label"><strong>'+t(c.title)+"</strong><small>"+t(c.description)+'</small></span><span class="pikk-live-directory-count">'+d.length+' topics</span><span class="pikk-live-directory-chevron" aria-hidden="true">⌄</span></summary><div class="live-cat-cards pikk-live-directory-cards">'+d.map(i).join("")+"</div></details>"}),o=e.filter(c=>!a.has(c[0]));return o.length&&n.push('<details class="pikk-live-directory-group" open><summary class="pikk-live-directory-summary"><span class="pikk-live-directory-icon" aria-hidden="true">✨</span><span class="pikk-live-directory-label"><strong>More Live</strong><small>Additional topics</small></span><span class="pikk-live-directory-count">'+o.length+' topics</span><span class="pikk-live-directory-chevron" aria-hidden="true">⌄</span></summary><div class="live-cat-cards pikk-live-directory-cards">'+o.map(i).join("")+"</div></details>"),'<div class="pikk-live-directory" role="region" aria-label="Live category groups">'+('<div class="card pikk-live-room-search" style="margin-bottom:4px"><label for="liveRoomSearch"><strong>Find a Live topic</strong></label><div class="row wrap" style="gap:8px;margin-top:8px"><input id="liveRoomSearch" type="search" autocomplete="off" placeholder="Search '+e.length+' topics" aria-describedby="liveRoomSearchStatus" style="width:auto;flex:1 1 220px;min-width:0"><button type="button" id="liveRoomSearchClear" class="btn ghost" hidden style="display:none">Clear</button></div><p class="muted small" id="liveRoomSearchStatus" role="status" aria-live="polite">Browse '+e.length+" topics · these filter channels, not hosted rooms.</p></div>")+n.join("")+"</div>"}function rS(e,t){return String(e).toLocaleLowerCase().includes(String(t).trim().toLocaleLowerCase())}function oS(e){const t=e.querySelector("#liveRoomSearch"),s=e.querySelector("#liveRoomSearchClear"),a=e.querySelector("#liveRoomSearchStatus"),i=[...e.querySelectorAll(".pikk-live-directory-group")];if(!t||!s||!a||!i.length)return;let n=null;const o=()=>{const c=t.value.trim();c&&n===null&&(n=i.map(u=>u.open));let d=0;for(const u of i){let m=0;u.querySelectorAll(".pikk-live-room-card").forEach(f=>{var k,S;const v=((k=f.querySelector("strong"))==null?void 0:k.textContent)||"",b=((S=f.querySelector("p"))==null?void 0:S.textContent)||"",y=rS(v+" "+b,c);f.style.display=y?"":"none",y&&m++}),u.style.display=!c||m?"":"none";const p=u.querySelector(".pikk-live-directory-count");if(p){const f=u.querySelectorAll(".pikk-live-room-card").length;p.textContent=c?m+" of "+f+" topics":f+" topics"}c&&m&&(u.open=!0),d+=m}!c&&n!==null&&(i.forEach((u,m)=>{u.open=n[m]}),n=null),s.hidden=!c,s.style.display=c?"":"none",a.textContent=c?d+" matching topic"+(d===1?"":"s")+" · channel discovery only.":"Browse "+d+" topics · these filter channels, not hosted rooms."},r=()=>{t.value="",o(),t.focus()};t.addEventListener("input",o),t.addEventListener("keydown",c=>{c.key==="Escape"&&t.value&&(c.preventDefault(),r())}),s.addEventListener("click",r),o()}const lS=3e4,cS=6e4,dS=Object.freeze([["rose",1],["turn-up",5],["diamond-drip",10]]),wa="Demo viewer (placeholder)";function kc({gifter:e,giftPts:t=1,now:s=Date.now()}){return{status:"open",gifter:String(e),giftPts:t,openedAt:s,expiresAt:s+lS,challenger:null}}function uS(e,t=Date.now()){return!!e&&e.status==="open"&&t<e.expiresAt}function wc(e,t,s=Date.now()){return e?e.status!=="open"?{ok:!1,reason:"taken",window:e}:s>=e.expiresAt?{ok:!1,reason:"expired",window:{...e,status:"expired"}}:String(t)===e.gifter?{ok:!1,reason:"self",window:e}:{ok:!0,window:{...e,status:"accepted",challenger:String(t)},battle:pS(e.gifter,t,s,e.giftPts)}:{ok:!1,reason:"none"}}function pS(e,t,s=Date.now(),a=0){return{a:{name:String(e),total:a},b:{name:String(t),total:0},startedAt:s,endsAt:s+cS}}function jp(e,t=Date.now()){return Math.max(0,e.endsAt-t)}function Ms(e,t=Date.now()){return jp(e,t)===0}function mS(e,t,s,a=Date.now()){return Ms(e,a)||!["a","b"].includes(t)||!(s>0)?e:{...e,[t]:{...e[t],total:e[t].total+s}}}function Zo(e){if(e.a.total===e.b.total)return{result:"tie",name:null};const t=e.a.total>e.b.total?e.a:e.b;return{result:e.a.total>e.b.total?"a":"b",name:t.name}}function hS(e,t=!1){var n,o;const s=Math.max(0,Number((n=e==null?void 0:e.a)==null?void 0:n.total)||0),a=Math.max(0,Number((o=e==null?void 0:e.b)==null?void 0:o.total)||0),i=Zo(e);return!t||i.result==="tie"?{a:s,b:a,pot:s+a,winnerTakesAll:!!t&&i.result!=="tie",tie:i.result==="tie"}:i.result==="a"?{a:s+a,b:0,pot:s+a,winnerTakesAll:!0,tie:!1}:{a:0,b:s+a,pot:s+a,winnerTakesAll:!0,tie:!1}}const fS=24*36e5,gS=24*36e5,Fp=10,Sc=()=>({results:[]});function vS(e,t,s=Date.now()){const a=Zo(t),i={a:t.a.name,b:t.b.name,aTotal:t.a.total,bTotal:t.b.total,winner:a.name,at:s};return{results:[...(e==null?void 0:e.results)||[],i].slice(-500)}}function Wn(e,t,s=Date.now()){return((e==null?void 0:e.results)||[]).some(a=>a.winner===t&&s-a.at<fS&&s>=a.at)}function bS(e,t){let s=0,a=0,i=0;for(const n of(e==null?void 0:e.results)||[])n.a!==t&&n.b!==t||(n.winner?n.winner===t?s++:a++:i++);return{w:s,l:a,t:i}}const $c=e=>Math.floor(e/gS);function Up(e,t=Date.now()){const s=$c(t),a=new Map;for(const i of(e==null?void 0:e.results)||[]){if(!i.winner||$c(i.at)!==s)continue;const n=i.winner===i.a?i.aTotal:i.bTotal,o=a.get(i.winner)||{name:i.winner,gifts:0,wins:0};o.gifts+=n,o.wins+=1,a.set(i.winner,o)}return[...a.values()].sort((i,n)=>n.gifts-i.gifts||n.wins-i.wins||i.name.localeCompare(n.name)).map((i,n)=>({rank:n+1,...i}))}const yS=(e,t=Date.now())=>Up(e,t).slice(0,Fp);function kS(e){const t=e-1;return{col:Math.floor(t/2)+1,row:t%2+1}}const Gp="pikk_gb_records_v1";function na(){try{return JSON.parse(localStorage.getItem(Gp))||Sc()}catch{return Sc()}}function wS(e){try{localStorage.setItem(Gp,JSON.stringify(e))}catch{}}const $e=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Yn(e,t=na(),s=Date.now()){const a=Wn(t,e,s)?' <span class="pikk-gb-badge" title="Battle Winner · 24h · TEST MODE">🏆 Battle Winner</span>':"";return`<button type="button" class="pikk-gb-name" data-gb-name="${$e(e)}">${$e(e)}</button>${a}`}function Vp(e){return`<div class="pikk-gb-strip" data-gb-strip="${$e(e)}" hidden></div>`}function SS(e,t){const s=yS(e,t);if(!s.length)return"";const a=s.map(n=>{const o=kS(n.rank);return`<button type="button" class="pikk-gb-wchip" data-gb-open-list style="grid-column:${o.col};grid-row:${o.row}" aria-label="#${n.rank} ${$e(n.name)} ${n.gifts} gifts"><b>#${n.rank}</b> ${$e(n.name)}${Wn(e,n.name,t)?" 🏆":""} <small>${n.gifts}</small></button>`}).join(""),i=Up(e,t).map(n=>`<li><b>#${n.rank}</b> ${Yn(n.name,e,t)} · ${n.gifts} gifts (${n.wins} win${n.wins===1?"":"s"})</li>`).join("");return`<div class="pikk-gb-strip-grid" role="list" aria-label="Today's Battle Winners · top ${Fp}">${a}</div>
    <details class="pikk-gb-list"><summary>Today's Battle Winners · full list · TEST MODE (resets every 24h)</summary><ol class="list-plain">${i}</ol></details>`}function Ec(e){const t=na(),s=Date.now();e.querySelectorAll("[data-gb-strip]").forEach(a=>{const i=SS(t,s);a.innerHTML=i,a.hidden=!i})}function $S(e,t){e._gbNames||(e._gbNames=!0,e.addEventListener("click",s=>{var i;const a=s.target.closest("[data-gb-name]");if(a){const n=bS(na(),a.dataset.gbName);t(`${a.dataset.gbName} · Battle record ${n.w}-${n.l}${n.t?`-${n.t}`:""} (W-L${n.t?"-T":""}) · TEST MODE`);return}if(s.target.closest("[data-gb-open-list]")){const n=(i=s.target.closest("[data-gb-strip]"))==null?void 0:i.querySelector("details");n&&(n.open=!0)}}))}const Hp=e=>{const t=Math.ceil(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`};function zp(e){return`<div class="pikk-gb-controls row wrap" data-gb-controls="${$e(e)}" style="gap:6px">
    <button type="button" class="chip pikk-chip" data-gb-giftall="me">🎁 Send gift for all viewers · demo</button>
    <button type="button" class="chip pikk-chip" data-gb-giftall="demo">Demo: placeholder sends gift for all</button>
    <button type="button" class="chip pikk-chip pikk-gb-wta" data-gb-wta aria-pressed="false" title="Optional · TEST MODE demo coins only">🏆 Winner Takes All: Off <small>TEST MODE</small></button>
  </div>
  <details class="pikk-gb-how"><summary>How Gift Battles work</summary>${Fr(e)}</details>
  <div class="pikk-gb" data-gb-slot="${$e(e)}" hidden aria-live="polite"></div>`}function ES(e,t,s){const a=e.gifter===t;return`<div class="pikk-gb-tab" role="status">
    <span>🎁 <strong>${$e(e.gifter)}</strong> sent a gift for all viewers</span>
    <button type="button" class="chip pikk-chip on" data-gb-accept>⚔️ Challenge to Gift Battle${a?` <small>(as ${$e(wa)})</small>`:""}</button>
    <span class="pikk-gb-timer">${Hp(e.expiresAt-s)}</span>
    <small class="muted">${a?"Shown to other viewers for 30s · demo: tap to accept for the placeholder":"First tap wins · 30s"} · TEST MODE</small></div>`}function xc(e,t,s){const a=e.a.total+e.b.total,i=a?Math.round(e.a.total/a*100):50,n=Ms(e,s),o=u=>Yn(e[u].name),r=u=>dS.map(([m,p])=>`<button type="button" class="chip pikk-chip pikk-gb-gift" data-gb-side="${u}" data-gb-pts="${p}" aria-label="Gift +${p} for ${$e(e[u].name)} · TEST MODE">${Ga(m,{className:"gift-sticker gift-sticker--sm"}).html}<small>+${p}</small></button>`).join(""),c=n?Zo(e):null,d=n?hS(e,e.wta):null;return`<div class="pikk-gb-head"><strong>⚔️ Gift Battle</strong> <span class="chip">TEST MODE · demo gifts · no charges</span>${e.wta?'<span class="chip pikk-gb-wta-on">🏆 Winner Takes All · TEST MODE</span>':""}<span class="pikk-gb-timer" data-gb-timer>${n?"Ended":Hp(jp(e,s))}</span></div>
    <div class="pikk-gb-bar" role="img" aria-label="${$e(e.a.name)} ${e.a.total} vs ${$e(e.b.name)} ${e.b.total}">
      <div class="pikk-gb-a" style="width:${i}%"><span>${o("a")} · ${e.a.total}</span></div>
      <div class="pikk-gb-b" style="width:${100-i}%"><span>${e.b.total} · ${o("b")}</span></div></div>
    ${n?`<p class="pikk-gb-winner" role="status">${Ga("battle-win",{className:"gift-sticker gift-sticker--sm"}).html} <strong>${c.result==="tie"?"Tie":`${$e(c.name)} wins`}</strong> · ${e.a.total}–${e.b.total} · TEST MODE</p><p class="pikk-gb-payout muted" data-gb-payout>${d.winnerTakesAll?`Winner Takes All: ${$e(c.name)} receives all ${d.pot} demo coins`:`${d.tie&&e.wta?"Tie, so Winner Takes All does not apply: ":""}each side keeps its own: ${$e(e.a.name)} ${d.a} · ${$e(e.b.name)} ${d.b} demo coins`} · TEST MODE · no real money</p><button type="button" class="chip pikk-chip" data-gb-close>Close</button>`:`<div class="pikk-gb-gifts"><div>${r("a")}</div><div>${r("b")}</div></div><small class="muted">Totals change only by taps on this device · the placeholder side moves only when you tap it.</small>`}`}function xS(e,{me:t="You",toast:s=()=>{}}={}){$S(e,s),Ec(e),e.querySelectorAll("[data-gb-slot]").forEach(a=>{const i=e.querySelector(`[data-gb-controls="${a.dataset.gbSlot}"]`);if(!i)return;const n={w:null,b:null,t:null,wta:!1},o=()=>{const c=Date.now();if(n.b)a.innerHTML=xc(n.b,t,c);else if(uS(n.w,c))a.innerHTML=ES(n.w,t,c);else{a.hidden=!0,a.innerHTML="",clearInterval(n.t);return}a.hidden=!1,n.b&&Ms(n.b,c)&&(clearInterval(n.t),n.b.recorded||(n.b={...n.b,recorded:!0},wS(vS(na(),n.b,c)),Ec(e),a.innerHTML=xc(n.b,t,c)))},r=()=>{clearInterval(n.t),n.t=setInterval(()=>document.body.contains(a)?o():clearInterval(n.t),1e3)};i.addEventListener("click",c=>{const d=c.target.closest("[data-gb-wta]");if(d){if(n.b&&!Ms(n.b))return s("Winner Takes All is set before a battle starts");n.wta=!n.wta,d.setAttribute("aria-pressed",String(n.wta)),d.classList.toggle("on",n.wta),d.innerHTML=`🏆 Winner Takes All: ${n.wta?"On":"Off"} <small>TEST MODE</small>`;return}const u=c.target.closest("[data-gb-giftall]");if(u){if(n.b&&!Ms(n.b))return s("A Gift Battle is already running");n.b=null,n.w=kc({gifter:u.dataset.gbGiftall==="me"?t:wa}),o(),r()}}),a.addEventListener("pikk-gb-challenge",c=>{var m;const d=String(((m=c.detail)==null?void 0:m.gifter)||wa);if(n.b&&!Ms(n.b))return s("A Gift Battle is already running");n.b=null,n.w=kc({gifter:d});const u=wc(n.w,d===t?wa:t);n.w=u.window||n.w,u.ok&&(n.b=u.battle),o(),r()}),a.addEventListener("click",c=>{var u;if(c.target.closest("[data-gb-accept]")){const m=((u=n.w)==null?void 0:u.gifter)===t?wa:t,p=wc(n.w,m);if(n.w=p.window||n.w,!p.ok)return s(p.reason==="expired"?"Challenge expired":"Someone already accepted");n.b={...p.battle,wta:!!n.wta},o(),r();return}const d=c.target.closest("[data-gb-side]");if(d&&n.b){n.b=mS(n.b,d.dataset.gbSide,Number(d.dataset.gbPts)),o();return}c.target.closest("[data-gb-close]")&&(n.b=null,n.w=null,o())})})}function CS(e,t){const s=e.querySelector("[data-gb-slot]");return s?(s.dispatchEvent(new CustomEvent("pikk-gb-challenge",{detail:{gifter:t}})),!0):!1}const AS=()=>{try{return!!JSON.parse(localStorage.getItem("dbs_v1")||"{}").user}catch{return!1}};function TS(){return`
    <div class="card pikk-sb-explainer" id="sbExplainer">
      <h3 style="margin:0 0 6px">Streamer Battles</h3>
      <ol class="gb-rules-list">
        <li>Two streamers go head to head on stage.</li>
        <li>The <strong>audience votes</strong>: one vote per viewer, and votes alone decide the winner.</li>
        <li>Support sent during a battle never changes the score.</li>
        <li>The winner wears the winner badge for 24 hours.</li>
      </ol>
      <p class="muted small">TEST MODE: demo only, no charges, votes count only on this device.</p>
      ${AS()?"":'<div class="row wrap" style="gap:8px;margin-top:10px"><a class="btn primary" href="#/profile" data-sb-signin>Sign in to vote</a></div>'}
    </div>`}function Fr(e){return e!=="live"&&e!=="room"?TS():`
    <div class="card pikk-gb-explainer" id="gbExplainer">
      <h3 style="margin:0 0 6px">Gift Battles happen inside Live &amp; Group Rooms</h3>
      <ol class="gb-rules-list">
        <li>A viewer sends a gift <strong>for all viewers</strong>.</li>
        <li>Everyone else sees a <strong>Challenge to Gift Battle</strong> tab for <strong>30 seconds</strong>.</li>
        <li>The <strong>first</strong> viewer to tap it starts a <strong>60-second</strong> battle: the original gifter vs the challenger.</li>
        ${e==="live"||e==="room"?"<li><strong>Winner Takes All</strong> (optional toggle, off by default): the winner receives all of the battle’s gift coins; off, each side keeps its own. TEST MODE demo coins only, no real money.</li>":""}
        <li>Both send gifts — whoever sends more total wins. The compact battle bar never blocks the video, chat or reactions.</li>
      </ol>
      <p class="muted small">Gifts are voluntary support — not wagers, no prizes. TEST MODE: demo gifts only, no charges; totals count only taps on this device. Roast Battles are separate (Roast Arena).</p>
      <div class="row wrap" style="gap:8px;margin-top:10px">
        <a class="btn primary" href="#/live?tab=channels">Open Live</a>
        <a class="chip pikk-chip" href="#/live?tab=rooms">Group Rooms</a>
        <a class="chip pikk-chip" href="#/roast-arena">Roast Arena (separate)</a>
      </div>
    </div>`}const PS=zn.find(e=>e.id==="general").names,Ur=[...PS,...zn.find(e=>e.id==="sports").names],Cc=zn.filter(e=>e.id!=="general"),IS=Object.freeze(["Video","Voice","Text"]),MS=Object.freeze([[2,"2 min"],[5,"5 min"],[15,"15 min"],[30,"30 min"],[60,"1 hour"],[120,"2 hours"]]),LS=Object.freeze(["🔥","❤️","😂","👏","💯"]),Ht=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function _S(){const e=Ur.map(t=>`<button type="button" class="chip pikk-chip pikk-golive-cat" role="radio" aria-checked="false" aria-pressed="false" data-golive-cat="${Ht(t)}">${Ht(t)}</button>`).join("");return`
      <fieldset class="field pikk-golive-cats" id="liveCategoryPick">
        <legend>Category <span class="muted">(pick exactly one · ${Ur.length} topics)</span></legend>
        <div class="row wrap" role="radiogroup" aria-label="Go Live category" style="gap:6px">${e}</div>
        <input type="hidden" id="liveCategory" value="" />
      </fieldset>
      <fieldset class="field pikk-golive-perms" id="livePermissions">
        <legend>Permissions</legend>
        <label>Who can chat <select id="livePermChat"><option value="everyone">Everyone</option><option value="followers">Followers</option><option value="subscribers">Subscribers</option><option value="off">Chat off</option></select></label>
        <label>Guest requests <select id="livePermGuests"><option value="approve">Request · host approves</option><option value="off">Off</option></select></label>
        <label class="row" style="gap:6px"><input type="checkbox" id="livePermGifts" checked /> Allow gifts &amp; donations (demo coins)</label>
        <label class="row" style="gap:6px"><input type="checkbox" id="livePermReplay" /> Save replay (Coming soon)</label>
      </fieldset>`}function DS(e){const t=e.querySelector("#liveCategory");e.querySelectorAll(".pikk-golive-cat").forEach(s=>s.addEventListener("click",()=>{e.querySelectorAll(".pikk-golive-cat").forEach(a=>{const i=a===s;a.classList.toggle("on",i),a.setAttribute("aria-pressed",String(i)),a.setAttribute("aria-checked",String(i))}),t&&(t.value=s.dataset.goliveCat)}))}function OS(e){var s,a,i,n,o;const t=((s=e.querySelector("#liveCategory"))==null?void 0:s.value)||"";return{category:Ur.includes(t)?t:"",permissions:{chat:((a=e.querySelector("#livePermChat"))==null?void 0:a.value)||"everyone",guests:((i=e.querySelector("#livePermGuests"))==null?void 0:i.value)||"approve",gifts:!!((n=e.querySelector("#livePermGifts"))!=null&&n.checked),replay:!!((o=e.querySelector("#livePermReplay"))!=null&&o.checked)}}}function qS({user:e,goalHtml:t=""}={}){const s=Cc.map(o=>`<optgroup label="${Ht(o.title)} (${o.names.length})">${o.names.map(r=>`<option value="${Ht(r)}">${Ht(r)}</option>`).join("")}</optgroup>`).join(""),a=IS.map((o,r)=>`<button type="button" class="chip pikk-chip pikk-room-mode${r?"":" on"}" aria-pressed="${r?"false":"true"}" data-room-mode="${o}">${o}</button>`).join(""),i=LS.map(o=>`<button type="button" class="chip pikk-chip pikk-room-react" data-react="${o}" aria-label="React ${o}">${o}</button>`).join(""),n=MS.map(([o,r])=>`<option value="${o}">${r}</option>`).join("");return`
    <div class="card live-disc-panel pikk-rooms" id="liveTabRooms" data-panel="rooms" data-test-mode>
      <div class="pikk-rooms-head"><h3 style="margin:0">Group Rooms</h3><span class="chip">TEST MODE</span></div>
      <p class="muted small">Pick a topic, then start a Video, Voice or Text session. Demo shell only — no camera or microphone is used and no real people join.</p>
      <div id="roomSetup">
        <label class="field">Topic (${Cc.reduce((o,r)=>o+r.names.length,0)} rooms)
          <select id="roomTopic"><option value="">Choose a topic…</option>${s}</select></label>
        <div class="row wrap" role="group" aria-label="Session type" style="gap:6px;margin:8px 0">${a}</div>
        <button type="button" class="btn primary" id="roomStart">${e?"Start session":"Start demo session"}</button>
      </div>
      <section class="pikk-room-shell" id="roomShell" hidden aria-label="Group room (demo)">
        <div class="pikk-room-bar">
          <strong id="roomTitle">Room</strong> <span class="chip" id="roomModeChip">Video</span> <span class="chip">TEST MODE</span>
          <label class="row" style="gap:4px;margin-left:auto">View as <select id="roomRole"><option value="host">Host</option><option value="member">Member</option></select></label>
        </div>
        <div class="pikk-room-voice" id="roomVoice" hidden aria-label="Voice seats (demo)">
          <div class="pikk-room-avatar"><span aria-hidden="true">●</span><small>You · 🎙️ mic off (demo)</small></div>
          <div class="pikk-room-avatar"><span aria-hidden="true">○</span><small>Open seat · 🔇 placeholder, not a real user</small></div>
        </div>
        <div class="pikk-room-stage" id="roomStage">
          <div class="pikk-room-seat" data-seat="you"><span aria-hidden="true">◉</span><small>You · camera &amp; mic off (demo)</small></div>
          <div class="pikk-room-seat" data-seat="guest"><span aria-hidden="true">?</span><small>Open seat · placeholder, not a real user</small></div>
        </div>
        <div class="pikk-room-pinned" id="roomPinned" hidden role="status"></div>
        ${zp("room")}
        <p class="pikk-room-activity muted small" id="roomActivity" aria-live="polite">Demo-only activity (this device): 1 participant (you) · 0 messages · 0 reactions · 0 hand raises</p>
        <div class="row wrap" style="gap:6px">${i}
          <button type="button" class="chip pikk-chip" id="roomRaiseHand" aria-pressed="false">✋ Raise hand / Request to speak</button></div>
        <div class="pikk-room-host" id="roomHostTools">
          <h4 style="margin:10px 0 6px">Host tools</h4>
          <ul class="list-plain" id="roomQueue"><li class="muted small">No speaker requests yet.</li></ul>
          <div class="row wrap" style="gap:6px">
            <button type="button" class="chip pikk-chip" id="roomOpenMics" aria-pressed="false">Open microphones</button>
            <button type="button" class="chip pikk-chip" data-host-act="cohost">Make co-host</button>
            <button type="button" class="chip pikk-chip" data-host-act="mute">Mute</button>
            <button type="button" class="chip pikk-chip" data-host-act="remove">Remove</button>
            <button type="button" class="chip pikk-chip" data-host-act="block">Block / Report</button>
          </div>
          <div class="pikk-room-pin-tools row wrap" style="gap:6px;margin-top:8px">
            <input id="roomPinText" maxlength="120" placeholder="Thank a supporter (pinned acknowledgement)" style="flex:1 1 180px" />
            <select id="roomPinMins" aria-label="Pin duration">${n}</select>
            <button type="button" class="chip pikk-chip" id="roomPinBtn">Pin thank-you</button>
          </div>
        </div>
        ${t}
        ${Vp("room")}
        <div class="pikk-room-chat"><ul class="list-plain" id="roomChat" aria-label="Room chat"></ul>
          <form id="roomChatForm" class="row" style="gap:6px"><input id="roomChatInput" maxlength="200" placeholder="Message the room" style="flex:1" aria-label="Chat message" /><button class="btn" type="submit">Send</button></form></div>
        <button type="button" class="btn ghost" id="roomLeave">Leave Room</button>
        <p class="muted small">Safety: be respectful; Block / Report ends contact immediately. Real rooms launch only with moderation and age checks.</p>
      </section>
    </div>`}function RS(e,{toast:t=()=>{},me:s=""}={}){const a=e.querySelector("#liveTabRooms");if(!a)return;const i=d=>a.querySelector(d),n={mode:"Video",msgs:0,reacts:0,hands:0,queue:[],open:!1,pinTimer:null},o=()=>{i("#roomActivity").textContent=`Demo-only activity (this device): 1 participant (you) · ${n.msgs} messages · ${n.reacts} reactions · ${n.hands} hand raises`},r=(d,u)=>{const m=document.createElement("li"),p=d==="You"?s||"You":d;d!=="System"&&Wn(na(),p)&&(m.className="pikk-gb-hl"),m.innerHTML=`<strong>${d==="System"?"System":Yn(p)}:</strong> ${Ht(u)}`,i("#roomChat").appendChild(m)},c=()=>{i("#roomQueue").innerHTML=n.queue.length?n.queue.map((d,u)=>`<li class="row" style="gap:6px">✋ ${Ht(d)} <button type="button" class="chip pikk-chip" data-approve="${u}">Approve speaker</button></li>`).join(""):'<li class="muted small">No speaker requests yet.</li>',a.querySelectorAll("[data-approve]").forEach(d=>d.addEventListener("click",()=>{const u=n.queue.splice(+d.dataset.approve,1)[0];r("System",`${u} approved to speak (demo)`),c()}))};a.querySelectorAll(".pikk-room-mode").forEach(d=>d.addEventListener("click",()=>{n.mode=d.dataset.roomMode,a.querySelectorAll(".pikk-room-mode").forEach(u=>{const m=u===d;u.classList.toggle("on",m),u.setAttribute("aria-pressed",String(m))})})),i("#roomStart").addEventListener("click",()=>{const d=i("#roomTopic").value;if(!d)return t("Pick a topic first");i("#roomTitle").textContent=d,i("#roomModeChip").textContent=n.mode+(n.mode==="Text"?" chat":" (demo · no camera/mic)"),i("#roomStage").hidden=n.mode!=="Video",i("#roomVoice").hidden=n.mode!=="Voice",i("#roomSetup").hidden=!0,i("#roomShell").hidden=!1,r("System",`${n.mode} session started in ${d} · TEST MODE`)}),i("#roomRole").addEventListener("change",d=>{i("#roomHostTools").hidden=d.target.value!=="host"}),i("#roomChatForm").addEventListener("submit",d=>{d.preventDefault();const u=i("#roomChatInput").value.trim();u&&(r("You",u),n.msgs++,i("#roomChatInput").value="",o())}),a.querySelectorAll(".pikk-room-react").forEach(d=>d.addEventListener("click",()=>{n.reacts++,o()})),i("#roomRaiseHand").addEventListener("click",d=>{const u=d.currentTarget.getAttribute("aria-pressed")!=="true";d.currentTarget.setAttribute("aria-pressed",String(u)),d.currentTarget.classList.toggle("on",u),u?(n.hands++,n.queue.push("You")):n.queue=n.queue.filter(m=>m!=="You"),c(),o()}),i("#roomOpenMics").addEventListener("click",d=>{n.open=!n.open,d.currentTarget.setAttribute("aria-pressed",String(n.open)),d.currentTarget.classList.toggle("on",n.open),r("System",`Open microphones ${n.open?"on":"off"} (demo)`)}),a.querySelectorAll("[data-host-act]").forEach(d=>d.addEventListener("click",()=>{const u=d.dataset.hostAct;r("System",{cohost:"Open seat made co-host",mute:"Open seat muted",remove:"Open seat removed",block:"Open seat blocked & reported to moderation"}[u]+" (demo · no real user)")})),i("#roomPinBtn").addEventListener("click",()=>{const d=i("#roomPinText").value.trim();if(!d)return t("Write a thank-you first");const u=+i("#roomPinMins").value,m=Date.now()+u*6e4,p=i("#roomPinned");clearInterval(n.pinTimer);const f=()=>{const v=m-Date.now();if(v<=0||!document.body.contains(p)){p.hidden=!0,clearInterval(n.pinTimer);return}p.hidden=!1,p.innerHTML=`📌 <strong>Pinned thank-you</strong> · ${Ht(d)} <small>(${Math.ceil(v/6e4)} min left · TEST MODE)</small>`};f(),n.pinTimer=setInterval(f,15e3)}),i("#roomLeave").addEventListener("click",()=>{clearInterval(n.pinTimer),i("#roomShell").hidden=!0,i("#roomSetup").hidden=!1,i("#roomChat").innerHTML="",Object.assign(n,{msgs:0,reacts:0,hands:0,queue:[]}),c(),o(),t("You left the room")})}function Wp(){const e=(xe().query||{}).tab;return e==="live"||e==="channels"?"channels":e==="following"||e==="categories"||e==="rooms"?e:"channels"}function Te(){var s;const e=Wp(),t=((s=xe().query)==null?void 0:s.category)||"";H(iS(e,t))}function Ne(e){return"$"+Number(e||0).toFixed(2)}function Ft(e){const t=Number(e)||0;return t>=1e3?(t/1e3).toFixed(t>=1e4?0:1).replace(/\.0$/,"")+"K":String(t)}function KS(e="live"){return`
    <nav class="live-cat-chips" aria-label="Live categories">
      ${[{id:"live",href:"#/live?tab=channels",label:"Live"},{id:"openmic",href:"#/openmic",label:"Open Mic / Talent Discovery (24/7)"},{id:"spotlight",href:"#/spotlight",label:"Spotlight (24/7)"},{id:"viral",href:"#/viral-live",label:"Viral Live · Preview"}].map(a=>{const i=a.id===e?" on":"",n=a.id===e?' aria-current="page"':"";return`<a class="live-cat-chip${i}" href="${a.href}"${n}>${l(a.label)}</a>`}).join("")}
    </nav>`}function NS(e="channels"){return`
    <nav class="live-disc-tabs" aria-label="Live discovery">
      ${[{id:"following",href:"#/live?tab=following",label:"Following"},{id:"clips",href:"#/shorts",label:"Clips"},{id:"channels",href:"#/live?tab=channels",label:"Channels"},{id:"categories",href:"#/live?tab=categories",label:"Categories"},{id:"rooms",href:"#/live?tab=rooms",label:"Group Rooms"}].map(a=>{const i=a.id===e?" on":"",n=a.id===e?' aria-current="page"':"";return`<a class="live-disc-tab${i}" href="${a.href}" data-tab="${a.id}"${n}>${l(a.label)}</a>`}).join("")}
    </nav>`}function Yp(e={}){const t=Rd(),s=t.chipLabel||"House · Music Video",a=t.embed?$t(t.embed,"rel=0"):"",i=e.title||"House catalog · while stages are quiet";return`
    <div class="card sp-house live-house-teaser" style="margin-top:12px">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:center">
        <div class="chip">${l(s)}</div>
        <span class="chip">TEST MODE</span>
      </div>
      <p class="muted" style="margin:8px 0 0;font-size:12px">${l(i)} · original YouTube · not a fake live act</p>
      ${a?`<div class="sp-house-embed hero-video" style="margin-top:10px">
               <iframe src="${l(a)}" title="${l(t.title)}" allowfullscreen loading="lazy"
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
             </div>`:""}
      <div class="sp-now-title" style="margin-top:10px">${l(t.title)}</div>
      <div class="muted" style="font-size:12px">${l(t.artist||"DatBoiSkeet")} · ${l(t.note||"")}</div>
      <div class="row wrap" style="gap:8px;margin-top:10px">
        <a class="btn ghost" href="#/spotlight">24/7 Spotlight</a>
        <a class="btn ghost" href="#/openmic">Open Mic</a>
        ${t.youtube?`<a class="btn ghost" href="${l(t.youtube)}" target="_blank" rel="noopener">YouTube</a>`:""}
      </div>
    </div>`}function BS(e){const t=e?Sr(e.id):[],s=new Set(t.map(o=>o.id)),a=ti().filter(o=>s.has(o.hostId)),i=t.length?t.slice(0,12).map(o=>`<a class="chip" href="#/profile/${encodeURIComponent(o.id)}">${l("@"+(o.username||o.id))}</a>`).join(""):'<span class="muted">Nobody followed yet · DEMO</span>';let n;if(!e)n=`
      <p class="muted">Sign in to see lives from accounts you follow.</p>
      <a class="btn primary" href="#/profile">Demo profile</a>
      <p class="chip" style="margin-top:10px">TEST MODE · Following is local demo graph</p>`;else if(!a.length)n=`
      <p class="muted" style="margin:0 0 8px">
        None of the people you follow are live right now (demo filter on seeded Hot lives).
      </p>
      <div class="row wrap" style="gap:6px;margin-bottom:10px">${i}</div>
      <a class="btn ghost" href="#/live?tab=channels">Browse Live channels</a>
      <p class="chip" style="margin-top:10px">TEST MODE · not a scrape</p>
      ${Yp({title:"Meanwhile — DatBoiSkeet house catalog on 24/7 stages"})}`;else{const o=a.map(r=>{var c;return`
        <article class="hot-live-card${r.house?" is-house":""}" data-live-id="${l(r.id)}">
          <div class="live-hoodie" aria-label="Live · ${l(Ft(r.viewers))} watching (example data)">
            <span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span>
            <span class="live-hoodie-viewers">${l(Ft(r.viewers))}</span><span class="chip pikk-example-tag" title="Example data · not real viewers">Example</span>
          </div>
          <div class="hot-live-body">
            <div class="hot-live-host"><a href="#/profile/${encodeURIComponent(r.hostId||r.hostName)}">@${l(r.hostName)}</a></div>
            <div class="hot-live-title">${l(r.title)}</div>
            <div class="hot-live-actions row wrap">
              ${((c=r.permissions)==null?void 0:c.gifts)===!1?"":tt(r.hostName,"live",r.id)}
            <button type="button" class="btn ghost hot-live-watch" data-id="${l(r.id)}" data-host="${l(r.hostName)}">Watch demo</button>
            </div>
          </div>
        </article>`}).join("");n=`
      <p class="muted" style="margin:0 0 8px;font-size:12px">Lives from accounts you follow · ${t.length} following · TEST MODE</p>
      <div class="row wrap" style="gap:6px;margin-bottom:10px">${i}</div>
      <div class="hot-lives-track">${o}</div>`}return`
    <div class="card live-disc-panel" id="liveTabFollowing" data-panel="following">
      <h3 style="margin:0 0 8px">Following</h3>
      ${n}
    </div>`}const jS=[["The Booth","Rappers, freestyles, hip-hop performances and song previews","🎙️"],["The Stage","Singers, bands, vocalists and instrumental performances","🎤"],["City Takeover","City-versus-city showcases, performances and local pride challenges","🌆"],["Producer Room","Beat showcases, producer collaborations and beat competitions","🎹"],["Ladies Lounge","Women-centered girl talk, beauty, fashion, relationships and community","💅"],["Girl Talk","Everyday conversations, friendships and women’s discussions","💬"],["Tea Time","Celebrity gossip, trending stories and entertainment drama","🫖"],["Who Did What?","Viral moments, celebrity controversies and debates","👀"],["Boss Ladies","Women entrepreneurs, business networking and financial growth","👑"],["Fashion & Fits","Fashion, outfits and personal style","👗"],["Ladies Only Live","Women-centered livestreams and hosted events","🎥"],["What's the Word?","Entertainment news, celebrity conversations, viral moments and trending discussions","🗣️"],["Women in Business","Women entrepreneurs, founders, business networking and mentorship","👩‍💼"],["The Man Cave","Men’s social conversations, sports and community","🤝"],["Men in Business","Men’s entrepreneurship, networking, mentorship and partnerships","👔"],["Girls' Night In","Women-centered social nights, games and discussions","🌙"],["Beauty Bar","Beauty, hair, makeup and skincare conversations","💄"],["Love & Standards","Dating, relationships and boundaries","💗"],["Women's Mental Wellness","Women-centered stress, confidence, emotional wellbeing and peer support","🧠"],["Dating From Her Side","Women-centered dating experiences, relationships and personal standards","💞"],["The Hustle Room: Women","Women-centered side hustles, extra income ideas and building businesses","📈"],["The Barbershop","Men-centered everyday debates, conversation and community","💈"],["Fellas' Night","Men-centered social events and games","🌃"],["Men's Corner","Men-centered life, relationships and personal development","🧢"],["Cars & Motors","Cars, motorcycles, customization and auto culture","🚘"],["Fitness & Brotherhood","Fitness, wellbeing and peer support","💪"],["Fatherhood","Parenting, family responsibilities and raising children","👨‍👧"],["Men's Mental Wellness","Men-centered stress, wellbeing and peer support","🧠"],["Dating From His Side","Men-centered dating experiences and relationship advice","💬"],["Sports Debate","Sports arguments, player comparisons and predictions","🏅"],["Gaming Brotherhood","Gaming, tournaments and player communities","🎮"],["Men's Style","Fashion, grooming, watches and fragrances","⌚"],["The Hustle Room","Careers, side businesses and professional growth","📈"],["Brotherhood & Mentorship","Intergenerational mentoring and peer support","🤝"],["Sports Central","All-sports discussion, fan talk and analysis","🏆"],["Basketball","Basketball discussion and fan streams","🏀"],["Football","American football discussion and fan streams","🏈"],["Soccer","Soccer discussion and fan streams","⚽"],["Baseball","Baseball discussion and fan streams","⚾"],["Hockey","Hockey discussion and fan streams","🏒"],["Tech Talk","AI, gadgets, apps and technology","💻"],["Startups & Innovation","Building businesses, technology and new ideas","🚀"],["World News","International events and global news discussions","🌍"],["Economy & Markets","Inflation, housing, jobs, interest rates and markets","📈"],["Let's Talk","Open conversations, questions and community discussion","🗣️"],["The Hangout","Conversations and social live streams","💬"],["Creator Spotlight","Featured creators and emerging talent","🌟"],["Game Room","Gameplay, tournaments and community games","🎮"],["Why Are You Single?","Coed conversations about single life, dating experiences and relationship challenges","❓"],["What Are You Looking For?","Coed conversations about dating intentions, values and ideal partners","💭"],["Single & Ready to Mingle","Opt-in coed social conversations and introductions for singles","💘"],["Looking for My Match","Opt-in dating live conversations","❤️"],["The Flirt Zone","Dating and connection conversations","💕"],["Speed Connections","Fast-paced introductions and connections","⏱️"],["Poly Connections","Consensual nonmonogamy discussions and connections","🔗"],["Couples Corner","Couples-versus-couples games, trivia, partner challenges, friendly competitions and rematches","💞"],["Date Night Live","Live dating conversations and activities","🌹"],["Love & Advice","Relationship conversations and advice","💌"],["Business Connect & Wealth Academy","Coed business networking and beginner education in entrepreneurship, credit, stocks, crypto, real estate and Roth IRAs","💼"],["City Connect","Meet people by city for friendship, dating, business networking and local conversations","📍"],["Conspiracy Room","Open discussion of theories and claims","🧩"],["Money Talk","Stocks, housing, crypto and financial discussions","💰"],["Just Chatting","Conversations, Q&A and hanging out","💬"],["Gaming","Gameplay, tournaments and community games","🎮"],["Music","Artists, DJs, producers and listening sessions","🎵"],["IRL","Everyday life, travel and outdoor streams","🌎"],["Sports","Sports talk and watch-along discussions","🏀"],["Creative","Art, design, production and making things","🎨"],["Podcasts & Talk Shows","Interviews, panels and conversations","🎙️"],["Food & Cooking","Recipes, kitchens and food reviews","🍳"],["Fitness","Training, wellness and movement","💪"],["Beauty & Fashion","Style, hair, makeup and fashion","✨"],["Business & Money Talk","Entrepreneurs, careers and money discussions","💼"],["Dating & Connections","Opt-in conversations and dating live rooms","❤️"],["Education","Tutorials, learning and study sessions","📚"],["News & Commentary","Current events and opinions","📰"],["Comedy & Entertainment","Comedy, variety and entertainment","🎭"],["Comedy & Roast Battles","1v1, open mic and tournaments","🎤"],["Tennis","Browse and host topic streams · TEST MODE","▣"],["Golf","Browse and host topic streams · TEST MODE","▣"],["Boxing & MMA","Browse and host topic streams · TEST MODE","▣"],["Motorsports","Browse and host topic streams · TEST MODE","▣"],["Track & Field","Browse and host topic streams · TEST MODE","▣"],["Volleyball","Browse and host topic streams · TEST MODE","▣"],["Wrestling","Browse and host topic streams · TEST MODE","▣"],["Documentaries","Browse and host topic streams · TEST MODE","▣"],["Reactions & Commentary","Browse and host topic streams · TEST MODE","▣"],["Watch Parties","Browse and host topic streams · TEST MODE","▣"],["Travel & Adventure","Browse and host topic streams · TEST MODE","▣"],["Science & Technology","Browse and host topic streams · TEST MODE","▣"],["Art & Design","Browse and host topic streams · TEST MODE","▣"],["Parenting & Family","Browse and host topic streams · TEST MODE","▣"],["Cars & Customs","Browse and host topic streams · TEST MODE","▣"],["Music Production","Browse and host topic streams · TEST MODE","▣"],["DIY & Tutorials","Browse and host topic streams · TEST MODE","▣"]];function FS(){return`
    <div class="card live-disc-panel" id="liveTabCategories" data-panel="categories">
      <div class="pikk-live-directory-hero">
        <span class="pikk-live-directory-kicker">PIKK LIVE · DISCOVER</span>
        <h3>Find your room.</h3>
        <p>Choose a community, explore a sport or find a conversation. Open a section to browse its topics.</p>
        <span class="pikk-live-directory-note">Discovery categories filter channels; a category is not a hosted room or a live stream. No active stream? You'll see an empty result.</span>
      </div>
      ${nS(jS,l)}
      <h3 style="margin:20px 0 8px">PIKK 24/7 Stages</h3>
      <div class="live-cat-cards">
        <a class="live-cat-card" href="#/openmic"><strong>Open Mic / Talent Discovery</strong><span class="chip">24/7 stage</span><p class="muted">Join the performance queue</p></a>
        <a class="live-cat-card" href="#/spotlight"><strong>Spotlight Live</strong><span class="chip">24/7 stage</span><p class="muted">Keep Going votes and creator performances</p></a>
        <a class="live-cat-card" href="#/shorts"><strong>Clips / Shorts</strong><span class="chip">Watch</span><p class="muted">Watch short videos</p></a>
        <a class="live-cat-card" href="#/viral-live"><strong>PIKK Viral Live</strong><span class="chip">Preview · not broadcasting</span><p class="muted">Explore the future 24/7 trending channel and original video sources</p></a>
      </div>
    </div>`}function US(e){return e!=null&&e.spikedAt?Date.now()-Number(e.spikedAt)<900*1e3:!1}function GS(e=""){const t=ti();return`
    <div class="card hot-lives-rail" id="hotLivesRail">
      <div class="row wrap" style="justify-content:space-between;align-items:baseline;gap:8px">
        <h3 style="margin:0">Hot lives · Top streamers</h3>
        <span class="chip">score · viewers + engagement</span>
      </div>
      <p class="muted" style="margin:6px 0 10px;font-size:12px">TEST MODE · seeded demo · not third-party scrape · house + community</p>
      <div class="hot-lives-track">
        ${(e?t.filter(i=>String(i.category||"").toLowerCase()===e.toLowerCase()):t).map(i=>{var o;const n=US(i);return`
      <article class="hot-live-card${n?" is-hot":""}${i.house?" is-house":""}" data-live-id="${l(i.id)}">
        <div class="live-hoodie" aria-label="Live · ${l(Ft(i.viewers))} watching (example data)">
          <span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span>
          <span class="live-hoodie-viewers" title="${l(Ft(i.viewers))} watching · example">${l(Ft(i.viewers))}</span><span class="chip pikk-example-tag" title="Example data · not real viewers">Example</span>
        </div>
        <div class="hot-live-body">
          <div class="hot-live-host"><a href="#/profile/${encodeURIComponent(i.hostId||i.hostName)}">@${l(i.hostName)}</a></div>
          <div class="hot-live-title">${l(i.title)}</div>
          <div class="hot-live-chips">
            <span class="chip">${l(Ft(i.viewers))} watching · Example</span>
            ${i.house?'<span class="chip chip-ok">House</span>':""}
            ${n?'<span class="chip live-chip"><span class="dot" aria-hidden="true"></span> HOT</span>':""}
          </div>
          <div class="hot-live-actions row wrap">
            ${((o=i.permissions)==null?void 0:o.gifts)===!1?"":tt(i.hostName,"live",i.id)}
            <button type="button" class="btn ghost hot-live-watch" data-id="${l(i.id)}" data-host="${l(i.hostName)}">Watch demo</button>
            <button type="button" class="btn hot-live-spike" data-id="${l(i.id)}">Simulate spike</button>
          </div>
        </div>
      </article>`}).join("")||'<p class="muted">No matching live channels in this category yet.</p>'}
      </div>
    </div>`}function VS(e){const t=String(e||"queued");return t==="playing"?'<span class="chip live-chip">Playing</span>':t==="played"?'<span class="chip chip-ok">Played</span>':t==="skipped"?'<span class="chip">Skipped</span>':'<span class="chip">Queued</span>'}function Pe(e){const t=Number(e)||0;return t>=1e3?(t/1e3).toFixed(t%1e3===0?0:1).replace(/\.0$/,"")+"K":String(t)}function HS(e,t){if(!e||e.endedAt)return"";const s=Qs(),a=vh(),i=bh(e.id).slice(0,12),n=a.map(d=>{const u=d.coins>=fh,m=s>=d.coins;return`
      <button type="button" class="lg-gift" data-slug="${l(d.slug)}" data-coins="${d.coins}" data-confirm="${u?"1":"0"}" title="${l(d.animation)}">
        <span class="lg-gift-emoji">${Yt(d.slug)}</span>
        <span class="lg-gift-name">${l(d.name)}</span>
        <span class="lg-gift-price">${l(Pe(d.coins))} · ${Ne(d.usd)}</span>
        ${m?'<span class="chip">Ready</span>':'<span class="chip">Need demo coins</span>'}
        ${u?'<span class="chip lg-confirm-chip">Confirm</span>':""}
      </button>`}).join(""),o=kn.map(d=>`<button type="button" class="btn ghost lg-buy" data-coins="${d.coins}">${l(Pe(d.coins))} · ${Ne(d.usd)}</button>`).join(""),r=i.length?i.map(d=>`<li class="lg-hist-row">
            <span class="lg-hist-emoji">${Yt(d.giftSlug)}</span>
            <span><strong>${l(d.giftName)}</strong> · @${l(d.fromUser)} · ${l(Pe(d.coins))} coins</span>
          </li>`).join(""):'<li class="muted" style="padding:6px 0">No gifts yet this Live.</li>';return`
    <div class="card live-gifts" id="liveGifts">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:baseline">
        <h3 style="margin:0">Gifts</h3>
        <span class="chip">TEST MODE · simulated gifts · no real payouts</span>
      </div>
      <p class="muted" style="margin:6px 0 12px;font-size:12px">
        PIKK prototype gift catalog · send during Live · expensive gifts (Money Gun+) ask to confirm ·
        viewers see names &amp; coins only
      </p>
      <div class="live-gift-overlay" id="liveGiftOverlay" aria-live="polite" aria-atomic="true"></div>
      ${t?`
      <div class="lg-tray" id="liveGiftTray" role="list" aria-label="Live gifts">
        ${n}
      </div>
      <div class="row wrap" style="gap:8px;margin-top:12px;align-items:center">
        <span class="chip">Coins ${l(Pe(s))} · TEST MODE</span>
        <a class="btn ghost" href="#/wallet" style="font-size:12px">Wallet</a>
      </div>
      <details class="lg-buy-details" style="margin-top:10px">
        <summary class="muted" style="cursor:pointer;font-size:13px">Add demo coins · no payment</summary>
        <div class="row wrap lg-buy-row" style="gap:6px;margin-top:8px">${o}</div>
        <p class="muted" style="margin:8px 0 0;font-size:12px">Demo coin values only. No charge, cash value, or withdrawal.</p>
      </details>`:`
      <div class="card" style="margin-top:8px;padding:12px">
        <p class="muted" style="margin:0">Create a local demo profile to try gifts during this Live. No real account required.</p>
        <a class="btn primary" href="#/profile" style="margin-top:8px">Sign in</a>
      </div>`}
      <h4 style="margin:14px 0 8px;font-size:13px">Recent gifts</h4>
      <ul class="list-plain lg-hist" id="lgHist">${r}</ul>
    </div>`}function zS(e,t){var c;if(!e||e.endedAt)return"";const s=!!(t&&e.hostId===t.id),a=Number(((c=D().wallet)==null?void 0:c.balance)||0),i=io(e.id),n=kd.map(d=>{const u=d.save>0?`<span class="chip chip-ok lsr-save">Save $${d.save}</span>`:"";return`
      <button type="button" class="lsr-pack" data-pack="${d.pack}" data-price="${d.price}" aria-pressed="false">
        <strong>${l(d.label)}</strong>
        <span class="lsr-pack-price">${Ne(d.price)}</span>
        ${u}
      </button>`}).join(""),o=i.length?i.map(d=>{const u=s?`<div class="row wrap lsr-host-acts" style="gap:6px">
                 ${d.status==="queued"||d.status==="playing"?`<button type="button" class="btn primary lsr-play" data-rid="${l(d.requestId)}" data-si="${d.songIndex}">${d.status==="playing"?"Mark played":"Play"}</button>
                        <button type="button" class="btn ghost lsr-skip" data-rid="${l(d.requestId)}" data-si="${d.songIndex}">Skip</button>`:""}
               </div>`:"";return`
          <li class="lsr-queue-row" data-status="${l(d.status)}">
            <div class="lsr-queue-main">
              <strong>${l(d.title)}</strong>
              <span class="muted" style="font-size:12px">@${l(d.username)} · ${l(String(d.pack))}‑pack</span>
            </div>
            ${VS(d.status)}
            ${u}
          </li>`}).join(""):'<li class="muted" style="padding:8px 0">No song requests yet · fans can buy a pack below.</li>',r=t?`
      <div class="lsr-form" id="lsrForm">
        <p class="muted" style="margin:0 0 8px;font-size:12px">Pick a pack, enter song title(s), then pay from demo Wallet · <span class="chip">TEST MODE</span></p>
        <div class="lsr-packs" id="lsrPacks" role="group" aria-label="Song request packs">
          ${n}
        </div>
        <div id="lsrTitleFields" class="lsr-titles"></div>
        <div class="row wrap" style="gap:8px;margin-top:10px;align-items:center">
          <button type="button" class="btn primary" id="lsrSubmit">Request songs · pay</button>
          <button type="button" class="btn ghost" id="lsrSeedWallet">+ $50 demo credit</button>
          <span class="chip">Wallet ${Ne(a)}</span>
        </div>
        <p class="muted" style="margin:8px 0 0;font-size:12px">3‑song pack is <strong>$45</strong> · promoted as <strong>Save $5</strong> (not $50). Demo charge only.</p>
      </div>`:`
      <div class="card" style="margin-top:10px;padding:12px">
        <p class="muted" style="margin:0">Sign in to request songs during this Live.</p>
        <a class="btn primary" href="#/profile" style="margin-top:8px">Sign in</a>
      </div>`;return`
    <div class="card live-song-requests" id="liveSongRequests">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:baseline">
        <h3 style="margin:0">Song requests</h3>
        <span class="chip">TEST MODE · demo wallet</span>
      </div>
      <p class="muted" style="margin:6px 0 12px;font-size:12px">
        Fans pay for song requests on anyone’s live · host Play / Skip ·
        ${s?"<strong>You are the host</strong>":"viewer queue is read-only for Play/Skip"}
      </p>
      <h4 style="margin:0 0 8px;font-size:13px">Queue</h4>
      <ul class="list-plain lsr-queue" id="lsrQueue">${o}</ul>
      <h4 style="margin:14px 0 8px;font-size:13px">Request a pack</h4>
      ${r}
    </div>`}function WS(e){var o,r;const t=e.endedAt?Math.max(0,Math.floor((e.endedAt-e.startedAt)/1e3)):Math.max(0,Math.floor((Date.now()-e.startedAt)/1e3)),s=String(Math.floor(t/60)).padStart(2,"0"),a=String(t%60).padStart(2,"0"),i=e.endedAt?`<div class="live-stage-meta"><span class="chip">Ended · ${z(e.endedAt)}</span></div>`:`<div class="live-hoodie live-hoodie--stage" aria-label="Live demo · no real viewers">
          <span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span>
          <span class="live-hoodie-viewers" id="liveViewers" title="TEST MODE demo stream">Demo · no real viewers</span>
        </div>
        <div class="live-stage-meta">
          <span class="chip">${s}:${a}</span>
        </div>`,n=(e.chat||[]).slice(-40).map(c=>`
      <div class="live-chat-row ${c.support?"support":""}${Wn(na(),c.username)?" pikk-gb-hl":""}">
        <strong>${Yn(c.username)}</strong>
        <span>${l(c.text)}</span>
      </div>`).join("");return`
    <div class="card live-stage">
      <div class="live-stage-frame" role="img" aria-label="Fake stream stage · TEST MODE">
        <div class="live-stage-brand">
          <img src="/brand/pikk-logo-official.png" alt="PIKK" />
          <div>
            <div class="live-stage-title">${l(e.title)}</div>
            <div class="muted" style="font-size:12px"><a href="#/profile/${encodeURIComponent(e.hostId||e.hostName)}">@${l(e.hostName)}</a> ${((o=e.permissions)==null?void 0:o.gifts)===!1?"":tt(e.hostName,"live",e.id)}</div>
          </div>
        </div>
        ${i}
        <p class="live-stage-note">TEST MODE · no camera / no real stream · branding + chat demo only</p>
      </div>

      <div class="row wrap live-earn" style="margin-top:10px">
        <span class="chip">Tips ${Ne(e.tipsTotal)}</span>
        <span class="chip">Gifts ${Ne(e.giftsTotal||0)}</span>
        <span class="chip">Song reqs (see queue)</span>
        <span class="chip">Coins ${Pe(Qs())}</span>
        <span class="chip">Wallet ${Ne(((r=D().wallet)==null?void 0:r.balance)||0)}</span>
      </div>

      ${e.endedAt?`<p class="muted" style="margin:10px 0 0">Stream ended. Start another below.</p>
             <button class="btn primary" id="liveRestart">New go-live</button>`:`<div class="row wrap" style="margin-top:10px;gap:8px">
               <button class="btn" id="liveTip" data-kind="tip" data-amt="1">Tip $1 · demo</button>
               <button class="btn ghost" id="liveFocusGifts">Gifts tray</button>
               <button class="btn ghost danger" id="liveEnd">End stream</button>
             </div>
             ${zp("live")}`}
    </div>

    <div class="card live-chat-card">
      <h3>Live chat</h3>
      ${Vp("live")}
      <div class="live-chat" id="liveChat">${n||'<p class="muted">No messages yet.</p>'}</div>
      ${e.endedAt?"":`<div class="row" style="gap:8px;margin-top:10px">
               <input id="liveChatInput" placeholder="Say something…" maxlength="280" style="flex:1" />
               <button class="btn primary" id="liveChatSend">Send</button>
             </div>`}
    </div>
  `}function YS(e){const t=Number(e==null?void 0:e.targetAmount)||0;return t<=0?0:Math.min(100,Math.round((Number(e.raised)||0)/t*100))}function JS(e){const t=Math.max(0,Number(e)-Date.now());if(t<=0)return"Ended · 24h window over";const s=Math.floor(t/36e5),a=Math.floor(t%36e5/6e4);return s>=1?`Resets in ${s}h ${a}m`:`Resets in ${a}m`}function Ac(e,t){if(!e||e.endedAt)return"";const s=e.hostId,a=Sh(s),i=!!(t&&s&&t.id===s),n=Qs();if(!a)return i?`
    <div class="card live-daily-goal" id="liveDailyGoal">
      <h3 style="margin:0 0 6px">Set today's Live goal</h3>
      <p class="muted" style="margin:0 0 10px;font-size:12px">Name + amount · 24h window · viewers can donate with coins · TEST MODE</p>
      <div class="field"><label for="liveGoalName">Goal name</label>
        <input id="liveGoalName" maxlength="80" placeholder="e.g. New merch drop fund" /></div>
      <div class="field"><label for="liveGoalAmt">Goal amount ($)</label>
        <input id="liveGoalAmt" type="number" min="1" step="1" placeholder="50" /></div>
      <button type="button" class="btn primary" id="liveGoalSave">Start 24h goal</button>
      <p class="chip" style="margin-top:10px">TEST MODE · demo coins only</p>
    </div>`:`
      <div class="card live-daily-goal" id="liveDailyGoal">
        <h3 style="margin:0 0 6px">Host daily goal</h3>
        <p class="muted" style="margin:0;font-size:12px">No goal set for this Live yet · TEST MODE</p>
      </div>`;const o=YS(a),r=!!(a.completedAt||o>=100),c=o>=100?"Complete":o>=70?"Close":o>=30?"On the way":"Far",d=[50,100,250].map(m=>`<button type="button" class="btn ghost live-goal-donate" data-goal-id="${l(a.id)}" data-coins="${m}" title="≈ $${(m/50).toFixed(0)}">Donate ${m} coins · ≈ ${(m/50).toFixed(2)}</button>`).join(""),u=i?`<details class="live-goal-edit" style="margin-top:10px">
        <summary class="muted" style="cursor:pointer;font-size:12px">Edit goal (new 24h window)</summary>
        <div class="field" style="margin-top:8px"><label for="liveGoalName">Goal name</label>
          <input id="liveGoalName" maxlength="80" value="${l(a.name)}" /></div>
        <div class="field"><label for="liveGoalAmt">Goal amount ($)</label>
          <input id="liveGoalAmt" type="number" min="1" step="1" value="${l(String(a.targetAmount))}" /></div>
        <button type="button" class="btn" id="liveGoalSave">Save · reset 24h</button>
      </details>`:"";return`
    <div class="card live-daily-goal" id="liveDailyGoal">
      <div class="live-goal-head">
        <h3 style="margin:0">Daily goal · ${l(a.name)}</h3>
        <span class="chip${r?" chip-ok":""}">${r?"Goal met":l(c)}</span>
      </div>
      <p class="muted" style="margin:4px 0 8px;font-size:12px">${l(JS(a.endsAt))} · @${l(a.hostName||e.hostName)} · TEST MODE</p>
      <div class="live-goal-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${o}" aria-label="Goal progress">
        <div class="live-goal-fill" style="width:${o}%"></div>
      </div>
      <p class="live-goal-amounts" style="margin:8px 0 10px">
        <strong>${Pe(Math.round(Number(a.raised||0)*50))} coins</strong> / ${Pe(Math.round(Number(a.targetAmount||0)*50))} coins
        <span class="muted"> · ${o}%</span>
        <span class="chip" style="margin-left:8px">Coins ${l(Pe(n))}</span>
      </p>
      <div class="field live-goal-message-field" style="margin:10px 0 8px">
        <label for="liveGoalSupportMessage">Message to the creator (optional)</label>
        <input id="liveGoalSupportMessage" maxlength="180" placeholder="Show some love with your donation" autocomplete="off" aria-describedby="liveGoalSupportMessageHint liveGoalSupportMessageCount" />
        <div class="live-goal-message-meta">
          <p class="muted" id="liveGoalSupportMessageHint">Saved with your demo coin transaction on this device only. Not delivered to a real streamer.</p>
          <output id="liveGoalSupportMessageCount" for="liveGoalSupportMessage" aria-live="off">0 / 180</output>
        </div>
      </div>
      <div class="row wrap live-goal-donate-row" style="gap:8px">
        ${d}
      </div>
      <form class="live-goal-custom-form" data-goal-id="${l(a.id)}" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:end">
        <label style="flex:1;min-width:125px">Custom coins<input type="number" class="live-goal-custom-coins" inputmode="numeric" min="1" max="1000000" step="1" required placeholder="Enter coins" style="width:100%" /></label>
        <output class="live-goal-usd" aria-live="polite">USD estimate: $0.00</output><button class="btn primary" type="submit">Donate custom</button>
      </form>
      <p class="muted" style="margin:8px 0 0;font-size:11px">50 / 100 / 250 coins ≈ $1 / $2 / $5 · 100 coins = $2 · TEST MODE</p>
      ${u}
    </div>`}const Jp="#/test-rooms?category="+encodeURIComponent(Bp);function QS(){return`<section class="card" aria-labelledby="external-live-heading">
    <h3 id="external-live-heading">Go live free with an external platform</h3>
    <p>Start your broadcast on YouTube Live, Kick, Twitch, Facebook Live, TikTok LIVE, or X, then share the public link in PIKK. Viewers watch on the provider.</p>
    <form id="external-live-form">
      <div class="field"><label for="external-live-title">Broadcast title</label><input id="external-live-title" name="title" maxlength="100" required></div>
      <div class="field"><label for="external-live-url">Public broadcast link</label><input id="external-live-url" name="url" type="url" required maxlength="500"></div>
      <button class="btn primary" type="submit">Share broadcast link</button>
      <p data-external-live-status role="status"></p>
    </form>
    <a class="btn ghost" href="${Jp}">Browse shared broadcasts</a>
  </section>`}function XS(e){const t=e.querySelector("#external-live-form");if(!t)return;const s=t.querySelector("[data-external-live-status]"),a=t.querySelector("button");t.addEventListener("submit",async i=>{if(i.preventDefault(),a.disabled)return;const n=eS(t.elements.url.value),o=t.elements.title.value.trim();if(!n||!o){s.textContent="Enter a title and a public broadcast link from a supported provider.";return}a.disabled=!0,s.textContent="Sharing…";try{const r=await te("/test-rooms/posts",{method:"POST",body:{category:Bp,kind:"video",title:o,url:n}});t.isConnected&&H(r.broadcast_room&&r.id?"#/test-rooms?broadcast="+encodeURIComponent(r.id):Jp)}catch(r){s.textContent=r.code==="email_unverified"?"Verify your PIKK email before sharing a broadcast.":r.message}finally{a.disabled=!1}})}function ZS(e){return e?`
    <div class="card" id="live-go">
      <h3>Go live · TEST MODE</h3>
      ${QS()}
      <p class="muted">Try the broadcast controls, chat, and gifts on this device. Use shared rooms to test with another account.</p>
      <a class="btn ghost" href="#/test-rooms">Open shared rooms &amp; topics</a>
      <div class="field"><label for="liveTitle">Stream title</label>
        <input id="liveTitle" maxlength="80" placeholder="e.g. Listening session · Long Story Short" value="PIKK Live · ${l(e.username)}" />
      </div>
      ${_S()}
      <div class="field"><label for="liveGoalNameGo">Today's goal name <span class="muted">(optional)</span></label>
        <input id="liveGoalNameGo" maxlength="80" placeholder="e.g. Studio session fund" />
      </div>
      <div class="field"><label for="liveGoalAmtGo">Goal amount ($) <span class="muted">(optional)</span></label>
        <input id="liveGoalAmtGo" type="number" min="1" step="1" placeholder="50" />
      </div>
      <button class="btn primary block" id="liveStart">Start broadcast simulation</button>
      <p class="chip" style="margin-top:10px">No real media · tips/song reqs use demo wallet · gifts use demo coins · optional 24h goal</p>
    </div>`:`
      <div class="card" id="live-go">
        <h3>Go live</h3>
        <p class="muted">Sign in to share an external broadcast, open shared rooms, or try the broadcast simulator.</p>
        <a class="btn primary" href="#/profile">Sign in</a>
        <p class="chip" style="margin-top:10px">TEST MODE</p>
      </div>`}function e0(e){return e.length?`
    <div class="card">
      <h3>Recent streams (this device)</h3>
      <ul class="list-plain">
        ${e.slice(0,8).map(t=>`<li>
              <span><strong>${l(t.title)}</strong><br/><span class="muted" style="font-size:12px">@${l(t.hostName)} · ${z(t.endedAt||t.startedAt)} · tips ${Ne(t.tipsTotal)}</span></span>
              <span class="chip">${t.endedAt?"Ended":"Live"}</span>
            </li>`).join("")}
      </ul>
    </div>`:""}function t0(e){if(!e||e.endedAt)return"";const t=yh(10),s=t.length?t.map((r,c)=>{const d=Yt(r.lastSlug||"rose",{className:"gift-sticker gift-sticker--xs"});return`<div class="live-obar-cell" title="${l(r.username)} · ${Ne(r.usd)} today">
            <span class="live-obar-rank">${c+1}</span>
            ${d}
            <span class="live-obar-name">${l(r.username)}</span>
          </div>`}).join(""):'<div class="live-obar-empty muted">No gifters yet today</div>',a=So(10),i=a.length?a.map((r,c)=>{const d=Yt("battle-win",{className:"gift-sticker gift-sticker--xs"});return`<div class="live-obar-cell" title="${l(r.username)} · rest of day">
            <span class="live-obar-rank">${c+1}</span>
            ${d}
            <span class="live-obar-name">${l(r.username)}</span>
          </div>`}).join(""):'<div class="live-obar-empty muted">No winners yet today</div>',n=io(e.id).find(r=>r.status==="playing");let o="";if(n){const r=n.title||"Song";o=`
      <div class="live-obar live-obar-spotlight" id="liveRequestSpotlight" role="status" aria-live="polite">
        <span class="live-obar-label">Request Spotlight</span>
        <span class="live-obar-spotlight-name">@${l(n.username||"fan")}</span>
        <span class="muted live-obar-spotlight-song">${l(r)}</span>
        <span class="chip">TEST MODE</span>
      </div>`}return`
    <div class="live-overlay-bars" id="liveOverlayBars" aria-label="Live overlay bars">
      <div class="live-obar live-obar-gifters" id="liveTopGifters">
        <span class="live-obar-label">Top Gifters</span>
        <div class="live-obar-track">${s}</div>
        <span class="chip live-obar-chip">Day · TEST MODE</span>
      </div>
      <div class="live-obar live-obar-gb" id="liveGbWinnersBar">
        <span class="live-obar-label">Gift Battle</span>
        <div class="live-obar-track">${i}</div>
        <span class="chip live-obar-chip">1–10 · day</span>
      </div>
      ${o}
    </div>`}function s0(e){const t=Md();if(!t)return"";const s=Yt(t.giftSlug||"rose",{className:"gift-sticker"}),i=e&&e.id===t.fromUserId?`<p class="muted" style="margin:8px 0 0;font-size:12px">You triggered this · others can Challenge you · TEST MODE</p>
       <button type="button" class="btn ghost" id="liveGbPopDismiss">Dismiss</button>`:`<div class="row wrap" style="gap:8px;margin-top:10px">
         <button type="button" class="btn primary" id="liveGbPopChallenge">Challenge @${l(t.fromUser)}</button>
         <button type="button" class="btn ghost" id="liveGbPopDismiss">Dismiss</button>
       </div>`;return`
    <div class="live-gb-pop" id="liveGbChallengePop" role="dialog" aria-label="Gift Battle challenge">
      <div class="live-gb-pop-card">
        <div class="row wrap" style="gap:10px;align-items:center">
          ${s}
          <div>
            <div class="chip">Gift Battle</div>
            <h3 style="margin:4px 0">@${l(t.fromUser)} sent ${l(t.giftName)}</h3>
            <p class="muted" style="margin:0;font-size:12px">${l(String(t.coins))} demo coins · no real payment · Challenge this gifter · 60s battle</p>
          </div>
        </div>
        ${i}
        <p class="chip" style="margin-top:8px">TEST MODE · broadcast demo · invitations respect prefs</p>
      </div>
    </div>`}function a0(e){var i,n,o,r,c,d,u,m;wo();const t=Bs();if(!t||!e)return"";if(t.status==="active"||t.status==="ended"){const p=Math.max(0,Number(t.scoreA)||0),f=Math.max(0,Number(t.scoreB)||0),v=p+f,b=t.status==="active"?Math.max(0,Math.ceil((Number(t.endsAt)-Date.now())/1e3)):0,y=t.winnerName?"@"+l(t.winnerName):"Tie";return`
      <section class="card live-battle-scoreboard" aria-label="Live Gift Battle scoreboard">
        <div class="row wrap" style="justify-content:space-between;align-items:center">
          <strong>⚔️ PIKK Live Battle</strong>
          <span class="chip" id="liveBattleTimer" data-ends-at="${Number(t.endsAt)||0}">${t.status==="active"?b+"s left":"Finished"}</span>
        </div>
        <div class="row" style="justify-content:space-between;gap:12px;margin:12px 0">
          <div><strong>@${l(((i=t.challenger)==null?void 0:i.name)||"Challenger")}</strong><div>${Ft(p)} demo points</div></div>
          <strong>VS</strong>
          <div style="text-align:right"><strong>@${l(((n=t.opponent)==null?void 0:n.name)||"Opponent")}</strong><div>${Ft(f)} demo points</div></div>
        </div>
        <div class="live-battle-score-track" role="progressbar" aria-label="Challenger share of battle points" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v?Math.round(p/v*100):50}" style="height:10px;background:var(--blue);border-radius:10px;overflow:hidden">
          <div style="width:${v?Math.round(p/v*100):50}%;height:100%;background:var(--acc)"></div>
        </div>
        ${t.status==="ended"?`<p class="live-battle-winner" style="font-weight:800;margin-top:10px">🏆 ${y} · Battle complete</p>`:'<p class="muted" style="margin-top:10px">Scores update with demo gifts · no real money</p>'}
        <a href="#/giftbattles" class="btn ghost" style="margin-top:8px">Battle details</a>
      </section>`}if(t.status!=="pending")return"";const s=((o=t.opponent)==null?void 0:o.id)===e.id,a=((r=t.challenger)==null?void 0:r.id)===e.id;return!s&&!a?`
      <div class="card live-gb-pending-note">
        <span class="chip">Pending battle</span>
        <span class="muted" style="margin-left:8px;font-size:12px">${l((c=t.challenger)==null?void 0:c.name)} vs ${l((d=t.opponent)==null?void 0:d.name)} · waiting</span>
      </div>`:s?`
      <div class="card live-gb-pending" id="liveGbPending">
        <strong>@${l((u=t.challenger)==null?void 0:u.name)}</strong> challenged you to a Gift Battle
        <div class="row wrap" style="gap:8px;margin-top:8px">
          <button type="button" class="btn primary" id="liveGbAccept">Accept · 60s</button>
          <button type="button" class="btn ghost" id="liveGbDecline">Decline</button>
        </div>
        <p class="chip" style="margin-top:8px">TEST MODE · recognition only</p>
      </div>`:`
    <div class="card live-gb-pending-note">
      <span class="chip">Waiting</span>
      <span class="muted" style="margin-left:8px;font-size:12px">Challenge sent to @${l((m=t.opponent)==null?void 0:m.name)}</span>
      <a class="btn ghost" href="#/giftbattles" style="margin-left:8px">Open Gift Battles</a>
    </div>`}function i0(){const e=So(10);return e.length?`
    <div class="card live-gb-day" id="liveGbDayWinners">
      <h3 style="margin:0 0 6px">Gift Battle winners today</h3>
      <p class="muted" style="margin:0 0 8px;font-size:12px">Up to 10 · until end of day · TEST MODE</p>
      <ul class="live-gb-day-list">${e.map((s,a)=>`<li class="live-gb-day-row"><span class="live-gb-day-sticker">${Yt("battle-win",{className:"gift-sticker gift-sticker--xs"})}</span><span class="chip">#${a+1}</span><strong>${l(s.username)}</strong></li>`).join("")}</ul>
    </div>`:""}function n0(){var u;const{user:e,live:t}=D(),s=ch(),a=t&&!t.endedAt,i=!!t,n=Wp(),o=((u=xe().query)==null?void 0:u.category)||"";let c=`
    <div class="live-disc-panel" data-panel="channels">
      ${o?`<div class="card"><strong>Category: ${l(o)}</strong> <a class="btn ghost" href="#/live?tab=categories">All categories</a> <a class="btn ghost" href="#/live?tab=channels">All channels</a><p class="muted small">Only channels tagged with this category are shown below.</p></div>`:""}
      ${Ws(o)}
      ${GS(o)}
      ${o?"":i0()}
      ${a?"":ZS(e)}
      ${a?"":Yp({title:"No active Live on this device — house catalog on Spotlight / Open Mic"})}
      ${e0(s)}
      <div class="card">
        <p class="muted" style="margin:0 0 8px">More Live tools</p>
        <div class="row wrap">
          <a class="btn ghost" href="#/connect#connect-multistream">Multi-platform go-live</a>
          <a class="btn ghost" href="#/multiguest">Multi-Guest</a>
          <a class="btn ghost" href="#/shorts">Shorts / Clips</a>
        </div>
        <p class="muted" style="margin:8px 0 0;font-size:12px">Open Mic + Spotlight are 24/7 categories (chips above). Clips live under Watch → Shorts / Clips. Gifts + song requests run during an active Live. Gift Battles is not promoted from this page.</p>
      </div>
    </div>`;n==="following"?c=BS(e):n==="categories"?c=FS():n==="rooms"&&(c=qS({user:e,goalHtml:e&&!a?Ac({hostId:e.id,hostName:e.username},e):e?'<p class="muted small">Your Live daily goal is shown above while you are live (TEST MODE).</p>':'<p class="muted small">Sign in to set a room donation goal (reuses the Live daily goal · TEST MODE).</p>'}));const d=`
    ${NS(n)}
    ${KS("live")}
    ${a?t0(t):""}
    ${a?s0(e):""}
    ${a?a0(e):""}
    ${i?WS(t):""}
    ${a?Ac(t,e):""}
    ${a?HS(t,e):""}
    ${a?zS(t,e):""}
    ${c}
  `;return L("PIKK Live",d,{lead:"Following · Clips · Channels · Categories → Shorts · Request Spotlight · TEST MODE.",badge:a?"LIVE":void 0})}const Gr=[];let mr=!1;function r0(e,t){Gr.push(t),Qp(e)}function Qp(e){if(mr)return;const t=e.querySelector("#liveGiftOverlay");if(!t){Gr.length=0;return}const s=Gr.shift();if(!s)return;mr=!0;const i=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?900:s.tier==="cinematic"?4200:s.tier==="premium"?2800:1600;t.innerHTML=`
    <div class="lg-overlay-card lg-tier-${l(s.tier||"small")}" data-slug="${l(s.slug)}">
      <div class="lg-overlay-sticker">${Yt(s.slug)}</div>
      <div class="lg-overlay-copy">
        <strong>${l(s.name)}</strong>
        <span>@${l(s.fromUser)} · ${l(Pe(s.coins))} coins</span>
        <span class="muted lg-overlay-brief">${l(s.animation||"")}</span>
      </div>
    </div>`,t.classList.add("is-on"),window.setTimeout(()=>{t.classList.remove("is-on"),t.innerHTML="",mr=!1,Qp(e)},i)}function o0(e){e.querySelectorAll(".lg-buy").forEach(t=>{t.addEventListener("click",()=>{const s=wd(Number(t.dataset.coins));if((s==null?void 0:s.error)==="bad_package")return g("Unknown coin pack");if(s!=null&&s.error)return g(String(s.error));g(`+${Pe(s.pack.coins)} coins · ${Ne(s.pack.usd)} · TEST MODE`),Te()})}),e.querySelectorAll(".lg-gift").forEach(t=>{t.addEventListener("click",()=>{var r,c,d;const s=t.dataset.slug,a=t.dataset.confirm==="1",i=ro.find(u=>u.slug===s);if(!i)return g("Gift not found");if(a&&!window.confirm(`Send ${i.name} for ${Pe(i.coins)} coins (${Ne(i.usd)})?
TEST MODE · demo coins only`))return;const n=(r=D().live)==null?void 0:r.id,o=kh({liveId:n,slug:s});if((o==null?void 0:o.error)==="signin")return g("Sign in first");if((o==null?void 0:o.error)==="offline")return g("Not live");if((o==null?void 0:o.error)==="insufficient")return g(`Need ${Pe(o.need)} coins — buy a pack below · TEST MODE`);if((o==null?void 0:o.error)==="bad_gift")return g("Unknown gift");if(o!=null&&o.error)return g(String(o.error));r0(e,{slug:i.slug,name:i.name,coins:i.coins,tier:i.tier,animation:i.animation,fromUser:((c=o.entry)==null?void 0:c.fromUser)||((d=D().user)==null?void 0:d.username)||"you"}),g(`Sent ${i.name} · ${Pe(i.coins)} coins · TEST MODE`),window.setTimeout(()=>Te(),200)})})}function l0(e){var o,r;const t=e.querySelector("#lsrPacks"),s=e.querySelector("#lsrTitleFields");if(!t||!s)return;let a=1;const i=()=>{const d=Array.from({length:a},(u,m)=>`<div class="field"><label>Song ${m+1}</label>
        <input class="lsr-title-input" data-i="${m}" maxlength="80" placeholder="Song title…" /></div>`).join("");s.innerHTML=d},n=c=>{a=Number(c)||1,t.querySelectorAll(".lsr-pack").forEach(d=>{const u=Number(d.dataset.pack)===a;d.classList.toggle("on",u),d.setAttribute("aria-pressed",u?"true":"false")}),i()};t.querySelectorAll(".lsr-pack").forEach(c=>{c.addEventListener("click",()=>n(c.dataset.pack))}),n(1),(o=e.querySelector("#lsrSeedWallet"))==null||o.addEventListener("click",()=>{Er(50,"Song request demo credit · TEST MODE"),g("+$50 wallet demo · TEST MODE"),Te()}),(r=e.querySelector("#lsrSubmit"))==null||r.addEventListener("click",()=>{const c=Array.from(e.querySelectorAll(".lsr-title-input")).map(u=>u.value),d=uh({pack:a,titles:c});if((d==null?void 0:d.error)==="signin")return g("Sign in first");if((d==null?void 0:d.error)==="offline")return g("Not live");if((d==null?void 0:d.error)==="bad_pack")return g("Pick a pack");if((d==null?void 0:d.error)==="title_count")return g(`Enter ${d.need} song title${d.need>1?"s":""}`);if((d==null?void 0:d.error)==="insufficient")return g(`Need ${Ne(d.need)} — tap + $50 demo credit · TEST MODE`);if(d!=null&&d.error)return g(String(d.error));g(`Song request submitted · ${Ne(d.entry.price)} · TEST MODE`),Te()}),e.querySelectorAll(".lsr-play").forEach(c=>{c.addEventListener("click",()=>{var v;const d=c.dataset.rid,u=Number(c.dataset.si),p=io((v=D().live)==null?void 0:v.id).find(b=>b.requestId===d&&b.songIndex===u);let f;if((p==null?void 0:p.status)==="playing"){if(f=hh(d,u),(f==null?void 0:f.error)==="host_only")return g("Host only");if(f!=null&&f.error)return g(String(f.error));g("Marked played · TEST MODE")}else{if(f=ph(d,u),(f==null?void 0:f.error)==="host_only")return g("Host only");if(f!=null&&f.error)return g(String(f.error));g("Now playing · TEST MODE")}Te()})}),e.querySelectorAll(".lsr-skip").forEach(c=>{c.addEventListener("click",()=>{const d=mh(c.dataset.rid,Number(c.dataset.si));if((d==null?void 0:d.error)==="host_only")return g("Host only");if(d!=null&&d.error)return g(String(d.error));g("Skipped · TEST MODE"),Te()})})}function c0(e){e.addEventListener("click",t=>{var a,i;const s=Md();if(t.target.closest("#liveGbPopChallenge")){if(!s)return g("Challenge expired");const n=CS(e,s.fromUser);$l(s.id),(a=e.querySelector("#liveGbChallengePop"))==null||a.remove(),n||g("Gift Battle runs on the Live stage · TEST MODE");return}t.target.closest("#liveGbPopDismiss")&&($l(s==null?void 0:s.id),(i=e.querySelector("#liveGbChallengePop"))==null||i.remove())})}function d0(e){var s,a,i,n,o,r,c,d,u;XS(e),Ys(e),c0(e),oS(e),e.querySelectorAll(".hot-live-watch").forEach(m=>{m.addEventListener("click",()=>{tr();const p=m.dataset.host||"creator",f=m.dataset.id||"",v=e.querySelector(`.hot-live-card[data-live-id="${CSS.escape(f)}"]`);e.querySelectorAll(".hot-live-card.is-watching").forEach(b=>b.classList.remove("is-watching")),v==null||v.classList.add("is-watching"),g(`Watching @${p} · demo only`)})}),e.querySelectorAll(".hot-live-spike").forEach(m=>{m.addEventListener("click",()=>{var b;const p=m.dataset.id,f=Jg(p);if((f==null?void 0:f.error)==="missing")return g("Live not found");if(f!=null&&f.error)return g(String(f.error));const v=((b=f.live)==null?void 0:b.hostName)||"creator";g(f.deduped?`Spike @${v} · Admin alert already open`:`Spike @${v} · Admin engagement alert queued`),Te()})}),DS(e),RS(e,{toast:g,me:((s=D().user)==null?void 0:s.username)||"You"}),xS(e,{toast:g,me:((a=D().user)==null?void 0:a.username)||"You"}),(i=e.querySelector("#liveStart"))==null||i.addEventListener("click",()=>{var k,S,E,w,C,I;const m=(S=(k=e.querySelector("#liveTitle"))==null?void 0:k.value)==null?void 0:S.trim(),p=OS(e);if(!p.category)return g("Pick one Go Live category");const f=((w=(E=e.querySelector("#liveGoalNameGo"))==null?void 0:E.value)==null?void 0:w.trim())||"",v=((I=(C=e.querySelector("#liveGoalAmtGo"))==null?void 0:C.value)==null?void 0:I.trim())||"",b=Number(v);if(f&&!v)return g("Enter a goal amount ($)");if(v&&!f)return g("Enter a goal name");if(v&&(!Number.isFinite(b)||b<=0||!Number.isInteger(b)))return g("Enter a whole-dollar goal amount greater than zero");const y=vl(m,p);if((y==null?void 0:y.error)==="signin")return g("Sign in first");if((y==null?void 0:y.error)==="already_live")return g("Already live");if(f&&v){const A=xd({name:f,targetAmount:b});(A==null?void 0:A.error)==="signin"?g("Sign in to set goal"):A!=null&&A.error?g("Goal not set · "+A.error):g(`Live goal set · ${b} · 24h · TEST MODE`)}tr(),g("You are live · TEST MODE"),Te()}),(n=e.querySelector("#liveRestart"))==null||n.addEventListener("click",()=>{var f;const m="PIKK Live · "+(((f=D().user)==null?void 0:f.username)||"Demo"),p=vl(m);if(p!=null&&p.error)return g(String(p.error));tr(),g("Back live · TEST MODE"),Te()}),(o=e.querySelector("#liveEnd"))==null||o.addEventListener("click",()=>{rh(),ju(),g("Stream ended"),Te()}),(r=e.querySelector("#liveTip"))==null||r.addEventListener("click",m=>{const p=m.currentTarget,f=lh({kind:"tip",amount:Number(p.dataset.amt)||1});if((f==null?void 0:f.error)==="signin")return g("Sign in first");if((f==null?void 0:f.error)==="offline")return g("Not live");g("Tip sent · demo"),Te()});const t=()=>{var v;const m=e.querySelector("#liveChatInput"),p=(v=m==null?void 0:m.value)==null?void 0:v.trim();if(!p)return g("Type a message");const f=oh(p);if((f==null?void 0:f.error)==="signin")return g("Sign in first");if((f==null?void 0:f.error)==="offline")return g("Not live");(f==null?void 0:f.error)!=="empty"&&(m&&(m.value=""),Te())};(c=e.querySelector("#liveChatSend"))==null||c.addEventListener("click",t),(d=e.querySelector("#liveChatInput"))==null||d.addEventListener("keydown",m=>{m.key==="Enter"&&t()}),(u=e.querySelector("#liveFocusGifts"))==null||u.addEventListener("click",()=>{var m;(m=e.querySelector("#liveGifts"))==null||m.scrollIntoView({behavior:"smooth",block:"start"})}),o0(e),l0(e),u0(e)}function u0(e){var a;(a=e.querySelector("#liveGoalSave"))==null||a.addEventListener("click",()=>{var r,c,d;const i=(c=(r=e.querySelector("#liveGoalName"))==null?void 0:r.value)==null?void 0:c.trim(),n=Number((d=e.querySelector("#liveGoalAmt"))==null?void 0:d.value),o=xd({name:i,targetAmount:n});if((o==null?void 0:o.error)==="signin")return g("Sign in first");if((o==null?void 0:o.error)==="bad_name")return g("Enter a goal name");if((o==null?void 0:o.error)==="bad_amount")return g("Enter a goal amount ($)");if(o!=null&&o.error)return g(String(o.error));g(`Goal live · $${o.goal.targetAmount} · 24h window · TEST MODE`),Te()});const t=e.querySelector("#liveGoalSupportMessage"),s=e.querySelector("#liveGoalSupportMessageCount");if(t&&s){const i=()=>{s.textContent=`${t.value.length} / 180`};t.addEventListener("input",i),i()}e.querySelectorAll(".live-goal-custom-form").forEach(i=>{var n;(n=i.querySelector(".live-goal-custom-coins"))==null||n.addEventListener("input",o=>{const r=Number(o.target.value),c=i.querySelector(".live-goal-usd");c&&(c.textContent=`USD estimate: ${(Number.isSafeInteger(r)&&r>0&&r<=1e6?r/50:0).toFixed(2)}`)}),i.addEventListener("submit",o=>{var d,u;o.preventDefault();const r=Number((d=i.querySelector(".live-goal-custom-coins"))==null?void 0:d.value);if(!Number.isSafeInteger(r)||r<1||r>1e6)return g("Enter 1–1,000,000 whole coins");const c=Gi(i.dataset.goalId,r,{message:((u=e.querySelector("#liveGoalSupportMessage"))==null?void 0:u.value)||""});if((c==null?void 0:c.error)==="signin")return g("Sign in first");if((c==null?void 0:c.error)==="insufficient")return g("Not enough demo coins");if(c!=null&&c.error)return g("Donation unavailable · TEST MODE");g("Custom donation sent · TEST MODE"),Te()})}),e.querySelectorAll(".live-goal-donate").forEach(i=>{i.addEventListener("click",()=>{var d,u;const n=i.dataset.goalId,o=Number(i.dataset.coins),r=Gi(n,o,{message:((d=e.querySelector("#liveGoalSupportMessage"))==null?void 0:d.value)||""});if((r==null?void 0:r.error)==="signin")return g("Sign in first");if((r==null?void 0:r.error)==="insufficient")return g(`Need ${Pe(r.need)} coins — buy a pack in Gifts · TEST MODE`);if((r==null?void 0:r.error)==="expired")return g("Goal ended · 24h window over");if((r==null?void 0:r.error)==="unknown_goal")return g("Goal not found");if((r==null?void 0:r.error)==="invalid_amount")return g("Pick a donate amount");if(r!=null&&r.error)return g(String(r.error));const c=((u=r.donated)==null?void 0:u.usd)??o/50;g(`Donated ${Pe(o)} coins ($${Number(c).toFixed(2)}) · TEST MODE`),Te()})})}const p0={BASE_URL:"/pikk-app/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BASE:"/pikk-app/",VITE_BUILD_SHA:"12a879421e4350e2ac5d51cc7528cafd57bc9baa",VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"};function m0(e=p0&&"/pikk-app/"||"/"){return String(e).replace(/\/?$/,"/")+"brand/pikk-logo-official.png"}const Ki=ge.filter(e=>["dirty-money","93","no-love"].includes(e.id)).map(e=>({id:e.id,title:e.title,artist:"DatBoiSkeet",url:e.youtube,thumbnail:`https://i.ytimg.com/vi/${encodeURIComponent(new URL(e.youtube).searchParams.get("v"))}/hqdefault.jpg`})),Tc=[{id:"videos",label:"Videos"},{id:"clips",label:"Viral clips",browseHref:"#/shorts",browseLabel:"Browse existing PIKK Clips"},{id:"songs",label:"Songs",browseHref:"#/music",browseLabel:"Explore PIKK Music"},{id:"photos",label:"Photos",browseHref:"#/home",browseLabel:"Explore PIKK Home"}];function h0(){const e=Ki[0],t=Ki.map((s,a)=>`
    <button type="button" class="pikk-viral-choice${a===0?" is-selected":""}"
      data-viral-pick="${a}" aria-pressed="${a===0}">
      <span class="pikk-viral-choice-num">${String(a+1).padStart(2,"0")}</span>
      <img class="pikk-viral-choice-thumb" src="${l(s.thumbnail)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">
      <span class="pikk-viral-choice-copy"><strong>${l(s.title)}</strong><small>${l(s.artist)} · Original YouTube source</small></span>
      <span class="pikk-viral-choice-arrow" aria-hidden="true">↗</span>
    </button>`).join("");return L("PIKK Viral Live",`
    <div id="pikkViralPreview" class="pikk-viral-page">
      <section class="pikk-viral-hero" aria-label="PIKK Viral Live channel preview">
        <div class="pikk-viral-hero-copy">
          <span class="pikk-viral-kicker"><span aria-hidden="true" class="pikk-viral-signal"></span> PIKK 24/7 · CHANNEL PREVIEW</span>
          <h2>What's viral.<br><em>All in one place.</em></h2>
          <p>Discover clips, music, videos and creators in one nonstop destination when the licensed channel launches.</p>
          <div class="pikk-viral-hero-actions">
            <a class="btn primary" href="#/live">Explore PIKK Live</a>
            <a class="btn ghost" href="#/shorts">Explore Clips</a>
          </div>
        </div>
        <div class="pikk-viral-hero-mark" aria-hidden="true"><img class="pikk-viral-hero-logo" src="${l(m0())}" alt="" decoding="async" loading="eager"></div>
      </section>

      <div class="pikk-viral-notice" role="status">
        <strong>PREVIEW · NOT BROADCASTING</strong>
        <span>Real-time viewer counts, live chat, engagement ranking and 24/7 playback are not connected. Nothing here is represented as live.</span>
      </div>

      <nav class="pikk-viral-tabs" aria-label="Viral Live content types" role="tablist">
        ${Tc.map((s,a)=>`<button type="button" role="tab" data-viral-type="${s.id}" aria-selected="${a===0}" tabindex="${a===0?0:-1}" aria-controls="viral-panel-${s.id}" id="viral-tab-${s.id}">${s.label}</button>`).join("")}
      </nav>

      <section id="viral-panel-videos" data-viral-panel="videos" role="tabpanel" tabindex="0" aria-labelledby="viral-tab-videos">
        <div class="pikk-viral-stage" aria-label="Original video discovery">
          <div class="pikk-viral-stage-art"><img id="pikkViralThumbnail" src="${l(e.thumbnail)}" alt="" decoding="async" referrerpolicy="no-referrer"><span class="pikk-viral-stage-play" aria-hidden="true">▶</span><small>ORIGINAL VIDEO · SOURCE PREVIEW</small></div>
          <div class="pikk-viral-stage-body">
            <span class="pikk-viral-stage-eyebrow">FEATURED SOURCE · NOT A LIVESTREAM</span>
            <h3 id="pikkViralTitle" aria-live="polite">${l(e.title)}</h3>
            <p id="pikkViralCreator">${l(e.artist)} · Watch from the original publisher</p>
            <a class="btn primary" id="pikkViralSource" href="${l(e.url)}" target="_blank" rel="noopener noreferrer">Watch original on YouTube</a>
            <p class="pikk-viral-caption">Opening the source does not grant PIKK rebroadcast or music licensing rights.</p>
          </div>
        </div>
        <div class="pikk-viral-section-head"><h3>Up next · source library</h3><span>Manual preview · ${Ki.length} existing music videos</span></div>
        <div class="pikk-viral-queue" id="pikkViralQueue" role="group" aria-label="Choose an original video source">${t}</div>
      </section>

      ${Tc.filter(s=>s.id!=="videos").map(s=>`
        <section class="pikk-viral-empty" id="viral-panel-${s.id}" data-viral-panel="${s.id}" role="tabpanel" tabindex="0" aria-labelledby="viral-tab-${s.id}" hidden>
          <span class="pikk-viral-empty-symbol" aria-hidden="true">◇</span>
          <h3>${l(s.label)} are being prepared</h3>
          <p>No approved items are queued in this category yet. Creator permission, licensing and moderation must be confirmed before content appears here.</p>
          <a class="btn ghost" href="${l(s.browseHref)}">${l(s.browseLabel)}</a>
        </section>`).join("")}

      <section class="pikk-viral-safety" aria-label="Channel launch requirements">
        <div><span class="pikk-viral-section-kicker">CREATOR FIRST</span><h3>Trending, with permission.</h3><p>Creators will be credited and linked to their profiles. The planned feed will rotate by engagement quality, velocity and freshness, not views alone.</p></div>
        <ul>
          <li>Explicit permission to rebroadcast every video, photo and song</li>
          <li>Music and third-party rights clearance before playback</li>
          <li>Moderation, creator opt-out, removal and duplicate checks</li>
          <li>Real-time chat, viewer counts and Up Next only when backed by a live service</li>
        </ul>
      </section>
    </div>
  `,{lead:"Discover the planned 24/7 viral channel · preview only"})}function f0(e){const t=e.querySelector("#pikkViralPreview");if(!t)return;t.querySelectorAll("[data-viral-pick]").forEach(n=>{n.addEventListener("click",()=>{const o=Number(n.dataset.viralPick),r=Ki[o];r&&(t.querySelector("#pikkViralTitle").textContent=r.title,t.querySelector("#pikkViralCreator").textContent=r.artist+" · Watch from the original publisher",t.querySelector("#pikkViralSource").href=r.url,t.querySelector("#pikkViralThumbnail").src=r.thumbnail,t.querySelectorAll("[data-viral-pick]").forEach(c=>{const d=c===n;c.classList.toggle("is-selected",d),c.setAttribute("aria-pressed",String(d))}))})});const s=Array.from(t.querySelectorAll("[data-viral-pick]"));s.forEach((n,o)=>{n.addEventListener("keydown",r=>{if(!["ArrowRight","ArrowLeft","ArrowDown","ArrowUp","Home","End"].includes(r.key))return;r.preventDefault();const c=s.length-1,d=r.key==="Home"?0:r.key==="End"?c:(o+(["ArrowRight","ArrowDown"].includes(r.key)?1:-1)+s.length)%s.length,u=s[d];u.click(),u.focus(),u.scrollIntoView({block:"nearest",inline:"nearest"})})});const a=Array.from(t.querySelectorAll("[data-viral-type]"));function i(n,o=!1){const r=n.dataset.viralType;a.forEach(c=>{const d=c===n;c.setAttribute("aria-selected",String(d)),c.tabIndex=d?0:-1}),t.querySelectorAll("[data-viral-panel]").forEach(c=>{c.hidden=c.dataset.viralPanel!==r}),o&&(n.focus(),n.scrollIntoView({block:"nearest",inline:"nearest"}))}a.forEach((n,o)=>{n.addEventListener("click",()=>i(n)),n.addEventListener("keydown",r=>{if(!["ArrowRight","ArrowLeft","Home","End"].includes(r.key))return;r.preventDefault();const c=a.length-1,d=r.key==="Home"?0:r.key==="End"?c:(o+(r.key==="ArrowRight"?1:-1)+a.length)%a.length;i(a[d],!0)})})}function Pa(e){if(typeof e!="string")return"";const t=e.trim();if(!/^https:\/\//i.test(t)||t.length>300||/[\x00-\x1f\x7f\\]/.test(t))return"";try{const s=new URL(t);return s.protocol!=="https:"||!s.hostname||s.username||s.password||s.href.length>300?"":s.href}catch{return""}}function da(){H("#/marketplace")}const g0={pending:"Pending",approved:"Approved",rejected:"Rejected"},v0=[{v:"sponsored_post",label:"Sponsored post"},{v:"livestream_promo",label:"Livestream promo"},{v:"affiliate",label:"Affiliate link"},{v:"storefront",label:"Product storefront"}];function b0(){const{brandApps:e,user:t}=D(),s=Ch(),a=s.filter(r=>r.active),i=a.length?a.map(r=>`
      <article class="card market-listing" data-id="${l(r.id)}">
        <div class="row wrap">
          <span class="chip">Sponsored</span>
          <span class="chip">${l(r.disclosure||"Paid partnership")}</span>
          <span class="muted spacer" style="text-align:right;font-size:12px">${z(r.at)}</span>
        </div>
        <h3 style="margin:8px 0 4px">${l(r.title)}</h3>
        <p class="muted" style="margin:0 0 6px">${l(r.brand)}</p>
        <p style="margin:0 0 10px;font-size:14px">${l(r.blurb||"")}</p>
        <div class="row wrap">
          ${Pa(r.url)?`<a class="btn" href="${l(Pa(r.url))}" target="_blank" rel="noopener noreferrer">Visit offer</a>`:r.url?'<span class="muted">Offer link unavailable</span>':""}
          <button class="btn ghost listing-toggle" data-id="${l(r.id)}" data-active="0">Hide · demo</button>
        </div>
      </article>`).join(""):'<div class="card"><p class="muted" style="margin:0">No active sponsored listings yet. Apply as a brand or create a demo listing below.</p></div>',n=e.length?e.map(r=>`
      <div class="card" style="margin:0 0 10px;background:#12121a" data-app="${l(r.id)}">
        <div class="row wrap">
          <strong>${l(r.brand)}</strong>
          <span class="chip">${l(g0[r.status]||r.status)}</span>
          <span class="muted spacer" style="text-align:right">${z(r.at)}</span>
        </div>
        <p class="muted" style="margin:6px 0;font-size:12px">${l(r.email)} · ${l(r.campaign)} · budget ${l(r.budget||"—")}</p>
        <p style="font-size:13px;margin:0 0 8px">${l((r.pitch||"").slice(0,160))}</p>
        <div class="row wrap">
          <button class="btn primary brand-status" data-id="${l(r.id)}" data-status="approved">Approve</button>
          <button class="btn ghost brand-status" data-id="${l(r.id)}" data-status="rejected">Reject</button>
          ${r.status==="approved"?`<button class="btn brand-to-listing" data-id="${l(r.id)}" data-brand="${l(r.brand)}" data-url="${l(r.url||"")}" data-pitch="${l(r.pitch||"")}">Create listing</button>`:""}
        </div>
      </div>`).join(""):'<p class="muted">No brand applications yet.</p>',o=`
    <div class="card">
      <h3>Featured offers</h3>
      <p class="muted" style="margin:0 0 10px">Commission example: marketplace 85/15 · sponsored campaigns 80/20. Disclosures required.</p>
    </div>
    ${i}

    <div class="card">
      <h3>Apply as Brand · TEST MODE</h3>
      <p class="muted">Demo application — stored in localStorage (<code>dbs_v1.brandApps</code>). No real billing.</p>
      <div class="grid-2">
        <div class="field"><label>Brand / business *</label><input id="mBrand" required /></div>
        <div class="field"><label>Contact name</label><input id="mContact" /></div>
      </div>
      <div class="grid-2">
        <div class="field"><label>Email *</label><input id="mEmail" type="email" required /></div>
        <div class="field"><label>Budget (approx)</label><input id="mBudget" placeholder="e.g. $500" /></div>
      </div>
      <div class="field"><label>Campaign type</label>
        <select id="mCampaign">
          ${v0.map(r=>`<option value="${r.v}">${l(r.label)}</option>`).join("")}
        </select>
      </div>
      <div class="field"><label>Offer / product URL</label><input id="mUrl" placeholder="https://" /></div>
      <div class="field"><label>Pitch</label><textarea id="mPitch" placeholder="What should creators promote?"></textarea></div>
      <button class="btn primary block" id="mSubmit">Submit application</button>
      <p class="chip" style="margin-top:10px">Signed in as ${l((t==null?void 0:t.username)||"guest")}</p>
    </div>

    <div class="card">
      <h3>Create sponsored listing · demo</h3>
      <p class="muted">Skip the application queue — publish a listing directly for UI testing.</p>
      <div class="grid-2">
        <div class="field"><label>Title *</label><input id="lTitle" placeholder="Summer drop · 20% off" /></div>
        <div class="field"><label>Brand *</label><input id="lBrand" placeholder="Brand name" /></div>
      </div>
      <div class="field"><label>Blurb</label><textarea id="lBlurb" placeholder="Short offer copy"></textarea></div>
      <div class="field"><label>URL</label><input id="lUrl" placeholder="https://" /></div>
      <div class="field"><label>Disclosure</label><input id="lDisc" value="Paid partnership · TEST MODE" /></div>
      <button class="btn primary block" id="lCreate">Publish listing</button>
    </div>

    <div class="card">
      <h3>Applications (this device)</h3>
      ${n}
      <p class="muted" style="font-size:12px;margin-top:8px">Demo approve / reject here. Approved apps can spawn a listing.</p>
    </div>

    ${s.some(r=>!r.active)?`<div class="card">
            <h3>Hidden listings</h3>
            ${s.filter(r=>!r.active).map(r=>`<div class="row wrap" style="margin-bottom:8px">
                  <span>${l(r.title)} · ${l(r.brand)}</span>
                  <button class="btn ghost listing-toggle" data-id="${l(r.id)}" data-active="1">Show</button>
                </div>`).join("")}
          </div>`:""}
  `;return L("Marketplace",o,{lead:"Brand applications & sponsored listings · localStorage demo."})}function y0(e){var t,s;(t=e.querySelector("#mSubmit"))==null||t.addEventListener("click",()=>{var o,r,c,d,u,m,p,f;const a=((r=(o=e.querySelector("#mUrl"))==null?void 0:o.value)==null?void 0:r.trim())||"",i=Pa(a);if(a&&!i)return g("Enter a valid HTTPS offer URL");const n=$h({brand:(c=e.querySelector("#mBrand"))==null?void 0:c.value,contact:(d=e.querySelector("#mContact"))==null?void 0:d.value,email:(u=e.querySelector("#mEmail"))==null?void 0:u.value,budget:(m=e.querySelector("#mBudget"))==null?void 0:m.value,campaign:(p=e.querySelector("#mCampaign"))==null?void 0:p.value,url:i,pitch:(f=e.querySelector("#mPitch"))==null?void 0:f.value});if((n==null?void 0:n.error)==="required")return g("Brand and email required");g("Application saved"),da()}),e.querySelectorAll(".brand-status").forEach(a=>{a.addEventListener("click",()=>{Eh(a.dataset.id,a.dataset.status),g("Marked "+a.dataset.status),da()})}),e.querySelectorAll(".brand-to-listing").forEach(a=>{a.addEventListener("click",()=>{const i=a.dataset.brand||"Brand",n=a.dataset.url||"",o=Pa(n);if(n&&!o)return g("Offer URL is not safe; please enter a valid HTTPS URL");const r=kl({title:`${i} · sponsored`,brand:i,blurb:a.dataset.pitch||"Sponsored offer from approved brand application.",url:o,disclosure:"Paid partnership · TEST MODE",brandAppId:a.dataset.id});if(r!=null&&r.error)return g("Could not create listing");g("Listing published"),da()})}),(s=e.querySelector("#lCreate"))==null||s.addEventListener("click",()=>{var o,r,c,d,u,m;const a=((r=(o=e.querySelector("#lUrl"))==null?void 0:o.value)==null?void 0:r.trim())||"",i=Pa(a);if(a&&!i)return g("Enter a valid HTTPS offer URL");const n=kl({title:(c=e.querySelector("#lTitle"))==null?void 0:c.value,brand:(d=e.querySelector("#lBrand"))==null?void 0:d.value,blurb:(u=e.querySelector("#lBlurb"))==null?void 0:u.value,url:i,disclosure:(m=e.querySelector("#lDisc"))==null?void 0:m.value});if((n==null?void 0:n.error)==="required")return g("Title and brand required");g("Listing published"),da()}),e.querySelectorAll(".listing-toggle").forEach(a=>{a.addEventListener("click",()=>{xh(a.dataset.id,a.dataset.active==="1"),g(a.dataset.active==="1"?"Listing shown":"Listing hidden"),da()})})}function k0(e){const t=Array.isArray(e==null?void 0:e.messages)?e.messages:[],s=t.length?t[t.length-1]:null,a=String((e==null?void 0:e.peerName)||(e==null?void 0:e.peerId)||""),i=String((s==null?void 0:s.text)||"").slice(0,80);return`${a} ${i}`.toLowerCase()}function Xp(e,t,s=!1){const a=Math.max(0,Math.trunc(Number(t)||0)),i=Math.min(a,Math.max(0,Math.trunc(Number(e)||0))),n=`conversation${a===1?"":"s"}`;return s?`Showing ${i} of ${a} ${n}`:`${a} ${n}`}function me(e){H(e||"#/messages")}function w0(e){const t=e.messages||[];if(!t.length)return"No messages yet";const s=t[t.length-1];return(s.priority?"⚡ ":"")+(s.text||"").slice(0,80)}function S0(){return L("Messages",`<section class="pikk-msg-flow-hero" aria-label="PIKK messages sign-in">
      <span class="pikk-msg-flow-kicker">PIKK CONNECT · PRIVATE MESSAGES</span>
      <h2>Your conversations. <em>Your circle.</em></h2>
      <p>Try DMs, group conversations and the creator messages with a local demo account.</p>
      <span class="chip">TEST MODE · No server messaging</span>
    </section>
    <div class="card pikk-msg-flow-panel">
      <h3>Sign in required</h3>
      <p class="muted">Private DMs, team inbox, and group chats need a local demo account.</p>
      <a class="btn primary" href="#/profile">Sign in</a>
    </div>`,{lead:"Private messaging & team inbox · TEST MODE"})}function $0(e){const t=co(),s=t.filter(n=>Vi(n)>0),a=D().messagePrefs||{allowDMs:!0,allowRequests:!0},i=t.map(n=>{const o=n.kind==="group",r=!o&&n.peerId==="dbs",c=[o?'<span class="chip">Group</span>':"",r?'<span class="chip">Team</span>':"",n.request?'<span class="chip">Request</span>':"",n.muted?'<span class="chip">Muted</span>':"",n.blocked?'<span class="chip">Blocked</span>':""].filter(Boolean).join(" "),d=Vi(n),u=d?`<span class="chip msg-unread-chip" aria-label="${d} unread">${d}</span>`:"";return`
      <button type="button" class="msg-thread-row${d?" has-unread":""}" data-search="${l(k0(n))}" data-unread="${d>0}" data-open-thread="${l(n.id)}">
        <div class="pikk-msg-avatar" aria-hidden="true">${l(String(n.peerName||n.peerId||"?").slice(0,1).toUpperCase())}</div>
        <div class="pikk-msg-thread-body"><div class="msg-thread-top">
          <strong>${l(n.peerName||n.peerId)}</strong>
          <span class="muted">${l(z(n.updatedAt||0))}</span>
        </div>
        <div class="msg-thread-preview muted">${l(w0(n))}</div>
        <div class="msg-thread-chips">${u}${c}</div></div>
      </button>`}).join("");return`
    <section class="pikk-messages-hero" aria-label="PIKK inbox">
      <div><p class="kicker">PIKK CONNECT · MESSAGES</p><h2>Your conversations.</h2><p>Stay connected with people, groups, and the PIKK community.</p></div>
      <span class="pikk-messages-hero-mark" aria-hidden="true">✉</span>
    </section>
    <div class="pikk-msg-tools">
      <label for="pikkMsgSearch">Search conversations</label>
      <input id="pikkMsgSearch" type="search" placeholder="Search names or latest messages..." autocomplete="off" aria-controls="msgInbox" aria-describedby="pikkMsgSearchHelp" />
      <p id="pikkMsgSearchHelp" class="muted" style="margin:4px 0 0;font-size:.75rem">Search covers names and the visible latest-message preview only.</p>
      <label class="row" style="gap:8px;align-items:center;margin-top:8px" for="pikkMsgUnreadOnly"><input id="pikkMsgUnreadOnly" type="checkbox" aria-controls="msgInbox" /> Unread only (${s.length})</label>
      <div class="pikk-msg-tool-actions"><button type="button" class="btn ghost" id="pikkMsgClearFilters" aria-controls="msgInbox" hidden>Clear filters</button><button type="button" class="btn primary" id="pikkNewChatTop">+ New chat</button><button type="button" class="btn ghost" id="pikkGroupTop">Group chat</button></div>
      <p id="pikkMsgResultCount" class="muted" role="status" aria-live="polite" aria-atomic="true" style="margin:8px 0 0;font-size:.875rem">${Xp(t.length,t.length)}</p>
    </div>
    <div class="card msg-team-card">
      <h3>Creator messages</h3>
      <p class="muted" style="margin:0 0 10px">Free inquiry or <strong>Priority $2.99 TEST MODE</strong> (not charged). Priority = faster review, not a guaranteed personal reply.</p>
      <button type="button" class="btn primary" id="msgOpenTeam">Open team chat</button>
    </div>

    <div class="card">
      <div class="row wrap" style="justify-content:space-between;gap:8px">
        <h3 style="margin:0">Inbox</h3>
        <div class="row wrap" style="gap:8px">
          <button type="button" class="btn ghost" id="msgMarkAllRead" ${s.length?"":"disabled"}>Mark all read${s.length?` (${s.length})`:""}</button>
          <button type="button" class="btn" id="msgNewChat">New chat</button>
          <button type="button" class="btn ghost" id="msgOpenGroup">DBS Fans group</button>
        </div>
      </div>
      <div class="msg-inbox" id="msgInbox">
        ${i||`<div class="msg-empty">
            <p class="muted">No conversations yet.</p>
            <button type="button" class="btn primary" id="msgEmptyNew">Start a chat</button>
          </div>`}
        <p id="pikkMsgNoResults" class="pikk-msg-no-results" role="status" hidden>No conversations match your search.</p>
      </div>
    </div>

    <div class="card">
      <h3>Privacy stubs</h3>
      <p class="muted" style="margin:0 0 10px">Demo flags only — no real moderation queue.</p>
      <div class="row wrap" style="gap:8px">
        <label class="toggle"><span>Allow DMs</span>
          <input type="checkbox" id="msgPrefDMs" ${a.allowDMs?"checked":""}/>
        </label>
        <label class="toggle"><span>Allow requests</span>
          <input type="checkbox" id="msgPrefRequests" ${a.allowRequests?"checked":""}/>
        </label>
      </div>
    </div>
  `}function E0(){return`
    <section class="pikk-msg-flow-hero" aria-label="Start a PIKK conversation">
      <span class="pikk-msg-flow-kicker">PIKK CONNECT · NEW CONVERSATION</span>
      <h2>Start a conversation. <em>Stay connected.</em></h2>
      <p>Choose a demo contact below. Mutual follows open a DM; other contacts start a message request.</p>
      <span class="chip">TEST MODE · Browser-local conversations</span>
    </section>
    <div class="card pikk-msg-flow-panel">
      <div class="row" style="justify-content:space-between">
        <h3 style="margin:0">Start chat</h3>
        <button type="button" class="btn ghost" id="msgBackInbox">← Inbox</button>
      </div>
      <p class="muted">Demo peers. Mutual follows open a DM; others create a <em>request</em> thread (still usable in TEST MODE).</p>
    </div>
    <section class="pikk-msg-contact-grid" aria-label="Available demo contacts">${Wa().map(s=>{const a=s.team||Ad(s.id),i=s.team?"Creator message":a?"Message":"Message request";return`
      <article class="card msg-contact pikk-msg-contact-card">
        <div class="msg-contact-head">
          <span class="pikk-msg-contact-avatar" aria-hidden="true">${l(String(s.username||"?").slice(0,1).toUpperCase())}</span>
          <strong>${l(s.username)}</strong>
          ${s.team?'<span class="chip">Creator</span>':a?'<span class="chip">Mutual</span>':'<span class="chip">Request</span>'}
          ${s.handle?"":'<span class="chip">Demo · device-only</span>'}
        </div>
        <p class="muted" style="margin:6px 0 10px">${l(s.bio||"")}</p>
        <button type="button" class="btn ${s.team?"primary":""}" data-start-peer="${l(s.id)}" data-peer-name="${l(s.username)}" data-peer-handle="${l(s.handle||"")}">${l(i)}</button>
      </article>`}).join("")}</section>
  `}function x0(){return`
    <section class="pikk-msg-flow-hero" aria-label="Creator messages">
      <span class="pikk-msg-flow-kicker">PIKK CONNECT · CREATOR MESSAGES</span>
      <h2>Reach the team. <em>One inbox.</em></h2>
      <p>Send a local demo inquiry to this creator account. Priority is a test-mode flag, never a charge.</p>
      <span class="chip">TEST MODE · No real delivery</span>
    </section>
    <div class="card msg-team-card pikk-msg-flow-panel">
      <div class="row" style="justify-content:space-between">
        <h3 style="margin:0">Creator inbox</h3>
        <button type="button" class="btn ghost" id="msgBackInbox">← Inbox</button>
      </div>
      <p class="muted">Message this creator account. Free inquiry stays in the normal queue; Priority ($2.99 TEST MODE — not charged) flags the thread for priority review only.</p>
      <div class="row wrap" style="gap:8px;margin-top:8px">
        <button type="button" class="btn primary" id="msgTeamFree">Free inquiry</button>
        <button type="button" class="btn" id="msgTeamPriority">Priority $2.99 · TEST MODE</button>
      </div>
    </div>
  `}function C0(e,{teamPriorityHint:t=!1}={}){const s=D().user,a=e.kind==="group",i=!a&&e.peerId==="dbs",n=!!e.blocked,o=(e.messages||[]).map(d=>`
      <div class="msg-bubble ${d.from===(s==null?void 0:s.id)?"mine":""} ${d.priority?"priority":""}">
        <div class="msg-bubble-meta">
          <strong>${l(d.fromName||d.from)}</strong>
          ${d.priority?'<span class="chip priority-chip">Priority</span>':""}
          <span class="muted">${l(z(d.at))}</span>
        </div>
        <div class="msg-bubble-text">${l(d.text)}</div>
      </div>`).join(""),r=e.request?'<div class="msg-banner">Message request · recipient approval stub (demo still delivers locally)</div>':"",c=t?'<div class="msg-banner priority">Next send can use Priority $2.99 TEST MODE (wallet note only — not charged).</div>':"";return`
    <section class="pikk-msg-flow-hero pikk-msg-flow-hero-thread" aria-label="Current PIKK conversation">
      <span class="pikk-msg-flow-kicker">PIKK CONNECT · ${a?"GROUP CHAT":i?"TEAM INBOX":"DIRECT MESSAGES"}</span>
      <h2>${l(e.peerName||e.peerId)}</h2>
      <p>Browser-local conversation preview · Messages are not delivered to other accounts.</p>
      <span class="chip">TEST MODE</span>
    </section>
    <div class="card msg-thread-head pikk-msg-flow-panel">
      <div class="row wrap" style="justify-content:space-between;gap:8px">
        <div>
          <button type="button" class="btn ghost" id="msgBackInbox">← Inbox</button>
          <h3 style="margin:8px 0 0">${l(e.peerName||e.peerId)}</h3>
          <div class="row wrap" style="gap:6px;margin-top:6px">
            ${a?'<span class="chip">Group</span>':""}
            ${i?'<span class="chip">Team</span>':""}
            ${e.request?'<span class="chip">Request</span>':""}
            ${e.muted?'<span class="chip">Muted</span>':""}
            ${e.blocked?'<span class="chip">Blocked</span>':""}
          </div>
        </div>
        <div class="row wrap msg-privacy-btns" style="gap:6px">
          <button type="button" class="btn ghost" data-flag="mute">${e.muted?"Unmute":"Mute"}</button>
          <button type="button" class="btn ghost pikk-safety-tap" data-flag="block">${e.blocked?"Unblock":"Block"}</button>
          ${a?"":Xo("data-report-category")}
          <button type="button" class="btn ghost danger pikk-safety-tap" data-flag="report">Report</button>
        </div>
        ${!a&&!Da(e)?'<p class="muted msg-device-only-note" style="font-size:12px;margin:6px 0 0">Demo contact · Report and Block save on this device only — not sent to PIKK moderators.</p>':""}
      </div>
    </div>
    ${r}
    ${c}
    <div class="card msg-thread-card pikk-msg-flow-panel">
      <div class="msg-thread" id="msgThread">${o||'<p class="muted">No messages yet — say hi.</p>'}</div>
      ${n?'<p class="muted" style="margin-top:10px">Thread blocked · composer disabled (demo).</p>':`<div class="msg-composer">
               <input id="msgInput" placeholder="${i?"Write an inquiry…":"Message…"}" maxlength="500" />
               <button type="button" class="btn primary" id="msgSend">Send</button>
               ${i?'<button type="button" class="btn" id="msgSendPriority" title="TEST MODE — not charged">Priority $2.99</button>':""}
             </div>`}
    </div>
  `}function A0(e=[]){return e.length?e.map(t=>{const s=t.peer_display_name||t.peer_handle||"PIKK user",a=t.last_message||"No messages yet",i=t.last_message_at||t.created_at;return`<button type="button" class="msg-thread-row persistent-msg-row" data-open-remote-thread="${l(t.id)}">
      <div class="pikk-msg-avatar" aria-hidden="true">${l(String(s).slice(0,1).toUpperCase())}</div>
      <div class="pikk-msg-thread-body">
        <div class="msg-thread-top"><strong>${l(s)}</strong><span class="muted">${i?l(z(Date.parse(i))):""}</span></div>
        <div class="msg-thread-preview muted">${l(a.slice(0,100))}</div>
        <div class="msg-thread-chips"><span class="chip">Persistent</span><span class="muted">@${l(t.peer_handle||"user")}</span></div>
      </div>
    </button>`}).join(""):'<div class="msg-empty"><p class="muted">No persistent conversations yet.</p><a class="btn primary" href="#/messages?view=new">Start a chat</a></div>'}function Pc(e,t=""){var o,r,c;const s=e==null?void 0:e.conversation,a=(e==null?void 0:e.messages)||[];if(!s)return'<div class="card muted">Conversation not found.</div>';const i=((o=s.peer)==null?void 0:o.display_name)||((r=s.peer)==null?void 0:r.handle)||"PIKK user",n=a.map(d=>{var m;const u=d.sender_id===t;return`<div class="msg-bubble ${u?"mine":""}">
      <div class="msg-bubble-meta"><strong>${u?"You":"@"+l(d.sender_handle||((m=s.peer)==null?void 0:m.handle)||"user")}</strong><span class="muted">${l(z(Date.parse(d.created_at)))}</span></div>
      <div class="msg-bubble-text">${l(d.body)}</div>
    </div>`}).join("");return`<section class="pikk-msg-flow-hero pikk-msg-flow-hero-thread"><span class="pikk-msg-flow-kicker">PIKK CONNECT · DIRECT MESSAGES</span><h2>${l(i)}</h2><p>Persistent private conversation stored on PIKK.</p><span class="chip">Backend message thread</span></section>
    <div class="card msg-thread-head pikk-msg-flow-panel"><button type="button" class="btn ghost" data-remote-inbox>← Inbox</button><h3 style="margin:10px 0 0">${l(i)}</h3>${(c=s.peer)!=null&&c.handle?`<div class="row wrap" style="margin-top:8px"><button type="button" class="btn ghost pikk-safety-tap" data-remote-flag="block" data-peer-handle="${l(s.peer.handle)}">Block</button>${Xo("data-report-category")}<button type="button" class="btn ghost danger pikk-safety-tap" data-remote-flag="report" data-peer-handle="${l(s.peer.handle)}">Report</button></div>`:""}</div>
    <div class="card msg-thread-card pikk-msg-flow-panel">
      <div class="msg-thread" id="remoteMsgThread">${n||'<p class="muted">No messages yet — say hi.</p>'}</div>
      <div class="msg-composer"><input id="remoteMsgInput" placeholder="Message…" maxlength="4000" /><button type="button" class="btn primary" id="remoteMsgSend">Send</button></div>
    </div>`}function T0(e,t){var i,n,o;if(!t)return L("Messages",'<section class="pikk-msg-flow-hero"><span class="pikk-msg-flow-kicker">PIKK CONNECT · PRIVATE MESSAGES</span><h2>Your conversations.</h2><p>Sign in with your PIKK account to use persistent private messages.</p><span class="chip">Backend messaging</span></section><div class="card"><a class="btn primary" href="#/profile">Sign in</a></div>',{lead:"Persistent private messaging"});const s=((i=e==null?void 0:e.query)==null?void 0:i.view)||"",a=((n=e==null?void 0:e.query)==null?void 0:n.t)||"";if(a)return L("Messages",`<div id="persistentMessageThread" data-thread-id="${l(a)}"><div class="card muted">Loading conversation…</div></div>`,{lead:"Persistent private messaging"});if(s==="new"){const r=((o=e==null?void 0:e.query)==null?void 0:o.handle)||"";return L("Messages",`<section class="pikk-msg-flow-hero"><span class="pikk-msg-flow-kicker">PIKK CONNECT · NEW CONVERSATION</span><h2>Start a private chat.</h2><p>Enter the PIKK username you want to message.</p></section><div class="card pikk-msg-flow-panel"><button type="button" class="btn ghost" data-remote-inbox>← Inbox</button><form id="remoteNewChatForm" style="margin-top:12px"><div class="field"><label for="remotePeerHandle">PIKK username</label><input id="remotePeerHandle" name="handle" maxlength="30" pattern="[A-Za-z0-9_]{3,30}" autocomplete="off" required placeholder="username" value="${l(r)}" /></div><button class="btn primary" type="submit">Start conversation</button></form></div>`,{lead:"Persistent private messaging"})}return L("Messages",'<section class="pikk-messages-hero"><div><p class="kicker">PIKK CONNECT · MESSAGES</p><h2>Your conversations.</h2><p>Private messages tied to your PIKK account.</p></div><span class="pikk-messages-hero-mark" aria-hidden="true">✉</span></section><div class="pikk-msg-tools"><div class="pikk-msg-tool-actions"><a class="btn primary" href="#/messages?view=new">+ New chat</a></div></div><div class="card"><h3>Inbox</h3><div class="msg-inbox" id="persistentMsgInbox"><p class="muted">Loading conversations…</p></div></div>',{lead:"Persistent private messaging · backend stored"})}async function Zp(e){var i,n,o,r,c,d;const t=D().user;if(!t)return;e.querySelectorAll("[data-remote-inbox]").forEach(u=>u.addEventListener("click",()=>me("#/messages")));const s=e.querySelector("#persistentMsgInbox");if(s)try{const u=await Nt.list();s.innerHTML=A0(u.conversations||[]),s.querySelectorAll("[data-open-remote-thread]").forEach(m=>m.addEventListener("click",()=>me("#/messages?t="+encodeURIComponent(m.dataset.openRemoteThread))))}catch(u){s.innerHTML=(u==null?void 0:u.status)===401?'<p class="muted">Your session expired. <a href="#/profile">Sign in again</a>.</p>':`<p class="muted">Could not load messages: ${l((u==null?void 0:u.message)||"Unknown error")}</p>`}(i=e.querySelector("#remoteNewChatForm"))==null||i.addEventListener("submit",async u=>{u.preventDefault();const m=u.currentTarget.elements.handle.value.trim();if(m)try{const p=await Nt.start(m);me("#/messages?t="+encodeURIComponent(p.conversation.id))}catch(p){g((p==null?void 0:p.message)||"Could not start conversation")}});const a=e.querySelector("#persistentMessageThread");if(a){const u=a.dataset.threadId;try{const m=await Nt.get(u);a.innerHTML=Pc(m,t.id),await Nt.markRead(u).catch(()=>{}),(n=a.querySelector("[data-remote-inbox]"))==null||n.addEventListener("click",()=>me("#/messages"));const p=((r=(o=m==null?void 0:m.conversation)==null?void 0:o.peer)==null?void 0:r.handle)||"";a.querySelectorAll("[data-remote-flag]").forEach(b=>b.addEventListener("click",()=>{var y;return Ta(b.dataset.remoteFlag==="block"?"block":"report",p,{category:((y=a.querySelector("[data-report-category]"))==null?void 0:y.value)||""})}));const f=async()=>{var k;const b=a.querySelector("#remoteMsgInput"),y=(k=b==null?void 0:b.value)==null?void 0:k.trim();if(!y)return g("Type a message");try{await Nt.send(u,y);const S=await Nt.get(u);a.innerHTML=Pc(S,t.id),Zp(e),g("Sent")}catch(S){g((S==null?void 0:S.message)||"Could not send")}};(c=a.querySelector("#remoteMsgSend"))==null||c.addEventListener("click",f),(d=a.querySelector("#remoteMsgInput"))==null||d.addEventListener("keydown",b=>{b.key==="Enter"&&(b.preventDefault(),f())});const v=a.querySelector("#remoteMsgThread");v&&(v.scrollTop=v.scrollHeight)}catch(m){a.innerHTML=(m==null?void 0:m.status)===404?'<div class="card muted">Conversation not found or unavailable.</div>':`<div class="card muted">Could not load conversation: ${l((m==null?void 0:m.message)||"Unknown error")}</div>`}}}function P0(e){var o,r,c;const t=D().user;if(qn())return T0(e,t);if(!t)return S0();Wa(),uo();const s=((o=e==null?void 0:e.query)==null?void 0:o.view)||"",a=((r=e==null?void 0:e.query)==null?void 0:r.t)||"",i=((c=e==null?void 0:e.query)==null?void 0:c.priority)==="1";let n;if(a){const d=Cd(a);d?n=C0(d,{teamPriorityHint:i&&d.peerId==="dbs"}):n='<div class="card"><p class="muted">Thread not found.</p><button type="button" class="btn" id="msgBackInbox">← Inbox</button></div>'}else s==="new"?n=E0():s==="team"?n=x0():n=$0();return L("Messages",n,{lead:"DMs, group chats, and creator messages · TEST MODE"})}function I0(e,t,{go:s=me}={}){e.querySelectorAll("[data-flag]").forEach(a=>{a.addEventListener("click",()=>{var n;if(!t)return;const i=a.dataset.flag;if(i==="mute"){const o=Zn(t.id,{muted:!t.muted});g(o.muted?"Muted":"Unmuted")}else if(i==="block")Zn(t.id,{blocked:!t.blocked}).blocked?Ta("block",Da(t)):g("Unblocked on this device");else if(i==="report"){const o=((n=e.querySelector("[data-report-category]"))==null?void 0:n.value)||"";if(!o){Ta("report","",{category:o});return}Zn(t.id,{report:!0}),Ta("report",Da(t),{category:o})}s("#/messages?t="+encodeURIComponent(t.id))})})}function M0(e){var d,u,m,p,f,v,b,y,k,S,E,w,C,I,A,$,_;const t=D().user;if(qn()){Zp(e);return}if(!t)return;const s=()=>me("#/messages");(d=e.querySelector("#msgBackInbox"))==null||d.addEventListener("click",s),(u=e.querySelector("#msgMarkAllRead"))==null||u.addEventListener("click",()=>{const x=co().filter(O=>Vi(O)>0);x.length&&(x.forEach(O=>wl(O.id)),g(`${x.length} conversation${x.length===1?"":"s"} marked read`),me("#/messages"))}),(m=e.querySelector("#msgNewChat"))==null||m.addEventListener("click",()=>me("#/messages?view=new")),(p=e.querySelector("#pikkNewChatTop"))==null||p.addEventListener("click",()=>me("#/messages?view=new"));const a=()=>{var G,F;const x=String(((G=e.querySelector("#pikkMsgSearch"))==null?void 0:G.value)||"").trim().toLowerCase(),O=!!((F=e.querySelector("#pikkMsgUnreadOnly"))!=null&&F.checked);let B=0;e.querySelectorAll("#msgInbox [data-open-thread]").forEach(V=>{const W=!x||String(V.dataset.search||"").includes(x),Y=!O||V.dataset.unread==="true";V.hidden=!(W&&Y),V.hidden||B++});const j=e.querySelectorAll("#msgInbox [data-open-thread]").length,R=e.querySelector("#pikkMsgResultCount");R&&(R.textContent=Xp(B,j,!!(x||O)));const M=e.querySelector("#pikkMsgNoResults");M&&(M.textContent=O?x?"No unread conversations match your search.":"No unread conversations.":"No conversations match your search.",M.hidden=B>0||!x&&!O);const N=e.querySelector("#pikkMsgClearFilters");N&&(N.hidden=!x&&!O)};(f=e.querySelector("#pikkMsgClearFilters"))==null||f.addEventListener("click",()=>{const x=e.querySelector("#pikkMsgSearch"),O=e.querySelector("#pikkMsgUnreadOnly");x&&(x.value=""),O&&(O.checked=!1),a(),x==null||x.focus()});const i=e.querySelector("#pikkMsgSearch");i==null||i.addEventListener("input",a),i==null||i.addEventListener("keydown",x=>{x.key!=="Escape"||!i.value||(x.preventDefault(),x.stopPropagation(),i.value="",a())}),(v=e.querySelector("#pikkMsgUnreadOnly"))==null||v.addEventListener("change",a),(b=e.querySelector("#msgEmptyNew"))==null||b.addEventListener("click",()=>me("#/messages?view=new")),(y=e.querySelector("#msgOpenTeam"))==null||y.addEventListener("click",()=>me("#/messages?view=team")),(k=e.querySelector("#pikkGroupTop"))==null||k.addEventListener("click",()=>{var x;return(x=e.querySelector("#msgOpenGroup"))==null?void 0:x.click()}),(S=e.querySelector("#msgOpenGroup"))==null||S.addEventListener("click",()=>{const x=Ih();if(x!=null&&x.error){g("Sign in required");return}g("Opened DBS Fans"),me("#/messages?t="+encodeURIComponent(x.id))}),(E=e.querySelector("#msgTeamFree"))==null||E.addEventListener("click",()=>{const x=Aa("dbs","DatBoiSkeet");if(x.error)return g("Sign in required");me("#/messages?t="+encodeURIComponent(x.id))}),(w=e.querySelector("#msgTeamPriority"))==null||w.addEventListener("click",()=>{const x=Aa("dbs","DatBoiSkeet");if(x.error)return g("Sign in required");me("#/messages?t="+encodeURIComponent(x.id)+"&priority=1")}),e.querySelectorAll("[data-start-peer]").forEach(x=>{x.addEventListener("click",()=>{const O=x.dataset.startPeer,B=x.dataset.peerName||O;if(O==="dbs"){me("#/messages?view=team");return}const j=Aa(O,B,{peerHandle:x.dataset.peerHandle||""});if(j.error)return g("Sign in required");j.request&&g("Request thread created · demo"),me("#/messages?t="+encodeURIComponent(j.id))})}),e.querySelectorAll("[data-open-thread]").forEach(x=>{x.addEventListener("click",()=>{me("#/messages?t="+encodeURIComponent(x.dataset.openThread))})}),(C=e.querySelector("#msgPrefDMs"))==null||C.addEventListener("change",x=>{Sl({allowDMs:!!x.target.checked}),g(x.target.checked?"DMs allowed":"DMs disabled (stub)")}),(I=e.querySelector("#msgPrefRequests"))==null||I.addEventListener("change",x=>{Sl({allowRequests:!!x.target.checked}),g(x.target.checked?"Requests allowed":"Requests disabled (stub)")});const n=new URLSearchParams(location.hash.split("?")[1]||"").get("t"),o=n?Cd(n):null;o&&wl(o.id),I0(e,o);const r=x=>{if(!o)return;const O=e.querySelector("#msgInput"),B=(O==null?void 0:O.value)||"";let j;if(o.kind==="group"?j=Mh(o.id,B):j=Th(o.peerId,o.peerName,B,{priority:!!x}),(j==null?void 0:j.error)==="empty")return g("Type a message");if(j!=null&&j.error)return g("Could not send");g(x?"Priority sent · TEST MODE $2.99 not charged":"Sent"),me("#/messages?t="+encodeURIComponent(o.id))};(A=e.querySelector("#msgSend"))==null||A.addEventListener("click",()=>r(!1)),($=e.querySelector("#msgSendPriority"))==null||$.addEventListener("click",()=>r(!0)),(_=e.querySelector("#msgInput"))==null||_.addEventListener("keydown",x=>{x.key==="Enter"&&(x.preventDefault(),r(!1))});const c=e.querySelector("#msgThread");c&&(c.scrollTop=c.scrollHeight)}const Ic=Object.freeze({releases:!0,lives:!0,messages:!0,quietHours:!1}),ls=Object.freeze([{key:"releases",title:"New music releases",detail:"Keep track of new DatBoiSkeet music and official drops.",group:"discover"},{key:"lives",title:"Livestreams",detail:"Choose whether you want live-session updates.",group:"discover"},{key:"messages",title:"Messages",detail:"Control conversation notification preferences.",group:"social"},{key:"quietHours",title:"Quiet hours",detail:"Save your preference for a quieter experience.",group:"social"}]);function Mc(e,t){const s=!!t[e.key];return`<label class="pikk-notif-row" for="pikk-notif-${e.key}">
    <span class="pikk-notif-row-copy"><strong>${e.title}</strong><small>${e.detail}</small></span>
    <input id="pikk-notif-${e.key}" type="checkbox" data-k="${e.key}" ${s?"checked":""} />
  </label>`}function L0(){const e=D().notifications||{},t=ls.filter(s=>!!e[s.key]).length;return L("Notifications",`
    <div class="pikk-notif-studio" id="notifPrefs">
      <header class="pikk-notif-hero" aria-label="PIKK notification preferences">
        <div class="pikk-notif-hero-copy">
          <span class="pikk-notif-eyebrow">PIKK · YOUR CONTROL CENTER</span>
          <h2>Stay in the loop.<br/><em>On your terms.</em></h2>
          <p>Fine-tune the alerts you want while PIKK grows. Your current settings stay on this device.</p>
          <div class="pikk-notif-hero-actions">
            <a class="btn" href="#/live">Explore Live</a>
            <a class="btn ghost" href="#/messages">Open Messages</a>
          </div>
        </div>
        <div class="pikk-notif-hero-art" aria-hidden="true">
          <span class="pikk-notif-orbit"></span>
          <span class="pikk-notif-bell">♬</span>
          <span class="pikk-notif-art-label">PIKK ALERTS</span>
        </div>
      </header>
      <div class="pikk-notif-summary" aria-label="Notification settings overview">
        <div><span>Preference controls</span><strong>04</strong></div>
        <div><span>Currently enabled</span><strong id="pikkNotifEnabled">${t} of 4</strong></div>
        <div><span>Storage</span><strong>On this device</strong></div>
      </div>
      <div class="pikk-notif-columns">
        <section class="pikk-notif-panel" aria-labelledby="pikkNotifDiscoverTitle">
          <div class="pikk-notif-panel-head"><span class="pikk-notif-panel-icon" aria-hidden="true">♫</span><div><span class="pikk-notif-kicker">DISCOVER</span><h3 id="pikkNotifDiscoverTitle">Music &amp; Live</h3></div></div>
          ${ls.filter(s=>s.group==="discover").map(s=>Mc(s,e)).join("")}
        </section>
        <section class="pikk-notif-panel" aria-labelledby="pikkNotifSocialTitle">
          <div class="pikk-notif-panel-head"><span class="pikk-notif-panel-icon" aria-hidden="true">✉</span><div><span class="pikk-notif-kicker">YOUR SPACE</span><h3 id="pikkNotifSocialTitle">Social &amp; Focus</h3></div></div>
          ${ls.filter(s=>s.group==="social").map(s=>Mc(s,e)).join("")}
        </section>
      </div>
      <div class="pikk-notif-tools">
        <span>Pause or resume music, live and message preferences without changing Quiet hours. Settings stay on this device.</span>
        <div class="pikk-notif-tool-actions">
          <button class="btn ghost" type="button" id="pikkNotifPause">Pause alerts</button>
          <button class="btn ghost" type="button" id="pikkNotifResume">Resume alerts</button>
          <button class="btn ghost" type="button" id="pikkNotifReset">Restore defaults</button>
        </div>
      </div>
      <p class="pikk-notif-save-status" id="pikkNotifStatus" role="status" aria-live="polite">Preferences are saved locally. Real push delivery is not connected in this demo.</p>
      <section class="pikk-notif-roadmap" aria-label="Upcoming live subscriber alerts">
        <div><span class="pikk-notif-kicker">IN DEVELOPMENT</span><h3>New Subscriber Live Alerts</h3><p>Animated username and membership-tier popups, sound controls, durations, and a streamer activity inbox are planned. Confirmed subscription event integration is not available yet.</p></div>
        <span class="pikk-notif-planned">Coming soon</span>
      </section>
    </div>`,{lead:"Music, live and social preferences · browser-local demo."})}function _0(e){var a,i,n;const t=e.querySelector("#notifPrefs");if(!t)return;const s=o=>{const r=["releases","lives","messages"];Qn(Object.fromEntries(r.map(p=>[p,o]))),t.querySelectorAll("input[data-k]").forEach(p=>{r.includes(p.dataset.k)&&(p.checked=o)});const c=D().notifications||{},d=ls.filter(p=>!!c[p.key]).length,u=t.querySelector("#pikkNotifEnabled");u&&(u.textContent=`${d} of 4`);const m=t.querySelector("#pikkNotifStatus");m&&(m.textContent=o?"Music, live and message preferences resumed on this device. Real push delivery is not connected.":"Music, live and message preferences paused on this device. Real push delivery is not connected."),g(o?"Alerts resumed":"Alerts paused")};(a=t.querySelector("#pikkNotifPause"))==null||a.addEventListener("click",()=>s(!1)),(i=t.querySelector("#pikkNotifResume"))==null||i.addEventListener("click",()=>s(!0)),(n=t.querySelector("#pikkNotifReset"))==null||n.addEventListener("click",()=>{Qn(Ic),t.querySelectorAll("input[data-k]").forEach(c=>{c.checked=Ic[c.dataset.k]});const o=t.querySelector("#pikkNotifEnabled");o&&(o.textContent="3 of 4");const r=t.querySelector("#pikkNotifStatus");r&&(r.textContent="Notification preferences restored to defaults on this device."),g("Defaults restored")}),t.querySelectorAll("input[data-k]").forEach(o=>{o.addEventListener("change",()=>{const r=o.dataset.k;if(!ls.some(p=>p.key===r))return;Qn({[r]:o.checked});const c=D().notifications||{},d=ls.filter(p=>!!c[p.key]).length,u=t.querySelector("#pikkNotifEnabled");u&&(u.textContent=`${d} of 4`);const m=t.querySelector("#pikkNotifStatus");m&&(m.textContent=`${ls.find(p=>p.key===r).title} preference saved on this device.`),g("Preference saved")})})}function ss(){H("#/wallet")}function Z(e){return"$"+Number(e||0).toFixed(2)}function bi(e){return Number(e||0).toLocaleString()}const D0={pending:"Pending",completed:"Completed",rejected:"Rejected"};function O0(){const{wallet:e,user:t,coins:s}=D(),a=e||{balance:0,history:[]},i=Qs(),n=[...(s==null?void 0:s.history)||[]].slice(0,10),o=gh(),r=Oa(),c=ho().filter($=>$.count>0),d=Sd(t==null?void 0:t.id),u=[...a.history||[]].slice(-12).reverse(),m=[...r.earnings||[]].slice(0,20),p=r.payouts||[],f=p.find($=>$.status==="pending"),v=!f&&r.available>=r.threshold,b=r.verification==="demo_verified",y=u.length>0?`<ul class="list-plain">${u.map($=>`<li>
          <span>${l($.note||"Entry")}<br/><span class="muted" style="font-size:12px">${z($.at)}</span></span>
          <strong style="color:${Number($.amount)>=0?"var(--ok,#6dffb0)":"inherit"}">${Number($.amount)>=0?"+":""}${Z($.amount)}</strong>
        </li>`).join("")}</ul>`:'<p class="muted" style="margin:0">No fan USD credit activity yet.</p>',k=o.map($=>{const _=`pack_${$.coins}`;return`<button type="button" class="card coin-pack-btn" data-coins="${$.coins}" id="${l(_)}" style="text-align:left;cursor:pointer;margin:0;padding:12px;border:1px solid rgba(255,255,255,.08);background:#12121a">
        <div style="font-size:20px;font-weight:900">${bi($.coins)} <span class="muted" style="font-size:13px;font-weight:600">coins</span></div>
        <div class="muted" style="font-size:13px;margin-top:4px">${Z($.usd)} · TEST MODE</div>
        <div style="margin-top:8px"><span class="chip">Buy · demo credit</span></div>
      </button>`}).join(""),S=n.length>0?`<ul class="list-plain">${n.map($=>{const _=Number($.amount)||0;return`<li>
          <span>${l($.note||"Coins")}<br/><span class="muted" style="font-size:12px">${z($.at)}</span></span>
          <strong style="color:${_>=0?"var(--ok,#6dffb0)":"inherit"}">${_>=0?"+":""}${bi(_)}</strong>
        </li>`}).join("")}</ul>`:'<p class="muted" style="margin:0">No coin purchases or gifts yet. Buy a pack below for Live gifts.</p>',E=d.length>0?`<ul class="list-plain">${d.slice(0,8).map($=>`<li>
          <span>
            <strong>${l($.note||$.label||"Live gift")}</strong>
            <span class="chip">80/20 NET</span>
            ${$.giftSlug?`<span class="chip">${l($.giftSlug)}</span>`:""}
            <br/><span class="muted" style="font-size:12px">gross ${Z($.gross)} · fees ${Z($.fees)} · net ${Z($.net)} · ${z($.at)}</span>
          </span>
          <span style="text-align:right;font-size:13px">
            <strong>${Z($.creatorShare)}</strong><br/>
            <span class="muted">PIKK ${Z($.dbsShare)}</span>
          </span>
        </li>`).join("")}</ul>
        <p class="muted" style="font-size:12px;margin:8px 0 0">Creator-only split view. Live viewers never see 80/20.</p>`:'<p class="muted" style="margin:0">No coin-gift earnings yet. When viewers send catalog gifts on Live, your <strong>80% of NET</strong> lands here (TEST MODE: listed USD = net, 0% external fee).</p>',w=c.length>0?`<div style="overflow-x:auto">
      <table style="width:100%;border-collapse:collapse;font-size:13px">
        <thead>
          <tr class="muted" style="text-align:left">
            <th style="padding:6px 4px">Source</th>
            <th style="padding:6px 4px">Gross</th>
            <th style="padding:6px 4px">Fees</th>
            <th style="padding:6px 4px">Net</th>
            <th style="padding:6px 4px">You</th>
            <th style="padding:6px 4px">PIKK</th>
          </tr>
        </thead>
        <tbody>
          ${c.map($=>`<tr style="border-top:1px solid rgba(255,255,255,.06)">
            <td style="padding:8px 4px"><strong>${l($.label)}</strong><br/><span class="muted" style="font-size:11px">${$.creatorPct}/${$.dbsPct} · ${$.count} line${$.count===1?"":"s"}</span></td>
            <td style="padding:8px 4px">${Z($.gross)}</td>
            <td style="padding:8px 4px">${Z($.fees)}</td>
            <td style="padding:8px 4px">${Z($.net)}</td>
            <td style="padding:8px 4px"><strong>${Z($.creatorShare)}</strong></td>
            <td style="padding:8px 4px">${Z($.dbsShare)}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
    <p class="muted" style="font-size:12px;margin:8px 0 0">Default fees = demo 2.9% + $0.30. <strong>Live catalog gifts (t185u)</strong> treat listed USD as NET (fees $0) then 80/20. Seeded rows labeled in ledger.</p>`:'<p class="muted" style="margin:0">No creator earnings yet. Load demo earnings or receive Live tips/gifts.</p>',C=m.length>0?`<ul class="list-plain">${m.map($=>`<li>
          <span>
            <strong>${l($.label)}</strong>
            ${$.payoutId?'<span class="chip">In payout</span>':'<span class="chip">Open</span>'}
            ${$.source==="seed"?'<span class="chip">Demo seed</span>':""}
            ${$.source==="live_gift"?'<span class="chip">Coin gift</span>':""}
            <br/><span class="muted" style="font-size:12px">${l($.note)} · ${z($.at)}</span>
          </span>
          <span style="text-align:right;font-size:13px">
            <strong>${Z($.creatorShare)}</strong><br/>
            <span class="muted">gross ${Z($.gross)}</span>
          </span>
        </li>`).join("")}</ul>`:"",I=p.length>0?p.map($=>`<div class="card" style="margin:0 0 10px;background:#12121a" data-payout="${l($.id)}">
        <div class="row wrap">
          <strong>${Z($.amount)}</strong>
          <span class="chip">${l(D0[$.status]||$.status)}</span>
          <span class="muted spacer" style="text-align:right;font-size:12px">${z($.at)}</span>
        </div>
        <p class="muted" style="margin:6px 0;font-size:12px">${l($.note||"Payout")} · ${($.earningIds||[]).length} earning line(s)</p>
        ${$.status==="pending"?`<div class="row wrap">
                <button class="btn primary payout-status" data-id="${l($.id)}" data-status="completed">Mark completed · demo</button>
                <button class="btn ghost payout-status" data-id="${l($.id)}" data-status="rejected">Reject · release hold</button>
              </div>`:$.reviewedAt?`<p class="muted" style="margin:0;font-size:12px">Reviewed ${z($.reviewedAt)}</p>`:""}
      </div>`).join(""):'<p class="muted">No payout requests yet.</p>',A=`
    <div class="pikk-wallet-studio">
      <header class="pikk-wallet-hero" aria-label="PIKK Wallet overview">
        <div>
          <span class="pikk-wallet-eyebrow">PIKK · CREATOR & FAN WALLET</span>
          <h2>Your balance.<br/><em>Your next move.</em></h2>
          <p>Keep gift coins, fan credits and creator earnings in one clear place. All activity here is demo-only until payments and verification are connected.</p>
          <div class="pikk-wallet-hero-actions">
            <a class="btn" href="#/earnings">Creator earnings</a>
            <a class="btn ghost" href="#/live">Explore Live</a>
          </div>
        </div>
        <div class="pikk-wallet-hero-art" aria-hidden="true"><strong>◈</strong><small>PIKK WALLET</small></div>
      </header>
      <section class="pikk-wallet-metrics" aria-label="Wallet balance overview">
        <div class="pikk-wallet-metric"><span>Gift coins</span><strong>${bi(i)}</strong><small>Live gifting · demo</small></div>
        <div class="pikk-wallet-metric"><span>Fan USD credits</span><strong>${Z(a.balance)}</strong><small>Tips and requests · demo</small></div>
        <div class="pikk-wallet-metric"><span>Creator available</span><strong>${Z(r.available)}</strong><small>Eligible balance · demo</small></div>
        <div class="pikk-wallet-metric"><span>Creator on hold</span><strong>${Z(r.holds)}</strong><small>Payout review · demo</small></div>
      </section>
    <div class="card">
      <div class="row wrap">
        <span class="chip">TEST MODE · not real money</span>
        <span class="chip">${b?"Identity / tax · demo verified":"Identity / tax verification · demo"}</span>
        <button class="btn ghost" id="cwVerify" style="margin-left:auto">${b?"Clear demo verify":"Mark verified · demo"}</button>
      </div>
      <p class="muted" style="margin:10px 0 0;font-size:13px">Fan <strong>coins</strong> (Live gifts) stay separate from fan USD credits and creator redeemable balances. No real processors, KYC, or charges.</p>
    </div>

    <div class="card" id="wallet-coins">
      <div class="row wrap">
        <h3 style="margin:0">Gift coins</h3>
        <span class="chip">t185u · 100 coins = $2</span>
        <span class="chip">TEST MODE</span>
      </div>
      <div style="font-size:32px;font-weight:900;margin-top:8px">${bi(i)} <span class="muted" style="font-size:16px;font-weight:600">coins</span></div>
      <p class="muted" style="margin:4px 0 12px">≈ ${Z(i*.02)} · stored in <code>dbs_v1.coins</code> (not USD <code>wallet</code>). Used for Live gift tray.</p>
      <h4 style="margin:0 0 8px;font-size:14px">Buy coin pack</h4>
      <div class="grid-2" style="gap:10px">${k}</div>
      <p class="muted" style="font-size:12px;margin:10px 0 0">No discounts · packs ${kn.map($=>`${$.coins}/$${$.usd}`).join(" · ")}. Demo credit only — no payment processor.</p>
      <h4 style="margin:16px 0 8px;font-size:14px">Recent coin activity</h4>
      ${S}
      <div class="row wrap" style="margin-top:12px">
        <a class="btn ghost" href="#/live">Go to Live · send gifts</a>
        <a class="btn ghost" href="#/earnings?cat=gifts">Gift earnings</a>
      </div>
    </div>

    <div class="card">
      <h3>Fan spendable USD credits</h3>
      <div style="font-size:32px;font-weight:900">${Z(a.balance)}</div>
      <p class="muted" style="margin:4px 0 12px">Tips &amp; song requests on this device (<code>dbs_v1.wallet</code>). Separate from gift coins.</p>
      <div class="row wrap">
        <button class="btn primary" id="fanCredit5">Add $5 demo credit</button>
        <button class="btn" id="fanCredit25">Add $25</button>
        <a class="btn ghost" href="#/live">Go to Live</a>
      </div>
      <h4 style="margin:16px 0 8px;font-size:14px">Recent fan USD activity</h4>
      ${y}
    </div>

    <div class="card">
      <h3>Creator redeemable balance</h3>
      <div class="grid-2">
        <div>
          <p class="muted" style="margin:0;font-size:12px">Available to payout</p>
          <div style="font-size:28px;font-weight:900">${Z(r.available)}</div>
        </div>
        <div>
          <p class="muted" style="margin:0;font-size:12px">Holds / in review</p>
          <div style="font-size:28px;font-weight:900">${Z(r.holds)}</div>
        </div>
      </div>
      <div class="row wrap" style="margin-top:10px">
        <span class="chip">Threshold ${Z(r.threshold)}</span>
        <span class="chip">Holds / refunds · demo</span>
        ${f?'<span class="chip">Payout pending</span>':""}
      </div>
      <div class="row wrap" style="margin-top:12px">
        <button class="btn primary" id="cwPayout" ${v?"":"disabled"}>Request payout · TEST MODE</button>
        <button class="btn" id="cwSeed">${(r.earnings||[]).length?"Reload demo earnings":"Load demo earnings"}</button>
        <a class="btn ghost" href="#/earnings">Earnings overview</a>
      </div>
      ${v?'<p class="muted" style="margin:10px 0 0;font-size:12px">Moves available → holds and locks those earning lines until completed or rejected.</p>':`<p class="muted" style="margin:10px 0 0;font-size:12px">${f?"Finish or reject the pending payout before requesting another (anti double-payout).":`Need at least ${Z(r.threshold)} available · currently ${Z(r.available)}.`}</p>`}
      <p class="chip" style="margin-top:10px">Signed in as ${l((t==null?void 0:t.username)||"guest")}</p>
    </div>

    <div class="card" id="wallet-gift-earnings">
      <h3>Live gift earnings · creator view</h3>
      <p class="muted" style="margin:0 0 10px;font-size:13px">80% creator / 20% PIKK on NET catalog gifts. Not shown on Live / gift tray.</p>
      ${E}
    </div>

    <div class="card">
      <h3>Earnings breakdown</h3>
      <p class="muted" style="margin:0 0 10px">Gifts, tips, subscriptions, referrals, Clippers, sponsorships, merch/affiliate — gross → fees → net → creator% / PIKK%.</p>
      ${w}
      ${C?`<h4 style="margin:16px 0 8px;font-size:14px">Ledger (recent)</h4>${C}`:""}
    </div>

    <div class="card">
      <h3>Payout history</h3>
      <p class="muted" style="margin:0 0 10px">On-device demo approve / reject. Completed funds leave holds; rejected releases hold and untags earnings.</p>
      ${I}
    </div>
    </div>
  `;return L("Wallet & Payouts",A,{lead:"Creator Wallet & Payout Center · gift coins + fan USD · TEST MODE."})}function q0(e){var t,s,a,i,n;e.querySelectorAll(".coin-pack-btn").forEach(o=>{o.addEventListener("click",()=>{const r=Number(o.dataset.coins),c=wd(r);if((c==null?void 0:c.error)==="bad_package")return g("Unknown pack");if(c!=null&&c.error)return g("Could not buy coins");g(`+${r.toLocaleString()} coins · TEST MODE`),ss()})}),(t=e.querySelector("#fanCredit5"))==null||t.addEventListener("click",()=>{Er(5,"Demo credit +$5"),g("+$5 fan credits"),ss()}),(s=e.querySelector("#fanCredit25"))==null||s.addEventListener("click",()=>{Er(25,"Demo credit +$25"),g("+$25 fan credits"),ss()}),(a=e.querySelector("#cwSeed"))==null||a.addEventListener("click",()=>{const o=(Oa().earnings||[]).length>0,r=Pd({force:!0});g(o?"Demo earnings reloaded":`Loaded ${r.seeded||0} demo lines`),ss()}),(i=e.querySelector("#cwPayout"))==null||i.addEventListener("click",()=>{const o=Dh();if((o==null?void 0:o.error)==="pending_exists")return g("Payout already pending");if((o==null?void 0:o.error)==="below_threshold")return g("Below payout threshold");if(o!=null&&o.error)return g("Could not request payout");g("Payout requested · held"),ss()}),(n=e.querySelector("#cwVerify"))==null||n.addEventListener("click",()=>{const r=Oa().verification!=="demo_verified";qh(r),g(r?"Demo verified":"Verification cleared"),ss()}),e.querySelectorAll(".payout-status").forEach(o=>{o.addEventListener("click",()=>{const r=Oh(o.dataset.id,o.dataset.status);if(r!=null&&r.error)return g("Could not update payout");g("Payout "+o.dataset.status),ss()})})}function Lc(e){H(e||"#/earnings")}function ue(e){return"$"+Number(e||0).toFixed(2)}const em=[{id:"all",label:"All"},{id:"gifts",label:"Gifts"},{id:"tips",label:"Tips"},{id:"subscriptions",label:"Subscriptions"},{id:"clippers",label:"Clippers"},{id:"referrals",label:"Referrals"},{id:"sponsorships",label:"Sponsorships"},{id:"merch",label:"Merch"}];function tm(){var t;const e=(((t=xe().query)==null?void 0:t.cat)||"all").toLowerCase();return em.some(s=>s.id===e)?e:"all"}function R0(e){return(e||[]).reduce((t,s)=>(t.gross+=Number(s.gross)||0,t.fees+=Number(s.fees)||0,t.net+=Number(s.net)||0,t.creatorShare+=Number(s.creatorShare)||0,t.dbsShare+=Number(s.dbsShare)||0,t),{gross:0,fees:0,net:0,creatorShare:0,dbsShare:0})}function ua(e){return Math.round(Number(e)*100)/100}function K0(){const e=Oa(),t=_h(),s=tm(),a=[...e.earnings||[]].sort((b,y)=>(y.at||0)-(b.at||0)),i=s==="all"?a:a.filter(b=>b.category===s||s==="subscriptions"&&b.category==="paid_content"),n=R0(a),o=ho(),r=Sd(),c=s==="gifts"?`<div class="card" style="margin:0 0 12px;background:#12121a">
      <div class="row wrap">
        <span class="chip">t185u · catalog gifts</span>
        <span class="chip">80% creator / 20% PIKK · NET</span>
        <span class="chip">TEST MODE · listed USD = net</span>
      </div>
      <p class="muted" style="margin:8px 0 0;font-size:13px">Coin gifts from Live use <code>sendLiveGift</code> → creator earnings here. Viewers on Live / gift tray never see this split. ${r.length?`${r.length} gift line(s) on device.`:"Send a catalog gift on an active Live to populate."}</p>
    </div>`:"",d=em.map(b=>{const y=b.id==="all"?"#/earnings":`#/earnings?cat=${b.id}`,k=b.id==="all"?a.length:a.filter(E=>E.category===b.id||b.id==="subscriptions"&&E.category==="paid_content").length,S=s===b.id;return`<a class="chip earn-filter${S?" active":""}" href="${y}" data-cat="${l(b.id)}" style="${S?"outline:1px solid var(--accent,#6dffb0);font-weight:700":""}">${l(b.label)}${k?` · ${k}`:""}</a>`}).join(""),u=Object.entries(t).map(([b,y])=>`<tr style="border-top:1px solid rgba(255,255,255,.06)">
        <td style="padding:8px 4px"><strong>${l(y.label)}</strong><br/><span class="muted" style="font-size:11px">${l(b)}</span></td>
        <td style="padding:8px 4px">${y.creatorPct}%</td>
        <td style="padding:8px 4px">${y.dbsPct}%</td>
      </tr>`).join(""),m=Object.entries(t).map(([b,y])=>`<option value="${l(b)}">${l(y.label)}</option>`).join(""),p=o.filter(b=>b.count>0).length>0?`<div style="overflow-x:auto;margin-top:8px">
      <table style="width:100%;border-collapse:collapse;font-size:13px">
        <thead>
          <tr class="muted" style="text-align:left">
            <th style="padding:6px 4px">Source</th>
            <th style="padding:6px 4px">Gross</th>
            <th style="padding:6px 4px">Fees</th>
            <th style="padding:6px 4px">Net</th>
            <th style="padding:6px 4px">You</th>
            <th style="padding:6px 4px">PIKK</th>
          </tr>
        </thead>
        <tbody>
          ${o.filter(b=>b.count>0).map(b=>`<tr style="border-top:1px solid rgba(255,255,255,.06)">
            <td style="padding:8px 4px"><strong>${l(b.label)}</strong><br/><span class="muted" style="font-size:11px">${b.creatorPct}/${b.dbsPct} · ${b.count} line${b.count===1?"":"s"}</span></td>
            <td style="padding:8px 4px">${ue(b.gross)}</td>
            <td style="padding:8px 4px">${ue(b.fees)}</td>
            <td style="padding:8px 4px">${ue(b.net)}</td>
            <td style="padding:8px 4px"><strong>${ue(b.creatorShare)}</strong></td>
            <td style="padding:8px 4px">${ue(b.dbsShare)}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>`:"",f=i.length>0?`<ul class="list-plain">${i.map(b=>`<li style="align-items:flex-start">
          <span style="flex:1;min-width:0">
            <strong>${l(b.label||b.category)}</strong>
            ${b.payoutId?'<span class="chip">In payout</span>':'<span class="chip">Open</span>'}
            ${b.source==="seed"?'<span class="chip">Demo seed</span>':""}
            <br/><span class="muted" style="font-size:12px">${l(b.note||"")} · ${z(b.at)}</span>
            <br/><span class="muted" style="font-size:11px">gross ${ue(b.gross)} → fees ${ue(b.fees)} → net ${ue(b.net)} · creator ${b.creatorPct}% / PIKK ${b.dbsPct}%</span>
          </span>
          <span style="text-align:right;font-size:13px;white-space:nowrap">
            <strong>${ue(b.creatorShare)}</strong><br/>
            <span class="muted">PIKK ${ue(b.dbsShare)}</span>
          </span>
        </li>`).join("")}</ul>`:a.length===0?`<p class="muted" style="margin:0 0 12px">No earnings yet. Load demo lines or record a single demo earning below.</p>
           <button class="btn primary" id="earnSeed">Load demo earnings</button>`:'<p class="muted" style="margin:0">No lines in this category. <a href="#/earnings">Show all</a></p>',v=`
    <section class="pikk-earnings-hero" aria-label="Creator earnings overview">
      <div class="pikk-earnings-hero-copy">
        <span class="pikk-earnings-eyebrow">PIKK CREATOR STUDIO · ANALYTICS PREVIEW</span>
        <h2>Your work. <em>Your earnings.</em></h2>
        <p>Track your creator share across gifts, subscriptions, tips and more in one place. Every amount shown here is browser-local demo data, not a real balance.</p>
        <div class="pikk-earnings-hero-actions">
          <a class="btn primary" href="#/wallet">Open Wallet</a>
          <a class="btn ghost" href="#/music">Explore Music</a>
        </div>
      </div>
      <div class="pikk-earnings-hero-art" aria-hidden="true">
        <span class="pikk-earnings-hero-orbit"></span>
        <span class="pikk-earnings-hero-symbol">PIKK</span>
        <span class="pikk-earnings-hero-mini">CREATOR STUDIO</span>
      </div>
    </section>
    <div class="pikk-earnings-dashboard">
    <div class="card pikk-earnings-intro">
      <div class="row wrap">
        <span class="chip">TEST MODE · not real money</span>
        <span class="chip">Analytics &amp; ledger · payouts on Wallet</span>
      </div>
      <p class="muted" style="margin:10px 0 0;font-size:13px">Transparent breakdown of clipping, referrals, merch affiliates, subscriptions, gifts, and tips — with PIKK commission splits. Request payouts on <a href="#/wallet">Wallet</a>.</p>
    </div>

    <div class="card pikk-earnings-summary">
      <h3>Summary</h3>
      <div class="grid-2">
        <div>
          <p class="muted" style="margin:0;font-size:12px">Available to payout</p>
          <div style="font-size:26px;font-weight:900">${ue(e.available)}</div>
        </div>
        <div>
          <p class="muted" style="margin:0;font-size:12px">Holds / in review</p>
          <div style="font-size:26px;font-weight:900">${ue(e.holds)}</div>
        </div>
        <div>
          <p class="muted" style="margin:0;font-size:12px">Lifetime creator share</p>
          <div style="font-size:22px;font-weight:800">${ue(ua(n.creatorShare))}</div>
        </div>
        <div>
          <p class="muted" style="margin:0;font-size:12px">Lifetime PIKK share</p>
          <div style="font-size:22px;font-weight:800">${ue(ua(n.dbsShare))}</div>
        </div>
      </div>
      <div class="row wrap" style="margin-top:10px">
        <span class="chip">Lifetime gross ${ue(ua(n.gross))}</span>
        <span class="chip">Fees ${ue(ua(n.fees))}</span>
        <span class="chip">Net ${ue(ua(n.net))}</span>
        <span class="chip">Threshold ${ue(e.threshold)}</span>
      </div>
      <div class="row wrap" style="margin-top:12px">
        <a class="btn primary" href="#/wallet">Open Wallet &amp; request payout</a>
        <button class="btn" id="earnSeed">${a.length?"Reload demo earnings":"Load demo earnings"}</button>
      </div>
    </div>

    <div class="card">
      <h3>Commission rates · TEST MODE</h3>
      <p class="muted" style="margin:0 0 10px;font-size:13px">Admin-adjustable examples. Default fees (2.9% + $0.30) apply to gross first; splits apply to eligible net. <strong>Live catalog gifts</strong> (t185u): listed USD treated as net (0% external fee chip) then <strong>80/20</strong>. Optional 85/15 is not enabled.</p>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13px">
          <thead>
            <tr class="muted" style="text-align:left">
              <th style="padding:6px 4px">Category</th>
              <th style="padding:6px 4px">Creator %</th>
              <th style="padding:6px 4px">PIKK %</th>
            </tr>
          </thead>
          <tbody>${u}</tbody>
        </table>
      </div>
      ${p?`<h4 style="margin:16px 0 0;font-size:14px">Totals by source (this device)</h4>${p}`:""}
    </div>

    <div class="card">
      <h3>Earnings ledger</h3>
      ${c}
      <div class="row wrap" style="margin:0 0 12px;gap:6px">${d}</div>
      ${f}
    </div>

    <div class="card">
      <h3>Record demo earning</h3>
      <p class="muted" style="margin:0 0 10px;font-size:13px">Adds one line via <code>creditCreatorEarning</code> (same shape as Wallet / Live tips). Not a real charge.</p>
      <form id="earnDemoForm" style="display:grid;gap:10px;max-width:420px">
        <div class="field"><label>Category</label><select name="category" id="earnCat">${m}</select></div>
        <div class="field"><label>Gross amount (USD)</label><input name="gross" id="earnGross" type="number" min="0.01" step="0.01" value="10" required /></div>
        <div class="field"><label>Note (optional)</label><input name="note" id="earnNote" type="text" maxlength="120" placeholder="Manual demo earning" /></div>
        <button class="btn primary" type="submit">Record demo earning</button>
      </form>
    </div>
    </div>
  `;return L("Creator Earnings",v,{lead:"Rewards, commissions & ledger · TEST MODE · payouts on Wallet (§27)."})}function N0(e){var t,s;(t=e.querySelector("#earnSeed"))==null||t.addEventListener("click",()=>{const a=(Oa().earnings||[]).length>0,i=Pd({force:!0});g(a?"Demo earnings reloaded":`Loaded ${i.seeded||0} demo lines`),Lc(_c(tm()))}),(s=e.querySelector("#earnDemoForm"))==null||s.addEventListener("submit",a=>{var c,d,u;a.preventDefault();const i=((c=e.querySelector("#earnCat"))==null?void 0:c.value)||"tips",n=Number((d=e.querySelector("#earnGross"))==null?void 0:d.value),o=(((u=e.querySelector("#earnNote"))==null?void 0:u.value)||"").trim()||"Manual demo earning";if(!(n>0))return g("Enter a positive gross amount");const r=mo({category:i,gross:n,note:o,source:"manual_demo"});g(`Recorded ${ue(r.creatorShare)} creator share`),Lc(_c(i))})}function _c(e){return!e||e==="all"?"#/earnings":`#/earnings?cat=${e}`}function as(){H("#/missions")}const Dc={song:"Song",album:"Album",video:"Video",live:"Livestream",app:"DBS App",interview:"Interview"};function B0(e){return"$"+Number(e||0).toFixed(0)}function j0(e){const t=Number(e)||0;if(!t)return"No deadline";const s=t-Date.now();if(s<0)return`Ended ${Math.ceil(-s/864e5)}d ago`;const a=Math.ceil(s/864e5);return a<=1?"Due today / tomorrow":`${a}d left`}function F0(e=14){return new Date(Date.now()+e*864e5).toISOString().slice(0,10)}function yi(){const{user:e}=D();if(e)return e;const t=Va("DemoCreator");return g("Signed in as DemoCreator · local demo"),t||D().user}function U0(){const{user:e}=D(),t=En().sort((u,m)=>(m.createdAt||0)-(u.createdAt||0)),s=t.filter(u=>u.status==="active"||u.status==="paused"),a=t.filter(u=>u.status==="ended"||u.status==="draft"),i=new Set(t.flatMap(u=>(u.participants||[]).map(m=>m.userId).filter(Boolean))).size,n=t.reduce((u,m)=>u+(m.submissions||[]).length,0),o=u=>{const m=u.fundSource==="third_party"?'<span class="chip">20% management fee · disclosed</span>':'<span class="chip">DBS-funded · marketing expense</span>',p=Sf(u.id),f=e&&(u.participants||[]).some(S=>S.userId===e.id),v=(u.submissions||[]).filter(S=>e&&S.userId===e.id),b=p.length>0?p.slice(0,8).map((S,E)=>`<tr style="border-top:1px solid rgba(255,255,255,.06)">
              <td style="padding:6px 4px">${E+1}</td>
              <td style="padding:6px 4px"><strong>${l(S.username)}</strong>
                ${S.referralCode?`<br/><span class="muted" style="font-size:11px">${l(S.referralCode)}</span>`:""}
              </td>
              <td style="padding:6px 4px">${S.score}</td>
              <td style="padding:6px 4px">${S.submissions}</td>
            </tr>`).join(""):'<tr><td colspan="4" class="muted" style="padding:8px 4px">No participants yet — join to appear on the board.</td></tr>',y=(u.submissions||[]).length>0?`<ul class="list-plain" style="margin-top:8px">${(u.submissions||[]).slice(0,5).map(S=>`<li style="align-items:flex-start">
              <span style="flex:1;min-width:0">
                <strong>${l(S.username)}</strong>
                <span class="chip">${l(S.status||"pending")}</span>
                <br/><span style="font-size:13px">${l(S.proof)}</span>
                <br/><span class="muted" style="font-size:11px">${z(S.at)} · Manual review</span>
              </span>
            </li>`).join("")}</ul>`:'<p class="muted" style="margin:8px 0 0;font-size:13px">No proof submissions yet.</p>',k=u.status==="active"?`<div class="row wrap" style="margin-top:10px;gap:8px">
            ${f?`<span class="chip">Joined</span>
                   <button class="btn" data-bump="${l(u.id)}">+5 demo points</button>`:`<button class="btn primary" data-join="${l(u.id)}">Join mission</button>`}
            <button class="btn ghost" data-status="${l(u.id)}" data-next="paused">Pause</button>
            <button class="btn ghost" data-status="${l(u.id)}" data-next="ended">End mission</button>
          </div>
          ${f?`<form class="msn-proof" data-id="${l(u.id)}" style="display:grid;gap:8px;margin-top:12px;max-width:480px">
                  <div class="field"><label>Submit proof (URL or note)</label>
                    <input name="proof" placeholder="https://… or clip description" maxlength="400" required />
                  </div>
                  <button class="btn" type="submit">Submit for review · +10 pts</button>
                </form>`:""}`:u.status==="paused"?`<div class="row wrap" style="margin-top:10px;gap:8px">
              <button class="btn primary" data-status="${l(u.id)}" data-next="active">Resume</button>
              <button class="btn ghost" data-status="${l(u.id)}" data-next="ended">End mission</button>
            </div>`:`<div class="row wrap" style="margin-top:10px"><span class="chip">Archive · ${l(u.status)}</span></div>`;return`<article class="card pikk-mission-card" data-mission="${l(u.id)}">
      <div class="row wrap">
        <span class="chip">${l(Dc[u.promoteType]||u.promoteType)}</span>
        <span class="chip">${l(u.status)}</span>
        <span class="chip">Budget ${B0(u.budget)}</span>
        <span class="chip">${l(j0(u.deadline))}</span>
        ${m}
        <span class="muted spacer" style="text-align:right;font-size:12px">${z(u.createdAt)}</span>
      </div>
      <h3 style="margin:10px 0 4px">${l(u.title)}</h3>
      <p class="muted" style="margin:0 0 6px;font-size:13px">${l(u.reward||"")}</p>
      <p class="muted" style="margin:0;font-size:12px">
        Fund: <strong>${u.fundSource==="third_party"?"Third-party":"DBS"}</strong>
        ${u.fundSource==="third_party"?" · 20% management fee (disclosed)":" · not a creator commission — marketing expense"}
        · ${(u.participants||[]).length} joined · ${(u.submissions||[]).length} submissions
        ${f?` · your proofs: ${v.length}`:""}
      </p>
      ${k}
      <h4 style="margin:16px 0 6px;font-size:14px">Rankings · demo score</h4>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13px">
          <thead>
            <tr class="muted" style="text-align:left">
              <th style="padding:6px 4px">#</th>
              <th style="padding:6px 4px">Creator</th>
              <th style="padding:6px 4px">Score</th>
              <th style="padding:6px 4px">Subs</th>
            </tr>
          </thead>
          <tbody>${b}</tbody>
        </table>
      </div>
      <h4 style="margin:14px 0 0;font-size:14px">Submissions</h4>
      ${y}
    </article>`},r=s.length?s.map(o).join(""):t.length?'<div class="card"><p class="muted" style="margin:0">No active or paused missions. Create one or resume from archive.</p></div>':"",c=a.length>0?`<div class="card"><h3>Archive</h3>${a.map(o).join("")}</div>`:"",d=`
    <div class="pikk-missions-studio">
      <section class="pikk-missions-hero" aria-label="PIKK Missions Studio overview">
        <p class="pikk-missions-kicker">PIKK CREATOR STUDIO · PROMOTIONAL CAMPAIGNS</p>
        <h2>Make your next <span>move count.</span></h2>
        <p>Explore creator missions, share your work and track demo rankings. Campaign budgets and points are examples, not real earnings.</p>
        <div class="pikk-missions-stats" aria-label="Current demo mission totals">
          <div class="pikk-missions-stat"><strong>${s.length}</strong><span>Open / paused</span></div>
          <div class="pikk-missions-stat"><strong>${i}</strong><span>Demo creators</span></div>
          <div class="pikk-missions-stat"><strong>${n}</strong><span>Proof submissions</span></div>
        </div>
        <span class="pikk-missions-mode">TEST MODE · NO REAL PAYOUTS</span>
      </section>
    <div class="card pikk-missions-intro">
      <div class="row wrap">
        <span class="chip">TEST MODE · not real money</span>
        <span class="chip">Manual review · TEST MODE — no auto fraud API</span>
        <span class="chip">Signed in as ${l((e==null?void 0:e.username)||"guest")}</span>
      </div>
      <p class="muted" style="margin:10px 0 0;font-size:13px">
        Admin-created missions promoting songs, albums, interviews, videos, livestreams, and the DBS app.
        Budgets, deadlines, creator participation, rankings, and verified payouts (demo).
        Third-party-funded campaigns disclose a <strong>20% management fee</strong>; DBS-funded campaigns are a marketing expense (not a commission).
      </p>
      <div class="row wrap" style="margin-top:12px;gap:8px">
        <button class="btn" id="msnSeed">${t.length?"Reload demo missions":"Load demo missions"}</button>
        ${e?"":'<button class="btn primary" id="msnSignIn">Sign in · demo</button>'}
      </div>
    </div>

    <section class="pikk-missions-list" aria-label="Available campaigns">${r}</section>

    <div class="card pikk-missions-create">
      <h3>Create mission · demo admin</h3>
      <p class="muted" style="margin:0 0 10px;font-size:13px">Stored in <code>dbs_v1.missions</code>. No real charges or fraud API.</p>
      <form id="msnCreate" style="display:grid;gap:10px;max-width:520px">
        <div class="field"><label>Title *</label><input name="title" id="msnTitle" required maxlength="120" placeholder="Push Long Story Short" /></div>
        <div class="grid-2">
          <div class="field"><label>Promote type</label>
            <select name="promoteType" id="msnType">
              ${Object.entries(Dc).map(([u,m])=>`<option value="${u}">${l(m)}</option>`).join("")}
            </select>
          </div>
          <div class="field"><label>Budget (USD)</label><input name="budget" id="msnBudget" type="number" min="0" step="1" value="500" /></div>
        </div>
        <div class="grid-2">
          <div class="field"><label>Deadline</label><input name="deadline" id="msnDeadline" type="date" value="${F0(14)}" /></div>
          <div class="field"><label>Fund source</label>
            <select name="fundSource" id="msnFund">
              <option value="dbs">DBS-funded (marketing expense)</option>
              <option value="third_party">Third-party (20% mgmt fee)</option>
            </select>
          </div>
        </div>
        <div class="field"><label>Reward blurb</label><input name="reward" id="msnReward" maxlength="200" placeholder="e.g. Top 3 share demo pot" /></div>
        <button class="btn primary" type="submit">Create active mission</button>
      </form>
    </div>

    <section class="pikk-missions-archive">${c}</section>
    </div>
  `;return L("Missions",d,{lead:"Promotional campaigns · Clippers & creators · TEST MODE (§6)."})}function G0(e){var t,s,a;(t=e.querySelector("#msnSeed"))==null||t.addEventListener("click",()=>{const i=En().length>0,n=$f({force:!0});g(i?"Demo missions reloaded":`Loaded ${n.seeded||0} demo missions`),as()}),(s=e.querySelector("#msnSignIn"))==null||s.addEventListener("click",()=>{yi(),as()}),(a=e.querySelector("#msnCreate"))==null||a.addEventListener("submit",i=>{var p,f,v,b,y,k;i.preventDefault();const n=((p=e.querySelector("#msnTitle"))==null?void 0:p.value)||"",o=((f=e.querySelector("#msnType"))==null?void 0:f.value)||"app",r=Number((v=e.querySelector("#msnBudget"))==null?void 0:v.value)||0,c=((b=e.querySelector("#msnDeadline"))==null?void 0:b.value)||"",d=((y=e.querySelector("#msnFund"))==null?void 0:y.value)||"dbs",u=((k=e.querySelector("#msnReward"))==null?void 0:k.value)||"",m=vf({title:n,promoteType:o,budget:r,deadline:c,fundSource:d,reward:u,status:"active"});if(m.error)return g("Title required");g(`Mission created · ${m.title}`),as()}),e.querySelectorAll("[data-join]").forEach(i=>{i.addEventListener("click",()=>{yi();const n=i.getAttribute("data-join"),o=yf(n);if(o.error==="signin")return g("Sign in required");if(o.error==="already_joined")return g("Already joined");if(o.error==="not_active")return g("Mission not active");if(o.error)return g("Could not join");g("Joined mission · referral code assigned"),as()})}),e.querySelectorAll("[data-bump]").forEach(i=>{i.addEventListener("click",()=>{yi();const n=i.getAttribute("data-bump"),o=wf(n,5);if(o.error)return g(o.error==="not_joined"?"Join first":"Bump failed");g("+5 demo points"),as()})}),e.querySelectorAll("[data-status]").forEach(i=>{i.addEventListener("click",()=>{const n=i.getAttribute("data-status"),o=i.getAttribute("data-next");if(bf(n,o).error)return g("Status update failed");g(`Mission → ${o}`),as()})}),e.querySelectorAll("form.msn-proof").forEach(i=>{i.addEventListener("submit",n=>{var d;n.preventDefault(),yi();const o=i.getAttribute("data-id"),r=((d=i.querySelector('[name="proof"]'))==null?void 0:d.value)||"",c=kf(o,{proof:r});if(c.error==="required")return g("Enter a URL or note");if(c.error==="not_joined")return g("Join first");if(c.error==="not_active")return g("Mission not active");if(c.error)return g("Submit failed");g("Proof submitted · pending manual review · +10 pts"),as()})})}const V0="AL:Alabama,AK:Alaska,AZ:Arizona,AR:Arkansas,CA:California,CO:Colorado,CT:Connecticut,DE:Delaware,FL:Florida,GA:Georgia,HI:Hawaii,ID:Idaho,IL:Illinois,IN:Indiana,IA:Iowa,KS:Kansas,KY:Kentucky,LA:Louisiana,ME:Maine,MD:Maryland,MA:Massachusetts,MI:Michigan,MN:Minnesota,MS:Mississippi,MO:Missouri,MT:Montana,NE:Nebraska,NV:Nevada,NH:New Hampshire,NJ:New Jersey,NM:New Mexico,NY:New York,NC:North Carolina,ND:North Dakota,OH:Ohio,OK:Oklahoma,OR:Oregon,PA:Pennsylvania,RI:Rhode Island,SC:South Carolina,SD:South Dakota,TN:Tennessee,TX:Texas,UT:Utah,VT:Vermont,VA:Virginia,WA:Washington,WV:West Virginia,WI:Wisconsin,WY:Wyoming,DC:District of Columbia".split(",").map(e=>e.split(":")),H0=new Map(V0.flatMap(([e,t])=>[[e.toLowerCase(),e],[t.toLowerCase(),e]])),Ut=e=>String(e||"").trim().replace(/\s+/g," ").toLowerCase(),Oc=e=>H0.get(Ut(e))||Ut(e),z0=(e,t)=>!t||[e.username,e.bio,e.title,e.text,e.hostName,e.artist,e.type].some(s=>Ut(s).includes(t));function sm({query:e="",keywordQuery:t,locationLabel:s=""}={}){const a=String(t===void 0?e:t).trim(),i=String(s||"").trim();return[a?"for “"+a+"”":"",i?"in "+i:""].filter(Boolean).join(" ")}function qc(e,{city:t="",state:s=""}={}){if(!e||e.locationDiscoverable!==!0||e.private===!0||e.isPrivate===!0)return!1;const a=e.location&&typeof e.location=="object"?e.location:e;return!Ut(a.city)||!Ut(a.state)?!1:(!t||Ut(a.city)===Ut(t))&&(!s||Oc(a.state)===Oc(s))}function W0(e,{city:t="",state:s="",query:a=""}={}){const i=Ut(a),n=p=>qc(p,{city:t,state:s})&&z0(p,i),o=e.exploreDiscoverable===!0&&qc(e.user,{city:t,state:s}),r=Object.values(e.profiles||{}).filter(p=>{var f;return(((f=e.user)==null?void 0:f.id)==null||p.id!==e.user.id||o)&&n(p)});e.exploreDiscoverable===!0&&n(e.user)&&!r.some(p=>p.id===e.user.id)&&r.push(e.user);const c=(e.posts||[]).filter(n),d=(e.catalog||[]).filter(p=>p.published===!0&&n(p)),u=e.live&&!e.live.endedAt&&n(e.live)?[{...e.live,status:"live"}]:[],m=(e.liveHistory||[]).filter(n).map(p=>({...p,status:"ended"}));return{query:String(a||"").trim()||"City & State",keywordQuery:String(a||"").trim(),locationLabel:[t,s].map(p=>String(p||"").trim()).filter(Boolean).join(", "),profiles:r,posts:c,music:d.filter(p=>p.type==="song"||p.type==="album"),videos:d.filter(p=>p.type==="video"),pictures:d.filter(p=>p.type==="picture"),lives:[...u,...m],products:(e.listings||[]).filter(p=>p.active!==!1&&n(p))}}const Y0=[{id:"trending",label:"Trending"},{id:"following",label:"Following"},{id:"discover",label:"Discover"}];function J0(){return!!D().exploreDiscoverable}function Ue({href:e,title:t,meta:s,chip:a}){return`<a class="explore-hit" href="${l(e)}">
    <div>
      <strong>${l(t)}</strong>
      <div class="muted" style="font-size:12px;margin-top:2px">${l(s||"")}</div>
    </div>
    ${a?`<span class="chip">${l(a)}</span>`:""}
  </a>`}function Ot(e,t,s){return t?`<div class="card explore-section">
    <h3>${l(e)}</h3>
    <div class="explore-hits">${t}</div>
  </div>`:`<div class="card explore-section">
      <h3>${l(e)}</h3>
      <p class="muted" style="margin:0">${l(s||"No matches")}</p>
    </div>`}function cn(e){if(!e||!e.query)return`<div class="card" id="exploreResults">
      <p class="muted" style="margin:0">Search creators, fans, songs, albums, videos, posts, livestreams, and products. Exact locations are never indexed.</p>
    </div>`;const t=l(sm(e)),s=e.posts.length+e.profiles.length+e.music.length+e.videos.length+e.lives.length+e.products.length+e.pictures.length;if(!s)return`<div class="card" id="exploreResults">
      <p style="margin:0 0 6px"><strong>No results ${t}</strong></p>
      <p class="muted" style="margin:0">${e.locationLabel?"Only content explicitly opted into city/state discovery can appear here. No matching public location tags are available in this demo.":"Try another keyword, or browse Trending / Discover below. Report spam from a result’s destination page (demo shell)."}</p>
    </div>`;const a=e.posts.slice(0,8).map(p=>Ue({href:"#/posts",title:(p.text||"").slice(0,90)||"Post",meta:`@${p.username||"user"} · ${z(p.at||Date.now())}`,chip:"Post"})).join(""),i=e.profiles.slice(0,8).map(p=>Ue({href:`#/profile/${encodeURIComponent(p.id)}`,title:`@${p.username||p.id}`,meta:(p.bio||"Creator / fan").slice(0,80),chip:p.verified?"Verified":"Profile"})).join(""),n=e.music.slice(0,8).map(p=>Ue({href:"#/music",title:p.title,meta:`${p.artist||"Artist not credited"} · ${p.type}`,chip:p.type==="album"?"Album":"Song"})).join(""),o=e.videos.slice(0,8).map(p=>Ue({href:"#/videos",title:p.title,meta:`${p.artist||"Artist not credited"} · Video catalog`,chip:"Video"})).join(""),r=e.pictures.slice(0,8).map(p=>Ue({href:"#/home",title:p.title,meta:`${p.artist||"Creator not credited"} · picture`,chip:"Picture"})).join(""),c=e.lives.slice(0,8).map(p=>Ue({href:"#/live",title:p.title||"Livestream",meta:`@${p.hostName||"host"} · ${p.status==="live"?"LIVE now":"Ended"}`,chip:p.status==="live"?"Live":"Replay"})).join(""),d=e.products.slice(0,8).map(p=>Ue({href:"#/marketplace",title:p.title,meta:`${p.brand||"Brand"} · ${p.disclosure||"Sponsored"}`,chip:"Ad"})).join(""),u=e.query.toLowerCase(),m=e.locationLabel?"":[..._s.filter(p=>p.title.toLowerCase().includes(u)||p.artist.toLowerCase().includes(u)||u.includes("music")||u.includes("song")||u.includes("album")).map(p=>Ue({href:"#/music",title:p.title,meta:`${p.artist} · ${p.status}`,chip:"Cover"})),...ge.filter(p=>p.title.toLowerCase().includes(u)||(p.artist||"").toLowerCase().includes(u)||u.includes("video")||u.includes("mv")).map(p=>Ue({href:"#/videos",title:p.title,meta:`${p.artist||"Artist not credited"} · Official MV`,chip:"MV"}))].join("");return`<div id="exploreResults">
    <p class="muted" style="margin:0 0 10px">${s} result${s===1?"":"s"} ${t}</p>
    ${Ot("People",i,"No matching creators or fans")}
    ${Ot("Posts",a,"No matching posts")}
    ${Ot("Music (catalog)",n,"No published songs/albums")}
    ${Ot("Videos (catalog)",o,"No published videos")}
    ${Ot("Pictures",r,"No published pictures")}
    ${Ot("Livestreams",c,"No live or history matches")}
    ${Ot("Products / ads",d,"No marketplace listings")}
    ${m?Ot("Music-based picks",m):""}
  </div>`}function Q0(){const e=Nh(10);return e.length?`<div class="section-swipe explore-trend">
    ${e.map(t=>`<a class="preview-card" href="${l(t.href)}">
        <strong>${l(t.title)}</strong>
        <span class="muted">${l(t.subtitle)}${t.score?` · ♥${t.score}`:""}</span>
      </a>`).join("")}
  </div>`:'<p class="muted">Nothing trending yet — like posts or publish catalog items.</p>'}function X0(){const e=D().user;if(!e)return'<div class="card"><p class="muted" style="margin:0">Sign in on <a href="#/profile">Profile</a> to see accounts you follow. Demo only — no exact locations.</p></div>';const t=e.following||[];return t.length?`<div class="card explore-section"><h3>Following</h3><div class="explore-hits">${t.map(a=>{var n;const i=((n=D().profiles)==null?void 0:n[a])||{id:a,username:a};return Ue({href:`#/profile/${encodeURIComponent(i.id)}`,title:`@${i.username||i.id}`,meta:(i.bio||"Following").slice(0,80),chip:"Following"})}).join("")}</div></div>`:`<div class="card"><p class="muted" style="margin:0">You're not following anyone yet. Discover suggested accounts below, then follow from their profile.</p></div>`}function Z0(){const t=Bh().slice(0,8).map(a=>Ue({href:`#/profile/${encodeURIComponent(a.id)}`,title:`@${a.username}`,meta:(a.bio||"Suggested").slice(0,80),chip:a.verified?"Verified":"Suggest"})).join(""),s=_s.map(a=>Ue({href:"#/music",title:a.title,meta:`${a.artist} · music-based`,chip:"Cover"})).join("");return`
    <div class="card">
      <h3>Discoverability (opt-in)</h3>
      <p class="muted" style="margin:0 0 10px">Appear in Explore suggestions. Off by default. No exact locations stored or shown.</p>
      <label class="row" style="gap:8px;align-items:center">
        <input type="checkbox" id="exploreDiscoverable" ${J0()?"checked":""} />
        <span>Make my profile discoverable (TEST MODE)</span>
      </label>
    </div>
    <div class="card explore-section">
      <h3>Suggested accounts</h3>
      <div class="explore-hits">${t||'<p class="muted">No profiles yet</p>'}</div>
    </div>
    <div class="card explore-section">
      <h3>Music-based recommendations</h3>
      <div class="explore-hits">${s}</div>
    </div>
    <div class="card">
      <h3>Safety</h3>
      <p class="muted" style="margin:0">Reporting / filtering shell: open a post or profile and use existing mute / guidelines flows. Explore never shows precise locations.</p>
      <a class="btn ghost" href="#/guidelines" style="margin-top:8px">Community guidelines</a>
    </div>`}function e$(){const e=[["connect","People & communities"],["videos","Watch & listen"],["music","Music"],["create","Create & broadcast"],["games","Games & competition"],["dating","Dating & friendship"],["shop","Shop & support"]],t=new Set;return`<section class="card pikk-explore-directory" aria-label="Explore PIKK sections"><p class="kicker">YOUR WORLD ON PIKK</p><h2>Explore everything</h2><p class="muted">Find the same sections as the main navigation, organized by purpose.</p><nav class="row wrap pikk-explore-jumps" aria-label="Jump to category">${e.map(([s,a])=>`<button type="button" class="btn ghost" data-explore-jump="${l(s)}">${l(a)}</button>`).join("")}</nav>${e.map(([s,a])=>{const i=Dn(s).flatMap(n=>n.items).filter(n=>n.href&&!t.has(n.href)&&t.add(n.href));return i.length?`<section class="pikk-explore-category" id="explore-category-${l(s)}" tabindex="-1"><h3>${l(a)}</h3><div class="grid-2">${i.map(n=>`<a class="preview-card" href="${l(n.href)}"><strong>${l(n.title)}</strong><small class="muted">${l(n.detail)}</small></a>`).join("")}</div></section>`:""}).join("")}<p><a class="btn" href="#/directory">Full PIKK Directory</a></p></section>
 <section class="card" aria-label="Explore media and shopping"><h2>Discover videos, posts & shopping</h2><div style="display:flex;gap:10px;overflow-x:auto;padding-bottom:10px">${Qi.slice(0,6).map(([s,a,i])=>`<a class="preview-card" style="flex:0 0 155px" href="https://www.youtube.com/watch?v=${i}" target="_blank" rel="noopener noreferrer"><img src="https://i.ytimg.com/vi/${i}/mqdefault.jpg" alt="" loading="lazy" style="width:100%;border-radius:8px"/><strong>${l(s)}</strong><small>${l(a)} · YouTube ↗</small></a>`).join("")}</div><div class="grid-2"><a class="preview-card" href="#/posts"><strong>Community posts</strong><small>Browse pictures, videos and discussions</small></a><a class="preview-card" href="#/shop"><strong>PIKK Shop</strong><small>Fashion and merchandise</small></a><a class="preview-card" href="#/live"><strong>Live rooms</strong><small>Explore livestream previews</small></a><a class="preview-card" href="#/money-watch"><strong>Money Watch</strong><small>Markets and business discussions</small></a></div></section>`}function t$(){const e=D().exploreTab||"trending",t=Y0.map(i=>`<button type="button" role="tab" id="explore-tab-${i.id}" aria-controls="explorePanel" aria-selected="${i.id===e}" tabindex="${i.id===e?0:-1}" class="shop-chip${i.id===e?" on":""}" data-explore-tab="${i.id}">${l(i.label)}</button>`).join("");let s="";e==="following"?s=X0():e==="discover"?s=Z0():s=`<div class="card">
      <h3>Trending Across PIKK</h3>
      <p class="muted" style="margin:0 0 10px">High-engagement public posts and seeded demo cards (not a full engagement pipeline).</p>
      ${Q0()}
    </div>
    <div id="exploreResultsWrap">${cn(null)}</div>`;const a=`
    <div class="card explore-search">
      <div class="pikk-search-intro"><p class="kicker">PIKK DISCOVERY</p><h2>Find your next favorite.</h2><p>Search entertainment, creators and communities, or jump straight to a topic.</p></div>
      <div class="field" style="margin-bottom:8px">
        <label for="exploreQ">Search PIKK</label>
        <input id="exploreQ" type="search" autocomplete="off" placeholder="Creators, fans, songs, albums, videos, posts, lives, products…" />
      </div>
      <div class="row wrap" style="gap:8px;margin-bottom:10px">
        <div class="field" style="flex:1 1 160px;min-width:0;margin:0">
          <label for="exploreCity">City (optional)</label>
          <input id="exploreCity" type="text" autocomplete="address-level2" placeholder="Houston" maxlength="80" />
        </div>
        <div class="field" style="flex:1 1 130px;min-width:0;margin:0">
          <label for="exploreState">State (optional)</label>
          <input id="exploreState" type="text" autocomplete="address-level1" placeholder="TX or Texas" maxlength="60" />
        </div>
      </div>
      <div class="row wrap" style="gap:8px">
        <button class="btn primary" type="button" id="exploreGo">Search</button>
        <button class="btn ghost" type="button" id="exploreClear">Clear</button>
      </div>
      <p class="muted" id="exploreSearchStatus" role="status" aria-live="polite" aria-atomic="true" style="margin:8px 0 0;font-size:12px">Ready to search PIKK.</p>
      <p class="muted" style="margin:10px 0 0;font-size:12px">City/state filters search only explicitly opted-in public location tags. Your own profile needs both location and Explore discoverability enabled. Demo data may have none. No GPS, precise addresses, real-time presence or backend.</p>
    </div>
    <div class="shop-chips" style="margin:0 0 12px" role="tablist" aria-label="Explore sections">${t}</div>
    <div id="explorePanel" role="tabpanel" aria-labelledby="explore-tab-${e}">${s}</div>
    ${Rn("explore")}
    ${Ws()}
      ${e$()}
  `;return L("Explore",a,{lead:"Universal search & discovery across PIKK.",badge:"Phase 2 demo"})}function Rc(e,t){var c,d,u,m,p,f,v,b,y;const s=((c=e.querySelector("#exploreCity"))==null?void 0:c.value.trim())||"",a=((d=e.querySelector("#exploreState"))==null?void 0:d.value.trim())||"",i=s||a?W0(D(),{city:s,state:a,query:t}):Kh(t),n=e.querySelector("#exploreResultsWrap");if(n)n.innerHTML=cn(i);else{const k=e.querySelector("#explorePanel");if(k){let S=k.querySelector("#exploreLiveInsert");S||(S=document.createElement("div"),S.id="exploreLiveInsert",k.prepend(S)),S.innerHTML=cn(i)}}const o=(((u=i.posts)==null?void 0:u.length)||0)+(((m=i.profiles)==null?void 0:m.length)||0)+(((p=i.music)==null?void 0:p.length)||0)+(((f=i.videos)==null?void 0:f.length)||0)+(((v=i.lives)==null?void 0:v.length)||0)+(((b=i.products)==null?void 0:b.length)||0)+(((y=i.pictures)==null?void 0:y.length)||0),r=e.querySelector("#exploreSearchStatus");if(r){const k=sm(i);r.textContent=i.query?`${o} result${o===1?"":"s"} ${k||"across PIKK"}.`:"Enter a keyword, city or state to search."}i.query&&g(o?`${o} result(s)`:"No matches")}function s$(e){var m;Ys(e),Kn(e),e.querySelectorAll("[data-explore-jump]").forEach(p=>p.addEventListener("click",()=>{const f=e.querySelector("#explore-category-"+p.dataset.exploreJump);f&&(f.focus({preventScroll:!0}),f.scrollIntoView({block:"start",behavior:"instant"}))}));const t=e.querySelector("#exploreQ"),s=e.querySelector("#exploreGo"),a=e.querySelector("#exploreClear"),i=e.querySelector("#exploreCity"),n=e.querySelector("#exploreState"),o=()=>Rc(e,(t==null?void 0:t.value)||"");s==null||s.addEventListener("click",o);function r(){var v;clearTimeout(c),t&&(t.value=""),i&&(i.value=""),n&&(n.value="");const p=e.querySelector("#exploreResultsWrap");p&&(p.innerHTML=cn(null)),(v=e.querySelector("#exploreLiveInsert"))==null||v.remove();const f=e.querySelector("#exploreSearchStatus");f&&(f.textContent="Ready to search PIKK."),g("Cleared")}a==null||a.addEventListener("click",r);let c;t==null||t.addEventListener("input",()=>{clearTimeout(c),c=setTimeout(o,220)});for(const p of[i,n])p==null||p.addEventListener("input",()=>{clearTimeout(c),c=setTimeout(o,220)}),p==null||p.addEventListener("keydown",f=>{f.key==="Escape"&&(t!=null&&t.value||i!=null&&i.value||n!=null&&n.value)?(f.preventDefault(),r(),p.focus()):f.key==="Enter"&&(f.preventDefault(),clearTimeout(c),o())});t==null||t.addEventListener("keydown",p=>{p.key==="Escape"&&(t.value||i!=null&&i.value||n!=null&&n.value)?(p.preventDefault(),r(),t.focus()):p.key==="Enter"&&(p.preventDefault(),clearTimeout(c),o())});const d=[...e.querySelectorAll("[data-explore-tab]")];function u(p,f=!1){var k;const v=(t==null?void 0:t.value)||"",b=(i==null?void 0:i.value)||"",y=(n==null?void 0:n.value)||"";if(clearTimeout(c),ml({exploreTab:p}),H("/explore"),v.trim()||b.trim()||y.trim()){const S=document.getElementById("app"),E=S==null?void 0:S.querySelector("#exploreQ");if(E){E.value=v;const w=S.querySelector("#exploreCity"),C=S.querySelector("#exploreState");w&&(w.value=b),C&&(C.value=y),Rc(S,v)}}f&&((k=document.getElementById("explore-tab-"+p))==null||k.focus())}d.forEach((p,f)=>{p.addEventListener("click",()=>u(p.dataset.exploreTab)),p.addEventListener("keydown",v=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(v.key))return;v.preventDefault();const b=d.length-1,y=v.key==="Home"?0:v.key==="End"?b:(f+(v.key==="ArrowRight"?1:-1)+d.length)%d.length;u(d[y].dataset.exploreTab,!0)})}),(m=e.querySelector("#exploreDiscoverable"))==null||m.addEventListener("change",p=>{ml({exploreDiscoverable:!!p.target.checked}),g(p.target.checked?"Discoverable on":"Discoverable off")})}let Ni=null;const Rs=e=>`${Number(e)||0} vote${Number(e)===1?"":"s"}`;function yt(e){H("#/giftbattles")}function Kc(){Ni&&(clearInterval(Ni),Ni=null)}function el(e){const t=Math.max(0,Math.ceil(e/1e3)),s=Math.floor(t/60),a=t%60;return`${s}:${String(a).padStart(2,"0")}`}const Nc="Two live streamers · 60s round · audience votes decide · gifts don't score · 24-hour champion badge · TEST MODE";function a$(){const e=(t,s,a)=>`<div class="gb-split-tile" style="flex:1;min-width:0;text-align:center;border:2px dashed currentColor;border-radius:12px;padding:10px">
      <div class="muted" style="font-size:12px">Sample stream · preview</div>
      <strong>${t}</strong>
      <div class="gb-gifts">TEST gifts: ${s} <span class="muted">(does not score)</span></div>
      <div class="gb-score">${Rs(a)}</div>
    </div>`;return`
    <div class="card" data-gb-signed-out>
      <span class="chip">TEST MODE · preview · sample data</span>
      <h3 style="margin:8px 0 4px">PIKK Battles: streamer vs streamer</h3>
      <p class="muted" style="margin:0">Two live streamers battle in a ${Sn/1e3}-second round. Then the audience votes, and the most votes wins. Viewers can send TEST gifts, but gifts don&apos;t score. The winner gets a ${fo/36e5}-hour champion badge.</p>
      <p class="muted" style="margin:6px 0 0;font-size:12px"><em>Owner verification needed:</em> vote length (${qa/1e3}s placeholder), tie handling, badge on a repeat or newer win, and who counts as a streamer.</p>
    </div>
    <div class="card" data-gb-preview="split" aria-label="Sample split screen (preview)">
      <h3 style="margin:0 0 8px">Sample split screen</h3>
      <div class="gb-split" style="display:flex;gap:8px;align-items:stretch">${e("Streamer A (sample)",10,2)}<div class="gb-vs" aria-hidden="true" style="align-self:center">VS</div>${e("Streamer B (sample)",25,1)}</div>
    </div>
    <div class="card" data-gb-preview="vote" aria-label="Sample vote screen (preview)">
      <div class="gb-countdown"><span class="gb-countdown-label">Vote: who won? (sample)</span> <span class="gb-countdown-clock">0:${String(qa/1e3).padStart(2,"0")}</span></div>
      <p><strong>3 of 5 eligible viewers voted</strong> <span class="chip">sample</span></p>
      <p class="muted">In a battle, viewers tap a streamer&apos;s name to vote. Streamer A wins this sample on votes even with fewer gifts.</p>
    </div>
    `}function i$(){return`
    <div class="card gb-rules">
      <h3>How PIKK Battles work</h3>
      <ul class="gb-rules-list">
        <li><strong>Streamer vs streamer.</strong> A live streamer invites another live streamer; the invited streamer accepts or declines. Viewers cannot be contestants.</li>
        <li>Split screen · <strong>${Sn/1e3}-second</strong> countdown starts when the invite is accepted.</li>
        <li>After the countdown, a <strong>${qa/1e3}s audience vote</strong> <em>(vote length · owner verification needed)</em>. One vote per eligible viewer; the two streamers cannot vote.</li>
        <li><strong>Audience votes decide the winner, not gifts.</strong> Viewers can still send TEST gifts to a streamer; the gift tally is shown but does not score.</li>
        <li>Most votes wins and the winner is announced. Equal votes = tie, no badge <em>(tie handling · owner verification needed)</em>.</li>
        <li>The winner gets a <strong>${fo/36e5}-hour champion badge</strong>, counted from the moment of the win <em>(repeat win / newer champion · owner verification needed)</em>.</li>
      </ul>
      <p class="muted" style="margin:10px 0 0">TEST MODE · TEST gifts only · no real payments, wallet charges or server events.</p>
    </div>`}function n$(e){if(!e)return`
      <div class="card">
        <h3>Champion Spotlight</h3>
        <p class="muted" style="margin:0">No active champion. Win a battle to earn the 24-hour champion badge.</p>
      </div>`;const t=Math.max(0,(e.championUntil||0)-Date.now()),s=Math.floor(t/36e5),a=Math.floor(t%36e5/6e4);return`
    <div class="card gb-champion" role="status">
      <div class="row wrap" style="gap:8px;align-items:center">
        <span class="gb-sticker-slot" aria-hidden="true">${Ga("battle-crown",{className:"gift-sticker gift-sticker--battle"}).html}</span>
        <div class="chip" data-gb-badge>Champion · 24-hour badge</div>
      </div>
      <h3 class="gb-champion-name">${l(e.username)}</h3>
      <p class="muted" style="margin:0">
        ${l(Rs(e.score))} · badge expires in ~${s}h ${a}m
        (<time data-gb-badge-expires datetime="${new Date(e.championUntil).toISOString()}">${l(new Date(e.championUntil).toLocaleString())}</time>)
      </p>
    </div>`}function r$(e,t){return e?`
      <div class="card gb-live-banner">
        <span class="chip">LIVE</span>
        <strong style="margin-left:8px">${l(t.title||"Live")}</strong>
        <p class="muted" style="margin:6px 0 0">You are streaming, so you can invite another live streamer <em>(who counts as a streamer · owner verification needed)</em>.</p>
      </div>`:`
    <div class="card" data-gb-gate="not-streamer">
      <h3>Only streamers can battle</h3>
      <p class="muted">PIKK Battles are streamer vs streamer. Go live first, then invite another live streamer. Viewers cannot be contestants.</p>
      <a class="btn primary" href="#/live">Go live first</a>
    </div>`}function tl(e){const t=(s,a,i,n)=>`<div class="gb-split-tile" data-gb-tile="${n}" style="flex:1;min-width:0;text-align:center;border:2px dashed currentColor;border-radius:12px;padding:10px">
      <div class="muted" style="font-size:12px">TEST MODE · placeholder stream · no camera</div>
      <strong>${l(s.name)}</strong>
      <div class="gb-gifts" id="gbGift${n}">TEST gifts: ${l(String(a))} <span class="muted">(does not score)</span></div>
      ${i==null?"":`<div class="gb-score" id="gbVotes${n}">${l(Rs(i))}</div>`}
    </div>`;return`<div class="gb-split" role="group" aria-label="Split screen" style="display:flex;gap:8px;align-items:stretch">
      ${t(e.challenger,e.giftA||0,e.status==="voting"||e.status==="ended"?e.votesA||0:null,"A")}<div class="gb-vs" aria-hidden="true" style="align-self:center">VS</div>${t(e.opponent,e.giftB||0,e.status==="voting"||e.status==="ended"?e.votesB||0:null,"B")}
    </div>`}function o$(e){return`
    <div class="card gb-battle" data-gb-status="pending">
      <h3>Invite sent</h3>
      <p><strong>${l(e.challenger.name)}</strong> invited streamer <strong>${l(e.opponent.name)}</strong>. The countdown starts when they accept.</p>
      ${tl(e)}
      <p class="muted" style="margin-top:10px">Test control: act as the invited test streamer.</p>
      <div class="row wrap" style="gap:8px">
        <button type="button" class="btn primary" id="gbAccept">Accept as ${l(e.opponent.name)}</button>
        <button type="button" class="btn ghost" id="gbDecline">Decline as ${l(e.opponent.name)}</button>
      </div>
    </div>`}function l$(e){const t=Math.max(0,(e.endsAt||0)-Date.now()),s=(a,i)=>[1,5,10].map(n=>`<button type="button" class="btn" data-gb-gift="${a}" data-kind="gift" data-amt="${n}">TEST gift ${n} → ${l(i.name)}</button>`).join("");return`
    <div class="card gb-battle" data-gb-status="active">
      <div class="gb-countdown" aria-live="polite" aria-atomic="true">
        <span class="gb-countdown-label">Time left</span>
        <span class="gb-countdown-clock" id="gbClock">${l(el(t))}</span>
      </div>
      ${tl(e)}
      <h3 style="margin-top:16px">Viewers: send a TEST gift to a streamer</h3>
      <div class="row wrap" style="gap:8px">${s("challenger",e.challenger)}</div>
      <div class="row wrap" style="gap:8px;margin-top:8px">${s("opponent",e.opponent)}</div>
      <p class="muted" style="margin:8px 0 0">TEST gifts only · they do not score; audience votes decide the winner · no wallet charge or payment.</p>
    </div>`}let Ls=Id[0];function c$(e){const t=Math.max(0,(e.voteEndsAt||0)-Date.now()),{voted:s,eligible:a}=Vh(e),i=bo(e);i.includes(Ls)||(Ls=i[0]);const n=(e.voters||[]).includes(Ls);return`
    <div class="card gb-battle" data-gb-status="voting">
      <div class="gb-countdown" aria-live="polite" aria-atomic="true">
        <span class="gb-countdown-label">Vote: who won?</span>
        <span class="gb-countdown-clock" id="gbVoteClock">${l(el(t))}</span>
      </div>
      <p class="muted" style="margin:0 0 8px">Vote window ${qa/1e3}s <em>(owner verification needed)</em> · audience votes decide the winner, not gifts · streamers cannot vote.</p>
      ${tl(e)}
      <p data-gb-turnout style="margin-top:10px"><strong>${s} of ${a} eligible viewers voted</strong> <span class="chip">TEST MODE · test viewer list</span></p>
      <label>Acting as test viewer: <select id="gbViewer">${i.map(o=>`<option ${o===Ls?"selected":""}>${l(o)}</option>`).join("")}</select></label>
      ${n?'<p class="muted">This viewer already voted.</p>':`<p>Tap a streamer to vote:</p>
      <p><button type="button" class="btn primary gb-vote-tap" data-gb-vote="challenger">${l(e.challenger.name)}</button>
      <button type="button" class="btn primary gb-vote-tap" data-gb-vote="opponent">${l(e.opponent.name)}</button></p>`}
    </div>`}function d$(e){var i,n;let t="Tie",s="Equal votes · no badge (tie handling · owner verification needed)";e.result==="win"&&e.winnerName?(t=`Winner · ${e.winnerName}`,s="24-hour champion badge awarded from the moment of the win"):e.result==="declined"&&(t="Declined",s="The invited streamer declined");const a=e.result==="win"?Ga("battle-win",{className:"gift-sticker gift-sticker--battle"}).html:"";return`
    <div class="card gb-battle gb-ended" data-gb-status="ended">
      <div class="row wrap" style="gap:8px;align-items:center">
        ${a?`<span class="gb-sticker-slot" aria-hidden="true">${a}</span>`:""}
        <div class="chip">${e.result==="win"?"Winner":e.result==="tie"?"Tie":"Ended"}</div>
      </div>
      <h3 class="gb-winner-banner">${l(t)}</h3>
      <p class="muted">${l(s)}</p>
      <p class="gb-score-text" style="margin:12px 0">
        Votes: ${l(((i=e.challenger)==null?void 0:i.name)||"?")} ${l(String(e.scoreA))} —
        ${l(((n=e.opponent)==null?void 0:n.name)||"?")} ${l(String(e.scoreB))} · TEST gifts (not scored): ${l(String(e.giftA||0))} — ${l(String(e.giftB||0))}
      </p>
      <button type="button" class="btn primary" id="gbClear">New battle</button>
    </div>`}function u$(e,t){if(!e)return"";const s=zh().map(a=>`<option value="${l(a.id)}">${l(a.name)} — ${l(a.bio)}</option>`).join("");return`
    <div class="card">
      <h3>Invite a live streamer</h3>
      ${t.invitationsEnabled?"":'<p class="gb-warn">Invitations are disabled in prefs — enable below to invite.</p>'}
      <label class="field"><span>Streamer</span><select id="gbOpponent">${s}</select></label>
      <div class="row wrap" style="gap:8px;margin-top:12px">
        <button type="button" class="btn primary" id="gbInvite" ${t.invitationsEnabled?"":"disabled"}>Send battle invite</button>
      </div>
      <p class="muted" style="margin:10px 0 0">Test streamers only · TEST MODE</p>
    </div>`}function p$(){const e=So(10),t=e.length?e.map((s,a)=>`<li class="gb-day-row">${Yt("battle-win",{className:"gift-sticker gift-sticker--xs"})}<span class="chip">#${a+1}</span><strong>${l(s.username)}</strong></li>`).join(""):'<li class="muted">No winners yet today</li>';return`
    <div class="card gb-day-board" id="gbDayWinners">
      <div class="row wrap" style="justify-content:space-between;gap:8px">
        <h3 style="margin:0">Today&apos;s winners</h3>
        <span class="chip">${e.length}/10 · won today · badge 24h</span>
      </div>
      <p class="muted" style="margin:6px 0 8px;font-size:12px">Winners of battles that ended today · TEST MODE</p>
      <ol class="gb-list gb-day-list">${t}</ol>
    </div>`}function m$(){const e=ef(12),t=sf(15),s=e.length?e.map(i=>{var o,r;const n=i.result==="win"?`Winner ${i.winnerName}`:i.result==="tie"?"Tie":i.result||i.status;return`<li>
            <strong>${l(n)}</strong>
            <span class="muted"> · ${l(((o=i.challenger)==null?void 0:o.name)||"?")} ${l(Rs(i.scoreA))} vs ${l(((r=i.opponent)==null?void 0:r.name)||"?")} ${l(Rs(i.scoreB))} · ${l(z(i.endedAt||i.createdAt||0))} · ${l(i.mode||"")}</span>
          </li>`}).join(""):'<li class="muted">No battles yet.</li>';return`
    <div class="card">
      <h3>Top winners (local)</h3>
      <ol class="gb-list">${t.length?t.map((i,n)=>`<li><span class="chip">#${n+1}</span> <strong>${l(i.username)}</strong> <span class="muted">${i.wins} win${i.wins===1?"":"s"} · ${l(Rs(i.points))}</span></li>`).join(""):'<li class="muted">Win a battle to appear here.</li>'}</ol>
    </div>
    <div class="card">
      <h3>Battle history</h3>
      <ul class="gb-list">${s}</ul>
    </div>`}function h$(e){return`
    <div class="card">
      <h3>Battle prefs</h3>
      <label class="toggle"><span>Allow battle invitations</span>
        <input type="checkbox" id="gbPrefInvites" ${e.invitationsEnabled?"checked":""}/>
      </label>
      <p class="muted" style="margin:8px 0 0">When off, new challenges are blocked. Existing active battles can still finish.</p>
    </div>`}function Bc(){const{user:e,live:t}=D();if(!e)return L("PIKK Battles",Fr("battles")+a$(),{lead:Nc});wo();const s=Bs(),a=yo(),i=tf(),n=!!(t&&!t.endedAt);let o="";(s==null?void 0:s.status)==="pending"?o=o$(s):(s==null?void 0:s.status)==="active"?o=l$(s):(s==null?void 0:s.status)==="voting"?o=c$(s):(s==null?void 0:s.status)==="ended"?o=d$(s):o=u$(n,a);const r=`
    ${Fr("battles")}
    ${i$()}
    ${n$(i)}
    ${p$()}
    ${r$(n,t)}
    ${o}
    ${m$()}
    ${h$(a)}
  `;return L("PIKK Battles",r,{lead:Nc,badge:(s==null?void 0:s.status)==="active"?"BATTLE":i?"CHAMP":void 0})}function jc(e){var a,i,n,o,r,c,d;Kc(),(a=e.querySelector("#gbPrefInvites"))==null||a.addEventListener("change",u=>{Wh({invitationsEnabled:u.target.checked}),g(u.target.checked?"Invitations on":"Invitations off")}),(i=e.querySelector("#gbInvite"))==null||i.addEventListener("click",()=>{var p;const u=Yh({opponentId:(p=e.querySelector("#gbOpponent"))==null?void 0:p.value}),m={signin:"Sign in first",invites_disabled:"Invitations disabled",not_streamer:"Only live streamers can invite",opponent_not_streamer:"You can only invite a live streamer",battle_in_progress:"Battle already in progress",self:"Pick another streamer"};if(u!=null&&u.error)return g(m[u.error]||String(u.error));g("Invite sent · waiting for the streamer to accept"),yt()});const t=()=>{var u,m;return(m=(u=Bs())==null?void 0:u.opponent)==null?void 0:m.id};(n=e.querySelector("#gbAccept"))==null||n.addEventListener("click",()=>{const u=Jh({actorId:t()});if(u!=null&&u.error)return g(String(u.error));g("Battle started · 1:00"),yt()}),(o=e.querySelector("#gbDecline"))==null||o.addEventListener("click",()=>{const u=Qh({actorId:t()});if(u!=null&&u.error)return g(String(u.error));g("Invite declined"),yt()}),(r=e.querySelector("#gbClear"))==null||r.addEventListener("click",()=>{const u=Xh();if(u!=null&&u.error)return g("Battle still running");yt()}),e.querySelectorAll("[data-gb-gift]").forEach(u=>{u.addEventListener("click",()=>{var v;const m=Zh({side:u.dataset.gbGift,kind:u.dataset.kind||"gift",amount:Number(u.dataset.amt)||2,label:u.dataset.label||""});if(m!=null&&m.error)return g(m.error==="signin"?"Sign in first":"No active battle");if(((v=m.battle)==null?void 0:v.status)==="ended"){g(m.battle.result==="win"?`Winner · ${m.battle.winnerName}`:"Tie!"),yt();return}const p=e.querySelector("#gbGiftA"),f=e.querySelector("#gbGiftB");p&&f?(p.firstChild.textContent=`TEST gifts: ${m.battle.giftA} `,f.firstChild.textContent=`TEST gifts: ${m.battle.giftB} `):yt()})}),(c=e.querySelector("#gbViewer"))==null||c.addEventListener("change",u=>{Ls=u.target.value,yt()}),e.querySelectorAll("[data-gb-vote]").forEach(u=>{u.addEventListener("click",()=>{const m=Hh({viewerId:Ls,side:u.dataset.gbVote});if(m!=null&&m.error)return g(String(m.error));g("Vote counted"),yt()})});const s=e.querySelector("#gbClock")||e.querySelector("#gbVoteClock");if(s){const u=(d=Bs())==null?void 0:d.status;Ni=setInterval(()=>{const m=wo();if(!m||m.status!==u){Kc(),(m==null?void 0:m.status)==="ended"&&g(m.result==="win"?`Winner · ${m.winnerName}`:"Tie!"),yt();return}const p=Math.max(0,((m.status==="voting"?m.voteEndsAt:m.endsAt)||0)-Date.now());s.textContent=el(p)},250)}}function Me(){H("#/multiguest")}function f$(e){return(String(e||"?").trim().slice(0,2)||"?").toUpperCase()}function g$(e){const t=D().user;return!t||!e?!1:(t.following||[]).includes(e)}function sl(e){return((e==null?void 0:e.guests)||[]).filter(t=>t.status==="joined")}function am(e){return((e==null?void 0:e.guests)||[]).filter(t=>t.status==="invited")}function Vr(e,t){var a,i;return`${Number(((i=(a=e==null?void 0:e.giftSplit)==null?void 0:a.shares)==null?void 0:i[t])||0).toFixed(0)}%`}function v$(){return L("Multi-Guest Live",`<div class="card">
      <h3>Sign in required</h3>
      <p class="muted">Start a multi-guest demo session as host. No camera / WebRTC — fake stage tiles only.</p>
      <a class="btn primary" href="#/profile">Sign in</a>
    </div>`,{lead:"Invite 2–4 co-hosts · disclosed gift splits · TEST MODE"})}function b$(){return`
    <div class="card mg-intro">
      <h3>Multi-Guest Livestreams</h3>
      <ul class="mg-rules">
        <li>Host invites <strong>up to 20 guests</strong> with separate profiles &amp; Follow.</li>
        <li>Fake stage tiles only — <strong>no camera / WebRTC</strong> in TEST MODE.</li>
        <li>Join / leave, host mute &amp; remove, shared chat stub.</li>
        <li>Before “broadcast”, disclose <strong>gift split</strong> (equal or custom % totaling 100%).</li>
        <li>Display-only split intent — no real payouts.</li>
      </ul>
      <div class="row wrap" style="gap:8px;margin-top:10px">
        <a class="btn ghost" href="#/live">Solo Live</a>
        <a class="btn ghost" href="#/music">Music / Coming Soon</a>
        <a class="btn ghost" href="#/giftbattles">Gift Battles</a>
      </div>
      <p class="muted" style="margin:10px 0 0">TEST MODE · PIKK branding required on every collab stage.</p>
    </div>`}function hr({role:e,name:t,sub:s,muted:a,empty:i,followId:n}){if(i)return`
      <div class="mg-tile mg-tile-empty" aria-label="Empty guest slot">
        <div class="mg-avatar mg-avatar-empty">+</div>
        <div class="mg-tile-name muted">Open slot</div>
        <div class="mg-tile-sub muted">Invite a guest</div>
      </div>`;const o=a?'<span class="chip">Muted</span>':"",r=n&&n!=="dbs"?g$(n)?`<button class="btn ghost mg-follow" data-follow="${l(n)}" data-on="1">Following</button>`:`<button class="btn ghost mg-follow" data-follow="${l(n)}" data-on="0">Follow</button>`:n==="dbs"?'<a class="btn ghost" href="#/profile">Follow PIKK</a>':"";return`
    <div class="mg-tile ${e==="host"?"mg-tile-host":""} ${a?"mg-muted":""}">
      <div class="mg-avatar" aria-hidden="true">${l(f$(t))}</div>
      <div class="mg-tile-name">${l(t)}</div>
      <div class="mg-tile-sub">${l(s||"")} ${o}</div>
      <div class="mg-tile-actions">${r}</div>
    </div>`}function y$(e){var n,o;const t=sl(e),s=[];s.push(hr({role:"host",name:e.hostName,sub:"Host",followId:e.hostId===((n=D().user)==null?void 0:n.id)?"dbs":e.hostId}));for(let r=0;r<(e.maxGuests||vs);r++){const c=t[r];c?s.push(hr({role:"guest",name:c.username,sub:"Guest",muted:c.muted,followId:c.id})):s.push(hr({empty:!0}))}const a=(o=e.giftSplit)!=null&&o.disclosed?'<span class="chip">Split disclosed</span>':'<span class="chip">Split pending</span>',i=e.broadcastReady?'<span class="chip">Broadcast ready</span>':'<span class="chip">Setup</span>';return`
    <div class="card mg-stage">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:center">
        <div>
          <div class="row wrap" style="gap:8px;align-items:center">
            <img class="mg-brand-logo" src="/brand/pikk-logo-official.png" alt="PIKK" />
            <div>
              <strong>${l(e.title)}</strong>
              <div class="muted" style="font-size:12px">@${l(e.hostName)} · Multi-Guest · Follow DatBoiSkeet</div>
            </div>
          </div>
        </div>
        <div class="row wrap" style="gap:6px">
          <span class="chip"><span class="dot" aria-hidden="true"></span> DEMO</span>
          ${i}
          ${a}
        </div>
      </div>
      <p class="muted mg-stage-note">TEST MODE · placeholder tiles · no camera / bandwidth stream</p>
      <div class="row wrap" style="justify-content:space-between;align-items:center"><strong>${t.length+1} of ${(e.maxGuests||vs)+1} seats occupied</strong><span class="chip">${am(e).length} invitations pending</span></div>
      <div class="mg-grid" role="list">${s.join("")}</div>
      <div class="row wrap" style="gap:8px;margin-top:12px">
        <a class="btn ghost" href="#/music">PIKK Music</a>
        <a class="btn ghost" href="#/live">Solo Live</a>
        <button class="btn ghost danger" id="mgEnd">End session</button>
      </div>
    </div>`}function k$(e){const t=af(),s=new Set((e.guests||[]).filter(u=>u.status==="invited"||u.status==="joined").map(u=>u.id)),a=t.filter(u=>u.id!==e.hostId&&!s.has(u.id)),i=am(e),n=sl(e),o=a.length?a.map(u=>`<option value="${l(u.id)}">${l(u.username)} — ${l(u.bio||"demo")}</option>`).join(""):'<option value="">No more demo guests</option>',r=i.length?i.map(u=>`
        <li class="mg-guest-row">
          <span><strong>@${l(u.username)}</strong> <span class="chip">Invited</span></span>
          <span class="row wrap" style="gap:6px">
            <button class="btn primary mg-accept" data-id="${l(u.id)}">Accept (sim)</button>
            <button class="btn ghost mg-decline" data-id="${l(u.id)}">Decline</button>
          </span>
        </li>`).join(""):'<li class="muted">No pending invites.</li>',c=n.length?n.map(u=>`
        <li class="mg-guest-row">
          <span>
            <strong>@${l(u.username)}</strong>
            ${u.muted?'<span class="chip">Muted</span>':'<span class="chip">On stage</span>'}
            <span class="muted" style="font-size:12px"> · gift ${l(Vr(e,u.id))}</span>
          </span>
          <span class="row wrap" style="gap:6px">
            <button class="btn ghost mg-mute" data-id="${l(u.id)}" data-muted="${u.muted?"1":"0"}">
              ${u.muted?"Unmute":"Mute"}
            </button>
            <button class="btn ghost mg-leave" data-id="${l(u.id)}">Leave (sim)</button>
            <button class="btn ghost danger mg-remove" data-id="${l(u.id)}">Remove</button>
          </span>
        </li>`).join(""):'<li class="muted">No guests on stage yet — invite below.</li>',d=n.length+i.length>=(e.maxGuests||vs);return`
    <div class="card">
      <h3>Guests &amp; moderation</h3>
      <p class="muted" style="margin:0 0 8px">Host simulates Accept/Decline. Up to ${l(String(e.maxGuests||vs))} guests.</p>
      <ul class="mg-list">${c}</ul>
      <h4 style="margin:14px 0 6px">Pending invites</h4>
      <ul class="mg-list">${r}</ul>
      <div class="field" style="margin-top:12px">
        <span>Invite demo guest</span>
        <div class="row wrap" style="gap:8px;margin-top:6px">
          <select id="mgInviteSelect" ${d||!a.length?"disabled":""}>${o}</select>
          <button class="btn primary" id="mgInviteBtn" ${d||!a.length?"disabled":""}>Invite</button>
        </div>
      </div>
      ${d?'<p class="muted" style="margin:8px 0 0">Guest slots full (joined + pending).</p>':""}
    </div>`}function w$(e){var o,r;const t=sl(e),s=[{id:e.hostId,username:e.hostName,role:"Host"},...t.map(c=>({id:c.id,username:c.username,role:"Guest"}))],a=((o=e.giftSplit)==null?void 0:o.mode)||"equal",i=!!((r=e.giftSplit)!=null&&r.disclosed),n=s.map(c=>{var u,m;const d=Number(((m=(u=e.giftSplit)==null?void 0:u.shares)==null?void 0:m[c.id])||0);return`
        <li class="mg-split-row">
          <span><strong>@${l(c.username)}</strong> <span class="chip">${l(c.role)}</span></span>
          ${a==="custom"&&!i?`<label class="mg-pct"><input type="number" min="0" max="100" step="1" class="mg-share-input" data-id="${l(c.id)}" value="${l(String(d))}" /> %</label>`:`<span class="chip">${l(String(Math.round(d)))}%</span>`}
        </li>`}).join("");return`
    <div class="card mg-split">
      <h3>Gift split disclosure</h3>
      <p class="muted">Required before broadcast when multiple hosts/guests share gifts. Display-only · TEST MODE · not a real payout.</p>
      <div class="row wrap" style="gap:8px;margin:10px 0">
        <button type="button" class="chip pikk-chip${a==="equal"?" on":""}" aria-pressed="${a==="equal"}" id="mgSplitEqual">Equal split</button>
        <button type="button" class="chip pikk-chip${a==="custom"?" on":""}" aria-pressed="${a==="custom"}" id="mgSplitCustom">Custom %</button>
      </div>
      <ul class="mg-list">${n}</ul>
      <p class="muted" style="margin:8px 0 0">Host share: <strong>${l(Vr(e,e.hostId))}</strong>
        · Guests: ${t.length?t.map(c=>`@${l(c.username)} ${l(Vr(e,c.id))}`).join(" · "):"none yet"}</p>
      ${i?`<p class="mg-ok" style="margin:10px 0 0">✓ Split disclosed ${e.giftSplit.disclosedAt?"· "+z(e.giftSplit.disclosedAt):""}. Broadcast ready (demo).</p>`:`<div class="row wrap" style="gap:8px;margin-top:12px">
               ${a==="custom"?'<button class="btn" id="mgSplitApply">Apply custom %</button>':""}
               <button class="btn primary" id="mgDisclose">Disclose &amp; ready broadcast</button>
             </div>
             <p class="muted" style="margin:8px 0 0">Custom % must total 100 among host + joined guests.</p>`}
    </div>`}function S$(e){return`
    <div class="card">
      <h3>Shared chat</h3>
      <div class="mg-chat" id="mgChat">${(e.chat||[]).slice(-40).map(s=>`
      <div class="mg-chat-row ${s.system?"system":""}">
        <strong>${l(s.username)}</strong>
        <span>${l(s.text)}</span>
      </div>`).join("")||'<p class="muted">No messages yet.</p>'}</div>
      <div class="row" style="gap:8px;margin-top:10px">
        <input id="mgChatInput" placeholder="Say something on the collab…" maxlength="280" style="flex:1" />
        <button class="btn primary" id="mgChatSend">Send</button>
      </div>
    </div>`}function Fc(e){return e.length?`
    <div class="card">
      <h3>Recent multi-guest sessions</h3>
      <ul class="mg-list">${e.slice(0,8).map(s=>{var i;const a=(s.guests||[]).filter(n=>n.status==="joined"||n.joinedAt).length;return`<li><strong>${l(s.title)}</strong> · ${l(String(a))} guests · ${z(s.endedAt||s.startedAt)}
        ${(i=s.giftSplit)!=null&&i.disclosed?" · split disclosed":""}</li>`}).join("")}</ul>
    </div>`:`
      <div class="card">
        <h3>Recent multi-guest sessions</h3>
        <p class="muted" style="margin:0">No ended sessions yet.</p>
      </div>`}function $$(e){return`
    <div class="card">
      <h3>Start multi-guest session</h3>
      <p class="muted">You host as <strong>@${l(e.username)}</strong>. Invite demo contacts next — no real stream.</p>
      <div class="field" style="margin-top:10px">
        <span>Session title</span>
        <input id="mgTitle" maxlength="80" placeholder="e.g. Friday collab freestyle" value="PIKK Multi-Guest Demo" />
      </div>
      <button class="btn primary" id="mgStart" style="margin-top:12px">Start as host</button>
    </div>`}function E$(){const t=D().user;if(!t)return v$();$n();const s=Ka(),a=nf();return!s||s.endedAt?L("Multi-Guest Live",`${b$()}${$$(t)}${Fc(a)}`,{lead:"2–4 co-hosts · gift split disclosure · TEST MODE"}):L("Multi-Guest Live",`${y$(s)}${k$(s)}${w$(s)}${S$(s)}${Fc(a)}`,{lead:"Active collab session · fake stage · TEST MODE"})}function x$(e){var s,a,i,n,o,r,c,d,u;if(!e)return;(s=e.querySelector("#mgStart"))==null||s.addEventListener("click",()=>{var f;const m=((f=e.querySelector("#mgTitle"))==null?void 0:f.value)||"",p=rf(m);if(p.error==="signin")return g("Sign in first");if(p.error==="session_in_progress")return g("Session already active");g("Multi-guest session started"),Me()}),(a=e.querySelector("#mgEnd"))==null||a.addEventListener("click",()=>{const m=ff();if(m.error)return g(m.error==="host_only"?"Host only":"No session");g("Session ended"),Me()}),(i=e.querySelector("#mgInviteBtn"))==null||i.addEventListener("click",()=>{var f,v;const m=(f=e.querySelector("#mgInviteSelect"))==null?void 0:f.value;if(!m)return g("Pick a guest");const p=of(m);if(p.error==="full")return g("Guest slots full");if(p.error==="already_invited")return g("Already invited");if(p.error)return g("Invite failed: "+p.error);g("Invited @"+(((v=p.guest)==null?void 0:v.username)||m)),Me()}),e.querySelectorAll(".mg-accept").forEach(m=>{m.addEventListener("click",()=>{var f;const p=lf(m.getAttribute("data-id"));if(p.error==="full")return g("Stage full");if(p.error)return g("Accept failed");g("@"+(((f=p.guest)==null?void 0:f.username)||"")+" joined"),Me()})}),e.querySelectorAll(".mg-decline").forEach(m=>{m.addEventListener("click",()=>{if(cf(m.getAttribute("data-id")).error)return g("Decline failed");g("Invite declined"),Me()})}),e.querySelectorAll(".mg-mute").forEach(m=>{m.addEventListener("click",()=>{const p=m.getAttribute("data-id"),f=m.getAttribute("data-muted")==="1";if(pf(p,!f).error)return g("Mute failed");g(f?"Unmuted":"Muted"),Me()})}),e.querySelectorAll(".mg-leave").forEach(m=>{m.addEventListener("click",()=>{if(df(m.getAttribute("data-id")).error)return g("Leave failed");g("Guest left"),Me()})}),e.querySelectorAll(".mg-remove").forEach(m=>{m.addEventListener("click",()=>{if(uf(m.getAttribute("data-id")).error)return g("Remove failed");g("Guest removed"),Me()})}),e.querySelectorAll(".mg-follow").forEach(m=>{m.addEventListener("click",()=>{const p=m.getAttribute("data-follow");m.getAttribute("data-on")==="1"?(bn(p),g("Unfollowed")):(vn(p),g("Following")),Me()})}),(n=e.querySelector("#mgSplitEqual"))==null||n.addEventListener("click",()=>{if(ga({mode:"equal",disclose:!1}).error)return g("Split failed");g("Equal split applied"),Me()}),(o=e.querySelector("#mgSplitCustom"))==null||o.addEventListener("click",()=>{var f;const m=Ka();if(ga({mode:"custom",shares:((f=m==null?void 0:m.giftSplit)==null?void 0:f.shares)||{},disclose:!1}).error)return g("Could not switch to custom");g("Custom split — edit % then Apply"),Me()}),(r=e.querySelector("#mgSplitApply"))==null||r.addEventListener("click",()=>{const m={};e.querySelectorAll(".mg-share-input").forEach(f=>{m[f.getAttribute("data-id")]=Number(f.value)||0});const p=ga({mode:"custom",shares:m,disclose:!1});if(p.error==="split_total")return g(`Percents total ${p.total}% — need 100%`);if(p.error)return g("Apply failed");g("Custom split saved"),Me()}),(c=e.querySelector("#mgDisclose"))==null||c.addEventListener("click",()=>{var f;const m=Ka();if(((f=m==null?void 0:m.giftSplit)==null?void 0:f.mode)==="custom"){const v={},b=e.querySelectorAll(".mg-share-input");if(b.length){b.forEach(k=>{v[k.getAttribute("data-id")]=Number(k.value)||0});const y=ga({mode:"custom",shares:v,disclose:!1});if(y.error==="split_total")return g(`Percents total ${y.total}% — need 100%`)}}const p=hf();if(p.error==="split_total")return g(`Percents total ${p.total}% — need 100%`);if(p.error)return g("Disclose failed");g("Gift split disclosed · broadcast ready (demo)"),Me()});const t=()=>{const m=e.querySelector("#mgChatInput"),p=(m==null?void 0:m.value)||"",f=mf(p);if(f.error==="empty")return g("Type a message");if(f.error)return g("Chat failed");m&&(m.value=""),Me()};(d=e.querySelector("#mgChatSend"))==null||d.addEventListener("click",t),(u=e.querySelector("#mgChatInput"))==null||u.addEventListener("keydown",m=>{m.key==="Enter"&&(m.preventDefault(),t())})}function Le(e){H(e?`#/fanclubs?club=${encodeURIComponent(e)}`:"#/fanclubs")}function kt(e="DemoFan"){const{user:t}=D();if(t)return t;const s=Va(e);return g(`Signed in as ${e} · local demo`),s||D().user}function im(e){return e==="paid"?"Paid / PIKK+":e==="members"?"Members only":"Public"}function C$(e,t){const s=t===e.id,a=[e.official?'<span class="chip">Official DBS</span>':"",`<span class="chip">${l(im(e.privacy))}</span>`,`<span class="chip">${e.memberCount||0} members</span>`].filter(Boolean).join(" ");return`<button type="button" class="fanclub-card${s?" on":""}" data-open-club="${l(e.id)}" data-search="${l(`${e.name||""} ${e.hostName||""} ${e.description||""}`)}" aria-label="Open ${l(e.name)} club">
    <div class="row" style="gap:10px;align-items:center">
      <img src="${l(e.graphic||"/brand/pikk-logo-square.png")}" alt="" width="48" height="48" style="border-radius:12px;object-fit:cover;background:#111" />
      <div style="flex:1;min-width:0">
        <strong>${l(e.name)}</strong>
        <div class="muted" style="font-size:12px;margin-top:2px">Host @${l(e.hostName)} · Discover DatBoiSkeet</div>
        <div class="row wrap" style="gap:6px;margin-top:6px">${a}</div>
      </div>
    </div>
  </button>`}function A$(e){const t=Qa(e);if(!t)return'<div class="card"><p class="muted" style="margin:0">Club not found.</p><button class="btn" data-back-list>Back to clubs</button></div>';const s=D().user,a=Fd(t.id),i=Uf(t.id),n=Ba(t.id),o=Ud(t.id),r=Jt(),c=o.ok?"":`<div class="card" style="border-color:rgba(245,158,11,.35)">
          <h3 style="margin:0 0 6px">${t.privacy==="paid"?"PIKK+ room":"Members only"}</h3>
          <p class="muted" style="margin:0 0 10px">${t.privacy==="paid"?"This room uses membership permissions (PIKK+ or higher). TEST MODE unlock below — no real charge.":"Join the club to enter the discussion room."}</p>
          ${t.privacy==="paid"?`<button class="btn primary" id="fcUnlockSkeet">Unlock PIKK+ · TEST MODE</button>
                 <a class="btn" href="#/pricing">Pricing</a>
                 <p class="chip" style="margin-top:8px">Current membership: ${l(r||"none")}</p>`:`<button class="btn primary" data-join="${l(t.id)}">Join club</button>`}
        </div>`,d=o.ok?Gf(t.id):[],u=o.ok?d.length?d.map(p=>{const f=n?`<div class="row wrap" style="gap:6px;margin-top:6px">
                   <button class="btn ghost" data-pin="${l(p.id)}" data-club="${l(t.id)}">${p.pinned?"Unpin":"Pin"} · mod</button>
                   <button class="btn ghost" data-remove="${l(p.id)}" data-club="${l(t.id)}">Remove · mod</button>
                 </div>`:"";return`<li style="padding:10px 0;border-top:1px solid rgba(255,255,255,.06)">
              <div class="row" style="justify-content:space-between;gap:8px">
                <strong>@${l(p.username)}</strong>
                <span class="muted" style="font-size:12px">${l(z(p.at))}${p.pinned?" · pinned":""}</span>
              </div>
              <p style="margin:6px 0 0">${l(p.text)}</p>
              ${f}
            </li>`}).join(""):'<li class="muted" style="padding:8px 0">No posts yet — start the discussion.</li>':"",m=o.ok?`<form id="fcPostForm" class="card" style="margin-top:10px">
         <label class="muted" style="font-size:12px">Public discussion · local posts</label>
         <textarea id="fcPostText" rows="3" maxlength="500" placeholder="Share with the club…" style="width:100%;margin:8px 0;background:#0e0e14;border:1px solid var(--line);border-radius:12px;padding:10px;color:inherit;resize:vertical"></textarea>
         <button class="btn primary" type="submit">Post</button>
         <span class="chip">TEST MODE · localStorage</span>
       </form>`:"";return`
    <div class="card fanclubs-detail">
      <button class="btn ghost" data-back-list style="margin-bottom:8px">← All clubs</button>
      <div class="row" style="gap:12px;align-items:flex-start">
        <img src="${l(t.graphic||"/brand/pikk-logo-square.png")}" alt="" width="72" height="72" style="border-radius:16px;object-fit:cover" />
        <div style="flex:1">
          <h2 style="margin:0 0 4px">${l(t.name)}</h2>
          <p class="muted" style="margin:0 0 8px">${l(t.description)}</p>
          <div class="row wrap" style="gap:6px">
            ${t.official?'<span class="chip">Official DatBoiSkeet</span>':""}
            <span class="chip">${l(im(t.privacy))}</span>
            <span class="chip">${t.memberCount||0} members</span>
            <span class="chip">${(t.followers||[]).length} following</span>
          </div>
        </div>
      </div>
      <div class="row wrap" style="gap:8px;margin-top:14px">
        ${a?`<button class="btn" data-leave="${l(t.id)}">Leave club</button>`:`<button class="btn primary" data-join="${l(t.id)}">Join club</button>`}
        ${i?`<button class="btn" data-unfollow="${l(t.id)}">Unfollow</button>`:`<button class="btn" data-follow="${l(t.id)}">Follow · optional</button>`}
        <a class="btn" href="#/community">Lounge</a>
        <a class="btn" href="#/music">Music</a>
        <a class="btn" href="#/explore">Explore</a>
      </div>
      <p class="muted" style="font-size:12px;margin:10px 0 0">Follows are optional — DBS never forces a follow. Channel-style Lounge (Discord-inspired UX) — music-first, DatBoiSkeet branded.</p>
      ${s?"":'<p class="chip" style="margin-top:8px">Sign in to join · local demo</p>'}
      ${n?'<p class="chip" style="margin-top:8px">Mod tools · TEST MODE</p>':""}
    </div>
    ${c}
    ${o.ok?`<div class="card">
             <h3 style="margin:0 0 4px">Discussion</h3>
             <p class="muted" style="margin:0 0 8px;font-size:12px">Local posts in dbs_v1 · mods can pin/remove</p>
             <ul class="list-plain" id="fcPosts">${u}</ul>
           </div>
           ${m}`:""}
  `}function T$(e){var d;ht();const t=Bd(),s=((d=e==null?void 0:e.query)==null?void 0:d.club)||"",{user:a}=D(),i=t.map(u=>C$(u,s)).join(""),n=t.filter(u=>u.privacy==="public").length,o=t.length-n,r=`
    <div class="card" id="fcCreateCard">
      <h3 style="margin:0 0 6px">Create club · TEST MODE</h3>
      <p class="muted" style="margin:0 0 10px;font-size:12px">Approved creators / demo admin. Custom name + graphic URL. Optional paid/private room using membership permissions.</p>
      <form id="fcCreateForm">
        <label class="muted" style="font-size:12px">Name</label>
        <input id="fcName" maxlength="48" required placeholder="My Fan Club" style="width:100%;margin:4px 0 10px;background:#0e0e14;border:1px solid var(--line);border-radius:12px;padding:10px;color:inherit" />
        <label class="muted" style="font-size:12px">Description</label>
        <textarea id="fcDesc" maxlength="280" rows="2" placeholder="What this club is about…" style="width:100%;margin:4px 0 10px;background:#0e0e14;border:1px solid var(--line);border-radius:12px;padding:10px;color:inherit;resize:vertical"></textarea>
        <label class="muted" style="font-size:12px">Graphic URL</label>
        <input id="fcGraphic" placeholder="/brand/pikk-logo-square.png" style="width:100%;margin:4px 0 10px;background:#0e0e14;border:1px solid var(--line);border-radius:12px;padding:10px;color:inherit" />
        <label class="muted" style="font-size:12px">Room privacy</label>
        <select id="fcPrivacy" style="width:100%;margin:4px 0 12px;background:#0e0e14;border:1px solid var(--line);border-radius:12px;padding:10px;color:inherit">
          <option value="public">Public discussion</option>
          <option value="members">Members only</option>
          <option value="paid">Paid / PIKK+ gate</option>
        </select>
        <button class="btn primary" type="submit">Create club</button>
        <button class="btn ghost" type="button" id="fcSeedBtn">Reseed demos</button>
        ${a?"":'<button class="btn" type="button" id="fcSignIn">Sign in demo</button>'}
        ${Ha()?'<button class="btn ghost" type="button" id="fcAdmin">Toggle demo admin</button>':""}
        <p class="chip" style="margin-top:10px">TEST MODE · no real payments · DBS branding stays prominent</p>
      </form>
    </div>`,c=s?A$(s):`
      <section class="fanclubs-hero" aria-labelledby="fanclubs-heading">
        <div class="fanclubs-eyebrow">PIKK CONNECT <span aria-hidden="true">◆</span> CREATOR COMMUNITIES</div>
        <h2 id="fanclubs-heading">Find your people. Build your club.</h2>
        <p>Explore creator-led communities, join conversations, and follow the artists you love. Your existing clubs and local demo activity stay right here.</p>
        <div class="fanclubs-hero-actions">
          <button class="btn primary" type="button" data-fc-jump="fcDiscover">Discover clubs</button>
          <button class="btn ghost" type="button" data-fc-jump="fcCreateCard">Create a club</button>
        </div>
        <div class="fanclubs-hero-note">TEST MODE · Clubs, memberships and posts are browser-local demo data</div>
      </section>
      <section class="fanclubs-stats" aria-label="Club directory overview">
        <div><span>Available clubs</span><strong>${t.length}</strong><small>In this demo</small></div>
        <div><span>Public rooms</span><strong>${n}</strong><small>Open discussions</small></div>
        <div><span>Private / gated</span><strong>${o}</strong><small>Demo access controls</small></div>
      </section>
      <section class="card fanclubs-discover" id="fcDiscover" aria-labelledby="fcDiscoverTitle">
        <div class="fanclubs-discover-head">
          <div><h3 id="fcDiscoverTitle">Discover clubs</h3><p class="muted">Find communities by club, host or topic.</p></div>
          <a class="btn ghost" href="#/community">Community Lounge</a>
        </div>
        <label for="fcSearch">Search clubs</label>
        <input id="fcSearch" type="search" autocomplete="off" placeholder="Search clubs, creators or interests" />
        <p id="fcSearchStatus" class="muted" role="status" aria-live="polite">Showing ${t.length} of ${t.length} clubs</p>
        <div class="fanclubs-grid">${i||'<p class="muted">No clubs yet.</p>'}</div>
        <p id="fcNoResults" class="muted" hidden>No clubs match your search. Try a different name or topic.</p>
      </section>
      ${r}
    `;return L("Fan Clubs",`<div class="fanclubs-studio">${c}</div>`,{lead:"Creator communities inside DBS Lounge · DEMO.",badge:"Phase 2 demo"})}function P$(e){var a,i,n,o,r,c,d;e.querySelectorAll("[data-fc-jump]").forEach(u=>u.addEventListener("click",()=>{var p;const m=u.getAttribute("data-fc-jump");(p=e.querySelector(`#${m}`))==null||p.scrollIntoView({behavior:"smooth",block:"start"})}));const t=e.querySelector("#fcSearch"),s=()=>{const u=String((t==null?void 0:t.value)||"").trim().toLocaleLowerCase(),m=[...e.querySelectorAll(".fanclub-card[data-search]")];let p=0;m.forEach(b=>{const y=(b.dataset.search||"").toLocaleLowerCase().includes(u);b.hidden=!y,y&&(p+=1)});const f=e.querySelector("#fcSearchStatus");f&&(f.textContent=`Showing ${p} of ${m.length} clubs`);const v=e.querySelector("#fcNoResults");v&&(v.hidden=p>0||!u)};t==null||t.addEventListener("input",s),t==null||t.addEventListener("keydown",u=>{u.key!=="Escape"||!t.value||(u.preventDefault(),u.stopPropagation(),t.value="",s())}),e.querySelectorAll("[data-open-club]").forEach(u=>{u.addEventListener("click",()=>Le(u.getAttribute("data-open-club")))}),(a=e.querySelector("[data-back-list]"))==null||a.addEventListener("click",()=>Le()),(i=e.querySelector("#fcSignIn"))==null||i.addEventListener("click",()=>{kt("DemoFan"),Le()}),(n=e.querySelector("#fcAdmin"))==null||n.addEventListener("click",()=>{var m,p;kt("DemoAdmin");const u=!ae();yn(u),g(u?"Demo admin on":"Demo admin off"),Le(((m=e.querySelector("[data-leave],[data-join]"))==null?void 0:m.getAttribute("data-leave"))||((p=e.querySelector("[data-join]"))==null?void 0:p.getAttribute("data-join"))||void 0)}),(o=e.querySelector("#fcSeedBtn"))==null||o.addEventListener("click",()=>{ht({force:!0}),g("Demo clubs reseeded"),Le()}),(r=e.querySelector("#fcCreateForm"))==null||r.addEventListener("submit",u=>{var y,k,S,E,w;u.preventDefault(),kt("DemoCreator");const m=(y=e.querySelector("#fcName"))==null?void 0:y.value,p=(k=e.querySelector("#fcDesc"))==null?void 0:k.value,f=((S=e.querySelector("#fcGraphic"))==null?void 0:S.value)||"/brand/pikk-logo-square.png",v=((E=e.querySelector("#fcPrivacy"))==null?void 0:E.value)||"public",b=Nf({name:m,description:p,graphic:f,privacy:v});if(b.error==="signin")return g("Sign in required");if(b.error==="name")return g("Name required");g("Club created · TEST MODE"),Le((w=b.club)==null?void 0:w.id)}),e.querySelectorAll("[data-join]").forEach(u=>{u.addEventListener("click",()=>{kt();const m=u.getAttribute("data-join");if(jd(m).error)return g("Could not join");g("Joined club"),Le(m)})}),e.querySelectorAll("[data-leave]").forEach(u=>{u.addEventListener("click",()=>{kt();const m=u.getAttribute("data-leave"),p=Bf(m);if(p.error==="host")return g("Host cannot leave — transfer later");if(p.error)return g("Could not leave");g("Left club"),Le(m)})}),e.querySelectorAll("[data-follow]").forEach(u=>{u.addEventListener("click",()=>{kt();const m=u.getAttribute("data-follow");jf(m),g("Following · optional"),Le(m)})}),e.querySelectorAll("[data-unfollow]").forEach(u=>{u.addEventListener("click",()=>{kt();const m=u.getAttribute("data-unfollow");Ff(m),g("Unfollowed"),Le(m)})}),(c=e.querySelector("#fcUnlockSkeet"))==null||c.addEventListener("click",()=>{kt(),gn("skeet+",!0),g("PIKK+ unlocked · TEST MODE");const u=new URLSearchParams(location.hash.split("?")[1]||"");Le(u.get("club")||void 0)}),(d=e.querySelector("#fcPostForm"))==null||d.addEventListener("submit",u=>{var b;u.preventDefault(),kt();const p=new URLSearchParams(location.hash.split("?")[1]||"").get("club"),f=(b=e.querySelector("#fcPostText"))==null?void 0:b.value,v=Vf(p,f);if(v.error==="gated")return g("Room gated");if(v.error==="empty")return g("Write something");if(v.error)return g("Could not post");g("Posted"),Le(p)}),e.querySelectorAll("[data-pin]").forEach(u=>{u.addEventListener("click",()=>{const m=u.getAttribute("data-club");if(Hf(m,u.getAttribute("data-pin")).error==="mod")return g("Mods only");g("Pin toggled · TEST MODE"),Le(m)})}),e.querySelectorAll("[data-remove]").forEach(u=>{u.addEventListener("click",()=>{const m=u.getAttribute("data-club");if(zf(m,u.getAttribute("data-remove")).error==="mod")return g("Mods only");g("Post removed · TEST MODE"),Le(m)})})}function Hr(){H("#/loyalty")}function zr(){const{user:e}=D();if(e)return e;const t=Va("LoyalFan");return g("Signed in as LoyalFan · local demo"),t||D().user}function ki(e,t,s){var i;zr();const a=Eg(e,{points:t,note:s});if(a.error==="signin")return g("Sign in required");if(a.error==="cooldown")return g("Anti-farming · wait a few seconds");if(a.error==="daily_cap")return g("Daily cap hit · come back tomorrow (demo)");if(a.error)return g("Could not record");(a.newBadges||[]).filter(n=>n!=="day_one"||(a.loyalty.badges||[]).includes("day_one")),(i=a.newBadges)!=null&&i.length?g(`+${t} pts · badge: ${a.newBadges.join(", ")}`):g(`+${t} pts · ${s}`),Hr()}function I$(){const{user:e}=D(),t=Za(),a=cu().map(o=>{const r=o.unlocked;return`<div class="card" style="opacity:${r?1:.55};margin:0">
        <div class="row" style="justify-content:space-between;gap:8px">
          <strong>${l(o.name)}</strong>
          <span class="chip">${r?"Unlocked":"Locked"}</span>
        </div>
        <p class="muted" style="margin:6px 0 0;font-size:12px">${l(o.blurb)}</p>
      </div>`}).join(""),i=(t.history||[]).length===0?'<p class="muted" style="margin:0">No actions yet — try a listen tick or join a club.</p>':`<ul class="list-plain">${(t.history||[]).slice(0,12).map(o=>`<li style="padding:8px 0;border-top:1px solid rgba(255,255,255,.06)">
            <div class="row" style="justify-content:space-between">
              <span><strong>+${o.points}</strong> · ${l(o.note||o.kind)}</span>
              <span class="muted" style="font-size:12px">${l(z(o.at))}</span>
            </div>
          </li>`).join("")}</ul>`,n=t.publicVisible?"Your badges & points can appear on your profile (demo flag).":"History & achievements are private — only you see them here.";return L("Loyalty Club",`
    <div class="pikk-loyalty-studio">
    <section class="pikk-loyalty-hero" aria-label="PIKK Loyalty rewards overview">
      <p class="kicker">PIKK REWARDS · RECOGNITION BEYOND SPENDING</p>
      <h2>Earn your place. <span>Get recognized.</span></h2>
      <p class="muted" style="margin:0 0 10px">Badges for listening, attending lives, and Fan Club participation — <strong>not purchase-only</strong>. Paid gifts are never the only loyalty signal. Anti-farming cooldowns + daily caps apply (TEST MODE).</p>
      <div class="pikk-loyalty-stats" aria-label="Your demo loyalty totals">
        <span class="pikk-loyalty-points">${t.points}</span>
        <span class="muted">points</span>
        <span class="chip">${(t.badges||[]).length} badges</span>
        <span class="chip">TEST MODE</span>
      </div>
      ${e?"":'<p class="chip" style="margin-top:10px">Sign in to earn · local demo</p>'}
      <div class="pikk-loyalty-hero-mark" aria-hidden="true">★</div>
    </section>

    <div class="card pikk-loyalty-panel pikk-loyalty-actions">
      <h3 style="margin:0 0 8px">Demo actions</h3>
      <p class="muted" style="margin:0 0 10px;font-size:12px">Healthy participation stubs — not a spend ladder.</p>
      <div class="row wrap" style="gap:8px">
        <button class="btn primary" id="loyListen">Listen tick · +5</button>
        <button class="btn" id="loyLive">Attend live stub · +8</button>
        <button class="btn" id="loyClub">Join a Fan Club · +10</button>
        <button class="btn" id="loyHelp">Helper tip · +6</button>
        <button class="btn ghost" id="loyReset">Reset demo</button>
      </div>
      <div class="row wrap" style="gap:8px;margin-top:12px">
        <a class="btn" href="#/music">Music</a>
        <a class="btn" href="#/live">Live</a>
        <a class="btn" href="#/fanclubs">Fan Clubs</a>
        <a class="btn" href="#/openmic">Open Mic</a>
      </div>
    </div>

    <div class="card pikk-loyalty-panel pikk-loyalty-privacy">
      <h3 style="margin:0 0 6px">Visibility</h3>
      <p class="muted" style="margin:0 0 10px;font-size:12px">${l(n)}</p>
      <label class="row" style="gap:8px;align-items:center;cursor:pointer">
        <input type="checkbox" id="loyPublic" ${t.publicVisible?"checked":""} />
        <span>Show badges publicly (demo)</span>
      </label>
    </div>

    <div class="card pikk-loyalty-panel pikk-loyalty-badges">
      <h3 style="margin:0 0 10px">Badges</h3>
      <div class="pikk-loyalty-badge-grid">${a}</div>
    </div>

    <div class="card pikk-loyalty-panel pikk-loyalty-activity">
      <h3 style="margin:0 0 8px">Recent activity</h3>
      ${i}
    </div>

    <div class="card pikk-loyalty-panel pikk-loyalty-roadmap">
      <h3 style="margin:0 0 6px">Admin-ish rollup · optional</h3>
      <p class="muted" style="margin:0;font-size:12px">Future Admin Fan Loyalty dashboard (plan § Live Gift Effects) can list tenure, attendance, and opted-in history. This page stays fan-facing; no purchase-only ranking.</p>
    </div>
    </div>
    `,{lead:"Recognition for healthy participation · DEMO.",badge:"Phase 2 demo"})}function M$(e){var t,s,a,i,n,o;(t=e.querySelector("#loyListen"))==null||t.addEventListener("click",()=>ki("listen",5,"Authorized listening tick")),(s=e.querySelector("#loyLive"))==null||s.addEventListener("click",()=>ki("live",8,"Attended live (stub)")),(a=e.querySelector("#loyHelp"))==null||a.addEventListener("click",()=>ki("help",6,"Shared community helper tip")),(i=e.querySelector("#loyClub"))==null||i.addEventListener("click",()=>{zr(),ht();const r=Bd(),c=r.find(d=>d.privacy==="public")||r[0];c&&jd(c.id),ki("club",10,c?`Joined ${c.name}`:"Joined Fan Club")}),(n=e.querySelector("#loyPublic"))==null||n.addEventListener("change",r=>{zr(),$g(r.target.checked),g(r.target.checked?"Public visibility on":"Achievements private"),Hr()}),(o=e.querySelector("#loyReset"))==null||o.addEventListener("click",()=>{xg(),g("Loyalty demo reset"),Hr()})}function is(){H("#/openmic")}function fr(e="MicHopeful"){const{user:t}=D();if(t)return t;const s=Va(e);return g(`Signed in as ${e} · local demo`),s||D().user}function Uc(e){return`<span class="chip">${l(e==="approved"?"Approved":e==="rejected"?"Rejected":"Pending")}</span>`}function L$(){const e=Tg(),t=e.chipLabel||"House rotation",s=e.embed?$t(e.embed,"rel=0"):"";return`
    <div class="card sp-stage sp-house" id="omHouse" role="status">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:center">
        <div class="chip">${l(t)}</div>
        <span class="chip">TEST MODE</span>
      </div>
      <p class="muted" style="margin:8px 0 0;font-size:12px">
        24/7 idle filler · DatBoiSkeet catalog when no live Open Mic performer · <strong>not a fake live act</strong> · original YouTube only
      </p>
      ${s?`<div class="sp-house-embed hero-video" style="margin-top:12px">
               <iframe src="${l(s)}" title="${l(e.title)}" allowfullscreen loading="lazy"
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
             </div>`:""}
      <div class="sp-now">
        <div>
          <div class="sp-now-title">${l(e.title)}</div>
          <div class="sp-now-meta">${l(e.artist||"DatBoiSkeet")} · house catalog</div>
          <p class="muted sp-note">${l(e.note||"")}</p>
          ${e.youtube?`<p style="margin:8px 0 0"><a class="btn ghost" href="${l(e.youtube)}" target="_blank" rel="noopener">Open on YouTube</a></p>`:""}
        </div>
      </div>
      <div class="row wrap" style="gap:8px;margin-top:12px">
        <button class="btn" type="button" id="omNextHouse">Next house</button>
        <a class="btn ghost" href="#/spotlight">24/7 Spotlight</a>
      </div>
    </div>`}function _$(){sa();const{user:e}=D(),t=ae(),s=Ag(),a=e?Ar().filter(d=>d.userId===e.id):[],i=t?Ar({status:"pending"}):[],n=a.filter(d=>d.status==="pending").length,o=s.length===0?'<p class="muted" style="margin:0">No approved performers yet.</p>':s.map(d=>`<article class="card" style="margin:0 0 10px">
              <div class="row" style="justify-content:space-between;gap:8px">
                <div>
                  <strong>${l(d.trackTitle)}</strong>
                  <div class="muted" style="font-size:12px">@${l(d.username)} · ${l(d.talent)}</div>
                </div>
                ${Uc("approved")}
              </div>
              <p style="margin:8px 0 0">${l(d.profileNote||"Featured in PIKK Open Mic showcase.")}</p>
              <p class="muted" style="font-size:11px;margin:8px 0 0">Not a paid ranking · discovery showcase</p>
            </article>`).join(""),r=a.length===0?'<p class="muted" style="margin:0">You have no applications yet.</p>':`<ul class="list-plain">${a.map(d=>`<li style="padding:10px 0;border-top:1px solid rgba(255,255,255,.06)">
              <div class="row" style="justify-content:space-between">
                <strong>${l(d.trackTitle)}</strong>
                ${Uc(d.status)}
              </div>
              <div class="muted" style="font-size:12px">${l(d.talent)} · ${l(z(d.at))}</div>
            </li>`).join("")}</ul>`,c=t?`<div class="card">
         <h3 style="margin:0 0 8px">Admin review · TEST MODE</h3>
         <p class="muted" style="margin:0 0 10px;font-size:12px">Approve for showcase or reject. Distinct from pay-to-win.</p>
         ${i.length===0?'<p class="muted" style="margin:0">No pending applications.</p>':i.map(d=>`<div style="padding:10px 0;border-top:1px solid rgba(255,255,255,.06)">
                     <strong>${l(d.trackTitle)}</strong> · @${l(d.username)} · ${l(d.talent)}
                     <p class="muted" style="margin:4px 0;font-size:12px">${l(d.profileNote)}</p>
                     <p class="chip">Rights certified: ${d.rightsCertified?"yes":"no"}</p>
                     <div class="row wrap" style="gap:8px;margin-top:8px">
                       <button class="btn primary" data-om-approve="${l(d.id)}">Approve</button>
                       <button class="btn" data-om-reject="${l(d.id)}">Reject</button>
                     </div>
                   </div>`).join("")}
       </div>`:"";return L("Open Mic",`
    <div class="openmic-studio">
      <header class="openmic-hero">
        <p class="openmic-eyebrow">PIKK LIVE <span aria-hidden="true">◆</span> TALENT DISCOVERY</p>
        <h2>Your sound. <span>Your stage.</span></h2>
        <p>Apply for the Open Mic showcase, hear the original DatBoiSkeet house rotation and discover emerging performers.</p>
        <div class="openmic-hero-actions">
          <button type="button" class="btn primary" data-om-jump="omApplyCard">Apply to perform</button>
          <button type="button" class="btn ghost" data-om-jump="omShowcaseCard">Discover talent</button>
        </div>
        <p class="openmic-hero-note">TEST MODE · Local applications and review · No real live stream, uploads or paid placements</p>
      </header>
      <section class="openmic-stats" aria-label="Open Mic local demo overview">
        <div><span>Approved showcase</span><strong>${s.length}</strong><small>Demo performers</small></div>
        <div><span>Your applications</span><strong>${a.length}</strong><small>On this device</small></div>
        <div><span>Awaiting review</span><strong>${n}</strong><small>Your pending submissions</small></div>
      </section>
    ${L$()}

    <div class="card openmic-panel">
      <p class="kicker">§30 · 24/7 Live category · Talent Discovery</p>
      <h2 style="margin:0 0 6px">Open Mic &amp; Talent Discovery</h2>
      <p class="muted" style="margin:0 0 10px"><strong>24/7 Live category</strong> (like Spotlight) — not Social. Opt-in showcase for rappers, singers, DJs, producers. Submit music + profile, certify rights, apply for approval. Approved artists appear in the PIKK discovery showcase — <strong>not a paid ranking</strong>.</p>
      <nav class="live-cat-chips" aria-label="Live categories" style="margin:0 0 12px">
        <a class="live-cat-chip" href="#/live">Live</a>
        <a class="live-cat-chip on" href="#/openmic" aria-current="page">Open Mic / Talent Discovery (24/7)</a>
        <a class="live-cat-chip" href="#/spotlight">Spotlight (24/7)</a>
      </nav>
      <div class="row wrap" style="gap:8px">
        <a class="btn" href="#/spotlight">24/7 Spotlight</a>
        <a class="btn" href="#/live">Live</a>
        <a class="btn" href="#/music">Music</a>
        <a class="btn" href="#/fanclubs">Fan Clubs</a>
        <button class="btn ghost" id="omSeed">Reseed demos</button>
        ${Ha()?`<button class="btn ghost" id="omAdmin">${t?"Admin on":"Toggle demo admin"}</button>`:""}
      </div>
      <p class="chip" style="margin-top:10px">TEST MODE · no pay-to-win</p>
    </div>

    <div class="card openmic-panel" id="omApplyCard">
      <h3 style="margin:0 0 8px">Apply</h3>
      <form id="omForm">
        <label class="muted" style="font-size:12px">Talent</label>
        <select id="omTalent" style="width:100%;margin:4px 0 10px;background:#0e0e14;border:1px solid var(--line);border-radius:12px;padding:10px;color:inherit">
          <option value="rapper">Rapper</option>
          <option value="singer">Singer</option>
          <option value="dj">DJ</option>
          <option value="producer">Producer</option>
          <option value="other">Other</option>
        </select>
        <label class="muted" style="font-size:12px">Track / piece title</label>
        <input id="omTitle" required maxlength="80" placeholder="Song or freestyle title" style="width:100%;margin:4px 0 10px;background:#0e0e14;border:1px solid var(--line);border-radius:12px;padding:10px;color:inherit" />
        <label class="muted" style="font-size:12px">Profile note</label>
        <textarea id="omNote" maxlength="240" rows="2" placeholder="Who you are · what you want to share" style="width:100%;margin:4px 0 10px;background:#0e0e14;border:1px solid var(--line);border-radius:12px;padding:10px;color:inherit;resize:vertical"></textarea>
        <label class="row" style="gap:8px;align-items:flex-start;margin:0 0 12px;cursor:pointer">
          <input type="checkbox" id="omRights" required style="margin-top:3px" />
          <span style="font-size:13px">I certify I have the rights to submit this material and understand PIKK may moderate / feature approved work under promotional terms (demo).</span>
        </label>
        <button class="btn primary" type="submit">Submit application</button>
        ${e?"":'<button class="btn" type="button" id="omSignIn">Sign in demo</button>'}
      </form>
    </div>

    <div class="card openmic-panel">
      <h3 style="margin:0 0 8px">Your applications</h3>
      ${r}
    </div>

    ${c}

    <div class="card openmic-panel" id="omShowcaseCard">
      <h3 style="margin:0 0 8px">Approved showcase</h3>
      <p class="muted" style="margin:0 0 10px;font-size:12px">Featured performers · discovery, not spend rank</p>
      ${o}
    </div>
    </div>
    `,{lead:"24/7 house catalog when idle · opt-in talent showcase · DEMO.",badge:"Phase 2 demo"})}function D$(e){var t,s,a,i,n;e.querySelectorAll("[data-om-jump]").forEach(o=>{o.addEventListener("click",()=>{const r=o.getAttribute("data-om-jump"),c=r==="omApplyCard"||r==="omShowcaseCard"?e.querySelector("#"+r):null;c==null||c.scrollIntoView({behavior:"smooth",block:"start"})})}),(t=e.querySelector("#omSignIn"))==null||t.addEventListener("click",()=>{fr(),is()}),(s=e.querySelector("#omAdmin"))==null||s.addEventListener("click",()=>{fr("DemoAdmin");const o=!ae();yn(o),g(o?"Demo admin on":"Demo admin off"),is()}),(a=e.querySelector("#omSeed"))==null||a.addEventListener("click",()=>{sa({force:!0}),g("Open Mic demos reseeded"),is()}),(i=e.querySelector("#omForm"))==null||i.addEventListener("submit",o=>{var d,u,m,p;o.preventDefault(),fr();const r=(d=e.querySelector("#omRights"))==null?void 0:d.checked,c=Ig({talent:(u=e.querySelector("#omTalent"))==null?void 0:u.value,trackTitle:(m=e.querySelector("#omTitle"))==null?void 0:m.value,profileNote:(p=e.querySelector("#omNote"))==null?void 0:p.value,rightsCertified:!!r});if(c.error==="rights")return g("Rights certification required");if(c.error==="title")return g("Title required");if(c.error==="pending")return g("You already have a pending application");if(c.error)return g("Could not submit");g("Application submitted · pending review"),is()}),e.querySelectorAll("[data-om-approve]").forEach(o=>{o.addEventListener("click",()=>{if(Tr(o.getAttribute("data-om-approve"),"approved").error==="admin")return g("Admin only");g("Approved · showcase"),is()})}),e.querySelectorAll("[data-om-reject]").forEach(o=>{o.addEventListener("click",()=>{if(Tr(o.getAttribute("data-om-reject"),"rejected","Demo reject").error==="admin")return g("Admin only");g("Rejected"),is()})}),(n=e.querySelector("#omNextHouse"))==null||n.addEventListener("click",()=>{const o=Pg();g("Next house · "+(o.chipLabel||"House")),is()})}let Je=null,cs="all";try{const e=sessionStorage.getItem("dbs_shop_cat");e&&(cs=e,sessionStorage.removeItem("dbs_shop_cat"));const t=sessionStorage.getItem("dbs_shop_preview");t&&(Je=t,sessionStorage.removeItem("dbs_shop_preview"))}catch{}function qt(){H("#/profile-shop")}function Bt(e){return Ai.find(t=>t.id===e)||null}function nm(e){return du(e)}function O$(e){const t={...e.equipped},s=Je?Bt(Je):null;if(s){const a=nm(s);a&&(t[a]=s.id)}return t}function q$(e){return`rarity-${l(e||"rare")}`}function R$(e){return`$${Number(e).toFixed(2)}`}function K$(e){const{user:t}=D(),s=O$(e),a=s.frame?Bt(s.frame):null,i=s.effect?Bt(s.effect):null,n=s.banner?Bt(s.banner):null,o=s.nameStyle?Bt(s.nameStyle):null,r=s.badge?Bt(s.badge):null,c=(t==null?void 0:t.username)||"DemoFan",d=e.reduceMotion,u=i?`shop-fx shop-fx--${l(i.id.replace(/^fx-/,""))}${d?" shop-fx--still":""}`:"",m=o?`shop-name shop-name--${l(o.id.replace(/^name-/,""))}`:"shop-name",p=a?`shop-avatar-frame shop-frame--${l(a.id.replace(/^frame-/,""))}`:"shop-avatar-frame";return`
    <div class="shop-preview card" id="shopPreview">
      <div class="row wrap" style="justify-content:space-between;gap:8px;margin-bottom:10px">
        <h3 style="margin:0">Live preview</h3>
        <span class="chip">CONCEPT</span>
      </div>
      <div class="${n?`shop-preview-banner shop-banner--${l(n.id.replace(/^ban-/,""))}`:"shop-preview-banner shop-banner--default"}" aria-hidden="true">
        <span class="shop-banner-emoji">${n?l(n.emoji):"🎧"}</span>
      </div>
      <div class="shop-preview-body ${u}">
        <div class="${p}">
          <div class="shop-avatar-inner">${l(c.slice(0,1).toUpperCase())}</div>
          ${a?`<span class="shop-frame-emoji" aria-hidden="true">${l(a.emoji)}</span>`:""}
        </div>
        <div class="shop-preview-meta">
          <div class="${m}">${l(c)}</div>
          <p class="muted small" style="margin:4px 0 0">Cosmetic preview only · not a status grant</p>
          ${r?`<span class="shop-cosmetic-badge" title="Cosmetic style — not Verified/Founder">${l(r.emoji)} ${l(r.name)}</span>`:'<span class="muted small">No cosmetic badge equipped</span>'}
        </div>
      </div>
      <div class="shop-equipped-row">
        ${["frame","effect","banner","nameStyle","badge"].map(v=>{const b=s[v],y=b?Bt(b):null,k=v==="nameStyle"?"Name":v.charAt(0).toUpperCase()+v.slice(1);return`<span class="shop-eq-chip ${y?"on":""}">${l(k)}: ${y?l(y.emoji+" "+y.name):"—"}</span>`}).join("")}
      </div>
    </div>`}function N$(e,t){const s=t.owned.includes(e.id),a=nm(e),i=a&&t.equipped[a]===e.id,n=Je===e.id;return`
    <article class="cosmetic-card ${q$(e.rarity)} ${n?"is-selected":""} ${s?"is-owned":""} ${i?"is-equipped":""}" data-id="${l(e.id)}">
      <div class="cosmetic-art" role="button" tabindex="0" data-preview="${l(e.id)}" aria-label="Preview ${l(e.name)}">
        <span class="cosmetic-emoji">${l(e.emoji)}</span>
        <span class="concept-flag">CONCEPT</span>
        ${s?'<span class="owned-flag">Owned</span>':""}
        ${i?'<span class="equipped-flag">Equipped</span>':""}
      </div>
      <div class="body">
        <div class="name">${l(e.name)}</div>
        <div class="meta">${l(e.category)} · ${l(e.rarity)}</div>
        <div class="price">${R$(e.price)} <span class="chip" style="margin-left:4px">TEST MODE</span></div>
        <div class="cosmetic-actions row wrap" style="gap:6px;margin-top:8px">
          <button type="button" class="btn ghost shop-act" data-act="preview" data-id="${l(e.id)}">Preview</button>
          ${s?i?`<button type="button" class="btn shop-act" data-act="unequip" data-slot="${l(a)}" data-id="${l(e.id)}">Unequip</button>`:`<button type="button" class="btn primary shop-act" data-act="equip" data-id="${l(e.id)}">Equip</button>`:`<button type="button" class="btn primary shop-act" data-act="unlock" data-id="${l(e.id)}">Unlock · TEST MODE</button>`}
        </div>
      </div>
    </article>`}function B$(){const e=zt(),t=cs==="all"?Ai:Ai.filter(n=>n.category===cs),s=Fm.map(n=>`<button type="button" class="shop-chip ${cs===n.id?"on":""}" data-cat="${l(n.id)}" aria-pressed="${cs===n.id?"true":"false"}">${l(n.label)}</button>`).join(""),a=t.length===0?'<p class="muted">No cosmetics in this category.</p>':`<div class="cosmetic-grid">${t.map(n=>N$(n,e)).join("")}</div>`,i=`
    <div class="shop-concept">
      <img src="/design/DBS_Profile_Shop_Concept.png" alt="Profile Shop concept art" />
    </div>

    <div class="shop-note">
      <strong>Digital cosmetics ≠ physical merch.</strong>
      Frames, effects, banners, name styles, and badge <em>styles</em> live here (CONCEPT / TEST MODE — no real charges).
      Physical Foreign X-Change gear stays on
      <a href="#/merch">#/merch</a>
      and
      <a href="https://foreignx-change.com" target="_blank" rel="noopener">foreignx-change.com</a>
      (homepage only — no invented product URLs).
      Cosmetic badges never grant Founder or Verified status.
    </div>

    ${K$(e)}

    <div class="card">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:center;margin-bottom:10px">
        <h3 style="margin:0">Catalog · ${Ai.length} items</h3>
        <div class="row wrap" style="gap:8px">
          <span class="chip">${e.owned.length} owned</span>
          <span class="chip">CONCEPT</span>
          <span class="chip">TEST MODE</span>
        </div>
      </div>
      <div class="shop-chips" role="group" aria-label="Cosmetic categories">${s}</div>
      <label class="shop-reduce row" style="gap:8px;align-items:center;margin:0 0 12px;cursor:pointer">
        <input type="checkbox" id="shopReduceMotion" ${e.reduceMotion?"checked":""} />
        <span>Reduce motion (effects)</span>
      </label>
      <div class="row wrap" style="gap:8px;margin-bottom:14px">
        <button type="button" class="btn" id="shopBundle">Unlock starter bundle · TEST MODE</button>
        <button type="button" class="btn ghost" id="shopReset">Reset demo inventory</button>
        <a class="btn" href="#/merch">Physical merch</a>
        <a class="btn" href="#/profile">Profile</a>
      </div>
      ${a}
    </div>
  `;return L("Profile Shop",i,{lead:"PIKK digital cosmetics · live preview · CONCEPT / TEST MODE.",badge:"Phase 2 · CONCEPT"})}function j$(e){var s,a,i;e.querySelectorAll(".shop-chip").forEach(n=>{n.addEventListener("click",()=>{cs=n.dataset.cat||"all",qt();const o=[...document.querySelectorAll(".shop-chip")].find(r=>r.dataset.cat===cs);o==null||o.focus()})}),(s=e.querySelector("#shopReduceMotion"))==null||s.addEventListener("change",n=>{Ng(n.target.checked),g(n.target.checked?"Motion reduced":"Motion on"),qt()}),(a=e.querySelector("#shopBundle"))==null||a.addEventListener("click",()=>{var o;const n=Og();g(`Starter bundle unlocked · ${((o=n.unlocked)==null?void 0:o.length)||0} items · no charge`),qt()}),(i=e.querySelector("#shopReset"))==null||i.addEventListener("click",()=>{Bg(),Je=null,g("Demo inventory reset"),qt()});const t=n=>{Je=n,g("Preview updated"),qt()};e.querySelectorAll("[data-preview]").forEach(n=>{n.addEventListener("click",()=>t(n.dataset.preview)),n.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),t(n.dataset.preview))})}),e.querySelectorAll(".shop-act").forEach(n=>{n.addEventListener("click",()=>{const o=n.dataset.act,r=n.dataset.id;if(o==="preview")return t(r);if(o==="unlock"){const c=Dg(r);return c.error?g("Could not unlock"):(Je=r,g(c.already?"Already owned · TEST MODE":"Unlocked · TEST MODE · no charge"),qt())}if(o==="equip"){const c=Rg(r);return c.error==="not_owned"?g("Unlock first · TEST MODE"):c.error?g("Could not equip"):(Je=r,g("Equipped"),qt())}if(o==="unequip"){const c=n.dataset.slot;if(Kg(c).error)return g("Could not unequip");const u=Je?Bt(Je):null;return u&&du(u)===c&&(Je=null),g("Unequipped"),qt()}})})}const F$=["All","Hats","Shirts","Jackets"],U$=["Ladies Shop","Men's Shop","Beauty & Hair","Fashion & Accessories","Lifestyle & Home","Creator Brands","Live Shopping","Deals"];function G$(e,t="All",s=""){const a=String(s||"").trim().toLocaleLowerCase();return e.filter(i=>(t==="All"||i.category===t)&&(!a||`${i.name} ${i.category}`.toLocaleLowerCase().includes(a)))}function V$(e,t="featured"){const s=[...e];return t==="price-asc"?s.sort((a,i)=>Number(a.price)-Number(i.price)):t==="price-desc"?s.sort((a,i)=>Number(i.price)-Number(a.price)):t==="name-asc"?s.sort((a,i)=>String(a.name).localeCompare(String(i.name))):s}function H$(e){return`
    <article class="merch-card pikk-shop-product" data-product-id="${l(e.id)}">
      <div class="img-wrap">
        <img src="${l(e.image)}" alt="${l(e.name)}" loading="lazy" />
      </div>
      <div class="body">
        <span class="chip">${l(e.category)}</span>
        <h3 class="name">${l(e.name)}</h3>
        <p class="price">$ ${Number(e.price).toFixed(2)}</p>
        <a class="btn primary block" href="${l(e.shopUrl)}" target="_blank" rel="noopener noreferrer">
          Shop on Foreign X-Change ↗
        </a>
        <p class="merch-note">External merchant checkout. Confirm sizes, stock, shipping, taxes and returns on the merchant site.</p>
      </div>
    </article>`}function z$(){const e=F$.map(i=>`<button type="button" class="chip pikk-chip pikk-shop-filter${i==="All"?" on":""}"
      data-category="${l(i)}" aria-pressed="${i==="All"?"true":"false"}">${l(i)}</button>`).join(""),t=U$.map(i=>`<li><span>${l(i)}</span><span class="chip">Coming Soon</span></li>`).join(""),a=[Re.find(i=>i.id==="jacket-black")||Re.find(i=>i.category==="Jackets"),Re.find(i=>i.id==="hat-716-orange")||Re.find(i=>i.category==="Hats"),Re.find(i=>i.id==="tee-ptsd")||Re.find(i=>i.category==="Shirts")].filter(Boolean).map(i=>'<a class="pikk-shop-featured-product" href="'+l(i.shopUrl)+'" target="_blank" rel="noopener noreferrer" aria-label="View '+l(i.name)+' on Foreign X-Change"><img src="'+l(i.image)+'" alt="'+l(i.name)+'" loading="eager" decoding="async" /><span>'+l(i.category)+"</span></a>").join("");return L("PIKK Shop",`
    <section class="pikk-shop-showcase pikk-shop-real-hero" aria-label="Featured Foreign X-Change merchandise">
      <div class="pikk-shop-showcase-copy">
        <p class="kicker">PIKK SHOP · FOREIGN X-CHANGE</p>
        <h2>Wear your story.<br/><span>Shop the culture.</span></h2>
        <p>Explore real Foreign X-Change jackets, hats and shirts. Your style, your PIKK.</p>
        <button type="button" class="btn primary" data-shop-scroll>Shop the collection</button>
        <small>External merchant checkout · No PIKK in-app payments</small>
      </div>
      <div class="pikk-shop-hero-gallery" aria-label="Featured product photography">${a}</div>
    </section>
    <section class="card" aria-label="Streetwear brand discovery"><p class="kicker">STYLE WATCH</p><h3>Discover more brands</h3><p class="muted">Editorial discovery only. Foreign X-Change remains the featured shop. No inventory, seller partnership, or PIKK checkout is claimed for these brands.</p><div class="grid-2"><a class="preview-card" href="https://www.chromehearts.com/" target="_blank" rel="noopener noreferrer"><strong>Chrome Hearts</strong><small>Official website ↗</small></a><a class="preview-card" href="https://awfullottacoughsyrup.com/" target="_blank" rel="noopener noreferrer"><strong>Awful Lot of Cough Syrup</strong><small>External brand website ↗</small></a><div class="preview-card"><strong>Kool Kiy</strong><small>Merchant verification pending</small></div><div class="preview-card"><strong>Pape</strong><small>Exact brand identity pending</small></div></div></section>
    <nav class="pikk-shop-departments pikk-shop-category-nav" aria-label="Browse shopping categories">
      <button type="button" class="pikk-shop-category on" data-category="All" aria-pressed="true">Featured</button>
      <button type="button" class="pikk-shop-category" data-category="Jackets" aria-pressed="false">Jackets</button>
      <button type="button" class="pikk-shop-category" data-category="Shirts" aria-pressed="false">Shirts</button>
      <button type="button" class="pikk-shop-category" data-category="Hats" aria-pressed="false">Hats</button>
      <a href="#/profile-shop">Accessories · Preview</a>
    </nav>
    <section class="card pikk-shop-catalog" id="pikkShopCatalog" aria-label="Browse merchandise" style="scroll-margin-top:190px">
      <div class="pikk-shop-catalog-heading"><div><p class="kicker">THE COLLECTION</p><h3>Popular items</h3></div><span class="chip">Authentic Foreign X-Change</span></div>
      <label for="pikkShopSearch">Search merchandise</label>
      <input id="pikkShopSearch" type="search" placeholder="Search hats, shirts, jackets…" autocomplete="off" aria-controls="pikkShopProducts" aria-describedby="pikkShopCount" />
      <div class="row wrap" role="group" aria-label="Product category" style="gap:8px;margin-top:12px">
        ${e}
        <button type="button" class="btn ghost" id="pikkShopReset" style="display:none" hidden>Reset view</button>
      </div>
      <div class="pikk-shop-sort-row" style="display:flex;justify-content:flex-end;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px">
        <label for="pikkShopSort">Sort by</label>
        <select id="pikkShopSort" style="width:auto;min-width:190px;max-width:100%">
          <option value="featured">Featured order</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="name-asc">Name: A to Z</option>
        </select>
      </div>
      <p class="muted small" id="pikkShopCount" aria-live="polite">${Re.length} items</p>
      <div class="merch-grid pikk-shop-premium-grid pikk-shop-real-grid" id="pikkShopProducts">${Re.map(H$).join("")}</div>
      <p class="muted" id="pikkShopEmpty" hidden>No matching merchandise. Try another search or category.</p>
    </section>
    <section class="card" aria-label="PIKK Shop information">
      <span class="chip">PIKK Shop · Phase 1 preview</span>
      <h2>Discover real merchandise</h2>
      <p>Browse existing Foreign X-Change items below. PIKK does not take payments, verify sellers or fulfill orders in this preview.</p>
      <p class="muted small">All purchases open Foreign X-Change. External orders are not subject to an automated PIKK commission.</p>
      <div class="row wrap" style="gap:8px">
        <a class="btn ghost" href="#/merch">Full Foreign X-Change showcase</a>
        <a class="btn ghost" href="#/marketplace">Sponsored offers · TEST MODE</a>
        <a class="btn ghost" href="#/profile-shop">Profile Shop · cosmetic preview</a>
      </div>
    </section>
    <section class="card" aria-label="Future PIKK Shop departments">
      <h3>More PIKK Shop departments</h3>
      <p class="muted small">These sections are planned, not active storefronts. No in-app checkout or seller verification is available yet.</p>
      <ul class="list-plain">${t}</ul>
    </section>
    <section class="card" aria-label="Shop safety and fees">
      <h3>Seller safety &amp; checkout</h3>
      <p class="muted">Future PIKK checkout requires verified seller onboarding, inventory checks, refunds, disputes and payment reconciliation before activation. The planned physical-goods platform fee is 7% of the applicable item subtotal, subject to final payment/legal review; it does not apply to Foreign X-Change offsite orders.</p>
      <p class="muted small">Affiliate enrollment, payable links, commissions and payouts remain disabled · Coming Soon.</p>
    </section>
  `,{lead:"Physical merchandise · external checkout · future verified storefronts"})}function W$(e){var p;const t=e.querySelector("#pikkShopSearch"),s=[...e.querySelectorAll(".pikk-shop-product")],a=[...e.querySelectorAll(".pikk-shop-filter, .pikk-shop-category")],i=e.querySelector("#pikkShopCount"),n=e.querySelector("#pikkShopEmpty"),o=e.querySelector("#pikkShopReset"),r=e.querySelector("#pikkShopSort"),c=e.querySelector("#pikkShopProducts"),d=new Map(s.map(f=>[f.dataset.productId,f]));let u="All";function m(){const f=new Set(G$(Re,u,(t==null?void 0:t.value)||"").map(v=>v.id));for(const v of V$(Re,(r==null?void 0:r.value)||"featured")){const b=d.get(v.id);b&&(c==null||c.appendChild(b))}for(const v of s){const b=f.has(v.dataset.productId);v.hidden=!b,v.style.display=b?"":"none"}if(i&&(i.textContent=`${f.size} ${f.size===1?"item":"items"}`),n&&(n.hidden=f.size>0),o){const v=u!=="All"||!!(t!=null&&t.value.trim())||((r==null?void 0:r.value)||"featured")!=="featured";o.hidden=!v,o.style.display=v?"":"none"}for(const v of a){const b=v.dataset.category===u;v.setAttribute("aria-pressed",String(b)),v.classList.toggle("on",b)}}t==null||t.addEventListener("input",m),t==null||t.addEventListener("keydown",f=>{f.key!=="Escape"||!t.value||f.isComposing||(f.preventDefault(),f.stopPropagation(),t.value="",m())}),r==null||r.addEventListener("change",m),o==null||o.addEventListener("click",()=>{u="All",t&&(t.value=""),r&&(r.value="featured"),m(),t==null||t.focus()}),(p=e.querySelector("[data-shop-scroll]"))==null||p.addEventListener("click",()=>{var f,v,b;t==null||t.focus({preventScroll:!0}),(b=e.querySelector("#pikkShopCatalog"))==null||b.scrollIntoView({behavior:(v=(f=window.matchMedia)==null?void 0:f.call(window,"(prefers-reduced-motion: reduce)"))!=null&&v.matches?"instant":"smooth",block:"start"})});for(const f of a)f.addEventListener("click",()=>{var v;u=f.dataset.category||"All",m(),f.classList.contains("pikk-shop-category")&&((v=e.querySelector("#pikkShopCatalog"))==null||v.scrollIntoView({behavior:"auto",block:"start"}))})}let Bi=null;function fe(){H("#/spotlight")}function gr(){Bi&&(clearInterval(Bi),Bi=null)}function rm(e){const t=Math.max(0,Math.ceil(e/1e3)),s=Math.floor(t/60),a=t%60;return`${s}:${String(a).padStart(2,"0")}`}function al(e){return e==="freestyle"?"Live Freestyle":e==="beat"?"Beat":e==="music_video"?"Music Video":"Song"}function Y$(e){const t=D().user;return!t||!e?!1:(t.following||[]).includes(e)}function il(){return!!D().user}function J$(){return L("24/7 Spotlight",`<div class="card">
      <h3>Sign in required</h3>
      <p class="muted">Join the FIFO Spotlight queue, vote Keep Going / Play Another, and chat from a local demo account.</p>
      <a class="btn primary" href="#/profile">Sign in</a>
    </div>`,{lead:"Continuous music showcase · votes ≠ paid advantage · TEST MODE"})}function Q$(e){return`
    <div class="card sp-rules">
      <h3>How 24/7 Spotlight works</h3>
      <ul class="sp-rules-list">
        <li><strong>Always-on stage</strong> — FIFO queue. Current performer, next-up, and estimated wait are visible.</li>
        <li><strong>Join once</strong> — Song, Beat, Music Video, or Live Freestyle. One active queue spot per user.</li>
        <li><strong>Live Freestyle</strong> — ${Math.round((e.freestyleMs||6e4)/1e3)}s timer. Fans press <strong>Keep Going</strong> (threshold ${e.keepGoing}). Max ${e.maxExtensions} extensions · <strong>3 min total</strong>.</li>
        <li><strong>Uploaded Music</strong> — After End set, audience votes <strong>Play Another?</strong> (threshold ${e.playAnother}). Max <strong>${e.maxUploadStreak}</strong> in a row, then next in queue.</li>
        <li><strong>Votes extend stage time or pick the next track</strong> — they are <em>not</em> wagers, cash prizes, or paid voting advantage. Distinct from Gift Battles.</li>
        <li><strong>House catalog</strong> plays when the queue is empty — real DatBoiSkeet YouTube (Music Videos · Interviews · BTS/vlogs). Labeled <em>House · …</em> · never a fake live act · original source only.</li>
      </ul>
      <p class="muted" style="margin:10px 0 0">TEST MODE · no real uploads / WebRTC · background music pause wiring later.</p>
      <div class="row wrap" style="gap:8px;margin-top:10px">
        <a class="btn ghost" href="#/music">Music / Coming Soon</a>
        <a class="btn ghost" href="#/live">Live</a>
        <a class="btn ghost" href="#/giftbattles">Gift Battles</a>
        <a class="btn ghost" href="#/openmic">Open Mic</a>
      </div>
    </div>`}function X$(e,{showSkip:t=!0}={}){const s=e.chipLabel||e.status||"House rotation",a=e.embed?$t(e.embed,"rel=0"):"";return`
    <div class="card sp-stage sp-house" role="status">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:center">
        <div class="chip">${l(s)}</div>
        <span class="chip">TEST MODE</span>
      </div>
      ${a?`<div class="sp-house-embed hero-video" style="margin-top:12px">
               <iframe src="${l(a)}" title="${l(e.title)}" allowfullscreen loading="lazy"
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
             </div>`:""}
      <div class="sp-now">
        ${e.cover?`<img class="sp-cover" src="${l(St(e.cover))}" alt="" />`:""}
        <div>
          <div class="sp-now-title">${l(e.title)}</div>
          <div class="sp-now-meta">${l(e.artist||"DatBoiSkeet")} · house catalog</div>
          <p class="muted sp-note">${l(e.note||"Approved catalog filler · not a live act")}</p>
          ${e.youtube?`<p style="margin:8px 0 0"><a class="btn ghost" href="${l(e.youtube)}" target="_blank" rel="noopener">Open on YouTube</a></p>`:""}
        </div>
      </div>
      ${t&&il()?`<div class="row wrap" style="gap:8px;margin-top:12px">
               <button class="btn" id="spSkipHouse">Skip house · next</button>
               <span class="muted" style="font-size:12px;align-self:center">Join queue takes the stage over house · Skip advances catalog</span>
             </div>`:""}
    </div>`}function Z$(e,t){if(!e||e.house){const v=e&&e.house?{id:e.id,title:e.title,artist:e.artist,embed:e.embed,youtube:e.youtube,chipLabel:e.chipLabel||"House · Music Video",note:e.note,cover:e.cover,kind:e.houseKind}:Rd();return X$(v)}const s=D().user,a=e.type==="freestyle",i=a&&e.endsAt?Math.max(0,e.endsAt-Date.now()):null,n=Object.keys(e.keepGoingVotes||{}).length,o=Object.keys(e.playAnotherVotes||{}).length,r=e.userId,c=Y$(r),d=s&&s.id===e.userId,u=e.reactions||{fire:0,heart:0,clap:0},m=a?`<div class="sp-timer" aria-live="polite">
         <div class="sp-timer-label">Freestyle timer · ext ${e.extensions||0}/${t.maxExtensions}</div>
         <div class="sp-timer-clock" id="spClock">${rm(i||0)}</div>
         <div class="muted" style="font-size:12px">Keep Going ${n}/${t.keepGoing} · refresh recovers endsAt</div>
       </div>`:`<div class="sp-timer">
         <div class="sp-timer-label">Uploaded · play ${e.playCount||1}/${t.maxUploadStreak}</div>
         <div class="muted" style="font-size:12px">No real audio in TEST MODE · use End set when finished</div>
       </div>`,p=e.awaitingPlayAnother?`<div class="card sp-vote">
         <h3>Play Another?</h3>
         <p class="muted">Audience vote · ${o}/${t.playAnother} · window ends ${e.playAnotherDeadline?z(e.playAnotherDeadline):"soon"} (deadline-based)</p>
         <div class="row wrap" style="gap:8px">
           <button class="btn primary" id="spPlayAnother">Play Another</button>
           <button class="btn ghost" id="spSimPlayAnother">+2 fan votes (demo)</button>
         </div>
       </div>`:a?`<div class="card sp-vote">
           <h3>Keep Going</h3>
           <p class="muted">Votes extend stage time only — not paid advantage · ${n}/${t.keepGoing}</p>
           <div class="row wrap" style="gap:8px">
             <button class="btn primary" id="spKeepGoing" ${(e.extensions||0)>=t.maxExtensions?"disabled":""}>Keep Going</button>
             <button class="btn ghost" id="spSimKeepGoing" ${(e.extensions||0)>=t.maxExtensions?"disabled":""}>+2 fan votes (demo)</button>
           </div>
         </div>`:"",f=d?"":c?`<button class="btn ghost sp-follow" data-follow="${l(r)}" data-on="1">Following</button>`:`<button class="btn ghost sp-follow" data-follow="${l(r)}" data-on="0">Follow</button>`;return`
    <div class="card sp-stage">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:center">
        <div class="chip">On stage · ${l(al(e.type))}</div>
        <span class="chip">TEST MODE</span>
      </div>
      <div class="sp-now">
        <div class="sp-avatar" aria-hidden="true">${l((e.username||"?").slice(0,2).toUpperCase())}</div>
        <div>
          <div class="sp-now-title">${l(e.title)}</div>
          <div class="sp-now-meta">${l(e.artist||e.username)} · ${l(e.username)}</div>
          <div class="row wrap sp-perf-actions" style="gap:8px;margin-top:8px">
            ${f}
            <a class="btn ghost" href="#/profile">Profile</a>
            <a class="btn ghost" href="#/music">Music</a>
            <a class="btn ghost" href="#/giftbattles">Gifts</a>
            <a class="btn ghost" href="#/live">Live</a>
          </div>
        </div>
      </div>
      ${m}
      <div class="row wrap sp-reacts" style="gap:8px;margin-top:10px">
        <button class="btn ghost sp-react" data-kind="fire">🔥 ${u.fire||0}</button>
        <button class="btn ghost sp-react" data-kind="heart">❤️ ${u.heart||0}</button>
        <button class="btn ghost sp-react" data-kind="clap">👏 ${u.clap||0}</button>
      </div>
    </div>
    ${p}`}function eE(e,t,s){const a=r=>Math.max(1,(r+(t?1:0))*2),i=(e||[]).map((r,c)=>`
      <li class="sp-q-row">
        <div>
          <strong>${l(r.username)}</strong>
          <span class="muted"> · ${l(al(r.type))} · ${l(r.title)}</span>
          <div class="muted" style="font-size:12px">${c===0?"Next up":`#${c+1}`} · ~${a(c)} min wait (stub)</div>
        </div>
        <div class="row wrap" style="gap:6px">
          ${s&&r.userId===s.id?'<button class="btn ghost sp-leave-q">Leave</button>':""}
          ${il()?`<button class="btn ghost sp-remove-q" data-qid="${l(r.id)}" title="Demo moderator">Remove</button>`:""}
        </div>
      </li>`).join(""),n=s&&(e||[]).some(r=>r.userId===s.id),o=s&&t&&!t.house&&t.userId===s.id;return`
    <div class="card sp-queue">
      <h3>FIFO queue</h3>
      <p class="muted" style="margin-top:0">${e.length?e.length+" waiting":"Queue empty — house catalog on stage"}${t&&!t.house?" · now: "+l(t.username):t&&t.house?" · house: "+l(t.chipLabel||"House"):""}</p>
      <ul class="sp-list">${i||'<li class="muted">No one waiting</li>'}</ul>
      ${n||o?`<p class="muted">You already have a spot (${o?"on stage":"in queue"}). One active spot per user.</p>
             ${n?'<button class="btn ghost" id="spLeaveQueue">Leave queue</button>':""}`:`<form id="spJoinForm" class="sp-join">
               <label class="field"><span>Type</span>
                 <select name="type" id="spType">
                   <option value="song">Song</option>
                   <option value="beat">Beat</option>
                   <option value="music_video">Music Video</option>
                   <option value="freestyle">Live Freestyle</option>
                 </select>
               </label>
               <label class="field"><span>Title</span>
                 <input name="title" id="spTitle" maxlength="80" placeholder="Track or freestyle label" />
               </label>
               <label class="field"><span>Artist</span>
                 <input name="artist" id="spArtist" maxlength="60" placeholder="${l((s==null?void 0:s.username)||"You")}" />
               </label>
               <p class="muted" style="font-size:12px">Upload processing is out of scope — demo joins with metadata only. Rights confirmation implied (TEST MODE).</p>
               <button class="btn primary" type="submit">Join queue</button>
             </form>`}
    </div>`}function tE(e){if(!il())return"";const t=ae()?"Admin":"Demo moderator · TEST MODE",s=e&&!e.house;return`
    <div class="card sp-mod">
      <h3>Moderator controls</h3>
      <p class="muted" style="margin-top:0"><span class="chip">${l(t)}</span> Skip / remove for safety · fair order otherwise. House Skip → next queue or next house.</p>
      <div class="row wrap" style="gap:8px">
        <button class="btn" id="spSkip" ${e?"":"disabled"}>Skip current</button>
        ${s&&e.type!=="freestyle"&&!e.awaitingPlayAnother?'<button class="btn ghost" id="spEndSet">End set</button>':""}
      </div>
    </div>`}function sE(e){const t=D().user;return!e||e.house||e.type==="freestyle"||e.awaitingPlayAnother||!t||t.id!==e.userId?"":`
    <div class="card">
      <h3>Your set</h3>
      <p class="muted">No real audio file — tap End set when your demo track “finishes”.</p>
      <button class="btn primary" id="spEndSetSelf">End set</button>
    </div>`}function aE(e){return!e||e.house?"":`
    <div class="card sp-chat-card">
      <h3>Stage chat</h3>
      <div class="sp-chat" id="spChat">${(e.chat||[]).slice(-20).map(s=>`<div class="sp-chat-row ${s.system?"system":""}"><strong>${l(s.username)}</strong>${l(s.text)}</div>`).join("")||'<div class="muted">No messages yet</div>'}</div>
      <form id="spChatForm" class="row" style="gap:8px;margin-top:8px">
        <input id="spChatInput" maxlength="200" placeholder="Say something…" style="flex:1" />
        <button class="btn primary" type="submit">Send</button>
      </form>
    </div>`}function iE(e){return e.length?`
    <div class="card">
      <h3>Recent stage</h3>
      <ul class="sp-list">${e.slice(0,12).map(s=>`<li><strong>${l(s.username)}</strong> · ${l(al(s.type))} · ${l(s.title)}
         <span class="muted"> · ${l(s.reason||"ended")} · ${z(s.endedAt)}</span></li>`).join("")}</ul>
    </div>`:`
      <div class="card">
        <h3>Recent stage</h3>
        <p class="muted" style="margin:0">No completed turns yet.</p>
      </div>`}function nE(){he();const e=D().user;if(!e)return J$();const t=pe(),s=Kf(12);return L("24/7 Spotlight",`${Q$(t.thresholds)}
     ${Z$(t.nowPlaying,t.thresholds)}
     ${sE(t.nowPlaying)}
     ${tE(t.nowPlaying)}
     ${eE(t.queue,t.nowPlaying,e)}
     ${aE(t.nowPlaying)}
     ${iE(s)}`,{lead:"Always-on music showcase · FIFO queue · votes ≠ wagers · TEST MODE"})}function rE(e){var n,o,r,c,d,u,m,p,f,v,b;gr(),he();const s=pe().nowPlaying;if(s&&s.type==="freestyle"&&s.endsAt){const y=e.querySelector("#spClock");Bi=setInterval(()=>{he();const k=pe().nowPlaying;if(!k||k.type!=="freestyle"||!k.endsAt){gr(),fe();return}const S=Math.max(0,k.endsAt-Date.now());y&&(y.textContent=rm(S)),S<=0&&(gr(),he(),fe())},250)}if(s&&s.awaitingPlayAnother&&s.playAnotherDeadline){const y=Math.max(0,s.playAnotherDeadline-Date.now())+50;setTimeout(()=>{he(),fe()},Math.min(y,35e3))}(n=e.querySelector("#spJoinForm"))==null||n.addEventListener("submit",y=>{var C,I,A;y.preventDefault();const k=((C=e.querySelector("#spType"))==null?void 0:C.value)||"song",S=((I=e.querySelector("#spTitle"))==null?void 0:I.value)||"",E=((A=e.querySelector("#spArtist"))==null?void 0:A.value)||"",w=Tf({type:k,title:S,artist:E});if(w.error==="signin")return g("Sign in first");if(w.error==="already_queued")return g("You already have a queue/stage spot");g(k==="freestyle"?"Freestyle — you're up or in queue":"Joined Spotlight queue"),fe()}),(o=e.querySelector("#spLeaveQueue"))==null||o.addEventListener("click",()=>{if(El().error)return g("Not in queue");g("Left queue"),fe()}),e.querySelectorAll(".sp-leave-q").forEach(y=>{y.addEventListener("click",()=>{El(),g("Left queue"),fe()})}),e.querySelectorAll(".sp-remove-q").forEach(y=>{y.addEventListener("click",()=>{Pf(y.getAttribute("data-qid")),g("Removed from queue (demo mod)"),fe()})});const a=()=>{pe().nowPlaying,If();const y=pe().nowPlaying;y&&y.house?g("Next house · "+(y.chipLabel||"House")):g(y?"Skipped · "+(y.username||"next")+" on stage":"Skipped"),fe()};(r=e.querySelector("#spSkip"))==null||r.addEventListener("click",a),(c=e.querySelector("#spSkipHouse"))==null||c.addEventListener("click",a);const i=()=>{const y=Mf();if(y.error==="max_streak"||y.ok){g(y.error==="max_streak"?"Max 3 in a row — advancing":"Play Another? vote open"),fe();return}y.error?g("Cannot end set: "+y.error):fe()};(d=e.querySelector("#spEndSet"))==null||d.addEventListener("click",i),(u=e.querySelector("#spEndSetSelf"))==null||u.addEventListener("click",i),(m=e.querySelector("#spKeepGoing"))==null||m.addEventListener("click",()=>{const y=Lf();if(y.error==="already_voted")return g("Already voted");if(y.error==="max_extensions")return g("Max extensions reached");if(y.error)return g(y.error);g("Keep Going counted"),fe()}),(p=e.querySelector("#spSimKeepGoing"))==null||p.addEventListener("click",()=>{_f(2),g("+2 simulated fan votes"),fe()}),(f=e.querySelector("#spPlayAnother"))==null||f.addEventListener("click",()=>{const y=Df();if(y.error==="already_voted")return g("Already voted");if(y.error)return g(y.error);g("Play Another vote counted"),fe()}),(v=e.querySelector("#spSimPlayAnother"))==null||v.addEventListener("click",()=>{Of(2),g("+2 simulated fan votes"),fe()}),e.querySelectorAll(".sp-follow").forEach(y=>{y.addEventListener("click",()=>{const k=y.getAttribute("data-follow");y.getAttribute("data-on")==="1"?(bn(k),g("Unfollowed")):(vn(k),g("Following")),fe()})}),e.querySelectorAll(".sp-react").forEach(y=>{y.addEventListener("click",()=>{qf(y.getAttribute("data-kind")||"fire"),fe()})}),(b=e.querySelector("#spChatForm"))==null||b.addEventListener("submit",y=>{y.preventDefault();const k=e.querySelector("#spChatInput"),S=Rf((k==null?void 0:k.value)||"");if(S.error!=="empty"){if(S.error)return g(S.error);k&&(k.value=""),fe()}})}const om="Not available — WebRTC + age assurance required before launch";function pa(){H("#/connect")}function oE(){var u;const e=su(),s=Zt().selected||[],a=yg(),i=nu(),n=Number(i==null?void 0:i.max)||0,o=!!a,r=e.map(m=>{const p=s.includes(m.id),f=m.connected?`<span class="chip">Linked${m.handle?" · "+l(m.handle):""}</span>`:'<span class="chip muted-chip">Not linked</span>';return`
      <div class="connect-mp-plat ${m.connected?"on":""}" data-plat="${l(m.id)}">
        <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:center">
          <div>
            <strong>${l(m.label)}</strong>
            <div class="muted" style="font-size:12px">${l(m.hint||"")}</div>
          </div>
          ${f}
        </div>
        <div class="row wrap" style="gap:6px;margin-top:8px;align-items:center">
          ${m.connected?`<button type="button" class="btn ghost connect-mp-disconnect" data-id="${l(m.id)}">Unlink</button>
                 <label class="connect-mp-select">
                   <input type="checkbox" class="connect-mp-dest" data-id="${l(m.id)}" ${p?"checked":""} ${o?"disabled":""} />
                   Include
                 </label>`:`<button type="button" class="btn primary connect-mp-connect" data-id="${l(m.id)}">Link</button>`}
        </div>
      </div>`}).join(""),c=s.length,d=o?`<button type="button" class="btn danger" id="connectMpEnd">End multi-platform session</button>
       <span class="chip">LIVE · ${l(String(((u=a==null?void 0:a.destinations)==null?void 0:u.length)||c))} dest · TEST MODE</span>`:`<button type="button" class="btn primary" id="connectMpGoLive" ${c?"":"disabled"}>Go live to selected</button>
       <span class="chip">${c}/${n} selected · cap ${n}</span>`;return`
    <div class="card connect-multistream" id="connect-multistream">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:flex-start">
        <div>
          <h3 style="margin:0 0 6px">Multi-platform go-live</h3>
          <p class="muted" style="margin:0;max-width:40rem;font-size:13px">
            Link destinations and go live to more than one platform from PIKK.
            DEMO · TEST MODE · no real RTMP / OAuth relay yet. Platform account policies still apply.
          </p>
        </div>
        <span class="chip">TEST MODE</span>
      </div>
      <div class="connect-mp-grid" style="margin-top:12px">${r}</div>
      <div class="row wrap" style="margin-top:12px;gap:8px;align-items:center">
        ${d}
        <a class="btn ghost" href="#/live">Solo Live stage</a>
      </div>
      <p class="muted" style="margin:10px 0 0;font-size:12px">
        PIKK Connect combines random video discovery and multi-platform live controls in one place.
      </p>
    </div>`}function Wr(){const e=ru(),t=e.ageConfirmed&&e.rulesAccepted;return L("PIKK Connect",`<div class="connect-monkey" id="connectMonkey">
      <section class="pikk-connect-hero" aria-label="Find your community on PIKK">
        <div class="pikk-connect-hero-copy">
          <p class="kicker">PIKK CONNECT · PEOPLE &amp; COMMUNITIES</p>
          <h2>Real connections start here.</h2>
          <p>Find your people, join conversations, and explore the PIKK community. Real-time video matching remains unavailable until safety and infrastructure are ready.</p>
          <div class="pikk-connect-hero-actions">
            <a class="btn primary" href="#/communities">Explore communities</a>
            <a class="btn ghost" href="#/community">PIKK Lounge</a>
            <a class="btn ghost" href="#/messages">Messages</a>
            <a class="btn ghost" href="#/interests">My interests</a>
            <a class="btn ghost" href="#/directory">PIKK Directory</a>
            <a class="btn ghost" href="#/girl-talk">Girl Talk</a>
            <a class="btn ghost" href="#/mens-room">Men’s Room</a>
            <a class="btn ghost" href="#/money-watch">Money Watch</a>
          </div>
        </div>
        <div class="pikk-connect-hero-art" aria-hidden="true">
          <span class="pikk-connect-hero-person">♧</span>
          <span class="pikk-connect-hero-orbit orbit-one">✦</span>
          <span class="pikk-connect-hero-orbit orbit-two">◉</span>
          <span class="pikk-connect-hero-orbit orbit-three">✧</span>
        </div>
      </section>
      <nav class="pikk-connect-discover-nav" aria-label="Connect sections">
        <a href="#/communities"><span aria-hidden="true">♧</span> Communities</a>
        <a href="#/messages"><span aria-hidden="true">✉</span> Messages</a>
        <a href="#/connect#connect-random-chat"><span aria-hidden="true">◉</span> Random Chat</a>
        <a href="#/connect#connect-multistream"><span aria-hidden="true">▹</span> Broadcasting</a>
        <a href="#/dating"><span aria-hidden="true">♡</span> Dating</a>
      </nav>
      <section class="pikk-connect-feature-grid" aria-label="Discover ways to connect">
        <a class="pikk-connect-feature pikk-connect-feature-community" href="#/communities">
          <span class="pikk-connect-feature-icon" aria-hidden="true">♧</span>
          <span class="pikk-connect-feature-copy"><strong>Communities</strong><small>Find groups and discussions</small></span>
          <span class="pikk-connect-feature-arrow" aria-hidden="true">↗</span>
        </a>
        <a class="pikk-connect-feature pikk-connect-feature-messages" href="#/messages">
          <span class="pikk-connect-feature-icon" aria-hidden="true">✉</span>
          <span class="pikk-connect-feature-copy"><strong>Messages</strong><small>Open your conversations</small></span>
          <span class="pikk-connect-feature-arrow" aria-hidden="true">↗</span>
        </a>
        <a class="pikk-connect-feature pikk-connect-feature-live" href="#/live">
          <span class="pikk-connect-feature-icon" aria-hidden="true">●</span>
          <span class="pikk-connect-feature-copy"><strong>PIKK Live</strong><small>Explore live creators · TEST MODE</small></span>
          <span class="pikk-connect-feature-arrow" aria-hidden="true">↗</span>
        </a>
      </section>
      <section class="card" aria-label="PIKK Connect experiences">
        <h2 style="margin:0 0 8px">Choose your connection</h2>
        <p class="muted small">One PIKK account, two separate experiences. Neither starts your camera automatically.</p>
        <div class="row wrap" style="gap:10px">
          <a class="btn primary" href="#/dating">♥ Dating · Swipe &amp; Match</a>
          <a class="btn ghost" href="#/connect#connect-random-chat">◉ Random Chat · 18+ TEST MODE</a>
        </div>
        <p class="muted small" style="margin:8px 0 0">Dating requires mutual interest. Random Chat is for spontaneous conversations, not automatic dating matches.</p>
      </section>
      <div id="connect-random-chat" class="connect-flag card">
        <p><span class="chip">TEST MODE</span> <span class="chip">Opt-in shell · no WebRTC</span> <span class="chip">18+</span></p>
        <p class="muted small" style="margin:6px 0 0">Monkey-style dual video discovery — PIKK branded. Admin can disable Connect anytime. Launch blocked until age assurance + moderation + WebRTC safety review.</p>
      </div>

      <div class="card connect-gates ${t?"ready":""}">
        <div class="connect-gates-row">
          <label class="connect-check"><input type="checkbox" id="connect-age" ${e.ageConfirmed?"checked":""}/> I confirm I am 18+</label>
          <label class="connect-check ${e.ageConfirmed?"":"connect-locked"}"><input type="checkbox" id="connect-rules" ${e.rulesAccepted?"checked":""} ${e.ageConfirmed?"":"disabled"}/> Consent &amp; community rules</label>
        </div>
        <ul class="connect-rules muted small">
          <li>Opt-in only — both people must consent to every connection.</li>
          <li>No nudity, sexual content, harassment, hate, or minors. Zero tolerance.</li>
          <li>Never share personal info; End, Report, or Block instantly.</li>
          <li>Sessions may be moderated; violations lead to bans.</li>
        </ul>
        <p class="muted small" style="margin:6px 0 0">Self-attestation is not enough for launch; real age assurance is required.</p>
      </div>

      <div class="connect-stage card">
        <div class="connect-tiles" aria-label="Match stage">
          <div class="connect-tile connect-tile-you">
            <div class="connect-tile-art" aria-hidden="true">
              <div class="connect-silhouette"></div>
            </div>
            <div class="connect-tile-label"><span class="chip">You</span> <span class="muted small">Camera off · demo</span></div>
          </div>
          <div class="connect-tile connect-tile-them" id="connectThem">
            <div class="connect-tile-art" aria-hidden="true">
              <div class="connect-silhouette them"></div>
              <div class="connect-pulse-ring" hidden id="connectPulse"></div>
            </div>
            <div class="connect-tile-label">
              <span class="chip">Them</span>
              <span class="muted small" id="connectThemStatus">No matching service · TEST MODE</span>
            </div>
          </div>
        </div>

        <div class="connect-actions">
          ${t?'<button class="btn primary connect-btn-start" id="connect-start">View launch requirements</button>':'<button class="btn primary connect-btn-start" disabled>Unavailable · review 18+ &amp; rules</button>'}
          <button class="btn primary connect-btn-next" disabled aria-label="Next (disabled)">Next</button>
          <button class="btn connect-btn-end" disabled aria-label="End (disabled)">End</button>
        </div>
        <div class="connect-controls" role="group" aria-label="Secondary controls (disabled)">
          <button class="btn ghost" disabled aria-label="Mute (disabled)">Mute</button>
          <button class="btn ghost" disabled aria-label="Camera (disabled)">Camera</button>
          <button class="btn ghost" disabled aria-label="Report (disabled)">Report</button>
          <button class="btn ghost" disabled aria-label="Block (disabled)">Block</button>
        </div>

        <div id="connect-blocked" class="connect-panel" hidden>
          <strong>${om}</strong>
          <p class="muted small">TEST MODE — this is a preview, not a real matching request. No match was created, no camera was requested, and no WebRTC connection was attempted.</p>
        </div>
        <p class="muted small" style="margin-top:10px">Controls are mockups until launch. Prefs save on this device.</p>
      </div>

      ${oE()}

      <div class="card">
        <p class="muted" style="margin:0 0 8px">PIKK Connect <strong>does not replace</strong> Live, Messages, or Spotlight. Meanwhile:</p>
        <a class="btn" href="#/live">Live</a> <a class="btn" href="#/messages">Messages</a> <a class="btn" href="#/spotlight">Spotlight</a> <a class="btn ghost" href="#/shorts">Shorts / Clips</a>
      </div>
    </div>`,{lead:"1:1 discovery shell · multi-platform go-live · TEST MODE",badge:"Shell · no WebRTC"})}function lE(e){var t,s;e.querySelectorAll(".connect-mp-connect").forEach(a=>{a.addEventListener("click",()=>{const i=a.dataset.id,n=pg(i,"");if(n!=null&&n.error)return g(String(n.error));g(`Linked ${i} · TEST MODE`),pa()})}),e.querySelectorAll(".connect-mp-disconnect").forEach(a=>{a.addEventListener("click",()=>{mg(a.dataset.id),g("Unlinked · TEST MODE"),pa()})}),e.querySelectorAll(".connect-mp-dest").forEach(a=>{a.addEventListener("change",()=>{fg(a.dataset.id),pa()})}),(t=e.querySelector("#connectMpGoLive"))==null||t.addEventListener("click",()=>{const a=vg();if((a==null?void 0:a.error)==="signin")return g("Sign in first");if((a==null?void 0:a.error)==="none_selected")return g("Select at least one destination");if(a!=null&&a.error)return g(String(a.error));g("Multi-platform session started · TEST MODE"),pa()}),(s=e.querySelector("#connectMpEnd"))==null||s.addEventListener("click",()=>{bg(),g("Session ended"),pa()})}function Yr(e=document,t){var i,n,o;const s=()=>{if(typeof t=="function")return t();e.innerHTML=Wr(),Yr(e)};(i=e.querySelector("#connect-age"))==null||i.addEventListener("change",r=>{const c=r.target.checked;Tl(c?{ageConfirmed:!0}:{ageConfirmed:!1,rulesAccepted:!1}),s()}),(n=e.querySelector("#connect-rules"))==null||n.addEventListener("change",r=>{Tl({rulesAccepted:r.target.checked}),s()}),(o=e.querySelector("#connect-start"))==null||o.addEventListener("click",()=>{const r=e.querySelector("#connect-blocked");r==null||r.removeAttribute("hidden"),g(om)}),lE(e);const a=xe().elementId;(a==="connect-random-chat"||a==="connect-multistream")&&requestAnimationFrame(()=>{var r,c,d,u;(u=e.querySelector(`#${a}`))==null||u.scrollIntoView({behavior:(d=(c=(r=globalThis.window)==null?void 0:r.matchMedia)==null?void 0:c.call(r,"(prefers-reduced-motion: reduce)"))!=null&&d.matches?"instant":"smooth",block:"start"})})}async function wi(e,{method:t="GET",body:s,signal:a}={}){var r,c;const i=ys();if(!i)throw Object.assign(new Error("PIKK API not configured"),{code:"api_not_configured"});const n=await fetch(i+e,{method:t,credentials:"include",cache:"no-store",signal:a,headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let o=null;try{o=await n.json()}catch{}if(!n.ok)throw Object.assign(new Error(((r=o==null?void 0:o.error)==null?void 0:r.message)||"Request failed"),{status:n.status,code:(c=o==null?void 0:o.error)==null?void 0:c.code});return o}const lm={interestCatalog:e=>wi("/interests/catalog",{signal:e}),topics:e=>wi("/interests/topics",{signal:e}),myInterests:e=>wi("/interests/me",{signal:e}),saveInterests:(e,t)=>wi("/interests/me",{method:"PUT",body:{interests:e},signal:t})},cE=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;function dE(e){const t={pokemon:"Pokémon",bmx:"BMX",atvs:"ATVs","dirt-bikes":"Dirt Bikes","western-lifestyle":"Western Lifestyle","home-and-lifestyle":"Home & Lifestyle"};return Object.hasOwn(t,e)?t[e]:e.split("-").map(s=>s[0].toUpperCase()+s.slice(1)).join(" ")}function uE(e){const t=e==null?void 0:e.interests;if(!Array.isArray(t)||!t.length||t.length>100||new Set(t).size!==t.length||!t.every(s=>typeof s=="string"&&s.length<=64&&cE.test(s)))throw new Error("Interest catalog unavailable");return[...t]}function Jr(e,t){const s=e==null?void 0:e.interests;if(!Array.isArray(s)||new Set(s).size!==s.length||!s.every(a=>t.includes(a)))throw new Error("Interest preferences unavailable");return t.filter(a=>s.includes(a))}async function pE(e,t){const[s,a]=await Promise.all([e.interestCatalog(t),e.myInterests(t)]),i=uE(s);return{catalog:i,selected:Jr(a,i)}}async function mE(e,t,s,a){const i=Jr({interests:s},t),n=Jr(await e.saveInterests(i,a),t);if(n.length!==i.length||n.some((o,r)=>o!==i[r]))throw new Error("The server did not confirm your selection");return n}function hE(){return L("PIKK Interests",`
    <section class="card pikk-interests-premium" id="pikkInterests" aria-label="Private interest preferences">
      <p class="kicker">PIKK CONNECT · DISCOVERY</p>
      <h2>What are you into?</h2>
      <p>Choose the topics you want to follow. Your choices are private, optional and saved to your account. Your interest feed shows recent posts matching your selections.</p>
      <p id="interestStatus" role="status" aria-live="polite">Loading your preferences…</p>
      <a href="#/profile" class="btn ghost" id="interestSignIn" hidden>Sign in to PIKK</a>
      <button class="btn ghost" type="button" id="interestRetry" hidden>Try again</button>
      <form id="interestForm" hidden>
        <fieldset id="interestFields" style="border:0;padding:0;margin:0;min-width:0">
          <legend>Choose interests</legend>
          <div id="interestOptions" class="row wrap" style="gap:12px;margin:12px 0"></div>
        </fieldset>
        <p id="interestCount" aria-live="polite">0 selected</p>
        <div class="row wrap" style="gap:8px">
          <button class="btn primary" type="submit" id="interestSave">Save interests</button>
          <button class="btn ghost" type="button" id="interestClear">Clear all</button>
        </div>
      </form>
      <a class="btn primary" href="#/topics?feed=personalized" style="margin-top:12px">My interest feed</a>
      <a class="btn ghost" href="#/topics">Browse topic discussions</a>
      <a class="btn ghost" href="#/posts?tab=interests">My interests in Posts</a>
      <a class="btn ghost" href="#/music#artist-discovery">Discover music artists</a>
      <a class="btn ghost" href="#/videos#artist-discovery">Discover artist videos</a>
      <a class="btn ghost" href="#/connect" style="margin-top:12px">Back to Connect</a>
    </section>
  `)}function fE(e,t=lm){const s=e.querySelector("#pikkInterests");if(!s)return;const a=s.querySelector("#interestForm"),i=s.querySelector("#interestOptions"),n=s.querySelector("#interestFields"),o=s.querySelector("#interestStatus"),r=s.querySelector("#interestRetry"),c=s.querySelector("#interestSignIn"),d=s.querySelector("#interestSave"),u=s.querySelector("#interestClear"),m=s.querySelector("#interestCount");let p=[],f=[],v=!1,b=0,y=Xe();const k=_=>s.isConnected&&_===b&&se(y);function S(_,x){const O=(_==null?void 0:_.status)===401||(_==null?void 0:_.status)===403;o.textContent=O?"Sign in with your PIKK account to access private interests.":x?"Could not load interests. No preferences were saved locally.":"Unable to save. Your changes have not been confirmed. Try saving again.",c.hidden=!O,r.hidden=!x||O,(x||O)&&(a.hidden=!0)}function E(_){v=_,n.disabled=_,d.disabled=_,u.disabled=_}function w(){m.textContent=f.length+" selected"}function C(){i.replaceChildren();for(const _ of p){const x=s.ownerDocument.createElement("label");x.className="btn ghost pikk-interest-option";const O=s.ownerDocument.createElement("input");O.type="checkbox",O.value=_,O.checked=f.includes(_),O.addEventListener("change",()=>{v||(f=p.filter(B=>B===_?O.checked:f.includes(B)),w(),o.textContent="Unsaved changes.")}),x.append(O,s.ownerDocument.createTextNode(" "+dE(_))),i.append(x)}w()}async function I(){y=Xe();const _=++b;r.hidden=!0,c.hidden=!0,a.hidden=!0,o.textContent="Loading your preferences…",E(!0);try{const x=await pE(t);if(!k(_))return;p=x.catalog,f=x.selected,C(),a.hidden=!1,o.textContent="Choose your interests, then save."}catch(x){k(_)&&S(x,!0)}finally{k(_)&&E(!1)}}const A=zs(()=>{!s.isConnected||se(y)||(b++,p=[],f=[],i.replaceChildren(),w(),E(!1),a.hidden=!0,r.hidden=!1,c.hidden=!0,o.textContent="Your account changed. Reload your preferences.")}),$=new MutationObserver(()=>{s.isConnected||(A(),$.disconnect())});$.observe(s.ownerDocument.body,{childList:!0,subtree:!0}),r.addEventListener("click",I),u.addEventListener("click",()=>{v||(f=[],C(),o.textContent="Unsaved changes. Save to clear your preferences.")}),a.addEventListener("submit",async _=>{if(_.preventDefault(),v||a.hidden)return;if(!se(y)){a.hidden=!0,r.hidden=!1,o.textContent="Your account changed. Reload your preferences.";return}const x=++b,O=[...f];E(!0),o.textContent="Saving your preferences…";try{const B=await mE(t,p,O);if(!k(x))return;f=B,C(),o.textContent="Your interests are saved to your PIKK account."}catch(B){k(x)&&S(B,!1)}finally{k(x)&&E(!1)}}),I()}async function Gc(e,t){const s=ys();if(!s)throw new Error("PIKK API not configured");const a=await fetch(s+"/api/girl-talk/"+e,{credentials:"include",cache:"no-store",signal:t});let i=null;try{i=await a.json()}catch{}if(!a.ok)throw Object.assign(new Error("Girl Talk unavailable"),{status:a.status});return i}const gE={eligibility:e=>Gc("eligibility",e),categories:e=>Gc("categories",e)};function vE(){return L("Girl Talk",`
    <section class="card" id="pikkGirlTalk" aria-label="Girl Talk private community">
      <style>
      #pikkGirlTalk .girl-action { display:inline-flex; align-items:center; justify-content:center; min-height:44px; padding:10px 16px; border:1px solid #f9a8d4; color:#fff; background:#be185d; border-radius:999px; font-weight:600; cursor:pointer; text-decoration:none; }
      #pikkGirlTalk .girl-action:focus-visible {outline:3px solid #f9a8d4;outline-offset:3px}
      #pikkGirlTalk [hidden]{display:none!important}
      #pikkGirlTalk .girl-category{margin:8px 0;padding:10px 12px;border:1px solid #be185d;border-radius:12px}
      #pikkGirlTalk .girl-kicker {color:#ec4899;}
      #pikkGirlTalk .girl-category summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:600;color:inherit;}
      </style>
      <p class="kicker girl-kicker">PIKK · GIRL TALK</p><h2>Find your sisterhood.</h2>
      <p>A dedicated adult women's community. Private access requires your PIKK account, verified email and verified adult status.</p>
      <p id="girlTalkStatus" role="status" aria-live="polite">Checking access…</p>
      <div class="row wrap" style="gap:8px">
        <a class="girl-action" id="girlTalkSignIn" href="#/profile" hidden>Account & sign-in</a>
        <a class="girl-action" id="girlTalkAge" href="#/verify-age" hidden>Verify adult status</a>
        <button class="girl-action" id="girlTalkRetry" type="button" hidden>Check access again</button>
      </div>
      <div id="girlTalkDirectory" hidden>
        <h3>Girl Talk categories</h3>
        <p>Category directory preview. Private posting, messaging, voice conferences, wellness tools and appointments are not active yet.</p>
        <div id="girlTalkCategories"></div>
      </div>
      <div class="row wrap" style="gap:8px;margin-top:12px"><a class="girl-action" href="#/connect">Back to Connect</a><a class="girl-action" href="#/directory">All sections</a></div>
    </section>`)}function bE(e,t=gE){return cm(e,t,{panelId:"pikkGirlTalk",prefix:"girlTalk",label:"Girl Talk",categoryClass:"girl-category"})}function cm(e,t,{panelId:s,prefix:a,label:i,categoryClass:n}){const o=e.querySelector("#"+s);if(!o)return;const r=o.querySelector("#"+a+"Status"),c=o.querySelector("#"+a+"Directory"),d=o.querySelector("#"+a+"Categories"),u=o.querySelector("#"+a+"SignIn"),m=o.querySelector("#"+a+"Age"),p=o.querySelector("#"+a+"Retry");let f=0,v=Xe(),b;function y(){c.hidden=!0,d.replaceChildren(),u.hidden=!0,m.hidden=!0,p.hidden=!0}async function k(){b==null||b.abort(),b=new AbortController;const w=b.signal;v=Xe();const C=++f;y(),r.textContent="Checking access…";const I=()=>o.isConnected&&C===f&&se(v);try{const A=await t.eligibility(w);if(!I())return;if((A==null?void 0:A.isEligible)!==!0){r.textContent=(A==null?void 0:A.reason)==="email_verification_required"?"Verify your email to continue.":(A==null?void 0:A.reason)==="age_verification_required"?"Verify your adult status to continue.":"Your account is not eligible for this private community.",u.hidden=(A==null?void 0:A.reason)!=="email_verification_required",m.hidden=(A==null?void 0:A.reason)!=="age_verification_required",p.hidden=!1;return}const $=await t.categories(w);if(!I())return;if(!Array.isArray($==null?void 0:$.categories)||!$.categories.every(_=>_&&typeof _.slug=="string"&&typeof _.name=="string"&&typeof _.description=="string"))throw new Error("Invalid catalog");for(const _ of $.categories){const x=o.ownerDocument,O=x.createElement("details"),B=x.createElement("summary"),j=x.createElement("p");O.className=n,n==="mens-category"&&(B.className="btn ghost"),B.textContent=_.name,j.textContent=_.description,O.append(B,j),d.append(O)}r.textContent="Welcome to the "+i+" category directory.",c.hidden=!1}catch(A){if(!I())return;y(),r.textContent=(A==null?void 0:A.status)===401?"Sign in with your PIKK account to continue.":(A==null?void 0:A.status)===403?"Access is restricted for this account.":i+" is temporarily unavailable.",u.hidden=(A==null?void 0:A.status)!==401,p.hidden=!1}}const S=zs(()=>{o.isConnected&&!se(v)&&(f++,b==null||b.abort(),y(),r.textContent="Your account changed. Check access again.",p.hidden=!1)}),E=new MutationObserver(()=>{o.isConnected||(b==null||b.abort(),S(),E.disconnect())});E.observe(o.ownerDocument.body,{childList:!0,subtree:!0}),p.addEventListener("click",k),k()}async function Vc(e,t){const s=ys();if(!s)throw new Error("PIKK API not configured");const a=await fetch(s+"/api/mens-room/"+e,{credentials:"include",cache:"no-store",signal:t});let i=null;try{i=await a.json()}catch{}if(!a.ok)throw Object.assign(new Error("Men’s Room unavailable"),{status:a.status});return i}const yE={eligibility:e=>Vc("eligibility",e),categories:e=>Vc("categories",e)};function kE(){return L("Men’s Room",`<section class="card" id="pikkMensRoom" aria-label="Men’s Room private community">
  <style>
  #pikkMensRoom [hidden]{display:none!important}
  #pikkMensRoom .mens-category{margin:10px 0;}
  #pikkMensRoom .mens-category summary{display:flex;align-items:center;min-height:44px;cursor:pointer;width:100%;white-space:normal;text-align:left;overflow-wrap:anywhere;}
  #pikkMensRoom .mens-category p{padding:10px 14px;margin:0;}
  </style>
  <p class="kicker">PIKK · MEN’S ROOM</p><h2>Find your brotherhood.</h2>
  <p>A dedicated adult men’s community. Private access requires your PIKK account, verified email and verified adult status.</p>
  <p id="mensRoomStatus" role="status" aria-live="polite">Checking access…</p>
  <div class="row wrap" style="gap:8px">
    <a class="btn ghost" id="mensRoomSignIn" href="#/profile" hidden>Account &amp; sign-in</a>
    <a class="btn ghost" id="mensRoomAge" href="#/verify-age" hidden>Verify adult status</a>
    <button class="btn ghost" id="mensRoomRetry" type="button" hidden>Check access again</button>
  </div>
  <div id="mensRoomDirectory" hidden>
    <h3>Men’s Room categories</h3>
    <p>Category directory preview. Private posting, messaging, voice conferences, wellness tools and appointments are not active yet.</p>
    <div id="mensRoomCategories"></div>
  </div>
  <div class="row wrap" style="gap:8px;margin-top:12px"><a class="btn ghost" href="#/connect">Back to Connect</a><a class="btn ghost" href="#/directory">All sections</a></div>
 </section>`)}function wE(e,t=yE){return cm(e,t,{panelId:"pikkMensRoom",prefix:"mensRoom",label:"Men’s Room",categoryClass:"mens-category"})}const Hc=Object.freeze([...Tu.flatMap(e=>{const t=fn.find(s=>s.href==="#/"+e);return Dn(e).map(s=>({tab:t.label,title:s.title,items:s.items.filter(a=>a.href!=="#/directory").map(a=>[a.title,a.href||null,a.detail])})).filter(s=>s.items.length)}),...Oo.map(e=>({tab:e.label,title:e.label,items:e.links.map(t=>[t.label,t.href||null,t.detail||"Open "+t.label])}))]);function SE(){const t=[...new Set(Hc.map(s=>s.tab))].map(s=>`<details class="card directory-group"${s==="Connect"?" open":""}><summary class="directory-heading">${l(s)}</summary>
 ${Hc.filter(a=>a.tab===s).map(a=>`<section class="directory-subgroup"><h3>${l(a.title)}</h3><div class="directory-grid">${a.items.map(([i,n,o])=>{const r=`<strong>${l(i)}</strong><small>${l(o)}</small>`;return n?`<a class="btn ghost directory-tile" href="${l(n)}">${r}</a>`:`<span class="btn ghost directory-tile directory-planned" aria-disabled="true">${r}</span>`}).join("")}</div></section>`).join("")}</details>`).join("");return L("PIKK Directory",`<section id="pikkDirectory" aria-label="All PIKK sections"><p>Expand a main section to find its related features. The directory follows the same groups as the bottom menus; planned tools are clearly marked.</p>${t}<a class="btn ghost" href="#/connect">Back to Connect</a></section>`)}const $E=["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];function EE(){return L("PIKK Party Line",`<section class="card"><p class="kicker">The throwback phone party line · digital edition</p><h2>Find your state's line</h2><label for="partyState">State</label><select id="partyState">${$E.map(e=>`<option>${l(e)}</option>`).join("")}</select><div id="partyStateInfo" role="status"></div><p>Planned group capacity: at least 20 participants per room, subject to live media and moderation tests.</p><div class="row wrap"><a class="btn primary" href="#/camera-studio">Test your camera</a><a class="btn ghost" href="#/topics">Open discussions</a><a class="btn" href="#/multiguest">Test group stage · simulated seats</a></div></section><section class="card"><h3>Party Line experience</h3><ul><li>State and national drop-in rooms</li><li>Public group conversation and private, invitation-only breakout rooms</li><li>Host controls, mute, block, report, leave and consent before joining</li><li>Voice-first and optional video rooms, speaker queue and moderation</li></ul><p class="muted">Directory preview only. No telephone number, active call, matching, private room or live participant is represented until the media provider is connected and tested.</p></section>`,{badge:"ROOM DIRECTORY PREVIEW"})}function xE(e){const t=e.querySelector("#partyState"),s=e.querySelector("#partyStateInfo"),a=()=>{s&&t&&(s.textContent=t.value+" · group voice/video room directory · connection pending")};t==null||t.addEventListener("change",a),a()}const dm=Object.freeze({original:["Original","none"],chrome:["Chrome Contrast","contrast(1.18) saturate(.8)"],afterHours:["After Hours","contrast(1.15) saturate(1.45) hue-rotate(-12deg)"],goldenHour:["Golden Hour","sepia(.24) saturate(1.22)"],coolWave:["Cool Wave","hue-rotate(18deg) saturate(1.15)"],noir:["Black & White","grayscale(1) contrast(1.15)"],softSkin:["Soft Skin · even light","brightness(1.07) contrast(.88) saturate(.92)"],matteFilm:["Matte Film","contrast(.83) saturate(.72) sepia(.17)"],roseDust:["Rose Dust","sepia(.2) hue-rotate(315deg) saturate(1.14)"],electricInk:["Electric Ink","contrast(1.42) saturate(.62) hue-rotate(45deg)"],silverMist:["Silver Mist","grayscale(.72) brightness(1.14) contrast(.86)"],copperPrint:["Copper Print","sepia(.66) contrast(1.12) saturate(1.18)"],daylightPop:["Daylight Pop","brightness(1.12) contrast(1.08) saturate(1.32)"],violetFlash:["Violet Flash","hue-rotate(55deg) saturate(1.45) contrast(1.1)"],fadedSummer:["Faded Summer","sepia(.35) brightness(1.15) contrast(.79)"]}),um=e=>{var t;return((t=dm[e])==null?void 0:t[1])||"none"},CE=Object.entries(dm).map(([e,[t]])=>`<option value="${e}">${l(t)}</option>`).join(""),AE=3e4;function TE(){return L("PIKK Camera Studio",`<section class="card"><p class="kicker">Original PIKK effects · local camera studio</p><p>Nothing is recorded, uploaded or streamed automatically. You decide when to start your camera. Local video is silent and limited to 30 seconds.</p><div style="position:relative"><video id="pikkCameraPreview" muted playsinline autoplay style="width:100%;max-height:55vh;background:#111;border-radius:12px"></video><div id="pikkCameraOverlay" aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;border-radius:12px"></div></div><div class="row wrap"><button class="btn primary" id="pikkCameraStart">Start camera</button><button class="btn ghost" id="pikkCameraStop" disabled>Stop camera</button></div><label for="pikkCameraEffect">PIKK color effects</label><select id="pikkCameraEffect">${CE}</select><label for="pikkCameraFrame">Original PIKK frames</label><select id="pikkCameraFrame"><option value="none">No frame</option><option value="chrome">Chrome rails</option><option value="neon">Night pulse</option><option value="film">Cinema bars</option></select><div class="row wrap"><button class="btn" id="pikkCameraCapture" disabled>Capture photo</button><button class="btn" id="pikkCameraRecord" disabled>Record video</button><button class="btn ghost" id="pikkCameraEndRecord" disabled>Finish video</button></div><p id="pikkCameraStatus" role="status">Camera off</p><canvas id="pikkCameraPhoto" hidden style="width:100%;border-radius:12px"></canvas><a id="pikkCameraSavePhoto" class="btn" hidden download="PIKK-photo.png">Save photo locally</a><video id="pikkCameraClip" hidden controls playsinline style="width:100%;border-radius:12px"></video><a id="pikkCameraSaveVideo" class="btn" hidden>Save video locally</a><p class="muted">Color effects and graphic frames are applied locally; no face tracking or background replacement. Hosted uploads and live streaming require separate integration.</p></section>`,{badge:"LOCAL CAMERA"})}function PE(e,t,s,a){e.save(),e.filter="none",a==="chrome"&&(e.strokeStyle="#c0c6cf",e.lineWidth=Math.max(4,t*.015),e.strokeRect(t*.025,s*.025,t*.95,s*.95)),a==="neon"&&(e.strokeStyle="#ff3137",e.lineWidth=Math.max(4,t*.013),e.strokeRect(t*.018,s*.018,t*.964,s*.964),e.strokeStyle="#2f6bff",e.strokeRect(t*.035,s*.035,t*.93,s*.93)),a==="film"&&(e.fillStyle="#000",e.fillRect(0,0,t,s*.09),e.fillRect(0,s*.91,t,s*.09)),e.restore()}function zc(e,t,s,a,i,n){e.filter=um(s),e.drawImage(t,0,0,i,n),PE(e,i,n,a)}function IE(e){const t=M=>e.querySelector("#"+M),s=t("pikkCameraPreview"),a=t("pikkCameraStart"),i=t("pikkCameraStop"),n=t("pikkCameraCapture"),o=t("pikkCameraEffect"),r=t("pikkCameraStatus"),c=t("pikkCameraPhoto"),d=t("pikkCameraFrame"),u=t("pikkCameraOverlay"),m=t("pikkCameraRecord"),p=t("pikkCameraEndRecord"),f=t("pikkCameraClip"),v=t("pikkCameraSavePhoto"),b=t("pikkCameraSaveVideo");if(!s||!a)return;let y=null,k=0,S=null,E=0,w=0,C=null,I=null,A=null,$=!1;const _=()=>{clearTimeout(w),cancelAnimationFrame(E),C==null||C.getTracks().forEach(M=>M.stop()),C=null},x=()=>{(S==null?void 0:S.state)==="recording"&&S.stop(),_(),p.disabled=!0},O=()=>{k++,x(),y==null||y.getTracks().forEach(M=>M.stop()),y=null,s.srcObject=null,a.disabled=!1,i.disabled=!0,n.disabled=!0,m.disabled=!0,r.textContent="Camera off"},B=M=>{M&&URL.revokeObjectURL(M)},j=()=>{$=!0,O(),B(I),B(A),window.removeEventListener("hashchange",j),window.removeEventListener("pagehide",j)};window.addEventListener("hashchange",j,{once:!0}),window.addEventListener("pagehide",j,{once:!0}),a.addEventListener("click",async()=>{var N;const M=++k;a.disabled=!0,r.textContent="Requesting camera permission…";try{if(!((N=navigator.mediaDevices)!=null&&N.getUserMedia))throw Error("unavailable");const G=await navigator.mediaDevices.getUserMedia({video:!0,audio:!1});if(M!==k||!s.isConnected){G.getTracks().forEach(F=>F.stop());return}y=G,s.srcObject=y,i.disabled=!1,n.disabled=!1,m.disabled=typeof MediaRecorder>"u"||typeof c.captureStream!="function",r.textContent="Camera active · local only"}catch{M===k&&(a.disabled=!1,r.textContent="Camera unavailable or permission denied.")}}),i.addEventListener("click",O),o.addEventListener("change",()=>{s.style.filter=um(o.value)}),d.addEventListener("change",()=>{u.style.boxShadow={chrome:"inset 0 0 0 5px #c0c6cf",neon:"inset 0 0 0 4px #ff3137,inset 0 0 0 9px #2f6bff",film:"inset 0 18px #000,inset 0 -18px #000"}[d.value]||"none"});const R=()=>{const M=Math.min(1,1280/s.videoWidth,720/s.videoHeight);return[Math.max(1,Math.round(s.videoWidth*M)),Math.max(1,Math.round(s.videoHeight*M))]};n.addEventListener("click",()=>{if(!y||!s.videoWidth)return;[c.width,c.height]=R();const M=c.getContext("2d");M&&(zc(M,s,o.value,d.value,c.width,c.height),c.hidden=!1,c.toBlob(N=>{!N||$||(B(I),I=URL.createObjectURL(N),v.href=I,v.hidden=!1)},"image/png"),r.textContent="Photo captured locally; not uploaded.")}),m.addEventListener("click",()=>{if(!(!y||!s.videoWidth||S))try{const M=document.createElement("canvas");[M.width,M.height]=R();const N=M.getContext("2d");if(!N)throw Error("no canvas");C=M.captureStream(24);const G=[];let F=0,V=!1;const W=new MediaRecorder(C,{videoBitsPerSecond:18e5});S=W;const Y=()=>{W.state==="recording"&&(zc(N,s,o.value,d.value,M.width,M.height),E=requestAnimationFrame(Y))};W.ondataavailable=J=>{if(!(!J.data.size||V)){if(F+=J.data.size,F>12*1024*1024){V=!0,G.length=0,x();return}G.push(J.data)}},W.onerror=()=>{V=!0,x(),$||(r.textContent="Recording unavailable.")},W.onstop=()=>{if(_(),S=null,m.disabled=!y,p.disabled=!0,$||V||!G.length)return;const J=W.mimeType||G[0].type||"video/webm",X=new Blob(G,{type:J});B(A),A=URL.createObjectURL(X),f.src=A,f.hidden=!1,b.href=A,b.download="PIKK-video."+(J.includes("mp4")?"mp4":"webm"),b.hidden=!1,r.textContent="Video captured locally; not uploaded."},W.start(500),m.disabled=!0,p.disabled=!1,r.textContent="Recording silent video · max 30 seconds",Y(),w=setTimeout(x,AE)}catch{_(),S=null,m.disabled=!0,r.textContent="Video recording is not supported on this device."}}),p.addEventListener("click",x)}const ME=[["Coding & development","#/topics?topic=technology-coding"],["AI agents & bots","#/topics?topic=technology-ai-agents"],["Prompt engineering","#/topics?topic=technology-prompts"],["AI tips & learning","#/topics?topic=technology-ai-learning"],["AI tools","#/topics?topic=technology-ai-tools"],["AI news","#/talk?topic=news-ai"],["AI creative tools","#/ai-artists"],["Technology news","#/talk?topic=news-technology"],["Hardware & devices","#/topics?topic=technology-hardware"]],LE=[["Music promo","Draft a music release promo. Ask me for the artist, song title, release date, and the tone first."],["Livestream title","Help me write five short livestream titles. Ask what the stream is about and who it is for."],["Post caption","Help me write three post captions. Ask what I am posting and what action I want people to take."],["Content plan","Help me plan a week of content. Ask about my goal and the formats I can realistically make."]];function _E(){return L("PIKK App · PIKK AI",`<section class="card" aria-labelledby="pikk-ai-heading"><h2 id="pikk-ai-heading">Ask PIKK AI</h2><p>Get help drafting captions, planning content, or exploring an idea.</p><div class="row wrap" aria-label="Prompt starters">${LE.map(([e,t])=>`<button type="button" class="btn ghost" data-ai-starter="${l(t)}">${l(e)}</button>`).join("")}<a class="btn ghost" href="#/support?s=tickets">Get PIKK support</a></div><div data-ai-chat role="log" aria-label="Conversation" style="max-height:50vh;overflow:auto"></div><form data-pikk-ai><div class="field"><label for="pikk-ai-mode">Task</label><select id="pikk-ai-mode" name="mode"><option value="general">Ask anything</option><option value="creator">Creator Studio</option><option value="summary">Summarize and extract action items</option><option value="rewrite">Rewrite or translate</option><option value="coding">Explain code</option></select><label for="pikk-ai-file">Attach a text file (optional, up to 3 KB)</label><input id="pikk-ai-file" name="attachment" type="file" accept=".txt,.md,.csv,.json,.log"><label for="pikk-ai-prompt">Your message</label><textarea id="pikk-ai-prompt" name="prompt" rows="4" maxlength="2000" required></textarea></div><button type="submit" class="btn primary">Send</button><p role="status" data-ai-status></p><button type="button" class="btn ghost" data-ai-reset>New chat</button><button type="button" class="btn ghost" data-ai-copy disabled>Copy last reply</button><button type="button" class="btn ghost" data-ai-export disabled>Download conversation</button></form><p class="muted">Hosted preview · Verified PIKK account required when enabled. <a href="#/profile">Open account</a></p></section><section class="card"><h2>Artificial intelligence</h2><p>Explore coding, bots, prompts, practical AI tips, creative tools and technology communities.</p><div class="grid-2">${ME.map(([e,t])=>`<a class="btn ghost" href="${l(t)}">${l(e)}</a>`).join("")}</div><p class="muted">Community discussions; automated source-verified news ingestion and personalized lessons are not connected yet.</p></section>`)}function DE(e){const t=e.querySelector("[data-pikk-ai]");if(!t)return;const s=t.querySelector("[data-ai-status]"),a=e.querySelector("[data-ai-chat]"),i=t.elements.prompt,n=t.querySelector('[type="submit"]'),o=t.querySelector("[data-ai-reset]"),r=t.querySelector("[data-ai-copy]"),c=t.querySelector("[data-ai-export]");let d=[],u=[];const m=(p,f)=>{const v=document.createElement("div");v.className="card";const b=document.createElement("strong");b.textContent=p;const y=document.createElement("p");y.style.whiteSpace="pre-wrap",y.style.overflowWrap="anywhere",y.textContent=f,v.append(b,y),a.append(v),a.scrollTop=a.scrollHeight};e.querySelectorAll("[data-ai-starter]").forEach(p=>{p.addEventListener("click",()=>{i.value=p.dataset.aiStarter,i.focus()})}),o.addEventListener("click",()=>{u=[],d=[],t.elements.attachment.value="",c.disabled=!0,a.replaceChildren(),i.value="",r.disabled=!0,s.textContent="New chat ready.",i.focus()}),r.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(u.at(-1).content),s.textContent="Last reply copied."}catch{s.textContent="Clipboard unavailable. You can select and copy the reply."}}),c.addEventListener("click",()=>{const p=d.map(({role:b,content:y})=>`${b==="user"?"You":"PIKK AI"}
${y}`).join(`

`),f=URL.createObjectURL(new Blob([p],{type:"text/plain;charset=utf-8"})),v=document.createElement("a");v.href=f,v.download="PIKK-AI-conversation.txt",v.click(),setTimeout(()=>URL.revokeObjectURL(f),1e3)}),t.addEventListener("submit",async p=>{p.preventDefault();const f=i.value.trim();if(!(!f||n.disabled)){s.textContent="Thinking…",n.disabled=o.disabled=!0;try{const v=t.elements.attachment.files[0];if(v&&(v.size>3072||!/\.(txt|md|csv|json|log)$/i.test(v.name)))throw new Error("Choose a supported text file up to 3 KB.");const b=v?await v.text():void 0,y=t.elements.mode.value,k=await te("/pikk-ai/chat",{method:"POST",body:{prompt:f,history:u,attachment:b,mode:y}});if(!t.isConnected)return;if(typeof(k==null?void 0:k.response)!="string")throw new Error("PIKK AI returned no answer.");m("You",f),m("PIKK AI",k.response),u=[...u,{role:"user",content:f},{role:"assistant",content:k.response.slice(0,2e3)}].slice(-4),i.value.trim()===f&&(i.value=""),d.push({role:"user",content:f},{role:"assistant",content:k.response}),c.disabled=!1,r.disabled=!1,s.textContent="Answer ready."}catch(v){s.textContent=v.status===404?"Hosted PIKK AI is awaiting activation.":v.message}finally{n.disabled=o.disabled=!1}}})}const OE=Object.freeze([["Stocks & markets","#/topics?topic=stocks","Discuss stocks and investing topics."],["Crypto","#/topics?topic=crypto","Discuss crypto and digital assets."],["Business & entrepreneurship","#/topics?topic=business","Discuss business ideas and opportunities."],["Financial literacy","#/topics?topic=financial-literacy","Discuss budgeting, saving and financial education."],["Economic & market news","#/topics?topic=financial-literacy-economic-news","Community economic discussion; verified market updates planned."],["Market watchlists",null,"Planned · market data and personal watchlists."],["Money opportunities","#/topics?topic=opportunities","Community opportunity leads; independently evaluate every offer."]]);function qE(){return L("Money Watch",`<section class="card" id="pikkMoneyWatch" aria-label="Money Watch">
    <p class="kicker money-kicker">PIKK · MONEY WATCH</p><h2>Your money discussions</h2>
    <p>Separate financial community directory. Discussion topics open in PIKK's shared topic feed. Live quotes, trading, news feeds and lesson tools are not active.</p>
    <div class="directory-grid">${OE.map(([e,t,s])=>{const a=`<strong>${l(e)}</strong><small>${l(s)}</small>`;return t?`<a class="btn ghost directory-tile money-action" href="${l(t)}">${a}</a>`:`<span class="btn ghost directory-tile money-action directory-planned" aria-disabled="true">${a}</span>`}).join("")}</div>
    <p>Community posts are not verified financial advice.</p>
    <a class="btn ghost money-action" href="#/directory">Back to Directory</a>
  </section>`)}function RE(e){const t=e==null?void 0:e.topics,s=i=>typeof i=="string"&&i.length<=100&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(i);if(!Array.isArray(t)||!t.length||t.length>300||new Set(t.map(i=>i==null?void 0:i.id)).size!==t.length||t.some(i=>!i||!s(i.id)||typeof i.label!="string"||!i.label.trim()||i.label.length>100||i.parent!==null&&!s(i.parent)))throw new Error("Topic catalog unavailable");const a=new Set(t.filter(i=>i.parent===null).map(i=>i.id));if(t.some(i=>i.parent!==null&&!a.has(i.parent)))throw new Error("Topic hierarchy unavailable");return t.map(({id:i,label:n,parent:o})=>({id:i,label:n,parent:o}))}function KE(e,t){var s,a;return((s=e.find(i=>i.id===t))==null?void 0:s.id)||((a=e.find(i=>i.parent===null))==null?void 0:a.id)||""}const NE=new Set(["talk","news","politics","entertainment"]),BE=[["Daily talk","talk"],["World news","news-world"],["National news","news-national"],["Local news","news-local"],["Politics","politics"],["Entertainment","entertainment"],["Stock news","news-stocks"],["Crypto news","news-crypto"],["Hip-hop","news-hip-hop"],["Film & acting","news-film"],["Podcasts","news-podcasts"],["Streamers","news-streamers"],["Fashion","news-fashion"],["Cars & bikes","news-automotive"],["Technology","news-technology"],["AI","news-ai"]];function jE(){return pm({talk:!0})}function pm(e={}){const t=e.talk===!0;return L(t?"PIKK Talk":"PIKK Topic Discussions",`
  <section class="card" id="pikkTopicDiscussions">
    <p class="kicker">PIKK CONNECT · ${t?"TALK":"INTERESTS"}</p>
    <h2>${t?"What’s happening?":"Find the conversation"}</h2>
    ${t?`<p>Short posts, discussions and updates from PIKK members. News and political posts are community contributions, not a verified 24/7 newsroom. Cite trustworthy sources and report suspicious content.</p><nav class="row wrap" aria-label="Talk communities" style="gap:8px;margin:12px 0"><a class="btn ghost" href="#/girl-talk">Girl Talk</a><a class="btn ghost" href="#/mens-room">Men’s Room</a></nav><div class="row wrap" style="gap:8px;margin:12px 0">${BE.map(([s,a])=>`<a class="btn ghost" href="#/talk?topic=${l(a)}">${l(s)}</a>`).join("")}<a class="btn ghost" href="#/money-watch">Money Watch</a></div>`:"<p>Browse interests and gaming genres. Discuss games; third-party games are not playable inside PIKK. Community posts are not verified news, financial advice, job offers or ticket sales.</p>"}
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
  </section>`)}function Wc(e,t={interests:lm,posts:_e,safety:ln}){const s=e.querySelector("#pikkTopicDiscussions");if(!s)return;const a=s.querySelector("#topicChoice"),i=s.querySelector("#topicStatus"),n=s.querySelector("#topicFeed"),o=s.querySelector("#topicCompose"),r=s.querySelector("#topicSignIn"),c=Xe(),d=xe().path==="/talk",u=xe().query.feed==="personalized",m=xe().query.feed==="saved";let p=[],f=0,v=!1;const b=A=>s.isConnected&&A===f&&se(c),y=A=>{i.textContent=(A==null?void 0:A.status)===401?"Sign in to read and participate.":(A==null?void 0:A.code)==="email_unverified"?"Verify your email before posting.":"Request failed. Please retry.",(A==null?void 0:A.status)===401&&(r.hidden=!1,o.hidden=!0,n.replaceChildren())},S=zs(()=>{!s.isConnected||se(c)||(f++,n.replaceChildren(),o.hidden=!0,a.disabled=!0,i.textContent="Account changed. Reopen this page.")}),E=new MutationObserver(()=>{s.isConnected||(S(),E.disconnect())});E.observe(s.ownerDocument.body,{childList:!0,subtree:!0});function w(A){n.innerHTML=A.length?A.map($=>`<article class="card topic-post" data-id="${l($.id)}">
   <strong>@${l($.author||"member")}</strong><p class="body-text">${l($.body)}</p>
   <div class="row wrap" style="gap:8px">
    <button type="button" class="btn ghost" data-action="like" data-liked="${Number($.liked_by_me)?1:0}">${Number($.liked_by_me)?"Unlike":"Like"} · ${Number($.like_count)||0}</button>
    <button type="button" class="btn ghost" data-action="comments">Comments · ${Number($.comment_count)||0}</button>
    <button type="button" class="btn ghost" data-action="bookmark" data-saved="${Number($.bookmarked_by_me)?1:0}">${Number($.bookmarked_by_me)?"Unsave":"Save"}</button>
    <button type="button" class="btn ghost" data-action="report">Report</button>
   </div>
   <div class="topic-comments" hidden><div class="topic-comment-list"></div><form class="topic-comment-form"><label>Comment <input name="body" required maxlength="2000"></label><button class="btn ghost" type="submit">Send</button></form></div>
   <form class="topic-report-form" hidden><label>Report reason <select name="category">${ni.map(_=>`<option value="${l(_)}">${l(_.replaceAll("_"," "))}</option>`).join("")}</select></label><button class="btn ghost" type="submit">Submit report</button></form>
  </article>`).join(""):m?'<p class="muted">No accessible saved posts yet.</p>':u?'<p class="muted">No posts match your saved interests yet. <a href="#/interests">Choose interests</a> or <a href="#/topics">browse topics</a>.</p>':'<p class="muted">No posts in this topic yet. Start the conversation.</p>'}async function C(){const A=++f;n.replaceChildren(),o.hidden=!0,i.textContent="Loading posts…";try{const $=await(m?t.posts.savedPosts():u?t.posts.myInterestFeed():t.posts.discoverTopic(a.value));if(!b(A))return;if(!Array.isArray($==null?void 0:$.posts))throw new Error;w($.posts),o.hidden=u||m,r.hidden=!0,i.textContent=m?"Your private saved posts.":u?"Latest posts matching your saved interests.":"Showing latest posts in this topic."}catch($){b(A)&&y($)}}async function I(){const A=++f;if(u||m){a.hidden=!0,s.querySelector('label[for="topicChoice"]').hidden=!0,await C();return}try{if(p=RE(await t.interests.topics()),!b(A))return;d&&(p=p.filter($=>NE.has($.parent||$.id))),a.innerHTML=p.map($=>`<option value="${l($.id)}">${$.parent?" — ":""}${l($.label)}</option>`).join(""),a.value=KE(p,xe().query.topic||(d?"talk":"")),a.disabled=!1,await C()}catch($){b(A)&&y($)}}a.addEventListener("change",()=>{se(c)&&H((d?"#/talk":"#/topics")+"?topic="+encodeURIComponent(a.value))}),o.addEventListener("submit",async A=>{if(A.preventDefault(),u||m||v||!se(c)||o.hidden)return;const $=s.querySelector("#topicBody"),_=$.value.trim(),x=a.value,O=f;if(_){v=!0,o.querySelector("button").disabled=!0;try{await t.posts.createTopicText(x,_),b(O)&&($.value="",await C())}catch(B){b(O)&&y(B)}finally{v=!1,o.querySelector("button").disabled=!1}}}),n.addEventListener("click",async A=>{const $=A.target.closest("[data-action]"),_=$==null?void 0:$.closest(".topic-post");if(!_||!se(c))return;const x=f,O=_.dataset.id,B=$.dataset.action;$.disabled=!0;try{if(B==="like"&&(await($.dataset.liked==="1"?t.posts.unlike(O):t.posts.like(O)),b(x)&&await C()),B==="bookmark"&&(await($.dataset.saved==="1"?t.posts.unbookmark(O):t.posts.bookmark(O)),b(x)&&await C()),B==="report"&&(_.querySelector(".topic-report-form").hidden=!_.querySelector(".topic-report-form").hidden),B==="comments"){const j=_.querySelector(".topic-comments");if(j.hidden=!j.hidden,!j.hidden){const R=await t.posts.comments(O);b(x)&&_.isConnected&&(j.querySelector(".topic-comment-list").innerHTML=(R.comments||[]).map(M=>`<p><strong>@${l(M.author||"member")}</strong> ${l(M.body)}</p>`).join("")||"<p>No comments yet.</p>")}}}catch(j){b(x)&&y(j)}finally{$.disabled=!1}}),n.addEventListener("submit",async A=>{const $=A.target,_=$.closest(".topic-post");if(!_||!se(c))return;A.preventDefault();const x=$.querySelector("button");if(x.disabled)return;x.disabled=!0;const O=f;try{if($.classList.contains("topic-comment-form")){const B=$.elements.body,j=B.value.trim();if(!j)return;await t.posts.comment(_.dataset.id,j),b(O)&&(B.value="",await C())}$.classList.contains("topic-report-form")&&(await t.safety.report({targetType:"post",targetId:_.dataset.id,category:$.elements.category.value}),b(O)&&($.hidden=!0,i.textContent="Report submitted to PIKK."))}catch(B){b(O)&&y(B)}finally{x.disabled=!1}}),I()}const Qr=e=>typeof e=="string"&&/^pst_[A-Za-z0-9_-]{1,60}$/.test(e);function mm(e){if(!e||!Qr(e.id)||typeof e.question!="string"||typeof e.author!="string"||typeof e.owned!="boolean"||!Array.isArray(e.options)||e.options.length<2||e.options.length>6)return null;const t=new Set,s=[];for(const a of e.options){if(!a||!Number.isInteger(a.id)||a.id<0||a.id>5||t.has(a.id)||typeof a.label!="string"||!Number.isInteger(a.votes)||a.votes<0)return null;t.add(a.id),s.push({id:a.id,label:a.label,votes:a.votes})}return e.voted_option!==null&&!t.has(e.voted_option)||e.closed_at!==null&&typeof e.closed_at!="string"?null:{id:e.id,question:e.question,author:e.author,owned:e.owned,closed_at:e.closed_at,voted_option:e.voted_option,options:s}}function hm(e,t){const s=String(e||"").trim(),a=t.map(i=>String(i||"").trim()).filter(Boolean);if(!s||s.length>500||a.length<2||a.length>6||a.some(i=>i.length>120)||new Set(a.map(i=>i.toLowerCase())).size!==a.length)throw new Error("Enter a question and two to six distinct options.");return{question:s,options:a}}async function fm(e,t,s,a){var i,n;if(!/^https:\/\//.test(e||""))return{state:"not_connected"};try{const o={credentials:"include",headers:{Accept:"application/json"}};s!==void 0&&(o.method="POST",o.headers["Content-Type"]="application/json",o.body=JSON.stringify(s));const r=await a(e+t,o),c=await r.json().catch(()=>null);return r.status===503&&((i=c==null?void 0:c.error)==null?void 0:i.code)==="polls_disabled"?{state:"inactive"}:r.status===401?{state:"unauthenticated"}:r.status===403?{state:"forbidden"}:r.ok?{state:"ok",data:c}:{state:"error",code:(n=c==null?void 0:c.error)==null?void 0:n.code}}catch{return{state:"not_connected"}}}async function FE(e,t=globalThis.fetch){var i;const s=await fm(e,"/polls",void 0,t);if(s.state!=="ok")return s;if(!Array.isArray((i=s.data)==null?void 0:i.polls))return{state:"error"};const a=s.data.polls.map(mm);return a.some(n=>!n)?{state:"error"}:{state:"ok",polls:a}}async function Yc(e,t,{id:s,option_id:a,question:i,options:n}={},o=globalThis.fetch){var m;let r,c;if(t==="create"){r="/polls";try{c=hm(i,n)}catch{return{state:"invalid_action"}}}else if(t==="vote"&&Qr(s)&&Number.isInteger(a)&&a>=0&&a<=5)r="/polls/"+s+"/vote",c={option_id:a};else if(t==="close"&&Qr(s))r="/polls/"+s+"/close",c={};else return{state:"invalid_action"};const d=await fm(e,r,c,o);if(d.state!=="ok")return d;const u=mm((m=d.data)==null?void 0:m.poll);return u&&(!s||u.id===s)&&(t!=="vote"||u.voted_option===a)&&(t!=="close"||u.closed_at!==null)?{state:"ok",poll:u}:{state:"error"}}const UE={VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},Jc={loading:"Checking poll availability…",inactive:"Persistent polls are not activated. The production schema and feature flag are pending approval.",unauthenticated:"Sign in to view PIKK polls.",forbidden:"This account cannot access the poll service.",error:"Poll service could not be verified.",not_connected:"Poll service is not connected."};function gm(e){return e.state!=="ok"?`<p role="status">${l(Jc[e.state]||Jc.error)}</p>${e.state==="unauthenticated"?'<a href="#/profile" class="btn ghost">Sign in</a>':""}<button type="button" class="btn ghost" data-poll-action="refresh">Refresh status</button>`:`<p class="muted">One vote per verified account. Votes cannot be changed. Results are aggregate only, with no prizes or payments.</p><button type="button" class="btn ghost" data-poll-action="refresh">Refresh results</button>${`<form id="pikkPollCreate"><h3>Create a poll</h3><div class="field"><label for="pollQuestion">Question</label><textarea id="pollQuestion" name="question" maxlength="500" required></textarea></div>
 ${Array.from({length:6},(s,a)=>`<div class="field"><label for="pollOption${a}">Option ${a+1}${a>1?" (optional)":""}</label><input id="pollOption${a}" name="option" maxlength="120" ${a<2?"required":""}></div>`).join("")}
 <button type="submit" class="btn primary">Publish poll</button></form>`}<h3>Community polls</h3>${e.polls.length?e.polls.map(s=>{const a=s.options.reduce((i,n)=>i+n.votes,0);return`<article class="card" data-poll-id="${l(s.id)}"><strong>${l(s.question)}</strong><p class="muted">@${l(s.author)} · ${s.closed_at?"Closed":"Open"} · ${a} votes</p>
 ${s.options.map(i=>`<div class="row wrap"><span>${l(i.label)} · ${i.votes} (${a?Math.round(i.votes*100/a):0}%)</span>${s.closed_at===null&&s.voted_option===null?`<button class="btn ghost" type="button" data-poll-action="vote" data-option="${i.id}">Vote</button>`:s.voted_option===i.id?'<span class="chip">Your vote</span>':""}</div>`).join("")}
 ${s.owned&&s.closed_at===null?'<button class="btn ghost" type="button" data-poll-action="close">Close poll</button>':""}
 <button class="btn ghost" type="button" data-poll-action="report">Report</button>
 <form class="pikk-poll-report" hidden><label>Reason<select name="category">${ni.map(i=>`<option value="${l(i)}">${l(i.replaceAll("_"," "))}</option>`).join("")}</select></label><button type="submit" class="btn ghost">Submit report</button></form>
 </article>`}).join(""):"<p>No polls are available yet.</p>"}`}function GE(){return L("PIKK Polls",`<section class="card"><p class="kicker">PIKK CONNECT · COMMUNITY VOTES</p><h2>Ask PIKK</h2><p>Post a question and vote on community polls. Server status determines availability.</p><div id="pikkPollPanel">${gm({state:"loading"})}</div><a class="btn ghost" href="#/topics">Topic discussions</a></section>`)}function VE(e,t={}){const s=e.querySelector("#pikkPollPanel");if(!s)return;const a=t.base||No(UE||{}),i=t.fetchImpl||globalThis.fetch,n=t.confirmAction||(b=>window.confirm(b)),o=Xe();let r={state:"loading"},c=!1;const d=()=>s.isConnected&&se(o),u=()=>{d()&&(s.innerHTML=gm(r))},m=b=>{if(d()){const y=document.createElement("p");y.setAttribute("role","status"),y.textContent=b,s.append(y)}};async function p(){const b=await FE(a,i);d()&&(r=b,u())}const f=zs(()=>{s.isConnected&&!d()&&(s.innerHTML="<p>Account changed. Reopen Polls.</p>")}),v=new MutationObserver(()=>{s.isConnected||(f(),v.disconnect())});v.observe(s.ownerDocument.body,{childList:!0,subtree:!0}),s.addEventListener("click",async b=>{const y=b.target.closest("[data-poll-action]");if(!y||!d()||c)return;const k=y.dataset.pollAction,S=y.closest("[data-poll-id]"),E=S==null?void 0:S.dataset.pollId;if(k==="report"){S.querySelector(".pikk-poll-report").hidden=!S.querySelector(".pikk-poll-report").hidden;return}c=!0;try{if(k==="refresh"){await p();return}if(r.state!=="ok"||!r.polls.some(C=>C.id===E)||k==="vote"&&!n("Record this vote? It cannot be changed.")||k==="close"&&!n("Close this poll? It will accept no new votes.")||!d())return;const w=await Yc(a,k,{id:E,option_id:Number(y.dataset.option)},i);await p(),m(w.state==="ok"?"Confirmed by the server.":"Action not confirmed; verify refreshed status.")}finally{c=!1}}),s.addEventListener("submit",async b=>{const y=b.target;if(y.matches("#pikkPollCreate,.pikk-poll-report")&&(b.preventDefault(),!(!d()||c||r.state!=="ok"))){c=!0;try{const k=new FormData(y);if(y.id==="pikkPollCreate"){const S=hm(k.get("question"),k.getAll("option"));(await Yc(a,"create",S,i)).state==="ok"?(await p(),m("Poll published by server.")):m("Poll was not confirmed. Sign in and verify your account.")}else await(t.safety||ln).report({targetType:"post",targetId:y.closest("[data-poll-id]").dataset.pollId,category:k.get("category")}),d()&&(y.hidden=!0,m("Report submitted."))}catch(k){m((k==null?void 0:k.message)||"Request failed.")}finally{c=!1}}}),p()}const vm="pikk_forum_local_v1",Gt=[["music","Music & Artists","♫"],["business","Business & Money","$"],["relationships","Relationships","♡"],["gaming","Gaming","♜"],["sports","Sports","★"],["entertainment","Entertainment","▶"],["lifestyle","Lifestyle","✦"],["general","General Discussion","#"]],Xr=new Set(Gt.map(e=>e[0])),ma=e=>String(e||"").trim();function ha(){try{const e=JSON.parse(localStorage.getItem(vm)||"{}");return{posts:Array.isArray(e.posts)?e.posts.filter(t=>t&&Xr.has(t.topic)).slice(-150):[],votes:e.votes&&typeof e.votes=="object"?e.votes:{},hidden:Array.isArray(e.hidden)?e.hidden:[]}}catch{return{posts:[],votes:{},hidden:[]}}}function Si(e){try{return localStorage.setItem(vm,JSON.stringify(e)),!0}catch{return g("Local storage unavailable"),!1}}function HE(e,t,s,a){var o;let i=e.posts.filter(r=>!e.hidden.includes(r.id)&&(s==="all"||r.topic===s));const n=r=>Object.entries(e.votes).reduce((c,d)=>c+(d[0].startsWith(r.id+":")&&Number(d[1])||0),0);if(i.sort((r,c)=>{var d,u;return a==="top"?n(c)-n(r):a==="discussed"?(((d=c.replies)==null?void 0:d.length)||0)-(((u=r.replies)==null?void 0:u.length)||0):c.when-r.when}),!i.length){const r=((o=Gt.find(d=>d[0]===s))==null?void 0:o[1])||"this community";return'<div class="pikk-forum-empty" role="status">'+(s==="all"?"No discussions yet. Start the first conversation on this browser.":"No discussions in "+l(r)+" yet. Choose All discussions to browse other topics, or start a conversation here.")+"</div>"}return i.map(r=>{var m;const c=((m=Gt.find(p=>p[0]===r.topic))==null?void 0:m[1])||"Community",d=Array.isArray(r.replies)?r.replies:[],u=Number(e.votes[r.id+":"+((t==null?void 0:t.id)||"guest")])||0;return'<article class="pikk-forum-post"><div class="pikk-forum-votes"><button data-fvote="1" data-id="'+l(r.id)+'" aria-label="Upvote '+l(r.title)+'" aria-pressed="'+(u===1)+'" '+(t?"":"disabled")+">▲</button><b>"+n(r)+'</b><button data-fvote="-1" data-id="'+l(r.id)+'" aria-label="Downvote '+l(r.title)+'" aria-pressed="'+(u===-1)+'" '+(t?"":"disabled")+'>▼</button></div><div class="pikk-forum-post-content"><p class="pikk-forum-meta">'+l(c)+" · u/"+l(r.author)+" · local preview</p><h3>"+l(r.title)+'</h3><p class="pikk-forum-text">'+l(r.body)+'</p><button class="pikk-forum-reply-button" data-fopen="'+l(r.id)+'" aria-expanded="false" aria-controls="pikk-forum-thread-'+l(r.id)+'">▤ '+d.length+" replies</button> "+(t&&t.id!==r.owner?'<button class="pikk-forum-reply-button" data-freport="'+l(r.id)+'">◇ Hide / report locally</button>':"")+'<div class="pikk-forum-thread" id="pikk-forum-thread-'+l(r.id)+'" data-thread="'+l(r.id)+'" hidden>'+d.map(p=>'<p class="pikk-forum-comment"><strong>'+l(p.author)+"</strong> "+l(p.body)+"</p>").join("")+(t?'<form data-freply="'+l(r.id)+'"><label for="pikk-forum-reply-'+l(r.id)+'">Reply</label><textarea id="pikk-forum-reply-'+l(r.id)+'" maxlength="1000" required rows="2" placeholder="Join the discussion"></textarea><button class="btn primary" type="submit">Reply · local</button></form>':'<a href="#/profile" class="btn ghost">Sign in to reply</a>')+"</div></div></article>"}).join("")}function zE(){const e=D().user,t=Gt.map(s=>'<button data-ftopic="'+s[0]+'" type="button" aria-pressed="false"><span>'+s[2]+"</span>"+l(s[1])+"</button>").join("");return L("PIKK Communities",'<section class="pikk-forum-hero"><p class="kicker">PIKK CONNECT · TOPICS & DISCUSSIONS</p><h2>Find your people. <span>Start the conversation.</span></h2><p>Explore communities around what matters to you. Discuss, upvote, reply and discover new ideas.</p><a class="btn ghost" href="#/community">PIKK Lounge</a> <a class="btn ghost" href="#/posts">Social Posts</a></section><nav class="row wrap" aria-label="Shared topic boards">'+Gt.map(s=>'<a class="btn ghost" href="#/test-rooms?category='+encodeURIComponent(s[1])+'">'+l(s[1])+" board</a>").join("")+'</nav><p class="pikk-forum-warning"><b>TEST MODE:</b> These conversations and votes are saved only in this browser. No public posting, account verification or server-side moderation is active.</p><div id="pikkForum" class="pikk-forum-layout"><aside class="pikk-forum-sidebar"><h3>Explore topics</h3><button class="on" data-ftopic="all" aria-pressed="true">✦ All discussions</button>'+t+'</aside><main class="pikk-forum-center"><nav class="pikk-forum-sort" aria-label="Sort posts"><button class="on" data-fsort="new" aria-pressed="true">✦ New</button><button data-fsort="top" aria-pressed="false">▲ Top</button><button data-fsort="discussed" aria-pressed="false">▤ Discussed</button></nav><div class="pikk-forum-topic-board"><h3>Discover communities</h3><div class="pikk-forum-topic-cards">'+Gt.map(s=>'<button data-ftopic="'+s[0]+'" aria-pressed="false"><span>'+s[2]+"</span><strong>"+l(s[1])+"</strong></button>").join("")+'</div></div><section class="pikk-forum-compose"><h3>Start a discussion</h3>'+(e?'<form id="pikkForumForm"><label for="pikkForumTopic">Community</label><select id="pikkForumTopic">'+Gt.map(s=>'<option value="'+s[0]+'">'+l(s[1])+"</option>").join("")+'</select><label for="pikkForumTitle">Title</label><input id="pikkForumTitle" required maxlength="110" placeholder="What is on your mind?" /><label for="pikkForumBody">Discussion</label><textarea id="pikkForumBody" required maxlength="4000" rows="3" placeholder="Ask a question or share a thought..."></textarea><button class="btn primary" type="submit">Publish locally · TEST MODE</button></form>':'<p class="muted">Sign in with a PIKK demo account to write discussions and vote.</p><a href="#/profile" class="btn primary">Sign in</a>')+'</section><section><h3 class="pikk-forum-feed-title">Community discussions</h3><p id="pikkForumFilterStatus" class="muted" role="status" aria-live="polite"></p><div id="pikkForumFeed"></div></section></main><aside class="pikk-forum-info"><h3>About PIKK Communities</h3><p>Topic-based discussion with an original PIKK look, separate from the live Lounge and social feed.</p><h3>Community safety</h3><p>Respect others. No harassment, hate, scams or personal information. Reports on this preview only hide posts on your device.</p><a href="#/guidelines">Community Guidelines</a></aside></div>',{lead:"Topic communities · discussions · voting · replies · local preview"})}function WE(e){const t=e.querySelector("#pikkForum");if(!t)return;let s="all",a="new";const i=()=>D().user,n=t.querySelector("#pikkForumFeed"),o=t.querySelector("#pikkForumFilterStatus"),r=()=>{var v;const u=ha();n.innerHTML=HE(u,i(),s,a);const m=u.posts.filter(b=>!u.hidden.includes(b.id)&&(s==="all"||b.topic===s)).length,p=s==="all"?"All discussions":((v=Gt.find(b=>b[0]===s))==null?void 0:v[1])||"Community",f={new:"Newest first",top:"Top voted",discussed:"Most discussed"}[a];o.textContent=`${p} · ${m} ${m===1?"discussion":"discussions"} · ${f}`},c=new URLSearchParams(location.hash.split("?")[1]||"").get("topic");Xr.has(c)&&(s=c);function d(u,m,p){t.querySelectorAll(u).forEach(f=>{let v=f.dataset[m]===p;f.classList.toggle("on",v),f.setAttribute("aria-pressed",String(v))})}d("[data-ftopic]","ftopic",s),t.addEventListener("click",u=>{var y;const m=u.target.closest("[data-ftopic]");if(m){s=m.dataset.ftopic,d("[data-ftopic]","ftopic",s);const k=t.querySelector("#pikkForumTopic");k&&s!=="all"&&(k.value=s),r();return}const p=u.target.closest("[data-fsort]");if(p){a=p.dataset.fsort,d("[data-fsort]","fsort",a),r();return}const f=u.target.closest("[data-fopen]");if(f){const k=t.querySelector('[data-thread="'+f.dataset.fopen+'"]');k&&(k.hidden=!k.hidden,f.setAttribute("aria-expanded",String(!k.hidden)));return}const v=u.target.closest("[data-fvote]");if(v&&i()){const k=ha(),S=v.dataset.id+":"+i().id,E=Number(v.dataset.fvote);if(k.votes[S]=k.votes[S]===E?0:E,Si(k)){const w=v.dataset.id,C=v.dataset.fvote;r(),(y=[...n.querySelectorAll("[data-fvote]")].find(I=>I.dataset.id===w&&I.dataset.fvote===C))==null||y.focus()}return}const b=u.target.closest("[data-freport]");if(b&&i()){if(!confirm("Hide this post on this browser? This will NOT submit a report to a server."))return;const k=ha();k.hidden.push(b.dataset.freport),Si(k)&&r(),g("Hidden locally only — no server report submitted")}}),t.addEventListener("submit",u=>{var p,f,v,b;const m=u.target;if(!(!(m instanceof HTMLFormElement)||!i())){if(u.preventDefault(),m.id==="pikkForumForm"){const y=ma((p=m.querySelector("input"))==null?void 0:p.value),k=ma((f=m.querySelector("textarea"))==null?void 0:f.value),S=(v=m.querySelector("select"))==null?void 0:v.value;if(!y||!k||!Xr.has(S))return;const E=ha();E.posts.push({id:"local-"+Date.now()+"-"+Math.random().toString(36).slice(2,8),owner:i().id,author:ma(i().username).slice(0,30)||"Member",title:y,body:k,topic:S,when:Date.now(),replies:[]}),Si(E)&&(s=S,d("[data-ftopic]","ftopic",s),m.reset(),r(),g("Saved only on this browser · TEST MODE"))}else if(m.dataset.freply){const y=ma((b=m.querySelector("textarea"))==null?void 0:b.value);if(!y)return;const k=ha(),S=k.posts.find(E=>E.id===m.dataset.freply);if(!S)return;if(S.replies||(S.replies=[]),S.replies.push({author:ma(i().username).slice(0,30)||"Member",body:y}),Si(k)){r();const E=t.querySelector('[data-thread="'+S.id+'"]'),w=t.querySelector('[data-fopen="'+S.id+'"]');E&&w&&(E.hidden=!1,w.setAttribute("aria-expanded","true"),w.focus()),g("Reply saved locally")}}}}),r()}function YE(){const e=ge.filter(s=>(s.category||"")==="Music Videos"&&s.embed);return(e.length?e:ge.filter(s=>s.embed)).slice(0,10).map((s,a)=>({id:`clip_${s.id}`,videoId:s.id,title:s.title,artist:s.artist||"DatBoiSkeet",embed:s.embed,youtube:s.youtube,blurb:a%3===0?"Clip cut · DEMO":a%3===1?"Highlight · DEMO":"Short · DEMO"}))}function JE(e,t){return`
    <article class="shorts-card" data-clip-id="${l(e.id)}" id="shorts-card-${t}">
      <div class="shorts-stage">
        <div class="shorts-embed hero-video">
          <iframe
            src="${l($t(e.embed))}"
            title="${l(e.title)}"
            allowfullscreen
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          ></iframe>
        </div>
        <div class="shorts-meta">
          <span class="chip">${l(e.blurb)}</span>
          <span class="chip">TEST MODE</span>
          <h3 class="shorts-title">${l(e.title)}</h3>
          <p class="muted shorts-artist">@${l(e.artist)}</p>
          <div class="row wrap shorts-actions">
            <a class="btn ghost" href="${l(e.youtube)}" target="_blank" rel="noopener">Open on YouTube</a>
            <a class="btn ghost" href="#/videos">Full Videos</a>${tt(e.artist,"short",e.id)}
            <a class="btn ghost" href="#/live">Live channels</a>
          </div>
        </div>
      </div>
    </article>`}function Qc(){const e=YE(),s=`
    <div class="card shorts-intro">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:flex-start">
        <div>
          <p class="muted" style="margin:0;max-width:40rem">
            Vertical short-form clips for people who do not want a full Live.
            Demo cards reuse official Music Video embeds from the catalog — not a separate clip CDN yet.
          </p>
        </div>
        <span class="chip">TEST MODE</span>
      </div>
      <div class="row wrap" style="margin-top:10px;gap:8px">
        <a class="btn primary" href="#/posts?compose=1&type=short">Post a Short</a>
        <a class="btn ghost" href="#/posts">← Posts</a>
        <a class="btn ghost" href="#/videos">Videos</a>
      </div>
    </div>
    <div class="shorts-feed" id="shortsFeed" aria-label="Shorts feed">
      ${e.map(JE).join("")||'<p class="muted">No demo clips seeded.</p>'}
    </div>
    <p class="muted" style="margin:12px 0 0;font-size:12px;text-align:center">
      End of DEMO feed · ${e.length} clips · Scroll for more when real clip uploads ship
    </p>`;return L("Shorts / Clips",s,{lead:"Posts · short-form feed · Picture / Short / Video create on Posts · TEST MODE"})}function Xc(e){On(e),e.querySelectorAll(".shorts-card").forEach(t=>{t.addEventListener("focusin",()=>{t.classList.add("is-focus")})}),e.querySelector(".shorts-card")||g("No demo clips · add MVs in data.js")}const dn=[{id:"ny",name:"NY",tag:"East coast",still:"/blockwars-preview/preview-ny-still.jpg",fighter:"Brooklyn Brawler",blurb:"Street-pressured power from the five boroughs. Heavy combos, tight corners — TEST MODE teaser only."},{id:"la",name:"LA",tag:"West coast",still:"/blockwars-preview/preview-la-still.jpg",fighter:"Sunset Striker",blurb:"Flashy footwork under neon skies. Style meets speed — Coming Soon, not a real match engine."},{id:"chi",name:"Chicago",tag:"Midwest",still:"/blockwars-preview/preview-chi-still.jpg",fighter:"Windy City Wall",blurb:"Defense-first grit from the lakefront. Hold the block — lobby demo only, no live fights yet."}];function QE(e){return dn.map(t=>{const s=t.id===e?" is-active":"",a=t.id===e?"true":"false";return`<button type="button" class="bw-city-card${s}" data-city="${l(t.id)}" aria-pressed="${a}" aria-label="${l(t.name)} fighter"><img src="${l(t.still)}" alt="" width="120" height="160" loading="lazy" decoding="async" /><span class="bw-city-meta"><span class="bw-city-name">${l(t.name)}</span><span class="bw-city-tag">${l(t.tag)}</span></span></button>`}).join("")}function XE(e){return`<div class="bw-focus" id="bwFocus" data-city="${l(e.id)}"><div class="bw-focus-still"><img id="bwFocusImg" src="${l(e.still)}" alt="${l(e.fighter)}" width="110" height="140" /></div><div class="bw-focus-copy"><p class="bw-focus-city">${l(e.name)} · ${l(e.tag)}</p><h3 id="bwFocusName">${l(e.fighter)}</h3><p id="bwFocusBlurb">${l(e.blurb)}</p></div></div>`}function ZE(){const e=dn[0],t=`
    <div class="card bw-preview bw-lobby" id="bw-coming-soon">
      <div class="bw-lobby-head bw-preview-head">
        <div>
          <p class="kicker" style="margin:0">Games · Lobby demo</p>
          <h2 class="bw-lobby-title bw-preview-title" style="margin:4px 0 0">Block Wars</h2>
        </div>
        <span class="badge-cs" id="bw-coming-soon-badge">Coming Soon</span>
      </div>
      <p class="muted bw-preview-lead">Pick a city fighter below — teaser lobby only. Full gameplay is <strong>not</strong> shipping yet.</p>

      <div class="bw-city-grid" id="bwCityGrid" role="group" aria-label="City fighters">
        ${QE(e.id)}
      </div>

      ${XE(e)}

      <button type="button" class="btn primary bw-arena-cta" id="bwEnterArena">
        Enter arena · Coming Soon
      </button>
      <p class="chip" style="margin-top:10px">TEST MODE · lobby select only · not a playable game</p>
    </div>

    <div class="card bw-preview" id="bw-preview-video-card">
      <div class="bw-preview-head">
        <div>
          <p class="kicker" style="margin:0">Fighter preview</p>
          <h3 class="bw-preview-title" style="margin:4px 0 0;font-size:18px">Watch the teaser</h3>
        </div>
        <span class="chip bw-preview-chip">~12s</span>
      </div>
      <div class="bw-preview-frame">
        <video
          id="bwCsVideo"
          class="bw-preview-video"
          poster="/blockwars-preview/frames/01.jpg"
          src="/blockwars-preview/blockwars-fighters-preview.mp4"
          playsinline
          webkit-playsinline
          preload="metadata"
          controls
          controlslist="nodownload noplaybackrate"
          aria-label="Block Wars fighter preview"></video>
        <button type="button" class="bw-preview-play" id="bwCsPlay" aria-label="Play Block Wars preview">
          <span class="bw-preview-play-icon" aria-hidden="true">▶</span>
          <span class="bw-preview-play-label">Watch preview</span>
        </button>
      </div>
      <div class="bw-preview-foot muted">NY · LA · Chicago slideshow · tap play · Coming soon on DBS</div>
    </div>

    <div class="card">
      <h3 style="margin:0 0 8px">What’s coming</h3>
      <ul class="muted" style="margin:0;padding-left:1.2em;line-height:1.55">
        <li>City fighter matchups (NY · LA · Chicago)</li>
        <li>DatBoiSkeet-branded Block Wars arena</li>
        <li>Full gameplay &amp; character art — <strong>paused</strong> (lobby + preview assets only for now)</li>
      </ul>
      <div class="row wrap" style="gap:8px;margin-top:12px">
        <a class="btn ghost" href="#/home">Back to Home</a>
      </div>
    </div>`;return L("Block Wars",t,{lead:"Coming Soon · lobby fighter select · preview video · not playable yet."})}function ex(e,t){const s=dn.find(c=>c.id===t)||dn[0];e.querySelectorAll(".bw-city-card").forEach(c=>{const d=c.getAttribute("data-city")===s.id;c.classList.toggle("is-active",d),c.setAttribute("aria-pressed",d?"true":"false")});const a=e.querySelector("#bwFocus"),i=e.querySelector("#bwFocusImg"),n=e.querySelector("#bwFocusName"),o=e.querySelector("#bwFocusBlurb"),r=e.querySelector(".bw-focus-city");a&&a.setAttribute("data-city",s.id),i&&(i.src=s.still,i.alt=s.fighter),n&&(n.textContent=s.fighter),o&&(o.textContent=s.blurb),r&&(r.textContent=`${s.name} · ${s.tag}`)}function tx(e){var i,n;(i=e.querySelector("#bwCityGrid"))==null||i.addEventListener("click",o=>{const r=o.target.closest(".bw-city-card");r&&(o.preventDefault(),ex(e,r.getAttribute("data-city")))}),(n=e.querySelector("#bwEnterArena"))==null||n.addEventListener("click",o=>{o.preventDefault(),g("Block Wars arena is Coming Soon — lobby demo only. No match engine yet.")});const t=e.querySelector("#bwCsVideo"),s=e.querySelector("#bwCsPlay");if(!t)return;const a=()=>{if(!s)return;const o=t.paused||t.ended;s.hidden=!o,s.setAttribute("aria-hidden",o?"false":"true")};s==null||s.addEventListener("click",o=>{o.preventDefault(),t.play().catch(()=>{})}),t.addEventListener("play",()=>{Us(),a()}),t.addEventListener("pause",()=>{Et(),a()}),t.addEventListener("ended",()=>{Et(),a()}),t.addEventListener("pointerdown",()=>{t.paused||Us()}),a()}function sx(){return L("PIKK Arcade",`
    <section class="pikk-arcade-intro card" aria-label="PIKK Arcade">
      <div class="pikk-arcade-heading">
        <div>
          <p class="kicker">Play · Compete · Hang out</p>
          <div class="pikk-arcade-brand"><img src="${l(ja({artwork:"/brand/pikk-logo-official.png"}))}" alt="PIKK" loading="eager" decoding="async"/><span>ARCADE</span></div>
          <p>15 original game concepts. Find your favorites, see the art, and follow their development.</p>
        </div>
        <span class="pikk-arcade-icon" aria-hidden="true">🎮</span>
      </div>
      <p class="pikk-arcade-disclosure">ALL GAMES COMING SOON · Gallery previews, not playable releases. Play Chips have no cash value or cash-out.</p>
    </section>
    <div class="pikk-arcade-toolbar"><strong>15 upcoming games</strong><span>PLAY • COMPETE • HANG OUT</span></div>
    <div class="pikk-arcade-search">
      <label for="pikkArcadeSearch">Find a game</label>
      <div class="pikk-arcade-search-row">
        <input id="pikkArcadeSearch" type="search" placeholder="Search all 15 games..." autocomplete="off" aria-controls="pikkArcadeGrid" aria-describedby="pikkArcadeSearchHint" />
        <button type="button" class="btn ghost" id="pikkArcadeSearchClear" hidden>Clear</button>
      </div>
      <p id="pikkArcadeSearchHint" class="muted">Search names and descriptions. All games are previews.</p>
      <p id="pikkArcadeSearchStatus" class="muted" role="status" aria-live="polite">Showing all 15 games</p>
    </div>
    <div class="pikk-arcade-grid" id="pikkArcadeGrid">
      ${dt.map((e,t)=>`
        <article class="pikk-arcade-card pikk-game-${l(e.theme)}">
          <div class="pikk-arcade-card-header"><span class="pikk-arcade-number">${t+1}</span><h3>${l(e.name)}</h3></div>
          <div class="pikk-arcade-art" aria-label="${l(e.name)} preview artwork">
            ${e.artwork?`<img src="${l(ja(e))}" alt="${l(e.name)} concept artwork" loading="lazy" decoding="async"/>`:`<span class="pikk-arcade-symbol" aria-hidden="true">${e.icon}</span>`}
          </div>
          <div class="pikk-arcade-copy">
            <span class="pikk-arcade-players">♙ ${l(e.players)} ${e.players==="1"?"Player":"Players"}</span>
            <p>${l(e.description)}</p>
            <button type="button" class="pikk-arcade-view" data-game-preview="${t}" aria-label="View ${l(e.name)} concept artwork full size">View artwork <span aria-hidden="true">↗</span></button>
            ${e.href?`<a class="pikk-arcade-action" href="${l(e.href)}">View preview →</a>`:`<span class="pikk-arcade-action" aria-label="${l(e.name)} coming soon">Coming Soon</span>`}
          </div>
        </article>`).join("")}
    </div>
    <p id="pikkArcadeNoMatches" class="pikk-arcade-no-matches muted" hidden>No games match your search. Try another name or description.</p>
    <dialog id="pikkArcadeLightbox" class="pikk-arcade-lightbox" aria-labelledby="pikkArcadePreviewTitle" aria-describedby="pikkArcadePreviewDescription">
      <div class="pikk-arcade-lightbox-panel">
        <div class="pikk-arcade-lightbox-top">
          <span class="pikk-arcade-lightbox-kicker">PIKK ARCADE <span aria-hidden="true">·</span> CONCEPT ART <span data-arcade-counter>01 / 15</span></span>
          <button type="button" class="pikk-arcade-lightbox-close" data-arcade-close aria-label="Close artwork preview">×</button>
        </div>
        <div class="pikk-arcade-lightbox-art"><img data-arcade-full-image alt="" decoding="async"/></div>
        <div class="pikk-arcade-lightbox-bottom">
          <div class="pikk-arcade-lightbox-description">
            <h2 id="pikkArcadePreviewTitle" data-arcade-title>Block Wars</h2>
            <p id="pikkArcadePreviewDescription" data-arcade-description>City-based fighters, combos and special moves.</p>
            <span data-arcade-players>1–2 Players · Preview only</span>
          </div>
          <div class="pikk-arcade-lightbox-controls" aria-label="Browse game artwork">
            <button type="button" data-arcade-prev aria-label="Previous game artwork">←</button>
            <button type="button" data-arcade-next aria-label="Next game artwork">→</button>
          </div>
        </div>
        <p class="pikk-arcade-lightbox-note">Original concept artwork · Games are not playable yet</p>
      </div>
    </dialog>
    <p class="muted pikk-arcade-footnote">All 15 owner-supplied concept images are now displayed. Select View artwork to see each one full size. Game concepts and final artwork may evolve; no gambling or real-money prizes are available.</p>
  `,{lead:"Fifteen upcoming games · mobile-first catalog · previews only"})}function ax(e){const t=dt.length,s=(Math.trunc(Number(e)||0)%t+t)%t,a=dt[s];return{index:s,total:t,title:a.name,description:a.description,players:a.players,image:ja(a)}}function bm(e,t){const s=String(t||"").trim().toLowerCase();return!s||[e.name,e.description].join(" ").toLowerCase().includes(s)}function Zc(e){return dt.flatMap((t,s)=>bm(t,e)?[s]:[])}function ix(e){var y;const t=e.querySelector(".pikk-arcade-grid");if(!t)return;const s=e.querySelector("#pikkArcadeSearch");if(s){const k=[...((y=t.querySelectorAll)==null?void 0:y.call(t,".pikk-arcade-card"))||[]],S=e.querySelector("#pikkArcadeSearchClear"),E=e.querySelector("#pikkArcadeSearchStatus"),w=e.querySelector("#pikkArcadeNoMatches"),C=()=>{const I=s.value;let A=0;k.forEach(($,_)=>{const x=bm(dt[_],I);$.hidden=!x,x&&A++}),S&&(S.hidden=!I),w&&(w.hidden=A!==0),E&&(E.textContent=I.trim()?"Showing "+A+" of "+dt.length+" games":"Showing all "+dt.length+" games")};s.addEventListener("input",C),s.addEventListener("keydown",I=>{I.key!=="Escape"||!s.value||I.isComposing||(I.preventDefault(),s.value="",C())}),S==null||S.addEventListener("click",()=>{s.value="",C(),s.focus()}),C()}const a=e.querySelector("#pikkArcadeLightbox");if(!a||typeof a.showModal!="function")return;let i=0,n=null,o=Zc("");const r=a.querySelector("[data-arcade-prev]"),c=a.querySelector("[data-arcade-next]"),d=a.querySelector("[data-arcade-full-image]"),u=a.querySelector("[data-arcade-title]"),m=a.querySelector("[data-arcade-description]"),p=a.querySelector("[data-arcade-players]"),f=a.querySelector("[data-arcade-counter]"),v=k=>{const S=ax(k);i=S.index,d.src=S.image,d.alt=S.title+" concept artwork",u.textContent=S.title,m.textContent=S.description,p.textContent=S.players+(S.players==="1"?" Player · Preview only":" Players · Preview only"),f.textContent=String(o.indexOf(i)+1).padStart(2,"0")+" / "+String(o.length).padStart(2,"0")},b=k=>{const S=o.indexOf(i);if(S===-1||o.length<2)return;const E=(S+k+o.length)%o.length;v(o[E])};t.addEventListener("click",k=>{const S=k.target.closest("[data-game-preview]");if(!S)return;n=S;const E=Number(S.dataset.gamePreview);o=Zc(s==null?void 0:s.value),o.includes(E)||(o=[E]),r&&(r.disabled=o.length<2),c&&(c.disabled=o.length<2),v(E),a.showModal()}),a.addEventListener("click",k=>{k.target===a||k.target.closest("[data-arcade-close]")?a.close():k.target.closest("[data-arcade-prev]")?b(-1):k.target.closest("[data-arcade-next]")&&b(1)}),a.addEventListener("keydown",k=>{(k.key==="ArrowLeft"||k.key==="ArrowRight")&&(k.preventDefault(),b(k.key==="ArrowRight"?1:-1))}),a.addEventListener("close",()=>{n!=null&&n.isConnected&&n.focus()})}function nx(){return L("PIKK Dating & Connections",`
    <section class="pikk-dating-hero" id="dating-discover" tabindex="-1" aria-label="PIKK Dating prelaunch">
      <div class="pikk-dating-hero-copy">
        <span class="chip">18+ · Pre-launch</span>
        <p class="kicker">PIKK DATING · FIND YOUR CONNECTION</p>
        <h2>Find your vibe. <span>Make it mutual.</span></h2>
        <p>Explore connections through mutual interest, shared communities and conversations when our real adult eligibility and safety services are ready.</p>
        <div class="pikk-dating-hero-actions">
          <a class="btn primary" href="#/communities">Explore communities</a>
          <a class="btn ghost" href="#/profile">Your profile</a>
          <a class="btn ghost" href="#/verify-age" id="datingVerifyAge">Verify age / ID (18+)</a>
        </div>
        <small>No real matches are being created here · TEST MODE</small>
      </div>
      <div class="pikk-dating-symbol" aria-hidden="true">♡</div>
    </section>
    <nav class="pikk-dating-tabs" aria-label="Dating experience sections">
      <button type="button" data-dating-jump="dating-discover" class="is-active" aria-pressed="true">Discover</button>
      <button type="button" data-dating-jump="dating-experiences" aria-pressed="false">Experiences</button>
      <button type="button" data-dating-jump="dating-live" aria-pressed="false">Dating Live</button>
      <button type="button" data-dating-jump="dating-safety" aria-pressed="false">Safety</button>
    </nav>
    <section class="pikk-dating-experience-grid" id="dating-experiences" tabindex="-1" aria-label="Ways to connect">
      <a class="pikk-dating-experience" href="#/communities"><span aria-hidden="true">♧</span><strong>Meet through interests</strong><small>Community discovery</small></a>
      <a class="pikk-dating-experience" href="#/connect#connect-random-chat"><span aria-hidden="true">◉</span><strong>Random Chat</strong><small>Separate from dating · Preview</small></a>
      <a class="pikk-dating-experience" href="#/messages"><span aria-hidden="true">✉</span><strong>Messages</strong><small>Your existing inbox</small></a>
    </section>
    <div class="card pikk-dating-panel pikk-dating-match">
      <span class="pikk-dating-panel-tag">MATCHMAKING · PLANNED</span>
      <span class="chip">18+ · Pre-launch</span>
      <h2>PIKK Match</h2>
      <p>Meet people through opt-in dating, mutual matches, dating live rooms and speed introductions when verified safety systems are ready.</p>
      <p class="muted">Swipe & Match, private dating profiles, mutual-match chat and speed dating are in development. No real matches are being created here.</p>
    </div>
    <div class="card pikk-dating-panel pikk-dating-choices">
      <span class="pikk-dating-panel-tag">YOUR CONNECTIONS</span>
      <h3>Choose your experience</h3>
      <p class="muted">Dating is for romantic mutual matches. Random Chat is for spontaneous conversations and friendships. These are separate opt-in experiences.</p>
      <div class="row wrap" style="gap:8px">
        <a class="chip pikk-chip on" href="#/dating" aria-current="page">Dating · current section</a>
        <a class="btn ghost" href="#/connect#connect-random-chat">Random Chat · 18+ TEST MODE</a>
      </div>
      <p class="muted small">Random Chat never automatically creates a dating match. No camera is started when you open either page.</p>
    </div>
    <div class="card pikk-dating-panel pikk-dating-live" id="dating-live" tabindex="-1">
      <span class="pikk-dating-panel-tag">LIVE CONNECTIONS · PREVIEW</span>
      <h3>Dating Live & Connections</h3>
      <p class="muted">Browse the existing Live area. Live sessions are currently a test-mode experience; gifts never buy consent or a match.</p>
      <a class="btn primary" href="#/live">Open Live</a>
      <a class="btn ghost" href="#/connect">PIKK Connect · test mode</a>
    </div>
    <div class="card pikk-dating-panel pikk-dating-safety" id="dating-safety" tabindex="-1">
      <span class="pikk-dating-panel-tag">YOUR SAFETY FIRST</span>
      <h3>Privacy & safety</h3>
      <p class="muted">Dating will require verified adult eligibility, explicit profile opt-in, private mutual consent, blocking, reporting and account deletion before launch. Camera and microphone permissions are never requested on this page.</p>
    </div>
  `,{lead:"Dating · mutual matches · live connections"})}function rx(e){const t=new Set(["dating-discover","dating-experiences","dating-live","dating-safety"]),s=[...e.querySelectorAll("[data-dating-jump]")];function a(n,o=!1){if(!t.has(n))return;const r=e.querySelector("#"+n);if(r&&(s.forEach(c=>{const d=c.dataset.datingJump===n;c.classList.toggle("is-active",d),c.setAttribute("aria-pressed",String(d))}),o)){const c=window.matchMedia("(prefers-reduced-motion: reduce)").matches;r.scrollIntoView({behavior:c?"auto":"smooth",block:"start"}),r.focus({preventScroll:!0})}}s.forEach(n=>n.addEventListener("click",()=>a(n.dataset.datingJump,!0)));const i=xe().elementId;t.has(i)&&window.setTimeout(()=>{e.querySelector("#"+i)&&a(i,!0)},80)}const Jn=Object.freeze({roundSeconds:60,baseRounds:3,voteSeconds:10,rematchSeconds:5}),ox=Object.freeze({tiebreakerRounds:1,contestantsMayVote:!1,rematchRequiresAllContestants:!0}),un=Jn.roundSeconds,nl=Jn.voteSeconds,pn=Jn.rematchSeconds,Ia=Jn.baseRounds;let lx=0;const rl=()=>new Date().toISOString();function cx({inviterId:e,inviteeId:t,consentAccepted:s,blocked:a=!1}){if(s!==!0)return{error:"consent_required"};if(a)return{error:"blocked"};const i=rl();return{id:`test-rvi-${++lx}`,inviter_id:e,invitee_id:t,mode:"roast_1v1",status:"pending",inviter_consent_at:i,invitee_consent_at:null,created_at:i,testMode:!0}}function ed(e,{accept:t,consentAccepted:s}){return!e||e.status!=="pending"?{error:"not_found"}:t?s!==!0?{error:"consent_required"}:{...e,status:"accepted",invitee_consent_at:rl()}:{...e,status:"declined"}}function dx(e){return!!e&&e.status==="accepted"&&!!e.inviter_consent_at&&!!e.invitee_consent_at}function ym(e,{eligibleViewerIds:t=[],rules:s=ox}={}){if(!dx(e))throw new Error("consent_required: both contestants must accept before a match starts");const a=[e.inviter_id,e.invitee_id],i={mode:"roast_1v1"};return{testMode:!0,inviteId:e.id,contestants:a,...i,rules:s,eligibleViewerIds:[...new Set(t)].filter(n=>s.contestantsMayVote||!a.includes(n)),phase:"round",round:1,seconds:un,votes:[0,0],votersThisRound:[],scores:[0,0],roundWinners:[],gifts:[0,0],rematchAgreement:{},rematch:null,reports:[],winner:null,result:null,tieBreaker:!1,tiebreakersPlayed:0}}function ux(e,t,s){if(e.phase!=="vote"||![0,1].includes(t)||!e.eligibleViewerIds.includes(s)||e.votersThisRound.includes(s)||!e.rules.contestantsMayVote&&e.contestants.includes(s))return e;const a=[...e.votes];return a[t]+=1,{...e,votes:a,votersThisRound:[...e.votersThisRound,s]}}function px(e){return{voted:e.votersThisRound.length,eligible:e.eligibleViewerIds.length}}function mx(e,t,s=1){if(!["round","vote"].includes(e.phase)||![0,1].includes(t)||!(s>0))return e;const a=[...e.gifts];return a[t]+=s,{...e,gifts:a}}function hx(e,t,s){var o;if(e.phase!=="rematch"||!e.contestants.includes(s)||s in e.rematchAgreement)return e;const a={...e.rematchAgreement,[s]:!!t};return t?(((o=e.rules)==null?void 0:o.rematchRequiresAllContestants)!==!1?e.contestants.every(r=>a[r]===!0):!0)?{...e,rematchAgreement:a,rematch:"agreed",phase:"finished",seconds:0}:{...e,rematchAgreement:a}:{...e,rematchAgreement:a,rematch:"declined",phase:"finished",seconds:0}}function fx(e,t){if(e.rematch!=="agreed"||(t==null?void 0:t.id)!==e.inviteId)throw new Error("rematch_not_agreed");return ym(t,{eligibleViewerIds:e.eligibleViewerIds})}function gx(e,{reporterId:t,targetId:s,reason:a}){return!t||!a?e:{...e,reports:[...e.reports,{reporterId:t,targetId:s||null,reason:a,at:rl(),localOnly:!0}]}}function km(e){if(!["round","vote","rematch"].includes(e.phase))return e;if(e.seconds>1)return{...e,seconds:e.seconds-1};if(e.phase==="round")return{...e,phase:"vote",seconds:nl,votes:[0,0],votersThisRound:[]};if(e.phase==="vote"){const t=e.votes[0]===e.votes[1]?null:e.votes[0]>e.votes[1]?0:1,s=[...e.scores];t!==null&&(s[t]+=1);const a=[...e.roundWinners,t];if(e.round>=Ia&&s[0]!==s[1]){const n=s[0]>s[1]?0:1;return{...e,scores:s,roundWinners:a,winner:n,result:"winner",phase:"rematch",seconds:pn}}if(e.round>=Ia&&e.tiebreakersPlayed>=e.rules.tiebreakerRounds)return{...e,scores:s,roundWinners:a,winner:null,result:"tie",phase:"finished",seconds:0};const i=e.round>=Ia;return{...e,scores:s,roundWinners:a,phase:"round",round:e.round+1,seconds:un,votes:[0,0],votersThisRound:[],tieBreaker:i,tiebreakersPlayed:e.tiebreakersPlayed+(i?1:0)}}return{...e,phase:"finished",seconds:0,rematch:e.rematch||"expired"}}const mn=["test-viewer-1","test-viewer-2","test-viewer-3"],xt={"1v1":{root:"roast-1v1",names:["Challenger (test)","Opponent (test)"]}},vx=(e,t,s)=>xt[e].names[t.contestants.indexOf(s)],hs={},Ge=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),bx=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`;function fs(e){e!=null&&e.timer&&clearInterval(e.timer),e&&(e.timer=null)}function td(e){const t=hs[e];fs(t),t.timer=setInterval(()=>{if(!document.getElementById(xt[e].root))return fs(t);t.match=km(t.match),t.match.phase==="finished"&&fs(t),hn(e)},1e3)}const sd=e=>e.error?`<p class="muted" role="alert">${Ge(e.error)}</p>`:"";function yx(e){const t=xt["1v1"].names,s=e.invite;return s?s.status==="declined"?`<h3>Invite declined</h3><p>${Ge(t[1])} declined. No match was started.</p><button type="button" class="btn" data-roast="reset">Start over</button>`:`<h3>Step 2 · Opponent responds</h3><p>Pending TEST invite <code>${Ge(s.id)}</code> from ${Ge(t[0])} (challenger consent recorded).</p>
    <label><input type="checkbox" data-consent="opponent"> I (opponent) accept the Roast Arena rules and consent to being roasted.</label>
    <p><button type="button" class="btn primary" data-roast="accept">Accept</button> <button type="button" class="btn" data-roast="decline">Decline</button></p>${sd(e)}`:`<h3>Step 1 · Challenger sends invite</h3>
      <label><input type="checkbox" data-consent="challenger"> I (challenger) accept the Roast Arena rules and consent to being roasted.</label>
      <p><button type="button" class="btn primary" data-roast="invite">Send TEST invite to ${Ge(t[1])}</button></p>${sd(e)}`}function ad(e,t,s){const a=xt[e].names;return`<div class="card roast-panel" data-roast-panel="${t}" style="flex:1;min-width:140px;text-align:center">
    <div style="aspect-ratio:3/4;margin-bottom:6px;display:flex;align-items:center;justify-content:center;border:2px dashed currentColor;border-radius:12px;opacity:.8">
      <div><strong>TEST MODE</strong><br><span class="muted">Placeholder tile · no camera connected</span></div></div>
    <h4>${Ge(a[t])}</h4>
    <p>Rounds won: <strong>${s.scores[t]}</strong></p>
    <p class="muted">Test gifts: ${s.gifts[t]} (not counted for winner)</p>
    ${["round","vote"].includes(s.phase)?`<button type="button" class="btn" data-roast-gift="${t}">Send TEST gift</button>`:""}
  </div>`}function kx(e,t){const s=t.match,a=xt[e].names,i=s.tieBreaker?"Tie Breaker":`Round ${s.round}`,n=s.phase==="round"?i:s.phase==="vote"?`${i} · Vote: who won?`:s.phase==="rematch"?"Result · Run It Back?":"Match finished",o=s.result==="winner"?`<p data-roast-result="winner"><strong>Winner (audience votes): ${Ge(a[s.winner])}</strong></p>`:s.result==="tie"?'<p data-roast-result="tie"><strong>Result: Tie</strong> (tiebreaker round was also tied)</p>':"",r=s.votersThisRound.includes(t.viewer);return`<p class="chip">TEST MODE · local only · no server, video or real payments</p>
    <div class="card"><strong>On-screen rules (automated, no host):</strong> ${Ia} rounds of ${un}s, then a vote after each round (vote window ${nl}s). One vote per viewer per round. Winner is decided by votes only; gifts are tallied separately. If tied after ${Ia} rounds, one tiebreaker round is played, then it ends as a tie. Contestants cannot vote. A rematch needs every contestant to agree (decision window ${pn}s, rematch rounds are also ${un}s).</div>
    <h3 aria-live="polite">${n} · <span data-roast-clock>${bx(s.seconds)}</span></h3>
    <div class="row" style="display:flex;gap:12px">${ad(e,0,s)}${ad(e,1,s)}</div>
    <p>Round votes so far: ${s.votes[0]} – ${s.votes[1]} · Round winners: ${s.roundWinners.map(c=>c===null?"tie":a[c].split(" ")[0]).join(", ")||"—"}</p>
    <label>Acting as test viewer: <select data-roast-viewer>${mn.map(c=>`<option ${c===t.viewer?"selected":""}>${c}</option>`).join("")}</select></label>
    ${s.phase==="vote"?(({voted:c,eligible:d})=>`<p data-roast-turnout><strong>${c} of ${d} eligible viewers voted</strong> <span class="chip">TEST MODE · test viewer list</span></p>`)(px(s)):""}
    ${s.phase==="vote"?r?'<p class="muted">This viewer already voted this round.</p>':`<p data-roast-vote-screen><strong data-roast-vote-round>${i}</strong> · Tap a name to vote who won:</p><p><button type="button" class="btn primary roast-tap" data-roast-vote="0" aria-label="Vote for ${Ge(a[0])}">${Ge(a[0])}</button> <button type="button" class="btn primary roast-tap" data-roast-vote="1" aria-label="Vote for ${Ge(a[1])}">${Ge(a[1])}</button></p>`:""}
    ${o}
    ${s.phase==="rematch"?`<p><strong>Rematch? Every contestant must agree within ${pn}s.</strong> Viewers do not vote on rematches.</p><ul data-roast-rematch-list>${s.contestants.map(c=>`<li>${Ge(vx(e,s,c))}: ${c in s.rematchAgreement?s.rematchAgreement[c]?"<strong>Yes</strong>":"No":`<button type="button" class="btn roast-tap" data-roast-rematch="yes" data-contestant="${c}">Rematch: Yes</button> <button type="button" class="btn roast-tap" data-roast-rematch="no" data-contestant="${c}">Rematch: No</button>`}</li>`).join("")}</ul>`:""}
    ${s.rematch==="agreed"?'<p data-roast-rematch-status="agreed">All contestants agreed. <button type="button" class="btn primary" data-roast="rematch">Start rematch</button></p>':s.rematch==="declined"?'<p data-roast-rematch-status="declined">Rematch declined by a contestant. Match over.</p>':s.rematch==="expired"?'<p data-roast-rematch-status="expired">Rematch window closed without agreement. Match over.</p>':""}
    <p><button type="button" class="btn" data-roast="report">Report (stub)</button> <button type="button" class="btn" data-roast="skip">Skip to next phase (test control)</button></p>
    ${s.reports.length?`<p class="muted" data-roast-reports>${s.reports.length} report(s) recorded locally only. Not sent to moderators.</p>`:""}`}function hn(e){const t=document.getElementById(xt[e].root),s=hs[e];!t||!s||(t.innerHTML=s.match?kx(e,s):yx(s))}function wx(e,t){const s=t.target.closest("[data-roast],[data-roast-vote],[data-roast-gift],[data-roast-rematch]");if(!s)return;const a=hs[e],i=document.getElementById(xt[e].root),n=r=>{var c;return((c=i.querySelector(`[data-consent="${r}"]`))==null?void 0:c.checked)===!0};a.error="";const o=s.dataset.roast;if(o==="invite"){const r=cx({inviterId:"test-challenger",inviteeId:"test-opponent",consentAccepted:n("challenger")});r.error?a.error="You must accept the rules and consent before inviting.":a.invite=r}else if(o==="accept"){const r=ed(a.invite,{accept:!0,consentAccepted:n("opponent")});r.error?a.error="That member must accept the rules and consent first.":(a.invite=r,r.status==="accepted"&&(a.match=ym(r,{eligibleViewerIds:mn}),td(e)))}else o==="decline"?a.invite=ed(a.invite,{accept:!1}):o==="reset"?(fs(a),hs[e]={viewer:mn[0]}):o==="rematch"?(a.match=fx(a.match,a.invite),td(e)):o==="report"?a.match=gx(a.match,{reporterId:a.viewer,reason:"test report"}):o==="skip"?(a.match=km({...a.match,seconds:1}),a.match.phase==="finished"&&fs(a)):s.dataset.roastVote!==void 0?a.match=ux(a.match,Number(s.dataset.roastVote),a.viewer):s.dataset.roastGift!==void 0?a.match=mx(a.match,Number(s.dataset.roastGift),1):s.dataset.roastRematch!==void 0&&(a.match=hx(a.match,s.dataset.roastRematch==="yes",s.dataset.contestant),a.match.phase==="finished"&&fs(a));hn(e)}function Sx(){for(const e of Object.keys(xt)){fs(hs[e]);const t=document.getElementById(xt[e].root);t&&(hs[e]={viewer:mn[0]},t.addEventListener("click",s=>wx(e,s)),t.addEventListener("change",s=>{s.target.matches("[data-roast-viewer]")&&(hs[e].viewer=s.target.value,hn(e))}),hn(e))}}function $x(){return L("PIKK Roast Arena",`
    <div class="card">
      <span class="chip">Comedy & Roast Battles · Coming Soon</span>
      <h2>PIKK Roast Arena</h2>
      <p>Step into live roast battles, trade jokes, and watch comedians go head-to-head. Join the audience, vote for your favorite, or request your turn on the mic.</p>
      <p class="muted">Live battles, voting, gifts and matchmaking are in development. No active battle or vote is represented on this page.</p>
      <a class="btn primary" href="#/live?tab=categories">Explore Live Categories</a>
    </div>
    <div class="card">
      <h3>1 vs. 1 · TEST MODE preview</h3>
      <p class="muted">Try the 1v1 flow locally: invite, consent from both sides, timed rounds, one vote per test viewer per round. Test-mode data only; nothing is shared or sent to a server.</p>
      <div id="roast-1v1"></div>
    </div>
    <div class="card">
      <h3>Battle formats</h3>
      <div class="row wrap"><span class="chip">1 vs. 1</span><span class="chip">Open Mic</span><span class="chip">Tournament</span></div>
      <p class="muted">Automated format: split-screen contestants, on-screen rules, automatic round countdown, timed voting buttons for viewers, gifts and requests to battle. No host is required.</p>
    </div>
    <div class="card">
      <h3>How an automated round works</h3>
      <ol>
        <li>Both contestants opt in and see the rules before the round begins.</li>
        <li>The system starts a visible countdown and displays the current round and time remaining to everyone.</li>
        <li>When the round ends, both microphones pause and viewers see <strong>Vote: Contestant A</strong> or <strong>Vote: Contestant B</strong> buttons.</li>
        <li>Each eligible viewer gets one vote per round within the timed voting window; the system locks voting when time expires.</li>
        <li>Results display the round winner, cumulative score and a separate gifts leaderboard. The <strong>audience voting window is the only break</strong> (${nl} seconds, owner-approved) between rounds. The next round starts immediately after voting closes. If the final match vote is tied, an automatic <strong>tiebreaker final round</strong> begins after voting closes. At the end of a decided match, each contestant has ${pn} seconds to choose <strong>Rematch: Yes</strong> or <strong>Rematch: No</strong>; a rematch proceeds only if both contestants agree. Viewers do not vote on rematches.</li>
      </ol>
      <p class="muted">Voting windows, tiebreakers, rematch agreement with no additional inter-round break are planned behavior, not yet a working real-time match.</p>
    </div>
    <div class="card">
      <h3>Discovery</h3>
      <p class="muted">Upcoming Battles · Live Now · Top Roasters · Funniest Clips</p>
      <p>Comedy winner (audience votes) and most-supported performer (gifts) will be displayed as <strong>separate results</strong>. Gifts cannot change the audience vote winner.</p>
    </div>
    <div class="card">
      <h3>Consent & safety</h3>
      <p>Everyone competing must explicitly opt in to being roasted. Automated safety controls must enforce the rules, provide mute and removal actions, and let participants and viewers report threats, hate speech, harassment or sharing private information. Escalation to human review remains available for serious reports.</p>
      <p class="muted">18+ eligibility, reporting, moderation and consent controls must be implemented and tested before live competition launches.</p>
    </div>
  `,{lead:"Live comedy competitions · audience votes and gifts tracked separately"})}const Sa={instagram:"Instagram",tiktok:"TikTok",facebook:"Facebook",youtube:"YouTube",x:"X",snapchat:"Snapchat",other:"Other"};function Ex(e){return((e==null?void 0:e.path)||"")==="/refer"?"refer":"share"}function de(e){H(e==="refer"?"#/refer":"#/share")}function nt(){const{user:e}=D();if(e)return e;const t=Va("DemoCreator");return g("Signed in as DemoCreator · local demo"),t||D().user}function xx(e){const t=Number(e)-Date.now();if(t<=0)return"24h window ended (demo)";const s=Math.floor(t/36e5),a=Math.floor(t%36e5/6e4);return`${s}h ${a}m left`}function Cx(e){return`<div class="admin-type-tabs rewards-tabs" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:14px" role="tablist">
    <a class="admin-type-tab ${e==="share"?"on":""}" href="#/share" role="tab" aria-selected="${e==="share"}">Share &amp; Earn</a>
    <a class="admin-type-tab ${e==="refer"?"on":""}" href="#/refer" role="tab" aria-selected="${e==="refer"}">Refer &amp; Earn</a>
  </div>`}function Ax(){const{user:e}=D(),t=ne(),s=t.platformsLinked||[],a=t.challenge,i=t.submissions||[],n=t.rewardsClaimed||[],o=Qd(),r=Xd(),c=Wf(),d=s.length>0?`<ul class="list-plain">${s.map(y=>`<li>
          <span><strong>${l(Sa[y.platform]||y.platform)}</strong>
            ${y.handle?`<br/><span class="muted" style="font-size:12px">@${l(String(y.handle).replace(/^@+/,""))}</span>`:""}
            ${y.url?`<br/><span class="muted" style="font-size:11px">${l(y.url)}</span>`:""}
          </span>
          <button class="btn ghost" type="button" data-unlink="${l(y.id)}">Remove</button>
        </li>`).join("")}</ul>`:'<p class="muted" style="margin:0;font-size:13px">No platforms linked yet — optional. Never asked for social passwords.</p>',u=xl().filter(y=>!s.some(k=>k.platform===y)).map(y=>`<option value="${y}">${l(Sa[y]||y)}</option>`).join("");let m="";if(!a)m=`<div class="card">
      <h3>24-hour social challenge</h3>
      <p class="muted" style="margin:0 0 10px;font-size:13px">Optional promo · separate from paid Clippers. Post official DBS ad + tracked link · keep live 24h · manual/demo verification (not guaranteed auto-check).</p>
      <button class="btn primary" id="shStart" >Start challenge · TEST MODE</button>
    </div>`;else{const y=a.status==="active",k=Date.now()>=Number(a.endsAt);m=`<div class="card">
      <div class="row wrap" style="gap:8px;margin-bottom:8px">
        <span class="chip">${y?k?"Window ended · demo":"Active":"Ended"}</span>
        <span class="chip">TEST MODE</span>
        <span class="chip">${l(xx(a.endsAt))}</span>
        ${a.simulatedElapsed?'<span class="chip">Simulated 24h elapsed</span>':""}
      </div>
      <h3>${l(a.adTitle)}</h3>
      <p style="margin:8px 0;font-size:14px;white-space:pre-wrap">${l(a.caption)}</p>
      <div class="field"><label>Tracked link</label>
        <input id="shTracked" readonly value="${l(a.trackedLink)}" />
      </div>
      <p class="chip" style="margin:8px 0">#ad · Paid partnership · incentivized promotion disclosure required</p>
      <div class="row wrap" style="gap:8px;margin-top:10px">
        <button class="btn" type="button" id="shCopyLink">Copy tracked link</button>
        <button class="btn" type="button" id="shCopyCaption">Copy caption</button>
        ${y?`<button class="btn ghost" type="button" id="shSim24">Simulate 24h elapsed</button>
               <button class="btn ghost" type="button" id="shEnd">End challenge</button>`:""}
      </div>
      <p class="muted" style="margin:10px 0 0;font-size:12px">Honest scope: stories/API may not prove continuous 24h visibility — admin/demo verify only.</p>
    </div>`}const p=xl().map(y=>`<option value="${y}">${l(Sa[y]||y)}</option>`).join(""),f=i.length>0?`<ul class="list-plain">${i.map(y=>`<li style="align-items:flex-start">
          <span style="flex:1;min-width:0">
            <strong>${l(Sa[y.platform]||y.platform)}</strong>
            <span class="chip">${l(y.status)}</span>
            <br/><a href="${l(y.postUrl)}" target="_blank" rel="noopener" style="font-size:13px;word-break:break-all">${l(y.postUrl)}</a>
            <br/><span class="muted" style="font-size:11px">${z(y.submittedAt)} · ${l(y.note||"")}</span>
          </span>
          ${y.status==="pending"?`<span class="row wrap" style="gap:4px">
                  <button class="btn" type="button" data-verify="${l(y.id)}">Verify · demo</button>
                  <button class="btn ghost" type="button" data-reject="${l(y.id)}">Reject</button>
                </span>`:""}
        </li>`).join("")}</ul>`:'<p class="muted" style="margin:0;font-size:13px">No post URLs submitted yet.</p>',v=c.map(y=>{const k=n.some(E=>E.tierId===y.id),S=r.some(E=>E.id===y.id);return`<tr style="border-top:1px solid rgba(255,255,255,.06)">
        <td style="padding:8px 4px"><strong>${l(y.label)}</strong><br/><span class="muted" style="font-size:11px">≥${y.minVerified} verified platform${y.minVerified===1?"":"s"}${y.requireAllLinked?" · all linked (≥3)":""}</span></td>
        <td style="padding:8px 4px">${k?'<span class="chip">Claimed</span>':S?`<button class="btn primary" type="button" data-claim-share="${l(y.id)}">Claim</button>`:`<span class="muted" style="font-size:12px">Locked (${o}/${y.minVerified})</span>`}</td>
      </tr>`}).join(""),b=n.length>0?`<ul class="list-plain">${n.map(y=>`<li>
          <span>${l(y.label)}<br/><span class="muted" style="font-size:11px">${z(y.at)} · TEST MODE</span></span>
          <span class="chip">${l(y.kind)}</span>
        </li>`).join("")}</ul>`:'<p class="muted" style="margin:0;font-size:13px">No rewards claimed yet.</p>';return`
    <div class="card">
      <p class="muted" style="margin:0;font-size:13px">
        Optional 24h social promo for registered users. Link platforms by <strong>name + handle/URL only</strong> — never passwords.
        Verification is <strong>manual/demo</strong> (not guaranteed auto-check of continuous 24h visibility).
      </p>
      <div class="row wrap" style="margin-top:10px;gap:8px">
        <span class="chip">Verified platforms: ${o}</span>
        <span class="chip">Linked: ${s.length}</span>
        ${e?`<span class="chip">@${l(e.username)}</span>`:'<button class="btn primary" type="button" id="rwSignIn">Sign in · demo</button>'}
        <button class="btn ghost" type="button" id="shReset">Reset Share demo</button>
      </div>
    </div>

    <div class="card">
      <h3>Linked social platforms</h3>
      ${d}
      <form id="shLinkForm" style="display:grid;gap:10px;max-width:520px;margin-top:12px">
        <div class="grid-2">
          <div class="field"><label>Platform</label>
            <select name="platform" id="shPlat" ${u?"":"disabled"}>
              ${u||'<option value="">All linked</option>'}
            </select>
          </div>
          <div class="field"><label>Handle (no password)</label><input name="handle" id="shHandle" maxlength="64" placeholder="you (no @ needed)" /></div>
        </div>
        <div class="field"><label>Profile URL (optional)</label><input name="url" id="shUrl" maxlength="240" placeholder="https://…" /></div>
        <button class="btn" type="submit" ${u?"":"disabled"}>Link platform</button>
        <p class="muted" style="margin:0;font-size:12px">Skip anytime — do not create fake accounts for rewards.</p>
      </form>
    </div>

    ${m}

    ${a?`<div class="card">
      <h3>Submit post URLs</h3>
      <p class="muted" style="margin:0 0 10px;font-size:13px">Paste the public post link for each platform. Admin Verify/Reject below (demo).</p>
      <form id="shSubmitForm" class="row wrap" style="gap:8px;align-items:flex-end">
        <div class="field" style="margin:0;min-width:140px"><label>Platform</label><select id="shSubPlat">${p}</select></div>
        <div class="field" style="margin:0;flex:1;min-width:180px"><label>Post URL</label><input id="shSubUrl" type="url" placeholder="https://…" required /></div>
        <button class="btn primary" type="submit">Submit</button>
      </form>
      <div style="margin-top:12px">${f}</div>
    </div>`:""}

    <div class="card">
      <h3>Rewards</h3>
      <p class="muted" style="margin:0 0 8px;font-size:13px">1 → badge · 2 → decoration · 3 → 7d PIKK+ · all linked (≥3) → 30d PIKK+. No auto paid billing.</p>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13px">
          <tbody>${v}</tbody>
        </table>
      </div>
      <h4 style="margin:16px 0 8px;font-size:14px">Claim history</h4>
      ${b}
    </div>
  `}function Tx(){const{user:e}=D(),t=ea(),s=Zd(),a=t.invitees||[],i=eu(),n=tu(),o=ag(),r=t.milestonesClaimed||[],c=Jt(),d=o.find(v=>i<v.n),u=d?`${i} / ${d.n} verified active → ${d.label}`:i>=100?"All milestones unlocked":`${i} verified active`,m=a.length>0?`<ul class="list-plain">${a.map(v=>{const b=(v.activeDays||[]).length;return`<li style="align-items:flex-start">
            <span style="flex:1;min-width:0">
              <strong>${l(v.username)}</strong>
              <span class="chip">${l(v.status)}</span>
              ${v.flaggedFraud?'<span class="chip">Fraud flag</span>':""}
              ${v.welcomeClaimed?'<span class="chip">Welcome claimed</span>':""}
              <br/><span class="muted" style="font-size:12px">Active days: ${b}/3 · ${l((v.activeDays||[]).join(", ")||"none")} · signed ${z(v.signedUpAt)}</span>
            </span>
            <span class="row wrap" style="gap:4px;justify-content:flex-end">
              ${!v.welcomeClaimed&&!v.flaggedFraud?`<button class="btn ghost" type="button" data-welcome="${l(v.id)}">Welcome perk</button>`:""}
              ${!v.flaggedFraud&&v.status!=="active"?`<button class="btn" type="button" data-activeday="${l(v.id)}">Mark active day</button>`:""}
              ${v.flaggedFraud?`<button class="btn ghost" type="button" data-unfraud="${l(v.id)}">Clear fraud</button>`:`<button class="btn ghost" type="button" data-fraud="${l(v.id)}">Flag fraud</button>`}
            </span>
          </li>`}).join("")}</ul>`:'<p class="muted" style="margin:0;font-size:13px">No invitees yet — simulate a signup or load demo referrals.</p>',p=o.map(v=>{const b=r.some(k=>k.milestoneId===v.id),y=n.some(k=>k.id===v.id);return`<tr style="border-top:1px solid rgba(255,255,255,.06)">
        <td style="padding:8px 4px"><strong>${v.n}</strong> verified active</td>
        <td style="padding:8px 4px">${l(v.label)}</td>
        <td style="padding:8px 4px">${b?'<span class="chip">Claimed</span>':y?`<button class="btn primary" type="button" data-claim-ref="${l(v.id)}">Claim</button>`:`<span class="muted" style="font-size:12px">${i}/${v.n}</span>`}</td>
      </tr>`}).join(""),f=r.length>0?`<ul class="list-plain">${r.map(v=>`<li>
          <span>${l(v.label)}<br/><span class="muted" style="font-size:11px">${z(v.at)} · not Clippers pay</span></span>
          <span class="chip">${v.n}</span>
        </li>`).join("")}</ul>`:'<p class="muted" style="margin:0;font-size:13px">No milestone claims yet.</p>';return`
    <div class="card">
      <p class="muted" style="margin:0;font-size:13px">
        Personal referral link. Invitee welcome perks; inviter milestones only after <strong>verified active</strong>
        (meaningful participation on <strong>3 distinct days in the first 7 days</strong>). Distinct from Clippers commissions. No purchase required · no auto billing.
      </p>
      <div class="row wrap" style="margin-top:10px;gap:8px">
        <span class="chip">Verified active: ${i}</span>
        ${c?`<span class="chip">Membership: ${l(c)}</span>`:'<span class="chip">Membership: none</span>'}
        ${e?`<span class="chip">@${l(e.username)}</span>`:'<button class="btn primary" type="button" id="rwSignIn">Sign in · demo</button>'}
      </div>
    </div>

    <div class="card">
      <h3>Your referral link</h3>
      <div class="field"><label>Code</label><input readonly value="${l(t.code)}" /></div>
      <div class="field"><label>Link</label><input id="refLink" readonly value="${l(s)}" /></div>
      <div class="row wrap" style="gap:8px">
        <button class="btn primary" type="button" id="refCopy">Copy link</button>
        <button class="btn" type="button" id="refSeed">Load demo invitees</button>
        <button class="btn ghost" type="button" id="refReset">Reset Refer demo</button>
      </div>
      <p class="muted" style="margin:10px 0 0;font-size:12px">Progress: ${l(u)}</p>
    </div>

    <div class="card">
      <h3>Simulate invitee</h3>
      <p class="muted" style="margin:0 0 10px;font-size:13px">Demo controls · fraud-resistant toggles (self-referral blocked · flag bots).</p>
      <form id="refInviteForm" class="row wrap" style="gap:8px;align-items:flex-end">
        <div class="field" style="margin:0;flex:1;min-width:160px"><label>Invitee username</label><input id="refInviteName" maxlength="24" placeholder="NewFriend" /></div>
        <button class="btn primary" type="submit">Simulate signup</button>
      </form>
      <div style="margin-top:12px">${m}</div>
    </div>

    <div class="card">
      <h3>Inviter milestones</h3>
      <p class="muted" style="margin:0 0 8px;font-size:13px">1 / 3 / 5 / 10 / 25 / 50 / 100 verified active referrals. Memberships are TEST MODE chips — not real billing.</p>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13px">
          <thead><tr class="muted" style="text-align:left">
            <th style="padding:6px 4px">At</th>
            <th style="padding:6px 4px">Reward</th>
            <th style="padding:6px 4px"></th>
          </tr></thead>
          <tbody>${p}</tbody>
        </table>
      </div>
      <h4 style="margin:16px 0 8px;font-size:14px">Claim history</h4>
      ${f}
    </div>

    <div class="card">
      <h3>Invitee welcome path</h3>
      <ul class="list-plain">
        <li><span>Welcome badge / decoration</span><span class="chip">on signup perk</span></li>
        <li><span>3 days PIKK+</span><span class="chip">after 3 active days</span></li>
        <li><span>Extra 7 days PIKK+</span><span class="chip">7-day first-week streak</span></li>
      </ul>
      <p class="muted" style="margin:8px 0 0;font-size:12px">Invitee membership grants are illustrative chips in this demo; use Welcome perk + active days on each invitee card.</p>
    </div>
  `}function Px(e){return wm(e||{path:"/share"})}function Ix(e){return wm(e||{path:"/refer"})}function wm(e){const t=Ex(e),s=`
    ${Cx(t)}
    ${t==="refer"?Tx():Ax()}
  `;return L("DBS Rewards",s,{lead:t==="refer"?"Refer & Earn · verified active friends · TEST MODE (§33).":"Share & Earn · 24h social promo · TEST MODE (§32)."})}function Mx(e){Sm(e,"share")}function Lx(e){Sm(e,"refer")}function Sm(e,t){var a,i,n,o,r,c,d,u,m,p,f,v,b;const s=t||(location.hash.includes("/refer")?"refer":"share");(a=e.querySelector("#rwSignIn"))==null||a.addEventListener("click",()=>{nt(),de(s)}),(i=e.querySelector("#shLinkForm"))==null||i.addEventListener("submit",y=>{var C,I,A;y.preventDefault(),nt();const k=(C=e.querySelector("#shPlat"))==null?void 0:C.value,S=((I=e.querySelector("#shHandle"))==null?void 0:I.value)||"",E=((A=e.querySelector("#shUrl"))==null?void 0:A.value)||"",w=Yf({platform:k,handle:S,url:E});if(w.error==="signin")return g("Sign in required");if(w.error==="already_linked")return g("Already linked");if(w.error==="required")return g("Handle or URL required");if(w.error)return g("Could not link");g(`Linked ${Sa[k]||k}`),de("share")}),e.querySelectorAll("[data-unlink]").forEach(y=>{y.addEventListener("click",()=>{Jf(y.getAttribute("data-unlink")),g("Platform removed"),de("share")})}),(n=e.querySelector("#shStart"))==null||n.addEventListener("click",()=>{nt();const y=Qf();if(y.error==="signin")return g("Sign in required");if(y.error==="already_active")return g("Challenge already active");if(y.error)return g("Could not start");g("Challenge started · 24h window"),de("share")}),(o=e.querySelector("#shCopyLink"))==null||o.addEventListener("click",async()=>{var k;const y=((k=e.querySelector("#shTracked"))==null?void 0:k.value)||"";try{await navigator.clipboard.writeText(y),g("Tracked link copied")}catch{g("Copy manually")}}),(r=e.querySelector("#shCopyCaption"))==null||r.addEventListener("click",async()=>{var S;const k=((S=ne().challenge)==null?void 0:S.caption)||"";try{await navigator.clipboard.writeText(k),g("Caption copied")}catch{g("Copy manually")}}),(c=e.querySelector("#shSim24"))==null||c.addEventListener("click",()=>{if(Xf().error)return g("No active challenge");g("Simulated 24h elapsed"),de("share")}),(d=e.querySelector("#shEnd"))==null||d.addEventListener("click",()=>{Zf(),g("Challenge ended"),de("share")}),(u=e.querySelector("#shSubmitForm"))==null||u.addEventListener("submit",y=>{var w,C;y.preventDefault(),nt();const k=(w=e.querySelector("#shSubPlat"))==null?void 0:w.value,S=((C=e.querySelector("#shSubUrl"))==null?void 0:C.value)||"",E=eg({platform:k,postUrl:S});if(E.error==="required")return g("Post URL required");if(E.error==="duplicate")return g("Already submitted for this platform");if(E.error==="no_challenge")return g("Start a challenge first");if(E.error)return g("Submit failed");g("Submitted · pending demo verification"),de("share")}),e.querySelectorAll("[data-verify]").forEach(y=>{y.addEventListener("click",()=>{Cl(y.getAttribute("data-verify"),"verified"),g("Verified · demo (manual)"),de("share")})}),e.querySelectorAll("[data-reject]").forEach(y=>{y.addEventListener("click",()=>{Cl(y.getAttribute("data-reject"),"rejected"),g("Rejected"),de("share")})}),e.querySelectorAll("[data-claim-share]").forEach(y=>{y.addEventListener("click",()=>{nt();const k=tg(y.getAttribute("data-claim-share"));if(k.error==="not_claimable")return g("Not claimable yet");if(k.error)return g("Claim failed");g(`Claimed · ${k.claim.label}`),de("share")})}),(m=e.querySelector("#shReset"))==null||m.addEventListener("click",()=>{sg(),g("Share demo reset"),de("share")}),(p=e.querySelector("#refCopy"))==null||p.addEventListener("click",async()=>{var k;nt(),ea();const y=((k=e.querySelector("#refLink"))==null?void 0:k.value)||Zd();try{await navigator.clipboard.writeText(y),g("Referral link copied")}catch{g("Copy manually")}}),(f=e.querySelector("#refInviteForm"))==null||f.addEventListener("submit",y=>{var E;y.preventDefault(),nt();const k=((E=e.querySelector("#refInviteName"))==null?void 0:E.value)||"",S=ig({username:k});if(S.error==="self_referral")return g("Self-referral blocked");if(S.error==="signin")return g("Sign in required");if(S.error)return g("Could not add invitee");g(`Invitee ${S.invitee.username} signed up`),de("refer")}),e.querySelectorAll("[data-welcome]").forEach(y=>{y.addEventListener("click",()=>{const k=ng(y.getAttribute("data-welcome"));if(k.error==="fraud")return g("Flagged fraud");if(k.error)return g("Welcome claim failed");g(k.perk||"Welcome perk claimed"),de("refer")})}),e.querySelectorAll("[data-activeday]").forEach(y=>{y.addEventListener("click",()=>{const k=rg(y.getAttribute("data-activeday"));if(k.error==="fraud")return g("Flagged fraud");if(k.error==="outside_window")return g("Outside first-7-day window");if(k.error==="window_full")return g("All 7 demo days already marked");if(k.error)return g("Could not mark day");const S=(k.invitee.activeDays||[]).length;g(S>=3?`${k.invitee.username} → verified active (${S} days)`:`Active day ${S}/3 for ${k.invitee.username}`),de("refer")})}),e.querySelectorAll("[data-fraud]").forEach(y=>{y.addEventListener("click",()=>{Al(y.getAttribute("data-fraud"),!0),g("Flagged as fraud · demo"),de("refer")})}),e.querySelectorAll("[data-unfraud]").forEach(y=>{y.addEventListener("click",()=>{Al(y.getAttribute("data-unfraud"),!1),g("Fraud flag cleared"),de("refer")})}),e.querySelectorAll("[data-claim-ref]").forEach(y=>{y.addEventListener("click",()=>{nt();const k=og(y.getAttribute("data-claim-ref"));if(k.error==="not_claimable")return g("Not claimable yet");if(k.error)return g("Claim failed");g(`Milestone claimed · ${k.claim.label}`),de("refer")})}),(v=e.querySelector("#refSeed"))==null||v.addEventListener("click",()=>{nt();const y=cg({force:!0});if(y.error==="signin")return g("Sign in required");g(`Loaded ${y.seeded||0} demo invitees`),de("refer")}),(b=e.querySelector("#refReset"))==null||b.addEventListener("click",()=>{nt(),lg(),g("Refer demo reset"),de("refer")})}function _x(e){return{badge:`Phase ${e} shell`}}function id(e){return`
    <article class="card pikk-video-tile">
      <div class="hero-video" style="margin:0 0 10px">
        <iframe src="${l($t(e.embed))}" title="${l(e.title)}" allowfullscreen loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
      </div>
      <span class="chip">${l(e.category||"Music Videos")}</span>
      <h3 style="margin:8px 0 4px">${l(e.title)}</h3>
      <p class="muted" style="margin:0 0 8px">${l(e.artist||"DatBoiSkeet")}</p>
      <div class="row wrap">
        <a class="btn" href="${l(e.youtube)}" target="_blank" rel="noopener">Open on YouTube</a>
        ${tt(e.artist||"DatBoiSkeet","video",e.id)}
        <button class="btn ghost video-share" data-url="${l(e.youtube)}" data-title="${l(e.title)}">Share link</button>
      </div>
    </article>`}function Dx(){var c;const e=["Music Videos","Mixes","Interviews"],t={};ge.forEach(d=>{const u=d.category||"Music Videos";(t[u]||(t[u]=[])).push(d)});const s=e.filter(d=>{var u;return(u=t[d])==null?void 0:u.length}).map(d=>{const u=t[d].map(id).join("");return`<section class="pikk-video-section" data-video-category="${l(d)}"><h3>${l(d)}</h3><div class="pikk-video-grid">${u}</div></section>`}).join(""),a=Object.keys(t).filter(d=>!e.includes(d)).map(d=>`<section class="pikk-video-section" data-video-category="${l(d)}"><h3>${l(d)}</h3><div class="pikk-video-grid">${t[d].map(id).join("")}</div></section>`).join(""),i=ps({publishedOnly:!0,types:["video"]}),n=i.map(d=>{const u=d.youtube||"",m=d.embed||"";if(m||u){const p=m||"";return`<article class="card catalog-admin-video" data-admin-video-category="${l(d.videoCategory||"Admin")}" data-id="${l(d.id)}">
          ${p?`<div class="hero-video" style="margin:0 0 10px"><iframe src="${l($t(p))}" title="${l(d.title)}" allowfullscreen loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe></div>`:""}
          <span class="chip">Admin</span>
          <h3 style="margin:8px 0 4px">${l(d.title)}</h3>
          <p class="muted">${l(d.artist)}</p>${tt(d.artist,"video",d.id)}
          ${u?`<a class="btn" href="${l(u)}" target="_blank" rel="noopener">Open on YouTube</a>`:""}
        </article>`}return`<article class="card catalog-admin-video" data-admin-video-category="${l(d.videoCategory||"Admin")}" data-id="${l(d.id)}">
        <span class="chip">Admin · uploaded</span>
        <h3 style="margin:8px 0 4px">${l(d.title)}</h3>
        <p class="muted">${l(d.artist)}</p>${tt(d.artist,"video",d.id)}
        ${d.coverRef?`<img data-idb-src="${l(d.coverRef.startsWith("idb:")?d.coverRef:"")}" src="${l(d.coverRef.startsWith("idb:")?"":d.coverRef)}" alt="" class="catalog-cover" style="width:100%;max-height:220px;object-fit:cover;border-radius:12px;margin:8px 0" />`:""}
        ${d.mediaRef?`<video class="catalog-video" data-idb-src="${l(d.mediaRef.startsWith("idb:")?d.mediaRef:"")}" src="${l(d.mediaRef.startsWith("idb:")?"":d.mediaRef)}" controls playsinline webkit-playsinline preload="metadata" style="width:100%;border-radius:12px;background:#000"></video>`:'<p class="muted">No media file</p>'}
      </article>`}).join(""),o={};Bm.forEach(d=>{var u;(o[u=d.category]||(o[u]=[])).push(d)});const r=Object.entries(o).map(([d,u])=>`
      <div class="card pikk-video-coming-card" data-video-coming-category="${l(d)}">
        <h3>${l(d)}</h3>
        <p class="muted" style="margin:0 0 8px">No verified URLs in repo yet — titles from plan §9 only. No invented view counts.</p>
        <ul class="list-plain">${u.map(m=>`<li><span>${l(m.title)}</span><span class="chip">Coming Soon</span></li>`).join("")}</ul>
      </div>`).join("");return L("Videos & Interviews",`${mb()}
    <section class="pikk-video-hero card">
      <div class="pikk-video-hero-copy">
        <p class="kicker">PIKK VIDEOS · OFFICIAL RELEASES</p>
        <h2>Watch. Discover. Repeat.</h2>
        <p class="muted">Verified DatBoiSkeet music videos, mixes and interviews. Original YouTube playback, with no invented view counts.</p>
        <a class="btn primary" href="#/explore">Explore creators</a>
      </div>
      ${(c=ge[0])!=null&&c.youtube?`<a class="pikk-video-hero-preview" href="${l(ge[0].youtube)}" target="_blank" rel="noopener" aria-label="Watch ${l(ge[0].title)}">
        <img src="https://i.ytimg.com/vi/${l(new URL(ge[0].youtube).searchParams.get("v")||"")}/hqdefault.jpg" alt="" loading="eager" decoding="async" />
        <span class="pikk-video-hero-label">▶ ${l(ge[0].title)}</span>
      </a>`:""}
    </section>
    ${Rn("videos")}
    <nav class="pikk-video-filters" aria-label="Video categories">
      <button type="button" class="on" data-videos-filter="All" aria-pressed="true">All</button>
      <button type="button" data-videos-filter="Music Videos" aria-pressed="false">Music Videos</button>
      <button type="button" data-videos-filter="Mixes" aria-pressed="false">Mixes</button>
      <button type="button" data-videos-filter="Interviews" aria-pressed="false">Interviews</button>
      ${eo.map(d=>`<button type="button" data-videos-filter="${l(d)}" aria-pressed="false">${l(d)}</button>`).join("")}
      ${i.length?'<button type="button" data-videos-filter="Admin" aria-pressed="false">Admin</button>':""}
    </nav>
    <p class="card pikk-video-source-info pikk-video-filter-status muted" role="status" aria-live="polite" data-video-filter-status>Showing all video categories and upcoming titles. Additional categories will show authorized uploads when available.</p>
    <div class="card pikk-video-source-info"><p class="muted" style="margin:0">Official DatBoiSkeet music videos, mixes, and interviews — YouTube embeds from the original source. No rehosted files.</p>
      <div class="row wrap" style="margin-top:8px;gap:8px">
        <a class="btn" href="https://www.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA" target="_blank" rel="noopener">Official YouTube channel</a>
        <a class="btn ghost" href="https://www.youtube.com/@DatBoiSkeet1" target="_blank" rel="noopener">@DatBoiSkeet1</a>
        <a class="btn ghost" href="https://www.youtube.com/playlist?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t" target="_blank" rel="noopener">Music Videos playlist</a>
      </div>
    </div>
    ${s}${a}
    ${n?`<section class="pikk-video-section" data-video-category="Admin"><h3>From Admin</h3><div class="pikk-video-grid">${n}</div></section>`:""}
    <section class="pikk-video-section pikk-video-coming-list" aria-label="Upcoming videos">
      <h3>Upcoming on PIKK</h3>
      ${r}
    </section>`,{lead:"Official MVs · Mixes · Interviews · admin uploads."})}function Ox(e){var o;Kn(e);const t=[...e.querySelectorAll("[data-videos-filter]")],s=[...e.querySelectorAll(".pikk-video-section[data-video-category]")],a=[...e.querySelectorAll("[data-video-coming-category]")],i=e.querySelector(".pikk-video-coming-list"),n=e.querySelector("[data-video-filter-status]");t.forEach(r=>r.addEventListener("click",()=>{const c=r.dataset.videosFilter||"All";t.forEach(u=>{const m=u===r;u.classList.toggle("on",m),u.setAttribute("aria-pressed",m?"true":"false")}),s.forEach(u=>{const m=[...u.querySelectorAll("[data-admin-video-category]")];m.forEach(f=>f.hidden=c!=="All"&&c!=="Admin"&&f.dataset.adminVideoCategory!==c);const p=c==="All"||u.dataset.videoCategory===c||m.some(f=>!f.hidden);u.hidden=!p}),a.forEach(u=>{u.hidden=c!=="All"&&u.dataset.videoComingCategory!==c});const d=a.some(u=>!u.hidden);if(i&&(i.hidden=!d),n){const u=s.some(m=>!m.hidden);n.textContent=c==="All"?"Showing all video categories and upcoming titles. Additional categories will show authorized uploads when available.":u?`Showing ${c}${d?" and upcoming titles":""}.`:d?`No published ${c} videos yet. Upcoming titles are listed below.`:`No published ${c} videos yet.`}})),(o=e.querySelector(".pikk-video-filters"))==null||o.addEventListener("keydown",r=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(r.key))return;const c=t.indexOf(r.target);if(c<0||!t.length)return;r.preventDefault();const d=r.key==="Home"?0:r.key==="End"?t.length-1:(c+(r.key==="ArrowRight"?1:-1)+t.length)%t.length;t[d].focus(),t[d].click()}),On(e),e.querySelectorAll("video.catalog-video").forEach(r=>{r.addEventListener("play",()=>Us()),r.addEventListener("pause",()=>Et()),r.addEventListener("ended",()=>Et())}),e.querySelectorAll(".video-share").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.url||"";try{await navigator.clipboard.writeText(c),g("Link copied")}catch{g(c||"Copy failed")}})}),e.querySelectorAll("[data-idb-src]").forEach(async r=>{const c=(r.getAttribute("data-idb-src")||"").trim();if(c)try{const d=await Nn(c);if(!d){r.tagName==="VIDEO"&&r.insertAdjacentHTML("afterend",'<p class="muted" style="font-size:12px">Media blob missing — re-upload from Admin.</p>');return}if((r.tagName==="IMG"||r.tagName==="VIDEO"||r.tagName==="AUDIO")&&(r.setAttribute("src",d),r.src=d,r.tagName==="VIDEO"||r.tagName==="AUDIO")){r.setAttribute("playsinline",""),r.setAttribute("webkit-playsinline",""),r.controls=!0;try{r.load()}catch{}}}catch(d){console.warn("idb media hydrate failed",c,d)}})}function qx(){const e=Js(),t=e?`<p class="pikk-member-status" data-member-status data-server-membership="text" role="status">${l(Wu(Ln())||"")}</p>`:`<p class="pikk-member-status" data-member-status role="status">${l(Mo(Su()))}</p>`,s=so.map(n=>`<li class="pikk-tier" data-tier="${l(n.id)}"><span><strong>${l(n.name)}</strong><br/><small class="muted">${l(n.blurb||"")}</small></span><strong>$${n.price}/mo</strong><button type="button" class="btn primary pikk-join" data-join="${l(n.id)}"${e?' disabled aria-disabled="true" title="Membership checkout is not available yet"':""}>${n.id==="inner"?"Join":"Subscribe"}</button></li>`).join(""),a=D().creatorSellApps||[],i=a.length?`<ul class="list-plain" style="margin-top:10px">${a.slice(0,8).map(n=>`<li><span>${l(n.name)} · ${l(n.contact)} · ${l(n.sells)}</span><span class="chip">${l(n.status||"pending")}</span></li>`).join("")}</ul>`:'<p class="muted" style="margin:8px 0 0;font-size:12px">No applications on this device yet.</p>';return L("Pricing",`<div class="card">
      <p class="kicker">Creators &amp; producers</p>
      <h2 style="margin:0 0 8px">Upload &amp; sell your music on PIKK</h2>
      <p>Artists and producers can upload tracks and sell them directly on the PIKK Network. Our demo platform cut is <strong>lower than typical stores</strong> — creators keep <strong>much more</strong> of each sale.</p>
      <p class="muted" style="margin:8px 0 0">TEST MODE only — no real charges, no live contracts. Numbers below are illustrative DEMO rates for the SPA.</p>
      <p class="chip" style="margin-top:10px">TEST MODE · no charges</p>
    </div>

    <div class="card" id="creator-sell-fees">
      <p class="kicker">Fair cut · DEMO</p>
      <h3 style="margin:0 0 8px">Who keeps what</h3>
      <p class="muted" style="margin:0 0 10px">Illustrative comparison — not a live contract. Labelled DEMO for Checker &amp; Design. Fee numbers live here — not on Home.</p>
      <ul class="list-plain">
        <li><span>Typical digital store<br/><span class="muted" style="font-size:12px">Platform cut ~30%</span></span><strong>Creator ~70%</strong></li>
        <li><span>Major streaming / storefront<br/><span class="muted" style="font-size:12px">Effective cut ~30–50%+</span></span><strong>Creator ~50–70%</strong></li>
        <li><span><strong>PIKK music / videos / beats (demo)</strong><br/><span class="muted" style="font-size:12px">Platform cut <strong>10%</strong></span></span><strong style="color:var(--acc)">Creator 90%</strong></li>
      </ul>
      <p class="chip chip-partial" style="margin-top:10px">DEMO rates · illustrative only</p>
    </div>

    <div class="card">
      <p class="kicker">Creator merch</p>
      <h3 style="margin:0 0 8px">Your storefront · your payments</h3>
      <p>Creators may add a merch section on their profile or shop area, but <strong>must use their own payment methods</strong> (Stripe, PayPal, or other external checkout). PIKK lists and links — it is <strong>not</strong> the merchant of record for creator merch.</p>
      <ul class="list-plain" style="margin-top:10px">
        <li><span>Payment processing</span><span class="chip">Creator’s Stripe / PayPal</span></li>
        <li><span>Merchant of record</span><span class="chip">Not PIKK</span></li>
        <li><span>Foreign X-Change official merch</span><span><a href="#/merch" style="color:var(--sk)">External shop →</a></span></li>
      </ul>
      <p class="chip" style="margin-top:10px">TEST MODE · no merch charges inside PIKK</p>
    </div>

    <div class="card">
      <p class="kicker">Buyer ↔ seller</p>
      <h3 style="margin:0 0 8px">Transactions are final between parties</h3>
      <p>Buyer↔seller music and creator-merch transactions are <strong>not reversed or disputed through PIKK</strong>. Chargebacks, refunds, and product disputes stay between the buyer and the seller (or their payment provider). Disputes do <strong>not</strong> fall on PIKK as merchant of record for those sales.</p>
      <p class="muted" style="margin:8px 0 0">This is demo legal-style notice for the SPA. Final Terms ship before public launch. Membership billing rules remain separate (see Community Guidelines).</p>
      <p class="chip" style="margin-top:10px">TEST MODE · disclosure copy · not live MoR</p>
    </div>

    <div class="card" id="creator-sell">
      <p class="kicker">Apply · TEST MODE</p>
      <h3 style="margin:0 0 8px">Creator apply</h3>
      <p class="muted" style="margin:0 0 10px">Tell us who you are and what you sell. Saved on this device only — no real backend. Review rules &amp; fees above before submitting.</p>
      <div class="grid-2">
        <div class="field"><label for="csName">Name *</label><input id="csName" autocomplete="name" required /></div>
        <div class="field"><label for="csContact">Email or handle *</label><input id="csContact" placeholder="you@email or @handle" required /></div>
      </div>
      <div class="field">
        <label for="csSells">What do you sell?</label>
        <select id="csSells">
          <option value="music">Music</option>
          <option value="videos">Videos</option>
          <option value="beats">Beats</option>
          <option value="merch">Merch</option>
          <option value="music-videos-beats">Music · videos · beats</option>
          <option value="all" selected>All (music, videos, beats, merch)</option>
        </select>
      </div>
      <label class="row" style="gap:8px;align-items:flex-start;margin:8px 0 12px;cursor:pointer">
        <input type="checkbox" id="csAgree" style="margin-top:3px" />
        <span style="font-size:13px">I agree to the DEMO rules, fee schedule, merch MoR, and final-transaction notice on this page.</span>
      </label>
      <button type="button" class="btn primary block" id="csSubmit">Submit application</button>
      <p class="chip" style="margin-top:10px">TEST MODE · localStorage <code>creatorSellApps</code></p>
      ${i}
    </div>

    <div class="card" id="memberships"><h3>Memberships</h3>${t}<ul class="list-plain">${s}</ul>${e?'<p class="muted" style="font-size:12px" data-membership-checkout-note>Membership checkout is not available yet · nothing is charged and nothing is unlocked from this page.</p>':""}<div class="pikk-join-confirm" data-join-confirm hidden></div><p class="muted" style="font-size:12px">TEST MODE · no real charge. Billing starts when Stripe is live.</p></div>
     <div class="card"><h3>Music price ranges</h3>
       <ul class="list-plain">
         <li><span>Song</span><span>$0.99–$1.29</span></li>
         <li><span>EP</span><span>$4.99–$6.99</span></li>
         <li><span>Album</span><span>$9.99–$12.99</span></li>
       </ul>
       <p class="chip">TEST MODE · no charges</p>
     </div>`,{lead:"Sell music, videos, beats &amp; merch · rules &amp; fees · apply form · memberships &amp; gifts — admin-adjustable."})}function Rx(e){var s;Yx(e||document),typeof location<"u"&&(location.hash.includes("focus=sell")||location.hash.includes("creator-sell"))&&setTimeout(()=>{var a;return(a=document.getElementById("creator-sell"))==null?void 0:a.scrollIntoView({behavior:"smooth",block:"start"})},60),(s=e.querySelector("#csSubmit"))==null||s.addEventListener("click",()=>{var c,d,u,m,p,f;const a=(d=(c=e.querySelector("#csName"))==null?void 0:c.value)==null?void 0:d.trim(),i=(m=(u=e.querySelector("#csContact"))==null?void 0:u.value)==null?void 0:m.trim(),n=((p=e.querySelector("#csSells"))==null?void 0:p.value)||"both",o=!!((f=e.querySelector("#csAgree"))!=null&&f.checked);if(!a||!i)return g("Name and email/handle required");if(!o)return g("Agree to rules & fees to continue");const r=eh({name:a,contact:i,sells:n,agreed:o});if(r!=null&&r.error)return g(r.error==="rules"?"Agree to rules & fees to continue":"Name and email/handle required");g("Application saved · TEST MODE"),H("#/pricing?focus=sell")})}function Kx(){return L("Community Guidelines",`<div class="card">
      <p class="kicker">PIKK Network</p>
      <h2 style="margin:0 0 8px">Respect the house</h2>
      <p>All users follow DatBoiSkeet Community Guidelines when posting, commenting, chatting, livestreaming, or joining PIKK Lounge rooms. This is a premium, music-first entertainment network — keep it safe for fans, creators, and the artist.</p>
      <p class="muted" style="margin:8px 0 0">Enforcement UI in this demo is illustrative. Warnings, suspensions, and appeals will run through Admin review before public launch.</p>
    </div>

    <div class="card">
      <h3>Violations</h3>
      <p class="muted" style="margin:0 0 8px">Actions that break PIKK rules include:</p>
      <ul class="list-plain">
        <li><span>Harassment, bullying, or threats</span><span class="chip">Ban-risk</span></li>
        <li><span>Hate speech or targeted abuse</span><span class="chip">Ban-risk</span></li>
        <li><span>Scams, phishing, or fraud</span><span class="chip">Ban-risk</span></li>
        <li><span>Spam or deceptive promotion</span><span class="chip">Warn</span></li>
        <li><span>Prohibited / illegal content</span><span class="chip">Ban-risk</span></li>
      </ul>
    </div>

    <div class="card">
      <h3>Penalties</h3>
      <ul class="list-plain">
        <li><span>1st violation</span><span>First warning</span></li>
        <li><span>2nd violation</span><span>Second warning</span></li>
        <li><span>3rd violation</span><span>Final warning</span></li>
        <li><span>4th violation</span><span>30-day suspension</span></li>
        <li><span>5th violation</span><span>60-day suspension</span></li>
        <li><span>6th violation</span><span>One-year account ban</span></li>
      </ul>
      <p class="muted" style="margin:10px 0 0">Serious violations may skip steps — immediate suspension or permanent removal when needed.</p>
    </div>

    <div class="card">
      <h3>Subscriptions while suspended</h3>
      <p>PIKK does <strong>not</strong> keep charging for paid access you cannot use. Eligible direct-billed recurring charges pause while access is blocked. Where an app store cannot pause billing, cancellation and appropriate credit/refund handling apply. <strong>Cancellation is never obstructed.</strong></p>
      <p class="muted" style="margin:8px 0 0">Billing disclosures belong in Terms + these Guidelines before launch. This page is demo copy only — no real charges in TEST MODE.</p>
    </div>

    <div class="card">
      <h3>Appeals &amp; admin review</h3>
      <p class="muted" style="margin:0">Admins can track warnings, issue penalties, review appeals, override actions, record suspension dates, and restore eligible accounts. Report tools and a full appeals inbox ship with Phase 2 safety work — until then, treat this as published policy copy for the demo SPA.</p>
      <p class="chip" style="margin-top:10px">Demo enforcement · not live moderation</p>
    </div>`,{lead:"Rules for posts, chat, Live & Lounge — plan §13."})}const vr=[{id:"dbs-lounge",cat:"NETWORK",hash:"#dbs-lounge",name:"PIKK Lounge",blurb:"Main hub · official announcements & network news",chip:"Hub"},{id:"conversation",cat:"NETWORK",hash:"#the-conversation",name:"The Conversation",blurb:"Public music & fan discussion threads",chip:"Public"},{id:"listening",cat:"VOICE / LISTENING",hash:"#listening-rooms",name:"Listening Rooms",blurb:"Listening parties & reactions to new releases",chip:"Parties"},{id:"backstage",cat:"MEMBERS",hash:"#backstage-rooms",name:"Backstage Rooms",blurb:"Tier-restricted spaces for PIKK+ / Backstage / Inner Circle",chip:"Members"},{id:"live-rooms",cat:"NETWORK",hash:"#live-rooms",name:"Live Rooms",blurb:"Scheduled community events & discussions",chip:"Events"},{id:"spotlight",cat:"NETWORK",hash:"#the-spotlight",name:"The Spotlight",blurb:"Featured fan conversations & creator posts",chip:"Featured"}],nd={"dbs-lounge":[{who:"PIKK · System",text:"Welcome to PIKK Lounge — DatBoiSkeet’s channel-style community hub.",tag:"DEMO"},{who:"TEST MODE",text:"Live chat isn’t connected yet. These rows are placeholders so the room pane feels real.",tag:"DEMO"}],conversation:[{who:"DEMO",text:"Drop takes on new releases here once Phase 2 chat ships.",tag:"DEMO"}],listening:[{who:"DEMO",text:"Listening parties will sync reactions here — preview only.",tag:"DEMO"}],backstage:[{who:"DEMO",text:"Member-tier rooms unlock with PIKK+ / Backstage / Inner Circle.",tag:"DEMO"}],"live-rooms":[{who:"DEMO",text:"Scheduled community events will list here — no live presence yet.",tag:"DEMO"}],spotlight:[{who:"DEMO",text:"Featured fan conversations land here in Phase 2.",tag:"DEMO"}]},Nx=[{name:"DatBoiSkeet",role:"Owner"},{name:"SkeetMod",role:"Mod · DEMO"},{name:"FanDemo01",role:"DEMO"},{name:"ListenerX",role:"DEMO"}];function Bx(e){const s=(nd[e.id]||nd["dbs-lounge"]).map(a=>`<div class="lounge-msg">
        <div class="lounge-msg-avatar" aria-hidden="true">${l(a.who.slice(0,1))}</div>
        <div class="lounge-msg-body">
          <div class="lounge-msg-meta"><strong>${l(a.who)}</strong> <span class="chip">${l(a.tag)}</span></div>
          <p>${l(a.text)}</p>
        </div>
      </div>`).join("");return`<div class="lounge-pane" data-pane="${l(e.id)}" ${e.id==="dbs-lounge"?"":"hidden"}>
    <header class="lounge-pane-head">
      <div>
        <h2><span class="lounge-hash">#</span> ${l(e.name)}</h2>
        <p class="muted">${l(e.blurb)}</p>
      </div>
      <span class="chip">${l(e.chip)}</span>
    </header>
    ${e.id!=="backstage"?`<a class="btn primary" href="#/test-rooms?channel=${encodeURIComponent(e.id)}">Open shared channel messages →</a>`:""}
    <div class="lounge-honesty">
      <span class="chip">Phase 2</span>
      <span class="chip">TEST MODE</span>
      <p>Live chat, presence, and real member lists aren’t online yet — this is Discord-inspired chrome for PIKK Lounge only.</p>
    </div>
    <div class="lounge-msgs" aria-label="Demo messages">${s}</div>
    <div class="lounge-compose">
      <input type="text" disabled placeholder="Message #${l(e.name.toLowerCase().replace(/\s+/g,"-"))} · Phase 2" aria-label="Message composer disabled"/>
      <button class="btn" disabled>Send</button>
    </div>
  </div>`}function jx(){const e=[],t=new Set;vr.forEach(n=>{t.has(n.cat)||(t.add(n.cat),e.push(n.cat))});const s=e.map(n=>{const o=vr.filter(r=>r.cat===n).map(r=>`<button type="button" class="lounge-channel${r.id==="dbs-lounge"?" on":""}" data-channel="${l(r.id)}" aria-pressed="${r.id==="dbs-lounge"?"true":"false"}">
            <span class="lounge-hash">#</span>
            <span class="lounge-channel-label">${l(r.name)}</span>
            <span class="chip lounge-channel-chip">${l(r.chip)}</span>
          </button>`).join("");return`<div class="lounge-cat-block">
        <p class="lounge-cat-label">${l(n)}</p>
        ${o}
      </div>`}).join(""),a=vr.map(Bx).join(""),i=Nx.map(n=>`<li><span class="lounge-member-dot" aria-hidden="true"></span><span><strong>${l(n.name)}</strong><br/><span class="muted" style="font-size:11px">${l(n.role)}</span></span></li>`).join("");return L("PIKK Lounge",`<div class="card lounge-intro">
      <p class="kicker">Artist-owned network</p>
      <h2 style="margin:0 0 8px">Channel-style Lounge</h2>
      <p>PIKK Lounge is DatBoiSkeet’s premium community — Discord-type channel UX (sidebar + room panes) under silver/dark PIKK branding. Announcements, listening parties, and fan conversations in one place.</p>
      <p class="muted" style="margin:8px 0 0">Not affiliated with Discord. Choose a public channel to open shared text messages. Voice and presence are previews.</p>
      <a class="btn ghost" href="#/communities">Open PIKK Communities · local discussion preview</a>
    </div>

    ${Ws("Lounge")}
      <div class="lounge-discord" id="loungeDiscord">
      <aside class="lounge-channels" aria-label="Lounge channels">
        <div class="lounge-server">
          <div class="lounge-server-mark" aria-hidden="true">PIKK</div>
          <div>
            <strong>DatBoiSkeet</strong>
            <p class="muted" style="margin:0;font-size:11px">Lounge · silver/dark</p>
          </div>
        </div>
        ${s}
        <p class="chip" style="margin:12px 8px 4px">Moderation · §13 Guidelines</p>
      </aside>
      <section class="lounge-main" aria-label="Room pane">
        ${a}
      </section>
      <aside class="lounge-members" aria-label="Demo members">
        <p class="lounge-cat-label">MEMBERS · DEMO</p>
        <ul class="lounge-member-list">${i}</ul>
        <p class="muted" style="font-size:11px;margin:8px 4px 0">Placeholder names — not live presence.</p>
      </aside>
    </div>`,{lead:"Discord-inspired channels · DatBoiSkeet branded.",..._x(2)})}function Fx(e=document){Ys(e);const t=e.querySelector("#loungeDiscord")||e,s=[...t.querySelectorAll(".lounge-channel")],a=[...t.querySelectorAll(".lounge-pane")];s.length&&s.forEach(i=>{i.addEventListener("click",()=>{const n=i.dataset.channel;s.forEach(o=>{const r=o===i;o.classList.toggle("on",r),o.setAttribute("aria-pressed",r?"true":"false")}),a.forEach(o=>{o.dataset.pane===n?o.removeAttribute("hidden"):o.setAttribute("hidden","")})})})}const Ux=Object.freeze([{id:"creator",label:"Creator",note:"General creator tools and profile publishing."},{id:"artist",label:"Artist",note:"Music uploads and artist tools."},{id:"streamer",label:"Streamer",note:"Livestream creator tools."},{id:"producer",label:"Producer",note:"Beat/music creator tools."},{id:"publisher",label:"Publisher",note:"Publishing/rights workflow declaration."},{id:"seller",label:"Seller",note:"Marketplace/storefront tools."},{id:"advertiser",label:"Advertiser",note:"Business advertising tools."},{id:"clipper",label:"Clipper",note:"Clipper campaigns and submissions."}]);function Gx(){const e=Qo(),t=Ux.map(s=>`<label class="card creator-role-choice" style="margin:0" data-role-card="${l(s.id)}"><span class="row" style="align-items:flex-start"><input type="checkbox" name="creatorRole" value="${l(s.id)}" /><span class="spacer"><strong>${l(s.label)}</strong><br/><small class="muted">${l(s.note)}</small></span><span class="chip creator-role-state" data-role-state="${l(s.id)}">not selected</span></span></label>`).join("");return L("Signup & Creator Apps",`<div class="card">
      <p class="kicker">Join PIKK</p>
      <h2 style="margin:0 0 8px">Your PIKK account</h2>
      <p>Everyone uses one PIKK account. Creator roles are declarations on that account—not separate accounts.</p>
      <p class="muted" style="margin:8px 0 12px">${e?"<strong>Backend account roles are connected.</strong> Sign in, then select the roles that describe how you plan to use PIKK.":"<strong>Account role service is not connected in this build.</strong> Role changes will not be saved until the production API endpoint is configured."}</p>
      <a class="btn primary" href="#/profile">Open Profile / Sign in</a>
      <a class="btn ghost" href="#/guidelines" style="margin-left:8px">Read Guidelines</a>
      ${pd()}
    </div>

    <section class="card" id="creator-role-manager">
      <h3>Account roles</h3>
      <p class="muted">Member is always included. Selecting Creator, Artist, Streamer, Producer, Publisher, Seller, Advertiser or Clipper declares your intended use. <strong>It does not grant admin privileges, payout eligibility, verification, or monetization approval.</strong></p>
      ${e?`<form id="creatorRoleForm">
        <label class="card creator-role-choice" style="margin:0 0 10px"><span class="row"><input type="checkbox" checked disabled /><span><strong>Member</strong><br/><small class="muted">Every PIKK account.</small></span></span></label>
        <div class="grid-2" id="creatorRoleChoices">${t}</div>
        <p id="creatorRoleStatus" class="muted" role="status" aria-live="polite" style="margin:12px 0"></p>
        <button class="btn primary" type="submit">Save account roles</button>
      </form>`:'<p class="chip">Role manager waiting for backend API configuration</p>'}
    </section>

    <div class="card">
      <h3>Specialized applications &amp; tools</h3>
      <p class="muted" style="margin:0 0 10px">Some tools still require additional review beyond the role declaration above.</p>
      <ul class="list-plain">
        <li><span><strong>Creator / Streamer</strong><br/><span class="muted" style="font-size:12px">Livestream plan, safety and creator tools</span></span><a href="#/live">Live</a></li>
        <li><span><strong>Artist / Producer</strong><br/><span class="muted" style="font-size:12px">Private draft music uploads with rights certification</span></span><a href="#/music?view=upload">Upload Music</a></li>
        <li><span><strong>Clipper</strong><br/><span class="muted" style="font-size:12px">Work samples &amp; campaign workflow</span></span><a href="#/clippers">Apply</a></li>
        <li><span><strong>Brand / Advertiser</strong><br/><span class="muted" style="font-size:12px">Business campaigns &amp; disclosures</span></span><a href="#/marketplace">Marketplace</a></li>
        <li><span><strong>Seller</strong><br/><span class="muted" style="font-size:12px">Storefront, fulfillment &amp; verification</span></span><a href="#/marketplace">Storefront</a></li>
      </ul>
    </div>

    <div class="card">
      <h3>Approval flow</h3>
      <p class="muted" style="margin:0">Account → declare role(s) → complete any role-specific application/verification → admin/provider review where required → unlock restricted tools. Earnings still require identity/tax/payout checks before real payouts.</p>
    </div>`,{lead:e?"Real account role declarations + specialized creator applications":"Creator role manager waiting for production API configuration"})}function Vx(e){if(!Qo())return;const t=e.querySelector("#creatorRoleForm"),s=e.querySelector("#creatorRoleStatus");if(!t)return;const a=i=>{s&&(s.textContent=i)};Hs.me().then(i=>{const n=(i.signup_roles||[]).map(r=>typeof r=="string"?{role:r,status:"declared"}:r),o=new Map(n.map(r=>[r.role,r.status||"declared"]));e.querySelectorAll('input[name="creatorRole"]').forEach(r=>{r.checked=o.has(r.value);const c=e.querySelector(`[data-role-state="${CSS.escape(r.value)}"]`);c&&(c.textContent=o.get(r.value)||"not selected")}),a("Current account roles and review statuses loaded.")}).catch(i=>{a((i==null?void 0:i.status)===401?"Sign in from Profile to manage creator roles.":(i==null?void 0:i.message)||"Could not load account roles.")}),t.addEventListener("submit",async i=>{i.preventDefault();const n=[...e.querySelectorAll('input[name="creatorRole"]:checked')].map(r=>r.value),o=t.querySelector('button[type="submit"]');o&&(o.disabled=!0),a("Saving account roles…");try{const c=((await Hs.updateSignupRoles(n)).signup_roles||[]).filter(d=>d!=="member");e.querySelectorAll('input[name="creatorRole"]').forEach(d=>{const u=e.querySelector(`[data-role-state="${CSS.escape(d.value)}"]`);u&&(u.textContent=c.includes(d.value)?"declared":"not selected")}),a(c.length?"Saved role declarations: "+c.join(", ")+". Review status may be updated separately where required.":"Saved as Member only."),g("Account roles saved")}catch(r){a((r==null?void 0:r.status)===401?"Sign in to save account roles.":(r==null?void 0:r.message)||"Could not save account roles.")}finally{o&&(o.disabled=!1)}})}function Hx(){const t=[{label:"Home, directory and navigation",status:"PUBLISHED UI",note:"Live published release verified; seven ordered tabs and grouped ecosystem."},{label:"Registration, profiles, roles and recovery",status:"BACKEND PARTIAL",note:"Authentication and recovery routes deployed; email delivery and production two-account acceptance remain required."},{label:"Messaging and social posts",status:"DEPLOYED FOUNDATION",note:"Signed-in messaging fix, topic posts, comments, likes and bookmarks tested; live two-account persistence still to verify."},{label:"PIKK Talk and community topics",status:"PUBLISHED",note:"141 server topic catalog entries verified; source-verified newsroom and standalone services not implemented."},{label:"Vault storage and backups",status:"CONFIGURED",note:"Primary and backup storage and Vault signing are configured. Cross-account upload and playback testing is pending."},{label:"PIKK Sentinel and security patrol",status:"VERIFIED FOUNDATION",note:"Internal firewall deployed; first five-minute production patrol record verified Dec 5. Read-only monitoring; external WAF audit and alert delivery remain required."},{label:"Master Mind and agent security",status:"SCHEMA VERIFIED",note:"Production migration 0020 installed with 11 disabled identities and audit triggers. Credentials, autonomous execution and owner stop controls remain gated."},{label:"Signup security disclosure",status:"PUBLISHED DRAFT",note:"Visible on account creation and creator signup. Final Terms and Privacy Policy remain subject to legal review."},{label:"PIKK Shield and music/beat rights",status:"ENABLED",note:"Secure intake schema and activation are deployed. Verified-account submission testing, fingerprinting and external claims remain open."},{label:"Persistent community polls",status:"TEST MODE",note:"One vote per verified account."},{label:"Payments, subscriptions and payouts",status:"DISABLED",note:"No real charges; payment provider, membership schema, verified catalog and settlement acceptance required."},{label:"Livestreams, Broadcast and random video chat",status:"TEST MODE",note:"No real media relay, platform connections or 1-to-1 matching verified."},{label:"Arcade, gifts, contests and rewards",status:"TEST MODE",note:"Interfaces and simulations are not full production multiplayer or monetization."},{label:"Full ecosystem integrations",status:"PARTIAL",note:"Community hubs available; courses, booking, professional portfolios, job applications, ticketing, verified news, local marketplaces and other standalone services still require implementation."},{label:"Domain and mobile release",status:"PENDING",note:"No domain purchase, DNS, mobile builds or app store launch verified."}].map(s=>`<li><span><strong>${l(s.label)}</strong><br/><span class="muted" style="font-size:12px">${l(s.note)}</span></span><span class="chip">${l(s.status)}</span></li>`).join("");return L("Launch Readiness",`<div class="card"><p class="kicker">Before public launch</p><h2 style="margin:0 0 8px">Checklist · plan §31</h2><p class="muted">Release checkpoint · Dec 5, 2026. Published code or an interface is not a completed production service. No overall completion percentage is asserted without an end-to-end acceptance ledger.</p><ul class="list-plain">${t}</ul><a class="btn primary" href="#/mastermind">Owner-only live readiness · Master Mind</a></div>
  <div class="card"><h3>Acceptance gate</h3><p>Before inviting beta testers, verify sign-up, email, two-account messaging, uploads, recovery, moderation, agent isolation and provider operations. Keep billing and payouts disabled until separately approved and tested.</p><a class="btn ghost" href="#/phases">Development phases</a></div>`,{lead:"Release checkpoint · no unverified 100% claims."})}function zx(){const t=[{n:1,title:"Foundation & security",status:"PARTIAL",summary:"Live account and social foundation, with security and provider activation gates.",items:[["Home and organized navigation","PUBLISHED UI","#/home"],["Authentication and account recovery","BACKEND PARTIAL","#/profile"],["Direct messaging and topic posts","DEPLOYED FOUNDATION","#/messages"],["Vault media and backups","ACTIVATION HOLD","#/music?view=vault"],["Master Mind owner monitoring","PUBLISHED UI","#/mastermind"],["PIKK Sentinel and scheduled security patrol","VERIFIED FOUNDATION","#/mastermind"],["Agent isolation and emergency-stop schema","SCHEMA VERIFIED","#/mastermind"],["Signup security disclosure","PUBLISHED DRAFT","#/profile"],["Secure rights intake and music copyright","ACTIVATION HOLD","#/shield"]]},{n:2,title:"Growth, creators & communities",status:"PARTIAL",summary:"Real topic discussions and creator-facing previews; dedicated services remain incomplete.",items:[["PIKK Talk and 141 discussion topics","PUBLISHED","#/talk"],["Girl Talk and Men’s Room","PROTECTED DIRECTORY","#/connect"],["Money Watch and financial education discussion","DISCUSSION HUB","#/money-watch"],["Events, reviews, talent, job leads","DISCUSSION HUB","#/directory"],["Persistent polls","TEST MODE","#/polls"],["Creator earnings, loyalty, gifts and referrals","TEST MODE","#/earnings"],["Creator Studio, mentorship, booking and independent courses","PLANNED","#/directory"]]},{n:3,title:"Live, marketplace & launch",status:"PARTIAL",summary:"Live media, payments and launch infrastructure must pass real acceptance tests.",items:[["Live streaming and multistreaming","TEST MODE","#/restream"],["Random video chat and private voice rooms","TEST MODE","#/connect"],["Arcade and competitions","TEST MODE","#/games"],["Marketplace and creator commerce","TEST MODE","#/shop"],["Payment processing and payouts","DISABLED","#/payments"],["Copyright enforcement and DMCA readiness","PENDING","#/shield"],["Domain, mobile launch and beta","PENDING","#/launch"]]}].map(s=>`<div class="card"><div class="row wrap"><span class="chip">Phase ${s.n}</span><span class="chip chip-partial">${l(s.status)}</span></div><h2>${l(s.title)}</h2><p class="muted">${l(s.summary)}</p><ul class="list-plain">${s.items.map(([a,i,n])=>`<li><span><a href="${l(n)}"><strong>${l(a)}</strong></a></span><span class="chip">${l(i)}</span></li>`).join("")}</ul></div>`).join("");return L("Development Phases",`<div class="card"><p class="kicker">Plan §12 · updated Dec 5, 2026</p><h2>Roadmap · what shipped vs remaining</h2><p>Published means the specific interface or backend release passed its checks; it does not imply a full production service. No phase is marked complete until its live acceptance tests pass.</p><a class="btn ghost" href="#/launch">Launch Readiness</a></div>${t}`,{lead:"Honest release milestones; production services still require verification."})}function Wx(e){return L("Not found",`<div class="card"><p>No page for <code>${l(e)}</code>.</p><a class="btn" href="#/home">Home</a></div>`)}function Yx(e){if(Js()){Ju(e,Ln()),Wi();return}const t=e.querySelector("[data-join-confirm]");t&&e.querySelectorAll("[data-join]").forEach(s=>s.addEventListener("click",()=>{const a=so.find(i=>i.id===s.dataset.join);a&&(t.hidden=!1,t.innerHTML=`<div role="dialog" aria-modal="false" aria-labelledby="joinH" class="pikk-join-dialog"><h4 id="joinH">Join ${l(a.name)} · $${a.price}/mo</h4><p>TEST MODE: no card is charged. Your choice is saved on this device; billing starts when Stripe is live.</p><button type="button" class="btn primary" data-join-ok="${l(a.id)}">Confirm ${l(a.name)}</button> <button type="button" class="btn ghost" data-join-cancel>Cancel</button></div>`,t.querySelector("[data-join-ok]").addEventListener("click",()=>{const i=ov(a);e.querySelector("[data-member-status]").textContent=Mo(i),t.hidden=!0,t.innerHTML=""}),t.querySelector("[data-join-cancel]").addEventListener("click",()=>{t.hidden=!0,t.innerHTML=""}))}))}function Jx(){return L("Create on PIKK",`<div class="pikk-create-page">${$m()}
    <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · uploads depend on available prototype tools</p></div>`)}const Qx={"/home":{render:Vb,bind:Hb},"/create":{render:Jx},"/promote":{render:Gy,bind:Vy},"/donate":{render:Hy,bind:zy},"/payments":{render:Yy,bind:Jy},"/story":{render:rk,bind:ck},"/crew":{render:ik,bind:ok},"/favorites":{render:nk,bind:lk},"/updates":{render:Yb,bind:Jb},"/posts":{render:By,bind:jy},"/music":{render:ic,bind:nc},"/ai-artists":{render:Dk,bind:Ok},"/shield":{render:Wk,bind:Yk},"/creator-rights":{render:Qk,bind:Xk},"/support":{render:lw,bind:cw},"/verify-age":{render:uw,bind:pw},"/biometric-policy":{render:gw,bind:vw},"/support-staff":{render:yw,bind:kw},"/creator-review":{render:$w,bind:Ew},"/vault":{render:ic,bind:nc},"/merch":{render:xw,bind:Cw},"/profile":{render:Tw,bind:Pw},"/user":{render:jw,bind:Uw},"/verify-email":{render:Gw,bind:Vw},"/forgot-password":{render:Hw,bind:zw},"/reset-password":{render:Yw,bind:Jw},"/clippers":{render:Xw,bind:Zw},"/videos":{render:Dx,bind:Ox},"/live":{render:n0,bind:d0},"/viral-live":{render:h0,bind:f0},"/explore":{render:t$,bind:s$},"/marketplace":{render:b0,bind:y0},"/earnings":{render:K0,bind:N0},"/missions":{render:U0,bind:G0},"/pricing":{render:qx,bind:Rx},"/admin":{render:uy,bind:py},"/mastermind":{render:Ly,bind:_y},"/guidelines":{render:Kx},"/settings":{render:Mr,bind:Lr},"/contest":{render:Ll,bind:_r},"/contest/twerk":{render:Ll,bind:_r},"/test-rooms":{render:Om,bind:qm},"/community":{render:jx,bind:Fx},"/communities":{render:zE,bind:WE},"/polls":{render:GE,bind:VE},"/signup":{render:Gx,bind:Vx},"/terms":{render:Rm,bind:Nm},"/privacy":{render:Km},"/messages":{render:P0,bind:M0},"/shop":{render:z$,bind:W$},"/profile-shop":{render:B$,bind:j$},"/giftbattles":{render:Bc,bind:jc},"/battles":{render:Bc,bind:jc},"/notifications":{render:L0,bind:_0},"/fanclubs":{render:T$,bind:P$},"/wallet":{render:O0,bind:q0},"/loyalty":{render:I$,bind:M$},"/multiguest":{render:E$,bind:x$},"/openmic":{render:_$,bind:D$},"/launch":{render:Hx},"/phases":{render:zx},"/share":{render:Px,bind:Mx},"/refer":{render:Ix,bind:Lx},"/spotlight":{render:nE,bind:rE},"/restream":{render:()=>(queueMicrotask(()=>{location.hash="/connect#connect-multistream"}),Wr()),bind:Yr},"/shorts":{render:Qc,bind:Xc},"/clips":{render:Qc,bind:Xc},"/connect":{render:Wr,bind:Yr},"/directory":{render:SE},"/money-watch":{render:qE},"/party-line":{render:EE,bind:xE},"/camera-studio":{render:TE,bind:IE},"/ai-hub":{render:_E,bind:DE},"/mens-room":{render:kE,bind:wE},"/girl-talk":{render:vE,bind:bE},"/interests":{render:hE,bind:fE},"/topics":{render:pm,bind:Wc},"/talk":{render:jE,bind:Wc},"/blockwars":{render:ZE,bind:tx},"/games":{render:sx,bind:ix},"/dating":{render:nx,bind:rx},"/roast-arena":{render:$x,bind:Sx}};function ol(){var t,s,a;const e=document.getElementById("tabbar");if(D().user)try{uo()}catch{}e.innerHTML=fn.map(i=>{const o="/"+i.href.replace(/^#/,"").replace(/^\//,"").split(/[?#]/)[0],r=l(i.label);return`<a${i.primary?' class="tab-primary"':""} href="${i.href}" data-path="${o}" aria-label="${r}"${i.href==="#/create"?' aria-haspopup="dialog" aria-controls="pikkCreateMenu" aria-expanded="false"':i.href==="#/music"?' aria-haspopup="dialog" aria-controls="pikkMusicMenu" aria-expanded="false"':Dr[o.slice(1)]?` aria-haspopup="dialog" aria-controls="pikk${r}Menu" aria-expanded="false"`:""}><span class="tab-ico">${i.href==="#/create"?`<img class="pikk-create-logo-icon" src="${St("/brand/pikk-logo-badge.png")}" alt="" width="40" height="29" decoding="async" />`:Ks[i.icon]||""}</span><span>${r}</span></a>`}).join("");for(const i of Object.keys(Dr))(t=e.querySelector(`a[href="#/${i}"]`))==null||t.addEventListener("click",n=>{n.preventDefault(),wv(i,n.currentTarget)});(s=e.querySelector('a[href="#/music"]'))==null||s.addEventListener("click",i=>{i.preventDefault(),ns(),Ev(i.currentTarget)}),(a=e.querySelector('a[href="#/create"]'))==null||a.addEventListener("click",i=>{var o;ya(),ns(),i.preventDefault();const n=Xx();n.hidden=!n.hidden,i.currentTarget.setAttribute("aria-expanded",String(!n.hidden)),n.hidden||(o=n.querySelector("[data-create-close]"))==null||o.focus()}),e.style.gridTemplateColumns="",e.classList.remove("tabbar-scroll"),e.classList.add("tabbar-reshaped","tabbar-fit7")}function $m(){return _o.map(e=>{const t=e.items.map(s=>{const a=`<span class="pikk-menu-icon" aria-hidden="true">${Ks[s.icon]||Ks.explore}</span><strong class="pikk-menu-title">${l(s.title)}</strong><small>${l(s.detail)}</small>`;return s.href?`<a href="${l(s.href)}" class="pikk-create-tile">${a}</a>`:`<div class="pikk-create-tile pikk-create-tile-planned" aria-disabled="true">${a}</div>`}).join("");return`<section class="pikk-create-menu-group" aria-label="${l(e.title)}"><h3>${l(e.title)}</h3><div class="pikk-create-options pikk-create-grid">${t}</div></section>`}).join("")}const Em=()=>{const e=(location.hash.replace(/^#/,"")||"/home").split(/[?#]/)[0];document.querySelectorAll(".pikk-explore-rail a").forEach(t=>{t.getAttribute("href").slice(1)===e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")})};window.addEventListener("hashchange",Em);Em();function Xx(){let e=document.getElementById("pikkCreateMenu");if(e)return e;e=document.createElement("div"),e.id="pikkCreateMenu",e.className="pikk-create-overlay",e.hidden=!0,e.innerHTML=`<div class="pikk-create-sheet" role="dialog" aria-modal="true" aria-label="Create on PIKK">
    <div class="pikk-create-head"><strong>Create on PIKK</strong><button type="button" class="btn ghost" data-create-close aria-label="Close create menu">✕</button></div>
    ${$m()}
    <button type="button" class="pikk-menu-cancel" data-create-close>Cancel</button>
    <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · uploads depend on available prototype tools</p>
  </div>`,document.body.appendChild(e);const t=(s=!1)=>{e.hidden=!0;const a=document.querySelector('#tabbar a[href="#/create"]');a==null||a.setAttribute("aria-expanded","false"),s&&(a==null||a.focus())};return window.addEventListener("hashchange",()=>t()),e.addEventListener("click",s=>{s.target===e||s.target.closest("[data-create-close]")?t(!0):s.target.closest(".pikk-create-options a")&&t()}),document.addEventListener("keydown",s=>{if(!e.hidden&&(s.key==="Escape"&&(s.preventDefault(),t(!0)),s.key==="Tab")){const a=[...e.querySelectorAll("a[href], button:not([disabled])")],i=a[0],n=a[a.length-1];if(!i){s.preventDefault();return}e.contains(document.activeElement)?s.shiftKey&&document.activeElement===i?(s.preventDefault(),n.focus()):!s.shiftKey&&document.activeElement===n&&(s.preventDefault(),i.focus()):(s.preventDefault(),(s.shiftKey?n:i).focus())}}),e}function Zx(){const e=document.getElementById("tabbar");if(!e)return;ol();const t=xe();Hu(e,t.path);try{xm()}catch{}}function eC(){const e=document.getElementById("sideNav"),t=xe(),s="#"+(t.raw||t.path),a="#"+t.path,i=_v().map(n=>{if(n.href)return`<a class="drawer-direct${n.href===a||n.href===s?" on":""}" href="${n.href}">${l(n.label)}</a>`;const o=n.links||[],r=o.some(p=>p.href===a||p.href===s),c=r?" open":"",d=r?" has-active":"";let u="";const m=o.map(p=>{const f=p.group&&p.group!==u?`<h3 class="drawer-subheading">${l(p.group)}</h3>`:"";if(u=p.group||"",!p.href)return f+`<span class="drawer-link drawer-soon" aria-disabled="true">${l(p.label)} <small>· ${l(/planned/i.test(p.detail||"")?"Planned":"Coming Soon")}</small></span>`;const v=p.href===a||p.href===s?" on":"";return f+`<a class="drawer-link${v}" href="${p.href}">${l(p.label)}</a>`}).join("");return`<div class="drawer-group${c}${d}" data-group="${l(n.id)}"><button type="button" class="drawer-cat" aria-expanded="${r?"true":"false"}"><span>${l(n.label)}</span><span class="drawer-caret" aria-hidden="true"></span></button><div class="drawer-children" role="group">${m}</div></div>`}).join("");e.innerHTML=`<h2 class="drawer-brand"><img src="${St("/brand/pikk-logo-official.png")}" alt="" width="140" height="33" decoding="async" /><span>PIKK Network</span></h2>${i}`}function $a(e,t=!1){eb({drawer:document.getElementById("sideNav"),scrim:document.getElementById("scrim"),trigger:document.getElementById("menuBtn")},e,t)}function tC(e){const t=e.path;ol(),Hu(document.getElementById("tabbar"),t),document.querySelectorAll("#sideNav a").forEach(n=>{const o=n.getAttribute("href")||"";n.classList.toggle("on",o==="#"+t||o==="#"+e.raw)});const s="#"+t,a="#"+e.raw;document.querySelectorAll("#sideNav .drawer-group").forEach(n=>{const o=[...n.querySelectorAll("a")].some(c=>c.getAttribute("href")===s||c.getAttribute("href")===a);n.classList.toggle("open",o),n.classList.toggle("has-active",o);const r=n.querySelector(".drawer-cat");r&&r.setAttribute("aria-expanded",o?"true":"false")});const i=document.getElementById("headerMsg");if(i&&(i.hidden=!1),D().user&&!qn())try{uo()}catch{}xm()}function br(e){const t=document.getElementById("headerMsgBadge"),s=document.getElementById("headerMsg");if(!(!t||!s))if(e>0){const a=e>99?"99+":String(e);t.textContent=a,t.hidden=!1,s.setAttribute("aria-label",`Messages, ${e} unread`)}else t.textContent="",t.hidden=!0,s.setAttribute("aria-label","Messages")}function xm(){var t;if(qn()&&((t=D().user)==null?void 0:t.authSource)==="backend"){Nt.unreadCount().then(s=>br(Number((s==null?void 0:s.unread)||0))).catch(()=>br(0));return}let e=0;try{e=Kt()}catch{e=0}br(e)}function sC(e){var i;$a(!1);const t=document.getElementById("app"),s=Qx[e.path],a=s?s.render(e):Wx(e.path);t.innerHTML=a,Vu(t),(i=s==null?void 0:s.bind)==null||i.call(s,t),Ou(t),tC(e),Zv(e,t,document.getElementById("pikkRouteAnnouncer")),Vv(e.path),window.scrollTo(0,0),(e.path==="/music"||e.path==="/vault")&&(location.hash.includes("vault")||e.path==="/vault")&&setTimeout(()=>{var n;return(n=document.getElementById("vault"))==null?void 0:n.scrollIntoView({behavior:"smooth"})},50),e.path==="/pricing"&&(location.hash.includes("focus=sell")||location.hash.includes("creator-sell"))&&setTimeout(()=>{var n;return(n=document.getElementById("creator-sell"))==null?void 0:n.scrollIntoView({behavior:"smooth",block:"start"})},50),e.path==="/wallet"&&(e.elementId==="wallet-coins"||e.query.section==="coins"||location.hash.includes("wallet-coins"))&&setTimeout(()=>{var n;return(n=document.getElementById("wallet-coins"))==null?void 0:n.scrollIntoView({behavior:"smooth",block:"start"})},50),e.path==="/live"&&(e.query.go==="1"||e.elementId==="live-go"||location.hash.includes("go=1"))&&setTimeout(()=>{var n;return(n=document.getElementById("live-go"))==null?void 0:n.scrollIntoView({behavior:"smooth",block:"start"})},50)}function aC(){if(new URLSearchParams(location.search).has("holdSplash"))return;const e=document.getElementById("splash");!e||e.classList.contains("hide")||(e.classList.add("hide"),th(),setTimeout(()=>e.remove(),dv))}function iC(){if(!js().splashChime)return;const e=document.getElementById("splashChime");if(!e)return;const t=()=>{const a=e.play();a&&typeof a.catch=="function"&&a.catch(()=>{})};t();const s=()=>{t(),window.removeEventListener("pointerdown",s),window.removeEventListener("keydown",s)};window.addEventListener("pointerdown",s,{once:!0}),window.addEventListener("keydown",s,{once:!0})}function nC(){window.addEventListener("dbs:interrupt-music",e=>{var s;const t=((s=e==null?void 0:e.detail)==null?void 0:s.reason)||"route";si(t)}),window.addEventListener("dbs:resume-music",e=>{var s;const t=(s=e==null?void 0:e.detail)==null?void 0:s.reason;t==="live"?ju():t==="video"?Et():Bu(t)})}function rC(){window.addEventListener(gu,e=>{try{Ju(document,e.detail)}catch{}})}function oC(){window.addEventListener("dbs:messages-unread",()=>{try{Zx()}catch{}})}async function lC(){var e;if((e=document.getElementById("pikkSkipContent"))==null||e.addEventListener("click",()=>{var t;(t=document.getElementById("app"))==null||t.focus()}),fd(),Vu(document),ol(),eC(),Gv(),nC(),oC(),rC(),document.getElementById("menuBtn").addEventListener("click",()=>$a(!0)),document.getElementById("scrim").addEventListener("click",()=>$a(!1,!0)),document.addEventListener("keydown",t=>{var s;t.key!=="Escape"||!((s=document.getElementById("sideNav"))!=null&&s.classList.contains("open"))||(t.preventDefault(),$a(!1,!0))}),document.getElementById("sideNav").addEventListener("click",t=>{const s=t.target.closest(".drawer-cat");if(s){t.preventDefault();const a=s.closest(".drawer-group"),i=!a.classList.contains("open");document.querySelectorAll("#sideNav .drawer-group").forEach(n=>{const o=i&&n===a;n.classList.toggle("open",o);const r=n.querySelector(".drawer-cat");r&&r.setAttribute("aria-expanded",o?"true":"false")});return}t.target.closest("a")&&$a(!1)}),document.getElementById("notifBtn").addEventListener("click",()=>{location.hash="/notifications"}),await tb(),Am(sC),Tm(),yu(),(!sh()||!js().showSplash)&&!new URLSearchParams(location.search).has("holdSplash")){const t=document.getElementById("splash");t&&t.remove()}else{setTimeout(()=>iC(),uv);let t=!1;setTimeout(()=>{t||(t=!0,aC())},cv)}}lC();const ll=".pikk-menu-planned, .pikk-create-tile-planned, .drawer-soon, .pikk-notif-planned, [data-coming-soon]";function Cm(e){var s,a;const t=(((s=e.querySelector(".pikk-menu-title, strong"))==null?void 0:s.textContent)||((a=e.firstChild)==null?void 0:a.textContent)||"").trim();g(t?`${t} · Coming Soon`:"Coming Soon")}document.addEventListener("click",e=>{var s,a;const t=(a=(s=e.target).closest)==null?void 0:a.call(s,ll);t&&(e.preventDefault(),Cm(t))});document.addEventListener("keydown",e=>{var s,a;if(e.key!=="Enter"&&e.key!==" ")return;const t=(a=(s=e.target).closest)==null?void 0:a.call(s,ll);t&&(e.preventDefault(),Cm(t))});new MutationObserver(()=>{document.querySelectorAll(ll).forEach(e=>{e.hasAttribute("tabindex")||(e.setAttribute("tabindex","0"),e.setAttribute("role","button"))})}).observe(document.body,{childList:!0,subtree:!0});document.addEventListener("click",e=>{var s,a;const t=(a=(s=e.target).closest)==null?void 0:a.call(s,".pikk-home-circle-strip .pikk-home-circle");t&&qo("story:"+(t.getAttribute("href")||t.textContent.trim()),{kind:"story",opened:!0,source:t.closest("[data-promoted]")?"promote":"organic"})});
