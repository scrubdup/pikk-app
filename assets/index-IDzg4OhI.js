(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const n of a)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function s(a){const n={};return a.integrity&&(n.integrity=a.integrity),a.referrerPolicy&&(n.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?n.credentials="include":a.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(a){if(a.ep)return;a.ep=!0;const n=s(a);fetch(a.href,n)}})();function ed(e,t=Date.now()){const s=new URL(e);return s.searchParams.set("refresh",String(t)),s.toString()}var Zc;(Zc=document.getElementById("pikk-refresh-link"))==null||Zc.addEventListener("click",function(e){e.preventDefault(),window.location.assign(ed(window.location.href))});let nl;function g(e){const t=document.getElementById("toast");t&&(t.textContent=e,t.classList.add("show"),clearTimeout(nl),nl=setTimeout(()=>t.classList.remove("show"),2400))}function l(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function z(e){const t=Math.max(0,Math.floor((Date.now()-e)/1e3));if(t<60)return t+"s";const s=Math.floor(t/60);if(s<60)return s+"m";const i=Math.floor(s/60);return i<24?i+"h":Math.floor(i/24)+"d"}function L(e,t,s={}){let i="";if(s.badgeHtml)i=s.badgeHtml;else if(s.badge){const n=l(s.badge),o=s.badgeAria?` aria-label="${l(s.badgeAria)}"`:"",r=s.badgeTitle||s.badgeAria?` title="${l(s.badgeTitle||s.badgeAria)}"`:"";s.badgeHref?i=`<a class="badge-phase"${o}${r} href="${l(s.badgeHref)}">${n}</a>`:i=`<span class="badge-phase"${o}${r}>${n}</span>`}const a=s.lead?`<p class="lead">${s.lead}</p>`:"";return`
    <section class="page">
      <header class="page-head">
        <h1>${l(e)} ${i}</h1>
        ${a}
      </header>
      ${t}
    </section>
  `}const Rs={heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.5c0 4.6-8.8 10.4-8.8 10.4S3.2 13.1 3.2 8.5a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',home:'<svg viewBox="0 0 24 24"><path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',posts:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 10h8M8 14h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',camera:'<svg viewBox="0 0 24 24"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2.1l1.2-1.8A1.5 1.5 0 0 1 11 3.5h2a1.5 1.5 0 0 1 1.2.7L15.4 6h2.1A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12.5" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',music:'<svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="7" cy="18" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17" cy="16" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',merch:'<svg viewBox="0 0 24 24"><path d="M6 8h12l1 12H5L6 8zm3-3a3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',explore:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',live:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".5"/></svg>',profile:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 19a7 7 0 0 1 14 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',videos:'<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 9.5v5l5-2.5-5-2.5z" fill="currentColor"/></svg>',chat:'<svg viewBox="0 0 24 24"><path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v5A2.5 2.5 0 0 1 16.5 14H11l-3.5 3v-3H7.5A2.5 2.5 0 0 1 5 11.5v-5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 17.5V19a1 1 0 0 0 1.5.85L14 17h2.5" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".55"/></svg>',msg:'<svg viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="12" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4.5 7.5 7.5 5.2L19.5 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',game:'<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 13h2.5M9.25 11.5v3M15.2 12.2h.01M17.3 14.2h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'};function St(e,t="rel=0"){const s=String(e||"").trim();if(!s)return"";const i=s.includes("?")?"&":"?";return`${s}${i}${t}`}function ki(){return`<details class="card pikk-rights-notice">
    <summary><strong>Protect your music &amp; beats before release</strong></summary>
    <div>
      <p>Original music may be protected by copyright as soon as it is recorded or otherwise fixed. For U.S. registration, consider both the musical composition and the sound recording. Uploading alone does not register a copyright.</p>
      <p>Release your authorized music through YouTube, Spotify, Apple Music, Amazon Music, Tidal and other legitimate services. Use YouTube Content ID or an authorized rights-management provider only if your work qualifies and you control the exclusive rights for the relevant territories. Distribution is not a guarantee against copying.</p>
      <p>Keep your original masters, producer and beat licenses, sample clearances, collaborator agreements, split sheets and distribution records. A beat or song purchase does not automatically transfer copyright. Do not submit nonexclusive beats or uncleared samples as exclusive references.</p>
      <p>PIKK Shield rights intake will verify evidence and authority before external claims. Today, Shield declarations are device-local drafts, not registration, matching or takedown requests. PIKK cannot guarantee that audio will never be copied or reuploaded.</p>
      <p>Learn more: <a href="https://www.copyright.gov/register/pa-sr.html" target="_blank" rel="noopener noreferrer">U.S. music copyright registration</a> · <a href="https://support.google.com/youtube/answer/1311402" target="_blank" rel="noopener noreferrer">YouTube Content ID eligibility</a> · <a href="#/shield">PIKK Shield</a> · <a href="#/terms">Draft PIKK policy</a>.</p>
    </div>
  </details>`}const td="#/terms?s=security",sd="PIKK aims to protect personal information, but no online service can guarantee absolute security. By creating an account, you acknowledge that unauthorized access, cyberattacks and data breaches may occur. To the extent permitted by applicable law, PIKK and its owners seek to limit liability for losses caused by third-party attacks beyond PIKK’s reasonable control. Nothing in this notice waives rights or remedies that cannot lawfully be waived, excuses PIKK from its own applicable legal obligations, or limits liability where prohibited. PIKK will investigate security incidents and provide notifications when required by law.";function id(){return`<section class="card pikk-legal-section" aria-label="Security and data breach notice" data-signup-security-notice>
      <h3>Security &amp; Data Breach Notice</h3>
      <p class="muted">Draft — pending legal review. ${sd}</p>
      <p><a href="${td}">Security &amp; Limitation of Liability</a> · <a href="#/terms">Terms (draft)</a> · <a href="#/privacy">Privacy (draft)</a></p>
    </section>`}const ka='<span class="chip pikk-legal-draft">Draft — pending legal review</span>';function fm(){return L("Terms",`
    <div class="card"><p class="kicker">PIKK Terms of Service</p>${ka}<p>Full Terms ship before public launch. See also <a href="#/guidelines">Community Guidelines</a> and <a href="#/privacy">Privacy</a>.</p></div>
    <section class="card pikk-legal-section" id="terms-security" aria-labelledby="terms-security-h">
      <h2 id="terms-security-h">Security &amp; Data Breach / Limitation of Liability</h2>${ka}
      <p>${sd}</p>
    </section>
    <section class="card pikk-legal-section" id="terms-music-rights" aria-labelledby="terms-music-rights-h">
      <h2 id="terms-music-rights-h">Music, Beats &amp; Intellectual Property Protection</h2>${ka}
      <p>Proposed policy: creators retain ownership except where a separate valid agreement transfers or licenses rights. A purchase is not an automatic copyright assignment. Uploaders must have permission for the rights they use. Rights verification and human review must precede external claims.</p>
      <p>PIKK plans a formal U.S. DMCA process, including a designated agent, public reporting instructions, notices and counter-notices, repeat-infringer procedures, appeals and secure review records. Designation and legal review are pending. This page is not an active DMCA agent designation or a final agreement.</p>
      <p><a href="https://www.copyright.gov/dmca-directory/" target="_blank" rel="noopener noreferrer">U.S. Copyright Office designated-agent directory</a></p>
      ${ki()}
    </section>`,{badge:"DRAFT"})}function gm(){return L("Privacy",`
    <div class="card"><p class="kicker">PIKK Privacy</p>${ka}<p>TEST MODE: PIKK account details and some activity are handled by the backend. The full Privacy Policy, including data collection, retention, rights and incident response, requires legal review before public launch.</p>
    <p><a href="${td}">Security &amp; Data Breach / Limitation of Liability</a></p></div>`,{badge:"DRAFT"})}function vm(){typeof location<"u"&&/[?&]s=security\b/.test(location.hash)&&setTimeout(()=>{var e;return(e=document.getElementById("terms-security"))==null?void 0:e.scrollIntoView({block:"start"})},50)}const Wr=Object.freeze(["Long-form","Documentaries","Reactions","Tennis","Sports","Podcasts","Tutorials","Comedy","News & Commentary","Travel","Gaming","Food & Cooking","Technology"]),fe=[{id:"dirty-money",title:"Dirty Money ft. Lil Baby",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=-rHDLWfiuDI",embed:"https://www.youtube.com/embed/-rHDLWfiuDI"},{id:"93",title:"93 ft. DaBaby",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=zC0BYFxs5W0",embed:"https://www.youtube.com/embed/zC0BYFxs5W0"},{id:"no-love",title:"No Love ft. YFN Lucci",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=6pCVEIE9pB8",embed:"https://www.youtube.com/embed/6pCVEIE9pB8"},{id:"bouquet",title:"Bouquet",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=DTe4OiX2otg",embed:"https://www.youtube.com/embed/DTe4OiX2otg"},{id:"where-im-from",title:"Where I'm From ft. Tee Grizzley",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=BH7_Ttk86eQ",embed:"https://www.youtube.com/embed/BH7_Ttk86eQ"},{id:"gang-ties",title:"Gang Ties",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=0ikbrk901Kc",embed:"https://www.youtube.com/embed/0ikbrk901Kc"},{id:"go-2-work",title:"Go 2 Work",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=gRq8c2i4ESM",embed:"https://www.youtube.com/embed/gRq8c2i4ESM"},{id:"ramen-noodles",title:"Ramen Noodles",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=YNCdtAC273M",embed:"https://www.youtube.com/embed/YNCdtAC273M"},{id:"men-in-blacc",title:"Men In Blacc",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=MKyw-hzxQWY",embed:"https://www.youtube.com/embed/MKyw-hzxQWY"},{id:"king-city",title:"King City",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=wyNJYUqpRFM",embed:"https://www.youtube.com/embed/wyNJYUqpRFM"},{id:"in-her-bag",title:"In Her Bag",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=Dux8rm-pzRg",embed:"https://www.youtube.com/embed/Dux8rm-pzRg"},{id:"lonely",title:"Lonely",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=IVnDjPJ8dRg",embed:"https://www.youtube.com/embed/IVnDjPJ8dRg"},{id:"they-aint-coming-home",title:"They Ain't Coming Home",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=Yi4uBFkn0-o",embed:"https://www.youtube.com/embed/Yi4uBFkn0-o"},{id:"mind-on-a-licc",title:"Mind On A Licc",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=sADinuRcRr4",embed:"https://www.youtube.com/embed/sADinuRcRr4"},{id:"dbs-mix",title:"DatBoiSkeet Mix",artist:"DatBoiSkeet",category:"Mixes",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t",embed:"https://www.youtube.com/embed/videoseries?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t",openLink:"https://www.youtube.com/playlist?list=RDEMDYIvPhQWVGU3Zf3gcxT_4w"},{id:"on-the-radar",title:"On The Radar Interview — Talk of The Town",artist:"DatBoiSkeet",category:"Interviews",youtube:"https://www.youtube.com/watch?v=6IFiHo5HrdE",embed:"https://www.youtube.com/embed/6IFiHo5HrdE"}],Yr=[{id:"dbs-mix",title:"DatBoiSkeet Mix",blurb:"Official channel Music Videos playlist embed (stable). YouTube Radio Mix link kept as Play on YouTube — RD mixes often fail to embed.",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t",embed:"https://www.youtube.com/embed/videoseries?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t",openLink:"https://www.youtube.com/playlist?list=RDEMDYIvPhQWVGU3Zf3gcxT_4w",source:"channel-pl-music-videos + user-t96u openLink"}],fr=[{id:"pl-music-videos",title:"DatBoiSkeet Music Videos",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t"},{id:"pl-interviews",title:"DatBoiSkeet Interviews",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQHoRjRTD58TpLGqm0XMsa7U"},{id:"pl-vlogs",title:"DatBoiSkeet Vlogs",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQEqroQ8LYGLgpDfzK3pyutQ"}],bm=[{category:"Interviews",title:"Off The Porch (no verified DatBoiSkeet YouTube URL yet — add via Admin)"},{category:"Behind the Scenes",title:"BTS clips (coming soon)"},{category:"Exclusive Videos",title:"Vault / member exclusives (coming soon)"}],$e={youtube:"https://www.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA",youtubeHandle:"https://www.youtube.com/@DatBoiSkeet1",youtubeMusic:"https://music.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA",spotify:"https://open.spotify.com/artist/0Po64h8VleQOR97okM68zh",apple:"https://music.apple.com/us/artist/datboiskeet/1270542870"},kt=[{id:"stream-dirty-money",title:"Dirty Money (feat. Lil Baby)",artist:"DatBoiSkeet",type:"single",year:2018,albumNote:"From Broke Is the Root of All Evil",cover:"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2a/7a/67/2a7a676e-af85-489e-55fd-2bae2793948b/datboiskeet-bitroae-cover-3000px.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/track/17Pw88uBIWpgOVCfhEyszG",apple:"https://music.apple.com/us/song/dirty-money-feat-lil-baby/1395681218",youtubeMusic:"https://music.youtube.com/watch?v=-rHDLWfiuDI",youtube:"https://www.youtube.com/watch?v=-rHDLWfiuDI"}},{id:"stream-93",title:"93 (feat. DaBaby)",artist:"DatBoiSkeet",type:"single",year:2019,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/19/60/5f/19605f4c-7014-6dbc-ca18-baa2a672c697/194923194110.png/600x600bb.jpg",links:{spotify:"https://open.spotify.com/track/3gKwZybDOkUoz2wXquDHVZ",apple:"https://music.apple.com/us/album/93-feat-da-baby-single/1493456214",youtubeMusic:"https://music.youtube.com/watch?v=zC0BYFxs5W0",youtube:"https://www.youtube.com/watch?v=zC0BYFxs5W0"}},{id:"stream-no-love",title:"No Love (feat. YFN Lucci)",artist:"DatBoiSkeet",type:"single",year:2017,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/49/e5/62/49e56292-e427-3992-84bd-ead0b06fb06a/artwork.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/track/2KqnCXMM0lAMlEv1fDN63o",apple:"https://music.apple.com/us/album/no-love-feat-yfn-lucci-single/1317778810",youtubeMusic:"https://music.youtube.com/watch?v=6pCVEIE9pB8",youtube:"https://www.youtube.com/watch?v=6pCVEIE9pB8"}},{id:"stream-broke",title:"Broke Is the Root of All Evil",artist:"DatBoiSkeet",type:"album",year:2018,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2a/7a/67/2a7a676e-af85-489e-55fd-2bae2793948b/datboiskeet-bitroae-cover-3000px.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/album/51j6ReXYreCDV0ZwtPdj1Q",apple:"https://music.apple.com/us/album/broke-is-the-root-of-all-evil/1395680910",youtubeMusic:"https://music.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA"}},{id:"stream-talk",title:"Talk of the Town",artist:"DatBoiSkeet",type:"album",year:2020,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f6/0d/a0/f60da0bf-c3de-8b12-5cd8-e8c1d3c2053b/artwork.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/album/4OY5rM0TBPDsC4n8Dka4Gr",apple:"https://music.apple.com/us/album/talk-of-the-town/1541180619",youtubeMusic:"https://music.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA"}},{id:"stream-said-you-love-me",title:"Said You Love Me",artist:"DatBoiSkeet",type:"single",year:2025,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f4/4f/6b/f44f6b18-dff9-0486-e6e6-a615724e02fe/artwork.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/album/7FhoRIzhuGgmt2pZlWMc5c",apple:"https://music.apple.com/us/album/said-you-love-me-single/1835164001",youtubeMusic:"https://music.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA"}}],Ls=[{id:"long-story-short",title:"Long Story Short",artist:"DatBoiSkeet",cover:"/music/01_Long_Story_Short_Coming_Soon.jpg",status:"Coming Soon",order:1},{id:"ladies-only",title:"Ladies Only",artist:"DatBoiSkeet",cover:"/music/02_Ladies_Only_Coming_Soon.jpg",status:"Coming Soon",order:2}],ym=[{id:"vault-long-story-short",title:"Long Story Short (Vault Preview)",artist:"DatBoiSkeet",cover:"/music/01_Long_Story_Short_Coming_Soon.jpg",tier:"skeet+",status:"Coming Soon"},{id:"vault-ladies-only",title:"Ladies Only (Vault Exclusive)",artist:"DatBoiSkeet",cover:"/music/02_Ladies_Only_Coming_Soon.jpg",tier:"backstage",status:"Coming Soon"}],rl=[{id:"long-story-short",title:"Long Story Short",artist:"DatBoiSkeet",cover:"/music/01_Long_Story_Short_Coming_Soon.jpg",price:1.29,status:"Coming Soon"},{id:"ladies-only",title:"Ladies Only",artist:"DatBoiSkeet",cover:"/music/02_Ladies_Only_Coming_Soon.jpg",price:1.29,status:"Coming Soon"}],Ue=[{id:"hat-716-orange",name:"716 Buffalo Braves Snapback (Black/Orange)",price:30,category:"Hats",image:"/merch/01_black_orange_716_hat.jpeg",shopUrl:"https://foreignx-change.com"},{id:"hat-716-blue",name:"716 Buffalo Hat (Blue/Red)",price:30,category:"Hats",image:"/merch/02_blue_red_716_hat.jpeg",shopUrl:"https://foreignx-change.com"},{id:"jacket-blue",name:"Buffalo Sports Varsity Jacket (Blue/White)",price:200,category:"Jackets",image:"/merch/03_blue_buffalo_jacket.jpeg",shopUrl:"https://foreignx-change.com"},{id:"jacket-black",name:"Foreign X-Change Buffalo Varsity (Black/White)",price:200,category:"Jackets",image:"/merch/07_black_buffalo_jacket.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-fx-back",name:"Foreign X-Change Graphic Tee (Back)",price:65,category:"Shirts",image:"/merch/04_black_fx_tee_back_screenshot.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-fx-front",name:"Foreign X-Change Text Tee (Front)",price:65,category:"Shirts",image:"/merch/05_black_fx_tee_front_screenshot.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-ptsd",name:"PTSD Tee (Black)",price:65,category:"Shirts",image:"/merch/06_black_ptsd_tee.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-abstract",name:"Abstract FX Tee (White)",price:65,category:"Shirts",image:"/merch/08_white_abstract_fx_tee.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-dealer",name:"Support Your Local Dealer Tee (Navy)",price:65,category:"Shirts",image:"/merch/09_navy_dealer_tee.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-skulls",name:"Skulls FX Tee (White)",price:65,category:"Shirts",image:"/merch/10_white_skulls_tee.jpeg",shopUrl:"https://foreignx-change.com"}],wa=[{id:"frame-chrome-crown",name:"Chrome Crown",category:"frames",rarity:"legendary",price:12.99,emoji:"👑"},{id:"frame-iced-out",name:"Iced Out",category:"frames",rarity:"epic",price:9.99,emoji:"💎"},{id:"frame-trap-flame",name:"Trap Flame",category:"frames",rarity:"epic",price:7.99,emoji:"🔥"},{id:"frame-rodeo-gold",name:"Rodeo Gold",category:"frames",rarity:"rare",price:5.99,emoji:"🤠"},{id:"frame-rose-petals",name:"Rose Petals",category:"frames",rarity:"rare",price:4.99,emoji:"🌹"},{id:"fx-bass-pulse",name:"Bass Pulse",category:"effects",rarity:"epic",price:8.99,emoji:"🎵"},{id:"fx-snowfall",name:"Snowfall",category:"effects",rarity:"rare",price:5.99,emoji:"❄️"},{id:"fx-city-lights",name:"City Lights",category:"effects",rarity:"epic",price:7.99,emoji:"🌃"},{id:"fx-holo-glitch",name:"Holographic Glitch",category:"effects",rarity:"legendary",price:14.99,emoji:"✨"},{id:"ban-skyline",name:"City Skyline",category:"banners",rarity:"rare",price:4.99,emoji:"🏙️"},{id:"ban-studio",name:"Studio Booth",category:"banners",rarity:"rare",price:4.99,emoji:"🎙️"},{id:"ban-arena",name:"Arena Lights",category:"banners",rarity:"epic",price:6.99,emoji:"🏟️"},{id:"ban-chrome",name:"Luxury Chrome",category:"banners",rarity:"legendary",price:11.99,emoji:"🪞"},{id:"name-chrome",name:"Chrome Name",category:"name styles",rarity:"epic",price:6.99,emoji:"🅰️"},{id:"name-neon",name:"Neon Name",category:"name styles",rarity:"rare",price:3.99,emoji:"💜"},{id:"name-varsity",name:"Bold Varsity",category:"name styles",rarity:"rare",price:3.99,emoji:"🏟️"},{id:"name-western",name:"Western Script",category:"name styles",rarity:"epic",price:5.99,emoji:"🏜️"},{id:"badge-dayone",name:"Day One (cosmetic style)",category:"badges",rarity:"rare",price:2.99,emoji:"1️⃣"},{id:"badge-topfan",name:"Top Fan (cosmetic style)",category:"badges",rarity:"epic",price:4.99,emoji:"⭐"},{id:"badge-backstage",name:"Backstage Glow",category:"badges",rarity:"epic",price:5.99,emoji:"🎫"}],km=[{id:"all",label:"All"},{id:"frames",label:"Frames"},{id:"effects",label:"Effects"},{id:"banners",label:"Banners"},{id:"name styles",label:"Name styles"},{id:"badges",label:"Badges"}],Jr=[{id:"skeet",name:"PIKK+",price:3.99,blurb:"Early releases · basic Vault"},{id:"backstage",name:"Backstage",price:7.99,blurb:"Deeper Vault · studio lives · listening rooms"},{id:"inner",name:"Inner Circle",price:12.99,blurb:"VIP drops · private Q&As · Inner Circle rooms"}],wm=[{label:"Long Story Short",src:"/music/01_Long_Story_Short_Coming_Soon.jpg"},{label:"Ladies Only",src:"/music/02_Ladies_Only_Coming_Soon.jpg"},{label:"716 Orange Hat",src:"/merch/01_black_orange_716_hat.jpeg"},{label:"716 Blue Hat",src:"/merch/02_blue_red_716_hat.jpeg"},{label:"Blue Jacket",src:"/merch/03_blue_buffalo_jacket.jpeg"},{label:"PTSD Tee",src:"/merch/06_black_ptsd_tee.jpeg"}],Sm=[{route:"/explore",title:"Explore",blurb:"Discover DatBoiSkeet · creators · drops"},{route:"/music",title:"Music",blurb:"Long Story Short · Ladies Only · Vault"},{route:"/videos",title:"Videos",blurb:"Official music videos"},{route:"/posts",title:"Posts",blurb:"Text · Picture · Short · Video"},{route:"/shorts",title:"Shorts",blurb:"Under Posts · quick clips"},{route:"/live",title:"Live",blurb:"Go live · TEST MODE demo"},{route:"/shop",title:"PIKK Shop",blurb:"Foreign X-Change merch · external checkout"},{route:"/community",title:"PIKK Lounge",blurb:"Artist-owned rooms · Phase 2"},{route:"/music",title:"Vault",blurb:"Member exclusives · Coming Soon",hash:"vault"},{route:"/marketplace",title:"Marketplace",blurb:"Brand ads & sponsored offers"},{route:"/missions",title:"Missions",blurb:"Clipper promo campaigns"},{route:"/clippers",title:"Clippers",blurb:"Apply · cut clips · earn"}],$m=[{id:"home",label:"Home",href:"#/home"},{id:"explore",label:"Explore",href:"#/explore"},{id:"profile",label:"Profile / Sign in",href:"#/profile"},{id:"watch",label:"Watch",links:[{href:"#/videos",label:"Videos"},{href:"#/live",label:"Live"},{href:"#/openmic",label:"Open Mic / Talent Discovery (24/7)"},{href:"#/spotlight",label:"Spotlight (24/7)"},{href:"#/multiguest",label:"Multi-Guest Live"}]},{id:"music",label:"Music",links:[{href:"#/music",label:"Music & Vault"}]},{id:"social",label:"Social",links:[{href:"#/posts",label:"Posts"},{href:"#/posts?compose=1",label:"Post · Text / Picture / Short / Video"},{href:"#/shorts",label:"Shorts (in Posts)"},{href:"#/notifications",label:"Notifications"},{href:"#/connect",label:"Connect"},{href:"#/dating",label:"Dating & Connections"},{href:"#/community",label:"Community / Lounge"}]},{id:"messages",label:"Messages",href:"#/messages"},{id:"games",label:"Games",links:[{href:"#/games",label:"PIKK Arcade · 15 Games Coming Soon"},{href:"#/blockwars",label:"Block Wars · Coming Soon"}]},{id:"shop",label:"Shop",links:[{href:"#/merch",label:"Foreign X-Change Merch"},{href:"#/marketplace",label:"Marketplace"},{href:"#/shop",label:"PIKK Shop"},{href:"#/profile-shop",label:"Profile Shop · cosmetics"}]},{id:"earn",label:"Creators & Earnings",links:[{href:"#/wallet",label:"Wallet"},{href:"#/earnings",label:"Creator Earnings"},{href:"#/missions",label:"Missions"},{href:"#/clippers",label:"Clippers Apply"},{href:"#/share",label:"Share & Earn"},{href:"#/refer",label:"Refer & Earn"},{href:"#/pricing",label:"Pricing (rules & fees)"}]},{id:"account",label:"Account",links:[{href:"#/profile",label:"Profile"},{href:"#/signup",label:"Signup / Creator Apps"},{href:"#/loyalty",label:"Loyalty Club"},{href:"#/fanclubs",label:"Fan Clubs"},{href:"#/guidelines",label:"Community Guidelines"}]},{id:"studio",label:"Studio / Owner",links:[{href:"#/admin",label:"Admin"},{href:"#/phases",label:"Development Phases"},{href:"#/launch",label:"Launch Readiness"}]}];$m.flatMap(e=>e.href?[{href:e.href,label:e.label}]:e.links||[]);const pn=[{href:"#/music",label:"Music",icon:"music"},{href:"#/videos",label:"Videos",icon:"videos"},{href:"#/connect",label:"Connect",icon:"profile"},{href:"#/create",label:"Create",icon:"live",primary:!0},{href:"#/dating",label:"Dating",icon:"heart"},{href:"#/games",label:"Games",icon:"game"},{href:"#/shop",label:"Shop",icon:"merch"}],ad={DEV:!1,VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},nd="dbs_v1",wi=()=>({user:null,profiles:{dbs:{id:"dbs",username:"DatBoiSkeet",bio:"Official DatBoiSkeet · Long Story Short & Ladies Only Coming Soon · Vault · Foreign X-Change",avatar:"/brand/pikk-logo-square.png",followers:[],following:[],verified:!0}},posts:[],comments:{},likes:{},clipperApps:[],creatorSellApps:[],brandApps:[],listings:[],live:null,liveHistory:[],liveSongRequests:[],coins:{balance:0,history:[]},liveGiftLedger:[],liveGbChallengePop:null,threads:{},demoUnreadSeeded:!1,messagePrefs:{allowDMs:!0,allowRequests:!0},notifications:{releases:!0,lives:!0,messages:!0,quietHours:!1},wallet:{balance:0,history:[]},creatorWallet:{available:0,holds:0,threshold:25,verification:"demo_unverified",earnings:[],payouts:[]},catalog:[],missions:[],giftBattles:{active:null,history:[],champions:[],prefs:{invitationsEnabled:!0}},multiGuest:{active:null,history:[]},spotlight:{nowPlaying:null,queue:[],history:[],houseIndex:0},fanClubs:{clubs:[],posts:{},seeded:!1},shareEarn:{platformsLinked:[],challenge:null,submissions:[],rewardsClaimed:[]},referEarn:{code:"",invitees:[],milestonesClaimed:[]},restream:{platforms:{},selected:[],session:null,history:[],ingest:null,campaign:{tier:null,status:"none",enrolledAt:null,cancelledAt:null},campaignConfig:null},loyalty:{points:0,history:[],badges:[],publicVisible:!0,lastActionAt:{},dayCounts:{}},openMic:{applications:[],seeded:!1,houseIndex:0},profileShop:{owned:[],equipped:{},reduceMotion:!1},hotFeed:{lives:[],posts:[],seededLives:!1,seededPosts:!1,seededPostsVer:0},engagementAlerts:[],engagementAlertThresholds:{postScore:10,commentCount:5},postShares:{},splashSeenAt:0,dailyGoals:{app:null,liveByHost:{},history:[]}});function Em(){var e,t,s,i,a,n,o,r,c,d,u,m,p,f,v,b,y,k,S,E,w,A,M,T,$,_,x,O,B,j,R,P,N,G,F,V,W,Y,J,X,ae,Ne,Tt,Xt,pt,It,Zt,ne,Be,ze,ia;try{const aa=localStorage.getItem(nd);if(!aa)return wi();const C=JSON.parse(aa),I=wi();return{...I,...C,profiles:{...I.profiles,...C.profiles||{}},notifications:{...I.notifications,...C.notifications||{}},wallet:{...I.wallet,...C.wallet||{}},creatorWallet:{...I.creatorWallet,...C.creatorWallet||{},earnings:Array.isArray((e=C.creatorWallet)==null?void 0:e.earnings)?C.creatorWallet.earnings:[],payouts:Array.isArray((t=C.creatorWallet)==null?void 0:t.payouts)?C.creatorWallet.payouts:[],available:Number((s=C.creatorWallet)==null?void 0:s.available)||0,holds:Number((i=C.creatorWallet)==null?void 0:i.holds)||0,threshold:Number((a=C.creatorWallet)==null?void 0:a.threshold)>0?Number(C.creatorWallet.threshold):25,verification:((n=C.creatorWallet)==null?void 0:n.verification)==="demo_verified"?"demo_verified":"demo_unverified"},brandApps:C.brandApps||[],listings:Array.isArray(C.listings)?C.listings:[],live:C.live??null,liveHistory:Array.isArray(C.liveHistory)?C.liveHistory:[],liveSongRequests:Array.isArray(C.liveSongRequests)?C.liveSongRequests:[],coins:{balance:Number((o=C.coins)==null?void 0:o.balance)||0,history:Array.isArray((r=C.coins)==null?void 0:r.history)?C.coins.history:[]},liveGiftLedger:Array.isArray(C.liveGiftLedger)?C.liveGiftLedger:[],liveGbChallengePop:C.liveGbChallengePop||null,threads:{...C.threads||{}},demoUnreadSeeded:!!C.demoUnreadSeeded,messagePrefs:{...I.messagePrefs,...C.messagePrefs||{}},catalog:Array.isArray(C.catalog)?C.catalog:[],missions:Array.isArray(C.missions)?C.missions:[],giftBattles:{...I.giftBattles,...C.giftBattles||{},history:Array.isArray((c=C.giftBattles)==null?void 0:c.history)?C.giftBattles.history:[],champions:Array.isArray((d=C.giftBattles)==null?void 0:d.champions)?C.giftBattles.champions:[],prefs:{...I.giftBattles.prefs,...((u=C.giftBattles)==null?void 0:u.prefs)||{}},active:((m=C.giftBattles)==null?void 0:m.active)??null},multiGuest:{...I.multiGuest,...C.multiGuest||{},history:Array.isArray((p=C.multiGuest)==null?void 0:p.history)?C.multiGuest.history:[],active:((f=C.multiGuest)==null?void 0:f.active)??null},fanClubs:{...I.fanClubs,...C.fanClubs||{},clubs:Array.isArray((v=C.fanClubs)==null?void 0:v.clubs)?C.fanClubs.clubs:[],posts:(b=C.fanClubs)!=null&&b.posts&&typeof C.fanClubs.posts=="object"?C.fanClubs.posts:{},seeded:!!((y=C.fanClubs)!=null&&y.seeded)},shareEarn:{...I.shareEarn,...C.shareEarn||{},platformsLinked:Array.isArray((k=C.shareEarn)==null?void 0:k.platformsLinked)?C.shareEarn.platformsLinked:[],challenge:((S=C.shareEarn)==null?void 0:S.challenge)??null,submissions:Array.isArray((E=C.shareEarn)==null?void 0:E.submissions)?C.shareEarn.submissions:[],rewardsClaimed:Array.isArray((w=C.shareEarn)==null?void 0:w.rewardsClaimed)?C.shareEarn.rewardsClaimed:[]},referEarn:{...I.referEarn,...C.referEarn||{},code:typeof((A=C.referEarn)==null?void 0:A.code)=="string"?C.referEarn.code:"",invitees:Array.isArray((M=C.referEarn)==null?void 0:M.invitees)?C.referEarn.invitees:[],milestonesClaimed:Array.isArray((T=C.referEarn)==null?void 0:T.milestonesClaimed)?C.referEarn.milestonesClaimed:[]},restream:{...I.restream,...C.restream||{},platforms:($=C.restream)!=null&&$.platforms&&typeof C.restream.platforms=="object"?C.restream.platforms:{},selected:Array.isArray((_=C.restream)==null?void 0:_.selected)?C.restream.selected:[],session:((x=C.restream)==null?void 0:x.session)??null,history:Array.isArray((O=C.restream)==null?void 0:O.history)?C.restream.history:[],ingest:((B=C.restream)==null?void 0:B.ingest)??null,campaign:{...I.restream.campaign,...((j=C.restream)==null?void 0:j.campaign)||{}},campaignConfig:((R=C.restream)==null?void 0:R.campaignConfig)??null},loyalty:{...I.loyalty,...C.loyalty||{},points:Number((P=C.loyalty)==null?void 0:P.points)||0,history:Array.isArray((N=C.loyalty)==null?void 0:N.history)?C.loyalty.history:[],badges:Array.isArray((G=C.loyalty)==null?void 0:G.badges)?C.loyalty.badges:[],publicVisible:((F=C.loyalty)==null?void 0:F.publicVisible)===void 0?!0:!!C.loyalty.publicVisible,lastActionAt:(V=C.loyalty)!=null&&V.lastActionAt&&typeof C.loyalty.lastActionAt=="object"?C.loyalty.lastActionAt:{},dayCounts:(W=C.loyalty)!=null&&W.dayCounts&&typeof C.loyalty.dayCounts=="object"?C.loyalty.dayCounts:{}},openMic:{...I.openMic,...C.openMic||{},applications:Array.isArray((Y=C.openMic)==null?void 0:Y.applications)?C.openMic.applications:[],seeded:!!((J=C.openMic)!=null&&J.seeded),houseIndex:typeof((X=C.openMic)==null?void 0:X.houseIndex)=="number"?C.openMic.houseIndex:0},profileShop:{...I.profileShop,...C.profileShop||{},owned:Array.isArray((ae=C.profileShop)==null?void 0:ae.owned)?C.profileShop.owned:[],equipped:(Ne=C.profileShop)!=null&&Ne.equipped&&typeof C.profileShop.equipped=="object"?C.profileShop.equipped:{},reduceMotion:!!((Tt=C.profileShop)!=null&&Tt.reduceMotion)},hotFeed:{...I.hotFeed,...C.hotFeed||{},lives:Array.isArray((Xt=C.hotFeed)==null?void 0:Xt.lives)?C.hotFeed.lives:[],posts:Array.isArray((pt=C.hotFeed)==null?void 0:pt.posts)?C.hotFeed.posts:[],seededLives:!!((It=C.hotFeed)!=null&&It.seededLives),seededPosts:!!((Zt=C.hotFeed)!=null&&Zt.seededPosts),seededPostsVer:Number((ne=C.hotFeed)==null?void 0:ne.seededPostsVer)||0},engagementAlerts:Array.isArray(C.engagementAlerts)?C.engagementAlerts:[],postShares:C.postShares&&typeof C.postShares=="object"?C.postShares:{},creatorSellApps:Array.isArray(C.creatorSellApps)?C.creatorSellApps:[],dailyGoals:{...I.dailyGoals,...C.dailyGoals||{},app:((Be=C.dailyGoals)==null?void 0:Be.app)??null,liveByHost:(ze=C.dailyGoals)!=null&&ze.liveByHost&&typeof C.dailyGoals.liveByHost=="object"?C.dailyGoals.liveByHost:{},history:Array.isArray((ia=C.dailyGoals)==null?void 0:ia.history)?C.dailyGoals.history:[]}}}catch{return wi()}}function q(e){localStorage.setItem(nd,JSON.stringify(e))}let h=Em();function D(){return h}function ol(e){return h={...h,...e},q(h),h}function xm(e){return h=e(h)||h,q(h),h}function Ct(e){e&&(h={...h,profiles:{...h.profiles,[e.id]:{id:e.id,username:e.username,bio:e.bio||"",avatar:e.avatar||"",followers:e.followers||[],following:e.following||[],memberships:e.memberships||{},verified:!!e.verified}}})}function fs(e){return e?h.user&&h.user.id===e?h.user:h.profiles[e]||null:null}function ll(e){const t=fs(e);return t?(t.followers||[]).map(s=>fs(s)||{id:s,username:s}).filter(Boolean):[]}function gr(e){const t=fs(e);return t?(t.following||[]).map(s=>fs(s)||{id:s,username:s}).filter(Boolean):[]}function rd(){if(h.posts.length)return;const e=[{id:"p1",userId:"dbs",username:"DatBoiSkeet",text:"Long Story Short — cover is up. Coming Soon on DBS Music. Stay ready.",image:"/music/01_Long_Story_Short_Coming_Soon.jpg",at:Date.now()-864e5*2},{id:"p2",userId:"dbs",username:"DatBoiSkeet",text:"Foreign X-Change — hats, tees & jackets. Checkout on ForeignX-Change.com (not inside DBS).",image:"/merch/01_black_orange_716_hat.jpeg",at:Date.now()-864e5},{id:"p3",userId:"dbs",username:"DatBoiSkeet",text:"Ladies Only — cover art live. Official playback unlocks when the single drops.",image:"/music/02_Ladies_Only_Coming_Soon.jpg",at:Date.now()-864e5*3},{id:"p4",userId:"dbs",username:"DatBoiSkeet",text:"716 Buffalo Braves snapback on Foreign X-Change — shop the external store.",image:"/merch/02_blue_red_716_hat.jpeg",at:Date.now()-864e5*4}];h={...h,posts:e,likes:{p1:[],p2:[],p3:[],p4:[]},comments:{p1:[],p2:[],p3:[],p4:[]}},q(h)}function ji(e){const t=(e||"Fan").trim().slice(0,24)||"Fan",s="u_"+t.toLowerCase().replace(/\W+/g,"_")+"_"+Date.now().toString(36),i={id:s,username:t,bio:"DBS fan · local demo account (TEST MODE)",avatar:"",followers:[],following:["dbs"],membership:null,memberships:{skeetPlus:!1,backstage:!1,innerCircle:!1},purchasedTracks:[],createdAt:Date.now()},a=h.profiles.dbs||wi().profiles.dbs,n=new Set(a.followers||[]);return n.add(s),h={...h,user:i,profiles:{...h.profiles,dbs:{...a,followers:[...n]}}},Ct(i),q(h),i}function Cm(){as={...Ai},h={...h,user:null},q(h)}function Is(e){if(!(e!=null&&e.id)||!(e!=null&&e.handle))return null;const t=h.user&&h.user.id===e.id?h.user:{},s={...t,id:e.id,username:e.display_name||e.handle,handle:e.handle,email:e.email||"",emailVerified:!!e.email_verified,authSource:"backend",bio:e.bio!==void 0?String(e.bio||"").slice(0,280):t.bio||"",avatar:e.avatar_url!==void 0?String(e.avatar_url||""):t.avatar||"",followers:t.followers||[],following:t.following||[],membership:t.membership??null,memberships:t.memberships||{skeetPlus:!1,backstage:!1,innerCircle:!1},purchasedTracks:t.purchasedTracks||[],createdAt:t.createdAt||Date.now()};return h={...h,user:s},Ct(s),q(h),s}function ls(){Qr=[],as={...Ai},h={...h,user:null},q(h)}function Am({bio:e,avatar:t,username:s}){const i=h.user;if(!i)return{error:"signin"};const a={...i,bio:e!==void 0?String(e).slice(0,280):i.bio,avatar:t!==void 0?String(t).trim():i.avatar,username:s!==void 0&&String(s).trim().slice(0,24)||i.username};return h={...h,user:a},Ct(a),q(h),a}function mn(e,t=!0){const s=h.user;if(!s)return{error:"signin"};if(Hs())return{error:"server_authoritative",membership:Wt()};let i=s.membership??null;const a=d=>d==="skeet"||d==="skeetPlus"||d==="skeet+"?"skeet+":d==="backstage"?"backstage":d==="inner"||d==="innerCircle"?"inner":null,n={null:0,"skeet+":1,backstage:2,inner:3},o=a(e);t?o&&(i=o):i=null;const r={skeetPlus:n[i||"null"]>=1,backstage:n[i||"null"]>=2,innerCircle:n[i||"null"]>=3},c={...s,membership:i,memberships:r};return h={...h,user:c},Ct(c),q(h),c}function Hs(){const e=typeof import.meta<"u"&&ad||{};return!!(typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"&&window.__PIKK_API_BASE__.trim()||String(e.VITE_PIKK_API_BASE||"").trim())}const Ai=Object.freeze({status:"inactive",plan:null,authoritative:!0,userId:null,billing_configured:!1,activation:"not_available",source:"none",billing_reason:null,subscription_status:null,current_period_end:null,cancel_at_period_end:!1,entitlements:null,entitlement_policy:"unconfigured"});let as={...Ai};function ui(e,{userId:t=null}={}){if(!e||typeof e!="object")return as={...Ai},{...as};const s=e.status==="active"&&typeof e.plan=="string"&&!!e.plan;return as={...Ai,status:s?"active":"inactive",plan:s?e.plan:null,userId:t?String(t):null,billing_configured:e.billing_configured===!0,activation:typeof e.activation=="string"?e.activation:"not_available",source:typeof e.source=="string"?e.source:"none",billing_reason:typeof e.billing_reason=="string"?e.billing_reason:null,subscription_status:typeof e.subscription_status=="string"?e.subscription_status:null,current_period_end:typeof e.current_period_end=="string"?e.current_period_end:null,cancel_at_period_end:e.cancel_at_period_end===!0,entitlements:e.entitlements&&typeof e.entitlements=="object"?{...e.entitlements}:null,entitlement_policy:typeof e.entitlement_policy=="string"?e.entitlement_policy:"unconfigured"},{...as}}function Sa(){return{...as}}function Wt(){if(Hs())return null;const e=h.user;if(!e)return null;if(e.membership)return e.membership;const t=e.memberships||{};return t.innerCircle?"inner":t.backstage?"backstage":t.skeetPlus?"skeet+":null}function vr(e="skeet"){const t=Wt(),s={null:0,"skeet+":1,backstage:2,inner:3},i=e==="backstage"?2:e==="inner"?3:1;return(s[t||"null"]||0)>=i}function Tm(e){const t=h.user;if(!t)return{error:"signin"};const s=new Set(t.purchasedTracks||[]);s.add(e);const i={...t,purchasedTracks:[...s]};return h={...h,user:i},Ct(i),q(h),i}function cl({text:e,image:t,mediaType:s,mediaUrl:i}){const a=h.user;if(!a)throw new Error("Sign in required");const n="p_"+Date.now().toString(36),o=["picture","short","video","image","text"].includes(s)?s==="image"?"picture":s:t?"picture":"text",r={id:n,userId:a.id,username:a.username,text:(e||"").trim(),image:(t||"").trim(),mediaType:o==="text"&&!(t||"").trim()?"text":o,mediaUrl:(i||"").trim(),at:Date.now()};return h={...h,posts:[r,...h.posts],likes:{...h.likes,[n]:[]},comments:{...h.comments,[n]:[]}},q(h),r}function Im(e){const t=h.user;if(!t)return{error:"signin"};const s=new Set(h.likes[e]||[]);s.has(t.id)?s.delete(t.id):s.add(t.id),h={...h,likes:{...h.likes,[e]:[...s]}},q(h);try{Xe()}catch{}return{count:s.size,liked:s.has(t.id)}}function Pm(e,t){const s=h.user;if(!s)return{error:"signin"};const i={id:"c_"+Date.now().toString(36),userId:s.id,username:s.username,text:t.trim(),at:Date.now()},a=h.comments[e]||[];h={...h,comments:{...h.comments,[e]:[...a,i]}},q(h);try{Xe()}catch{}return i}function hn(e){const t=h.user;if(!t)return{error:"signin"};if(e===t.id)return{error:"self"};if(t.following.includes(e))return t;const s={...t,following:[...t.following,e]},i={...h.profiles},a=i[e]||fs(e);if(a){const n=new Set(a.followers||[]);n.add(t.id),i[e]={...a,followers:[...n]}}return h={...h,user:s,profiles:i},Ct(s),q(h),s}function fn(e){const t=h.user;if(!t)return{error:"signin"};const s={...t,following:(t.following||[]).filter(n=>n!==e)},i={...h.profiles},a=i[e]||fs(e);return a&&(i[e]={...a,followers:(a.followers||[]).filter(n=>n!==t.id)}),h={...h,user:s,profiles:i},Ct(s),q(h),s}function Mm(e){const t={id:"clip_"+Date.now().toString(36),...e,status:"pending",at:Date.now()};return h={...h,clipperApps:[t,...h.clipperApps]},q(h),t}function Lm(e){const t=e||{},s=String(t.name||"").trim().slice(0,80),i=String(t.contact||t.email||t.handle||"").trim().slice(0,120),a=String(t.sells||"both").trim().slice(0,40),n=!!t.agreed;if(!s||!i)return{error:"missing"};if(!n)return{error:"rules"};const o={id:"csa_"+Date.now().toString(36),name:s,contact:i,sells:["music","merch","both"].includes(a)?a:"both",agreed:!0,status:"pending",at:Date.now()},r=[o,...h.creatorSellApps||[]].slice(0,40);return h={...h,creatorSellApps:r},q(h),{ok:!0,app:o}}function od(e,t){if(!["pending","approved","rejected","waitlisted"].includes(t))return{error:"bad_status"};const i=h.clipperApps.map(a=>a.id===e?{...a,status:t,reviewedAt:Date.now()}:a);return h={...h,clipperApps:i},q(h),i.find(a=>a.id===e)}function Wn(e){h={...h,notifications:{...h.notifications,...e}},q(h)}function _m(){h={...h,splashSeenAt:Date.now()},q(h)}function Dm(){return!h.splashSeenAt}let Qr=[];function dl(e){Qr=Array.isArray(e)?e.map(String):[]}function Fi(){const e=typeof import.meta<"u"&&ad||{},t=typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"&&window.__PIKK_API_BASE__.trim()||String(e.VITE_PIKK_API_BASE||"").trim();return e.DEV===!0&&!t}function te(){return Qr.includes("admin")?!0:Fi()&&!!(h.user&&h.user.role==="admin")}function gn(e=!0){if(e&&!Fi())return{error:"staff_only"};const t=h.user;if(!t)return{error:"signin"};const s={...t,role:e?"admin":"fan"};return h={...h,user:s},Ct(s),q(h),s}function ld(){var r;const e=h.posts||[],t=h.clipperApps||[],s={pending:0,approved:0,rejected:0,waitlisted:0};t.forEach(c=>{const d=c.status||"pending";s[d]!==void 0?s[d]+=1:s.pending+=1});let i=0;Object.values(h.likes||{}).forEach(c=>{i+=(c||[]).length});let a=0;Object.values(h.comments||{}).forEach(c=>{a+=(c||[]).length});let n=0;h.user&&(h.user.membership||(r=h.user.memberships)!=null&&r.skeetPlus)&&(n+=1),Object.values(h.profiles||{}).forEach(c=>{var d,u;c.id!==((d=h.user)==null?void 0:d.id)&&(c.membership||(u=c.memberships)!=null&&u.skeetPlus)&&(n+=1)});const o=h.catalog||[];return{posts:e.length,likes:i,comments:a,clippers:t.length,clipperByStatus:s,members:n,profiles:Object.keys(h.profiles||{}).length,catalogTotal:o.length,catalogPublished:o.filter(c=>c.published).length}}function cd(e){const t=["spotify","apple","youtubeMusic","youtube","tidal","amazon"],s={};if(!e||typeof e!="object")return s;for(const i of t){const a=String(e[i]||"").trim();(a.startsWith("http://")||a.startsWith("https://"))&&(s[i]=a.slice(0,500))}return s}function cs({publishedOnly:e=!1,types:t=null,includeUnpublishedForAdmin:s=!1}={}){let i=h.catalog||[];if(e?i=i.filter(a=>a.published):s||(i=i.filter(a=>a.published)),t&&t.length){const a=new Set(t);i=i.filter(n=>a.has(n.type))}return[...i].sort((a,n)=>(n.createdAt||0)-(a.createdAt||0))}function Om(e){var i;if(!te())return{error:"forbidden"};const s={id:e.id||"cat_"+Date.now().toString(36),type:e.type,videoCategory:e.type==="video"&&Wr.includes(e.videoCategory)?e.videoCategory:"Admin",title:String(e.title||"").trim().slice(0,120),artist:String(e.artist).trim().slice(0,80),coverRef:e.coverRef||"",mediaRef:e.mediaRef||"",youtube:String(e.youtube||"").trim(),embed:String(e.embed||"").trim(),streamingLinks:cd(e.streamingLinks),published:!!e.published,createdAt:Date.now(),updatedAt:Date.now(),createdBy:((i=h.user)==null?void 0:i.id)||null};return s.title?["song","album","video","picture"].includes(s.type)?(h={...h,catalog:[s,...h.catalog||[]]},q(h),s):{error:"type"}:{error:"title"}}function dd(e,t){if(!te())return{error:"forbidden"};let s=null;const i=(h.catalog||[]).map(a=>{if(a.id!==e)return a;const n={...a,...t,id:a.id,updatedAt:Date.now()};return t&&Object.prototype.hasOwnProperty.call(t,"streamingLinks")&&(n.streamingLinks=cd(t.streamingLinks)),s=n,s});return s?(h={...h,catalog:i},q(h),s):{error:"missing"}}function qm(e,t){return dd(e,{published:!!t})}function Rm(e){if(!te())return{error:"forbidden"};const t=(h.catalog||[]).filter(s=>s.id!==e);return h={...h,catalog:t},q(h),!0}function ul(e,t={}){const s=h.user;if(!s)return{error:"signin"};if(h.live&&!h.live.endedAt)return{error:"already_live",live:h.live};const i={id:"live_"+Date.now().toString(36),hostId:s.id,hostName:s.username,title:(e||"DBS Live · TEST MODE").trim().slice(0,80),category:t.category||"",permissions:t.permissions||null,startedAt:Date.now(),viewers:0,giftsTotal:0,tipsTotal:0,giftLog:[],chat:[{id:"sys1",userId:"system",username:"DBS",text:"Welcome · Follow DatBoiSkeet · TEST MODE (no real stream)",at:Date.now()}],endedAt:null};return h={...h,live:i},q(h),i}function Km(){if(!h.live||h.live.endedAt)return h.live;const e={...h.live,endedAt:Date.now()},t=[e,...h.liveHistory||[]].slice(0,20);return h={...h,live:e,liveHistory:t},q(h),e}function Nm(e){const t=h.user;if(!t)return{error:"signin"};if(!h.live||h.live.endedAt)return{error:"offline"};const s={id:"lc_"+Date.now().toString(36),userId:t.id,username:t.username,text:String(e||"").trim().slice(0,280),at:Date.now()};if(!s.text)return{error:"empty"};const i={...h.live,chat:[...h.live.chat||[],s]};return h={...h,live:i},q(h),s}function Bm({kind:e="tip",amount:t=1,label:s=""}={}){var m;const i=h.user;if(!i)return{error:"signin"};if(!h.live||h.live.endedAt)return{error:"offline"};const a=Math.max(.5,Number(t)||1),n=e==="gift"?"gift":"tip",o=((m=h.wallet)==null?void 0:m.balance)||0;let r=h.wallet||{balance:0,history:[]};o>=a&&(r={balance:+(o-a).toFixed(2),history:[...r.history||[],{at:Date.now(),amount:-a,note:`Live ${n} · ${h.live.title}`}]});const c={id:"lg_"+Date.now().toString(36),userId:i.id,username:i.username,kind:n,amount:a,label:(s||(n==="gift"?"🔥 Fire":"Tip")).slice(0,40),at:Date.now()},d={id:"lc_"+Date.now().toString(36)+"g",userId:i.id,username:i.username,text:n==="gift"?`sent ${c.label} ($${a.toFixed(2)}) · TEST MODE`:`tipped $${a.toFixed(2)} · TEST MODE`,at:Date.now(),support:!0},u={...h.live,giftsTotal:(h.live.giftsTotal||0)+(n==="gift"?a:0),tipsTotal:(h.live.tipsTotal||0)+(n==="tip"?a:0),giftLog:[...h.live.giftLog||[],c],chat:[...h.live.chat||[],d]};return h={...h,live:u,wallet:r},q(h),o>=a&&ro({category:n==="gift"?"gifts":"tips",gross:a,note:`Live ${n} from @${i.username} · ${h.live.title}`,source:"live"}),{live:u,entry:c,wallet:h.wallet,creatorWallet:h.creatorWallet}}function jm(){return h.liveHistory||[]}const ud=[{pack:1,price:10,label:"1 song",save:0},{pack:2,price:25,label:"2 songs",save:0},{pack:3,price:45,label:"3 songs",save:5}];function Si(){return Array.isArray(h.liveSongRequests)?h.liveSongRequests:[]}function Fm(e){var s;const t=e||((s=h.live)==null?void 0:s.id);return t?Si().filter(i=>i.liveId===t):[]}function Xr(e){const t=[];for(const s of Fm(e))(s.titles||[]).forEach((i,a)=>{t.push({requestId:s.id,songIndex:a,title:i,status:s.songStatuses&&s.songStatuses[a]||"queued",username:s.username,userId:s.userId,pack:s.pack,price:s.price,at:s.at})});return t}function Um({pack:e,titles:t}={}){var u;const s=h.user;if(!s)return{error:"signin"};if(!h.live||h.live.endedAt)return{error:"offline"};const i=ud.find(m=>m.pack===Number(e));if(!i)return{error:"bad_pack"};const a=(Array.isArray(t)?t:[]).map(m=>String(m||"").trim().slice(0,80)).filter(Boolean);if(a.length!==i.pack)return{error:"title_count",need:i.pack,got:a.length};const n=fh(i.price,`Song request ×${i.pack} · ${h.live.title} · TEST MODE`);if((n==null?void 0:n.error)==="insufficient")return{error:"insufficient",need:i.price,balance:Number(((u=h.wallet)==null?void 0:u.balance)||0)};const o={id:"lsr_"+Date.now().toString(36),liveId:h.live.id,hostId:h.live.hostId,userId:s.id,username:s.username,pack:i.pack,price:i.price,titles:a,songStatuses:a.map(()=>"queued"),status:"open",at:Date.now(),charged:i.price},r=[o,...Si()].slice(0,200),c={id:"lc_"+Date.now().toString(36)+"sr",userId:s.id,username:s.username,text:`requested ${i.pack} song${i.pack>1?"s":""} ($${i.price}) · TEST MODE`,at:Date.now(),support:!0},d={...h.live,chat:[...h.live.chat||[],c]};return h={...h,liveSongRequests:r,live:d},q(h),ro({category:"tips",gross:i.price,note:`Song request ×${i.pack} from @${s.username} · ${h.live.title}`,source:"live_song_request"}),{ok:!0,entry:o,wallet:h.wallet,live:h.live}}function Zr(e,t,s){var v;const i=h.user;if(!i)return{error:"signin"};if(!["playing","played","skipped","queued"].includes(s))return{error:"bad_status"};const n=Si().findIndex(b=>b.id===e);if(n<0)return{error:"missing"};const o=Si()[n],r=h.live;if(!(r&&r.hostId===i.id&&r.id===o.liveId||i.id===o.hostId)&&!te())return{error:"host_only"};const d=Number(t);if(!Number.isInteger(d)||d<0||d>=(o.titles||[]).length)return{error:"bad_index"};let u=[...o.songStatuses||o.titles.map(()=>"queued")];if(s==="playing"){const b=Si().map(y=>{if(y.liveId!==o.liveId)return y;const k=[...y.songStatuses||(y.titles||[]).map(()=>"queued")];let S=!1;for(let w=0;w<k.length;w++)k[w]==="playing"&&(k[w]="played",S=!0);if(!S)return y;const E=k.every(w=>w==="played"||w==="skipped");return{...y,songStatuses:k,status:E?"done":"open"}});h={...h,liveSongRequests:b},u=[...((v=h.liveSongRequests[n])==null?void 0:v.songStatuses)||u]}u[d]=s;const m=u.every(b=>b==="played"||b==="skipped"),p={...h.liveSongRequests[n],songStatuses:u,status:m?"done":"open"},f=[...h.liveSongRequests];return f[n]=p,h={...h,liveSongRequests:f},q(h),{ok:!0,entry:p}}function Gm(e,t){return Zr(e,t,"playing")}function Vm(e,t){return Zr(e,t,"skipped")}function Hm(e,t){return Zr(e,t,"played")}const eo=[{slug:"rose",name:"DBS Rose",coins:5,usd:.1,animation:"Rotating glossy rose and petals",tier:"small"},{slug:"big-love",name:"Big Love",coins:25,usd:.5,animation:"Pulsing luminous heart",tier:"small"},{slug:"turn-up",name:"Turn Up",coins:50,usd:1,animation:"Flame burst and DBS sparks",tier:"small"},{slug:"cash-rain",name:"Cash Rain",coins:150,usd:3,animation:"Stylized bills and confetti",tier:"mid"},{slug:"bottle-pop",name:"Bottle Pop",coins:300,usd:6,animation:"Bottle pop and confetti",tier:"mid"},{slug:"money-gun",name:"Money Gun",coins:750,usd:15,animation:"Stylized cash launcher",tier:"premium"},{slug:"diamond-drip",name:"Diamond Drip",coins:1500,usd:30,animation:"Rotating diamond",tier:"premium"},{slug:"foreign-whip",name:"Foreign Whip",coins:3e3,usd:60,animation:"Original luxury vehicle drives across screen",tier:"premium"},{slug:"helicopter",name:"Helicopter",coins:5e3,usd:100,animation:"Helicopter spotlight flyover",tier:"cinematic"},{slug:"private-jet",name:"Private Jet",coins:1e4,usd:200,animation:"Jet cinematic flyover",tier:"cinematic"},{slug:"dbs-crown",name:"DBS Crown",coins:25e3,usd:500,animation:"Gold diamond crown",tier:"cinematic"},{slug:"dbs-universe",name:"DBS Universe",coins:5e4,usd:1e3,animation:"Galaxy DBS logo reveal",tier:"cinematic"}],vn=[{coins:100,usd:2},{coins:500,usd:10},{coins:1e3,usd:20},{coins:2500,usd:50},{coins:5e3,usd:100},{coins:1e4,usd:200}],zm=750,Yn=80,pl=20;function Ui(e){return{balance:Math.max(0,Number(e==null?void 0:e.balance)||0),history:Array.isArray(e==null?void 0:e.history)?e.history:[]}}function zs(){return Ui(h.coins).balance}function Wm(){return vn.map(e=>({...e}))}function Ym(){return eo.map(e=>({...e}))}function pd(e){const t=vn.find(n=>n.coins===Number(e));if(!t)return{error:"bad_package"};const s=Ui(h.coins),i={at:Date.now(),amount:t.coins,note:`Bought ${t.coins} coins ($${t.usd}) · TEST MODE`,kind:"buy",packageCoins:t.coins,usd:t.usd},a={balance:s.balance+t.coins,history:[i,...s.history].slice(0,200)};return h={...h,coins:a},q(h),{ok:!0,coins:a,pack:t,entry:i}}function to(){return Array.isArray(h.liveGiftLedger)?h.liveGiftLedger:[]}function Jm(e){var s;const t=e||((s=h.live)==null?void 0:s.id);return t?to().filter(i=>i.liveId===t).map(i=>({id:i.id,liveId:i.liveId,giftSlug:i.giftSlug,giftName:i.giftName,coins:i.coins,usd:i.usd,fromUserId:i.fromUserId,fromUser:i.fromUser,at:i.at,animation:i.animation,tier:i.tier})):[]}function Qm(e=10,t=Date.now()){const s=Math.min(Math.max(1,Number(e)||10),10),i=new Date(t);i.setHours(0,0,0,0);const a=i.getTime(),n=new Date(t);n.setHours(23,59,59,999);const o=n.getTime(),r={};for(const c of to()){const d=Number(c.at||0);if(d<a||d>o)continue;const u=c.fromUserId||c.fromUser||"anon",m=r[u]||{userId:u,username:c.fromUser||u,usd:0,coins:0,gifts:0,lastSlug:c.giftSlug||"rose"};m.usd=+(m.usd+Number(c.usd||0)).toFixed(2),m.coins+=Number(c.coins||0),m.gifts+=1,m.username=c.fromUser||m.username,m.lastSlug=c.giftSlug||m.lastSlug,r[u]=m}return Object.values(r).sort((c,d)=>d.usd-c.usd||d.coins-c.coins||c.username.localeCompare(d.username)).slice(0,s)}function md(e){let s=(no(h.creatorWallet).earnings||[]).filter(i=>i.category==="gifts");return e&&(s=s.filter(i=>!i.hostId||i.hostId===e)),s.map(i=>({...i}))}function Xm({liveId:e,slug:t}={}){const s=h.user;if(!s)return{error:"signin"};const i=h.live;if(!i||i.endedAt)return{error:"offline"};if(e&&e!==i.id)return{error:"live_mismatch"};const a=eo.find($=>$.slug===t);if(!a)return{error:"bad_gift"};const n=Ui(h.coins);if(n.balance<a.coins)return{error:"insufficient",need:a.coins,balance:n.balance};const o=U(a.usd),r=0,c=o,d=U(c*Yn/100),u=U(c-d),m=Date.now(),p="lgift_"+m.toString(36)+"_"+Math.random().toString(36).slice(2,6),f={at:m,amount:-a.coins,note:`Gift ${a.name} · ${i.title} · TEST MODE`,kind:"gift",giftSlug:a.slug,liveId:i.id,usd:o},v={balance:n.balance-a.coins,history:[f,...n.history].slice(0,200)},b={id:p,liveId:i.id,hostId:i.hostId,giftSlug:a.slug,giftName:a.name,coins:a.coins,usd:o,fees:r,net:c,creatorShare:d,platformShare:u,dbsShare:u,creatorPct:Yn,dbsPct:pl,fromUserId:s.id,fromUser:s.username,at:m,animation:a.animation,tier:a.tier,testModeNetAsListed:!0},y={id:p,userId:s.id,username:s.username,kind:"gift",giftSlug:a.slug,label:a.name,amount:o,coins:a.coins,at:m},k={id:"lc_"+m.toString(36)+"gf",userId:s.id,username:s.username,text:`sent ${a.name} (${a.coins} coins) · TEST MODE`,at:m,support:!0,giftSlug:a.slug},S={...i,giftsTotal:U((i.giftsTotal||0)+o),giftLog:[...i.giftLog||[],y],chat:[...i.chat||[],k]},E=[b,...to()].slice(0,500),w=no(h.creatorWallet),A={id:"earn_"+m.toString(36)+"_"+Math.random().toString(36).slice(2,6),category:"gifts",label:"Live gifts",note:`Live gift ${a.name} from @${s.username} · ${i.title}`,gross:o,fees:r,net:c,creatorPct:Yn,dbsPct:pl,creatorShare:d,dbsShare:u,source:"live_gift",giftSlug:a.slug,giftId:p,liveId:i.id,hostId:i.hostId,fromUserId:s.id,at:m,payoutId:null},M={...w,available:U(w.available+d),earnings:[A,...w.earnings||[]]},T={id:"gbpop_"+m.toString(36),liveId:i.id,fromUserId:s.id,fromUser:s.username,giftSlug:a.slug,giftName:a.name,coins:a.coins,usd:o,at:m,expiresAt:m+6e4};return h={...h,coins:v,live:S,liveGiftLedger:E,creatorWallet:M,liveGbChallengePop:T},q(h),{ok:!0,entry:b,viewerEntry:y,coins:v,live:S,earning:A,creatorWallet:M,challengePop:T}}const hd=1440*60*1e3,ml=50;function bn(e){return{app:e!=null&&e.app&&typeof e.app=="object"?e.app:null,liveByHost:e!=null&&e.liveByHost&&typeof e.liveByHost=="object"?{...e.liveByHost}:{},history:Array.isArray(e==null?void 0:e.history)?e.history:[]}}function Ti(e,t=Date.now()){return!e||typeof e!="object"?!1:(Number(e.endsAt)||0)>t}function _s(e){return e?{...e}:null}function fd(e){return"goal_"+e+"_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,6)}function so(e,t){if(!t)return e;const s=[{...t,archivedAt:Date.now()},...e.history||[]].slice(0,40);return{...e,history:s}}function Zm(e=Date.now()){return{id:fd("app"),scope:"app",name:"PIKK Community Donations",targetAmount:0,goalConfigured:!1,raised:0,endsAt:e+hd,createdAt:e}}function Ka(e){return h={...h,dailyGoals:e},q(h),e}function Na(e=Date.now()){let t=bn(h.dailyGoals),s=!1;return t.app&&!Ti(t.app,e)&&(t={...so(t,t.app),app:null},s=!0),Ti(t.app,e)||(t={...t,app:Zm(e)},s=!0),s&&Ka(t),t.app&&t.app.goalConfigured!==!0&&["DBS daily community goal","PIKK daily community goal"].includes(t.app.name)&&(t={...t,app:{...t.app,name:"PIKK Community Donations",targetAmount:0,goalConfigured:!1,completedAt:null}},Ka(t)),_s(t.app)}function eh(e,t=Date.now()){var n,o;const s=e||((n=h.live)==null?void 0:n.hostId)||((o=h.user)==null?void 0:o.id)||null;if(!s)return null;let i=bn(h.dailyGoals);const a=i.liveByHost[s]||null;if(a&&!Ti(a,t)){const r={...i.liveByHost};return delete r[s],i={...so(i,a),liveByHost:r},Ka(i),null}return _s(Ti(a,t)?a:null)}function gd({name:e,targetAmount:t}={}){const s=h.user;if(!s)return{error:"signin"};const i=String(e||"").trim().slice(0,80),a=Number(t);if(!i)return{error:"bad_name"};if(!Number.isFinite(a)||a<=0)return{error:"bad_amount"};const n=Date.now();let o=bn(h.dailyGoals);const r=o.liveByHost[s.id];r&&(o=so(o,r));const c={id:fd("live"),scope:"live",hostId:s.id,hostName:s.username,name:i,targetAmount:U(a),raised:0,endsAt:n+hd,createdAt:n};return o={...o,liveByHost:{...o.liveByHost,[s.id]:c}},Ka(o),{ok:!0,goal:_s(c)}}function Ba(e,t,s={}){if(!h.user)return{error:"signin"};const a=Math.floor(Number(t));if(!Number.isFinite(a)||a<=0)return{error:"invalid_amount"};const n=String(e||"");if(!n)return{error:"unknown_goal"};const o=Date.now();let r=bn(h.dailyGoals),c=null,d=null,u=null;if(r.app&&r.app.id===n)c="app",u=r.app;else for(const[M,T]of Object.entries(r.liveByHost))if(T&&T.id===n){c="live",d=M,u=T;break}if(!u)return{error:"unknown_goal"};if(!Ti(u,o))return{error:"expired"};const m=Number(u.targetAmount)||0,p=Number(u.raised)||0;if(u.completedAt||m>0&&p>=m)return{error:"completed",goal:_s(u)};let f=a;if(m>0){const M=Math.max(0,U(m-p)),T=Math.ceil(M*ml);if(T<=0)return{error:"completed",goal:_s(u)};f>T&&(f=T)}const v=Ui(h.coins);if(v.balance<f)return{error:"insufficient",need:f,balance:v.balance};const b=U(f/ml),y=U(p+b),k=m>0&&y>=m?o:u.completedAt,S={...u,raised:m>0?Math.min(y,U(m)):y,...k?{completedAt:k}:{}},E=String((s==null?void 0:s.message)||"").trim().slice(0,180),w={at:o,amount:-f,note:`Goal donate · ${u.name} · $${b.toFixed(2)} · TEST MODE`,kind:"goal",goalId:u.id,...E?{message:E}:{},usd:b},A={balance:v.balance-f,history:[w,...v.history].slice(0,200)};return c==="app"?r={...r,app:S}:r={...r,liveByHost:{...r.liveByHost,[d]:S}},h={...h,dailyGoals:r,coins:A},q(h),{ok:!0,goal:_s(S),coins:A,donated:{coins:f,usd:b,requested:a,message:E}}}function th(e){const t=h.user,s={id:"brand_"+Date.now().toString(36),brand:String(e.brand||"").trim().slice(0,80),contact:String(e.contact||"").trim().slice(0,120),email:String(e.email||"").trim().slice(0,120),campaign:String(e.campaign||"sponsored_post").trim().slice(0,40),budget:String(e.budget||"").trim().slice(0,40),pitch:String(e.pitch||"").trim().slice(0,500),url:String(e.url||"").trim().slice(0,300),applicantUserId:(t==null?void 0:t.id)||null,status:"pending",at:Date.now()};return!s.brand||!s.email?{error:"required"}:(h={...h,brandApps:[s,...h.brandApps]},q(h),s)}function sh(e,t){if(!["pending","approved","rejected"].includes(t))return{error:"bad_status"};const i=h.brandApps.map(a=>a.id===e?{...a,status:t,reviewedAt:Date.now()}:a);return h={...h,brandApps:i},q(h),i.find(a=>a.id===e)}function hl(e){const t=h.user,s={id:"list_"+Date.now().toString(36),title:String(e.title||"").trim().slice(0,80),brand:String(e.brand||"").trim().slice(0,80),blurb:String(e.blurb||"").trim().slice(0,280),url:String(e.url||"").trim().slice(0,300),disclosure:String(e.disclosure||"Paid partnership · TEST MODE").trim().slice(0,120),brandAppId:e.brandAppId||null,createdBy:(t==null?void 0:t.id)||null,active:!0,at:Date.now()};return!s.title||!s.brand?{error:"required"}:(h={...h,listings:[s,...h.listings||[]]},q(h),s)}function ih(e,t){const s=(h.listings||[]).map(i=>i.id===e?{...i,active:!!t}:i);return h={...h,listings:s},q(h),s.find(i=>i.id===e)}function ah({activeOnly:e=!1}={}){const t=h.listings||[];return e?t.filter(s=>s.active):t}function nh(e){var s;return[((s=h.user)==null?void 0:s.id)||"guest",e].sort().join("__")}function io(){const e=h.user;return e?Object.values(h.threads||{}).filter(t=>{var s;return(s=t.participants)==null?void 0:s.includes(e.id)}).sort((t,s)=>(s.updatedAt||0)-(t.updatedAt||0)):[]}function ja(e){const t=h.user;if(!t||!e||e.muted||e.blocked)return 0;const s=e.lastReadAt||0;return(e.messages||[]).filter(i=>i.from!==t.id&&(i.at||0)>s).length}function Kt(){return io().reduce((e,t)=>e+ja(t),0)}function fl(e){const t=h.user;if(!t||!e)return null;const s=h.threads[e];if(!s||!(s.participants||[]).includes(t.id))return null;const i={...s,lastReadAt:Date.now()};h={...h,threads:{...h.threads,[i.id]:i},demoUnreadSeeded:!0},q(h);try{typeof window<"u"&&window.dispatchEvent&&window.dispatchEvent(new CustomEvent("dbs:messages-unread",{detail:{count:Kt()}}))}catch{}return h.threads[i.id]}function ao(){var d;const e=h.user;if(!e)return{seeded:!1};if(Gi(),h.demoUnreadSeeded)return{seeded:!1,count:Kt(),once:!0};if(Kt()>0)return h={...h,demoUnreadSeeded:!0},q(h),{seeded:!1,count:Kt()};const t="maya",s=(((d=h.profiles)==null?void 0:d.maya)||{}).username||"MayaBeats",i=$i(t,s);if(i.error)return i;const a=h.threads[i.id];if((a.messages||[]).some(u=>u.from!==e.id)){const u=(a.messages||[]).filter(b=>b.from!==e.id).map(b=>b.at||0),m=a.lastReadAt||0;if(m>=Math.max(...u,0)||m>0)return h={...h,demoUnreadSeeded:!0},q(h),{seeded:!1,count:Kt()};const f=Math.min(...u),v={...a,lastReadAt:Math.max(0,f-1)};return h={...h,threads:{...h.threads,[v.id]:v},demoUnreadSeeded:!0},q(h),{seeded:!0,count:Kt()}}const o=Date.now(),r=[{id:"m_demo_unread_1",from:t,fromName:s,text:"Yo — drop coming Friday. You in for the listening party?",at:o-1e3*60*12},{id:"m_demo_unread_2",from:t,fromName:s,text:"Also sent a beat pack in the vault 🔥",at:o-1e3*60*5}],c={...a,messages:[...a.messages||[],...r],updatedAt:o-1e3*60*5,lastReadAt:0,request:!1};return h={...h,threads:{...h.threads,[c.id]:c},demoUnreadSeeded:!0},q(h),{seeded:!0,count:Kt()}}function vd(e){return(h.threads||{})[e]||null}function bd(e){var i;const t=h.user;if(!t||!e)return!1;const s=(i=h.profiles)==null?void 0:i[e];return s?(t.following||[]).includes(e)&&(s.following||[]).includes(t.id):!1}function Ii(e){var i,a;if(!e||e.kind==="group")return"";const t=e.peerHandle||((a=(i=h.profiles)==null?void 0:i[e.peerId])==null?void 0:a.handle)||"",s=String(t).trim().replace(/^@/,"");return/^[A-Za-z0-9_]{3,30}$/.test(s)?s:""}function $i(e,t,{peerHandle:s}={}){const i=h.user;if(!i)return{error:"signin"};const a=nh(e);let n=h.threads[a];if(n){if(!n.peerHandle&&n.kind!=="group"){const o=Ii({...n,peerHandle:s||""});o&&(n={...n,peerHandle:o},h={...h,threads:{...h.threads,[a]:n}},q(h))}}else{const o=e==="dbs"||bd(e);n={id:a,kind:"dm",participants:[i.id,e],peerId:e,peerName:t||e,peerHandle:"",messages:[],updatedAt:Date.now(),request:!o,muted:!1,blocked:!1},n.peerHandle=Ii({...n,peerHandle:s||""}),h={...h,threads:{...h.threads,[a]:n}},q(h)}return n}function rh(e,t,s,{priority:i=!1}={}){const a=h.user;if(!a)return{error:"signin"};const n=String(s||"").trim().slice(0,500);if(!n)return{error:"empty"};const o=$i(e,t);if(o.error)return o;const r={id:"m_"+Date.now().toString(36),from:a.id,fromName:a.username,text:n,at:Date.now(),priority:!!i},c={...h.threads[o.id],messages:[...h.threads[o.id].messages||[],r],updatedAt:Date.now(),peerName:t||h.threads[o.id].peerName};if(h={...h,threads:{...h.threads,[c.id]:c}},i){const d=h.wallet||{balance:0,history:[]};h={...h,wallet:{balance:d.balance,history:[...d.history||[],{at:Date.now(),amount:0,note:"Priority message · TEST MODE $2.99 (not charged)"}]}}}return q(h),{thread:h.threads[c.id],message:r}}function Gi(){const e={...h.profiles||{}};let t=!1;e.maya||(e.maya={id:"maya",username:"MayaBeats",bio:"Creator · beats & live demos",avatar:"",followers:[],following:["dbs"],verified:!1},t=!0),e.fanjay||(e.fanjay={id:"fanjay",username:"FanJay",bio:"Day-one fan · playlist curator",avatar:"",followers:[],following:["dbs"],verified:!1},t=!0);const s=h.user;if(s){const i={...e.maya},a=new Set(i.following||[]),n=new Set(i.followers||[]);a.has(s.id)||(a.add(s.id),t=!0),n.has(s.id)||(n.add(s.id),t=!0),i.following=[...a],i.followers=[...n],e.maya=i;let o=s;(s.following||[]).includes("maya")||(o={...s,following:[...s.following||[],"maya"]},t=!0),t&&(h={...h,user:o,profiles:e},Ct(o),q(h))}else t&&(h={...h,profiles:e},q(h));return[{id:"dbs",username:"DatBoiSkeet",team:!0,bio:(h.profiles.dbs||{}).bio||""},{id:"maya",username:h.profiles.maya.username,team:!1,bio:h.profiles.maya.bio},{id:"fanjay",username:h.profiles.fanjay.username,team:!1,bio:h.profiles.fanjay.bio}]}function oh(e,t=[]){const s=h.user;if(!s)return{error:"signin"};const i=String(e).trim().slice(0,60)||"Group",a=[...new Set([s.id,...t.filter(Boolean)])],n=i.toLowerCase().replace(/\W+/g,"_").slice(0,24)||"group",o=n==="dbs_fans"?"group_dbs_fans":"group_"+n+"_"+String(s.id).slice(-4);let r=h.threads[o];if(!r)r={id:o,kind:"group",peerId:o,peerName:i,participants:a,memberIds:a,messages:[],updatedAt:Date.now(),muted:!1,blocked:!1},h={...h,threads:{...h.threads,[o]:r}},q(h);else if(s&&!(r.participants||[]).includes(s.id)){const c=[...new Set([...r.participants||[],s.id])],d=[...new Set([...r.memberIds||c,s.id])];r={...r,participants:c,memberIds:d},h={...h,threads:{...h.threads,[o]:r}},q(h)}return h.threads[o]}function lh(){return h.user?(Gi(),oh("DBS Fans",["dbs","maya","fanjay"])):{error:"signin"}}function ch(e,t){const s=h.user;if(!s)return{error:"signin"};const i=h.threads[e];if(!i||i.kind!=="group")return{error:"not_group"};if(!(i.participants||[]).includes(s.id))return{error:"forbidden"};const a=String(t||"").trim().slice(0,500);if(!a)return{error:"empty"};const n={id:"m_"+Date.now().toString(36),from:s.id,fromName:s.username,text:a,at:Date.now(),priority:!1},o={...i,messages:[...i.messages||[],n],updatedAt:Date.now()};return h={...h,threads:{...h.threads,[o.id]:o}},q(h),{thread:h.threads[o.id],message:n}}function Jn(e,t={}){const s=h.threads[e];if(!s)return{error:"missing"};const i={...s,muted:t.muted!==void 0?!!t.muted:!!s.muted,blocked:t.blocked!==void 0?!!t.blocked:!!s.blocked,reportedAt:t.report?Date.now():s.reportedAt||null};return h={...h,threads:{...h.threads,[i.id]:i}},q(h),i}function gl(e={}){const t={...h.messagePrefs||{allowDMs:!0,allowRequests:!0},...e};return h={...h,messagePrefs:t},q(h),t}const ns={gifts:{creatorPct:80,dbsPct:20,label:"Live gifts"},tips:{creatorPct:90,dbsPct:10,label:"Tips"},subscriptions:{creatorPct:85,dbsPct:15,label:"Subscriptions"},paid_content:{creatorPct:85,dbsPct:15,label:"Paid content"},referrals:{creatorPct:85,dbsPct:15,label:"Referrals"},clippers:{creatorPct:80,dbsPct:20,label:"Clippers"},sponsorships:{creatorPct:80,dbsPct:20,label:"Sponsorships"},merch:{creatorPct:85,dbsPct:15,label:"Merch / affiliate"}},dh=[{category:"gifts",gross:40,note:"Live gifts · demo week"},{category:"tips",gross:22.5,note:"Live tips · demo week"},{category:"subscriptions",gross:29.99,note:"PIKK+ fan sub · demo"},{category:"referrals",gross:15,note:"Refer & Earn milestone · demo"},{category:"clippers",gross:50,note:"Clippers campaign payout · demo"},{category:"sponsorships",gross:100,note:"Sponsored livestream · demo"},{category:"merch",gross:35,note:"Foreign X-Change affiliate · demo"}];function U(e){return Math.round(Number(e)*100)/100}function no(e){const t=wi().creatorWallet;return!e||typeof e!="object"?{...t}:{...t,...e,available:U(e.available??0),holds:U(e.holds??0),threshold:Number(e.threshold)>0?Number(e.threshold):25,verification:e.verification==="demo_verified"?"demo_verified":"demo_unverified",earnings:Array.isArray(e.earnings)?e.earnings:[],payouts:Array.isArray(e.payouts)?e.payouts:[]}}function Yt(){const e=no(h.creatorWallet);return h.creatorWallet!==e&&(h={...h,creatorWallet:e}),e}function yd({category:e,gross:t,note:s,source:i="demo",at:a=Date.now()}){const n=ns[e]||ns.tips,o=U(Math.max(0,Number(t)||0)),r=U(o*.029+(o>0?.3:0)),c=U(Math.max(0,o-r)),d=U(c*n.creatorPct/100),u=U(c-d);return{id:"earn_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,6),category:e,label:n.label,note:String(s||n.label).slice(0,120),gross:o,fees:r,net:c,creatorPct:n.creatorPct,dbsPct:n.dbsPct,creatorShare:d,dbsShare:u,source:i,at:a,payoutId:null}}function uh(){return{...ns}}function Pi(){return Yt()}function ro(e){const t=yd(e),s=Yt(),i={...s,available:U(s.available+t.creatorShare),earnings:[t,...s.earnings||[]]};return h={...h,creatorWallet:i},q(h),t}function kd({force:e=!1}={}){const t=Yt();if(!e&&(t.earnings||[]).length>0)return{skipped:!0,creatorWallet:t};const s=Date.now()-6*864e5,a=dh.map((r,c)=>yd({category:r.category,gross:r.gross,note:r.note,source:"seed",at:s+c*36e5})).map((r,c)=>({...r,id:"earn_seed_"+c+"_"+r.category})),n=U(a.reduce((r,c)=>r+c.creatorShare,0)),o={...t,available:e?n:U(t.available+n),earnings:e?a:[...a,...t.earnings||[]],holds:e?0:t.holds,payouts:e?[]:t.payouts};return e&&(o.available=n,o.holds=0,o.payouts=[],o.earnings=a),h={...h,creatorWallet:o},q(h),{seeded:a.length,creatorWallet:o}}function ph({amount:e}={}){const t=Yt(),s=(t.payouts||[]).find(p=>p.status==="pending");if(s)return{error:"pending_exists",pending:s};const i=U(t.available);if(i<t.threshold)return{error:"below_threshold",available:i,threshold:t.threshold};const a=e!=null?U(e):i;if(a<=0||a>i)return{error:"bad_amount"};const n=(t.earnings||[]).filter(p=>!p.payoutId).sort((p,f)=>p.at-f.at),o=[];let r=0;for(const p of n){const f=U(p.creatorShare);if(!(f<=0)&&!(U(r+f)>a)&&(o.push(p.id),r=U(r+f),r>=a))break}if(!o.length){const p=n.find(f=>U(f.creatorShare)>0);if(!p)return{error:"no_earnings"};if(U(p.creatorShare)>i)return{error:"bad_amount"};o.push(p.id),r=U(p.creatorShare)}const c=r,d={id:"po_"+Date.now().toString(36),amount:c,status:"pending",at:Date.now(),earningIds:o,note:"TEST MODE payout request · not real money"},u=(t.earnings||[]).map(p=>o.includes(p.id)?{...p,payoutId:d.id}:p),m={...t,available:U(i-c),holds:U(t.holds+c),earnings:u,payouts:[d,...t.payouts||[]]};return h={...h,creatorWallet:m},q(h),d}function mh(e,t){if(!["pending","completed","rejected"].includes(t))return{error:"bad_status"};const i=Yt(),a=(i.payouts||[]).find(u=>u.id===e);if(!a)return{error:"missing"};if(a.status!=="pending"&&t!=="pending")return{error:"already_final",payout:a};let n=i.available,o=i.holds,r=i.earnings||[];if(a.status==="pending"&&t==="completed")o=U(Math.max(0,o-a.amount));else if(a.status==="pending"&&t==="rejected"){o=U(Math.max(0,o-a.amount)),n=U(n+a.amount);const u=new Set(a.earningIds||[]);r=r.map(m=>u.has(m.id)?{...m,payoutId:null}:m)}const c=i.payouts.map(u=>u.id===e?{...u,status:t,reviewedAt:Date.now()}:u),d={...i,available:n,holds:o,earnings:r,payouts:c};return h={...h,creatorWallet:d},q(h),c.find(u=>u.id===e)}function hh(e){const s={...Yt(),verification:e?"demo_verified":"demo_unverified"};return h={...h,creatorWallet:s},q(h),s}function oo(){const e=Yt(),t={};for(const s of Object.keys(ns))t[s]={category:s,label:ns[s].label,creatorPct:ns[s].creatorPct,dbsPct:ns[s].dbsPct,gross:0,fees:0,net:0,creatorShare:0,dbsShare:0,count:0};for(const s of e.earnings||[]){const i=t[s.category]||(t[s.category]={category:s.category,label:s.label||s.category,creatorPct:s.creatorPct,dbsPct:s.dbsPct,gross:0,fees:0,net:0,creatorShare:0,dbsShare:0,count:0});i.gross=U(i.gross+s.gross),i.fees=U(i.fees+s.fees),i.net=U(i.net+s.net),i.creatorShare=U(i.creatorShare+s.creatorShare),i.dbsShare=U(i.dbsShare+s.dbsShare),i.count+=1}return Object.values(t)}function br(e=5,t="Demo credit"){const s=h.wallet||{balance:0,history:[]},i=Number(s.balance||0)+Number(e),a=[...s.history||[],{at:Date.now(),amount:Number(e),note:t}];return h={...h,wallet:{balance:i,history:a}},q(h),h.wallet}function fh(e,t="Demo spend"){const s=h.wallet||{balance:0,history:[]},i=Number(e);if(Number(s.balance||0)<i)return{error:"insufficient"};const a=Number(s.balance||0)-i,n=[...s.history||[],{at:Date.now(),amount:-i,note:t}];return h={...h,wallet:{balance:a,history:n}},q(h),h.wallet}function Q(e,t){return String(e||"").toLowerCase().includes(t)}function gh(e){const t=String(e||"").trim().toLowerCase(),s={query:String(e||"").trim(),posts:[],profiles:[],music:[],videos:[],lives:[],products:[],pictures:[]};if(!t)return s;const i=(h.posts||[]).filter(p=>Q(p.text,t)||Q(p.username,t)),a=Object.values(h.profiles||{}).filter(p=>Q(p.username,t)||Q(p.bio,t));if(h.user){const p=h.user;(Q(p.username,t)||Q(p.bio,t))&&(a.find(f=>f.id===p.id)||a.push(p))}const n=(h.catalog||[]).filter(p=>p.published),o=n.filter(p=>(p.type==="song"||p.type==="album")&&(Q(p.title,t)||Q(p.artist,t)||Q(p.type,t))),r=n.filter(p=>p.type==="video"&&(Q(p.title,t)||Q(p.artist,t)||Q("video",t))),c=n.filter(p=>p.type==="picture"&&(Q(p.title,t)||Q(p.artist,t)||Q("picture",t))),d=[],u=h.live;u&&!u.endedAt&&(Q(u.title,t)||Q(u.hostName,t)||Q("live",t))&&d.push({...u,status:"live"}),(h.liveHistory||[]).forEach(p=>{(Q(p.title,t)||Q(p.hostName,t)||Q("live",t))&&d.push({...p,status:"ended"})});const m=(h.listings||[]).filter(p=>p.active!==!1&&(Q(p.title,t)||Q(p.brand,t)||Q(p.blurb,t)||Q("marketplace",t)||Q("product",t)));return{query:String(e||"").trim(),posts:i,profiles:a,music:o,videos:r,lives:d,products:m,pictures:c}}function vh(e=8){const t=h.likes||{},s=(h.posts||[]).map(r=>({kind:"post",id:r.id,title:(r.text||"").slice(0,72)||"Post",subtitle:"@"+(r.username||"creator"),href:"#/posts",score:(t[r.id]||[]).length,image:r.image||""})).sort((r,c)=>c.score-r.score||(c.id>r.id?1:-1)),i=[{kind:"music",id:"trend_music",title:"Long Story Short",subtitle:"Coming Soon · Music",href:"#/music",score:3,image:"/music/01_Long_Story_Short_Coming_Soon.jpg"},{kind:"video",id:"trend_video",title:"Dirty Money ft. Lil Baby",subtitle:"Official MV",href:"#/videos",score:3,image:""},{kind:"live",id:"trend_live",title:"Go live on DBS",subtitle:"Creators · Live",href:"#/live",score:2,image:""},{kind:"market",id:"trend_mkt",title:"Sponsored Marketplace",subtitle:"Brand ads · demo",href:"#/marketplace",score:2,image:""},{kind:"spotlight",id:"trend_spot",title:"24/7 Spotlight",subtitle:"Stage · Discover",href:"#/spotlight",score:1,image:""}],a=h.live;return a&&!a.endedAt&&i.unshift({kind:"live",id:"trend_live_now",title:a.title||"Live now",subtitle:"@"+(a.hostName||"creator")+" · LIVE",href:"#/live",score:99,image:""}),(h.catalog||[]).filter(r=>r.published).slice(0,3).forEach(r=>{const c=r.type==="video"?"#/videos":r.type==="picture"?"#/home":"#/music";i.push({kind:r.type,id:"trend_cat_"+r.id,title:r.title,subtitle:(r.artist||"Admin")+" · From Admin",href:c,score:4,image:r.coverRef&&!String(r.coverRef).startsWith("idb:")?r.coverRef:""})}),[...s,...i].sort((r,c)=>c.score-r.score).slice(0,e)}function bh(){const e=Object.values(h.profiles||{}).map(t=>({id:t.id,username:t.username,bio:t.bio||"",avatar:t.avatar||"",verified:!!t.verified,followers:(t.followers||[]).length}));return h.user&&!e.find(t=>t.id===h.user.id)&&e.push({id:h.user.id,username:h.user.username,bio:h.user.bio||"",avatar:h.user.avatar||"",verified:!!h.user.verified,followers:(h.user.followers||[]).length}),e.sort((t,s)=>s.followers-t.followers||t.username.localeCompare(s.username))}const yn=6e4,lo=1440*60*1e3,yh=Object.freeze({voteSeconds:10}),Mi=yh.voteSeconds*1e3,wd=Object.freeze(["test-viewer-1","test-viewer-2","test-viewer-3"]),Qn=10;function kh(e){return Number(e)+lo}function wh(e=Date.now()){const t=new Date(e);return t.setHours(23,59,59,999),t.getTime()}function Sh(e=Date.now()){const t=new Date(e);return t.setHours(0,0,0,0),t.getTime()}const co=[{id:"streamer_maya",name:"MayaBeats",bio:"Test streamer · live now",live:!0},{id:"streamer_jay",name:"JayOnAir",bio:"Test streamer · live now",live:!0}];function Li(e,t=h){return e?co.some(s=>s.id===e&&s.live)?!0:!!(t.live&&!t.live.endedAt&&t.live.hostId===e):!1}function be(){return h.giftBattles||{active:null,history:[],champions:[],prefs:{invitationsEnabled:!0}}}function lt(e){return h={...h,giftBattles:e},q(h),e}function uo(e,t=Date.now()){if(!e)return e;if(e.status==="active"){if(t<(e.endsAt||0))return e;const r=e.endsAt||t;e={...e,status:"voting",voteStartedAt:r,voteEndsAt:r+Mi,votesA:0,votesB:0,voters:[]}}if(e.status!=="voting"||t<(e.voteEndsAt||0))return e;const s=Number(e.votesA||0),i=Number(e.votesB||0);let a="tie",n=null,o=null;return s>i?(a="win",n=e.challenger.id,o=e.challenger.name):i>s&&(a="win",n=e.opponent.id,o=e.opponent.name),{...e,status:"ended",endedAt:e.voteEndsAt,result:a,winnerId:n,winnerName:o,scoreA:s,scoreB:i,championUntil:n?kh(e.voteEndsAt):null}}function po(e,t=h){var i;const s=[...wd,(i=t.user)==null?void 0:i.id].filter(Boolean);return[...new Set(s)].filter(a=>a!==e.challenger.id&&a!==e.opponent.id&&!Li(a,t))}function $h(e){return{voted:(e.voters||[]).length,eligible:po(e).length}}function Eh({viewerId:e,side:t}={}){let s=Ks();if(!s||s.status!=="voting")return{error:"not_voting"};if(!["challenger","opponent"].includes(t))return{error:"bad_side"};if(e===s.challenger.id||e===s.opponent.id||Li(e))return{error:"streamer_cannot_vote"};if(!po(s).includes(e))return{error:"not_eligible"};if((s.voters||[]).includes(e))return{error:"already_voted"};const i={...s,votesA:s.votesA+(t==="challenger"?1:0),votesB:s.votesB+(t==="opponent"?1:0),voters:[...s.voters,e]};return lt({...be(),active:i}),{battle:i}}function xh(){return co.filter(e=>e.live).map(e=>({...e}))}function mo(){return{invitationsEnabled:!0,...be().prefs||{}}}function Ch(e={}){const t=be(),s={...t.prefs,...e};return lt({...t,prefs:s})}function Ks(){const e=be();let t=e.active;if(!t)return null;if(t.status==="active"||t.status==="voting"){const s=uo(t);if(s!==t&&s.status==="ended")return ho(s);s.status==="voting"&&t.status==="active"&&lt({...e,active:s}),t=s}return t}function ho(e){const t=be(),s=[e,...(t.history||[]).filter(a=>a.id!==e.id)].slice(0,40);let i=t.champions||[];return e.winnerId&&(i=[{battleId:e.id,userId:e.winnerId,username:e.winnerName,score:e.winnerId===e.challenger.id?e.scoreA:e.scoreB,opponentScore:e.winnerId===e.challenger.id?e.scoreB:e.scoreA,endedAt:e.endedAt,championUntil:e.championUntil,mode:e.mode},...i.filter(n=>n.battleId!==e.id)].slice(0,30)),lt({...t,active:e,history:s,champions:i}),e}function Ah({opponentId:e}={}){const t=h.user;if(!t)return{error:"signin"};if(!mo().invitationsEnabled)return{error:"invites_disabled"};if(!Li(t.id))return{error:"not_streamer"};if(e===t.id)return{error:"self"};const i=co.find(r=>r.id===e&&r.live);if(!i||!Li(i.id))return{error:"opponent_not_streamer"};const a=be(),n=a.active;if(n&&["pending","active","voting"].includes(n.status))return{error:"battle_in_progress",battle:n};const o={id:"gb_"+Date.now().toString(36),status:"pending",mode:"streamer_vs_streamer",testMode:!0,liveId:h.live.id,liveTitle:h.live.title,challenger:{id:t.id,name:t.username},opponent:{id:i.id,name:i.name},createdAt:Date.now(),startedAt:null,endsAt:null,durationMs:yn,scoreA:0,scoreB:0,giftA:0,giftB:0,votesA:0,votesB:0,voters:[],giftLog:[],result:null,winnerId:null,winnerName:null,endedAt:null,championUntil:null};return lt({...a,active:o}),{battle:o}}function Th({actorId:e}={}){var o;const t=be(),s=t.active;if(!s||s.status!=="pending")return{error:"no_pending"};if(!mo().invitationsEnabled)return{error:"invites_disabled"};const i=e||((o=h.user)==null?void 0:o.id);if(i!==s.opponent.id)return{error:"not_invitee"};if(!Li(i))return{error:"not_streamer"};const a=Date.now(),n={...s,status:"active",startedAt:a,endsAt:a+(s.durationMs||yn),scoreA:0,scoreB:0};return lt({...t,active:n}),{battle:n}}function Ih({actorId:e}={}){var n;const t=be(),s=t.active;if(!s||s.status!=="pending")return{error:"no_pending"};if((e||((n=h.user)==null?void 0:n.id))!==s.opponent.id)return{error:"not_invitee"};const i={...s,status:"declined",endedAt:Date.now(),result:"declined"},a=[i,...t.history||[]].slice(0,40);return lt({...t,active:null,history:a}),{battle:i}}function Ph(){const e=be(),t=e.active;return t&&["pending","active","voting"].includes(t.status)?{error:"still_running",battle:t}:(lt({...e,active:null}),{ok:!0})}function Sd(e=Date.now()){const t=h.liveGbChallengePop;return t?t.expiresAt&&e>t.expiresAt?(h={...h,liveGbChallengePop:null},q(h),null):!h.live||h.live.endedAt||t.liveId&&t.liveId!==h.live.id?null:{...t}:null}function vl(e){const t=h.liveGbChallengePop;return t?e&&t.id!==e?{error:"mismatch"}:(h={...h,liveGbChallengePop:null},q(h),{ok:!0}):{ok:!0}}function Mh({side:e="challenger",kind:t="gift",amount:s=2,label:i=""}={}){const a=h.user;if(!a)return{error:"signin"};let n=Ks();if(!n||n.status!=="active")return{error:"no_active"};if(n=be().active,!n||n.status!=="active")return{error:"ended"};if(!["challenger","opponent"].includes(e))return{error:"bad_side"};const o=Number(s);if(!(o>0))return{error:"bad_amount"};const r=e==="opponent",c=r?n.opponent:n.challenger,d=t==="tip"?"tip":"gift",u={id:"gbg_"+Date.now().toString(36)+"_"+(n.giftLog||[]).length,side:e,toStreamerId:c.id,fromUserId:a.id,fromUsername:a.username,kind:d,amount:o,label:(i||(d==="gift"?"TEST gift":"TEST tip")).slice(0,40),testMode:!0,at:Date.now()},m=Number(n.giftA||0)+(r?0:o),p=Number(n.giftB||0)+(r?o:0);let f={...n,giftA:+m.toFixed(2),giftB:+p.toFixed(2),giftLog:[...n.giftLog||[],u]};return f=uo(f),f.status==="ended"?ho(f):lt({...be(),active:f}),{battle:f,entry:u}}function fo(){const e=be(),t=e.active;if(!t||!["active","voting"].includes(t.status))return t;const s=uo(t);return s.status==="voting"&&t.status==="active"&&lt({...e,active:s}),s.status==="ended"&&t.status!=="ended"?ho(s):s}function Lh(e=20){return(be().history||[]).slice(0,e)}function _h(e=Date.now()){const t=be(),s=t.active;return s&&s.status==="ended"&&s.winnerId&&s.championUntil&&e<s.championUntil?{battleId:s.id,userId:s.winnerId,username:s.winnerName,score:s.winnerId===s.challenger.id?s.scoreA:s.scoreB,endedAt:s.endedAt,championUntil:s.championUntil,mode:s.mode}:(t.champions||[]).find(a=>a.championUntil&&e<a.championUntil)||null}function Dh(e=15){var s;const t={};for(const i of be().history||[]){if(i.result!=="win"||!i.winnerId)continue;const a=t[i.winnerId]||{userId:i.winnerId,username:i.winnerName,wins:0,points:0};a.wins+=1;const n=i.winnerId===((s=i.challenger)==null?void 0:s.id)?Number(i.scoreA||0):Number(i.scoreB||0);a.points=+(a.points+n).toFixed(2),a.username=i.winnerName||a.username,t[i.winnerId]=a}return Object.values(t).sort((i,a)=>a.wins-i.wins||a.points-i.points||i.username.localeCompare(a.username)).slice(0,e)}function go(e=Qn,t=Date.now()){var c;const s=Math.min(Math.max(1,Number(e)||Qn),Qn),i=Sh(t),a=wh(t),n=new Set,o=[],r=d=>{if(!(d!=null&&d.userId)||!(d!=null&&d.username)||n.has(d.userId))return;const u=Number(d.endedAt||0);u<i||u>a||d.championUntil&&t>d.championUntil||(n.add(d.userId),o.push({userId:d.userId,username:d.username,score:Number(d.score||0),endedAt:u,championUntil:d.championUntil||a,battleId:d.battleId||d.id||null,mode:d.mode||"demo"}))};for(const d of be().champions||[])if(r(d),o.length>=s)return o;for(const d of be().history||[])if(!(d.result!=="win"||!d.winnerId)&&(r({userId:d.winnerId,username:d.winnerName,score:d.winnerId===((c=d.challenger)==null?void 0:c.id)?d.scoreA:d.scoreB,endedAt:d.endedAt,championUntil:d.championUntil||a,battleId:d.id,mode:d.mode}),o.length>=s))break;return o}const gs=20,yr=[{id:"maya",username:"MayaBeats",bio:"Creator · beats & live demos"},{id:"fanjay",username:"FanJay",bio:"Day-one fan · playlist curator"},{id:"ria",username:"RiaLoops",bio:"Demo co-host · loops & hooks"},{id:"dez",username:"DezOnMic",bio:"Demo guest · freestyle nights"},...Array.from({length:17},(e,t)=>({id:"mg-demo-"+(t+5),username:"TestGuest"+(t+5),bio:"Simulated test participant · not a real account"}))];function He(){return h.multiGuest||{active:null,history:[]}}function ct(e){return h={...h,multiGuest:e},q(h),e}function Vi(e,t){const s=[e,...t],i=s.length||1,a=Math.floor(100/i*100)/100,n={};let o=0;return s.forEach((r,c)=>{c===s.length-1?n[r]=+(100-o).toFixed(2):(n[r]=a,o=+(o+a).toFixed(2))}),n}function kn(){Gi();const e={...h.profiles||{}};let t=!1;for(const s of yr)e[s.id]||(e[s.id]={id:s.id,username:s.username,bio:s.bio,avatar:"",followers:[],following:["dbs"],verified:!1},t=!0);return t&&(h={...h,profiles:e},q(h)),yr.map(s=>{const i=h.profiles[s.id]||s;return{id:s.id,username:i.username||s.username,bio:i.bio||s.bio,followers:(i.followers||[]).length}})}function Oh(){return kn()}function _i(){return He().active||null}function qh(e=20){return(He().history||[]).slice(0,e)}function Rh(e){const t=h.user;if(!t)return{error:"signin"};const s=He();if(s.active&&!s.active.endedAt)return{error:"session_in_progress",session:s.active};const i=String(e||"").trim().slice(0,80)||"Multi-Guest Live";kn();const a={id:"mg_"+Date.now().toString(36),title:i,hostId:t.id,hostName:t.username,startedAt:Date.now(),endedAt:null,maxGuests:gs,guests:[],chat:[{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:"Multi-guest session started · TEST MODE · no camera / WebRTC",at:Date.now(),system:!0}],giftSplit:{mode:"equal",shares:{[t.id]:100},disclosed:!1,disclosedAt:null},broadcastReady:!1};return ct({...s,active:a}),{session:a}}function Kh(e){var p;const t=h.user;if(!t)return{error:"signin"};const s=He(),i=s.active;if(!i||i.endedAt)return{error:"no_session"};if(i.hostId!==t.id)return{error:"host_only"};kn();const a=yr.find(f=>f.id===e),n=(p=h.profiles)==null?void 0:p[e];if(!a&&!n)return{error:"unknown_guest"};if(e===t.id||e===i.hostId)return{error:"self"};const o=(i.guests||[]).find(f=>f.id===e);if(o&&(o.status==="invited"||o.status==="joined"))return{error:"already_invited",session:i};if((i.guests||[]).filter(f=>f.status==="joined"||f.status==="invited").length>=(i.maxGuests||gs))return{error:"full"};const c={id:e,username:(n==null?void 0:n.username)||(a==null?void 0:a.username)||e,status:"invited",muted:!1,invitedAt:Date.now(),joinedAt:null},d=[...(i.guests||[]).filter(f=>f.id!==e),c],u=[...i.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`Invited @${c.username} to the stage`,at:Date.now(),system:!0}].slice(-80),m={...i,guests:d,chat:u,broadcastReady:!1};return m.giftSplit={...m.giftSplit,disclosed:!1,disclosedAt:null,shares:Vi(i.hostId,d.filter(f=>f.status==="joined").map(f=>f.id))},ct({...s,active:m}),{session:m,guest:c}}function Nh(e){var u;const t=h.user;if(!t)return{error:"signin"};const s=He(),i=s.active;if(!i||i.endedAt)return{error:"no_session"};if(i.hostId!==t.id)return{error:"host_only"};const a=(i.guests||[]).map(m=>({...m})),n=a.findIndex(m=>m.id===e);if(n<0)return{error:"not_found"};if(a[n].status==="joined")return{session:i,guest:a[n]};if(a[n].status!=="invited")return{error:"not_invited"};if(a.filter(m=>m.status==="joined").length>=(i.maxGuests||gs))return{error:"full"};a[n]={...a[n],status:"joined",joinedAt:Date.now(),muted:!1};const r=a.filter(m=>m.status==="joined").map(m=>m.id),c=[...i.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`@${a[n].username} joined the stage`,at:Date.now(),system:!0}].slice(-80),d={...i,guests:a,chat:c,broadcastReady:!1,giftSplit:{mode:((u=i.giftSplit)==null?void 0:u.mode)||"equal",shares:Vi(i.hostId,r),disclosed:!1,disclosedAt:null}};return ct({...s,active:d}),{session:d,guest:a[n]}}function Bh(e){var c;const t=h.user;if(!t)return{error:"signin"};const s=He(),i=s.active;if(!i||i.endedAt)return{error:"no_session"};if(i.hostId!==t.id)return{error:"host_only"};const a=(i.guests||[]).map(d=>d.id===e?{...d,status:"declined"}:d);if(!(i.guests||[]).some(d=>d.id===e))return{error:"not_found"};const n=((c=(i.guests||[]).find(d=>d.id===e))==null?void 0:c.username)||e,o=[...i.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`@${n} declined the invite`,at:Date.now(),system:!0}].slice(-80),r={...i,guests:a,chat:o};return ct({...s,active:r}),{session:r}}function jh(e){var d,u;const t=h.user;if(!t)return{error:"signin"};const s=He(),i=s.active;if(!i||i.endedAt)return{error:"no_session"};if(i.hostId!==t.id&&t.id!==e)return{error:"forbidden"};const a=(i.guests||[]).map(m=>m.id===e?{...m,status:"left",muted:!1}:m);if(!(i.guests||[]).some(m=>m.id===e))return{error:"not_found"};const n=((d=(i.guests||[]).find(m=>m.id===e))==null?void 0:d.username)||e,o=a.filter(m=>m.status==="joined").map(m=>m.id),r=[...i.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`@${n} left the stage`,at:Date.now(),system:!0}].slice(-80),c={...i,guests:a,chat:r,broadcastReady:!1,giftSplit:{mode:((u=i.giftSplit)==null?void 0:u.mode)||"equal",shares:Vi(i.hostId,o),disclosed:!1,disclosedAt:null}};return ct({...s,active:c}),{session:c}}function Fh(e){var d,u;const t=h.user;if(!t)return{error:"signin"};const s=He(),i=s.active;if(!i||i.endedAt)return{error:"no_session"};if(i.hostId!==t.id)return{error:"host_only"};const a=(i.guests||[]).map(m=>m.id===e?{...m,status:"removed",muted:!1}:m);if(!(i.guests||[]).some(m=>m.id===e))return{error:"not_found"};const n=((d=(i.guests||[]).find(m=>m.id===e))==null?void 0:d.username)||e,o=a.filter(m=>m.status==="joined").map(m=>m.id),r=[...i.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`Host removed @${n} from the stage`,at:Date.now(),system:!0}].slice(-80),c={...i,guests:a,chat:r,broadcastReady:!1,giftSplit:{mode:((u=i.giftSplit)==null?void 0:u.mode)||"equal",shares:Vi(i.hostId,o),disclosed:!1,disclosedAt:null}};return ct({...s,active:c}),{session:c}}function Uh(e,t=!0){var d;const s=h.user;if(!s)return{error:"signin"};const i=He(),a=i.active;if(!a||a.endedAt)return{error:"no_session"};if(a.hostId!==s.id)return{error:"host_only"};const n=(a.guests||[]).map(u=>u.id===e&&u.status==="joined"?{...u,muted:!!t}:u);if(!(a.guests||[]).some(u=>u.id===e&&u.status==="joined"))return{error:"not_joined"};const o=((d=(a.guests||[]).find(u=>u.id===e))==null?void 0:d.username)||e,r=[...a.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:t?`Host muted @${o}`:`Host unmuted @${o}`,at:Date.now(),system:!0}].slice(-80),c={...a,guests:n,chat:r};return ct({...i,active:c}),{session:c}}function Gh(e){const t=h.user;if(!t)return{error:"signin"};const s=He(),i=s.active;if(!i||i.endedAt)return{error:"no_session"};const a=String(e||"").trim().slice(0,280);if(!a)return{error:"empty"};const n={id:"c_"+Date.now().toString(36),userId:t.id,username:t.username,text:a,at:Date.now()},o=[...i.chat||[],n].slice(-80),r={...i,chat:o};return ct({...s,active:r}),{session:r,message:n}}function pi({mode:e="equal",shares:t=null,disclose:s=!1}={}){var p,f;const i=h.user;if(!i)return{error:"signin"};const a=He(),n=a.active;if(!n||n.endedAt)return{error:"no_session"};if(n.hostId!==i.id)return{error:"host_only"};const o=(n.guests||[]).filter(v=>v.status==="joined").map(v=>v.id),r=[n.hostId,...o];let c,d=e==="custom"?"custom":"equal";if(d==="equal")c=Vi(n.hostId,o);else{c={};let v=0;for(const b of r){const y=Math.max(0,Number(t==null?void 0:t[b])||0);c[b]=+y.toFixed(2),v+=c[b]}if(v=+v.toFixed(2),Math.abs(v-100)>.05)return{error:"split_total",total:v,expected:100}}const u={mode:d,shares:c,disclosed:!!s||!!((p=n.giftSplit)!=null&&p.disclosed),disclosedAt:s?Date.now():((f=n.giftSplit)==null?void 0:f.disclosedAt)||null};s&&(u.disclosed=!0),s&&(u.disclosedAt=Date.now());const m={...n,giftSplit:u,broadcastReady:!!u.disclosed};return ct({...a,active:m}),{session:m}}function Vh(){var e,t,s,i;return pi({mode:((t=(e=_i())==null?void 0:e.giftSplit)==null?void 0:t.mode)||"equal",shares:((i=(s=_i())==null?void 0:s.giftSplit)==null?void 0:i.shares)||null,disclose:!0})}function Hh(){const e=h.user;if(!e)return{error:"signin"};const t=He(),s=t.active;if(!s||s.endedAt)return{error:"no_session"};if(s.hostId!==e.id)return{error:"host_only"};const i={...s,endedAt:Date.now(),broadcastReady:!1},a=[i,...(t.history||[]).filter(n=>n.id!==i.id)].slice(0,20);return ct({active:null,history:a}),{session:i}}const $d=["song","album","video","live","app","interview"],vo=["draft","active","paused","ended"];function ys(e){if(!e||typeof e!="object")return null;const t=e.fundSource==="third_party"?"third_party":"dbs",s=$d.includes(e.promoteType)?e.promoteType:"app",i=vo.includes(e.status)?e.status:"draft",a=Number(e.deadline)||0;return{id:String(e.id||""),title:String(e.title||"").slice(0,120),promoteType:s,budget:Math.max(0,Number(e.budget)||0),deadline:a,fundSource:t,managementFeePct:t==="third_party"?20:0,reward:String(e.reward||"").slice(0,200),status:i,participants:Array.isArray(e.participants)?e.participants:[],submissions:Array.isArray(e.submissions)?e.submissions:[],createdAt:Number(e.createdAt)||Date.now(),createdBy:e.createdBy||null}}function Ws(e){h={...h,missions:e},q(h)}function wn({status:e=null}={}){const t=(h.missions||[]).map(ys).filter(Boolean);if(!e)return t;const s=Array.isArray(e)?e:[e];return t.filter(i=>s.includes(i.status))}function zh(e){return wn().find(t=>t.id===e)||null}function Wh(e={}){var r;const t=String(e.title||"").trim().slice(0,120);if(!t)return{error:"required"};const s=$d.includes(e.promoteType)?e.promoteType:"app",i=e.fundSource==="third_party"?"third_party":"dbs";let a=e.deadline;if(typeof a=="string"&&a){const c=Date.parse(a);a=Number.isFinite(c)?c:Date.now()+7*864e5}else a=Number(a)||Date.now()+7*864e5;const n=vo.includes(e.status)?e.status:"active",o=ys({id:"msn_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:t,promoteType:s,budget:Number(e.budget)||0,deadline:a,fundSource:i,reward:String(e.reward||"").trim().slice(0,200)||"Demo reward · TEST MODE",status:n,participants:[],submissions:[],createdAt:Date.now(),createdBy:((r=h.user)==null?void 0:r.id)||"demo_admin"});return Ws([o,...h.missions||[]]),o}function Yh(e,t){if(!vo.includes(t))return{error:"bad_status"};let s=null;const i=(h.missions||[]).map(a=>{const n=ys(a);return!n||n.id!==e?a:(s={...n,status:t},s)});return s?(Ws(i),s):{error:"not_found"}}function Jh(e){const t=h.user;if(!t)return{error:"signin"};let s=null;const i=(h.missions||[]).map(a=>{const n=ys(a);if(!n||n.id!==e)return a;if(n.status!=="active")return s={error:"not_active",mission:n},a;if((n.participants||[]).some(c=>c.userId===t.id))return s={error:"already_joined",mission:n},a;const r={userId:t.id,username:t.username||"creator",joinedAt:Date.now(),score:0,referralCode:"REF-"+t.id.slice(0,6).toUpperCase()+"-"+Math.random().toString(36).slice(2,5).toUpperCase()};return s={...n,participants:[...n.participants||[],r]},s});return s?(s.error||Ws(i),s):{error:"not_found"}}function Qh(e,{proof:t=""}={}){const s=h.user;if(!s)return{error:"signin"};const i=String(t||"").trim().slice(0,400);if(!i)return{error:"required"};let a=null;const n=(h.missions||[]).map(o=>{const r=ys(o);if(!r||r.id!==e)return o;if(r.status!=="active")return a={error:"not_active",mission:r},o;if(!(r.participants||[]).some(m=>m.userId===s.id))return a={error:"not_joined",mission:r},o;const d={id:"sub_"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),userId:s.id,username:s.username||"creator",proof:i,at:Date.now(),status:"pending"},u=(r.participants||[]).map(m=>m.userId===s.id?{...m,score:(Number(m.score)||0)+10}:m);return a={...r,participants:u,submissions:[d,...r.submissions||[]]},a});return a?(a.error||Ws(n),a):{error:"not_found"}}function Xh(e,t=5){const s=h.user;if(!s)return{error:"signin"};const i=Math.max(1,Math.min(50,Number(t)||5));let a=null;const n=(h.missions||[]).map(o=>{const r=ys(o);if(!r||r.id!==e)return o;if(!(r.participants||[]).some(u=>u.userId===s.id))return a={error:"not_joined",mission:r},o;const d=(r.participants||[]).map(u=>u.userId===s.id?{...u,score:(Number(u.score)||0)+i}:u);return a={...r,participants:d},a});return a?(a.error||Ws(n),a):{error:"not_found"}}function Zh(e){const t=zh(e);return t?[...t.participants||[]].map(s=>({userId:s.userId,username:s.username,score:Number(s.score)||0,referralCode:s.referralCode||"",joinedAt:s.joinedAt,submissions:(t.submissions||[]).filter(i=>i.userId===s.userId).length})).sort((s,i)=>i.score-s.score||(s.joinedAt||0)-(i.joinedAt||0)):[]}function ef({force:e=!1}={}){if((h.missions||[]).length&&!e)return{skipped:!0,missions:wn()};const s=Date.now(),i=864e5,a=[{id:"msn_demo_song",title:"Push Long Story Short (clip challenge)",promoteType:"song",budget:2500,deadline:s+14*i,fundSource:"dbs",reward:"$50–$200 demo credits by rank · DBS-funded marketing",status:"active",participants:[{userId:"clipper_demo",username:"ClipQueen",joinedAt:s-2*i,score:42,referralCode:"REF-CLIP-AAA"},{userId:"dbs",username:"DatBoiSkeet",joinedAt:s-i,score:28,referralCode:"REF-DBS-001"}],submissions:[{id:"sub_demo1",userId:"clipper_demo",username:"ClipQueen",proof:"https://example.com/tiktok/lss-clip-1 · 12k views",at:s-i,status:"pending"}],createdAt:s-3*i,createdBy:"demo_admin"},{id:"msn_demo_live",title:"Boost Friday Night Live",promoteType:"live",budget:800,deadline:s+5*i,fundSource:"third_party",reward:"Share of $800 pot after 20% management fee",status:"active",participants:[],submissions:[],createdAt:s-i,createdBy:"demo_admin"},{id:"msn_demo_app",title:"Download DBS · invite 3 friends",promoteType:"app",budget:1200,deadline:s+30*i,fundSource:"dbs",reward:"Referral bonus stack · verified installs only",status:"active",participants:[],submissions:[],createdAt:s-5*i,createdBy:"demo_admin"},{id:"msn_demo_ended",title:"Ladies Only teaser push (ended)",promoteType:"video",budget:500,deadline:s-2*i,fundSource:"third_party",reward:"Completed · demo archive",status:"ended",participants:[{userId:"clipper_demo",username:"ClipQueen",joinedAt:s-10*i,score:90,referralCode:"REF-CLIP-OLD"}],submissions:[],createdAt:s-20*i,createdBy:"demo_admin"}].map(ys);return Ws(a),{seeded:a.length,missions:a}}const Ed=60*1e3,bo=60*1e3,Di=2,Sn=3,$n=3,Hi=3,tf=["song","beat","music_video"],sf=[...tf,"freestyle"];function xd(){const e=h.spotlight||{};return{nowPlaying:e.nowPlaying||null,queue:Array.isArray(e.queue)?e.queue:[],history:Array.isArray(e.history)?e.history:[],houseIndex:typeof e.houseIndex=="number"?e.houseIndex:0}}function Ee(e){return h={...h,spotlight:e},q(h),e}function af(e){return e==="freestyle"?"Live Freestyle":e==="beat"?"Beat":e==="music_video"?"Music Video":"Song"}function kr(e,t="ended"){return e?{id:e.id,userId:e.userId,username:e.username,type:e.type,title:e.title,artist:e.artist,startedAt:e.startedAt,endedAt:Date.now(),extensions:e.extensions||0,playCount:e.playCount||1,reason:t}:null}function me(e=Date.now()){let t=xd(),s=t.nowPlaying;if(!s)return nf(t,e);if(s.house)return t;if(s.type==="freestyle"&&s.endsAt&&e>=s.endsAt&&!s.awaitingPlayAnother){if(Object.keys(s.keepGoingVotes||{}).length>=Sn&&(s.extensions||0)<Di&&!s.extensionApplied){s={...s,extensions:(s.extensions||0)+1,endsAt:e+bo,keepGoingVotes:{},extensionApplied:!1,voteWindowOpen:!0};const u={...t,nowPlaying:s};return Ee(u),u}const n=[kr(s,"timer"),...t.history||[]].slice(0,30),o=[...t.queue||[]];let r=null,c=typeof t.houseIndex=="number"?t.houseIndex:0;if(o.length){const u=o.shift();r=Fa(u,e)}else r=Ua(vs(c),e);const d={nowPlaying:r,queue:o,history:n,houseIndex:c};return Ee(d),d}if(s.awaitingPlayAnother&&s.playAnotherDeadline&&e>=s.playAnotherDeadline){const i=Object.keys(s.playAnotherVotes||{}).length,a=s.playCount||1;if(i>=$n&&a<Hi){s={...s,awaitingPlayAnother:!1,playAnotherVotes:{},playAnotherDeadline:null,playCount:a+1,title:s.nextTitle||s.title,startedAt:e,endsAt:null,nextTitle:null};const u={...t,nowPlaying:s};return Ee(u),u}const n=[kr(s,"play_another_fail"),...t.history||[]].slice(0,30),o=[...t.queue||[]];let r=null,c=typeof t.houseIndex=="number"?t.houseIndex:0;o.length?r=Fa(o.shift(),e):r=Ua(vs(c),e);const d={nowPlaying:r,queue:o,history:n,houseIndex:c};return Ee(d),d}return t}function Fa(e,t=Date.now()){const s=e.type==="freestyle";return{id:"sp_"+t.toString(36)+"_"+Math.random().toString(36).slice(2,6),userId:e.userId,username:e.username,type:e.type,title:e.title||(s?"Live Freestyle":"Untitled"),artist:e.artist||e.username,cover:e.cover||"",startedAt:t,endsAt:s?t+Ed:null,extensions:0,playCount:1,keepGoingVotes:{},playAnotherVotes:{},voteWindowOpen:s,awaitingPlayAnother:!1,playAnotherDeadline:null,reactions:{fire:0,heart:0,clap:0},chat:[{id:"c_"+t.toString(36),userId:"system",username:"DBS",text:`${e.username} took the Spotlight · ${af(e.type)} · TEST MODE`,at:t,system:!0}]}}function ue(){const e=me();return{nowPlaying:e.nowPlaying||null,queue:[...e.queue||[]],history:[...e.history||[]],houseIndex:typeof e.houseIndex=="number"?e.houseIndex:0,thresholds:{keepGoing:Sn,playAnother:$n,maxExtensions:Di,maxUploadStreak:Hi,freestyleMs:Ed}}}function Cd(){const e=[];for(const s of fe||[])!s||!s.embed||(s.category==="Music Videos"?e.push({id:s.id,title:s.title,artist:s.artist||"DatBoiSkeet",embed:s.embed,youtube:s.youtube||"",kind:"music_video",chipLabel:"House · Music Video",note:"DatBoiSkeet catalog · original YouTube · not a live act",cover:s.cover||""}):s.category==="Interviews"&&e.push({id:s.id,title:s.title,artist:s.artist||"DatBoiSkeet",embed:s.embed,youtube:s.youtube||"",kind:"interview",chipLabel:"House · Interview",note:"DatBoiSkeet interview · original YouTube · not a live act",cover:s.cover||""}));const t=(fr||[]).find(s=>s.id==="pl-vlogs");if(t&&t.youtube){const s=String(t.youtube).match(/[?&]list=([^&]+)/),i=s&&s[1];i&&e.push({id:"house-bts-vlogs",title:t.title||"DatBoiSkeet Vlogs",artist:"DatBoiSkeet",embed:"https://www.youtube.com/embed/videoseries?list="+i,youtube:t.youtube,kind:"bts",chipLabel:"House · BTS",note:"Channel vlogs · dedicated BTS clips thin · original YouTube · not a live act",cover:""})}return e}function Ad(){const e=Cd().length;return e>0?e:1}function vs(e){const t=Cd();if(!t.length)return{id:"house_empty",title:"DatBoiSkeet catalog",artist:"DatBoiSkeet",embed:"",youtube:"https://www.youtube.com/@DatBoiSkeet1",kind:"music_video",chipLabel:"House · Music Video",note:"Catalog loading · not a live act",cover:"",status:"House rotation"};const s=(e%t.length+t.length)%t.length;return{...t[s],status:t[s].chipLabel}}function Ua(e,t=Date.now()){return{id:"house_"+(e.id||"x")+"_"+t.toString(36),userId:"dbs",username:"DatBoiSkeet",type:"music_video",house:!0,houseKind:e.kind||"music_video",chipLabel:e.chipLabel||"House · Music Video",title:e.title,artist:e.artist||"DatBoiSkeet",embed:e.embed||"",youtube:e.youtube||"",note:e.note||"House catalog · not a live act",cover:e.cover||"",startedAt:t,endsAt:null,extensions:0,playCount:1,keepGoingVotes:{},playAnotherVotes:{},voteWindowOpen:!1,awaitingPlayAnother:!1,playAnotherDeadline:null,reactions:{fire:0,heart:0,clap:0},chat:[{id:"c_house_"+t.toString(36),userId:"system",username:"DBS",text:`House catalog · ${e.chipLabel||"House"} · ${e.title} · not a live act · TEST MODE`,at:t,system:!0}]}}function nf(e,t=Date.now()){if(e.nowPlaying)return e;const s=typeof e.houseIndex=="number"?e.houseIndex:0,i=vs(s),a=Ua(i,t),n={...e,nowPlaying:a,houseIndex:s};return Ee(n),n}function Td(){const e=xd();return vs(typeof e.houseIndex=="number"?e.houseIndex:0)}function rf({type:e="song",title:t="",artist:s=""}={}){const i=h.user;if(!i)return{error:"signin"};const a=sf.includes(e)?e:"song",n=me(),o=i.id,r=(n.queue||[]).some(b=>b.userId===o),c=n.nowPlaying&&!n.nowPlaying.house&&n.nowPlaying.userId===o&&!n.nowPlaying.awaitingPlayAnother;if(r||c)return{error:"already_queued",state:ue()};const d=String(t||"").trim().slice(0,80)||(a==="freestyle"?"Live Freestyle":a==="beat"?"Untitled Beat":a==="music_video"?"Untitled MV":"Untitled Song"),u=String(s||i.username||"").trim().slice(0,60),m={id:"q_"+Date.now().toString(36),userId:o,username:i.username,type:a,title:d,artist:u,cover:"",joinedAt:Date.now()};let p=n.nowPlaying,f=[...n.queue||[]],v=typeof n.houseIndex=="number"?n.houseIndex:0;return p?(p.house,f.push(m)):(p=Fa(m),f=[]),Ee({...n,nowPlaying:p,queue:f,houseIndex:v}),{ok:!0,state:ue()}}function bl(){const e=h.user;if(!e)return{error:"signin"};const t=me(),s=(t.queue||[]).length,i=(t.queue||[]).filter(a=>a.userId!==e.id);return i.length===s?{error:"not_in_queue"}:(Ee({...t,queue:i}),{ok:!0,state:ue()})}function of(e){if(!h.user)return{error:"signin"};const s=me(),i=(s.queue||[]).filter(a=>a.id!==e);return Ee({...s,queue:i}),{ok:!0,state:ue()}}function Id(e="advance"){if(!h.user)return{error:"signin"};const s=me(),i=s.nowPlaying,a=!!(i&&i.house),n=i&&!a?[kr(i,e),...s.history||[]].slice(0,30):[...s.history||[]],o=[...s.queue||[]];let r=typeof s.houseIndex=="number"?s.houseIndex:0;a&&(r=(r+1)%Ad());let c=null;return o.length?c=Fa(o.shift()):c=Ua(vs(r)),Ee({nowPlaying:c,queue:o,history:n,houseIndex:r}),{ok:!0,state:ue()}}function lf(){return Id("skip")}function cf(){const e=h.user;if(!e)return{error:"signin"};const t=me(),s=t.nowPlaying;if(!s)return{error:"empty_stage"};if(s.house)return{error:"house_use_skip"};if(s.type==="freestyle")return{error:"freestyle_use_timer"};if(s.awaitingPlayAnother)return{error:"already_voting"};!(s.userId===e.id)&&te();const a=s.playCount||1;if(a>=Hi)return Id("max_streak");const n={...s,awaitingPlayAnother:!0,playAnotherVotes:{},playAnotherDeadline:Date.now()+30*1e3,nextTitle:s.title+" (take "+(a+1)+")"};return Ee({...t,nowPlaying:n}),{ok:!0,state:ue()}}function df(){const e=h.user;if(!e)return{error:"signin"};const t=me(),s=t.nowPlaying;if(!s||s.type!=="freestyle")return{error:"no_freestyle"};if(!s.voteWindowOpen)return{error:"window_closed"};if(s.awaitingPlayAnother)return{error:"wrong_mode"};if((s.extensions||0)>=Di)return{error:"max_extensions"};const i={...s.keepGoingVotes||{}};if(i[e.id])return{error:"already_voted",state:ue()};i[e.id]=Date.now();let a={...s,keepGoingVotes:i};const n=Object.keys(i).length;return n>=Sn&&(s.extensions||0)<Di&&(a={...a,extensions:(s.extensions||0)+1,endsAt:Date.now()+bo,keepGoingVotes:{},voteWindowOpen:!0}),Ee({...t,nowPlaying:a}),{ok:!0,state:ue(),votes:Object.keys(a.keepGoingVotes||{}).length||n}}function uf(e=2){const t=me(),s=t.nowPlaying;if(!s||s.type!=="freestyle")return{error:"no_freestyle"};const i={...s.keepGoingVotes||{}},a=Object.keys(i).length;for(let r=0;r<e;r++){const c="fan_sim_"+(a+r)+"_"+Date.now().toString(36);i[c]=Date.now()}let n={...s,keepGoingVotes:i};return Object.keys(i).length>=Sn&&(s.extensions||0)<Di&&(n={...n,extensions:(s.extensions||0)+1,endsAt:Date.now()+bo,keepGoingVotes:{},voteWindowOpen:!0}),Ee({...t,nowPlaying:n}),{ok:!0,state:ue()}}function pf(){const e=h.user;if(!e)return{error:"signin"};const t=me(),s=t.nowPlaying;if(!s||!s.awaitingPlayAnother)return{error:"no_vote"};const i={...s.playAnotherVotes||{}};if(i[e.id])return{error:"already_voted",state:ue()};i[e.id]=Date.now();let a={...s,playAnotherVotes:i};const n=Object.keys(i).length,o=s.playCount||1;return n>=$n&&o<Hi&&(a={...a,awaitingPlayAnother:!1,playAnotherVotes:{},playAnotherDeadline:null,playCount:o+1,title:s.nextTitle||s.title,startedAt:Date.now(),endsAt:null,nextTitle:null}),Ee({...t,nowPlaying:a}),{ok:!0,state:ue()}}function mf(e=2){const t=me(),s=t.nowPlaying;if(!s||!s.awaitingPlayAnother)return{error:"no_vote"};const i={...s.playAnotherVotes||{}},a=Object.keys(i).length;for(let c=0;c<e;c++)i["fan_pa_"+(a+c)+"_"+Date.now().toString(36)]=Date.now();let n={...s,playAnotherVotes:i};const o=Object.keys(i).length,r=s.playCount||1;return o>=$n&&r<Hi&&(n={...n,awaitingPlayAnother:!1,playAnotherVotes:{},playAnotherDeadline:null,playCount:r+1,title:s.nextTitle||s.title,startedAt:Date.now(),endsAt:null,nextTitle:null}),Ee({...t,nowPlaying:n}),{ok:!0,state:ue()}}function hf(e="fire"){const t=me(),s=t.nowPlaying;if(!s)return{error:"empty_stage"};const i=["fire","heart","clap"].includes(e)?e:"fire",a={...s.reactions||{fire:0,heart:0,clap:0}};return a[i]=(a[i]||0)+1,Ee({...t,nowPlaying:{...s,reactions:a}}),{ok:!0,state:ue()}}function ff(e){const t=h.user;if(!t)return{error:"signin"};const s=String(e||"").trim().slice(0,200);if(!s)return{error:"empty"};const i=me(),a=i.nowPlaying;if(!a)return{error:"empty_stage"};const n=[...a.chat||[],{id:"c_"+Date.now().toString(36),userId:t.id,username:t.username,text:s,at:Date.now()}].slice(-40);return Ee({...i,nowPlaying:{...a,chat:n}}),{ok:!0,state:ue()}}function gf(e=20){return(me().history||[]).slice(0,e)}function dt(){const e=h.fanClubs||{clubs:[],posts:{},seeded:!1};return{clubs:Array.isArray(e.clubs)?e.clubs:[],posts:e.posts&&typeof e.posts=="object"?e.posts:{},seeded:!!e.seeded}}function Ys(e){h={...h,fanClubs:e},q(h)}function Pd(e){return e+"_"+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}function Md(){return ut(),dt().clubs.slice().sort((e,t)=>e.official&&!t.official?-1:!e.official&&t.official?1:(t.memberCount||0)-(e.memberCount||0))}function zi(e){return ut(),dt().clubs.find(t=>t.id===e)||null}function ut({force:e=!1}={}){const t=dt();if(t.seeded&&!e&&t.clubs.length>0)return{skipped:!0,clubs:t.clubs};const s=Date.now(),i=864e5,a=[{id:"fc_official_dbs",name:"DatBoiSkeet Official",description:"Official DatBoiSkeet fan club inside DBS Lounge. Music drops, Vault tips, Foreign X-Change, and community rules — DBS branding first. Follow optional.",graphic:"/brand/pikk-logo-square.png",hostId:"dbs",hostName:"DatBoiSkeet",privacy:"public",official:!0,members:["dbs"],followers:["dbs"],mods:["dbs"],memberCount:1,createdAt:s-14*i},{id:"fc_lss_crew",name:"Long Story Short Crew",description:"Creator club for LSS listeners. Public lounge chat + PIKK+ members-only drop room.",graphic:"/music/01_Long_Story_Short_Coming_Soon.jpg",hostId:"dbs",hostName:"DatBoiSkeet",privacy:"members",official:!1,members:["dbs"],followers:["dbs"],mods:["dbs"],memberCount:1,createdAt:s-7*i},{id:"fc_ladies_only",name:"Ladies Only Circle",description:"Paid / PIKK+ gated room demo for Ladies Only supporters. Unlock via membership TEST MODE.",graphic:"/music/02_Ladies_Only_Coming_Soon.jpg",hostId:"dbs",hostName:"DatBoiSkeet",privacy:"paid",official:!1,members:["dbs"],followers:[],mods:["dbs"],memberCount:1,createdAt:s-3*i}],n={fc_official_dbs:[{id:"fcp_welcome",userId:"dbs",username:"DatBoiSkeet",text:"Welcome to the official club. Discover music on #/music · explore more on #/explore. No forced follows.",at:s-2*i,pinned:!0,removed:!1},{id:"fcp_lounge",userId:"dbs",username:"DatBoiSkeet",text:"DBS Lounge rooms stay music-first. Keep it respectful — see Community Guidelines.",at:s-i,pinned:!1,removed:!1}],fc_lss_crew:[{id:"fcp_lss1",userId:"dbs",username:"DatBoiSkeet",text:"LSS cover art is live in Coming Soon. Members can discuss theories here.",at:s-i,pinned:!1,removed:!1}],fc_ladies_only:[{id:"fcp_lo1",userId:"dbs",username:"DatBoiSkeet",text:"PIKK+ members-only preview chat. Join PIKK+ on Pricing (TEST MODE) to unlock.",at:s-12*36e5,pinned:!0,removed:!1}]};return Ys({clubs:a,posts:n,seeded:!0}),{seeded:a.length,clubs:a}}function vf({name:e,description:t,graphic:s,privacy:i="public"}={}){const a=h.user;if(!a)return{error:"signin"};const n=String(e||"").trim().slice(0,48);if(!n)return{error:"name"};const o=["public","members","paid"].includes(i)?i:"public";ut();const r=dt(),c={id:Pd("fc"),name:n,description:String(t||"").trim().slice(0,280),graphic:String(s||"/brand/pikk-logo-square.png").slice(0,200),hostId:a.id,hostName:a.username,privacy:o,official:!1,members:[a.id],followers:[a.id],mods:[a.id],memberCount:1,createdAt:Date.now()};return Ys({...r,clubs:[c,...r.clubs],posts:{...r.posts,[c.id]:[]},seeded:!0}),{ok:!0,club:c}}function En(e,t){ut();const s=dt(),i=s.clubs.findIndex(o=>o.id===e);if(i<0)return{error:"missing"};const a=t({...s.clubs[i]});if(a&&a.error)return a;const n=s.clubs.slice();return n[i]=a,Ys({...s,clubs:n}),{ok:!0,club:a}}function Ld(e){const t=h.user;return t?En(e,s=>{const i=new Set(s.members||[]);return i.add(t.id),{...s,members:[...i],memberCount:i.size}}):{error:"signin"}}function bf(e){const t=h.user;return t?En(e,s=>{if(s.hostId===t.id)return{error:"host"};const i=(s.members||[]).filter(a=>a!==t.id);return{...s,members:i,memberCount:i.length}}):{error:"signin"}}function yf(e){const t=h.user;return t?En(e,s=>{const i=new Set(s.followers||[]);return i.add(t.id),{...s,followers:[...i]}}):{error:"signin"}}function kf(e){const t=h.user;return t?En(e,s=>{const i=(s.followers||[]).filter(a=>a!==t.id);return{...s,followers:i}}):{error:"signin"}}function _d(e){const t=h.user;if(!t)return!1;const s=zi(e);return!!(s&&(s.members||[]).includes(t.id))}function wf(e){const t=h.user;if(!t)return!1;const s=zi(e);return!!(s&&(s.followers||[]).includes(t.id))}function Oi(e){const t=h.user;if(!t)return!1;const s=zi(e);return s?te()||s.hostId===t.id||(s.mods||[]).includes(t.id):!1}function Dd(e){const t=zi(e);if(!t)return{ok:!1,reason:"missing"};if(t.privacy==="public")return{ok:!0,reason:"public"};if(t.privacy==="members")return _d(e)||Oi(e)?{ok:!0,reason:"member"}:{ok:!1,reason:"members"};if(t.privacy==="paid"){const s=Wt();return({null:0,"skeet+":1,backstage:2,inner:3}[s||"null"]||0)>=1||Oi(e)?{ok:!0,reason:"paid"}:{ok:!1,reason:"paid"}}return{ok:!0,reason:"public"}}function Sf(e){return ut(),(dt().posts[e]||[]).filter(s=>!s.removed).slice().sort((s,i)=>s.pinned&&!i.pinned?-1:!s.pinned&&i.pinned?1:(i.at||0)-(s.at||0))}function $f(e,t){const s=h.user;if(!s)return{error:"signin"};const i=Dd(e);if(!i.ok)return{error:"gated",reason:i.reason};const a=String(t||"").trim().slice(0,500);if(!a)return{error:"empty"};const n=dt();if(!n.clubs.some(c=>c.id===e))return{error:"missing"};const o={id:Pd("fcp"),userId:s.id,username:s.username,text:a,at:Date.now(),pinned:!1,removed:!1},r=[o,...n.posts[e]||[]].slice(0,100);return Ys({...n,posts:{...n.posts,[e]:r}}),{ok:!0,post:o}}function Ef(e,t){if(!Oi(e))return{error:"mod"};const s=dt(),i=(s.posts[e]||[]).map(a=>a.id===t?{...a,pinned:!a.pinned}:a);return Ys({...s,posts:{...s.posts,[e]:i}}),{ok:!0}}function xf(e,t){if(!Oi(e))return{error:"mod"};const s=dt(),i=(s.posts[e]||[]).map(a=>a.id===t?{...a,removed:!0}:a);return Ys({...s,posts:{...s.posts,[e]:i}}),{ok:!0}}const yo=["instagram","tiktok","facebook","youtube","x","snapchat","other"],Od=[{id:"badge",minVerified:1,label:"Exclusive DBS badge",kind:"badge"},{id:"decoration",minVerified:2,label:"Premium avatar decoration",kind:"decoration"},{id:"skeet7",minVerified:3,label:"7 days PIKK+ (TEST MODE)",kind:"membership_trial",membership:"skeet+",days:7},{id:"skeet30",minVerified:3,requireAllLinked:!0,label:"30 days PIKK+ (all linked · min 3)",kind:"membership_trial",membership:"skeet+",days:30}],qd=[{n:1,id:"m1",label:"Profile decoration",kind:"decoration"},{n:3,id:"m3",label:"7 days PIKK+ (TEST MODE)",kind:"membership_trial",membership:"skeet+",days:7},{n:5,id:"m5",label:"30 days PIKK+ (TEST MODE)",kind:"membership_trial",membership:"skeet+",days:30},{n:10,id:"m10",label:"Premium profile bundle",kind:"bundle"},{n:25,id:"m25",label:"30 days Backstage (TEST MODE)",kind:"membership_trial",membership:"backstage",days:30},{n:50,id:"m50",label:"30 days Inner Circle (TEST MODE)",kind:"membership_trial",membership:"inner",days:30},{n:100,id:"m100",label:"Founder Promoter badge / VIP",kind:"badge"}];function Rd(){return{platformsLinked:[],challenge:null,submissions:[],rewardsClaimed:[]}}function Kd(){return{code:"",invitees:[],milestonesClaimed:[]}}function Nd(e){const t=Rd();return!e||typeof e!="object"?t:{platformsLinked:Array.isArray(e.platformsLinked)?e.platformsLinked:[],challenge:e.challenge&&typeof e.challenge=="object"?e.challenge:null,submissions:Array.isArray(e.submissions)?e.submissions:[],rewardsClaimed:Array.isArray(e.rewardsClaimed)?e.rewardsClaimed:[]}}function Bd(e){const t=Kd();return!e||typeof e!="object"?t:{code:typeof e.code=="string"?e.code:"",invitees:Array.isArray(e.invitees)?e.invitees:[],milestonesClaimed:Array.isArray(e.milestonesClaimed)?e.milestonesClaimed:[]}}function At(e){return h={...h,shareEarn:Nd(e)},q(h),h.shareEarn}function Jt(e){return h={...h,referEarn:Bd(e)},q(h),h.referEarn}function jd(e){if(!e)return"DBS-GUEST";const t=String(e.username||"fan").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8)||"FAN",s=String(e.id||"").replace(/^u_/,"").slice(-4).toUpperCase()||"DEMO";return`DBS-${t}-${s}`}function ks(e){return e+"_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function mi(e=Date.now()){return new Date(e).toISOString().slice(0,10)}function ie(){return Nd(h.shareEarn)}function yl(){return yo.slice()}function Cf(){return Od.map(e=>({...e}))}function Af({platform:e,handle:t="",url:s="",followers:i=""}={}){if(!h.user)return{error:"signin"};const n=String(e||"").toLowerCase().trim();if(!yo.includes(n))return{error:"bad_platform"};const o=String(t||"").trim().replace(/^@+/,"").slice(0,64),r=String(s||"").trim().slice(0,240);if(!o&&!r)return{error:"required"};const c=ie();if((c.platformsLinked||[]).some(m=>m.platform===n))return{error:"already_linked",shareEarn:c};const d={id:ks("plat"),platform:n,handle:o,url:r,followers:String(i||"").trim().slice(0,32),linkedAt:Date.now()},u={...c,platformsLinked:[...c.platformsLinked||[],d]};return At(u),{ok:!0,platform:d,shareEarn:ie()}}function Tf(e){const t=ie(),s={...t,platformsLinked:(t.platformsLinked||[]).filter(i=>i.id!==e)};return At(s),ie()}function If(){if(!h.user)return{error:"signin"};const t=ie();if(t.challenge&&t.challenge.status==="active")return{error:"already_active",shareEarn:t};const s=Js().code,i=Date.now(),a={id:ks("ch"),startedAt:i,endsAt:i+1440*60*1e3,adTitle:"DatBoiSkeet · Long Story Short & Ladies Only",caption:"🔥 Join me on DBS — music, live, vault & more. Long Story Short + Ladies Only Coming Soon. #DBS #PaidPartnership #ad",trackedLink:`https://dbs.app/s/${s}?utm=share24`,status:"active",disclosure:"Incentivized promotion · disclose #ad / Paid partnership"};return At({...t,challenge:a,submissions:[],rewardsClaimed:(t.rewardsClaimed||[]).filter(n=>n.challengeId!==a.id)}),{ok:!0,challenge:a,shareEarn:ie()}}function Pf(){const e=ie();if(!e.challenge||e.challenge.status!=="active")return{error:"no_active"};const t={...e.challenge,startedAt:Date.now()-1500*60*1e3,endsAt:Date.now()-3600*1e3,simulatedElapsed:!0};return At({...e,challenge:t}),{ok:!0,challenge:t,shareEarn:ie()}}function Mf(){const e=ie();if(!e.challenge)return{error:"none"};const t={...e.challenge,status:"ended",endedAt:Date.now()};return At({...e,challenge:t}),{ok:!0,challenge:t,shareEarn:ie()}}function Lf({platform:e,postUrl:t=""}={}){if(!h.user)return{error:"signin"};const i=ie();if(!i.challenge||i.challenge.status!=="active")return{error:"no_challenge"};const a=String(e||"").toLowerCase().trim();if(!yo.includes(a))return{error:"bad_platform"};const n=String(t||"").trim().slice(0,400);if(!n)return{error:"required"};if((i.submissions||[]).some(c=>c.platform===a&&(c.status==="pending"||c.status==="verified")))return{error:"duplicate",shareEarn:i};const r={id:ks("sub"),platform:a,postUrl:n,submittedAt:Date.now(),status:"pending",note:"Awaiting 24h continuous visibility check (manual/demo)"};return At({...i,submissions:[r,...i.submissions||[]]}),{ok:!0,submission:r,shareEarn:ie()}}function kl(e,t,{note:s=""}={}){if(!["pending","verified","rejected"].includes(t))return{error:"bad_status"};const i=ie();let a=null;const n=(i.submissions||[]).map(o=>o.id!==e?o:(a={...o,status:t,verifiedAt:t==="verified"?Date.now():o.verifiedAt||null,note:s||(t==="verified"?"Demo verified · 24h visibility assumed (manual)":t==="rejected"?"Rejected · ineligible / deleted / unverified":o.note)},a));return a?(At({...i,submissions:n}),{ok:!0,submission:a,shareEarn:ie()}):{error:"not_found"}}function Fd(){const e=ie();return new Set((e.submissions||[]).filter(s=>s.status==="verified").map(s=>s.platform)).size}function Ud(){const e=ie(),t=Fd(),s=(e.platformsLinked||[]).length,i=new Set((e.rewardsClaimed||[]).map(a=>a.tierId));return Od.filter(a=>{if(i.has(a.id)||t<a.minVerified)return!1;if(a.requireAllLinked){if(s<3)return!1;const n=new Set((e.platformsLinked||[]).map(r=>r.platform)),o=new Set((e.submissions||[]).filter(r=>r.status==="verified").map(r=>r.platform));for(const r of n)if(!o.has(r))return!1}return!0}).map(a=>({...a,verifiedCount:t,linkedCount:s}))}function _f(e){var o;if(!h.user)return{error:"signin"};const i=Ud().find(r=>r.id===e);if(!i)return{error:"not_claimable"};const a=ie(),n={id:ks("srw"),tierId:i.id,label:i.label,kind:i.kind,at:Date.now(),challengeId:((o=a.challenge)==null?void 0:o.id)||null,testMode:!0};return i.membership&&mn(i.membership,!0),At({...a,rewardsClaimed:[n,...a.rewardsClaimed||[]]}),{ok:!0,claim:n,shareEarn:ie(),membership:Wt()}}function Df(){return At(Rd()),ie()}function Ke(){return Bd(h.referEarn)}function Of(){return qd.map(e=>({...e}))}function Js(){const e=h.user,t=Ke();if(t.code)return t;const s=jd(e);return Jt({...t,code:s})}function Gd(){return`https://dbs.app/r/${Js().code}`}function qf({username:e=""}={}){const t=h.user;if(!t)return{error:"signin"};const s=Js(),i=String(e||"").trim().slice(0,24)||"Invitee"+(s.invitees.length+1);if(i.toLowerCase()===String(t.username||"").toLowerCase())return{error:"self_referral"};const a={id:ks("inv"),username:i,signedUpAt:Date.now(),activeDays:[],status:"pending",welcomeClaimed:!1,flaggedFraud:!1};return Jt({...s,invitees:[a,...s.invitees||[]]}),{ok:!0,invitee:a,referEarn:Ke()}}function Rf(e){const t=Ke();let s=null;const i=(t.invitees||[]).map(a=>a.id!==e?a:a.flaggedFraud?(s={error:"fraud",invitee:a},a):(s={...a,welcomeClaimed:!0,welcomeAt:Date.now()},s));return s?s.error?s:(Jt({...t,invitees:i}),{ok:!0,invitee:s,perk:"Welcome badge / profile decoration (TEST MODE)"}):{error:"not_found"}}function Kf(e,{day:t=null}={}){const s=Ke();let i=null;const a=(s.invitees||[]).map(n=>{if(n.id!==e)return n;if(n.flaggedFraud)return i={error:"fraud",invitee:n},n;const o=Number(n.signedUpAt)||Date.now(),r=o+7*864e5;let c=t;if(!c){const p=new Set(n.activeDays||[]);let f=null;for(let v=0;v<7;v++){const b=mi(o+v*864e5);if(!p.has(b)){f=b;break}}if(!f)return i={error:"window_full",invitee:n},n;c=f}const d=Date.parse(c+"T12:00:00Z");if(!Number.isFinite(d)||d<o-864e5||d>r)return i={error:"outside_window",invitee:n},n;const u=Array.from(new Set([...n.activeDays||[],c])).sort();let m=n.status;return u.length>=3&&(m="active"),i={...n,activeDays:u,status:m},i});return i?i.error?i:(Jt({...s,invitees:a}),{ok:!0,invitee:i,referEarn:Ke()}):{error:"not_found"}}function wl(e,t=!0){const s=Ke();let i=null;const a=(s.invitees||[]).map(n=>{var o;return n.id!==e?n:(i={...n,flaggedFraud:!!t,status:t?"fraud":((o=n.activeDays)==null?void 0:o.length)>=3?"active":"pending"},i)});return i?(Jt({...s,invitees:a}),{ok:!0,invitee:i,referEarn:Ke()}):{error:"not_found"}}function Vd(){return(Ke().invitees||[]).filter(t=>t.status==="active"&&!t.flaggedFraud).length}function Hd(){const e=Ke(),t=Vd(),s=new Set((e.milestonesClaimed||[]).map(i=>i.milestoneId));return qd.filter(i=>t>=i.n&&!s.has(i.id)).map(i=>({...i,activeCount:t}))}function Nf(e){if(!h.user)return{error:"signin"};const i=Hd().find(o=>o.id===e);if(!i)return{error:"not_claimable"};const a=Ke(),n={id:ks("rmw"),milestoneId:i.id,n:i.n,label:i.label,kind:i.kind,at:Date.now(),testMode:!0,note:"Distinct from Clippers commissions · TEST MODE · no real billing"};return i.membership&&mn(i.membership,!0),Jt({...a,milestonesClaimed:[n,...a.milestonesClaimed||[]]}),{ok:!0,claim:n,referEarn:Ke(),membership:Wt()}}function Bf(){const e=h.user;return Jt({...Kd(),code:jd(e)}),Ke()}function jf({force:e=!1}={}){if(!h.user)return{error:"signin"};const s=Js();if(!e&&(s.invitees||[]).length>0)return{error:"already_seeded",referEarn:s};const i=Date.now(),a=864e5,n=[{id:"inv_demo_a",username:"NovaFan",signedUpAt:i-5*a,activeDays:[mi(i-5*a),mi(i-4*a),mi(i-3*a)],status:"active",welcomeClaimed:!0,flaggedFraud:!1},{id:"inv_demo_b",username:"ClipCurious",signedUpAt:i-2*a,activeDays:[mi(i-2*a)],status:"pending",welcomeClaimed:!0,flaggedFraud:!1},{id:"inv_demo_c",username:"BottyMcBot",signedUpAt:i-6*a,activeDays:[],status:"fraud",welcomeClaimed:!1,flaggedFraud:!0}];return Jt({...s,invitees:n,milestonesClaimed:s.milestonesClaimed||[]}),{ok:!0,seeded:n.length,referEarn:Ke()}}const xn=[{id:"youtube",label:"YouTube",color:"#ff4444",hint:"YouTube Live / Studio"},{id:"tiktok",label:"TikTok",color:"#69c9d0",hint:"TikTok LIVE"},{id:"twitch",label:"Twitch",color:"#9146ff",hint:"Twitch Dashboard"},{id:"facebook",label:"Facebook",color:"#1877f2",hint:"Facebook Live"},{id:"instagram",label:"Instagram",color:"#e1306c",hint:"IG Live (demo)"},{id:"kick",label:"Kick",color:"#53fc18",hint:"Kick Studio"},{id:"custom_rtmp",label:"Custom RTMP",color:"#ffb020",hint:"Any RTMP endpoint"}],Ff=()=>({freeMaxDestinations:2,houseUnlimited:!0,houseUserIds:["dbs"],tiers:{bronze:{id:"bronze",label:"Bronze",price:4.99,maxDestinations:3,placement:!1,badge:"Bronze Streamer",perks:["3 destination slots","Campaign badge on Go Live"]},silver:{id:"silver",label:"Silver",price:9.99,maxDestinations:5,placement:!0,badge:"Silver Streamer",perks:["5 destination slots","Campaign badge","Explore / Live placement flag"]},gold:{id:"gold",label:"Gold",price:19.99,maxDestinations:7,placement:!0,badge:"Gold Streamer",perks:["All 7 destinations","Campaign badge","Priority Explore / Live placement"]}}});function $a(){return{platforms:{},selected:[],session:null,history:[],ingest:null,campaign:{tier:null,status:"none",enrolledAt:null,cancelledAt:null},campaignConfig:null}}function Cn(){const e=h.restream||$a();return{...$a(),...e,platforms:e.platforms&&typeof e.platforms=="object"?e.platforms:{},selected:Array.isArray(e.selected)?e.selected:[],history:Array.isArray(e.history)?e.history:[],campaign:{...$a().campaign,...e.campaign||{}}}}function Qs(e){return h={...h,restream:e},q(h),h.restream}function Uf(e){var s,i;if((s=e.ingest)!=null&&s.rtmpUrl&&((i=e.ingest)!=null&&i.streamKey))return e;const t="dbs_demo_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,10);return{...e,ingest:{rtmpUrl:"rtmp://ingest.dbs.local/live",streamKey:t,rotatedAt:Date.now(),note:"TEST MODE demo key · not a real media server"}}}function Qt(){let e=Cn();const t=e.ingest;return e=Uf(e),e.ingest!==t&&Qs(e),e}function zd(){const e=Qt();return xn.map(t=>{const s=e.platforms[t.id]||{};return{...t,connected:!!s.connected,connectedAt:s.connectedAt||null,handle:s.handle||"",lastError:s.lastError||null,enabled:s.enabled!==!1}})}function Gf(e,t=""){const s=xn.find(n=>n.id===e);if(!s)return{error:"unknown_platform"};const i=Qt(),a={...i.platforms,[e]:{id:e,connected:!0,connectedAt:Date.now(),handle:String(t||s.label+" Demo").slice(0,40),lastError:null,enabled:!0}};return Qs({...i,platforms:a}),{ok:!0,platform:zd().find(n=>n.id===e)}}function Vf(e){var n;const t=Qt();if(!((n=t.platforms[e])!=null&&n.connected))return{error:"not_connected"};const s={...t.platforms,[e]:{...t.platforms[e],connected:!1,disconnectedAt:Date.now(),lastError:null}},i=(t.selected||[]).filter(o=>o!==e);let a=t.session;return a&&!a.endedAt&&(a={...a,destinations:(a.destinations||[]).map(o=>o.id===e?{...o,status:"disconnected",health:"error"}:o)}),Qs({...t,platforms:s,selected:i,session:a}),{ok:!0}}function Hf(e){const t=Qt(),s=new Set(Object.values(t.platforms).filter(a=>a.connected).map(a=>a.id)),i=(Array.isArray(e)?e:[]).filter(a=>s.has(a)).slice(0,7);return Qs({...t,selected:i}),{ok:!0,selected:i}}function zf(e){var i;const t=Qt();if(!((i=t.platforms[e])!=null&&i.connected))return{error:"not_connected"};const s=new Set(t.selected||[]);return s.has(e)?s.delete(e):s.add(e),Hf([...s])}function Wd(){var i,a,n;const e=Cn(),t=Ff(),s=e.campaignConfig||{};return{...t,...s,tiers:{...t.tiers,...s.tiers||{},bronze:{...t.tiers.bronze,...((i=s.tiers)==null?void 0:i.bronze)||{}},silver:{...t.tiers.silver,...((a=s.tiers)==null?void 0:a.silver)||{}},gold:{...t.tiers.gold,...((n=s.tiers)==null?void 0:n.gold)||{}}},freeMaxDestinations:Number(s.freeMaxDestinations)>0?Number(s.freeMaxDestinations):t.freeMaxDestinations,houseUnlimited:s.houseUnlimited!==!1,houseUserIds:Array.isArray(s.houseUserIds)?s.houseUserIds:t.houseUserIds}}function Yd(){return{...$a().campaign,...Cn().campaign||{}}}function Wf(){const e=h.user;if(!e)return!1;const t=Wd();return e.id==="dbs"||e.username==="DatBoiSkeet"?!0:(t.houseUserIds||[]).includes(e.id)}function Jd(){const e=Wd();if(Wf()&&e.houseUnlimited)return{max:xn.length,source:"house_free",tier:null};const t=Yd();if(t.status==="active"&&t.tier&&e.tiers[t.tier]){const s=e.tiers[t.tier];return{max:s.maxDestinations,source:"campaign",tier:t.tier,badge:s.badge,placement:!!s.placement}}return{max:e.freeMaxDestinations,source:"free_baseline",tier:null,badge:null,placement:!1}}function Yf(){const e=h.user;if(!e)return{error:"signin"};const t=Qt();if(t.session&&!t.session.endedAt)return{error:"already_live"};const s=Object.values(t.platforms).filter(c=>c.connected).map(c=>c.id);if(!s.length)return{error:"no_platforms"};let i=(t.selected||[]).filter(c=>s.includes(c));if(!i.length)return{error:"none_selected"};const a=Jd();if(i.length>a.max)return{error:"over_cap",max:a.max,selected:i.length,source:a.source};const n=i.map((c,d)=>{const u=xn.find(p=>p.id===c),m=d===i.length-1&&i.length>2?"connecting":"streaming";return{id:c,label:(u==null?void 0:u.label)||c,status:m==="connecting"?"connecting":"streaming",health:m,startedAt:Date.now()}}),o=Yd(),r={id:ks("rs"),hostId:e.id,hostName:e.username,startedAt:Date.now(),destinations:n,selected:i.slice(),campaignTier:o.status==="active"?o.tier:null,campaignBadge:a.badge||null,placement:!!a.placement,testMode:!0,endedAt:null};return Qs({...t,session:r,selected:i}),{ok:!0,session:r}}function Jf(){const e=Qt();if(!e.session||e.session.endedAt)return{error:"offline"};const t={...e.session,endedAt:Date.now(),destinations:(e.session.destinations||[]).map(i=>({...i,status:i.health==="error"?"error":"ended",health:i.health==="error"?"error":"ended"}))},s=[t,...e.history||[]].slice(0,20);return Qs({...e,session:null,history:s}),{ok:!0,session:t,history:s}}function Qf(){const e=Cn().session;return e&&!e.endedAt?e:null}function Qd(){const e=D().connectPrefs||{};return{ageConfirmed:!!e.ageConfirmed,rulesAccepted:!!e.rulesAccepted}}function Sl(e={}){const t={...Qd(),...e};return t.ageConfirmed||(t.rulesAccepted=!1),xm(s=>({...s,connectPrefs:t})),t}const Xd=[{id:"day_one",name:"Day One",blurb:"Joined the Loyalty Club — recognition starts with showing up, not spending.",need:0,kind:"join"},{id:"listener",name:"Listener",blurb:"Logged authorized listening (demo tick). Not purchase-only.",need:1,kind:"listen"},{id:"live_attendee",name:"Live Regular",blurb:"Attended a livestream (demo stub). Healthy participation.",need:1,kind:"live"},{id:"club_member",name:"Club Member",blurb:"Joined a Fan Club discussion community.",need:1,kind:"club"},{id:"helper",name:"Helper",blurb:"Community-helper milestone (welcome tip / guidelines share demo).",need:1,kind:"help"},{id:"top_fan",name:"Top Fan",blurb:"Earned 50+ loyalty points from mixed healthy actions — gifts alone do not unlock this.",needPoints:50}];function Zd(e=Date.now()){return new Date(e).toISOString().slice(0,10)}function Wi(){const e=h.loyalty||{};return{points:Number(e.points)||0,history:Array.isArray(e.history)?e.history:[],badges:Array.isArray(e.badges)?e.badges:[],publicVisible:e.publicVisible!==!1,lastActionAt:e.lastActionAt&&typeof e.lastActionAt=="object"?e.lastActionAt:{},dayCounts:e.dayCounts&&typeof e.dayCounts=="object"?e.dayCounts:{}}}function ko(e){h={...h,loyalty:e},q(h)}function Xf(){return"loy_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function Zf(e,{cooldownMs:t=8e3,dailyCap:s=8}={}){const i=Wi(),a=Date.now(),n=Number(i.lastActionAt[e])||0;if(a-n<t)return{ok:!1,reason:"cooldown"};const o=Zd(a);return((i.dayCounts[o]||{})[e]||0)>=s?{ok:!1,reason:"daily_cap"}:{ok:!0}}function eg(e){const t=new Set(e.badges||[]),s={};return(e.history||[]).forEach(i=>{s[i.kind]=(s[i.kind]||0)+1}),Xd.forEach(i=>{if(!t.has(i.id)){if(i.needPoints!=null){e.points>=i.needPoints&&t.add(i.id);return}if(i.id==="day_one"){((e.history||[]).length>0||e.points>0)&&t.add(i.id);return}(s[i.kind]||0)>=(i.need||1)&&t.add(i.id)}}),[...t]}function Yi(){return Wi()}function tg(e){const t=Wi();return ko({...t,publicVisible:!!e}),Yi()}function sg(e,{points:t=5,note:s=""}={}){if(!h.user)return{error:"signin"};const a=Zf(e);if(!a.ok)return{error:a.reason};const n=Wi(),o=Date.now(),r=Zd(o),c={...n.dayCounts,[r]:{...n.dayCounts[r]||{},[e]:((n.dayCounts[r]||{})[e]||0)+1}},d={id:Xf(),at:o,kind:e,points:t,note:String(s||e).slice(0,120)},u={...n,points:n.points+t,history:[d,...n.history].slice(0,80),lastActionAt:{...n.lastActionAt,[e]:o},dayCounts:c};return u.badges.includes("day_one")||(u.history=u.history),u.badges=eg(u),u.badges.includes("day_one")||(u.badges=["day_one",...u.badges]),ko(u),{ok:!0,loyalty:Yi(),entry:d,newBadges:u.badges.filter(m=>!(n.badges||[]).includes(m))}}function eu(){const e=Yi(),t=new Set(e.badges||[]);return Xd.map(s=>({...s,unlocked:t.has(s.id)}))}function ig(){return ko({points:0,history:[],badges:[],publicVisible:!0,lastActionAt:{},dayCounts:{}}),Yi()}function ws(){const e=h.openMic||{};return{applications:Array.isArray(e.applications)?e.applications:[],seeded:!!e.seeded,houseIndex:typeof e.houseIndex=="number"?e.houseIndex:0}}function An(e){h={...h,openMic:e},q(h)}function ag(){return"om_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function Xs({force:e=!1}={}){const t=ws();if(t.seeded&&!e&&t.applications.length>0)return{skipped:!0,applications:t.applications};const s=Date.now(),i=864e5,a=[{id:"om_demo_approved",userId:"u_ria",username:"RiaLoops",talent:"producer",trackTitle:"Midnight Pads (demo)",profileNote:"Beatmaker · looking to collab on LSS energy",rightsCertified:!0,status:"approved",at:s-10*i,reviewedAt:s-9*i},{id:"om_demo_pending",userId:"u_dez",username:"DezOnMic",talent:"rapper",trackTitle:"Porch Light Freestyle",profileNote:"Opt-in showcase · not pay-to-win",rightsCertified:!0,status:"pending",at:s-2*i},{id:"om_demo_rejected",userId:"u_spam",username:"SpamBeats",talent:"dj",trackTitle:"Untitled drop",profileNote:"No rights cert honesty",rightsCertified:!1,status:"rejected",at:s-5*i,reviewedAt:s-4*i,reviewNote:"Rights certification required"}],n=typeof t.houseIndex=="number"?t.houseIndex:0;return An({applications:a,seeded:!0,houseIndex:n}),{seeded:a.length,applications:a}}function wr({status:e=null}={}){Xs();let t=ws().applications.slice();return e&&(t=t.filter(s=>s.status===e)),t.sort((s,i)=>(i.at||0)-(s.at||0))}function ng(){return wr({status:"approved"})}function rg(){const e=ws();return vs(typeof e.houseIndex=="number"?e.houseIndex:0)}function og(){const e=ws(),t=((typeof e.houseIndex=="number"?e.houseIndex:0)+1)%Ad();return An({...e,houseIndex:t}),vs(t)}function lg({talent:e="rapper",trackTitle:t="",profileNote:s="",rightsCertified:i=!1}={}){const a=h.user;if(!a)return{error:"signin"};if(!i)return{error:"rights"};const n=String(t||"").trim().slice(0,80);if(!n)return{error:"title"};Xs();const o=ws();if(o.applications.some(c=>c.userId===a.id&&c.status==="pending"))return{error:"pending"};const r={id:ag(),userId:a.id,username:a.username,talent:String(e||"other").slice(0,32),trackTitle:n,profileNote:String(s||"").trim().slice(0,240),rightsCertified:!0,status:"pending",at:Date.now()};return An({...o,applications:[r,...o.applications],seeded:!0}),{ok:!0,application:r}}function Sr(e,t,s=""){if(!te())return{error:"admin"};if(!["pending","approved","rejected"].includes(t))return{error:"status"};const a=ws();let n=null;const o=a.applications.map(r=>r.id!==e?r:(n={...r,status:t,reviewedAt:Date.now(),reviewNote:String(s||"").slice(0,160)},n));return n?(An({...a,applications:o}),{ok:!0,application:n}):{error:"missing"}}function cg(){var S,E;Xs(),ut();try{Ji(),Xe()}catch{}const e=ws().applications||[],t={pending:0,approved:0,rejected:0};e.forEach(w=>{const A=w.status||"pending";t[A]!==void 0?t[A]+=1:t.pending+=1});const s=e.filter(w=>w.status==="pending").sort((w,A)=>(A.at||0)-(w.at||0)),i=dt().clubs.slice().sort((w,A)=>(A.createdAt||0)-(w.createdAt||0)),a=i.slice(0,5).map(w=>({id:w.id,name:w.name,privacy:w.privacy,official:!!w.official,memberCount:w.memberCount||(w.members||[]).length||0,createdAt:w.createdAt||0})),n=Wi(),r=eu().filter(w=>w.unlocked),c=Yt(),d=oo();let u=0,m=0,p=0,f=0,v=0;d.forEach(w=>{u=U(u+(w.gross||0)),m=U(m+(w.fees||0)),p=U(p+(w.creatorShare||0)),f=U(f+(w.dbsShare||0)),v+=w.count||0});const b=h.wallet||{balance:0},y=h.catalog||[],k=ld();return{openMic:{total:e.length,byStatus:t,pending:s},fanClubs:{total:i.length,recent:a},loyalty:{points:n.points||0,badgeCount:r.length,badges:r.map(w=>w.name||w.id),publicVisible:n.publicVisible!==!1,historyCount:(n.history||[]).length,note:"Device-local loyalty for signed-in user · not a multi-fan leaderboard"},revenue:{demo:!0,chip:"demo figures · not production",gross:u,fees:m,creatorShare:p,dbsShare:f,earnCount:v,creatorAvailable:U(c.available||0),creatorHolds:U(c.holds||0),fanWalletBalance:Number(b.balance)||0,byCategory:d.filter(w=>w.count>0),catalogPublished:y.filter(w=>w.published).length,catalogTotal:y.length},moderation:{warnings:[],suspensions:[],note:"Stub · Content Polish owns Guidelines copy"},hotFeed:{openAlerts:(h.engagementAlerts||[]).filter(w=>!w.handledAt).length,totalAlerts:(h.engagementAlerts||[]).length,hotPosts:Array.isArray((S=h.hotFeed)==null?void 0:S.posts)?h.hotFeed.posts.length:0,hotLives:Array.isArray((E=h.hotFeed)==null?void 0:E.lives)?h.hotFeed.lives.length:0,note:"§38 · Build posts + Live Social lives"},stats:k}}const dg={frames:"frame",effects:"effect",banners:"banner","name styles":"nameStyle",badges:"badge"},$l=["frame-rodeo-gold","fx-snowfall","ban-skyline","name-neon","badge-dayone"];function ug(e){const t=e&&typeof e=="object"?e:{},s={};return["frame","effect","banner","nameStyle","badge"].forEach(i=>{typeof t[i]=="string"&&t[i]&&(s[i]=t[i])}),s}function Zs(){const e=h.profileShop||{};return{owned:Array.isArray(e.owned)?[...new Set(e.owned.map(String))]:[],equipped:ug(e.equipped),reduceMotion:!!e.reduceMotion}}function ei(e){h={...h,profileShop:e},q(h)}function Ht(){return Zs()}function tu(e){return e&&dg[e.category]||null}function pg(e){const t=String(e||"");if(!t)return{error:"missing"};const s=Zs();return s.owned.includes(t)?{ok:!0,already:!0,shop:Ht()}:(ei({...s,owned:[...s.owned,t]}),{ok:!0,shop:Ht()})}function mg(){const e=Zs(),t=new Set(e.owned);return $l.forEach(s=>t.add(s)),ei({...e,owned:[...t]}),{ok:!0,unlocked:$l,shop:Ht()}}function hg(e){const t=String(e||"");return t.startsWith("frame-")?"frame":t.startsWith("fx-")?"effect":t.startsWith("ban-")?"banner":t.startsWith("name-")?"nameStyle":t.startsWith("badge-")?"badge":null}function fg(e){const t=String(e||""),s=Zs();if(!s.owned.includes(t))return{error:"not_owned"};const i=hg(t);if(!i)return{error:"unknown_item"};const a={...s.equipped,[i]:t};return ei({...s,equipped:a}),{ok:!0,slot:i,shop:Ht()}}function gg(e){const t=String(e||"");if(!["frame","effect","banner","nameStyle","badge"].includes(t))return{error:"bad_slot"};const s=Zs(),i={...s.equipped};return delete i[t],ei({...s,equipped:i}),{ok:!0,shop:Ht()}}function vg(e){const t=Zs();return ei({...t,reduceMotion:!!e}),Ht()}function bg(){return ei({owned:[],equipped:{},reduceMotion:!1}),Ht()}const yg=5,kg=8,wg=[{id:"hp_maya_1",userId:"maya",username:"MayaBeats",text:"Studio loop dropping later — who wants the stem pack? 🔥",image:"/music/01_Long_Story_Short_Coming_Soon.jpg",mediaType:"image",atOffset:36e5*5,likeUsers:["dbs","fanjay","u_seed_a","u_seed_b","u_seed_c","u_seed_d","clipqueen"],comments:[{id:"hc_m1",userId:"fanjay",username:"FanJay",text:"Send it 🙌"},{id:"hc_m2",userId:"dbs",username:"DatBoiSkeet",text:"Pull up on Spotlight"},{id:"hc_m3",userId:"clipqueen",username:"ClipQueen",text:"Stem pack please"}],shares:5},{id:"hp_jay_1",userId:"fanjay",username:"FanJay",text:"Foreign X-Change fit check from the community — buffalo energy.",image:"/merch/03_blue_buffalo_jacket.jpeg",mediaType:"image",atOffset:36e5*8,likeUsers:["maya","dbs","u_seed_a","u_seed_c","u_seed_d","clipqueen","u_seed_b"],comments:[{id:"hc_j1",userId:"maya",username:"MayaBeats",text:"Jacket hits"},{id:"hc_j2",userId:"clipqueen",username:"ClipQueen",text:"Need this"}],shares:6},{id:"hp_clip_1",userId:"clipqueen",username:"ClipQueen",text:"New clip cut from last Live — tag @DatBoiSkeet if you remix 🎬",image:"/merch/06_black_ptsd_tee.jpeg",mediaType:"video",atOffset:36e5*12,likeUsers:["dbs","maya","fanjay","u_seed_a","u_seed_b","u_seed_c"],comments:[{id:"hc_c1",userId:"dbs",username:"DatBoiSkeet",text:"Clean edit"},{id:"hc_c2",userId:"maya",username:"MayaBeats",text:"Clipping goals"},{id:"hc_c3",userId:"fanjay",username:"FanJay",text:"Saved"},{id:"hc_c4",userId:"u_seed_a",username:"FanA",text:"Fire"}],shares:4},{id:"hp_dbs_boost",userId:"dbs",username:"DatBoiSkeet",text:"Community shoutout — Maya + Jay keeping the feed hot. Keep posting.",image:"/music/02_Ladies_Only_Coming_Soon.jpg",mediaType:"image",atOffset:36e5*3,likeUsers:["maya","fanjay","u_seed_a"],comments:[{id:"hc_d1",userId:"maya",username:"MayaBeats",text:"Grateful 💛"},{id:"hc_d2",userId:"fanjay",username:"FanJay",text:"Lets go"}],shares:2}];function Qe(){const e=h.hotFeed||{};return{lives:Array.isArray(e.lives)?e.lives:[],posts:Array.isArray(e.posts)?e.posts:[],seededLives:!!e.seededLives,seededPosts:!!e.seededPosts,seededPostsVer:Number(e.seededPostsVer)||0}}function su(e){h={...h,hotFeed:e},q(h)}function Sg(){const e={...h.profiles};let t=!1;const s=(i,a,n)=>{e[i]||(e[i]={id:i,username:a,bio:n,avatar:"",followers:[],following:["dbs"],verified:!1},t=!0)};s("maya","MayaBeats","Creator · beats & live demos"),s("fanjay","FanJay","Day-one fan · playlist curator"),s("clipqueen","ClipQueen","Clipper · community edits"),t&&(h={...h,profiles:e})}function Ji(){rd(),Sg();const e=Qe(),t=Number(e.seededPostsVer)||0;if(e.seededPosts&&t>=2)return Qe();if(e.seededPosts&&t<2){const c={...h.likes||{}},d={...h.comments||{}},u={...h.postShares||{}},m=(p,f,v,b)=>{c[p]=[...new Set([...c[p]||[],...f])];const y=new Set((d[p]||[]).map(S=>S.id)),k=[...d[p]||[]];(v||[]).forEach(S=>{y.has(S.id)||k.push({...S,at:S.at||Date.now()})}),d[p]=k,u[p]=Math.max(Number(u[p]||0),b)};return m("hp_maya_1",["dbs","fanjay","u_seed_a","u_seed_b","u_seed_c","u_seed_d","clipqueen"],[{id:"hc_m3",userId:"clipqueen",username:"ClipQueen",text:"Stem pack please"}],5),m("hp_jay_1",["maya","dbs","u_seed_a","u_seed_c","u_seed_d","clipqueen","u_seed_b"],[{id:"hc_j2",userId:"clipqueen",username:"ClipQueen",text:"Need this"}],6),m("hp_clip_1",["dbs","maya","fanjay","u_seed_a","u_seed_b","u_seed_c"],[{id:"hc_c4",userId:"u_seed_a",username:"FanA",text:"Fire"}],4),c.hp_dbs_boost&&(c.hp_dbs_boost=(c.hp_dbs_boost||[]).slice(0,3),u.hp_dbs_boost=Math.min(Number(u.hp_dbs_boost||0),2)),h={...h,likes:c,comments:d,postShares:u,hotFeed:{...e,seededPosts:!0,seededPostsVer:2}},q(h),Xe(),Qe()}const s=new Set((h.posts||[]).map(c=>c.id)),i=[...h.posts||[]],a={...h.likes||{}},n={...h.comments||{}},o={...h.postShares||{}},r=Date.now();return wg.forEach(c=>{s.has(c.id)||(i.unshift({id:c.id,userId:c.userId,username:c.username,text:c.text,image:c.image||"",mediaType:c.mediaType||(c.image?"image":"text"),at:r-(c.atOffset||0),house:c.userId==="dbs"}),a[c.id]=[...c.likeUsers||[]],n[c.id]=(c.comments||[]).map(d=>({...d,text:d.text,at:r-(c.atOffset||0)+6e4})),c.shares&&(o[c.id]=c.shares))}),a.p1&&a.p1.length<3&&(a.p1=[...new Set([...a.p1||[],"maya","fanjay","u_seed_a"])]),a.p2&&a.p2.length<2&&(a.p2=[...new Set([...a.p2||[],"maya","fanjay"])]),(!n.p1||n.p1.length<2)&&(n.p1=[...n.p1||[],{id:"hc_p1a",userId:"maya",username:"MayaBeats",text:"Cover art goes crazy",at:r-8e7},{id:"hc_p1b",userId:"fanjay",username:"FanJay",text:"Been waiting on this",at:r-7e7}]),o.p1=Math.max(o.p1||0,2),o.p2=Math.max(o.p2||0,1),h={...h,posts:i,likes:a,comments:n,postShares:o,hotFeed:{...e,seededPosts:!0,seededPostsVer:2}},q(h),Xe(),Qe()}function Tn(e){const t=h.likes&&h.likes[e]||[],s=h.comments&&h.comments[e]||[],i=h.postShares&&h.postShares[e]||0;return t.length+s.length+Number(i||0)}function wo(){const e=h.engagementAlertThresholds||{};return{postScore:Number.isInteger(e.postScore)&&e.postScore>0?e.postScore:10,commentCount:Number.isInteger(e.commentCount)&&e.commentCount>0?e.commentCount:5}}function $g({postScore:e,commentCount:t}={}){if(!te())return{error:"admin"};const s=i=>Number.isSafeInteger(Number(i))&&Number(i)>=1&&Number(i)<=1e6;return!s(e)||!s(t)?{error:"invalid_threshold"}:(h={...h,engagementAlertThresholds:{postScore:Number(e),commentCount:Number(t)}},q(h),Xe(),{ok:!0,thresholds:wo()})}function Xe(){const e=Qe(),t=h.posts||[],s=t.map(r=>{const c=(h.likes&&h.likes[r.id]||[]).length,d=(h.comments&&h.comments[r.id]||[]).length,u=Number(h.postShares&&h.postShares[r.id]||0),m=c+d+u;return{id:r.id,postId:r.id,score:m,likes:c,comments:d,shares:u,username:r.username,userId:r.userId,preview:(r.text||"").slice(0,120),text:r.text||"",image:r.image||"",mediaType:r.mediaType||(r.image?"image":"text"),at:r.at||0,house:r.userId==="dbs"||!!r.house}}).filter(r=>r.score>=yg).sort((r,c)=>c.score-r.score||c.at-r.at).slice(0,kg),i=Array.isArray(h.engagementAlerts)?[...h.engagementAlerts]:[],a=new Set(i.filter(r=>r.kind==="post").map(r=>r.refId)),n=wo();for(const r of t){if(a.has(r.id))continue;const c=(h.likes&&h.likes[r.id]||[]).length,d=(h.comments&&h.comments[r.id]||[]).length,u=Number(h.postShares&&h.postShares[r.id]||0),m=c+d+u;m<n.postScore&&d<n.commentCount||(i.unshift({id:"ea_post_"+r.id+"_"+Date.now().toString(36),kind:"post",refId:r.id,title:String(r.text||"Engaging post").slice(0,80),username:r.username,score:m,mediaType:r.mediaType||"text",at:Date.now(),handledAt:null,handledNote:null}),a.add(r.id))}const o=i.slice(0,60);return h={...h,hotFeed:{lives:e.lives,seededLives:e.seededLives,posts:s,seededPosts:e.seededPosts||s.length>0,seededPostsVer:Number(e.seededPostsVer)||0},engagementAlerts:o},q(h),Qe()}function iu(e=8){return Ji(),Qe().posts.length||Xe(),(Qe().posts||[]).slice(0,Math.max(1,Number(e)||8))}function au(e){const t=String(e||"");if(!t)return{error:"missing"};if(!(h.posts||[]).find(a=>a.id===t))return{error:"missing"};const i={...h.postShares||{}};return i[t]=Number(i[t]||0)+1,h={...h,postShares:i},q(h),Xe(),{ok:!0,shares:i[t],score:Tn(t)}}function Eg(e){const t=e||{},s=t.kind==="live"?"live":"post",i=String(t.refId||t.id||"");if(!i)return{error:"missing"};const a=Array.isArray(h.engagementAlerts)?[...h.engagementAlerts]:[],n=a.find(r=>r.kind===s&&r.refId===i&&!r.handledAt);if(n)return{ok:!0,alert:n,deduped:!0};const o={id:t.id||"ea_"+s+"_"+i+"_"+Date.now().toString(36),kind:s,refId:i,title:String(t.title||"Hot item").slice(0,120),username:String(t.username||""),score:Number(t.score)||0,viewers:t.viewers!=null?Number(t.viewers):void 0,gifts:t.gifts!=null?Number(t.gifts):void 0,mediaType:t.mediaType||(s==="live"?"live":"text"),at:t.at||Date.now(),handledAt:t.handledAt||null,handledNote:t.handledNote||null};return h={...h,engagementAlerts:[o,...a].slice(0,60)},q(h),{ok:!0,alert:o}}function El({openOnly:e=!0}={}){const t=Array.isArray(h.engagementAlerts)?h.engagementAlerts:[];return(e?t.filter(i=>!i.handledAt):t.slice()).sort((i,a)=>(a.at||0)-(i.at||0))}function ra(e,t){if(!te())return{error:"admin"};const s=String(e||"");if(!s)return{error:"missing"};const i=Array.isArray(h.engagementAlerts)?h.engagementAlerts:[];let a=null;const n=i.map(o=>o.id!==s?o:(a={...o,handledAt:Date.now(),handledNote:t!=null?String(t):o.handledNote||"handled"},a));return a?(h={...h,engagementAlerts:n},q(h),{ok:!0,alert:a}):{error:"missing"}}function xg(e){if(!te())return{error:"admin"};const t=h.user;if(!t)return{error:"signin"};const s=String(e||""),i=new Set(h.likes&&h.likes[s]||[]);return i.add(t.id),h={...h,likes:{...h.likes,[s]:[...i]}},q(h),Xe(),{ok:!0,count:i.size,score:Tn(s)}}function Cg(e,t){if(!te())return{error:"admin"};const s=h.user;if(!s)return{error:"signin"};const i=String(e||""),a=t.trim();if(!a)return{error:"empty"};const n={id:"c_admin_"+Date.now().toString(36),userId:s.id,username:s.username,text:a,at:Date.now(),admin:!0},o=h.comments&&h.comments[i]||[];return h={...h,comments:{...h.comments,[i]:[...o,n]}},q(h),Xe(),{ok:!0,comment:n,score:Tn(i)}}function Ag(e){if(!te())return{error:"admin"};const t=au(e);return t.error?t:{ok:!0,shares:t.shares,link:"#/posts",score:t.score}}function So(e,t){return Math.max(0,Number(e)||0)+Math.max(0,Number(t)||0)*20}function $o(e){if(!e||typeof e!="object")return null;const t=String(e.id||e.liveId||"");if(!t)return null;const s=String(e.hostId||e.userId||""),i=String(e.hostName||e.username||e.handle||"Creator"),a=Math.max(0,Number(e.viewers)||0),n=Math.max(0,Number(e.giftsTotal??e.gifts)||0),o=e.score!=null&&Number.isFinite(Number(e.score))?Number(e.score):So(a,n);return{id:t,hostId:s,hostName:i,title:String(e.title||"Live"),viewers:a,giftsTotal:n,house:!!e.house,example:!0,spikedAt:e.spikedAt||null,score:o}}function nu({force:e=!1}={}){const t=Qe();if(t.seededLives&&!e&&(t.lives||[]).length>0)return{skipped:!0,lives:t.lives.map($o).filter(Boolean)};const s=[{id:"hl_dbs_house",hostId:"dbs",hostName:"DatBoiSkeet",title:"DBS Live · Listening Session",viewers:8420,giftsTotal:186,house:!0},{id:"hl_dbs_vault",hostId:"dbs",hostName:"DatBoiSkeet",title:"Vault Drop Afterparty · House",viewers:3210,giftsTotal:94,house:!0},{id:"hl_skeetfan",hostId:"u_skeetfanatl",hostName:"SkeetFanATL",title:"ATL reacts · Long Story Short",viewers:1540,giftsTotal:42,house:!1},{id:"hl_vaultwatch",hostId:"u_vaultwatcher",hostName:"VaultWatcher",title:"Vault deep cut night",viewers:980,giftsTotal:61,house:!1},{id:"hl_fxclip",hostId:"u_fxclipper",hostName:"FXClipper",title:"Foreign X-Change clips live",viewers:2210,giftsTotal:28,house:!1},{id:"hl_nightowl",hostId:"u_nightowldbs",hostName:"NightOwlDBS",title:"Late night lounge · chill",viewers:412,giftsTotal:15,house:!1},{id:"hl_longstory",hostId:"u_longstorylistener",hostName:"LongStoryListener",title:"LSS theory hour",viewers:128,giftsTotal:7,house:!1},{id:"hl_ladies",hostId:"u_ladiesonlyfan",hostName:"LadiesOnlyFan",title:"Ladies Only countdown",viewers:67,giftsTotal:3,house:!1}].map(i=>({...i,spikedAt:null,score:So(i.viewers,i.giftsTotal)}));return su({...t,lives:s,seededLives:!0}),{ok:!0,lives:s}}function Qi(){return nu(),(Qe().lives||[]).map($o).filter(Boolean).sort((t,s)=>(s.score||0)-(t.score||0)||(s.viewers||0)-(t.viewers||0))}function Tg(e){const t=String(e||"");if(!t)return{error:"missing"};nu();const s=Qe();let i=null;const a=(s.lives||[]).map(o=>{const r=$o(o);if(!r||r.id!==t)return o;const c=r.viewers,d=r.giftsTotal,u=So(c,d);return i={...r,viewers:c,giftsTotal:d,score:u,spikedAt:Date.now()},i});if(!i)return{error:"missing"};su({...s,lives:a,seededLives:!0});const n=Eg({kind:"live",refId:i.id,title:i.title,username:i.hostName,score:i.score,viewers:i.viewers,gifts:i.giftsTotal});return{ok:!0,live:i,alert:(n==null?void 0:n.alert)||null,deduped:!!(n!=null&&n.deduped)}}function Ig(){return Qi().filter(s=>s&&!s.house).sort((s,i)=>(i.score||0)-(s.score||0)||(i.viewers||0)-(s.viewers||0)).slice(0,6).map(s=>({id:s.id,hostId:s.hostId,hostName:s.hostName,title:s.title,viewers:s.viewers,giftsTotal:s.giftsTotal,house:!!s.house,score:s.score,spikedAt:s.spikedAt||null,playbacksToday:s.playbacksToday!=null?s.playbacksToday:Math.max(1,Math.round((s.viewers||0)/40))}))}function ru(){const e=new Date().toISOString().slice(0,10),s=(cs({publishedOnly:!0,types:["song"]})||[]).map(a=>{const n=Number(a.playsToday)||Number(a.playCount)||Number(a.plays)||0;let o="";return a.coverRef&&!String(a.coverRef).startsWith("idb:")&&(o=a.coverRef),{id:a.id,title:a.title||"Untitled",artist:a.artist||"DatBoiSkeet",cover:o,playsToday:n,href:"#/music",demo:!1,day:e,status:a.status||(a.published?"Published":"Catalog")}}).filter(a=>a.playsToday>0).sort((a,n)=>n.playsToday-a.playsToday||String(a.title).localeCompare(String(n.title)));return s[0]?s[0]:{id:"demo_most_played_lss",title:"Long Story Short",artist:"DatBoiSkeet",cover:"/music/01_Long_Story_Short_Coming_Soon.jpg",playsToday:900+e.split("-").reduce((a,n)=>a+Number(n),0)%400,href:"#/music",demo:!0,day:e,status:"Coming Soon"}}function Pg({recipient:e,kind:t="profile",content:s="",coins:i,message:a=""}={}){const n=h.user;if(!n)return{error:"signin"};const o=String(e||"").trim();if(!o||o.length>120||!["profile","post","picture","short","video","live"].includes(t))return{error:"invalid_target"};if([n.id,n.handle,n.username].some(u=>u&&String(u).toLowerCase()===o.toLowerCase()))return{error:"self"};const r=Number(i);if(!Number.isSafeInteger(r)||r<1||r>1e5)return{error:"invalid_amount"};const c=Ui(h.coins);if(c.balance<r)return{error:"insufficient"};const d={id:"support_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,8),at:Date.now(),sender:n.id,recipient:o,kind:t,content:String(s).slice(0,150),coins:r,message:String(a).trim().slice(0,180),mode:"test"};return h={...h,coins:{balance:c.balance-r,history:[{at:d.at,amount:-r,note:"Creator support · TEST MODE",kind:"creator-support",supportId:d.id},...c.history].slice(0,200)},creatorSupportLedger:[d,...Array.isArray(h.creatorSupportLedger)?h.creatorSupportLedger:[]].slice(0,200)},q(h),{ok:!0,record:d,balance:h.coins.balance}}const Mg="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Eo(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||Mg).replace(/\/$/,"")}function Ss(){return Eo()}function ge(){return!!Eo()}async function je(e,{method:t="GET",body:s}={}){var o,r,c;const i=Eo();if(!i){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const a=await fetch(i+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await a.json()}catch{}if(!a.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${a.status})`);throw d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.status=a.status,d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d.requestId=(n==null?void 0:n.request_id)||null,d}return n}const Lg={me:()=>je("/memberships/me")},_e={health:()=>je("/health"),me:()=>je("/auth/me"),sessions:()=>je("/auth/sessions"),revokeOtherSessions:e=>je("/auth/sessions/revoke-others",{method:"POST",body:{password:e}}),signup:({email:e,handle:t,displayName:s,password:i,signupRoles:a=["member"],gender:n})=>je("/auth/signup",{method:"POST",body:{email:e,handle:t,display_name:s,password:i,signup_roles:a,...n?{gender:n}:{}}}),login:({email:e,password:t})=>je("/auth/login",{method:"POST",body:{email:e,password:t}}),logout:()=>je("/auth/logout",{method:"POST",body:{}}),verifyEmail:e=>je("/auth/verify",{method:"POST",body:{token:e}}),resendVerification:()=>je("/auth/resend-verification",{method:"POST",body:{}}),forgotPassword:e=>je("/auth/forgot-password",{method:"POST",body:{email:e}}),resetPassword:({token:e,password:t})=>je("/auth/reset-password",{method:"POST",body:{token:e,password:t}})},Ea=Object.freeze({GUEST:"guest",DEMO:"demo",AUTHENTICATED:"authenticated"});let qi=null;const $r=new Set;let Ns=0;function $t(){return Ns}function de(e){return e===Ns}function xa(){return Ns+=1,Ns}function Xi(e){return $r.add(e),()=>$r.delete(e)}function ou(e){const t=qi;if(qi=e,t!==null&&t!==e&&(Ns+=1),t!==e)for(const s of[...$r])try{s(t,e)}catch{}}function Ca(e){const t=e!=null&&e.id?String(e.id):"";return ou(t||null),qi}function ds(){Ns+=1,ou(null)}function qe(){return qi}function _g({demoUser:e=null,session:t=null}={}){var i;return((t==null?void 0:t.liveFromAuthMe)===!0&&((i=t==null?void 0:t.user)!=null&&i.id)?String(t.user.id):qi)?Ea.AUTHENTICATED:e?Ea.DEMO:Ea.GUEST}function Dg(e){return e===Ea.AUTHENTICATED}const lu="pikk:membership-changed",Og=/^[A-Za-z0-9][A-Za-z0-9_+.-]{0,63}$/,qg=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,3})?Z$/;function Rg(e){if(typeof e!="string")return!1;const t=qg.exec(e);if(!t)return!1;const[s,i,a,n,o,r]=t.slice(1).map(Number);if(i<1||i>12||a<1||n>23||o>59||r>59)return!1;const c=new Date(Date.UTC(s,i-1,a,n,o,r));return c.getUTCFullYear()===s&&c.getUTCMonth()===i-1&&c.getUTCDate()===a}let Er=0,nt="idle",Rt=null;function hi(){try{const e=typeof window<"u"?window:null;e&&typeof e.dispatchEvent=="function"&&typeof e.CustomEvent=="function"&&e.dispatchEvent(new e.CustomEvent(lu,{detail:In()}))}catch{}}function Kg(e){const t=e&&typeof e=="object"?e.membership:null;return!t||typeof t!="object"||Array.isArray(t)||t.authoritative!==!0||t.status!=="active"&&t.status!=="inactive"||t.status==="active"&&(typeof t.plan!="string"||!Og.test(t.plan))||t.status==="inactive"&&t.plan!==null&&t.plan!==void 0||t.billing_configured!==void 0&&typeof t.billing_configured!="boolean"||t.current_period_end!==void 0&&t.current_period_end!==null&&!Rg(t.current_period_end)||t.entitlements!==void 0&&t.entitlements!==null&&(typeof t.entitlements!="object"||Array.isArray(t.entitlements))?null:t}function xo(e="idle"){Er+=1,Rt=null,ui(null),nt=e,hi()}function Ga(){if(!Hs())return Promise.resolve(null);const e=qe();if(!e)return(nt!=="signed_out"||Sa().userId)&&xo("signed_out"),Promise.resolve(null);if(Rt&&Rt.userId===e)return Rt.promise;const t=++Er;Sa().userId!==e&&ui(null),nt="loading",hi();const s=()=>t===Er&&qe()===e,i=Promise.resolve().then(()=>Lg.me()).then(a=>{if(!s())return null;const n=Kg(a);return n?(ui(n,{userId:e}),nt="ready",hi(),Sa()):(ui(null),nt="error",hi(),null)},a=>(s()&&(ui(null),nt=a&&a.status===401?"signed_out":"error",hi()),null)).finally(()=>{Rt&&Rt.gen===t&&(Rt=null)});return Rt={userId:e,gen:t,promise:i},i}function In(){if(!Hs())return{mode:"demo"};const e=qe();if(!e)return{mode:"api",phase:"signed_out"};const t=Sa();return nt==="loading"?{mode:"api",phase:"loading"}:nt==="error"?{mode:"api",phase:"error"}:nt==="signed_out"?{mode:"api",phase:"signed_out"}:nt!=="ready"||t.userId!==e?{mode:"api",phase:"loading"}:{mode:"api",phase:"ready",status:t.status,plan:t.plan,billing_configured:t.billing_configured,current_period_end:t.current_period_end,cancel_at_period_end:t.cancel_at_period_end,entitlements:t.entitlements}}Xi(()=>xo(qe()?"idle":"signed_out"));const Ng="Signed out",Bg="Signed out on this device, but the server did not confirm sign-out. Reconnect, then sign in and sign out again to end the server session.";async function cu(){xa();let e=!0;try{await _e.logout()}catch{e=!1}return ds(),ls(),xo("signed_out"),{serverConfirmed:e,message:e?Ng:Bg}}const jg={BASE_URL:"/pikk-app/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BASE:"/pikk-app/",VITE_BUILD_SHA:"4812bea6aef06c22d84b50a23e9160dfb8a7805b",VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},du="pikk.settings.v1",xr=Object.freeze({notifyMessages:!0,notifyLive:!0,notifyDrops:!0,notifyPromos:!1,highContrast:!1,reduceMotion:!1,splashChime:!0,showSplash:!0}),Pn=()=>{try{return globalThis.localStorage||null}catch{return null}};function Bs(){var e;try{return{...xr,...JSON.parse(((e=Pn())==null?void 0:e.getItem(du))||"{}")}}catch{return{...xr}}}function Fg(e,t){var i;if(!(e in xr))return Bs();const s={...Bs(),[e]:!!t};return(i=Pn())==null||i.setItem(du,JSON.stringify(s)),s}function uu(e=Bs(),t=(s=>(s=globalThis.document)==null?void 0:s.documentElement)()){t&&(t.classList.toggle("pikk-high-contrast",!!e.highContrast),t.classList.toggle("pikk-reduce-motion",!!e.reduceMotion))}const pu="pikk.membership.v1";function mu(){try{const e=typeof import.meta<"u"&&jg||{};return!!((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||String(e.VITE_PIKK_API_BASE||"").trim())}catch{return!1}}function hu(){var e;if(mu())return null;try{return JSON.parse(((e=Pn())==null?void 0:e.getItem(pu))||"null")}catch{return null}}function Ug(e){var s;if(mu()||!e||!e.id)return null;const t={id:e.id,name:e.name,price:e.price,at:Date.now(),testMode:!0};return(s=Pn())==null||s.setItem(pu,JSON.stringify(t)),t}const Co=e=>e?`${e.name} (test mode) — billing starts when Stripe is live`:"",Gg="0.1.0",Pt=(e,t,s,i)=>`<label class="pikk-set-row"><span><strong>${l(t)}</strong>${s?`<small>${l(s)}</small>`:""}</span><input type="checkbox" class="pikk-switch" data-setting="${e}"${i[e]?" checked":""} /></label>`,mt=(e,t,s)=>`<a class="pikk-set-row pikk-set-link" href="${e}"><span><strong>${l(t)}</strong>${s?`<small>${l(s)}</small>`:""}</span><span aria-hidden="true">→</span></a>`,Mt=(e,t,s)=>`<section class="card pikk-set-group" id="set-${e}" aria-labelledby="set-${e}-h"><h2 id="set-${e}-h">${l(t)}</h2>${s}</section>`;function Cr(){var o;const e=Bs(),t=(o=D())==null?void 0:o.user,s=hu(),i=ge(),a=t?`<p class="pikk-set-who">Signed in as <strong>@${l(t.username)}</strong> · ${i&&t.authSource==="backend"?"PIKK account":"local demo account"}</p>${mt("#/profile","Edit profile","Name, bio, avatar")}<button type="button" class="btn pikk-set-btn" id="setSignOut">Sign out</button>`:`<p class="pikk-set-who">You're not signed in.</p><a class="btn primary pikk-set-btn" href="#/profile" id="setSignIn">Sign in / Create account</a>`,n=i&&(t==null?void 0:t.authSource)==="backend"?'<p id="pikkSessionStatus" class="muted" role="status" aria-live="polite">Checking active sessions…</p><form id="pikkSessionForm" hidden><label for="pikkSessionPassword">Confirm your current password</label><input id="pikkSessionPassword" type="password" autocomplete="current-password" maxlength="256" required /><p class="muted">This signs out every other active session on your PIKK account. This device stays signed in.</p><button type="submit" class="btn pikk-set-btn">Sign out other devices</button></form>':'<p class="muted">Sign in to a real PIKK account to check or revoke other sessions.</p>';return L("Settings",`
    ${Mt("account","Account",a+(s?`<p class="pikk-set-member" data-membership>${l(Co(s))}</p>`:"")+mt("#/pricing","Memberships","PIKK+ · Backstage · Inner Circle"))}
    ${Mt("security","Account security",n)}
    ${Mt("notifications","Notifications",Pt("notifyMessages","Messages","New messages and requests",e)+Pt("notifyLive","Live","When creators you follow go live",e)+Pt("notifyDrops","Music drops","New releases from DatBoiSkeet",e)+Pt("notifyPromos","Promotions","Offers and PIKK news",e)+'<p class="muted pikk-set-note">Preferences only — push notifications arrive once the PIKK backend is live.</p>')}
    ${Mt("privacy","Privacy",mt("#/crew","PIKK Crew","Who sees your Crew stories")+mt("#/favorites","Favorites","People who rank first in your feeds")+mt("#/guidelines","Community guidelines","")+mt("#/privacy","Privacy","Draft — pending legal review")+mt("#/terms?s=security","Security &amp; data breach","Terms · draft"))}
    ${Mt("appearance","Appearance",Pt("highContrast","High contrast","Brighter text and borders",e)+Pt("reduceMotion","Reduce motion","Fewer animations",e))}
    ${Mt("sound","Sound & splash",Pt("splashChime","Splash chime","Tuning-fork chime when PIKK opens",e)+Pt("showSplash","Show opening splash","3-second PIKK logo on launch",e))}
    ${Mt("more","Payments & help",mt("#/payments","Payments","Donate, coins, wallet, memberships")+mt("#/support","Support","Help & tickets"))}
    ${Mt("about","About",`<p class="pikk-set-about">PIKK Network · version <strong data-version>${Gg}</strong> · TEST MODE</p><p class="muted pikk-set-note">Settings are saved only on this device until PIKK accounts are live.</p>`)}
  `,{badge:"TEST MODE"})}function Ar(e=document.getElementById("app")){var i;e==null||e.querySelectorAll("[data-setting]").forEach(a=>a.addEventListener("change",()=>{const n=Fg(a.dataset.setting,a.checked);uu(n),g("Saved on this device")}));const t=e==null?void 0:e.querySelector("#pikkSessionForm"),s=e==null?void 0:e.querySelector("#pikkSessionStatus");if(t&&s){const a=t.querySelector("#pikkSessionPassword"),n=t.querySelector('button[type="submit"]'),o=r=>{const c=r==null?void 0:r.other_active_sessions;if(!Number.isSafeInteger(c)||c<0)throw Error("Unverified session count");s.textContent=c+" other active session"+(c===1?"":"s")+".",t.hidden=c===0};_e.sessions().then(o).catch(()=>{s.textContent="Could not verify active sessions. Sign in again or try later.",t.hidden=!0}),t.addEventListener("submit",async r=>{if(r.preventDefault(),n.disabled)return;const c=a.value;a.value="",n.disabled=!0;try{const d=await _e.revokeOtherSessions(c);if((d==null?void 0:d.ok)!==!0||!Number.isSafeInteger(d.revoked)||d.revoked<0)throw Error("Unverified revocation");o(await _e.sessions()),g(d.revoked+" other session(s) signed out.")}catch(d){s.textContent=(d==null?void 0:d.code)==="invalid_credentials"?"Current password is incorrect.":"Could not confirm session revocation. Sign in again or try later."}finally{n.disabled=!1}})}(i=e==null?void 0:e.querySelector("#setSignOut"))==null||i.addEventListener("click",async a=>{if(!ge()){Cm(),g("Signed out"),e.innerHTML=Cr(),Ar(e);return}a!=null&&a.currentTarget&&(a.currentTarget.disabled=!0);const{message:n}=await cu();g(n),e.innerHTML=Cr(),Ar(e)})}const Vg=3e3,Hg=500,zg=480,Wg="modulepreload",Yg=function(e){return"/pikk-app/"+e},xl={},Aa=function(t,s,i){let a=Promise.resolve();if(s&&s.length>0){let c=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),r=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));a=c(s.map(d=>{if(d=Yg(d),d in xl)return;xl[d]=!0;const u=d.endsWith(".css"),m=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${m}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":Wg,u||(p.as="script"),p.crossOrigin="",p.href=d,r&&p.setAttribute("nonce",r),document.head.appendChild(p),u)return new Promise((f,v)=>{p.addEventListener("load",f),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${d}`)))})}))}function n(o){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=o,window.dispatchEvent(r),!r.defaultPrevented)throw o}return a.then(o=>{for(const r of o||[])r.status==="rejected"&&n(r.reason);return t().catch(n)})},fu="pikk.contest.twerk.age18",gu=()=>{try{return globalThis.localStorage||null}catch{return null}},Jg=()=>{var e;return((e=gu())==null?void 0:e.getItem(fu))==="yes"};function Qg(){var e;(e=gu())==null||e.setItem(fu,"yes")}function Xg(){return`<section class="pikk-contest pikk-contest-gate" aria-labelledby="twerkGateH">
    <p class="kicker">Twerk Contest · 18+</p>
    <h1 id="twerkGateH">Are you 18 or older?</h1>
    <p>This contest is for adults only. Confirm you are 18+ to continue. Your answer is saved only on this device.</p>
    <p class="muted">TEST MODE: this is a self-confirmation. Real age verification will be required once PIKK Safety and the backend are live. <a href="#/verify-age">Verify age / ID</a></p>
    <div class="pikk-contest-actions">
      <button type="button" class="pikk-contest-enter" id="twerkGateYes">I'm 18 or older</button>
      <a class="pikk-contest-leave" href="#/home">No, take me back</a>
    </div>
  </section>`}function vu(){return`<section class="pikk-contest pikk-contest-rules" aria-labelledby="twerkRulesH">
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
  </section>`}const Cl=()=>Jg()?vu():Xg();function Zg(e){return e?e.can_enter?`<form id="twerkEntryForm" class="card"><h2>Go live to compete</h2>
      <p class="muted">Live, solo entries only. Just you on camera.</p>
      <label>Title <input id="twerkEntryTitle" maxlength="120" required></label>
      <div class="pikk-contest-actions"><button type="submit" class="pikk-contest-enter" id="twerkGoLive">Go live (solo)</button></div></form>`:e.gender_ok?'<p>To enter as a contestant, complete ID/age verification first.</p><a class="pikk-contest-enter" href="#/verify-age">Verify age / ID</a>':`<p class="muted">This contest is for women contestants. You can watch and vote.</p>${e.gender_set?"":'<p class="muted">Account gender not set. <a href="#/profile">Set it on your profile</a> if you are a woman who wants to enter.</p>'}`:'<p class="muted">Sign in to see whether you can enter. Watching and voting stay open.</p>'}function Tr(e=document.getElementById("app")){var s;(s=e==null?void 0:e.querySelector("#twerkGateYes"))==null||s.addEventListener("click",()=>{var i,a;Qg(),e.innerHTML=vu(),(a=(i=e.querySelector("h1"))==null?void 0:i.focus)==null||a.call(i),Tr(e)});const t=e==null?void 0:e.querySelector("#twerkEntry");t&&Aa(()=>Promise.resolve().then(()=>qr),void 0).then(async i=>{var o;if(!i.isVerificationApiConfigured())return;let a=null;try{a=await i.verificationApi.contestEligibility("twerk")}catch(r){if((r==null?void 0:r.status)!==401)return}t.innerHTML=Zg(a);const n=async r=>{var d,u;const c=(u=(d=t.querySelector("#twerkEntryTitle"))==null?void 0:d.value)==null?void 0:u.trim();if(c)try{await i.verificationApi.submitEntry("twerk",c,r),t.innerHTML='<p role="status">Entry received. It will be reviewed by moderators before it appears.</p>'}catch(m){(m==null?void 0:m.code)==="age_verification_required"?location.hash="#/verify-age":t.insertAdjacentHTML("beforeend",`<p role="alert">${String((m==null?void 0:m.message)||"Could not submit").replace(/[<>&]/g,"")}</p>`)}};(o=t.querySelector("#twerkEntryForm"))==null||o.addEventListener("submit",r=>{r.preventDefault(),n(!0)})})}const ev={BASE_URL:"/pikk-app/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BASE:"/pikk-app/",VITE_BUILD_SHA:"4812bea6aef06c22d84b50a23e9160dfb8a7805b",VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},ot=Object.freeze([{name:"Block Wars",players:"1–2",icon:"🥊",theme:"fighters",artwork:"/games/approved/01_block_wars.jpg",description:"City-based fighters, combos and special moves.",href:"#/blockwars"},{name:"PIKK Playground",players:"1–8",icon:"🎈",theme:"playground",artwork:"/games/approved/02_pikk_playground.jpg",description:"Create your character, race, jump and explore with friends."},{name:"PIKK Clash",players:"1",icon:"💎",theme:"clash",artwork:"/games/approved/03_pikk_clash.jpg",description:"Original neighborhood-themed match puzzles and venue upgrades."},{name:"PIKK Knockout",players:"1",icon:"💥",theme:"knockout",artwork:"/games/approved/04_pikk_knockout.jpg",description:"Stylized physics challenges: launch, bounce and knock targets off moving platforms."},{name:"PIKK Bowling",players:"1–4",icon:"🎳",theme:"bowling",artwork:"/games/approved/05_pikk_bowling.jpg",description:"Compete for strikes, spares and high scores."},{name:"PIKK Pickleball",players:"2–4",icon:"🏓",theme:"pickleball",artwork:"/games/approved/06_pikk_pickleball.jpg",description:"Play singles or doubles on colorful courts."},{name:"PIKK Pool",players:"1–2",icon:"🎱",theme:"pool",artwork:"/games/approved/07_pikk_pool.jpg",description:"Play 8-ball pool against friends or the computer."},{name:"PIKK Cup Pong",players:"2–4",icon:"🥤",theme:"pong",artwork:"/games/approved/08_pikk_cup_pong.jpg",description:"Aim, throw and eliminate opponents’ cups."},{name:"PIKK Poker",players:"2–8",icon:"♠️",theme:"poker",artwork:"/games/approved/09_pikk_poker.jpg",description:"Social Texas Hold’em with nonredeemable Play Chips."},{name:"PIKK Blackjack",players:"1–5",icon:"🃏",theme:"blackjack",artwork:"/games/approved/10_pikk_blackjack.jpg",description:"Try for 21 against the dealer using Play Chips."},{name:"PIKK Slots",players:"1",icon:"🎰",theme:"slots",artwork:"/games/approved/11_pikk_slots.jpg",description:"Entertainment-only reels and virtual Play Chips."},{name:"PIKK Speed",players:"2",icon:"⚡",theme:"speed",artwork:"/games/approved/12_pikk_speed.jpg",description:"Race to play your cards before your opponent."},{name:"PIKK Spades",players:"4",icon:"♠",theme:"spades",artwork:"/games/approved/13_pikk_spades.jpg",description:"Partner strategy and card battles."},{name:"PIKK Dominoes",players:"2–4",icon:"🁢",theme:"dominoes",artwork:"/games/approved/14_pikk_dominoes.jpg",description:"Match tiles and outplay opponents."},{name:"PIKK Chess",players:"2",icon:"♟",theme:"chess",artwork:"/games/approved/15_pikk_chess.jpg",description:"Challenge opponents in a classic strategy game."}]);function Ri(e){return e!=null&&e.artwork?(ev&&"/pikk-app/"||"/").replace(/\/?$/,"/")+String(e.artwork).replace(/^\/+/,""):""}const oa={videos:[{title:"Watch & discover",items:[{title:"Video Feed",href:"#/videos",detail:"Watch and discover videos",icon:"▶"},{title:"Shorts & Reels",href:"#/shorts",detail:"Browse short-form clips",icon:"▣"},{title:"24/7 Viral Live",href:"#/viral-live",detail:"Rotating viral clips · preview",icon:"◉"},{title:"Live Rooms",href:"#/live",detail:"Live room directory · TEST MODE",icon:"●"},{title:"Spotlight",href:"#/spotlight",detail:"Featured creators · preview",icon:"✦"}]},{title:"Watch together",items:[{title:"PIKK Watch Parties",detail:"Planned · authorized shared viewing",icon:"explore"},{title:"Premieres",detail:"Video premieres · Coming Soon",icon:"▶"}]}],connect:[{title:"Start here",items:[{title:"Connect",href:"#/connect",detail:"Discover people and communities",icon:"♧"},{title:"PIKK Directory",href:"#/directory",detail:"All sections and planned features",icon:"▤"}]},{title:"People & communication",items:[{title:"Messages",href:"#/messages",detail:"Open your messages",icon:"✉"},{title:"Random Chat",href:"#/connect#connect-random-chat",detail:"Preview only · real matching unavailable",icon:"◉"},{title:"Party Line",href:"#/party-line",detail:"State room directory · voice/video connection pending",icon:"☎"},{title:"Group Video Rooms",href:"#/multiguest",detail:"Existing multi-guest room preview",icon:"live"},{title:"City Connect",detail:"City-based rooms · Coming Soon",icon:"⌂"},{title:"PIKK Crew",href:"#/crew",detail:"Private story list · TEST MODE",icon:"◎"},{title:"Favorites",href:"#/favorites",detail:"People who rank first · TEST MODE",icon:"★"},{title:"Fan Clubs",href:"#/fanclubs",detail:"Creator fan clubs · TEST MODE",icon:"♛"},{title:"PIKK Friendship Match",detail:"Planned · non-dating friendship matching",icon:"explore"}]},{title:"Communities & conversations",items:[{title:"Girl Talk",href:"#/girl-talk",detail:"Protected adult women’s directory",icon:"♡"},{title:"Men’s Room",href:"#/mens-room",detail:"Protected adult men’s directory",icon:"♧"},{title:"PIKK Talk",href:"#/talk",detail:"Short text posts and community news discussions",icon:"explore"},{title:"Posts",href:"#/posts",detail:"General text and media posts",icon:"explore"},{title:"PIKK Communities",href:"#/communities",detail:"Topic discussions, polls, votes and replies · TEST MODE",icon:"#"},{title:"PIKK Lounge",href:"#/community",detail:"Community area · preview",icon:"chat"},{title:"Topic Discussions",href:"#/topics",detail:"Browse all available discussions",icon:"explore"},{title:"My Interests",href:"#/interests",detail:"Private preferences",icon:"explore"},{title:"PIKK Saved Posts",href:"#/topics?feed=saved",detail:"Private saved posts",icon:"explore"},{title:"PIKK Polls",href:"#/polls",detail:"Persistent polls · activation pending",icon:"explore"},{title:"PIKK Memories",detail:"Planned · saved memories",icon:"explore"}]},{title:"News, sports & culture",items:[{title:"PIKK News 24/7",href:"#/talk?topic=news",detail:"Community news discussions · verified live news planned",icon:"explore"},{title:"AI & Technology",href:"#/ai-hub",detail:"Coding, tools, prompts and AI discussions",icon:"explore"},{title:"PIKK Sports Central",href:"#/topics?topic=sports",detail:"Sports discussion · scores and fixtures planned",icon:"explore"},{title:"PIKK Events",href:"#/topics?topic=events",detail:"Community event discussions · tickets planned",icon:"explore"},{title:"World History",href:"#/topics?topic=history",detail:"Global history and notable people",icon:"explore"},{title:"Food & Recipes",href:"#/topics?topic=cooking",detail:"Cooking discussions · recipe library planned",icon:"explore"},{title:"Anime",href:"#/topics?topic=anime",detail:"Anime, manga and cosplay",icon:"explore"},{title:"Comics",href:"#/topics?topic=comics",detail:"Comic fan discussions",icon:"explore"}]},{title:"Hobbies & lifestyles",items:[{title:"Car Culture",href:"#/topics?topic=cars",detail:"Cars, builds and restoration",icon:"explore"},{title:"Skateboarding",href:"#/topics?topic=skateboarding",detail:"Skater discussions",icon:"explore"},{title:"BMX",href:"#/topics?topic=bmx",detail:"BMX discussions",icon:"explore"},{title:"Dirt Bikes",href:"#/topics?topic=dirt-bikes",detail:"Dirt biking discussions",icon:"explore"},{title:"ATVs",href:"#/topics?topic=atvs",detail:"ATV discussions",icon:"explore"},{title:"Motorcycles",href:"#/topics?topic=motorcycles",detail:"Motorcycle discussions",icon:"explore"},{title:"Western Lifestyle",href:"#/topics?topic=western-lifestyle",detail:"Rodeo, ranching and country living",icon:"explore"}]},{title:"Money, learning & opportunities",items:[{title:"Money Watch",href:"#/money-watch",detail:"Financial discussion directory",icon:"$"},{title:"Business Connect",href:"#/topics?topic=business",detail:"Business discussions",icon:"explore"},{title:"Financial Literacy",href:"#/topics?topic=financial-literacy",detail:"Community financial education discussion · structured lessons planned",icon:"explore"},{title:"PIKK Education",href:"#/topics?topic=education",detail:"Education discussions · courses planned",icon:"explore"},{title:"PIKK Opportunities",href:"#/topics?topic=opportunities",detail:"Community job, grant and freelance leads · applications planned",icon:"explore"}]}],dating:[{title:"Dating & matches",items:[{title:"Discover Dating",href:"#/dating",detail:"Explore dating features · TEST MODE",icon:"♡"},{title:"Matches",detail:"Mutual matches · Coming Soon",icon:"♥"},{title:"Liked You",detail:"Who liked you · Coming Soon",icon:"♡"}]},{title:"Safety & verification",items:[{title:"Age & ID Verification",detail:"Verification settings · provider availability varies",icon:"✓",href:"#/verify-age"},{title:"Safety Guidelines",href:"#/guidelines",detail:"Review community safety rules",icon:"◇"},{title:"Report & Block",href:"#/shield",detail:"PIKK Shield safety tools · TEST MODE",icon:"⚑"}]}],shop:[{title:"Shop & marketplace",items:[{title:"PIKK Shop",href:"#/shop",detail:"Browse available products",icon:"▤"},{title:"Marketplace",href:"#/marketplace",detail:"Community listings · TEST MODE",icon:"◇"},{title:"Foreign X-Change",href:"#/merch",detail:"Official merchandise",icon:"✦"},{title:"Profile Shop",href:"#/profile-shop",detail:"Creator storefront · preview",icon:"▦"},{title:"PIKK Inspiration",detail:"Planned · inspiration boards",icon:"explore"},{title:"PIKK Reviews",href:"#/topics?topic=reviews",detail:"Community product, music, food and game reviews · dedicated ratings planned",icon:"explore"},{title:"Beauty Booking",detail:"Planned · appointments",icon:"explore"}]},{title:"Purchases & payments",items:[{title:"Wallet",href:"#/wallet",detail:"Balance & activity · TEST MODE",icon:"◎"},{title:"Payments",href:"#/payments",detail:"Payments hub · TEST MODE",icon:"merch"},{title:"Donate",href:"#/donate",detail:"PIKK goal · TEST MODE",icon:"heart"},{title:"Orders & Shipping",detail:"Order tracking · Coming Soon",icon:"⛟"},{title:"Refunds",detail:"Returns & disputes · Coming Soon",icon:"↺"}]}]},tv=ot.map(e=>({title:e.name,...e.href?{href:e.href}:{},detail:e.href?"Fighting game · development preview":e.description+" · planned",icon:"game"})),Ao=Object.freeze({videos:oa.videos,connect:oa.connect,dating:oa.dating,games:[{title:"PIKK Arcade & games",items:[{title:"PIKK Arcade",href:"#/games",detail:"View the full game collection · preview",icon:"game"},...tv]},{title:"Battles, challenges & rewards",items:[{title:"Roast Arena",href:"#/roast-arena",detail:"Roast battles · preview",icon:"🔥"},{title:"PIKK Battles",href:"#/battles",detail:"Streamer vs streamer · audience votes decide · TEST MODE",icon:"⚔"},{title:"Missions & PIKK Challenges",href:"#/missions",detail:"Daily missions · TEST MODE",icon:"★"},{title:"Loyalty Rewards",href:"#/loyalty",detail:"Play Chips & rewards · no cash value",icon:"◆"}]},{title:"Gaming fan communities (discussions, not external games)",items:[{title:"Gaming Community",href:"#/topics?topic=gaming",detail:"Gaming discussions by genre",icon:"explore"},{title:"Pokémon Fans",href:"#/topics?topic=pokemon",detail:"Collecting and game discussions",icon:"explore"}]}],shop:oa.shop}),Ir=Object.freeze(Object.fromEntries(Object.entries(Ao).map(([e,t])=>[e,t.flatMap(s=>s.items)]))),sv=Object.freeze({"Video Feed":"videos","Shorts & Reels":"videos",Posts:"posts","Upload Video":"videos",Connect:"profile","PIKK Communities":"chat",Communities:"chat",Messages:"msg","Random Chat":"camera",Multistream:"live","Discover Dating":"heart","My Profile":"profile","Safety Guidelines":"heart","PIKK Arcade":"game","PIKK Speed":"game","PIKK Blackjack":"game","PIKK Slots":"game","PIKK Poker":"game","PIKK Spades":"game","PIKK Dominoes":"game","PIKK Chess":"game","PIKK Clash":"game","PIKK Knockout":"game","PIKK Playground":"game","PIKK Bowling":"game","PIKK Pickleball":"game","PIKK Pool":"game","PIKK Cup Pong":"game","Block Wars":"game","24/7 Viral Live":"live",Spotlight:"videos",Clippers:"videos",Stories:"camera",Premieres:"videos",Explore:"explore","Live Rooms":"live","Fan Clubs":"heart","Party Line":"chat",Notifications:"msg","City Connect":"explore",Events:"explore",Matches:"heart","Liked You":"heart","Age & ID Verification":"profile","Report & Block":"heart","Roast Arena":"game","PIKK Battles":"live",Missions:"game","Loyalty Rewards":"game","Profile Shop":"merch",Wallet:"merch","Sell on PIKK":"merch","Orders & Shipping":"merch",Refunds:"merch","PIKK Shop":"merch",Marketplace:"merch","Foreign X-Change":"merch","Creator Pricing":"posts"}),bu={videos:"pikkVideosMenu",connect:"pikkConnectMenu",dating:"pikkDatingMenu",games:"pikkGamesMenu",shop:"pikkShopMenu"};function is(e=!1){for(const[t,s]of Object.entries(bu)){const i=document.getElementById(s);if(!i||i.hidden)continue;i.hidden=!0;const a=document.querySelector(`#tabbar a[href="#/${t}"]`);a==null||a.setAttribute("aria-expanded","false"),e&&(a==null||a.focus())}}function iv(e,t){var r,c,d;if(!Object.hasOwn(Ir,e))return;const s=bu[e];let i=document.getElementById(s);i||(i=document.createElement("div"),i.id=s,i.className="pikk-create-overlay",i.hidden=!0,i.innerHTML=`<div class="pikk-create-sheet" role="dialog" aria-modal="true" aria-labelledby="${s}Title">
      <div class="pikk-create-head"><strong id="${s}Title">${e[0].toUpperCase()+e.slice(1)} on PIKK</strong><button type="button" class="btn ghost" data-section-close aria-label="Close ${e} menu">✕</button></div>
      ${Ao[e].map(u=>`<section class="pikk-create-menu-group" aria-label="${l(u.title)}"><h3>${l(u.title)}</h3><div class="pikk-create-options pikk-create-grid">${u.items.map(m=>{const p=`<span class="pikk-menu-icon" aria-hidden="true">${Rs[sv[m.title]||m.icon||"explore"]||Rs.explore}</span><strong class="pikk-menu-title">${l(m.title)}</strong><small>${l(m.detail)}</small>`;return m.href?`<a class="pikk-create-tile" href="${l(m.href)}">${p}</a>`:`<div class="pikk-create-tile pikk-menu-planned" aria-disabled="true">${p}</div>`}).join("")}</div></section>`).join("")}
      <button type="button" class="pikk-menu-cancel" data-section-close>Cancel</button>
      <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · Production features are not enabled until secure services are available.</p>
    </div>`,document.body.appendChild(i),i.addEventListener("click",u=>{u.target===i||u.target.closest("[data-section-close]")?is(!0):u.target.closest(".pikk-create-options a")&&is()}),document.addEventListener("keydown",u=>{if(i.hidden)return;if(u.key==="Escape"){u.preventDefault(),is(!0);return}if(u.key!=="Tab")return;const m=[...i.querySelectorAll("button:not([disabled]), a[href]")],p=m[0],f=m[m.length-1];if(!p){u.preventDefault();return}i.contains(document.activeElement)?u.shiftKey&&document.activeElement===p?(u.preventDefault(),f.focus()):!u.shiftKey&&document.activeElement===f&&(u.preventDefault(),p.focus()):(u.preventDefault(),(u.shiftKey?f:p).focus())}),window.addEventListener("hashchange",()=>is()));const a=i.hidden;is();const n=document.getElementById("pikkMusicMenu");n&&!n.hidden&&(n.hidden=!0,(r=document.querySelector('#tabbar a[href="#/music"]'))==null||r.setAttribute("aria-expanded","false"));const o=document.getElementById("pikkCreateMenu");o&&!o.hidden&&(o.hidden=!0,(c=document.querySelector('#tabbar a[href="#/create"]'))==null||c.setAttribute("aria-expanded","false")),i.hidden=!a,t==null||t.setAttribute("aria-expanded",String(a)),a?(d=i.querySelector("[data-section-close]"))==null||d.focus():t==null||t.focus()}const To=Object.freeze([{title:"Create on PIKK",items:[{title:"Post Photos",href:"#/posts?type=picture",detail:"Add photos · TEST MODE",icon:"camera"},{title:"Story",href:"#/story",detail:"Everyone or Crew · TEST MODE",icon:"camera"},{title:"Shorts / Reels",href:"#/posts?type=short",detail:"Short video · TEST MODE",icon:"videos"},{title:"Upload Video",href:"#/posts?type=video",detail:"Long video · TEST MODE",icon:"videos"},{title:"Create Post",href:"#/posts?type=text",detail:"Text / poll / link · TEST MODE",icon:"posts"},{title:"Go Live",href:"#/live?go=1",detail:"Start a stream · TEST MODE",icon:"live"},{title:"Upload Music",href:"#/music?view=upload",detail:"Beat / song · planned",icon:"music"},{title:"Sell Something",href:"#/marketplace",detail:"List a product · TEST MODE",icon:"merch"},{title:"Paid Content",href:"#/pricing",detail:"Premium creator content · planned",icon:"merch"}]},{title:"Community creation",items:[{title:"Community Post",detail:"Community-specific publishing · Planned",icon:"chat"},{title:"Create Poll",href:"#/polls",detail:"Create a persistent poll · activation pending",icon:"posts"},{title:"Create Community",detail:"Community creation · Planned",icon:"chat"},{title:"Create Chatroom",detail:"Room creation · Planned",icon:"msg"},{title:"Create Event",detail:"Events · Planned",icon:"explore"}]},{title:"Music & video production",items:[{title:"Camera Studio",href:"#/camera-studio",detail:"Local camera preview and original effects",icon:"camera"},{title:"Upload Song",detail:"Song publishing · Planned",icon:"music"},{title:"Upload Album",detail:"Album publishing · Planned",icon:"music"},{title:"Upload EP",detail:"EP publishing · Planned",icon:"music"},{title:"Upload Beats",detail:"Beat publishing · Planned",icon:"music"},{title:"Create Playlist",detail:"Playlist creation · Planned",icon:"music"},{title:"Add to Vault",detail:"Vault publishing · Planned",icon:"music"},{title:"Clippers",href:"#/clippers",detail:"Clip creators · TEST MODE",icon:"videos"}]},{title:"Broadcast & sell",items:[{title:"Schedule Live",detail:"Live scheduling · Planned",icon:"live"},{title:"PIKK Broadcast",href:"#/restream",detail:"Connect streaming platforms · TEST MODE; no live relay",icon:"live"},{title:"Seller Store",detail:"Store creation · Planned",icon:"merch"},{title:"Exclusive Content",detail:"Exclusive publishing · Planned",icon:"heart"},{title:"Creator Pricing",href:"#/pricing?focus=sell",detail:"Seller rules & apply · TEST MODE",icon:"merch"}]},{title:"Creator tools & growth",items:[{title:"PIKK Creator Studio",detail:"Planned · production creator tools",icon:"explore"},{title:"PIKK Talent Connect",href:"#/topics?topic=talent",detail:"Talent and collaboration discussions · portfolios and hiring planned",icon:"explore"},{title:"Creator Dashboard",detail:"Dedicated creator dashboard · Planned",icon:"profile"},{title:"Manage Content",detail:"Creator content management · Planned",icon:"posts"},{title:"Drafts",detail:"Draft management · Planned",icon:"posts"},{href:"#/earnings",detail:"Creator earnings · TEST MODE",icon:"merch",title:"Artist Earnings"},{title:"Share & Earn",href:"#/share",detail:"Invite and share · TEST MODE",icon:"profile"},{title:"Refer & Earn",href:"#/refer",detail:"Referral program · TEST MODE",icon:"profile"},{title:"Artist Protection",href:"#/shield",detail:"PIKK Shield local rights drafts · TEST MODE",icon:"music"},{title:"AI Support",detail:"Support assistant · Planned",icon:"chat"}]}]);Object.freeze(To.flatMap(e=>e.items));const Io=Object.freeze([{title:"Listen & discover",items:[{label:"Songs",href:"#/music?view=songs",detail:"Released singles and trending selections",icon:"♫"},{label:"Albums",href:"#/music?view=albums",detail:"Browse released albums",icon:"▣"},{label:"Playlists",href:"#/music?view=playlists",detail:"Verified YouTube playlists",icon:"▤"},{label:"Music Vault",href:"#/vault",detail:"Vault · preview",icon:"◈"}]},{title:"Artists & music culture",items:[{label:"Beats",href:"#/music?view=beats",detail:"Beat marketplace not yet available",icon:"◉"},{label:"AI Artists",href:"#/ai-artists",detail:"AI artist area · labelled AI",icon:"✦"},{label:"Open Mic",href:"#/openmic",detail:"Open mic sessions · TEST MODE",icon:"🎤"},{label:"PIKK Podcasts",href:"#/topics?topic=podcasts",detail:"Podcast discussions · channel publishing planned",icon:"music"}]}]);Object.freeze(Io.flatMap(e=>e.items));const av=Object.freeze({Songs:"music",Albums:"music",Beats:"music",Playlists:"videos","Upload Music":"music"});function fi(e=!1){const t=document.getElementById("pikkMusicMenu");if(!t||t.hidden)return;t.hidden=!0;const s=document.querySelector('#tabbar a[href="#/music"]');s==null||s.setAttribute("aria-expanded","false"),e&&(s==null||s.focus())}function nv(){let e=document.getElementById("pikkMusicMenu");return e||(e=document.createElement("div"),e.id="pikkMusicMenu",e.className="pikk-create-overlay",e.hidden=!0,e.innerHTML=`<div class="pikk-create-sheet" role="dialog" aria-modal="true" aria-labelledby="pikkMusicMenuTitle">
    <div class="pikk-create-head"><strong id="pikkMusicMenuTitle">Music on PIKK</strong><button type="button" class="btn ghost" data-music-close aria-label="Close music menu">✕</button></div>
    ${Io.map(t=>`<section class="pikk-create-menu-group" aria-label="${t.title}"><h3>${t.title}</h3><div class="pikk-create-options pikk-create-grid">${t.items.map(s=>`<a class="pikk-create-tile" href="${s.href}"><span class="pikk-menu-icon" aria-hidden="true">${Rs[av[s.label]||"music"]}</span><strong class="pikk-menu-title">${s.label}</strong><small>${s.detail}</small></a>`).join("")}</div></section>`).join("")}
    <button type="button" class="pikk-menu-cancel" data-music-close>Cancel</button>
    <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · Beat selling is not available yet · Upload Music is in Create</p>
  </div>`,document.body.appendChild(e),window.addEventListener("hashchange",()=>fi()),e.addEventListener("click",t=>{t.target===e||t.target.closest("[data-music-close]")?fi(!0):t.target.closest(".pikk-create-options a")&&fi()}),document.addEventListener("keydown",t=>{if(e.hidden||(t.key==="Escape"&&(t.preventDefault(),fi(!0)),t.key!=="Tab"))return;const s=[...e.querySelectorAll("a[href], button:not([disabled])")],i=s[0],a=s[s.length-1];if(!i){t.preventDefault();return}e.contains(document.activeElement)?t.shiftKey&&document.activeElement===i?(t.preventDefault(),a.focus()):!t.shiftKey&&document.activeElement===a&&(t.preventDefault(),i.focus()):(t.preventDefault(),(t.shiftKey?a:i).focus())}),e)}function rv(e){var a,n;const t=nv(),s=t.hidden,i=document.getElementById("pikkCreateMenu");s&&i&&!i.hidden&&(i.hidden=!0,(a=document.querySelector('#tabbar a[href="#/create"]'))==null||a.setAttribute("aria-expanded","false")),t.hidden=!s,e==null||e.setAttribute("aria-expanded",String(s)),s?(n=t.querySelector("[data-music-close]"))==null||n.focus():e==null||e.focus()}const Ta=Object.freeze([{tier:"spotlight",name:"Premium Spotlight",slots:1,day:199,week:999},{tier:"featured",name:"Featured Box",slots:2,day:99,week:499},{tier:"promo",name:"Promo Box",slots:3,day:49,week:249}]),Ie=e=>Object.freeze(e),Va=Object.freeze([{id:"featured",title:"Featured placements",link:"#/videos",items:Ta.map(e=>Ie({name:e.name,day:e.day,week:e.week,slots:e.slots}))},{id:"player",title:"Music Player placement",link:"#/home",items:[Ie({name:"Top PIKK Music Player on Home (Trending / Promoted slot)",day:149,week:699,slots:20})]},{id:"storyrail",title:"Story rail placement",link:"#/home",items:[Ie({name:"Home story rail (Trending / Promoted slot)",day:49,week:229,slots:20})]},{id:"music",title:"Music",link:"#/music",items:[Ie({name:"Trending Music boost (tracks, albums)",day:29,week:129})]},{id:"videos",title:"Videos and Clips",link:"#/videos",items:[Ie({name:"Video / Clip boost",day:19,week:89})]},{id:"live",title:"Live",link:"#/live",items:[Ie({name:"Live stream boost (pre-live + during the live)",perStream:25})]},{id:"shop",title:"Shop",link:"#/shop",items:[Ie({name:"Shop product boost",day:15,week:69}),Ie({name:"Store spotlight",week:59})]},{id:"posts",title:"Posts and Stories",link:"#/posts",items:[Ie({name:"Post / Story boost",day:9,week:39})]},{id:"profiles",title:"Profiles",link:"#/profile",items:[Ie({name:"Profile / Creator boost",day:19,week:89})]},{id:"events",title:"Events",link:"#/openmic",items:[Ie({name:"Event / Open Mic listing",perEvent:25})]},{id:"battles",title:"Battles and Roast",link:"#/giftbattles",items:[Ie({name:"Battles / Roast Arena matchup feature",perMatch:35})]},{id:"communities",title:"Communities",link:"#/communities",items:[Ie({name:"Community spotlight",week:29})]},{id:"dating",title:"Dating boost",link:"#/dating",gate:"18+ only · requires age & ID verification and safety review before launch",items:[Ie({name:"Dating profile boost",hour:4.99,day:14.99})]}]),$s=e=>"$"+(Number.isInteger(e)?e:e.toFixed(2));function ov(e){return[e.hour!=null&&`${$s(e.hour)} / hour`,e.day!=null&&`${$s(e.day)} / 24h`,e.week!=null&&`${$s(e.week)} / 7 days`,e.perStream!=null&&`${$s(e.perStream)} per stream`,e.perEvent!=null&&`${$s(e.perEvent)} per event`,e.perMatch!=null&&`${$s(e.perMatch)} per match`].filter(Boolean)}const yu=Object.freeze({player:20,storyrail:20,spotlight:1,featured:2,promo:3}),lv=Object.freeze({player:0,storyrail:0,spotlight:0,featured:0,promo:0});function cv(e,t){const s=Math.max(0,e|0),i=Math.min(s,Math.max(0,t|0)),a=s-i;return{cap:s,booked:i,left:a,soldOut:a===0,label:a===0?"Sold out":`${a} of ${s} slots left`}}const dv=e=>`#/promote?s=${e}`;function uv(e={}){return e.promoted&&e.house?"Promoted · House demo":e.trending===!0?"Trending":"House pick"}const pv=e=>({title:e.title||e.label,href:e.href||"",detail:e.detail||""});function Mn(e){return(e==="music"?Io:e==="create"?To:Ao[e]||[]).map(s=>({title:s.title,items:s.items.map(pv)}))}function mv(e){return Mn(e).flatMap(t=>t.items.map(s=>({...s,group:t.title})))}const ku=pn.map(e=>e.href.replace("#/","")),hv=Object.freeze({id:"promote",label:"Promote",links:Va.map(e=>({href:dv(e.id),label:e.title}))}),Po=Object.freeze([{id:"account",label:"Account & Settings",links:[{href:"#/profile",label:"Profile / Sign in"},{href:"#/signup",label:"Signup / Creator Apps"},{href:"#/notifications",label:"Notifications"},{label:"Settings",href:"#/settings"},{label:"PIKK Translation",detail:"Planned · translation"},{href:"#/support",label:"Support · Help & tickets"}]},{id:"owner",label:"Owner & App Progress",links:[{href:"#/admin",label:"Admin"},{href:"#/phases",label:"Development Phases"},{href:"#/launch",label:"Launch Readiness"}]}]);function fv(){const e=ku.map(t=>{const s=pn.find(i=>i.href==="#/"+t);return{id:t,label:s.label,links:mv(t).map(i=>({href:i.href,label:i.title,soon:!i.href,detail:i.detail,group:i.group}))}});return[{id:"home",label:"Home",href:"#/home"},...e,hv,{id:"directory",label:"PIKK Directory · All Sections",href:"#/directory"},{id:"explore",label:"Explore / Search",href:"#/explore"},...Po,{id:"updates",label:"What's New · App Updates",href:"#/updates"}]}const gv=3,vv=3e4,wu="pikk.playCounts.v1";let Su={};const $u=()=>{try{return globalThis.localStorage||null}catch{return null}};function Eu(){const e=$u();try{return JSON.parse((e?e.getItem(wu):Su.v)||"{}")}catch{return{}}}function bv(e){const t=JSON.stringify(e),s=$u();s?s.setItem(wu,t):Su.v=t}const Al=new Map;function Mo(e,{kind:t="audio",seconds:s=0,opened:i=!1,source:a="organic",now:n=Date.now()}={}){var u;const o=String(e||"").trim();if(!o||(t==="story"?!i:!(Number(s)>=gv)))return!1;const r=Al.get(o);if(r!=null&&n-r<vv)return!1;Al.set(o,n);const c=Eu(),d=c[o]||{total:0,promote:0};d.total+=1,a==="promote"&&(d.promote+=1),c[o]=d,bv(c);try{(u=globalThis.dispatchEvent)==null||u.call(globalThis,new CustomEvent("pikk:playcount",{detail:{id:o,count:d.total}}))}catch{}return!0}function xu(e){var t;return((t=Eu()[String(e||"").trim()])==null?void 0:t.total)||0}function Cu(e,t="audio"){return`${e} ${t==="audio"?e===1?"play":"plays":e===1?"view":"views"} · this device`}function Au(e=globalThis.document){var s,i;if(!(e!=null&&e.querySelectorAll))return;const t=a=>(String(a).match(/ytimg\.com\/vi(?:_webp)?\/([\w-]{6,})\//)||[])[1];for(const a of e.querySelectorAll('[data-yt], [data-video-id], img[src*="ytimg.com/vi"]')){const n=((s=a.dataset)==null?void 0:s.yt)||((i=a.dataset)==null?void 0:i.videoId)||t(a.getAttribute("src"));if(!n)continue;const o=a.tagName==="IMG"?a.parentElement:a;if(!o)continue;let r=o.querySelector(":scope > .pikk-play-count");const c=xu(n);if(!c){r==null||r.remove();continue}r||(r=e.createElement?e.createElement("small"):globalThis.document.createElement("small"),r.className="pikk-play-count",o.appendChild(r)),r.dataset.playCountFor=n,r.textContent=Cu(c,"video")}}const Tl="https://www.youtube.com/iframe_api";let ee=[],oe=0,K=null,la=!1,Ve=!1,Ze=!1;const se=new Set;let Il=!1,Pl=null;const Ml=new Map;function bt(e){if(!e)return"";try{const t=new URL(e);if(t.hostname.includes("youtu.be"))return t.pathname.slice(1).split("/")[0]||"";const s=t.searchParams.get("v");if(s)return s;const i=t.pathname.match(/\/embed\/([^/?]+)/);if(i)return i[1]==="videoseries"?"":i[1]}catch{}return""}function Ll(e){if(!e)return"";try{return new URL(e).searchParams.get("list")||""}catch{return""}}function Ds(e){return e?`https://i.ytimg.com/vi/${e}/hqdefault.jpg`:""}function yv(){var n,o;const e=[],t=new Set,s=new Set,i=r=>{if(r.playlistId){if(s.has(r.playlistId))return;s.add(r.playlistId)}else if(r.youtubeId){if(t.has(r.youtubeId))return;t.add(r.youtubeId)}else return;e.push(r)};for(const r of kt){const c=((n=r.links)==null?void 0:n.youtube)||"",d=bt(c)||bt(((o=r.links)==null?void 0:o.youtubeMusic)||"");d&&i({id:r.id,title:r.title,artist:r.artist||"DatBoiSkeet",cover:r.cover||Ds(d),youtubeId:d,youtube:c||`https://www.youtube.com/watch?v=${d}`,embed:`https://www.youtube.com/embed/${d}`,links:{...r.links||{},youtube:c||`https://www.youtube.com/watch?v=${d}`},kind:"track"})}for(const r of Yr){const c=Ll(r.youtube)||Ll(r.embed);c&&i({id:r.id,title:r.title,artist:"DatBoiSkeet",cover:Ds("DTe4OiX2otg")||"/brand/pikk-logo-square.png",playlistId:c,youtube:r.youtube,embed:r.embed||`https://www.youtube.com/embed/videoseries?list=${c}`,links:{youtube:r.youtube,youtubeMusic:$e.youtubeMusic,spotify:$e.spotify,apple:$e.apple},kind:"mix"})}const a=new Set(["Music Videos"]);for(const r of fe){if(!a.has(r.category||"Music Videos")||!r.featured&&!["dirty-money","93","no-love","bouquet","where-im-from","go-2-work"].includes(r.id)&&!r.featured)continue;const c=bt(r.youtube)||bt(r.embed);if(!c||t.has(c))continue;const d=kt.find(u=>{var m;return bt(((m=u.links)==null?void 0:m.youtube)||"")===c});i({id:r.id,title:r.title,artist:r.artist||"DatBoiSkeet",cover:(d==null?void 0:d.cover)||Ds(c),youtubeId:c,youtube:r.youtube,embed:r.embed||`https://www.youtube.com/embed/${c}`,links:{youtube:r.youtube,youtubeMusic:`https://music.youtube.com/watch?v=${c}`,...(d==null?void 0:d.links)||{}},kind:"mv"})}return ee=e,oe>=ee.length&&(oe=0),ee}function ht(e){return String(e||"").toLowerCase().replace(/\(.*?\)/g,"").replace(/[^a-z0-9]+/g," ").trim()}function Tu(){var i,a;const e=ru();if(!e)return{item:null,meta:null,playable:!1};const t=ht(e.title),s=ee.find(n=>ht(n.title)===t||ht(n.title).includes(t)||t.includes(ht(n.title)));if(s&&(s.youtubeId||s.playlistId))return{item:{...s},meta:e,playable:!0};for(const n of kt){if(ht(n.title)!==t&&!ht(n.title).startsWith(t)&&!t.startsWith(ht(n.title)))continue;const o=((i=n.links)==null?void 0:i.youtube)||"",r=bt(o)||bt(((a=n.links)==null?void 0:a.youtubeMusic)||"");return r?{item:{id:n.id,title:n.title,artist:n.artist||"DatBoiSkeet",cover:n.cover||Ds(r),youtubeId:r,youtube:o||`https://www.youtube.com/watch?v=${r}`,embed:`https://www.youtube.com/embed/${r}`,links:{...n.links||{},youtube:o||`https://www.youtube.com/watch?v=${r}`},kind:"track"},meta:e,playable:!0}:{item:{id:n.id,title:n.title,artist:n.artist||"DatBoiSkeet",cover:n.cover||e.cover||"",youtube:o||$e.youtube,embed:"",links:{...n.links||{}},kind:"track"},meta:e,playable:!1}}for(const n of fe){if(ht(n.title)!==t&&!ht(n.title).includes(t))continue;const o=bt(n.youtube)||bt(n.embed);if(o)return{item:{id:n.id,title:n.title,artist:n.artist||"DatBoiSkeet",cover:Ds(o),youtubeId:o,youtube:n.youtube,embed:n.embed||`https://www.youtube.com/embed/${o}`,links:{youtube:n.youtube,youtubeMusic:`https://music.youtube.com/watch?v=${o}`},kind:"mv"},meta:e,playable:!0}}return{item:{id:e.id||"most-played",title:e.title||"Most played",artist:e.artist||"DatBoiSkeet",cover:e.cover||"",youtube:"",embed:"",links:{spotify:$e.spotify,apple:$e.apple,youtubeMusic:$e.youtubeMusic,youtube:$e.youtube},kind:"track"},meta:e,playable:!1}}function Iu(){const e=document.getElementById("spPlayNextMost"),t=document.getElementById("spPlayNextSub"),{meta:s,playable:i}=Tu();if(e){if(!s){e.hidden=!0;return}if(e.hidden=!1,e.dataset.playable=i?"1":"0",e.dataset.demo=s.demo?"1":"0",e.title=i?`Most played today · ${s.title} → Play next`:`Most played today · ${s.title} (Coming Soon / open platform)`,e.setAttribute("aria-label",`Play next — ${s.title}`),t){const a=s.demo?"DEMO · ":"";t.textContent=`${a}Most played today · ${s.title}`}}}function _l(e){if(!e)return-1;if(!ee.length)return ee.push(e),oe=0,0;let t=ee.findIndex(i=>e.youtubeId&&i.youtubeId===e.youtubeId||e.playlistId&&i.playlistId===e.playlistId||i.id===e.id);if(t===oe)return oe;if(t>=0){const[i]=ee.splice(t,1);t<oe&&(oe-=1),e=i}const s=Math.min(oe+1,ee.length);return ee.splice(s,0,e),s}function kv(){var n,o,r,c;const{item:e,meta:t,playable:s}=Tu();if(!t||!e){g("No most-played track yet");return}if(!s){const d=document.getElementById("spOpen"),u=((n=e.links)==null?void 0:n.apple)||((o=e.links)==null?void 0:o.youtubeMusic)||((r=e.links)==null?void 0:r.spotify)||((c=e.links)==null?void 0:c.youtube)||$e.apple;d&&u&&(d.href=u),g(t.demo||t.status==="Coming Soon"?`${t.title} · Coming Soon — no in-app master. Open Music / Stream Everywhere when it drops.`:`${t.title} — open official platform (not in-app audio)`),Iu();return}if(Ni()||!!Ze&&Ve&&se.size===0||se.size>0){const d=_l(e);g(d===oe?`Already playing · ${e.title}`:`Queued next · ${e.title}`),ve();return}let a=ee.findIndex(d=>e.youtubeId&&d.youtubeId===e.youtubeId||e.playlistId&&d.playlistId===e.playlistId||d.id===e.id);a<0&&(a=_l(e)),Ou(a),g(`Playing · ${e.title}`)}const si=[];function Pu(){var e;return(e=window.YT)!=null&&e.Player?Promise.resolve(window.YT):new Promise(t=>{var i;if(si.push(t),la)return;la=!0;const s=window.onYouTubeIframeAPIReady;if(window.onYouTubeIframeAPIReady=()=>{la=!1;try{s==null||s()}catch{}const a=window.YT;for(;si.length;)try{si.shift()(a)}catch{}js()},document.querySelector(`script[src="${Tl}"]`)){if((i=window.YT)!=null&&i.Player){la=!1;const a=window.YT;for(;si.length;)try{si.shift()(a)}catch{}js()}}else{const a=document.createElement("script");a.src=Tl,a.async=!0,document.head.appendChild(a)}})}function Mu(){Pu().then(()=>js()).catch(()=>{})}function js(){var n;if(!(document.getElementById("dbsStickyFrame")||document.getElementById("dbsYtHost"))||!((n=window.YT)!=null&&n.Player)||K)return;const t=ee[oe],s={autoplay:0,controls:0,rel:0,modestbranding:1,playsinline:1,enablejsapi:1,origin:location.origin},i={height:"1",width:"1",playerVars:s,events:{onReady:()=>{ve()},onStateChange:o=>{var r;if(clearTimeout(Pl),o.data===1){if(se.size>0||!Ze){try{(r=K==null?void 0:K.pauseVideo)==null||r.call(K)}catch{}ve();return}const c=ee[oe];Pl=setTimeout(()=>{ee[oe]===c&&Ni()&&(Mo((c==null?void 0:c.youtubeId)||(c==null?void 0:c.title),{kind:"audio",seconds:3,source:c!=null&&c.promoted?"promote":"organic"}),ve())},3e3)}o.data===0&&Du({auto:!0}),ve()},onError:()=>{g("YouTube embed error — Open on YouTube"),ve()}}};t!=null&&t.playlistId?i.playerVars={...s,listType:"playlist",list:t.playlistId}:t!=null&&t.youtubeId?i.videoId=t.youtubeId:i.videoId="DTe4OiX2otg";const a=document.getElementById("dbsStickyFrame")?"dbsStickyFrame":"dbsYtHost";K=new window.YT.Player(a,i)}function Ki({autoplay:e}={autoplay:!1}){const t=ee[oe];if(!t||!(K!=null&&K.cueVideoById)){js();return}try{t.playlistId?(typeof K.loadPlaylist=="function"?K.loadPlaylist({list:t.playlistId,listType:"playlist",index:0}):typeof K.cuePlaylist=="function"&&K.cuePlaylist({list:t.playlistId,listType:"playlist",index:0}),e&&Ve&&se.size===0&&setTimeout(()=>{var s;if(!(se.size>0||!Ve||!Ze))try{(s=K==null?void 0:K.playVideo)==null||s.call(K)}catch{}},250)):t.youtubeId&&(e&&Ve&&se.size===0?K.loadVideoById(t.youtubeId):K.cueVideoById(t.youtubeId))}catch{}ve()}function Ni(){var e;try{return((e=K==null?void 0:K.getPlayerState)==null?void 0:e.call(K))===1}catch{return!1}}function ve(){var m,p,f;const e=ee[oe],t=document.getElementById("spArt"),s=document.getElementById("spTitle"),i=document.getElementById("spSub"),a=document.getElementById("spPlay"),n=document.getElementById("spOpen"),o=document.getElementById("spSource"),r=se.size>0,c=!r&&(Ze||Ni());t&&(t.dataset.spinning=!r&&Ni()?"1":"0"),t&&e&&(t.src=e.cover||Ds(e.youtubeId||"")||"/brand/pikk-logo-square.png",t.alt=e.title||""),s&&(s.textContent=(e==null?void 0:e.title)||"PIKK Music");const d=document.getElementById("spPlays");if(d){const v=e?xu(e.youtubeId||e.title):0;d.textContent=v?Cu(v,"audio"):""}if(i&&(Ve?r?i.textContent=`Paused · ${[...se][0]} interrupt`:i.textContent=`${(e==null?void 0:e.artist)||"DatBoiSkeet"} · via YouTube (not Spotify in-app)`:i.textContent="Tap Play · YouTube embed · Stream Everywhere"),a&&(a.textContent=c?"❚❚":"▶",a.setAttribute("aria-label",c?"Pause":"Play PIKK Music"),a.dataset.playing=c?"1":"0"),n&&e){const v=((m=e.links)==null?void 0:m.apple)||((p=e.links)==null?void 0:p.youtubeMusic)||((f=e.links)==null?void 0:f.spotify)||e.youtube||$e.apple;n.href=v,n.title="Open on official platform"}o&&(o.textContent=(e==null?void 0:e.kind)==="mix"?"YT Mix":(e==null?void 0:e.kind)==="mv"?"YT MV":"YouTube");const u=document.getElementById("spBadge");u&&(u.textContent=r?"INTERRUPTED":Ve&&c?"PLAYING · YT":"TEST · YT EMBED"),Iu()}function wv(){var e;if(se.size>0){g("Paused for "+[...se][0]+" — resume when done"),ve();return}Ve=!0,Ze=!0,Mu(),js();try{if(K!=null&&K.playVideo){const t=(e=K.getPlayerState)==null?void 0:e.call(K);t===-1||t===5||t===void 0?Ki({autoplay:!0}):K.playVideo()}else{const t=setInterval(()=>{K!=null&&K.playVideo&&(clearInterval(t),Ki({autoplay:se.size===0&&Ze}))},120);setTimeout(()=>clearInterval(t),8e3)}}catch{g("Tap Play PIKK Music again if autoplay blocked")}ve()}function Sv({clearDesire:e}={}){var t;e&&(Ze=!1);try{(t=K==null?void 0:K.pauseVideo)==null||t.call(K)}catch{}ve()}function Zi(e="user"){e&&e!=="user"&&se.add(e),Sv({clearDesire:e==="user"}),ve()}function Lu(e){var t;if(e?se.delete(e):se.clear(),se.size===0&&Ve&&Ze)try{(t=K==null?void 0:K.playVideo)==null||t.call(K)}catch{}ve()}function Ha(e){return Lu(e)}function Fs(){Zi("video")}function Xn(){Zi("live")}function _u(){Ha("live")}function Et(){Ha("video")}function Du({auto:e}={}){ee.length&&(oe=(oe+1)%ee.length,Ze=!0,e||(Ve=!0),Ki({autoplay:Ve&&se.size===0}),ve())}function $v(){ee.length&&(oe=(oe-1+ee.length)%ee.length,Ve=!0,Ze=!0,Ki({autoplay:se.size===0}),ve())}function Ou(e){e<0||e>=ee.length||(oe=e,Ve=!0,Ze=!0,Ki({autoplay:se.size===0}),ve())}function Ev(){var e,t,s,i,a,n;Il||(Il=!0,(e=document.getElementById("spPlay"))==null||e.addEventListener("click",()=>{if(se.size>0){g("Other audio is playing — PIKK music will resume afterward");return}Ni()?Zi("user"):wv()}),(t=document.getElementById("spPrev"))==null||t.addEventListener("click",()=>{$v()}),(s=document.getElementById("spNext"))==null||s.addEventListener("click",()=>{Du()}),Lv(),(i=document.getElementById("spOpen"))==null||i.addEventListener("click",o=>{g("Opening external music service (playback depends on provider)")}),(a=document.getElementById("spPlayNextMost"))==null||a.addEventListener("click",()=>{kv()}),(n=document.getElementById("spQueueBtn"))==null||n.addEventListener("click",()=>{const o=document.getElementById("spQueuePanel");if(!o)return;o.hasAttribute("hidden")?(o.removeAttribute("hidden"),o.innerHTML=ee.map((c,d)=>`<button type="button" class="sp-q-item${d===oe?" on":""}" data-i="${d}">
              <img src="${c.cover||""}" alt="" width="36" height="36" />
              <span><b>${Dl(c.title)}</b><small>${Dl(c.artist)} · ${c.kind}</small></span>
            </button>`).join(""),o.querySelectorAll(".sp-q-item").forEach(c=>{c.addEventListener("click",()=>{Ou(Number(c.dataset.i)),o.setAttribute("hidden","")})})):o.setAttribute("hidden","")}),document.addEventListener("click",o=>{const r=document.getElementById("spQueuePanel");!r||r.hasAttribute("hidden")||!o.target.closest("#spQueuePanel")&&!o.target.closest("#spQueueBtn")&&r.setAttribute("hidden","")}))}function Dl(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}let Ol=!1;function xv(){Ol||(Ol=!0,window.addEventListener("dbs:interrupt-music",e=>{var s;const t=((s=e==null?void 0:e.detail)==null?void 0:s.reason)||"user";Zi(t)}))}function Cv(){yv(),Ev(),xv(),ve(),Mu(),setTimeout(()=>js(),400)}function Av(e){var i,a;const t=e==="/live",s=e==="/videos"||e==="/home"||e==="/music"||e==="/vault";!t&&se.has("live")&&Ha("live");for(const[n,o]of[...re.entries()])if(!document.getElementById(n)){o.playing&&(rt=Math.max(0,rt-1));try{(a=(i=o.player)==null?void 0:i.destroy)==null||a.call(i)}catch{}re.delete(n)}rt===0&&!s&&se.has("video")&&Ha("video"),ve()}const re=new Map;let rt=0,ql=0;function Pr(e){var s;if(!e||!(e instanceof Element))return!0;const t=e.id||"";return!!(t==="dbsStickyFrame"||t==="dbsYtHost"||(s=e.closest)!=null&&s.call(e,"#dbs-sticky-player, #stickyPlayer, #dbsStickyFrame, #dbsYtHost"))}function Lo(e){return e?/youtube\.com\/embed|youtube-nocookie\.com\/embed|youtu\.be\//.test(e):!1}function Tv(e){let t=e.getAttribute("src")||e.src||"";if(!Lo(t))return!1;let s=!1;return/[?&]enablejsapi=1(?:&|$)/.test(t)||(t+=(t.includes("?")?"&":"?")+"enablejsapi=1",s=!0),/[?&]origin=/.test(t)||(t+=(t.includes("?")?"&":"?")+"origin="+encodeURIComponent(location.origin),s=!0),s&&(e.setAttribute("src",t),e.src=t),!0}function Iv(e){if(e.id&&!re.has(e.id)&&e.id!=="dbsStickyFrame"&&e.id!=="dbsYtHost"||e.id&&re.has(e.id))return e.id;ql+=1;const t=`dbs-page-yt-${ql}`;return e.id=t,t}function Pv(e,t){var i,a,n;const s=re.get(e);if(s){if(clearTimeout(Ml.get(e)),t.data===1){const o=(n=(a=(i=t.target)==null?void 0:i.getVideoData)==null?void 0:a.call(i))==null?void 0:n.video_id;o&&Ml.set(e,setTimeout(()=>{var r,c;(r=re.get(e))!=null&&r.playing&&(Mo(o,{kind:"video",seconds:3,source:(c=document.querySelector(`#${CSS.escape(e)}`))!=null&&c.closest("[data-promoted]")?"promote":"organic"}),Au(document))},3e3))}t.data===1?(s.playing||(s.playing=!0,rt+=1),Fs()):(t.data===0||t.data===2)&&(s.playing&&(s.playing=!1,rt=Math.max(0,rt-1)),rt===0&&Et())}}function qu(e){var n,o;const t=typeof e=="string"?document.getElementById(e):e;if(!t||Pr(t))return Promise.resolve(null);let s=t;if(t.tagName!=="IFRAME"&&(s=((n=t.querySelector)==null?void 0:n.call(t,"iframe"))||t),!s||s.tagName!=="IFRAME"||Pr(s))return Promise.resolve(null);const i=s.getAttribute("src")||s.src||"";if(!Lo(i)||!Tv(s))return Promise.resolve(null);const a=Iv(s);return re.has(a)&&((o=re.get(a))!=null&&o.player)?Promise.resolve(re.get(a).player):Pu().then(()=>new Promise(r=>{var m;if(re.has(a)&&((m=re.get(a))!=null&&m.player)){r(re.get(a).player);return}const c=()=>{var p;if(!document.getElementById(a)){r(null);return}if(re.has(a)&&((p=re.get(a))!=null&&p.player)){r(re.get(a).player);return}try{const f=new window.YT.Player(a,{events:{onReady:()=>{},onStateChange:v=>Pv(a,v),onError:()=>{}}});re.set(a,{player:f,el:s,playing:!1}),s.dataset.dbsYtBound="1",r(f)}catch(f){console.warn("[dbs] bindYoutubeInterrupt failed",a,f),r(null)}};if(s.dataset.dbsYtBound==="1"&&re.has(a)){r(re.get(a).player);return}let d=!1;const u=()=>{d||(d=!0,c())};s.addEventListener("load",u,{once:!0}),setTimeout(u,400)}))}function Ln(e){const s=[...(e&&e.querySelectorAll?e:document).querySelectorAll("iframe")].filter(i=>{if(Pr(i))return!1;const a=i.getAttribute("src")||i.src||"";return Lo(a)});return Promise.all(s.map(i=>qu(i)))}function Mv(e){var a,n;const t=typeof e=="string"?document.getElementById(e):e,s=typeof e=="string"?e:t==null?void 0:t.id;if(!s||s==="dbsStickyFrame"||s==="dbsYtHost")return;const i=re.get(s);if(i){i.playing&&(i.playing=!1,rt=Math.max(0,rt-1),rt===0&&Et());try{(n=(a=i.player)==null?void 0:a.destroy)==null||n.call(a)}catch{}re.delete(s)}}function ca(e){if(!Number.isFinite(e)||e<=0)return"--:--";const t=Math.floor(e);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}let Zn=!1;function Lv(){var a;const e=document.getElementById("spSeek"),t=document.getElementById("spTimeCur"),s=document.getElementById("spTimeDur"),i=document.getElementById("spVol");!e||!t||!s||(e.addEventListener("input",()=>{Zn=!0}),e.addEventListener("change",()=>{var o,r;const n=((o=K==null?void 0:K.getDuration)==null?void 0:o.call(K))||0;n>0&&((r=K.seekTo)==null||r.call(K,Number(e.value)/1e3*n,!0)),Zn=!1}),i==null||i.addEventListener("input",()=>{var n;return(n=K==null?void 0:K.setVolume)==null?void 0:n.call(K,Number(i.value))}),(a=document.getElementById("spCast"))==null||a.addEventListener("click",()=>g("Cast is not available yet")),setInterval(()=>{var r,c;const n=((r=K==null?void 0:K.getDuration)==null?void 0:r.call(K))||0,o=((c=K==null?void 0:K.getCurrentTime)==null?void 0:c.call(K))||0;n>0?(e.disabled=!1,Zn||(e.value=String(Math.round(o/n*1e3))),t.textContent=o>0?ca(o):"0:00",s.textContent=ca(n),e.setAttribute("aria-valuetext",`${ca(o)} of ${ca(n)}`),e.style.setProperty("--sp-pct",`${o/n*100}%`)):(e.disabled=!0,t.textContent="--:--",s.textContent="--:--")},500))}const za=new Set;function Ae(){const e=(location.hash||"").replace(/^#/,"")||"/home";let t="",s=e;const i=e.indexOf("#");i>=0&&(t=e.slice(i+1).split("?")[0],s=e.slice(0,i));const a=s.startsWith("/")?s:"/"+s,n=a.indexOf("?"),o=n===-1?a:a.slice(0,n),r=n===-1?"":a.slice(n+1),c=o.split("/").filter(Boolean).map((d,u)=>{if(u===0)return d;try{return decodeURIComponent(d)}catch{return d}});return{path:"/"+(c[0]||"home"),parts:c,query:Object.fromEntries(new URLSearchParams(r)),elementId:t,raw:a}}function H(e){const s=(e.startsWith("#")?e:"#"+(e.startsWith("/")?e:"/"+e)).replace(/^#/,"");if((location.hash||"").replace(/^#/,"")===s){za.forEach(a=>a(Ae()));return}location.hash=s}function _v(e){return za.add(e),()=>za.delete(e)}function Dv(){const e=()=>za.forEach(t=>t(Ae()));window.addEventListener("hashchange",e),location.hash?e():location.hash="/home"}const Ov={BASE_URL:"/pikk-app/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BASE:"/pikk-app/",VITE_BUILD_SHA:"4812bea6aef06c22d84b50a23e9160dfb8a7805b",VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},er=Ov&&"/pikk-app/"||"/",Ts=er.endsWith("/")?er.slice(0,-1):er;function wt(e){if(e==null||e==="")return e;const t=String(e);return/^(https?:|data:|blob:|idb:|#|\/\/)/i.test(t)||Ts&&(t===Ts||t.startsWith(Ts+"/"))?t:t.startsWith("/")?Ts+t:(Ts||"")+"/"+t}function Ru(e=document){Ts&&(e.querySelectorAll("[src]").forEach(t=>{const s=t.getAttribute("src");if(!s)return;const i=wt(s);i!==s&&t.setAttribute("src",i)}),e.querySelectorAll("[srcset]").forEach(t=>{const s=t.getAttribute("srcset");if(!s||!s.includes("/"))return;const i=s.replace(/(^|,\s*)(\/(?!\/)[^\s,]+)/g,(a,n,o)=>n+wt(o));i!==s&&t.setAttribute("srcset",i)}),e.querySelectorAll("[data-zoom]").forEach(t=>{const s=t.getAttribute("data-zoom");if(!s)return;const i=wt(s);i!==s&&t.setAttribute("data-zoom",i)}),e.querySelectorAll("[poster]").forEach(t=>{const s=t.getAttribute("poster");if(!s)return;const i=wt(s);i!==s&&t.setAttribute("poster",i)}))}function Ku(e,t){e&&e.querySelectorAll("a[data-path]").forEach(s=>{const i=s.getAttribute("data-path")===t;s.classList.toggle("on",i),i?s.setAttribute("aria-current","page"):s.removeAttribute("aria-current")})}function qv(e,t){var a,n,o;const s=(o=(n=(a=t==null?void 0:t.querySelector)==null?void 0:a.call(t,"h1"))==null?void 0:n.textContent)==null?void 0:o.replace(/\s+/g," ").trim();return s?s.slice(0,80):(String((e==null?void 0:e.path)||"/home").split("/").filter(Boolean).pop()||"home").replace(/[-_]+/g," ").replace(/\b\w/g,r=>r.toUpperCase())}function Rv(e,t,s,i=document){const a=qv(e,t);return i.title=`${a} | PIKK`,s&&(s.textContent=`${a} page loaded`),a}function Kv({drawer:e,scrim:t,trigger:s},i,a=!1){var o;if(!e||!t||!s)return;const n=!!i;e.classList.toggle("open",n),e.setAttribute("aria-hidden",String(!n)),e.inert=!n,t.classList.toggle("show",n),s.setAttribute("aria-expanded",String(n)),s.setAttribute("aria-label",n?"Close navigation menu":"Open navigation menu"),n?(o=e.querySelector("button, a[href]"))==null||o.focus():a&&s.focus()}async function Nv(){var s;if(!ge()){ds();return}const e=D().user;e&&e.authSource!=="backend"&&ls();const t=$t();try{const i=await _e.me();if(!de(t))return;i!=null&&i.user?(Is(i.user),Ca(i.user),Ga()):ds(),dl((i==null?void 0:i.roles)||[])}catch(i){if(!de(t))return;if((i==null?void 0:i.status)===401){dl([]),ds(),((s=D().user)==null?void 0:s.authSource)==="backend"&&ls();return}console.warn("PIKK startup session check failed",i)}}function Nu(e){return`plan ${String(e||"")}`}function Bv(e){const t=new Date(e);return Number.isNaN(t.getTime())?"":t.toISOString().slice(0,10)}function Bu(e){if(!e||e.mode!=="api")return null;switch(e.phase){case"signed_out":return"Sign in to see your membership status.";case"loading":return"Checking membership status…";case"error":return"Membership status is unavailable right now."}if(e.status!=="active")return e.billing_configured?"No active membership.":"No active membership · memberships are not available yet.";let t=`Active membership · ${Nu(e.plan)}`;const s=e.current_period_end?Bv(e.current_period_end):"";return s&&(t+=e.cancel_at_period_end?` · ends ${s}`:` · current period ends ${s}`),t+=" · member perks are not enabled yet",t}function ju(e){return!e||e.mode!=="api"?null:e.phase==="loading"?"Membership · checking…":e.phase==="error"?"Membership · unavailable":e.phase==="signed_out"?null:e.status==="active"?`Member · ${Nu(e.plan)}`:"No membership"}function Fu(e,t){if(!e||typeof e.querySelectorAll!="function")return;const s=Bu(t),i=ju(t);e.querySelectorAll("[data-server-membership]").forEach(a=>{const o=a.getAttribute("data-server-membership")==="chip"?i:s;a.textContent=o||"",a.hidden=!o,a.setAttribute("data-membership-phase",t&&t.phase?t.phase:"demo"),t&&t.phase==="ready"?a.setAttribute("data-membership-status",t.status):a.removeAttribute("data-membership-status")})}const jv="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Uu(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||jv).replace(/\/$/,"")}function _n(){return!!Uu()}async function Es(e,{method:t="GET",body:s}={}){var o,r,c;const i=Uu();if(!i){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const a=await fetch(i+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await a.json()}catch{}if(!a.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${a.status})`);throw d.status=a.status,d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d}return n}const Nt={list:()=>Es("/messages/conversations"),unreadCount:()=>Es("/messages/unread-count"),start:e=>Es("/messages/conversations",{method:"POST",body:{handle:e}}),get:e=>Es("/messages/conversations/"+encodeURIComponent(e)),send:(e,t)=>Es("/messages/conversations/"+encodeURIComponent(e)+"/messages",{method:"POST",body:{message:t}}),markRead:e=>Es("/messages/conversations/"+encodeURIComponent(e)+"/read",{method:"POST",body:{}})},Wa=Object.freeze([["DatBoiSkeet","Dirty Money ft. Lil Baby","-rHDLWfiuDI","WORLDSTARHIPHOP"],["Jrey Cash","Chips","IMboFsz0j-E","Jrey Cash"],["4K Turk","Shark Remix","72sjFobYnBU","4K Turk"],["Future","Mask Off","xvZqHgFz51I","Future"],["Travis Scott","MO CITY FLEXOLOGIST","2JPIFEtMJ6o","Travis Scott"],["Ice Spice","Munch (Feelin’ U)","yF-NC3eRsqc","WORLDSTARHIPHOP"],["Rihanna","Diamonds","lWA2pjMjpBs","Rihanna"],["A$AP Rocky","Praise The Lord (Da Shine)","gfIFUdFJdoM","Official release"],["G Herbo","1 Chance","G2JMTwqD170","G Herbo"],["Westside Gunn","LeSalle Station (Visualizer)","1BhT7pk0j84","WestsideGunn"],["YFN Lucci","ON MY MIND.","ICpxWJ_f4Ds","YFN Lucci"],["Lil Baby","Dead Fresh","PXxbEfhtDiM","Lil Baby Official"],["Babyface Ray","#1 Fan","sCtvpxpGE3w","Babyface Ray"]]),Mr=Object.freeze([["Drake","Official video channel","https://www.youtube.com/channel/UCQznUf1SjfDqx65hX3zRDiA"],["Latto","Official artist channel","https://www.youtube.com/channel/UCRQ6wJbGwbF9Wmvp5HfT7Pg"],["Mike Epps","Official comedy and interview channel","https://www.youtube.com/channel/UCTelpYBQRu9xXdkxuBLfDyA"],["Gillie & Wallo","Million Dollaz Worth of Game · publisher","https://www.barstoolsports.com/bios/million-dollaz-worth-of-game"],["Yistol","Artist website","https://www.yistol.com/"],["Big 5ive","Apple Music artist catalog","https://music.apple.com/us/artist/big-5ive/1696359708"],["Pooh Pistols","Apple Music artist catalog","https://music.apple.com/us/artist/pooh-pistols/928246550"]]);function Fv(){return`<section class="card" aria-label="Official artist discovery"><p class="kicker">PIKK CULTURE · EDITORIAL PICKS</p><h2>Music and entertainment</h2><p class="muted">Actual artist releases and official source links. Not live streams, PIKK accounts, endorsements or in-app music licenses.</p><div class="pikk-home-discover-links" style="display:flex;overflow-x:auto;gap:12px;padding:6px 0 12px">${Wa.map(([e,t,s,i])=>`<a class="preview-card" href="https://www.youtube.com/watch?v=${s}" target="_blank" rel="noopener noreferrer" style="flex:0 0 170px;min-width:170px;display:flex;flex-direction:column;gap:5px"><img src="https://i.ytimg.com/vi/${s}/mqdefault.jpg" width="170" height="96" alt="" loading="lazy" style="width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:8px"/><strong>${l(e)}</strong><span>${l(t)}</span><small class="muted">YouTube · ${l(i)} ↗</small></a>`).join("")}</div><div class="grid-2">${Mr.map(([e,t,s])=>`<a class="preview-card" target="_blank" rel="noopener noreferrer" href="${l(s)}"><strong>${l(e)}</strong><small>${l(t)} ↗</small></a>`).join("")}</div><p class="muted">Tha Landlord catalog: artist identity and official releases still need confirmation. No sample tracks represented as real music.</p></section>`}function Dn(e="posts"){const t={posts:"Artist spotlight",music:"Discover artists",videos:"Artist videos",explore:"Explore artists"},s=t[e]||t.posts;return`<section class="card pikk-artist-shelf" id="artist-discovery" aria-label="${s}">
 <header class="pikk-artist-heading"><div><p class="kicker">PIKK · ARTIST DISCOVERY</p><h2>${s}</h2></div><a class="btn ghost" href="#/interests">My interests</a></header>
 <p class="muted">Official releases and source links · editorial picks, not PIKK accounts or artist-authored posts.</p>
 <label class="pikk-artist-search">Find an artist or release <input type="search" data-artist-search placeholder="Search artists…" autocomplete="off"></label>
 <div class="pikk-artist-rail" data-artist-rail>${Wa.map(([i,a,n,o])=>`<article class="pikk-artist-tile" data-artist-term="${l(i+" "+a)}"><a href="https://www.youtube.com/watch?v=${n}" target="_blank" rel="noopener noreferrer"><img src="https://i.ytimg.com/vi/${n}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy"><strong>${l(i)}</strong><span>${l(a)}</span><small class="muted">${l(o)} · YouTube ↗</small></a></article>`).join("")}
 ${Mr.map(([i,a,n])=>`<article class="pikk-artist-tile pikk-artist-source" data-artist-term="${l(i+" "+a)}"><a href="${l(n)}" target="_blank" rel="noopener noreferrer"><strong>${l(i)}</strong><span>${l(a)}</span><small class="muted">Official source ↗</small></a></article>`).join("")}</div>
 <p class="muted">Tha Landlord catalog still needs official source confirmation.</p><p data-artist-status role="status" class="muted">${Wa.length+Mr.length} editorial picks</p>
 <nav class="row wrap" aria-label="Artist discovery destinations"><a class="btn ghost" href="#/posts?tab=artists">Artist posts</a><a class="btn ghost" href="#/music#artist-discovery">Music</a><a class="btn ghost" href="#/videos#artist-discovery">Videos</a><a class="btn ghost" href="#/topics?feed=personalized">My interest feed</a></nav>
 </section>`}function On(e){for(const t of e.querySelectorAll(".pikk-artist-shelf")){const s=t.querySelector("[data-artist-search]"),i=t.querySelector("[data-artist-status]"),a=[...t.querySelectorAll("[data-artist-term]")];s.addEventListener("input",()=>{const n=s.value.trim().toLowerCase();let o=0;for(const r of a)r.hidden=!r.dataset.artistTerm.toLowerCase().includes(n),r.hidden||o++;i.textContent=o?o+" editorial picks":"No matching artists or releases."})}}const Uv="dbs_media_v1",Us="blobs",Gv=1;function Gu(){return new Promise((e,t)=>{const s=indexedDB.open(Uv,Gv);s.onupgradeneeded=()=>{const i=s.result;i.objectStoreNames.contains(Us)||i.createObjectStore(Us,{keyPath:"id"})},s.onsuccess=()=>e(s.result),s.onerror=()=>t(s.error||new Error("idb open failed"))})}async function Vv(e,t,s={}){const i=await Gu();return new Promise((a,n)=>{const o=i.transaction(Us,"readwrite");o.objectStore(Us).put({id:e,blob:t,mime:t.type||s.mime||"application/octet-stream",name:s.name||"",size:t.size||0,at:Date.now()}),o.oncomplete=()=>a(e),o.onerror=()=>n(o.error)})}async function Hv(e){const t=await Gu();return new Promise((s,i)=>{const n=t.transaction(Us,"readonly").objectStore(Us).get(e);n.onsuccess=()=>s(n.result||null),n.onerror=()=>i(n.error)})}const tr=new Map;async function qn(e){if(!e)return"";if(e.startsWith("idb:")){const t=e.slice(4);if(tr.has(t))return tr.get(t);const s=await Hv(t);if(!(s!=null&&s.blob))return"";const i=URL.createObjectURL(s.blob);return tr.set(t,i),i}return e}function zv(e="blob"){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}function sr(e,t){return`<article class="pikk-ad-slot pikk-ad-${e.tier}" data-promo-tier="${e.tier}" aria-label="${e.name} slot ${t}, pricing preview">
    <span class="pikk-ad-slot-top"><span class="pikk-ad-slot-icon" aria-hidden="true">▶</span><span class="pikk-ad-slot-number">0${t}</span></span>
    <strong>${e.name}</strong>
    <span class="pikk-ad-slot-description">Available placement · booking coming soon</span>
    <span class="pikk-ad-slot-prices"><b>$${e.day}</b><small>/ 24 hours</small></span>
    <span class="pikk-ad-slot-week">$${e.week} / 7 days</span>
  </article>`}function Vu(){return`<section class="pikk-featured-inventory" aria-label="Featured on PIKK sponsored placement pricing">
      <div class="pikk-featured-heading"><div><p class="kicker">Creator &amp; brand visibility</p><h2>Featured on PIKK</h2></div><span class="pikk-featured-sponsored">Sponsored placements</span></div>
      <p class="pikk-featured-intro">Six premium advertising positions on each page. Preview pricing below; booking and checkout are not active yet.</p>
      <div class="pikk-featured-rows">
        <div class="pikk-featured-row pikk-featured-row-hero">${sr(Ta[0],1)}</div>
        <div class="pikk-featured-row pikk-featured-row-two">${[1,2].map(e=>sr(Ta[1],e)).join("")}</div>
        <div class="pikk-featured-row pikk-featured-row-three">${[1,2,3].map(e=>sr(Ta[2],e)).join("")}</div>
      </div>
      <p class="pikk-featured-footnote">Home and Videos placements are priced separately. Rates are introductory proposals; no paid placement or guaranteed views are currently offered.</p>
    </section>`}function Wv(e){return`<div class="pikk-stories-promotions" data-featured-context="videos">
    <section class="pikk-stories-strip" aria-label="PIKK Stories preview">
      <div class="pikk-featured-heading"><div><p class="kicker">Connect in 24 hours</p><h2>PIKK Stories</h2></div><span class="pikk-featured-state">Coming soon</span></div>
      <div class="pikk-stories-preview">
        <div class="pikk-story-preview"><span class="pikk-story-ring"><span aria-hidden="true">＋</span></span><strong>Your Story</strong></div>
        <p>Share moments with your followers. Stories will disappear after 24 hours once publishing launches.</p>
      </div>
    </section>
    ${Vu()}
  </div>`}const Yv=Object.freeze(["Music","Rap","Gaming","Dance","Comedy","Sports","Art","Fashion"]),Lr=15;function Jv(){return`
  <section class="pikk-hs pikk-matchup" id="homeMatchUp" data-hs="matchup" data-test-mode aria-labelledby="homeMatchUpH">
    <div class="pikk-hs-head"><div><p class="kicker">Random 1-on-1 video chat</p>
      <h2 id="homeMatchUpH">PIKK Match Up <span class="pikk-badge-18" aria-label="18 plus only">18+</span> <span class="chip pikk-mu-test">TEST MODE</span></h2></div></div>
    <p class="pikk-mu-lead">Demo preview only — no camera or microphone is used and no real people are matched.</p>
    <div class="pikk-mu-tags" role="group" aria-label="Interest tags">${Yv.map(t=>`<button type="button" class="pikk-mu-tag" data-mu-tag="${l(t)}" aria-pressed="false">${l(t)}</button>`).join("")}</div>
    <div class="pikk-mu-stage">
      <div class="pikk-mu-tile pikk-mu-you" aria-label="Your tile (placeholder)"><span aria-hidden="true">◉</span><small>You · camera off (demo)</small></div>
      <div class="pikk-mu-tile pikk-mu-them" aria-label="Match tile (placeholder)"><span aria-hidden="true">?</span><small data-mu-status>Demo match placeholder</small></div>
    </div>
    <div class="pikk-mu-timer" aria-live="polite"><span data-mu-time>${Lr}</span>s
      <button type="button" class="pikk-mu-btn" data-mu-add>+15s Add time</button></div>
    <div class="pikk-mu-actions">
      <button type="button" class="pikk-mu-btn pikk-mu-start" data-mu-start>Start matching</button>
      <button type="button" class="pikk-mu-btn" data-mu-next disabled>Skip / Next</button>
      <button type="button" class="pikk-mu-btn" data-mu-friend disabled>Add friend</button>
      <button type="button" class="pikk-mu-btn" data-mu-report disabled>Report</button>
      <button type="button" class="pikk-mu-btn" data-mu-block disabled>Block</button>
    </div>
    <p class="pikk-mu-safety" role="note"><strong>Safety:</strong> 18+ only. Never share personal info. Report or Block ends a chat right away. Live matching launches only after age verification and moderation are in place — this is a demo.</p>
  </section>`}function Qv(e){const t=e.querySelector("#homeMatchUp");if(!t)return;const s=f=>t.querySelector(f),i=s("[data-mu-time]"),a=s("[data-mu-status]");let n=Lr,o=null,r=0;const c=()=>{o&&clearInterval(o),o=null},d=f=>["[data-mu-next]","[data-mu-friend]","[data-mu-report]","[data-mu-block]"].forEach(v=>{s(v).disabled=!f}),u=()=>[...t.querySelectorAll('.pikk-mu-tag[aria-pressed="true"]')].map(f=>f.dataset.muTag),m=()=>{c(),r+=1,n=Lr,i.textContent=n,d(!0);const f=u();a.textContent=`Demo round ${r}${f.length?" · "+f.join(", "):""} · placeholder, not a real user`,o=setInterval(()=>{if(!document.body.contains(t))return c();n-=1,i.textContent=Math.max(n,0),n<=0&&(c(),d(!1),a.textContent="Time up (demo). Tap Start matching again.")},1e3)};t.querySelectorAll(".pikk-mu-tag").forEach(f=>f.addEventListener("click",()=>{const v=f.getAttribute("aria-pressed")!=="true";f.setAttribute("aria-pressed",String(v)),f.classList.toggle("is-on",v)})),s("[data-mu-start]").addEventListener("click",m),s("[data-mu-next]").addEventListener("click",m),s("[data-mu-add]").addEventListener("click",()=>{o&&(n+=15,i.textContent=n)}),s("[data-mu-friend]").addEventListener("click",()=>{a.textContent="Friend request (demo) — not sent; no real user."});const p=f=>{c(),d(!1),a.textContent=`${f} (demo) — chat ended. Real reports go to moderation at launch.`};s("[data-mu-report]").addEventListener("click",()=>p("Reported")),s("[data-mu-block]").addEventListener("click",()=>p("Blocked"))}const Xv=e=>(String(e||"").match(/(?:v=|embed\/|youtu\.be\/)([\w-]{6,})/)||[])[1]||"",Rl=e=>{const t=Xv(e);return t?`https://i.ytimg.com/vi/${t}/hqdefault.jpg`:""},xs=(e,t="")=>e?`<img src="${l(e)}" alt="${l(t)}" loading="lazy" decoding="async"/>`:'<span class="hs-ph" aria-hidden="true">◆</span>',We=(e,t,s,i,a,n="")=>`
  <section class="pikk-hs" id="hs-${e}" data-hs="${e}" aria-labelledby="hs-${e}-h">
    <div class="pikk-hs-head"><div><p class="kicker">${l(i)}</p><h2 id="hs-${e}-h">${l(t)}</h2></div><a class="pikk-hs-all" href="${s}" data-see-all>View more →</a></div>
    <div class="pikk-hs-row" role="list">${a}</div>${n?`<p class="pikk-hs-note">${l(n)}</p>`:""}
  </section>`,De=(e,t,s,i,a="",n="")=>`<a class="pikk-hs-card ${a}" role="listitem" href="${e}"><span class="pikk-hs-media">${t}${n?`<span class="pikk-hs-badge">${l(n)}</span>`:""}</span><strong>${l(s)}</strong>${i?`<small>${l(i)}</small>`:""}</a>`,Zv=["live","connect","posts","videos","music","dating","matchup","battles","shop","more","contest"],tt=Object.freeze({music:"#/music",posts:"#/posts",videos:"#/videos",live:"#/live",connect:"#/connect",dating:"#/dating",games:"#/games",battles:"#/giftbattles",contest:"#/contest/twerk",shop:"#/shop"}),Hu=Object.freeze([["#/clips","Clips","Short clips feed"],["#/openmic","Open Mic","24/7 category · TEST MODE"],["#/spotlight","Spotlight","Request a feature · TEST MODE"],["#/multiguest","Multi-guest Live","Coming soon"],["#/fanclubs","Fan clubs","Coming soon"],["","Events","Coming soon · no page yet"],["#/crew","PIKK Crew","Private story list"],["#/story","Stories","Post a story"],["#/favorites","Favorites","Saved on this device"],["#/payments","$ Payments","Hub · TEST MODE · not live"],["#/wallet","Wallet","Coins · TEST MODE"],["#/earnings","Earnings","Creator payouts · TEST MODE"],["#/loyalty","Loyalty","Rewards · Coming soon"],["#/refer","Refer a friend","Invite link"],["#/ai-artists","AI Artists","Coming soon"],["#/vault","Vault","Exclusive drops · Coming soon"],["#/shield","PIKK Shield","Safety tools"],["#/support","Support","Help & contact"],["#/settings","Settings","Your preferences"],["#/updates","Updates","What’s new"],["#/notifications","Notifications","Your alerts"],["#/profile-shop","Profile shop","Creator storefront · TEST MODE"],["#/share","Share PIKK","Invite & share links"],["#/launch","Launch","Launch plan · Coming soon"],["#/phases","Roadmap phases","What ships next"],["#/guidelines","Community guidelines","Rules & safety"],["#/terms","Terms","Draft terms"],["#/privacy","Privacy","Draft privacy policy"]]);function eb(){const e=kt.map(f=>De("#/music",xs(f.cover,f.title),f.title,`${f.artist} · ${f.type==="album"?"Album":"Single"}${f.year?" · "+f.year:""}`,"is-square",f.type==="album"?"Album":"Track")).join("")+[["#/music?view=playlists","Playlists","Curated lists"]].map(([f,v,b])=>De(f,'<span class="hs-ph" aria-hidden="true">♪</span>',v,b,"is-chip")).join(""),s=fe.filter(f=>f.category==="Music Videos").slice(0,6).map((f,v)=>De(v%3===1?"#/shorts":"#/posts",xs(Rl(f.youtube),f.title),f.title,v%3===0?"Picture · house":v%3===1?"Short · house":"Video · house",v%3===1?"is-tall":"is-square",v%3===0?"Photo":v%3===1?"Short":"Video")).join(""),i=fe.slice(0,8).map(f=>De("#/videos",xs(Rl(f.youtube),f.title),f.title,`${f.artist||"DatBoiSkeet"} · PIKK Official`,"is-wide")).join(""),a=[["#/live","Live Rooms","Directory preview · TEST MODE"],["#/live?go=1","Go Live","Start a stream · TEST MODE"],["#/viral-live","24/7 Viral Live","Rotating clips · preview"],...["Just Chatting","Gaming","IRL","Tennis","Basketball","Football","Food & Cooking","Podcasts & Talk Shows","Documentaries","Reactions & Commentary","Fitness","Education","City Connect"].map(f=>["#/live?tab=channels&category="+encodeURIComponent(f),f,"Browse topic · TEST MODE"])].map(([f,v,b])=>De(f,'<span class="hs-ph hs-live" aria-hidden="true">●</span>',v,b,"is-chip")).join(""),n=[["#/girl-talk","Girl Talk","Protected women’s directory"],["#/mens-room","Men’s Room","Protected men’s directory"],["#/money-watch","Money Watch","Financial discussion hub"],["#/directory","All PIKK sections","Organized feature directory"],["#/explore","People","Discover creators"],["#/communities","Communities","Topics & votes · TEST MODE"],["#/community","PIKK Lounge","Channel rooms"],["#/live","Live connections","Rooms · TEST MODE"],["#/messages","Messages","Your inbox"],["#/connect#connect-random-chat","Random Chat","18+ · TEST MODE"],["#/topics","Topic Discussions","Browse all discussions"]].map(([f,v,b])=>De(f,'<span class="hs-ph" aria-hidden="true">◎</span>',v,b,"is-chip")).join(""),o=De("#/dating",'<span class="hs-ph hs-18" aria-hidden="true">18+</span>',"PIKK Dating · pre-launch","Adults only · age & ID verification and safety review before launch. No profiles shown.","is-wide is-teaser"),c=De("#/blockwars",xs("/blockwars-preview/01-title.jpg","Block Wars"),"Block Wars","Coming Soon · gameplay paused","is-wide","Coming Soon")+ot.filter(f=>f.name!=="Block Wars").map(f=>De("#/games",xs(Ri(f),f.name),f.name,"Coming Soon · concept art","is-square","Coming Soon")).join(""),d=[["#/giftbattles","Live Battles","Battle area · preview"],["#/roast-arena","Roast Arena","Matchups · preview"]].map(([f,v,b])=>De(f,'<span class="hs-ph" aria-hidden="true">⚔</span>',v,b,"is-chip")).join(""),u=Ue.slice(0,8).map(f=>De("#/shop",xs(f.image,f.name),f.name,`$${f.price} · Foreign X-Change`,"is-square")).join("")+De("#/shop",'<span class="hs-ph" aria-hidden="true">⌂</span>',"Foreign X-Change store","Official merch store · checkout on merchant site","is-chip"),p={music:We("music","Music",tt.music,"Tracks & albums",e),posts:We("posts","Posts",tt.posts,"Pictures · shorts · videos",s,"House samples from official releases."),videos:We("videos","Videos",tt.videos,"Long-form",i),live:We("live","Live",tt.live,"Live now & go live",a,"Live streaming is TEST MODE; no viewer counts are shown."),connect:We("connect","Connect",tt.connect,"People · communities · live",n),dating:We("dating","Dating",tt.dating,"18+ · safety-gated",o),games:We("games","Games",tt.games,"PIKK Arcade · all games",c,"Concept previews · games are not playable yet."),battles:We("battles","Battles & Roast",tt.battles,"Head-to-head",d),contest:We("contest","Contests",tt.contest,"18+ · community",'<div class="pikk-hs-contest" role="listitem"><strong class="pikk-contest-title">Twerk Contest</strong><span class="pikk-badge-18" aria-label="18 plus only">18+</span><a class="pikk-contest-enter" href="#/contest/twerk">Enter</a></div>'),matchup:Jv(),more:We("more","App essentials","#/directory","Helpful shortcuts · one tap",Hu.map(([f,v,b])=>f?De(f,'<span class="hs-ph" aria-hidden="true">◆</span>',v,b,"is-chip"):`<div class="pikk-hs-card is-chip is-soon" role="listitem"><span class="pikk-hs-media"><span class="hs-ph" aria-hidden="true">◆</span></span><strong>${l(v)}</strong><small>${l(b)}</small></div>`).join("")),shop:We("shop","Shop",tt.shop,"Featured products & stores",u)};return`<div class="pikk-home-showcase" id="pikkHomeShowcase">${Zv.map(f=>p[f]).join("")}</div>`}const tb=new Set(["#/girl-talk","#/mens-room","#/money-watch","#/directory","#/explore","#/communities","#/community","#/live","#/messages","#/topics","#/connect#connect-random-chat","#/posts","#/videos","#/shorts","#/music","#/dating","#/games","#/blockwars","#/battles","#/roast-arena","#/shop",...Hu.map(e=>e[0]).filter(Boolean)]),sb=Object.freeze(["connect","videos","music","games","dating","shop","create"]);function ib(){const e=new Set(tb),t=new Set,s=i=>i.filter(a=>a.href?e.has(a.href)?!1:(e.add(a.href),!0):t.has(a.title)?!1:(t.add(a.title),!0));return[...sb.flatMap(i=>Mn(i).map(a=>({title:a.title,items:s(a.items)}))),...Po.filter(i=>i.id==="account").map(i=>({title:i.label,items:s(i.links.map(a=>({title:a.label,href:a.href||"",detail:a.detail||"Open "+a.label})))}))].filter(i=>i.items.length)}function ab(){return`<section class="home-ecosystem" id="homeEcosystem" aria-labelledby="homeEcosystemTitle">
 <div class="pikk-hs-head"><div><p class="kicker">Discover your world</p><h2 id="homeEcosystemTitle">Explore everything on PIKK</h2></div><a href="#/directory" class="btn ghost">View more sections →</a></div>
 <p class="muted">Find every kind of community, entertainment and opportunity. Unavailable services are marked Planned or Coming Soon.</p>
 ${ib().map(e=>`<section class="card home-ecosystem-group"><div class="pikk-section-heading"><h3>${l(e.title)}</h3><a href="#/directory">View more →</a></div><div class="home-ecosystem-grid">${e.items.map(t=>{const s=`<strong>${l(t.title)}</strong><small>${l(t.detail)}</small>`;return t.href?`<a href="${l(t.href)}" class="btn ghost home-ecosystem-tile">${s}</a>`:`<span class="btn ghost home-ecosystem-tile home-ecosystem-planned" aria-disabled="true">${s}</span>`}).join("")}</div></section>`).join("")}
 </section>`}const nb=Object.freeze([{name:"Daily article",icon:"▤",href:"#/topics?topic=education",items:[["Build a skill in small steps","Pick one skill you want to improve. Write down a specific practice task, set aside time, and finish by noting what worked. Return to that note tomorrow."],["Make your workspace work for you","Clear the surface you actually use, place your essential tools within reach, and keep a small list of the next three tasks. A simple setup can make starting easier."],["The art of asking better questions","Before asking for advice, explain your goal, what you tried and what is still confusing. Ask one concrete question and follow up with what you learned."],["Turn ideas into a project","Choose one idea and define a small finished result. List the materials, the first action and a way to share what you made."],["Find your creative routine","Save your ideas in one place. Make a short practice session a regular part of the week, then review your favorite results."],["How to evaluate a viral claim","Check who originally published the claim, the date and whether independent trustworthy sources agree. Separate what is known from what is opinion."],["Learn something from your community","Ask someone about a skill they enjoy, listen to their experience and share a helpful resource of your own."]]},{name:"Recipe of the day",icon:"♨",href:"#/topics?topic=cooking",items:[["Lemon chickpea wraps","Toss drained chickpeas with lemon juice, olive oil, chopped cucumber, tomato and parsley. Spoon into a tortilla with yogurt or hummus."],["Berry banana smoothie","Blend banana, berries, plain yogurt and milk or a preferred alternative until smooth. Add oats if you want more texture."],["Black bean rice bowl","Layer cooked rice, warmed black beans, corn, avocado and salsa. Finish with lime and a little cilantro."],["Caprese toast","Toast bread, add mozzarella, sliced tomato and basil, then finish with olive oil and a little balsamic vinegar."],["Garlic tomato pasta","Cook pasta according to the package. Sauté garlic and cherry tomatoes in olive oil, toss with pasta and season with basil."],["Apple cinnamon oatmeal","Cook oats in milk or water according to the package. Stir in chopped apple, cinnamon and a spoonful of nut butter."],["Greek-style cucumber salad","Combine cucumber, tomatoes, olives, feta and red onion. Dress with olive oil, lemon juice and oregano."]]},{name:"Daily movement",icon:"↗",href:"#/topics?topic=fitness-workouts",items:[["Easy full-body movement","Try a comfortable walk, gentle arm circles and a few slow sit-to-stands. Rest whenever needed and stop if a movement causes pain."],["Mobility break","Take a short break from sitting. Gently roll your shoulders, move your ankles and stretch your arms within a comfortable range."],["Walk and reset","Choose a comfortable walking route at your own pace. Take breaks, drink water as needed and enjoy the surroundings."],["Gentle strength practice","Practice a few controlled wall push-ups and chair sit-to-stands at an easy pace. Rest between movements and skip anything uncomfortable."],["Balance practice","Stand near a stable support and practice shifting weight from one foot to the other. Keep support within reach and stop if unsteady."],["Movement with music","Put on a favorite song and move gently in ways that feel comfortable. Take breaks instead of pushing through fatigue."],["Recovery day","Take time for rest, easy movement if you feel up to it, and regular meals and water. Choose a pace appropriate for you."]]},{name:"Sports spotlight",icon:"★",href:"#/topics?topic=sports",items:[["Read the rally","Watch one tennis rally. Which shot moved the opponent out of position?"],["Look off the ball","Follow one player without the ball. What space did their movement open?"],["Break down a comeback","Pick a comeback you remember and discuss the decision that turned it around."],["Compare playing styles","Choose two competitors in the same sport. What makes each instantly recognizable?"],["Call the next play","Pause a replay before a restart. What would you call and why?"],["Spot the assist","Give credit to the setup play that made a highlight possible."],["Local sports roll call","Which local team or athlete deserves more attention this week?"]]},{name:"Tech discussion",icon:"⌘",href:"#/topics?topic=technology",items:[["One shortcut worth sharing","Which keyboard or phone shortcut saves you time every day?"],["Design a better search","Think of the last thing you struggled to find in an app. Which filter would have helped?"],["A tool for creators","Share a tool you use to record, edit or publish and one thing you learned using it."],["Try captions","Watch a clip with the sound off. Which details need captions to come across?"],["Compare camera setups","Describe a shot you like. How would you recreate its framing with a phone?"],["Build a useful reminder","Name one recurring task and the exact moment a reminder would help."],["Pitch an accessibility improvement","Pick an everyday screen. What would make it easier to read or navigate?"]]},{name:"Creator tip",icon:"♫",href:"#/topics?topic=talent",items:[["Plan your next release","Write a short release description, choose a cover image you own or have permission to use, and make a checklist for your official links."],["Improve a video opening","Make the first moments clear. Show what the video is about, then remove unnecessary pauses before sharing."],["Build a portfolio","Choose a few examples of your work, describe your contribution and keep your contact details up to date."],["Make a useful caption","Give the audience context, credit collaborators and invite one meaningful response."],["Organize your recordings","Use clear filenames, keep notes on versions and back up your original recordings."],["Collaborate respectfully","Agree on responsibilities, credits, permissions and expectations before sharing a joint project."],["Learn from your audience","Review genuine comments and questions. Pick one useful suggestion for your next creation."]]},{name:"Daily conversation",icon:"▧",href:"#/talk?topic=talk-daily-conversation",items:[["What skill would you learn next?","Share a skill you want to practice and what makes it interesting."],["What is your favorite local spot?","Tell the community about a place you enjoy and what makes it special."],["What makes a great playlist?","Share a theme or mood and recommend tracks using their official sources."],["What meal reminds you of home?","Share a favorite food memory or recipe idea."],["What game brings friends together?","Discuss a game you enjoy and what makes it fun to play with others."],["What creative project inspired you?","Share an idea or a creator whose public work you appreciate."],["What is one good thing this week?","Share a positive moment, small achievement or helpful lesson."]]},{name:"Daily inspiration",icon:"✦",href:"#/topics?topic=home-and-lifestyle",items:[["Make room for what matters","Choose one small action that supports what you care about today."],["Progress is practice","Focus on showing up and learning, not on perfection."],["Celebrate a small win","Notice something you completed and give yourself credit for the effort."],["Make something yours","Use an idea as inspiration and add your own creative perspective."],["Take a moment to reset","Pause, reflect and choose the next useful thing to do."],["Share encouragement","Offer someone a sincere compliment or thoughtful message."],["Start with curiosity","Pick a question you want to explore, then make time to learn."]]}]);function rb(e=new Date){const t=Math.floor(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5);return nb.map(s=>({...s,pick:s.items[(t%s.items.length+s.items.length)%s.items.length]}))}function ob(e=new Date){const t=new Intl.DateTimeFormat(void 0,{dateStyle:"long"}).format(e);return`<section class="card home-daily" id="homeDaily" aria-label="PIKK daily editorial picks"><div class="pikk-section-heading"><div><p class="kicker">PIKK DAILY · ${l(t)}</p><h2>Daily posts & inspiration</h2></div><a class="btn ghost" href="#/topics?feed=personalized">My interest feed →</a></div><p class="muted">Original editorial picks rotate each day from the PIKK library. Join the community to share your own posts.</p><div class="home-daily-grid">${rb(e).map(s=>`<article class="preview-card home-daily-card"><span class="home-daily-icon" aria-hidden="true">${l(s.icon)}</span><p class="kicker">${l(s.name)}</p><h3>${l(s.pick[0])}</h3><p>${l(s.pick[1])}</p><a class="btn ghost" href="${l(s.href)}">More ${l(s.name==="Recipe of the day"?"recipes":s.name==="Daily movement"?"workouts & fitness":"discussions")} →</a></article>`).join("")}</div><div class="row wrap"><a class="btn ghost" href="#/talk?topic=news">News & articles →</a><a class="btn ghost" href="#/topics?topic=sports">Sports →</a><a class="btn ghost" href="#/topics?topic=technology">Technology →</a><a class="btn ghost" href="#/topics?topic=opportunities">Opportunities →</a><a class="btn ghost" href="#/posts?compose=1">Create your post →</a></div><nav class="row wrap" aria-label="Community conversations"><a class="btn ghost" href="#/posts">Message Board →</a><a class="btn ghost" href="#/community">PIKK Lounge · servers &amp; channels →</a><a class="btn ghost" href="#/communities">Topic forums →</a><a class="btn ghost" href="#/messages">Direct messages →</a></nav></section>`}const lb=Object.freeze(["partyline","board","livechat","servers"]),cb={partyline:{title:"Party Line",kicker:"Voice + chat rooms",detail:"Browse state-based group voice rooms, private breakout roadmap and camera preview. Live calls pending.",href:"#/party-line"},board:{title:"Message Board",kicker:"Public posts & replies",detail:"Short posts, replies and reposts from the community · TEST MODE",href:"#/posts"},livechat:{title:"Live Chat Room",kicker:"Chat during streams",detail:"Chat alongside live rooms · TEST MODE preview",href:"#/live"},servers:{title:"Community Servers",kicker:"Servers & channels",detail:"PIKK Lounge channel rooms and topic communities · TEST MODE",href:"#/community",extra:["#/communities","Browse communities"]}};function db(){return`<section class="pikk-hub" id="home-hub" aria-label="PIKK community">${lb.map(t=>{const s=cb[t],i=`<p class="kicker">${l(s.kicker)}</p><h3>${l(s.title)}</h3><p>${l(s.detail)}</p>`;return s.soon?`<div class="card pikk-hub-card is-soon" id="home-${t}" data-hub="${t}" data-coming-soon role="button" tabindex="0">${i}<span class="chip">Coming soon</span></div>`:`<div class="card pikk-hub-card" id="home-${t}" data-hub="${t}">${i}<div class="row wrap"><a class="btn primary" href="${s.href}">Open ${l(s.title)}</a>${s.extra?`<a class="btn ghost" href="${s.extra[0]}">${l(s.extra[1])}</a>`:""}</div></div>`}).join("")}</section>`}typeof document<"u"&&document.addEventListener("click",e=>{var a,n,o,r;const t=(n=(a=e.target).closest)==null?void 0:n.call(a,"[data-psv]");if(!t)return;const s=(o=t.closest(".pikk-psv"))==null?void 0:o.querySelector("[data-psv-track]");if(!s)return;const i=((r=s.querySelector(".pikk-psv-slide"))==null?void 0:r.getBoundingClientRect().width)||240;s.scrollBy({left:Number(t.dataset.psv)*(i+12),behavior:"smooth"})});const ub={Explore:"🧭","Shorts / Clips":"▶",Music:"🎵",Videos:"🎬",Posts:"📸",Live:"🔴","PIKK Lounge":"💬",Vault:"🔐",Marketplace:"🛍️",Missions:"🎯"},Ya=[{id:"toplive",label:"Top live"},{id:"videos",label:"Videos"},{id:"rising",label:"Rising"},{id:"hot",label:"Hot lives"},{id:"songs",label:"Songs"}],pb=8e3,_o="dbs_home_stage_v2",mb=["dbs_home_stage"],zu='<span class="chip pikk-example-tag" title="Example data · not real viewers">Example</span>';function Wu(e){const t=Number(e)||0;return t>=1e3?`${(t/1e3).toFixed(t>=1e4?0:1)}k`:String(t)}function da(e){return e?!!(e.house||e.hostId==="dbs"||e.hostName==="DatBoiSkeet"):!1}function Kl(e){return e?!!(e.house||e.userId==="dbs"||e.username==="DatBoiSkeet"):!1}function hb(e=3){const t=Qi(),s=t.filter(n=>!da(n)),i=t.filter(n=>da(n)),a=s.slice(0,Math.max(2,e-1));for(i[0]&&a.push(i[0]);a.length<e&&s[a.filter(n=>!da(n)).length];){const n=s[a.filter(o=>!da(o)).length];if(!n||a.includes(n))break;a.push(n)}return a.slice(0,e)}function fb(e=4){const t=iu(Math.max(8,e+4)),s=t.filter(n=>!Kl(n)),i=t.filter(n=>Kl(n)),a=[...s.slice(0,3)];i[0]&&a.push(i[0]);for(const n of s.slice(3)){if(a.length>=e)break;a.includes(n)||a.push(n)}for(const n of i.slice(1)){if(a.length>=e)break;a.includes(n)||a.push(n)}return a.slice(0,e)}const gb=["Just Chatting","Gaming","IRL","Basketball","Football","Tennis","Podcasts & Talk Shows","Food & Cooking","Fitness","Business & Money Talk","Education","Documentaries","Reactions & Commentary","Music","Comedy & Roast Battles","City Connect"];function Yu(){const e=D().live;return`${e&&!e.endedAt?_r(e):'<p class="muted">No verified active broadcasts available. Explore a live topic or start a test stream.</p>'}
    <div class="pikk-home-live-topics">${gb.map(t=>`<a class="btn ghost" href="#/live?tab=channels&category=${encodeURIComponent(t)}">${l(t)}</a>`).join("")}</div>`}function _r(e,{rising:t=!1}={}){const s=e.house?"House":t?"Rising":"Hot",i=Number(e.viewers)||0,a=Wu(i),n=t&&e.playbacksToday!=null?` · ~${l(String(e.playbacksToday))} playbacks today`:"";return`
    <a class="home-live-card" href="#/live">
      <div class="live-hoodie" aria-hidden="false">
        <span class="live-hoodie-pill">LIVE</span>
        <span class="live-hoodie-viewers" title="${l(a)} watching · example">${l(a)}</span>${zu}
      </div>
      <div class="home-live-top">
        <span class="home-live-dot" aria-hidden="true"></span>
        <strong>@${l(e.hostName)}</strong>
        <span class="chip home-live-chip">${l(s)}</span>
      </div>
      <div class="home-live-title">${l(e.title||"Live now")}</div>
      <div class="home-live-stats muted">
        ${l(a)} watching (example) · ${l(String(e.giftsTotal||0))} gifts
        ${n}
      </div>
      <div class="home-live-score muted">Score ${l(String(e.score||0))} · TEST MODE seed</div>
    </a>`}function vb(e){return e.mediaType==="video"?"Video":e.image||e.mediaType==="image"?"Pic":"Post"}function bb(e){if(!e)return"";const t=Number(e.playsToday)||0,s=t>=1e3?`${(t/1e3).toFixed(t>=1e4?0:1)}k`:String(t),i=e.cover?`<img class="la-thumb" src="${l(e.cover)}" alt="" loading="lazy" />`:'<span class="la-thumb la-thumb-empty" aria-hidden="true">♪</span>',a=e.demo?" · DEMO seed":"";return`
    <li class="la-row la-song">
      <a class="la-main" href="#/music">
        ${i}
        <span class="la-body">
          <strong>${l(e.title||"Track")}</strong>
          <span class="la-preview">${l(e.artist||"DatBoiSkeet")} · ${l(s)} plays today${l(a)}</span>
          <span class="la-stats muted">${l(e.status||"Music")} · ${l(e.day||"today")}</span>
        </span>
      </a>
      <span class="chip la-chip-played">Most played · today</span>
    </li>`}function yb(e){const t=Number(e.viewers)||0,s=Wu(t),i=e.house?"House":"Hot";return`
    <li class="la-row la-live">
      <a class="la-main" href="#/live">
        <span class="la-hoodie" aria-label="Live · ${l(s)} watching (example data)">
          <span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span>
          <span class="live-hoodie-viewers">${l(s)}</span>${zu}
        </span>
        <span class="la-body">
          <strong>@${l(e.hostName)}</strong>
          <span class="la-preview">${l(e.title||"Live now")}</span>
          <span class="la-stats muted">${l(s)} watching (example) · ${l(String(e.giftsTotal||0))} gifts · score ${l(String(e.score||0))}</span>
        </span>
      </a>
      <span class="chip">${l(i)}</span>
    </li>`}function kb(e){const t=e.postId||e.id,s=vb(e),i=e.image?`<img class="la-thumb" src="${l(e.image)}" alt="" loading="lazy" />`:`<span class="la-thumb la-thumb-empty" aria-hidden="true">${l(((e.username||"?")[0]||"?").toUpperCase())}</span>`,a=e.house?" · house":"";return`
    <li class="la-row la-post">
      <a class="la-main" href="#/posts?focus=${l(t)}">
        ${i}
        <span class="la-body">
          <strong>@${l(e.username||"creator")}</strong>
          <span class="la-preview">${l((e.preview||e.text||"Hot post").slice(0,72))}</span>
          <span class="la-stats muted">♥ ${l(String(e.likes||0))} · 💬 ${l(String(e.comments||0))} · ↗ ${l(String(e.shares||0))} · score ${l(String(e.score||0))}${l(a)}</span>
        </span>
      </a>
      <span class="chip">${l(s)}</span>
    </li>`}function wb(e){const t=e.coverRef&&!String(e.coverRef).startsWith("idb:")?e.coverRef:"";return`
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
    </li>`}function Sb(){for(const e of mb){try{sessionStorage.removeItem(e)}catch{}try{localStorage.removeItem(e)}catch{}}try{localStorage.removeItem(_o)}catch{}}function Ju(){Sb();try{const e=sessionStorage.getItem(_o);if(Ya.some(t=>t.id===e))return e}catch{}return"toplive"}function $b(e){try{sessionStorage.setItem(_o,e)}catch{}}function Ja(e){return Math.round(Number(e||0)*50).toLocaleString()+" coins"}function Eb(e){const t=Math.max(0,e-Date.now()),s=Math.floor(t/36e5),i=Math.floor(t%36e5/6e4);return t<=0?"Ended":`${s}h ${i}m left`}function xb(e){const t=Number(e==null?void 0:e.targetAmount)>0,s=t?Math.min(100,Math.round(e.raised/e.targetAmount*100)):0;return`<a class="home-goal-slim" id="home-app-goal" href="#/donate" aria-label="PIKK Community Donations${t?" · "+s+"% funded":""}. Open Donate">
    <span class="home-goal-slim-label"><strong>PIKK Community Donations</strong><small>${t?`${l(e.name)} · ${Ja(e.raised)} of ${Ja(e.targetAmount)} · TEST MODE`:"Support PIKK · demo coins"}</small></span>
    ${t?`<span class="home-goal-slim-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s}"><span style="width:${s}%"></span></span>`:""}
    <span class="btn primary home-goal-slim-btn">Donate</span>
  </a>`}function Qu(e){if(!e)return'<p class="muted" style="margin:0">No daily app goal right now.</p>';const t=Number(e.targetAmount)>0,s=t?Math.min(100,Math.round(e.raised/e.targetAmount*100)):0;return`
    ${t?`<div class="home-goal-head"><strong class="home-goal-name">${l(e.name)}</strong>
      <span class="chip home-goal-time" id="homeGoalTimeLeft">${Eb(e.endsAt)}</span></div>
    <div class="home-goal-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s}">
      <div class="home-goal-fill" style="width:${s}%"></div></div>
    <p class="muted home-goal-amounts" style="margin:6px 0 10px">${Ja(e.raised)} raised of ${Ja(e.targetAmount)} · ${s}%</p>`:'<p class="muted">Support PIKK with any amount of demo coins. No community target is set.</p>'}
    <div class="row wrap" style="gap:8px">
      ${[50,100,250].map(i=>`<button type="button" class="btn ghost home-goal-donate" data-goal-id="${l(e.id)}" data-coins="${i}">Donate ${i} coins · USD ${(i/50).toFixed(2)} demo</button>`).join("")}
      <form class="home-goal-custom-form" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:end">
        <label style="flex:1;min-width:125px">Custom coins
          <input class="home-goal-custom-coins" type="number" inputmode="numeric" min="1" max="1000000" step="1" required placeholder="Enter coins" style="width:100%" />
        </label>
        <output class="home-goal-usd" aria-live="polite">USD estimate: $0.00</output>
        <button type="submit" class="btn primary">Donate custom</button>
      </form>
    </div>`}function Cb(){var C;const e=Sm.map(I=>`
    <a class="preview-card" href="#${I.route}${I.hash?"#"+I.hash:""}">
      <span class="pc-icon" aria-hidden="true">${ub[I.title]||"◆"}</span>
      <strong>${l(I.title)}</strong>
      <span class="muted">${l(I.blurb)}</span>
    </a>`).join(""),t=Ls.map(I=>`
    <a class="cover-card" href="#/music">
      <div class="cover-frame">
        <span class="badge-cs">${l(I.status)}</span>
        <img src="${l(I.cover)}" alt="${l(I.title)}" loading="lazy" />
      </div>
      <div class="t">${l(I.title)}</div>
      <div class="sub">${l(I.artist)}</div>
    </a>`).join(""),s=fe.filter(I=>(I.category||"Music Videos")==="Music Videos"),i=s.filter(I=>I.featured),a=[...i,...s.filter(I=>!i.includes(I))],n=a.slice(0,10),o=n[0]||s[0]||fe[0],r=Yr[0];n.map(I=>`
    <div class="vid">
      <a class="thumb" href="${l(I.youtube)}" target="_blank" rel="noopener" aria-label="Play ${l(I.title)}"><span>▶</span></a>
      <div>
        <strong>${l(I.title)}</strong>
        <div class="muted" style="font-size:12px;margin-top:4px">
          <a href="${l(I.youtube)}" target="_blank" rel="noopener">Watch on YouTube</a>
          · <a href="#/videos">Embed on Videos</a>
        </div>
      </div>
    </div>`).join("");const c=n.map((I,ye)=>`
    <button type="button" class="mv-pick${ye===0?" on":""}" data-embed="${l(I.embed)}" data-title="${l(I.title)}" data-yt="${l(I.youtube)}">
      <span class="mv-pick-play" aria-hidden="true">▶</span>
      <span class="mv-pick-t">${l(I.title)}</span>
    </button>`).join("");r&&`${l(St(r.embed))}${l(r.title)}${l(r.youtube)}`;const u=cs({publishedOnly:!0,types:["picture"]}).map(I=>`
    <div class="cover-card catalog-admin-home" data-id="${l(I.id)}">
      <div class="cover-frame">
        <span class="badge-cs">From Admin</span>
        <img data-idb-src="${l(I.coverRef&&I.coverRef.startsWith("idb:")?I.coverRef:"")}" src="${l(I.coverRef&&!I.coverRef.startsWith("idb:")?I.coverRef:"")}" alt="${l(I.title)}" loading="lazy" />
      </div>
      <div class="t">${l(I.title)}</div>
      <div class="sub">${l(I.artist)}</div>
    </div>`).join("");cs({publishedOnly:!0,types:["video"]}).slice(0,3).map(I=>`
    <div class="vid catalog-admin-home" data-id="${l(I.id)}">
      <a class="thumb" href="${l(I.youtube||"#/videos")}" ${I.youtube?'target="_blank" rel="noopener"':""}><span>▶</span></a>
      <div>
        <strong>${l(I.title)}</strong>
        <div class="muted" style="font-size:12px;margin-top:4px">${l(I.artist)} · Admin</div>
      </div>
    </div>`).join("");const p=D().live,f=p&&!p.endedAt?`<li class="la-row la-session"><a class="la-main" href="#/live"><span class="la-hoodie" aria-label="Live now"><span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span><span class="live-hoodie-viewers">Demo · no real viewers</span></span><span class="la-body"><strong>@${l(p.hostName)}</strong><span class="la-preview">${l(p.title||"Live now")}</span><span class="la-stats muted">${l(String(p.viewers||0))} watching · your session</span></span></a><span class="chip">Live</span></li>`:"",v=ru(),b=bb(v),y=hb(3),k=fb(4),S=cs({publishedOnly:!0,types:["picture"]}).slice(0,2),E=y.map(yb).join(""),w=k.map(kb).join(""),A=S.map(wb).join(""),$=`${b}${f}${E}${w}${A}
        <li class="la-row la-kicker"><span class="la-main la-kicker-main"><span class="la-body"><strong>Ladies Only</strong><span class="la-preview">Art live on Music · playback when it drops</span></span></span><span class="chip">Music</span></li>
        <li class="la-row la-kicker"><a class="la-main" href="#/restream"><span class="la-body"><strong>PIKK Restream</strong><span class="la-preview">Stream to YouTube, TikTok, Twitch &amp; more — free inside PIKK</span></span></a><span class="chip">Restream</span></li>${!b&&!E&&!w&&!A&&!f?'<li class="la-row"><span class="la-main la-kicker-main"><span class="la-body"><span class="la-preview muted">No hot activity yet — engage on Posts / go Live to spike the feed.</span></span></span><span class="chip">TEST</span></li>':""}`,_=Ju(),x=Ya.map(I=>`
    <button type="button" class="home-stage-tab${I.id===_?" on":""}" role="tab"
      aria-selected="${I.id===_?"true":"false"}" data-stage="${I.id}" id="stage-tab-${I.id}">
      ${l(I.label)}
    </button>`).join(""),O=Qi().slice(0,5),B=Ig().slice(0,5),j=O.map(I=>_r(I)).join("")||'<p class="muted">No hot lives yet — seed from Live / Hot Feed.</p>',R=B.map(I=>_r(I,{rising:!0})).join("")||'<p class="muted">No rising streamers yet.</p>',P=Ls.map(I=>`
    <a class="home-song-card" href="#/music">
      <img src="${l(I.cover)}" alt="" loading="lazy" />
      <div>
        <strong>${l(I.title)}</strong>
        <div class="muted" style="font-size:12px">${l(I.artist)} · ${l(I.status)}</div>
        <span class="chip" style="margin-top:6px">Enhancement · Coming Soon</span>
      </div>
    </a>`).join(""),N=Yu(),G=`
    <div class="home-stage-panel${_==="toplive"?" on":""}" data-panel="toplive" role="tabpanel" id="homeTopLivePanel" ${_==="toplive"?"":"hidden"}>
      <p class="muted home-stage-lead">Live broadcasts and topics · real broadcasts require a connected streaming provider.</p>
      <div class="home-live-grid" id="homeTopLiveGrid">${N}</div>
      <a class="btn ghost block" href="#/live" style="margin-top:10px">Open Live</a>
    </div>`,F=`
    <div class="home-stage-panel${_==="videos"?" on":""}" data-panel="videos" role="tabpanel" ${_==="videos"?"":"hidden"}>
      <div class="hero-video" id="homeFeaturedVideo">
        <iframe
          id="homeFeaturedIframe"
          src="${l(St(o.embed))}"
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
      <div class="home-song-grid">${P}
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
    </div>`,ae=xb(Na()),Ne=a.slice(0,12).map((I,ye)=>{const na=new URL(I.youtube).searchParams.get("v")||"",al=na?`https://i.ytimg.com/vi/${encodeURIComponent(na)}/hqdefault.jpg`:"";return`<a class="pikk-home-media-card ${ye<2?"is-featured":""}" href="${l(I.youtube)}" target="_blank" rel="noopener noreferrer"
       aria-label="Watch ${l(I.title)} on YouTube">
       ${al?`<img src="${l(al)}" alt="" loading="${ye<2?"eager":"lazy"}" decoding="async" referrerpolicy="no-referrer"/>`:'<span class="pikk-home-media-fallback" aria-hidden="true">♫</span>'}
       <span class="pikk-home-media-shadow"></span>
       <span class="pikk-home-media-badge">▶ OFFICIAL VIDEO</span>
       <span class="pikk-home-media-title">${l(I.title)}</span>
     </a>`}).join(""),Tt=[...kt.map(I=>I.cover),...Ls.slice(0,4).map(I=>I.cover)].filter(Boolean),Xt=[{label:"For You",href:"#/explore"},{label:"Following",href:"#/posts"},{label:"Music",href:"#/music"},{label:"Nearby",href:"#/connect"},{label:"Live",href:"#/live"}],pt=D().live,It=!!(D().user&&pt&&!pt.endedAt&&pt.hostId===D().user.id),Zt=It?"LIVE · TEST":"Live rooms",ne=n.slice(0,6).map(I=>{const ye=new URL(I.youtube).searchParams.get("v");return{label:I.title,href:I.youtube,cover:ye?`https://i.ytimg.com/vi/${encodeURIComponent(ye)}/hqdefault.jpg`:"",external:!0}}),ze=[...Xt,...ne].map((I,ye)=>`
    <a class="pikk-home-circle" href="${l(I.href)}" ${I.external?'target="_blank" rel="noopener noreferrer"':""} aria-label="Open ${l(I.label)}">
      <span class="pikk-home-circle-ring">${I.cover||Tt[ye]?`<img src="${l(I.cover||Tt[ye])}" alt="" loading="lazy" decoding="async"/>`:'<span aria-hidden="true">●</span>'}</span>
      ${I.label==="Live"?`<small class="pikk-rail-tag${It?" is-live-test":""}">${l(Zt)}</small>`:`<small class="pikk-rail-tag">${l(uv(I))}</small>`}
      <span>${l(I.label)}</span>
    </a>`).join(""),ia=`
    <section class="pikk-home-visual" id="pikkHomeVisual" aria-labelledby="pikkHomeVisualTitle">
      <div class="pikk-home-visual-top">
        <div><p class="kicker">PIKK DISCOVER · ONE APP</p><h2 id="pikkHomeVisualTitle">Your music. <span>Your world.</span></h2><p class="pikk-premium-home-lead">Discover music, meet people and find what’s happening.</p></div>
        <a href="#/explore" class="pikk-home-visual-more">Explore ↗</a>
      </div>
      <nav class="pikk-premium-shortcuts" aria-label="Popular destinations"><a href="#/interests"><span aria-hidden="true">✦</span><strong>My interests</strong><small>Make PIKK yours</small></a><a href="#/posts?tab=artists"><span aria-hidden="true">♫</span><strong>Artists</strong><small>Discover new voices</small></a><a href="#/live"><span aria-hidden="true">◉</span><strong>Find live room</strong><small>Browse live categories</small></a><a href="#/explore"><span aria-hidden="true">⌕</span><strong>Explore</strong><small>Discover all of PIKK</small></a></nav>
      <div class="pikk-story-divider"><strong>Stories &amp; picks</strong><div class="pikk-story-scroll-actions"><a href="#/story">View stories ›</a><button type="button" data-story-prev aria-label="Scroll stories left" aria-controls="pikkHomeStoryRail">‹</button><button type="button" data-story-next aria-label="Scroll stories right" aria-controls="pikkHomeStoryRail">›</button></div></div>
      <nav id="pikkHomeStoryRail" class="pikk-home-circle-strip" tabindex="0" aria-label="Browse PIKK stories and house picks; swipe or use the scroll arrows">
        <a class="pikk-home-circle pikk-home-circle-me" href="#/posts?compose=1" aria-label="Create a post on PIKK">
          <span class="pikk-home-circle-ring">${(C=D().user)!=null&&C.avatar?`<img src="${l(D().user.avatar)}" alt="" loading="lazy" decoding="async"/>`:'<span class="pikk-home-circle-avatar" aria-hidden="true"><svg viewBox="0 0 24 24" width="40" height="40"><circle cx="12" cy="8.5" r="4" fill="currentColor"/><path d="M4 21c1.4-4.2 4.6-6.3 8-6.3s6.6 2.1 8 6.3" fill="currentColor"/></svg></span>'}</span>
          <span class="pikk-home-circle-plus" aria-hidden="true">+</span><span>Create</span>
        </a>
        <a class="pikk-home-circle pikk-home-story-add" href="#/story" aria-label="Add a story"><span class="pikk-home-circle-ring"><span class="pikk-home-circle-avatar" aria-hidden="true">＋</span></span><span>Add Story</span></a>
        ${ze}
      </nav>
      ${ob()}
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
        ${Ne}
      </div>
      <div class="pikk-home-media-footer">
        <p class="muted">Real official releases · Video thumbnails from YouTube · No fabricated views or live counts</p>
        <a href="#/videos">View more videos →</a>
      </div>
    </section>`,aa=`
    ${ae}
    ${ia}
    ${J}
    <section class="card home-discovery-strip" aria-label="Explore news and conversations"><p class="kicker">News and conversations</p><div class="pikk-section-heading"><h2>What's happening</h2><a class="btn ghost" href="#/directory">View more →</a></div><div class="grid-2">
      ${[["Girl Talk","Women’s lifestyle, wellness & conversations","#/girl-talk"],["Money Watch","Market discussion, business & crypto","#/money-watch"],["Men’s Room","Lifestyle, fitness & conversations","#/mens-room"],["World news","Politics and international events","#/talk?topic=news-world"],["Entertainment","Music, film and culture","#/talk?topic=entertainment"],["Tech news","Devices and innovation","#/talk?topic=news-technology"],["AI & coding","Prompts, agents and tools","#/ai-hub"],["Party Line","Find your state room","#/party-line"],["Camera Studio","Try original PIKK effects","#/camera-studio"],["Sports Central","Sports discussion","#/live?tab=categories"],["Creator Studio","Create posts, pictures and shorts","#/posts?compose=1"],["PIKK Lounge","Chat and communities","#/community"],["Games & battles","Arcade and competition","#/games"],["Marketplace","Shop & discover","#/marketplace"],["Education","Learning and discussion","#/topics"],["Donate & gifts","Support creators · test coins","#/donate"]].map(([I,ye,na])=>`<a class="preview-card" href="${na}"><strong>${l(I)}</strong><span class="muted">${l(ye)}</span></a>`).join("")}
    </div><p class="muted">Community discussions · automated news feeds not connected.</p></section>
    ${Fv()}
    ${eb()}
    ${ab()}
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
        ${ot.map((I,ye)=>`<article class="home-arcade-slide pikk-game-${l(I.theme)}" data-game-slide="${ye}" ${ye?"hidden":""}>
          <div class="home-arcade-image">${I.artwork?`<img src="${l(Ri(I))}" alt="" loading="lazy" decoding="async" />`:`<span class="home-arcade-symbol" aria-hidden="true">${I.icon}</span>`}</div>
          <div class="home-arcade-info">
            <span class="chip">GAME ${ye+1} OF 15 · COMING SOON</span>
            <h3>${l(I.name)}</h3>
            <p>${l(I.description)}</p>
            <small>${l(I.players)} ${I.players==="1"?"Player":"Players"} · Preview only</small>
            <a class="btn primary" href="${l(I.href||"#/games")}">View in Arcade</a>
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

    ${db()}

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
  `;return L("Home",aa,{lead:"Discover music, videos, communities, culture, games, shopping and creator tools — all in one PIKK. Features in development are marked TEST MODE or Planned."})}function Ab(e){var $,_,x,O,B,j;const t=e.querySelector("#pikkHomeStoryRail");if(t){const R=e.querySelector("[data-story-prev]"),P=e.querySelector("[data-story-next]"),N=()=>{R.disabled=t.scrollLeft<=1,P.disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-2},G=F=>{var V,W;return t.scrollBy({left:F*Math.max(90,t.clientWidth*.75),behavior:(W=(V=window.matchMedia)==null?void 0:V.call(window,"(prefers-reduced-motion: reduce)"))!=null&&W.matches?"instant":"smooth"})};if(R.addEventListener("click",()=>G(-1)),P.addEventListener("click",()=>G(1)),t.addEventListener("scroll",N,{passive:!0}),t.addEventListener("keydown",F=>{F.target===t&&["ArrowLeft","ArrowRight"].includes(F.key)&&(F.preventDefault(),G(F.key==="ArrowLeft"?-1:1))}),typeof ResizeObserver<"u"){const F=new ResizeObserver(N);F.observe(t);const V=new MutationObserver(()=>{t.isConnected||(F.disconnect(),V.disconnect())});V.observe(document.body,{childList:!0,subtree:!0})}N()}const s=e.querySelector("#homeArcade");if(s){const R=[...s.querySelectorAll("[data-game-slide]")],P=s.querySelector("#homeArcadePosition");let N=0,G=null;const F=(_=($=window.matchMedia)==null?void 0:$.call(window,"(prefers-reduced-motion: reduce)"))==null?void 0:_.matches,V=J=>{N=(J+R.length)%R.length,R.forEach((X,ae)=>{X.hidden=ae!==N}),P&&(P.textContent=`${N+1} / ${R.length}`)},W=()=>{G!==null&&clearInterval(G),G=null};(x=s.querySelector("[data-arcade-prev]"))==null||x.addEventListener("click",()=>{W(),V(N-1)}),(O=s.querySelector("[data-arcade-next]"))==null||O.addEventListener("click",()=>{W(),V(N+1)}),F||(G=setInterval(()=>{if(!document.body.contains(s)){W();return}document.visibilityState==="visible"&&V(N+1)},6500));const Y=new MutationObserver(()=>{document.body.contains(s)||(W(),Y.disconnect())});Y.observe(document.body,{childList:!0,subtree:!0})}Xu(e),Qv(e);const i=e.querySelector(".page-head");if(i){i.querySelectorAll(".badge-phase, a.badge-phase, .live-hoodie-pill, .live-hoodie").forEach(P=>{P.remove()}),i.querySelectorAll("a, span, button").forEach(P=>{const N=(P.textContent||"").replace(/\s+/g," ").trim();(/^●?\s*LIVE$/i.test(N)||N==="LIVE")&&P.remove()});const R=i.querySelector("h1");R&&[...R.children].forEach(P=>{const N=(P.textContent||"").replace(/\s+/g," ").trim();(/LIVE/i.test(N)||P.classList.contains("badge-phase")||P.classList.contains("live-hoodie-pill"))&&P.remove()})}e.querySelectorAll("[data-idb-src]").forEach(async R=>{const P=R.getAttribute("data-idb-src");if(!P)return;const N=await qn(P);N&&(R.tagName==="IMG"||R.tagName==="VIDEO"||R.tagName==="AUDIO")&&(R.src=N)});const a=e.querySelector("#homeFeaturedIframe"),n=e.querySelector("#homeFeaturedTitle");e.querySelectorAll(".mv-pick").forEach(R=>{R.addEventListener("click",()=>{e.querySelectorAll(".mv-pick").forEach(N=>N.classList.remove("on")),R.classList.add("on");const P=R.dataset.embed||"";a&&P&&(Mv(a),a.removeAttribute("data-dbs-yt-bound"),a.src=P+(P.includes("?")?"&":"?")+"rel=0",a.title=R.dataset.title||"",qu(a)),n&&(n.textContent=R.dataset.title||"")})}),Ln(e);const o=e.querySelector("#bwPreviewVideo"),r=e.querySelector("#bwPreviewPlay");if(o){const R=()=>{if(!r)return;const P=o.paused||o.ended;r.hidden=!P,r.setAttribute("aria-hidden",P?"false":"true")};r==null||r.addEventListener("click",P=>{P.preventDefault(),o.play().catch(()=>{})}),o.addEventListener("play",()=>{Fs(),R()}),o.addEventListener("pause",()=>{Et(),R()}),o.addEventListener("ended",()=>{Et(),R()}),o.addEventListener("pointerdown",()=>{o.paused||Fs()}),R()}const c=2e4;function d(){const R=e.querySelector("#homeTopLiveGrid");return!R||!document.body.contains(R)?!1:(R.innerHTML=Yu(),!0)}let u=setInterval(()=>{d()||(clearInterval(u),u=null)},c);const m=()=>{document.visibilityState==="visible"&&d()};document.addEventListener("visibilitychange",m),window.addEventListener("focus",d);const p=e.querySelector("#homeFeaturedStage");if(!p){const R=new MutationObserver(()=>{document.body.contains(e)||(u&&clearInterval(u),document.removeEventListener("visibilitychange",m),window.removeEventListener("focus",d),R.disconnect())});R.observe(document.body,{childList:!0,subtree:!0});return}const f=[...e.querySelectorAll(".home-stage-tab")],v=[...e.querySelectorAll(".home-stage-panel")];let b=!1,y=null;const k=typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||document.documentElement.classList.contains("reduce-motion")||((j=(B=document.body)==null?void 0:B.classList)==null?void 0:j.contains("reduce-motion"));function S(R){Ya.some(P=>P.id===R)||(R="toplive"),p.dataset.active=R,$b(R),f.forEach(P=>{const N=P.dataset.stage===R;P.classList.toggle("on",N),P.setAttribute("aria-selected",N?"true":"false")}),v.forEach(P=>{const N=P.dataset.panel===R;P.classList.toggle("on",N),N?P.removeAttribute("hidden"):P.setAttribute("hidden","")})}function E(){const R=Ya.map(G=>G.id),P=p.dataset.active||"toplive",N=R.indexOf(P);S(R[(N+1)%R.length])}function w(){A(),!(b||k)&&(y=setInterval(E,pb))}function A(){y&&(clearInterval(y),y=null)}f.forEach(R=>{R.addEventListener("click",()=>{b=!0,A(),S(R.dataset.stage)})});const M=Ju()||"toplive";S(M),k||setTimeout(()=>{!document.body.contains(p)||b||w()},1e4);const T=new MutationObserver(()=>{document.body.contains(p)||(A(),u&&(clearInterval(u),u=null),document.removeEventListener("visibilitychange",m),window.removeEventListener("focus",d),T.disconnect())});T.observe(document.body,{childList:!0,subtree:!0})}function Xu(e){const t=e.querySelector("#homeAppGoalBody");if(t){const s=()=>{document.body.contains(t)?t.innerHTML=Qu(Na()):(clearInterval(a),document.removeEventListener("visibilitychange",i))},i=()=>{document.visibilityState==="visible"&&s()},a=setInterval(s,3e4);document.addEventListener("visibilitychange",i),t.addEventListener("input",n=>{var c;if(!n.target.matches(".home-goal-custom-coins"))return;const o=Number(n.target.value),r=(c=n.target.closest("form"))==null?void 0:c.querySelector(".home-goal-usd");r&&(r.textContent=`USD estimate: ${(Number.isSafeInteger(o)&&o>0&&o<=1e6?o/50:0).toFixed(2)}`)}),t.addEventListener("submit",n=>{var d,u;if(!n.target.matches(".home-goal-custom-form"))return;n.preventDefault();const o=Number((d=n.target.querySelector(".home-goal-custom-coins"))==null?void 0:d.value);if(!Number.isSafeInteger(o)||o<1||o>1e6)return g("Enter 1–1,000,000 whole coins");const r=(u=Na())==null?void 0:u.id,c=Ba(r,o);g(c!=null&&c.ok?"Custom donation sent · TEST MODE":(c==null?void 0:c.error)==="insufficient"?"Not enough demo coins":(c==null?void 0:c.error)==="signin"?"Sign in first":"Donation unavailable · TEST MODE"),s()}),t.addEventListener("click",n=>{const o=n.target.closest(".home-goal-donate");if(!o)return;const r=Ba(o.dataset.goalId,Number(o.dataset.coins));g(r&&r.ok?`TEST MODE · ${o.dataset.coins} coins donated (no real payment)`:"TEST MODE · donate unavailable"),s()})}}const Tb="4812bea6aef06c22d84b50a23e9160dfb8a7805b",Ib=Object.freeze([{title:"Support: Find Answers Faster",detail:"Search help guides with live match counts, clear your search by button or Escape, and browse consistent guide links. Tickets remain saved only on this device; AI agents are not connected.",route:"#/support",pr:276,kind:"SUPPORT · HELP CENTER"},{title:"Support: Accurate Saved-Draft Feedback",detail:"Saving an identical local ticket draft now says it was already saved rather than implying a new support request was submitted. No ticket is sent to staff.",route:"#/support",pr:274,kind:"SUPPORT · LOCAL DRAFTS"},{title:"Support: No Duplicate Drafts",detail:"Repeated saves of the same support issue no longer create duplicate browser-local drafts. Distinct issues can still be saved separately.",route:"#/support",pr:272,kind:"SUPPORT · LOCAL DRAFTS"},{title:"Communities: Accessible Reply Threads",detail:"After posting a local reply, the conversation stays expanded and keyboard focus returns to the correct thread control. Public community hosting is not connected.",route:"#/communities",pr:271,kind:"COMMUNITIES · ACCESSIBILITY"},{title:"Profile: Reliable Member Links",detail:"Follower, following and public-profile links now safely handle usernames and profile IDs containing reserved characters. Account data remains browser-local.",route:"#/profile",pr:270,kind:"PROFILE · NAVIGATION"}]);function Pb(){const e=Tb.slice(0,8),t=Ib.map((s,i)=>`
    <article class="pikk-update-card">
      <span class="pikk-update-number" aria-hidden="true">${String(i+1).padStart(2,"0")}</span>
      <div class="pikk-update-card-copy">
        <span class="pikk-update-kind">${l(s.kind)}</span>${i===0?'<span class="pikk-update-latest">Latest release</span>':""}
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
      <div class="pikk-updates-hero-mark"><img src="${l(wt("brand/pikk-logo-official.png"))}" alt="PIKK official chrome logo" loading="eager"></div>
    </section>
    <section class="pikk-updates-list" aria-label="Recent published updates">
      <h2>Latest verified improvements</h2>
      ${t}
    </section>
    <p class="pikk-updates-note">A refresh reloads this browser's app bundle; it does not clear your account or local demo data. If a change still does not appear, compare the version above with the published source commit.</p>
  `,{lead:"A clear record of recent PIKK improvements."})}function Mb(e){var t;(t=e.querySelector("#pikkUpdatesRefresh"))==null||t.addEventListener("click",()=>{window.location.assign(ed(window.location.href))})}const Lb=1200,_b=250*1024*1024;function Db({duration:e,size:t,type:s}){return s!=null&&s.startsWith("video/")?!Number.isFinite(t)||t<=0||t>_b?"Video must be under 250 MB for this device-local preview.":!Number.isFinite(e)||e<=0?"Unable to read video duration. Try another file.":e>Lb?"PIKKUP Phase 1 videos must be 20 minutes or shorter.":"":"Select a supported video file."}function Ob(e){return new Promise((t,s)=>{const i=URL.createObjectURL(e),a=document.createElement("video");let n=!1;const o=setTimeout(()=>r(new Error("Video metadata timed out")),12e3);function r(c,d){n||(n=!0,clearTimeout(o),a.removeAttribute("src"),a.load(),URL.revokeObjectURL(i),c?s(c):t(d))}a.preload="metadata",a.onloadedmetadata=()=>r(null,a.duration),a.onerror=()=>r(new Error("Cannot read this video file")),a.src=i})}const Zu=[{id:"song",label:"Song",acceptCover:"image/*",acceptMedia:"audio/*,.mp3,.m4a,.wav,.aac"},{id:"album",label:"Album",acceptCover:"image/*",acceptMedia:"audio/*,.mp3,.m4a,.wav,.aac"},{id:"video",label:"Video",acceptCover:"image/*",acceptMedia:"video/*,.mp4,.mov,.webm"},{id:"picture",label:"Picture",acceptCover:"image/*",acceptMedia:"image/*"}];function qb(e){return L("Admin",`<div class="card admin-gate">
      <h3>Staff only</h3>
      <p class="muted">The admin dashboard is for PIKK staff. Access comes from your server-verified account role; it cannot be turned on from the browser.</p>
      <p>Signed in as: <strong>${l((e==null?void 0:e.username)||"guest")}</strong>
        ${e?"":'· <a class="btn" href="#/profile">Sign in</a>'}</p>
    </div>
    <div class="card muted">Full team roles, revenue, and moderation ship later phases.</div>`,{lead:"Gated demo dashboard."})}function Rb(){return`
  <section class="card admin-add" id="adminAdd">
    <h3>Add Content</h3>
    <p class="muted admin-add-note">PIKKUP preview: video uploads must be 20 minutes or shorter and at most 250 MB. Device-local only, not public hosting. TEST MODE · no backend. Metadata → <code>localStorage dbs_v1.catalog</code>. Files → IndexedDB <code>dbs_media_v1</code>. Works on iPhone Safari &amp; desktop. Large files stay on this device only.</p>

    <div class="admin-type-tabs" role="tablist" aria-label="Content type">${Zu.map((t,s)=>`<button type="button" class="admin-type-tab${s===0?" on":""}" data-type="${l(t.id)}" role="tab">${l(t.label)}</button>`).join("")}</div>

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

      <div class="admin-field"><label for="adminVideoCategory">Video category (for video entries)</label><select id="adminVideoCategory"><option value="Admin">Uncategorized</option>${Wr.map(t=>`<option value="${l(t)}">${l(t)}</option>`).join("")}</select></div>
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
  </section>`}function Kb(e){if(!e.length)return'<div class="card admin-catalog"><h3>Catalog</h3><p class="muted">No admin-added items yet.</p></div>';const t=e.map(s=>{const i=s.coverRef&&!s.coverRef.startsWith("idb:")?l(s.coverRef):"";return`<div class="admin-catalog-row" data-id="${l(s.id)}">
        <div class="admin-catalog-thumb">
          ${i?`<img src="${i}" alt="" />`:`<img data-idb-src="${l(s.coverRef||"")}" alt="" class="idb-pending" />`}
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
    <div class="admin-catalog-list">${t}</div></div>`}function st(e){return"$"+(Number(e)||0).toFixed(2)}function Nb(e){var a,n,o;const t=((a=e.openMic)==null?void 0:a.pending)||[],s=((n=e.openMic)==null?void 0:n.byStatus)||{},i=t.length?t.map(r=>`<div class="row wrap admin-om-row" data-om-id="${l(r.id)}">
            <span class="spacer"><strong>${l(r.username)}</strong> · ${l(r.talent)} · ${l(r.trackTitle)}
              <span class="chip">pending</span>
              ${r.rightsCertified?'<span class="chip">rights</span>':'<span class="chip">no rights</span>'}
            </span>
            <button type="button" class="btn primary admin-om" data-id="${l(r.id)}" data-status="approved">Approve</button>
            <button type="button" class="btn ghost admin-om" data-id="${l(r.id)}" data-status="rejected">Reject</button>
          </div>`).join(""):'<p class="muted">No pending applications. Seeded demos may already be approved/rejected — open <a href="#/openmic">Open Mic</a>.</p>';return`<section class="card admin-openmic" id="adminOpenMic">
    <h3>Open Mic queue</h3>
    <p class="muted">TEST MODE · reuse store Approve/Reject. Pending ${s.pending||0} · approved ${s.approved||0} · rejected ${s.rejected||0} · total ${((o=e.openMic)==null?void 0:o.total)||0}</p>
    ${i}
    <p class="admin-panel-links"><a class="btn" href="#/openmic">Full Open Mic page</a></p>
  </section>`}function Bb(e){const t=e.fanClubs||{total:0,recent:[]},s=t.recent.length?`<ul class="list-plain">${t.recent.map(i=>`<li><span><strong>${l(i.name)}</strong> · ${l(i.privacy)}${i.official?" · official":""}</span><span class="muted">${i.memberCount} members</span></li>`).join("")}</ul>`:'<p class="muted">No clubs yet.</p>';return`<section class="card admin-fanclubs" id="adminFanClubs">
    <h3>Fan Clubs glance</h3>
    <div class="stats">
      <div><strong>${t.total}</strong><span>Clubs</span></div>
    </div>
    ${s}
    <p class="admin-panel-links"><a class="btn" href="#/fanclubs">Open Fan Clubs</a></p>
  </section>`}function jb(e){const t=e.loyalty||{},s=(t.badges||[]).slice(0,6).map(i=>`<span class="chip">${l(i)}</span>`).join(" ")||'<span class="muted">None unlocked</span>';return`<section class="card admin-loyalty" id="adminLoyalty">
    <h3>Loyalty glance</h3>
    <p class="muted">${l(t.note||"Device-local loyalty")}</p>
    <div class="stats">
      <div><strong>${t.points||0}</strong><span>Points</span></div>
      <div><strong>${t.badgeCount||0}</strong><span>Badges</span></div>
      <div><strong>${t.historyCount||0}</strong><span>Actions</span></div>
    </div>
    <p class="admin-badge-row">${s}</p>
    <p class="admin-panel-links"><a class="btn" href="#/loyalty">Open Loyalty Club</a></p>
  </section>`}function Fb(){return`<section class="card admin-quicklinks" id="adminQuickLinks">
    <h3>Quick links</h3>
    <p class="muted">Deep-links only · page ownership stays with Live Social / Commerce / Build.</p>
    ${[{owner:"Live Social",links:[["#/live","Live"],["#/messages","Messages"],["#/giftbattles","Gift battles"],["#/multiguest","Multi-guest"],["#/spotlight","Spotlight"],["#/restream","Restream"],["#/connect","Connect"]]},{owner:"Commerce",links:[["#/marketplace","Marketplace"],["#/wallet","Wallet"],["#/earnings","Earnings"],["#/missions","Missions"],["#/share","Share & Earn"],["#/refer","Refer & Earn"]]},{owner:"Build",links:[["#/explore","Explore"],["#/notifications","Notifications"],["#/fanclubs","Fan Clubs"],["#/loyalty","Loyalty"],["#/openmic","Open Mic"]]}].map(s=>{const i=s.links.map(([a,n])=>`<a class="btn ghost admin-qlink" href="${a}">${l(n)}</a>`).join("");return`<div class="admin-ql-group"><span class="chip">${l(s.owner)}</span><div class="admin-ql-row">${i}</div></div>`}).join("")}
  </section>`}function Ub(e){const t=e.revenue||{},s=(t.byCategory||[]).map(i=>`<li><span>${l(i.label||i.category)} ×${i.count}</span><span class="muted">gross ${st(i.gross)} · creator ${st(i.creatorShare)} · PIKK ${st(i.dbsShare)}</span></li>`).join("");return`<section class="card admin-revenue" id="adminRevenue">
    <h3>Revenue / analytics shell</h3>
    <div class="row wrap" style="gap:8px;margin-bottom:8px">
      <span class="chip">TEST MODE</span>
      <span class="chip">${l(t.chip||"demo figures · not production")}</span>
    </div>
    <div class="stats">
      <div><strong>${st(t.gross)}</strong><span>Gross</span></div>
      <div><strong>${st(t.fees)}</strong><span>Fees</span></div>
      <div><strong>${st(t.creatorShare)}</strong><span>Creator net</span></div>
      <div><strong>${st(t.dbsShare)}</strong><span>PIKK net</span></div>
    </div>
    <p class="muted">Creator available ${st(t.creatorAvailable)} · holds ${st(t.creatorHolds)} · fan wallet ${st(t.fanWalletBalance)} · catalog ${t.catalogPublished||0}/${t.catalogTotal||0} published · earning lines ${t.earnCount||0}</p>
    ${s?`<ul class="list-plain">${s}</ul>`:'<p class="muted">No creator earnings in store yet — open Wallet / Earnings (Commerce) to seed demos.</p>'}
    <p class="admin-panel-links">
      <a class="btn" href="#/wallet">Wallet</a>
      <a class="btn" href="#/earnings">Earnings</a>
    </p>
  </section>`}function Gb(e){Ji(),Xe();const t=wo(),s=El({openOnly:!0}),i=El({openOnly:!1}).length,a=e.hotFeed||{},n=s.length?s.slice(0,12).map(o=>{const r=o.kind==="live"?'<span class="chip">live</span>':'<span class="chip">post</span>',c=o.kind==="live"?` · viewers ${o.viewers??"—"} · gifts ${o.gifts??"—"}`:` · score ${o.score??0}`,d=o.kind==="post"?`<button type="button" class="btn primary admin-ea-like" data-ref="${l(o.refId)}" data-alert="${l(o.id)}">Like</button>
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
      <div><strong>${i}</strong><span>Total alerts</span></div>
      <div><strong>${a.hotPosts||0}</strong><span>Hot posts</span></div>
      <div><strong>${a.hotLives||0}</strong><span>Hot lives</span></div>
    </div>
    ${n}
    <p class="admin-panel-links"><a class="btn" href="#/posts">Open Posts Hot strip</a><a class="btn" href="#/live">Open Live</a></p>
  </section>`}function Vb(e){const t=e.moderation||{};return`<section class="card admin-moderation" id="adminModeration">
    <h3>Moderation stub</h3>
    <p class="muted">${l(t.note||"Stub")}</p>
    <div class="stats">
      <div><strong>${(t.warnings||[]).length}</strong><span>Warnings</span></div>
      <div><strong>${(t.suspensions||[]).length}</strong><span>Suspensions</span></div>
    </div>
    <p class="muted">Empty-state · no enforcement actions stored yet.</p>
    <p class="admin-panel-links"><a class="btn" href="#/guidelines">Community Guidelines</a></p>
  </section>`}function Hb(){Ae();const{posts:e,clipperApps:t,user:s}=D();if(!te())return qb(s);Xs(),ut(),Ji();const i=ld(),a=cg(),n=i.clipperByStatus,o=cs({includeUnpublishedForAdmin:!0});return L("Admin",`<div class="card admin-header">
      <div class="row wrap">
        <span class="chip">TEST MODE</span>
        <span class="chip">role=admin</span>
        <span class="spacer muted">Signed in as <strong>${l(s.username)}</strong></span>
        <button class="btn ghost" id="adminRevoke">Revoke admin</button>
      </div>
      <p class="muted admin-gate-hint">Gate: server-verified staff role (dev demo builds may use the local toggle). Phase 2 panels deep-link to owner pages.</p>
    </div>

    ${Fb()}
    ${Gb(a)}
    ${Nb(a)}
    ${Bb(a)}
    ${jb(a)}
    ${Ub(a)}
    ${Vb(a)}

    ${Rb()}
    ${Kb(o)}

    <div class="card admin-stats">
      <h3>Phase 1 stats</h3>
      <div class="stats">
        <div><strong>${i.posts}</strong><span>Posts</span></div>
        <div><strong>${i.likes}</strong><span>Likes</span></div>
        <div><strong>${i.comments}</strong><span>Comments</span></div>
        <div><strong>${i.clippers}</strong><span>Clipper apps</span></div>
        <div><strong>${i.catalogPublished||0}</strong><span>Published</span></div>
        <div><strong>${i.catalogTotal||0}</strong><span>Catalog</span></div>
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
                   </div>`).join(""):'<p class="muted">None yet — submit via <a href="#/clippers">Clippers</a>.</p>'}</div>`,{lead:"Phase 2 controls · Add Content · Clippers · catalog."})}async function Nl(e){if(!e)return"";const t=zv("media");return await Vv(t,e,{name:e.name,mime:e.type}),"idb:"+t}function Bl(e){if(!e)return"";try{const t=new URL(e);let s=t.searchParams.get("v");return!s&&t.hostname.includes("youtu.be")&&(s=t.pathname.slice(1)),!s&&t.pathname.startsWith("/embed/")&&(s=t.pathname.split("/")[2]),s?`https://www.youtube.com/embed/${s}`:""}catch{return""}}function zb(e){var a,n,o;(a=e.querySelector("#adminRevoke"))==null||a.addEventListener("click",()=>{gn(!1),g("Admin revoked"),H("#/admin")}),e.querySelectorAll(".admin-clip").forEach(r=>{r.addEventListener("click",()=>{od(r.dataset.id,r.dataset.status),g("Clipper "+r.dataset.status),H("#/admin")})}),e.querySelectorAll(".admin-om").forEach(r=>{r.addEventListener("click",()=>{const c=Sr(r.dataset.id,r.dataset.status,r.dataset.status==="rejected"?"Admin reject":"");if(c!=null&&c.error){g(c.error==="admin"?"Admin required":"Open Mic update failed");return}g(r.dataset.status==="approved"?"Open Mic approved":"Open Mic rejected"),H("#/admin")})}),(n=e.querySelector("#adminEngagementThresholdForm"))==null||n.addEventListener("submit",r=>{r.preventDefault();const c=r.currentTarget,d=$g({postScore:c.elements.postScore.value,commentCount:c.elements.commentCount.value});if(d.error)return g(d.error==="admin"?"Admin required":"Enter whole-number thresholds from 1 to 1,000,000");g("Engagement thresholds saved · TEST MODE"),H("#/admin")}),e.querySelectorAll(".admin-ea-like").forEach(r=>{r.addEventListener("click",()=>{const c=xg(r.dataset.ref);if(c!=null&&c.error)return g(c.error==="admin"?"Admin required":"Like failed");r.dataset.alert&&ra(r.dataset.alert,"liked"),g("Liked · TEST MODE"),H("#/admin")})}),e.querySelectorAll(".admin-ea-comment").forEach(r=>{r.addEventListener("click",()=>{const c=Cg(r.dataset.ref,"🔥 PIKK team — keep it up! (TEST MODE)");if(c!=null&&c.error)return g(c.error==="admin"?"Admin required":"Comment failed");r.dataset.alert&&ra(r.dataset.alert,"commented"),g("Comment posted · TEST MODE"),H("#/admin")})}),e.querySelectorAll(".admin-ea-share").forEach(r=>{r.addEventListener("click",async()=>{var u;const c=Ag(r.dataset.ref);if(c!=null&&c.error)return g(c.error==="admin"?"Admin required":"Share failed");const d=`${location.origin}${location.pathname}#/posts?focus=${encodeURIComponent(r.dataset.ref)}`;try{(u=navigator.clipboard)!=null&&u.writeText&&await navigator.clipboard.writeText(d),g("Link copied · share +1 (TEST MODE)")}catch{g("Share +1 (TEST MODE)")}r.dataset.alert&&ra(r.dataset.alert,"shared"),H("#/admin")})}),e.querySelectorAll(".admin-ea-handle").forEach(r=>{r.addEventListener("click",()=>{const c=ra(r.dataset.alert,"handled");if(c!=null&&c.error)return g("Could not mark handled");g("Alert handled"),H("#/admin")})}),e.querySelectorAll("img[data-idb-src]").forEach(async r=>{const c=r.getAttribute("data-idb-src");if(!c)return;const d=await qn(c);d&&(r.src=d,r.classList.remove("idb-pending"))});const t=e.querySelector("#adminType"),s=e.querySelector("#adminMediaFile"),i=e.querySelector("#adminCoverFile");e.querySelectorAll(".admin-type-tab").forEach(r=>{r.addEventListener("click",()=>{e.querySelectorAll(".admin-type-tab").forEach(p=>p.classList.remove("on")),r.classList.add("on");const c=r.dataset.type;t&&(t.value=c);const d=Zu.find(p=>p.id===c);d&&s&&(s.accept=d.acceptMedia),d&&i&&(i.accept=d.acceptCover);const u=e.querySelector("#adminMediaLabel");u&&(u.textContent=c==="picture"?"Picture file (or use cover only)":c==="video"?"Video file (optional if YouTube link set)":"Audio / media file (optional)");const m=e.querySelector("#adminStreamingFields");m&&(m.style.display=c==="song"||c==="album"?"":"none")})}),e.querySelectorAll(".admin-dropzone").forEach(r=>{const c=r.querySelector(".admin-file-input"),d=r.querySelector(".admin-file-name");r.addEventListener("click",u=>{u.target!==c&&(c==null||c.click())}),r.addEventListener("keydown",u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),c==null||c.click())}),c==null||c.addEventListener("change",()=>{var m;const u=(m=c.files)==null?void 0:m[0];d&&(d.textContent=u?`${u.name} · ${(u.size/1024/1024).toFixed(2)} MB`:"")}),r.addEventListener("dragover",u=>{u.preventDefault(),r.classList.add("drag")}),r.addEventListener("dragleave",()=>r.classList.remove("drag")),r.addEventListener("drop",u=>{var f,v;u.preventDefault(),r.classList.remove("drag");const m=(v=(f=u.dataTransfer)==null?void 0:f.files)==null?void 0:v[0];if(!m||!c)return;const p=new DataTransfer;p.items.add(m),c.files=p.files,c.dispatchEvent(new Event("change"))})}),(o=e.querySelector("#adminAddForm"))==null||o.addEventListener("submit",async r=>{var w,A,M,T,$,_,x,O,B,j,R,P,N,G,F,V,W,Y,J,X,ae,Ne,Tt,Xt,pt,It,Zt;r.preventDefault();const c=e.querySelector("#adminAddStatus"),d=e.querySelector("#adminSave"),u=(A=(w=e.querySelector("#adminTitle"))==null?void 0:w.value)==null?void 0:A.trim(),m=((T=(M=e.querySelector("#adminArtist"))==null?void 0:M.value)==null?void 0:T.trim())||"DatBoiSkeet",p=(($=e.querySelector("#adminType"))==null?void 0:$.value)||"song",f=((x=(_=e.querySelector("#adminCoverUrl"))==null?void 0:_.value)==null?void 0:x.trim())||"",v=((B=(O=e.querySelector("#adminMediaUrl"))==null?void 0:O.value)==null?void 0:B.trim())||"",b=((R=(j=e.querySelector("#adminYoutube"))==null?void 0:j.value)==null?void 0:R.trim())||"",y={spotify:((N=(P=e.querySelector("#adminSpotify"))==null?void 0:P.value)==null?void 0:N.trim())||"",apple:((F=(G=e.querySelector("#adminApple"))==null?void 0:G.value)==null?void 0:F.trim())||"",youtubeMusic:((W=(V=e.querySelector("#adminYtm"))==null?void 0:V.value)==null?void 0:W.trim())||"",tidal:((J=(Y=e.querySelector("#adminTidal"))==null?void 0:Y.value)==null?void 0:J.trim())||"",amazon:((ae=(X=e.querySelector("#adminAmazon"))==null?void 0:X.value)==null?void 0:ae.trim())||"",youtube:b||""},k=!!((Ne=e.querySelector("#adminPublished"))!=null&&Ne.checked),S=(Xt=(Tt=e.querySelector("#adminCoverFile"))==null?void 0:Tt.files)==null?void 0:Xt[0],E=(It=(pt=e.querySelector("#adminMediaFile"))==null?void 0:pt.files)==null?void 0:It[0];if(!u){g("Title required");return}if(p==="video"&&E)try{const ne=await Ob(E),Be=Db({duration:ne,size:E.size,type:E.type});if(Be){g(Be),c&&(c.textContent=Be);return}}catch{const ne="Could not verify video duration. Upload canceled.";g(ne),c&&(c.textContent=ne);return}d&&(d.disabled=!0),c&&(c.textContent="Saving… (large files may take a moment on iPhone)");try{let ne=f,Be=v;S&&(ne=await Nl(S)),E&&(Be=await Nl(E)),p==="picture"&&!ne&&Be&&(ne=Be);const ze=Om({type:p,videoCategory:(Zt=e.querySelector("#adminVideoCategory"))==null?void 0:Zt.value,title:u,artist:m,coverRef:ne,mediaRef:Be,youtube:b,streamingLinks:p==="song"||p==="album"?y:{},published:k,embed:Bl(b)});if(ze!=null&&ze.error){g(ze.error==="forbidden"?"Admin required":"Could not save"),c&&(c.textContent=""),d&&(d.disabled=!1);return}b&&ze.id&&dd(ze.id,{embed:Bl(b)}),g(k?"Published to catalog":"Saved as draft"),H("#/admin")}catch(ne){console.error(ne),g("Save failed — file may be too large for this browser"),c&&(c.textContent=String((ne==null?void 0:ne.message)||ne)),d&&(d.disabled=!1)}}),e.querySelectorAll(".admin-cat-pub").forEach(r=>{r.addEventListener("click",()=>{qm(r.dataset.id,r.dataset.on==="1"),g(r.dataset.on==="1"?"Published":"Unpublished"),H("#/admin")})}),e.querySelectorAll(".admin-cat-del").forEach(r=>{r.addEventListener("click",()=>{confirm("Delete this catalog item?")&&(Rm(r.dataset.id),g("Deleted"),H("#/admin"))})})}const Wb=["healthy","degraded","down","stale","unknown","demo"],Yb={api:"API",database:"Database",shield:"PIKK Shield",support:"Support",audit:"Audit log",ledger:"Ledger / Revenue",vault:"Vault media",live:"Live",broadcast:"Broadcast",costs:"Costs",backups:"Backups",workers:"Workers (heartbeats)",jobs:"Jobs",securityPatrol:"Security patrol signals",sentinel:"PIKK Sentinel · internal firewall"};function Do(e={}){const t=String(e.VITE_PIKK_API_BASE||"").trim();return/^https:\/\//.test(t)?t.replace(/\/+$/,""):""}async function Jb(e,t=globalThis.fetch){if(!e||typeof t!="function")return{state:"not_connected"};let s;try{s=await t(`${e}/admin/ops/summary`,{credentials:"include",headers:{Accept:"application/json"}})}catch{return{state:"not_connected"}}if(s.status===401)return{state:"unauthenticated"};if(s.status===403)return{state:"forbidden"};if(!s.ok)return{state:"error",status:s.status};try{const i=await s.json();return!i||typeof i.panels!="object"?{state:"error",status:s.status}:{state:"ok",summary:i}}catch{return{state:"error",status:s.status}}}function Qb(e,t=Date.now()){return!e||!Wb.includes(e.status)?"unknown":e.checkedAt&&e.freshnessLimitSec&&["healthy","degraded"].includes(e.status)&&!((t-Date.parse(e.checkedAt))/1e3<=e.freshnessLimitSec)?"stale":e.status}const Oo=Object.freeze({"master-mind":"Master Mind","pikk-supervisor":"PIKK Supervisor",broadcast:"Broadcast / AI Supervisor",vault:"Vault",shield:"Shield","ai-support":"AI Support",payments:"Payments & Payouts",revenue:"Revenue Dashboard",engine:"Engine","trust-safety":"Trust & Safety","bug-fix":"Bug-fixing agent"}),Ia=e=>typeof e=="string"&&Object.hasOwn(Oo,e),jl=e=>typeof e=="string"&&!Number.isNaN(Date.parse(e))?e:null;async function Pa(e,t,s,i){var a;if(!e||typeof s!="function")return{state:"not_connected"};try{const n={credentials:"include",headers:{Accept:"application/json"}};i!==void 0&&(n.method="POST",n.headers["Content-Type"]="application/json",n.body=JSON.stringify(i));const o=await s(e+t,n);if(o.status===401)return{state:"unauthenticated"};if(o.status===403)return{state:"forbidden"};let r;try{r=await o.json()}catch{return{state:"error"}}return o.status===503&&((a=r==null?void 0:r.error)==null?void 0:a.code)==="agent_security_disabled"?{state:"inactive"}:o.ok?{state:"ok",data:r}:{state:"error"}}catch{return{state:"not_connected"}}}async function Xb(e,t=globalThis.fetch){var p,f;const s=await Pa(e,"/admin/agents",t);if(s.state!=="ok")return s;const i=s.data;if(!["test-work-control-only","read-only"].includes(i==null?void 0:i.mode)||typeof i.kill_switch!="boolean"||!Array.isArray(i.agents)||i.agents.length!==Object.keys(Oo).length)return{state:"error"};const a=new Set,n=[];for(const v of i.agents){if(!Ia(v==null?void 0:v.id)||a.has(v.id)||![0,1,!1,!0].includes(v.enabled)||typeof v.capability!="string"||!/^[a-z.]{1,40}$/.test(v.capability))return{state:"error"};a.add(v.id),n.push({id:v.id,capability:v.capability,enabled:!!v.enabled,expiresAt:Number.isFinite(v.expires_at)?v.expires_at:null})}const[o,r]=await Promise.all([Pa(e,"/admin/agents/audit",t),Pa(e,"/admin/agents/jobs",t)]),c=new Set(["credential_issued","disabled","global_kill","global_reset","capability_denied","human_route_denied","work_queued","work_running","work_succeeded","work_cancelled","work_denied"]),d=new Set(["queued","running","succeeded","cancelled"]),u=o.state==="ok"&&Array.isArray((p=o.data)==null?void 0:p.entries)?o.data.entries.slice(0,20).filter(v=>v&&c.has(v.action)).map(v=>({agent:Ia(v.agent_id)?v.agent_id:null,action:v.action,at:jl(v.at)})):null,m=r.state==="ok"&&Array.isArray((f=r.data)==null?void 0:f.jobs)?r.data.jobs.slice(0,50).filter(v=>v&&Ia(v.agent_id)&&d.has(v.state)).map(v=>({agent:v.agent_id,state:v.state,at:jl(v.updated_at)})):null;return{state:"ok",readOnly:i.mode==="read-only",killSwitch:i.kill_switch,agents:n,audit:u,jobs:m}}async function Zb(e,t,s,i=globalThis.fetch){var o,r;const a=t==="stop-all"?"/admin/agents/kill":t==="disable"&&Ia(s)?"/admin/agents/"+s+"/disable":null;if(!a)return{state:"invalid_action"};const n=await Pa(e,a,i,t==="stop-all"?{enabled:!0}:{});return n.state!=="ok"?n:(t==="stop-all"?((o=n.data)==null?void 0:o.kill_switch)===!0:((r=n.data)==null?void 0:r.disabled)===!0)?{state:"ok"}:{state:"error"}}const Fl={loading:"Checking agent security…",inactive:"Agent security is not activated. No agent controls are available until production schema and activation have been approved.",unauthenticated:"Sign in with the owner account to view agent security.",forbidden:"Owner permission and verified email are required.",not_connected:"Agent security is not connected. No information or controls are available.",error:"Agent security status could not be verified. No controls are available."},ir=e=>e?new Date(e).toLocaleString():"—",Ma=e=>Oo[e]||"Owner / system";function ey(e,t=Math.floor(Date.now()/1e3)){if(e.state!=="ok")return`<section class="card" aria-label="Agent security"><h2>Agent security &amp; emergency stop</h2><p class="muted" role="status">${l(Fl[e.state]||Fl.error)}</p>${e.state==="loading"?"":'<button type="button" class="btn ghost" data-agent-action="refresh">Refresh status</button>'}</section>`;const s=e.readOnly===!0,i=e.agents.map(o=>{const r=o.enabled&&o.expiresAt>t&&!e.killSwitch,c=e.killSwitch?"Emergency stop active":o.enabled?r?"Credential issued · execution not verified":"Credential expired":"Disabled";return`<li class="card"><strong>${l(Ma(o.id))}</strong><p class="muted">${l(c)} · ${l(o.capability)}${o.expiresAt?" · expires "+l(ir(o.expiresAt*1e3)):""}</p>${!s&&o.enabled&&!e.killSwitch?`<button type="button" class="btn ghost" data-agent-action="disable" data-agent-id="${l(o.id)}">Disable this agent</button>`:""}</li>`}).join(""),a=e.jobs===null?'<p class="muted">Work history unavailable.</p>':e.jobs.length?`<ul>${e.jobs.map(o=>`<li>${l(Ma(o.agent))} · ${l(o.state)} · ${l(ir(o.at))}</li>`).join("")}</ul>`:'<p class="muted">No work records.</p>',n=e.audit===null?'<p class="muted">Audit history unavailable.</p>':e.audit.length?`<ul>${e.audit.map(o=>`<li>${l(Ma(o.agent))} · ${l(o.action.replaceAll("_"," "))} · ${l(ir(o.at))}</li>`).join("")}</ul>`:'<p class="muted">No recorded security events.</p>';return`<section class="card" aria-label="Agent security"><h2>Agent security &amp; emergency stop</h2>
    <p class="muted">${s?"Read-only inventory from the production agent-security schema. All execution and credential controls are disabled.":"Test-work controls only. Credential status does not prove an active bot or live 24/7 patrol. Stopping cancels tracked work; it cannot interrupt an already-running external operation."}</p>
    <p><strong>${e.killSwitch?"Emergency stop is active":"Emergency stop is not active"}</strong></p>
    <div class="row wrap"><button type="button" class="btn ghost" data-agent-action="refresh">Refresh status</button>${!s&&!e.killSwitch?'<button type="button" class="btn primary" data-agent-action="stop-all">Emergency stop all agents</button>':""}</div>
    <ul class="list">${i}</ul><details><summary>Recent work records</summary>${a}</details><details><summary>Recent audited security events</summary>${n}</details>
    <p class="muted">This dashboard cannot issue credentials, reset an emergency stop, or restart agents.</p></section>`}async function ty(e,t,s={}){if(!e)return;const i=s.fetchImpl||globalThis.fetch,a=s.confirmAction||(d=>window.confirm(d));let n=!1,o={state:"loading"};const r=()=>{e.isConnected!==!1&&(e.innerHTML=ey(o))},c=async()=>{o=await Xb(t,i),r()};r(),await c(),e.addEventListener("click",async d=>{var v,b;const u=(b=(v=d.target).closest)==null?void 0:b.call(v,"button[data-agent-action]");if(!u||!e.contains(u)||n)return;const m=u.dataset.agentAction,p=u.dataset.agentId;if(m==="refresh"){n=!0;try{await c()}finally{n=!1}return}if(o.state!=="ok"||o.killSwitch||o.readOnly||!["disable","stop-all"].includes(m)||m==="disable"&&!o.agents.some(y=>y.id===p&&y.enabled))return;const f=m==="stop-all"?"Emergency stop all agents? This revokes their credentials and cancels queued or running test-work records.":"Disable "+Ma(p)+"? This revokes its credential and cancels queued or running test-work records.";if(a(f)){n=!0,e.querySelectorAll("button").forEach(y=>y.disabled=!0);try{const y=await Zb(t,m,p,i);await c();const k=document.createElement("p");k.setAttribute("role","status"),k.className="muted",k.textContent=y.state==="ok"?"Stop request confirmed by server.":"Stop request could not be confirmed. Check refreshed server status before taking further action.",e.appendChild(k)}finally{n=!1}}})}const sy={VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},Ul={loading:["Checking…","Contacting the PIKK API."],not_connected:["Not connected","The PIKK API is not connected to this build yet, so there is no live data to show. Nothing on this screen is simulated."],unauthenticated:["Not signed in","Sign in with the PIKK owner account to view Master Mind."],forbidden:["Not authorized","Master Mind is owner-only. The server refused this account."],error:["Unavailable","The PIKK API returned an error. No data is shown rather than guessing."]};function ep(e){const[t,s]=Ul[e]||Ul.error;return`<article class="card mastermind-state" data-mastermind-state="${l(e)}"><strong>${l(t)}</strong><p class="muted">${l(s)}</p></article>`}function iy(e){if(!e||typeof e!="object")return"";const t=Array.isArray(e.workers)?e.workers.map(c=>`<li><span class="muted">${l(c.worker)}</span> <strong>${l(c.status)}</strong> <span class="muted">${l(c.lastBeatAt?`last beat ${c.ageSec}s ago`:"no heartbeat recorded")}</span></li>`).join(""):"",s=Array.isArray(e.recentFailures)?e.recentFailures.map(c=>`<li><span class="muted">${l(c.kind)}</span> <strong>${l(c.state)}</strong> <span class="muted">attempts ${l(c.attempts)} · ${l(c.error_code||"")} · ${l(c.at)}</span></li>`).join(""):"",i={failedLogins:"Failed login spike",signups:"Signup spike",urgentReports:"Urgent safety reports"},a=Array.isArray(e.recentAlerts)?e.recentAlerts.slice(0,20):null,n=a===null?"":a.length===0?"<li><strong>Recent patrol alerts</strong> · None in the returned 24-hour history.</li>":"<li><strong>Recent patrol alerts · up to 20 in 24 hours</strong></li>"+a.map(c=>`<li><span class="muted">${l(c!=null&&c.checkedAt?new Date(c.checkedAt).toLocaleString():"Unknown time")}</span> <strong>${l((Array.isArray(c==null?void 0:c.signals)?c.signals:[]).filter(d=>Object.hasOwn(i,d)).map(d=>{var u;return i[d]+" ("+String(((u=c==null?void 0:c.counts)==null?void 0:u[d])??"—")+")"}).join(" · ")||"Signal unavailable")}</strong></li>`).join(""),o=e.guardian,r=(o==null?void 0:o.mode)==="advisory-only"?`<li><strong>PIKK Guardian · read-only triage</strong> · ${l(o.status)}<ul>${(Array.isArray(o.recommendations)?o.recommendations:[]).slice(0,8).map(c=>`<li>${l(c)}</li>`).join("")}<li>Recommended team: ${l((Array.isArray(o.recommendedRoles)?o.recommendedRoles:[]).slice(0,8).join(", ")||"No escalation recommended")}</li>${(Array.isArray(o.patrolReports)?o.patrolReports:[]).slice(0,10).map(c=>`<li><strong>${l(c.role)}</strong> · ${l(c.status)} · ${l((Array.isArray(c.signals)?c.signals:[]).join(", ")||"No signals")}</li>`).join("")}<li>Reserve workers recommended: ${l(o.reserveSlotsRecommended??0)} · recommendations only</li><li>No automatic response, outside notification or confirmed breach is implied.</li></ul></li>`:"";return t+s+n+r+Object.entries(e).filter(([c])=>c!=="recent"&&c!=="workers"&&c!=="recentFailures"&&c!=="recentAlerts"&&c!=="guardian").map(([c,d])=>`<li><span class="muted">${l(c)}</span> <strong>${l(typeof d=="object"?JSON.stringify(d):d)}</strong></li>`).join("")}function ay(e,t=Date.now()){return Object.entries(e.panels).map(([s,i])=>{const a=Qb(i,t);return`<article class="card mastermind-panel" data-panel="${l(s)}">
      <div class="row wrap"><strong>${l(Yb[s]||s)}</strong><span class="chip mastermind-status-${l(a)}">${l(a)}</span></div>
      <p class="muted">Source: ${l((i==null?void 0:i.source)||"none")} · Checked: ${l(i!=null&&i.checkedAt?new Date(i.checkedAt).toLocaleString():"never")}</p>
      <ul class="mastermind-detail">${iy(i==null?void 0:i.detail)}</ul>
    </article>`}).join("")}const ny=[["PIKK Guardian","Read-only incident triage is deployed; assignment and automatic containment remain planned"],["Guardian patrol agents","Network, account, media, data and dependency signals; report to Guardian"],["PIKK Breach Alert","Owner incident notifications; external delivery requires configured provider"],["PIKK Supervisor","Registered disabled identity; work assignment and acceptance evidence planned"],["PIKK Broadcast Connector","Authorized livestream destination connections and reconnect"],["PIKK Camera & Media","Camera permission, uploads, media validation and effects"],["PIKK News Desk","Source-verified news ingestion, deduplication and correction"],["PIKK Topic Scouts","Money, culture, sports, fashion, tech, recipes, fitness and vehicle topic discovery"]];function ry(){return'<section class="card"><h2>Security response and service team · mixed readiness</h2><p>Guardian may recommend additional isolated workers within an owner-approved limit. No autonomous credential issuance, network retaliation or production code deployment. Sentinel and the current patrol remain independent.</p><ul>'+ny.map(([e,t])=>"<li><strong>"+l(e)+"</strong> · "+l(t)+"</li>").join("")+"</ul></section>"}function oy(){return L("PIKK Master Mind",`
    <div class="mastermind">
      <header class="row wrap mastermind-head"><img src="${l(wt("brand/pikk-logo-official.png"))}" alt="PIKK" width="40" height="40" loading="eager"/>
        <p class="muted">Owner-only operations view. Monitoring is read-only; agent emergency controls are separate and available only when authorized by the server.</p></header>
      <div id="mastermindBody">${ep("loading")}</div>
    </div>`,{badge:"OWNER ONLY"})}async function ly(e=document){const t=e.querySelector("#mastermindBody");if(!t)return;const s=Do(sy||{}),i=await Jb(s);t.isConnected!==!1&&(t.innerHTML=i.state==="ok"?ay(i.summary)+ry()+'<div id="mastermindAgentControls"></div>':ep(i.state),i.state==="ok"&&await ty(t.querySelector("#mastermindAgentControls"),s))}const cy=Object.freeze(["profile","post","picture","short","video","live"]);function dy(e,t="profile",s=""){return"#/donate?"+new URLSearchParams({to:String(e||""),kind:t,content:String(s||"")})}function et(e,t="profile",s=""){return e?`<a class="btn ghost support-creator-link" href="${l(dy(e,t,s))}">Gift / Donate</a>`:""}const uy="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function tp(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||uy).replace(/\/$/,"")}function Rn(){return!!tp()}async function ke(e,{method:t="GET",body:s}={}){var o,r,c;const i=tp();if(!i){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const a=await fetch(i+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await a.json()}catch{}if(!a.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${a.status})`);throw d.status=a.status,d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d}return n}const Le={discover:()=>ke("/posts"),artists:()=>ke("/posts?artists=1"),discoverTopic:e=>ke("/posts?topic="+encodeURIComponent(e)),myInterestFeed:()=>ke("/posts?interests=1"),savedPosts:()=>ke("/posts?bookmarks=1"),bookmark:e=>ke("/posts/"+encodeURIComponent(e)+"/bookmark",{method:"POST"}),unbookmark:e=>ke("/posts/"+encodeURIComponent(e)+"/bookmark",{method:"DELETE"}),createTopicText:(e,t)=>ke("/posts",{method:"POST",body:{kind:"text",topic:e,body:t}}),following:()=>ke("/feed"),createText:e=>ke("/posts",{method:"POST",body:{kind:"text",body:e}}),user:e=>ke("/users/"+encodeURIComponent(String(e||"").replace(/^@/,""))),follow:e=>ke("/follows",{method:"POST",body:{handle:e}}),like:e=>ke("/posts/"+encodeURIComponent(e)+"/like",{method:"POST",body:{}}),unlike:e=>ke("/posts/"+encodeURIComponent(e)+"/like",{method:"DELETE",body:{}}),comments:e=>ke("/posts/"+encodeURIComponent(e)+"/comments"),comment:(e,t)=>ke("/posts/"+encodeURIComponent(e)+"/comments",{method:"POST",body:{body:t}})},py=Object.freeze(Object.defineProperty({__proto__:null,isPostsApiConfigured:Rn,postsApi:Le},Symbol.toStringTag,{value:"Module"}));function Cs(){H("#/posts")}function my(){Ji();const e=iu(8);return e.length?`<section class="card hot-strip" id="hotStrip">
    <div class="row wrap hot-strip-head">
      <h3 class="hot-strip-title">🔥 Hot / Trending</h3>
      <span class="chip">TEST MODE</span>
      <span class="muted hot-strip-note">likes + comments + shares · house + community</span>
    </div>
    <div class="hot-rail" role="list">${e.map((s,i)=>{const a=i+1,n=s.image?`<img class="hot-thumb" src="${l(s.image)}" alt="" loading="lazy" />`:`<div class="hot-thumb hot-thumb-empty">${l((s.username||"?")[0].toUpperCase())}</div>`,o=s.mediaType==="video"?'<span class="chip">video</span>':s.image?'<span class="chip">pic</span>':'<span class="chip">text</span>',r=s.house?'<span class="chip">house</span>':'<span class="chip">community</span>';return`<a class="hot-card" href="#/posts?focus=${l(s.postId||s.id)}" data-hot-id="${l(s.postId||s.id)}">
        <span class="hot-rank">#${a}</span>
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
    </section>`}function Gl(e=[]){return e.length?e.map(t=>`<div class="comment"><strong>@${l(t.author||"user")}</strong> ${l(t.body)}<br/><small class="muted">${new Date(t.created_at).toLocaleString()}</small></div>`).join(""):'<p class="muted">No comments yet.</p>'}function hy(e=[],{focusId:t="",currentHandle:s=""}={}){return e.length?e.map(i=>{const a=i.author||"creator",n=t&&t===i.id?" post-focus":"",o=s&&s.toLowerCase()!==String(a).toLowerCase();return`<article class="post persistent-post${n}" data-id="${l(i.id)}" id="post-${l(i.id)}">
      <div class="meta">
        <div class="avatar">${l((i.display_name||a)[0].toUpperCase())}</div>
        <div class="spacer">
          <div class="who"><a href="#/profile/${encodeURIComponent(a)}" data-user-link="${l(a)}">@${l(a)}</a> <span class="chip">Persistent</span> <span class="chip">${l(i.kind||"text")}</span></div>
          <div class="when">${new Date(i.created_at).toLocaleString()}</div>
        </div>
        ${o?`<button class="btn ghost persistent-follow" data-handle="${l(a)}">Follow</button>`:""}
      </div>
      <p class="body-text">${l(i.body)}</p>
      <div class="post-actions">
        <button class="btn ghost persistent-like" type="button" data-id="${l(i.id)}" data-liked="${Number(i.liked_by_me)?"1":"0"}">${Number(i.liked_by_me)?"♥":"♡"} ${Number(i.like_count)||0}</button>
        ${et(a,i.kind==="image"||i.kind==="picture"?"picture":i.kind==="short"?"short":i.kind==="video"?"video":"post",i.id)}
        <button class="btn ghost persistent-comments-toggle" type="button" data-id="${l(i.id)}">💬 ${Number(i.comment_count)||0}</button>
      </div>
      <div class="comments persistent-comments" data-comments-for="${l(i.id)}" hidden>
        <div class="persistent-comments-list"><p class="muted">Loading comments…</p></div>
        <form class="persistent-comment-form" data-id="${l(i.id)}">
          <div class="row"><input class="persistent-comment-input" name="body" maxlength="2000" required placeholder="Add a comment…" /><button class="btn primary" type="submit">Comment</button></div>
        </form>
      </div>
      <p class="muted" style="font-size:11px;margin:8px 0 0">Saved to PIKK backend.</p>
    </article>`}).join(""):'<div class="card muted">No persistent posts yet.</div>'}function fy(e){var E,w,A,M,T;const t=Rn(),{posts:s,likes:i,comments:a,user:n,postShares:o}=D(),r=["following","artists","interests"].includes((E=e==null?void 0:e.query)==null?void 0:E.tab)?e.query.tab:"discover",c=((w=e==null?void 0:e.query)==null?void 0:w.focus)||"",d=new Set((n==null?void 0:n.following)||[]),u=r==="following"&&n?s.filter($=>d.has($.userId)||$.userId===n.id):r==="artists"||r==="interests"?[]:s,m=wm.map($=>`<button type="button" class="chip preset-img" data-src="${l($.src)}" title="${l($.label)}">${l($.label)}</button>`).join(""),p=((A=e==null?void 0:e.query)==null?void 0:A.compose)==="1"||((M=e==null?void 0:e.query)==null?void 0:M.type),f=["text","picture","short","video"].includes((T=e==null?void 0:e.query)==null?void 0:T.type)?e.query.type:"",v=n?`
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
    </div>`,y=u.map($=>{const _=i[$.id]||[],x=n&&_.includes(n.id),O=a[$.id]||[],B=o&&o[$.id]||0,j=Tn($.id),R=n&&d.has($.userId),P=c&&c===$.id?" post-focus":"",N=n&&$.userId!==n.id?`<button class="btn ghost follow-btn" data-uid="${l($.userId)}" data-on="${R?"1":"0"}">${R?"Following":"Follow"}</button>`:"",G=$.userId==="dbs"?'<span class="chip">house</span>':'<span class="chip">community</span>',F=$.mediaType||($.image?"picture":"text"),V=F==="short"?'<span class="chip">Short</span>':F==="video"?'<span class="chip">Video</span>':F==="picture"||F==="image"?'<span class="chip">Picture</span>':F==="text"?'<span class="chip">Text</span>':"",W=(()=>{const Y=($.mediaUrl||$.image||"").trim();if(!Y)return"";if(F==="short"||F==="video"){const J=/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{6,})/i.exec(Y);if(J)return`<div class="media media-video"><iframe src="https://www.youtube.com/embed/${J[1]}?rel=0" title="post video" allowfullscreen loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe></div>`;if(Y.startsWith("http")||Y.endsWith(".mp4")||Y.endsWith(".webm"))return`<video class="media" src="${l(Y)}" controls playsinline preload="metadata"></video>`}return`<img class="media" src="${l(Y)}" alt="" loading="lazy" />`})();return`
      <article class="post${P}" data-id="${l($.id)}" id="post-${l($.id)}">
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
          ${et($.username||$.userId,$.mediaType==="image"?"picture":$.mediaType==="short"?"short":$.mediaType==="video"?"video":"post",$.id)}
          <button class="btn ghost share-btn" data-id="${l($.id)}" title="Share (demo count)">↗ ${B}</button>
        </div>
        <div class="comments" id="c-${l($.id)}" hidden>
          ${O.map(Y=>`<div class="comment"><b>${l(Y.username)}</b> ${l(Y.text)}</div>`).join("")||'<div class="muted">No comments yet</div>'}
          ${n?`<div class="row" style="margin-top:8px">
                  <input class="c-input" data-id="${l($.id)}" placeholder="Add a comment…" style="flex:1;background:#0e0e14;border:1px solid var(--line);border-radius:12px;padding:8px 10px" />
                  <button class="btn primary c-send" data-id="${l($.id)}">Send</button>
                </div>`:""}
        </div>
      </article>`}).join(""),k=r==="following"?'<div class="card muted">No posts from people you follow yet. Discover feed has official drops.</div>':'<div class="card muted">No posts yet.</div>',S=t?'<section id="pikkPersistentPosts" aria-live="polite"><div class="card muted">Loading persistent posts…</div></section>':["artists","interests"].includes(r)?'<div class="card muted">Account-backed feeds require the PIKK API. Official artist picks are available above.</div>':y||k;return L("Posts",(t?"":my())+v+b+Dn("posts")+S,{lead:t?"Persistent PIKK text posts · Discover and Following load from the backend. Media uploads are next.":"Demo · this browser only (localStorage) · Post Text, Picture, Short, or Video · not shared across devices."})}function gy(e){var m;On(e);const t=Rn(),s=e.querySelector("#pikkPersistentPosts"),i=async()=>{var p;if(!(!t||!s))try{const f=new URLSearchParams(location.hash.split("?")[1]||"").get("tab"),v=f==="following"?await Le.following():f==="artists"?await Le.artists():f==="interests"?await Le.myInterestFeed():await Le.discover();if(!s.isConnected)return;if(!(v.posts||[]).length&&["artists","interests"].includes(f)){s.innerHTML=f==="artists"?'<div class="card muted">No posts from self-declared artist accounts yet.</div>':'<div class="card muted">No matching interest posts yet. <a href="#/interests">Edit interests</a> or <a href="#/topics">browse topics</a>.</div>';return}s.innerHTML=hy(v.posts||[],{focusId:new URLSearchParams((location.hash.split("?")[1]||"").split("#")[0]).get("focus")||"",currentHandle:((p=D().user)==null?void 0:p.handle)||""})}catch(f){s.innerHTML=(f==null?void 0:f.status)===401?'<div class="card muted">Sign in from <a href="#/profile">Profile</a> to load persistent PIKK posts.</div>':`<div class="card muted">Could not load persistent posts: ${l((f==null?void 0:f.message)||"Unknown error")}</div>`}};i();const a=e.querySelector(".post-focus");if(a)try{a.scrollIntoView({behavior:"smooth",block:"center"})}catch{}else typeof location<"u"&&(location.hash.includes("compose=1")||location.hash.includes("type="))&&setTimeout(()=>{var p;return(p=e.querySelector("#composer"))==null?void 0:p.scrollIntoView({behavior:"smooth",block:"start"})},50);const n=e.querySelector("#postComposeBody"),o=e.querySelector("#postType"),r=e.querySelector("#postTypeChip"),c=e.querySelector("#postMediaLabel"),d=e.querySelector("#postPresets");function u(p){const f=p||"picture";e.querySelectorAll(".post-type-btn").forEach(k=>k.classList.toggle("on",k.dataset.type===f)),o&&(o.value=f),r&&(r.textContent=f.charAt(0).toUpperCase()+f.slice(1)+" post");const v=e.querySelector("#postMediaField"),b=e.querySelector("#postMediaNote"),y=f==="text";v&&(v.hidden=y),b&&(b.hidden=y),c&&!y&&(c.textContent=f==="short"?"Short clip link (YouTube / demo path)":f==="video"?"Video link (YouTube / demo path)":"Picture link (demo path)"),d&&(d.hidden=f!=="picture"),n&&(n.hidden=!1,n.classList.remove("is-collapsed"))}e.querySelectorAll(".post-type-btn").forEach(p=>{p.addEventListener("click",()=>u(p.dataset.type))}),o!=null&&o.value&&u(o.value),e.querySelectorAll(".preset-img").forEach(p=>{p.addEventListener("click",()=>{const f=e.querySelector("#postImg");f&&(f.value=p.dataset.src||""),g("Picture selected")})}),(m=e.querySelector("#postSubmit"))==null||m.addEventListener("click",async()=>{var p,f;try{const v=(p=e.querySelector("#postText"))==null?void 0:p.value,b=(o==null?void 0:o.value)||"picture",y=(((f=e.querySelector("#postImg"))==null?void 0:f.value)||"").trim();if(t){if(b!=="text")return g("Persistent Picture/Short/Video uploads are not connected yet");if(!(v!=null&&v.trim()))return g("Write some words for a Text post");await Le.createText(v.trim()),g("Text post saved to PIKK"),await i(),e.querySelector("#postText")&&(e.querySelector("#postText").value="");return}if(b==="text"){if(!(v!=null&&v.trim()))return g("Write some words for a Text post");cl({text:v.trim(),mediaType:"text"}),g("Text posted"),Cs();return}if(!(v!=null&&v.trim())&&!y)return g("Add a caption or media");if((b==="short"||b==="video")&&!y)return g("Add a "+b+" link (TEST MODE)");cl({text:v||(b==="picture"?"Photo":b==="short"?"Short":"Video"),image:b==="picture"?y:"",mediaType:b,mediaUrl:y}),g(b.charAt(0).toUpperCase()+b.slice(1)+" posted"),Cs()}catch(v){if((v==null?void 0:v.code)==="email_unverified")return g("Verify your email before posting");g(v.message||"Could not post")}}),e.querySelectorAll(".like-btn").forEach(p=>{p.addEventListener("click",()=>{if(Im(p.dataset.id).error)return g("Sign in to like");Cs()})}),e.querySelectorAll(".comment-toggle").forEach(p=>{p.addEventListener("click",()=>{const f=e.querySelector("#c-"+p.dataset.id);f&&(f.hidden=!f.hidden)})}),e.querySelectorAll(".c-send").forEach(p=>{p.addEventListener("click",()=>{var k;const f=p.dataset.id,v=e.querySelector(`.c-input[data-id="${f}"]`),b=(k=v==null?void 0:v.value)==null?void 0:k.trim();if(!b)return;if(Pm(f,b).error)return g("Sign in to comment");g("Comment added"),Cs()})}),e.querySelectorAll(".share-btn").forEach(p=>{p.addEventListener("click",async()=>{var y;const f=p.dataset.id;if(au(f).error)return g("Could not share");const b=`${location.origin}${location.pathname}#/posts?focus=${encodeURIComponent(f)}`;try{(y=navigator.clipboard)!=null&&y.writeText&&await navigator.clipboard.writeText(b),g("Shared · link copied (TEST MODE)")}catch{g("Shared · count +1 (TEST MODE)")}Cs()})}),e.addEventListener("click",async p=>{var y,k,S,E,w,A;if(!t)return;const f=(k=(y=p.target).closest)==null?void 0:k.call(y,".persistent-follow");if(f){try{await Le.follow(f.dataset.handle),g("Following @"+f.dataset.handle),await i()}catch(M){g((M==null?void 0:M.code)==="email_unverified"?"Verify your email before following":(M==null?void 0:M.message)||"Could not follow")}return}const v=(E=(S=p.target).closest)==null?void 0:E.call(S,".persistent-like");if(v){try{await(v.dataset.liked==="1"?Le.unlike(v.dataset.id):Le.like(v.dataset.id)),await i()}catch(M){g((M==null?void 0:M.code)==="email_unverified"?"Verify your email before liking posts":(M==null?void 0:M.message)||"Could not update like")}return}const b=(A=(w=p.target).closest)==null?void 0:A.call(w,".persistent-comments-toggle");if(b){const M=s==null?void 0:s.querySelector(`[data-comments-for="${CSS.escape(b.dataset.id)}"]`);if(!M)return;if(M.hidden=!M.hidden,!M.hidden){const T=M.querySelector(".persistent-comments-list");if(T)try{const $=await Le.comments(b.dataset.id);T.innerHTML=Gl($.comments||[])}catch($){T.innerHTML=`<p class="muted">Could not load comments: ${l(($==null?void 0:$.message)||"Unknown error")}</p>`}}}}),s==null||s.addEventListener("submit",async p=>{var y,k,S,E;const f=(k=(y=p.target).closest)==null?void 0:k.call(y,".persistent-comment-form");if(!f||!t)return;p.preventDefault();const v=f.querySelector(".persistent-comment-input"),b=(S=v==null?void 0:v.value)==null?void 0:S.trim();if(b)try{await Le.comment(f.dataset.id,b),v.value="";const w=await Le.comments(f.dataset.id),A=(E=f.closest(".persistent-comments"))==null?void 0:E.querySelector(".persistent-comments-list");A&&(A.innerHTML=Gl(w.comments||[])),await i(),g("Comment added")}catch(w){g((w==null?void 0:w.code)==="email_unverified"?"Verify your email before commenting":(w==null?void 0:w.message)||"Could not add comment")}}),e.querySelectorAll(".follow-btn").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.uid,v=p.dataset.on==="1";if((v?fn(f):hn(f)).error)return g("Sign in to follow");g(v?"Unfollowed":"Following"),Cs()})})}const vy={"Premium Spotlight":"spotlight","Featured Box":"featured","Promo Box":"promo"},by=(e,t)=>vy[t.name]||(yu[e.id]?e.id:null);function yy(){const e=Va.map(t=>`
    <section class="pikk-promote-group" id="promote-${t.id}" data-promote-section="${t.id}" aria-labelledby="promote-${t.id}-h">
      <div class="pikk-promote-head"><h3 id="promote-${t.id}-h">${l(t.title)}</h3>${t.gate?`<span class="chip pikk-promote-gate">${l(t.gate)}</span>`:""}</div>
      <ul class="pikk-promote-items">${t.items.map(s=>{const i=by(t,s),a=i?cv(yu[i],lv[i]):null;return`<li data-promote-option${a?` data-slots="${i}" data-sold-out="${a.soldOut}"`:""}><span>${l(s.name)}</span><span class="pikk-promote-tiers">${ov(s).map(n=>`<small data-price>${l(n)}</small>`).join("")}${a?`<small class="pikk-promote-slots${a.soldOut?" is-sold-out":""}" data-slot-label>${l(a.label)} · TEST MODE (no bookings yet)</small>`:""}</span><button type="button" class="btn ghost" data-promote-book="${l(s.name)}"${a&&a.soldOut?' disabled aria-disabled="true"':""} aria-label="Promote ${l(s.name)} (${a&&a.soldOut?"sold out":"coming soon"})">${a&&a.soldOut?"Sold out":"Promote"}</button></li>`}).join("")}</ul>
      <a class="pikk-promote-open" href="${t.link}">Open ${l(t.title)} →</a>
    </section>`).join("");return L("Promote on PIKK",`
    <p class="pikk-promote-intro">Choose what to promote. Prices are introductory previews. <strong>Booking and checkout are Coming soon</strong> until secure payments (Stripe) are live; nothing is charged and no views are guaranteed.</p>
    <nav class="pikk-promote-jump" aria-label="Promote sections">${Va.map(t=>`<a class="chip" href="#/promote?s=${t.id}">${l(t.title)}</a>`).join("")}</nav>
    ${Vu()}
    <div class="pikk-promote-groups">${e}</div>`,{badge:"TEST MODE · Coming soon"})}function ky(e=document){e.addEventListener("click",s=>{const i=s.target.closest("[data-promote-book]");if(i){if(s.preventDefault(),i.disabled||i.closest('[data-sold-out="true"]')){g(`${i.dataset.promoteBook} · Sold out for this window`);return}g(`${i.dataset.promoteBook} · Coming soon, no payment taken`)}});const t=new URLSearchParams(location.hash.split("?")[1]||"").get("s");t&&Va.some(s=>s.id===t)&&setTimeout(()=>{var s;return(s=document.getElementById("promote-"+t))==null?void 0:s.scrollIntoView({block:"start"})},60)}function wy(e={}){const t=e.query||{},s=String(t.to||"").slice(0,120),i=cy.includes(t.kind)?t.kind:"profile";return L("Donate & gifts",`<section class="card creator-support-panel">
    <p class="kicker">Support any creator</p><h2>Gift or donate</h2>
    <p>Support a profile, picture, post, short, video or live host using demo coins. <strong>TEST MODE · no money or real creator payout.</strong></p>
    <form id="creatorSupportForm" data-content="${l(String(t.content||"").slice(0,150))}" data-kind="${l(i)}">
      <label>Recipient (username or account ID)<input name="recipient" value="${l(s)}" required maxlength="120" ${s?"readonly":""}/></label>
      <p>Supporting: ${l(i)} · <span id="creatorSupportBalance">${zs()}</span> demo coins available</p>
      <label>Gift / donation amount (coins)<input type="number" name="coins" min="1" max="100000" step="1" value="50" required/></label>
      <label>Message (optional)<textarea name="message" maxlength="180"></textarea></label>
      ${D().user?'<button type="submit" class="btn primary">Send demo gift / donation</button>':'<a class="btn primary" href="#/profile">Sign in to support</a>'}
      <a class="btn ghost" href="#/wallet">View wallet</a><a class="btn ghost" href="#/payments">View payments</a>
      <p role="status" id="creatorSupportStatus"></p>
    </form>
  </section><section class="card home-app-goal home-app-goal-full">
    <p class="kicker">PIKK Community Donations</p>
    <div id="homeAppGoalBody">${Qu(Na())}</div>
    <p class="chip" style="margin-top:10px">TEST MODE · demo coins only · no real payments</p>
  </section>`,{badge:"TEST MODE"})}function Sy(e){Xu(e);const t=e.querySelector("#creatorSupportForm");t==null||t.addEventListener("submit",s=>{s.preventDefault();const i=new FormData(t),a=Pg({recipient:i.get("recipient"),kind:t.dataset.kind,content:t.dataset.content,coins:i.get("coins"),message:i.get("message")}),n=a.ok?"Demo support recorded on this device. No real money or payout.":{signin:"Sign in first.",self:"You cannot send a gift to yourself.",insufficient:"Not enough demo coins.",invalid_amount:"Enter a valid coin amount.",invalid_target:"Enter a valid recipient."}[a.error]||"Unable to send.";e.querySelector("#creatorSupportStatus").textContent=n,e.querySelector("#creatorSupportBalance").textContent=zs(),g(n)})}const $y=Object.freeze([{id:"donate",title:"Donate",detail:"PIKK daily app goal · TEST MODE demo coins",href:"#/donate"},{id:"donate-live",title:"Creator & host goals",detail:"Live goals on streams · TEST MODE",href:"#/live"},{id:"coins",title:"Buy coins & gifts",detail:"Coin packs and gifts · Coming soon until Stripe",soon:!0},{id:"promote",title:"Promote bookings",detail:"Placements and boosts · booking Coming soon",href:"#/promote"},{id:"shop",title:"Shop orders & checkout",detail:"Merch checkout on the merchant site; in-app orders Coming soon",href:"#/shop"},{id:"subs",title:"Subscriptions & fan clubs",detail:"Creator fan clubs · TEST MODE",href:"#/fanclubs"},{id:"membership",title:"PIKK memberships",detail:"Plans preview · no billing yet",href:"#/pricing"},{id:"tips",title:"Tips",detail:"Tip creators · Coming soon until Stripe",soon:!0},{id:"wallet",title:"Wallet balance",detail:"Demo coin balance · TEST MODE",href:"#/wallet"},{id:"payouts",title:"Payouts & earnings",detail:"Creator earnings preview · payouts Coming soon",href:"#/earnings"},{id:"history",title:"Payment history",detail:"Receipts and refunds · Coming soon until Stripe",soon:!0}]);function Ey(){const e=$y.map(t=>t.href?`<a class="pikk-pay-item" href="${t.href}" data-pay="${t.id}"><span class="pikk-pay-ico" aria-hidden="true">$</span><span><strong>${l(t.title)}</strong><small>${l(t.detail)}</small></span><span aria-hidden="true">→</span></a>`:`<div class="pikk-pay-item is-soon" data-pay="${t.id}" data-coming-soon role="button" tabindex="0"><span class="pikk-pay-ico" aria-hidden="true">$</span><span><strong class="pikk-menu-title">${l(t.title)}</strong><small>${l(t.detail)}</small></span><span class="chip">Coming soon</span></div>`).join("");return L("Payments",`<p class="pikk-pay-intro">Everything money on PIKK in one place. <strong>No real payments are processed yet</strong>; secure checkout (Stripe) is Coming soon. Balances are TEST MODE demo coins.</p><div class="pikk-pay-list">${e}</div>`,{badge:"TEST MODE"})}function xy(){}const we={circle:"pikk.crew.v1",favorites:"pikk.favorites.v1",stories:"pikk.stories.v1"},sp={},ip=()=>{try{return globalThis.localStorage||null}catch{return null}};function Kn(e){const t=ip();try{return JSON.parse((t?t.getItem(e):sp[e])||"[]")}catch{return[]}}function ea(e,t){const s=JSON.stringify(t),i=ip();return i?i.setItem(e,s):sp[e]=s,t}function bs(e){const t=String(e||"").trim().replace(/^@+/,"").toLowerCase();return/^[a-z0-9_.]{2,30}$/.test(t)?t:""}const jt=e=>Kn(e).filter(t=>typeof t=="string");function ap(e,t){const s=bs(t);if(!s)return!1;const i=jt(e);return i.includes(s)||ea(e,[...i,s]),!0}function np(e,t){const s=bs(t);ea(e,jt(e).filter(i=>i!==s))}const ta={list:()=>jt(we.circle),add:e=>ap(we.circle,e),remove:e=>np(we.circle,e),has:e=>jt(we.circle).includes(bs(e))},Gt={list:()=>jt(we.favorites),add:e=>ap(we.favorites,e),remove:e=>np(we.favorites,e),has:e=>jt(we.favorites).includes(bs(e)),moveUp:e=>{const t=bs(e),s=jt(we.favorites),i=s.indexOf(t);return i>0&&([s[i-1],s[i]]=[s[i],s[i-1]],ea(we.favorites,s)),jt(we.favorites)},toggle:e=>Gt.has(e)?(Gt.remove(e),!1):Gt.add(e)},Vl=Object.freeze({everyone:"Everyone",crew:"PIKK Crew"});function Cy({text:e,audience:t="everyone",author:s="you"}){const i=String(e||"").trim().slice(0,280);if(!i)return null;const a={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),text:i,audience:t==="crew"?"crew":"everyone",author:bs(s)||"you",at:Date.now()};return ea(we.stories,[a,...Kn(we.stories)].slice(0,50)),a}const Ay=24*3600*1e3;function Ty(e=Date.now()){return Kn(we.stories).filter(t=>t&&e-t.at<Ay)}function Iy(e){ea(we.stories,Kn(we.stories).filter(t=>t.id!==e))}function Py(e,t=Gt.list(),s=i=>i.author){const i=a=>{const n=t.indexOf(bs(s(a)));return n<0?1/0:n};return[...e].map((a,n)=>[a,n]).sort((a,n)=>i(a[0])-i(n[0])||(n[0].at||0)-(a[0].at||0)||a[1]-n[1]).map(a=>a[0])}const My=e=>`${e} ${e===1?"person":"people"}`,qo='<p class="pikk-ic-test">TEST MODE · Saved only on this device until PIKK accounts are live. No one is notified.</p>',Ly=e=>e==="crew"?'<span class="pikk-ic-badge" title="Crew only">◎ Crew</span>':'<span class="pikk-ic-everyone">Everyone</span>',rp='<span class="pikk-fav-star" aria-hidden="true">★</span>',Ro=e=>`<nav class="pikk-ic-subnav" aria-label="Stories and people">${[["#/story","New Story"],["#/crew","PIKK Crew"],["#/favorites","Favorites"]].map(([t,s])=>`<a href="${t}"${t===e?' aria-current="page" class="on"':""}>${s}</a>`).join("")}</nav>`;function Ko(e){const s=(e==="circle"?ta:Gt).list();return s.length?`<ul class="pikk-ic-people">${s.map(i=>`<li>${e==="fav"?rp:'<span class="pikk-ic-dot" aria-hidden="true"></span>'}<span>@${l(i)}</span>${e==="fav"?`<button type="button" class="btn ghost" data-up="${l(i)}" aria-label="Move @${l(i)} up">↑</button>`:""}<button type="button" class="btn ghost" data-remove="${l(i)}" aria-label="Remove @${l(i)}">Remove</button></li>`).join("")}</ul>`:`<p class="muted pikk-ic-empty">${e==="circle"?"Your Crew is empty. Add people by @handle.":"No favorites yet. Add people by @handle."}</p>`}function op(e){return`<form class="pikk-ic-add" data-add-form="${e}"><label class="sr-only" for="ic-add-${e}">@handle</label><input id="ic-add-${e}" name="h" placeholder="@handle" autocomplete="off" maxlength="31" /><button class="btn primary" type="submit">${e==="circle"?"Add to Crew":"Add favorite"}</button></form>`}function _y(){return L("PIKK Crew",`${Ro("#/crew")}
    <section class="pikk-ic-hero"><span class="pikk-ic-ring-demo" aria-hidden="true"></span><div><h2>PIKK Crew</h2><p>Share stories with a private list you choose. Stories set to Crew show an electric-blue/red ring and only people on this list can view them.</p></div></section>
    <section class="card pikk-ic-panel"><h3>People in your Crew (<span data-count>${ta.list().length}</span>)</h3>${op("circle")}<div data-people="circle">${Ko("circle")}</div>${qo}</section>`,{badge:"TEST MODE"})}function Dy(){return L("Favorites",`${Ro("#/favorites")}
    <section class="pikk-ic-hero pikk-fav-hero"><span class="pikk-fav-star big" aria-hidden="true">★</span><div><h2>Favorites</h2><p>Posts and stories from people you favorite rank first in your feeds. Use ↑ to reorder; the first favorite ranks highest. Favorites show a ★ marker.</p></div></section>
    <section class="card pikk-ic-panel"><h3>Your favorites (<span data-count>${Gt.list().length}</span>)</h3>${op("fav")}<div data-people="fav">${Ko("fav")}</div>${qo}</section>`,{badge:"TEST MODE"})}function Dr(){const e=Py(Ty());return e.length?`<ul class="pikk-story-list">${e.map(t=>`<li class="pikk-story-item${t.audience==="crew"?" is-circle":""}"><span class="pikk-story-ring${t.audience==="crew"?" circle":""}" aria-hidden="true">${l(t.author.slice(0,1).toUpperCase())}</span><div><p>${l(t.text)}</p><small>${Gt.has(t.author)?rp+" ":""}@${l(t.author)} · ${Ly(t.audience)}</small></div><button type="button" class="btn ghost" data-del-story="${l(t.id)}" aria-label="Delete story">Delete</button></li>`).join("")}</ul>`:'<p class="muted pikk-ic-empty">No stories in the last 24 hours on this device.</p>'}function Oy(){return L("New Story",`${Ro("#/story")}
    <form class="card pikk-story-form" data-story-form>
      <label for="story-text"><strong>Your story</strong></label>
      <textarea id="story-text" name="text" maxlength="280" rows="3" placeholder="What's happening?"></textarea>
      <fieldset class="pikk-audience"><legend>Who can see this?</legend>
        <label><input type="radio" name="audience" value="everyone" checked /> <span>${Vl.everyone}</span></label>
        <label><input type="radio" name="audience" value="crew" /> <span class="pikk-ic-badge">◎ ${Vl.crew}</span> <small data-circle-count>(${My(ta.list().length)})</small></label>
      </fieldset>
      <p class="muted pikk-aud-hint"><a href="#/crew">Edit Crew list</a></p>
      <button class="btn primary" type="submit">Share story</button>
      ${qo}
    </form>
    <section class="card pikk-ic-panel"><h3>Your recent stories</h3><div data-stories>${Dr()}</div></section>`,{badge:"TEST MODE"})}function lp(e,t){var a;const s=t==="circle"?ta:Gt,i=()=>{e.querySelector(`[data-people="${t}"]`).innerHTML=Ko(t);const n=e.querySelector("[data-count]");n&&(n.textContent=s.list().length)};(a=e.querySelector(`[data-add-form="${t}"]`))==null||a.addEventListener("submit",n=>{n.preventDefault();const o=n.target.h;s.add(o.value)?(o.value="",i(),g(t==="circle"?"Added to Crew":"Added to Favorites")):g("Enter a valid @handle (2–30 letters, numbers, _ or .)")}),e.addEventListener("click",n=>{const o=n.target.closest("[data-up]");if(o&&s.moveUp){s.moveUp(o.dataset.up),i();return}const r=n.target.closest("[data-remove]");r&&(s.remove(r.dataset.remove),i())})}const qy=(e=document)=>lp(e,"circle"),Ry=(e=document)=>lp(e,"fav");function Ky(e=document){const t=e.querySelector("[data-story-form]");t&&(t.addEventListener("submit",s=>{var a;s.preventDefault();const i=(a=t.querySelector("input[name=audience]:checked"))==null?void 0:a.value;if(i==="crew"&&!ta.list().length){g("Add people to your Crew first");return}if(!Cy({text:t.text.value,audience:i})){g("Write something first");return}t.text.value="",e.querySelector("[data-stories]").innerHTML=Dr(),g(i==="crew"?"Shared to Crew · TEST MODE":"Shared to Everyone · TEST MODE")}),e.addEventListener("click",s=>{const i=s.target.closest("[data-del-story]");i&&(Iy(i.dataset.delStory),e.querySelector("[data-stories]").innerHTML=Dr())}))}function Nn(){return ge()}async function cp(){if(!ge())return{apiConfigured:!1,mediaStorage:!1,reachable:!1,healthOk:!1};try{const e=Ss(),t=await fetch(e+"/health",{credentials:"include"});if(!t.ok)return{apiConfigured:!0,mediaStorage:!1,reachable:!1,healthOk:!1};const s=await t.json().catch(()=>null);return s?{apiConfigured:!0,mediaStorage:!!(s.capabilities&&s.capabilities.media_storage),healthOk:!!s.ok,reachable:!0}:{apiConfigured:!0,mediaStorage:!1,reachable:!1,healthOk:!1}}catch{return{apiConfigured:!0,mediaStorage:!1,reachable:!1,healthOk:!1}}}async function ft(e,{method:t="GET",body:s,headers:i}={}){var d,u,m;const a=Ss();if(!a){const p=new Error("PIKK API is not configured");throw p.code="api_not_configured",p}const n=s instanceof Uint8Array||s instanceof ArrayBuffer||s instanceof Blob,o=await fetch(a+e,{method:t,credentials:"include",headers:s===void 0?i:n?{...i||{}}:{"Content-Type":"application/json",...i||{}},body:s===void 0?void 0:n||typeof s=="string"?s:JSON.stringify(s)}),r=o.headers.get("Content-Type")||"";let c=null;if(r.includes("application/json"))try{c=await o.json()}catch{}if(!o.ok){const p=new Error(((d=c==null?void 0:c.error)==null?void 0:d.message)||`Request failed (${o.status})`);throw p.code=((u=c==null?void 0:c.error)==null?void 0:u.code)||"request_failed",p.status=o.status,p.details=((m=c==null?void 0:c.error)==null?void 0:m.details)||null,p}return c===null?{ok:!0,status:o.status}:c}async function Hl(e,t,s="application/octet-stream"){var r,c;const i=Ss();if(!i){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const a=t instanceof Blob?t:new Blob([t instanceof Uint8Array?t:new Uint8Array(t)],{type:s}),n=await fetch(`${i}${e}`,{method:"PUT",credentials:"include",headers:{"Content-Type":s},body:a});let o=null;try{o=await n.json()}catch{}if(!n.ok){const d=new Error(((r=o==null?void 0:o.error)==null?void 0:r.message)||`Upload failed (${n.status})`);throw d.code=((c=o==null?void 0:o.error)==null?void 0:c.code)||"request_failed",d.status=n.status,d}return o}const us=Object.freeze({photo:{maxBytes:20*1024*1024,contentTypes:["image/jpeg","image/png","image/gif","image/webp"],accept:"image/jpeg,image/png,image/gif,image/webp"},video:{maxBytes:500*1024*1024,contentTypes:["video/mp4","video/webm","video/quicktime"],accept:"video/mp4,video/webm,video/quicktime"},audio:{maxBytes:50*1024*1024,contentTypes:["audio/mpeg","audio/wav","audio/x-wav","audio/ogg","audio/flac","audio/mp4","audio/x-m4a"],accept:"audio/mpeg,audio/wav,audio/ogg,audio/flac,audio/mp4,audio/x-m4a"},multipartMinBytes:5*1024*1024,multipartPartBytes:8*1024*1024});function dp(e){const t=String((e==null?void 0:e.type)||"").toLowerCase();for(const[s,i]of Object.entries(us))if(!(s==="multipartMinBytes"||s==="multipartPartBytes")&&i.contentTypes&&i.contentTypes.includes(t))return s;return null}const xe={listMine:(e=50,{cursor:t}={})=>{const s=new URLSearchParams;return s.set("limit",String(e)),t&&s.set("cursor",t),ft(`/media?${s}`)},createUpload:e=>ft("/media/uploads",{method:"POST",body:e}),putBytes:(e,t)=>Hl(`/media/uploads/${encodeURIComponent(e)}`,t),putPart:(e,t,s)=>Hl(`/media/uploads/${encodeURIComponent(e)}/parts/${t}`,s),completeParts:e=>ft(`/media/uploads/${encodeURIComponent(e)}/parts/complete`,{method:"POST"}),complete:e=>ft(`/media/${encodeURIComponent(e)}/complete`,{method:"POST"}),cancel:e=>ft(`/media/uploads/${encodeURIComponent(e)}`,{method:"DELETE"}),delete:e=>ft(`/media/${encodeURIComponent(e)}`,{method:"DELETE"}),get:e=>ft(`/media/${encodeURIComponent(e)}`),accessUrl:(e,{download:t=!1}={})=>ft(`/media/${encodeURIComponent(e)}/access-url${t?"?download=1":""}`,{method:"POST"}),usage:()=>ft("/vault/usage")};async function Ny(e,{access:t="private",onProgress:s,signal:i}={}){const a=dp(e);if(!a){const u=new Error("Unsupported file type");throw u.code="unsupported_type",u}const n=us[a];if(e.size>n.maxBytes){const u=new Error(`File exceeds ${a} size limit`);throw u.code="payload_too_large",u}const o=e.size>=us.multipartMinBytes;s==null||s({phase:"create"});const c=(await xe.createUpload({type:a,content_type:e.type,filename:e.name||"file",size:e.size,access:t,multipart:o})).upload;if(i!=null&&i.aborted){try{await xe.cancel(c.id)}catch{}const u=new Error("Upload cancelled");throw u.code="cancelled",u}if(o){const u=c.part_size||us.multipartPartBytes,m=c.part_count||Math.ceil(e.size/u);for(let p=1;p<=m;p++){if(i!=null&&i.aborted){try{await xe.cancel(c.id)}catch{}const b=new Error("Upload cancelled");throw b.code="cancelled",b}const f=(p-1)*u,v=Math.min(e.size,f+u);await xe.putPart(c.id,p,e.slice(f,v)),s==null||s({phase:"upload",part:p,partCount:m})}s==null||s({phase:"assemble"}),await xe.completeParts(c.id)}else s==null||s({phase:"upload"}),await xe.putBytes(c.id,e);if(i!=null&&i.aborted){try{await xe.cancel(c.id)}catch{}const u=new Error("Upload cancelled");throw u.code="cancelled",u}s==null||s({phase:"finalize"});const d=await xe.complete(c.id);return s==null||s({phase:"processing",media:d.media}),d}async function By(e,{timeoutMs:t=6e4,intervalMs:s=400,signal:i}={}){var o;const a=Date.now();for(;Date.now()-a<t;){if(i!=null&&i.aborted){const d=new Error("Cancelled");throw d.code="cancelled",d}const r=await xe.get(e),c=(o=r==null?void 0:r.media)==null?void 0:o.state;if(c==="ready"||c==="failed"||c==="rejected"||c==="deleted")return r.media;await new Promise(d=>setTimeout(d,s))}const n=new Error("Processing timed out");throw n.code="processing_timeout",n}const jy=[us.photo.accept,us.video.accept,us.audio.accept].join(",");let Lt=0,Oe=null,_t=null;function ua(){var s,i;const e=qe();if(e)return e;const t=(s=D())==null?void 0:s.session;return(t==null?void 0:t.liveFromAuthMe)===!0&&((i=t==null?void 0:t.user)!=null&&i.id)?String(t.user.id):null}function Fy(){const{user:e,session:t}=D(),s=_g({demoUser:e&&!(t!=null&&t.liveFromAuthMe)?e:null,session:t});return Dg(s)}function Uy(e){const t=Number(e)||0;return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/(1024*1024)).toFixed(1)} MB`}function up(e){const t=String(e||"");return/size (did not match|mismatch)/i.test(t)?"Stored size did not match":/type did not match|content does not match/i.test(t)?"File type did not match":/incomplete|object missing/i.test(t)?"Upload incomplete":"Processing failed"}function Gy(e){return!e||!e.phase?"":e.phase==="create"?"Creating upload…":e.phase==="upload"&&e.part&&e.partCount?`Uploading part ${e.part} of ${e.partCount}…`:e.phase==="upload"?"Uploading…":e.phase==="assemble"?"Assembling parts…":e.phase==="finalize"?"Finalizing…":e.phase==="processing"?"Processing (probe only; no thumbnail)…":`${e.phase}…`}function Vy(e){return e!=null&&e.length?`<div class="support-history">${e.map(t=>{const s=t.state==="pending_upload"||t.state==="uploaded",i=t.state==="ready",a=t.state==="processing",n=t.state==="failed"?up(t.error):"";return`<article class="card" style="margin:0 0 8px" data-vault-media-id="${l(t.id)}">
      <div class="row wrap" style="gap:8px;align-items:center">
        <strong>${l(t.filename||t.id)}</strong>
        <span class="chip">${l(t.state)}</span>
        <span class="chip">${l(t.type||"")}</span>
      </div>
      <p class="muted" style="margin:5px 0;font-size:12px">${Uy(t.size)} · ${l(t.access||"private")}
        ${n?` · ${l(n)}`:""}
        ${i?"":a?" · processing (no thumbnail yet)":""}
      </p>
      <div class="row wrap" style="gap:8px">
        ${i?`<button type="button" class="btn ghost vault-media-open" data-id="${l(t.id)}">Open (signed link)</button>`:""}
        ${i?`<button type="button" class="btn ghost vault-media-delete" data-id="${l(t.id)}">Delete</button>`:""}
        ${s?`<button type="button" class="btn ghost vault-media-cancel" data-id="${l(t.id)}">Cancel upload</button>`:""}
      </div>
    </article>`}).join("")}</div>`:'<p class="muted">No Vault media yet.</p>'}function Hy(){return`
    <div class="card" id="vaultMediaPanel" style="margin-top:16px">
      <h3 style="margin:0 0 6px">My Vault media</h3>
      <p class="muted" style="font-size:12px;margin:0 0 10px" id="vaultMediaReadyStatus">
        ${Nn()?"Checking media storage readiness…":"API not configured · Vault media uploads unavailable."}
      </p>
      <p class="muted" style="font-size:11px;margin:0 0 10px">
        Private by default. Thumbnails and video/audio transcoding are <strong>not</strong> available yet
        (probe/checksum only). Signed links are short-lived and are not saved on this device.
      </p>
      <form id="vaultMediaUploadForm" hidden>
        <label class="muted" style="display:block;font-size:12px;margin-bottom:6px" for="vaultMediaFile">
          Photo, video, or audio (server size limits apply)
        </label>
        <input type="file" id="vaultMediaFile" accept="${jy}" style="margin-bottom:8px" />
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
    </div>`}function it(e,t,s=!0){e&&(e.hidden=!s,e.textContent=t||"")}function zy(e,t){if(!t||e==null||e==="")return null;try{const s=new URL(String(e),t),i=new URL(t).origin;return s.origin!==i||!s.pathname.startsWith("/media/")?null:s.href}catch{return null}}function Wy(e){const t=e&&e.querySelector?e.querySelector("#vaultMediaPanel"):null;if(!t)return;const s=++Lt,i=ua();if(Oe){try{Oe.abort()}catch{}const x=_t;Oe=null,_t=null,x&&xe.cancel(x).catch(()=>{})}const a=t.querySelector("#vaultMediaReadyStatus"),n=t.querySelector("#vaultMediaUploadForm"),o=t.querySelector("#vaultMediaFormBlocked"),r=t.querySelector("#vaultMediaList"),c=t.querySelector("#vaultMediaProgress"),d=t.querySelector("#vaultMediaCancelInFlight"),u=t.querySelector("#vaultMediaFile"),m=()=>s===Lt&&!!t.isConnected,p=()=>{const x=ua();return i!=null&&x!=null&&String(i)===String(x)},f=x=>{m()&&(n&&(n.hidden=!0),o&&(o.textContent=x))},v=()=>{!m()||!p()||(n&&(n.hidden=!1),o&&(o.textContent=""))};if(!Nn()){a&&(a.textContent="API not configured · Vault media uploads unavailable."),f("Configure the Worker API base to use Vault media. No local upload fallback.");return}if(!Fy()||!i){a&&(a.textContent="Sign in with a verified account to upload or list Vault media."),f("Authenticated verified session required. Demo/local membership unlock is separate and does not grant uploads.");return}const b=t.querySelector("#vaultMediaLoadMore");let y=[],k=null,S=!1,E=0;function w(){r&&(r.innerHTML=Vy(y),b&&(b.hidden=!k,b.disabled=!1,b.textContent="Load more"))}function A(x){const O=new Set,B=[];for(const j of x||[])!(j!=null&&j.id)||O.has(j.id)||(O.add(j.id),B.push(j));return B}async function M({append:x=!1,cursor:O=null}={}){if(!r)return;const B=s,j=i;let R;x?R=E:(E+=1,R=E,S=!1);try{const P=await xe.listMine(50,{cursor:O||void 0});if(B!==Lt||!r.isConnected||String(j)!==String(ua()||"")||R!==E)return;const N=P.media||[];x?y=A(y.concat(N)):y=A(N),k=P.next_cursor||null,w()}catch(P){if(B!==Lt||!r.isConnected||String(j)!==String(ua()||"")||R!==E)return;x?g((P==null?void 0:P.message)||"Could not load more"):((P==null?void 0:P.status)===401||(P==null?void 0:P.code)==="unauthenticated"?r.innerHTML='<p class="muted">Sign in from <a href="#/profile">Profile</a> to see your Vault media.</p>':(P==null?void 0:P.status)===403||(P==null?void 0:P.code)==="email_unverified"?r.innerHTML='<p class="muted">Verify your email before using Vault media.</p>':r.innerHTML=`<p class="muted">Could not load media: ${l((P==null?void 0:P.message)||"error")}</p>`,b&&(b.hidden=!0))}}b==null||b.addEventListener("click",async()=>{if(!m()||!p()||!k||S)return;S=!0,b&&(b.disabled=!0,b.textContent="Loading…");const x=k,O=E;try{await M({append:!0,cursor:x})}finally{O===E&&(S=!1)}}),cp().then(async x=>{if(!(!m()||!p()||!(a!=null&&a.isConnected))){if(!x.reachable){a.textContent="Could not reach API /health · uploads disabled.",f("Could not reach API. No local fallback.");return}if(!x.mediaStorage){a.textContent="Media storage not ready (R2 unbound or Worker reports media_storage:false). Uploads disabled — nothing was saved locally.",f("Vault storage unavailable. Mutations are disabled until /health capabilities.media_storage is true.");return}a.textContent="Media storage ready · private uploads use your signed-in session. Thumbnails/transcoding unsupported.",v(),await M()}}).catch(()=>{!m()||!(a!=null&&a.isConnected)||(a.textContent="Could not reach API /health · uploads disabled.",f("Could not reach API. No local fallback."))});let T=null;const $=()=>{if(s===Lt&&Oe){try{Oe.abort()}catch{}const x=_t;Oe=null,_t=null,x&&xe.cancel(x).catch(()=>{})}},_=()=>{T&&clearInterval(T),T=setInterval(()=>{if(s!==Lt){clearInterval(T),T=null;return}t.isConnected||(clearInterval(T),T=null,$())},500)};d==null||d.addEventListener("click",()=>{Oe&&s===Lt&&Oe.abort()}),n==null||n.addEventListener("submit",async x=>{var R,P;if(x.preventDefault(),!m()||!p())return;const O=(R=u==null?void 0:u.files)==null?void 0:R[0];if(!O)return g("Choose a photo, video, or audio file");if(!dp(O))return g("Unsupported file type for Vault");if(Oe)try{Oe.abort()}catch{}Oe=new AbortController,_t=null;const B=Oe.signal;_(),d&&(d.hidden=!1);const j=t.querySelector("#vaultMediaSubmit");j&&(j.disabled=!0),it(c,"Creating upload…");try{const N=await Ny(O,{access:"private",signal:B,onProgress:F=>{var V;m()&&((V=F==null?void 0:F.media)!=null&&V.id&&(_t=F.media.id),it(c,Gy(F)))}});if(!m()||!p())return;const G=(P=N==null?void 0:N.media)==null?void 0:P.id;if(_t=G||null,it(c,"Waiting for ready…"),G)try{const F=await By(G,{signal:B,timeoutMs:9e4});if(!m()||!p())return;if(F.state==="ready")it(c,`Ready: ${F.filename||G}`),g("Vault upload ready");else{const V=F.state==="failed"?up(F.error):"";it(c,`Finished with state ${F.state}${V?": "+V:""}`),g(`Upload ended: ${F.state}`)}}catch(F){if(!m())return;if((F==null?void 0:F.code)==="processing_timeout")it(c,"Uploaded; processing still running — refresh list shortly.");else throw F}u&&(u.value=""),m()&&p()&&await M()}catch(N){if(!m())return;if((N==null?void 0:N.code)==="cancelled")it(c,"Upload cancelled."),g("Upload cancelled");else{const F={unauthenticated:"Sign in to upload.",email_unverified:"Verify your email before uploading.",vault_storage_not_configured:"Media storage not configured. Nothing was uploaded.",media_storage_not_configured:"Media storage not configured. Nothing was uploaded.",payload_too_large:"File exceeds the server size limit.",unsupported_type:"Unsupported file type.",quota_exceeded:"Vault quota exceeded."}[N==null?void 0:N.code]||"Upload failed";it(c,F),g(F)}m()&&p()&&await M().catch(()=>{})}finally{s===Lt&&(Oe=null,_t=null,T&&(clearInterval(T),T=null)),m()&&(d&&(d.hidden=!0),j&&(j.disabled=!1))}}),r==null||r.addEventListener("click",async x=>{var R,P,N,G,F,V,W,Y;if(!m()||!p())return;const O=(P=(R=x.target).closest)==null?void 0:P.call(R,".vault-media-open"),B=(G=(N=x.target).closest)==null?void 0:G.call(N,".vault-media-cancel"),j=(V=(F=x.target).closest)==null?void 0:V.call(F,".vault-media-delete");if(O){const J=O.getAttribute("data-id");if(!J)return;O.disabled=!0;try{const X=await xe.accessUrl(J);if(!m()||!p())return;const ae=zy(X==null?void 0:X.url,Ss());if(!ae){g("Could not open media");return}const Ne=document.createElement("a");Ne.href=ae,Ne.target="_blank",Ne.rel="noopener",Ne.click()}catch{m()&&g("Could not open media")}finally{m()&&(O.disabled=!1)}return}if(B){const J=B.getAttribute("data-id");if(!J)return;B.disabled=!0;try{const X=await xe.cancel(J);if(!m()||!p())return;(W=X==null?void 0:X.media)!=null&&W.cleanup_pending?(g("Cancelled · storage cleanup pending"),it(c,"Cancelled · storage cleanup pending")):g("Upload cancelled"),await M()}catch(X){m()&&g((X==null?void 0:X.message)||"Cancel failed")}finally{m()&&(B.disabled=!1)}return}if(j){const J=j.getAttribute("data-id");if(!J||!(typeof window.confirm=="function"?window.confirm("Remove this ready media from your Vault library? Signed links will stop working. Storage cleanup may finish in the background if needed."):!1))return;j.disabled=!0;try{const ae=await xe.delete(J);if(!m()||!p())return;(Y=ae==null?void 0:ae.media)!=null&&Y.cleanup_pending?(g("Removed from library · storage cleanup pending"),it(c,"Removed from library · storage cleanup pending (bytes may still be queued)")):g("Media deleted"),await M()}catch(ae){m()&&g((ae==null?void 0:ae.message)||"Delete failed")}finally{m()&&(j.disabled=!1)}}})}const Yy="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function La(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||Yy).replace(/\/$/,"")}function Jy(){return!!La()}async function ar(e){var s,i,a;let t=null;try{t=await e.json()}catch{}if(!e.ok){const n=new Error(((s=t==null?void 0:t.error)==null?void 0:s.message)||`Request failed (${e.status})`);throw n.status=e.status,n.code=((i=t==null?void 0:t.error)==null?void 0:i.code)||"request_failed",n.details=((a=t==null?void 0:t.error)==null?void 0:a.details)||null,n}return t}const nr={deleteDraft:async e=>{const t=La();if(!t){const i=new Error("PIKK API is not configured");throw i.code="api_not_configured",i}const s=await fetch(t+"/media/music/"+encodeURIComponent(e),{method:"DELETE",credentials:"include"});return ar(s)},list:async()=>{const e=await fetch(La()+"/media/music",{credentials:"include"});return ar(e)},upload:async({audio:e,title:t,artistName:s,albumTitle:i="",genre:a="",rightsCertified:n=!1,explicitContent:o=!1})=>{const r=La();if(!r){const u=new Error("PIKK API is not configured");throw u.code="api_not_configured",u}const c=new FormData;c.set("audio",e),c.set("title",t),c.set("artist_name",s),i&&c.set("album_title",i),a&&c.set("genre",a),c.set("rights_certified",n?"true":"false"),c.set("explicit_content",o?"true":"false");const d=await fetch(r+"/media/music",{method:"POST",credentials:"include",body:c});return ar(d)}},Qy="pikk_music_cleanup_pending:",Xy="pikk_music_cleanup_pending",No=/^[\w-]{1,80}$/;function pp(e){const t=e!=null?String(e):"";return!t||!No.test(t)?null:Qy+t}function mp(e){if(!Array.isArray(e))return[];const t=[],s=new Set;for(const i of e)typeof i!="string"||!No.test(i)||s.has(i)||(s.add(i),t.push(i));return t}function ii(e){const t=pp(e);if(!t)return[];try{return mp(JSON.parse(sessionStorage.getItem(t)||"[]"))}catch{return[]}}function pa(e,t){const s=pp(e);if(s)try{sessionStorage.setItem(s,JSON.stringify(mp(t)))}catch{}}function Zy(){try{sessionStorage.removeItem(Xy)}catch{}}let ai=0,zl=null;function Wl(e){H(e)}const Or={apple:"Apple Music",spotify:"Spotify",youtubeMusic:"YouTube Music",youtube:"YouTube",tidal:"Tidal",amazon:"Amazon Music"};function hp(e){if(!e||typeof e!="object")return{};const t={};for(const s of Object.keys(Or)){const i=String(e[s]||"").trim();(i.startsWith("http://")||i.startsWith("https://"))&&(t[s]=i)}return t}function ek(e){const t=hp(e),s=Object.keys(Or).filter(i=>t[i]);return s.length?s.map(i=>`<a class="btn stream-plat stream-plat-${l(i)}" href="${l(t[i])}" target="_blank" rel="noopener">${l(Or[i])}</a>`).join(""):'<span class="muted" style="font-size:12px">No platform links yet</span>'}function tk(e){try{const t=new URL(e);return t.protocol!=="https:"||t.hostname!=="music.apple.com"||!/^\/[a-z]{2}(?:-[a-z]{2})?\/(?:song|album)\//i.test(t.pathname)?"":"https://embed.music.apple.com"+t.pathname+t.search}catch{return""}}function rr(e){var o;const t=e.cover?`<img class="stream-cover" src="${l(e.cover)}" alt="${l(e.title)}" loading="lazy" referrerpolicy="no-referrer" />`:'<div class="stream-cover stream-cover-empty" aria-hidden="true">♪</div>',s=e.albumNote?`<div class="muted" style="font-size:11px">${l(e.albumNote)}</div>`:"",i=e.year?` · ${l(String(e.year))}`:"",a=tk((o=e.links)==null?void 0:o.apple),n=a?`<details class="apple-music-embed"><summary>Play in PIKK · Apple Music</summary><iframe title="Apple Music player for ${l(e.title)}" src="${l(a)}" loading="lazy" allow="autoplay *; encrypted-media *; fullscreen *" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation" style="width:100%;height:175px;border:0;border-radius:12px"></iframe><small class="muted">Apple controls playback availability. Full listening may require Apple Music.</small></details>`:"";return`
    <article class="stream-release">
      ${t}
      <div class="stream-meta">
        <span class="chip">${l(e.type||"release")}</span>
        <strong>${l(e.title)}</strong>
        <div class="muted" style="font-size:12px">${l(e.artist||"DatBoiSkeet")}${i}</div>
        ${s}
        ${n}
        <div class="stream-plats">${ek(e.links)}</div>
      </div>
    </article>`}function Yl(e){return e==="inner"?"Inner Circle":e==="backstage"?"Backstage":e==="skeet+"?"PIKK+":"None"}const sk={skeet:"PIKK+","skeet+":"PIKK+",backstage:"Backstage",inner:"Inner Circle"},Jl=e=>sk[e]||e;function ik(e){return ym.map(t=>{const s=t.tier==="backstage"||t.tier==="inner";return e&&vr(s?"backstage":"skeet")?`
      <article class="vault-card unlocked" data-id="${l(t.id)}">
        <img src="${l(t.cover)}" alt="${l(t.title)}" />
        <div class="vault-meta">
          <span class="chip" style="border-color:var(--line);color:var(--tx)">Unlocked</span>
          <strong>${l(t.title)}</strong>
          <div class="muted" style="font-size:12px">${l(t.artist)} · ${l(t.status)}</div>
          <div class="muted" style="font-size:11px">Requires ${l(Jl(t.tier))} · no audio yet</div>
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
          <div class="muted" style="font-size:11px">Join ${l(Jl(t.tier))} to unlock</div>
        </div>
      </article>`}).join("")}function Ql(e={}){var E;const t=["songs","albums","beats","playlists","upload"].includes((E=e.query)==null?void 0:E.view)?e.query.view:"",{user:s}=D(),i=Wt(),a=vr("skeet"),n=new Set((s==null?void 0:s.purchasedTracks)||[]),o=Ls.map(w=>`
    <div class="cover-card" style="flex:0 0 160px">
      <span class="badge-cs">${l(w.status)}</span>
      <img src="${l(w.cover)}" alt="${l(w.title)}" style="width:160px;height:160px" />
      <div class="t">${l(w.title)}</div>
      <div class="muted" style="font-size:11px">${l(w.artist)}</div>
    </div>`).join(""),r=Jr.map(w=>{const A=w.id==="skeet"?"skeet+":w.id==="inner"?"inner":w.id,M=i===A;return`
    <div class="card" style="margin:0">
      <h3>${l(w.name)}</h3>
      <div class="price" style="font-size:22px;font-weight:900">$${w.price}<span class="muted" style="font-size:13px">/mo</span></div>
      <p class="muted">${l(w.blurb)}</p>
      ${s?M?`<button type="button" class="btn ghost block mem-toggle" data-tier="${l(w.id)}" data-on="1">Active · tap to cancel (demo)</button>`:`<button type="button" class="btn primary block mem-toggle" data-tier="${l(w.id)}" data-on="0">Join · TEST MODE</button>`:'<a class="btn primary block" href="#/profile">Sign in to join</a>'}
    </div>`}).join(""),c=rl.filter(w=>n.has(w.id)),d=rl.map(w=>{const A=n.has(w.id);return`
      <div class="card" style="margin:0;display:flex;gap:12px;align-items:center">
        <img src="${l(w.cover)}" alt="" style="width:72px;height:72px;border-radius:10px;object-fit:cover;flex:0 0 72px" />
        <div class="spacer">
          <strong>${l(w.title)}</strong>
          <div class="muted" style="font-size:12px">${l(w.artist)} · ${l(w.status)}</div>
          <div style="font-weight:800;margin-top:4px">$${w.price.toFixed(2)}</div>
        </div>
        ${s?A?'<span class="chip">In My Music</span>':`<button type="button" class="btn primary buy-track" data-id="${l(w.id)}">Buy · demo</button>`:'<a class="btn" href="#/profile">Sign in</a>'}
      </div>`}).join(""),u=cs({publishedOnly:!0,types:["song","album"]}),m=u.map(w=>{const A=hp(w.streamingLinks||{});return Object.keys(A).length?{id:w.id,title:w.title,artist:w.artist,type:w.type||"song",cover:w.coverRef&&!String(w.coverRef).startsWith("idb:")?w.coverRef:"",links:A,fromAdmin:!0}:null}).filter(Boolean),p=[...kt,...m];let f="";if(t==="songs"||t==="albums"){const w=t==="albums",A=p.filter(M=>w?M.type==="album":M.type==="single"||M.type==="song");f=`<div class="card" id="music-focused-view">
      <h2>${w?"Albums":"Songs"}</h2>
      <p class="muted">Verified releases and available official listening links.</p>
      <div class="stream-grid">${A.map(rr).join("")||'<p class="muted">No releases listed in this category yet.</p>'}</div>
      <a class="btn ghost" href="#/music">Music overview</a>
    </div>`}else t==="playlists"?f=`<div class="card" id="music-focused-view">
      <h2>Playlists</h2>
      <p class="muted">Official YouTube playlists open on YouTube. No rehosted audio.</p>
      <div class="row wrap" style="gap:8px">
        ${fr.map(w=>`<a class="btn ghost" href="${l(w.youtube)}" target="_blank" rel="noopener">${l(w.title)}</a>`).join("")}
      </div>
      <a class="btn ghost" href="#/music">Music overview</a>
    </div>`:(t==="beats"||t==="upload")&&(t==="upload"?Jy()?f=`<section class="card" id="music-focused-view">
        <h2>Upload Music</h2>
        ${ki()}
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
        ${ki()}
        <p class="muted">The creator upload backend is being connected. This screen will not save audio locally or pretend a file was uploaded.</p>
        <a class="btn" href="#/profile">Account / creator profile</a>
        <a class="btn ghost" href="#/music">Music overview</a>
      </div>`:f=`<div class="card" id="music-focused-view">
        <h2>Beats</h2>
        ${ki()}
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
      </div>`:"",b=kt.find(w=>w.cover)||null,y=kt.filter(w=>w.cover).slice(0,5),S=`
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
    ${Dn("music")}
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
        <a class="btn" href="${l($e.youtube)}" target="_blank" rel="noopener">Official channel</a>
        <a class="btn ghost" href="${l($e.youtubeHandle)}" target="_blank" rel="noopener">@DatBoiSkeet1</a>
        ${fr.map(w=>`<a class="btn ghost" href="${l(w.youtube)}" target="_blank" rel="noopener">${l(w.title)}</a>`).join("")}
      </div>
      <div class="yt-mix-grid">
        ${Yr.map(w=>`
          <article class="yt-mix-card">
            <div class="hero-video" style="margin:0 0 10px">
              <iframe src="${l(St(w.embed))}" title="${l(w.title)}" allowfullscreen loading="lazy"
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
        <a class="btn stream-plat stream-plat-apple" href="${l($e.apple)}" target="_blank" rel="noopener">Apple Music · Listen</a>
        <a class="btn ghost stream-plat stream-plat-spotify" href="${l($e.spotify)}" target="_blank" rel="noopener">Spotify · Alternative</a>
        <a class="btn stream-plat stream-plat-youtubeMusic" href="${l($e.youtubeMusic)}" target="_blank" rel="noopener">YouTube Music</a>
        <a class="btn stream-plat stream-plat-youtube" href="${l($e.youtube)}" target="_blank" rel="noopener">YouTube</a>
      </div>
      <div class="stream-grid">
        ${kt.map(rr).join("")}
        ${m.map(rr).join("")}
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
      <h2>Vault ${a?'<span class="chip" style="border-color:var(--line);color:var(--tx)">Unlocked · '+l(Yl(i))+"</span>":'<span class="chip">Locked</span>'}</h2>
      <p class="muted" style="font-size:12px;margin:6px 0 0" id="vaultApiStatus">Demo membership cards below are separate from real Vault media.${Nn()?" Checking storage readiness…":" API not configured."}</p>
      <p class="muted">Exclusive unreleased tracks &amp; previews for members. Nested under Music — not a bottom-nav tab.</p>

      <div class="vault-grid" style="margin:12px 0">
        ${ik(a)}
      </div>

      ${a?`<div class="vault-lock" style="border-style:solid;border-color:#2a4a3a;color:var(--tx)">
              ✅ Membership active: <strong>${l(Yl(i))}</strong>. Exclusive cards above are unlocked.
              Cancel anytime with the tier button below (demo). Purchased My Music items are kept.
            </div>`:`<div class="vault-lock">
              🔒 Vault locked. Sign in, then tap <strong>Join · TEST MODE</strong> on PIKK+ or Backstage below.
              Locked cards show title/cover only — no exclusive content until you join.
            </div>`}

      ${Hy()}

      <h3 style="margin:16px 0 8px">Membership (TEST MODE)</h3>
      <div class="grid-2">${r}</div>
    </div>

  `;return L("Music & Vault",S,{lead:"Singles, albums, Coming Soon, and member Vault."})}function ak(e=[]){return e.length?`<div class="support-history">${e.map(t=>`<article class="card" style="margin:0 0 8px"><div class="row wrap"><strong>${l(t.title)}</strong><span class="chip">${l(t.status)}</span></div><p class="muted" style="margin:5px 0">${l(t.artist_name)}${t.album_title?" · "+l(t.album_title):""}</p><small class="muted">${l(t.original_name)} · ${Math.max(1,Math.round((Number(t.size_bytes)||0)/1024/1024*10)/10)} MB${t.explicit_content?" · Explicit":""}</small><div style="margin-top:8px"><button type="button" class="btn ghost music-draft-delete" data-id="${l(t.id)}">Delete draft</button></div></article>`).join("")}</div>`:'<p class="muted">No backend music drafts yet.</p>'}function Xl(e){On(e);const t=document.getElementById("vaultApiStatus");t&&Nn()&&cp().then(m=>{t.isConnected&&(m.reachable?m.mediaStorage?t.textContent="Worker reports media storage ready · use My Vault media panel for private uploads (no thumbnails/transcoding yet).":t.textContent="API base set · media storage not ready (R2 unbound / media_storage:false) · My Vault media mutations disabled.":t.textContent="API base set · could not reach /health · My Vault media mutations disabled.")}).catch(()=>{t.isConnected&&(t.textContent="API base set · could not reach /health · My Vault media mutations disabled.")}),Wy(e);const s=e.querySelector("#pikkMusicUploadForm"),i=e.querySelector("#pikkMusicUploadList"),a=e.querySelector("#musicUploadStatus");Zy();let n=0;const o=qe()||null;ai+=1;const r=ai;String(o||"")!==String(zl||"")&&(zl=o,i&&(i.innerHTML=""));const c=()=>r===ai&&String(qe()||"")===String(o||""),d=async()=>{if(!i)return;const m=++n,p=qe()||null;if(!p){if(!c()||m!==n)return;i.innerHTML='<p class="muted">Sign in from <a href="#/profile">Profile</a> to view your music drafts.</p>';return}try{const f=await nr.list();if(!c()||m!==n||String(qe()||"")!==String(p))return;const v=Array.isArray(f==null?void 0:f.uploads)?f.uploads:[];i.innerHTML=ak(v);const b=ii(p).filter(y=>!v.some(k=>k&&k.id===y));for(const y of b)i.insertAdjacentHTML("beforeend",`<article class="card" style="margin:0 0 8px" data-cleanup-pending="1"><div class="row wrap"><strong>Draft</strong><span class="chip">cleanup pending</span></div><p class="muted" style="margin:5px 0">Storage delete incomplete — retry required (no automatic sweeper).</p><div style="margin-top:8px"><button type="button" class="btn ghost music-draft-cleanup-retry" data-id="${l(y)}">Retry storage cleanup</button></div></article>`)}catch(f){if(!c()||m!==n)return;i.innerHTML=(f==null?void 0:f.status)===401?'<p class="muted">Sign in from <a href="#/profile">Profile</a> to view your music drafts.</p>':`<p class="muted">Could not load drafts: ${l((f==null?void 0:f.message)||"Unknown error")}</p>`}};i==null||i.addEventListener("click",async m=>{var k,S;const p=m.target.closest(".music-draft-delete,.music-draft-cleanup-retry");if(!p)return;const f=p.classList.contains("music-draft-cleanup-retry"),v=String(p.dataset.id||""),b=qe()||null;if(!b){g("Sign in required");return}if(!No.test(v)){pa(b,ii(b).filter(E=>E!==v)),(k=p.closest("article"))==null||k.remove(),g("Invalid draft id");return}if(!f&&!confirm("Delete this private music draft?")||p.dataset.busy==="1")return;p.dataset.busy="1",p.disabled=!0;const y=r;try{const E=await nr.deleteDraft(v),w=y===ai,A=String(qe()||"")===String(b);if(E!=null&&E.cleanup_pending||E!=null&&E.retry_required){if(pa(b,ii(b).concat(v)),!w||!A)return;g(E.message||"Storage delete failed — retry Delete to finish. No automatic cleanup.");const M=p.closest("article");M&&(M.dataset.cleanupPending="1",p.textContent="Retry storage cleanup",p.classList.add("music-draft-cleanup-retry"),p.classList.remove("music-draft-delete"),p.disabled=!1,p.dataset.busy="0");return}if(pa(b,ii(b).filter(M=>M!==v)),!w||!A)return;g(f?"Stored audio removed":"Music draft deleted"),await d()}catch(E){const w=y===ai,A=String(qe()||"")===String(b);if((E==null?void 0:E.status)===404||(E==null?void 0:E.status)===409){if(pa(b,ii(b).filter(M=>M!==v)),!w||!A)return;(S=p.closest("article"))==null||S.remove(),g((E==null?void 0:E.message)||((E==null?void 0:E.status)===409?"Only private drafts can be deleted":"Draft not found"));return}if(!w||!A)return;g((E==null?void 0:E.message)||"Could not delete music draft"),p.disabled=!1,p.dataset.busy="0"}}),s==null||s.addEventListener("submit",async m=>{var v,b,y,k,S,E,w,A,M,T,$,_;m.preventDefault();const p=(b=(v=e.querySelector("#musicUploadFile"))==null?void 0:v.files)==null?void 0:b[0];if(!p)return g("Choose an audio file");const f=e.querySelector("#musicUploadSubmit");f&&(f.disabled=!0),a&&(a.textContent="Uploading private draft…");try{const x=await nr.upload({audio:p,title:((k=(y=e.querySelector("#musicUploadTitle"))==null?void 0:y.value)==null?void 0:k.trim())||"",artistName:((E=(S=e.querySelector("#musicUploadArtist"))==null?void 0:S.value)==null?void 0:E.trim())||"",albumTitle:((A=(w=e.querySelector("#musicUploadAlbum"))==null?void 0:w.value)==null?void 0:A.trim())||"",genre:((T=(M=e.querySelector("#musicUploadGenre"))==null?void 0:M.value)==null?void 0:T.trim())||"",rightsCertified:!!(($=e.querySelector("#musicUploadRights"))!=null&&$.checked),explicitContent:!!((_=e.querySelector("#musicUploadExplicit"))!=null&&_.checked)});if(!c())return;a&&(a.textContent=`Draft uploaded: ${x.upload.title}. It is not published yet.`),g("Music draft uploaded"),s.reset(),await d()}catch(x){if(!c())return;const B={unauthenticated:"Sign in to upload music.",email_unverified:"Verify your email before uploading music.",creator_role_required:"Add Creator, Artist or Producer to your PIKK account before uploading.",media_storage_not_configured:"PIKK media storage is not connected yet. No file was uploaded.",rights_required:"Confirm that you own or control the rights to this audio."}[x==null?void 0:x.code]||(x==null?void 0:x.message)||"Could not upload music";a&&(a.textContent=B),g(B)}finally{f&&(f.disabled=!1)}}),i&&d();const u=e.querySelector("#youtube-mixes")||e;Ln(u),e.querySelectorAll(".mem-toggle").forEach(m=>{m.addEventListener("click",p=>{p.preventDefault();const f=m.dataset.on==="1",v=mn(m.dataset.tier,!f);if(v!=null&&v.error)return g("Sign in required — open Profile first");g(f?"Membership cancelled (demo) · My Music purchases kept":`Joined ${m.dataset.tier} (TEST MODE) · Vault unlocked`),Wl("#/music"),setTimeout(()=>{var b;return(b=document.getElementById("vault"))==null?void 0:b.scrollIntoView({behavior:"smooth",block:"start"})},40)})}),e.querySelectorAll(".buy-track").forEach(m=>{m.addEventListener("click",p=>{p.preventDefault();const f=Tm(m.dataset.id);if(f!=null&&f.error)return g("Sign in required");g("Added to My Music (demo · no charge)"),Wl("#/music")})}),e.querySelectorAll("[data-idb-src]").forEach(async m=>{const p=m.getAttribute("data-idb-src");if(!p)return;const f=await qn(p);f&&(m.tagName==="IMG"||m.tagName==="AUDIO"||m.tagName==="VIDEO")&&(m.src=f)})}const Bo="pikk_ai_artists_local_drafts_v1",fp=Object.freeze(["Fully AI-generated music","AI-assisted music with human performance","Human-made music with AI artwork only"]),nk="AI-generated or AI-assisted";function rk(e,t=Date.now()){const s=String(e.artist||"").trim().slice(0,80),i=String(e.track||"").trim().slice(0,120),a=String(e.creation||""),n=String(e.description||"").trim().slice(0,600),o=Number(e.price);if(!s||!i||!fp.includes(a)||!e.confirmed)throw Error("Artist, title, creation type and honest AI disclosure are required.");if(!Number.isFinite(o)||o<0||o>100)throw Error("Preview price must be between $0 and $100.");return{id:"ai-draft-"+t+"-"+Math.random().toString(36).slice(2,8),artist:s,track:i,creation:a,description:n,price:o,createdAt:t,status:"Private local draft · not published",disclosure:nk}}function jo(e){try{const t=JSON.parse(e.getItem(Bo)||"[]");return Array.isArray(t)?t.filter(s=>s&&typeof s.id=="string").slice(0,40):[]}catch{return[]}}function ok(e,t){const s=[t,...jo(e)].slice(0,40);return e.setItem(Bo,JSON.stringify(s)),s}function lk(e,t){const s=jo(e).filter(i=>i.id!==t);return e.setItem(Bo,JSON.stringify(s)),s}function ck(){const e=jo(window.localStorage),t=e.length?e.map(s=>`<article class="card ai-artist-draft"><div class="row wrap"><strong>${l(s.track)}</strong><span class="chip">AI · ${l(s.creation)}</span></div><p class="muted">by ${l(s.artist)} · Preview price $${s.price.toFixed(2)}</p><p class="muted">${l(s.status)}</p><button type="button" class="btn ghost ai-artist-delete" data-id="${l(s.id)}">Delete draft</button></article>`).join(""):'<p class="muted">No AI music drafts saved on this device. This is not a public music catalog.</p>';return L("PIKK AI Artists",`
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
       <div class="field"><label for="aiCreationType">How was this made? *</label><select id="aiCreationType" name="creation">${fp.map(s=>`<option value="${l(s)}">${l(s)}</option>`).join("")}</select></div>
       <div class="field"><label for="aiPreviewPrice">Planned purchase price in USD (preview only)</label><input id="aiPreviewPrice" name="price" type="number" min="0" max="100" step=".01" value="1.00" required /></div>
       <div class="field"><label for="aiDescription">Description (optional)</label><textarea id="aiDescription" name="description" maxlength="600"></textarea></div>
       <label class="ai-artist-certify"><input type="checkbox" id="aiArtistCertify" required /> I accurately disclosed the use of AI and confirm I hold or can obtain the necessary commercial rights, including voice and likeness permissions.</label>
       <button type="submit" class="btn primary">Save private AI music draft</button>
     </form>
    </section>
    <section class="card ai-artist-panel"><h3>My private drafts (${e.length})</h3><div class="ai-artist-drafts">${t}</div><p class="muted">A real AI Artist storefront, public discovery feed and licensed downloadable sales require backend, payments and rights verification.</p></section>
   </div>
  </div>`,{lead:"Dedicated AI music category · Disclosure first"})}function dk(e){var t;(t=e.querySelector("#aiArtistForm"))==null||t.addEventListener("submit",s=>{s.preventDefault();const i=s.currentTarget;try{const a=rk({artist:i.elements.artist.value,track:i.elements.track.value,creation:i.elements.creation.value,price:i.elements.price.value,description:i.elements.description.value,confirmed:e.querySelector("#aiArtistCertify").checked});ok(window.localStorage,a),g("Private AI artist draft saved · not published"),location.hash==="#/ai-artists"&&(location.hash="#/ai-artists?updated=1"),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(a){g(a.message)}}),e.querySelectorAll(".ai-artist-delete").forEach(s=>s.addEventListener("click",()=>{lk(window.localStorage,s.dataset.id),window.dispatchEvent(new HashChangeEvent("hashchange"))}))}const Bn="pikk_shield_intake_v1",Qa=30,Fo=Object.freeze(["Original creator","Licensed with permission","Authorized representative"]);function Os(e){const t=String(e||"").trim();if(!t)return"";try{const s=new URL(t);return["https:","http:"].includes(s.protocol)?s.href:""}catch{return""}}function uk(e,t=Date.now()){const s=String(e.title||"").trim().slice(0,120),i=String(e.owner||"").trim().slice(0,100),a=String(e.rights||""),n=String(e.contact||"").trim().slice(0,180),o=String(e.notes||"").trim().slice(0,800),r=Os(e.source);if(!s||!i||!n||!Fo.includes(a)||!e.certified)throw new Error("Complete title, rights holder, contact, ownership basis and certification.");if(String(e.source||"").trim()&&!r)throw new Error("Use a valid http or https link.");return{id:"shield-"+t+"-"+Math.random().toString(36).slice(2,8),type:"rights-declaration",title:s,owner:i,rights:a,contact:n,notes:o,source:r,at:t,status:"Local draft — not submitted"}}function Gs(e){try{const t=JSON.parse(e.getItem(Bn)||"[]");return Array.isArray(t)?t.filter(s=>s&&s.type==="rights-declaration").slice(0,Qa):[]}catch{return[]}}function pk(e,t){const s=[t,...Gs(e)].slice(0,Qa);return e.setItem(Bn,JSON.stringify(s)),s}function mk(e,t){const s=Gs(e).filter(i=>i.id!==t);return e.setItem(Bn,JSON.stringify(s)),s}function hk(e){const t=Gs(e).map(s=>({id:String(s.id||""),type:"rights-declaration",title:String(s.title||""),owner:String(s.owner||""),rights:String(s.rights||""),contact:String(s.contact||""),notes:String(s.notes||""),source:Os(s.source),at:Number.isFinite(s.at)?s.at:null,status:"Local draft — not submitted"}));return JSON.stringify({format:"PIKK Shield local rights drafts",version:1,drafts:t},null,2)}function fk(e,t){if(typeof t!="string"||t.length>65536)throw new Error("Backup file must be under 64 KB.");let s;try{s=JSON.parse(t)}catch{throw new Error("Invalid JSON backup file.")}if(!s||s.format!=="PIKK Shield local rights drafts"||s.version!==1||!Array.isArray(s.drafts)||s.drafts.length>Qa)throw new Error("Not a supported PIKK Shield backup (maximum 30 drafts).");const i=s.drafts.map((c,d)=>{if(!c||typeof c!="object"||Array.isArray(c))throw new Error("Invalid draft in backup.");for(const u of["id","title","owner","rights","contact","notes","source"])if(typeof c[u]!="string")throw new Error("Invalid draft field: "+u);if(!/^shield-[a-zA-Z0-9-]{1,80}$/.test(c.id)||!c.title.trim()||c.title.length>120||!c.owner.trim()||c.owner.length>100||!Fo.includes(c.rights)||!c.contact.trim()||c.contact.length>180||c.notes.length>800||c.source&&(!Os(c.source)||Os(c.source)!==c.source)||c.at!==null&&(!Number.isFinite(c.at)||c.at<0))throw new Error("Backup draft "+(d+1)+" contains invalid fields.");return{id:c.id,type:"rights-declaration",title:c.title.trim(),owner:c.owner.trim(),rights:c.rights,contact:c.contact.trim(),notes:c.notes,source:Os(c.source),at:c.at??Date.now(),status:"Local draft — not submitted"}}),a=Gs(e),n=new Set(a.map(c=>c.id)),o=[];for(const c of i)n.has(c.id)||(n.add(c.id),o.push(c));const r=o.slice(0,Math.max(0,Qa-a.length));return r.length&&e.setItem(Bn,JSON.stringify([...r,...a])),{added:r.length,duplicates:i.length-o.length,total:Gs(e).length}}const jn={composition:"Musical composition",recording:"Sound recording"},Fn={original:"Original rights holder",exclusive_license:"Exclusive license",nonexclusive_license:"Nonexclusive license",representative:"Authorized representative",assignment:"Rights assignment"},gk=["submitted","needs_evidence","rejected","withdrawn"],_a=e=>typeof e=="string"&&/^ri_[A-Za-z0-9_-]{1,70}$/.test(e),gp=e=>typeof e=="string"&&/^med_[A-Za-z0-9_-]{1,70}$/.test(e),Xa=(e,t)=>typeof t=="string"&&Object.hasOwn(e,t);function vk(e,t){const s=String(e.title||"").trim(),i=String(e.rights_holder||"").trim(),a=String(e.rights_notes||"").trim(),n=String(e.territories||"").split(",").map(r=>r.trim().toUpperCase()).filter(Boolean),o=Array.isArray(e.evidence_ids)?e.evidence_ids:[];if(!s||s.length>160||!i||i.length>160||a.length<5||a.length>2e3||!Xa(jn,e.work_type)||!Xa(Fn,e.rights_basis))throw new Error("Complete work, holder, rights type and details.");if(!n.length||n.length>25||new Set(n).size!==n.length||n.some(r=>!/^([A-Z]{2}|WORLDWIDE)$/.test(r))||n.includes("WORLDWIDE")&&n.length!==1)throw new Error("Enter comma-separated country codes or WORLDWIDE alone.");if(!o.length||o.length>6||new Set(o).size!==o.length||o.some(r=>!gp(r)||!t.has(r)))throw new Error("Choose one to six eligible private Vault items.");if(e.attested!==!0||typeof e.third_party_material!="boolean")throw new Error("Disclose third-party material and confirm your rights declaration.");return{title:s,rights_holder:i,rights_notes:a,work_type:e.work_type,rights_basis:e.rights_basis,territories:n,evidence_ids:o,attested:!0,third_party_material:e.third_party_material}}function Zl(e){return Array.isArray(e)?e.filter(t=>t&&gp(t.id)&&t.state==="ready"&&t.access==="private"&&t.story===!1).map(t=>({id:t.id,filename:String(t.filename||"Private Vault item").slice(0,120),type:String(t.type||"media")})):[]}function bk(e,t){if(!e||!_a(e.id)||!gk.includes(e.status)||e.external_claims_allowed!==!1||typeof e.title!="string"||typeof e.rights_holder!="string"||!Xa(jn,e.work_type)||!Xa(Fn,e.rights_basis)||!Array.isArray(e.territories)||!e.territories.every(i=>typeof i=="string"))return null;const s={id:e.id,title:e.title,rights_holder:e.rights_holder,status:e.status,work_type:e.work_type,rights_basis:e.rights_basis,territories:e.territories,third_party_material:e.third_party_material===!0};return t?{...s,evidence_count:Number.isInteger(e.evidence_count)?e.evidence_count:0}:{...s,review_reason:typeof e.review_reason=="string"?e.review_reason:"",evidence_count:Array.isArray(e.evidence_ids)?e.evidence_ids.length:0}}async function Za(e,t,s=globalThis.fetch,i){var a,n;if(!/^https:\/\//.test(e||"")||typeof s!="function")return{state:"not_connected"};try{const o={credentials:"include",headers:{Accept:"application/json"}};i!==void 0&&(o.method="POST",o.headers["Content-Type"]="application/json",o.body=JSON.stringify(i));const r=await s(e+t,o);let c;try{c=await r.json()}catch{return{state:"error"}}return r.status===503&&((a=c==null?void 0:c.error)==null?void 0:a.code)==="rights_intake_disabled"?{state:"inactive"}:r.status===401?{state:"unauthenticated"}:r.status===403?{state:"forbidden"}:r.ok?{state:"ok",data:c}:{state:"error",code:typeof((n=c==null?void 0:c.error)==null?void 0:n.code)=="string"?c.error.code:null}}catch{return{state:"not_connected"}}}async function ec(e,t=!1,s=globalThis.fetch){var n;const i=await Za(e,t?"/admin/rights-intakes":"/rights/intakes",s);if(i.state!=="ok")return i;if(((n=i.data)==null?void 0:n.mode)!=="metadata-review-only"||!Array.isArray(i.data.intakes))return{state:"error"};const a=i.data.intakes.map(o=>bk(o,t));return a.some(o=>o===null)?{state:"error"}:{state:"ok",entries:a}}async function or(e,t,s,i,a=globalThis.fetch){var d;let n,o;if(t==="submit")n="/rights/intakes",o=["submitted"];else if(t==="withdraw"&&_a(s))n="/rights/intakes/"+s+"/withdraw",i={},o=["withdrawn"];else if(t==="review"&&_a(s)&&["needs_evidence","rejected"].includes(i==null?void 0:i.decision)&&typeof i.reason=="string"&&i.reason.trim().length>=3&&i.reason.length<=500)n="/admin/rights-intakes/"+s+"/review",o=[i.decision],i={decision:i.decision,reason:i.reason.trim()};else return{state:"invalid_action"};const r=await Za(e,n,a,i);if(r.state!=="ok")return r;const c=(d=r.data)==null?void 0:d.intake;return c&&_a(c.id)&&(!s||c.id===s)&&o.includes(c.status)&&c.external_claims_allowed===!1?{state:"ok",id:c.id,status:c.status}:{state:"error"}}const yk={VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},tc={loading:"Checking secure intake availability…",inactive:"Secure rights intake is not activated. Local drafts remain device-only; no filing or claims can be submitted.",unauthenticated:"Sign in with a verified PIKK account to use secure intake.",forbidden:"A verified account or reviewer permission is required.",not_connected:"The secure intake server is not connected.",error:"Secure intake could not be verified. Try again later."},kk={submitted:"Submitted for metadata review",needs_evidence:"More evidence requested",rejected:"Rejected",withdrawn:"Withdrawn"},sc=e=>Object.entries(e).map(([t,s])=>`<option value="${l(t)}">${l(s)}</option>`).join(""),vp=(e,t=!1)=>e.length?e.map(s=>`<article class="card" data-rights-id="${l(s.id)}"><strong>${l(s.title)}</strong><p class="muted">${l(s.rights_holder)} · ${l(jn[s.work_type])} · ${l(Fn[s.rights_basis])}</p><p>${l(kk[s.status])} · Territories: ${l(s.territories.join(", "))} · Evidence: ${l(s.evidence_count)} · Third-party material: ${s.third_party_material?"Yes":"No"}</p>${s.review_reason&&!t?`<p>Reviewer reason: ${l(s.review_reason)}</p>`:""}${t?`<form class="pikk-rights-review" data-rights-id="${l(s.id)}"><div class="field"><label>Review decision<select name="decision" required><option value="needs_evidence">Request more evidence</option><option value="rejected">Reject submission</option></select></label></div><div class="field"><label>Reason<textarea name="reason" minlength="3" maxlength="500" required></textarea></label></div><button type="submit" class="btn ghost">Record review</button></form>`:["submitted","needs_evidence"].includes(s.status)?`<button type="button" class="btn ghost" data-rights-action="withdraw" data-rights-id="${l(s.id)}">Withdraw submission</button>`:""}<p class="muted">External claims are not authorized.</p></article>`).join(""):'<p class="muted">No records.</p>';function bp(e){var t;return e.state!=="ok"?`<section class="card"><h3>Secure rights intake</h3><p role="status" class="muted">${l(tc[e.state]||tc.error)}</p><button type="button" class="btn ghost" data-rights-action="refresh">Check availability</button></section>`:`<section class="card"><h3>Secure rights intake</h3><p>Metadata review only. This does not register copyrights, verify ownership, or authorize an external claim.</p>
 <div class="row wrap"><button type="button" class="btn ghost" data-rights-action="refresh">Refresh records</button><button type="button" class="btn ghost" data-rights-action="staff">Check reviewer queue</button></div>
 <div id="secureRightsStaff"></div>
 <h4>File a rights declaration</h4>
 ${(t=e.evidence)!=null&&t.length?`<form id="secureRightsForm" autocomplete="off">
 <div class="field"><label for="secureRightsTitle">Work title</label><input id="secureRightsTitle" name="title" maxlength="160" required></div>
 <div class="field"><label for="secureRightsHolder">Rights holder</label><input id="secureRightsHolder" name="rights_holder" maxlength="160" required></div>
 <div class="field"><label for="secureRightsWork">Work type</label><select id="secureRightsWork" name="work_type">${sc(jn)}</select></div>
 <div class="field"><label for="secureRightsBasis">Rights basis</label><select id="secureRightsBasis" name="rights_basis">${sc(Fn)}</select></div>
 <div class="field"><label for="secureRightsTerritories">Territories (country codes separated by commas, or WORLDWIDE)</label><input id="secureRightsTerritories" name="territories" maxlength="150" required placeholder="US, CA"></div>
 <div class="field"><label for="secureRightsNotes">Rights details, license limitations and collaborators</label><textarea id="secureRightsNotes" name="rights_notes" minlength="5" maxlength="2000" required></textarea></div>
 <div class="field"><label for="secureRightsThird">Third-party material (samples, beats, or licensed material)</label><select id="secureRightsThird" name="third_party" required><option value="">Choose</option><option value="yes">Yes</option><option value="no">No</option></select></div>
 <fieldset><legend>Choose 1–6 private, ready Vault items</legend><div id="secureRightsEvidence">${e.evidence.map(s=>`<label class="shield-certify"><input type="checkbox" name="evidence" value="${l(s.id)}"> ${l(s.filename)} · ${l(s.type)}</label>`).join("")}</div></fieldset>
 <label class="shield-certify"><input type="checkbox" name="attested" required> I attest that I have the rights or authority described and understand that this is a metadata review, not a claim.</label>
 <button type="submit" class="btn primary">Submit for review</button>
 </form>`:'<p class="muted">No eligible private ready Vault evidence is available in the loaded media. Upload privately in Vault after storage activation.</p>'}
 ${e.nextCursor?'<button type="button" class="btn ghost" data-rights-action="more">Load more Vault evidence</button>':""}
 <p><a href="#/music?view=vault">Go to Vault</a></p>
 <h4>My secure declarations</h4>${vp(e.entries)}
 </section>`}let ic=0;async function wk(e,{base:t=Do(yk||{}),fetchImpl:s=globalThis.fetch,confirmAction:i=n=>window.confirm(n),getUser:a=qe}={}){if(!e)return;const n=++ic,o=a(),r=()=>n===ic&&e.isConnected&&a()===o;let c=!1,d={state:"loading"};const u=()=>{r()&&(e.innerHTML=bp(d))},m=f=>{if(r()){const v=document.createElement("p");v.setAttribute("role","status"),v.className="muted",v.textContent=f,e.append(v)}};async function p(){var b,y;const f=await ec(t,!1,s);if(!r())return;if(f.state!=="ok"){d=f,u();return}if(!o){d={state:"unauthenticated"},u();return}const v=await Za(t,"/media?limit=100",s);r()&&(d={...f,evidence:v.state==="ok"?Zl((b=v.data)==null?void 0:b.media):[],nextCursor:v.state==="ok"&&typeof((y=v.data)==null?void 0:y.next_cursor)=="string"?v.data.next_cursor:null},u())}u(),await p(),e.addEventListener("click",async f=>{var y,k,S,E;const v=(k=(y=f.target).closest)==null?void 0:k.call(y,"button[data-rights-action]");if(!v||!r()||c)return;const b=v.dataset.rightsAction;c=!0;try{if(b==="refresh"){await p();return}if(d.state!=="ok"||!o)return;if(b==="staff"){const w=await ec(t,!0,s);if(!r())return;const A=e.querySelector("#secureRightsStaff");A.innerHTML=w.state==="ok"?'<h4>Copyright reviewer queue</h4><p class="muted">Metadata only. Evidence bytes are not available. No approval or claim action is available.</p>'+vp(w.entries,!0):'<p role="status" class="muted">Reviewer queue unavailable for this account.</p>';return}if(b==="more"&&d.nextCursor){const w=await Za(t,"/media?limit=100&cursor="+encodeURIComponent(d.nextCursor),s);if(!r())return;if(w.state!=="ok"){m("Could not load more evidence.");return}const A=Zl((S=w.data)==null?void 0:S.media).filter(T=>!d.evidence.some($=>$.id===T.id)),M=e.querySelector("#secureRightsForm");d.evidence.push(...A),d.nextCursor=typeof((E=w.data)==null?void 0:E.next_cursor)=="string"?w.data.next_cursor:null,M?(M.querySelector("#secureRightsEvidence").insertAdjacentHTML("beforeend",A.map($=>`<label class="shield-certify"><input type="checkbox" name="evidence" value="${l($.id)}"> ${l($.filename)} · ${l($.type)}</label>`).join("")),d.nextCursor||v.remove()):u();return}if(b==="withdraw"&&d.entries.some(w=>w.id===v.dataset.rightsId&&["submitted","needs_evidence"].includes(w.status))&&i("Withdraw this declaration? It will no longer be reviewed.")){const w=await or(t,"withdraw",v.dataset.rightsId,{},s);await p(),m(w.state==="ok"?"Withdrawal confirmed by server.":"Withdrawal was not confirmed. Check records.")}}finally{c=!1}}),e.addEventListener("submit",async f=>{var y;const v=f.target;if(!((y=v.matches)!=null&&y.call(v,"#secureRightsForm,.pikk-rights-review"))||(f.preventDefault(),!r()||c||d.state!=="ok"||!o))return;c=!0;const b=new FormData(v);try{let k;if(v.id==="secureRightsForm"){const S=vk({...Object.fromEntries(b.entries()),evidence_ids:b.getAll("evidence"),attested:b.has("attested"),third_party_material:b.get("third_party")==="yes"?!0:b.get("third_party")==="no"?!1:void 0},new Set(d.evidence.map(E=>E.id)));if(!i("Submit your rights declaration and private Vault references to PIKK for metadata review? No copyright claim will be made.")||!r())return;k=await or(t,"submit",null,S,s)}else{if(!i("Record this metadata-review decision? This cannot authorize a copyright claim.")||!r())return;k=await or(t,"review",v.dataset.rightsId,{decision:b.get("decision"),reason:b.get("reason")},s)}k.state==="ok"?(await p(),m("Saved by the server. No external claim was submitted.")):m("Server did not confirm the action. Refresh records before retrying.")}catch(k){m(k.message||"Check the declaration fields.")}finally{c=!1}})}const Sk=()=>Gs(window.localStorage);function $k(){const e=Sk(),t=e.length?e.map(s=>{const i=Os(s.source);return`
    <article class="card shield-entry" data-shield-id="${l(s.id)}" data-shield-search="${l(`${s.title||""} ${s.owner||""}`.toLocaleLowerCase())}">
      <div class="row wrap"><strong>${l(s.title)}</strong><span class="chip">${l(s.status)}</span></div>
      <p class="muted">${l(s.owner)} · ${l(s.rights)}</p>
      <details class="shield-draft-details">
        <summary>Review saved draft details</summary>
        <p class="muted"><strong>Contact:</strong> ${l(s.contact||"Not provided")}</p>
        ${i?`<p class="muted"><strong>Source:</strong> <a href="${l(i)}" target="_blank" rel="noopener noreferrer">Open official source</a></p>`:""}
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
      ${ki()}
      <div class="shield-grid">
        <section class="card shield-panel">
          <h3>Rights declaration draft</h3>
          <p class="muted">Only certify work you own or are authorized to distribute. This is preparation for a future secure review, not permission to claim another upload. Do not enter confidential agreements or private documents.</p>
          <form id="shieldForm">
            <div class="field"><label for="shieldTitle">Song or album title *</label><input id="shieldTitle" name="title" maxlength="120" required /></div>
            <div class="field"><label for="shieldOwner">Rights holder / artist *</label><input id="shieldOwner" name="owner" maxlength="100" required /></div>
            <div class="field"><label for="shieldRights">Rights basis *</label><select id="shieldRights" name="rights" required>${Fo.map(s=>`<option value="${l(s)}">${l(s)}</option>`).join("")}</select></div>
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
      <div id="shieldSecureIntake">${bp({state:"loading"})}</div>
    </div>`,{lead:"Rights declaration preview · No official copyright protection is active yet"})}function Ek(e){var a,n,o;wk(e.querySelector("#shieldSecureIntake")),(a=e.querySelector("#shieldForm"))==null||a.addEventListener("submit",r=>{r.preventDefault();const c=r.currentTarget;try{const d=uk({title:c.elements.title.value,owner:c.elements.owner.value,rights:c.elements.rights.value,contact:c.elements.contact.value,source:c.elements.source.value,notes:c.elements.notes.value,certified:e.querySelector("#shieldCertify").checked});pk(window.localStorage,d),g("Local rights draft saved — not submitted"),location.hash="#/shield?updated=1",window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(d){g(d.message)}});const t=e.querySelector("#shieldImportFile");(n=e.querySelector("#shieldImportDrafts"))==null||n.addEventListener("click",()=>t==null?void 0:t.click()),t==null||t.addEventListener("change",async()=>{var c;const r=(c=t.files)==null?void 0:c[0];if(r)try{if(r.size>65536)throw new Error("Backup file must be under 64 KB.");const d=await r.text();if(!window.confirm("Restore PIKK Shield drafts from this file? Valid drafts will be merged into this browser, without replacing existing drafts."))return;const u=fk(window.localStorage,d);g(`Restored ${u.added} local draft(s); ${u.duplicates} already saved`),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(d){g(d.message||"Unable to restore backup")}finally{t.value=""}}),(o=e.querySelector("#shieldExportDrafts"))==null||o.addEventListener("click",()=>{const r=hk(window.localStorage),c=URL.createObjectURL(new Blob([r],{type:"application/json"})),d=document.createElement("a");d.href=c,d.download="pikk-shield-local-drafts.json",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(c),1e3),g("Local backup downloaded — store it privately")});const s=e.querySelector("#shieldDraftSearch"),i=[...e.querySelectorAll(".shield-entry")];s==null||s.addEventListener("input",()=>{const r=s.value.trim().toLocaleLowerCase();let c=0;i.forEach(m=>{const p=m.dataset.shieldSearch.includes(r);m.hidden=!p,p&&c++});const d=e.querySelector("#shieldSearchCount");d&&(d.textContent=`Showing ${c} of ${i.length} drafts`);const u=e.querySelector("#shieldSearchEmpty");u&&(u.hidden=c!==0)}),e.querySelectorAll(".shield-delete").forEach(r=>r.addEventListener("click",()=>{var d,u;const c=((u=(d=r.closest(".shield-entry"))==null?void 0:d.querySelector("strong"))==null?void 0:u.textContent)||"this rights draft";window.confirm(`Delete local rights draft "${c}"? This cannot be undone.`)&&(mk(window.localStorage,r.dataset.id),g("Local draft deleted"),window.dispatchEvent(new HashChangeEvent("hashchange")))}))}const xk=[["Unlicensed uploads","Uploading or selling other people's songs, beats, samples, videos, photos, art, writing or designs without permission or another valid legal basis."],["Counterfeit goods and piracy","Selling knockoff brands, copied products, pirated downloads or copied designs while suggesting they are genuine."],["False identity or affiliation","Impersonating artists, designers, creators, labels or brands; using logos, verified badges or handles to mislead fans."],["AI voice, face and identity misuse","Using realistic AI clones of a person's voice, face, name or likeness without required permission, particularly for fake endorsements or sales."],["Hidden AI content","Misrepresenting fully AI-generated music or virtual performers as human-made, or hiding required AI disclosures."],["Altered unauthorized copies","Reuploading protected music or video with speed, pitch, crops or filters to evade rights detection."],["Fake rights and complaints","Forging licenses, making false ownership claims or knowingly submitting false infringement notices or counter-notices."],["Misleading merchandise","Using stolen product photos, unlicensed trademarks or fabricated official partnerships to sell goods."],["Ban and takedown evasion","Reposting material already removed for rights violations or using new accounts to avoid enforcement."]];function Ck(){const e=xk.map(([t,s],i)=>`<article class="card creator-rights-item"><strong>${i+1}. ${t}</strong><p>${s}</p></article>`).join("");return L("Creator Rights & Authenticity",`
 <div class="creator-rights-policy">
  <header class="creator-rights-header"><span class="chip">PIKK CREATOR PROTECTION · DRAFT POLICY</span><h2>Protect original creators. Keep PIKK authentic.</h2><p>Artists, designers and sellers must have the necessary permissions to upload, promote or sell other people's protected work. AI creators are welcome, but must identify AI use and avoid deceptive impersonation.</p><p class="creator-rights-warning"><strong>Policy preview:</strong> This explains proposed rules. Official legal terms, DMCA intake, human review and enforcement are not yet verified as active services. A platform rule does not eliminate anyone's legal liability.</p></header>
  <h3>Prohibited conduct</h3><div class="creator-rights-grid">${e}</div>
  <section class="card creator-rights-action"><h3>Possible consequences</h3><p>Depending on severity and evidence: warnings, correction of labels, limits on sales, removal, temporary suspension or account termination. Serious impersonation and counterfeiting may require immediate action. Disputes must have appropriate review and appeal procedures.</p></section>
  <section class="card creator-rights-action"><h3>Protection for PIKK and legitimate creators</h3><p>PIKK needs accurate rights declarations, versioned creator agreements, clear reporting and appeals, evidence records, a reasonably implemented repeat-infringer policy and a publicly registered DMCA agent. Contracts can include lawful warranties and indemnification, but cannot guarantee that PIKK will never face a claim.</p><p>Copyright, trademark, right-of-publicity and AI digital-replica issues may involve different laws. Authorized uses, including some fair-use cases, require individualized review.</p><div class="row wrap"><a class="btn" href="#/shield">PIKK Shield preview</a><a class="btn ghost" href="#/ai-artists">AI Artists disclosure</a></div></section>
 </div>`,{lead:"Draft creator rules · Pending legal review and production enforcement"})}function Ak(){}const Uo="pikk_support_local_tickets_v1",yp=Object.freeze(["Account & login","Music & artist rights","Livestreams & gifts","Billing & purchases","Safety & reporting","Technical issue","Bug report","Other"]),kp=40;function Tk(e,t=Date.now()){const s=String(e.category||""),i=String(e.subject||"").trim().slice(0,120),a=String(e.message||"").trim().slice(0,1500),n=String(e.contact||"").trim().slice(0,180);if(!yp.includes(s)||i.length<4||a.length<10||!n)throw Error("Select a topic and enter a subject, contact and detailed message.");return{id:"draft-"+t+"-"+Math.random().toString(36).slice(2,7),category:s,subject:i,message:a,contact:n,createdAt:t,status:"Saved on this device — support inbox coming soon · not submitted"}}function Go(e){try{const t=JSON.parse(e.getItem(Uo)||"[]");return Array.isArray(t)?t.filter(s=>s&&typeof s.id=="string").slice(0,kp):[]}catch{return[]}}function Ik(e,t){const s=Go(e);if(s.some(n=>n.category===t.category&&n.subject===t.subject&&n.message===t.message&&n.contact===t.contact))return s;const a=[t,...s].slice(0,kp);return e.setItem(Uo,JSON.stringify(a)),a}function Pk(e,t){const s=Go(e).filter(i=>i.id!==t);return e.setItem(Uo,JSON.stringify(s)),s}const en=Object.freeze([{topic:"Music & artist rights",answer:"For copyright protection, review PIKK Shield. Fingerprinting, review and takedowns are not yet operating.",href:"#/shield"},{topic:"Livestreams & gifts",answer:"Check the Live section for available demo features. Real payouts and broadcasts require production integrations.",href:"#/live"},{topic:"Billing & purchases",answer:"Wallet and payments shown in this preview may be demonstration values. Do not assume money was charged or refunded.",href:"#/wallet"},{topic:"Payments & refunds",answer:"No real payments are processed yet, so there is nothing to refund. See the Payments hub for what is live and what is Coming soon.",href:"#/payments"},{topic:"Safety & abuse",answer:"Read the Community Guidelines and use in-app report controls where available. For emergencies contact local authorities.",href:"#/guidelines"},{topic:"Account & login",answer:"This early version does not provide verified human account recovery or password reset via Support.",href:"#/profile"}]);function Mk(e){const t=String(e||"").trim().toLowerCase();return t?en.filter(s=>(s.topic+" "+s.answer).toLowerCase().includes(t)):en.slice()}const Lk=Object.freeze([{id:"faq",title:"Help / FAQ search",href:"#/support?s=faq"},{id:"contact",title:"Contact support",href:"#/support?s=contact"},{id:"bug",title:"Report a problem / bug",href:"#/support?s=bug"},{id:"abuse",title:"Report abuse / safety",href:"#/guidelines"},{id:"payments",title:"Payments & refunds help",href:"#/payments"},{id:"account",title:"Account & login help",href:"#/support?s=account"},{id:"tickets",title:"My tickets",href:"#/support?s=tickets"}]),_k="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function wp(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||_k).replace(/\/$/,"")}function Vo(){return!!wp()}async function ni(e,{method:t="GET",body:s}={}){var o,r,c;const i=wp();if(!i){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const a=await fetch(i+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await a.json()}catch{}if(!a.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${a.status})`);throw d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.status=a.status,d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d}return n}const Dk=Object.freeze({"Account & login":"account","Music & artist rights":"other","Livestreams & gifts":"other","Billing & purchases":"payments","Safety & reporting":"safety","Technical issue":"technical","Bug report":"technical",Other:"other"});function Ok(e){return Dk[e]||"other"}const yt={createTicket:({category:e,subject:t,message:s})=>ni("/support/tickets",{method:"POST",body:{category:Ok(e),subject:t,message:s}}),listTickets:()=>ni("/support/tickets"),staffList:()=>ni("/support/staff/tickets"),getTicket:e=>ni("/support/tickets/"+encodeURIComponent(e)),reply:(e,t)=>ni("/support/tickets/"+encodeURIComponent(e)+"/messages",{method:"POST",body:{message:t}})};function Sp(e){return e.map(t=>`<a class="support-guide" href="${l(t.href)}"><strong>${l(t.topic)}</strong><span>${l(t.answer)}</span><span class="support-guide-link">View related page →</span></a>`).join("")}function $p(e,t=""){return String(t).trim()?`${e} matching help ${e===1?"guide":"guides"}`:`Showing all ${e} help guides`}function qk(e=[]){return e.length?e.map(t=>`<article class="card support-ticket support-ticket-remote" data-id="${l(t.id)}"><strong>${l(t.subject)}</strong><span class="chip">${l(t.status)}</span><p class="muted">${l(t.category)} · ${new Date(t.created_at).toLocaleDateString()}</p><button class="btn ghost" type="button" data-open-ticket="${l(t.id)}">Open ticket</button></article>`).join(""):'<p class="muted">No submitted support tickets yet.</p>'}function ac(e){const t=e==null?void 0:e.ticket,s=(e==null?void 0:e.messages)||[];if(!t)return"";const i=s.map(a=>`<article class="support-thread-message ${a.is_staff?"is-staff":"is-user"}"><strong>${a.is_staff?"PIKK Support":"@"+l(a.handle||"you")}</strong><p>${l(a.body)}</p><small class="muted">${new Date(a.created_at).toLocaleString()}</small></article>`).join("");return`<div class="card support-ticket-detail" data-ticket-detail="${l(t.id)}"><div class="row wrap"><h3 style="margin:0">${l(t.subject)}</h3><span class="chip">${l(t.status)}</span></div><div class="support-thread">${i||'<p class="muted">No messages yet.</p>'}</div>${t.status==="closed"?'<p class="muted">This ticket is closed.</p>':`<form id="pikkSupportReplyForm" data-ticket-id="${l(t.id)}"><div class="field"><label for="pikkSupportReply">Reply</label><textarea id="pikkSupportReply" name="message" minlength="1" maxlength="5000" required></textarea></div><button class="btn primary" type="submit">Send reply</button></form>`}</div>`}function Rk(){const e=Vo(),t=Go(window.localStorage),s=Sp(en),i=t.length?t.map(r=>`<article class="card support-ticket" data-id="${l(r.id)}"><strong>${l(r.subject)}</strong><span class="chip">${l(r.status)}</span><p class="muted">${l(r.category)} · ${new Date(r.createdAt).toLocaleDateString()}</p><button class="btn ghost support-delete" type="button" data-id="${l(r.id)}">Delete local draft</button></article>`).join(""):'<p class="muted">No support drafts saved on this device.</p>',a=e?'<p>Find relevant help or submit a support ticket to the PIKK support queue. Submitted tickets are tied to your signed-in account.</p><p class="support-warning"><strong>ACCOUNT SUPPORT:</strong> Sign in before submitting. Never include passwords, payment card numbers, government IDs or confidential documents.</p>':'<p>Find relevant help and prepare a support ticket. Human agents, AI chat, account actions and backend tickets are not yet connected.</p><p class="support-warning"><strong>TEST MODE:</strong> Tickets are saved only in this browser. No request is sent to staff. For urgent safety concerns or unauthorized charges, contact the relevant service or authorities directly.</p>',n=e?"":'<div class="field"><label for="pikkSupportContact">Contact *</label><input id="pikkSupportContact" name="contact" maxlength="180" required placeholder="Email or username" /></div>',o=e?'<section class="card support-pane" id="support-tickets"><h3>My tickets</h3><div class="support-history" id="pikkSupportRemoteHistory" aria-live="polite"><p class="muted">Loading submitted tickets…</p></div><div id="pikkSupportRemoteDetail"></div></section>':`<section class="card support-pane" id="support-tickets"><h3>Saved drafts (${t.length})</h3><div class="support-history">${i}</div></section>`;return L("PIKK Support",`
  <div class="support-studio">
   <header class="support-hero"><span class="support-eyebrow">PIKK HELP CENTER · EARLY ACCESS</span><h2>Answers, guidance & support</h2>${a}</header>
   <nav class="support-jump" aria-label="Support sections">${Lk.map(r=>`<a class="chip" href="${l(r.href)}" data-support-jump="${l(r.id)}">${l(r.title)}</a>`).join("")}</nav>
   <section class="card support-pane" id="support-faq"><h3>Help / FAQ search</h3><div class="support-search-row"><input id="pikkSupportSearch" type="search" aria-label="Search PIKK help guides" placeholder="Search help (e.g. refund, login, live)" aria-label="Search help" aria-controls="pikkSupportResults" aria-describedby="pikkSupportSearchStatus" /><button class="btn ghost support-search-clear" id="pikkSupportClear" type="button" hidden>Clear search</button></div><p class="support-search-status muted" id="pikkSupportSearchStatus" role="status" aria-live="polite" aria-atomic="true">${$p(en.length)}</p><div class="support-guides" id="pikkSupportResults">${s}</div></section>
   <section class="card support-pane" id="support-account"><h3>Account &amp; login help</h3><p class="muted">Sign in or manage your profile from <a href="#/profile">Profile</a>. Password reset by Support is not live yet; never share your password with anyone.</p></section>
   <section class="card support-pane" id="support-links"><h3>Safety, payments &amp; bugs</h3><div class="support-guides"><a class="support-guide" href="#/guidelines"><strong>Report abuse / safety</strong><span>Community Guidelines and how reporting works.</span></a><a class="support-guide" href="#/payments"><strong>Payments &amp; refunds help</strong><span>Payments hub · real payments are Coming soon.</span></a><button type="button" class="support-guide" data-support-bug><strong>Report a problem / bug</strong><span>Prefills the ticket form with Bug report.</span></button></div></section>
   <div class="support-layout">
    <section class="card support-pane" hidden><h3>Find help</h3><div class="support-guides">${s}</div><p class="muted">These are general guides, not an automated resolution or personalized AI answer.</p></section>
    <section class="card support-pane" id="support-contact"><h3>Contact support</h3><p class="muted"><strong>${e?"Submitted to the PIKK support queue.":"Saved on this device — support inbox coming soon."}</strong></p><p class="muted">Do not include passwords, payment card numbers, government IDs or confidential documents.</p>
     <form id="pikkSupportForm">
      <div class="field"><label for="pikkSupportTopic">Issue category *</label><select id="pikkSupportTopic" name="category">${yp.map(r=>`<option value="${l(r)}">${l(r)}</option>`).join("")}</select></div>
      <div class="field"><label for="pikkSupportSubject">Subject *</label><input id="pikkSupportSubject" name="subject" maxlength="120" minlength="4" required /></div>
      ${n}
      <div class="field"><label for="pikkSupportMessage">Describe the issue *</label><textarea id="pikkSupportMessage" name="message" minlength="10" maxlength="1500" required></textarea></div>
      <button class="btn primary" type="submit">${e?"Submit ticket to PIKK Support":"Save ticket draft locally"}</button>
     </form>
    </section>
   </div>
   ${o}
  </div>`,{lead:e?"Account-linked support tickets · PIKK support queue":"Local help preview · Ticket submission and AI agents are not yet live"})}function Kk(e){var p,f;const t=Vo(),s=e.querySelector("#pikkSupportResults"),i=e.querySelector("#pikkSupportSearch"),a=e.querySelector("#pikkSupportClear"),n=e.querySelector("#pikkSupportSearchStatus"),o=e.querySelector("#pikkSupportRemoteHistory"),r=e.querySelector("#pikkSupportRemoteDetail"),c=v=>{const b=Mk(v);s.innerHTML=b.length?Sp(b):t?'<p class="muted">No matching help yet. <a href="#/support?s=contact">Submit a support ticket</a> below.</p>':'<p class="muted">No matching help yet. <a href="#/support?s=contact">Prepare a local support draft</a> below.</p>',n&&(n.textContent=$p(b.length,v)),a&&(a.hidden=!String(v).trim())},d=async()=>{if(!(!t||!o))try{const v=await yt.listTickets();o.innerHTML=qk(v.tickets||[])}catch(v){o.innerHTML=(v==null?void 0:v.status)===401?'<p class="muted">Sign in from <a href="#/profile">Profile</a> to view submitted tickets.</p>':`<p class="muted">Could not load tickets: ${l(v.message||"Unknown error")}</p>`}};i==null||i.addEventListener("input",()=>c(i.value)),i==null||i.addEventListener("keydown",v=>{v.key==="Escape"&&i.value&&(v.preventDefault(),i.value="",c(""))}),a==null||a.addEventListener("click",()=>{i&&(i.value="",c(""),i.focus())});const u=()=>{var b,y;const v=e.querySelector("#pikkSupportTopic");v&&(v.value="Bug report"),(b=e.querySelector("#support-contact"))==null||b.scrollIntoView({block:"start"}),(y=e.querySelector("#pikkSupportSubject"))==null||y.focus()};(p=e.querySelector("[data-support-bug]"))==null||p.addEventListener("click",u);const m=new URLSearchParams(location.hash.split("?")[1]||"").get("s");m==="bug"?setTimeout(u,80):m&&setTimeout(()=>{var v;return(v=e.querySelector("#support-"+m))==null?void 0:v.scrollIntoView({block:"start"})},80),(f=e.querySelector("#pikkSupportForm"))==null||f.addEventListener("submit",async v=>{var y;v.preventDefault();const b=v.currentTarget;if(t){try{await yt.createTicket({category:b.elements.category.value,subject:b.elements.subject.value,message:b.elements.message.value}),g("Ticket submitted to PIKK Support"),b.reset(),await d(),(y=e.querySelector("#support-tickets"))==null||y.scrollIntoView({block:"start"})}catch(k){g((k==null?void 0:k.status)===401?"Sign in to submit a support ticket":k.message||"Could not submit ticket")}return}try{const k=Tk({category:b.elements.category.value,subject:b.elements.subject.value,contact:b.elements.contact.value,message:b.elements.message.value}),E=Ik(window.localStorage,k).some(w=>w.id===k.id);g(E?"Ticket draft saved locally · not sent":"An identical draft is already saved on this device · not sent"),location.hash==="#/support"&&(location.hash="#/support?updated=1"),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(k){g(k.message)}}),o==null||o.addEventListener("click",async v=>{const b=v.target.closest("[data-open-ticket]");if(!(!b||!r))try{const y=await yt.getTicket(b.dataset.openTicket);r.innerHTML=ac(y),r.scrollIntoView({block:"start"})}catch(y){g(y.message||"Could not open ticket")}}),r==null||r.addEventListener("submit",async v=>{if(v.target.id!=="pikkSupportReplyForm")return;v.preventDefault();const b=v.target,y=b.elements.message.value;try{await yt.reply(b.dataset.ticketId,y);const k=await yt.getTicket(b.dataset.ticketId);r.innerHTML=ac(k),await d(),g("Reply sent to PIKK Support")}catch(k){g(k.message||"Could not send reply")}}),e.querySelectorAll(".support-delete").forEach(v=>v.addEventListener("click",()=>{Pk(window.localStorage,v.dataset.id),g("Local ticket draft deleted"),window.dispatchEvent(new HashChangeEvent("hashchange"))})),t&&d()}const Nk="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Ep(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||Nk).replace(/\/$/,"")}const tn=()=>!!Ep();async function Dt(e,t="GET",s){var o,r;const i=Ep();if(!i){const c=new Error("PIKK API is not configured");throw c.code="api_not_configured",c}const a=await fetch(i+e,{method:t,credentials:"include",headers:t==="GET"?void 0:{"Content-Type":"application/json"},body:t==="GET"?void 0:JSON.stringify(s||{})});let n=null;try{n=await a.json()}catch{}if(!a.ok){const c=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${a.status})`);throw c.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",c.status=a.status,c}return n}const sn=Object.freeze({not_connected:{label:"Not available yet",text:"ID verification provider not connected yet. Dating and 18+ contests stay locked until it is."},not_started:{label:"Not started",text:"Verify you are 18+ with a government ID and a selfie through our verification partner. PIKK keeps only the result."},pending:{label:"Pending",text:"Your verification is in progress. This page updates once the provider sends a result."},needs_review:{label:"Under review",text:"Your verification needs a manual review by the provider."},verified:{label:"Verified 18+",text:"You are verified 18+."},declined:{label:"Declined",text:"Verification was not approved. Contact Support if you think this is a mistake."},expired:{label:"Expired",text:"Your verification session expired. Start again."},signin:{label:"Sign in required",text:"Sign in with a verified email to verify your age."}}),gi={status:()=>Dt("/verification/age"),start:()=>Dt("/verification/age/start","POST"),consentText:()=>Dt("/verification/age/consent"),consent:({version:e,sha256:t,fullName:s})=>Dt("/verification/age/consent","POST",{agree:!0,version:e,sha256:t,full_name:s}),contestEligibility:e=>Dt(`/contests/${encodeURIComponent(e)}/eligibility`),submitEntry:(e,t,s=!1)=>Dt(`/contests/${encodeURIComponent(e)}/${s?"live":"entries"}`,"POST",{title:t}),getGender:()=>Dt("/account/gender"),setGender:e=>Dt("/account/gender","POST",{gender:e})};function Da(e){return(e==null?void 0:e.code)==="api_not_configured"||(e==null?void 0:e.code)==="provider_not_connected"?"not_connected":(e==null?void 0:e.status)===401||(e==null?void 0:e.code)==="email_unverified"?"signin":"not_connected"}function xp(e){try{const t=new URL(e);return t.protocol==="https:"?t.href:null}catch{return null}}function Cp(e,t){return e===!0&&/\S+\s+\S+/.test(String(t||"").trim())&&String(t).trim().length>=3}const qr=Object.freeze(Object.defineProperty({__proto__:null,STATUS_COPY:sn,isVerificationApiConfigured:tn,safeHostedUrl:xp,statusFromError:Da,validConsentSignature:Cp,verificationApi:gi},Symbol.toStringTag,{value:"Module"}));function Ap(e,t=""){const s=sn[e]||sn.not_connected,i=["not_started","declined","expired"].includes(e);return`<div class="card" id="verifyAgeCard" data-status="${l(e)}">
    <h3>Status: <span class="chip">${l(s.label)}</span></h3>
    <p>${l(s.text)}</p>${t}
    ${i?'<button type="button" class="btn primary" id="verifyAgeStart">Verify age / ID</button>':""}
    ${e==="signin"?'<a class="btn primary" href="#/profile">Sign in</a>':""}
    ${e==="verified"?'<a class="btn" href="#/dating">Go to Dating</a>':""}
  </div>`}function Bk(){return L("Verify age / ID",`
    <div id="verifyAgeRoot">${Ap(tn()?"pending":"not_connected",tn()?'<p class="muted">Checking…</p>':"")}</div>
    <div class="card muted"><h3>Privacy</h3><p>Verification is done by an outside provider. PIKK stores only whether you are 18+, the method, the date and the provider reference. PIKK never stores your ID images or date of birth.</p></div>`,{lead:"Required for Dating and 18+ contests."})}async function jk(e){const t=e.querySelector("#verifyAgeRoot");if(!t||!tn())return;const s=async n=>{let o;try{o=await gi.consentText()}catch(m){return i(Da(m))}t.innerHTML=`<div class="card" id="bioConsent">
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
      </div></div>`;const r=t.querySelector("#bioAgree"),c=t.querySelector("#bioName"),d=t.querySelector("#bioSign"),u=()=>{d.disabled=!Cp(r.checked,c.value)};r.addEventListener("change",u),c.addEventListener("input",u),d.addEventListener("click",async()=>{d.disabled=!0;try{await gi.consent({version:o.version,sha256:o.sha256,fullName:c.value.trim()}),g("Consent recorded"),i(n,!0)}catch(m){g((m==null?void 0:m.message)||"Could not record consent"),u()}})},i=(n,o=!1)=>{var r;t.innerHTML=Ap(n),(r=t.querySelector("#verifyAgeStart"))==null||r.addEventListener("click",async c=>{if(c.target.disabled=!0,a&&!o)return s(n);try{const d=await gi.start(),u=xp(d==null?void 0:d.hosted_url);if(!u)throw Object.assign(new Error("bad url"),{code:"provider_error"});window.location.assign(u)}catch(d){if((d==null?void 0:d.code)==="biometric_consent_required")return s(n);g((d==null?void 0:d.code)==="provider_not_connected"?sn.not_connected.text:"Could not start verification. Try again later."),i(Da(d)==="signin"?"signin":n)}})};let a=!0;try{const n=await gi.status();a=(n==null?void 0:n.consent_required)!==!1,i((n==null?void 0:n.status)||"not_connected")}catch(n){i(Da(n))}}const Fk="2026-11-02.draft1",Uk=`PIKK Biometric Information Notice and Written Consent (DRAFT — lawyer review required)

1. What is collected. To verify that you are 18 or older, our vendor Persona Identities, Inc. ("Persona") collects a photo of your government ID and a selfie/liveness video, and creates face geometry (a biometric identifier) from them to compare your face with your ID photo.
2. Purpose. This is used only to verify your age (18+) and identity for PIKK Dating and as a contestant in 18+ contests. It is not used for advertising, profiling or any other purpose.
3. Who processes it. Persona processes this data as PIKK's vendor. PIKK itself never receives or stores your ID images, selfie, face geometry or date of birth. PIKK stores only: whether you are verified 18+, the method, the date and Persona's reference number.
4. Retention and destruction. Persona keeps the data only under the retention policy PIKK configures and destroys it when the verification purpose is satisfied, and in all cases no later than the earlier of (a) when the purpose is satisfied or (b) 3 years after your last interaction with PIKK (Illinois), or within the time required by Texas and Washington law, whichever is sooner. See the PIKK Biometric Retention Policy at #/biometric-policy.
5. No sale. PIKK and Persona will not sell, lease, trade or otherwise profit from your biometric data.
6. Your choice. You may decline. If you decline, you can still use PIKK, view and vote in contests, but you cannot use Dating or enter 18+ contests as a contestant.

By checking the box and typing your full legal name, you give written consent (electronic signature) to the collection, storage and use of your biometric identifiers and information as described above.`,Gk=Fk;function Vk(){return L("Biometric Retention Policy",`<div class="card">
    <p class="chip">Draft · lawyer review required · v${Gk}</p>
    <p class="muted" style="font-size:12px">Consent text SHA-256: <code id="consentHash">computing…</code></p>
    <h3>What is collected</h3><p>For 18+ age/identity verification only, our vendor Persona collects your government ID photo and a selfie/liveness capture and derives face geometry to match them.</p>
    <h3>What PIKK keeps</h3><p>PIKK stores no biometric identifiers or information: no ID images, selfies, face geometry or date of birth. PIKK keeps only the 18+ result, method, date, Persona's reference number and your signed consent record.</p>
    <h3>Retention and destruction</h3><p>Persona retains biometric data only under the retention policy PIKK configures and must destroy it when the initial purpose (age/identity verification) is satisfied, and in any case no later than 3 years after your last interaction with PIKK (Illinois 740 ILCS 14/15(a)), or sooner where Texas (Bus. &amp; Com. Code §503.001) or Washington (RCW 19.375) law requires.</p>
    <h3>No sale</h3><p>PIKK and Persona will not sell, lease, trade or otherwise profit from biometric data, and will not disclose it except as required by law.</p>
    <h3>Your choices</h3><p>Verification is optional. You may decline and still use PIKK, including watching and voting in contests. Questions or deletion requests: <a href="#/support">Support</a>.</p>
  </div>`,{lead:"Public policy for biometric data used in age verification."})}async function Hk(e){var i;const t=e==null?void 0:e.querySelector("#consentHash");if(!t||!((i=globalThis.crypto)!=null&&i.subtle))return;const s=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(Uk));t.textContent=[...new Uint8Array(s)].map(a=>a.toString(16).padStart(2,"0")).join("")}function zk(e=[]){return e.length?e.map(t=>`<button type="button" class="card support-staff-ticket" data-staff-ticket="${l(t.id)}">
    <div class="row wrap"><strong>${l(t.subject)}</strong><span class="chip">${l(t.status)}</span></div>
    <p class="muted" style="margin:5px 0">@${l(t.handle||"user")} · ${l(t.email||"")} · ${l(t.category)}</p>
    <small class="muted">${new Date(t.created_at).toLocaleString()}</small>
  </button>`).join(""):'<p class="muted">No support tickets in the queue.</p>'}function nc(e){const t=e==null?void 0:e.ticket,s=(e==null?void 0:e.messages)||[];return t?`<section class="card"><div class="row wrap"><h3 style="margin:0">${l(t.subject)}</h3><span class="chip">${l(t.status)}</span></div>
   <div class="support-thread" style="margin:12px 0">${s.map(i=>`<article class="support-thread-message ${i.is_staff?"is-staff":"is-user"}"><strong>${i.is_staff?"PIKK Support":"@"+l(i.handle||"user")}</strong><p>${l(i.body)}</p><small class="muted">${new Date(i.created_at).toLocaleString()}</small></article>`).join("")}</div>
   <form id="supportStaffReply" data-ticket-id="${l(t.id)}"><div class="field"><label for="supportStaffMessage">Staff reply</label><textarea id="supportStaffMessage" name="message" maxlength="5000" required></textarea></div><button class="btn primary" type="submit">Send support reply</button></form>
 </section>`:""}function Wk(){return Vo()?L("Support Staff Queue",'<section class="card"><p class="kicker">PIKK SUPPORT · STAFF ONLY</p><h2>Submitted ticket queue</h2><p class="muted">Requires a real backend <code>support_agent</code> or <code>admin</code> role. Unauthorized accounts cannot read this queue.</p></section><div class="grid-2 support-staff-layout"><section class="card"><h3>Queue</h3><div id="supportStaffQueue"><p class="muted">Loading queue…</p></div></section><div id="supportStaffDetail"></div></div>',{lead:"Persistent account-linked support tickets"}):L("Support Staff Queue",'<div class="card"><h3>Backend support queue unavailable</h3><p class="muted">The production PIKK API endpoint is not configured in this build.</p></div>')}function Yk(e){const t=e.querySelector("#supportStaffQueue"),s=e.querySelector("#supportStaffDetail");if(!t)return;const i=async()=>{try{const a=await yt.staffList();t.innerHTML=zk(a.tickets||[])}catch(a){t.innerHTML=(a==null?void 0:a.status)===403?'<p class="muted">Your account is signed in but does not have Support Staff permission.</p>':(a==null?void 0:a.status)===401?'<p class="muted">Sign in with a Support Staff account from <a href="#/profile">Profile</a>.</p>':`<p class="muted">Could not load staff queue: ${l((a==null?void 0:a.message)||"Unknown error")}</p>`}};t.addEventListener("click",async a=>{const n=a.target.closest("[data-staff-ticket]");if(!(!n||!s))try{const o=await yt.getTicket(n.dataset.staffTicket);s.innerHTML=nc(o),s.scrollIntoView({block:"start"})}catch(o){g((o==null?void 0:o.message)||"Could not open ticket")}}),s==null||s.addEventListener("submit",async a=>{if(a.target.id!=="supportStaffReply")return;a.preventDefault();const n=a.target,o=n.elements.message.value.trim();if(o)try{await yt.reply(n.dataset.ticketId,o);const r=await yt.getTicket(n.dataset.ticketId);s.innerHTML=nc(r),await i(),g("Support reply sent")}catch(r){g((r==null?void 0:r.message)||"Could not send support reply")}}),i()}const Jk="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Tp(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||Jk).replace(/\/$/,"")}function Ho(){return!!Tp()}async function As(e,{method:t="GET",body:s}={}){var o,r,c;const i=Tp();if(!i){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const a=await fetch(i+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await a.json()}catch{}if(!a.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${a.status})`);throw d.status=a.status,d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d}return n}const Vs={me:()=>As("/auth/me"),publicProfile:e=>As("/users/"+encodeURIComponent(String(e||"").replace(/^@/,""))),updateSignupRoles:e=>As("/account/signup-roles",{method:"POST",body:{signup_roles:e}}),updateProfile:({displayName:e,bio:t,avatarUrl:s})=>As("/account/profile",{method:"POST",body:{display_name:e,bio:t,avatar_url:s}}),listRoleReviews:(e="")=>As("/admin/signup-roles"+(e?"?status="+encodeURIComponent(e):"")),reviewRole:({handle:e,role:t,status:s,reason:i})=>As("/admin/signup-roles/review",{method:"POST",body:{handle:e,role:t,status:s,reason:i}})},rc=["","declared","pending_review","approved","rejected"];function Qk(e=[]){return e.length?e.map(t=>`<article class="card creator-review-row" data-review-row="${l(t.handle)}:${l(t.role)}">
    <div class="row wrap"><strong>@${l(t.handle)} · ${l(t.role)}</strong><span class="chip">${l(t.status)}</span></div>
    <p class="muted" style="margin:6px 0">${l(t.display_name||"")} · ${l(t.email||"")} · declared ${new Date(t.declared_at).toLocaleString()}</p>
    <div class="field"><label>Review reason</label><input class="creator-review-reason" maxlength="500" placeholder="Required reason for status change" /></div>
    <div class="row wrap">
      <button class="btn ghost creator-review-action" data-handle="${l(t.handle)}" data-role="${l(t.role)}" data-status="pending_review">Pending review</button>
      <button class="btn primary creator-review-action" data-handle="${l(t.handle)}" data-role="${l(t.role)}" data-status="approved">Approve</button>
      <button class="btn ghost creator-review-action" data-handle="${l(t.handle)}" data-role="${l(t.role)}" data-status="rejected">Reject</button>
    </div>
  </article>`).join(""):'<p class="muted">No role declarations match this filter.</p>'}function Xk(e){var i;if(!Ho())return L("Creator Role Review",'<div class="card"><h3>Backend review unavailable</h3><p class="muted">The production PIKK API endpoint is not configured in this build.</p></div>');const t=rc.includes(((i=e==null?void 0:e.query)==null?void 0:i.status)||"")&&e.query.status||"",s=rc.map(a=>`<a class="chip${t===a?" on":""}" href="#/creator-review${a?"?status="+a:""}">${a||"All"}</a>`).join("");return L("Creator Role Review",`
    <section class="card"><p class="kicker">PIKK ADMIN · CREATOR TOOLS</p><h2>Review declared account roles</h2>
      <p class="muted">Requires a real backend Admin role. Approval here changes the account role review status only; payout eligibility, identity/tax checks and other provider approvals remain separate.</p>
      <div class="row wrap">${s}</div>
    </section>
    <section id="creatorReviewQueue" data-filter="${l(t)}"><div class="card muted">Loading creator role declarations…</div></section>
  `,{lead:"Admin-only creator role review queue"})}function Zk(e){const t=e.querySelector("#creatorReviewQueue");if(!t)return;const s=t.dataset.filter||"",i=async()=>{try{const a=await Vs.listRoleReviews(s);t.innerHTML=Qk(a.roles||[])}catch(a){t.innerHTML=(a==null?void 0:a.status)===403?'<div class="card muted">Your signed-in account does not have Admin permission to review creator roles.</div>':(a==null?void 0:a.status)===401?'<div class="card muted">Sign in with an Admin account from <a href="#/profile">Profile</a>.</div>':`<div class="card muted">Could not load role reviews: ${l((a==null?void 0:a.message)||"Unknown error")}</div>`}};t.addEventListener("click",async a=>{var c,d;const n=a.target.closest(".creator-review-action");if(!n)return;const o=n.closest(".creator-review-row"),r=((d=(c=o==null?void 0:o.querySelector(".creator-review-reason"))==null?void 0:c.value)==null?void 0:d.trim())||"";if(r.length<3)return g("Enter a review reason");n.disabled=!0;try{await Vs.reviewRole({handle:n.dataset.handle,role:n.dataset.role,status:n.dataset.status,reason:r}),g("Role review saved"),await i()}catch(u){g((u==null?void 0:u.message)||"Could not save role review"),n.disabled=!1}}),i()}function ew(){const t=`
    <div class="card merch-hero">
      <p class="kicker">Physical merch</p>
      <h2 style="margin:0 0 8px">Foreign X-Change</h2>
      <p class="muted">All orders, sizes, shipping, and payment happen on
        <a class="fx-link" href="https://foreignx-change.com" target="_blank" rel="noopener">foreignx-change.com</a>
        — not inside PIKK. Product links open the shop homepage until verified per-item URLs are provided.</p>
      <a class="btn primary" href="https://foreignx-change.com" target="_blank" rel="noopener">Visit Foreign X-Change</a>
      <p class="merch-note" style="margin-top:10px">Hats $30 · Tees $65 · Jackets $200 · prices exclude shipping</p>
    </div>
    <div class="merch-grid">${Ue.map(s=>`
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
  `;return L("Merch",t,{lead:"Foreign X-Change showcase · 10 products · external checkout only"})}function tw(e){e.querySelectorAll(".shop-link").forEach(r=>{r.addEventListener("click",()=>{g("TEST MODE — opening Foreign X-Change")})});const t=e.querySelector("#merchLightbox"),s=t==null?void 0:t.querySelector("img"),i=t==null?void 0:t.querySelector(".merch-lightbox-close");let a=null;const n=r=>{var c,d;!t||!s||!i||(a=r,s.src=((c=r.querySelector("img"))==null?void 0:c.currentSrc)||r.dataset.zoom,s.alt=((d=r.querySelector("img"))==null?void 0:d.alt)||"Product preview",t.classList.add("show"),t.setAttribute("aria-hidden","false"),i.focus())},o=()=>{t!=null&&t.classList.contains("show")&&(t.classList.remove("show"),t.setAttribute("aria-hidden","true"),s==null||s.removeAttribute("src"),a!=null&&a.isConnected&&a.focus(),a=null)};e.querySelectorAll(".img-wrap").forEach(r=>{const c=()=>n(r);r.addEventListener("click",c),r.addEventListener("keydown",d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),c())})}),t==null||t.addEventListener("click",o),t==null||t.addEventListener("keydown",r=>{r.key==="Escape"?(r.preventDefault(),o()):r.key==="Tab"&&(r.preventDefault(),i==null||i.focus())})}const sw=Object.freeze(["female","male","nonbinary","undisclosed"]),Ip=Object.freeze({female:"Female",male:"Male",nonbinary:"Non-binary",undisclosed:"Prefer not to say"}),oc=()=>'<option value="">Choose…</option>'+sw.map(e=>`<option value="${e}">${Ip[e]}</option>`).join("");function an(e,t=""){const s="#/profile/"+encodeURIComponent(String(e));return t==="public"?s+"?view=public":s}function Ye(e){H(e||"#/profile")}function lc(e){return e.avatar?`<img class="avatar" src="${l(e.avatar)}" alt="" style="object-fit:cover" />`:`<div class="avatar">${l((e.username||"?")[0].toUpperCase())}</div>`}function ma(e,t){return t.length?`<div class="card"><h3>${l(e)}</h3>
    <ul class="list-plain">${t.map(s=>`<li><a href="${l(an(s.id))}"><span>${l(s.username)}</span></a>
           <a class="chip" href="${l(an(s.id))}">View</a></li>`).join("")}</ul></div>`:`<div class="card"><h3>${l(e)}</h3><p class="muted">None yet.</p></div>`}function iw(e){var f,v;const t=((f=e==null?void 0:e.parts)==null?void 0:f[1])||null,s=D(),i=ge()&&s.user&&s.user.authSource!=="backend"?null:s.user,{posts:a}=s,n=!!(t&&i&&t===i.id&&((v=e==null?void 0:e.query)==null?void 0:v.view)==="public"),o=!!t&&(!i||t!==i.id);if(o||n){const b=fs(t);if(!b&&ge()&&o)return L("Profile",`<section id="backendPublicProfile" data-handle="${l(t)}"><div class="card muted">Loading @${l(t)}…</div></section>`,{lead:"Persistent PIKK account profile"});if(!b)return L("Profile",`<div class="card muted">User not found.</div>
         <a class="btn" href="#/profile">Back</a>`);const y=a.filter(A=>A.userId===b.id),k=i&&!n&&(i.following||[]).includes(b.id),S=ll(b.id),E=gr(b.id),w=`
      <section class="pikk-profile-cover" aria-label="Public PIKK profile">
        <div class="pikk-profile-cover-inner">
          <span class="pikk-profile-cover-kicker">${ge()?"PIKK · LOCAL DEMO PROFILE":"PIKK · CREATOR PROFILE"}</span>
          ${lc(b)}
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
          ${n?'<a class="btn primary" href="#/profile">Edit profile</a>':i?`<button class="btn ${k?"ghost":"primary"}" id="pubFollow" data-uid="${l(b.id)}" data-on="${k?"1":"0"}">${k?"Unfollow":"Follow"}</button>`:'<a class="btn primary" href="#/profile">Sign in to follow</a>'}
          <a class="btn ghost" href="#/posts">Posts feed</a>${n?"":et(b.username||b.id)}
          ${n?"":'<a class="btn ghost" href="#/profile">My profile</a>'}
        </div>
      </section>
      <div class="card">
        <h3>Posts</h3>
        ${y.length?y.map(A=>`<div style="padding:8px 0;border-bottom:1px solid var(--line)">
                      <div class="muted" style="font-size:11px">${new Date(A.at).toLocaleString()}</div>
                      ${l(A.text)}
                      ${A.image?`<img src="${l(A.image)}" alt="" style="margin-top:8px;border-radius:12px;max-height:200px;object-fit:cover;width:100%" />`:""}
                    </div>`).join(""):'<p class="muted">No posts yet.</p>'}
      </div>
      ${ma("Followers",S)}
      ${ma("Following",E)}
    `;return L(b.username,w)}if(!i)return L("Profile",`
      <section class="pikk-profile-guest-hero" aria-label="Join PIKK">
        <p class="kicker">PIKK · YOUR PROFILE</p>
        <h2>Your space. Your people. <span>One PIKK.</span></h2>
        <p>Create your PIKK account or sign in to follow creators, post, message and use account tools.</p>
        <span class="chip">${ge()?"Account API configured · live availability not yet verified":"Account service configuration pending"}</span>
      </section>
      <div class="card">
        <p class="kicker">PIKK account</p>
        <h3>Create account</h3>
        <div class="field"><label>Display name</label><input id="signupDisplay" autocomplete="name" maxlength="60" /></div>
        <div class="field"><label>Username</label><input id="signupHandle" autocomplete="username" maxlength="30" placeholder="3–30 letters, numbers or _" /></div>
        <div class="field"><label>Email</label><input id="signupEmail" type="email" autocomplete="email" /></div>
        <div class="field"><label>Password</label><input id="signupPassword" type="password" autocomplete="new-password" minlength="10" placeholder="10+ chars · a letter + a number" /></div>
        <div class="field"><label for="signupGender">Gender</label><select id="signupGender" required>${oc()}</select><small class="muted">Chosen once at signup and cannot be changed later.</small></div>
        ${id()}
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
      </div>`,{lead:"Free PIKK fan profile · follow · posts · role apps · TEST MODE."});const r=a.filter(b=>b.userId===i.id),c=ll(i.id),d=gr(i.id),u=i.memberships||{};let m=`
    <section class="pikk-profile-cover" aria-label="Your PIKK profile">
      <div class="pikk-profile-cover-inner">
        <span class="pikk-profile-cover-kicker">PIKK · MY PROFILE</span>
        ${lc(i)}
        <div>
          <h2 style="margin:0">${l(i.username)}</h2>
          <p class="muted" style="margin:4px 0 0">${l(i.bio)}</p>
          <span class="chip">${i.authSource==="backend"?i.emailVerified?"Backend account · email verified":"Backend account · verification pending":"Legacy demo account"}</span>
          ${ge()?(()=>{const b=ju(In());return`<span class="chip" data-server-membership="chip"${b?"":" hidden"}>${l(b||"")}</span>`})():u.skeetPlus||u.backstage||u.innerCircle?`<span class="chip">${u.innerCircle?"Inner Circle":u.backstage?"Backstage":"PIKK+"}</span>`:""}
        </div>
      </div>
      <div class="stats pikk-profile-stats">
        <div><strong>${r.length}</strong><span>Posts</span></div>
        <div><strong>${(i.followers||[]).length}</strong><span>Followers</span></div>
        <div><strong>${(i.following||[]).length}</strong><span>Following</span></div>
      </div>
      <div class="row wrap pikk-profile-shortcuts">
        <a class="btn" href="#/posts">New post</a>
        <a class="btn" href="${l(an(i.id,"public"))}">Public view</a>
        <a class="btn" href="#/profile-shop">Profile Shop</a>
        <a class="btn" href="#/messages">Messages</a>
        ${i.authSource==="backend"&&!i.emailVerified?'<button class="btn ghost" id="resendVerifyBtn">Resend verification email</button>':""}
        <button class="btn ghost" id="signoutBtn">Sign out</button>
      </div>
    </section>

    <div class="card" id="editCard">
      <h3>Edit profile</h3>
      <div class="field"><label>Bio</label>
        <textarea id="editBio" maxlength="280">${l(i.bio||"")}</textarea></div>
      <div class="field"><label>Avatar URL</label>
        <input id="editAvatar" placeholder="/brand/… or https://…" value="${l(i.avatar||"")}" /></div>
      <button class="btn primary" id="saveProfile">Save</button>
    </div>

    <div class="card">
      <h3>Your posts</h3>
      ${r.length?r.map(b=>`<div style="padding:8px 0;border-bottom:1px solid var(--line)">
                    <div class="muted" style="font-size:11px">${new Date(b.at).toLocaleString()}</div>
                    ${l(b.text)}
                  </div>`).join(""):'<p class="muted">No posts yet.</p>'}
    </div>

    ${ma("Followers",c)}
    ${ma("Following",d)}

    <div class="card">
      <h3>Roles &amp; membership</h3>
      <p class="muted" style="margin:0 0 8px">Clipper campaigns, Live creator tools, brand ads, or PIKK+ / Backstage / Inner Circle for Vault access.</p>
      <a class="btn block" href="#/clippers">Apply as Clipper <span class="badge-cs badge-cs-inline">Coming Soon</span></a>
      <a class="btn block" href="#/signup" style="margin-top:8px">Other creator roles</a>
      <a class="btn block" href="#/music" style="margin-top:8px">Music &amp; Vault membership</a>
    </div>

    ${Fi()?`<div class="card">
      <h3>Demo Admin · DEV ONLY</h3>
      <p class="muted" style="font-size:12px">Sets <code>user.role='admin'</code> in localStorage <code>dbs_v1</code>. Dev builds without a backend only; real admin is staff-only.</p>
      <div class="row wrap" style="margin-top:8px">
        <span class="chip">${te()?"role=admin":"role=fan"}</span>
        <button class="btn ${te()?"ghost":"primary"}" id="toggleAdmin">${te()?"Revoke admin":"Enable Demo Admin"}</button>
        <a class="btn" href="#/admin">Open Admin</a>
      </div>
    </div>`:""}
  `;const p=`<div class="card" id="accountGenderCard">
      <h3>Account gender</h3>
      <p id="accountGenderValue"><span class="chip">Loading…</span></p>
      <p class="muted" style="font-size:12px">Chosen at signup and saved on the PIKK server. It cannot be changed. If it was entered by mistake, contact <a href="#/support">Support</a>.</p>
      <div id="accountGenderLegacy" hidden>
        <p class="muted" style="font-size:12px">Your account was created before gender was asked at signup. You can set it once; it locks immediately.</p>
        <div class="row wrap" style="gap:8px"><select id="accountGender" aria-label="Account gender">${oc()}</select><button type="button" class="btn" id="saveAccountGender">Set once</button></div>
      </div></div>`;return m+=p,L("Profile",m)}function aw(e){var s,i,a,n,o,r,c,d;const t=e.querySelector("#backendPublicProfile");if(t&&ge()){const u=t.dataset.handle||"";Vs.publicProfile(u).then(m=>{var b,y,k;const p=m==null?void 0:m.user;if(!(p!=null&&p.handle))throw new Error("User not found");const f=p.avatar_url?`<img class="avatar" src="${l(p.avatar_url)}" alt="" style="object-fit:cover" />`:`<div class="avatar">${l((p.display_name||p.handle||"?")[0].toUpperCase())}</div>`,v=((b=D().user)==null?void 0:b.authSource)==="backend"&&((y=D().user)==null?void 0:y.handle)&&D().user.handle.toLowerCase()!==String(p.handle).toLowerCase();t.innerHTML=`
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
        </section>`,(k=e.querySelector("#backendPubFollow"))==null||k.addEventListener("click",async S=>{const E=S.currentTarget;try{const{postsApi:w}=await Aa(async()=>{const{postsApi:A}=await Promise.resolve().then(()=>py);return{postsApi:A}},void 0);await w.follow(E.dataset.handle),g("Following @"+E.dataset.handle),E.textContent="Following",E.disabled=!0}catch(w){g((w==null?void 0:w.code)==="email_unverified"?"Verify your email before following":(w==null?void 0:w.message)||"Could not follow")}})}).catch(m=>{t.innerHTML=`<div class="card muted">${l((m==null?void 0:m.status)===404?"User not found":(m==null?void 0:m.message)||"Could not load profile")}<br/><a class="btn" href="#/profile">Back</a></div>`})}if(Aa(()=>Promise.resolve().then(()=>qr),void 0).then(async u=>{const m=e.querySelector("#accountGenderValue");if(m){if(!u.isVerificationApiConfigured()){m.innerHTML='<span class="chip">Account server not connected</span>';return}try{const p=await u.verificationApi.getGender();p!=null&&p.gender?m.innerHTML=`<span class="chip">${l(Ip[p.gender]||p.gender)} · locked</span>`:(m.innerHTML='<span class="chip">Not set</span>',e.querySelector("#accountGenderLegacy").hidden=!1)}catch{m.innerHTML='<span class="chip">Sign in to see</span>'}}}),(s=e.querySelector("#saveAccountGender"))==null||s.addEventListener("click",async()=>{var m;const u=(m=e.querySelector("#accountGender"))==null?void 0:m.value;if(u&&confirm("Gender can only be set once and cannot be changed. Continue?"))try{await(await Aa(()=>Promise.resolve().then(()=>qr),void 0)).verificationApi.setGender(u),g("Saved · locked"),Ye("#/profile")}catch(p){g((p==null?void 0:p.code)==="gender_locked"?"Gender is locked. Contact Support if it was entered by mistake.":(p==null?void 0:p.code)==="api_not_configured"?"Account server not connected yet":(p==null?void 0:p.message)||"Could not save")}}),ge()){const u=D().user;if(u&&u.authSource!=="backend"&&ls(),!u||u.authSource==="backend"){const m=$t();_e.me().then(p=>{de(m)&&p!=null&&p.user&&(Is(p.user),Ca(p.user),Ga(),(!u||u.id!==p.user.id||!u.emailVerified==!p.user.email_verified)&&Ye("#/profile"))}).catch(p=>{if(de(m)){if(ds(),(p==null?void 0:p.status)===401&&(u==null?void 0:u.authSource)==="backend"){ls(),Ye("#/profile");return}(p==null?void 0:p.status)!==401&&console.warn("PIKK auth session check failed",p)}})}}(i=e.querySelector("#signupAccountBtn"))==null||i.addEventListener("click",async()=>{var p,f,v,b,y,k,S,E,w;const u=((p=e.querySelector("#signupGender"))==null?void 0:p.value)||"";if(!u){g("Choose your gender. It cannot be changed later.");return}const m=xa();try{const A=await _e.signup({gender:u,displayName:(v=(f=e.querySelector("#signupDisplay"))==null?void 0:f.value)==null?void 0:v.trim(),handle:(y=(b=e.querySelector("#signupHandle"))==null?void 0:b.value)==null?void 0:y.trim(),email:(S=(k=e.querySelector("#signupEmail"))==null?void 0:k.value)==null?void 0:S.trim(),password:((E=e.querySelector("#signupPassword"))==null?void 0:E.value)||""});if(!de(m))return;xa(),Is(A.user),Ca(A.user),g((w=A.user)!=null&&w.email_verified?"Account created":"Account created · email verification pending"),Ye("#/profile")}catch(A){g((A==null?void 0:A.message)||"Could not create account")}}),(a=e.querySelector("#loginAccountBtn"))==null||a.addEventListener("click",async()=>{var u,m,p;try{await _e.login({email:(m=(u=e.querySelector("#loginEmail"))==null?void 0:u.value)==null?void 0:m.trim(),password:((p=e.querySelector("#loginPassword"))==null?void 0:p.value)||""});const f=xa(),v=await _e.me();if(!de(f))return;Is(v.user),Ca(v.user),Ga(),g("Signed in"),Ye("#/profile")}catch(f){g((f==null?void 0:f.message)||"Could not sign in")}}),(n=e.querySelector("#resendVerifyBtn"))==null||n.addEventListener("click",async()=>{var u;try{const m=await _e.resendVerification(),p=(u=m==null?void 0:m.verification)==null?void 0:u.delivery;g(p==="email_sent"?"Verification email sent":p==="already_verified"?"Email is already verified":p==="email_provider_not_configured"?"Verification email service is not configured yet":p==="email_send_failed"?"Verification email could not be sent":"Verification request created")}catch(m){g((m==null?void 0:m.message)||"Could not resend verification email")}}),(o=e.querySelector("#signoutBtn"))==null||o.addEventListener("click",async()=>{if(!ge()){ds(),ls(),g("Signed out"),Ye("#/profile");return}const{message:u}=await cu();g(u),Ye("#/profile")}),(r=e.querySelector("#saveProfile"))==null||r.addEventListener("click",async()=>{var v,b;const u=D().user,m=((v=e.querySelector("#editBio"))==null?void 0:v.value)||"",p=((b=e.querySelector("#editAvatar"))==null?void 0:b.value)||"";if((u==null?void 0:u.authSource)==="backend"&&ge()){try{const y=await Vs.updateProfile({displayName:u.username||u.handle,bio:m,avatarUrl:p});Is(y.user),g("Profile saved to PIKK"),Ye("#/profile")}catch(y){g((y==null?void 0:y.message)||"Could not save profile")}return}if(Am({bio:m,avatar:p}).error)return g("Sign in required");g("Profile saved locally"),Ye("#/profile")}),(c=e.querySelector("#pubFollow"))==null||c.addEventListener("click",u=>{const m=u.currentTarget,p=m.dataset.uid,f=m.dataset.on==="1";if((f?fn(p):hn(p)).error)return g("Sign in to follow");g(f?"Unfollowed":"Following"),Ye(an(p))}),(d=e.querySelector("#toggleAdmin"))==null||d.addEventListener("click",()=>{const u=!te();if(gn(u).error)return g("Sign in required");g(u?"Demo Admin enabled":"Admin revoked"),Ye("#/profile")})}const nw="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Pp(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||nw).replace(/\/$/,"")}function rw(){return!!Pp()}const ow=Object.freeze(["user","post","message","live","room","listing","dating_profile","roast"]),sa=Object.freeze(["csam","ncii","self_harm","threat","underage","harassment","hate","sexual","violence","impersonation","fraud","copyright","spam","other"]),lw="Saved on this device only (demo). Not sent to PIKK moderators.",cw="Hidden on this device only (demo). This does not block them across PIKK.";async function lr(e,{method:t="GET",body:s}={}){var o,r;const i=Pp();if(!i){const c=new Error("PIKK API is not configured");throw c.code="api_not_configured",c}const a=await fetch(i+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await a.json()}catch{}if(!a.ok){const c=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${a.status})`);throw c.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",c.status=a.status,c}return n}function dw({targetType:e,targetId:t,category:s,details:i}={}){return ow.includes(e)?!t||String(t).length>64?"invalid_target_id":sa.includes(s)?i!=null&&String(i).length>2e3?"details_too_long":null:"invalid_category":"invalid_target_type"}const nn={report:({targetType:e,targetId:t,category:s,details:i})=>{const a=dw({targetType:e,targetId:t,category:s,details:i});if(a)return Promise.reject(Object.assign(new Error(a),{code:"validation_failed"}));const n={target_type:e,target_id:String(t),category:s};return i&&(n.details=String(i)),lr("/reports",{method:"POST",body:n})},block:e=>lr("/blocks",{method:"POST",body:{handle:String(e||"").replace(/^@/,"")}}),listReports:()=>lr("/reports")};function cc(e){switch(e==null?void 0:e.code){case"duplicate_report":return"You already have an open report on this.";case"rate_limited":return"Too many reports right now. Try again later.";case"email_unverified":return"Verify your email before reporting or blocking.";case"unauthenticated":return"Sign in to report or block.";default:return(e==null?void 0:e.message)||"Something went wrong."}}const uw=/^[A-Za-z0-9_]{3,30}$/;function Un(e){const t=String(e||"").trim().replace(/^@/,"");return uw.test(t)?t:""}function pw(e){var t;return!!Un(e)&&rw()&&((t=D().user)==null?void 0:t.authSource)==="backend"}const mw={csam:"Child sexual abuse material",ncii:"Non-consensual intimate imagery",self_harm:"Self-harm",threat:"Threat",underage:"Underage user",harassment:"Harassment",hate:"Hate",sexual:"Sexual content",violence:"Violence",impersonation:"Impersonation",fraud:"Fraud / scam",copyright:"Copyright",spam:"Spam",other:"Other"},dc="Choose a report category first.";function zo(e="data-report-category"){return`<select ${e} class="pikk-safety-tap" aria-label="Report category" required><option value="" selected>Report reason…</option>${sa.map(t=>`<option value="${t}">${mw[t]||t}</option>`).join("")}</select>`}function hw(e){return sa.includes(e)}function Ei(e,t,{notify:s=g,details:i="Reported from Messages",category:a=""}={}){const n=Un(t);if(e==="report"&&!hw(a))return s(dc),Promise.resolve(dc);if(!pw(n)){const r=e==="block"?"Blocked · "+cw:"Reported · stub (Guidelines §13) · "+lw;return s(r),Promise.resolve(r)}return(e==="block"?nn.block(n).then(()=>"Blocked across PIKK",r=>"Hidden here only — server block failed: "+cc(r)):nn.report({targetType:"user",targetId:n,category:a,details:i}).then(()=>"Report sent to PIKK moderators",r=>"Report not sent: "+cc(r))).then(r=>(s(r),r))}function fw(e,{selfHandle:t=""}={}){const s=Un(e==null?void 0:e.handle);if(!s)return'<div class="card muted">User not found.</div>';const i=t&&t.toLowerCase()===s.toLowerCase();return`<section class="card pikk-server-user" data-server-user="${l(s)}">
    <h2 style="margin:0">${l(e.display_name||s)}</h2>
    <p class="muted" style="margin:4px 0">@${l(s)} <span class="chip">PIKK account</span></p>
    ${e.bio?`<p>${l(e.bio)}</p>`:""}
    ${i?"":`<div class="row wrap" style="gap:6px;margin-top:8px">
      ${et(s)}
      <button type="button" class="btn primary" data-user-message="${l(s)}">Message</button>
      <button type="button" class="btn ghost pikk-safety-tap" data-user-flag="block" data-peer-handle="${l(s)}">Block</button>
      ${zo("data-report-category")}
      <button type="button" class="btn ghost danger pikk-safety-tap" data-user-flag="report" data-peer-handle="${l(s)}">Report</button>
    </div>`}
  </section>`}function gw(e){var s;const t=Un((s=e==null?void 0:e.query)==null?void 0:s.h);return Rn()?D().user?t?L("Profile",`<div id="serverUserHost" data-handle="${l(t)}"><div class="card muted">Loading @${l(t)}…</div></div>`):L("Profile",'<div class="card muted">User not found.</div>'):L("Profile",'<div class="card"><a class="btn primary" href="#/profile">Sign in to view PIKK profiles</a></div>'):L("Profile",'<div class="card muted">PIKK user profiles need the PIKK server, which is not connected in this build.</div>')}function vw(e){e.querySelectorAll("[data-user-flag]").forEach(t=>t.addEventListener("click",()=>{var s;return Ei(t.dataset.userFlag==="block"?"block":"report",t.dataset.peerHandle,{details:"Reported from profile",category:((s=e.querySelector("[data-report-category]"))==null?void 0:s.value)||""})})),e.querySelectorAll("[data-user-message]").forEach(t=>t.addEventListener("click",async()=>{try{const s=await Nt.start(t.dataset.userMessage);H("#/messages?t="+encodeURIComponent(s.conversation.id))}catch(s){g((s==null?void 0:s.code)==="email_unverified"?"Verify your email before starting messages":(s==null?void 0:s.message)||"Could not start conversation")}}))}async function bw(e){var s;const t=e.querySelector("#serverUserHost");if(t)try{const i=await Le.user(t.dataset.handle);t.innerHTML=fw(i.user,{selfHandle:((s=D().user)==null?void 0:s.handle)||""}),vw(t)}catch(i){t.innerHTML=(i==null?void 0:i.status)===404?'<div class="card muted">User not found.</div>':`<div class="card muted">Could not load profile: ${l((i==null?void 0:i.message)||"Unknown error")}</div>`}}function yw(e){var s;const t=((s=e==null?void 0:e.query)==null?void 0:s.token)||"";return t?ge()?L("Verify email",`<div class="card" id="verifyEmailCard" data-token="${l(t)}"><h3>Verify your PIKK email</h3><p class="muted" id="verifyEmailStatus">Checking your verification link…</p><a class="btn" href="#/profile">Back to Profile</a></div>`):L("Verify email",'<div class="card"><h3>Account service not connected</h3><p class="muted">PIKK cannot verify this link until the production API endpoint is configured.</p><a class="btn" href="#/profile">Back to Profile</a></div>'):L("Verify email",'<div class="card"><h3>Verification link missing</h3><p class="muted">This verification link does not contain a token. Request a new verification email once email delivery is enabled.</p><a class="btn" href="#/profile">Back to Profile</a></div>')}function kw(e){const t=e.querySelector("#verifyEmailCard");if(!t)return;const s=e.querySelector("#verifyEmailStatus"),i=t.dataset.token||"";_e.verifyEmail(i).then(async()=>{try{const a=$t(),n=await _e.me();n!=null&&n.user&&de(a)&&Is(n.user)}catch{}s&&(s.textContent="Email verified. Your PIKK account is ready.")}).catch(a=>{s&&(s.textContent=(a==null?void 0:a.message)||"This verification link is invalid or expired.")})}function ww(){return ge()?L("Reset password",`<div class="card">
      <p class="kicker">PIKK account</p>
      <h3>Forgot password</h3>
      <p class="muted">Enter your account email. If it matches a PIKK account, we send reset instructions. The response is the same either way.</p>
      <div class="field"><label for="forgotEmail">Email</label><input id="forgotEmail" type="email" autocomplete="email" /></div>
      <button class="btn primary block" id="forgotSubmit" type="button">Send reset link</button>
      <p class="muted" id="forgotStatus" style="margin:10px 0 0" hidden></p>
      <a class="btn ghost" href="#/profile" style="margin-top:12px">Back to Sign in</a>
    </div>`,{lead:"Secure password recovery"}):L("Reset password",'<div class="card"><h3>Account service not connected</h3><p class="muted">Password reset needs the PIKK API.</p><a class="btn" href="#/profile">Back to Profile</a></div>')}function Sw(e){var t;(t=e.querySelector("#forgotSubmit"))==null||t.addEventListener("click",async()=>{var a,n;const s=((n=(a=e.querySelector("#forgotEmail"))==null?void 0:a.value)==null?void 0:n.trim())||"",i=e.querySelector("#forgotStatus");try{const o=await _e.forgotPassword(s);i&&(i.hidden=!1,i.textContent=(o==null?void 0:o.message)||"If an account exists for that email, password reset instructions were sent."),g("Request received")}catch(o){g((o==null?void 0:o.message)||"Could not start password reset")}})}function $w(){try{if(!String(location.hash||"").includes("token="))return;history.replaceState(null,"",`${location.pathname}${location.search}#/reset-password`)}catch{}}function Ew(e){var s;const t=((s=e==null?void 0:e.query)==null?void 0:s.token)||"";return t?ge()?L("Reset password",`<div class="card" id="resetPasswordCard" data-token="${l(t)}">
      <p class="kicker">PIKK account</p>
      <h3>Choose a new password</h3>
      <div class="field"><label for="resetPasswordInput">New password</label><input id="resetPasswordInput" type="password" autocomplete="new-password" minlength="10" placeholder="10+ chars · a letter + a number" /></div>
      <button class="btn primary block" id="resetSubmit" type="button">Update password</button>
      <p class="muted" id="resetStatus" style="margin:10px 0 0" hidden></p>
    </div>`,{lead:"Secure password recovery"}):L("Reset password",'<div class="card"><h3>Account service not connected</h3><p class="muted">PIKK cannot reset this password until the API endpoint is configured.</p><a class="btn" href="#/profile">Back to Profile</a></div>'):L("Reset password",'<div class="card"><h3>Reset link missing</h3><p class="muted">This reset link does not contain a token. Request a new one from Profile.</p><a class="btn" href="#/forgot-password">Forgot password</a></div>')}function xw(e){var i;const t=e.querySelector("#resetPasswordCard");if(!t)return;const s=t.dataset.token||"";t.removeAttribute("data-token"),$w(),(i=e.querySelector("#resetSubmit"))==null||i.addEventListener("click",async()=>{var o;const a=((o=e.querySelector("#resetPasswordInput"))==null?void 0:o.value)||"",n=e.querySelector("#resetStatus");try{const r=await _e.resetPassword({token:s,password:a});ds(),ls(),n&&(n.hidden=!1,n.textContent=(r==null?void 0:r.message)||"Password updated. Sign in with your new password."),g("Password updated"),setTimeout(()=>H("#/profile"),800)}catch(r){g((r==null?void 0:r.message)||"Could not reset password"),n&&(n.hidden=!1,n.textContent=(r==null?void 0:r.message)||"This reset link is invalid or expired.")}})}function uc(){H("#/clippers")}const Cw={pending:"Pending",approved:"Approved",rejected:"Rejected",waitlisted:"Waitlisted"};function Aw(){const{clipperApps:e,user:t}=D(),s=e.length,i=e.filter(o=>o.status==="approved").length,a=e.filter(o=>o.status==="pending").length,n=`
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
        <div><span>Pending review</span><strong>${a}</strong><small>Demo review queue</small></div>
        <div><span>Approved</span><strong>${i}</strong><small>Demo status only</small></div>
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
                <span class="chip">${l(Cw[o.status]||o.status)}</span>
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
  `;return L("Clippers",n,{lead:"Apply → admin approve → paid campaigns & tracked links."})}function Tw(e){var t;(t=e.querySelector("#cSubmit"))==null||t.addEventListener("click",()=>{var a,n,o,r,c,d,u,m,p,f,v,b,y,k,S,E,w,A,M;const s=(n=(a=e.querySelector("#cName"))==null?void 0:a.value)==null?void 0:n.trim(),i=(r=(o=e.querySelector("#cEmail"))==null?void 0:o.value)==null?void 0:r.trim();if(!s||!i)return g("Name and email required");Mm({name:s,email:i,age:(c=e.querySelector("#cAge"))==null?void 0:c.value,tiktok:(d=e.querySelector("#cTiktok"))==null?void 0:d.value,instagram:(u=e.querySelector("#cIg"))==null?void 0:u.value,youtube:(m=e.querySelector("#cYt"))==null?void 0:m.value,x:(p=e.querySelector("#cX"))==null?void 0:p.value,facebook:(f=e.querySelector("#cFb"))==null?void 0:f.value,followers:(v=e.querySelector("#cFollowers"))==null?void 0:v.value,views:(b=e.querySelector("#cViews"))==null?void 0:b.value,avgViews:(y=e.querySelector("#cAvgViews"))==null?void 0:y.value,engagement:(k=e.querySelector("#cEngage"))==null?void 0:k.value,frequency:(S=e.querySelector("#cFreq"))==null?void 0:S.value,niche:(E=e.querySelector("#cNiche"))==null?void 0:E.value,samples:(w=e.querySelector("#cSamples"))==null?void 0:w.value,analyticsNotes:(A=e.querySelector("#cAnalytics"))==null?void 0:A.value,applicantUserId:((M=D().user)==null?void 0:M.id)||null}),g("Application saved for admin review"),uc()}),e.querySelectorAll(".clip-status").forEach(s=>{s.addEventListener("click",()=>{od(s.dataset.id,s.dataset.status),g("Marked "+s.dataset.status),uc()})})}const Iw={rose:"🌹","big-love":"💖","turn-up":"🔥","cash-rain":"💵","bottle-pop":"🍾","money-gun":"💸","diamond-drip":"💎","foreign-whip":"🚗",helicopter:"🚁","private-jet":"✈️","dbs-crown":"👑","dbs-universe":"🌌","battle-win":"✅","battle-crown":"👑","battle-vs":"⚔️","battle-fire":"🔥"},Pw={rose:"/gifts/rose.svg","big-love":"/gifts/big-love.svg","turn-up":"/gifts/turn-up.svg","cash-rain":"/gifts/cash-rain.svg","bottle-pop":"/gifts/bottle-pop.svg","money-gun":"/gifts/money-gun.svg","diamond-drip":"/gifts/diamond-drip.svg","foreign-whip":"/gifts/foreign-whip.svg",helicopter:"/gifts/helicopter.svg","private-jet":"/gifts/private-jet.svg","dbs-crown":"/gifts/dbs-crown.svg","dbs-universe":"/gifts/dbs-universe.svg","battle-win":"/gifts/battle-win.svg","battle-crown":"/gifts/battle-crown.svg","battle-vs":"/gifts/battle-vs.svg","battle-fire":"/gifts/battle-fire.svg"},pc="gift-sticker";function ha(e){return String(e??"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}function Mw(e,t){return t&&typeof t=="object"&&t.className?t.className:`${pc} ${pc}--${e}`}function Bi(e,t={}){const s=String(e||""),i=Mw(s||"unknown",t),a=Iw[s]||"🎁",n=Pw[s]||null;return n?{src:n,className:i,emoji:a,html:`<img class="${ha(i)}" src="${ha(n)}" alt="" width="48" height="48" decoding="async" draggable="false" data-gift-slug="${ha(s)}" />`}:{src:null,className:i,emoji:a,html:`<span class="${ha(i)} gift-sticker--emoji" aria-hidden="true">${a}</span>`}}function zt(e,t){return Bi(e,t&&typeof t=="object"&&typeof t!="function"?t:{}).html}const Gn=Object.freeze([{id:"women",title:"Women's Rooms",icon:"💗",description:"Conversations, style, wellness, business and community",names:["Ladies Lounge","Girl Talk","Tea Time","What's the Word?","Who Did What?","Beauty Bar","Girls' Night In","Love & Standards","Boss Ladies","Fashion & Fits","Ladies Only Live","Women in Business","Women's Mental Wellness","Dating From Her Side","The Hustle Room: Women"]},{id:"men",title:"Men's Rooms",icon:"🫱🏻‍🫲🏿",description:"Brotherhood, relationships, business, wellness and hobbies",names:["The Man Cave","The Barbershop","Fellas' Night","Men's Corner","Men in Business","Cars & Motors","Fitness & Brotherhood","Fatherhood","Men's Mental Wellness","Dating From His Side","Sports Debate","Gaming Brotherhood","Men's Style","The Hustle Room","Brotherhood & Mentorship"]},{id:"coed",title:"Coed Communities",icon:"🌐",description:"Shared conversations, learning and networking for everyone",names:["Let's Talk","The Hangout","Business Connect & Wealth Academy","Couples Corner","Conspiracy Room","Game Room","Why Are You Single?","What Are You Looking For?","Single & Ready to Mingle","City Connect"]},{id:"dating",title:"Singles & Dating",icon:"💘",description:"Opt-in conversations, introductions and relationship topics",names:["Looking for My Match","The Flirt Zone","Speed Connections","Poly Connections","Date Night Live","Love & Advice"]},{id:"sports",title:"Sports",icon:"🏆",description:"A separate place for every major sport",names:["Sports Central","Basketball","Football","Soccer","Baseball","Hockey","Tennis","Golf","Boxing & MMA","Motorsports","Track & Field","Volleyball","Wrestling"]},{id:"talent",title:"Music & Talent",icon:"🎙️",description:"Rappers, singers, bands, producers and city competitions",names:["The Booth","Producer Room","The Stage","City Takeover"]},{id:"news",title:"News & Innovation",icon:"📰",description:"World events, markets and new ideas",names:["World News","Economy & Markets","Startups & Innovation","Tech Talk","Money Talk"]},{id:"general",title:"General Live",icon:"📡",description:"IRL, gaming, shows, comedy, food, fitness and more",names:["Just Chatting","Gaming","Music","IRL","Sports","Creative","Podcasts & Talk Shows","Food & Cooking","Fitness","Beauty & Fashion","Business & Money Talk","Dating & Connections","Education","News & Commentary","Comedy & Entertainment","Comedy & Roast Battles","Creator Spotlight","Documentaries","Reactions & Commentary","Watch Parties","Travel & Adventure","Science & Technology","Art & Design","Parenting & Family","Cars & Customs","Music Production","DIY & Tutorials"]}]);function Lw(e,t=""){if(e!=="channels")return"#/live?tab="+encodeURIComponent(e);const s=String(t||"").trim();return s?"#/live?tab=channels&category="+encodeURIComponent(s):"#/live"}function _w(e,t){const s=new Map(e.map(c=>[c[0],c])),i=new Set,a=([c,d,u])=>{const m=c==="Comedy & Roast Battles",p=m?"#/roast-arena":"#/live?tab=channels&category="+encodeURIComponent(c),f=m?"Preview Roast Arena":"Browse channels",v=m?"preview Roast Arena (coming soon)":"browse channels";return'<a class="live-cat-card pikk-live-room-card" href="'+p+'" aria-label="'+t(c)+": "+v+'"><span class="pikk-live-room-emoji" aria-hidden="true">'+t(u)+"</span><strong>"+t(c)+'</strong><p class="muted">'+t(d)+'</p><span class="pikk-live-room-action">'+f+' <span aria-hidden="true">›</span></span></a>'},n=[...Gn].sort((c,d)=>+(d.id==="general")-+(c.id==="general")).map(c=>{const d=c.names.map(u=>s.get(u)).filter(Boolean);return d.forEach(u=>i.add(u[0])),'<details class="pikk-live-directory-group" id="pikk-live-group-'+c.id+'"'+(c.id==="coed"||c.id==="general"?" open":"")+'><summary class="pikk-live-directory-summary"><span class="pikk-live-directory-icon" aria-hidden="true">'+c.icon+'</span><span class="pikk-live-directory-label"><strong>'+t(c.title)+"</strong><small>"+t(c.description)+'</small></span><span class="pikk-live-directory-count">'+d.length+' topics</span><span class="pikk-live-directory-chevron" aria-hidden="true">⌄</span></summary><div class="live-cat-cards pikk-live-directory-cards">'+d.map(a).join("")+"</div></details>"}),o=e.filter(c=>!i.has(c[0]));return o.length&&n.push('<details class="pikk-live-directory-group" open><summary class="pikk-live-directory-summary"><span class="pikk-live-directory-icon" aria-hidden="true">✨</span><span class="pikk-live-directory-label"><strong>More Live</strong><small>Additional topics</small></span><span class="pikk-live-directory-count">'+o.length+' topics</span><span class="pikk-live-directory-chevron" aria-hidden="true">⌄</span></summary><div class="live-cat-cards pikk-live-directory-cards">'+o.map(a).join("")+"</div></details>"),'<div class="pikk-live-directory" role="region" aria-label="Live category groups">'+('<div class="card pikk-live-room-search" style="margin-bottom:4px"><label for="liveRoomSearch"><strong>Find a Live topic</strong></label><div class="row wrap" style="gap:8px;margin-top:8px"><input id="liveRoomSearch" type="search" autocomplete="off" placeholder="Search '+e.length+' topics" aria-describedby="liveRoomSearchStatus" style="width:auto;flex:1 1 220px;min-width:0"><button type="button" id="liveRoomSearchClear" class="btn ghost" hidden style="display:none">Clear</button></div><p class="muted small" id="liveRoomSearchStatus" role="status" aria-live="polite">Browse '+e.length+" topics · these filter channels, not hosted rooms.</p></div>")+n.join("")+"</div>"}function Dw(e,t){return String(e).toLocaleLowerCase().includes(String(t).trim().toLocaleLowerCase())}function Ow(e){const t=e.querySelector("#liveRoomSearch"),s=e.querySelector("#liveRoomSearchClear"),i=e.querySelector("#liveRoomSearchStatus"),a=[...e.querySelectorAll(".pikk-live-directory-group")];if(!t||!s||!i||!a.length)return;let n=null;const o=()=>{const c=t.value.trim();c&&n===null&&(n=a.map(u=>u.open));let d=0;for(const u of a){let m=0;u.querySelectorAll(".pikk-live-room-card").forEach(f=>{var k,S;const v=((k=f.querySelector("strong"))==null?void 0:k.textContent)||"",b=((S=f.querySelector("p"))==null?void 0:S.textContent)||"",y=Dw(v+" "+b,c);f.style.display=y?"":"none",y&&m++}),u.style.display=!c||m?"":"none";const p=u.querySelector(".pikk-live-directory-count");if(p){const f=u.querySelectorAll(".pikk-live-room-card").length;p.textContent=c?m+" of "+f+" topics":f+" topics"}c&&m&&(u.open=!0),d+=m}!c&&n!==null&&(a.forEach((u,m)=>{u.open=n[m]}),n=null),s.hidden=!c,s.style.display=c?"":"none",i.textContent=c?d+" matching topic"+(d===1?"":"s")+" · channel discovery only.":"Browse "+d+" topics · these filter channels, not hosted rooms."},r=()=>{t.value="",o(),t.focus()};t.addEventListener("input",o),t.addEventListener("keydown",c=>{c.key==="Escape"&&t.value&&(c.preventDefault(),r())}),s.addEventListener("click",r),o()}const qw=3e4,Rw=6e4,Kw=Object.freeze([["rose",1],["turn-up",5],["diamond-drip",10]]),vi="Demo viewer (placeholder)";function mc({gifter:e,giftPts:t=1,now:s=Date.now()}){return{status:"open",gifter:String(e),giftPts:t,openedAt:s,expiresAt:s+qw,challenger:null}}function Nw(e,t=Date.now()){return!!e&&e.status==="open"&&t<e.expiresAt}function hc(e,t,s=Date.now()){return e?e.status!=="open"?{ok:!1,reason:"taken",window:e}:s>=e.expiresAt?{ok:!1,reason:"expired",window:{...e,status:"expired"}}:String(t)===e.gifter?{ok:!1,reason:"self",window:e}:{ok:!0,window:{...e,status:"accepted",challenger:String(t)},battle:Bw(e.gifter,t,s,e.giftPts)}:{ok:!1,reason:"none"}}function Bw(e,t,s=Date.now(),i=0){return{a:{name:String(e),total:i},b:{name:String(t),total:0},startedAt:s,endsAt:s+Rw}}function Mp(e,t=Date.now()){return Math.max(0,e.endsAt-t)}function Ps(e,t=Date.now()){return Mp(e,t)===0}function jw(e,t,s,i=Date.now()){return Ps(e,i)||!["a","b"].includes(t)||!(s>0)?e:{...e,[t]:{...e[t],total:e[t].total+s}}}function Wo(e){if(e.a.total===e.b.total)return{result:"tie",name:null};const t=e.a.total>e.b.total?e.a:e.b;return{result:e.a.total>e.b.total?"a":"b",name:t.name}}function Fw(e,t=!1){var n,o;const s=Math.max(0,Number((n=e==null?void 0:e.a)==null?void 0:n.total)||0),i=Math.max(0,Number((o=e==null?void 0:e.b)==null?void 0:o.total)||0),a=Wo(e);return!t||a.result==="tie"?{a:s,b:i,pot:s+i,winnerTakesAll:!!t&&a.result!=="tie",tie:a.result==="tie"}:a.result==="a"?{a:s+i,b:0,pot:s+i,winnerTakesAll:!0,tie:!1}:{a:0,b:s+i,pot:s+i,winnerTakesAll:!0,tie:!1}}const Uw=24*36e5,Gw=24*36e5,Lp=10,fc=()=>({results:[]});function Vw(e,t,s=Date.now()){const i=Wo(t),a={a:t.a.name,b:t.b.name,aTotal:t.a.total,bTotal:t.b.total,winner:i.name,at:s};return{results:[...(e==null?void 0:e.results)||[],a].slice(-500)}}function Vn(e,t,s=Date.now()){return((e==null?void 0:e.results)||[]).some(i=>i.winner===t&&s-i.at<Uw&&s>=i.at)}function Hw(e,t){let s=0,i=0,a=0;for(const n of(e==null?void 0:e.results)||[])n.a!==t&&n.b!==t||(n.winner?n.winner===t?s++:i++:a++);return{w:s,l:i,t:a}}const gc=e=>Math.floor(e/Gw);function _p(e,t=Date.now()){const s=gc(t),i=new Map;for(const a of(e==null?void 0:e.results)||[]){if(!a.winner||gc(a.at)!==s)continue;const n=a.winner===a.a?a.aTotal:a.bTotal,o=i.get(a.winner)||{name:a.winner,gifts:0,wins:0};o.gifts+=n,o.wins+=1,i.set(a.winner,o)}return[...i.values()].sort((a,n)=>n.gifts-a.gifts||n.wins-a.wins||a.name.localeCompare(n.name)).map((a,n)=>({rank:n+1,...a}))}const zw=(e,t=Date.now())=>_p(e,t).slice(0,Lp);function Ww(e){const t=e-1;return{col:Math.floor(t/2)+1,row:t%2+1}}const Dp="pikk_gb_records_v1";function ti(){try{return JSON.parse(localStorage.getItem(Dp))||fc()}catch{return fc()}}function Yw(e){try{localStorage.setItem(Dp,JSON.stringify(e))}catch{}}const Se=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Hn(e,t=ti(),s=Date.now()){const i=Vn(t,e,s)?' <span class="pikk-gb-badge" title="Battle Winner · 24h · TEST MODE">🏆 Battle Winner</span>':"";return`<button type="button" class="pikk-gb-name" data-gb-name="${Se(e)}">${Se(e)}</button>${i}`}function Op(e){return`<div class="pikk-gb-strip" data-gb-strip="${Se(e)}" hidden></div>`}function Jw(e,t){const s=zw(e,t);if(!s.length)return"";const i=s.map(n=>{const o=Ww(n.rank);return`<button type="button" class="pikk-gb-wchip" data-gb-open-list style="grid-column:${o.col};grid-row:${o.row}" aria-label="#${n.rank} ${Se(n.name)} ${n.gifts} gifts"><b>#${n.rank}</b> ${Se(n.name)}${Vn(e,n.name,t)?" 🏆":""} <small>${n.gifts}</small></button>`}).join(""),a=_p(e,t).map(n=>`<li><b>#${n.rank}</b> ${Hn(n.name,e,t)} · ${n.gifts} gifts (${n.wins} win${n.wins===1?"":"s"})</li>`).join("");return`<div class="pikk-gb-strip-grid" role="list" aria-label="Today's Battle Winners · top ${Lp}">${i}</div>
    <details class="pikk-gb-list"><summary>Today's Battle Winners · full list · TEST MODE (resets every 24h)</summary><ol class="list-plain">${a}</ol></details>`}function vc(e){const t=ti(),s=Date.now();e.querySelectorAll("[data-gb-strip]").forEach(i=>{const a=Jw(t,s);i.innerHTML=a,i.hidden=!a})}function Qw(e,t){e._gbNames||(e._gbNames=!0,e.addEventListener("click",s=>{var a;const i=s.target.closest("[data-gb-name]");if(i){const n=Hw(ti(),i.dataset.gbName);t(`${i.dataset.gbName} · Battle record ${n.w}-${n.l}${n.t?`-${n.t}`:""} (W-L${n.t?"-T":""}) · TEST MODE`);return}if(s.target.closest("[data-gb-open-list]")){const n=(a=s.target.closest("[data-gb-strip]"))==null?void 0:a.querySelector("details");n&&(n.open=!0)}}))}const qp=e=>{const t=Math.ceil(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`};function Rp(e){return`<div class="pikk-gb-controls row wrap" data-gb-controls="${Se(e)}" style="gap:6px">
    <button type="button" class="chip pikk-chip" data-gb-giftall="me">🎁 Send gift for all viewers · demo</button>
    <button type="button" class="chip pikk-chip" data-gb-giftall="demo">Demo: placeholder sends gift for all</button>
    <button type="button" class="chip pikk-chip pikk-gb-wta" data-gb-wta aria-pressed="false" title="Optional · TEST MODE demo coins only">🏆 Winner Takes All: Off <small>TEST MODE</small></button>
  </div>
  <details class="pikk-gb-how"><summary>How Gift Battles work</summary>${Rr(e)}</details>
  <div class="pikk-gb" data-gb-slot="${Se(e)}" hidden aria-live="polite"></div>`}function Xw(e,t,s){const i=e.gifter===t;return`<div class="pikk-gb-tab" role="status">
    <span>🎁 <strong>${Se(e.gifter)}</strong> sent a gift for all viewers</span>
    <button type="button" class="chip pikk-chip on" data-gb-accept>⚔️ Challenge to Gift Battle${i?` <small>(as ${Se(vi)})</small>`:""}</button>
    <span class="pikk-gb-timer">${qp(e.expiresAt-s)}</span>
    <small class="muted">${i?"Shown to other viewers for 30s · demo: tap to accept for the placeholder":"First tap wins · 30s"} · TEST MODE</small></div>`}function bc(e,t,s){const i=e.a.total+e.b.total,a=i?Math.round(e.a.total/i*100):50,n=Ps(e,s),o=u=>Hn(e[u].name),r=u=>Kw.map(([m,p])=>`<button type="button" class="chip pikk-chip pikk-gb-gift" data-gb-side="${u}" data-gb-pts="${p}" aria-label="Gift +${p} for ${Se(e[u].name)} · TEST MODE">${Bi(m,{className:"gift-sticker gift-sticker--sm"}).html}<small>+${p}</small></button>`).join(""),c=n?Wo(e):null,d=n?Fw(e,e.wta):null;return`<div class="pikk-gb-head"><strong>⚔️ Gift Battle</strong> <span class="chip">TEST MODE · demo gifts · no charges</span>${e.wta?'<span class="chip pikk-gb-wta-on">🏆 Winner Takes All · TEST MODE</span>':""}<span class="pikk-gb-timer" data-gb-timer>${n?"Ended":qp(Mp(e,s))}</span></div>
    <div class="pikk-gb-bar" role="img" aria-label="${Se(e.a.name)} ${e.a.total} vs ${Se(e.b.name)} ${e.b.total}">
      <div class="pikk-gb-a" style="width:${a}%"><span>${o("a")} · ${e.a.total}</span></div>
      <div class="pikk-gb-b" style="width:${100-a}%"><span>${e.b.total} · ${o("b")}</span></div></div>
    ${n?`<p class="pikk-gb-winner" role="status">${Bi("battle-win",{className:"gift-sticker gift-sticker--sm"}).html} <strong>${c.result==="tie"?"Tie":`${Se(c.name)} wins`}</strong> · ${e.a.total}–${e.b.total} · TEST MODE</p><p class="pikk-gb-payout muted" data-gb-payout>${d.winnerTakesAll?`Winner Takes All: ${Se(c.name)} receives all ${d.pot} demo coins`:`${d.tie&&e.wta?"Tie, so Winner Takes All does not apply: ":""}each side keeps its own: ${Se(e.a.name)} ${d.a} · ${Se(e.b.name)} ${d.b} demo coins`} · TEST MODE · no real money</p><button type="button" class="chip pikk-chip" data-gb-close>Close</button>`:`<div class="pikk-gb-gifts"><div>${r("a")}</div><div>${r("b")}</div></div><small class="muted">Totals change only by taps on this device · the placeholder side moves only when you tap it.</small>`}`}function Zw(e,{me:t="You",toast:s=()=>{}}={}){Qw(e,s),vc(e),e.querySelectorAll("[data-gb-slot]").forEach(i=>{const a=e.querySelector(`[data-gb-controls="${i.dataset.gbSlot}"]`);if(!a)return;const n={w:null,b:null,t:null,wta:!1},o=()=>{const c=Date.now();if(n.b)i.innerHTML=bc(n.b,t,c);else if(Nw(n.w,c))i.innerHTML=Xw(n.w,t,c);else{i.hidden=!0,i.innerHTML="",clearInterval(n.t);return}i.hidden=!1,n.b&&Ps(n.b,c)&&(clearInterval(n.t),n.b.recorded||(n.b={...n.b,recorded:!0},Yw(Vw(ti(),n.b,c)),vc(e),i.innerHTML=bc(n.b,t,c)))},r=()=>{clearInterval(n.t),n.t=setInterval(()=>document.body.contains(i)?o():clearInterval(n.t),1e3)};a.addEventListener("click",c=>{const d=c.target.closest("[data-gb-wta]");if(d){if(n.b&&!Ps(n.b))return s("Winner Takes All is set before a battle starts");n.wta=!n.wta,d.setAttribute("aria-pressed",String(n.wta)),d.classList.toggle("on",n.wta),d.innerHTML=`🏆 Winner Takes All: ${n.wta?"On":"Off"} <small>TEST MODE</small>`;return}const u=c.target.closest("[data-gb-giftall]");if(u){if(n.b&&!Ps(n.b))return s("A Gift Battle is already running");n.b=null,n.w=mc({gifter:u.dataset.gbGiftall==="me"?t:vi}),o(),r()}}),i.addEventListener("pikk-gb-challenge",c=>{var m;const d=String(((m=c.detail)==null?void 0:m.gifter)||vi);if(n.b&&!Ps(n.b))return s("A Gift Battle is already running");n.b=null,n.w=mc({gifter:d});const u=hc(n.w,d===t?vi:t);n.w=u.window||n.w,u.ok&&(n.b=u.battle),o(),r()}),i.addEventListener("click",c=>{var u;if(c.target.closest("[data-gb-accept]")){const m=((u=n.w)==null?void 0:u.gifter)===t?vi:t,p=hc(n.w,m);if(n.w=p.window||n.w,!p.ok)return s(p.reason==="expired"?"Challenge expired":"Someone already accepted");n.b={...p.battle,wta:!!n.wta},o(),r();return}const d=c.target.closest("[data-gb-side]");if(d&&n.b){n.b=jw(n.b,d.dataset.gbSide,Number(d.dataset.gbPts)),o();return}c.target.closest("[data-gb-close]")&&(n.b=null,n.w=null,o())})})}function eS(e,t){const s=e.querySelector("[data-gb-slot]");return s?(s.dispatchEvent(new CustomEvent("pikk-gb-challenge",{detail:{gifter:t}})),!0):!1}const tS=()=>{try{return!!JSON.parse(localStorage.getItem("dbs_v1")||"{}").user}catch{return!1}};function sS(){return`
    <div class="card pikk-sb-explainer" id="sbExplainer">
      <h3 style="margin:0 0 6px">Streamer Battles</h3>
      <ol class="gb-rules-list">
        <li>Two streamers go head to head on stage.</li>
        <li>The <strong>audience votes</strong>: one vote per viewer, and votes alone decide the winner.</li>
        <li>Support sent during a battle never changes the score.</li>
        <li>The winner wears the winner badge for 24 hours.</li>
      </ol>
      <p class="muted small">TEST MODE: demo only, no charges, votes count only on this device.</p>
      ${tS()?"":'<div class="row wrap" style="gap:8px;margin-top:10px"><a class="btn primary" href="#/profile" data-sb-signin>Sign in to vote</a></div>'}
    </div>`}function Rr(e){return e!=="live"&&e!=="room"?sS():`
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
    </div>`}const iS=Gn.find(e=>e.id==="general").names,Kr=[...iS,...Gn.find(e=>e.id==="sports").names],yc=Gn.filter(e=>e.id!=="general"),aS=Object.freeze(["Video","Voice","Text"]),nS=Object.freeze([[2,"2 min"],[5,"5 min"],[15,"15 min"],[30,"30 min"],[60,"1 hour"],[120,"2 hours"]]),rS=Object.freeze(["🔥","❤️","😂","👏","💯"]),Vt=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function oS(){const e=Kr.map(t=>`<button type="button" class="chip pikk-chip pikk-golive-cat" role="radio" aria-checked="false" aria-pressed="false" data-golive-cat="${Vt(t)}">${Vt(t)}</button>`).join("");return`
      <fieldset class="field pikk-golive-cats" id="liveCategoryPick">
        <legend>Category <span class="muted">(pick exactly one · ${Kr.length} topics)</span></legend>
        <div class="row wrap" role="radiogroup" aria-label="Go Live category" style="gap:6px">${e}</div>
        <input type="hidden" id="liveCategory" value="" />
      </fieldset>
      <fieldset class="field pikk-golive-perms" id="livePermissions">
        <legend>Permissions</legend>
        <label>Who can chat <select id="livePermChat"><option value="everyone">Everyone</option><option value="followers">Followers</option><option value="subscribers">Subscribers</option><option value="off">Chat off</option></select></label>
        <label>Guest requests <select id="livePermGuests"><option value="approve">Request · host approves</option><option value="off">Off</option></select></label>
        <label class="row" style="gap:6px"><input type="checkbox" id="livePermGifts" checked /> Allow gifts &amp; donations (demo coins)</label>
        <label class="row" style="gap:6px"><input type="checkbox" id="livePermReplay" /> Save replay (Coming soon)</label>
      </fieldset>`}function lS(e){const t=e.querySelector("#liveCategory");e.querySelectorAll(".pikk-golive-cat").forEach(s=>s.addEventListener("click",()=>{e.querySelectorAll(".pikk-golive-cat").forEach(i=>{const a=i===s;i.classList.toggle("on",a),i.setAttribute("aria-pressed",String(a)),i.setAttribute("aria-checked",String(a))}),t&&(t.value=s.dataset.goliveCat)}))}function cS(e){var s,i,a,n,o;const t=((s=e.querySelector("#liveCategory"))==null?void 0:s.value)||"";return{category:Kr.includes(t)?t:"",permissions:{chat:((i=e.querySelector("#livePermChat"))==null?void 0:i.value)||"everyone",guests:((a=e.querySelector("#livePermGuests"))==null?void 0:a.value)||"approve",gifts:!!((n=e.querySelector("#livePermGifts"))!=null&&n.checked),replay:!!((o=e.querySelector("#livePermReplay"))!=null&&o.checked)}}}function dS({user:e,goalHtml:t=""}={}){const s=yc.map(o=>`<optgroup label="${Vt(o.title)} (${o.names.length})">${o.names.map(r=>`<option value="${Vt(r)}">${Vt(r)}</option>`).join("")}</optgroup>`).join(""),i=aS.map((o,r)=>`<button type="button" class="chip pikk-chip pikk-room-mode${r?"":" on"}" aria-pressed="${r?"false":"true"}" data-room-mode="${o}">${o}</button>`).join(""),a=rS.map(o=>`<button type="button" class="chip pikk-chip pikk-room-react" data-react="${o}" aria-label="React ${o}">${o}</button>`).join(""),n=nS.map(([o,r])=>`<option value="${o}">${r}</option>`).join("");return`
    <div class="card live-disc-panel pikk-rooms" id="liveTabRooms" data-panel="rooms" data-test-mode>
      <div class="pikk-rooms-head"><h3 style="margin:0">Group Rooms</h3><span class="chip">TEST MODE</span></div>
      <p class="muted small">Pick a topic, then start a Video, Voice or Text session. Demo shell only — no camera or microphone is used and no real people join.</p>
      <div id="roomSetup">
        <label class="field">Topic (${yc.reduce((o,r)=>o+r.names.length,0)} rooms)
          <select id="roomTopic"><option value="">Choose a topic…</option>${s}</select></label>
        <div class="row wrap" role="group" aria-label="Session type" style="gap:6px;margin:8px 0">${i}</div>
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
        ${Rp("room")}
        <p class="pikk-room-activity muted small" id="roomActivity" aria-live="polite">Demo-only activity (this device): 1 participant (you) · 0 messages · 0 reactions · 0 hand raises</p>
        <div class="row wrap" style="gap:6px">${a}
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
        ${Op("room")}
        <div class="pikk-room-chat"><ul class="list-plain" id="roomChat" aria-label="Room chat"></ul>
          <form id="roomChatForm" class="row" style="gap:6px"><input id="roomChatInput" maxlength="200" placeholder="Message the room" style="flex:1" aria-label="Chat message" /><button class="btn" type="submit">Send</button></form></div>
        <button type="button" class="btn ghost" id="roomLeave">Leave Room</button>
        <p class="muted small">Safety: be respectful; Block / Report ends contact immediately. Real rooms launch only with moderation and age checks.</p>
      </section>
    </div>`}function uS(e,{toast:t=()=>{},me:s=""}={}){const i=e.querySelector("#liveTabRooms");if(!i)return;const a=d=>i.querySelector(d),n={mode:"Video",msgs:0,reacts:0,hands:0,queue:[],open:!1,pinTimer:null},o=()=>{a("#roomActivity").textContent=`Demo-only activity (this device): 1 participant (you) · ${n.msgs} messages · ${n.reacts} reactions · ${n.hands} hand raises`},r=(d,u)=>{const m=document.createElement("li"),p=d==="You"?s||"You":d;d!=="System"&&Vn(ti(),p)&&(m.className="pikk-gb-hl"),m.innerHTML=`<strong>${d==="System"?"System":Hn(p)}:</strong> ${Vt(u)}`,a("#roomChat").appendChild(m)},c=()=>{a("#roomQueue").innerHTML=n.queue.length?n.queue.map((d,u)=>`<li class="row" style="gap:6px">✋ ${Vt(d)} <button type="button" class="chip pikk-chip" data-approve="${u}">Approve speaker</button></li>`).join(""):'<li class="muted small">No speaker requests yet.</li>',i.querySelectorAll("[data-approve]").forEach(d=>d.addEventListener("click",()=>{const u=n.queue.splice(+d.dataset.approve,1)[0];r("System",`${u} approved to speak (demo)`),c()}))};i.querySelectorAll(".pikk-room-mode").forEach(d=>d.addEventListener("click",()=>{n.mode=d.dataset.roomMode,i.querySelectorAll(".pikk-room-mode").forEach(u=>{const m=u===d;u.classList.toggle("on",m),u.setAttribute("aria-pressed",String(m))})})),a("#roomStart").addEventListener("click",()=>{const d=a("#roomTopic").value;if(!d)return t("Pick a topic first");a("#roomTitle").textContent=d,a("#roomModeChip").textContent=n.mode+(n.mode==="Text"?" chat":" (demo · no camera/mic)"),a("#roomStage").hidden=n.mode!=="Video",a("#roomVoice").hidden=n.mode!=="Voice",a("#roomSetup").hidden=!0,a("#roomShell").hidden=!1,r("System",`${n.mode} session started in ${d} · TEST MODE`)}),a("#roomRole").addEventListener("change",d=>{a("#roomHostTools").hidden=d.target.value!=="host"}),a("#roomChatForm").addEventListener("submit",d=>{d.preventDefault();const u=a("#roomChatInput").value.trim();u&&(r("You",u),n.msgs++,a("#roomChatInput").value="",o())}),i.querySelectorAll(".pikk-room-react").forEach(d=>d.addEventListener("click",()=>{n.reacts++,o()})),a("#roomRaiseHand").addEventListener("click",d=>{const u=d.currentTarget.getAttribute("aria-pressed")!=="true";d.currentTarget.setAttribute("aria-pressed",String(u)),d.currentTarget.classList.toggle("on",u),u?(n.hands++,n.queue.push("You")):n.queue=n.queue.filter(m=>m!=="You"),c(),o()}),a("#roomOpenMics").addEventListener("click",d=>{n.open=!n.open,d.currentTarget.setAttribute("aria-pressed",String(n.open)),d.currentTarget.classList.toggle("on",n.open),r("System",`Open microphones ${n.open?"on":"off"} (demo)`)}),i.querySelectorAll("[data-host-act]").forEach(d=>d.addEventListener("click",()=>{const u=d.dataset.hostAct;r("System",{cohost:"Open seat made co-host",mute:"Open seat muted",remove:"Open seat removed",block:"Open seat blocked & reported to moderation"}[u]+" (demo · no real user)")})),a("#roomPinBtn").addEventListener("click",()=>{const d=a("#roomPinText").value.trim();if(!d)return t("Write a thank-you first");const u=+a("#roomPinMins").value,m=Date.now()+u*6e4,p=a("#roomPinned");clearInterval(n.pinTimer);const f=()=>{const v=m-Date.now();if(v<=0||!document.body.contains(p)){p.hidden=!0,clearInterval(n.pinTimer);return}p.hidden=!1,p.innerHTML=`📌 <strong>Pinned thank-you</strong> · ${Vt(d)} <small>(${Math.ceil(v/6e4)} min left · TEST MODE)</small>`};f(),n.pinTimer=setInterval(f,15e3)}),a("#roomLeave").addEventListener("click",()=>{clearInterval(n.pinTimer),a("#roomShell").hidden=!0,a("#roomSetup").hidden=!1,a("#roomChat").innerHTML="",Object.assign(n,{msgs:0,reacts:0,hands:0,queue:[]}),c(),o(),t("You left the room")})}function Kp(){const e=(Ae().query||{}).tab;return e==="live"||e==="channels"?"channels":e==="following"||e==="categories"||e==="rooms"?e:"channels"}function Ce(){var s;const e=Kp(),t=((s=Ae().query)==null?void 0:s.category)||"";H(Lw(e,t))}function Re(e){return"$"+Number(e||0).toFixed(2)}function Ft(e){const t=Number(e)||0;return t>=1e3?(t/1e3).toFixed(t>=1e4?0:1).replace(/\.0$/,"")+"K":String(t)}function pS(e="live"){return`
    <nav class="live-cat-chips" aria-label="Live categories">
      ${[{id:"live",href:"#/live?tab=channels",label:"Live"},{id:"openmic",href:"#/openmic",label:"Open Mic / Talent Discovery (24/7)"},{id:"spotlight",href:"#/spotlight",label:"Spotlight (24/7)"},{id:"viral",href:"#/viral-live",label:"Viral Live · Preview"}].map(i=>{const a=i.id===e?" on":"",n=i.id===e?' aria-current="page"':"";return`<a class="live-cat-chip${a}" href="${i.href}"${n}>${l(i.label)}</a>`}).join("")}
    </nav>`}function mS(e="channels"){return`
    <nav class="live-disc-tabs" aria-label="Live discovery">
      ${[{id:"following",href:"#/live?tab=following",label:"Following"},{id:"clips",href:"#/shorts",label:"Clips"},{id:"channels",href:"#/live?tab=channels",label:"Channels"},{id:"categories",href:"#/live?tab=categories",label:"Categories"},{id:"rooms",href:"#/live?tab=rooms",label:"Group Rooms"}].map(i=>{const a=i.id===e?" on":"",n=i.id===e?' aria-current="page"':"";return`<a class="live-disc-tab${a}" href="${i.href}" data-tab="${i.id}"${n}>${l(i.label)}</a>`}).join("")}
    </nav>`}function Np(e={}){const t=Td(),s=t.chipLabel||"House · Music Video",i=t.embed?St(t.embed,"rel=0"):"",a=e.title||"House catalog · while stages are quiet";return`
    <div class="card sp-house live-house-teaser" style="margin-top:12px">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:center">
        <div class="chip">${l(s)}</div>
        <span class="chip">TEST MODE</span>
      </div>
      <p class="muted" style="margin:8px 0 0;font-size:12px">${l(a)} · original YouTube · not a fake live act</p>
      ${i?`<div class="sp-house-embed hero-video" style="margin-top:10px">
               <iframe src="${l(i)}" title="${l(t.title)}" allowfullscreen loading="lazy"
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
             </div>`:""}
      <div class="sp-now-title" style="margin-top:10px">${l(t.title)}</div>
      <div class="muted" style="font-size:12px">${l(t.artist||"DatBoiSkeet")} · ${l(t.note||"")}</div>
      <div class="row wrap" style="gap:8px;margin-top:10px">
        <a class="btn ghost" href="#/spotlight">24/7 Spotlight</a>
        <a class="btn ghost" href="#/openmic">Open Mic</a>
        ${t.youtube?`<a class="btn ghost" href="${l(t.youtube)}" target="_blank" rel="noopener">YouTube</a>`:""}
      </div>
    </div>`}function hS(e){const t=e?gr(e.id):[],s=new Set(t.map(o=>o.id)),i=Qi().filter(o=>s.has(o.hostId)),a=t.length?t.slice(0,12).map(o=>`<a class="chip" href="#/profile/${encodeURIComponent(o.id)}">${l("@"+(o.username||o.id))}</a>`).join(""):'<span class="muted">Nobody followed yet · DEMO</span>';let n;if(!e)n=`
      <p class="muted">Sign in to see lives from accounts you follow.</p>
      <a class="btn primary" href="#/profile">Demo profile</a>
      <p class="chip" style="margin-top:10px">TEST MODE · Following is local demo graph</p>`;else if(!i.length)n=`
      <p class="muted" style="margin:0 0 8px">
        None of the people you follow are live right now (demo filter on seeded Hot lives).
      </p>
      <div class="row wrap" style="gap:6px;margin-bottom:10px">${a}</div>
      <a class="btn ghost" href="#/live?tab=channels">Browse Live channels</a>
      <p class="chip" style="margin-top:10px">TEST MODE · not a scrape</p>
      ${Np({title:"Meanwhile — DatBoiSkeet house catalog on 24/7 stages"})}`;else{const o=i.map(r=>{var c;return`
        <article class="hot-live-card${r.house?" is-house":""}" data-live-id="${l(r.id)}">
          <div class="live-hoodie" aria-label="Live · ${l(Ft(r.viewers))} watching (example data)">
            <span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span>
            <span class="live-hoodie-viewers">${l(Ft(r.viewers))}</span><span class="chip pikk-example-tag" title="Example data · not real viewers">Example</span>
          </div>
          <div class="hot-live-body">
            <div class="hot-live-host"><a href="#/profile/${encodeURIComponent(r.hostId||r.hostName)}">@${l(r.hostName)}</a></div>
            <div class="hot-live-title">${l(r.title)}</div>
            <div class="hot-live-actions row wrap">
              ${((c=r.permissions)==null?void 0:c.gifts)===!1?"":et(r.hostName,"live",r.id)}
            <button type="button" class="btn ghost hot-live-watch" data-id="${l(r.id)}" data-host="${l(r.hostName)}">Watch demo</button>
            </div>
          </div>
        </article>`}).join("");n=`
      <p class="muted" style="margin:0 0 8px;font-size:12px">Lives from accounts you follow · ${t.length} following · TEST MODE</p>
      <div class="row wrap" style="gap:6px;margin-bottom:10px">${a}</div>
      <div class="hot-lives-track">${o}</div>`}return`
    <div class="card live-disc-panel" id="liveTabFollowing" data-panel="following">
      <h3 style="margin:0 0 8px">Following</h3>
      ${n}
    </div>`}const fS=[["The Booth","Rappers, freestyles, hip-hop performances and song previews","🎙️"],["The Stage","Singers, bands, vocalists and instrumental performances","🎤"],["City Takeover","City-versus-city showcases, performances and local pride challenges","🌆"],["Producer Room","Beat showcases, producer collaborations and beat competitions","🎹"],["Ladies Lounge","Women-centered girl talk, beauty, fashion, relationships and community","💅"],["Girl Talk","Everyday conversations, friendships and women’s discussions","💬"],["Tea Time","Celebrity gossip, trending stories and entertainment drama","🫖"],["Who Did What?","Viral moments, celebrity controversies and debates","👀"],["Boss Ladies","Women entrepreneurs, business networking and financial growth","👑"],["Fashion & Fits","Fashion, outfits and personal style","👗"],["Ladies Only Live","Women-centered livestreams and hosted events","🎥"],["What's the Word?","Entertainment news, celebrity conversations, viral moments and trending discussions","🗣️"],["Women in Business","Women entrepreneurs, founders, business networking and mentorship","👩‍💼"],["The Man Cave","Men’s social conversations, sports and community","🤝"],["Men in Business","Men’s entrepreneurship, networking, mentorship and partnerships","👔"],["Girls' Night In","Women-centered social nights, games and discussions","🌙"],["Beauty Bar","Beauty, hair, makeup and skincare conversations","💄"],["Love & Standards","Dating, relationships and boundaries","💗"],["Women's Mental Wellness","Women-centered stress, confidence, emotional wellbeing and peer support","🧠"],["Dating From Her Side","Women-centered dating experiences, relationships and personal standards","💞"],["The Hustle Room: Women","Women-centered side hustles, extra income ideas and building businesses","📈"],["The Barbershop","Men-centered everyday debates, conversation and community","💈"],["Fellas' Night","Men-centered social events and games","🌃"],["Men's Corner","Men-centered life, relationships and personal development","🧢"],["Cars & Motors","Cars, motorcycles, customization and auto culture","🚘"],["Fitness & Brotherhood","Fitness, wellbeing and peer support","💪"],["Fatherhood","Parenting, family responsibilities and raising children","👨‍👧"],["Men's Mental Wellness","Men-centered stress, wellbeing and peer support","🧠"],["Dating From His Side","Men-centered dating experiences and relationship advice","💬"],["Sports Debate","Sports arguments, player comparisons and predictions","🏅"],["Gaming Brotherhood","Gaming, tournaments and player communities","🎮"],["Men's Style","Fashion, grooming, watches and fragrances","⌚"],["The Hustle Room","Careers, side businesses and professional growth","📈"],["Brotherhood & Mentorship","Intergenerational mentoring and peer support","🤝"],["Sports Central","All-sports discussion, fan talk and analysis","🏆"],["Basketball","Basketball discussion and fan streams","🏀"],["Football","American football discussion and fan streams","🏈"],["Soccer","Soccer discussion and fan streams","⚽"],["Baseball","Baseball discussion and fan streams","⚾"],["Hockey","Hockey discussion and fan streams","🏒"],["Tech Talk","AI, gadgets, apps and technology","💻"],["Startups & Innovation","Building businesses, technology and new ideas","🚀"],["World News","International events and global news discussions","🌍"],["Economy & Markets","Inflation, housing, jobs, interest rates and markets","📈"],["Let's Talk","Open conversations, questions and community discussion","🗣️"],["The Hangout","Conversations and social live streams","💬"],["Creator Spotlight","Featured creators and emerging talent","🌟"],["Game Room","Gameplay, tournaments and community games","🎮"],["Why Are You Single?","Coed conversations about single life, dating experiences and relationship challenges","❓"],["What Are You Looking For?","Coed conversations about dating intentions, values and ideal partners","💭"],["Single & Ready to Mingle","Opt-in coed social conversations and introductions for singles","💘"],["Looking for My Match","Opt-in dating live conversations","❤️"],["The Flirt Zone","Dating and connection conversations","💕"],["Speed Connections","Fast-paced introductions and connections","⏱️"],["Poly Connections","Consensual nonmonogamy discussions and connections","🔗"],["Couples Corner","Couples-versus-couples games, trivia, partner challenges, friendly competitions and rematches","💞"],["Date Night Live","Live dating conversations and activities","🌹"],["Love & Advice","Relationship conversations and advice","💌"],["Business Connect & Wealth Academy","Coed business networking and beginner education in entrepreneurship, credit, stocks, crypto, real estate and Roth IRAs","💼"],["City Connect","Meet people by city for friendship, dating, business networking and local conversations","📍"],["Conspiracy Room","Open discussion of theories and claims","🧩"],["Money Talk","Stocks, housing, crypto and financial discussions","💰"],["Just Chatting","Conversations, Q&A and hanging out","💬"],["Gaming","Gameplay, tournaments and community games","🎮"],["Music","Artists, DJs, producers and listening sessions","🎵"],["IRL","Everyday life, travel and outdoor streams","🌎"],["Sports","Sports talk and watch-along discussions","🏀"],["Creative","Art, design, production and making things","🎨"],["Podcasts & Talk Shows","Interviews, panels and conversations","🎙️"],["Food & Cooking","Recipes, kitchens and food reviews","🍳"],["Fitness","Training, wellness and movement","💪"],["Beauty & Fashion","Style, hair, makeup and fashion","✨"],["Business & Money Talk","Entrepreneurs, careers and money discussions","💼"],["Dating & Connections","Opt-in conversations and dating live rooms","❤️"],["Education","Tutorials, learning and study sessions","📚"],["News & Commentary","Current events and opinions","📰"],["Comedy & Entertainment","Comedy, variety and entertainment","🎭"],["Comedy & Roast Battles","1v1, open mic and tournaments","🎤"],["Tennis","Browse and host topic streams · TEST MODE","▣"],["Golf","Browse and host topic streams · TEST MODE","▣"],["Boxing & MMA","Browse and host topic streams · TEST MODE","▣"],["Motorsports","Browse and host topic streams · TEST MODE","▣"],["Track & Field","Browse and host topic streams · TEST MODE","▣"],["Volleyball","Browse and host topic streams · TEST MODE","▣"],["Wrestling","Browse and host topic streams · TEST MODE","▣"],["Documentaries","Browse and host topic streams · TEST MODE","▣"],["Reactions & Commentary","Browse and host topic streams · TEST MODE","▣"],["Watch Parties","Browse and host topic streams · TEST MODE","▣"],["Travel & Adventure","Browse and host topic streams · TEST MODE","▣"],["Science & Technology","Browse and host topic streams · TEST MODE","▣"],["Art & Design","Browse and host topic streams · TEST MODE","▣"],["Parenting & Family","Browse and host topic streams · TEST MODE","▣"],["Cars & Customs","Browse and host topic streams · TEST MODE","▣"],["Music Production","Browse and host topic streams · TEST MODE","▣"],["DIY & Tutorials","Browse and host topic streams · TEST MODE","▣"]];function gS(){return`
    <div class="card live-disc-panel" id="liveTabCategories" data-panel="categories">
      <div class="pikk-live-directory-hero">
        <span class="pikk-live-directory-kicker">PIKK LIVE · DISCOVER</span>
        <h3>Find your room.</h3>
        <p>Choose a community, explore a sport or find a conversation. Open a section to browse its topics.</p>
        <span class="pikk-live-directory-note">Discovery categories filter channels; a category is not a hosted room or a live stream. No active stream? You'll see an empty result.</span>
      </div>
      ${_w(fS,l)}
      <h3 style="margin:20px 0 8px">PIKK 24/7 Stages</h3>
      <div class="live-cat-cards">
        <a class="live-cat-card" href="#/openmic"><strong>Open Mic / Talent Discovery</strong><span class="chip">24/7 stage</span><p class="muted">Join the performance queue</p></a>
        <a class="live-cat-card" href="#/spotlight"><strong>Spotlight Live</strong><span class="chip">24/7 stage</span><p class="muted">Keep Going votes and creator performances</p></a>
        <a class="live-cat-card" href="#/shorts"><strong>Clips / Shorts</strong><span class="chip">Watch</span><p class="muted">Watch short videos</p></a>
        <a class="live-cat-card" href="#/viral-live"><strong>PIKK Viral Live</strong><span class="chip">Preview · not broadcasting</span><p class="muted">Explore the future 24/7 trending channel and original video sources</p></a>
      </div>
    </div>`}function vS(e){return e!=null&&e.spikedAt?Date.now()-Number(e.spikedAt)<900*1e3:!1}function bS(e=""){const t=Qi();return`
    <div class="card hot-lives-rail" id="hotLivesRail">
      <div class="row wrap" style="justify-content:space-between;align-items:baseline;gap:8px">
        <h3 style="margin:0">Hot lives · Top streamers</h3>
        <span class="chip">score · viewers + engagement</span>
      </div>
      <p class="muted" style="margin:6px 0 10px;font-size:12px">TEST MODE · seeded demo · not third-party scrape · house + community</p>
      <div class="hot-lives-track">
        ${(e?t.filter(a=>String(a.category||"").toLowerCase()===e.toLowerCase()):t).map(a=>{var o;const n=vS(a);return`
      <article class="hot-live-card${n?" is-hot":""}${a.house?" is-house":""}" data-live-id="${l(a.id)}">
        <div class="live-hoodie" aria-label="Live · ${l(Ft(a.viewers))} watching (example data)">
          <span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span>
          <span class="live-hoodie-viewers" title="${l(Ft(a.viewers))} watching · example">${l(Ft(a.viewers))}</span><span class="chip pikk-example-tag" title="Example data · not real viewers">Example</span>
        </div>
        <div class="hot-live-body">
          <div class="hot-live-host"><a href="#/profile/${encodeURIComponent(a.hostId||a.hostName)}">@${l(a.hostName)}</a></div>
          <div class="hot-live-title">${l(a.title)}</div>
          <div class="hot-live-chips">
            <span class="chip">${l(Ft(a.viewers))} watching · Example</span>
            ${a.house?'<span class="chip chip-ok">House</span>':""}
            ${n?'<span class="chip live-chip"><span class="dot" aria-hidden="true"></span> HOT</span>':""}
          </div>
          <div class="hot-live-actions row wrap">
            ${((o=a.permissions)==null?void 0:o.gifts)===!1?"":et(a.hostName,"live",a.id)}
            <button type="button" class="btn ghost hot-live-watch" data-id="${l(a.id)}" data-host="${l(a.hostName)}">Watch demo</button>
            <button type="button" class="btn hot-live-spike" data-id="${l(a.id)}">Simulate spike</button>
          </div>
        </div>
      </article>`}).join("")||'<p class="muted">No matching live channels in this category yet.</p>'}
      </div>
    </div>`}function yS(e){const t=String(e||"queued");return t==="playing"?'<span class="chip live-chip">Playing</span>':t==="played"?'<span class="chip chip-ok">Played</span>':t==="skipped"?'<span class="chip">Skipped</span>':'<span class="chip">Queued</span>'}function Te(e){const t=Number(e)||0;return t>=1e3?(t/1e3).toFixed(t%1e3===0?0:1).replace(/\.0$/,"")+"K":String(t)}function kS(e,t){if(!e||e.endedAt)return"";const s=zs(),i=Ym(),a=Jm(e.id).slice(0,12),n=i.map(d=>{const u=d.coins>=zm,m=s>=d.coins;return`
      <button type="button" class="lg-gift" data-slug="${l(d.slug)}" data-coins="${d.coins}" data-confirm="${u?"1":"0"}" title="${l(d.animation)}">
        <span class="lg-gift-emoji">${zt(d.slug)}</span>
        <span class="lg-gift-name">${l(d.name)}</span>
        <span class="lg-gift-price">${l(Te(d.coins))} · ${Re(d.usd)}</span>
        ${m?'<span class="chip">Ready</span>':'<span class="chip">Need demo coins</span>'}
        ${u?'<span class="chip lg-confirm-chip">Confirm</span>':""}
      </button>`}).join(""),o=vn.map(d=>`<button type="button" class="btn ghost lg-buy" data-coins="${d.coins}">${l(Te(d.coins))} · ${Re(d.usd)}</button>`).join(""),r=a.length?a.map(d=>`<li class="lg-hist-row">
            <span class="lg-hist-emoji">${zt(d.giftSlug)}</span>
            <span><strong>${l(d.giftName)}</strong> · @${l(d.fromUser)} · ${l(Te(d.coins))} coins</span>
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
        <span class="chip">Coins ${l(Te(s))} · TEST MODE</span>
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
    </div>`}function wS(e,t){var c;if(!e||e.endedAt)return"";const s=!!(t&&e.hostId===t.id),i=Number(((c=D().wallet)==null?void 0:c.balance)||0),a=Xr(e.id),n=ud.map(d=>{const u=d.save>0?`<span class="chip chip-ok lsr-save">Save $${d.save}</span>`:"";return`
      <button type="button" class="lsr-pack" data-pack="${d.pack}" data-price="${d.price}" aria-pressed="false">
        <strong>${l(d.label)}</strong>
        <span class="lsr-pack-price">${Re(d.price)}</span>
        ${u}
      </button>`}).join(""),o=a.length?a.map(d=>{const u=s?`<div class="row wrap lsr-host-acts" style="gap:6px">
                 ${d.status==="queued"||d.status==="playing"?`<button type="button" class="btn primary lsr-play" data-rid="${l(d.requestId)}" data-si="${d.songIndex}">${d.status==="playing"?"Mark played":"Play"}</button>
                        <button type="button" class="btn ghost lsr-skip" data-rid="${l(d.requestId)}" data-si="${d.songIndex}">Skip</button>`:""}
               </div>`:"";return`
          <li class="lsr-queue-row" data-status="${l(d.status)}">
            <div class="lsr-queue-main">
              <strong>${l(d.title)}</strong>
              <span class="muted" style="font-size:12px">@${l(d.username)} · ${l(String(d.pack))}‑pack</span>
            </div>
            ${yS(d.status)}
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
          <span class="chip">Wallet ${Re(i)}</span>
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
    </div>`}function SS(e){var o,r;const t=e.endedAt?Math.max(0,Math.floor((e.endedAt-e.startedAt)/1e3)):Math.max(0,Math.floor((Date.now()-e.startedAt)/1e3)),s=String(Math.floor(t/60)).padStart(2,"0"),i=String(t%60).padStart(2,"0"),a=e.endedAt?`<div class="live-stage-meta"><span class="chip">Ended · ${z(e.endedAt)}</span></div>`:`<div class="live-hoodie live-hoodie--stage" aria-label="Live demo · no real viewers">
          <span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span>
          <span class="live-hoodie-viewers" id="liveViewers" title="TEST MODE demo stream">Demo · no real viewers</span>
        </div>
        <div class="live-stage-meta">
          <span class="chip">${s}:${i}</span>
        </div>`,n=(e.chat||[]).slice(-40).map(c=>`
      <div class="live-chat-row ${c.support?"support":""}${Vn(ti(),c.username)?" pikk-gb-hl":""}">
        <strong>${Hn(c.username)}</strong>
        <span>${l(c.text)}</span>
      </div>`).join("");return`
    <div class="card live-stage">
      <div class="live-stage-frame" role="img" aria-label="Fake stream stage · TEST MODE">
        <div class="live-stage-brand">
          <img src="/brand/pikk-logo-official.png" alt="PIKK" />
          <div>
            <div class="live-stage-title">${l(e.title)}</div>
            <div class="muted" style="font-size:12px"><a href="#/profile/${encodeURIComponent(e.hostId||e.hostName)}">@${l(e.hostName)}</a> ${((o=e.permissions)==null?void 0:o.gifts)===!1?"":et(e.hostName,"live",e.id)}</div>
          </div>
        </div>
        ${a}
        <p class="live-stage-note">TEST MODE · no camera / no real stream · branding + chat demo only</p>
      </div>

      <div class="row wrap live-earn" style="margin-top:10px">
        <span class="chip">Tips ${Re(e.tipsTotal)}</span>
        <span class="chip">Gifts ${Re(e.giftsTotal||0)}</span>
        <span class="chip">Song reqs (see queue)</span>
        <span class="chip">Coins ${Te(zs())}</span>
        <span class="chip">Wallet ${Re(((r=D().wallet)==null?void 0:r.balance)||0)}</span>
      </div>

      ${e.endedAt?`<p class="muted" style="margin:10px 0 0">Stream ended. Start another below.</p>
             <button class="btn primary" id="liveRestart">New go-live</button>`:`<div class="row wrap" style="margin-top:10px;gap:8px">
               <button class="btn" id="liveTip" data-kind="tip" data-amt="1">Tip $1 · demo</button>
               <button class="btn ghost" id="liveFocusGifts">Gifts tray</button>
               <button class="btn ghost danger" id="liveEnd">End stream</button>
             </div>
             ${Rp("live")}`}
    </div>

    <div class="card live-chat-card">
      <h3>Live chat</h3>
      ${Op("live")}
      <div class="live-chat" id="liveChat">${n||'<p class="muted">No messages yet.</p>'}</div>
      ${e.endedAt?"":`<div class="row" style="gap:8px;margin-top:10px">
               <input id="liveChatInput" placeholder="Say something…" maxlength="280" style="flex:1" />
               <button class="btn primary" id="liveChatSend">Send</button>
             </div>`}
    </div>
  `}function $S(e){const t=Number(e==null?void 0:e.targetAmount)||0;return t<=0?0:Math.min(100,Math.round((Number(e.raised)||0)/t*100))}function ES(e){const t=Math.max(0,Number(e)-Date.now());if(t<=0)return"Ended · 24h window over";const s=Math.floor(t/36e5),i=Math.floor(t%36e5/6e4);return s>=1?`Resets in ${s}h ${i}m`:`Resets in ${i}m`}function kc(e,t){if(!e||e.endedAt)return"";const s=e.hostId,i=eh(s),a=!!(t&&s&&t.id===s),n=zs();if(!i)return a?`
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
      </div>`;const o=$S(i),r=!!(i.completedAt||o>=100),c=o>=100?"Complete":o>=70?"Close":o>=30?"On the way":"Far",d=[50,100,250].map(m=>`<button type="button" class="btn ghost live-goal-donate" data-goal-id="${l(i.id)}" data-coins="${m}" title="≈ $${(m/50).toFixed(0)}">Donate ${m} coins · ≈ ${(m/50).toFixed(2)}</button>`).join(""),u=a?`<details class="live-goal-edit" style="margin-top:10px">
        <summary class="muted" style="cursor:pointer;font-size:12px">Edit goal (new 24h window)</summary>
        <div class="field" style="margin-top:8px"><label for="liveGoalName">Goal name</label>
          <input id="liveGoalName" maxlength="80" value="${l(i.name)}" /></div>
        <div class="field"><label for="liveGoalAmt">Goal amount ($)</label>
          <input id="liveGoalAmt" type="number" min="1" step="1" value="${l(String(i.targetAmount))}" /></div>
        <button type="button" class="btn" id="liveGoalSave">Save · reset 24h</button>
      </details>`:"";return`
    <div class="card live-daily-goal" id="liveDailyGoal">
      <div class="live-goal-head">
        <h3 style="margin:0">Daily goal · ${l(i.name)}</h3>
        <span class="chip${r?" chip-ok":""}">${r?"Goal met":l(c)}</span>
      </div>
      <p class="muted" style="margin:4px 0 8px;font-size:12px">${l(ES(i.endsAt))} · @${l(i.hostName||e.hostName)} · TEST MODE</p>
      <div class="live-goal-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${o}" aria-label="Goal progress">
        <div class="live-goal-fill" style="width:${o}%"></div>
      </div>
      <p class="live-goal-amounts" style="margin:8px 0 10px">
        <strong>${Te(Math.round(Number(i.raised||0)*50))} coins</strong> / ${Te(Math.round(Number(i.targetAmount||0)*50))} coins
        <span class="muted"> · ${o}%</span>
        <span class="chip" style="margin-left:8px">Coins ${l(Te(n))}</span>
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
      <form class="live-goal-custom-form" data-goal-id="${l(i.id)}" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:end">
        <label style="flex:1;min-width:125px">Custom coins<input type="number" class="live-goal-custom-coins" inputmode="numeric" min="1" max="1000000" step="1" required placeholder="Enter coins" style="width:100%" /></label>
        <output class="live-goal-usd" aria-live="polite">USD estimate: $0.00</output><button class="btn primary" type="submit">Donate custom</button>
      </form>
      <p class="muted" style="margin:8px 0 0;font-size:11px">50 / 100 / 250 coins ≈ $1 / $2 / $5 · 100 coins = $2 · TEST MODE</p>
      ${u}
    </div>`}function xS(e){return e?`
    <div class="card" id="live-go">
      <h3>Go live · TEST MODE</h3>
      <p class="muted">Fake stream UI with title, viewer stub, chat, tips, gifts (coins), and paid song requests. Persisted in localStorage (<code>dbs_v1.live</code> + <code>coins</code> + <code>liveGiftLedger</code> + <code>liveSongRequests</code>).</p>
      <div class="field"><label for="liveTitle">Stream title</label>
        <input id="liveTitle" maxlength="80" placeholder="e.g. Listening session · Long Story Short" value="PIKK Live · ${l(e.username)}" />
      </div>
      ${oS()}
      <div class="field"><label for="liveGoalNameGo">Today's goal name <span class="muted">(optional)</span></label>
        <input id="liveGoalNameGo" maxlength="80" placeholder="e.g. Studio session fund" />
      </div>
      <div class="field"><label for="liveGoalAmtGo">Goal amount ($) <span class="muted">(optional)</span></label>
        <input id="liveGoalAmtGo" type="number" min="1" step="1" placeholder="50" />
      </div>
      <button class="btn primary block" id="liveStart">Start stream</button>
      <p class="chip" style="margin-top:10px">No real media · tips/song reqs use demo wallet · gifts use demo coins · optional 24h goal</p>
    </div>`:`
      <div class="card" id="live-go">
        <h3>Go live</h3>
        <p class="muted">Sign in to start a demo livestream (no real camera).</p>
        <a class="btn primary" href="#/profile">Sign in</a>
        <p class="chip" style="margin-top:10px">TEST MODE</p>
      </div>`}function CS(e){return e.length?`
    <div class="card">
      <h3>Recent streams (this device)</h3>
      <ul class="list-plain">
        ${e.slice(0,8).map(t=>`<li>
              <span><strong>${l(t.title)}</strong><br/><span class="muted" style="font-size:12px">@${l(t.hostName)} · ${z(t.endedAt||t.startedAt)} · tips ${Re(t.tipsTotal)}</span></span>
              <span class="chip">${t.endedAt?"Ended":"Live"}</span>
            </li>`).join("")}
      </ul>
    </div>`:""}function AS(e){if(!e||e.endedAt)return"";const t=Qm(10),s=t.length?t.map((r,c)=>{const d=zt(r.lastSlug||"rose",{className:"gift-sticker gift-sticker--xs"});return`<div class="live-obar-cell" title="${l(r.username)} · ${Re(r.usd)} today">
            <span class="live-obar-rank">${c+1}</span>
            ${d}
            <span class="live-obar-name">${l(r.username)}</span>
          </div>`}).join(""):'<div class="live-obar-empty muted">No gifters yet today</div>',i=go(10),a=i.length?i.map((r,c)=>{const d=zt("battle-win",{className:"gift-sticker gift-sticker--xs"});return`<div class="live-obar-cell" title="${l(r.username)} · rest of day">
            <span class="live-obar-rank">${c+1}</span>
            ${d}
            <span class="live-obar-name">${l(r.username)}</span>
          </div>`}).join(""):'<div class="live-obar-empty muted">No winners yet today</div>',n=Xr(e.id).find(r=>r.status==="playing");let o="";if(n){const r=n.title||"Song";o=`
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
        <div class="live-obar-track">${a}</div>
        <span class="chip live-obar-chip">1–10 · day</span>
      </div>
      ${o}
    </div>`}function TS(e){const t=Sd();if(!t)return"";const s=zt(t.giftSlug||"rose",{className:"gift-sticker"}),a=e&&e.id===t.fromUserId?`<p class="muted" style="margin:8px 0 0;font-size:12px">You triggered this · others can Challenge you · TEST MODE</p>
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
        ${a}
        <p class="chip" style="margin-top:8px">TEST MODE · broadcast demo · invitations respect prefs</p>
      </div>
    </div>`}function IS(e){var a,n,o,r,c,d,u,m;fo();const t=Ks();if(!t||!e)return"";if(t.status==="active"||t.status==="ended"){const p=Math.max(0,Number(t.scoreA)||0),f=Math.max(0,Number(t.scoreB)||0),v=p+f,b=t.status==="active"?Math.max(0,Math.ceil((Number(t.endsAt)-Date.now())/1e3)):0,y=t.winnerName?"@"+l(t.winnerName):"Tie";return`
      <section class="card live-battle-scoreboard" aria-label="Live Gift Battle scoreboard">
        <div class="row wrap" style="justify-content:space-between;align-items:center">
          <strong>⚔️ PIKK Live Battle</strong>
          <span class="chip" id="liveBattleTimer" data-ends-at="${Number(t.endsAt)||0}">${t.status==="active"?b+"s left":"Finished"}</span>
        </div>
        <div class="row" style="justify-content:space-between;gap:12px;margin:12px 0">
          <div><strong>@${l(((a=t.challenger)==null?void 0:a.name)||"Challenger")}</strong><div>${Ft(p)} demo points</div></div>
          <strong>VS</strong>
          <div style="text-align:right"><strong>@${l(((n=t.opponent)==null?void 0:n.name)||"Opponent")}</strong><div>${Ft(f)} demo points</div></div>
        </div>
        <div class="live-battle-score-track" role="progressbar" aria-label="Challenger share of battle points" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v?Math.round(p/v*100):50}" style="height:10px;background:var(--blue);border-radius:10px;overflow:hidden">
          <div style="width:${v?Math.round(p/v*100):50}%;height:100%;background:var(--acc)"></div>
        </div>
        ${t.status==="ended"?`<p class="live-battle-winner" style="font-weight:800;margin-top:10px">🏆 ${y} · Battle complete</p>`:'<p class="muted" style="margin-top:10px">Scores update with demo gifts · no real money</p>'}
        <a href="#/giftbattles" class="btn ghost" style="margin-top:8px">Battle details</a>
      </section>`}if(t.status!=="pending")return"";const s=((o=t.opponent)==null?void 0:o.id)===e.id,i=((r=t.challenger)==null?void 0:r.id)===e.id;return!s&&!i?`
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
    </div>`}function PS(){const e=go(10);return e.length?`
    <div class="card live-gb-day" id="liveGbDayWinners">
      <h3 style="margin:0 0 6px">Gift Battle winners today</h3>
      <p class="muted" style="margin:0 0 8px;font-size:12px">Up to 10 · until end of day · TEST MODE</p>
      <ul class="live-gb-day-list">${e.map((s,i)=>`<li class="live-gb-day-row"><span class="live-gb-day-sticker">${zt("battle-win",{className:"gift-sticker gift-sticker--xs"})}</span><span class="chip">#${i+1}</span><strong>${l(s.username)}</strong></li>`).join("")}</ul>
    </div>`:""}function MS(){var u;const{user:e,live:t}=D(),s=jm(),i=t&&!t.endedAt,a=!!t,n=Kp(),o=((u=Ae().query)==null?void 0:u.category)||"";let c=`
    <div class="live-disc-panel" data-panel="channels">
      ${o?`<div class="card"><strong>Category: ${l(o)}</strong> <a class="btn ghost" href="#/live?tab=categories">All categories</a> <a class="btn ghost" href="#/live?tab=channels">All channels</a><p class="muted small">Only channels tagged with this category are shown below.</p></div>`:""}
      ${bS(o)}
      ${o?"":PS()}
      ${i?"":xS(e)}
      ${i?"":Np({title:"No active Live on this device — house catalog on Spotlight / Open Mic"})}
      ${CS(s)}
      <div class="card">
        <p class="muted" style="margin:0 0 8px">More Live tools</p>
        <div class="row wrap">
          <a class="btn ghost" href="#/connect#connect-multistream">Multi-platform go-live</a>
          <a class="btn ghost" href="#/multiguest">Multi-Guest</a>
          <a class="btn ghost" href="#/shorts">Shorts / Clips</a>
        </div>
        <p class="muted" style="margin:8px 0 0;font-size:12px">Open Mic + Spotlight are 24/7 categories (chips above). Clips live under Watch → Shorts / Clips. Gifts + song requests run during an active Live. Gift Battles is not promoted from this page.</p>
      </div>
    </div>`;n==="following"?c=hS(e):n==="categories"?c=gS():n==="rooms"&&(c=dS({user:e,goalHtml:e&&!i?kc({hostId:e.id,hostName:e.username},e):e?'<p class="muted small">Your Live daily goal is shown above while you are live (TEST MODE).</p>':'<p class="muted small">Sign in to set a room donation goal (reuses the Live daily goal · TEST MODE).</p>'}));const d=`
    ${mS(n)}
    ${pS("live")}
    ${i?AS(t):""}
    ${i?TS(e):""}
    ${i?IS(e):""}
    ${a?SS(t):""}
    ${i?kc(t,e):""}
    ${i?kS(t,e):""}
    ${i?wS(t,e):""}
    ${c}
  `;return L("PIKK Live",d,{lead:"Following · Clips · Channels · Categories → Shorts · Request Spotlight · TEST MODE.",badge:i?"LIVE":void 0})}const Nr=[];let cr=!1;function LS(e,t){Nr.push(t),Bp(e)}function Bp(e){if(cr)return;const t=e.querySelector("#liveGiftOverlay");if(!t){Nr.length=0;return}const s=Nr.shift();if(!s)return;cr=!0;const a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?900:s.tier==="cinematic"?4200:s.tier==="premium"?2800:1600;t.innerHTML=`
    <div class="lg-overlay-card lg-tier-${l(s.tier||"small")}" data-slug="${l(s.slug)}">
      <div class="lg-overlay-sticker">${zt(s.slug)}</div>
      <div class="lg-overlay-copy">
        <strong>${l(s.name)}</strong>
        <span>@${l(s.fromUser)} · ${l(Te(s.coins))} coins</span>
        <span class="muted lg-overlay-brief">${l(s.animation||"")}</span>
      </div>
    </div>`,t.classList.add("is-on"),window.setTimeout(()=>{t.classList.remove("is-on"),t.innerHTML="",cr=!1,Bp(e)},a)}function _S(e){e.querySelectorAll(".lg-buy").forEach(t=>{t.addEventListener("click",()=>{const s=pd(Number(t.dataset.coins));if((s==null?void 0:s.error)==="bad_package")return g("Unknown coin pack");if(s!=null&&s.error)return g(String(s.error));g(`+${Te(s.pack.coins)} coins · ${Re(s.pack.usd)} · TEST MODE`),Ce()})}),e.querySelectorAll(".lg-gift").forEach(t=>{t.addEventListener("click",()=>{var r,c,d;const s=t.dataset.slug,i=t.dataset.confirm==="1",a=eo.find(u=>u.slug===s);if(!a)return g("Gift not found");if(i&&!window.confirm(`Send ${a.name} for ${Te(a.coins)} coins (${Re(a.usd)})?
TEST MODE · demo coins only`))return;const n=(r=D().live)==null?void 0:r.id,o=Xm({liveId:n,slug:s});if((o==null?void 0:o.error)==="signin")return g("Sign in first");if((o==null?void 0:o.error)==="offline")return g("Not live");if((o==null?void 0:o.error)==="insufficient")return g(`Need ${Te(o.need)} coins — buy a pack below · TEST MODE`);if((o==null?void 0:o.error)==="bad_gift")return g("Unknown gift");if(o!=null&&o.error)return g(String(o.error));LS(e,{slug:a.slug,name:a.name,coins:a.coins,tier:a.tier,animation:a.animation,fromUser:((c=o.entry)==null?void 0:c.fromUser)||((d=D().user)==null?void 0:d.username)||"you"}),g(`Sent ${a.name} · ${Te(a.coins)} coins · TEST MODE`),window.setTimeout(()=>Ce(),200)})})}function DS(e){var o,r;const t=e.querySelector("#lsrPacks"),s=e.querySelector("#lsrTitleFields");if(!t||!s)return;let i=1;const a=()=>{const d=Array.from({length:i},(u,m)=>`<div class="field"><label>Song ${m+1}</label>
        <input class="lsr-title-input" data-i="${m}" maxlength="80" placeholder="Song title…" /></div>`).join("");s.innerHTML=d},n=c=>{i=Number(c)||1,t.querySelectorAll(".lsr-pack").forEach(d=>{const u=Number(d.dataset.pack)===i;d.classList.toggle("on",u),d.setAttribute("aria-pressed",u?"true":"false")}),a()};t.querySelectorAll(".lsr-pack").forEach(c=>{c.addEventListener("click",()=>n(c.dataset.pack))}),n(1),(o=e.querySelector("#lsrSeedWallet"))==null||o.addEventListener("click",()=>{br(50,"Song request demo credit · TEST MODE"),g("+$50 wallet demo · TEST MODE"),Ce()}),(r=e.querySelector("#lsrSubmit"))==null||r.addEventListener("click",()=>{const c=Array.from(e.querySelectorAll(".lsr-title-input")).map(u=>u.value),d=Um({pack:i,titles:c});if((d==null?void 0:d.error)==="signin")return g("Sign in first");if((d==null?void 0:d.error)==="offline")return g("Not live");if((d==null?void 0:d.error)==="bad_pack")return g("Pick a pack");if((d==null?void 0:d.error)==="title_count")return g(`Enter ${d.need} song title${d.need>1?"s":""}`);if((d==null?void 0:d.error)==="insufficient")return g(`Need ${Re(d.need)} — tap + $50 demo credit · TEST MODE`);if(d!=null&&d.error)return g(String(d.error));g(`Song request submitted · ${Re(d.entry.price)} · TEST MODE`),Ce()}),e.querySelectorAll(".lsr-play").forEach(c=>{c.addEventListener("click",()=>{var v;const d=c.dataset.rid,u=Number(c.dataset.si),p=Xr((v=D().live)==null?void 0:v.id).find(b=>b.requestId===d&&b.songIndex===u);let f;if((p==null?void 0:p.status)==="playing"){if(f=Hm(d,u),(f==null?void 0:f.error)==="host_only")return g("Host only");if(f!=null&&f.error)return g(String(f.error));g("Marked played · TEST MODE")}else{if(f=Gm(d,u),(f==null?void 0:f.error)==="host_only")return g("Host only");if(f!=null&&f.error)return g(String(f.error));g("Now playing · TEST MODE")}Ce()})}),e.querySelectorAll(".lsr-skip").forEach(c=>{c.addEventListener("click",()=>{const d=Vm(c.dataset.rid,Number(c.dataset.si));if((d==null?void 0:d.error)==="host_only")return g("Host only");if(d!=null&&d.error)return g(String(d.error));g("Skipped · TEST MODE"),Ce()})})}function OS(e){e.addEventListener("click",t=>{var i,a;const s=Sd();if(t.target.closest("#liveGbPopChallenge")){if(!s)return g("Challenge expired");const n=eS(e,s.fromUser);vl(s.id),(i=e.querySelector("#liveGbChallengePop"))==null||i.remove(),n||g("Gift Battle runs on the Live stage · TEST MODE");return}t.target.closest("#liveGbPopDismiss")&&(vl(s==null?void 0:s.id),(a=e.querySelector("#liveGbChallengePop"))==null||a.remove())})}function qS(e){var s,i,a,n,o,r,c,d,u;OS(e),Ow(e),e.querySelectorAll(".hot-live-watch").forEach(m=>{m.addEventListener("click",()=>{Xn();const p=m.dataset.host||"creator",f=m.dataset.id||"",v=e.querySelector(`.hot-live-card[data-live-id="${CSS.escape(f)}"]`);e.querySelectorAll(".hot-live-card.is-watching").forEach(b=>b.classList.remove("is-watching")),v==null||v.classList.add("is-watching"),g(`Watching @${p} · demo only`)})}),e.querySelectorAll(".hot-live-spike").forEach(m=>{m.addEventListener("click",()=>{var b;const p=m.dataset.id,f=Tg(p);if((f==null?void 0:f.error)==="missing")return g("Live not found");if(f!=null&&f.error)return g(String(f.error));const v=((b=f.live)==null?void 0:b.hostName)||"creator";g(f.deduped?`Spike @${v} · Admin alert already open`:`Spike @${v} · Admin engagement alert queued`),Ce()})}),lS(e),uS(e,{toast:g,me:((s=D().user)==null?void 0:s.username)||"You"}),Zw(e,{toast:g,me:((i=D().user)==null?void 0:i.username)||"You"}),(a=e.querySelector("#liveStart"))==null||a.addEventListener("click",()=>{var k,S,E,w,A,M;const m=(S=(k=e.querySelector("#liveTitle"))==null?void 0:k.value)==null?void 0:S.trim(),p=cS(e);if(!p.category)return g("Pick one Go Live category");const f=((w=(E=e.querySelector("#liveGoalNameGo"))==null?void 0:E.value)==null?void 0:w.trim())||"",v=((M=(A=e.querySelector("#liveGoalAmtGo"))==null?void 0:A.value)==null?void 0:M.trim())||"",b=Number(v);if(f&&!v)return g("Enter a goal amount ($)");if(v&&!f)return g("Enter a goal name");if(v&&(!Number.isFinite(b)||b<=0||!Number.isInteger(b)))return g("Enter a whole-dollar goal amount greater than zero");const y=ul(m,p);if((y==null?void 0:y.error)==="signin")return g("Sign in first");if((y==null?void 0:y.error)==="already_live")return g("Already live");if(f&&v){const T=gd({name:f,targetAmount:b});(T==null?void 0:T.error)==="signin"?g("Sign in to set goal"):T!=null&&T.error?g("Goal not set · "+T.error):g(`Live goal set · ${b} · 24h · TEST MODE`)}Xn(),g("You are live · TEST MODE"),Ce()}),(n=e.querySelector("#liveRestart"))==null||n.addEventListener("click",()=>{var f;const m="PIKK Live · "+(((f=D().user)==null?void 0:f.username)||"Demo"),p=ul(m);if(p!=null&&p.error)return g(String(p.error));Xn(),g("Back live · TEST MODE"),Ce()}),(o=e.querySelector("#liveEnd"))==null||o.addEventListener("click",()=>{Km(),_u(),g("Stream ended"),Ce()}),(r=e.querySelector("#liveTip"))==null||r.addEventListener("click",m=>{const p=m.currentTarget,f=Bm({kind:"tip",amount:Number(p.dataset.amt)||1});if((f==null?void 0:f.error)==="signin")return g("Sign in first");if((f==null?void 0:f.error)==="offline")return g("Not live");g("Tip sent · demo"),Ce()});const t=()=>{var v;const m=e.querySelector("#liveChatInput"),p=(v=m==null?void 0:m.value)==null?void 0:v.trim();if(!p)return g("Type a message");const f=Nm(p);if((f==null?void 0:f.error)==="signin")return g("Sign in first");if((f==null?void 0:f.error)==="offline")return g("Not live");(f==null?void 0:f.error)!=="empty"&&(m&&(m.value=""),Ce())};(c=e.querySelector("#liveChatSend"))==null||c.addEventListener("click",t),(d=e.querySelector("#liveChatInput"))==null||d.addEventListener("keydown",m=>{m.key==="Enter"&&t()}),(u=e.querySelector("#liveFocusGifts"))==null||u.addEventListener("click",()=>{var m;(m=e.querySelector("#liveGifts"))==null||m.scrollIntoView({behavior:"smooth",block:"start"})}),_S(e),DS(e),RS(e)}function RS(e){var i;(i=e.querySelector("#liveGoalSave"))==null||i.addEventListener("click",()=>{var r,c,d;const a=(c=(r=e.querySelector("#liveGoalName"))==null?void 0:r.value)==null?void 0:c.trim(),n=Number((d=e.querySelector("#liveGoalAmt"))==null?void 0:d.value),o=gd({name:a,targetAmount:n});if((o==null?void 0:o.error)==="signin")return g("Sign in first");if((o==null?void 0:o.error)==="bad_name")return g("Enter a goal name");if((o==null?void 0:o.error)==="bad_amount")return g("Enter a goal amount ($)");if(o!=null&&o.error)return g(String(o.error));g(`Goal live · $${o.goal.targetAmount} · 24h window · TEST MODE`),Ce()});const t=e.querySelector("#liveGoalSupportMessage"),s=e.querySelector("#liveGoalSupportMessageCount");if(t&&s){const a=()=>{s.textContent=`${t.value.length} / 180`};t.addEventListener("input",a),a()}e.querySelectorAll(".live-goal-custom-form").forEach(a=>{var n;(n=a.querySelector(".live-goal-custom-coins"))==null||n.addEventListener("input",o=>{const r=Number(o.target.value),c=a.querySelector(".live-goal-usd");c&&(c.textContent=`USD estimate: ${(Number.isSafeInteger(r)&&r>0&&r<=1e6?r/50:0).toFixed(2)}`)}),a.addEventListener("submit",o=>{var d,u;o.preventDefault();const r=Number((d=a.querySelector(".live-goal-custom-coins"))==null?void 0:d.value);if(!Number.isSafeInteger(r)||r<1||r>1e6)return g("Enter 1–1,000,000 whole coins");const c=Ba(a.dataset.goalId,r,{message:((u=e.querySelector("#liveGoalSupportMessage"))==null?void 0:u.value)||""});if((c==null?void 0:c.error)==="signin")return g("Sign in first");if((c==null?void 0:c.error)==="insufficient")return g("Not enough demo coins");if(c!=null&&c.error)return g("Donation unavailable · TEST MODE");g("Custom donation sent · TEST MODE"),Ce()})}),e.querySelectorAll(".live-goal-donate").forEach(a=>{a.addEventListener("click",()=>{var d,u;const n=a.dataset.goalId,o=Number(a.dataset.coins),r=Ba(n,o,{message:((d=e.querySelector("#liveGoalSupportMessage"))==null?void 0:d.value)||""});if((r==null?void 0:r.error)==="signin")return g("Sign in first");if((r==null?void 0:r.error)==="insufficient")return g(`Need ${Te(r.need)} coins — buy a pack in Gifts · TEST MODE`);if((r==null?void 0:r.error)==="expired")return g("Goal ended · 24h window over");if((r==null?void 0:r.error)==="unknown_goal")return g("Goal not found");if((r==null?void 0:r.error)==="invalid_amount")return g("Pick a donate amount");if(r!=null&&r.error)return g(String(r.error));const c=((u=r.donated)==null?void 0:u.usd)??o/50;g(`Donated ${Te(o)} coins ($${Number(c).toFixed(2)}) · TEST MODE`),Ce()})})}const KS={BASE_URL:"/pikk-app/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BASE:"/pikk-app/",VITE_BUILD_SHA:"4812bea6aef06c22d84b50a23e9160dfb8a7805b",VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"};function NS(e=KS&&"/pikk-app/"||"/"){return String(e).replace(/\/?$/,"/")+"brand/pikk-logo-official.png"}const Oa=fe.filter(e=>["dirty-money","93","no-love"].includes(e.id)).map(e=>({id:e.id,title:e.title,artist:"DatBoiSkeet",url:e.youtube,thumbnail:`https://i.ytimg.com/vi/${encodeURIComponent(new URL(e.youtube).searchParams.get("v"))}/hqdefault.jpg`})),wc=[{id:"videos",label:"Videos"},{id:"clips",label:"Viral clips",browseHref:"#/shorts",browseLabel:"Browse existing PIKK Clips"},{id:"songs",label:"Songs",browseHref:"#/music",browseLabel:"Explore PIKK Music"},{id:"photos",label:"Photos",browseHref:"#/home",browseLabel:"Explore PIKK Home"}];function BS(){const e=Oa[0],t=Oa.map((s,i)=>`
    <button type="button" class="pikk-viral-choice${i===0?" is-selected":""}"
      data-viral-pick="${i}" aria-pressed="${i===0}">
      <span class="pikk-viral-choice-num">${String(i+1).padStart(2,"0")}</span>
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
        <div class="pikk-viral-hero-mark" aria-hidden="true"><img class="pikk-viral-hero-logo" src="${l(NS())}" alt="" decoding="async" loading="eager"></div>
      </section>

      <div class="pikk-viral-notice" role="status">
        <strong>PREVIEW · NOT BROADCASTING</strong>
        <span>Real-time viewer counts, live chat, engagement ranking and 24/7 playback are not connected. Nothing here is represented as live.</span>
      </div>

      <nav class="pikk-viral-tabs" aria-label="Viral Live content types" role="tablist">
        ${wc.map((s,i)=>`<button type="button" role="tab" data-viral-type="${s.id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}" aria-controls="viral-panel-${s.id}" id="viral-tab-${s.id}">${s.label}</button>`).join("")}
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
        <div class="pikk-viral-section-head"><h3>Up next · source library</h3><span>Manual preview · ${Oa.length} existing music videos</span></div>
        <div class="pikk-viral-queue" id="pikkViralQueue" role="group" aria-label="Choose an original video source">${t}</div>
      </section>

      ${wc.filter(s=>s.id!=="videos").map(s=>`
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
  `,{lead:"Discover the planned 24/7 viral channel · preview only"})}function jS(e){const t=e.querySelector("#pikkViralPreview");if(!t)return;t.querySelectorAll("[data-viral-pick]").forEach(n=>{n.addEventListener("click",()=>{const o=Number(n.dataset.viralPick),r=Oa[o];r&&(t.querySelector("#pikkViralTitle").textContent=r.title,t.querySelector("#pikkViralCreator").textContent=r.artist+" · Watch from the original publisher",t.querySelector("#pikkViralSource").href=r.url,t.querySelector("#pikkViralThumbnail").src=r.thumbnail,t.querySelectorAll("[data-viral-pick]").forEach(c=>{const d=c===n;c.classList.toggle("is-selected",d),c.setAttribute("aria-pressed",String(d))}))})});const s=Array.from(t.querySelectorAll("[data-viral-pick]"));s.forEach((n,o)=>{n.addEventListener("keydown",r=>{if(!["ArrowRight","ArrowLeft","ArrowDown","ArrowUp","Home","End"].includes(r.key))return;r.preventDefault();const c=s.length-1,d=r.key==="Home"?0:r.key==="End"?c:(o+(["ArrowRight","ArrowDown"].includes(r.key)?1:-1)+s.length)%s.length,u=s[d];u.click(),u.focus(),u.scrollIntoView({block:"nearest",inline:"nearest"})})});const i=Array.from(t.querySelectorAll("[data-viral-type]"));function a(n,o=!1){const r=n.dataset.viralType;i.forEach(c=>{const d=c===n;c.setAttribute("aria-selected",String(d)),c.tabIndex=d?0:-1}),t.querySelectorAll("[data-viral-panel]").forEach(c=>{c.hidden=c.dataset.viralPanel!==r}),o&&(n.focus(),n.scrollIntoView({block:"nearest",inline:"nearest"}))}i.forEach((n,o)=>{n.addEventListener("click",()=>a(n)),n.addEventListener("keydown",r=>{if(!["ArrowRight","ArrowLeft","Home","End"].includes(r.key))return;r.preventDefault();const c=i.length-1,d=r.key==="Home"?0:r.key==="End"?c:(o+(r.key==="ArrowRight"?1:-1)+i.length)%i.length;a(i[d],!0)})})}function xi(e){if(typeof e!="string")return"";const t=e.trim();if(!/^https:\/\//i.test(t)||t.length>300||/[\x00-\x1f\x7f\\]/.test(t))return"";try{const s=new URL(t);return s.protocol!=="https:"||!s.hostname||s.username||s.password||s.href.length>300?"":s.href}catch{return""}}function ri(){H("#/marketplace")}const FS={pending:"Pending",approved:"Approved",rejected:"Rejected"},US=[{v:"sponsored_post",label:"Sponsored post"},{v:"livestream_promo",label:"Livestream promo"},{v:"affiliate",label:"Affiliate link"},{v:"storefront",label:"Product storefront"}];function GS(){const{brandApps:e,user:t}=D(),s=ah(),i=s.filter(r=>r.active),a=i.length?i.map(r=>`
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
          ${xi(r.url)?`<a class="btn" href="${l(xi(r.url))}" target="_blank" rel="noopener noreferrer">Visit offer</a>`:r.url?'<span class="muted">Offer link unavailable</span>':""}
          <button class="btn ghost listing-toggle" data-id="${l(r.id)}" data-active="0">Hide · demo</button>
        </div>
      </article>`).join(""):'<div class="card"><p class="muted" style="margin:0">No active sponsored listings yet. Apply as a brand or create a demo listing below.</p></div>',n=e.length?e.map(r=>`
      <div class="card" style="margin:0 0 10px;background:#12121a" data-app="${l(r.id)}">
        <div class="row wrap">
          <strong>${l(r.brand)}</strong>
          <span class="chip">${l(FS[r.status]||r.status)}</span>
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
    ${a}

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
          ${US.map(r=>`<option value="${r.v}">${l(r.label)}</option>`).join("")}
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
  `;return L("Marketplace",o,{lead:"Brand applications & sponsored listings · localStorage demo."})}function VS(e){var t,s;(t=e.querySelector("#mSubmit"))==null||t.addEventListener("click",()=>{var o,r,c,d,u,m,p,f;const i=((r=(o=e.querySelector("#mUrl"))==null?void 0:o.value)==null?void 0:r.trim())||"",a=xi(i);if(i&&!a)return g("Enter a valid HTTPS offer URL");const n=th({brand:(c=e.querySelector("#mBrand"))==null?void 0:c.value,contact:(d=e.querySelector("#mContact"))==null?void 0:d.value,email:(u=e.querySelector("#mEmail"))==null?void 0:u.value,budget:(m=e.querySelector("#mBudget"))==null?void 0:m.value,campaign:(p=e.querySelector("#mCampaign"))==null?void 0:p.value,url:a,pitch:(f=e.querySelector("#mPitch"))==null?void 0:f.value});if((n==null?void 0:n.error)==="required")return g("Brand and email required");g("Application saved"),ri()}),e.querySelectorAll(".brand-status").forEach(i=>{i.addEventListener("click",()=>{sh(i.dataset.id,i.dataset.status),g("Marked "+i.dataset.status),ri()})}),e.querySelectorAll(".brand-to-listing").forEach(i=>{i.addEventListener("click",()=>{const a=i.dataset.brand||"Brand",n=i.dataset.url||"",o=xi(n);if(n&&!o)return g("Offer URL is not safe; please enter a valid HTTPS URL");const r=hl({title:`${a} · sponsored`,brand:a,blurb:i.dataset.pitch||"Sponsored offer from approved brand application.",url:o,disclosure:"Paid partnership · TEST MODE",brandAppId:i.dataset.id});if(r!=null&&r.error)return g("Could not create listing");g("Listing published"),ri()})}),(s=e.querySelector("#lCreate"))==null||s.addEventListener("click",()=>{var o,r,c,d,u,m;const i=((r=(o=e.querySelector("#lUrl"))==null?void 0:o.value)==null?void 0:r.trim())||"",a=xi(i);if(i&&!a)return g("Enter a valid HTTPS offer URL");const n=hl({title:(c=e.querySelector("#lTitle"))==null?void 0:c.value,brand:(d=e.querySelector("#lBrand"))==null?void 0:d.value,blurb:(u=e.querySelector("#lBlurb"))==null?void 0:u.value,url:a,disclosure:(m=e.querySelector("#lDisc"))==null?void 0:m.value});if((n==null?void 0:n.error)==="required")return g("Title and brand required");g("Listing published"),ri()}),e.querySelectorAll(".listing-toggle").forEach(i=>{i.addEventListener("click",()=>{ih(i.dataset.id,i.dataset.active==="1"),g(i.dataset.active==="1"?"Listing shown":"Listing hidden"),ri()})})}function HS(e){const t=Array.isArray(e==null?void 0:e.messages)?e.messages:[],s=t.length?t[t.length-1]:null,i=String((e==null?void 0:e.peerName)||(e==null?void 0:e.peerId)||""),a=String((s==null?void 0:s.text)||"").slice(0,80);return`${i} ${a}`.toLowerCase()}function jp(e,t,s=!1){const i=Math.max(0,Math.trunc(Number(t)||0)),a=Math.min(i,Math.max(0,Math.trunc(Number(e)||0))),n=`conversation${i===1?"":"s"}`;return s?`Showing ${a} of ${i} ${n}`:`${i} ${n}`}function pe(e){H(e||"#/messages")}function zS(e){const t=e.messages||[];if(!t.length)return"No messages yet";const s=t[t.length-1];return(s.priority?"⚡ ":"")+(s.text||"").slice(0,80)}function WS(){return L("Messages",`<section class="pikk-msg-flow-hero" aria-label="PIKK messages sign-in">
      <span class="pikk-msg-flow-kicker">PIKK CONNECT · PRIVATE MESSAGES</span>
      <h2>Your conversations. <em>Your circle.</em></h2>
      <p>Try DMs, group conversations and the creator messages with a local demo account.</p>
      <span class="chip">TEST MODE · No server messaging</span>
    </section>
    <div class="card pikk-msg-flow-panel">
      <h3>Sign in required</h3>
      <p class="muted">Private DMs, team inbox, and group chats need a local demo account.</p>
      <a class="btn primary" href="#/profile">Sign in</a>
    </div>`,{lead:"Private messaging & team inbox · TEST MODE"})}function YS(e){const t=io(),s=t.filter(n=>ja(n)>0),i=D().messagePrefs||{allowDMs:!0,allowRequests:!0},a=t.map(n=>{const o=n.kind==="group",r=!o&&n.peerId==="dbs",c=[o?'<span class="chip">Group</span>':"",r?'<span class="chip">Team</span>':"",n.request?'<span class="chip">Request</span>':"",n.muted?'<span class="chip">Muted</span>':"",n.blocked?'<span class="chip">Blocked</span>':""].filter(Boolean).join(" "),d=ja(n),u=d?`<span class="chip msg-unread-chip" aria-label="${d} unread">${d}</span>`:"";return`
      <button type="button" class="msg-thread-row${d?" has-unread":""}" data-search="${l(HS(n))}" data-unread="${d>0}" data-open-thread="${l(n.id)}">
        <div class="pikk-msg-avatar" aria-hidden="true">${l(String(n.peerName||n.peerId||"?").slice(0,1).toUpperCase())}</div>
        <div class="pikk-msg-thread-body"><div class="msg-thread-top">
          <strong>${l(n.peerName||n.peerId)}</strong>
          <span class="muted">${l(z(n.updatedAt||0))}</span>
        </div>
        <div class="msg-thread-preview muted">${l(zS(n))}</div>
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
      <p id="pikkMsgResultCount" class="muted" role="status" aria-live="polite" aria-atomic="true" style="margin:8px 0 0;font-size:.875rem">${jp(t.length,t.length)}</p>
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
        ${a||`<div class="msg-empty">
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
          <input type="checkbox" id="msgPrefDMs" ${i.allowDMs?"checked":""}/>
        </label>
        <label class="toggle"><span>Allow requests</span>
          <input type="checkbox" id="msgPrefRequests" ${i.allowRequests?"checked":""}/>
        </label>
      </div>
    </div>
  `}function JS(){return`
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
    <section class="pikk-msg-contact-grid" aria-label="Available demo contacts">${Gi().map(s=>{const i=s.team||bd(s.id),a=s.team?"Creator message":i?"Message":"Message request";return`
      <article class="card msg-contact pikk-msg-contact-card">
        <div class="msg-contact-head">
          <span class="pikk-msg-contact-avatar" aria-hidden="true">${l(String(s.username||"?").slice(0,1).toUpperCase())}</span>
          <strong>${l(s.username)}</strong>
          ${s.team?'<span class="chip">Creator</span>':i?'<span class="chip">Mutual</span>':'<span class="chip">Request</span>'}
          ${s.handle?"":'<span class="chip">Demo · device-only</span>'}
        </div>
        <p class="muted" style="margin:6px 0 10px">${l(s.bio||"")}</p>
        <button type="button" class="btn ${s.team?"primary":""}" data-start-peer="${l(s.id)}" data-peer-name="${l(s.username)}" data-peer-handle="${l(s.handle||"")}">${l(a)}</button>
      </article>`}).join("")}</section>
  `}function QS(){return`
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
  `}function XS(e,{teamPriorityHint:t=!1}={}){const s=D().user,i=e.kind==="group",a=!i&&e.peerId==="dbs",n=!!e.blocked,o=(e.messages||[]).map(d=>`
      <div class="msg-bubble ${d.from===(s==null?void 0:s.id)?"mine":""} ${d.priority?"priority":""}">
        <div class="msg-bubble-meta">
          <strong>${l(d.fromName||d.from)}</strong>
          ${d.priority?'<span class="chip priority-chip">Priority</span>':""}
          <span class="muted">${l(z(d.at))}</span>
        </div>
        <div class="msg-bubble-text">${l(d.text)}</div>
      </div>`).join(""),r=e.request?'<div class="msg-banner">Message request · recipient approval stub (demo still delivers locally)</div>':"",c=t?'<div class="msg-banner priority">Next send can use Priority $2.99 TEST MODE (wallet note only — not charged).</div>':"";return`
    <section class="pikk-msg-flow-hero pikk-msg-flow-hero-thread" aria-label="Current PIKK conversation">
      <span class="pikk-msg-flow-kicker">PIKK CONNECT · ${i?"GROUP CHAT":a?"TEAM INBOX":"DIRECT MESSAGES"}</span>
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
            ${i?'<span class="chip">Group</span>':""}
            ${a?'<span class="chip">Team</span>':""}
            ${e.request?'<span class="chip">Request</span>':""}
            ${e.muted?'<span class="chip">Muted</span>':""}
            ${e.blocked?'<span class="chip">Blocked</span>':""}
          </div>
        </div>
        <div class="row wrap msg-privacy-btns" style="gap:6px">
          <button type="button" class="btn ghost" data-flag="mute">${e.muted?"Unmute":"Mute"}</button>
          <button type="button" class="btn ghost pikk-safety-tap" data-flag="block">${e.blocked?"Unblock":"Block"}</button>
          ${i?"":zo("data-report-category")}
          <button type="button" class="btn ghost danger pikk-safety-tap" data-flag="report">Report</button>
        </div>
        ${!i&&!Ii(e)?'<p class="muted msg-device-only-note" style="font-size:12px;margin:6px 0 0">Demo contact · Report and Block save on this device only — not sent to PIKK moderators.</p>':""}
      </div>
    </div>
    ${r}
    ${c}
    <div class="card msg-thread-card pikk-msg-flow-panel">
      <div class="msg-thread" id="msgThread">${o||'<p class="muted">No messages yet — say hi.</p>'}</div>
      ${n?'<p class="muted" style="margin-top:10px">Thread blocked · composer disabled (demo).</p>':`<div class="msg-composer">
               <input id="msgInput" placeholder="${a?"Write an inquiry…":"Message…"}" maxlength="500" />
               <button type="button" class="btn primary" id="msgSend">Send</button>
               ${a?'<button type="button" class="btn" id="msgSendPriority" title="TEST MODE — not charged">Priority $2.99</button>':""}
             </div>`}
    </div>
  `}function ZS(e=[]){return e.length?e.map(t=>{const s=t.peer_display_name||t.peer_handle||"PIKK user",i=t.last_message||"No messages yet",a=t.last_message_at||t.created_at;return`<button type="button" class="msg-thread-row persistent-msg-row" data-open-remote-thread="${l(t.id)}">
      <div class="pikk-msg-avatar" aria-hidden="true">${l(String(s).slice(0,1).toUpperCase())}</div>
      <div class="pikk-msg-thread-body">
        <div class="msg-thread-top"><strong>${l(s)}</strong><span class="muted">${a?l(z(Date.parse(a))):""}</span></div>
        <div class="msg-thread-preview muted">${l(i.slice(0,100))}</div>
        <div class="msg-thread-chips"><span class="chip">Persistent</span><span class="muted">@${l(t.peer_handle||"user")}</span></div>
      </div>
    </button>`}).join(""):'<div class="msg-empty"><p class="muted">No persistent conversations yet.</p><a class="btn primary" href="#/messages?view=new">Start a chat</a></div>'}function Sc(e,t=""){var o,r,c;const s=e==null?void 0:e.conversation,i=(e==null?void 0:e.messages)||[];if(!s)return'<div class="card muted">Conversation not found.</div>';const a=((o=s.peer)==null?void 0:o.display_name)||((r=s.peer)==null?void 0:r.handle)||"PIKK user",n=i.map(d=>{var m;const u=d.sender_id===t;return`<div class="msg-bubble ${u?"mine":""}">
      <div class="msg-bubble-meta"><strong>${u?"You":"@"+l(d.sender_handle||((m=s.peer)==null?void 0:m.handle)||"user")}</strong><span class="muted">${l(z(Date.parse(d.created_at)))}</span></div>
      <div class="msg-bubble-text">${l(d.body)}</div>
    </div>`}).join("");return`<section class="pikk-msg-flow-hero pikk-msg-flow-hero-thread"><span class="pikk-msg-flow-kicker">PIKK CONNECT · DIRECT MESSAGES</span><h2>${l(a)}</h2><p>Persistent private conversation stored on PIKK.</p><span class="chip">Backend message thread</span></section>
    <div class="card msg-thread-head pikk-msg-flow-panel"><button type="button" class="btn ghost" data-remote-inbox>← Inbox</button><h3 style="margin:10px 0 0">${l(a)}</h3>${(c=s.peer)!=null&&c.handle?`<div class="row wrap" style="margin-top:8px"><button type="button" class="btn ghost pikk-safety-tap" data-remote-flag="block" data-peer-handle="${l(s.peer.handle)}">Block</button>${zo("data-report-category")}<button type="button" class="btn ghost danger pikk-safety-tap" data-remote-flag="report" data-peer-handle="${l(s.peer.handle)}">Report</button></div>`:""}</div>
    <div class="card msg-thread-card pikk-msg-flow-panel">
      <div class="msg-thread" id="remoteMsgThread">${n||'<p class="muted">No messages yet — say hi.</p>'}</div>
      <div class="msg-composer"><input id="remoteMsgInput" placeholder="Message…" maxlength="4000" /><button type="button" class="btn primary" id="remoteMsgSend">Send</button></div>
    </div>`}function e0(e,t){var a,n,o;if(!t)return L("Messages",'<section class="pikk-msg-flow-hero"><span class="pikk-msg-flow-kicker">PIKK CONNECT · PRIVATE MESSAGES</span><h2>Your conversations.</h2><p>Sign in with your PIKK account to use persistent private messages.</p><span class="chip">Backend messaging</span></section><div class="card"><a class="btn primary" href="#/profile">Sign in</a></div>',{lead:"Persistent private messaging"});const s=((a=e==null?void 0:e.query)==null?void 0:a.view)||"",i=((n=e==null?void 0:e.query)==null?void 0:n.t)||"";if(i)return L("Messages",`<div id="persistentMessageThread" data-thread-id="${l(i)}"><div class="card muted">Loading conversation…</div></div>`,{lead:"Persistent private messaging"});if(s==="new"){const r=((o=e==null?void 0:e.query)==null?void 0:o.handle)||"";return L("Messages",`<section class="pikk-msg-flow-hero"><span class="pikk-msg-flow-kicker">PIKK CONNECT · NEW CONVERSATION</span><h2>Start a private chat.</h2><p>Enter the PIKK username you want to message.</p></section><div class="card pikk-msg-flow-panel"><button type="button" class="btn ghost" data-remote-inbox>← Inbox</button><form id="remoteNewChatForm" style="margin-top:12px"><div class="field"><label for="remotePeerHandle">PIKK username</label><input id="remotePeerHandle" name="handle" maxlength="30" pattern="[A-Za-z0-9_]{3,30}" autocomplete="off" required placeholder="username" value="${l(r)}" /></div><button class="btn primary" type="submit">Start conversation</button></form></div>`,{lead:"Persistent private messaging"})}return L("Messages",'<section class="pikk-messages-hero"><div><p class="kicker">PIKK CONNECT · MESSAGES</p><h2>Your conversations.</h2><p>Private messages tied to your PIKK account.</p></div><span class="pikk-messages-hero-mark" aria-hidden="true">✉</span></section><div class="pikk-msg-tools"><div class="pikk-msg-tool-actions"><a class="btn primary" href="#/messages?view=new">+ New chat</a></div></div><div class="card"><h3>Inbox</h3><div class="msg-inbox" id="persistentMsgInbox"><p class="muted">Loading conversations…</p></div></div>',{lead:"Persistent private messaging · backend stored"})}async function Fp(e){var a,n,o,r,c,d;const t=D().user;if(!t)return;e.querySelectorAll("[data-remote-inbox]").forEach(u=>u.addEventListener("click",()=>pe("#/messages")));const s=e.querySelector("#persistentMsgInbox");if(s)try{const u=await Nt.list();s.innerHTML=ZS(u.conversations||[]),s.querySelectorAll("[data-open-remote-thread]").forEach(m=>m.addEventListener("click",()=>pe("#/messages?t="+encodeURIComponent(m.dataset.openRemoteThread))))}catch(u){s.innerHTML=(u==null?void 0:u.status)===401?'<p class="muted">Your session expired. <a href="#/profile">Sign in again</a>.</p>':`<p class="muted">Could not load messages: ${l((u==null?void 0:u.message)||"Unknown error")}</p>`}(a=e.querySelector("#remoteNewChatForm"))==null||a.addEventListener("submit",async u=>{u.preventDefault();const m=u.currentTarget.elements.handle.value.trim();if(m)try{const p=await Nt.start(m);pe("#/messages?t="+encodeURIComponent(p.conversation.id))}catch(p){g((p==null?void 0:p.message)||"Could not start conversation")}});const i=e.querySelector("#persistentMessageThread");if(i){const u=i.dataset.threadId;try{const m=await Nt.get(u);i.innerHTML=Sc(m,t.id),await Nt.markRead(u).catch(()=>{}),(n=i.querySelector("[data-remote-inbox]"))==null||n.addEventListener("click",()=>pe("#/messages"));const p=((r=(o=m==null?void 0:m.conversation)==null?void 0:o.peer)==null?void 0:r.handle)||"";i.querySelectorAll("[data-remote-flag]").forEach(b=>b.addEventListener("click",()=>{var y;return Ei(b.dataset.remoteFlag==="block"?"block":"report",p,{category:((y=i.querySelector("[data-report-category]"))==null?void 0:y.value)||""})}));const f=async()=>{var k;const b=i.querySelector("#remoteMsgInput"),y=(k=b==null?void 0:b.value)==null?void 0:k.trim();if(!y)return g("Type a message");try{await Nt.send(u,y);const S=await Nt.get(u);i.innerHTML=Sc(S,t.id),Fp(e),g("Sent")}catch(S){g((S==null?void 0:S.message)||"Could not send")}};(c=i.querySelector("#remoteMsgSend"))==null||c.addEventListener("click",f),(d=i.querySelector("#remoteMsgInput"))==null||d.addEventListener("keydown",b=>{b.key==="Enter"&&(b.preventDefault(),f())});const v=i.querySelector("#remoteMsgThread");v&&(v.scrollTop=v.scrollHeight)}catch(m){i.innerHTML=(m==null?void 0:m.status)===404?'<div class="card muted">Conversation not found or unavailable.</div>':`<div class="card muted">Could not load conversation: ${l((m==null?void 0:m.message)||"Unknown error")}</div>`}}}function t0(e){var o,r,c;const t=D().user;if(_n())return e0(e,t);if(!t)return WS();Gi(),ao();const s=((o=e==null?void 0:e.query)==null?void 0:o.view)||"",i=((r=e==null?void 0:e.query)==null?void 0:r.t)||"",a=((c=e==null?void 0:e.query)==null?void 0:c.priority)==="1";let n;if(i){const d=vd(i);d?n=XS(d,{teamPriorityHint:a&&d.peerId==="dbs"}):n='<div class="card"><p class="muted">Thread not found.</p><button type="button" class="btn" id="msgBackInbox">← Inbox</button></div>'}else s==="new"?n=JS():s==="team"?n=QS():n=YS();return L("Messages",n,{lead:"DMs, group chats, and creator messages · TEST MODE"})}function s0(e,t,{go:s=pe}={}){e.querySelectorAll("[data-flag]").forEach(i=>{i.addEventListener("click",()=>{var n;if(!t)return;const a=i.dataset.flag;if(a==="mute"){const o=Jn(t.id,{muted:!t.muted});g(o.muted?"Muted":"Unmuted")}else if(a==="block")Jn(t.id,{blocked:!t.blocked}).blocked?Ei("block",Ii(t)):g("Unblocked on this device");else if(a==="report"){const o=((n=e.querySelector("[data-report-category]"))==null?void 0:n.value)||"";if(!o){Ei("report","",{category:o});return}Jn(t.id,{report:!0}),Ei("report",Ii(t),{category:o})}s("#/messages?t="+encodeURIComponent(t.id))})})}function i0(e){var d,u,m,p,f,v,b,y,k,S,E,w,A,M,T,$,_;const t=D().user;if(_n()){Fp(e);return}if(!t)return;const s=()=>pe("#/messages");(d=e.querySelector("#msgBackInbox"))==null||d.addEventListener("click",s),(u=e.querySelector("#msgMarkAllRead"))==null||u.addEventListener("click",()=>{const x=io().filter(O=>ja(O)>0);x.length&&(x.forEach(O=>fl(O.id)),g(`${x.length} conversation${x.length===1?"":"s"} marked read`),pe("#/messages"))}),(m=e.querySelector("#msgNewChat"))==null||m.addEventListener("click",()=>pe("#/messages?view=new")),(p=e.querySelector("#pikkNewChatTop"))==null||p.addEventListener("click",()=>pe("#/messages?view=new"));const i=()=>{var G,F;const x=String(((G=e.querySelector("#pikkMsgSearch"))==null?void 0:G.value)||"").trim().toLowerCase(),O=!!((F=e.querySelector("#pikkMsgUnreadOnly"))!=null&&F.checked);let B=0;e.querySelectorAll("#msgInbox [data-open-thread]").forEach(V=>{const W=!x||String(V.dataset.search||"").includes(x),Y=!O||V.dataset.unread==="true";V.hidden=!(W&&Y),V.hidden||B++});const j=e.querySelectorAll("#msgInbox [data-open-thread]").length,R=e.querySelector("#pikkMsgResultCount");R&&(R.textContent=jp(B,j,!!(x||O)));const P=e.querySelector("#pikkMsgNoResults");P&&(P.textContent=O?x?"No unread conversations match your search.":"No unread conversations.":"No conversations match your search.",P.hidden=B>0||!x&&!O);const N=e.querySelector("#pikkMsgClearFilters");N&&(N.hidden=!x&&!O)};(f=e.querySelector("#pikkMsgClearFilters"))==null||f.addEventListener("click",()=>{const x=e.querySelector("#pikkMsgSearch"),O=e.querySelector("#pikkMsgUnreadOnly");x&&(x.value=""),O&&(O.checked=!1),i(),x==null||x.focus()});const a=e.querySelector("#pikkMsgSearch");a==null||a.addEventListener("input",i),a==null||a.addEventListener("keydown",x=>{x.key!=="Escape"||!a.value||(x.preventDefault(),x.stopPropagation(),a.value="",i())}),(v=e.querySelector("#pikkMsgUnreadOnly"))==null||v.addEventListener("change",i),(b=e.querySelector("#msgEmptyNew"))==null||b.addEventListener("click",()=>pe("#/messages?view=new")),(y=e.querySelector("#msgOpenTeam"))==null||y.addEventListener("click",()=>pe("#/messages?view=team")),(k=e.querySelector("#pikkGroupTop"))==null||k.addEventListener("click",()=>{var x;return(x=e.querySelector("#msgOpenGroup"))==null?void 0:x.click()}),(S=e.querySelector("#msgOpenGroup"))==null||S.addEventListener("click",()=>{const x=lh();if(x!=null&&x.error){g("Sign in required");return}g("Opened DBS Fans"),pe("#/messages?t="+encodeURIComponent(x.id))}),(E=e.querySelector("#msgTeamFree"))==null||E.addEventListener("click",()=>{const x=$i("dbs","DatBoiSkeet");if(x.error)return g("Sign in required");pe("#/messages?t="+encodeURIComponent(x.id))}),(w=e.querySelector("#msgTeamPriority"))==null||w.addEventListener("click",()=>{const x=$i("dbs","DatBoiSkeet");if(x.error)return g("Sign in required");pe("#/messages?t="+encodeURIComponent(x.id)+"&priority=1")}),e.querySelectorAll("[data-start-peer]").forEach(x=>{x.addEventListener("click",()=>{const O=x.dataset.startPeer,B=x.dataset.peerName||O;if(O==="dbs"){pe("#/messages?view=team");return}const j=$i(O,B,{peerHandle:x.dataset.peerHandle||""});if(j.error)return g("Sign in required");j.request&&g("Request thread created · demo"),pe("#/messages?t="+encodeURIComponent(j.id))})}),e.querySelectorAll("[data-open-thread]").forEach(x=>{x.addEventListener("click",()=>{pe("#/messages?t="+encodeURIComponent(x.dataset.openThread))})}),(A=e.querySelector("#msgPrefDMs"))==null||A.addEventListener("change",x=>{gl({allowDMs:!!x.target.checked}),g(x.target.checked?"DMs allowed":"DMs disabled (stub)")}),(M=e.querySelector("#msgPrefRequests"))==null||M.addEventListener("change",x=>{gl({allowRequests:!!x.target.checked}),g(x.target.checked?"Requests allowed":"Requests disabled (stub)")});const n=new URLSearchParams(location.hash.split("?")[1]||"").get("t"),o=n?vd(n):null;o&&fl(o.id),s0(e,o);const r=x=>{if(!o)return;const O=e.querySelector("#msgInput"),B=(O==null?void 0:O.value)||"";let j;if(o.kind==="group"?j=ch(o.id,B):j=rh(o.peerId,o.peerName,B,{priority:!!x}),(j==null?void 0:j.error)==="empty")return g("Type a message");if(j!=null&&j.error)return g("Could not send");g(x?"Priority sent · TEST MODE $2.99 not charged":"Sent"),pe("#/messages?t="+encodeURIComponent(o.id))};(T=e.querySelector("#msgSend"))==null||T.addEventListener("click",()=>r(!1)),($=e.querySelector("#msgSendPriority"))==null||$.addEventListener("click",()=>r(!0)),(_=e.querySelector("#msgInput"))==null||_.addEventListener("keydown",x=>{x.key==="Enter"&&(x.preventDefault(),r(!1))});const c=e.querySelector("#msgThread");c&&(c.scrollTop=c.scrollHeight)}const $c=Object.freeze({releases:!0,lives:!0,messages:!0,quietHours:!1}),rs=Object.freeze([{key:"releases",title:"New music releases",detail:"Keep track of new DatBoiSkeet music and official drops.",group:"discover"},{key:"lives",title:"Livestreams",detail:"Choose whether you want live-session updates.",group:"discover"},{key:"messages",title:"Messages",detail:"Control conversation notification preferences.",group:"social"},{key:"quietHours",title:"Quiet hours",detail:"Save your preference for a quieter experience.",group:"social"}]);function Ec(e,t){const s=!!t[e.key];return`<label class="pikk-notif-row" for="pikk-notif-${e.key}">
    <span class="pikk-notif-row-copy"><strong>${e.title}</strong><small>${e.detail}</small></span>
    <input id="pikk-notif-${e.key}" type="checkbox" data-k="${e.key}" ${s?"checked":""} />
  </label>`}function a0(){const e=D().notifications||{},t=rs.filter(s=>!!e[s.key]).length;return L("Notifications",`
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
          ${rs.filter(s=>s.group==="discover").map(s=>Ec(s,e)).join("")}
        </section>
        <section class="pikk-notif-panel" aria-labelledby="pikkNotifSocialTitle">
          <div class="pikk-notif-panel-head"><span class="pikk-notif-panel-icon" aria-hidden="true">✉</span><div><span class="pikk-notif-kicker">YOUR SPACE</span><h3 id="pikkNotifSocialTitle">Social &amp; Focus</h3></div></div>
          ${rs.filter(s=>s.group==="social").map(s=>Ec(s,e)).join("")}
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
    </div>`,{lead:"Music, live and social preferences · browser-local demo."})}function n0(e){var i,a,n;const t=e.querySelector("#notifPrefs");if(!t)return;const s=o=>{const r=["releases","lives","messages"];Wn(Object.fromEntries(r.map(p=>[p,o]))),t.querySelectorAll("input[data-k]").forEach(p=>{r.includes(p.dataset.k)&&(p.checked=o)});const c=D().notifications||{},d=rs.filter(p=>!!c[p.key]).length,u=t.querySelector("#pikkNotifEnabled");u&&(u.textContent=`${d} of 4`);const m=t.querySelector("#pikkNotifStatus");m&&(m.textContent=o?"Music, live and message preferences resumed on this device. Real push delivery is not connected.":"Music, live and message preferences paused on this device. Real push delivery is not connected."),g(o?"Alerts resumed":"Alerts paused")};(i=t.querySelector("#pikkNotifPause"))==null||i.addEventListener("click",()=>s(!1)),(a=t.querySelector("#pikkNotifResume"))==null||a.addEventListener("click",()=>s(!0)),(n=t.querySelector("#pikkNotifReset"))==null||n.addEventListener("click",()=>{Wn($c),t.querySelectorAll("input[data-k]").forEach(c=>{c.checked=$c[c.dataset.k]});const o=t.querySelector("#pikkNotifEnabled");o&&(o.textContent="3 of 4");const r=t.querySelector("#pikkNotifStatus");r&&(r.textContent="Notification preferences restored to defaults on this device."),g("Defaults restored")}),t.querySelectorAll("input[data-k]").forEach(o=>{o.addEventListener("change",()=>{const r=o.dataset.k;if(!rs.some(p=>p.key===r))return;Wn({[r]:o.checked});const c=D().notifications||{},d=rs.filter(p=>!!c[p.key]).length,u=t.querySelector("#pikkNotifEnabled");u&&(u.textContent=`${d} of 4`);const m=t.querySelector("#pikkNotifStatus");m&&(m.textContent=`${rs.find(p=>p.key===r).title} preference saved on this device.`),g("Preference saved")})})}function es(){H("#/wallet")}function Z(e){return"$"+Number(e||0).toFixed(2)}function fa(e){return Number(e||0).toLocaleString()}const r0={pending:"Pending",completed:"Completed",rejected:"Rejected"};function o0(){const{wallet:e,user:t,coins:s}=D(),i=e||{balance:0,history:[]},a=zs(),n=[...(s==null?void 0:s.history)||[]].slice(0,10),o=Wm(),r=Pi(),c=oo().filter($=>$.count>0),d=md(t==null?void 0:t.id),u=[...i.history||[]].slice(-12).reverse(),m=[...r.earnings||[]].slice(0,20),p=r.payouts||[],f=p.find($=>$.status==="pending"),v=!f&&r.available>=r.threshold,b=r.verification==="demo_verified",y=u.length>0?`<ul class="list-plain">${u.map($=>`<li>
          <span>${l($.note||"Entry")}<br/><span class="muted" style="font-size:12px">${z($.at)}</span></span>
          <strong style="color:${Number($.amount)>=0?"var(--ok,#6dffb0)":"inherit"}">${Number($.amount)>=0?"+":""}${Z($.amount)}</strong>
        </li>`).join("")}</ul>`:'<p class="muted" style="margin:0">No fan USD credit activity yet.</p>',k=o.map($=>{const _=`pack_${$.coins}`;return`<button type="button" class="card coin-pack-btn" data-coins="${$.coins}" id="${l(_)}" style="text-align:left;cursor:pointer;margin:0;padding:12px;border:1px solid rgba(255,255,255,.08);background:#12121a">
        <div style="font-size:20px;font-weight:900">${fa($.coins)} <span class="muted" style="font-size:13px;font-weight:600">coins</span></div>
        <div class="muted" style="font-size:13px;margin-top:4px">${Z($.usd)} · TEST MODE</div>
        <div style="margin-top:8px"><span class="chip">Buy · demo credit</span></div>
      </button>`}).join(""),S=n.length>0?`<ul class="list-plain">${n.map($=>{const _=Number($.amount)||0;return`<li>
          <span>${l($.note||"Coins")}<br/><span class="muted" style="font-size:12px">${z($.at)}</span></span>
          <strong style="color:${_>=0?"var(--ok,#6dffb0)":"inherit"}">${_>=0?"+":""}${fa(_)}</strong>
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
    <p class="muted" style="font-size:12px;margin:8px 0 0">Default fees = demo 2.9% + $0.30. <strong>Live catalog gifts (t185u)</strong> treat listed USD as NET (fees $0) then 80/20. Seeded rows labeled in ledger.</p>`:'<p class="muted" style="margin:0">No creator earnings yet. Load demo earnings or receive Live tips/gifts.</p>',A=m.length>0?`<ul class="list-plain">${m.map($=>`<li>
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
        </li>`).join("")}</ul>`:"",M=p.length>0?p.map($=>`<div class="card" style="margin:0 0 10px;background:#12121a" data-payout="${l($.id)}">
        <div class="row wrap">
          <strong>${Z($.amount)}</strong>
          <span class="chip">${l(r0[$.status]||$.status)}</span>
          <span class="muted spacer" style="text-align:right;font-size:12px">${z($.at)}</span>
        </div>
        <p class="muted" style="margin:6px 0;font-size:12px">${l($.note||"Payout")} · ${($.earningIds||[]).length} earning line(s)</p>
        ${$.status==="pending"?`<div class="row wrap">
                <button class="btn primary payout-status" data-id="${l($.id)}" data-status="completed">Mark completed · demo</button>
                <button class="btn ghost payout-status" data-id="${l($.id)}" data-status="rejected">Reject · release hold</button>
              </div>`:$.reviewedAt?`<p class="muted" style="margin:0;font-size:12px">Reviewed ${z($.reviewedAt)}</p>`:""}
      </div>`).join(""):'<p class="muted">No payout requests yet.</p>',T=`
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
        <div class="pikk-wallet-metric"><span>Gift coins</span><strong>${fa(a)}</strong><small>Live gifting · demo</small></div>
        <div class="pikk-wallet-metric"><span>Fan USD credits</span><strong>${Z(i.balance)}</strong><small>Tips and requests · demo</small></div>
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
      <div style="font-size:32px;font-weight:900;margin-top:8px">${fa(a)} <span class="muted" style="font-size:16px;font-weight:600">coins</span></div>
      <p class="muted" style="margin:4px 0 12px">≈ ${Z(a*.02)} · stored in <code>dbs_v1.coins</code> (not USD <code>wallet</code>). Used for Live gift tray.</p>
      <h4 style="margin:0 0 8px;font-size:14px">Buy coin pack</h4>
      <div class="grid-2" style="gap:10px">${k}</div>
      <p class="muted" style="font-size:12px;margin:10px 0 0">No discounts · packs ${vn.map($=>`${$.coins}/$${$.usd}`).join(" · ")}. Demo credit only — no payment processor.</p>
      <h4 style="margin:16px 0 8px;font-size:14px">Recent coin activity</h4>
      ${S}
      <div class="row wrap" style="margin-top:12px">
        <a class="btn ghost" href="#/live">Go to Live · send gifts</a>
        <a class="btn ghost" href="#/earnings?cat=gifts">Gift earnings</a>
      </div>
    </div>

    <div class="card">
      <h3>Fan spendable USD credits</h3>
      <div style="font-size:32px;font-weight:900">${Z(i.balance)}</div>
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
      ${A?`<h4 style="margin:16px 0 8px;font-size:14px">Ledger (recent)</h4>${A}`:""}
    </div>

    <div class="card">
      <h3>Payout history</h3>
      <p class="muted" style="margin:0 0 10px">On-device demo approve / reject. Completed funds leave holds; rejected releases hold and untags earnings.</p>
      ${M}
    </div>
    </div>
  `;return L("Wallet & Payouts",T,{lead:"Creator Wallet & Payout Center · gift coins + fan USD · TEST MODE."})}function l0(e){var t,s,i,a,n;e.querySelectorAll(".coin-pack-btn").forEach(o=>{o.addEventListener("click",()=>{const r=Number(o.dataset.coins),c=pd(r);if((c==null?void 0:c.error)==="bad_package")return g("Unknown pack");if(c!=null&&c.error)return g("Could not buy coins");g(`+${r.toLocaleString()} coins · TEST MODE`),es()})}),(t=e.querySelector("#fanCredit5"))==null||t.addEventListener("click",()=>{br(5,"Demo credit +$5"),g("+$5 fan credits"),es()}),(s=e.querySelector("#fanCredit25"))==null||s.addEventListener("click",()=>{br(25,"Demo credit +$25"),g("+$25 fan credits"),es()}),(i=e.querySelector("#cwSeed"))==null||i.addEventListener("click",()=>{const o=(Pi().earnings||[]).length>0,r=kd({force:!0});g(o?"Demo earnings reloaded":`Loaded ${r.seeded||0} demo lines`),es()}),(a=e.querySelector("#cwPayout"))==null||a.addEventListener("click",()=>{const o=ph();if((o==null?void 0:o.error)==="pending_exists")return g("Payout already pending");if((o==null?void 0:o.error)==="below_threshold")return g("Below payout threshold");if(o!=null&&o.error)return g("Could not request payout");g("Payout requested · held"),es()}),(n=e.querySelector("#cwVerify"))==null||n.addEventListener("click",()=>{const r=Pi().verification!=="demo_verified";hh(r),g(r?"Demo verified":"Verification cleared"),es()}),e.querySelectorAll(".payout-status").forEach(o=>{o.addEventListener("click",()=>{const r=mh(o.dataset.id,o.dataset.status);if(r!=null&&r.error)return g("Could not update payout");g("Payout "+o.dataset.status),es()})})}function xc(e){H(e||"#/earnings")}function ce(e){return"$"+Number(e||0).toFixed(2)}const Up=[{id:"all",label:"All"},{id:"gifts",label:"Gifts"},{id:"tips",label:"Tips"},{id:"subscriptions",label:"Subscriptions"},{id:"clippers",label:"Clippers"},{id:"referrals",label:"Referrals"},{id:"sponsorships",label:"Sponsorships"},{id:"merch",label:"Merch"}];function Gp(){var t;const e=(((t=Ae().query)==null?void 0:t.cat)||"all").toLowerCase();return Up.some(s=>s.id===e)?e:"all"}function c0(e){return(e||[]).reduce((t,s)=>(t.gross+=Number(s.gross)||0,t.fees+=Number(s.fees)||0,t.net+=Number(s.net)||0,t.creatorShare+=Number(s.creatorShare)||0,t.dbsShare+=Number(s.dbsShare)||0,t),{gross:0,fees:0,net:0,creatorShare:0,dbsShare:0})}function oi(e){return Math.round(Number(e)*100)/100}function d0(){const e=Pi(),t=uh(),s=Gp(),i=[...e.earnings||[]].sort((b,y)=>(y.at||0)-(b.at||0)),a=s==="all"?i:i.filter(b=>b.category===s||s==="subscriptions"&&b.category==="paid_content"),n=c0(i),o=oo(),r=md(),c=s==="gifts"?`<div class="card" style="margin:0 0 12px;background:#12121a">
      <div class="row wrap">
        <span class="chip">t185u · catalog gifts</span>
        <span class="chip">80% creator / 20% PIKK · NET</span>
        <span class="chip">TEST MODE · listed USD = net</span>
      </div>
      <p class="muted" style="margin:8px 0 0;font-size:13px">Coin gifts from Live use <code>sendLiveGift</code> → creator earnings here. Viewers on Live / gift tray never see this split. ${r.length?`${r.length} gift line(s) on device.`:"Send a catalog gift on an active Live to populate."}</p>
    </div>`:"",d=Up.map(b=>{const y=b.id==="all"?"#/earnings":`#/earnings?cat=${b.id}`,k=b.id==="all"?i.length:i.filter(E=>E.category===b.id||b.id==="subscriptions"&&E.category==="paid_content").length,S=s===b.id;return`<a class="chip earn-filter${S?" active":""}" href="${y}" data-cat="${l(b.id)}" style="${S?"outline:1px solid var(--accent,#6dffb0);font-weight:700":""}">${l(b.label)}${k?` · ${k}`:""}</a>`}).join(""),u=Object.entries(t).map(([b,y])=>`<tr style="border-top:1px solid rgba(255,255,255,.06)">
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
            <td style="padding:8px 4px">${ce(b.gross)}</td>
            <td style="padding:8px 4px">${ce(b.fees)}</td>
            <td style="padding:8px 4px">${ce(b.net)}</td>
            <td style="padding:8px 4px"><strong>${ce(b.creatorShare)}</strong></td>
            <td style="padding:8px 4px">${ce(b.dbsShare)}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>`:"",f=a.length>0?`<ul class="list-plain">${a.map(b=>`<li style="align-items:flex-start">
          <span style="flex:1;min-width:0">
            <strong>${l(b.label||b.category)}</strong>
            ${b.payoutId?'<span class="chip">In payout</span>':'<span class="chip">Open</span>'}
            ${b.source==="seed"?'<span class="chip">Demo seed</span>':""}
            <br/><span class="muted" style="font-size:12px">${l(b.note||"")} · ${z(b.at)}</span>
            <br/><span class="muted" style="font-size:11px">gross ${ce(b.gross)} → fees ${ce(b.fees)} → net ${ce(b.net)} · creator ${b.creatorPct}% / PIKK ${b.dbsPct}%</span>
          </span>
          <span style="text-align:right;font-size:13px;white-space:nowrap">
            <strong>${ce(b.creatorShare)}</strong><br/>
            <span class="muted">PIKK ${ce(b.dbsShare)}</span>
          </span>
        </li>`).join("")}</ul>`:i.length===0?`<p class="muted" style="margin:0 0 12px">No earnings yet. Load demo lines or record a single demo earning below.</p>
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
          <div style="font-size:26px;font-weight:900">${ce(e.available)}</div>
        </div>
        <div>
          <p class="muted" style="margin:0;font-size:12px">Holds / in review</p>
          <div style="font-size:26px;font-weight:900">${ce(e.holds)}</div>
        </div>
        <div>
          <p class="muted" style="margin:0;font-size:12px">Lifetime creator share</p>
          <div style="font-size:22px;font-weight:800">${ce(oi(n.creatorShare))}</div>
        </div>
        <div>
          <p class="muted" style="margin:0;font-size:12px">Lifetime PIKK share</p>
          <div style="font-size:22px;font-weight:800">${ce(oi(n.dbsShare))}</div>
        </div>
      </div>
      <div class="row wrap" style="margin-top:10px">
        <span class="chip">Lifetime gross ${ce(oi(n.gross))}</span>
        <span class="chip">Fees ${ce(oi(n.fees))}</span>
        <span class="chip">Net ${ce(oi(n.net))}</span>
        <span class="chip">Threshold ${ce(e.threshold)}</span>
      </div>
      <div class="row wrap" style="margin-top:12px">
        <a class="btn primary" href="#/wallet">Open Wallet &amp; request payout</a>
        <button class="btn" id="earnSeed">${i.length?"Reload demo earnings":"Load demo earnings"}</button>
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
  `;return L("Creator Earnings",v,{lead:"Rewards, commissions & ledger · TEST MODE · payouts on Wallet (§27)."})}function u0(e){var t,s;(t=e.querySelector("#earnSeed"))==null||t.addEventListener("click",()=>{const i=(Pi().earnings||[]).length>0,a=kd({force:!0});g(i?"Demo earnings reloaded":`Loaded ${a.seeded||0} demo lines`),xc(Cc(Gp()))}),(s=e.querySelector("#earnDemoForm"))==null||s.addEventListener("submit",i=>{var c,d,u;i.preventDefault();const a=((c=e.querySelector("#earnCat"))==null?void 0:c.value)||"tips",n=Number((d=e.querySelector("#earnGross"))==null?void 0:d.value),o=(((u=e.querySelector("#earnNote"))==null?void 0:u.value)||"").trim()||"Manual demo earning";if(!(n>0))return g("Enter a positive gross amount");const r=ro({category:a,gross:n,note:o,source:"manual_demo"});g(`Recorded ${ce(r.creatorShare)} creator share`),xc(Cc(a))})}function Cc(e){return!e||e==="all"?"#/earnings":`#/earnings?cat=${e}`}function ts(){H("#/missions")}const Ac={song:"Song",album:"Album",video:"Video",live:"Livestream",app:"DBS App",interview:"Interview"};function p0(e){return"$"+Number(e||0).toFixed(0)}function m0(e){const t=Number(e)||0;if(!t)return"No deadline";const s=t-Date.now();if(s<0)return`Ended ${Math.ceil(-s/864e5)}d ago`;const i=Math.ceil(s/864e5);return i<=1?"Due today / tomorrow":`${i}d left`}function h0(e=14){return new Date(Date.now()+e*864e5).toISOString().slice(0,10)}function ga(){const{user:e}=D();if(e)return e;const t=ji("DemoCreator");return g("Signed in as DemoCreator · local demo"),t||D().user}function f0(){const{user:e}=D(),t=wn().sort((u,m)=>(m.createdAt||0)-(u.createdAt||0)),s=t.filter(u=>u.status==="active"||u.status==="paused"),i=t.filter(u=>u.status==="ended"||u.status==="draft"),a=new Set(t.flatMap(u=>(u.participants||[]).map(m=>m.userId).filter(Boolean))).size,n=t.reduce((u,m)=>u+(m.submissions||[]).length,0),o=u=>{const m=u.fundSource==="third_party"?'<span class="chip">20% management fee · disclosed</span>':'<span class="chip">DBS-funded · marketing expense</span>',p=Zh(u.id),f=e&&(u.participants||[]).some(S=>S.userId===e.id),v=(u.submissions||[]).filter(S=>e&&S.userId===e.id),b=p.length>0?p.slice(0,8).map((S,E)=>`<tr style="border-top:1px solid rgba(255,255,255,.06)">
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
        <span class="chip">${l(Ac[u.promoteType]||u.promoteType)}</span>
        <span class="chip">${l(u.status)}</span>
        <span class="chip">Budget ${p0(u.budget)}</span>
        <span class="chip">${l(m0(u.deadline))}</span>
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
    </article>`},r=s.length?s.map(o).join(""):t.length?'<div class="card"><p class="muted" style="margin:0">No active or paused missions. Create one or resume from archive.</p></div>':"",c=i.length>0?`<div class="card"><h3>Archive</h3>${i.map(o).join("")}</div>`:"",d=`
    <div class="pikk-missions-studio">
      <section class="pikk-missions-hero" aria-label="PIKK Missions Studio overview">
        <p class="pikk-missions-kicker">PIKK CREATOR STUDIO · PROMOTIONAL CAMPAIGNS</p>
        <h2>Make your next <span>move count.</span></h2>
        <p>Explore creator missions, share your work and track demo rankings. Campaign budgets and points are examples, not real earnings.</p>
        <div class="pikk-missions-stats" aria-label="Current demo mission totals">
          <div class="pikk-missions-stat"><strong>${s.length}</strong><span>Open / paused</span></div>
          <div class="pikk-missions-stat"><strong>${a}</strong><span>Demo creators</span></div>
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
              ${Object.entries(Ac).map(([u,m])=>`<option value="${u}">${l(m)}</option>`).join("")}
            </select>
          </div>
          <div class="field"><label>Budget (USD)</label><input name="budget" id="msnBudget" type="number" min="0" step="1" value="500" /></div>
        </div>
        <div class="grid-2">
          <div class="field"><label>Deadline</label><input name="deadline" id="msnDeadline" type="date" value="${h0(14)}" /></div>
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
  `;return L("Missions",d,{lead:"Promotional campaigns · Clippers & creators · TEST MODE (§6)."})}function g0(e){var t,s,i;(t=e.querySelector("#msnSeed"))==null||t.addEventListener("click",()=>{const a=wn().length>0,n=ef({force:!0});g(a?"Demo missions reloaded":`Loaded ${n.seeded||0} demo missions`),ts()}),(s=e.querySelector("#msnSignIn"))==null||s.addEventListener("click",()=>{ga(),ts()}),(i=e.querySelector("#msnCreate"))==null||i.addEventListener("submit",a=>{var p,f,v,b,y,k;a.preventDefault();const n=((p=e.querySelector("#msnTitle"))==null?void 0:p.value)||"",o=((f=e.querySelector("#msnType"))==null?void 0:f.value)||"app",r=Number((v=e.querySelector("#msnBudget"))==null?void 0:v.value)||0,c=((b=e.querySelector("#msnDeadline"))==null?void 0:b.value)||"",d=((y=e.querySelector("#msnFund"))==null?void 0:y.value)||"dbs",u=((k=e.querySelector("#msnReward"))==null?void 0:k.value)||"",m=Wh({title:n,promoteType:o,budget:r,deadline:c,fundSource:d,reward:u,status:"active"});if(m.error)return g("Title required");g(`Mission created · ${m.title}`),ts()}),e.querySelectorAll("[data-join]").forEach(a=>{a.addEventListener("click",()=>{ga();const n=a.getAttribute("data-join"),o=Jh(n);if(o.error==="signin")return g("Sign in required");if(o.error==="already_joined")return g("Already joined");if(o.error==="not_active")return g("Mission not active");if(o.error)return g("Could not join");g("Joined mission · referral code assigned"),ts()})}),e.querySelectorAll("[data-bump]").forEach(a=>{a.addEventListener("click",()=>{ga();const n=a.getAttribute("data-bump"),o=Xh(n,5);if(o.error)return g(o.error==="not_joined"?"Join first":"Bump failed");g("+5 demo points"),ts()})}),e.querySelectorAll("[data-status]").forEach(a=>{a.addEventListener("click",()=>{const n=a.getAttribute("data-status"),o=a.getAttribute("data-next");if(Yh(n,o).error)return g("Status update failed");g(`Mission → ${o}`),ts()})}),e.querySelectorAll("form.msn-proof").forEach(a=>{a.addEventListener("submit",n=>{var d;n.preventDefault(),ga();const o=a.getAttribute("data-id"),r=((d=a.querySelector('[name="proof"]'))==null?void 0:d.value)||"",c=Qh(o,{proof:r});if(c.error==="required")return g("Enter a URL or note");if(c.error==="not_joined")return g("Join first");if(c.error==="not_active")return g("Mission not active");if(c.error)return g("Submit failed");g("Proof submitted · pending manual review · +10 pts"),ts()})})}const v0="AL:Alabama,AK:Alaska,AZ:Arizona,AR:Arkansas,CA:California,CO:Colorado,CT:Connecticut,DE:Delaware,FL:Florida,GA:Georgia,HI:Hawaii,ID:Idaho,IL:Illinois,IN:Indiana,IA:Iowa,KS:Kansas,KY:Kentucky,LA:Louisiana,ME:Maine,MD:Maryland,MA:Massachusetts,MI:Michigan,MN:Minnesota,MS:Mississippi,MO:Missouri,MT:Montana,NE:Nebraska,NV:Nevada,NH:New Hampshire,NJ:New Jersey,NM:New Mexico,NY:New York,NC:North Carolina,ND:North Dakota,OH:Ohio,OK:Oklahoma,OR:Oregon,PA:Pennsylvania,RI:Rhode Island,SC:South Carolina,SD:South Dakota,TN:Tennessee,TX:Texas,UT:Utah,VT:Vermont,VA:Virginia,WA:Washington,WV:West Virginia,WI:Wisconsin,WY:Wyoming,DC:District of Columbia".split(",").map(e=>e.split(":")),b0=new Map(v0.flatMap(([e,t])=>[[e.toLowerCase(),e],[t.toLowerCase(),e]])),Ut=e=>String(e||"").trim().replace(/\s+/g," ").toLowerCase(),Tc=e=>b0.get(Ut(e))||Ut(e),y0=(e,t)=>!t||[e.username,e.bio,e.title,e.text,e.hostName,e.artist,e.type].some(s=>Ut(s).includes(t));function Vp({query:e="",keywordQuery:t,locationLabel:s=""}={}){const i=String(t===void 0?e:t).trim(),a=String(s||"").trim();return[i?"for “"+i+"”":"",a?"in "+a:""].filter(Boolean).join(" ")}function Ic(e,{city:t="",state:s=""}={}){if(!e||e.locationDiscoverable!==!0||e.private===!0||e.isPrivate===!0)return!1;const i=e.location&&typeof e.location=="object"?e.location:e;return!Ut(i.city)||!Ut(i.state)?!1:(!t||Ut(i.city)===Ut(t))&&(!s||Tc(i.state)===Tc(s))}function k0(e,{city:t="",state:s="",query:i=""}={}){const a=Ut(i),n=p=>Ic(p,{city:t,state:s})&&y0(p,a),o=e.exploreDiscoverable===!0&&Ic(e.user,{city:t,state:s}),r=Object.values(e.profiles||{}).filter(p=>{var f;return(((f=e.user)==null?void 0:f.id)==null||p.id!==e.user.id||o)&&n(p)});e.exploreDiscoverable===!0&&n(e.user)&&!r.some(p=>p.id===e.user.id)&&r.push(e.user);const c=(e.posts||[]).filter(n),d=(e.catalog||[]).filter(p=>p.published===!0&&n(p)),u=e.live&&!e.live.endedAt&&n(e.live)?[{...e.live,status:"live"}]:[],m=(e.liveHistory||[]).filter(n).map(p=>({...p,status:"ended"}));return{query:String(i||"").trim()||"City & State",keywordQuery:String(i||"").trim(),locationLabel:[t,s].map(p=>String(p||"").trim()).filter(Boolean).join(", "),profiles:r,posts:c,music:d.filter(p=>p.type==="song"||p.type==="album"),videos:d.filter(p=>p.type==="video"),pictures:d.filter(p=>p.type==="picture"),lives:[...u,...m],products:(e.listings||[]).filter(p=>p.active!==!1&&n(p))}}const w0=[{id:"trending",label:"Trending"},{id:"following",label:"Following"},{id:"discover",label:"Discover"}];function S0(){return!!D().exploreDiscoverable}function Fe({href:e,title:t,meta:s,chip:i}){return`<a class="explore-hit" href="${l(e)}">
    <div>
      <strong>${l(t)}</strong>
      <div class="muted" style="font-size:12px;margin-top:2px">${l(s||"")}</div>
    </div>
    ${i?`<span class="chip">${l(i)}</span>`:""}
  </a>`}function Ot(e,t,s){return t?`<div class="card explore-section">
    <h3>${l(e)}</h3>
    <div class="explore-hits">${t}</div>
  </div>`:`<div class="card explore-section">
      <h3>${l(e)}</h3>
      <p class="muted" style="margin:0">${l(s||"No matches")}</p>
    </div>`}function rn(e){if(!e||!e.query)return`<div class="card" id="exploreResults">
      <p class="muted" style="margin:0">Search creators, fans, songs, albums, videos, posts, livestreams, and products. Exact locations are never indexed.</p>
    </div>`;const t=l(Vp(e)),s=e.posts.length+e.profiles.length+e.music.length+e.videos.length+e.lives.length+e.products.length+e.pictures.length;if(!s)return`<div class="card" id="exploreResults">
      <p style="margin:0 0 6px"><strong>No results ${t}</strong></p>
      <p class="muted" style="margin:0">${e.locationLabel?"Only content explicitly opted into city/state discovery can appear here. No matching public location tags are available in this demo.":"Try another keyword, or browse Trending / Discover below. Report spam from a result’s destination page (demo shell)."}</p>
    </div>`;const i=e.posts.slice(0,8).map(p=>Fe({href:"#/posts",title:(p.text||"").slice(0,90)||"Post",meta:`@${p.username||"user"} · ${z(p.at||Date.now())}`,chip:"Post"})).join(""),a=e.profiles.slice(0,8).map(p=>Fe({href:`#/profile/${encodeURIComponent(p.id)}`,title:`@${p.username||p.id}`,meta:(p.bio||"Creator / fan").slice(0,80),chip:p.verified?"Verified":"Profile"})).join(""),n=e.music.slice(0,8).map(p=>Fe({href:"#/music",title:p.title,meta:`${p.artist||"Artist not credited"} · ${p.type}`,chip:p.type==="album"?"Album":"Song"})).join(""),o=e.videos.slice(0,8).map(p=>Fe({href:"#/videos",title:p.title,meta:`${p.artist||"Artist not credited"} · Video catalog`,chip:"Video"})).join(""),r=e.pictures.slice(0,8).map(p=>Fe({href:"#/home",title:p.title,meta:`${p.artist||"Creator not credited"} · picture`,chip:"Picture"})).join(""),c=e.lives.slice(0,8).map(p=>Fe({href:"#/live",title:p.title||"Livestream",meta:`@${p.hostName||"host"} · ${p.status==="live"?"LIVE now":"Ended"}`,chip:p.status==="live"?"Live":"Replay"})).join(""),d=e.products.slice(0,8).map(p=>Fe({href:"#/marketplace",title:p.title,meta:`${p.brand||"Brand"} · ${p.disclosure||"Sponsored"}`,chip:"Ad"})).join(""),u=e.query.toLowerCase(),m=e.locationLabel?"":[...Ls.filter(p=>p.title.toLowerCase().includes(u)||p.artist.toLowerCase().includes(u)||u.includes("music")||u.includes("song")||u.includes("album")).map(p=>Fe({href:"#/music",title:p.title,meta:`${p.artist} · ${p.status}`,chip:"Cover"})),...fe.filter(p=>p.title.toLowerCase().includes(u)||(p.artist||"").toLowerCase().includes(u)||u.includes("video")||u.includes("mv")).map(p=>Fe({href:"#/videos",title:p.title,meta:`${p.artist||"Artist not credited"} · Official MV`,chip:"MV"}))].join("");return`<div id="exploreResults">
    <p class="muted" style="margin:0 0 10px">${s} result${s===1?"":"s"} ${t}</p>
    ${Ot("People",a,"No matching creators or fans")}
    ${Ot("Posts",i,"No matching posts")}
    ${Ot("Music (catalog)",n,"No published songs/albums")}
    ${Ot("Videos (catalog)",o,"No published videos")}
    ${Ot("Pictures",r,"No published pictures")}
    ${Ot("Livestreams",c,"No live or history matches")}
    ${Ot("Products / ads",d,"No marketplace listings")}
    ${m?Ot("Music-based picks",m):""}
  </div>`}function $0(){const e=vh(10);return e.length?`<div class="section-swipe explore-trend">
    ${e.map(t=>`<a class="preview-card" href="${l(t.href)}">
        <strong>${l(t.title)}</strong>
        <span class="muted">${l(t.subtitle)}${t.score?` · ♥${t.score}`:""}</span>
      </a>`).join("")}
  </div>`:'<p class="muted">Nothing trending yet — like posts or publish catalog items.</p>'}function E0(){const e=D().user;if(!e)return'<div class="card"><p class="muted" style="margin:0">Sign in on <a href="#/profile">Profile</a> to see accounts you follow. Demo only — no exact locations.</p></div>';const t=e.following||[];return t.length?`<div class="card explore-section"><h3>Following</h3><div class="explore-hits">${t.map(i=>{var n;const a=((n=D().profiles)==null?void 0:n[i])||{id:i,username:i};return Fe({href:`#/profile/${encodeURIComponent(a.id)}`,title:`@${a.username||a.id}`,meta:(a.bio||"Following").slice(0,80),chip:"Following"})}).join("")}</div></div>`:`<div class="card"><p class="muted" style="margin:0">You're not following anyone yet. Discover suggested accounts below, then follow from their profile.</p></div>`}function x0(){const t=bh().slice(0,8).map(i=>Fe({href:`#/profile/${encodeURIComponent(i.id)}`,title:`@${i.username}`,meta:(i.bio||"Suggested").slice(0,80),chip:i.verified?"Verified":"Suggest"})).join(""),s=Ls.map(i=>Fe({href:"#/music",title:i.title,meta:`${i.artist} · music-based`,chip:"Cover"})).join("");return`
    <div class="card">
      <h3>Discoverability (opt-in)</h3>
      <p class="muted" style="margin:0 0 10px">Appear in Explore suggestions. Off by default. No exact locations stored or shown.</p>
      <label class="row" style="gap:8px;align-items:center">
        <input type="checkbox" id="exploreDiscoverable" ${S0()?"checked":""} />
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
    </div>`}function C0(){const e=[["connect","People & communities"],["videos","Watch & listen"],["music","Music"],["create","Create & broadcast"],["games","Games & competition"],["dating","Dating & friendship"],["shop","Shop & support"]],t=new Set;return`<section class="card pikk-explore-directory" aria-label="Explore PIKK sections"><p class="kicker">YOUR WORLD ON PIKK</p><h2>Explore everything</h2><p class="muted">Find the same sections as the main navigation, organized by purpose.</p><nav class="row wrap pikk-explore-jumps" aria-label="Jump to category">${e.map(([s,i])=>`<button type="button" class="btn ghost" data-explore-jump="${l(s)}">${l(i)}</button>`).join("")}</nav>${e.map(([s,i])=>{const a=Mn(s).flatMap(n=>n.items).filter(n=>n.href&&!t.has(n.href)&&t.add(n.href));return a.length?`<section class="pikk-explore-category" id="explore-category-${l(s)}" tabindex="-1"><h3>${l(i)}</h3><div class="grid-2">${a.map(n=>`<a class="preview-card" href="${l(n.href)}"><strong>${l(n.title)}</strong><small class="muted">${l(n.detail)}</small></a>`).join("")}</div></section>`:""}).join("")}<p><a class="btn" href="#/directory">Full PIKK Directory</a></p></section>
 <section class="card" aria-label="Explore media and shopping"><h2>Discover videos, posts & shopping</h2><div style="display:flex;gap:10px;overflow-x:auto;padding-bottom:10px">${Wa.slice(0,6).map(([s,i,a])=>`<a class="preview-card" style="flex:0 0 155px" href="https://www.youtube.com/watch?v=${a}" target="_blank" rel="noopener noreferrer"><img src="https://i.ytimg.com/vi/${a}/mqdefault.jpg" alt="" loading="lazy" style="width:100%;border-radius:8px"/><strong>${l(s)}</strong><small>${l(i)} · YouTube ↗</small></a>`).join("")}</div><div class="grid-2"><a class="preview-card" href="#/posts"><strong>Community posts</strong><small>Browse pictures, videos and discussions</small></a><a class="preview-card" href="#/shop"><strong>PIKK Shop</strong><small>Fashion and merchandise</small></a><a class="preview-card" href="#/live"><strong>Live rooms</strong><small>Explore livestream previews</small></a><a class="preview-card" href="#/money-watch"><strong>Money Watch</strong><small>Markets and business discussions</small></a></div></section>`}function A0(){const e=D().exploreTab||"trending",t=w0.map(a=>`<button type="button" role="tab" id="explore-tab-${a.id}" aria-controls="explorePanel" aria-selected="${a.id===e}" tabindex="${a.id===e?0:-1}" class="shop-chip${a.id===e?" on":""}" data-explore-tab="${a.id}">${l(a.label)}</button>`).join("");let s="";e==="following"?s=E0():e==="discover"?s=x0():s=`<div class="card">
      <h3>Trending Across PIKK</h3>
      <p class="muted" style="margin:0 0 10px">High-engagement public posts and seeded demo cards (not a full engagement pipeline).</p>
      ${$0()}
    </div>
    <div id="exploreResultsWrap">${rn(null)}</div>`;const i=`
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
    ${Dn("explore")}
    ${C0()}
  `;return L("Explore",i,{lead:"Universal search & discovery across PIKK.",badge:"Phase 2 demo"})}function Pc(e,t){var c,d,u,m,p,f,v,b,y;const s=((c=e.querySelector("#exploreCity"))==null?void 0:c.value.trim())||"",i=((d=e.querySelector("#exploreState"))==null?void 0:d.value.trim())||"",a=s||i?k0(D(),{city:s,state:i,query:t}):gh(t),n=e.querySelector("#exploreResultsWrap");if(n)n.innerHTML=rn(a);else{const k=e.querySelector("#explorePanel");if(k){let S=k.querySelector("#exploreLiveInsert");S||(S=document.createElement("div"),S.id="exploreLiveInsert",k.prepend(S)),S.innerHTML=rn(a)}}const o=(((u=a.posts)==null?void 0:u.length)||0)+(((m=a.profiles)==null?void 0:m.length)||0)+(((p=a.music)==null?void 0:p.length)||0)+(((f=a.videos)==null?void 0:f.length)||0)+(((v=a.lives)==null?void 0:v.length)||0)+(((b=a.products)==null?void 0:b.length)||0)+(((y=a.pictures)==null?void 0:y.length)||0),r=e.querySelector("#exploreSearchStatus");if(r){const k=Vp(a);r.textContent=a.query?`${o} result${o===1?"":"s"} ${k||"across PIKK"}.`:"Enter a keyword, city or state to search."}a.query&&g(o?`${o} result(s)`:"No matches")}function T0(e){var m;On(e),e.querySelectorAll("[data-explore-jump]").forEach(p=>p.addEventListener("click",()=>{const f=e.querySelector("#explore-category-"+p.dataset.exploreJump);f&&(f.focus({preventScroll:!0}),f.scrollIntoView({block:"start",behavior:"instant"}))}));const t=e.querySelector("#exploreQ"),s=e.querySelector("#exploreGo"),i=e.querySelector("#exploreClear"),a=e.querySelector("#exploreCity"),n=e.querySelector("#exploreState"),o=()=>Pc(e,(t==null?void 0:t.value)||"");s==null||s.addEventListener("click",o);function r(){var v;clearTimeout(c),t&&(t.value=""),a&&(a.value=""),n&&(n.value="");const p=e.querySelector("#exploreResultsWrap");p&&(p.innerHTML=rn(null)),(v=e.querySelector("#exploreLiveInsert"))==null||v.remove();const f=e.querySelector("#exploreSearchStatus");f&&(f.textContent="Ready to search PIKK."),g("Cleared")}i==null||i.addEventListener("click",r);let c;t==null||t.addEventListener("input",()=>{clearTimeout(c),c=setTimeout(o,220)});for(const p of[a,n])p==null||p.addEventListener("input",()=>{clearTimeout(c),c=setTimeout(o,220)}),p==null||p.addEventListener("keydown",f=>{f.key==="Escape"&&(t!=null&&t.value||a!=null&&a.value||n!=null&&n.value)?(f.preventDefault(),r(),p.focus()):f.key==="Enter"&&(f.preventDefault(),clearTimeout(c),o())});t==null||t.addEventListener("keydown",p=>{p.key==="Escape"&&(t.value||a!=null&&a.value||n!=null&&n.value)?(p.preventDefault(),r(),t.focus()):p.key==="Enter"&&(p.preventDefault(),clearTimeout(c),o())});const d=[...e.querySelectorAll("[data-explore-tab]")];function u(p,f=!1){var k;const v=(t==null?void 0:t.value)||"",b=(a==null?void 0:a.value)||"",y=(n==null?void 0:n.value)||"";if(clearTimeout(c),ol({exploreTab:p}),H("/explore"),v.trim()||b.trim()||y.trim()){const S=document.getElementById("app"),E=S==null?void 0:S.querySelector("#exploreQ");if(E){E.value=v;const w=S.querySelector("#exploreCity"),A=S.querySelector("#exploreState");w&&(w.value=b),A&&(A.value=y),Pc(S,v)}}f&&((k=document.getElementById("explore-tab-"+p))==null||k.focus())}d.forEach((p,f)=>{p.addEventListener("click",()=>u(p.dataset.exploreTab)),p.addEventListener("keydown",v=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(v.key))return;v.preventDefault();const b=d.length-1,y=v.key==="Home"?0:v.key==="End"?b:(f+(v.key==="ArrowRight"?1:-1)+d.length)%d.length;u(d[y].dataset.exploreTab,!0)})}),(m=e.querySelector("#exploreDiscoverable"))==null||m.addEventListener("change",p=>{ol({exploreDiscoverable:!!p.target.checked}),g(p.target.checked?"Discoverable on":"Discoverable off")})}let qa=null;const qs=e=>`${Number(e)||0} vote${Number(e)===1?"":"s"}`;function gt(e){H("#/giftbattles")}function Mc(){qa&&(clearInterval(qa),qa=null)}function Yo(e){const t=Math.max(0,Math.ceil(e/1e3)),s=Math.floor(t/60),i=t%60;return`${s}:${String(i).padStart(2,"0")}`}const Lc="Two live streamers · 60s round · audience votes decide · gifts don't score · 24-hour champion badge · TEST MODE";function I0(){const e=(t,s,i)=>`<div class="gb-split-tile" style="flex:1;min-width:0;text-align:center;border:2px dashed currentColor;border-radius:12px;padding:10px">
      <div class="muted" style="font-size:12px">Sample stream · preview</div>
      <strong>${t}</strong>
      <div class="gb-gifts">TEST gifts: ${s} <span class="muted">(does not score)</span></div>
      <div class="gb-score">${qs(i)}</div>
    </div>`;return`
    <div class="card" data-gb-signed-out>
      <span class="chip">TEST MODE · preview · sample data</span>
      <h3 style="margin:8px 0 4px">PIKK Battles: streamer vs streamer</h3>
      <p class="muted" style="margin:0">Two live streamers battle in a ${yn/1e3}-second round. Then the audience votes, and the most votes wins. Viewers can send TEST gifts, but gifts don&apos;t score. The winner gets a ${lo/36e5}-hour champion badge.</p>
      <p class="muted" style="margin:6px 0 0;font-size:12px"><em>Owner verification needed:</em> vote length (${Mi/1e3}s placeholder), tie handling, badge on a repeat or newer win, and who counts as a streamer.</p>
    </div>
    <div class="card" data-gb-preview="split" aria-label="Sample split screen (preview)">
      <h3 style="margin:0 0 8px">Sample split screen</h3>
      <div class="gb-split" style="display:flex;gap:8px;align-items:stretch">${e("Streamer A (sample)",10,2)}<div class="gb-vs" aria-hidden="true" style="align-self:center">VS</div>${e("Streamer B (sample)",25,1)}</div>
    </div>
    <div class="card" data-gb-preview="vote" aria-label="Sample vote screen (preview)">
      <div class="gb-countdown"><span class="gb-countdown-label">Vote: who won? (sample)</span> <span class="gb-countdown-clock">0:${String(Mi/1e3).padStart(2,"0")}</span></div>
      <p><strong>3 of 5 eligible viewers voted</strong> <span class="chip">sample</span></p>
      <p class="muted">In a battle, viewers tap a streamer&apos;s name to vote. Streamer A wins this sample on votes even with fewer gifts.</p>
    </div>
    `}function P0(){return`
    <div class="card gb-rules">
      <h3>How PIKK Battles work</h3>
      <ul class="gb-rules-list">
        <li><strong>Streamer vs streamer.</strong> A live streamer invites another live streamer; the invited streamer accepts or declines. Viewers cannot be contestants.</li>
        <li>Split screen · <strong>${yn/1e3}-second</strong> countdown starts when the invite is accepted.</li>
        <li>After the countdown, a <strong>${Mi/1e3}s audience vote</strong> <em>(vote length · owner verification needed)</em>. One vote per eligible viewer; the two streamers cannot vote.</li>
        <li><strong>Audience votes decide the winner, not gifts.</strong> Viewers can still send TEST gifts to a streamer; the gift tally is shown but does not score.</li>
        <li>Most votes wins and the winner is announced. Equal votes = tie, no badge <em>(tie handling · owner verification needed)</em>.</li>
        <li>The winner gets a <strong>${lo/36e5}-hour champion badge</strong>, counted from the moment of the win <em>(repeat win / newer champion · owner verification needed)</em>.</li>
      </ul>
      <p class="muted" style="margin:10px 0 0">TEST MODE · TEST gifts only · no real payments, wallet charges or server events.</p>
    </div>`}function M0(e){if(!e)return`
      <div class="card">
        <h3>Champion Spotlight</h3>
        <p class="muted" style="margin:0">No active champion. Win a battle to earn the 24-hour champion badge.</p>
      </div>`;const t=Math.max(0,(e.championUntil||0)-Date.now()),s=Math.floor(t/36e5),i=Math.floor(t%36e5/6e4);return`
    <div class="card gb-champion" role="status">
      <div class="row wrap" style="gap:8px;align-items:center">
        <span class="gb-sticker-slot" aria-hidden="true">${Bi("battle-crown",{className:"gift-sticker gift-sticker--battle"}).html}</span>
        <div class="chip" data-gb-badge>Champion · 24-hour badge</div>
      </div>
      <h3 class="gb-champion-name">${l(e.username)}</h3>
      <p class="muted" style="margin:0">
        ${l(qs(e.score))} · badge expires in ~${s}h ${i}m
        (<time data-gb-badge-expires datetime="${new Date(e.championUntil).toISOString()}">${l(new Date(e.championUntil).toLocaleString())}</time>)
      </p>
    </div>`}function L0(e,t){return e?`
      <div class="card gb-live-banner">
        <span class="chip">LIVE</span>
        <strong style="margin-left:8px">${l(t.title||"Live")}</strong>
        <p class="muted" style="margin:6px 0 0">You are streaming, so you can invite another live streamer <em>(who counts as a streamer · owner verification needed)</em>.</p>
      </div>`:`
    <div class="card" data-gb-gate="not-streamer">
      <h3>Only streamers can battle</h3>
      <p class="muted">PIKK Battles are streamer vs streamer. Go live first, then invite another live streamer. Viewers cannot be contestants.</p>
      <a class="btn primary" href="#/live">Go live first</a>
    </div>`}function Jo(e){const t=(s,i,a,n)=>`<div class="gb-split-tile" data-gb-tile="${n}" style="flex:1;min-width:0;text-align:center;border:2px dashed currentColor;border-radius:12px;padding:10px">
      <div class="muted" style="font-size:12px">TEST MODE · placeholder stream · no camera</div>
      <strong>${l(s.name)}</strong>
      <div class="gb-gifts" id="gbGift${n}">TEST gifts: ${l(String(i))} <span class="muted">(does not score)</span></div>
      ${a==null?"":`<div class="gb-score" id="gbVotes${n}">${l(qs(a))}</div>`}
    </div>`;return`<div class="gb-split" role="group" aria-label="Split screen" style="display:flex;gap:8px;align-items:stretch">
      ${t(e.challenger,e.giftA||0,e.status==="voting"||e.status==="ended"?e.votesA||0:null,"A")}<div class="gb-vs" aria-hidden="true" style="align-self:center">VS</div>${t(e.opponent,e.giftB||0,e.status==="voting"||e.status==="ended"?e.votesB||0:null,"B")}
    </div>`}function _0(e){return`
    <div class="card gb-battle" data-gb-status="pending">
      <h3>Invite sent</h3>
      <p><strong>${l(e.challenger.name)}</strong> invited streamer <strong>${l(e.opponent.name)}</strong>. The countdown starts when they accept.</p>
      ${Jo(e)}
      <p class="muted" style="margin-top:10px">Test control: act as the invited test streamer.</p>
      <div class="row wrap" style="gap:8px">
        <button type="button" class="btn primary" id="gbAccept">Accept as ${l(e.opponent.name)}</button>
        <button type="button" class="btn ghost" id="gbDecline">Decline as ${l(e.opponent.name)}</button>
      </div>
    </div>`}function D0(e){const t=Math.max(0,(e.endsAt||0)-Date.now()),s=(i,a)=>[1,5,10].map(n=>`<button type="button" class="btn" data-gb-gift="${i}" data-kind="gift" data-amt="${n}">TEST gift ${n} → ${l(a.name)}</button>`).join("");return`
    <div class="card gb-battle" data-gb-status="active">
      <div class="gb-countdown" aria-live="polite" aria-atomic="true">
        <span class="gb-countdown-label">Time left</span>
        <span class="gb-countdown-clock" id="gbClock">${l(Yo(t))}</span>
      </div>
      ${Jo(e)}
      <h3 style="margin-top:16px">Viewers: send a TEST gift to a streamer</h3>
      <div class="row wrap" style="gap:8px">${s("challenger",e.challenger)}</div>
      <div class="row wrap" style="gap:8px;margin-top:8px">${s("opponent",e.opponent)}</div>
      <p class="muted" style="margin:8px 0 0">TEST gifts only · they do not score; audience votes decide the winner · no wallet charge or payment.</p>
    </div>`}let Ms=wd[0];function O0(e){const t=Math.max(0,(e.voteEndsAt||0)-Date.now()),{voted:s,eligible:i}=$h(e),a=po(e);a.includes(Ms)||(Ms=a[0]);const n=(e.voters||[]).includes(Ms);return`
    <div class="card gb-battle" data-gb-status="voting">
      <div class="gb-countdown" aria-live="polite" aria-atomic="true">
        <span class="gb-countdown-label">Vote: who won?</span>
        <span class="gb-countdown-clock" id="gbVoteClock">${l(Yo(t))}</span>
      </div>
      <p class="muted" style="margin:0 0 8px">Vote window ${Mi/1e3}s <em>(owner verification needed)</em> · audience votes decide the winner, not gifts · streamers cannot vote.</p>
      ${Jo(e)}
      <p data-gb-turnout style="margin-top:10px"><strong>${s} of ${i} eligible viewers voted</strong> <span class="chip">TEST MODE · test viewer list</span></p>
      <label>Acting as test viewer: <select id="gbViewer">${a.map(o=>`<option ${o===Ms?"selected":""}>${l(o)}</option>`).join("")}</select></label>
      ${n?'<p class="muted">This viewer already voted.</p>':`<p>Tap a streamer to vote:</p>
      <p><button type="button" class="btn primary gb-vote-tap" data-gb-vote="challenger">${l(e.challenger.name)}</button>
      <button type="button" class="btn primary gb-vote-tap" data-gb-vote="opponent">${l(e.opponent.name)}</button></p>`}
    </div>`}function q0(e){var a,n;let t="Tie",s="Equal votes · no badge (tie handling · owner verification needed)";e.result==="win"&&e.winnerName?(t=`Winner · ${e.winnerName}`,s="24-hour champion badge awarded from the moment of the win"):e.result==="declined"&&(t="Declined",s="The invited streamer declined");const i=e.result==="win"?Bi("battle-win",{className:"gift-sticker gift-sticker--battle"}).html:"";return`
    <div class="card gb-battle gb-ended" data-gb-status="ended">
      <div class="row wrap" style="gap:8px;align-items:center">
        ${i?`<span class="gb-sticker-slot" aria-hidden="true">${i}</span>`:""}
        <div class="chip">${e.result==="win"?"Winner":e.result==="tie"?"Tie":"Ended"}</div>
      </div>
      <h3 class="gb-winner-banner">${l(t)}</h3>
      <p class="muted">${l(s)}</p>
      <p class="gb-score-text" style="margin:12px 0">
        Votes: ${l(((a=e.challenger)==null?void 0:a.name)||"?")} ${l(String(e.scoreA))} —
        ${l(((n=e.opponent)==null?void 0:n.name)||"?")} ${l(String(e.scoreB))} · TEST gifts (not scored): ${l(String(e.giftA||0))} — ${l(String(e.giftB||0))}
      </p>
      <button type="button" class="btn primary" id="gbClear">New battle</button>
    </div>`}function R0(e,t){if(!e)return"";const s=xh().map(i=>`<option value="${l(i.id)}">${l(i.name)} — ${l(i.bio)}</option>`).join("");return`
    <div class="card">
      <h3>Invite a live streamer</h3>
      ${t.invitationsEnabled?"":'<p class="gb-warn">Invitations are disabled in prefs — enable below to invite.</p>'}
      <label class="field"><span>Streamer</span><select id="gbOpponent">${s}</select></label>
      <div class="row wrap" style="gap:8px;margin-top:12px">
        <button type="button" class="btn primary" id="gbInvite" ${t.invitationsEnabled?"":"disabled"}>Send battle invite</button>
      </div>
      <p class="muted" style="margin:10px 0 0">Test streamers only · TEST MODE</p>
    </div>`}function K0(){const e=go(10),t=e.length?e.map((s,i)=>`<li class="gb-day-row">${zt("battle-win",{className:"gift-sticker gift-sticker--xs"})}<span class="chip">#${i+1}</span><strong>${l(s.username)}</strong></li>`).join(""):'<li class="muted">No winners yet today</li>';return`
    <div class="card gb-day-board" id="gbDayWinners">
      <div class="row wrap" style="justify-content:space-between;gap:8px">
        <h3 style="margin:0">Today&apos;s winners</h3>
        <span class="chip">${e.length}/10 · won today · badge 24h</span>
      </div>
      <p class="muted" style="margin:6px 0 8px;font-size:12px">Winners of battles that ended today · TEST MODE</p>
      <ol class="gb-list gb-day-list">${t}</ol>
    </div>`}function N0(){const e=Lh(12),t=Dh(15),s=e.length?e.map(a=>{var o,r;const n=a.result==="win"?`Winner ${a.winnerName}`:a.result==="tie"?"Tie":a.result||a.status;return`<li>
            <strong>${l(n)}</strong>
            <span class="muted"> · ${l(((o=a.challenger)==null?void 0:o.name)||"?")} ${l(qs(a.scoreA))} vs ${l(((r=a.opponent)==null?void 0:r.name)||"?")} ${l(qs(a.scoreB))} · ${l(z(a.endedAt||a.createdAt||0))} · ${l(a.mode||"")}</span>
          </li>`}).join(""):'<li class="muted">No battles yet.</li>';return`
    <div class="card">
      <h3>Top winners (local)</h3>
      <ol class="gb-list">${t.length?t.map((a,n)=>`<li><span class="chip">#${n+1}</span> <strong>${l(a.username)}</strong> <span class="muted">${a.wins} win${a.wins===1?"":"s"} · ${l(qs(a.points))}</span></li>`).join(""):'<li class="muted">Win a battle to appear here.</li>'}</ol>
    </div>
    <div class="card">
      <h3>Battle history</h3>
      <ul class="gb-list">${s}</ul>
    </div>`}function B0(e){return`
    <div class="card">
      <h3>Battle prefs</h3>
      <label class="toggle"><span>Allow battle invitations</span>
        <input type="checkbox" id="gbPrefInvites" ${e.invitationsEnabled?"checked":""}/>
      </label>
      <p class="muted" style="margin:8px 0 0">When off, new challenges are blocked. Existing active battles can still finish.</p>
    </div>`}function _c(){const{user:e,live:t}=D();if(!e)return L("PIKK Battles",Rr("battles")+I0(),{lead:Lc});fo();const s=Ks(),i=mo(),a=_h(),n=!!(t&&!t.endedAt);let o="";(s==null?void 0:s.status)==="pending"?o=_0(s):(s==null?void 0:s.status)==="active"?o=D0(s):(s==null?void 0:s.status)==="voting"?o=O0(s):(s==null?void 0:s.status)==="ended"?o=q0(s):o=R0(n,i);const r=`
    ${Rr("battles")}
    ${P0()}
    ${M0(a)}
    ${K0()}
    ${L0(n,t)}
    ${o}
    ${N0()}
    ${B0(i)}
  `;return L("PIKK Battles",r,{lead:Lc,badge:(s==null?void 0:s.status)==="active"?"BATTLE":a?"CHAMP":void 0})}function Dc(e){var i,a,n,o,r,c,d;Mc(),(i=e.querySelector("#gbPrefInvites"))==null||i.addEventListener("change",u=>{Ch({invitationsEnabled:u.target.checked}),g(u.target.checked?"Invitations on":"Invitations off")}),(a=e.querySelector("#gbInvite"))==null||a.addEventListener("click",()=>{var p;const u=Ah({opponentId:(p=e.querySelector("#gbOpponent"))==null?void 0:p.value}),m={signin:"Sign in first",invites_disabled:"Invitations disabled",not_streamer:"Only live streamers can invite",opponent_not_streamer:"You can only invite a live streamer",battle_in_progress:"Battle already in progress",self:"Pick another streamer"};if(u!=null&&u.error)return g(m[u.error]||String(u.error));g("Invite sent · waiting for the streamer to accept"),gt()});const t=()=>{var u,m;return(m=(u=Ks())==null?void 0:u.opponent)==null?void 0:m.id};(n=e.querySelector("#gbAccept"))==null||n.addEventListener("click",()=>{const u=Th({actorId:t()});if(u!=null&&u.error)return g(String(u.error));g("Battle started · 1:00"),gt()}),(o=e.querySelector("#gbDecline"))==null||o.addEventListener("click",()=>{const u=Ih({actorId:t()});if(u!=null&&u.error)return g(String(u.error));g("Invite declined"),gt()}),(r=e.querySelector("#gbClear"))==null||r.addEventListener("click",()=>{const u=Ph();if(u!=null&&u.error)return g("Battle still running");gt()}),e.querySelectorAll("[data-gb-gift]").forEach(u=>{u.addEventListener("click",()=>{var v;const m=Mh({side:u.dataset.gbGift,kind:u.dataset.kind||"gift",amount:Number(u.dataset.amt)||2,label:u.dataset.label||""});if(m!=null&&m.error)return g(m.error==="signin"?"Sign in first":"No active battle");if(((v=m.battle)==null?void 0:v.status)==="ended"){g(m.battle.result==="win"?`Winner · ${m.battle.winnerName}`:"Tie!"),gt();return}const p=e.querySelector("#gbGiftA"),f=e.querySelector("#gbGiftB");p&&f?(p.firstChild.textContent=`TEST gifts: ${m.battle.giftA} `,f.firstChild.textContent=`TEST gifts: ${m.battle.giftB} `):gt()})}),(c=e.querySelector("#gbViewer"))==null||c.addEventListener("change",u=>{Ms=u.target.value,gt()}),e.querySelectorAll("[data-gb-vote]").forEach(u=>{u.addEventListener("click",()=>{const m=Eh({viewerId:Ms,side:u.dataset.gbVote});if(m!=null&&m.error)return g(String(m.error));g("Vote counted"),gt()})});const s=e.querySelector("#gbClock")||e.querySelector("#gbVoteClock");if(s){const u=(d=Ks())==null?void 0:d.status;qa=setInterval(()=>{const m=fo();if(!m||m.status!==u){Mc(),(m==null?void 0:m.status)==="ended"&&g(m.result==="win"?`Winner · ${m.winnerName}`:"Tie!"),gt();return}const p=Math.max(0,((m.status==="voting"?m.voteEndsAt:m.endsAt)||0)-Date.now());s.textContent=Yo(p)},250)}}function Pe(){H("#/multiguest")}function j0(e){return(String(e||"?").trim().slice(0,2)||"?").toUpperCase()}function F0(e){const t=D().user;return!t||!e?!1:(t.following||[]).includes(e)}function Qo(e){return((e==null?void 0:e.guests)||[]).filter(t=>t.status==="joined")}function Hp(e){return((e==null?void 0:e.guests)||[]).filter(t=>t.status==="invited")}function Br(e,t){var i,a;return`${Number(((a=(i=e==null?void 0:e.giftSplit)==null?void 0:i.shares)==null?void 0:a[t])||0).toFixed(0)}%`}function U0(){return L("Multi-Guest Live",`<div class="card">
      <h3>Sign in required</h3>
      <p class="muted">Start a multi-guest demo session as host. No camera / WebRTC — fake stage tiles only.</p>
      <a class="btn primary" href="#/profile">Sign in</a>
    </div>`,{lead:"Invite 2–4 co-hosts · disclosed gift splits · TEST MODE"})}function G0(){return`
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
    </div>`}function dr({role:e,name:t,sub:s,muted:i,empty:a,followId:n}){if(a)return`
      <div class="mg-tile mg-tile-empty" aria-label="Empty guest slot">
        <div class="mg-avatar mg-avatar-empty">+</div>
        <div class="mg-tile-name muted">Open slot</div>
        <div class="mg-tile-sub muted">Invite a guest</div>
      </div>`;const o=i?'<span class="chip">Muted</span>':"",r=n&&n!=="dbs"?F0(n)?`<button class="btn ghost mg-follow" data-follow="${l(n)}" data-on="1">Following</button>`:`<button class="btn ghost mg-follow" data-follow="${l(n)}" data-on="0">Follow</button>`:n==="dbs"?'<a class="btn ghost" href="#/profile">Follow PIKK</a>':"";return`
    <div class="mg-tile ${e==="host"?"mg-tile-host":""} ${i?"mg-muted":""}">
      <div class="mg-avatar" aria-hidden="true">${l(j0(t))}</div>
      <div class="mg-tile-name">${l(t)}</div>
      <div class="mg-tile-sub">${l(s||"")} ${o}</div>
      <div class="mg-tile-actions">${r}</div>
    </div>`}function V0(e){var n,o;const t=Qo(e),s=[];s.push(dr({role:"host",name:e.hostName,sub:"Host",followId:e.hostId===((n=D().user)==null?void 0:n.id)?"dbs":e.hostId}));for(let r=0;r<(e.maxGuests||gs);r++){const c=t[r];c?s.push(dr({role:"guest",name:c.username,sub:"Guest",muted:c.muted,followId:c.id})):s.push(dr({empty:!0}))}const i=(o=e.giftSplit)!=null&&o.disclosed?'<span class="chip">Split disclosed</span>':'<span class="chip">Split pending</span>',a=e.broadcastReady?'<span class="chip">Broadcast ready</span>':'<span class="chip">Setup</span>';return`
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
          ${a}
          ${i}
        </div>
      </div>
      <p class="muted mg-stage-note">TEST MODE · placeholder tiles · no camera / bandwidth stream</p>
      <div class="row wrap" style="justify-content:space-between;align-items:center"><strong>${t.length+1} of ${(e.maxGuests||gs)+1} seats occupied</strong><span class="chip">${Hp(e).length} invitations pending</span></div>
      <div class="mg-grid" role="list">${s.join("")}</div>
      <div class="row wrap" style="gap:8px;margin-top:12px">
        <a class="btn ghost" href="#/music">PIKK Music</a>
        <a class="btn ghost" href="#/live">Solo Live</a>
        <button class="btn ghost danger" id="mgEnd">End session</button>
      </div>
    </div>`}function H0(e){const t=Oh(),s=new Set((e.guests||[]).filter(u=>u.status==="invited"||u.status==="joined").map(u=>u.id)),i=t.filter(u=>u.id!==e.hostId&&!s.has(u.id)),a=Hp(e),n=Qo(e),o=i.length?i.map(u=>`<option value="${l(u.id)}">${l(u.username)} — ${l(u.bio||"demo")}</option>`).join(""):'<option value="">No more demo guests</option>',r=a.length?a.map(u=>`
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
            <span class="muted" style="font-size:12px"> · gift ${l(Br(e,u.id))}</span>
          </span>
          <span class="row wrap" style="gap:6px">
            <button class="btn ghost mg-mute" data-id="${l(u.id)}" data-muted="${u.muted?"1":"0"}">
              ${u.muted?"Unmute":"Mute"}
            </button>
            <button class="btn ghost mg-leave" data-id="${l(u.id)}">Leave (sim)</button>
            <button class="btn ghost danger mg-remove" data-id="${l(u.id)}">Remove</button>
          </span>
        </li>`).join(""):'<li class="muted">No guests on stage yet — invite below.</li>',d=n.length+a.length>=(e.maxGuests||gs);return`
    <div class="card">
      <h3>Guests &amp; moderation</h3>
      <p class="muted" style="margin:0 0 8px">Host simulates Accept/Decline. Up to ${l(String(e.maxGuests||gs))} guests.</p>
      <ul class="mg-list">${c}</ul>
      <h4 style="margin:14px 0 6px">Pending invites</h4>
      <ul class="mg-list">${r}</ul>
      <div class="field" style="margin-top:12px">
        <span>Invite demo guest</span>
        <div class="row wrap" style="gap:8px;margin-top:6px">
          <select id="mgInviteSelect" ${d||!i.length?"disabled":""}>${o}</select>
          <button class="btn primary" id="mgInviteBtn" ${d||!i.length?"disabled":""}>Invite</button>
        </div>
      </div>
      ${d?'<p class="muted" style="margin:8px 0 0">Guest slots full (joined + pending).</p>':""}
    </div>`}function z0(e){var o,r;const t=Qo(e),s=[{id:e.hostId,username:e.hostName,role:"Host"},...t.map(c=>({id:c.id,username:c.username,role:"Guest"}))],i=((o=e.giftSplit)==null?void 0:o.mode)||"equal",a=!!((r=e.giftSplit)!=null&&r.disclosed),n=s.map(c=>{var u,m;const d=Number(((m=(u=e.giftSplit)==null?void 0:u.shares)==null?void 0:m[c.id])||0);return`
        <li class="mg-split-row">
          <span><strong>@${l(c.username)}</strong> <span class="chip">${l(c.role)}</span></span>
          ${i==="custom"&&!a?`<label class="mg-pct"><input type="number" min="0" max="100" step="1" class="mg-share-input" data-id="${l(c.id)}" value="${l(String(d))}" /> %</label>`:`<span class="chip">${l(String(Math.round(d)))}%</span>`}
        </li>`}).join("");return`
    <div class="card mg-split">
      <h3>Gift split disclosure</h3>
      <p class="muted">Required before broadcast when multiple hosts/guests share gifts. Display-only · TEST MODE · not a real payout.</p>
      <div class="row wrap" style="gap:8px;margin:10px 0">
        <button type="button" class="chip pikk-chip${i==="equal"?" on":""}" aria-pressed="${i==="equal"}" id="mgSplitEqual">Equal split</button>
        <button type="button" class="chip pikk-chip${i==="custom"?" on":""}" aria-pressed="${i==="custom"}" id="mgSplitCustom">Custom %</button>
      </div>
      <ul class="mg-list">${n}</ul>
      <p class="muted" style="margin:8px 0 0">Host share: <strong>${l(Br(e,e.hostId))}</strong>
        · Guests: ${t.length?t.map(c=>`@${l(c.username)} ${l(Br(e,c.id))}`).join(" · "):"none yet"}</p>
      ${a?`<p class="mg-ok" style="margin:10px 0 0">✓ Split disclosed ${e.giftSplit.disclosedAt?"· "+z(e.giftSplit.disclosedAt):""}. Broadcast ready (demo).</p>`:`<div class="row wrap" style="gap:8px;margin-top:12px">
               ${i==="custom"?'<button class="btn" id="mgSplitApply">Apply custom %</button>':""}
               <button class="btn primary" id="mgDisclose">Disclose &amp; ready broadcast</button>
             </div>
             <p class="muted" style="margin:8px 0 0">Custom % must total 100 among host + joined guests.</p>`}
    </div>`}function W0(e){return`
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
    </div>`}function Oc(e){return e.length?`
    <div class="card">
      <h3>Recent multi-guest sessions</h3>
      <ul class="mg-list">${e.slice(0,8).map(s=>{var a;const i=(s.guests||[]).filter(n=>n.status==="joined"||n.joinedAt).length;return`<li><strong>${l(s.title)}</strong> · ${l(String(i))} guests · ${z(s.endedAt||s.startedAt)}
        ${(a=s.giftSplit)!=null&&a.disclosed?" · split disclosed":""}</li>`}).join("")}</ul>
    </div>`:`
      <div class="card">
        <h3>Recent multi-guest sessions</h3>
        <p class="muted" style="margin:0">No ended sessions yet.</p>
      </div>`}function Y0(e){return`
    <div class="card">
      <h3>Start multi-guest session</h3>
      <p class="muted">You host as <strong>@${l(e.username)}</strong>. Invite demo contacts next — no real stream.</p>
      <div class="field" style="margin-top:10px">
        <span>Session title</span>
        <input id="mgTitle" maxlength="80" placeholder="e.g. Friday collab freestyle" value="PIKK Multi-Guest Demo" />
      </div>
      <button class="btn primary" id="mgStart" style="margin-top:12px">Start as host</button>
    </div>`}function J0(){const t=D().user;if(!t)return U0();kn();const s=_i(),i=qh();return!s||s.endedAt?L("Multi-Guest Live",`${G0()}${Y0(t)}${Oc(i)}`,{lead:"2–4 co-hosts · gift split disclosure · TEST MODE"}):L("Multi-Guest Live",`${V0(s)}${H0(s)}${z0(s)}${W0(s)}${Oc(i)}`,{lead:"Active collab session · fake stage · TEST MODE"})}function Q0(e){var s,i,a,n,o,r,c,d,u;if(!e)return;(s=e.querySelector("#mgStart"))==null||s.addEventListener("click",()=>{var f;const m=((f=e.querySelector("#mgTitle"))==null?void 0:f.value)||"",p=Rh(m);if(p.error==="signin")return g("Sign in first");if(p.error==="session_in_progress")return g("Session already active");g("Multi-guest session started"),Pe()}),(i=e.querySelector("#mgEnd"))==null||i.addEventListener("click",()=>{const m=Hh();if(m.error)return g(m.error==="host_only"?"Host only":"No session");g("Session ended"),Pe()}),(a=e.querySelector("#mgInviteBtn"))==null||a.addEventListener("click",()=>{var f,v;const m=(f=e.querySelector("#mgInviteSelect"))==null?void 0:f.value;if(!m)return g("Pick a guest");const p=Kh(m);if(p.error==="full")return g("Guest slots full");if(p.error==="already_invited")return g("Already invited");if(p.error)return g("Invite failed: "+p.error);g("Invited @"+(((v=p.guest)==null?void 0:v.username)||m)),Pe()}),e.querySelectorAll(".mg-accept").forEach(m=>{m.addEventListener("click",()=>{var f;const p=Nh(m.getAttribute("data-id"));if(p.error==="full")return g("Stage full");if(p.error)return g("Accept failed");g("@"+(((f=p.guest)==null?void 0:f.username)||"")+" joined"),Pe()})}),e.querySelectorAll(".mg-decline").forEach(m=>{m.addEventListener("click",()=>{if(Bh(m.getAttribute("data-id")).error)return g("Decline failed");g("Invite declined"),Pe()})}),e.querySelectorAll(".mg-mute").forEach(m=>{m.addEventListener("click",()=>{const p=m.getAttribute("data-id"),f=m.getAttribute("data-muted")==="1";if(Uh(p,!f).error)return g("Mute failed");g(f?"Unmuted":"Muted"),Pe()})}),e.querySelectorAll(".mg-leave").forEach(m=>{m.addEventListener("click",()=>{if(jh(m.getAttribute("data-id")).error)return g("Leave failed");g("Guest left"),Pe()})}),e.querySelectorAll(".mg-remove").forEach(m=>{m.addEventListener("click",()=>{if(Fh(m.getAttribute("data-id")).error)return g("Remove failed");g("Guest removed"),Pe()})}),e.querySelectorAll(".mg-follow").forEach(m=>{m.addEventListener("click",()=>{const p=m.getAttribute("data-follow");m.getAttribute("data-on")==="1"?(fn(p),g("Unfollowed")):(hn(p),g("Following")),Pe()})}),(n=e.querySelector("#mgSplitEqual"))==null||n.addEventListener("click",()=>{if(pi({mode:"equal",disclose:!1}).error)return g("Split failed");g("Equal split applied"),Pe()}),(o=e.querySelector("#mgSplitCustom"))==null||o.addEventListener("click",()=>{var f;const m=_i();if(pi({mode:"custom",shares:((f=m==null?void 0:m.giftSplit)==null?void 0:f.shares)||{},disclose:!1}).error)return g("Could not switch to custom");g("Custom split — edit % then Apply"),Pe()}),(r=e.querySelector("#mgSplitApply"))==null||r.addEventListener("click",()=>{const m={};e.querySelectorAll(".mg-share-input").forEach(f=>{m[f.getAttribute("data-id")]=Number(f.value)||0});const p=pi({mode:"custom",shares:m,disclose:!1});if(p.error==="split_total")return g(`Percents total ${p.total}% — need 100%`);if(p.error)return g("Apply failed");g("Custom split saved"),Pe()}),(c=e.querySelector("#mgDisclose"))==null||c.addEventListener("click",()=>{var f;const m=_i();if(((f=m==null?void 0:m.giftSplit)==null?void 0:f.mode)==="custom"){const v={},b=e.querySelectorAll(".mg-share-input");if(b.length){b.forEach(k=>{v[k.getAttribute("data-id")]=Number(k.value)||0});const y=pi({mode:"custom",shares:v,disclose:!1});if(y.error==="split_total")return g(`Percents total ${y.total}% — need 100%`)}}const p=Vh();if(p.error==="split_total")return g(`Percents total ${p.total}% — need 100%`);if(p.error)return g("Disclose failed");g("Gift split disclosed · broadcast ready (demo)"),Pe()});const t=()=>{const m=e.querySelector("#mgChatInput"),p=(m==null?void 0:m.value)||"",f=Gh(p);if(f.error==="empty")return g("Type a message");if(f.error)return g("Chat failed");m&&(m.value=""),Pe()};(d=e.querySelector("#mgChatSend"))==null||d.addEventListener("click",t),(u=e.querySelector("#mgChatInput"))==null||u.addEventListener("keydown",m=>{m.key==="Enter"&&(m.preventDefault(),t())})}function Me(e){H(e?`#/fanclubs?club=${encodeURIComponent(e)}`:"#/fanclubs")}function vt(e="DemoFan"){const{user:t}=D();if(t)return t;const s=ji(e);return g(`Signed in as ${e} · local demo`),s||D().user}function zp(e){return e==="paid"?"Paid / PIKK+":e==="members"?"Members only":"Public"}function X0(e,t){const s=t===e.id,i=[e.official?'<span class="chip">Official DBS</span>':"",`<span class="chip">${l(zp(e.privacy))}</span>`,`<span class="chip">${e.memberCount||0} members</span>`].filter(Boolean).join(" ");return`<button type="button" class="fanclub-card${s?" on":""}" data-open-club="${l(e.id)}" data-search="${l(`${e.name||""} ${e.hostName||""} ${e.description||""}`)}" aria-label="Open ${l(e.name)} club">
    <div class="row" style="gap:10px;align-items:center">
      <img src="${l(e.graphic||"/brand/pikk-logo-square.png")}" alt="" width="48" height="48" style="border-radius:12px;object-fit:cover;background:#111" />
      <div style="flex:1;min-width:0">
        <strong>${l(e.name)}</strong>
        <div class="muted" style="font-size:12px;margin-top:2px">Host @${l(e.hostName)} · Discover DatBoiSkeet</div>
        <div class="row wrap" style="gap:6px;margin-top:6px">${i}</div>
      </div>
    </div>
  </button>`}function Z0(e){const t=zi(e);if(!t)return'<div class="card"><p class="muted" style="margin:0">Club not found.</p><button class="btn" data-back-list>Back to clubs</button></div>';const s=D().user,i=_d(t.id),a=wf(t.id),n=Oi(t.id),o=Dd(t.id),r=Wt(),c=o.ok?"":`<div class="card" style="border-color:rgba(245,158,11,.35)">
          <h3 style="margin:0 0 6px">${t.privacy==="paid"?"PIKK+ room":"Members only"}</h3>
          <p class="muted" style="margin:0 0 10px">${t.privacy==="paid"?"This room uses membership permissions (PIKK+ or higher). TEST MODE unlock below — no real charge.":"Join the club to enter the discussion room."}</p>
          ${t.privacy==="paid"?`<button class="btn primary" id="fcUnlockSkeet">Unlock PIKK+ · TEST MODE</button>
                 <a class="btn" href="#/pricing">Pricing</a>
                 <p class="chip" style="margin-top:8px">Current membership: ${l(r||"none")}</p>`:`<button class="btn primary" data-join="${l(t.id)}">Join club</button>`}
        </div>`,d=o.ok?Sf(t.id):[],u=o.ok?d.length?d.map(p=>{const f=n?`<div class="row wrap" style="gap:6px;margin-top:6px">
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
            <span class="chip">${l(zp(t.privacy))}</span>
            <span class="chip">${t.memberCount||0} members</span>
            <span class="chip">${(t.followers||[]).length} following</span>
          </div>
        </div>
      </div>
      <div class="row wrap" style="gap:8px;margin-top:14px">
        ${i?`<button class="btn" data-leave="${l(t.id)}">Leave club</button>`:`<button class="btn primary" data-join="${l(t.id)}">Join club</button>`}
        ${a?`<button class="btn" data-unfollow="${l(t.id)}">Unfollow</button>`:`<button class="btn" data-follow="${l(t.id)}">Follow · optional</button>`}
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
  `}function e$(e){var d;ut();const t=Md(),s=((d=e==null?void 0:e.query)==null?void 0:d.club)||"",{user:i}=D(),a=t.map(u=>X0(u,s)).join(""),n=t.filter(u=>u.privacy==="public").length,o=t.length-n,r=`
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
        ${i?"":'<button class="btn" type="button" id="fcSignIn">Sign in demo</button>'}
        ${Fi()?'<button class="btn ghost" type="button" id="fcAdmin">Toggle demo admin</button>':""}
        <p class="chip" style="margin-top:10px">TEST MODE · no real payments · DBS branding stays prominent</p>
      </form>
    </div>`,c=s?Z0(s):`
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
        <div class="fanclubs-grid">${a||'<p class="muted">No clubs yet.</p>'}</div>
        <p id="fcNoResults" class="muted" hidden>No clubs match your search. Try a different name or topic.</p>
      </section>
      ${r}
    `;return L("Fan Clubs",`<div class="fanclubs-studio">${c}</div>`,{lead:"Creator communities inside DBS Lounge · DEMO.",badge:"Phase 2 demo"})}function t$(e){var i,a,n,o,r,c,d;e.querySelectorAll("[data-fc-jump]").forEach(u=>u.addEventListener("click",()=>{var p;const m=u.getAttribute("data-fc-jump");(p=e.querySelector(`#${m}`))==null||p.scrollIntoView({behavior:"smooth",block:"start"})}));const t=e.querySelector("#fcSearch"),s=()=>{const u=String((t==null?void 0:t.value)||"").trim().toLocaleLowerCase(),m=[...e.querySelectorAll(".fanclub-card[data-search]")];let p=0;m.forEach(b=>{const y=(b.dataset.search||"").toLocaleLowerCase().includes(u);b.hidden=!y,y&&(p+=1)});const f=e.querySelector("#fcSearchStatus");f&&(f.textContent=`Showing ${p} of ${m.length} clubs`);const v=e.querySelector("#fcNoResults");v&&(v.hidden=p>0||!u)};t==null||t.addEventListener("input",s),t==null||t.addEventListener("keydown",u=>{u.key!=="Escape"||!t.value||(u.preventDefault(),u.stopPropagation(),t.value="",s())}),e.querySelectorAll("[data-open-club]").forEach(u=>{u.addEventListener("click",()=>Me(u.getAttribute("data-open-club")))}),(i=e.querySelector("[data-back-list]"))==null||i.addEventListener("click",()=>Me()),(a=e.querySelector("#fcSignIn"))==null||a.addEventListener("click",()=>{vt("DemoFan"),Me()}),(n=e.querySelector("#fcAdmin"))==null||n.addEventListener("click",()=>{var m,p;vt("DemoAdmin");const u=!te();gn(u),g(u?"Demo admin on":"Demo admin off"),Me(((m=e.querySelector("[data-leave],[data-join]"))==null?void 0:m.getAttribute("data-leave"))||((p=e.querySelector("[data-join]"))==null?void 0:p.getAttribute("data-join"))||void 0)}),(o=e.querySelector("#fcSeedBtn"))==null||o.addEventListener("click",()=>{ut({force:!0}),g("Demo clubs reseeded"),Me()}),(r=e.querySelector("#fcCreateForm"))==null||r.addEventListener("submit",u=>{var y,k,S,E,w;u.preventDefault(),vt("DemoCreator");const m=(y=e.querySelector("#fcName"))==null?void 0:y.value,p=(k=e.querySelector("#fcDesc"))==null?void 0:k.value,f=((S=e.querySelector("#fcGraphic"))==null?void 0:S.value)||"/brand/pikk-logo-square.png",v=((E=e.querySelector("#fcPrivacy"))==null?void 0:E.value)||"public",b=vf({name:m,description:p,graphic:f,privacy:v});if(b.error==="signin")return g("Sign in required");if(b.error==="name")return g("Name required");g("Club created · TEST MODE"),Me((w=b.club)==null?void 0:w.id)}),e.querySelectorAll("[data-join]").forEach(u=>{u.addEventListener("click",()=>{vt();const m=u.getAttribute("data-join");if(Ld(m).error)return g("Could not join");g("Joined club"),Me(m)})}),e.querySelectorAll("[data-leave]").forEach(u=>{u.addEventListener("click",()=>{vt();const m=u.getAttribute("data-leave"),p=bf(m);if(p.error==="host")return g("Host cannot leave — transfer later");if(p.error)return g("Could not leave");g("Left club"),Me(m)})}),e.querySelectorAll("[data-follow]").forEach(u=>{u.addEventListener("click",()=>{vt();const m=u.getAttribute("data-follow");yf(m),g("Following · optional"),Me(m)})}),e.querySelectorAll("[data-unfollow]").forEach(u=>{u.addEventListener("click",()=>{vt();const m=u.getAttribute("data-unfollow");kf(m),g("Unfollowed"),Me(m)})}),(c=e.querySelector("#fcUnlockSkeet"))==null||c.addEventListener("click",()=>{vt(),mn("skeet+",!0),g("PIKK+ unlocked · TEST MODE");const u=new URLSearchParams(location.hash.split("?")[1]||"");Me(u.get("club")||void 0)}),(d=e.querySelector("#fcPostForm"))==null||d.addEventListener("submit",u=>{var b;u.preventDefault(),vt();const p=new URLSearchParams(location.hash.split("?")[1]||"").get("club"),f=(b=e.querySelector("#fcPostText"))==null?void 0:b.value,v=$f(p,f);if(v.error==="gated")return g("Room gated");if(v.error==="empty")return g("Write something");if(v.error)return g("Could not post");g("Posted"),Me(p)}),e.querySelectorAll("[data-pin]").forEach(u=>{u.addEventListener("click",()=>{const m=u.getAttribute("data-club");if(Ef(m,u.getAttribute("data-pin")).error==="mod")return g("Mods only");g("Pin toggled · TEST MODE"),Me(m)})}),e.querySelectorAll("[data-remove]").forEach(u=>{u.addEventListener("click",()=>{const m=u.getAttribute("data-club");if(xf(m,u.getAttribute("data-remove")).error==="mod")return g("Mods only");g("Post removed · TEST MODE"),Me(m)})})}function jr(){H("#/loyalty")}function Fr(){const{user:e}=D();if(e)return e;const t=ji("LoyalFan");return g("Signed in as LoyalFan · local demo"),t||D().user}function va(e,t,s){var a;Fr();const i=sg(e,{points:t,note:s});if(i.error==="signin")return g("Sign in required");if(i.error==="cooldown")return g("Anti-farming · wait a few seconds");if(i.error==="daily_cap")return g("Daily cap hit · come back tomorrow (demo)");if(i.error)return g("Could not record");(i.newBadges||[]).filter(n=>n!=="day_one"||(i.loyalty.badges||[]).includes("day_one")),(a=i.newBadges)!=null&&a.length?g(`+${t} pts · badge: ${i.newBadges.join(", ")}`):g(`+${t} pts · ${s}`),jr()}function s$(){const{user:e}=D(),t=Yi(),i=eu().map(o=>{const r=o.unlocked;return`<div class="card" style="opacity:${r?1:.55};margin:0">
        <div class="row" style="justify-content:space-between;gap:8px">
          <strong>${l(o.name)}</strong>
          <span class="chip">${r?"Unlocked":"Locked"}</span>
        </div>
        <p class="muted" style="margin:6px 0 0;font-size:12px">${l(o.blurb)}</p>
      </div>`}).join(""),a=(t.history||[]).length===0?'<p class="muted" style="margin:0">No actions yet — try a listen tick or join a club.</p>':`<ul class="list-plain">${(t.history||[]).slice(0,12).map(o=>`<li style="padding:8px 0;border-top:1px solid rgba(255,255,255,.06)">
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
      <div class="pikk-loyalty-badge-grid">${i}</div>
    </div>

    <div class="card pikk-loyalty-panel pikk-loyalty-activity">
      <h3 style="margin:0 0 8px">Recent activity</h3>
      ${a}
    </div>

    <div class="card pikk-loyalty-panel pikk-loyalty-roadmap">
      <h3 style="margin:0 0 6px">Admin-ish rollup · optional</h3>
      <p class="muted" style="margin:0;font-size:12px">Future Admin Fan Loyalty dashboard (plan § Live Gift Effects) can list tenure, attendance, and opted-in history. This page stays fan-facing; no purchase-only ranking.</p>
    </div>
    </div>
    `,{lead:"Recognition for healthy participation · DEMO.",badge:"Phase 2 demo"})}function i$(e){var t,s,i,a,n,o;(t=e.querySelector("#loyListen"))==null||t.addEventListener("click",()=>va("listen",5,"Authorized listening tick")),(s=e.querySelector("#loyLive"))==null||s.addEventListener("click",()=>va("live",8,"Attended live (stub)")),(i=e.querySelector("#loyHelp"))==null||i.addEventListener("click",()=>va("help",6,"Shared community helper tip")),(a=e.querySelector("#loyClub"))==null||a.addEventListener("click",()=>{Fr(),ut();const r=Md(),c=r.find(d=>d.privacy==="public")||r[0];c&&Ld(c.id),va("club",10,c?`Joined ${c.name}`:"Joined Fan Club")}),(n=e.querySelector("#loyPublic"))==null||n.addEventListener("change",r=>{Fr(),tg(r.target.checked),g(r.target.checked?"Public visibility on":"Achievements private"),jr()}),(o=e.querySelector("#loyReset"))==null||o.addEventListener("click",()=>{ig(),g("Loyalty demo reset"),jr()})}function ss(){H("#/openmic")}function ur(e="MicHopeful"){const{user:t}=D();if(t)return t;const s=ji(e);return g(`Signed in as ${e} · local demo`),s||D().user}function qc(e){return`<span class="chip">${l(e==="approved"?"Approved":e==="rejected"?"Rejected":"Pending")}</span>`}function a$(){const e=rg(),t=e.chipLabel||"House rotation",s=e.embed?St(e.embed,"rel=0"):"";return`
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
    </div>`}function n$(){Xs();const{user:e}=D(),t=te(),s=ng(),i=e?wr().filter(d=>d.userId===e.id):[],a=t?wr({status:"pending"}):[],n=i.filter(d=>d.status==="pending").length,o=s.length===0?'<p class="muted" style="margin:0">No approved performers yet.</p>':s.map(d=>`<article class="card" style="margin:0 0 10px">
              <div class="row" style="justify-content:space-between;gap:8px">
                <div>
                  <strong>${l(d.trackTitle)}</strong>
                  <div class="muted" style="font-size:12px">@${l(d.username)} · ${l(d.talent)}</div>
                </div>
                ${qc("approved")}
              </div>
              <p style="margin:8px 0 0">${l(d.profileNote||"Featured in PIKK Open Mic showcase.")}</p>
              <p class="muted" style="font-size:11px;margin:8px 0 0">Not a paid ranking · discovery showcase</p>
            </article>`).join(""),r=i.length===0?'<p class="muted" style="margin:0">You have no applications yet.</p>':`<ul class="list-plain">${i.map(d=>`<li style="padding:10px 0;border-top:1px solid rgba(255,255,255,.06)">
              <div class="row" style="justify-content:space-between">
                <strong>${l(d.trackTitle)}</strong>
                ${qc(d.status)}
              </div>
              <div class="muted" style="font-size:12px">${l(d.talent)} · ${l(z(d.at))}</div>
            </li>`).join("")}</ul>`,c=t?`<div class="card">
         <h3 style="margin:0 0 8px">Admin review · TEST MODE</h3>
         <p class="muted" style="margin:0 0 10px;font-size:12px">Approve for showcase or reject. Distinct from pay-to-win.</p>
         ${a.length===0?'<p class="muted" style="margin:0">No pending applications.</p>':a.map(d=>`<div style="padding:10px 0;border-top:1px solid rgba(255,255,255,.06)">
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
        <div><span>Your applications</span><strong>${i.length}</strong><small>On this device</small></div>
        <div><span>Awaiting review</span><strong>${n}</strong><small>Your pending submissions</small></div>
      </section>
    ${a$()}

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
        ${Fi()?`<button class="btn ghost" id="omAdmin">${t?"Admin on":"Toggle demo admin"}</button>`:""}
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
    `,{lead:"24/7 house catalog when idle · opt-in talent showcase · DEMO.",badge:"Phase 2 demo"})}function r$(e){var t,s,i,a,n;e.querySelectorAll("[data-om-jump]").forEach(o=>{o.addEventListener("click",()=>{const r=o.getAttribute("data-om-jump"),c=r==="omApplyCard"||r==="omShowcaseCard"?e.querySelector("#"+r):null;c==null||c.scrollIntoView({behavior:"smooth",block:"start"})})}),(t=e.querySelector("#omSignIn"))==null||t.addEventListener("click",()=>{ur(),ss()}),(s=e.querySelector("#omAdmin"))==null||s.addEventListener("click",()=>{ur("DemoAdmin");const o=!te();gn(o),g(o?"Demo admin on":"Demo admin off"),ss()}),(i=e.querySelector("#omSeed"))==null||i.addEventListener("click",()=>{Xs({force:!0}),g("Open Mic demos reseeded"),ss()}),(a=e.querySelector("#omForm"))==null||a.addEventListener("submit",o=>{var d,u,m,p;o.preventDefault(),ur();const r=(d=e.querySelector("#omRights"))==null?void 0:d.checked,c=lg({talent:(u=e.querySelector("#omTalent"))==null?void 0:u.value,trackTitle:(m=e.querySelector("#omTitle"))==null?void 0:m.value,profileNote:(p=e.querySelector("#omNote"))==null?void 0:p.value,rightsCertified:!!r});if(c.error==="rights")return g("Rights certification required");if(c.error==="title")return g("Title required");if(c.error==="pending")return g("You already have a pending application");if(c.error)return g("Could not submit");g("Application submitted · pending review"),ss()}),e.querySelectorAll("[data-om-approve]").forEach(o=>{o.addEventListener("click",()=>{if(Sr(o.getAttribute("data-om-approve"),"approved").error==="admin")return g("Admin only");g("Approved · showcase"),ss()})}),e.querySelectorAll("[data-om-reject]").forEach(o=>{o.addEventListener("click",()=>{if(Sr(o.getAttribute("data-om-reject"),"rejected","Demo reject").error==="admin")return g("Admin only");g("Rejected"),ss()})}),(n=e.querySelector("#omNextHouse"))==null||n.addEventListener("click",()=>{const o=og();g("Next house · "+(o.chipLabel||"House")),ss()})}let Je=null,os="all";try{const e=sessionStorage.getItem("dbs_shop_cat");e&&(os=e,sessionStorage.removeItem("dbs_shop_cat"));const t=sessionStorage.getItem("dbs_shop_preview");t&&(Je=t,sessionStorage.removeItem("dbs_shop_preview"))}catch{}function qt(){H("#/profile-shop")}function Bt(e){return wa.find(t=>t.id===e)||null}function Wp(e){return tu(e)}function o$(e){const t={...e.equipped},s=Je?Bt(Je):null;if(s){const i=Wp(s);i&&(t[i]=s.id)}return t}function l$(e){return`rarity-${l(e||"rare")}`}function c$(e){return`$${Number(e).toFixed(2)}`}function d$(e){const{user:t}=D(),s=o$(e),i=s.frame?Bt(s.frame):null,a=s.effect?Bt(s.effect):null,n=s.banner?Bt(s.banner):null,o=s.nameStyle?Bt(s.nameStyle):null,r=s.badge?Bt(s.badge):null,c=(t==null?void 0:t.username)||"DemoFan",d=e.reduceMotion,u=a?`shop-fx shop-fx--${l(a.id.replace(/^fx-/,""))}${d?" shop-fx--still":""}`:"",m=o?`shop-name shop-name--${l(o.id.replace(/^name-/,""))}`:"shop-name",p=i?`shop-avatar-frame shop-frame--${l(i.id.replace(/^frame-/,""))}`:"shop-avatar-frame";return`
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
          ${i?`<span class="shop-frame-emoji" aria-hidden="true">${l(i.emoji)}</span>`:""}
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
    </div>`}function u$(e,t){const s=t.owned.includes(e.id),i=Wp(e),a=i&&t.equipped[i]===e.id,n=Je===e.id;return`
    <article class="cosmetic-card ${l$(e.rarity)} ${n?"is-selected":""} ${s?"is-owned":""} ${a?"is-equipped":""}" data-id="${l(e.id)}">
      <div class="cosmetic-art" role="button" tabindex="0" data-preview="${l(e.id)}" aria-label="Preview ${l(e.name)}">
        <span class="cosmetic-emoji">${l(e.emoji)}</span>
        <span class="concept-flag">CONCEPT</span>
        ${s?'<span class="owned-flag">Owned</span>':""}
        ${a?'<span class="equipped-flag">Equipped</span>':""}
      </div>
      <div class="body">
        <div class="name">${l(e.name)}</div>
        <div class="meta">${l(e.category)} · ${l(e.rarity)}</div>
        <div class="price">${c$(e.price)} <span class="chip" style="margin-left:4px">TEST MODE</span></div>
        <div class="cosmetic-actions row wrap" style="gap:6px;margin-top:8px">
          <button type="button" class="btn ghost shop-act" data-act="preview" data-id="${l(e.id)}">Preview</button>
          ${s?a?`<button type="button" class="btn shop-act" data-act="unequip" data-slot="${l(i)}" data-id="${l(e.id)}">Unequip</button>`:`<button type="button" class="btn primary shop-act" data-act="equip" data-id="${l(e.id)}">Equip</button>`:`<button type="button" class="btn primary shop-act" data-act="unlock" data-id="${l(e.id)}">Unlock · TEST MODE</button>`}
        </div>
      </div>
    </article>`}function p$(){const e=Ht(),t=os==="all"?wa:wa.filter(n=>n.category===os),s=km.map(n=>`<button type="button" class="shop-chip ${os===n.id?"on":""}" data-cat="${l(n.id)}" aria-pressed="${os===n.id?"true":"false"}">${l(n.label)}</button>`).join(""),i=t.length===0?'<p class="muted">No cosmetics in this category.</p>':`<div class="cosmetic-grid">${t.map(n=>u$(n,e)).join("")}</div>`,a=`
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

    ${d$(e)}

    <div class="card">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:center;margin-bottom:10px">
        <h3 style="margin:0">Catalog · ${wa.length} items</h3>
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
      ${i}
    </div>
  `;return L("Profile Shop",a,{lead:"PIKK digital cosmetics · live preview · CONCEPT / TEST MODE.",badge:"Phase 2 · CONCEPT"})}function m$(e){var s,i,a;e.querySelectorAll(".shop-chip").forEach(n=>{n.addEventListener("click",()=>{os=n.dataset.cat||"all",qt();const o=[...document.querySelectorAll(".shop-chip")].find(r=>r.dataset.cat===os);o==null||o.focus()})}),(s=e.querySelector("#shopReduceMotion"))==null||s.addEventListener("change",n=>{vg(n.target.checked),g(n.target.checked?"Motion reduced":"Motion on"),qt()}),(i=e.querySelector("#shopBundle"))==null||i.addEventListener("click",()=>{var o;const n=mg();g(`Starter bundle unlocked · ${((o=n.unlocked)==null?void 0:o.length)||0} items · no charge`),qt()}),(a=e.querySelector("#shopReset"))==null||a.addEventListener("click",()=>{bg(),Je=null,g("Demo inventory reset"),qt()});const t=n=>{Je=n,g("Preview updated"),qt()};e.querySelectorAll("[data-preview]").forEach(n=>{n.addEventListener("click",()=>t(n.dataset.preview)),n.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),t(n.dataset.preview))})}),e.querySelectorAll(".shop-act").forEach(n=>{n.addEventListener("click",()=>{const o=n.dataset.act,r=n.dataset.id;if(o==="preview")return t(r);if(o==="unlock"){const c=pg(r);return c.error?g("Could not unlock"):(Je=r,g(c.already?"Already owned · TEST MODE":"Unlocked · TEST MODE · no charge"),qt())}if(o==="equip"){const c=fg(r);return c.error==="not_owned"?g("Unlock first · TEST MODE"):c.error?g("Could not equip"):(Je=r,g("Equipped"),qt())}if(o==="unequip"){const c=n.dataset.slot;if(gg(c).error)return g("Could not unequip");const u=Je?Bt(Je):null;return u&&tu(u)===c&&(Je=null),g("Unequipped"),qt()}})})}const h$=["All","Hats","Shirts","Jackets"],f$=["Ladies Shop","Men's Shop","Beauty & Hair","Fashion & Accessories","Lifestyle & Home","Creator Brands","Live Shopping","Deals"];function g$(e,t="All",s=""){const i=String(s||"").trim().toLocaleLowerCase();return e.filter(a=>(t==="All"||a.category===t)&&(!i||`${a.name} ${a.category}`.toLocaleLowerCase().includes(i)))}function v$(e,t="featured"){const s=[...e];return t==="price-asc"?s.sort((i,a)=>Number(i.price)-Number(a.price)):t==="price-desc"?s.sort((i,a)=>Number(a.price)-Number(i.price)):t==="name-asc"?s.sort((i,a)=>String(i.name).localeCompare(String(a.name))):s}function b$(e){return`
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
    </article>`}function y$(){const e=h$.map(a=>`<button type="button" class="chip pikk-chip pikk-shop-filter${a==="All"?" on":""}"
      data-category="${l(a)}" aria-pressed="${a==="All"?"true":"false"}">${l(a)}</button>`).join(""),t=f$.map(a=>`<li><span>${l(a)}</span><span class="chip">Coming Soon</span></li>`).join(""),i=[Ue.find(a=>a.id==="jacket-black")||Ue.find(a=>a.category==="Jackets"),Ue.find(a=>a.id==="hat-716-orange")||Ue.find(a=>a.category==="Hats"),Ue.find(a=>a.id==="tee-ptsd")||Ue.find(a=>a.category==="Shirts")].filter(Boolean).map(a=>'<a class="pikk-shop-featured-product" href="'+l(a.shopUrl)+'" target="_blank" rel="noopener noreferrer" aria-label="View '+l(a.name)+' on Foreign X-Change"><img src="'+l(a.image)+'" alt="'+l(a.name)+'" loading="eager" decoding="async" /><span>'+l(a.category)+"</span></a>").join("");return L("PIKK Shop",`
    <section class="pikk-shop-showcase pikk-shop-real-hero" aria-label="Featured Foreign X-Change merchandise">
      <div class="pikk-shop-showcase-copy">
        <p class="kicker">PIKK SHOP · FOREIGN X-CHANGE</p>
        <h2>Wear your story.<br/><span>Shop the culture.</span></h2>
        <p>Explore real Foreign X-Change jackets, hats and shirts. Your style, your PIKK.</p>
        <button type="button" class="btn primary" data-shop-scroll>Shop the collection</button>
        <small>External merchant checkout · No PIKK in-app payments</small>
      </div>
      <div class="pikk-shop-hero-gallery" aria-label="Featured product photography">${i}</div>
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
      <p class="muted small" id="pikkShopCount" aria-live="polite">${Ue.length} items</p>
      <div class="merch-grid pikk-shop-premium-grid pikk-shop-real-grid" id="pikkShopProducts">${Ue.map(b$).join("")}</div>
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
  `,{lead:"Physical merchandise · external checkout · future verified storefronts"})}function k$(e){var p;const t=e.querySelector("#pikkShopSearch"),s=[...e.querySelectorAll(".pikk-shop-product")],i=[...e.querySelectorAll(".pikk-shop-filter, .pikk-shop-category")],a=e.querySelector("#pikkShopCount"),n=e.querySelector("#pikkShopEmpty"),o=e.querySelector("#pikkShopReset"),r=e.querySelector("#pikkShopSort"),c=e.querySelector("#pikkShopProducts"),d=new Map(s.map(f=>[f.dataset.productId,f]));let u="All";function m(){const f=new Set(g$(Ue,u,(t==null?void 0:t.value)||"").map(v=>v.id));for(const v of v$(Ue,(r==null?void 0:r.value)||"featured")){const b=d.get(v.id);b&&(c==null||c.appendChild(b))}for(const v of s){const b=f.has(v.dataset.productId);v.hidden=!b,v.style.display=b?"":"none"}if(a&&(a.textContent=`${f.size} ${f.size===1?"item":"items"}`),n&&(n.hidden=f.size>0),o){const v=u!=="All"||!!(t!=null&&t.value.trim())||((r==null?void 0:r.value)||"featured")!=="featured";o.hidden=!v,o.style.display=v?"":"none"}for(const v of i){const b=v.dataset.category===u;v.setAttribute("aria-pressed",String(b)),v.classList.toggle("on",b)}}t==null||t.addEventListener("input",m),t==null||t.addEventListener("keydown",f=>{f.key!=="Escape"||!t.value||f.isComposing||(f.preventDefault(),f.stopPropagation(),t.value="",m())}),r==null||r.addEventListener("change",m),o==null||o.addEventListener("click",()=>{u="All",t&&(t.value=""),r&&(r.value="featured"),m(),t==null||t.focus()}),(p=e.querySelector("[data-shop-scroll]"))==null||p.addEventListener("click",()=>{var f,v,b;t==null||t.focus({preventScroll:!0}),(b=e.querySelector("#pikkShopCatalog"))==null||b.scrollIntoView({behavior:(v=(f=window.matchMedia)==null?void 0:f.call(window,"(prefers-reduced-motion: reduce)"))!=null&&v.matches?"instant":"smooth",block:"start"})});for(const f of i)f.addEventListener("click",()=>{var v;u=f.dataset.category||"All",m(),f.classList.contains("pikk-shop-category")&&((v=e.querySelector("#pikkShopCatalog"))==null||v.scrollIntoView({behavior:"auto",block:"start"}))})}let Ra=null;function he(){H("#/spotlight")}function pr(){Ra&&(clearInterval(Ra),Ra=null)}function Yp(e){const t=Math.max(0,Math.ceil(e/1e3)),s=Math.floor(t/60),i=t%60;return`${s}:${String(i).padStart(2,"0")}`}function Xo(e){return e==="freestyle"?"Live Freestyle":e==="beat"?"Beat":e==="music_video"?"Music Video":"Song"}function w$(e){const t=D().user;return!t||!e?!1:(t.following||[]).includes(e)}function Zo(){return!!D().user}function S$(){return L("24/7 Spotlight",`<div class="card">
      <h3>Sign in required</h3>
      <p class="muted">Join the FIFO Spotlight queue, vote Keep Going / Play Another, and chat from a local demo account.</p>
      <a class="btn primary" href="#/profile">Sign in</a>
    </div>`,{lead:"Continuous music showcase · votes ≠ paid advantage · TEST MODE"})}function $$(e){return`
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
    </div>`}function E$(e,{showSkip:t=!0}={}){const s=e.chipLabel||e.status||"House rotation",i=e.embed?St(e.embed,"rel=0"):"";return`
    <div class="card sp-stage sp-house" role="status">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:center">
        <div class="chip">${l(s)}</div>
        <span class="chip">TEST MODE</span>
      </div>
      ${i?`<div class="sp-house-embed hero-video" style="margin-top:12px">
               <iframe src="${l(i)}" title="${l(e.title)}" allowfullscreen loading="lazy"
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
             </div>`:""}
      <div class="sp-now">
        ${e.cover?`<img class="sp-cover" src="${l(wt(e.cover))}" alt="" />`:""}
        <div>
          <div class="sp-now-title">${l(e.title)}</div>
          <div class="sp-now-meta">${l(e.artist||"DatBoiSkeet")} · house catalog</div>
          <p class="muted sp-note">${l(e.note||"Approved catalog filler · not a live act")}</p>
          ${e.youtube?`<p style="margin:8px 0 0"><a class="btn ghost" href="${l(e.youtube)}" target="_blank" rel="noopener">Open on YouTube</a></p>`:""}
        </div>
      </div>
      ${t&&Zo()?`<div class="row wrap" style="gap:8px;margin-top:12px">
               <button class="btn" id="spSkipHouse">Skip house · next</button>
               <span class="muted" style="font-size:12px;align-self:center">Join queue takes the stage over house · Skip advances catalog</span>
             </div>`:""}
    </div>`}function x$(e,t){if(!e||e.house){const v=e&&e.house?{id:e.id,title:e.title,artist:e.artist,embed:e.embed,youtube:e.youtube,chipLabel:e.chipLabel||"House · Music Video",note:e.note,cover:e.cover,kind:e.houseKind}:Td();return E$(v)}const s=D().user,i=e.type==="freestyle",a=i&&e.endsAt?Math.max(0,e.endsAt-Date.now()):null,n=Object.keys(e.keepGoingVotes||{}).length,o=Object.keys(e.playAnotherVotes||{}).length,r=e.userId,c=w$(r),d=s&&s.id===e.userId,u=e.reactions||{fire:0,heart:0,clap:0},m=i?`<div class="sp-timer" aria-live="polite">
         <div class="sp-timer-label">Freestyle timer · ext ${e.extensions||0}/${t.maxExtensions}</div>
         <div class="sp-timer-clock" id="spClock">${Yp(a||0)}</div>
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
       </div>`:i?`<div class="card sp-vote">
           <h3>Keep Going</h3>
           <p class="muted">Votes extend stage time only — not paid advantage · ${n}/${t.keepGoing}</p>
           <div class="row wrap" style="gap:8px">
             <button class="btn primary" id="spKeepGoing" ${(e.extensions||0)>=t.maxExtensions?"disabled":""}>Keep Going</button>
             <button class="btn ghost" id="spSimKeepGoing" ${(e.extensions||0)>=t.maxExtensions?"disabled":""}>+2 fan votes (demo)</button>
           </div>
         </div>`:"",f=d?"":c?`<button class="btn ghost sp-follow" data-follow="${l(r)}" data-on="1">Following</button>`:`<button class="btn ghost sp-follow" data-follow="${l(r)}" data-on="0">Follow</button>`;return`
    <div class="card sp-stage">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:center">
        <div class="chip">On stage · ${l(Xo(e.type))}</div>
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
    ${p}`}function C$(e,t,s){const i=r=>Math.max(1,(r+(t?1:0))*2),a=(e||[]).map((r,c)=>`
      <li class="sp-q-row">
        <div>
          <strong>${l(r.username)}</strong>
          <span class="muted"> · ${l(Xo(r.type))} · ${l(r.title)}</span>
          <div class="muted" style="font-size:12px">${c===0?"Next up":`#${c+1}`} · ~${i(c)} min wait (stub)</div>
        </div>
        <div class="row wrap" style="gap:6px">
          ${s&&r.userId===s.id?'<button class="btn ghost sp-leave-q">Leave</button>':""}
          ${Zo()?`<button class="btn ghost sp-remove-q" data-qid="${l(r.id)}" title="Demo moderator">Remove</button>`:""}
        </div>
      </li>`).join(""),n=s&&(e||[]).some(r=>r.userId===s.id),o=s&&t&&!t.house&&t.userId===s.id;return`
    <div class="card sp-queue">
      <h3>FIFO queue</h3>
      <p class="muted" style="margin-top:0">${e.length?e.length+" waiting":"Queue empty — house catalog on stage"}${t&&!t.house?" · now: "+l(t.username):t&&t.house?" · house: "+l(t.chipLabel||"House"):""}</p>
      <ul class="sp-list">${a||'<li class="muted">No one waiting</li>'}</ul>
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
    </div>`}function A$(e){if(!Zo())return"";const t=te()?"Admin":"Demo moderator · TEST MODE",s=e&&!e.house;return`
    <div class="card sp-mod">
      <h3>Moderator controls</h3>
      <p class="muted" style="margin-top:0"><span class="chip">${l(t)}</span> Skip / remove for safety · fair order otherwise. House Skip → next queue or next house.</p>
      <div class="row wrap" style="gap:8px">
        <button class="btn" id="spSkip" ${e?"":"disabled"}>Skip current</button>
        ${s&&e.type!=="freestyle"&&!e.awaitingPlayAnother?'<button class="btn ghost" id="spEndSet">End set</button>':""}
      </div>
    </div>`}function T$(e){const t=D().user;return!e||e.house||e.type==="freestyle"||e.awaitingPlayAnother||!t||t.id!==e.userId?"":`
    <div class="card">
      <h3>Your set</h3>
      <p class="muted">No real audio file — tap End set when your demo track “finishes”.</p>
      <button class="btn primary" id="spEndSetSelf">End set</button>
    </div>`}function I$(e){return!e||e.house?"":`
    <div class="card sp-chat-card">
      <h3>Stage chat</h3>
      <div class="sp-chat" id="spChat">${(e.chat||[]).slice(-20).map(s=>`<div class="sp-chat-row ${s.system?"system":""}"><strong>${l(s.username)}</strong>${l(s.text)}</div>`).join("")||'<div class="muted">No messages yet</div>'}</div>
      <form id="spChatForm" class="row" style="gap:8px;margin-top:8px">
        <input id="spChatInput" maxlength="200" placeholder="Say something…" style="flex:1" />
        <button class="btn primary" type="submit">Send</button>
      </form>
    </div>`}function P$(e){return e.length?`
    <div class="card">
      <h3>Recent stage</h3>
      <ul class="sp-list">${e.slice(0,12).map(s=>`<li><strong>${l(s.username)}</strong> · ${l(Xo(s.type))} · ${l(s.title)}
         <span class="muted"> · ${l(s.reason||"ended")} · ${z(s.endedAt)}</span></li>`).join("")}</ul>
    </div>`:`
      <div class="card">
        <h3>Recent stage</h3>
        <p class="muted" style="margin:0">No completed turns yet.</p>
      </div>`}function M$(){me();const e=D().user;if(!e)return S$();const t=ue(),s=gf(12);return L("24/7 Spotlight",`${$$(t.thresholds)}
     ${x$(t.nowPlaying,t.thresholds)}
     ${T$(t.nowPlaying)}
     ${A$(t.nowPlaying)}
     ${C$(t.queue,t.nowPlaying,e)}
     ${I$(t.nowPlaying)}
     ${P$(s)}`,{lead:"Always-on music showcase · FIFO queue · votes ≠ wagers · TEST MODE"})}function L$(e){var n,o,r,c,d,u,m,p,f,v,b;pr(),me();const s=ue().nowPlaying;if(s&&s.type==="freestyle"&&s.endsAt){const y=e.querySelector("#spClock");Ra=setInterval(()=>{me();const k=ue().nowPlaying;if(!k||k.type!=="freestyle"||!k.endsAt){pr(),he();return}const S=Math.max(0,k.endsAt-Date.now());y&&(y.textContent=Yp(S)),S<=0&&(pr(),me(),he())},250)}if(s&&s.awaitingPlayAnother&&s.playAnotherDeadline){const y=Math.max(0,s.playAnotherDeadline-Date.now())+50;setTimeout(()=>{me(),he()},Math.min(y,35e3))}(n=e.querySelector("#spJoinForm"))==null||n.addEventListener("submit",y=>{var A,M,T;y.preventDefault();const k=((A=e.querySelector("#spType"))==null?void 0:A.value)||"song",S=((M=e.querySelector("#spTitle"))==null?void 0:M.value)||"",E=((T=e.querySelector("#spArtist"))==null?void 0:T.value)||"",w=rf({type:k,title:S,artist:E});if(w.error==="signin")return g("Sign in first");if(w.error==="already_queued")return g("You already have a queue/stage spot");g(k==="freestyle"?"Freestyle — you're up or in queue":"Joined Spotlight queue"),he()}),(o=e.querySelector("#spLeaveQueue"))==null||o.addEventListener("click",()=>{if(bl().error)return g("Not in queue");g("Left queue"),he()}),e.querySelectorAll(".sp-leave-q").forEach(y=>{y.addEventListener("click",()=>{bl(),g("Left queue"),he()})}),e.querySelectorAll(".sp-remove-q").forEach(y=>{y.addEventListener("click",()=>{of(y.getAttribute("data-qid")),g("Removed from queue (demo mod)"),he()})});const i=()=>{ue().nowPlaying,lf();const y=ue().nowPlaying;y&&y.house?g("Next house · "+(y.chipLabel||"House")):g(y?"Skipped · "+(y.username||"next")+" on stage":"Skipped"),he()};(r=e.querySelector("#spSkip"))==null||r.addEventListener("click",i),(c=e.querySelector("#spSkipHouse"))==null||c.addEventListener("click",i);const a=()=>{const y=cf();if(y.error==="max_streak"||y.ok){g(y.error==="max_streak"?"Max 3 in a row — advancing":"Play Another? vote open"),he();return}y.error?g("Cannot end set: "+y.error):he()};(d=e.querySelector("#spEndSet"))==null||d.addEventListener("click",a),(u=e.querySelector("#spEndSetSelf"))==null||u.addEventListener("click",a),(m=e.querySelector("#spKeepGoing"))==null||m.addEventListener("click",()=>{const y=df();if(y.error==="already_voted")return g("Already voted");if(y.error==="max_extensions")return g("Max extensions reached");if(y.error)return g(y.error);g("Keep Going counted"),he()}),(p=e.querySelector("#spSimKeepGoing"))==null||p.addEventListener("click",()=>{uf(2),g("+2 simulated fan votes"),he()}),(f=e.querySelector("#spPlayAnother"))==null||f.addEventListener("click",()=>{const y=pf();if(y.error==="already_voted")return g("Already voted");if(y.error)return g(y.error);g("Play Another vote counted"),he()}),(v=e.querySelector("#spSimPlayAnother"))==null||v.addEventListener("click",()=>{mf(2),g("+2 simulated fan votes"),he()}),e.querySelectorAll(".sp-follow").forEach(y=>{y.addEventListener("click",()=>{const k=y.getAttribute("data-follow");y.getAttribute("data-on")==="1"?(fn(k),g("Unfollowed")):(hn(k),g("Following")),he()})}),e.querySelectorAll(".sp-react").forEach(y=>{y.addEventListener("click",()=>{hf(y.getAttribute("data-kind")||"fire"),he()})}),(b=e.querySelector("#spChatForm"))==null||b.addEventListener("submit",y=>{y.preventDefault();const k=e.querySelector("#spChatInput"),S=ff((k==null?void 0:k.value)||"");if(S.error!=="empty"){if(S.error)return g(S.error);k&&(k.value=""),he()}})}const Jp="Not available — WebRTC + age assurance required before launch";function li(){H("#/connect")}function _$(){var u;const e=zd(),s=Qt().selected||[],i=Qf(),a=Jd(),n=Number(a==null?void 0:a.max)||0,o=!!i,r=e.map(m=>{const p=s.includes(m.id),f=m.connected?`<span class="chip">Linked${m.handle?" · "+l(m.handle):""}</span>`:'<span class="chip muted-chip">Not linked</span>';return`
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
       <span class="chip">LIVE · ${l(String(((u=i==null?void 0:i.destinations)==null?void 0:u.length)||c))} dest · TEST MODE</span>`:`<button type="button" class="btn primary" id="connectMpGoLive" ${c?"":"disabled"}>Go live to selected</button>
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
    </div>`}function Ur(){const e=Qd(),t=e.ageConfirmed&&e.rulesAccepted;return L("PIKK Connect",`<div class="connect-monkey" id="connectMonkey">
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
          <strong>${Jp}</strong>
          <p class="muted small">TEST MODE — this is a preview, not a real matching request. No match was created, no camera was requested, and no WebRTC connection was attempted.</p>
        </div>
        <p class="muted small" style="margin-top:10px">Controls are mockups until launch. Prefs save on this device.</p>
      </div>

      ${_$()}

      <div class="card">
        <p class="muted" style="margin:0 0 8px">PIKK Connect <strong>does not replace</strong> Live, Messages, or Spotlight. Meanwhile:</p>
        <a class="btn" href="#/live">Live</a> <a class="btn" href="#/messages">Messages</a> <a class="btn" href="#/spotlight">Spotlight</a> <a class="btn ghost" href="#/shorts">Shorts / Clips</a>
      </div>
    </div>`,{lead:"1:1 discovery shell · multi-platform go-live · TEST MODE",badge:"Shell · no WebRTC"})}function D$(e){var t,s;e.querySelectorAll(".connect-mp-connect").forEach(i=>{i.addEventListener("click",()=>{const a=i.dataset.id,n=Gf(a,"");if(n!=null&&n.error)return g(String(n.error));g(`Linked ${a} · TEST MODE`),li()})}),e.querySelectorAll(".connect-mp-disconnect").forEach(i=>{i.addEventListener("click",()=>{Vf(i.dataset.id),g("Unlinked · TEST MODE"),li()})}),e.querySelectorAll(".connect-mp-dest").forEach(i=>{i.addEventListener("change",()=>{zf(i.dataset.id),li()})}),(t=e.querySelector("#connectMpGoLive"))==null||t.addEventListener("click",()=>{const i=Yf();if((i==null?void 0:i.error)==="signin")return g("Sign in first");if((i==null?void 0:i.error)==="none_selected")return g("Select at least one destination");if(i!=null&&i.error)return g(String(i.error));g("Multi-platform session started · TEST MODE"),li()}),(s=e.querySelector("#connectMpEnd"))==null||s.addEventListener("click",()=>{Jf(),g("Session ended"),li()})}function Gr(e=document,t){var a,n,o;const s=()=>{if(typeof t=="function")return t();e.innerHTML=Ur(),Gr(e)};(a=e.querySelector("#connect-age"))==null||a.addEventListener("change",r=>{const c=r.target.checked;Sl(c?{ageConfirmed:!0}:{ageConfirmed:!1,rulesAccepted:!1}),s()}),(n=e.querySelector("#connect-rules"))==null||n.addEventListener("change",r=>{Sl({rulesAccepted:r.target.checked}),s()}),(o=e.querySelector("#connect-start"))==null||o.addEventListener("click",()=>{const r=e.querySelector("#connect-blocked");r==null||r.removeAttribute("hidden"),g(Jp)}),D$(e);const i=Ae().elementId;(i==="connect-random-chat"||i==="connect-multistream")&&requestAnimationFrame(()=>{var r,c,d,u;(u=e.querySelector(`#${i}`))==null||u.scrollIntoView({behavior:(d=(c=(r=globalThis.window)==null?void 0:r.matchMedia)==null?void 0:c.call(r,"(prefers-reduced-motion: reduce)"))!=null&&d.matches?"instant":"smooth",block:"start"})})}async function ba(e,{method:t="GET",body:s,signal:i}={}){var r,c;const a=Ss();if(!a)throw Object.assign(new Error("PIKK API not configured"),{code:"api_not_configured"});const n=await fetch(a+e,{method:t,credentials:"include",cache:"no-store",signal:i,headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let o=null;try{o=await n.json()}catch{}if(!n.ok)throw Object.assign(new Error(((r=o==null?void 0:o.error)==null?void 0:r.message)||"Request failed"),{status:n.status,code:(c=o==null?void 0:o.error)==null?void 0:c.code});return o}const Qp={interestCatalog:e=>ba("/interests/catalog",{signal:e}),topics:e=>ba("/interests/topics",{signal:e}),myInterests:e=>ba("/interests/me",{signal:e}),saveInterests:(e,t)=>ba("/interests/me",{method:"PUT",body:{interests:e},signal:t})},O$=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;function q$(e){const t={pokemon:"Pokémon",bmx:"BMX",atvs:"ATVs","dirt-bikes":"Dirt Bikes","western-lifestyle":"Western Lifestyle","home-and-lifestyle":"Home & Lifestyle"};return Object.hasOwn(t,e)?t[e]:e.split("-").map(s=>s[0].toUpperCase()+s.slice(1)).join(" ")}function R$(e){const t=e==null?void 0:e.interests;if(!Array.isArray(t)||!t.length||t.length>100||new Set(t).size!==t.length||!t.every(s=>typeof s=="string"&&s.length<=64&&O$.test(s)))throw new Error("Interest catalog unavailable");return[...t]}function Vr(e,t){const s=e==null?void 0:e.interests;if(!Array.isArray(s)||new Set(s).size!==s.length||!s.every(i=>t.includes(i)))throw new Error("Interest preferences unavailable");return t.filter(i=>s.includes(i))}async function K$(e,t){const[s,i]=await Promise.all([e.interestCatalog(t),e.myInterests(t)]),a=R$(s);return{catalog:a,selected:Vr(i,a)}}async function N$(e,t,s,i){const a=Vr({interests:s},t),n=Vr(await e.saveInterests(a,i),t);if(n.length!==a.length||n.some((o,r)=>o!==a[r]))throw new Error("The server did not confirm your selection");return n}function B$(){return L("PIKK Interests",`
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
  `)}function j$(e,t=Qp){const s=e.querySelector("#pikkInterests");if(!s)return;const i=s.querySelector("#interestForm"),a=s.querySelector("#interestOptions"),n=s.querySelector("#interestFields"),o=s.querySelector("#interestStatus"),r=s.querySelector("#interestRetry"),c=s.querySelector("#interestSignIn"),d=s.querySelector("#interestSave"),u=s.querySelector("#interestClear"),m=s.querySelector("#interestCount");let p=[],f=[],v=!1,b=0,y=$t();const k=_=>s.isConnected&&_===b&&de(y);function S(_,x){const O=(_==null?void 0:_.status)===401||(_==null?void 0:_.status)===403;o.textContent=O?"Sign in with your PIKK account to access private interests.":x?"Could not load interests. No preferences were saved locally.":"Unable to save. Your changes have not been confirmed. Try saving again.",c.hidden=!O,r.hidden=!x||O,(x||O)&&(i.hidden=!0)}function E(_){v=_,n.disabled=_,d.disabled=_,u.disabled=_}function w(){m.textContent=f.length+" selected"}function A(){a.replaceChildren();for(const _ of p){const x=s.ownerDocument.createElement("label");x.className="btn ghost pikk-interest-option";const O=s.ownerDocument.createElement("input");O.type="checkbox",O.value=_,O.checked=f.includes(_),O.addEventListener("change",()=>{v||(f=p.filter(B=>B===_?O.checked:f.includes(B)),w(),o.textContent="Unsaved changes.")}),x.append(O,s.ownerDocument.createTextNode(" "+q$(_))),a.append(x)}w()}async function M(){y=$t();const _=++b;r.hidden=!0,c.hidden=!0,i.hidden=!0,o.textContent="Loading your preferences…",E(!0);try{const x=await K$(t);if(!k(_))return;p=x.catalog,f=x.selected,A(),i.hidden=!1,o.textContent="Choose your interests, then save."}catch(x){k(_)&&S(x,!0)}finally{k(_)&&E(!1)}}const T=Xi(()=>{!s.isConnected||de(y)||(b++,p=[],f=[],a.replaceChildren(),w(),E(!1),i.hidden=!0,r.hidden=!1,c.hidden=!0,o.textContent="Your account changed. Reload your preferences.")}),$=new MutationObserver(()=>{s.isConnected||(T(),$.disconnect())});$.observe(s.ownerDocument.body,{childList:!0,subtree:!0}),r.addEventListener("click",M),u.addEventListener("click",()=>{v||(f=[],A(),o.textContent="Unsaved changes. Save to clear your preferences.")}),i.addEventListener("submit",async _=>{if(_.preventDefault(),v||i.hidden)return;if(!de(y)){i.hidden=!0,r.hidden=!1,o.textContent="Your account changed. Reload your preferences.";return}const x=++b,O=[...f];E(!0),o.textContent="Saving your preferences…";try{const B=await N$(t,p,O);if(!k(x))return;f=B,A(),o.textContent="Your interests are saved to your PIKK account."}catch(B){k(x)&&S(B,!1)}finally{k(x)&&E(!1)}}),M()}async function Rc(e,t){const s=Ss();if(!s)throw new Error("PIKK API not configured");const i=await fetch(s+"/api/girl-talk/"+e,{credentials:"include",cache:"no-store",signal:t});let a=null;try{a=await i.json()}catch{}if(!i.ok)throw Object.assign(new Error("Girl Talk unavailable"),{status:i.status});return a}const F$={eligibility:e=>Rc("eligibility",e),categories:e=>Rc("categories",e)};function U$(){return L("Girl Talk",`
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
    </section>`)}function G$(e,t=F$){return Xp(e,t,{panelId:"pikkGirlTalk",prefix:"girlTalk",label:"Girl Talk",categoryClass:"girl-category"})}function Xp(e,t,{panelId:s,prefix:i,label:a,categoryClass:n}){const o=e.querySelector("#"+s);if(!o)return;const r=o.querySelector("#"+i+"Status"),c=o.querySelector("#"+i+"Directory"),d=o.querySelector("#"+i+"Categories"),u=o.querySelector("#"+i+"SignIn"),m=o.querySelector("#"+i+"Age"),p=o.querySelector("#"+i+"Retry");let f=0,v=$t(),b;function y(){c.hidden=!0,d.replaceChildren(),u.hidden=!0,m.hidden=!0,p.hidden=!0}async function k(){b==null||b.abort(),b=new AbortController;const w=b.signal;v=$t();const A=++f;y(),r.textContent="Checking access…";const M=()=>o.isConnected&&A===f&&de(v);try{const T=await t.eligibility(w);if(!M())return;if((T==null?void 0:T.isEligible)!==!0){r.textContent=(T==null?void 0:T.reason)==="email_verification_required"?"Verify your email to continue.":(T==null?void 0:T.reason)==="age_verification_required"?"Verify your adult status to continue.":"Your account is not eligible for this private community.",u.hidden=(T==null?void 0:T.reason)!=="email_verification_required",m.hidden=(T==null?void 0:T.reason)!=="age_verification_required",p.hidden=!1;return}const $=await t.categories(w);if(!M())return;if(!Array.isArray($==null?void 0:$.categories)||!$.categories.every(_=>_&&typeof _.slug=="string"&&typeof _.name=="string"&&typeof _.description=="string"))throw new Error("Invalid catalog");for(const _ of $.categories){const x=o.ownerDocument,O=x.createElement("details"),B=x.createElement("summary"),j=x.createElement("p");O.className=n,n==="mens-category"&&(B.className="btn ghost"),B.textContent=_.name,j.textContent=_.description,O.append(B,j),d.append(O)}r.textContent="Welcome to the "+a+" category directory.",c.hidden=!1}catch(T){if(!M())return;y(),r.textContent=(T==null?void 0:T.status)===401?"Sign in with your PIKK account to continue.":(T==null?void 0:T.status)===403?"Access is restricted for this account.":a+" is temporarily unavailable.",u.hidden=(T==null?void 0:T.status)!==401,p.hidden=!1}}const S=Xi(()=>{o.isConnected&&!de(v)&&(f++,b==null||b.abort(),y(),r.textContent="Your account changed. Check access again.",p.hidden=!1)}),E=new MutationObserver(()=>{o.isConnected||(b==null||b.abort(),S(),E.disconnect())});E.observe(o.ownerDocument.body,{childList:!0,subtree:!0}),p.addEventListener("click",k),k()}async function Kc(e,t){const s=Ss();if(!s)throw new Error("PIKK API not configured");const i=await fetch(s+"/api/mens-room/"+e,{credentials:"include",cache:"no-store",signal:t});let a=null;try{a=await i.json()}catch{}if(!i.ok)throw Object.assign(new Error("Men’s Room unavailable"),{status:i.status});return a}const V$={eligibility:e=>Kc("eligibility",e),categories:e=>Kc("categories",e)};function H$(){return L("Men’s Room",`<section class="card" id="pikkMensRoom" aria-label="Men’s Room private community">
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
 </section>`)}function z$(e,t=V$){return Xp(e,t,{panelId:"pikkMensRoom",prefix:"mensRoom",label:"Men’s Room",categoryClass:"mens-category"})}const Nc=Object.freeze([...ku.flatMap(e=>{const t=pn.find(s=>s.href==="#/"+e);return Mn(e).map(s=>({tab:t.label,title:s.title,items:s.items.filter(i=>i.href!=="#/directory").map(i=>[i.title,i.href||null,i.detail])})).filter(s=>s.items.length)}),...Po.map(e=>({tab:e.label,title:e.label,items:e.links.map(t=>[t.label,t.href||null,t.detail||"Open "+t.label])}))]);function W$(){const t=[...new Set(Nc.map(s=>s.tab))].map(s=>`<details class="card directory-group"${s==="Connect"?" open":""}><summary class="directory-heading">${l(s)}</summary>
 ${Nc.filter(i=>i.tab===s).map(i=>`<section class="directory-subgroup"><h3>${l(i.title)}</h3><div class="directory-grid">${i.items.map(([a,n,o])=>{const r=`<strong>${l(a)}</strong><small>${l(o)}</small>`;return n?`<a class="btn ghost directory-tile" href="${l(n)}">${r}</a>`:`<span class="btn ghost directory-tile directory-planned" aria-disabled="true">${r}</span>`}).join("")}</div></section>`).join("")}</details>`).join("");return L("PIKK Directory",`<section id="pikkDirectory" aria-label="All PIKK sections"><p>Expand a main section to find its related features. The directory follows the same groups as the bottom menus; planned tools are clearly marked.</p>${t}<a class="btn ghost" href="#/connect">Back to Connect</a></section>`)}const Y$=["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];function J$(){return L("PIKK Party Line",`<section class="card"><p class="kicker">The throwback phone party line · digital edition</p><h2>Find your state's line</h2><label for="partyState">State</label><select id="partyState">${Y$.map(e=>`<option>${l(e)}</option>`).join("")}</select><div id="partyStateInfo" role="status"></div><p>Planned group capacity: at least 20 participants per room, subject to live media and moderation tests.</p><div class="row wrap"><a class="btn primary" href="#/camera-studio">Test your camera</a><a class="btn ghost" href="#/topics">Open discussions</a><a class="btn" href="#/multiguest">Test group stage · simulated seats</a></div></section><section class="card"><h3>Party Line experience</h3><ul><li>State and national drop-in rooms</li><li>Public group conversation and private, invitation-only breakout rooms</li><li>Host controls, mute, block, report, leave and consent before joining</li><li>Voice-first and optional video rooms, speaker queue and moderation</li></ul><p class="muted">Directory preview only. No telephone number, active call, matching, private room or live participant is represented until the media provider is connected and tested.</p></section>`,{badge:"ROOM DIRECTORY PREVIEW"})}function Q$(e){const t=e.querySelector("#partyState"),s=e.querySelector("#partyStateInfo"),i=()=>{s&&t&&(s.textContent=t.value+" · group voice/video room directory · connection pending")};t==null||t.addEventListener("change",i),i()}const Zp=Object.freeze({original:"none",chrome:"contrast(1.18) saturate(.8)",afterHours:"contrast(1.15) saturate(1.45) hue-rotate(-12deg)",goldenHour:"sepia(.24) saturate(1.22)",coolWave:"hue-rotate(18deg) saturate(1.15)"}),X$=3e4;function Z$(){return L("PIKK Camera Studio",'<section class="card"><p class="kicker">Original PIKK effects · local camera studio</p><p>Nothing is recorded, uploaded or streamed automatically. You decide when to start your camera. Local video is silent and limited to 30 seconds.</p><div style="position:relative"><video id="pikkCameraPreview" muted playsinline autoplay style="width:100%;max-height:55vh;background:#111;border-radius:12px"></video><div id="pikkCameraOverlay" aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;border-radius:12px"></div></div><div class="row wrap"><button class="btn primary" id="pikkCameraStart">Start camera</button><button class="btn ghost" id="pikkCameraStop" disabled>Stop camera</button></div><label for="pikkCameraEffect">PIKK color effects</label><select id="pikkCameraEffect"><option value="original">Original</option><option value="chrome">Chrome Contrast</option><option value="afterHours">After Hours</option><option value="goldenHour">Golden Hour</option><option value="coolWave">Cool Wave</option></select><label for="pikkCameraFrame">Original PIKK frames</label><select id="pikkCameraFrame"><option value="none">No frame</option><option value="chrome">Chrome rails</option><option value="neon">Night pulse</option><option value="film">Cinema bars</option></select><div class="row wrap"><button class="btn" id="pikkCameraCapture" disabled>Capture photo</button><button class="btn" id="pikkCameraRecord" disabled>Record video</button><button class="btn ghost" id="pikkCameraEndRecord" disabled>Finish video</button></div><p id="pikkCameraStatus" role="status">Camera off</p><canvas id="pikkCameraPhoto" hidden style="width:100%;border-radius:12px"></canvas><a id="pikkCameraSavePhoto" class="btn" hidden download="PIKK-photo.png">Save photo locally</a><video id="pikkCameraClip" hidden controls playsinline style="width:100%;border-radius:12px"></video><a id="pikkCameraSaveVideo" class="btn" hidden>Save video locally</a><p class="muted">Color effects and graphic frames are applied locally; no face tracking or background replacement. Hosted uploads and live streaming require separate integration.</p></section>',{badge:"LOCAL CAMERA"})}function eE(e,t,s,i){e.save(),e.filter="none",i==="chrome"&&(e.strokeStyle="#c0c6cf",e.lineWidth=Math.max(4,t*.015),e.strokeRect(t*.025,s*.025,t*.95,s*.95)),i==="neon"&&(e.strokeStyle="#ff3137",e.lineWidth=Math.max(4,t*.013),e.strokeRect(t*.018,s*.018,t*.964,s*.964),e.strokeStyle="#2f6bff",e.strokeRect(t*.035,s*.035,t*.93,s*.93)),i==="film"&&(e.fillStyle="#000",e.fillRect(0,0,t,s*.09),e.fillRect(0,s*.91,t,s*.09)),e.restore()}function Bc(e,t,s,i,a,n){e.filter=Zp[s]||"none",e.drawImage(t,0,0,a,n),eE(e,a,n,i)}function tE(e){const t=P=>e.querySelector("#"+P),s=t("pikkCameraPreview"),i=t("pikkCameraStart"),a=t("pikkCameraStop"),n=t("pikkCameraCapture"),o=t("pikkCameraEffect"),r=t("pikkCameraStatus"),c=t("pikkCameraPhoto"),d=t("pikkCameraFrame"),u=t("pikkCameraOverlay"),m=t("pikkCameraRecord"),p=t("pikkCameraEndRecord"),f=t("pikkCameraClip"),v=t("pikkCameraSavePhoto"),b=t("pikkCameraSaveVideo");if(!s||!i)return;let y=null,k=0,S=null,E=0,w=0,A=null,M=null,T=null,$=!1;const _=()=>{clearTimeout(w),cancelAnimationFrame(E),A==null||A.getTracks().forEach(P=>P.stop()),A=null},x=()=>{(S==null?void 0:S.state)==="recording"&&S.stop(),_(),p.disabled=!0},O=()=>{k++,x(),y==null||y.getTracks().forEach(P=>P.stop()),y=null,s.srcObject=null,i.disabled=!1,a.disabled=!0,n.disabled=!0,m.disabled=!0,r.textContent="Camera off"},B=P=>{P&&URL.revokeObjectURL(P)},j=()=>{$=!0,O(),B(M),B(T),window.removeEventListener("hashchange",j),window.removeEventListener("pagehide",j)};window.addEventListener("hashchange",j,{once:!0}),window.addEventListener("pagehide",j,{once:!0}),i.addEventListener("click",async()=>{var N;const P=++k;i.disabled=!0,r.textContent="Requesting camera permission…";try{if(!((N=navigator.mediaDevices)!=null&&N.getUserMedia))throw Error("unavailable");const G=await navigator.mediaDevices.getUserMedia({video:!0,audio:!1});if(P!==k||!s.isConnected){G.getTracks().forEach(F=>F.stop());return}y=G,s.srcObject=y,a.disabled=!1,n.disabled=!1,m.disabled=typeof MediaRecorder>"u"||typeof c.captureStream!="function",r.textContent="Camera active · local only"}catch{P===k&&(i.disabled=!1,r.textContent="Camera unavailable or permission denied.")}}),a.addEventListener("click",O),o.addEventListener("change",()=>{s.style.filter=Zp[o.value]||"none"}),d.addEventListener("change",()=>{u.style.boxShadow={chrome:"inset 0 0 0 5px #c0c6cf",neon:"inset 0 0 0 4px #ff3137,inset 0 0 0 9px #2f6bff",film:"inset 0 18px #000,inset 0 -18px #000"}[d.value]||"none"});const R=()=>{const P=Math.min(1,1280/s.videoWidth,720/s.videoHeight);return[Math.max(1,Math.round(s.videoWidth*P)),Math.max(1,Math.round(s.videoHeight*P))]};n.addEventListener("click",()=>{if(!y||!s.videoWidth)return;[c.width,c.height]=R();const P=c.getContext("2d");P&&(Bc(P,s,o.value,d.value,c.width,c.height),c.hidden=!1,c.toBlob(N=>{!N||$||(B(M),M=URL.createObjectURL(N),v.href=M,v.hidden=!1)},"image/png"),r.textContent="Photo captured locally; not uploaded.")}),m.addEventListener("click",()=>{if(!(!y||!s.videoWidth||S))try{const P=document.createElement("canvas");[P.width,P.height]=R();const N=P.getContext("2d");if(!N)throw Error("no canvas");A=P.captureStream(24);const G=[];let F=0,V=!1;const W=new MediaRecorder(A,{videoBitsPerSecond:18e5});S=W;const Y=()=>{W.state==="recording"&&(Bc(N,s,o.value,d.value,P.width,P.height),E=requestAnimationFrame(Y))};W.ondataavailable=J=>{if(!(!J.data.size||V)){if(F+=J.data.size,F>12*1024*1024){V=!0,G.length=0,x();return}G.push(J.data)}},W.onerror=()=>{V=!0,x(),$||(r.textContent="Recording unavailable.")},W.onstop=()=>{if(_(),S=null,m.disabled=!y,p.disabled=!0,$||V||!G.length)return;const J=W.mimeType||G[0].type||"video/webm",X=new Blob(G,{type:J});B(T),T=URL.createObjectURL(X),f.src=T,f.hidden=!1,b.href=T,b.download="PIKK-video."+(J.includes("mp4")?"mp4":"webm"),b.hidden=!1,r.textContent="Video captured locally; not uploaded."},W.start(500),m.disabled=!0,p.disabled=!1,r.textContent="Recording silent video · max 30 seconds",Y(),w=setTimeout(x,X$)}catch{_(),S=null,m.disabled=!0,r.textContent="Video recording is not supported on this device."}}),p.addEventListener("click",x)}const sE=[["Coding & development","#/topics?topic=technology-coding"],["AI agents & bots","#/topics?topic=technology-ai-agents"],["Prompt engineering","#/topics?topic=technology-prompts"],["AI tips & learning","#/topics?topic=technology-ai-learning"],["AI tools","#/topics?topic=technology-ai-tools"],["AI news","#/talk?topic=news-ai"],["AI creative tools","#/ai-artists"],["Technology news","#/talk?topic=news-technology"],["Hardware & devices","#/topics?topic=technology-hardware"]];function iE(){return L("PIKK AI & Technology",`<section class="card"><h2>Artificial intelligence</h2><p>Explore coding, bots, prompts, practical AI tips, creative tools and technology communities.</p><div class="grid-2">${sE.map(([e,t])=>`<a class="btn ghost" href="${l(t)}">${l(e)}</a>`).join("")}</div><p class="muted">Community discussions; automated source-verified news ingestion and personalized lessons are not connected yet.</p></section>`)}const aE=Object.freeze([["Stocks & markets","#/topics?topic=stocks","Discuss stocks and investing topics."],["Crypto","#/topics?topic=crypto","Discuss crypto and digital assets."],["Business & entrepreneurship","#/topics?topic=business","Discuss business ideas and opportunities."],["Financial literacy","#/topics?topic=financial-literacy","Discuss budgeting, saving and financial education."],["Economic & market news","#/topics?topic=financial-literacy-economic-news","Community economic discussion; verified market updates planned."],["Market watchlists",null,"Planned · market data and personal watchlists."],["Money opportunities","#/topics?topic=opportunities","Community opportunity leads; independently evaluate every offer."]]);function nE(){return L("Money Watch",`<section class="card" id="pikkMoneyWatch" aria-label="Money Watch">
    <p class="kicker money-kicker">PIKK · MONEY WATCH</p><h2>Your money discussions</h2>
    <p>Separate financial community directory. Discussion topics open in PIKK's shared topic feed. Live quotes, trading, news feeds and lesson tools are not active.</p>
    <div class="directory-grid">${aE.map(([e,t,s])=>{const i=`<strong>${l(e)}</strong><small>${l(s)}</small>`;return t?`<a class="btn ghost directory-tile money-action" href="${l(t)}">${i}</a>`:`<span class="btn ghost directory-tile money-action directory-planned" aria-disabled="true">${i}</span>`}).join("")}</div>
    <p>Community posts are not verified financial advice.</p>
    <a class="btn ghost money-action" href="#/directory">Back to Directory</a>
  </section>`)}function rE(e){const t=e==null?void 0:e.topics,s=a=>typeof a=="string"&&a.length<=100&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a);if(!Array.isArray(t)||!t.length||t.length>300||new Set(t.map(a=>a==null?void 0:a.id)).size!==t.length||t.some(a=>!a||!s(a.id)||typeof a.label!="string"||!a.label.trim()||a.label.length>100||a.parent!==null&&!s(a.parent)))throw new Error("Topic catalog unavailable");const i=new Set(t.filter(a=>a.parent===null).map(a=>a.id));if(t.some(a=>a.parent!==null&&!i.has(a.parent)))throw new Error("Topic hierarchy unavailable");return t.map(({id:a,label:n,parent:o})=>({id:a,label:n,parent:o}))}function oE(e,t){var s,i;return((s=e.find(a=>a.id===t))==null?void 0:s.id)||((i=e.find(a=>a.parent===null))==null?void 0:i.id)||""}const lE=new Set(["talk","news","politics","entertainment"]),cE=[["Daily talk","talk"],["World news","news-world"],["National news","news-national"],["Local news","news-local"],["Politics","politics"],["Entertainment","entertainment"],["Stock news","news-stocks"],["Crypto news","news-crypto"],["Hip-hop","news-hip-hop"],["Film & acting","news-film"],["Podcasts","news-podcasts"],["Streamers","news-streamers"],["Fashion","news-fashion"],["Cars & bikes","news-automotive"],["Technology","news-technology"],["AI","news-ai"]];function dE(){return em({talk:!0})}function em(e={}){const t=e.talk===!0;return L(t?"PIKK Talk":"PIKK Topic Discussions",`
  <section class="card" id="pikkTopicDiscussions">
    <p class="kicker">PIKK CONNECT · ${t?"TALK":"INTERESTS"}</p>
    <h2>${t?"What’s happening?":"Find the conversation"}</h2>
    ${t?`<p>Short posts, discussions and updates from PIKK members. News and political posts are community contributions, not a verified 24/7 newsroom. Cite trustworthy sources and report suspicious content.</p><div class="row wrap" style="gap:8px;margin:12px 0">${cE.map(([s,i])=>`<a class="btn ghost" href="#/talk?topic=${l(i)}">${l(s)}</a>`).join("")}<a class="btn ghost" href="#/money-watch">Money Watch</a></div>`:"<p>Browse interests and gaming genres. Discuss games; third-party games are not playable inside PIKK. Community posts are not verified news, financial advice, job offers or ticket sales.</p>"}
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
  </section>`)}function jc(e,t={interests:Qp,posts:Le,safety:nn}){const s=e.querySelector("#pikkTopicDiscussions");if(!s)return;const i=s.querySelector("#topicChoice"),a=s.querySelector("#topicStatus"),n=s.querySelector("#topicFeed"),o=s.querySelector("#topicCompose"),r=s.querySelector("#topicSignIn"),c=$t(),d=Ae().path==="/talk",u=Ae().query.feed==="personalized",m=Ae().query.feed==="saved";let p=[],f=0,v=!1;const b=T=>s.isConnected&&T===f&&de(c),y=T=>{a.textContent=(T==null?void 0:T.status)===401?"Sign in to read and participate.":(T==null?void 0:T.code)==="email_unverified"?"Verify your email before posting.":"Request failed. Please retry.",(T==null?void 0:T.status)===401&&(r.hidden=!1,o.hidden=!0,n.replaceChildren())},S=Xi(()=>{!s.isConnected||de(c)||(f++,n.replaceChildren(),o.hidden=!0,i.disabled=!0,a.textContent="Account changed. Reopen this page.")}),E=new MutationObserver(()=>{s.isConnected||(S(),E.disconnect())});E.observe(s.ownerDocument.body,{childList:!0,subtree:!0});function w(T){n.innerHTML=T.length?T.map($=>`<article class="card topic-post" data-id="${l($.id)}">
   <strong>@${l($.author||"member")}</strong><p class="body-text">${l($.body)}</p>
   <div class="row wrap" style="gap:8px">
    <button type="button" class="btn ghost" data-action="like" data-liked="${Number($.liked_by_me)?1:0}">${Number($.liked_by_me)?"Unlike":"Like"} · ${Number($.like_count)||0}</button>
    <button type="button" class="btn ghost" data-action="comments">Comments · ${Number($.comment_count)||0}</button>
    <button type="button" class="btn ghost" data-action="bookmark" data-saved="${Number($.bookmarked_by_me)?1:0}">${Number($.bookmarked_by_me)?"Unsave":"Save"}</button>
    <button type="button" class="btn ghost" data-action="report">Report</button>
   </div>
   <div class="topic-comments" hidden><div class="topic-comment-list"></div><form class="topic-comment-form"><label>Comment <input name="body" required maxlength="2000"></label><button class="btn ghost" type="submit">Send</button></form></div>
   <form class="topic-report-form" hidden><label>Report reason <select name="category">${sa.map(_=>`<option value="${l(_)}">${l(_.replaceAll("_"," "))}</option>`).join("")}</select></label><button class="btn ghost" type="submit">Submit report</button></form>
  </article>`).join(""):m?'<p class="muted">No accessible saved posts yet.</p>':u?'<p class="muted">No posts match your saved interests yet. <a href="#/interests">Choose interests</a> or <a href="#/topics">browse topics</a>.</p>':'<p class="muted">No posts in this topic yet. Start the conversation.</p>'}async function A(){const T=++f;n.replaceChildren(),o.hidden=!0,a.textContent="Loading posts…";try{const $=await(m?t.posts.savedPosts():u?t.posts.myInterestFeed():t.posts.discoverTopic(i.value));if(!b(T))return;if(!Array.isArray($==null?void 0:$.posts))throw new Error;w($.posts),o.hidden=u||m,r.hidden=!0,a.textContent=m?"Your private saved posts.":u?"Latest posts matching your saved interests.":"Showing latest posts in this topic."}catch($){b(T)&&y($)}}async function M(){const T=++f;if(u||m){i.hidden=!0,s.querySelector('label[for="topicChoice"]').hidden=!0,await A();return}try{if(p=rE(await t.interests.topics()),!b(T))return;d&&(p=p.filter($=>lE.has($.parent||$.id))),i.innerHTML=p.map($=>`<option value="${l($.id)}">${$.parent?" — ":""}${l($.label)}</option>`).join(""),i.value=oE(p,Ae().query.topic||(d?"talk":"")),i.disabled=!1,await A()}catch($){b(T)&&y($)}}i.addEventListener("change",()=>{de(c)&&H((d?"#/talk":"#/topics")+"?topic="+encodeURIComponent(i.value))}),o.addEventListener("submit",async T=>{if(T.preventDefault(),u||m||v||!de(c)||o.hidden)return;const $=s.querySelector("#topicBody"),_=$.value.trim(),x=i.value,O=f;if(_){v=!0,o.querySelector("button").disabled=!0;try{await t.posts.createTopicText(x,_),b(O)&&($.value="",await A())}catch(B){b(O)&&y(B)}finally{v=!1,o.querySelector("button").disabled=!1}}}),n.addEventListener("click",async T=>{const $=T.target.closest("[data-action]"),_=$==null?void 0:$.closest(".topic-post");if(!_||!de(c))return;const x=f,O=_.dataset.id,B=$.dataset.action;$.disabled=!0;try{if(B==="like"&&(await($.dataset.liked==="1"?t.posts.unlike(O):t.posts.like(O)),b(x)&&await A()),B==="bookmark"&&(await($.dataset.saved==="1"?t.posts.unbookmark(O):t.posts.bookmark(O)),b(x)&&await A()),B==="report"&&(_.querySelector(".topic-report-form").hidden=!_.querySelector(".topic-report-form").hidden),B==="comments"){const j=_.querySelector(".topic-comments");if(j.hidden=!j.hidden,!j.hidden){const R=await t.posts.comments(O);b(x)&&_.isConnected&&(j.querySelector(".topic-comment-list").innerHTML=(R.comments||[]).map(P=>`<p><strong>@${l(P.author||"member")}</strong> ${l(P.body)}</p>`).join("")||"<p>No comments yet.</p>")}}}catch(j){b(x)&&y(j)}finally{$.disabled=!1}}),n.addEventListener("submit",async T=>{const $=T.target,_=$.closest(".topic-post");if(!_||!de(c))return;T.preventDefault();const x=$.querySelector("button");if(x.disabled)return;x.disabled=!0;const O=f;try{if($.classList.contains("topic-comment-form")){const B=$.elements.body,j=B.value.trim();if(!j)return;await t.posts.comment(_.dataset.id,j),b(O)&&(B.value="",await A())}$.classList.contains("topic-report-form")&&(await t.safety.report({targetType:"post",targetId:_.dataset.id,category:$.elements.category.value}),b(O)&&($.hidden=!0,a.textContent="Report submitted to PIKK."))}catch(B){b(O)&&y(B)}finally{x.disabled=!1}}),M()}const Hr=e=>typeof e=="string"&&/^pst_[A-Za-z0-9_-]{1,60}$/.test(e);function tm(e){if(!e||!Hr(e.id)||typeof e.question!="string"||typeof e.author!="string"||typeof e.owned!="boolean"||!Array.isArray(e.options)||e.options.length<2||e.options.length>6)return null;const t=new Set,s=[];for(const i of e.options){if(!i||!Number.isInteger(i.id)||i.id<0||i.id>5||t.has(i.id)||typeof i.label!="string"||!Number.isInteger(i.votes)||i.votes<0)return null;t.add(i.id),s.push({id:i.id,label:i.label,votes:i.votes})}return e.voted_option!==null&&!t.has(e.voted_option)||e.closed_at!==null&&typeof e.closed_at!="string"?null:{id:e.id,question:e.question,author:e.author,owned:e.owned,closed_at:e.closed_at,voted_option:e.voted_option,options:s}}function sm(e,t){const s=String(e||"").trim(),i=t.map(a=>String(a||"").trim()).filter(Boolean);if(!s||s.length>500||i.length<2||i.length>6||i.some(a=>a.length>120)||new Set(i.map(a=>a.toLowerCase())).size!==i.length)throw new Error("Enter a question and two to six distinct options.");return{question:s,options:i}}async function im(e,t,s,i){var a,n;if(!/^https:\/\//.test(e||""))return{state:"not_connected"};try{const o={credentials:"include",headers:{Accept:"application/json"}};s!==void 0&&(o.method="POST",o.headers["Content-Type"]="application/json",o.body=JSON.stringify(s));const r=await i(e+t,o),c=await r.json().catch(()=>null);return r.status===503&&((a=c==null?void 0:c.error)==null?void 0:a.code)==="polls_disabled"?{state:"inactive"}:r.status===401?{state:"unauthenticated"}:r.status===403?{state:"forbidden"}:r.ok?{state:"ok",data:c}:{state:"error",code:(n=c==null?void 0:c.error)==null?void 0:n.code}}catch{return{state:"not_connected"}}}async function uE(e,t=globalThis.fetch){var a;const s=await im(e,"/polls",void 0,t);if(s.state!=="ok")return s;if(!Array.isArray((a=s.data)==null?void 0:a.polls))return{state:"error"};const i=s.data.polls.map(tm);return i.some(n=>!n)?{state:"error"}:{state:"ok",polls:i}}async function Fc(e,t,{id:s,option_id:i,question:a,options:n}={},o=globalThis.fetch){var m;let r,c;if(t==="create"){r="/polls";try{c=sm(a,n)}catch{return{state:"invalid_action"}}}else if(t==="vote"&&Hr(s)&&Number.isInteger(i)&&i>=0&&i<=5)r="/polls/"+s+"/vote",c={option_id:i};else if(t==="close"&&Hr(s))r="/polls/"+s+"/close",c={};else return{state:"invalid_action"};const d=await im(e,r,c,o);if(d.state!=="ok")return d;const u=tm((m=d.data)==null?void 0:m.poll);return u&&(!s||u.id===s)&&(t!=="vote"||u.voted_option===i)&&(t!=="close"||u.closed_at!==null)?{state:"ok",poll:u}:{state:"error"}}const pE={VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},Uc={loading:"Checking poll availability…",inactive:"Persistent polls are not activated. The production schema and feature flag are pending approval.",unauthenticated:"Sign in to view PIKK polls.",forbidden:"This account cannot access the poll service.",error:"Poll service could not be verified.",not_connected:"Poll service is not connected."};function am(e){return e.state!=="ok"?`<p role="status">${l(Uc[e.state]||Uc.error)}</p>${e.state==="unauthenticated"?'<a href="#/profile" class="btn ghost">Sign in</a>':""}<button type="button" class="btn ghost" data-poll-action="refresh">Refresh status</button>`:`<p class="muted">One vote per verified account. Votes cannot be changed. Results are aggregate only, with no prizes or payments.</p><button type="button" class="btn ghost" data-poll-action="refresh">Refresh results</button>${`<form id="pikkPollCreate"><h3>Create a poll</h3><div class="field"><label for="pollQuestion">Question</label><textarea id="pollQuestion" name="question" maxlength="500" required></textarea></div>
 ${Array.from({length:6},(s,i)=>`<div class="field"><label for="pollOption${i}">Option ${i+1}${i>1?" (optional)":""}</label><input id="pollOption${i}" name="option" maxlength="120" ${i<2?"required":""}></div>`).join("")}
 <button type="submit" class="btn primary">Publish poll</button></form>`}<h3>Community polls</h3>${e.polls.length?e.polls.map(s=>{const i=s.options.reduce((a,n)=>a+n.votes,0);return`<article class="card" data-poll-id="${l(s.id)}"><strong>${l(s.question)}</strong><p class="muted">@${l(s.author)} · ${s.closed_at?"Closed":"Open"} · ${i} votes</p>
 ${s.options.map(a=>`<div class="row wrap"><span>${l(a.label)} · ${a.votes} (${i?Math.round(a.votes*100/i):0}%)</span>${s.closed_at===null&&s.voted_option===null?`<button class="btn ghost" type="button" data-poll-action="vote" data-option="${a.id}">Vote</button>`:s.voted_option===a.id?'<span class="chip">Your vote</span>':""}</div>`).join("")}
 ${s.owned&&s.closed_at===null?'<button class="btn ghost" type="button" data-poll-action="close">Close poll</button>':""}
 <button class="btn ghost" type="button" data-poll-action="report">Report</button>
 <form class="pikk-poll-report" hidden><label>Reason<select name="category">${sa.map(a=>`<option value="${l(a)}">${l(a.replaceAll("_"," "))}</option>`).join("")}</select></label><button type="submit" class="btn ghost">Submit report</button></form>
 </article>`}).join(""):"<p>No polls are available yet.</p>"}`}function mE(){return L("PIKK Polls",`<section class="card"><p class="kicker">PIKK CONNECT · COMMUNITY VOTES</p><h2>Ask PIKK</h2><p>Post a question and vote on community polls. Server status determines availability.</p><div id="pikkPollPanel">${am({state:"loading"})}</div><a class="btn ghost" href="#/topics">Topic discussions</a></section>`)}function hE(e,t={}){const s=e.querySelector("#pikkPollPanel");if(!s)return;const i=t.base||Do(pE||{}),a=t.fetchImpl||globalThis.fetch,n=t.confirmAction||(b=>window.confirm(b)),o=$t();let r={state:"loading"},c=!1;const d=()=>s.isConnected&&de(o),u=()=>{d()&&(s.innerHTML=am(r))},m=b=>{if(d()){const y=document.createElement("p");y.setAttribute("role","status"),y.textContent=b,s.append(y)}};async function p(){const b=await uE(i,a);d()&&(r=b,u())}const f=Xi(()=>{s.isConnected&&!d()&&(s.innerHTML="<p>Account changed. Reopen Polls.</p>")}),v=new MutationObserver(()=>{s.isConnected||(f(),v.disconnect())});v.observe(s.ownerDocument.body,{childList:!0,subtree:!0}),s.addEventListener("click",async b=>{const y=b.target.closest("[data-poll-action]");if(!y||!d()||c)return;const k=y.dataset.pollAction,S=y.closest("[data-poll-id]"),E=S==null?void 0:S.dataset.pollId;if(k==="report"){S.querySelector(".pikk-poll-report").hidden=!S.querySelector(".pikk-poll-report").hidden;return}c=!0;try{if(k==="refresh"){await p();return}if(r.state!=="ok"||!r.polls.some(A=>A.id===E)||k==="vote"&&!n("Record this vote? It cannot be changed.")||k==="close"&&!n("Close this poll? It will accept no new votes.")||!d())return;const w=await Fc(i,k,{id:E,option_id:Number(y.dataset.option)},a);await p(),m(w.state==="ok"?"Confirmed by the server.":"Action not confirmed; verify refreshed status.")}finally{c=!1}}),s.addEventListener("submit",async b=>{const y=b.target;if(y.matches("#pikkPollCreate,.pikk-poll-report")&&(b.preventDefault(),!(!d()||c||r.state!=="ok"))){c=!0;try{const k=new FormData(y);if(y.id==="pikkPollCreate"){const S=sm(k.get("question"),k.getAll("option"));(await Fc(i,"create",S,a)).state==="ok"?(await p(),m("Poll published by server.")):m("Poll was not confirmed. Sign in and verify your account.")}else await(t.safety||nn).report({targetType:"post",targetId:y.closest("[data-poll-id]").dataset.pollId,category:k.get("category")}),d()&&(y.hidden=!0,m("Report submitted."))}catch(k){m((k==null?void 0:k.message)||"Request failed.")}finally{c=!1}}}),p()}const nm="pikk_forum_local_v1",ps=[["music","Music & Artists","♫"],["business","Business & Money","$"],["relationships","Relationships","♡"],["gaming","Gaming","♜"],["sports","Sports","★"],["entertainment","Entertainment","▶"],["lifestyle","Lifestyle","✦"],["general","General Discussion","#"]],zr=new Set(ps.map(e=>e[0])),ci=e=>String(e||"").trim();function di(){try{const e=JSON.parse(localStorage.getItem(nm)||"{}");return{posts:Array.isArray(e.posts)?e.posts.filter(t=>t&&zr.has(t.topic)).slice(-150):[],votes:e.votes&&typeof e.votes=="object"?e.votes:{},hidden:Array.isArray(e.hidden)?e.hidden:[]}}catch{return{posts:[],votes:{},hidden:[]}}}function ya(e){try{return localStorage.setItem(nm,JSON.stringify(e)),!0}catch{return g("Local storage unavailable"),!1}}function fE(e,t,s,i){var o;let a=e.posts.filter(r=>!e.hidden.includes(r.id)&&(s==="all"||r.topic===s));const n=r=>Object.entries(e.votes).reduce((c,d)=>c+(d[0].startsWith(r.id+":")&&Number(d[1])||0),0);if(a.sort((r,c)=>{var d,u;return i==="top"?n(c)-n(r):i==="discussed"?(((d=c.replies)==null?void 0:d.length)||0)-(((u=r.replies)==null?void 0:u.length)||0):c.when-r.when}),!a.length){const r=((o=ps.find(d=>d[0]===s))==null?void 0:o[1])||"this community";return'<div class="pikk-forum-empty" role="status">'+(s==="all"?"No discussions yet. Start the first conversation on this browser.":"No discussions in "+l(r)+" yet. Choose All discussions to browse other topics, or start a conversation here.")+"</div>"}return a.map(r=>{var m;const c=((m=ps.find(p=>p[0]===r.topic))==null?void 0:m[1])||"Community",d=Array.isArray(r.replies)?r.replies:[],u=Number(e.votes[r.id+":"+((t==null?void 0:t.id)||"guest")])||0;return'<article class="pikk-forum-post"><div class="pikk-forum-votes"><button data-fvote="1" data-id="'+l(r.id)+'" aria-label="Upvote '+l(r.title)+'" aria-pressed="'+(u===1)+'" '+(t?"":"disabled")+">▲</button><b>"+n(r)+'</b><button data-fvote="-1" data-id="'+l(r.id)+'" aria-label="Downvote '+l(r.title)+'" aria-pressed="'+(u===-1)+'" '+(t?"":"disabled")+'>▼</button></div><div class="pikk-forum-post-content"><p class="pikk-forum-meta">'+l(c)+" · u/"+l(r.author)+" · local preview</p><h3>"+l(r.title)+'</h3><p class="pikk-forum-text">'+l(r.body)+'</p><button class="pikk-forum-reply-button" data-fopen="'+l(r.id)+'" aria-expanded="false" aria-controls="pikk-forum-thread-'+l(r.id)+'">▤ '+d.length+" replies</button> "+(t&&t.id!==r.owner?'<button class="pikk-forum-reply-button" data-freport="'+l(r.id)+'">◇ Hide / report locally</button>':"")+'<div class="pikk-forum-thread" id="pikk-forum-thread-'+l(r.id)+'" data-thread="'+l(r.id)+'" hidden>'+d.map(p=>'<p class="pikk-forum-comment"><strong>'+l(p.author)+"</strong> "+l(p.body)+"</p>").join("")+(t?'<form data-freply="'+l(r.id)+'"><label for="pikk-forum-reply-'+l(r.id)+'">Reply</label><textarea id="pikk-forum-reply-'+l(r.id)+'" maxlength="1000" required rows="2" placeholder="Join the discussion"></textarea><button class="btn primary" type="submit">Reply · local</button></form>':'<a href="#/profile" class="btn ghost">Sign in to reply</a>')+"</div></div></article>"}).join("")}function gE(){const e=D().user,t=ps.map(s=>'<button data-ftopic="'+s[0]+'" type="button" aria-pressed="false"><span>'+s[2]+"</span>"+l(s[1])+"</button>").join("");return L("PIKK Communities",'<section class="pikk-forum-hero"><p class="kicker">PIKK CONNECT · TOPICS & DISCUSSIONS</p><h2>Find your people. <span>Start the conversation.</span></h2><p>Explore communities around what matters to you. Discuss, upvote, reply and discover new ideas.</p><a class="btn ghost" href="#/community">PIKK Lounge</a> <a class="btn ghost" href="#/posts">Social Posts</a></section><p class="pikk-forum-warning"><b>TEST MODE:</b> These conversations and votes are saved only in this browser. No public posting, account verification or server-side moderation is active.</p><div id="pikkForum" class="pikk-forum-layout"><aside class="pikk-forum-sidebar"><h3>Explore topics</h3><button class="on" data-ftopic="all" aria-pressed="true">✦ All discussions</button>'+t+'</aside><main class="pikk-forum-center"><nav class="pikk-forum-sort" aria-label="Sort posts"><button class="on" data-fsort="new" aria-pressed="true">✦ New</button><button data-fsort="top" aria-pressed="false">▲ Top</button><button data-fsort="discussed" aria-pressed="false">▤ Discussed</button></nav><div class="pikk-forum-topic-board"><h3>Discover communities</h3><div class="pikk-forum-topic-cards">'+ps.map(s=>'<button data-ftopic="'+s[0]+'" aria-pressed="false"><span>'+s[2]+"</span><strong>"+l(s[1])+"</strong></button>").join("")+'</div></div><section class="pikk-forum-compose"><h3>Start a discussion</h3>'+(e?'<form id="pikkForumForm"><label for="pikkForumTopic">Community</label><select id="pikkForumTopic">'+ps.map(s=>'<option value="'+s[0]+'">'+l(s[1])+"</option>").join("")+'</select><label for="pikkForumTitle">Title</label><input id="pikkForumTitle" required maxlength="110" placeholder="What is on your mind?" /><label for="pikkForumBody">Discussion</label><textarea id="pikkForumBody" required maxlength="4000" rows="3" placeholder="Ask a question or share a thought..."></textarea><button class="btn primary" type="submit">Publish locally · TEST MODE</button></form>':'<p class="muted">Sign in with a PIKK demo account to write discussions and vote.</p><a href="#/profile" class="btn primary">Sign in</a>')+'</section><section><h3 class="pikk-forum-feed-title">Community discussions</h3><p id="pikkForumFilterStatus" class="muted" role="status" aria-live="polite"></p><div id="pikkForumFeed"></div></section></main><aside class="pikk-forum-info"><h3>About PIKK Communities</h3><p>Topic-based discussion with an original PIKK look, separate from the live Lounge and social feed.</p><h3>Community safety</h3><p>Respect others. No harassment, hate, scams or personal information. Reports on this preview only hide posts on your device.</p><a href="#/guidelines">Community Guidelines</a></aside></div>',{lead:"Topic communities · discussions · voting · replies · local preview"})}function vE(e){const t=e.querySelector("#pikkForum");if(!t)return;let s="all",i="new";const a=()=>D().user,n=t.querySelector("#pikkForumFeed"),o=t.querySelector("#pikkForumFilterStatus"),r=()=>{var v;const u=di();n.innerHTML=fE(u,a(),s,i);const m=u.posts.filter(b=>!u.hidden.includes(b.id)&&(s==="all"||b.topic===s)).length,p=s==="all"?"All discussions":((v=ps.find(b=>b[0]===s))==null?void 0:v[1])||"Community",f={new:"Newest first",top:"Top voted",discussed:"Most discussed"}[i];o.textContent=`${p} · ${m} ${m===1?"discussion":"discussions"} · ${f}`},c=new URLSearchParams(location.hash.split("?")[1]||"").get("topic");zr.has(c)&&(s=c);function d(u,m,p){t.querySelectorAll(u).forEach(f=>{let v=f.dataset[m]===p;f.classList.toggle("on",v),f.setAttribute("aria-pressed",String(v))})}d("[data-ftopic]","ftopic",s),t.addEventListener("click",u=>{var y;const m=u.target.closest("[data-ftopic]");if(m){s=m.dataset.ftopic,d("[data-ftopic]","ftopic",s);const k=t.querySelector("#pikkForumTopic");k&&s!=="all"&&(k.value=s),r();return}const p=u.target.closest("[data-fsort]");if(p){i=p.dataset.fsort,d("[data-fsort]","fsort",i),r();return}const f=u.target.closest("[data-fopen]");if(f){const k=t.querySelector('[data-thread="'+f.dataset.fopen+'"]');k&&(k.hidden=!k.hidden,f.setAttribute("aria-expanded",String(!k.hidden)));return}const v=u.target.closest("[data-fvote]");if(v&&a()){const k=di(),S=v.dataset.id+":"+a().id,E=Number(v.dataset.fvote);if(k.votes[S]=k.votes[S]===E?0:E,ya(k)){const w=v.dataset.id,A=v.dataset.fvote;r(),(y=[...n.querySelectorAll("[data-fvote]")].find(M=>M.dataset.id===w&&M.dataset.fvote===A))==null||y.focus()}return}const b=u.target.closest("[data-freport]");if(b&&a()){if(!confirm("Hide this post on this browser? This will NOT submit a report to a server."))return;const k=di();k.hidden.push(b.dataset.freport),ya(k)&&r(),g("Hidden locally only — no server report submitted")}}),t.addEventListener("submit",u=>{var p,f,v,b;const m=u.target;if(!(!(m instanceof HTMLFormElement)||!a())){if(u.preventDefault(),m.id==="pikkForumForm"){const y=ci((p=m.querySelector("input"))==null?void 0:p.value),k=ci((f=m.querySelector("textarea"))==null?void 0:f.value),S=(v=m.querySelector("select"))==null?void 0:v.value;if(!y||!k||!zr.has(S))return;const E=di();E.posts.push({id:"local-"+Date.now()+"-"+Math.random().toString(36).slice(2,8),owner:a().id,author:ci(a().username).slice(0,30)||"Member",title:y,body:k,topic:S,when:Date.now(),replies:[]}),ya(E)&&(s=S,d("[data-ftopic]","ftopic",s),m.reset(),r(),g("Saved only on this browser · TEST MODE"))}else if(m.dataset.freply){const y=ci((b=m.querySelector("textarea"))==null?void 0:b.value);if(!y)return;const k=di(),S=k.posts.find(E=>E.id===m.dataset.freply);if(!S)return;if(S.replies||(S.replies=[]),S.replies.push({author:ci(a().username).slice(0,30)||"Member",body:y}),ya(k)){r();const E=t.querySelector('[data-thread="'+S.id+'"]'),w=t.querySelector('[data-fopen="'+S.id+'"]');E&&w&&(E.hidden=!1,w.setAttribute("aria-expanded","true"),w.focus()),g("Reply saved locally")}}}}),r()}function bE(){const e=fe.filter(s=>(s.category||"")==="Music Videos"&&s.embed);return(e.length?e:fe.filter(s=>s.embed)).slice(0,10).map((s,i)=>({id:`clip_${s.id}`,videoId:s.id,title:s.title,artist:s.artist||"DatBoiSkeet",embed:s.embed,youtube:s.youtube,blurb:i%3===0?"Clip cut · DEMO":i%3===1?"Highlight · DEMO":"Short · DEMO"}))}function yE(e,t){return`
    <article class="shorts-card" data-clip-id="${l(e.id)}" id="shorts-card-${t}">
      <div class="shorts-stage">
        <div class="shorts-embed hero-video">
          <iframe
            src="${l(St(e.embed))}"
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
            <a class="btn ghost" href="#/videos">Full Videos</a>${et(e.artist,"short",e.id)}
            <a class="btn ghost" href="#/live">Live channels</a>
          </div>
        </div>
      </div>
    </article>`}function Gc(){const e=bE(),s=`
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
      ${e.map(yE).join("")||'<p class="muted">No demo clips seeded.</p>'}
    </div>
    <p class="muted" style="margin:12px 0 0;font-size:12px;text-align:center">
      End of DEMO feed · ${e.length} clips · Scroll for more when real clip uploads ship
    </p>`;return L("Shorts / Clips",s,{lead:"Posts · short-form feed · Picture / Short / Video create on Posts · TEST MODE"})}function Vc(e){Ln(e),e.querySelectorAll(".shorts-card").forEach(t=>{t.addEventListener("focusin",()=>{t.classList.add("is-focus")})}),e.querySelector(".shorts-card")||g("No demo clips · add MVs in data.js")}const on=[{id:"ny",name:"NY",tag:"East coast",still:"/blockwars-preview/preview-ny-still.jpg",fighter:"Brooklyn Brawler",blurb:"Street-pressured power from the five boroughs. Heavy combos, tight corners — TEST MODE teaser only."},{id:"la",name:"LA",tag:"West coast",still:"/blockwars-preview/preview-la-still.jpg",fighter:"Sunset Striker",blurb:"Flashy footwork under neon skies. Style meets speed — Coming Soon, not a real match engine."},{id:"chi",name:"Chicago",tag:"Midwest",still:"/blockwars-preview/preview-chi-still.jpg",fighter:"Windy City Wall",blurb:"Defense-first grit from the lakefront. Hold the block — lobby demo only, no live fights yet."}];function kE(e){return on.map(t=>{const s=t.id===e?" is-active":"",i=t.id===e?"true":"false";return`<button type="button" class="bw-city-card${s}" data-city="${l(t.id)}" aria-pressed="${i}" aria-label="${l(t.name)} fighter"><img src="${l(t.still)}" alt="" width="120" height="160" loading="lazy" decoding="async" /><span class="bw-city-meta"><span class="bw-city-name">${l(t.name)}</span><span class="bw-city-tag">${l(t.tag)}</span></span></button>`}).join("")}function wE(e){return`<div class="bw-focus" id="bwFocus" data-city="${l(e.id)}"><div class="bw-focus-still"><img id="bwFocusImg" src="${l(e.still)}" alt="${l(e.fighter)}" width="110" height="140" /></div><div class="bw-focus-copy"><p class="bw-focus-city">${l(e.name)} · ${l(e.tag)}</p><h3 id="bwFocusName">${l(e.fighter)}</h3><p id="bwFocusBlurb">${l(e.blurb)}</p></div></div>`}function SE(){const e=on[0],t=`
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
        ${kE(e.id)}
      </div>

      ${wE(e)}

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
    </div>`;return L("Block Wars",t,{lead:"Coming Soon · lobby fighter select · preview video · not playable yet."})}function $E(e,t){const s=on.find(c=>c.id===t)||on[0];e.querySelectorAll(".bw-city-card").forEach(c=>{const d=c.getAttribute("data-city")===s.id;c.classList.toggle("is-active",d),c.setAttribute("aria-pressed",d?"true":"false")});const i=e.querySelector("#bwFocus"),a=e.querySelector("#bwFocusImg"),n=e.querySelector("#bwFocusName"),o=e.querySelector("#bwFocusBlurb"),r=e.querySelector(".bw-focus-city");i&&i.setAttribute("data-city",s.id),a&&(a.src=s.still,a.alt=s.fighter),n&&(n.textContent=s.fighter),o&&(o.textContent=s.blurb),r&&(r.textContent=`${s.name} · ${s.tag}`)}function EE(e){var a,n;(a=e.querySelector("#bwCityGrid"))==null||a.addEventListener("click",o=>{const r=o.target.closest(".bw-city-card");r&&(o.preventDefault(),$E(e,r.getAttribute("data-city")))}),(n=e.querySelector("#bwEnterArena"))==null||n.addEventListener("click",o=>{o.preventDefault(),g("Block Wars arena is Coming Soon — lobby demo only. No match engine yet.")});const t=e.querySelector("#bwCsVideo"),s=e.querySelector("#bwCsPlay");if(!t)return;const i=()=>{if(!s)return;const o=t.paused||t.ended;s.hidden=!o,s.setAttribute("aria-hidden",o?"false":"true")};s==null||s.addEventListener("click",o=>{o.preventDefault(),t.play().catch(()=>{})}),t.addEventListener("play",()=>{Fs(),i()}),t.addEventListener("pause",()=>{Et(),i()}),t.addEventListener("ended",()=>{Et(),i()}),t.addEventListener("pointerdown",()=>{t.paused||Fs()}),i()}function xE(){return L("PIKK Arcade",`
    <section class="pikk-arcade-intro card" aria-label="PIKK Arcade">
      <div class="pikk-arcade-heading">
        <div>
          <p class="kicker">Play · Compete · Hang out</p>
          <div class="pikk-arcade-brand"><img src="${l(Ri({artwork:"/brand/pikk-logo-official.png"}))}" alt="PIKK" loading="eager" decoding="async"/><span>ARCADE</span></div>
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
      ${ot.map((e,t)=>`
        <article class="pikk-arcade-card pikk-game-${l(e.theme)}">
          <div class="pikk-arcade-card-header"><span class="pikk-arcade-number">${t+1}</span><h3>${l(e.name)}</h3></div>
          <div class="pikk-arcade-art" aria-label="${l(e.name)} preview artwork">
            ${e.artwork?`<img src="${l(Ri(e))}" alt="${l(e.name)} concept artwork" loading="lazy" decoding="async"/>`:`<span class="pikk-arcade-symbol" aria-hidden="true">${e.icon}</span>`}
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
  `,{lead:"Fifteen upcoming games · mobile-first catalog · previews only"})}function CE(e){const t=ot.length,s=(Math.trunc(Number(e)||0)%t+t)%t,i=ot[s];return{index:s,total:t,title:i.name,description:i.description,players:i.players,image:Ri(i)}}function rm(e,t){const s=String(t||"").trim().toLowerCase();return!s||[e.name,e.description].join(" ").toLowerCase().includes(s)}function Hc(e){return ot.flatMap((t,s)=>rm(t,e)?[s]:[])}function AE(e){var y;const t=e.querySelector(".pikk-arcade-grid");if(!t)return;const s=e.querySelector("#pikkArcadeSearch");if(s){const k=[...((y=t.querySelectorAll)==null?void 0:y.call(t,".pikk-arcade-card"))||[]],S=e.querySelector("#pikkArcadeSearchClear"),E=e.querySelector("#pikkArcadeSearchStatus"),w=e.querySelector("#pikkArcadeNoMatches"),A=()=>{const M=s.value;let T=0;k.forEach(($,_)=>{const x=rm(ot[_],M);$.hidden=!x,x&&T++}),S&&(S.hidden=!M),w&&(w.hidden=T!==0),E&&(E.textContent=M.trim()?"Showing "+T+" of "+ot.length+" games":"Showing all "+ot.length+" games")};s.addEventListener("input",A),s.addEventListener("keydown",M=>{M.key!=="Escape"||!s.value||M.isComposing||(M.preventDefault(),s.value="",A())}),S==null||S.addEventListener("click",()=>{s.value="",A(),s.focus()}),A()}const i=e.querySelector("#pikkArcadeLightbox");if(!i||typeof i.showModal!="function")return;let a=0,n=null,o=Hc("");const r=i.querySelector("[data-arcade-prev]"),c=i.querySelector("[data-arcade-next]"),d=i.querySelector("[data-arcade-full-image]"),u=i.querySelector("[data-arcade-title]"),m=i.querySelector("[data-arcade-description]"),p=i.querySelector("[data-arcade-players]"),f=i.querySelector("[data-arcade-counter]"),v=k=>{const S=CE(k);a=S.index,d.src=S.image,d.alt=S.title+" concept artwork",u.textContent=S.title,m.textContent=S.description,p.textContent=S.players+(S.players==="1"?" Player · Preview only":" Players · Preview only"),f.textContent=String(o.indexOf(a)+1).padStart(2,"0")+" / "+String(o.length).padStart(2,"0")},b=k=>{const S=o.indexOf(a);if(S===-1||o.length<2)return;const E=(S+k+o.length)%o.length;v(o[E])};t.addEventListener("click",k=>{const S=k.target.closest("[data-game-preview]");if(!S)return;n=S;const E=Number(S.dataset.gamePreview);o=Hc(s==null?void 0:s.value),o.includes(E)||(o=[E]),r&&(r.disabled=o.length<2),c&&(c.disabled=o.length<2),v(E),i.showModal()}),i.addEventListener("click",k=>{k.target===i||k.target.closest("[data-arcade-close]")?i.close():k.target.closest("[data-arcade-prev]")?b(-1):k.target.closest("[data-arcade-next]")&&b(1)}),i.addEventListener("keydown",k=>{(k.key==="ArrowLeft"||k.key==="ArrowRight")&&(k.preventDefault(),b(k.key==="ArrowRight"?1:-1))}),i.addEventListener("close",()=>{n!=null&&n.isConnected&&n.focus()})}function TE(){return L("PIKK Dating & Connections",`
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
  `,{lead:"Dating · mutual matches · live connections"})}function IE(e){const t=new Set(["dating-discover","dating-experiences","dating-live","dating-safety"]),s=[...e.querySelectorAll("[data-dating-jump]")];function i(n,o=!1){if(!t.has(n))return;const r=e.querySelector("#"+n);if(r&&(s.forEach(c=>{const d=c.dataset.datingJump===n;c.classList.toggle("is-active",d),c.setAttribute("aria-pressed",String(d))}),o)){const c=window.matchMedia("(prefers-reduced-motion: reduce)").matches;r.scrollIntoView({behavior:c?"auto":"smooth",block:"start"}),r.focus({preventScroll:!0})}}s.forEach(n=>n.addEventListener("click",()=>i(n.dataset.datingJump,!0)));const a=Ae().elementId;t.has(a)&&window.setTimeout(()=>{e.querySelector("#"+a)&&i(a,!0)},80)}const zn=Object.freeze({roundSeconds:60,baseRounds:3,voteSeconds:10,rematchSeconds:5}),PE=Object.freeze({tiebreakerRounds:1,contestantsMayVote:!1,rematchRequiresAllContestants:!0}),ln=zn.roundSeconds,el=zn.voteSeconds,cn=zn.rematchSeconds,Ci=zn.baseRounds;let ME=0;const tl=()=>new Date().toISOString();function LE({inviterId:e,inviteeId:t,consentAccepted:s,blocked:i=!1}){if(s!==!0)return{error:"consent_required"};if(i)return{error:"blocked"};const a=tl();return{id:`test-rvi-${++ME}`,inviter_id:e,invitee_id:t,mode:"roast_1v1",status:"pending",inviter_consent_at:a,invitee_consent_at:null,created_at:a,testMode:!0}}function zc(e,{accept:t,consentAccepted:s}){return!e||e.status!=="pending"?{error:"not_found"}:t?s!==!0?{error:"consent_required"}:{...e,status:"accepted",invitee_consent_at:tl()}:{...e,status:"declined"}}function _E(e){return!!e&&e.status==="accepted"&&!!e.inviter_consent_at&&!!e.invitee_consent_at}function om(e,{eligibleViewerIds:t=[],rules:s=PE}={}){if(!_E(e))throw new Error("consent_required: both contestants must accept before a match starts");const i=[e.inviter_id,e.invitee_id],a={mode:"roast_1v1"};return{testMode:!0,inviteId:e.id,contestants:i,...a,rules:s,eligibleViewerIds:[...new Set(t)].filter(n=>s.contestantsMayVote||!i.includes(n)),phase:"round",round:1,seconds:ln,votes:[0,0],votersThisRound:[],scores:[0,0],roundWinners:[],gifts:[0,0],rematchAgreement:{},rematch:null,reports:[],winner:null,result:null,tieBreaker:!1,tiebreakersPlayed:0}}function DE(e,t,s){if(e.phase!=="vote"||![0,1].includes(t)||!e.eligibleViewerIds.includes(s)||e.votersThisRound.includes(s)||!e.rules.contestantsMayVote&&e.contestants.includes(s))return e;const i=[...e.votes];return i[t]+=1,{...e,votes:i,votersThisRound:[...e.votersThisRound,s]}}function OE(e){return{voted:e.votersThisRound.length,eligible:e.eligibleViewerIds.length}}function qE(e,t,s=1){if(!["round","vote"].includes(e.phase)||![0,1].includes(t)||!(s>0))return e;const i=[...e.gifts];return i[t]+=s,{...e,gifts:i}}function RE(e,t,s){var o;if(e.phase!=="rematch"||!e.contestants.includes(s)||s in e.rematchAgreement)return e;const i={...e.rematchAgreement,[s]:!!t};return t?(((o=e.rules)==null?void 0:o.rematchRequiresAllContestants)!==!1?e.contestants.every(r=>i[r]===!0):!0)?{...e,rematchAgreement:i,rematch:"agreed",phase:"finished",seconds:0}:{...e,rematchAgreement:i}:{...e,rematchAgreement:i,rematch:"declined",phase:"finished",seconds:0}}function KE(e,t){if(e.rematch!=="agreed"||(t==null?void 0:t.id)!==e.inviteId)throw new Error("rematch_not_agreed");return om(t,{eligibleViewerIds:e.eligibleViewerIds})}function NE(e,{reporterId:t,targetId:s,reason:i}){return!t||!i?e:{...e,reports:[...e.reports,{reporterId:t,targetId:s||null,reason:i,at:tl(),localOnly:!0}]}}function lm(e){if(!["round","vote","rematch"].includes(e.phase))return e;if(e.seconds>1)return{...e,seconds:e.seconds-1};if(e.phase==="round")return{...e,phase:"vote",seconds:el,votes:[0,0],votersThisRound:[]};if(e.phase==="vote"){const t=e.votes[0]===e.votes[1]?null:e.votes[0]>e.votes[1]?0:1,s=[...e.scores];t!==null&&(s[t]+=1);const i=[...e.roundWinners,t];if(e.round>=Ci&&s[0]!==s[1]){const n=s[0]>s[1]?0:1;return{...e,scores:s,roundWinners:i,winner:n,result:"winner",phase:"rematch",seconds:cn}}if(e.round>=Ci&&e.tiebreakersPlayed>=e.rules.tiebreakerRounds)return{...e,scores:s,roundWinners:i,winner:null,result:"tie",phase:"finished",seconds:0};const a=e.round>=Ci;return{...e,scores:s,roundWinners:i,phase:"round",round:e.round+1,seconds:ln,votes:[0,0],votersThisRound:[],tieBreaker:a,tiebreakersPlayed:e.tiebreakersPlayed+(a?1:0)}}return{...e,phase:"finished",seconds:0,rematch:e.rematch||"expired"}}const dn=["test-viewer-1","test-viewer-2","test-viewer-3"],xt={"1v1":{root:"roast-1v1",names:["Challenger (test)","Opponent (test)"]}},BE=(e,t,s)=>xt[e].names[t.contestants.indexOf(s)],ms={},Ge=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),jE=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`;function hs(e){e!=null&&e.timer&&clearInterval(e.timer),e&&(e.timer=null)}function Wc(e){const t=ms[e];hs(t),t.timer=setInterval(()=>{if(!document.getElementById(xt[e].root))return hs(t);t.match=lm(t.match),t.match.phase==="finished"&&hs(t),un(e)},1e3)}const Yc=e=>e.error?`<p class="muted" role="alert">${Ge(e.error)}</p>`:"";function FE(e){const t=xt["1v1"].names,s=e.invite;return s?s.status==="declined"?`<h3>Invite declined</h3><p>${Ge(t[1])} declined. No match was started.</p><button type="button" class="btn" data-roast="reset">Start over</button>`:`<h3>Step 2 · Opponent responds</h3><p>Pending TEST invite <code>${Ge(s.id)}</code> from ${Ge(t[0])} (challenger consent recorded).</p>
    <label><input type="checkbox" data-consent="opponent"> I (opponent) accept the Roast Arena rules and consent to being roasted.</label>
    <p><button type="button" class="btn primary" data-roast="accept">Accept</button> <button type="button" class="btn" data-roast="decline">Decline</button></p>${Yc(e)}`:`<h3>Step 1 · Challenger sends invite</h3>
      <label><input type="checkbox" data-consent="challenger"> I (challenger) accept the Roast Arena rules and consent to being roasted.</label>
      <p><button type="button" class="btn primary" data-roast="invite">Send TEST invite to ${Ge(t[1])}</button></p>${Yc(e)}`}function Jc(e,t,s){const i=xt[e].names;return`<div class="card roast-panel" data-roast-panel="${t}" style="flex:1;min-width:140px;text-align:center">
    <div style="aspect-ratio:3/4;margin-bottom:6px;display:flex;align-items:center;justify-content:center;border:2px dashed currentColor;border-radius:12px;opacity:.8">
      <div><strong>TEST MODE</strong><br><span class="muted">Placeholder tile · no camera connected</span></div></div>
    <h4>${Ge(i[t])}</h4>
    <p>Rounds won: <strong>${s.scores[t]}</strong></p>
    <p class="muted">Test gifts: ${s.gifts[t]} (not counted for winner)</p>
    ${["round","vote"].includes(s.phase)?`<button type="button" class="btn" data-roast-gift="${t}">Send TEST gift</button>`:""}
  </div>`}function UE(e,t){const s=t.match,i=xt[e].names,a=s.tieBreaker?"Tie Breaker":`Round ${s.round}`,n=s.phase==="round"?a:s.phase==="vote"?`${a} · Vote: who won?`:s.phase==="rematch"?"Result · Run It Back?":"Match finished",o=s.result==="winner"?`<p data-roast-result="winner"><strong>Winner (audience votes): ${Ge(i[s.winner])}</strong></p>`:s.result==="tie"?'<p data-roast-result="tie"><strong>Result: Tie</strong> (tiebreaker round was also tied)</p>':"",r=s.votersThisRound.includes(t.viewer);return`<p class="chip">TEST MODE · local only · no server, video or real payments</p>
    <div class="card"><strong>On-screen rules (automated, no host):</strong> ${Ci} rounds of ${ln}s, then a vote after each round (vote window ${el}s). One vote per viewer per round. Winner is decided by votes only; gifts are tallied separately. If tied after ${Ci} rounds, one tiebreaker round is played, then it ends as a tie. Contestants cannot vote. A rematch needs every contestant to agree (decision window ${cn}s, rematch rounds are also ${ln}s).</div>
    <h3 aria-live="polite">${n} · <span data-roast-clock>${jE(s.seconds)}</span></h3>
    <div class="row" style="display:flex;gap:12px">${Jc(e,0,s)}${Jc(e,1,s)}</div>
    <p>Round votes so far: ${s.votes[0]} – ${s.votes[1]} · Round winners: ${s.roundWinners.map(c=>c===null?"tie":i[c].split(" ")[0]).join(", ")||"—"}</p>
    <label>Acting as test viewer: <select data-roast-viewer>${dn.map(c=>`<option ${c===t.viewer?"selected":""}>${c}</option>`).join("")}</select></label>
    ${s.phase==="vote"?(({voted:c,eligible:d})=>`<p data-roast-turnout><strong>${c} of ${d} eligible viewers voted</strong> <span class="chip">TEST MODE · test viewer list</span></p>`)(OE(s)):""}
    ${s.phase==="vote"?r?'<p class="muted">This viewer already voted this round.</p>':`<p data-roast-vote-screen><strong data-roast-vote-round>${a}</strong> · Tap a name to vote who won:</p><p><button type="button" class="btn primary roast-tap" data-roast-vote="0" aria-label="Vote for ${Ge(i[0])}">${Ge(i[0])}</button> <button type="button" class="btn primary roast-tap" data-roast-vote="1" aria-label="Vote for ${Ge(i[1])}">${Ge(i[1])}</button></p>`:""}
    ${o}
    ${s.phase==="rematch"?`<p><strong>Rematch? Every contestant must agree within ${cn}s.</strong> Viewers do not vote on rematches.</p><ul data-roast-rematch-list>${s.contestants.map(c=>`<li>${Ge(BE(e,s,c))}: ${c in s.rematchAgreement?s.rematchAgreement[c]?"<strong>Yes</strong>":"No":`<button type="button" class="btn roast-tap" data-roast-rematch="yes" data-contestant="${c}">Rematch: Yes</button> <button type="button" class="btn roast-tap" data-roast-rematch="no" data-contestant="${c}">Rematch: No</button>`}</li>`).join("")}</ul>`:""}
    ${s.rematch==="agreed"?'<p data-roast-rematch-status="agreed">All contestants agreed. <button type="button" class="btn primary" data-roast="rematch">Start rematch</button></p>':s.rematch==="declined"?'<p data-roast-rematch-status="declined">Rematch declined by a contestant. Match over.</p>':s.rematch==="expired"?'<p data-roast-rematch-status="expired">Rematch window closed without agreement. Match over.</p>':""}
    <p><button type="button" class="btn" data-roast="report">Report (stub)</button> <button type="button" class="btn" data-roast="skip">Skip to next phase (test control)</button></p>
    ${s.reports.length?`<p class="muted" data-roast-reports>${s.reports.length} report(s) recorded locally only. Not sent to moderators.</p>`:""}`}function un(e){const t=document.getElementById(xt[e].root),s=ms[e];!t||!s||(t.innerHTML=s.match?UE(e,s):FE(s))}function GE(e,t){const s=t.target.closest("[data-roast],[data-roast-vote],[data-roast-gift],[data-roast-rematch]");if(!s)return;const i=ms[e],a=document.getElementById(xt[e].root),n=r=>{var c;return((c=a.querySelector(`[data-consent="${r}"]`))==null?void 0:c.checked)===!0};i.error="";const o=s.dataset.roast;if(o==="invite"){const r=LE({inviterId:"test-challenger",inviteeId:"test-opponent",consentAccepted:n("challenger")});r.error?i.error="You must accept the rules and consent before inviting.":i.invite=r}else if(o==="accept"){const r=zc(i.invite,{accept:!0,consentAccepted:n("opponent")});r.error?i.error="That member must accept the rules and consent first.":(i.invite=r,r.status==="accepted"&&(i.match=om(r,{eligibleViewerIds:dn}),Wc(e)))}else o==="decline"?i.invite=zc(i.invite,{accept:!1}):o==="reset"?(hs(i),ms[e]={viewer:dn[0]}):o==="rematch"?(i.match=KE(i.match,i.invite),Wc(e)):o==="report"?i.match=NE(i.match,{reporterId:i.viewer,reason:"test report"}):o==="skip"?(i.match=lm({...i.match,seconds:1}),i.match.phase==="finished"&&hs(i)):s.dataset.roastVote!==void 0?i.match=DE(i.match,Number(s.dataset.roastVote),i.viewer):s.dataset.roastGift!==void 0?i.match=qE(i.match,Number(s.dataset.roastGift),1):s.dataset.roastRematch!==void 0&&(i.match=RE(i.match,s.dataset.roastRematch==="yes",s.dataset.contestant),i.match.phase==="finished"&&hs(i));un(e)}function VE(){for(const e of Object.keys(xt)){hs(ms[e]);const t=document.getElementById(xt[e].root);t&&(ms[e]={viewer:dn[0]},t.addEventListener("click",s=>GE(e,s)),t.addEventListener("change",s=>{s.target.matches("[data-roast-viewer]")&&(ms[e].viewer=s.target.value,un(e))}),un(e))}}function HE(){return L("PIKK Roast Arena",`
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
        <li>Results display the round winner, cumulative score and a separate gifts leaderboard. The <strong>audience voting window is the only break</strong> (${el} seconds, owner-approved) between rounds. The next round starts immediately after voting closes. If the final match vote is tied, an automatic <strong>tiebreaker final round</strong> begins after voting closes. At the end of a decided match, each contestant has ${cn} seconds to choose <strong>Rematch: Yes</strong> or <strong>Rematch: No</strong>; a rematch proceeds only if both contestants agree. Viewers do not vote on rematches.</li>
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
  `,{lead:"Live comedy competitions · audience votes and gifts tracked separately"})}const bi={instagram:"Instagram",tiktok:"TikTok",facebook:"Facebook",youtube:"YouTube",x:"X",snapchat:"Snapchat",other:"Other"};function zE(e){return((e==null?void 0:e.path)||"")==="/refer"?"refer":"share"}function le(e){H(e==="refer"?"#/refer":"#/share")}function at(){const{user:e}=D();if(e)return e;const t=ji("DemoCreator");return g("Signed in as DemoCreator · local demo"),t||D().user}function WE(e){const t=Number(e)-Date.now();if(t<=0)return"24h window ended (demo)";const s=Math.floor(t/36e5),i=Math.floor(t%36e5/6e4);return`${s}h ${i}m left`}function YE(e){return`<div class="admin-type-tabs rewards-tabs" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:14px" role="tablist">
    <a class="admin-type-tab ${e==="share"?"on":""}" href="#/share" role="tab" aria-selected="${e==="share"}">Share &amp; Earn</a>
    <a class="admin-type-tab ${e==="refer"?"on":""}" href="#/refer" role="tab" aria-selected="${e==="refer"}">Refer &amp; Earn</a>
  </div>`}function JE(){const{user:e}=D(),t=ie(),s=t.platformsLinked||[],i=t.challenge,a=t.submissions||[],n=t.rewardsClaimed||[],o=Fd(),r=Ud(),c=Cf(),d=s.length>0?`<ul class="list-plain">${s.map(y=>`<li>
          <span><strong>${l(bi[y.platform]||y.platform)}</strong>
            ${y.handle?`<br/><span class="muted" style="font-size:12px">@${l(String(y.handle).replace(/^@+/,""))}</span>`:""}
            ${y.url?`<br/><span class="muted" style="font-size:11px">${l(y.url)}</span>`:""}
          </span>
          <button class="btn ghost" type="button" data-unlink="${l(y.id)}">Remove</button>
        </li>`).join("")}</ul>`:'<p class="muted" style="margin:0;font-size:13px">No platforms linked yet — optional. Never asked for social passwords.</p>',u=yl().filter(y=>!s.some(k=>k.platform===y)).map(y=>`<option value="${y}">${l(bi[y]||y)}</option>`).join("");let m="";if(!i)m=`<div class="card">
      <h3>24-hour social challenge</h3>
      <p class="muted" style="margin:0 0 10px;font-size:13px">Optional promo · separate from paid Clippers. Post official DBS ad + tracked link · keep live 24h · manual/demo verification (not guaranteed auto-check).</p>
      <button class="btn primary" id="shStart" >Start challenge · TEST MODE</button>
    </div>`;else{const y=i.status==="active",k=Date.now()>=Number(i.endsAt);m=`<div class="card">
      <div class="row wrap" style="gap:8px;margin-bottom:8px">
        <span class="chip">${y?k?"Window ended · demo":"Active":"Ended"}</span>
        <span class="chip">TEST MODE</span>
        <span class="chip">${l(WE(i.endsAt))}</span>
        ${i.simulatedElapsed?'<span class="chip">Simulated 24h elapsed</span>':""}
      </div>
      <h3>${l(i.adTitle)}</h3>
      <p style="margin:8px 0;font-size:14px;white-space:pre-wrap">${l(i.caption)}</p>
      <div class="field"><label>Tracked link</label>
        <input id="shTracked" readonly value="${l(i.trackedLink)}" />
      </div>
      <p class="chip" style="margin:8px 0">#ad · Paid partnership · incentivized promotion disclosure required</p>
      <div class="row wrap" style="gap:8px;margin-top:10px">
        <button class="btn" type="button" id="shCopyLink">Copy tracked link</button>
        <button class="btn" type="button" id="shCopyCaption">Copy caption</button>
        ${y?`<button class="btn ghost" type="button" id="shSim24">Simulate 24h elapsed</button>
               <button class="btn ghost" type="button" id="shEnd">End challenge</button>`:""}
      </div>
      <p class="muted" style="margin:10px 0 0;font-size:12px">Honest scope: stories/API may not prove continuous 24h visibility — admin/demo verify only.</p>
    </div>`}const p=yl().map(y=>`<option value="${y}">${l(bi[y]||y)}</option>`).join(""),f=a.length>0?`<ul class="list-plain">${a.map(y=>`<li style="align-items:flex-start">
          <span style="flex:1;min-width:0">
            <strong>${l(bi[y.platform]||y.platform)}</strong>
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

    ${i?`<div class="card">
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
  `}function QE(){const{user:e}=D(),t=Js(),s=Gd(),i=t.invitees||[],a=Vd(),n=Hd(),o=Of(),r=t.milestonesClaimed||[],c=Wt(),d=o.find(v=>a<v.n),u=d?`${a} / ${d.n} verified active → ${d.label}`:a>=100?"All milestones unlocked":`${a} verified active`,m=i.length>0?`<ul class="list-plain">${i.map(v=>{const b=(v.activeDays||[]).length;return`<li style="align-items:flex-start">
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
        <td style="padding:8px 4px">${b?'<span class="chip">Claimed</span>':y?`<button class="btn primary" type="button" data-claim-ref="${l(v.id)}">Claim</button>`:`<span class="muted" style="font-size:12px">${a}/${v.n}</span>`}</td>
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
        <span class="chip">Verified active: ${a}</span>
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
  `}function XE(e){return cm(e||{path:"/share"})}function ZE(e){return cm(e||{path:"/refer"})}function cm(e){const t=zE(e),s=`
    ${YE(t)}
    ${t==="refer"?QE():JE()}
  `;return L("DBS Rewards",s,{lead:t==="refer"?"Refer & Earn · verified active friends · TEST MODE (§33).":"Share & Earn · 24h social promo · TEST MODE (§32)."})}function ex(e){dm(e,"share")}function tx(e){dm(e,"refer")}function dm(e,t){var i,a,n,o,r,c,d,u,m,p,f,v,b;const s=t||(location.hash.includes("/refer")?"refer":"share");(i=e.querySelector("#rwSignIn"))==null||i.addEventListener("click",()=>{at(),le(s)}),(a=e.querySelector("#shLinkForm"))==null||a.addEventListener("submit",y=>{var A,M,T;y.preventDefault(),at();const k=(A=e.querySelector("#shPlat"))==null?void 0:A.value,S=((M=e.querySelector("#shHandle"))==null?void 0:M.value)||"",E=((T=e.querySelector("#shUrl"))==null?void 0:T.value)||"",w=Af({platform:k,handle:S,url:E});if(w.error==="signin")return g("Sign in required");if(w.error==="already_linked")return g("Already linked");if(w.error==="required")return g("Handle or URL required");if(w.error)return g("Could not link");g(`Linked ${bi[k]||k}`),le("share")}),e.querySelectorAll("[data-unlink]").forEach(y=>{y.addEventListener("click",()=>{Tf(y.getAttribute("data-unlink")),g("Platform removed"),le("share")})}),(n=e.querySelector("#shStart"))==null||n.addEventListener("click",()=>{at();const y=If();if(y.error==="signin")return g("Sign in required");if(y.error==="already_active")return g("Challenge already active");if(y.error)return g("Could not start");g("Challenge started · 24h window"),le("share")}),(o=e.querySelector("#shCopyLink"))==null||o.addEventListener("click",async()=>{var k;const y=((k=e.querySelector("#shTracked"))==null?void 0:k.value)||"";try{await navigator.clipboard.writeText(y),g("Tracked link copied")}catch{g("Copy manually")}}),(r=e.querySelector("#shCopyCaption"))==null||r.addEventListener("click",async()=>{var S;const k=((S=ie().challenge)==null?void 0:S.caption)||"";try{await navigator.clipboard.writeText(k),g("Caption copied")}catch{g("Copy manually")}}),(c=e.querySelector("#shSim24"))==null||c.addEventListener("click",()=>{if(Pf().error)return g("No active challenge");g("Simulated 24h elapsed"),le("share")}),(d=e.querySelector("#shEnd"))==null||d.addEventListener("click",()=>{Mf(),g("Challenge ended"),le("share")}),(u=e.querySelector("#shSubmitForm"))==null||u.addEventListener("submit",y=>{var w,A;y.preventDefault(),at();const k=(w=e.querySelector("#shSubPlat"))==null?void 0:w.value,S=((A=e.querySelector("#shSubUrl"))==null?void 0:A.value)||"",E=Lf({platform:k,postUrl:S});if(E.error==="required")return g("Post URL required");if(E.error==="duplicate")return g("Already submitted for this platform");if(E.error==="no_challenge")return g("Start a challenge first");if(E.error)return g("Submit failed");g("Submitted · pending demo verification"),le("share")}),e.querySelectorAll("[data-verify]").forEach(y=>{y.addEventListener("click",()=>{kl(y.getAttribute("data-verify"),"verified"),g("Verified · demo (manual)"),le("share")})}),e.querySelectorAll("[data-reject]").forEach(y=>{y.addEventListener("click",()=>{kl(y.getAttribute("data-reject"),"rejected"),g("Rejected"),le("share")})}),e.querySelectorAll("[data-claim-share]").forEach(y=>{y.addEventListener("click",()=>{at();const k=_f(y.getAttribute("data-claim-share"));if(k.error==="not_claimable")return g("Not claimable yet");if(k.error)return g("Claim failed");g(`Claimed · ${k.claim.label}`),le("share")})}),(m=e.querySelector("#shReset"))==null||m.addEventListener("click",()=>{Df(),g("Share demo reset"),le("share")}),(p=e.querySelector("#refCopy"))==null||p.addEventListener("click",async()=>{var k;at(),Js();const y=((k=e.querySelector("#refLink"))==null?void 0:k.value)||Gd();try{await navigator.clipboard.writeText(y),g("Referral link copied")}catch{g("Copy manually")}}),(f=e.querySelector("#refInviteForm"))==null||f.addEventListener("submit",y=>{var E;y.preventDefault(),at();const k=((E=e.querySelector("#refInviteName"))==null?void 0:E.value)||"",S=qf({username:k});if(S.error==="self_referral")return g("Self-referral blocked");if(S.error==="signin")return g("Sign in required");if(S.error)return g("Could not add invitee");g(`Invitee ${S.invitee.username} signed up`),le("refer")}),e.querySelectorAll("[data-welcome]").forEach(y=>{y.addEventListener("click",()=>{const k=Rf(y.getAttribute("data-welcome"));if(k.error==="fraud")return g("Flagged fraud");if(k.error)return g("Welcome claim failed");g(k.perk||"Welcome perk claimed"),le("refer")})}),e.querySelectorAll("[data-activeday]").forEach(y=>{y.addEventListener("click",()=>{const k=Kf(y.getAttribute("data-activeday"));if(k.error==="fraud")return g("Flagged fraud");if(k.error==="outside_window")return g("Outside first-7-day window");if(k.error==="window_full")return g("All 7 demo days already marked");if(k.error)return g("Could not mark day");const S=(k.invitee.activeDays||[]).length;g(S>=3?`${k.invitee.username} → verified active (${S} days)`:`Active day ${S}/3 for ${k.invitee.username}`),le("refer")})}),e.querySelectorAll("[data-fraud]").forEach(y=>{y.addEventListener("click",()=>{wl(y.getAttribute("data-fraud"),!0),g("Flagged as fraud · demo"),le("refer")})}),e.querySelectorAll("[data-unfraud]").forEach(y=>{y.addEventListener("click",()=>{wl(y.getAttribute("data-unfraud"),!1),g("Fraud flag cleared"),le("refer")})}),e.querySelectorAll("[data-claim-ref]").forEach(y=>{y.addEventListener("click",()=>{at();const k=Nf(y.getAttribute("data-claim-ref"));if(k.error==="not_claimable")return g("Not claimable yet");if(k.error)return g("Claim failed");g(`Milestone claimed · ${k.claim.label}`),le("refer")})}),(v=e.querySelector("#refSeed"))==null||v.addEventListener("click",()=>{at();const y=jf({force:!0});if(y.error==="signin")return g("Sign in required");g(`Loaded ${y.seeded||0} demo invitees`),le("refer")}),(b=e.querySelector("#refReset"))==null||b.addEventListener("click",()=>{at(),Bf(),g("Refer demo reset"),le("refer")})}function sx(e){return{badge:`Phase ${e} shell`}}function Qc(e){return`
    <article class="card pikk-video-tile">
      <div class="hero-video" style="margin:0 0 10px">
        <iframe src="${l(St(e.embed))}" title="${l(e.title)}" allowfullscreen loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
      </div>
      <span class="chip">${l(e.category||"Music Videos")}</span>
      <h3 style="margin:8px 0 4px">${l(e.title)}</h3>
      <p class="muted" style="margin:0 0 8px">${l(e.artist||"DatBoiSkeet")}</p>
      <div class="row wrap">
        <a class="btn" href="${l(e.youtube)}" target="_blank" rel="noopener">Open on YouTube</a>
        ${et(e.artist||"DatBoiSkeet","video",e.id)}
        <button class="btn ghost video-share" data-url="${l(e.youtube)}" data-title="${l(e.title)}">Share link</button>
      </div>
    </article>`}function ix(){var c;const e=["Music Videos","Mixes","Interviews"],t={};fe.forEach(d=>{const u=d.category||"Music Videos";(t[u]||(t[u]=[])).push(d)});const s=e.filter(d=>{var u;return(u=t[d])==null?void 0:u.length}).map(d=>{const u=t[d].map(Qc).join("");return`<section class="pikk-video-section" data-video-category="${l(d)}"><h3>${l(d)}</h3><div class="pikk-video-grid">${u}</div></section>`}).join(""),i=Object.keys(t).filter(d=>!e.includes(d)).map(d=>`<section class="pikk-video-section" data-video-category="${l(d)}"><h3>${l(d)}</h3><div class="pikk-video-grid">${t[d].map(Qc).join("")}</div></section>`).join(""),a=cs({publishedOnly:!0,types:["video"]}),n=a.map(d=>{const u=d.youtube||"",m=d.embed||"";if(m||u){const p=m||"";return`<article class="card catalog-admin-video" data-admin-video-category="${l(d.videoCategory||"Admin")}" data-id="${l(d.id)}">
          ${p?`<div class="hero-video" style="margin:0 0 10px"><iframe src="${l(St(p))}" title="${l(d.title)}" allowfullscreen loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe></div>`:""}
          <span class="chip">Admin</span>
          <h3 style="margin:8px 0 4px">${l(d.title)}</h3>
          <p class="muted">${l(d.artist)}</p>${et(d.artist,"video",d.id)}
          ${u?`<a class="btn" href="${l(u)}" target="_blank" rel="noopener">Open on YouTube</a>`:""}
        </article>`}return`<article class="card catalog-admin-video" data-admin-video-category="${l(d.videoCategory||"Admin")}" data-id="${l(d.id)}">
        <span class="chip">Admin · uploaded</span>
        <h3 style="margin:8px 0 4px">${l(d.title)}</h3>
        <p class="muted">${l(d.artist)}</p>${et(d.artist,"video",d.id)}
        ${d.coverRef?`<img data-idb-src="${l(d.coverRef.startsWith("idb:")?d.coverRef:"")}" src="${l(d.coverRef.startsWith("idb:")?"":d.coverRef)}" alt="" class="catalog-cover" style="width:100%;max-height:220px;object-fit:cover;border-radius:12px;margin:8px 0" />`:""}
        ${d.mediaRef?`<video class="catalog-video" data-idb-src="${l(d.mediaRef.startsWith("idb:")?d.mediaRef:"")}" src="${l(d.mediaRef.startsWith("idb:")?"":d.mediaRef)}" controls playsinline webkit-playsinline preload="metadata" style="width:100%;border-radius:12px;background:#000"></video>`:'<p class="muted">No media file</p>'}
      </article>`}).join(""),o={};bm.forEach(d=>{var u;(o[u=d.category]||(o[u]=[])).push(d)});const r=Object.entries(o).map(([d,u])=>`
      <div class="card pikk-video-coming-card" data-video-coming-category="${l(d)}">
        <h3>${l(d)}</h3>
        <p class="muted" style="margin:0 0 8px">No verified URLs in repo yet — titles from plan §9 only. No invented view counts.</p>
        <ul class="list-plain">${u.map(m=>`<li><span>${l(m.title)}</span><span class="chip">Coming Soon</span></li>`).join("")}</ul>
      </div>`).join("");return L("Videos & Interviews",`${Wv()}
    <section class="pikk-video-hero card">
      <div class="pikk-video-hero-copy">
        <p class="kicker">PIKK VIDEOS · OFFICIAL RELEASES</p>
        <h2>Watch. Discover. Repeat.</h2>
        <p class="muted">Verified DatBoiSkeet music videos, mixes and interviews. Original YouTube playback, with no invented view counts.</p>
        <a class="btn primary" href="#/explore">Explore creators</a>
      </div>
      ${(c=fe[0])!=null&&c.youtube?`<a class="pikk-video-hero-preview" href="${l(fe[0].youtube)}" target="_blank" rel="noopener" aria-label="Watch ${l(fe[0].title)}">
        <img src="https://i.ytimg.com/vi/${l(new URL(fe[0].youtube).searchParams.get("v")||"")}/hqdefault.jpg" alt="" loading="eager" decoding="async" />
        <span class="pikk-video-hero-label">▶ ${l(fe[0].title)}</span>
      </a>`:""}
    </section>
    ${Dn("videos")}
    <nav class="pikk-video-filters" aria-label="Video categories">
      <button type="button" class="on" data-videos-filter="All" aria-pressed="true">All</button>
      <button type="button" data-videos-filter="Music Videos" aria-pressed="false">Music Videos</button>
      <button type="button" data-videos-filter="Mixes" aria-pressed="false">Mixes</button>
      <button type="button" data-videos-filter="Interviews" aria-pressed="false">Interviews</button>
      ${Wr.map(d=>`<button type="button" data-videos-filter="${l(d)}" aria-pressed="false">${l(d)}</button>`).join("")}
      ${a.length?'<button type="button" data-videos-filter="Admin" aria-pressed="false">Admin</button>':""}
    </nav>
    <p class="card pikk-video-source-info pikk-video-filter-status muted" role="status" aria-live="polite" data-video-filter-status>Showing all video categories and upcoming titles. Additional categories will show authorized uploads when available.</p>
    <div class="card pikk-video-source-info"><p class="muted" style="margin:0">Official DatBoiSkeet music videos, mixes, and interviews — YouTube embeds from the original source. No rehosted files.</p>
      <div class="row wrap" style="margin-top:8px;gap:8px">
        <a class="btn" href="https://www.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA" target="_blank" rel="noopener">Official YouTube channel</a>
        <a class="btn ghost" href="https://www.youtube.com/@DatBoiSkeet1" target="_blank" rel="noopener">@DatBoiSkeet1</a>
        <a class="btn ghost" href="https://www.youtube.com/playlist?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t" target="_blank" rel="noopener">Music Videos playlist</a>
      </div>
    </div>
    ${s}${i}
    ${n?`<section class="pikk-video-section" data-video-category="Admin"><h3>From Admin</h3><div class="pikk-video-grid">${n}</div></section>`:""}
    <section class="pikk-video-section pikk-video-coming-list" aria-label="Upcoming videos">
      <h3>Upcoming on PIKK</h3>
      ${r}
    </section>`,{lead:"Official MVs · Mixes · Interviews · admin uploads."})}function ax(e){var o;On(e);const t=[...e.querySelectorAll("[data-videos-filter]")],s=[...e.querySelectorAll(".pikk-video-section[data-video-category]")],i=[...e.querySelectorAll("[data-video-coming-category]")],a=e.querySelector(".pikk-video-coming-list"),n=e.querySelector("[data-video-filter-status]");t.forEach(r=>r.addEventListener("click",()=>{const c=r.dataset.videosFilter||"All";t.forEach(u=>{const m=u===r;u.classList.toggle("on",m),u.setAttribute("aria-pressed",m?"true":"false")}),s.forEach(u=>{const m=[...u.querySelectorAll("[data-admin-video-category]")];m.forEach(f=>f.hidden=c!=="All"&&c!=="Admin"&&f.dataset.adminVideoCategory!==c);const p=c==="All"||u.dataset.videoCategory===c||m.some(f=>!f.hidden);u.hidden=!p}),i.forEach(u=>{u.hidden=c!=="All"&&u.dataset.videoComingCategory!==c});const d=i.some(u=>!u.hidden);if(a&&(a.hidden=!d),n){const u=s.some(m=>!m.hidden);n.textContent=c==="All"?"Showing all video categories and upcoming titles. Additional categories will show authorized uploads when available.":u?`Showing ${c}${d?" and upcoming titles":""}.`:d?`No published ${c} videos yet. Upcoming titles are listed below.`:`No published ${c} videos yet.`}})),(o=e.querySelector(".pikk-video-filters"))==null||o.addEventListener("keydown",r=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(r.key))return;const c=t.indexOf(r.target);if(c<0||!t.length)return;r.preventDefault();const d=r.key==="Home"?0:r.key==="End"?t.length-1:(c+(r.key==="ArrowRight"?1:-1)+t.length)%t.length;t[d].focus(),t[d].click()}),Ln(e),e.querySelectorAll("video.catalog-video").forEach(r=>{r.addEventListener("play",()=>Fs()),r.addEventListener("pause",()=>Et()),r.addEventListener("ended",()=>Et())}),e.querySelectorAll(".video-share").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.url||"";try{await navigator.clipboard.writeText(c),g("Link copied")}catch{g(c||"Copy failed")}})}),e.querySelectorAll("[data-idb-src]").forEach(async r=>{const c=(r.getAttribute("data-idb-src")||"").trim();if(c)try{const d=await qn(c);if(!d){r.tagName==="VIDEO"&&r.insertAdjacentHTML("afterend",'<p class="muted" style="font-size:12px">Media blob missing — re-upload from Admin.</p>');return}if((r.tagName==="IMG"||r.tagName==="VIDEO"||r.tagName==="AUDIO")&&(r.setAttribute("src",d),r.src=d,r.tagName==="VIDEO"||r.tagName==="AUDIO")){r.setAttribute("playsinline",""),r.setAttribute("webkit-playsinline",""),r.controls=!0;try{r.load()}catch{}}}catch(d){console.warn("idb media hydrate failed",c,d)}})}function nx(){const e=Hs(),t=e?`<p class="pikk-member-status" data-member-status data-server-membership="text" role="status">${l(Bu(In())||"")}</p>`:`<p class="pikk-member-status" data-member-status role="status">${l(Co(hu()))}</p>`,s=Jr.map(n=>`<li class="pikk-tier" data-tier="${l(n.id)}"><span><strong>${l(n.name)}</strong><br/><small class="muted">${l(n.blurb||"")}</small></span><strong>$${n.price}/mo</strong><button type="button" class="btn primary pikk-join" data-join="${l(n.id)}"${e?' disabled aria-disabled="true" title="Membership checkout is not available yet"':""}>${n.id==="inner"?"Join":"Subscribe"}</button></li>`).join(""),i=D().creatorSellApps||[],a=i.length?`<ul class="list-plain" style="margin-top:10px">${i.slice(0,8).map(n=>`<li><span>${l(n.name)} · ${l(n.contact)} · ${l(n.sells)}</span><span class="chip">${l(n.status||"pending")}</span></li>`).join("")}</ul>`:'<p class="muted" style="margin:8px 0 0;font-size:12px">No applications on this device yet.</p>';return L("Pricing",`<div class="card">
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
      ${a}
    </div>

    <div class="card" id="memberships"><h3>Memberships</h3>${t}<ul class="list-plain">${s}</ul>${e?'<p class="muted" style="font-size:12px" data-membership-checkout-note>Membership checkout is not available yet · nothing is charged and nothing is unlocked from this page.</p>':""}<div class="pikk-join-confirm" data-join-confirm hidden></div><p class="muted" style="font-size:12px">TEST MODE · no real charge. Billing starts when Stripe is live.</p></div>
     <div class="card"><h3>Music price ranges</h3>
       <ul class="list-plain">
         <li><span>Song</span><span>$0.99–$1.29</span></li>
         <li><span>EP</span><span>$4.99–$6.99</span></li>
         <li><span>Album</span><span>$9.99–$12.99</span></li>
       </ul>
       <p class="chip">TEST MODE · no charges</p>
     </div>`,{lead:"Sell music, videos, beats &amp; merch · rules &amp; fees · apply form · memberships &amp; gifts — admin-adjustable."})}function rx(e){var s;bx(e||document),typeof location<"u"&&(location.hash.includes("focus=sell")||location.hash.includes("creator-sell"))&&setTimeout(()=>{var i;return(i=document.getElementById("creator-sell"))==null?void 0:i.scrollIntoView({behavior:"smooth",block:"start"})},60),(s=e.querySelector("#csSubmit"))==null||s.addEventListener("click",()=>{var c,d,u,m,p,f;const i=(d=(c=e.querySelector("#csName"))==null?void 0:c.value)==null?void 0:d.trim(),a=(m=(u=e.querySelector("#csContact"))==null?void 0:u.value)==null?void 0:m.trim(),n=((p=e.querySelector("#csSells"))==null?void 0:p.value)||"both",o=!!((f=e.querySelector("#csAgree"))!=null&&f.checked);if(!i||!a)return g("Name and email/handle required");if(!o)return g("Agree to rules & fees to continue");const r=Lm({name:i,contact:a,sells:n,agreed:o});if(r!=null&&r.error)return g(r.error==="rules"?"Agree to rules & fees to continue":"Name and email/handle required");g("Application saved · TEST MODE"),H("#/pricing?focus=sell")})}function ox(){return L("Community Guidelines",`<div class="card">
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
    </div>`,{lead:"Rules for posts, chat, Live & Lounge — plan §13."})}const mr=[{id:"dbs-lounge",cat:"NETWORK",hash:"#dbs-lounge",name:"PIKK Lounge",blurb:"Main hub · official announcements & network news",chip:"Hub"},{id:"conversation",cat:"NETWORK",hash:"#the-conversation",name:"The Conversation",blurb:"Public music & fan discussion threads",chip:"Public"},{id:"listening",cat:"VOICE / LISTENING",hash:"#listening-rooms",name:"Listening Rooms",blurb:"Listening parties & reactions to new releases",chip:"Parties"},{id:"backstage",cat:"MEMBERS",hash:"#backstage-rooms",name:"Backstage Rooms",blurb:"Tier-restricted spaces for PIKK+ / Backstage / Inner Circle",chip:"Members"},{id:"live-rooms",cat:"NETWORK",hash:"#live-rooms",name:"Live Rooms",blurb:"Scheduled community events & discussions",chip:"Events"},{id:"spotlight",cat:"NETWORK",hash:"#the-spotlight",name:"The Spotlight",blurb:"Featured fan conversations & creator posts",chip:"Featured"}],Xc={"dbs-lounge":[{who:"PIKK · System",text:"Welcome to PIKK Lounge — DatBoiSkeet’s channel-style community hub.",tag:"DEMO"},{who:"TEST MODE",text:"Live chat isn’t connected yet. These rows are placeholders so the room pane feels real.",tag:"DEMO"}],conversation:[{who:"DEMO",text:"Drop takes on new releases here once Phase 2 chat ships.",tag:"DEMO"}],listening:[{who:"DEMO",text:"Listening parties will sync reactions here — preview only.",tag:"DEMO"}],backstage:[{who:"DEMO",text:"Member-tier rooms unlock with PIKK+ / Backstage / Inner Circle.",tag:"DEMO"}],"live-rooms":[{who:"DEMO",text:"Scheduled community events will list here — no live presence yet.",tag:"DEMO"}],spotlight:[{who:"DEMO",text:"Featured fan conversations land here in Phase 2.",tag:"DEMO"}]},lx=[{name:"DatBoiSkeet",role:"Owner"},{name:"SkeetMod",role:"Mod · DEMO"},{name:"FanDemo01",role:"DEMO"},{name:"ListenerX",role:"DEMO"}];function cx(e){const s=(Xc[e.id]||Xc["dbs-lounge"]).map(i=>`<div class="lounge-msg">
        <div class="lounge-msg-avatar" aria-hidden="true">${l(i.who.slice(0,1))}</div>
        <div class="lounge-msg-body">
          <div class="lounge-msg-meta"><strong>${l(i.who)}</strong> <span class="chip">${l(i.tag)}</span></div>
          <p>${l(i.text)}</p>
        </div>
      </div>`).join("");return`<div class="lounge-pane" data-pane="${l(e.id)}" ${e.id==="dbs-lounge"?"":"hidden"}>
    <header class="lounge-pane-head">
      <div>
        <h2><span class="lounge-hash">#</span> ${l(e.name)}</h2>
        <p class="muted">${l(e.blurb)}</p>
      </div>
      <span class="chip">${l(e.chip)}</span>
    </header>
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
  </div>`}function dx(){const e=[],t=new Set;mr.forEach(n=>{t.has(n.cat)||(t.add(n.cat),e.push(n.cat))});const s=e.map(n=>{const o=mr.filter(r=>r.cat===n).map(r=>`<button type="button" class="lounge-channel${r.id==="dbs-lounge"?" on":""}" data-channel="${l(r.id)}" aria-pressed="${r.id==="dbs-lounge"?"true":"false"}">
            <span class="lounge-hash">#</span>
            <span class="lounge-channel-label">${l(r.name)}</span>
            <span class="chip lounge-channel-chip">${l(r.chip)}</span>
          </button>`).join("");return`<div class="lounge-cat-block">
        <p class="lounge-cat-label">${l(n)}</p>
        ${o}
      </div>`}).join(""),i=mr.map(cx).join(""),a=lx.map(n=>`<li><span class="lounge-member-dot" aria-hidden="true"></span><span><strong>${l(n.name)}</strong><br/><span class="muted" style="font-size:11px">${l(n.role)}</span></span></li>`).join("");return L("PIKK Lounge",`<div class="card lounge-intro">
      <p class="kicker">Artist-owned network</p>
      <h2 style="margin:0 0 8px">Channel-style Lounge</h2>
      <p>PIKK Lounge is DatBoiSkeet’s premium community — Discord-type channel UX (sidebar + room panes) under silver/dark PIKK branding. Announcements, listening parties, and fan conversations in one place.</p>
      <p class="muted" style="margin:8px 0 0">Not affiliated with Discord. Channels below are the same rooms as before; live chat unlocks in Phase 2.</p>
      <a class="btn ghost" href="#/communities">Open PIKK Communities · local discussion preview</a>
    </div>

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
        ${i}
      </section>
      <aside class="lounge-members" aria-label="Demo members">
        <p class="lounge-cat-label">MEMBERS · DEMO</p>
        <ul class="lounge-member-list">${a}</ul>
        <p class="muted" style="font-size:11px;margin:8px 4px 0">Placeholder names — not live presence.</p>
      </aside>
    </div>`,{lead:"Discord-inspired channels · DatBoiSkeet branded.",...sx(2)})}function ux(e=document){const t=e.querySelector("#loungeDiscord")||e,s=[...t.querySelectorAll(".lounge-channel")],i=[...t.querySelectorAll(".lounge-pane")];s.length&&s.forEach(a=>{a.addEventListener("click",()=>{const n=a.dataset.channel;s.forEach(o=>{const r=o===a;o.classList.toggle("on",r),o.setAttribute("aria-pressed",r?"true":"false")}),i.forEach(o=>{o.dataset.pane===n?o.removeAttribute("hidden"):o.setAttribute("hidden","")})})})}const px=Object.freeze([{id:"creator",label:"Creator",note:"General creator tools and profile publishing."},{id:"artist",label:"Artist",note:"Music uploads and artist tools."},{id:"streamer",label:"Streamer",note:"Livestream creator tools."},{id:"producer",label:"Producer",note:"Beat/music creator tools."},{id:"publisher",label:"Publisher",note:"Publishing/rights workflow declaration."},{id:"seller",label:"Seller",note:"Marketplace/storefront tools."},{id:"advertiser",label:"Advertiser",note:"Business advertising tools."},{id:"clipper",label:"Clipper",note:"Clipper campaigns and submissions."}]);function mx(){const e=Ho(),t=px.map(s=>`<label class="card creator-role-choice" style="margin:0" data-role-card="${l(s.id)}"><span class="row" style="align-items:flex-start"><input type="checkbox" name="creatorRole" value="${l(s.id)}" /><span class="spacer"><strong>${l(s.label)}</strong><br/><small class="muted">${l(s.note)}</small></span><span class="chip creator-role-state" data-role-state="${l(s.id)}">not selected</span></span></label>`).join("");return L("Signup & Creator Apps",`<div class="card">
      <p class="kicker">Join PIKK</p>
      <h2 style="margin:0 0 8px">Your PIKK account</h2>
      <p>Everyone uses one PIKK account. Creator roles are declarations on that account—not separate accounts.</p>
      <p class="muted" style="margin:8px 0 12px">${e?"<strong>Backend account roles are connected.</strong> Sign in, then select the roles that describe how you plan to use PIKK.":"<strong>Account role service is not connected in this build.</strong> Role changes will not be saved until the production API endpoint is configured."}</p>
      <a class="btn primary" href="#/profile">Open Profile / Sign in</a>
      <a class="btn ghost" href="#/guidelines" style="margin-left:8px">Read Guidelines</a>
      ${id()}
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
    </div>`,{lead:e?"Real account role declarations + specialized creator applications":"Creator role manager waiting for production API configuration"})}function hx(e){if(!Ho())return;const t=e.querySelector("#creatorRoleForm"),s=e.querySelector("#creatorRoleStatus");if(!t)return;const i=a=>{s&&(s.textContent=a)};Vs.me().then(a=>{const n=(a.signup_roles||[]).map(r=>typeof r=="string"?{role:r,status:"declared"}:r),o=new Map(n.map(r=>[r.role,r.status||"declared"]));e.querySelectorAll('input[name="creatorRole"]').forEach(r=>{r.checked=o.has(r.value);const c=e.querySelector(`[data-role-state="${CSS.escape(r.value)}"]`);c&&(c.textContent=o.get(r.value)||"not selected")}),i("Current account roles and review statuses loaded.")}).catch(a=>{i((a==null?void 0:a.status)===401?"Sign in from Profile to manage creator roles.":(a==null?void 0:a.message)||"Could not load account roles.")}),t.addEventListener("submit",async a=>{a.preventDefault();const n=[...e.querySelectorAll('input[name="creatorRole"]:checked')].map(r=>r.value),o=t.querySelector('button[type="submit"]');o&&(o.disabled=!0),i("Saving account roles…");try{const c=((await Vs.updateSignupRoles(n)).signup_roles||[]).filter(d=>d!=="member");e.querySelectorAll('input[name="creatorRole"]').forEach(d=>{const u=e.querySelector(`[data-role-state="${CSS.escape(d.value)}"]`);u&&(u.textContent=c.includes(d.value)?"declared":"not selected")}),i(c.length?"Saved role declarations: "+c.join(", ")+". Review status may be updated separately where required.":"Saved as Member only."),g("Account roles saved")}catch(r){i((r==null?void 0:r.status)===401?"Sign in to save account roles.":(r==null?void 0:r.message)||"Could not save account roles.")}finally{o&&(o.disabled=!1)}})}function fx(){const t=[{label:"Home, directory and navigation",status:"PUBLISHED UI",note:"Live published release verified; seven ordered tabs and grouped ecosystem."},{label:"Registration, profiles, roles and recovery",status:"BACKEND PARTIAL",note:"Authentication and recovery routes deployed; email delivery and production two-account acceptance remain required."},{label:"Messaging and social posts",status:"DEPLOYED FOUNDATION",note:"Signed-in messaging fix, topic posts, comments, likes and bookmarks tested; live two-account persistence still to verify."},{label:"PIKK Talk and community topics",status:"PUBLISHED",note:"141 server topic catalog entries verified; source-verified newsroom and standalone services not implemented."},{label:"Vault storage and backups",status:"ACTIVATION HOLD",note:"Private media and backup code deployed; primary/backup bindings and signing credentials missing."},{label:"PIKK Sentinel and security patrol",status:"VERIFIED FOUNDATION",note:"Internal firewall deployed; first five-minute production patrol record verified Dec 5. Read-only monitoring; external WAF audit and alert delivery remain required."},{label:"Master Mind and agent security",status:"SCHEMA VERIFIED",note:"Production migration 0020 installed with 11 disabled identities and audit triggers. Credentials, autonomous execution and owner stop controls remain gated."},{label:"Signup security disclosure",status:"PUBLISHED DRAFT",note:"Visible on account creation and creator signup. Final Terms and Privacy Policy remain subject to legal review."},{label:"PIKK Shield and music/beat rights",status:"ACTIVATION HOLD",note:"Creator notice and secure intake foundation deployed. Storage, schema, legal review, fingerprinting and external claims remain required."},{label:"Persistent community polls",status:"ACTIVATION HOLD",note:"Single-vote backend tested and deployed disabled. Production schema and activation approval required."},{label:"Payments, subscriptions and payouts",status:"DISABLED",note:"No real charges; payment provider, membership schema, verified catalog and settlement acceptance required."},{label:"Livestreams, Broadcast and random video chat",status:"TEST MODE",note:"No real media relay, platform connections or 1-to-1 matching verified."},{label:"Arcade, gifts, contests and rewards",status:"TEST MODE",note:"Interfaces and simulations are not full production multiplayer or monetization."},{label:"Full ecosystem integrations",status:"PARTIAL",note:"Community hubs available; courses, booking, professional portfolios, job applications, ticketing, verified news, local marketplaces and other standalone services still require implementation."},{label:"Domain and mobile release",status:"PENDING",note:"No domain purchase, DNS, mobile builds or app store launch verified."}].map(s=>`<li><span><strong>${l(s.label)}</strong><br/><span class="muted" style="font-size:12px">${l(s.note)}</span></span><span class="chip">${l(s.status)}</span></li>`).join("");return L("Launch Readiness",`<div class="card"><p class="kicker">Before public launch</p><h2 style="margin:0 0 8px">Checklist · plan §31</h2><p class="muted">Release checkpoint · Dec 5, 2026. Published code or an interface is not a completed production service. No overall completion percentage is asserted without an end-to-end acceptance ledger.</p><ul class="list-plain">${t}</ul><a class="btn primary" href="#/mastermind">Owner-only live readiness · Master Mind</a></div>
  <div class="card"><h3>Acceptance gate</h3><p>Before inviting beta testers, verify sign-up, email, two-account messaging, uploads, recovery, moderation, agent isolation and provider operations. Keep billing and payouts disabled until separately approved and tested.</p><a class="btn ghost" href="#/phases">Development phases</a></div>`,{lead:"Release checkpoint · no unverified 100% claims."})}function gx(){const t=[{n:1,title:"Foundation & security",status:"PARTIAL",summary:"Live account and social foundation, with security and provider activation gates.",items:[["Home and organized navigation","PUBLISHED UI","#/home"],["Authentication and account recovery","BACKEND PARTIAL","#/profile"],["Direct messaging and topic posts","DEPLOYED FOUNDATION","#/messages"],["Vault media and backups","ACTIVATION HOLD","#/music?view=vault"],["Master Mind owner monitoring","PUBLISHED UI","#/mastermind"],["PIKK Sentinel and scheduled security patrol","VERIFIED FOUNDATION","#/mastermind"],["Agent isolation and emergency-stop schema","SCHEMA VERIFIED","#/mastermind"],["Signup security disclosure","PUBLISHED DRAFT","#/profile"],["Secure rights intake and music copyright","ACTIVATION HOLD","#/shield"]]},{n:2,title:"Growth, creators & communities",status:"PARTIAL",summary:"Real topic discussions and creator-facing previews; dedicated services remain incomplete.",items:[["PIKK Talk and 141 discussion topics","PUBLISHED","#/talk"],["Girl Talk and Men’s Room","PROTECTED DIRECTORY","#/connect"],["Money Watch and financial education discussion","DISCUSSION HUB","#/money-watch"],["Events, reviews, talent, job leads","DISCUSSION HUB","#/directory"],["Persistent polls","ACTIVATION HOLD","#/directory"],["Creator earnings, loyalty, gifts and referrals","TEST MODE","#/earnings"],["Creator Studio, mentorship, booking and independent courses","PLANNED","#/directory"]]},{n:3,title:"Live, marketplace & launch",status:"PARTIAL",summary:"Live media, payments and launch infrastructure must pass real acceptance tests.",items:[["Live streaming and multistreaming","TEST MODE","#/restream"],["Random video chat and private voice rooms","TEST MODE","#/connect"],["Arcade and competitions","TEST MODE","#/games"],["Marketplace and creator commerce","TEST MODE","#/shop"],["Payment processing and payouts","DISABLED","#/payments"],["Copyright enforcement and DMCA readiness","PENDING","#/shield"],["Domain, mobile launch and beta","PENDING","#/launch"]]}].map(s=>`<div class="card"><div class="row wrap"><span class="chip">Phase ${s.n}</span><span class="chip chip-partial">${l(s.status)}</span></div><h2>${l(s.title)}</h2><p class="muted">${l(s.summary)}</p><ul class="list-plain">${s.items.map(([i,a,n])=>`<li><span><a href="${l(n)}"><strong>${l(i)}</strong></a></span><span class="chip">${l(a)}</span></li>`).join("")}</ul></div>`).join("");return L("Development Phases",`<div class="card"><p class="kicker">Plan §12 · updated Dec 5, 2026</p><h2>Roadmap · what shipped vs remaining</h2><p>Published means the specific interface or backend release passed its checks; it does not imply a full production service. No phase is marked complete until its live acceptance tests pass.</p><a class="btn ghost" href="#/launch">Launch Readiness</a></div>${t}`,{lead:"Honest release milestones; production services still require verification."})}function vx(e){return L("Not found",`<div class="card"><p>No page for <code>${l(e)}</code>.</p><a class="btn" href="#/home">Home</a></div>`)}function bx(e){if(Hs()){Fu(e,In()),Ga();return}const t=e.querySelector("[data-join-confirm]");t&&e.querySelectorAll("[data-join]").forEach(s=>s.addEventListener("click",()=>{const i=Jr.find(a=>a.id===s.dataset.join);i&&(t.hidden=!1,t.innerHTML=`<div role="dialog" aria-modal="false" aria-labelledby="joinH" class="pikk-join-dialog"><h4 id="joinH">Join ${l(i.name)} · $${i.price}/mo</h4><p>TEST MODE: no card is charged. Your choice is saved on this device; billing starts when Stripe is live.</p><button type="button" class="btn primary" data-join-ok="${l(i.id)}">Confirm ${l(i.name)}</button> <button type="button" class="btn ghost" data-join-cancel>Cancel</button></div>`,t.querySelector("[data-join-ok]").addEventListener("click",()=>{const a=Ug(i);e.querySelector("[data-member-status]").textContent=Co(a),t.hidden=!0,t.innerHTML=""}),t.querySelector("[data-join-cancel]").addEventListener("click",()=>{t.hidden=!0,t.innerHTML=""}))}))}function yx(){return L("Create on PIKK",`<div class="pikk-create-page">${um()}
    <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · uploads depend on available prototype tools</p></div>`)}const kx={"/home":{render:Cb,bind:Ab},"/create":{render:yx},"/promote":{render:yy,bind:ky},"/donate":{render:wy,bind:Sy},"/payments":{render:Ey,bind:xy},"/story":{render:Oy,bind:Ky},"/crew":{render:_y,bind:qy},"/favorites":{render:Dy,bind:Ry},"/updates":{render:Pb,bind:Mb},"/posts":{render:fy,bind:gy},"/music":{render:Ql,bind:Xl},"/ai-artists":{render:ck,bind:dk},"/shield":{render:$k,bind:Ek},"/creator-rights":{render:Ck,bind:Ak},"/support":{render:Rk,bind:Kk},"/verify-age":{render:Bk,bind:jk},"/biometric-policy":{render:Vk,bind:Hk},"/support-staff":{render:Wk,bind:Yk},"/creator-review":{render:Xk,bind:Zk},"/vault":{render:Ql,bind:Xl},"/merch":{render:ew,bind:tw},"/profile":{render:iw,bind:aw},"/user":{render:gw,bind:bw},"/verify-email":{render:yw,bind:kw},"/forgot-password":{render:ww,bind:Sw},"/reset-password":{render:Ew,bind:xw},"/clippers":{render:Aw,bind:Tw},"/videos":{render:ix,bind:ax},"/live":{render:MS,bind:qS},"/viral-live":{render:BS,bind:jS},"/explore":{render:A0,bind:T0},"/marketplace":{render:GS,bind:VS},"/earnings":{render:d0,bind:u0},"/missions":{render:f0,bind:g0},"/pricing":{render:nx,bind:rx},"/admin":{render:Hb,bind:zb},"/mastermind":{render:oy,bind:ly},"/guidelines":{render:ox},"/settings":{render:Cr,bind:Ar},"/contest":{render:Cl,bind:Tr},"/contest/twerk":{render:Cl,bind:Tr},"/community":{render:dx,bind:ux},"/communities":{render:gE,bind:vE},"/polls":{render:mE,bind:hE},"/signup":{render:mx,bind:hx},"/terms":{render:fm,bind:vm},"/privacy":{render:gm},"/messages":{render:t0,bind:i0},"/shop":{render:y$,bind:k$},"/profile-shop":{render:p$,bind:m$},"/giftbattles":{render:_c,bind:Dc},"/battles":{render:_c,bind:Dc},"/notifications":{render:a0,bind:n0},"/fanclubs":{render:e$,bind:t$},"/wallet":{render:o0,bind:l0},"/loyalty":{render:s$,bind:i$},"/multiguest":{render:J0,bind:Q0},"/openmic":{render:n$,bind:r$},"/launch":{render:fx},"/phases":{render:gx},"/share":{render:XE,bind:ex},"/refer":{render:ZE,bind:tx},"/spotlight":{render:M$,bind:L$},"/restream":{render:()=>(queueMicrotask(()=>{location.hash="/connect#connect-multistream"}),Ur()),bind:Gr},"/shorts":{render:Gc,bind:Vc},"/clips":{render:Gc,bind:Vc},"/connect":{render:Ur,bind:Gr},"/directory":{render:W$},"/money-watch":{render:nE},"/party-line":{render:J$,bind:Q$},"/camera-studio":{render:Z$,bind:tE},"/ai-hub":{render:iE},"/mens-room":{render:H$,bind:z$},"/girl-talk":{render:U$,bind:G$},"/interests":{render:B$,bind:j$},"/topics":{render:em,bind:jc},"/talk":{render:dE,bind:jc},"/blockwars":{render:SE,bind:EE},"/games":{render:xE,bind:AE},"/dating":{render:TE,bind:IE},"/roast-arena":{render:HE,bind:VE}};function sl(){var t,s,i;const e=document.getElementById("tabbar");if(D().user)try{ao()}catch{}e.innerHTML=pn.map(a=>{const o="/"+a.href.replace(/^#/,"").replace(/^\//,"").split(/[?#]/)[0],r=l(a.label);return`<a${a.primary?' class="tab-primary"':""} href="${a.href}" data-path="${o}" aria-label="${r}"${a.href==="#/create"?' aria-haspopup="dialog" aria-controls="pikkCreateMenu" aria-expanded="false"':a.href==="#/music"?' aria-haspopup="dialog" aria-controls="pikkMusicMenu" aria-expanded="false"':Ir[o.slice(1)]?` aria-haspopup="dialog" aria-controls="pikk${r}Menu" aria-expanded="false"`:""}><span class="tab-ico">${a.href==="#/create"?`<img class="pikk-create-logo-icon" src="${wt("/brand/pikk-logo-badge.png")}" alt="" width="40" height="29" decoding="async" />`:Rs[a.icon]||""}</span><span>${r}</span></a>`}).join("");for(const a of Object.keys(Ir))(t=e.querySelector(`a[href="#/${a}"]`))==null||t.addEventListener("click",n=>{n.preventDefault(),iv(a,n.currentTarget)});(s=e.querySelector('a[href="#/music"]'))==null||s.addEventListener("click",a=>{a.preventDefault(),is(),rv(a.currentTarget)}),(i=e.querySelector('a[href="#/create"]'))==null||i.addEventListener("click",a=>{var o;fi(),is(),a.preventDefault();const n=wx();n.hidden=!n.hidden,a.currentTarget.setAttribute("aria-expanded",String(!n.hidden)),n.hidden||(o=n.querySelector("[data-create-close]"))==null||o.focus()}),e.style.gridTemplateColumns="",e.classList.remove("tabbar-scroll"),e.classList.add("tabbar-reshaped","tabbar-fit7")}function um(){return To.map(e=>{const t=e.items.map(s=>{const i=`<span class="pikk-menu-icon" aria-hidden="true">${Rs[s.icon]||Rs.explore}</span><strong class="pikk-menu-title">${l(s.title)}</strong><small>${l(s.detail)}</small>`;return s.href?`<a href="${l(s.href)}" class="pikk-create-tile">${i}</a>`:`<div class="pikk-create-tile pikk-create-tile-planned" aria-disabled="true">${i}</div>`}).join("");return`<section class="pikk-create-menu-group" aria-label="${l(e.title)}"><h3>${l(e.title)}</h3><div class="pikk-create-options pikk-create-grid">${t}</div></section>`}).join("")}const pm=()=>{const e=(location.hash.replace(/^#/,"")||"/home").split(/[?#]/)[0];document.querySelectorAll(".pikk-explore-rail a").forEach(t=>{t.getAttribute("href").slice(1)===e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")})};window.addEventListener("hashchange",pm);pm();function wx(){let e=document.getElementById("pikkCreateMenu");if(e)return e;e=document.createElement("div"),e.id="pikkCreateMenu",e.className="pikk-create-overlay",e.hidden=!0,e.innerHTML=`<div class="pikk-create-sheet" role="dialog" aria-modal="true" aria-label="Create on PIKK">
    <div class="pikk-create-head"><strong>Create on PIKK</strong><button type="button" class="btn ghost" data-create-close aria-label="Close create menu">✕</button></div>
    ${um()}
    <button type="button" class="pikk-menu-cancel" data-create-close>Cancel</button>
    <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · uploads depend on available prototype tools</p>
  </div>`,document.body.appendChild(e);const t=(s=!1)=>{e.hidden=!0;const i=document.querySelector('#tabbar a[href="#/create"]');i==null||i.setAttribute("aria-expanded","false"),s&&(i==null||i.focus())};return window.addEventListener("hashchange",()=>t()),e.addEventListener("click",s=>{s.target===e||s.target.closest("[data-create-close]")?t(!0):s.target.closest(".pikk-create-options a")&&t()}),document.addEventListener("keydown",s=>{if(!e.hidden&&(s.key==="Escape"&&(s.preventDefault(),t(!0)),s.key==="Tab")){const i=[...e.querySelectorAll("a[href], button:not([disabled])")],a=i[0],n=i[i.length-1];if(!a){s.preventDefault();return}e.contains(document.activeElement)?s.shiftKey&&document.activeElement===a?(s.preventDefault(),n.focus()):!s.shiftKey&&document.activeElement===n&&(s.preventDefault(),a.focus()):(s.preventDefault(),(s.shiftKey?n:a).focus())}}),e}function Sx(){const e=document.getElementById("tabbar");if(!e)return;sl();const t=Ae();Ku(e,t.path);try{mm()}catch{}}function $x(){const e=document.getElementById("sideNav"),t=Ae(),s="#"+(t.raw||t.path),i="#"+t.path,a=fv().map(n=>{if(n.href)return`<a class="drawer-direct${n.href===i||n.href===s?" on":""}" href="${n.href}">${l(n.label)}</a>`;const o=n.links||[],r=o.some(p=>p.href===i||p.href===s),c=r?" open":"",d=r?" has-active":"";let u="";const m=o.map(p=>{const f=p.group&&p.group!==u?`<h3 class="drawer-subheading">${l(p.group)}</h3>`:"";if(u=p.group||"",!p.href)return f+`<span class="drawer-link drawer-soon" aria-disabled="true">${l(p.label)} <small>· ${l(/planned/i.test(p.detail||"")?"Planned":"Coming Soon")}</small></span>`;const v=p.href===i||p.href===s?" on":"";return f+`<a class="drawer-link${v}" href="${p.href}">${l(p.label)}</a>`}).join("");return`<div class="drawer-group${c}${d}" data-group="${l(n.id)}"><button type="button" class="drawer-cat" aria-expanded="${r?"true":"false"}"><span>${l(n.label)}</span><span class="drawer-caret" aria-hidden="true"></span></button><div class="drawer-children" role="group">${m}</div></div>`}).join("");e.innerHTML=`<h2 class="drawer-brand"><img src="${wt("/brand/pikk-logo-official.png")}" alt="" width="140" height="33" decoding="async" /><span>PIKK Network</span></h2>${a}`}function yi(e,t=!1){Kv({drawer:document.getElementById("sideNav"),scrim:document.getElementById("scrim"),trigger:document.getElementById("menuBtn")},e,t)}function Ex(e){const t=e.path;sl(),Ku(document.getElementById("tabbar"),t),document.querySelectorAll("#sideNav a").forEach(n=>{const o=n.getAttribute("href")||"";n.classList.toggle("on",o==="#"+t||o==="#"+e.raw)});const s="#"+t,i="#"+e.raw;document.querySelectorAll("#sideNav .drawer-group").forEach(n=>{const o=[...n.querySelectorAll("a")].some(c=>c.getAttribute("href")===s||c.getAttribute("href")===i);n.classList.toggle("open",o),n.classList.toggle("has-active",o);const r=n.querySelector(".drawer-cat");r&&r.setAttribute("aria-expanded",o?"true":"false")});const a=document.getElementById("headerMsg");if(a&&(a.hidden=!1),D().user&&!_n())try{ao()}catch{}mm()}function hr(e){const t=document.getElementById("headerMsgBadge"),s=document.getElementById("headerMsg");if(!(!t||!s))if(e>0){const i=e>99?"99+":String(e);t.textContent=i,t.hidden=!1,s.setAttribute("aria-label",`Messages, ${e} unread`)}else t.textContent="",t.hidden=!0,s.setAttribute("aria-label","Messages")}function mm(){var t;if(_n()&&((t=D().user)==null?void 0:t.authSource)==="backend"){Nt.unreadCount().then(s=>hr(Number((s==null?void 0:s.unread)||0))).catch(()=>hr(0));return}let e=0;try{e=Kt()}catch{e=0}hr(e)}function xx(e){var a;yi(!1);const t=document.getElementById("app"),s=kx[e.path],i=s?s.render(e):vx(e.path);t.innerHTML=i,Ru(t),(a=s==null?void 0:s.bind)==null||a.call(s,t),Au(t),Ex(e),Rv(e,t,document.getElementById("pikkRouteAnnouncer")),Av(e.path),window.scrollTo(0,0),(e.path==="/music"||e.path==="/vault")&&(location.hash.includes("vault")||e.path==="/vault")&&setTimeout(()=>{var n;return(n=document.getElementById("vault"))==null?void 0:n.scrollIntoView({behavior:"smooth"})},50),e.path==="/pricing"&&(location.hash.includes("focus=sell")||location.hash.includes("creator-sell"))&&setTimeout(()=>{var n;return(n=document.getElementById("creator-sell"))==null?void 0:n.scrollIntoView({behavior:"smooth",block:"start"})},50),e.path==="/wallet"&&(e.elementId==="wallet-coins"||e.query.section==="coins"||location.hash.includes("wallet-coins"))&&setTimeout(()=>{var n;return(n=document.getElementById("wallet-coins"))==null?void 0:n.scrollIntoView({behavior:"smooth",block:"start"})},50),e.path==="/live"&&(e.query.go==="1"||e.elementId==="live-go"||location.hash.includes("go=1"))&&setTimeout(()=>{var n;return(n=document.getElementById("live-go"))==null?void 0:n.scrollIntoView({behavior:"smooth",block:"start"})},50)}function Cx(){if(new URLSearchParams(location.search).has("holdSplash"))return;const e=document.getElementById("splash");!e||e.classList.contains("hide")||(e.classList.add("hide"),_m(),setTimeout(()=>e.remove(),Hg))}function Ax(){if(!Bs().splashChime)return;const e=document.getElementById("splashChime");if(!e)return;const t=()=>{const i=e.play();i&&typeof i.catch=="function"&&i.catch(()=>{})};t();const s=()=>{t(),window.removeEventListener("pointerdown",s),window.removeEventListener("keydown",s)};window.addEventListener("pointerdown",s,{once:!0}),window.addEventListener("keydown",s,{once:!0})}function Tx(){window.addEventListener("dbs:interrupt-music",e=>{var s;const t=((s=e==null?void 0:e.detail)==null?void 0:s.reason)||"route";Zi(t)}),window.addEventListener("dbs:resume-music",e=>{var s;const t=(s=e==null?void 0:e.detail)==null?void 0:s.reason;t==="live"?_u():t==="video"?Et():Lu(t)})}function Ix(){window.addEventListener(lu,e=>{try{Fu(document,e.detail)}catch{}})}function Px(){window.addEventListener("dbs:messages-unread",()=>{try{Sx()}catch{}})}async function Mx(){var e;if((e=document.getElementById("pikkSkipContent"))==null||e.addEventListener("click",()=>{var t;(t=document.getElementById("app"))==null||t.focus()}),rd(),Ru(document),sl(),$x(),Cv(),Tx(),Px(),Ix(),document.getElementById("menuBtn").addEventListener("click",()=>yi(!0)),document.getElementById("scrim").addEventListener("click",()=>yi(!1,!0)),document.addEventListener("keydown",t=>{var s;t.key!=="Escape"||!((s=document.getElementById("sideNav"))!=null&&s.classList.contains("open"))||(t.preventDefault(),yi(!1,!0))}),document.getElementById("sideNav").addEventListener("click",t=>{const s=t.target.closest(".drawer-cat");if(s){t.preventDefault();const i=s.closest(".drawer-group"),a=!i.classList.contains("open");document.querySelectorAll("#sideNav .drawer-group").forEach(n=>{const o=a&&n===i;n.classList.toggle("open",o);const r=n.querySelector(".drawer-cat");r&&r.setAttribute("aria-expanded",o?"true":"false")});return}t.target.closest("a")&&yi(!1)}),document.getElementById("notifBtn").addEventListener("click",()=>{location.hash="/notifications"}),await Nv(),_v(xx),Dv(),uu(),(!Dm()||!Bs().showSplash)&&!new URLSearchParams(location.search).has("holdSplash")){const t=document.getElementById("splash");t&&t.remove()}else{setTimeout(()=>Ax(),zg);let t=!1;setTimeout(()=>{t||(t=!0,Cx())},Vg)}}Mx();const il=".pikk-menu-planned, .pikk-create-tile-planned, .drawer-soon, .pikk-notif-planned, [data-coming-soon]";function hm(e){var s,i;const t=(((s=e.querySelector(".pikk-menu-title, strong"))==null?void 0:s.textContent)||((i=e.firstChild)==null?void 0:i.textContent)||"").trim();g(t?`${t} · Coming Soon`:"Coming Soon")}document.addEventListener("click",e=>{var s,i;const t=(i=(s=e.target).closest)==null?void 0:i.call(s,il);t&&(e.preventDefault(),hm(t))});document.addEventListener("keydown",e=>{var s,i;if(e.key!=="Enter"&&e.key!==" ")return;const t=(i=(s=e.target).closest)==null?void 0:i.call(s,il);t&&(e.preventDefault(),hm(t))});new MutationObserver(()=>{document.querySelectorAll(il).forEach(e=>{e.hasAttribute("tabindex")||(e.setAttribute("tabindex","0"),e.setAttribute("role","button"))})}).observe(document.body,{childList:!0,subtree:!0});document.addEventListener("click",e=>{var s,i;const t=(i=(s=e.target).closest)==null?void 0:i.call(s,".pikk-home-circle-strip .pikk-home-circle");t&&Mo("story:"+(t.getAttribute("href")||t.textContent.trim()),{kind:"story",opened:!0,source:t.closest("[data-promoted]")?"promote":"organic"})});
