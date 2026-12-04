(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function s(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function a(i){if(i.ep)return;i.ep=!0;const n=s(i);fetch(i.href,n)}})();function hc(e,t=Date.now()){const s=new URL(e);return s.searchParams.set("refresh",String(t)),s.toString()}var mc;(mc=document.getElementById("pikk-refresh-link"))==null||mc.addEventListener("click",function(e){e.preventDefault(),window.location.assign(hc(window.location.href))});let Mo;function f(e){const t=document.getElementById("toast");t&&(t.textContent=e,t.classList.add("show"),clearTimeout(Mo),Mo=setTimeout(()=>t.classList.remove("show"),2400))}function l(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function V(e){const t=Math.max(0,Math.floor((Date.now()-e)/1e3));if(t<60)return t+"s";const s=Math.floor(t/60);if(s<60)return s+"m";const a=Math.floor(s/60);return a<24?a+"h":Math.floor(a/24)+"d"}function L(e,t,s={}){let a="";if(s.badgeHtml)a=s.badgeHtml;else if(s.badge){const n=l(s.badge),o=s.badgeAria?` aria-label="${l(s.badgeAria)}"`:"",r=s.badgeTitle||s.badgeAria?` title="${l(s.badgeTitle||s.badgeAria)}"`:"";s.badgeHref?a=`<a class="badge-phase"${o}${r} href="${l(s.badgeHref)}">${n}</a>`:a=`<span class="badge-phase"${o}${r}>${n}</span>`}const i=s.lead?`<p class="lead">${s.lead}</p>`:"";return`
    <section class="page">
      <header class="page-head">
        <h1>${l(e)} ${a}</h1>
        ${i}
      </header>
      ${t}
    </section>
  `}const $a={heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.5c0 4.6-8.8 10.4-8.8 10.4S3.2 13.1 3.2 8.5a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',home:'<svg viewBox="0 0 24 24"><path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',posts:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 10h8M8 14h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',camera:'<svg viewBox="0 0 24 24"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2.1l1.2-1.8A1.5 1.5 0 0 1 11 3.5h2a1.5 1.5 0 0 1 1.2.7L15.4 6h2.1A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12.5" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',music:'<svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="7" cy="18" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17" cy="16" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',merch:'<svg viewBox="0 0 24 24"><path d="M6 8h12l1 12H5L6 8zm3-3a3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',explore:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',live:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".5"/></svg>',profile:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 19a7 7 0 0 1 14 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',videos:'<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 9.5v5l5-2.5-5-2.5z" fill="currentColor"/></svg>',chat:'<svg viewBox="0 0 24 24"><path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v5A2.5 2.5 0 0 1 16.5 14H11l-3.5 3v-3H7.5A2.5 2.5 0 0 1 5 11.5v-5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 17.5V19a1 1 0 0 0 1.5.85L14 17h2.5" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".55"/></svg>',msg:'<svg viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="12" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4.5 7.5 7.5 5.2L19.5 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',game:'<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 13h2.5M9.25 11.5v3M15.2 12.2h.01M17.3 14.2h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'};function kt(e,t="rel=0"){const s=String(e||"").trim();if(!s)return"";const a=s.includes("?")?"&":"?";return`${s}${a}${t}`}const gp="#/terms?s=security",vp="PIKK uses reasonable measures to protect your information, but no system is 100% secure. To the fullest extent permitted by law, PIKK and its owners are not liable for damages resulting from unauthorized access, hacking, or data breaches beyond our reasonable control. If a breach affects your data, we will notify you as required by law.",Wn='<span class="chip pikk-legal-draft">Draft — pending legal review</span>';function bp(){return L("Terms",`
    <div class="card"><p class="kicker">PIKK Terms of Service</p>${Wn}<p>Full Terms ship before public launch. See also <a href="#/guidelines">Community Guidelines</a> and <a href="#/privacy">Privacy</a>.</p></div>
    <section class="card pikk-legal-section" id="terms-security" aria-labelledby="terms-security-h">
      <h2 id="terms-security-h">Security &amp; Data Breach / Limitation of Liability</h2>${Wn}
      <p>${vp}</p>
    </section>`,{badge:"DRAFT"})}function yp(){return L("Privacy",`
    <div class="card"><p class="kicker">PIKK Privacy</p>${Wn}<p>TEST MODE: most data in this demo stays on your device. The full Privacy Policy ships before public launch.</p>
    <p><a href="${gp}">Security &amp; Data Breach / Limitation of Liability</a></p></div>`,{badge:"DRAFT"})}function kp(){typeof location<"u"&&/[?&]s=security\b/.test(location.hash)&&setTimeout(()=>{var e;return(e=document.getElementById("terms-security"))==null?void 0:e.scrollIntoView({block:"start"})},50)}const ge=[{id:"dirty-money",title:"Dirty Money ft. Lil Baby",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=-rHDLWfiuDI",embed:"https://www.youtube.com/embed/-rHDLWfiuDI"},{id:"93",title:"93 ft. DaBaby",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=zC0BYFxs5W0",embed:"https://www.youtube.com/embed/zC0BYFxs5W0"},{id:"no-love",title:"No Love ft. YFN Lucci",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=6pCVEIE9pB8",embed:"https://www.youtube.com/embed/6pCVEIE9pB8"},{id:"bouquet",title:"Bouquet",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=DTe4OiX2otg",embed:"https://www.youtube.com/embed/DTe4OiX2otg"},{id:"where-im-from",title:"Where I'm From ft. Tee Grizzley",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=BH7_Ttk86eQ",embed:"https://www.youtube.com/embed/BH7_Ttk86eQ"},{id:"gang-ties",title:"Gang Ties",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=0ikbrk901Kc",embed:"https://www.youtube.com/embed/0ikbrk901Kc"},{id:"go-2-work",title:"Go 2 Work",artist:"DatBoiSkeet",category:"Music Videos",featured:!0,youtube:"https://www.youtube.com/watch?v=gRq8c2i4ESM",embed:"https://www.youtube.com/embed/gRq8c2i4ESM"},{id:"ramen-noodles",title:"Ramen Noodles",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=YNCdtAC273M",embed:"https://www.youtube.com/embed/YNCdtAC273M"},{id:"men-in-blacc",title:"Men In Blacc",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=MKyw-hzxQWY",embed:"https://www.youtube.com/embed/MKyw-hzxQWY"},{id:"king-city",title:"King City",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=wyNJYUqpRFM",embed:"https://www.youtube.com/embed/wyNJYUqpRFM"},{id:"in-her-bag",title:"In Her Bag",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=Dux8rm-pzRg",embed:"https://www.youtube.com/embed/Dux8rm-pzRg"},{id:"lonely",title:"Lonely",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=IVnDjPJ8dRg",embed:"https://www.youtube.com/embed/IVnDjPJ8dRg"},{id:"they-aint-coming-home",title:"They Ain't Coming Home",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=Yi4uBFkn0-o",embed:"https://www.youtube.com/embed/Yi4uBFkn0-o"},{id:"mind-on-a-licc",title:"Mind On A Licc",artist:"DatBoiSkeet",category:"Music Videos",youtube:"https://www.youtube.com/watch?v=sADinuRcRr4",embed:"https://www.youtube.com/embed/sADinuRcRr4"},{id:"dbs-mix",title:"DatBoiSkeet Mix",artist:"DatBoiSkeet",category:"Mixes",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t",embed:"https://www.youtube.com/embed/videoseries?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t",openLink:"https://www.youtube.com/playlist?list=RDEMDYIvPhQWVGU3Zf3gcxT_4w"},{id:"on-the-radar",title:"On The Radar Interview — Talk of The Town",artist:"DatBoiSkeet",category:"Interviews",youtube:"https://www.youtube.com/watch?v=6IFiHo5HrdE",embed:"https://www.youtube.com/embed/6IFiHo5HrdE"}],xr=[{id:"dbs-mix",title:"DatBoiSkeet Mix",blurb:"Official channel Music Videos playlist embed (stable). YouTube Radio Mix link kept as Play on YouTube — RD mixes often fail to embed.",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t",embed:"https://www.youtube.com/embed/videoseries?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t",openLink:"https://www.youtube.com/playlist?list=RDEMDYIvPhQWVGU3Zf3gcxT_4w",source:"channel-pl-music-videos + user-t96u openLink"}],Yn=[{id:"pl-music-videos",title:"DatBoiSkeet Music Videos",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQERro-n6XWI2ECIC4crgf4t"},{id:"pl-interviews",title:"DatBoiSkeet Interviews",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQHoRjRTD58TpLGqm0XMsa7U"},{id:"pl-vlogs",title:"DatBoiSkeet Vlogs",youtube:"https://www.youtube.com/playlist?list=PLC6_HdjaVaQEqroQ8LYGLgpDfzK3pyutQ"}],wp=[{category:"Interviews",title:"Off The Porch (no verified DatBoiSkeet YouTube URL yet — add via Admin)"},{category:"Behind the Scenes",title:"BTS clips (coming soon)"},{category:"Exclusive Videos",title:"Vault / member exclusives (coming soon)"}],Se={youtube:"https://www.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA",youtubeHandle:"https://www.youtube.com/@DatBoiSkeet1",youtubeMusic:"https://music.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA",spotify:"https://open.spotify.com/artist/0Po64h8VleQOR97okM68zh",apple:"https://music.apple.com/us/artist/datboiskeet/1270542870"},bt=[{id:"stream-dirty-money",title:"Dirty Money (feat. Lil Baby)",artist:"DatBoiSkeet",type:"single",year:2018,albumNote:"From Broke Is the Root of All Evil",cover:"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2a/7a/67/2a7a676e-af85-489e-55fd-2bae2793948b/datboiskeet-bitroae-cover-3000px.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/track/17Pw88uBIWpgOVCfhEyszG",apple:"https://music.apple.com/us/song/dirty-money-feat-lil-baby/1395681218",youtubeMusic:"https://music.youtube.com/watch?v=-rHDLWfiuDI",youtube:"https://www.youtube.com/watch?v=-rHDLWfiuDI"}},{id:"stream-93",title:"93 (feat. DaBaby)",artist:"DatBoiSkeet",type:"single",year:2019,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/19/60/5f/19605f4c-7014-6dbc-ca18-baa2a672c697/194923194110.png/600x600bb.jpg",links:{spotify:"https://open.spotify.com/track/3gKwZybDOkUoz2wXquDHVZ",apple:"https://music.apple.com/us/album/93-feat-da-baby-single/1493456214",youtubeMusic:"https://music.youtube.com/watch?v=zC0BYFxs5W0",youtube:"https://www.youtube.com/watch?v=zC0BYFxs5W0"}},{id:"stream-no-love",title:"No Love (feat. YFN Lucci)",artist:"DatBoiSkeet",type:"single",year:2017,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/49/e5/62/49e56292-e427-3992-84bd-ead0b06fb06a/artwork.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/track/2KqnCXMM0lAMlEv1fDN63o",apple:"https://music.apple.com/us/album/no-love-feat-yfn-lucci-single/1317778810",youtubeMusic:"https://music.youtube.com/watch?v=6pCVEIE9pB8",youtube:"https://www.youtube.com/watch?v=6pCVEIE9pB8"}},{id:"stream-broke",title:"Broke Is the Root of All Evil",artist:"DatBoiSkeet",type:"album",year:2018,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2a/7a/67/2a7a676e-af85-489e-55fd-2bae2793948b/datboiskeet-bitroae-cover-3000px.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/album/51j6ReXYreCDV0ZwtPdj1Q",apple:"https://music.apple.com/us/album/broke-is-the-root-of-all-evil/1395680910",youtubeMusic:"https://music.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA"}},{id:"stream-talk",title:"Talk of the Town",artist:"DatBoiSkeet",type:"album",year:2020,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f6/0d/a0/f60da0bf-c3de-8b12-5cd8-e8c1d3c2053b/artwork.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/album/4OY5rM0TBPDsC4n8Dka4Gr",apple:"https://music.apple.com/us/album/talk-of-the-town/1541180619",youtubeMusic:"https://music.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA"}},{id:"stream-said-you-love-me",title:"Said You Love Me",artist:"DatBoiSkeet",type:"single",year:2025,cover:"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f4/4f/6b/f44f6b18-dff9-0486-e6e6-a615724e02fe/artwork.jpg/600x600bb.jpg",links:{spotify:"https://open.spotify.com/album/7FhoRIzhuGgmt2pZlWMc5c",apple:"https://music.apple.com/us/album/said-you-love-me-single/1835164001",youtubeMusic:"https://music.youtube.com/channel/UCA2GGwQ-cOUW0ZqmWaGzEBA"}}],Cs=[{id:"long-story-short",title:"Long Story Short",artist:"DatBoiSkeet",cover:"/music/01_Long_Story_Short_Coming_Soon.jpg",status:"Coming Soon",order:1},{id:"ladies-only",title:"Ladies Only",artist:"DatBoiSkeet",cover:"/music/02_Ladies_Only_Coming_Soon.jpg",status:"Coming Soon",order:2}],Sp=[{id:"vault-long-story-short",title:"Long Story Short (Vault Preview)",artist:"DatBoiSkeet",cover:"/music/01_Long_Story_Short_Coming_Soon.jpg",tier:"skeet+",status:"Coming Soon"},{id:"vault-ladies-only",title:"Ladies Only (Vault Exclusive)",artist:"DatBoiSkeet",cover:"/music/02_Ladies_Only_Coming_Soon.jpg",tier:"backstage",status:"Coming Soon"}],Lo=[{id:"long-story-short",title:"Long Story Short",artist:"DatBoiSkeet",cover:"/music/01_Long_Story_Short_Coming_Soon.jpg",price:1.29,status:"Coming Soon"},{id:"ladies-only",title:"Ladies Only",artist:"DatBoiSkeet",cover:"/music/02_Ladies_Only_Coming_Soon.jpg",price:1.29,status:"Coming Soon"}],je=[{id:"hat-716-orange",name:"716 Buffalo Braves Snapback (Black/Orange)",price:30,category:"Hats",image:"/merch/01_black_orange_716_hat.jpeg",shopUrl:"https://foreignx-change.com"},{id:"hat-716-blue",name:"716 Buffalo Hat (Blue/Red)",price:30,category:"Hats",image:"/merch/02_blue_red_716_hat.jpeg",shopUrl:"https://foreignx-change.com"},{id:"jacket-blue",name:"Buffalo Sports Varsity Jacket (Blue/White)",price:200,category:"Jackets",image:"/merch/03_blue_buffalo_jacket.jpeg",shopUrl:"https://foreignx-change.com"},{id:"jacket-black",name:"Foreign X-Change Buffalo Varsity (Black/White)",price:200,category:"Jackets",image:"/merch/07_black_buffalo_jacket.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-fx-back",name:"Foreign X-Change Graphic Tee (Back)",price:65,category:"Shirts",image:"/merch/04_black_fx_tee_back_screenshot.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-fx-front",name:"Foreign X-Change Text Tee (Front)",price:65,category:"Shirts",image:"/merch/05_black_fx_tee_front_screenshot.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-ptsd",name:"PTSD Tee (Black)",price:65,category:"Shirts",image:"/merch/06_black_ptsd_tee.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-abstract",name:"Abstract FX Tee (White)",price:65,category:"Shirts",image:"/merch/08_white_abstract_fx_tee.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-dealer",name:"Support Your Local Dealer Tee (Navy)",price:65,category:"Shirts",image:"/merch/09_navy_dealer_tee.jpeg",shopUrl:"https://foreignx-change.com"},{id:"tee-skulls",name:"Skulls FX Tee (White)",price:65,category:"Shirts",image:"/merch/10_white_skulls_tee.jpeg",shopUrl:"https://foreignx-change.com"}],ci=[{id:"frame-chrome-crown",name:"Chrome Crown",category:"frames",rarity:"legendary",price:12.99,emoji:"👑"},{id:"frame-iced-out",name:"Iced Out",category:"frames",rarity:"epic",price:9.99,emoji:"💎"},{id:"frame-trap-flame",name:"Trap Flame",category:"frames",rarity:"epic",price:7.99,emoji:"🔥"},{id:"frame-rodeo-gold",name:"Rodeo Gold",category:"frames",rarity:"rare",price:5.99,emoji:"🤠"},{id:"frame-rose-petals",name:"Rose Petals",category:"frames",rarity:"rare",price:4.99,emoji:"🌹"},{id:"fx-bass-pulse",name:"Bass Pulse",category:"effects",rarity:"epic",price:8.99,emoji:"🎵"},{id:"fx-snowfall",name:"Snowfall",category:"effects",rarity:"rare",price:5.99,emoji:"❄️"},{id:"fx-city-lights",name:"City Lights",category:"effects",rarity:"epic",price:7.99,emoji:"🌃"},{id:"fx-holo-glitch",name:"Holographic Glitch",category:"effects",rarity:"legendary",price:14.99,emoji:"✨"},{id:"ban-skyline",name:"City Skyline",category:"banners",rarity:"rare",price:4.99,emoji:"🏙️"},{id:"ban-studio",name:"Studio Booth",category:"banners",rarity:"rare",price:4.99,emoji:"🎙️"},{id:"ban-arena",name:"Arena Lights",category:"banners",rarity:"epic",price:6.99,emoji:"🏟️"},{id:"ban-chrome",name:"Luxury Chrome",category:"banners",rarity:"legendary",price:11.99,emoji:"🪞"},{id:"name-chrome",name:"Chrome Name",category:"name styles",rarity:"epic",price:6.99,emoji:"🅰️"},{id:"name-neon",name:"Neon Name",category:"name styles",rarity:"rare",price:3.99,emoji:"💜"},{id:"name-varsity",name:"Bold Varsity",category:"name styles",rarity:"rare",price:3.99,emoji:"🏟️"},{id:"name-western",name:"Western Script",category:"name styles",rarity:"epic",price:5.99,emoji:"🏜️"},{id:"badge-dayone",name:"Day One (cosmetic style)",category:"badges",rarity:"rare",price:2.99,emoji:"1️⃣"},{id:"badge-topfan",name:"Top Fan (cosmetic style)",category:"badges",rarity:"epic",price:4.99,emoji:"⭐"},{id:"badge-backstage",name:"Backstage Glow",category:"badges",rarity:"epic",price:5.99,emoji:"🎫"}],$p=[{id:"all",label:"All"},{id:"frames",label:"Frames"},{id:"effects",label:"Effects"},{id:"banners",label:"Banners"},{id:"name styles",label:"Name styles"},{id:"badges",label:"Badges"}],Ar=[{id:"skeet",name:"PIKK+",price:3.99,blurb:"Early releases · basic Vault"},{id:"backstage",name:"Backstage",price:7.99,blurb:"Deeper Vault · studio lives · listening rooms"},{id:"inner",name:"Inner Circle",price:12.99,blurb:"VIP drops · private Q&As · Inner Circle rooms"}],Ep=[{label:"Long Story Short",src:"/music/01_Long_Story_Short_Coming_Soon.jpg"},{label:"Ladies Only",src:"/music/02_Ladies_Only_Coming_Soon.jpg"},{label:"716 Orange Hat",src:"/merch/01_black_orange_716_hat.jpeg"},{label:"716 Blue Hat",src:"/merch/02_blue_red_716_hat.jpeg"},{label:"Blue Jacket",src:"/merch/03_blue_buffalo_jacket.jpeg"},{label:"PTSD Tee",src:"/merch/06_black_ptsd_tee.jpeg"}],xp=[{route:"/explore",title:"Explore",blurb:"Discover DatBoiSkeet · creators · drops"},{route:"/music",title:"Music",blurb:"Long Story Short · Ladies Only · Vault"},{route:"/videos",title:"Videos",blurb:"Official music videos"},{route:"/posts",title:"Posts",blurb:"Text · Picture · Short · Video"},{route:"/shorts",title:"Shorts",blurb:"Under Posts · quick clips"},{route:"/live",title:"Live",blurb:"Go live · TEST MODE demo"},{route:"/shop",title:"PIKK Shop",blurb:"Foreign X-Change merch · external checkout"},{route:"/community",title:"PIKK Lounge",blurb:"Artist-owned rooms · Phase 2"},{route:"/music",title:"Vault",blurb:"Member exclusives · Coming Soon",hash:"vault"},{route:"/marketplace",title:"Marketplace",blurb:"Brand ads & sponsored offers"},{route:"/missions",title:"Missions",blurb:"Clipper promo campaigns"},{route:"/clippers",title:"Clippers",blurb:"Apply · cut clips · earn"}],fc=[{id:"home",label:"Home",href:"#/home"},{id:"explore",label:"Explore",href:"#/explore"},{id:"profile",label:"Profile / Sign in",href:"#/profile"},{id:"watch",label:"Watch",links:[{href:"#/videos",label:"Videos"},{href:"#/live",label:"Live"},{href:"#/openmic",label:"Open Mic / Talent Discovery (24/7)"},{href:"#/spotlight",label:"Spotlight (24/7)"},{href:"#/multiguest",label:"Multi-Guest Live"}]},{id:"music",label:"Music",links:[{href:"#/music",label:"Music & Vault"}]},{id:"social",label:"Social",links:[{href:"#/posts",label:"Posts"},{href:"#/posts?compose=1",label:"Post · Text / Picture / Short / Video"},{href:"#/shorts",label:"Shorts (in Posts)"},{href:"#/notifications",label:"Notifications"},{href:"#/connect",label:"Connect"},{href:"#/dating",label:"Dating & Connections"},{href:"#/community",label:"Community / Lounge"}]},{id:"messages",label:"Messages",href:"#/messages"},{id:"games",label:"Games",links:[{href:"#/games",label:"PIKK Arcade · 15 Games Coming Soon"},{href:"#/blockwars",label:"Block Wars · Coming Soon"}]},{id:"shop",label:"Shop",links:[{href:"#/merch",label:"Foreign X-Change Merch"},{href:"#/marketplace",label:"Marketplace"},{href:"#/shop",label:"PIKK Shop"},{href:"#/profile-shop",label:"Profile Shop · cosmetics"}]},{id:"earn",label:"Creators & Earnings",links:[{href:"#/wallet",label:"Wallet"},{href:"#/earnings",label:"Creator Earnings"},{href:"#/missions",label:"Missions"},{href:"#/clippers",label:"Clippers Apply"},{href:"#/share",label:"Share & Earn"},{href:"#/refer",label:"Refer & Earn"},{href:"#/pricing",label:"Pricing (rules & fees)"}]},{id:"account",label:"Account",links:[{href:"#/profile",label:"Profile"},{href:"#/signup",label:"Signup / Creator Apps"},{href:"#/loyalty",label:"Loyalty Club"},{href:"#/fanclubs",label:"Fan Clubs"},{href:"#/guidelines",label:"Community Guidelines"}]},{id:"studio",label:"Studio / Owner",links:[{href:"#/admin",label:"Admin"},{href:"#/phases",label:"Development Phases"},{href:"#/launch",label:"Launch Readiness"}]}];fc.flatMap(e=>e.href?[{href:e.href,label:e.label}]:e.links||[]);const Tr=[{href:"#/music",label:"Music",icon:"music"},{href:"#/videos",label:"Videos",icon:"videos"},{href:"#/connect",label:"Connect",icon:"profile"},{href:"#/create",label:"Create",icon:"live",primary:!0},{href:"#/dating",label:"Dating",icon:"heart"},{href:"#/games",label:"Games",icon:"game"},{href:"#/shop",label:"Shop",icon:"merch"}],gc={DEV:!1,VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},vc="dbs_v1",ba=()=>({user:null,profiles:{dbs:{id:"dbs",username:"DatBoiSkeet",bio:"Official DatBoiSkeet · Long Story Short & Ladies Only Coming Soon · Vault · Foreign X-Change",avatar:"/brand/pikk-logo-square.png",followers:[],following:[],verified:!0}},posts:[],comments:{},likes:{},clipperApps:[],creatorSellApps:[],brandApps:[],listings:[],live:null,liveHistory:[],liveSongRequests:[],coins:{balance:0,history:[]},liveGiftLedger:[],liveGbChallengePop:null,threads:{},demoUnreadSeeded:!1,messagePrefs:{allowDMs:!0,allowRequests:!0},notifications:{releases:!0,lives:!0,messages:!0,quietHours:!1},wallet:{balance:0,history:[]},creatorWallet:{available:0,holds:0,threshold:25,verification:"demo_unverified",earnings:[],payouts:[]},catalog:[],missions:[],giftBattles:{active:null,history:[],champions:[],prefs:{invitationsEnabled:!0}},multiGuest:{active:null,history:[]},spotlight:{nowPlaying:null,queue:[],history:[],houseIndex:0},fanClubs:{clubs:[],posts:{},seeded:!1},shareEarn:{platformsLinked:[],challenge:null,submissions:[],rewardsClaimed:[]},referEarn:{code:"",invitees:[],milestonesClaimed:[]},restream:{platforms:{},selected:[],session:null,history:[],ingest:null,campaign:{tier:null,status:"none",enrolledAt:null,cancelledAt:null},campaignConfig:null},loyalty:{points:0,history:[],badges:[],publicVisible:!0,lastActionAt:{},dayCounts:{}},openMic:{applications:[],seeded:!1,houseIndex:0},profileShop:{owned:[],equipped:{},reduceMotion:!1},hotFeed:{lives:[],posts:[],seededLives:!1,seededPosts:!1,seededPostsVer:0},engagementAlerts:[],engagementAlertThresholds:{postScore:10,commentCount:5},postShares:{},splashSeenAt:0,dailyGoals:{app:null,liveByHost:{},history:[]}});function Ap(){var e,t,s,a,i,n,o,r,c,d,u,p,m,g,v,b,y,k,S,$,w,P,T,C,E,R,x,O,K,I,N,B,U,J,j,H,he,W,Z,Q,de,Ne,xt,bs,Wt,Yt,ae,Ce,M,Pe,Xs;try{const Zs=localStorage.getItem(vc);if(!Zs)return ba();const A=JSON.parse(Zs),re=ba();return{...re,...A,profiles:{...re.profiles,...A.profiles||{}},notifications:{...re.notifications,...A.notifications||{}},wallet:{...re.wallet,...A.wallet||{}},creatorWallet:{...re.creatorWallet,...A.creatorWallet||{},earnings:Array.isArray((e=A.creatorWallet)==null?void 0:e.earnings)?A.creatorWallet.earnings:[],payouts:Array.isArray((t=A.creatorWallet)==null?void 0:t.payouts)?A.creatorWallet.payouts:[],available:Number((s=A.creatorWallet)==null?void 0:s.available)||0,holds:Number((a=A.creatorWallet)==null?void 0:a.holds)||0,threshold:Number((i=A.creatorWallet)==null?void 0:i.threshold)>0?Number(A.creatorWallet.threshold):25,verification:((n=A.creatorWallet)==null?void 0:n.verification)==="demo_verified"?"demo_verified":"demo_unverified"},brandApps:A.brandApps||[],listings:Array.isArray(A.listings)?A.listings:[],live:A.live??null,liveHistory:Array.isArray(A.liveHistory)?A.liveHistory:[],liveSongRequests:Array.isArray(A.liveSongRequests)?A.liveSongRequests:[],coins:{balance:Number((o=A.coins)==null?void 0:o.balance)||0,history:Array.isArray((r=A.coins)==null?void 0:r.history)?A.coins.history:[]},liveGiftLedger:Array.isArray(A.liveGiftLedger)?A.liveGiftLedger:[],liveGbChallengePop:A.liveGbChallengePop||null,threads:{...A.threads||{}},demoUnreadSeeded:!!A.demoUnreadSeeded,messagePrefs:{...re.messagePrefs,...A.messagePrefs||{}},catalog:Array.isArray(A.catalog)?A.catalog:[],missions:Array.isArray(A.missions)?A.missions:[],giftBattles:{...re.giftBattles,...A.giftBattles||{},history:Array.isArray((c=A.giftBattles)==null?void 0:c.history)?A.giftBattles.history:[],champions:Array.isArray((d=A.giftBattles)==null?void 0:d.champions)?A.giftBattles.champions:[],prefs:{...re.giftBattles.prefs,...((u=A.giftBattles)==null?void 0:u.prefs)||{}},active:((p=A.giftBattles)==null?void 0:p.active)??null},multiGuest:{...re.multiGuest,...A.multiGuest||{},history:Array.isArray((m=A.multiGuest)==null?void 0:m.history)?A.multiGuest.history:[],active:((g=A.multiGuest)==null?void 0:g.active)??null},fanClubs:{...re.fanClubs,...A.fanClubs||{},clubs:Array.isArray((v=A.fanClubs)==null?void 0:v.clubs)?A.fanClubs.clubs:[],posts:(b=A.fanClubs)!=null&&b.posts&&typeof A.fanClubs.posts=="object"?A.fanClubs.posts:{},seeded:!!((y=A.fanClubs)!=null&&y.seeded)},shareEarn:{...re.shareEarn,...A.shareEarn||{},platformsLinked:Array.isArray((k=A.shareEarn)==null?void 0:k.platformsLinked)?A.shareEarn.platformsLinked:[],challenge:((S=A.shareEarn)==null?void 0:S.challenge)??null,submissions:Array.isArray(($=A.shareEarn)==null?void 0:$.submissions)?A.shareEarn.submissions:[],rewardsClaimed:Array.isArray((w=A.shareEarn)==null?void 0:w.rewardsClaimed)?A.shareEarn.rewardsClaimed:[]},referEarn:{...re.referEarn,...A.referEarn||{},code:typeof((P=A.referEarn)==null?void 0:P.code)=="string"?A.referEarn.code:"",invitees:Array.isArray((T=A.referEarn)==null?void 0:T.invitees)?A.referEarn.invitees:[],milestonesClaimed:Array.isArray((C=A.referEarn)==null?void 0:C.milestonesClaimed)?A.referEarn.milestonesClaimed:[]},restream:{...re.restream,...A.restream||{},platforms:(E=A.restream)!=null&&E.platforms&&typeof A.restream.platforms=="object"?A.restream.platforms:{},selected:Array.isArray((R=A.restream)==null?void 0:R.selected)?A.restream.selected:[],session:((x=A.restream)==null?void 0:x.session)??null,history:Array.isArray((O=A.restream)==null?void 0:O.history)?A.restream.history:[],ingest:((K=A.restream)==null?void 0:K.ingest)??null,campaign:{...re.restream.campaign,...((I=A.restream)==null?void 0:I.campaign)||{}},campaignConfig:((N=A.restream)==null?void 0:N.campaignConfig)??null},loyalty:{...re.loyalty,...A.loyalty||{},points:Number((B=A.loyalty)==null?void 0:B.points)||0,history:Array.isArray((U=A.loyalty)==null?void 0:U.history)?A.loyalty.history:[],badges:Array.isArray((J=A.loyalty)==null?void 0:J.badges)?A.loyalty.badges:[],publicVisible:((j=A.loyalty)==null?void 0:j.publicVisible)===void 0?!0:!!A.loyalty.publicVisible,lastActionAt:(H=A.loyalty)!=null&&H.lastActionAt&&typeof A.loyalty.lastActionAt=="object"?A.loyalty.lastActionAt:{},dayCounts:(he=A.loyalty)!=null&&he.dayCounts&&typeof A.loyalty.dayCounts=="object"?A.loyalty.dayCounts:{}},openMic:{...re.openMic,...A.openMic||{},applications:Array.isArray((W=A.openMic)==null?void 0:W.applications)?A.openMic.applications:[],seeded:!!((Z=A.openMic)!=null&&Z.seeded),houseIndex:typeof((Q=A.openMic)==null?void 0:Q.houseIndex)=="number"?A.openMic.houseIndex:0},profileShop:{...re.profileShop,...A.profileShop||{},owned:Array.isArray((de=A.profileShop)==null?void 0:de.owned)?A.profileShop.owned:[],equipped:(Ne=A.profileShop)!=null&&Ne.equipped&&typeof A.profileShop.equipped=="object"?A.profileShop.equipped:{},reduceMotion:!!((xt=A.profileShop)!=null&&xt.reduceMotion)},hotFeed:{...re.hotFeed,...A.hotFeed||{},lives:Array.isArray((bs=A.hotFeed)==null?void 0:bs.lives)?A.hotFeed.lives:[],posts:Array.isArray((Wt=A.hotFeed)==null?void 0:Wt.posts)?A.hotFeed.posts:[],seededLives:!!((Yt=A.hotFeed)!=null&&Yt.seededLives),seededPosts:!!((ae=A.hotFeed)!=null&&ae.seededPosts),seededPostsVer:Number((Ce=A.hotFeed)==null?void 0:Ce.seededPostsVer)||0},engagementAlerts:Array.isArray(A.engagementAlerts)?A.engagementAlerts:[],postShares:A.postShares&&typeof A.postShares=="object"?A.postShares:{},creatorSellApps:Array.isArray(A.creatorSellApps)?A.creatorSellApps:[],dailyGoals:{...re.dailyGoals,...A.dailyGoals||{},app:((M=A.dailyGoals)==null?void 0:M.app)??null,liveByHost:(Pe=A.dailyGoals)!=null&&Pe.liveByHost&&typeof A.dailyGoals.liveByHost=="object"?A.dailyGoals.liveByHost:{},history:Array.isArray((Xs=A.dailyGoals)==null?void 0:Xs.history)?A.dailyGoals.history:[]}}}catch{return ba()}}function D(e){localStorage.setItem(vc,JSON.stringify(e))}let h=Ap();function _(){return h}function Do(e){return h={...h,...e},D(h),h}function Tp(e){return h=e(h)||h,D(h),h}function $t(e){e&&(h={...h,profiles:{...h.profiles,[e.id]:{id:e.id,username:e.username,bio:e.bio||"",avatar:e.avatar||"",followers:e.followers||[],following:e.following||[],memberships:e.memberships||{},verified:!!e.verified}}})}function ps(e){return e?h.user&&h.user.id===e?h.user:h.profiles[e]||null:null}function _o(e){const t=ps(e);return t?(t.followers||[]).map(s=>ps(s)||{id:s,username:s}).filter(Boolean):[]}function Jn(e){const t=ps(e);return t?(t.following||[]).map(s=>ps(s)||{id:s,username:s}).filter(Boolean):[]}function bc(){if(h.posts.length)return;const e=[{id:"p1",userId:"dbs",username:"DatBoiSkeet",text:"Long Story Short — cover is up. Coming Soon on DBS Music. Stay ready.",image:"/music/01_Long_Story_Short_Coming_Soon.jpg",at:Date.now()-864e5*2},{id:"p2",userId:"dbs",username:"DatBoiSkeet",text:"Foreign X-Change — hats, tees & jackets. Checkout on ForeignX-Change.com (not inside DBS).",image:"/merch/01_black_orange_716_hat.jpeg",at:Date.now()-864e5},{id:"p3",userId:"dbs",username:"DatBoiSkeet",text:"Ladies Only — cover art live. Official playback unlocks when the single drops.",image:"/music/02_Ladies_Only_Coming_Soon.jpg",at:Date.now()-864e5*3},{id:"p4",userId:"dbs",username:"DatBoiSkeet",text:"716 Buffalo Braves snapback on Foreign X-Change — shop the external store.",image:"/merch/02_blue_red_716_hat.jpeg",at:Date.now()-864e5*4}];h={...h,posts:e,likes:{p1:[],p2:[],p3:[],p4:[]},comments:{p1:[],p2:[],p3:[],p4:[]}},D(h)}function Na(e){const t=(e||"Fan").trim().slice(0,24)||"Fan",s="u_"+t.toLowerCase().replace(/\W+/g,"_")+"_"+Date.now().toString(36),a={id:s,username:t,bio:"DBS fan · local demo account (TEST MODE)",avatar:"",followers:[],following:["dbs"],membership:null,memberships:{skeetPlus:!1,backstage:!1,innerCircle:!1},purchasedTracks:[],createdAt:Date.now()},i=h.profiles.dbs||ba().profiles.dbs,n=new Set(i.followers||[]);return n.add(s),h={...h,user:a,profiles:{...h.profiles,dbs:{...i,followers:[...n]}}},$t(a),D(h),a}function Cp(){ts={...Ea},h={...h,user:null},D(h)}function xs(e){if(!(e!=null&&e.id)||!(e!=null&&e.handle))return null;const t=h.user&&h.user.id===e.id?h.user:{},s={...t,id:e.id,username:e.display_name||e.handle,handle:e.handle,email:e.email||"",emailVerified:!!e.email_verified,authSource:"backend",bio:e.bio!==void 0?String(e.bio||"").slice(0,280):t.bio||"",avatar:e.avatar_url!==void 0?String(e.avatar_url||""):t.avatar||"",followers:t.followers||[],following:t.following||[],membership:t.membership??null,memberships:t.memberships||{skeetPlus:!1,backstage:!1,innerCircle:!1},purchasedTracks:t.purchasedTracks||[],createdAt:t.createdAt||Date.now()};return h={...h,user:s},$t(s),D(h),s}function ns(){Cr=[],ts={...Ea},h={...h,user:null},D(h)}function Pp({bio:e,avatar:t,username:s}){const a=h.user;if(!a)return{error:"signin"};const i={...a,bio:e!==void 0?String(e).slice(0,280):a.bio,avatar:t!==void 0?String(t).trim():a.avatar,username:s!==void 0&&String(s).trim().slice(0,24)||a.username};return h={...h,user:i},$t(i),D(h),i}function Hi(e,t=!0){const s=h.user;if(!s)return{error:"signin"};if(js())return{error:"server_authoritative",membership:Gt()};let a=s.membership??null;const i=d=>d==="skeet"||d==="skeetPlus"||d==="skeet+"?"skeet+":d==="backstage"?"backstage":d==="inner"||d==="innerCircle"?"inner":null,n={null:0,"skeet+":1,backstage:2,inner:3},o=i(e);t?o&&(a=o):a=null;const r={skeetPlus:n[a||"null"]>=1,backstage:n[a||"null"]>=2,innerCircle:n[a||"null"]>=3},c={...s,membership:a,memberships:r};return h={...h,user:c},$t(c),D(h),c}function js(){const e=typeof import.meta<"u"&&gc||{};return!!(typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"&&window.__PIKK_API_BASE__.trim()||String(e.VITE_PIKK_API_BASE||"").trim())}const Ea=Object.freeze({status:"inactive",plan:null,authoritative:!0,userId:null,billing_configured:!1,activation:"not_available",source:"none",billing_reason:null,subscription_status:null,current_period_end:null,cancel_at_period_end:!1,entitlements:null,entitlement_policy:"unconfigured"});let ts={...Ea};function ca(e,{userId:t=null}={}){if(!e||typeof e!="object")return ts={...Ea},{...ts};const s=e.status==="active"&&typeof e.plan=="string"&&!!e.plan;return ts={...Ea,status:s?"active":"inactive",plan:s?e.plan:null,userId:t?String(t):null,billing_configured:e.billing_configured===!0,activation:typeof e.activation=="string"?e.activation:"not_available",source:typeof e.source=="string"?e.source:"none",billing_reason:typeof e.billing_reason=="string"?e.billing_reason:null,subscription_status:typeof e.subscription_status=="string"?e.subscription_status:null,current_period_end:typeof e.current_period_end=="string"?e.current_period_end:null,cancel_at_period_end:e.cancel_at_period_end===!0,entitlements:e.entitlements&&typeof e.entitlements=="object"?{...e.entitlements}:null,entitlement_policy:typeof e.entitlement_policy=="string"?e.entitlement_policy:"unconfigured"},{...ts}}function di(){return{...ts}}function Gt(){if(js())return null;const e=h.user;if(!e)return null;if(e.membership)return e.membership;const t=e.memberships||{};return t.innerCircle?"inner":t.backstage?"backstage":t.skeetPlus?"skeet+":null}function Qn(e="skeet"){const t=Gt(),s={null:0,"skeet+":1,backstage:2,inner:3},a=e==="backstage"?2:e==="inner"?3:1;return(s[t||"null"]||0)>=a}function Ip(e){const t=h.user;if(!t)return{error:"signin"};const s=new Set(t.purchasedTracks||[]);s.add(e);const a={...t,purchasedTracks:[...s]};return h={...h,user:a},$t(a),D(h),a}function Oo({text:e,image:t,mediaType:s,mediaUrl:a}){const i=h.user;if(!i)throw new Error("Sign in required");const n="p_"+Date.now().toString(36),o=["picture","short","video","image","text"].includes(s)?s==="image"?"picture":s:t?"picture":"text",r={id:n,userId:i.id,username:i.username,text:(e||"").trim(),image:(t||"").trim(),mediaType:o==="text"&&!(t||"").trim()?"text":o,mediaUrl:(a||"").trim(),at:Date.now()};return h={...h,posts:[r,...h.posts],likes:{...h.likes,[n]:[]},comments:{...h.comments,[n]:[]}},D(h),r}function Mp(e){const t=h.user;if(!t)return{error:"signin"};const s=new Set(h.likes[e]||[]);s.has(t.id)?s.delete(t.id):s.add(t.id),h={...h,likes:{...h.likes,[e]:[...s]}},D(h);try{Qe()}catch{}return{count:s.size,liked:s.has(t.id)}}function Lp(e,t){const s=h.user;if(!s)return{error:"signin"};const a={id:"c_"+Date.now().toString(36),userId:s.id,username:s.username,text:t.trim(),at:Date.now()},i=h.comments[e]||[];h={...h,comments:{...h.comments,[e]:[...i,a]}},D(h);try{Qe()}catch{}return a}function zi(e){const t=h.user;if(!t)return{error:"signin"};if(e===t.id)return{error:"self"};if(t.following.includes(e))return t;const s={...t,following:[...t.following,e]},a={...h.profiles},i=a[e]||ps(e);if(i){const n=new Set(i.followers||[]);n.add(t.id),a[e]={...i,followers:[...n]}}return h={...h,user:s,profiles:a},$t(s),D(h),s}function Wi(e){const t=h.user;if(!t)return{error:"signin"};const s={...t,following:(t.following||[]).filter(n=>n!==e)},a={...h.profiles},i=a[e]||ps(e);return i&&(a[e]={...i,followers:(i.followers||[]).filter(n=>n!==t.id)}),h={...h,user:s,profiles:a},$t(s),D(h),s}function Dp(e){const t={id:"clip_"+Date.now().toString(36),...e,status:"pending",at:Date.now()};return h={...h,clipperApps:[t,...h.clipperApps]},D(h),t}function _p(e){const t=e||{},s=String(t.name||"").trim().slice(0,80),a=String(t.contact||t.email||t.handle||"").trim().slice(0,120),i=String(t.sells||"both").trim().slice(0,40),n=!!t.agreed;if(!s||!a)return{error:"missing"};if(!n)return{error:"rules"};const o={id:"csa_"+Date.now().toString(36),name:s,contact:a,sells:["music","merch","both"].includes(i)?i:"both",agreed:!0,status:"pending",at:Date.now()},r=[o,...h.creatorSellApps||[]].slice(0,40);return h={...h,creatorSellApps:r},D(h),{ok:!0,app:o}}function yc(e,t){if(!["pending","approved","rejected","waitlisted"].includes(t))return{error:"bad_status"};const a=h.clipperApps.map(i=>i.id===e?{...i,status:t,reviewedAt:Date.now()}:i);return h={...h,clipperApps:a},D(h),a.find(i=>i.id===e)}function Tn(e){h={...h,notifications:{...h.notifications,...e}},D(h)}function Op(){h={...h,splashSeenAt:Date.now()},D(h)}function qp(){return!h.splashSeenAt}let Cr=[];function qo(e){Cr=Array.isArray(e)?e.map(String):[]}function Ba(){const e=typeof import.meta<"u"&&gc||{},t=typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"&&window.__PIKK_API_BASE__.trim()||String(e.VITE_PIKK_API_BASE||"").trim();return e.DEV===!0&&!t}function ee(){return Cr.includes("admin")?!0:Ba()&&!!(h.user&&h.user.role==="admin")}function Yi(e=!0){if(e&&!Ba())return{error:"staff_only"};const t=h.user;if(!t)return{error:"signin"};const s={...t,role:e?"admin":"fan"};return h={...h,user:s},$t(s),D(h),s}function kc(){var r;const e=h.posts||[],t=h.clipperApps||[],s={pending:0,approved:0,rejected:0,waitlisted:0};t.forEach(c=>{const d=c.status||"pending";s[d]!==void 0?s[d]+=1:s.pending+=1});let a=0;Object.values(h.likes||{}).forEach(c=>{a+=(c||[]).length});let i=0;Object.values(h.comments||{}).forEach(c=>{i+=(c||[]).length});let n=0;h.user&&(h.user.membership||(r=h.user.memberships)!=null&&r.skeetPlus)&&(n+=1),Object.values(h.profiles||{}).forEach(c=>{var d,u;c.id!==((d=h.user)==null?void 0:d.id)&&(c.membership||(u=c.memberships)!=null&&u.skeetPlus)&&(n+=1)});const o=h.catalog||[];return{posts:e.length,likes:a,comments:i,clippers:t.length,clipperByStatus:s,members:n,profiles:Object.keys(h.profiles||{}).length,catalogTotal:o.length,catalogPublished:o.filter(c=>c.published).length}}function wc(e){const t=["spotify","apple","youtubeMusic","youtube","tidal","amazon"],s={};if(!e||typeof e!="object")return s;for(const a of t){const i=String(e[a]||"").trim();(i.startsWith("http://")||i.startsWith("https://"))&&(s[a]=i.slice(0,500))}return s}function rs({publishedOnly:e=!1,types:t=null,includeUnpublishedForAdmin:s=!1}={}){let a=h.catalog||[];if(e?a=a.filter(i=>i.published):s||(a=a.filter(i=>i.published)),t&&t.length){const i=new Set(t);a=a.filter(n=>i.has(n.type))}return[...a].sort((i,n)=>(n.createdAt||0)-(i.createdAt||0))}function Rp(e){var a;if(!ee())return{error:"forbidden"};const s={id:e.id||"cat_"+Date.now().toString(36),type:e.type,title:String(e.title||"").trim().slice(0,120),artist:String(e.artist).trim().slice(0,80),coverRef:e.coverRef||"",mediaRef:e.mediaRef||"",youtube:String(e.youtube||"").trim(),embed:String(e.embed||"").trim(),streamingLinks:wc(e.streamingLinks),published:!!e.published,createdAt:Date.now(),updatedAt:Date.now(),createdBy:((a=h.user)==null?void 0:a.id)||null};return s.title?["song","album","video","picture"].includes(s.type)?(h={...h,catalog:[s,...h.catalog||[]]},D(h),s):{error:"type"}:{error:"title"}}function Sc(e,t){if(!ee())return{error:"forbidden"};let s=null;const a=(h.catalog||[]).map(i=>{if(i.id!==e)return i;const n={...i,...t,id:i.id,updatedAt:Date.now()};return t&&Object.prototype.hasOwnProperty.call(t,"streamingLinks")&&(n.streamingLinks=wc(t.streamingLinks)),s=n,s});return s?(h={...h,catalog:a},D(h),s):{error:"missing"}}function Np(e,t){return Sc(e,{published:!!t})}function Bp(e){if(!ee())return{error:"forbidden"};const t=(h.catalog||[]).filter(s=>s.id!==e);return h={...h,catalog:t},D(h),!0}function Ro(e,t={}){const s=h.user;if(!s)return{error:"signin"};if(h.live&&!h.live.endedAt)return{error:"already_live",live:h.live};const a={id:"live_"+Date.now().toString(36),hostId:s.id,hostName:s.username,title:(e||"DBS Live · TEST MODE").trim().slice(0,80),category:t.category||"",permissions:t.permissions||null,startedAt:Date.now(),viewers:0,giftsTotal:0,tipsTotal:0,giftLog:[],chat:[{id:"sys1",userId:"system",username:"DBS",text:"Welcome · Follow DatBoiSkeet · TEST MODE (no real stream)",at:Date.now()}],endedAt:null};return h={...h,live:a},D(h),a}function Kp(){if(!h.live||h.live.endedAt)return h.live;const e={...h.live,endedAt:Date.now()},t=[e,...h.liveHistory||[]].slice(0,20);return h={...h,live:e,liveHistory:t},D(h),e}function jp(e){const t=h.user;if(!t)return{error:"signin"};if(!h.live||h.live.endedAt)return{error:"offline"};const s={id:"lc_"+Date.now().toString(36),userId:t.id,username:t.username,text:String(e||"").trim().slice(0,280),at:Date.now()};if(!s.text)return{error:"empty"};const a={...h.live,chat:[...h.live.chat||[],s]};return h={...h,live:a},D(h),s}function Fp({kind:e="tip",amount:t=1,label:s=""}={}){var p;const a=h.user;if(!a)return{error:"signin"};if(!h.live||h.live.endedAt)return{error:"offline"};const i=Math.max(.5,Number(t)||1),n=e==="gift"?"gift":"tip",o=((p=h.wallet)==null?void 0:p.balance)||0;let r=h.wallet||{balance:0,history:[]};o>=i&&(r={balance:+(o-i).toFixed(2),history:[...r.history||[],{at:Date.now(),amount:-i,note:`Live ${n} · ${h.live.title}`}]});const c={id:"lg_"+Date.now().toString(36),userId:a.id,username:a.username,kind:n,amount:i,label:(s||(n==="gift"?"🔥 Fire":"Tip")).slice(0,40),at:Date.now()},d={id:"lc_"+Date.now().toString(36)+"g",userId:a.id,username:a.username,text:n==="gift"?`sent ${c.label} ($${i.toFixed(2)}) · TEST MODE`:`tipped $${i.toFixed(2)} · TEST MODE`,at:Date.now(),support:!0},u={...h.live,giftsTotal:(h.live.giftsTotal||0)+(n==="gift"?i:0),tipsTotal:(h.live.tipsTotal||0)+(n==="tip"?i:0),giftLog:[...h.live.giftLog||[],c],chat:[...h.live.chat||[],d]};return h={...h,live:u,wallet:r},D(h),o>=i&&Rr({category:n==="gift"?"gifts":"tips",gross:i,note:`Live ${n} from @${a.username} · ${h.live.title}`,source:"live"}),{live:u,entry:c,wallet:h.wallet,creatorWallet:h.creatorWallet}}function Up(){return h.liveHistory||[]}const $c=[{pack:1,price:10,label:"1 song",save:0},{pack:2,price:25,label:"2 songs",save:0},{pack:3,price:45,label:"3 songs",save:5}];function ya(){return Array.isArray(h.liveSongRequests)?h.liveSongRequests:[]}function Gp(e){var s;const t=e||((s=h.live)==null?void 0:s.id);return t?ya().filter(a=>a.liveId===t):[]}function Pr(e){const t=[];for(const s of Gp(e))(s.titles||[]).forEach((a,i)=>{t.push({requestId:s.id,songIndex:i,title:a,status:s.songStatuses&&s.songStatuses[i]||"queued",username:s.username,userId:s.userId,pack:s.pack,price:s.price,at:s.at})});return t}function Vp({pack:e,titles:t}={}){var u;const s=h.user;if(!s)return{error:"signin"};if(!h.live||h.live.endedAt)return{error:"offline"};const a=$c.find(p=>p.pack===Number(e));if(!a)return{error:"bad_pack"};const i=(Array.isArray(t)?t:[]).map(p=>String(p||"").trim().slice(0,80)).filter(Boolean);if(i.length!==a.pack)return{error:"title_count",need:a.pack,got:i.length};const n=vm(a.price,`Song request ×${a.pack} · ${h.live.title} · TEST MODE`);if((n==null?void 0:n.error)==="insufficient")return{error:"insufficient",need:a.price,balance:Number(((u=h.wallet)==null?void 0:u.balance)||0)};const o={id:"lsr_"+Date.now().toString(36),liveId:h.live.id,hostId:h.live.hostId,userId:s.id,username:s.username,pack:a.pack,price:a.price,titles:i,songStatuses:i.map(()=>"queued"),status:"open",at:Date.now(),charged:a.price},r=[o,...ya()].slice(0,200),c={id:"lc_"+Date.now().toString(36)+"sr",userId:s.id,username:s.username,text:`requested ${a.pack} song${a.pack>1?"s":""} ($${a.price}) · TEST MODE`,at:Date.now(),support:!0},d={...h.live,chat:[...h.live.chat||[],c]};return h={...h,liveSongRequests:r,live:d},D(h),Rr({category:"tips",gross:a.price,note:`Song request ×${a.pack} from @${s.username} · ${h.live.title}`,source:"live_song_request"}),{ok:!0,entry:o,wallet:h.wallet,live:h.live}}function Ir(e,t,s){var v;const a=h.user;if(!a)return{error:"signin"};if(!["playing","played","skipped","queued"].includes(s))return{error:"bad_status"};const n=ya().findIndex(b=>b.id===e);if(n<0)return{error:"missing"};const o=ya()[n],r=h.live;if(!(r&&r.hostId===a.id&&r.id===o.liveId||a.id===o.hostId)&&!ee())return{error:"host_only"};const d=Number(t);if(!Number.isInteger(d)||d<0||d>=(o.titles||[]).length)return{error:"bad_index"};let u=[...o.songStatuses||o.titles.map(()=>"queued")];if(s==="playing"){const b=ya().map(y=>{if(y.liveId!==o.liveId)return y;const k=[...y.songStatuses||(y.titles||[]).map(()=>"queued")];let S=!1;for(let w=0;w<k.length;w++)k[w]==="playing"&&(k[w]="played",S=!0);if(!S)return y;const $=k.every(w=>w==="played"||w==="skipped");return{...y,songStatuses:k,status:$?"done":"open"}});h={...h,liveSongRequests:b},u=[...((v=h.liveSongRequests[n])==null?void 0:v.songStatuses)||u]}u[d]=s;const p=u.every(b=>b==="played"||b==="skipped"),m={...h.liveSongRequests[n],songStatuses:u,status:p?"done":"open"},g=[...h.liveSongRequests];return g[n]=m,h={...h,liveSongRequests:g},D(h),{ok:!0,entry:m}}function Hp(e,t){return Ir(e,t,"playing")}function zp(e,t){return Ir(e,t,"skipped")}function Wp(e,t){return Ir(e,t,"played")}const Mr=[{slug:"rose",name:"DBS Rose",coins:5,usd:.1,animation:"Rotating glossy rose and petals",tier:"small"},{slug:"big-love",name:"Big Love",coins:25,usd:.5,animation:"Pulsing luminous heart",tier:"small"},{slug:"turn-up",name:"Turn Up",coins:50,usd:1,animation:"Flame burst and DBS sparks",tier:"small"},{slug:"cash-rain",name:"Cash Rain",coins:150,usd:3,animation:"Stylized bills and confetti",tier:"mid"},{slug:"bottle-pop",name:"Bottle Pop",coins:300,usd:6,animation:"Bottle pop and confetti",tier:"mid"},{slug:"money-gun",name:"Money Gun",coins:750,usd:15,animation:"Stylized cash launcher",tier:"premium"},{slug:"diamond-drip",name:"Diamond Drip",coins:1500,usd:30,animation:"Rotating diamond",tier:"premium"},{slug:"foreign-whip",name:"Foreign Whip",coins:3e3,usd:60,animation:"Original luxury vehicle drives across screen",tier:"premium"},{slug:"helicopter",name:"Helicopter",coins:5e3,usd:100,animation:"Helicopter spotlight flyover",tier:"cinematic"},{slug:"private-jet",name:"Private Jet",coins:1e4,usd:200,animation:"Jet cinematic flyover",tier:"cinematic"},{slug:"dbs-crown",name:"DBS Crown",coins:25e3,usd:500,animation:"Gold diamond crown",tier:"cinematic"},{slug:"dbs-universe",name:"DBS Universe",coins:5e4,usd:1e3,animation:"Galaxy DBS logo reveal",tier:"cinematic"}],Ji=[{coins:100,usd:2},{coins:500,usd:10},{coins:1e3,usd:20},{coins:2500,usd:50},{coins:5e3,usd:100},{coins:1e4,usd:200}],Yp=750,Cn=80,No=20;function Qi(e){return{balance:Math.max(0,Number(e==null?void 0:e.balance)||0),history:Array.isArray(e==null?void 0:e.history)?e.history:[]}}function Xi(){return Qi(h.coins).balance}function Jp(){return Ji.map(e=>({...e}))}function Qp(){return Mr.map(e=>({...e}))}function Ec(e){const t=Ji.find(n=>n.coins===Number(e));if(!t)return{error:"bad_package"};const s=Qi(h.coins),a={at:Date.now(),amount:t.coins,note:`Bought ${t.coins} coins ($${t.usd}) · TEST MODE`,kind:"buy",packageCoins:t.coins,usd:t.usd},i={balance:s.balance+t.coins,history:[a,...s.history].slice(0,200)};return h={...h,coins:i},D(h),{ok:!0,coins:i,pack:t,entry:a}}function Lr(){return Array.isArray(h.liveGiftLedger)?h.liveGiftLedger:[]}function Xp(e){var s;const t=e||((s=h.live)==null?void 0:s.id);return t?Lr().filter(a=>a.liveId===t).map(a=>({id:a.id,liveId:a.liveId,giftSlug:a.giftSlug,giftName:a.giftName,coins:a.coins,usd:a.usd,fromUserId:a.fromUserId,fromUser:a.fromUser,at:a.at,animation:a.animation,tier:a.tier})):[]}function Zp(e=10,t=Date.now()){const s=Math.min(Math.max(1,Number(e)||10),10),a=new Date(t);a.setHours(0,0,0,0);const i=a.getTime(),n=new Date(t);n.setHours(23,59,59,999);const o=n.getTime(),r={};for(const c of Lr()){const d=Number(c.at||0);if(d<i||d>o)continue;const u=c.fromUserId||c.fromUser||"anon",p=r[u]||{userId:u,username:c.fromUser||u,usd:0,coins:0,gifts:0,lastSlug:c.giftSlug||"rose"};p.usd=+(p.usd+Number(c.usd||0)).toFixed(2),p.coins+=Number(c.coins||0),p.gifts+=1,p.username=c.fromUser||p.username,p.lastSlug=c.giftSlug||p.lastSlug,r[u]=p}return Object.values(r).sort((c,d)=>d.usd-c.usd||d.coins-c.coins||c.username.localeCompare(d.username)).slice(0,s)}function xc(e){let s=(qr(h.creatorWallet).earnings||[]).filter(a=>a.category==="gifts");return e&&(s=s.filter(a=>!a.hostId||a.hostId===e)),s.map(a=>({...a}))}function em({liveId:e,slug:t}={}){const s=h.user;if(!s)return{error:"signin"};const a=h.live;if(!a||a.endedAt)return{error:"offline"};if(e&&e!==a.id)return{error:"live_mismatch"};const i=Mr.find(E=>E.slug===t);if(!i)return{error:"bad_gift"};const n=Qi(h.coins);if(n.balance<i.coins)return{error:"insufficient",need:i.coins,balance:n.balance};const o=F(i.usd),r=0,c=o,d=F(c*Cn/100),u=F(c-d),p=Date.now(),m="lgift_"+p.toString(36)+"_"+Math.random().toString(36).slice(2,6),g={at:p,amount:-i.coins,note:`Gift ${i.name} · ${a.title} · TEST MODE`,kind:"gift",giftSlug:i.slug,liveId:a.id,usd:o},v={balance:n.balance-i.coins,history:[g,...n.history].slice(0,200)},b={id:m,liveId:a.id,hostId:a.hostId,giftSlug:i.slug,giftName:i.name,coins:i.coins,usd:o,fees:r,net:c,creatorShare:d,platformShare:u,dbsShare:u,creatorPct:Cn,dbsPct:No,fromUserId:s.id,fromUser:s.username,at:p,animation:i.animation,tier:i.tier,testModeNetAsListed:!0},y={id:m,userId:s.id,username:s.username,kind:"gift",giftSlug:i.slug,label:i.name,amount:o,coins:i.coins,at:p},k={id:"lc_"+p.toString(36)+"gf",userId:s.id,username:s.username,text:`sent ${i.name} (${i.coins} coins) · TEST MODE`,at:p,support:!0,giftSlug:i.slug},S={...a,giftsTotal:F((a.giftsTotal||0)+o),giftLog:[...a.giftLog||[],y],chat:[...a.chat||[],k]},$=[b,...Lr()].slice(0,500),w=qr(h.creatorWallet),P={id:"earn_"+p.toString(36)+"_"+Math.random().toString(36).slice(2,6),category:"gifts",label:"Live gifts",note:`Live gift ${i.name} from @${s.username} · ${a.title}`,gross:o,fees:r,net:c,creatorPct:Cn,dbsPct:No,creatorShare:d,dbsShare:u,source:"live_gift",giftSlug:i.slug,giftId:m,liveId:a.id,hostId:a.hostId,fromUserId:s.id,at:p,payoutId:null},T={...w,available:F(w.available+d),earnings:[P,...w.earnings||[]]},C={id:"gbpop_"+p.toString(36),liveId:a.id,fromUserId:s.id,fromUser:s.username,giftSlug:i.slug,giftName:i.name,coins:i.coins,usd:o,at:p,expiresAt:p+6e4};return h={...h,coins:v,live:S,liveGiftLedger:$,creatorWallet:T,liveGbChallengePop:C},D(h),{ok:!0,entry:b,viewerEntry:y,coins:v,live:S,earning:P,creatorWallet:T,challengePop:C}}const Ac=24*60*60*1e3,Bo=50;function Zi(e){return{app:e!=null&&e.app&&typeof e.app=="object"?e.app:null,liveByHost:e!=null&&e.liveByHost&&typeof e.liveByHost=="object"?{...e.liveByHost}:{},history:Array.isArray(e==null?void 0:e.history)?e.history:[]}}function xa(e,t=Date.now()){return!e||typeof e!="object"?!1:(Number(e.endsAt)||0)>t}function Ps(e){return e?{...e}:null}function Tc(e){return"goal_"+e+"_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,6)}function Dr(e,t){if(!t)return e;const s=[{...t,archivedAt:Date.now()},...e.history||[]].slice(0,40);return{...e,history:s}}function tm(e=Date.now()){return{id:Tc("app"),scope:"app",name:"PIKK daily community goal",targetAmount:50,raised:0,endsAt:e+Ac,createdAt:e}}function $i(e){return h={...h,dailyGoals:e},D(h),e}function Ei(e=Date.now()){let t=Zi(h.dailyGoals),s=!1;return t.app&&!xa(t.app,e)&&(t={...Dr(t,t.app),app:null},s=!0),xa(t.app,e)||(t={...t,app:tm(e)},s=!0),s&&$i(t),t.app&&t.app.name==="DBS daily community goal"&&(t={...t,app:{...t.app,name:"PIKK daily community goal"}},$i(t)),Ps(t.app)}function sm(e,t=Date.now()){var n,o;const s=e||((n=h.live)==null?void 0:n.hostId)||((o=h.user)==null?void 0:o.id)||null;if(!s)return null;let a=Zi(h.dailyGoals);const i=a.liveByHost[s]||null;if(i&&!xa(i,t)){const r={...a.liveByHost};return delete r[s],a={...Dr(a,i),liveByHost:r},$i(a),null}return Ps(xa(i,t)?i:null)}function Cc({name:e,targetAmount:t}={}){const s=h.user;if(!s)return{error:"signin"};const a=String(e||"").trim().slice(0,80),i=Number(t);if(!a)return{error:"bad_name"};if(!Number.isFinite(i)||i<=0)return{error:"bad_amount"};const n=Date.now();let o=Zi(h.dailyGoals);const r=o.liveByHost[s.id];r&&(o=Dr(o,r));const c={id:Tc("live"),scope:"live",hostId:s.id,hostName:s.username,name:a,targetAmount:F(i),raised:0,endsAt:n+Ac,createdAt:n};return o={...o,liveByHost:{...o.liveByHost,[s.id]:c}},$i(o),{ok:!0,goal:Ps(c)}}function xi(e,t,s={}){if(!h.user)return{error:"signin"};const i=Math.floor(Number(t));if(!Number.isFinite(i)||i<=0)return{error:"invalid_amount"};const n=String(e||"");if(!n)return{error:"unknown_goal"};const o=Date.now();let r=Zi(h.dailyGoals),c=null,d=null,u=null;if(r.app&&r.app.id===n)c="app",u=r.app;else for(const[T,C]of Object.entries(r.liveByHost))if(C&&C.id===n){c="live",d=T,u=C;break}if(!u)return{error:"unknown_goal"};if(!xa(u,o))return{error:"expired"};const p=Number(u.targetAmount)||0,m=Number(u.raised)||0;if(u.completedAt||p>0&&m>=p)return{error:"completed",goal:Ps(u)};let g=i;if(p>0){const T=Math.max(0,F(p-m)),C=Math.ceil(T*Bo);if(C<=0)return{error:"completed",goal:Ps(u)};g>C&&(g=C)}const v=Qi(h.coins);if(v.balance<g)return{error:"insufficient",need:g,balance:v.balance};const b=F(g/Bo),y=F(m+b),k=p>0&&y>=p?o:u.completedAt,S={...u,raised:p>0?Math.min(y,F(p)):y,...k?{completedAt:k}:{}},$=String((s==null?void 0:s.message)||"").trim().slice(0,180),w={at:o,amount:-g,note:`Goal donate · ${u.name} · $${b.toFixed(2)} · TEST MODE`,kind:"goal",goalId:u.id,...$?{message:$}:{},usd:b},P={balance:v.balance-g,history:[w,...v.history].slice(0,200)};return c==="app"?r={...r,app:S}:r={...r,liveByHost:{...r.liveByHost,[d]:S}},h={...h,dailyGoals:r,coins:P},D(h),{ok:!0,goal:Ps(S),coins:P,donated:{coins:g,usd:b,requested:i,message:$}}}function am(e){const t=h.user,s={id:"brand_"+Date.now().toString(36),brand:String(e.brand||"").trim().slice(0,80),contact:String(e.contact||"").trim().slice(0,120),email:String(e.email||"").trim().slice(0,120),campaign:String(e.campaign||"sponsored_post").trim().slice(0,40),budget:String(e.budget||"").trim().slice(0,40),pitch:String(e.pitch||"").trim().slice(0,500),url:String(e.url||"").trim().slice(0,300),applicantUserId:(t==null?void 0:t.id)||null,status:"pending",at:Date.now()};return!s.brand||!s.email?{error:"required"}:(h={...h,brandApps:[s,...h.brandApps]},D(h),s)}function im(e,t){if(!["pending","approved","rejected"].includes(t))return{error:"bad_status"};const a=h.brandApps.map(i=>i.id===e?{...i,status:t,reviewedAt:Date.now()}:i);return h={...h,brandApps:a},D(h),a.find(i=>i.id===e)}function Ko(e){const t=h.user,s={id:"list_"+Date.now().toString(36),title:String(e.title||"").trim().slice(0,80),brand:String(e.brand||"").trim().slice(0,80),blurb:String(e.blurb||"").trim().slice(0,280),url:String(e.url||"").trim().slice(0,300),disclosure:String(e.disclosure||"Paid partnership · TEST MODE").trim().slice(0,120),brandAppId:e.brandAppId||null,createdBy:(t==null?void 0:t.id)||null,active:!0,at:Date.now()};return!s.title||!s.brand?{error:"required"}:(h={...h,listings:[s,...h.listings||[]]},D(h),s)}function nm(e,t){const s=(h.listings||[]).map(a=>a.id===e?{...a,active:!!t}:a);return h={...h,listings:s},D(h),s.find(a=>a.id===e)}function rm({activeOnly:e=!1}={}){const t=h.listings||[];return e?t.filter(s=>s.active):t}function om(e){var s;return[((s=h.user)==null?void 0:s.id)||"guest",e].sort().join("__")}function _r(){const e=h.user;return e?Object.values(h.threads||{}).filter(t=>{var s;return(s=t.participants)==null?void 0:s.includes(e.id)}).sort((t,s)=>(s.updatedAt||0)-(t.updatedAt||0)):[]}function Ai(e){const t=h.user;if(!t||!e||e.muted||e.blocked)return 0;const s=e.lastReadAt||0;return(e.messages||[]).filter(a=>a.from!==t.id&&(a.at||0)>s).length}function Dt(){return _r().reduce((e,t)=>e+Ai(t),0)}function jo(e){const t=h.user;if(!t||!e)return null;const s=h.threads[e];if(!s||!(s.participants||[]).includes(t.id))return null;const a={...s,lastReadAt:Date.now()};h={...h,threads:{...h.threads,[a.id]:a},demoUnreadSeeded:!0},D(h);try{typeof window<"u"&&window.dispatchEvent&&window.dispatchEvent(new CustomEvent("dbs:messages-unread",{detail:{count:Dt()}}))}catch{}return h.threads[a.id]}function Or(){var d;const e=h.user;if(!e)return{seeded:!1};if(Ka(),h.demoUnreadSeeded)return{seeded:!1,count:Dt(),once:!0};if(Dt()>0)return h={...h,demoUnreadSeeded:!0},D(h),{seeded:!1,count:Dt()};const t="maya",s=(((d=h.profiles)==null?void 0:d.maya)||{}).username||"MayaBeats",a=ka(t,s);if(a.error)return a;const i=h.threads[a.id];if((i.messages||[]).some(u=>u.from!==e.id)){const u=(i.messages||[]).filter(b=>b.from!==e.id).map(b=>b.at||0),p=i.lastReadAt||0;if(p>=Math.max(...u,0)||p>0)return h={...h,demoUnreadSeeded:!0},D(h),{seeded:!1,count:Dt()};const g=Math.min(...u),v={...i,lastReadAt:Math.max(0,g-1)};return h={...h,threads:{...h.threads,[v.id]:v},demoUnreadSeeded:!0},D(h),{seeded:!0,count:Dt()}}const o=Date.now(),r=[{id:"m_demo_unread_1",from:t,fromName:s,text:"Yo — drop coming Friday. You in for the listening party?",at:o-1e3*60*12},{id:"m_demo_unread_2",from:t,fromName:s,text:"Also sent a beat pack in the vault 🔥",at:o-1e3*60*5}],c={...i,messages:[...i.messages||[],...r],updatedAt:o-1e3*60*5,lastReadAt:0,request:!1};return h={...h,threads:{...h.threads,[c.id]:c},demoUnreadSeeded:!0},D(h),{seeded:!0,count:Dt()}}function Pc(e){return(h.threads||{})[e]||null}function Ic(e){var a;const t=h.user;if(!t||!e)return!1;const s=(a=h.profiles)==null?void 0:a[e];return s?(t.following||[]).includes(e)&&(s.following||[]).includes(t.id):!1}function Aa(e){var a,i;if(!e||e.kind==="group")return"";const t=e.peerHandle||((i=(a=h.profiles)==null?void 0:a[e.peerId])==null?void 0:i.handle)||"",s=String(t).trim().replace(/^@/,"");return/^[A-Za-z0-9_]{3,30}$/.test(s)?s:""}function ka(e,t,{peerHandle:s}={}){const a=h.user;if(!a)return{error:"signin"};const i=om(e);let n=h.threads[i];if(n){if(!n.peerHandle&&n.kind!=="group"){const o=Aa({...n,peerHandle:s||""});o&&(n={...n,peerHandle:o},h={...h,threads:{...h.threads,[i]:n}},D(h))}}else{const o=e==="dbs"||Ic(e);n={id:i,kind:"dm",participants:[a.id,e],peerId:e,peerName:t||e,peerHandle:"",messages:[],updatedAt:Date.now(),request:!o,muted:!1,blocked:!1},n.peerHandle=Aa({...n,peerHandle:s||""}),h={...h,threads:{...h.threads,[i]:n}},D(h)}return n}function lm(e,t,s,{priority:a=!1}={}){const i=h.user;if(!i)return{error:"signin"};const n=String(s||"").trim().slice(0,500);if(!n)return{error:"empty"};const o=ka(e,t);if(o.error)return o;const r={id:"m_"+Date.now().toString(36),from:i.id,fromName:i.username,text:n,at:Date.now(),priority:!!a},c={...h.threads[o.id],messages:[...h.threads[o.id].messages||[],r],updatedAt:Date.now(),peerName:t||h.threads[o.id].peerName};if(h={...h,threads:{...h.threads,[c.id]:c}},a){const d=h.wallet||{balance:0,history:[]};h={...h,wallet:{balance:d.balance,history:[...d.history||[],{at:Date.now(),amount:0,note:"Priority message · TEST MODE $2.99 (not charged)"}]}}}return D(h),{thread:h.threads[c.id],message:r}}function Ka(){const e={...h.profiles||{}};let t=!1;e.maya||(e.maya={id:"maya",username:"MayaBeats",bio:"Creator · beats & live demos",avatar:"",followers:[],following:["dbs"],verified:!1},t=!0),e.fanjay||(e.fanjay={id:"fanjay",username:"FanJay",bio:"Day-one fan · playlist curator",avatar:"",followers:[],following:["dbs"],verified:!1},t=!0);const s=h.user;if(s){const a={...e.maya},i=new Set(a.following||[]),n=new Set(a.followers||[]);i.has(s.id)||(i.add(s.id),t=!0),n.has(s.id)||(n.add(s.id),t=!0),a.following=[...i],a.followers=[...n],e.maya=a;let o=s;(s.following||[]).includes("maya")||(o={...s,following:[...s.following||[],"maya"]},t=!0),t&&(h={...h,user:o,profiles:e},$t(o),D(h))}else t&&(h={...h,profiles:e},D(h));return[{id:"dbs",username:"DatBoiSkeet",team:!0,bio:(h.profiles.dbs||{}).bio||""},{id:"maya",username:h.profiles.maya.username,team:!1,bio:h.profiles.maya.bio},{id:"fanjay",username:h.profiles.fanjay.username,team:!1,bio:h.profiles.fanjay.bio}]}function cm(e,t=[]){const s=h.user;if(!s)return{error:"signin"};const a=String(e).trim().slice(0,60)||"Group",i=[...new Set([s.id,...t.filter(Boolean)])],n=a.toLowerCase().replace(/\W+/g,"_").slice(0,24)||"group",o=n==="dbs_fans"?"group_dbs_fans":"group_"+n+"_"+String(s.id).slice(-4);let r=h.threads[o];if(!r)r={id:o,kind:"group",peerId:o,peerName:a,participants:i,memberIds:i,messages:[],updatedAt:Date.now(),muted:!1,blocked:!1},h={...h,threads:{...h.threads,[o]:r}},D(h);else if(s&&!(r.participants||[]).includes(s.id)){const c=[...new Set([...r.participants||[],s.id])],d=[...new Set([...r.memberIds||c,s.id])];r={...r,participants:c,memberIds:d},h={...h,threads:{...h.threads,[o]:r}},D(h)}return h.threads[o]}function dm(){return h.user?(Ka(),cm("DBS Fans",["dbs","maya","fanjay"])):{error:"signin"}}function um(e,t){const s=h.user;if(!s)return{error:"signin"};const a=h.threads[e];if(!a||a.kind!=="group")return{error:"not_group"};if(!(a.participants||[]).includes(s.id))return{error:"forbidden"};const i=String(t||"").trim().slice(0,500);if(!i)return{error:"empty"};const n={id:"m_"+Date.now().toString(36),from:s.id,fromName:s.username,text:i,at:Date.now(),priority:!1},o={...a,messages:[...a.messages||[],n],updatedAt:Date.now()};return h={...h,threads:{...h.threads,[o.id]:o}},D(h),{thread:h.threads[o.id],message:n}}function Pn(e,t={}){const s=h.threads[e];if(!s)return{error:"missing"};const a={...s,muted:t.muted!==void 0?!!t.muted:!!s.muted,blocked:t.blocked!==void 0?!!t.blocked:!!s.blocked,reportedAt:t.report?Date.now():s.reportedAt||null};return h={...h,threads:{...h.threads,[a.id]:a}},D(h),a}function Fo(e={}){const t={...h.messagePrefs||{allowDMs:!0,allowRequests:!0},...e};return h={...h,messagePrefs:t},D(h),t}const ss={gifts:{creatorPct:80,dbsPct:20,label:"Live gifts"},tips:{creatorPct:90,dbsPct:10,label:"Tips"},subscriptions:{creatorPct:85,dbsPct:15,label:"Subscriptions"},paid_content:{creatorPct:85,dbsPct:15,label:"Paid content"},referrals:{creatorPct:85,dbsPct:15,label:"Referrals"},clippers:{creatorPct:80,dbsPct:20,label:"Clippers"},sponsorships:{creatorPct:80,dbsPct:20,label:"Sponsorships"},merch:{creatorPct:85,dbsPct:15,label:"Merch / affiliate"}},pm=[{category:"gifts",gross:40,note:"Live gifts · demo week"},{category:"tips",gross:22.5,note:"Live tips · demo week"},{category:"subscriptions",gross:29.99,note:"PIKK+ fan sub · demo"},{category:"referrals",gross:15,note:"Refer & Earn milestone · demo"},{category:"clippers",gross:50,note:"Clippers campaign payout · demo"},{category:"sponsorships",gross:100,note:"Sponsored livestream · demo"},{category:"merch",gross:35,note:"Foreign X-Change affiliate · demo"}];function F(e){return Math.round(Number(e)*100)/100}function qr(e){const t=ba().creatorWallet;return!e||typeof e!="object"?{...t}:{...t,...e,available:F(e.available??0),holds:F(e.holds??0),threshold:Number(e.threshold)>0?Number(e.threshold):25,verification:e.verification==="demo_verified"?"demo_verified":"demo_unverified",earnings:Array.isArray(e.earnings)?e.earnings:[],payouts:Array.isArray(e.payouts)?e.payouts:[]}}function Vt(){const e=qr(h.creatorWallet);return h.creatorWallet!==e&&(h={...h,creatorWallet:e}),e}function Mc({category:e,gross:t,note:s,source:a="demo",at:i=Date.now()}){const n=ss[e]||ss.tips,o=F(Math.max(0,Number(t)||0)),r=F(o*.029+(o>0?.3:0)),c=F(Math.max(0,o-r)),d=F(c*n.creatorPct/100),u=F(c-d);return{id:"earn_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,6),category:e,label:n.label,note:String(s||n.label).slice(0,120),gross:o,fees:r,net:c,creatorPct:n.creatorPct,dbsPct:n.dbsPct,creatorShare:d,dbsShare:u,source:a,at:i,payoutId:null}}function mm(){return{...ss}}function Ta(){return Vt()}function Rr(e){const t=Mc(e),s=Vt(),a={...s,available:F(s.available+t.creatorShare),earnings:[t,...s.earnings||[]]};return h={...h,creatorWallet:a},D(h),t}function Lc({force:e=!1}={}){const t=Vt();if(!e&&(t.earnings||[]).length>0)return{skipped:!0,creatorWallet:t};const s=Date.now()-6*864e5,i=pm.map((r,c)=>Mc({category:r.category,gross:r.gross,note:r.note,source:"seed",at:s+c*36e5})).map((r,c)=>({...r,id:"earn_seed_"+c+"_"+r.category})),n=F(i.reduce((r,c)=>r+c.creatorShare,0)),o={...t,available:e?n:F(t.available+n),earnings:e?i:[...i,...t.earnings||[]],holds:e?0:t.holds,payouts:e?[]:t.payouts};return e&&(o.available=n,o.holds=0,o.payouts=[],o.earnings=i),h={...h,creatorWallet:o},D(h),{seeded:i.length,creatorWallet:o}}function hm({amount:e}={}){const t=Vt(),s=(t.payouts||[]).find(m=>m.status==="pending");if(s)return{error:"pending_exists",pending:s};const a=F(t.available);if(a<t.threshold)return{error:"below_threshold",available:a,threshold:t.threshold};const i=e!=null?F(e):a;if(i<=0||i>a)return{error:"bad_amount"};const n=(t.earnings||[]).filter(m=>!m.payoutId).sort((m,g)=>m.at-g.at),o=[];let r=0;for(const m of n){const g=F(m.creatorShare);if(!(g<=0)&&!(F(r+g)>i)&&(o.push(m.id),r=F(r+g),r>=i))break}if(!o.length){const m=n.find(g=>F(g.creatorShare)>0);if(!m)return{error:"no_earnings"};if(F(m.creatorShare)>a)return{error:"bad_amount"};o.push(m.id),r=F(m.creatorShare)}const c=r,d={id:"po_"+Date.now().toString(36),amount:c,status:"pending",at:Date.now(),earningIds:o,note:"TEST MODE payout request · not real money"},u=(t.earnings||[]).map(m=>o.includes(m.id)?{...m,payoutId:d.id}:m),p={...t,available:F(a-c),holds:F(t.holds+c),earnings:u,payouts:[d,...t.payouts||[]]};return h={...h,creatorWallet:p},D(h),d}function fm(e,t){if(!["pending","completed","rejected"].includes(t))return{error:"bad_status"};const a=Vt(),i=(a.payouts||[]).find(u=>u.id===e);if(!i)return{error:"missing"};if(i.status!=="pending"&&t!=="pending")return{error:"already_final",payout:i};let n=a.available,o=a.holds,r=a.earnings||[];if(i.status==="pending"&&t==="completed")o=F(Math.max(0,o-i.amount));else if(i.status==="pending"&&t==="rejected"){o=F(Math.max(0,o-i.amount)),n=F(n+i.amount);const u=new Set(i.earningIds||[]);r=r.map(p=>u.has(p.id)?{...p,payoutId:null}:p)}const c=a.payouts.map(u=>u.id===e?{...u,status:t,reviewedAt:Date.now()}:u),d={...a,available:n,holds:o,earnings:r,payouts:c};return h={...h,creatorWallet:d},D(h),c.find(u=>u.id===e)}function gm(e){const s={...Vt(),verification:e?"demo_verified":"demo_unverified"};return h={...h,creatorWallet:s},D(h),s}function Nr(){const e=Vt(),t={};for(const s of Object.keys(ss))t[s]={category:s,label:ss[s].label,creatorPct:ss[s].creatorPct,dbsPct:ss[s].dbsPct,gross:0,fees:0,net:0,creatorShare:0,dbsShare:0,count:0};for(const s of e.earnings||[]){const a=t[s.category]||(t[s.category]={category:s.category,label:s.label||s.category,creatorPct:s.creatorPct,dbsPct:s.dbsPct,gross:0,fees:0,net:0,creatorShare:0,dbsShare:0,count:0});a.gross=F(a.gross+s.gross),a.fees=F(a.fees+s.fees),a.net=F(a.net+s.net),a.creatorShare=F(a.creatorShare+s.creatorShare),a.dbsShare=F(a.dbsShare+s.dbsShare),a.count+=1}return Object.values(t)}function Xn(e=5,t="Demo credit"){const s=h.wallet||{balance:0,history:[]},a=Number(s.balance||0)+Number(e),i=[...s.history||[],{at:Date.now(),amount:Number(e),note:t}];return h={...h,wallet:{balance:a,history:i}},D(h),h.wallet}function vm(e,t="Demo spend"){const s=h.wallet||{balance:0,history:[]},a=Number(e);if(Number(s.balance||0)<a)return{error:"insufficient"};const i=Number(s.balance||0)-a,n=[...s.history||[],{at:Date.now(),amount:-a,note:t}];return h={...h,wallet:{balance:i,history:n}},D(h),h.wallet}function z(e,t){return String(e||"").toLowerCase().includes(t)}function bm(e){const t=String(e||"").trim().toLowerCase(),s={query:String(e||"").trim(),posts:[],profiles:[],music:[],videos:[],lives:[],products:[],pictures:[]};if(!t)return s;const a=(h.posts||[]).filter(m=>z(m.text,t)||z(m.username,t)),i=Object.values(h.profiles||{}).filter(m=>z(m.username,t)||z(m.bio,t));if(h.user){const m=h.user;(z(m.username,t)||z(m.bio,t))&&(i.find(g=>g.id===m.id)||i.push(m))}const n=(h.catalog||[]).filter(m=>m.published),o=n.filter(m=>(m.type==="song"||m.type==="album")&&(z(m.title,t)||z(m.artist,t)||z(m.type,t))),r=n.filter(m=>m.type==="video"&&(z(m.title,t)||z(m.artist,t)||z("video",t))),c=n.filter(m=>m.type==="picture"&&(z(m.title,t)||z(m.artist,t)||z("picture",t))),d=[],u=h.live;u&&!u.endedAt&&(z(u.title,t)||z(u.hostName,t)||z("live",t))&&d.push({...u,status:"live"}),(h.liveHistory||[]).forEach(m=>{(z(m.title,t)||z(m.hostName,t)||z("live",t))&&d.push({...m,status:"ended"})});const p=(h.listings||[]).filter(m=>m.active!==!1&&(z(m.title,t)||z(m.brand,t)||z(m.blurb,t)||z("marketplace",t)||z("product",t)));return{query:String(e||"").trim(),posts:a,profiles:i,music:o,videos:r,lives:d,products:p,pictures:c}}function ym(e=8){const t=h.likes||{},s=(h.posts||[]).map(r=>({kind:"post",id:r.id,title:(r.text||"").slice(0,72)||"Post",subtitle:"@"+(r.username||"creator"),href:"#/posts",score:(t[r.id]||[]).length,image:r.image||""})).sort((r,c)=>c.score-r.score||(c.id>r.id?1:-1)),a=[{kind:"music",id:"trend_music",title:"Long Story Short",subtitle:"Coming Soon · Music",href:"#/music",score:3,image:"/music/01_Long_Story_Short_Coming_Soon.jpg"},{kind:"video",id:"trend_video",title:"Dirty Money ft. Lil Baby",subtitle:"Official MV",href:"#/videos",score:3,image:""},{kind:"live",id:"trend_live",title:"Go live on DBS",subtitle:"Creators · Live",href:"#/live",score:2,image:""},{kind:"market",id:"trend_mkt",title:"Sponsored Marketplace",subtitle:"Brand ads · demo",href:"#/marketplace",score:2,image:""},{kind:"spotlight",id:"trend_spot",title:"24/7 Spotlight",subtitle:"Stage · Discover",href:"#/spotlight",score:1,image:""}],i=h.live;return i&&!i.endedAt&&a.unshift({kind:"live",id:"trend_live_now",title:i.title||"Live now",subtitle:"@"+(i.hostName||"creator")+" · LIVE",href:"#/live",score:99,image:""}),(h.catalog||[]).filter(r=>r.published).slice(0,3).forEach(r=>{const c=r.type==="video"?"#/videos":r.type==="picture"?"#/home":"#/music";a.push({kind:r.type,id:"trend_cat_"+r.id,title:r.title,subtitle:(r.artist||"Admin")+" · From Admin",href:c,score:4,image:r.coverRef&&!String(r.coverRef).startsWith("idb:")?r.coverRef:""})}),[...s,...a].sort((r,c)=>c.score-r.score).slice(0,e)}function km(){const e=Object.values(h.profiles||{}).map(t=>({id:t.id,username:t.username,bio:t.bio||"",avatar:t.avatar||"",verified:!!t.verified,followers:(t.followers||[]).length}));return h.user&&!e.find(t=>t.id===h.user.id)&&e.push({id:h.user.id,username:h.user.username,bio:h.user.bio||"",avatar:h.user.avatar||"",verified:!!h.user.verified,followers:(h.user.followers||[]).length}),e.sort((t,s)=>s.followers-t.followers||t.username.localeCompare(s.username))}const en=6e4,Br=24*60*60*1e3,wm=Object.freeze({voteSeconds:10}),Ca=wm.voteSeconds*1e3,Dc=Object.freeze(["test-viewer-1","test-viewer-2","test-viewer-3"]),In=10;function Sm(e){return Number(e)+Br}function $m(e=Date.now()){const t=new Date(e);return t.setHours(23,59,59,999),t.getTime()}function Em(e=Date.now()){const t=new Date(e);return t.setHours(0,0,0,0),t.getTime()}const Kr=[{id:"streamer_maya",name:"MayaBeats",bio:"Test streamer · live now",live:!0},{id:"streamer_jay",name:"JayOnAir",bio:"Test streamer · live now",live:!0}];function Pa(e,t=h){return e?Kr.some(s=>s.id===e&&s.live)?!0:!!(t.live&&!t.live.endedAt&&t.live.hostId===e):!1}function ye(){return h.giftBattles||{active:null,history:[],champions:[],prefs:{invitationsEnabled:!0}}}function ot(e){return h={...h,giftBattles:e},D(h),e}function jr(e,t=Date.now()){if(!e)return e;if(e.status==="active"){if(t<(e.endsAt||0))return e;const r=e.endsAt||t;e={...e,status:"voting",voteStartedAt:r,voteEndsAt:r+Ca,votesA:0,votesB:0,voters:[]}}if(e.status!=="voting"||t<(e.voteEndsAt||0))return e;const s=Number(e.votesA||0),a=Number(e.votesB||0);let i="tie",n=null,o=null;return s>a?(i="win",n=e.challenger.id,o=e.challenger.name):a>s&&(i="win",n=e.opponent.id,o=e.opponent.name),{...e,status:"ended",endedAt:e.voteEndsAt,result:i,winnerId:n,winnerName:o,scoreA:s,scoreB:a,championUntil:n?Sm(e.voteEndsAt):null}}function Fr(e,t=h){var a;const s=[...Dc,(a=t.user)==null?void 0:a.id].filter(Boolean);return[...new Set(s)].filter(i=>i!==e.challenger.id&&i!==e.opponent.id&&!Pa(i,t))}function xm(e){return{voted:(e.voters||[]).length,eligible:Fr(e).length}}function Am({viewerId:e,side:t}={}){let s=Ds();if(!s||s.status!=="voting")return{error:"not_voting"};if(!["challenger","opponent"].includes(t))return{error:"bad_side"};if(e===s.challenger.id||e===s.opponent.id||Pa(e))return{error:"streamer_cannot_vote"};if(!Fr(s).includes(e))return{error:"not_eligible"};if((s.voters||[]).includes(e))return{error:"already_voted"};const a={...s,votesA:s.votesA+(t==="challenger"?1:0),votesB:s.votesB+(t==="opponent"?1:0),voters:[...s.voters,e]};return ot({...ye(),active:a}),{battle:a}}function Tm(){return Kr.filter(e=>e.live).map(e=>({...e}))}function Ur(){return{invitationsEnabled:!0,...ye().prefs||{}}}function Cm(e={}){const t=ye(),s={...t.prefs,...e};return ot({...t,prefs:s})}function Ds(){const e=ye();let t=e.active;if(!t)return null;if(t.status==="active"||t.status==="voting"){const s=jr(t);if(s!==t&&s.status==="ended")return Gr(s);s.status==="voting"&&t.status==="active"&&ot({...e,active:s}),t=s}return t}function Gr(e){const t=ye(),s=[e,...(t.history||[]).filter(i=>i.id!==e.id)].slice(0,40);let a=t.champions||[];return e.winnerId&&(a=[{battleId:e.id,userId:e.winnerId,username:e.winnerName,score:e.winnerId===e.challenger.id?e.scoreA:e.scoreB,opponentScore:e.winnerId===e.challenger.id?e.scoreB:e.scoreA,endedAt:e.endedAt,championUntil:e.championUntil,mode:e.mode},...a.filter(n=>n.battleId!==e.id)].slice(0,30)),ot({...t,active:e,history:s,champions:a}),e}function Pm({opponentId:e}={}){const t=h.user;if(!t)return{error:"signin"};if(!Ur().invitationsEnabled)return{error:"invites_disabled"};if(!Pa(t.id))return{error:"not_streamer"};if(e===t.id)return{error:"self"};const a=Kr.find(r=>r.id===e&&r.live);if(!a||!Pa(a.id))return{error:"opponent_not_streamer"};const i=ye(),n=i.active;if(n&&["pending","active","voting"].includes(n.status))return{error:"battle_in_progress",battle:n};const o={id:"gb_"+Date.now().toString(36),status:"pending",mode:"streamer_vs_streamer",testMode:!0,liveId:h.live.id,liveTitle:h.live.title,challenger:{id:t.id,name:t.username},opponent:{id:a.id,name:a.name},createdAt:Date.now(),startedAt:null,endsAt:null,durationMs:en,scoreA:0,scoreB:0,giftA:0,giftB:0,votesA:0,votesB:0,voters:[],giftLog:[],result:null,winnerId:null,winnerName:null,endedAt:null,championUntil:null};return ot({...i,active:o}),{battle:o}}function Im({actorId:e}={}){var o;const t=ye(),s=t.active;if(!s||s.status!=="pending")return{error:"no_pending"};if(!Ur().invitationsEnabled)return{error:"invites_disabled"};const a=e||((o=h.user)==null?void 0:o.id);if(a!==s.opponent.id)return{error:"not_invitee"};if(!Pa(a))return{error:"not_streamer"};const i=Date.now(),n={...s,status:"active",startedAt:i,endsAt:i+(s.durationMs||en),scoreA:0,scoreB:0};return ot({...t,active:n}),{battle:n}}function Mm({actorId:e}={}){var n;const t=ye(),s=t.active;if(!s||s.status!=="pending")return{error:"no_pending"};if((e||((n=h.user)==null?void 0:n.id))!==s.opponent.id)return{error:"not_invitee"};const a={...s,status:"declined",endedAt:Date.now(),result:"declined"},i=[a,...t.history||[]].slice(0,40);return ot({...t,active:null,history:i}),{battle:a}}function Lm(){const e=ye(),t=e.active;return t&&["pending","active","voting"].includes(t.status)?{error:"still_running",battle:t}:(ot({...e,active:null}),{ok:!0})}function _c(e=Date.now()){const t=h.liveGbChallengePop;return t?t.expiresAt&&e>t.expiresAt?(h={...h,liveGbChallengePop:null},D(h),null):!h.live||h.live.endedAt||t.liveId&&t.liveId!==h.live.id?null:{...t}:null}function Uo(e){const t=h.liveGbChallengePop;return t?e&&t.id!==e?{error:"mismatch"}:(h={...h,liveGbChallengePop:null},D(h),{ok:!0}):{ok:!0}}function Dm({side:e="challenger",kind:t="gift",amount:s=2,label:a=""}={}){const i=h.user;if(!i)return{error:"signin"};let n=Ds();if(!n||n.status!=="active")return{error:"no_active"};if(n=ye().active,!n||n.status!=="active")return{error:"ended"};if(!["challenger","opponent"].includes(e))return{error:"bad_side"};const o=Number(s);if(!(o>0))return{error:"bad_amount"};const r=e==="opponent",c=r?n.opponent:n.challenger,d=t==="tip"?"tip":"gift",u={id:"gbg_"+Date.now().toString(36)+"_"+(n.giftLog||[]).length,side:e,toStreamerId:c.id,fromUserId:i.id,fromUsername:i.username,kind:d,amount:o,label:(a||(d==="gift"?"TEST gift":"TEST tip")).slice(0,40),testMode:!0,at:Date.now()},p=Number(n.giftA||0)+(r?0:o),m=Number(n.giftB||0)+(r?o:0);let g={...n,giftA:+p.toFixed(2),giftB:+m.toFixed(2),giftLog:[...n.giftLog||[],u]};return g=jr(g),g.status==="ended"?Gr(g):ot({...ye(),active:g}),{battle:g,entry:u}}function Vr(){const e=ye(),t=e.active;if(!t||!["active","voting"].includes(t.status))return t;const s=jr(t);return s.status==="voting"&&t.status==="active"&&ot({...e,active:s}),s.status==="ended"&&t.status!=="ended"?Gr(s):s}function _m(e=20){return(ye().history||[]).slice(0,e)}function Om(e=Date.now()){const t=ye(),s=t.active;return s&&s.status==="ended"&&s.winnerId&&s.championUntil&&e<s.championUntil?{battleId:s.id,userId:s.winnerId,username:s.winnerName,score:s.winnerId===s.challenger.id?s.scoreA:s.scoreB,endedAt:s.endedAt,championUntil:s.championUntil,mode:s.mode}:(t.champions||[]).find(i=>i.championUntil&&e<i.championUntil)||null}function qm(e=15){var s;const t={};for(const a of ye().history||[]){if(a.result!=="win"||!a.winnerId)continue;const i=t[a.winnerId]||{userId:a.winnerId,username:a.winnerName,wins:0,points:0};i.wins+=1;const n=a.winnerId===((s=a.challenger)==null?void 0:s.id)?Number(a.scoreA||0):Number(a.scoreB||0);i.points=+(i.points+n).toFixed(2),i.username=a.winnerName||i.username,t[a.winnerId]=i}return Object.values(t).sort((a,i)=>i.wins-a.wins||i.points-a.points||a.username.localeCompare(i.username)).slice(0,e)}function Hr(e=In,t=Date.now()){var c;const s=Math.min(Math.max(1,Number(e)||In),In),a=Em(t),i=$m(t),n=new Set,o=[],r=d=>{if(!(d!=null&&d.userId)||!(d!=null&&d.username)||n.has(d.userId))return;const u=Number(d.endedAt||0);u<a||u>i||d.championUntil&&t>d.championUntil||(n.add(d.userId),o.push({userId:d.userId,username:d.username,score:Number(d.score||0),endedAt:u,championUntil:d.championUntil||i,battleId:d.battleId||d.id||null,mode:d.mode||"demo"}))};for(const d of ye().champions||[])if(r(d),o.length>=s)return o;for(const d of ye().history||[])if(!(d.result!=="win"||!d.winnerId)&&(r({userId:d.winnerId,username:d.winnerName,score:d.winnerId===((c=d.challenger)==null?void 0:c.id)?d.scoreA:d.scoreB,endedAt:d.endedAt,championUntil:d.championUntil||i,battleId:d.id,mode:d.mode}),o.length>=s))break;return o}const zr=4,Zn=[{id:"maya",username:"MayaBeats",bio:"Creator · beats & live demos"},{id:"fanjay",username:"FanJay",bio:"Day-one fan · playlist curator"},{id:"ria",username:"RiaLoops",bio:"Demo co-host · loops & hooks"},{id:"dez",username:"DezOnMic",bio:"Demo guest · freestyle nights"}];function Ve(){return h.multiGuest||{active:null,history:[]}}function lt(e){return h={...h,multiGuest:e},D(h),e}function ja(e,t){const s=[e,...t],a=s.length||1,i=Math.floor(100/a*100)/100,n={};let o=0;return s.forEach((r,c)=>{c===s.length-1?n[r]=+(100-o).toFixed(2):(n[r]=i,o=+(o+i).toFixed(2))}),n}function tn(){Ka();const e={...h.profiles||{}};let t=!1;for(const s of Zn)e[s.id]||(e[s.id]={id:s.id,username:s.username,bio:s.bio,avatar:"",followers:[],following:["dbs"],verified:!1},t=!0);return t&&(h={...h,profiles:e},D(h)),Zn.map(s=>{const a=h.profiles[s.id]||s;return{id:s.id,username:a.username||s.username,bio:a.bio||s.bio,followers:(a.followers||[]).length}})}function Rm(){return tn()}function Ia(){return Ve().active||null}function Nm(e=20){return(Ve().history||[]).slice(0,e)}function Bm(e){const t=h.user;if(!t)return{error:"signin"};const s=Ve();if(s.active&&!s.active.endedAt)return{error:"session_in_progress",session:s.active};const a=String(e||"").trim().slice(0,80)||"Multi-Guest Live";tn();const i={id:"mg_"+Date.now().toString(36),title:a,hostId:t.id,hostName:t.username,startedAt:Date.now(),endedAt:null,maxGuests:zr,guests:[],chat:[{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:"Multi-guest session started · TEST MODE · no camera / WebRTC",at:Date.now(),system:!0}],giftSplit:{mode:"equal",shares:{[t.id]:100},disclosed:!1,disclosedAt:null},broadcastReady:!1};return lt({...s,active:i}),{session:i}}function Km(e){var m;const t=h.user;if(!t)return{error:"signin"};const s=Ve(),a=s.active;if(!a||a.endedAt)return{error:"no_session"};if(a.hostId!==t.id)return{error:"host_only"};tn();const i=Zn.find(g=>g.id===e),n=(m=h.profiles)==null?void 0:m[e];if(!i&&!n)return{error:"unknown_guest"};if(e===t.id||e===a.hostId)return{error:"self"};const o=(a.guests||[]).find(g=>g.id===e);if(o&&(o.status==="invited"||o.status==="joined"))return{error:"already_invited",session:a};if((a.guests||[]).filter(g=>g.status==="joined"||g.status==="invited").length>=(a.maxGuests||zr))return{error:"full"};const c={id:e,username:(n==null?void 0:n.username)||(i==null?void 0:i.username)||e,status:"invited",muted:!1,invitedAt:Date.now(),joinedAt:null},d=[...(a.guests||[]).filter(g=>g.id!==e),c],u=[...a.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`Invited @${c.username} to the stage`,at:Date.now(),system:!0}].slice(-80),p={...a,guests:d,chat:u,broadcastReady:!1};return p.giftSplit={...p.giftSplit,disclosed:!1,disclosedAt:null,shares:ja(a.hostId,d.filter(g=>g.status==="joined").map(g=>g.id))},lt({...s,active:p}),{session:p,guest:c}}function jm(e){var u;const t=h.user;if(!t)return{error:"signin"};const s=Ve(),a=s.active;if(!a||a.endedAt)return{error:"no_session"};if(a.hostId!==t.id)return{error:"host_only"};const i=(a.guests||[]).map(p=>({...p})),n=i.findIndex(p=>p.id===e);if(n<0)return{error:"not_found"};if(i[n].status==="joined")return{session:a,guest:i[n]};if(i.filter(p=>p.status==="joined").length>=(a.maxGuests||zr))return{error:"full"};i[n]={...i[n],status:"joined",joinedAt:Date.now(),muted:!1};const r=i.filter(p=>p.status==="joined").map(p=>p.id),c=[...a.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`@${i[n].username} joined the stage`,at:Date.now(),system:!0}].slice(-80),d={...a,guests:i,chat:c,broadcastReady:!1,giftSplit:{mode:((u=a.giftSplit)==null?void 0:u.mode)||"equal",shares:ja(a.hostId,r),disclosed:!1,disclosedAt:null}};return lt({...s,active:d}),{session:d,guest:i[n]}}function Fm(e){var c;const t=h.user;if(!t)return{error:"signin"};const s=Ve(),a=s.active;if(!a||a.endedAt)return{error:"no_session"};if(a.hostId!==t.id)return{error:"host_only"};const i=(a.guests||[]).map(d=>d.id===e?{...d,status:"declined"}:d);if(!(a.guests||[]).some(d=>d.id===e))return{error:"not_found"};const n=((c=(a.guests||[]).find(d=>d.id===e))==null?void 0:c.username)||e,o=[...a.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`@${n} declined the invite`,at:Date.now(),system:!0}].slice(-80),r={...a,guests:i,chat:o};return lt({...s,active:r}),{session:r}}function Um(e){var d,u;const t=h.user;if(!t)return{error:"signin"};const s=Ve(),a=s.active;if(!a||a.endedAt)return{error:"no_session"};if(a.hostId!==t.id&&t.id!==e)return{error:"forbidden"};const i=(a.guests||[]).map(p=>p.id===e?{...p,status:"left",muted:!1}:p);if(!(a.guests||[]).some(p=>p.id===e))return{error:"not_found"};const n=((d=(a.guests||[]).find(p=>p.id===e))==null?void 0:d.username)||e,o=i.filter(p=>p.status==="joined").map(p=>p.id),r=[...a.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`@${n} left the stage`,at:Date.now(),system:!0}].slice(-80),c={...a,guests:i,chat:r,broadcastReady:!1,giftSplit:{mode:((u=a.giftSplit)==null?void 0:u.mode)||"equal",shares:ja(a.hostId,o),disclosed:!1,disclosedAt:null}};return lt({...s,active:c}),{session:c}}function Gm(e){var d,u;const t=h.user;if(!t)return{error:"signin"};const s=Ve(),a=s.active;if(!a||a.endedAt)return{error:"no_session"};if(a.hostId!==t.id)return{error:"host_only"};const i=(a.guests||[]).map(p=>p.id===e?{...p,status:"removed",muted:!1}:p);if(!(a.guests||[]).some(p=>p.id===e))return{error:"not_found"};const n=((d=(a.guests||[]).find(p=>p.id===e))==null?void 0:d.username)||e,o=i.filter(p=>p.status==="joined").map(p=>p.id),r=[...a.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:`Host removed @${n} from the stage`,at:Date.now(),system:!0}].slice(-80),c={...a,guests:i,chat:r,broadcastReady:!1,giftSplit:{mode:((u=a.giftSplit)==null?void 0:u.mode)||"equal",shares:ja(a.hostId,o),disclosed:!1,disclosedAt:null}};return lt({...s,active:c}),{session:c}}function Vm(e,t=!0){var d;const s=h.user;if(!s)return{error:"signin"};const a=Ve(),i=a.active;if(!i||i.endedAt)return{error:"no_session"};if(i.hostId!==s.id)return{error:"host_only"};const n=(i.guests||[]).map(u=>u.id===e&&u.status==="joined"?{...u,muted:!!t}:u);if(!(i.guests||[]).some(u=>u.id===e&&u.status==="joined"))return{error:"not_joined"};const o=((d=(i.guests||[]).find(u=>u.id===e))==null?void 0:d.username)||e,r=[...i.chat||[],{id:"c_"+Date.now().toString(36),userId:"system",username:"DBS",text:t?`Host muted @${o}`:`Host unmuted @${o}`,at:Date.now(),system:!0}].slice(-80),c={...i,guests:n,chat:r};return lt({...a,active:c}),{session:c}}function Hm(e){const t=h.user;if(!t)return{error:"signin"};const s=Ve(),a=s.active;if(!a||a.endedAt)return{error:"no_session"};const i=String(e||"").trim().slice(0,280);if(!i)return{error:"empty"};const n={id:"c_"+Date.now().toString(36),userId:t.id,username:t.username,text:i,at:Date.now()},o=[...a.chat||[],n].slice(-80),r={...a,chat:o};return lt({...s,active:r}),{session:r,message:n}}function da({mode:e="equal",shares:t=null,disclose:s=!1}={}){var m,g;const a=h.user;if(!a)return{error:"signin"};const i=Ve(),n=i.active;if(!n||n.endedAt)return{error:"no_session"};if(n.hostId!==a.id)return{error:"host_only"};const o=(n.guests||[]).filter(v=>v.status==="joined").map(v=>v.id),r=[n.hostId,...o];let c,d=e==="custom"?"custom":"equal";if(d==="equal")c=ja(n.hostId,o);else{c={};let v=0;for(const b of r){const y=Math.max(0,Number(t==null?void 0:t[b])||0);c[b]=+y.toFixed(2),v+=c[b]}if(v=+v.toFixed(2),Math.abs(v-100)>.05)return{error:"split_total",total:v,expected:100}}const u={mode:d,shares:c,disclosed:!!s||!!((m=n.giftSplit)!=null&&m.disclosed),disclosedAt:s?Date.now():((g=n.giftSplit)==null?void 0:g.disclosedAt)||null};s&&(u.disclosed=!0),s&&(u.disclosedAt=Date.now());const p={...n,giftSplit:u,broadcastReady:!!u.disclosed};return lt({...i,active:p}),{session:p}}function zm(){var e,t,s,a;return da({mode:((t=(e=Ia())==null?void 0:e.giftSplit)==null?void 0:t.mode)||"equal",shares:((a=(s=Ia())==null?void 0:s.giftSplit)==null?void 0:a.shares)||null,disclose:!0})}function Wm(){const e=h.user;if(!e)return{error:"signin"};const t=Ve(),s=t.active;if(!s||s.endedAt)return{error:"no_session"};if(s.hostId!==e.id)return{error:"host_only"};const a={...s,endedAt:Date.now(),broadcastReady:!1},i=[a,...(t.history||[]).filter(n=>n.id!==a.id)].slice(0,20);return lt({active:null,history:i}),{session:a}}const Oc=["song","album","video","live","app","interview"],Wr=["draft","active","paused","ended"];function fs(e){if(!e||typeof e!="object")return null;const t=e.fundSource==="third_party"?"third_party":"dbs",s=Oc.includes(e.promoteType)?e.promoteType:"app",a=Wr.includes(e.status)?e.status:"draft",i=Number(e.deadline)||0;return{id:String(e.id||""),title:String(e.title||"").slice(0,120),promoteType:s,budget:Math.max(0,Number(e.budget)||0),deadline:i,fundSource:t,managementFeePct:t==="third_party"?20:0,reward:String(e.reward||"").slice(0,200),status:a,participants:Array.isArray(e.participants)?e.participants:[],submissions:Array.isArray(e.submissions)?e.submissions:[],createdAt:Number(e.createdAt)||Date.now(),createdBy:e.createdBy||null}}function Fs(e){h={...h,missions:e},D(h)}function sn({status:e=null}={}){const t=(h.missions||[]).map(fs).filter(Boolean);if(!e)return t;const s=Array.isArray(e)?e:[e];return t.filter(a=>s.includes(a.status))}function Ym(e){return sn().find(t=>t.id===e)||null}function Jm(e={}){var r;const t=String(e.title||"").trim().slice(0,120);if(!t)return{error:"required"};const s=Oc.includes(e.promoteType)?e.promoteType:"app",a=e.fundSource==="third_party"?"third_party":"dbs";let i=e.deadline;if(typeof i=="string"&&i){const c=Date.parse(i);i=Number.isFinite(c)?c:Date.now()+7*864e5}else i=Number(i)||Date.now()+7*864e5;const n=Wr.includes(e.status)?e.status:"active",o=fs({id:"msn_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:t,promoteType:s,budget:Number(e.budget)||0,deadline:i,fundSource:a,reward:String(e.reward||"").trim().slice(0,200)||"Demo reward · TEST MODE",status:n,participants:[],submissions:[],createdAt:Date.now(),createdBy:((r=h.user)==null?void 0:r.id)||"demo_admin"});return Fs([o,...h.missions||[]]),o}function Qm(e,t){if(!Wr.includes(t))return{error:"bad_status"};let s=null;const a=(h.missions||[]).map(i=>{const n=fs(i);return!n||n.id!==e?i:(s={...n,status:t},s)});return s?(Fs(a),s):{error:"not_found"}}function Xm(e){const t=h.user;if(!t)return{error:"signin"};let s=null;const a=(h.missions||[]).map(i=>{const n=fs(i);if(!n||n.id!==e)return i;if(n.status!=="active")return s={error:"not_active",mission:n},i;if((n.participants||[]).some(c=>c.userId===t.id))return s={error:"already_joined",mission:n},i;const r={userId:t.id,username:t.username||"creator",joinedAt:Date.now(),score:0,referralCode:"REF-"+t.id.slice(0,6).toUpperCase()+"-"+Math.random().toString(36).slice(2,5).toUpperCase()};return s={...n,participants:[...n.participants||[],r]},s});return s?(s.error||Fs(a),s):{error:"not_found"}}function Zm(e,{proof:t=""}={}){const s=h.user;if(!s)return{error:"signin"};const a=String(t||"").trim().slice(0,400);if(!a)return{error:"required"};let i=null;const n=(h.missions||[]).map(o=>{const r=fs(o);if(!r||r.id!==e)return o;if(r.status!=="active")return i={error:"not_active",mission:r},o;if(!(r.participants||[]).some(p=>p.userId===s.id))return i={error:"not_joined",mission:r},o;const d={id:"sub_"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),userId:s.id,username:s.username||"creator",proof:a,at:Date.now(),status:"pending"},u=(r.participants||[]).map(p=>p.userId===s.id?{...p,score:(Number(p.score)||0)+10}:p);return i={...r,participants:u,submissions:[d,...r.submissions||[]]},i});return i?(i.error||Fs(n),i):{error:"not_found"}}function eh(e,t=5){const s=h.user;if(!s)return{error:"signin"};const a=Math.max(1,Math.min(50,Number(t)||5));let i=null;const n=(h.missions||[]).map(o=>{const r=fs(o);if(!r||r.id!==e)return o;if(!(r.participants||[]).some(u=>u.userId===s.id))return i={error:"not_joined",mission:r},o;const d=(r.participants||[]).map(u=>u.userId===s.id?{...u,score:(Number(u.score)||0)+a}:u);return i={...r,participants:d},i});return i?(i.error||Fs(n),i):{error:"not_found"}}function th(e){const t=Ym(e);return t?[...t.participants||[]].map(s=>({userId:s.userId,username:s.username,score:Number(s.score)||0,referralCode:s.referralCode||"",joinedAt:s.joinedAt,submissions:(t.submissions||[]).filter(a=>a.userId===s.userId).length})).sort((s,a)=>a.score-s.score||(s.joinedAt||0)-(a.joinedAt||0)):[]}function sh({force:e=!1}={}){if((h.missions||[]).length&&!e)return{skipped:!0,missions:sn()};const s=Date.now(),a=864e5,i=[{id:"msn_demo_song",title:"Push Long Story Short (clip challenge)",promoteType:"song",budget:2500,deadline:s+14*a,fundSource:"dbs",reward:"$50–$200 demo credits by rank · DBS-funded marketing",status:"active",participants:[{userId:"clipper_demo",username:"ClipQueen",joinedAt:s-2*a,score:42,referralCode:"REF-CLIP-AAA"},{userId:"dbs",username:"DatBoiSkeet",joinedAt:s-a,score:28,referralCode:"REF-DBS-001"}],submissions:[{id:"sub_demo1",userId:"clipper_demo",username:"ClipQueen",proof:"https://example.com/tiktok/lss-clip-1 · 12k views",at:s-a,status:"pending"}],createdAt:s-3*a,createdBy:"demo_admin"},{id:"msn_demo_live",title:"Boost Friday Night Live",promoteType:"live",budget:800,deadline:s+5*a,fundSource:"third_party",reward:"Share of $800 pot after 20% management fee",status:"active",participants:[],submissions:[],createdAt:s-a,createdBy:"demo_admin"},{id:"msn_demo_app",title:"Download DBS · invite 3 friends",promoteType:"app",budget:1200,deadline:s+30*a,fundSource:"dbs",reward:"Referral bonus stack · verified installs only",status:"active",participants:[],submissions:[],createdAt:s-5*a,createdBy:"demo_admin"},{id:"msn_demo_ended",title:"Ladies Only teaser push (ended)",promoteType:"video",budget:500,deadline:s-2*a,fundSource:"third_party",reward:"Completed · demo archive",status:"ended",participants:[{userId:"clipper_demo",username:"ClipQueen",joinedAt:s-10*a,score:90,referralCode:"REF-CLIP-OLD"}],submissions:[],createdAt:s-20*a,createdBy:"demo_admin"}].map(fs);return Fs(i),{seeded:i.length,missions:i}}const qc=60*1e3,Yr=60*1e3,Ma=2,an=3,nn=3,Fa=3,ah=["song","beat","music_video"],ih=[...ah,"freestyle"];function Rc(){const e=h.spotlight||{};return{nowPlaying:e.nowPlaying||null,queue:Array.isArray(e.queue)?e.queue:[],history:Array.isArray(e.history)?e.history:[],houseIndex:typeof e.houseIndex=="number"?e.houseIndex:0}}function $e(e){return h={...h,spotlight:e},D(h),e}function nh(e){return e==="freestyle"?"Live Freestyle":e==="beat"?"Beat":e==="music_video"?"Music Video":"Song"}function er(e,t="ended"){return e?{id:e.id,userId:e.userId,username:e.username,type:e.type,title:e.title,artist:e.artist,startedAt:e.startedAt,endedAt:Date.now(),extensions:e.extensions||0,playCount:e.playCount||1,reason:t}:null}function me(e=Date.now()){let t=Rc(),s=t.nowPlaying;if(!s)return rh(t,e);if(s.house)return t;if(s.type==="freestyle"&&s.endsAt&&e>=s.endsAt&&!s.awaitingPlayAnother){if(Object.keys(s.keepGoingVotes||{}).length>=an&&(s.extensions||0)<Ma&&!s.extensionApplied){s={...s,extensions:(s.extensions||0)+1,endsAt:e+Yr,keepGoingVotes:{},extensionApplied:!1,voteWindowOpen:!0};const u={...t,nowPlaying:s};return $e(u),u}const n=[er(s,"timer"),...t.history||[]].slice(0,30),o=[...t.queue||[]];let r=null,c=typeof t.houseIndex=="number"?t.houseIndex:0;if(o.length){const u=o.shift();r=Ti(u,e)}else r=Ci(ms(c),e);const d={nowPlaying:r,queue:o,history:n,houseIndex:c};return $e(d),d}if(s.awaitingPlayAnother&&s.playAnotherDeadline&&e>=s.playAnotherDeadline){const a=Object.keys(s.playAnotherVotes||{}).length,i=s.playCount||1;if(a>=nn&&i<Fa){s={...s,awaitingPlayAnother:!1,playAnotherVotes:{},playAnotherDeadline:null,playCount:i+1,title:s.nextTitle||s.title,startedAt:e,endsAt:null,nextTitle:null};const u={...t,nowPlaying:s};return $e(u),u}const n=[er(s,"play_another_fail"),...t.history||[]].slice(0,30),o=[...t.queue||[]];let r=null,c=typeof t.houseIndex=="number"?t.houseIndex:0;o.length?r=Ti(o.shift(),e):r=Ci(ms(c),e);const d={nowPlaying:r,queue:o,history:n,houseIndex:c};return $e(d),d}return t}function Ti(e,t=Date.now()){const s=e.type==="freestyle";return{id:"sp_"+t.toString(36)+"_"+Math.random().toString(36).slice(2,6),userId:e.userId,username:e.username,type:e.type,title:e.title||(s?"Live Freestyle":"Untitled"),artist:e.artist||e.username,cover:e.cover||"",startedAt:t,endsAt:s?t+qc:null,extensions:0,playCount:1,keepGoingVotes:{},playAnotherVotes:{},voteWindowOpen:s,awaitingPlayAnother:!1,playAnotherDeadline:null,reactions:{fire:0,heart:0,clap:0},chat:[{id:"c_"+t.toString(36),userId:"system",username:"DBS",text:`${e.username} took the Spotlight · ${nh(e.type)} · TEST MODE`,at:t,system:!0}]}}function ce(){const e=me();return{nowPlaying:e.nowPlaying||null,queue:[...e.queue||[]],history:[...e.history||[]],houseIndex:typeof e.houseIndex=="number"?e.houseIndex:0,thresholds:{keepGoing:an,playAnother:nn,maxExtensions:Ma,maxUploadStreak:Fa,freestyleMs:qc}}}function Nc(){const e=[];for(const s of ge||[])!s||!s.embed||(s.category==="Music Videos"?e.push({id:s.id,title:s.title,artist:s.artist||"DatBoiSkeet",embed:s.embed,youtube:s.youtube||"",kind:"music_video",chipLabel:"House · Music Video",note:"DatBoiSkeet catalog · original YouTube · not a live act",cover:s.cover||""}):s.category==="Interviews"&&e.push({id:s.id,title:s.title,artist:s.artist||"DatBoiSkeet",embed:s.embed,youtube:s.youtube||"",kind:"interview",chipLabel:"House · Interview",note:"DatBoiSkeet interview · original YouTube · not a live act",cover:s.cover||""}));const t=(Yn||[]).find(s=>s.id==="pl-vlogs");if(t&&t.youtube){const s=String(t.youtube).match(/[?&]list=([^&]+)/),a=s&&s[1];a&&e.push({id:"house-bts-vlogs",title:t.title||"DatBoiSkeet Vlogs",artist:"DatBoiSkeet",embed:"https://www.youtube.com/embed/videoseries?list="+a,youtube:t.youtube,kind:"bts",chipLabel:"House · BTS",note:"Channel vlogs · dedicated BTS clips thin · original YouTube · not a live act",cover:""})}return e}function Bc(){const e=Nc().length;return e>0?e:1}function ms(e){const t=Nc();if(!t.length)return{id:"house_empty",title:"DatBoiSkeet catalog",artist:"DatBoiSkeet",embed:"",youtube:"https://www.youtube.com/@DatBoiSkeet1",kind:"music_video",chipLabel:"House · Music Video",note:"Catalog loading · not a live act",cover:"",status:"House rotation"};const s=(e%t.length+t.length)%t.length;return{...t[s],status:t[s].chipLabel}}function Ci(e,t=Date.now()){return{id:"house_"+(e.id||"x")+"_"+t.toString(36),userId:"dbs",username:"DatBoiSkeet",type:"music_video",house:!0,houseKind:e.kind||"music_video",chipLabel:e.chipLabel||"House · Music Video",title:e.title,artist:e.artist||"DatBoiSkeet",embed:e.embed||"",youtube:e.youtube||"",note:e.note||"House catalog · not a live act",cover:e.cover||"",startedAt:t,endsAt:null,extensions:0,playCount:1,keepGoingVotes:{},playAnotherVotes:{},voteWindowOpen:!1,awaitingPlayAnother:!1,playAnotherDeadline:null,reactions:{fire:0,heart:0,clap:0},chat:[{id:"c_house_"+t.toString(36),userId:"system",username:"DBS",text:`House catalog · ${e.chipLabel||"House"} · ${e.title} · not a live act · TEST MODE`,at:t,system:!0}]}}function rh(e,t=Date.now()){if(e.nowPlaying)return e;const s=typeof e.houseIndex=="number"?e.houseIndex:0,a=ms(s),i=Ci(a,t),n={...e,nowPlaying:i,houseIndex:s};return $e(n),n}function Kc(){const e=Rc();return ms(typeof e.houseIndex=="number"?e.houseIndex:0)}function oh({type:e="song",title:t="",artist:s=""}={}){const a=h.user;if(!a)return{error:"signin"};const i=ih.includes(e)?e:"song",n=me(),o=a.id,r=(n.queue||[]).some(b=>b.userId===o),c=n.nowPlaying&&!n.nowPlaying.house&&n.nowPlaying.userId===o&&!n.nowPlaying.awaitingPlayAnother;if(r||c)return{error:"already_queued",state:ce()};const d=String(t||"").trim().slice(0,80)||(i==="freestyle"?"Live Freestyle":i==="beat"?"Untitled Beat":i==="music_video"?"Untitled MV":"Untitled Song"),u=String(s||a.username||"").trim().slice(0,60),p={id:"q_"+Date.now().toString(36),userId:o,username:a.username,type:i,title:d,artist:u,cover:"",joinedAt:Date.now()};let m=n.nowPlaying,g=[...n.queue||[]],v=typeof n.houseIndex=="number"?n.houseIndex:0;return m?(m.house,g.push(p)):(m=Ti(p),g=[]),$e({...n,nowPlaying:m,queue:g,houseIndex:v}),{ok:!0,state:ce()}}function Go(){const e=h.user;if(!e)return{error:"signin"};const t=me(),s=(t.queue||[]).length,a=(t.queue||[]).filter(i=>i.userId!==e.id);return a.length===s?{error:"not_in_queue"}:($e({...t,queue:a}),{ok:!0,state:ce()})}function lh(e){if(!h.user)return{error:"signin"};const s=me(),a=(s.queue||[]).filter(i=>i.id!==e);return $e({...s,queue:a}),{ok:!0,state:ce()}}function jc(e="advance"){if(!h.user)return{error:"signin"};const s=me(),a=s.nowPlaying,i=!!(a&&a.house),n=a&&!i?[er(a,e),...s.history||[]].slice(0,30):[...s.history||[]],o=[...s.queue||[]];let r=typeof s.houseIndex=="number"?s.houseIndex:0;i&&(r=(r+1)%Bc());let c=null;return o.length?c=Ti(o.shift()):c=Ci(ms(r)),$e({nowPlaying:c,queue:o,history:n,houseIndex:r}),{ok:!0,state:ce()}}function ch(){return jc("skip")}function dh(){const e=h.user;if(!e)return{error:"signin"};const t=me(),s=t.nowPlaying;if(!s)return{error:"empty_stage"};if(s.house)return{error:"house_use_skip"};if(s.type==="freestyle")return{error:"freestyle_use_timer"};if(s.awaitingPlayAnother)return{error:"already_voting"};!(s.userId===e.id)&&ee();const i=s.playCount||1;if(i>=Fa)return jc("max_streak");const n={...s,awaitingPlayAnother:!0,playAnotherVotes:{},playAnotherDeadline:Date.now()+30*1e3,nextTitle:s.title+" (take "+(i+1)+")"};return $e({...t,nowPlaying:n}),{ok:!0,state:ce()}}function uh(){const e=h.user;if(!e)return{error:"signin"};const t=me(),s=t.nowPlaying;if(!s||s.type!=="freestyle")return{error:"no_freestyle"};if(!s.voteWindowOpen)return{error:"window_closed"};if(s.awaitingPlayAnother)return{error:"wrong_mode"};if((s.extensions||0)>=Ma)return{error:"max_extensions"};const a={...s.keepGoingVotes||{}};if(a[e.id])return{error:"already_voted",state:ce()};a[e.id]=Date.now();let i={...s,keepGoingVotes:a};const n=Object.keys(a).length;return n>=an&&(s.extensions||0)<Ma&&(i={...i,extensions:(s.extensions||0)+1,endsAt:Date.now()+Yr,keepGoingVotes:{},voteWindowOpen:!0}),$e({...t,nowPlaying:i}),{ok:!0,state:ce(),votes:Object.keys(i.keepGoingVotes||{}).length||n}}function ph(e=2){const t=me(),s=t.nowPlaying;if(!s||s.type!=="freestyle")return{error:"no_freestyle"};const a={...s.keepGoingVotes||{}},i=Object.keys(a).length;for(let r=0;r<e;r++){const c="fan_sim_"+(i+r)+"_"+Date.now().toString(36);a[c]=Date.now()}let n={...s,keepGoingVotes:a};return Object.keys(a).length>=an&&(s.extensions||0)<Ma&&(n={...n,extensions:(s.extensions||0)+1,endsAt:Date.now()+Yr,keepGoingVotes:{},voteWindowOpen:!0}),$e({...t,nowPlaying:n}),{ok:!0,state:ce()}}function mh(){const e=h.user;if(!e)return{error:"signin"};const t=me(),s=t.nowPlaying;if(!s||!s.awaitingPlayAnother)return{error:"no_vote"};const a={...s.playAnotherVotes||{}};if(a[e.id])return{error:"already_voted",state:ce()};a[e.id]=Date.now();let i={...s,playAnotherVotes:a};const n=Object.keys(a).length,o=s.playCount||1;return n>=nn&&o<Fa&&(i={...i,awaitingPlayAnother:!1,playAnotherVotes:{},playAnotherDeadline:null,playCount:o+1,title:s.nextTitle||s.title,startedAt:Date.now(),endsAt:null,nextTitle:null}),$e({...t,nowPlaying:i}),{ok:!0,state:ce()}}function hh(e=2){const t=me(),s=t.nowPlaying;if(!s||!s.awaitingPlayAnother)return{error:"no_vote"};const a={...s.playAnotherVotes||{}},i=Object.keys(a).length;for(let c=0;c<e;c++)a["fan_pa_"+(i+c)+"_"+Date.now().toString(36)]=Date.now();let n={...s,playAnotherVotes:a};const o=Object.keys(a).length,r=s.playCount||1;return o>=nn&&r<Fa&&(n={...n,awaitingPlayAnother:!1,playAnotherVotes:{},playAnotherDeadline:null,playCount:r+1,title:s.nextTitle||s.title,startedAt:Date.now(),endsAt:null,nextTitle:null}),$e({...t,nowPlaying:n}),{ok:!0,state:ce()}}function fh(e="fire"){const t=me(),s=t.nowPlaying;if(!s)return{error:"empty_stage"};const a=["fire","heart","clap"].includes(e)?e:"fire",i={...s.reactions||{fire:0,heart:0,clap:0}};return i[a]=(i[a]||0)+1,$e({...t,nowPlaying:{...s,reactions:i}}),{ok:!0,state:ce()}}function gh(e){const t=h.user;if(!t)return{error:"signin"};const s=String(e||"").trim().slice(0,200);if(!s)return{error:"empty"};const a=me(),i=a.nowPlaying;if(!i)return{error:"empty_stage"};const n=[...i.chat||[],{id:"c_"+Date.now().toString(36),userId:t.id,username:t.username,text:s,at:Date.now()}].slice(-40);return $e({...a,nowPlaying:{...i,chat:n}}),{ok:!0,state:ce()}}function vh(e=20){return(me().history||[]).slice(0,e)}function ct(){const e=h.fanClubs||{clubs:[],posts:{},seeded:!1};return{clubs:Array.isArray(e.clubs)?e.clubs:[],posts:e.posts&&typeof e.posts=="object"?e.posts:{},seeded:!!e.seeded}}function Us(e){h={...h,fanClubs:e},D(h)}function Fc(e){return e+"_"+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}function Uc(){return dt(),ct().clubs.slice().sort((e,t)=>e.official&&!t.official?-1:!e.official&&t.official?1:(t.memberCount||0)-(e.memberCount||0))}function Ua(e){return dt(),ct().clubs.find(t=>t.id===e)||null}function dt({force:e=!1}={}){const t=ct();if(t.seeded&&!e&&t.clubs.length>0)return{skipped:!0,clubs:t.clubs};const s=Date.now(),a=864e5,i=[{id:"fc_official_dbs",name:"DatBoiSkeet Official",description:"Official DatBoiSkeet fan club inside DBS Lounge. Music drops, Vault tips, Foreign X-Change, and community rules — DBS branding first. Follow optional.",graphic:"/brand/pikk-logo-square.png",hostId:"dbs",hostName:"DatBoiSkeet",privacy:"public",official:!0,members:["dbs"],followers:["dbs"],mods:["dbs"],memberCount:1,createdAt:s-14*a},{id:"fc_lss_crew",name:"Long Story Short Crew",description:"Creator club for LSS listeners. Public lounge chat + PIKK+ members-only drop room.",graphic:"/music/01_Long_Story_Short_Coming_Soon.jpg",hostId:"dbs",hostName:"DatBoiSkeet",privacy:"members",official:!1,members:["dbs"],followers:["dbs"],mods:["dbs"],memberCount:1,createdAt:s-7*a},{id:"fc_ladies_only",name:"Ladies Only Circle",description:"Paid / PIKK+ gated room demo for Ladies Only supporters. Unlock via membership TEST MODE.",graphic:"/music/02_Ladies_Only_Coming_Soon.jpg",hostId:"dbs",hostName:"DatBoiSkeet",privacy:"paid",official:!1,members:["dbs"],followers:[],mods:["dbs"],memberCount:1,createdAt:s-3*a}],n={fc_official_dbs:[{id:"fcp_welcome",userId:"dbs",username:"DatBoiSkeet",text:"Welcome to the official club. Discover music on #/music · explore more on #/explore. No forced follows.",at:s-2*a,pinned:!0,removed:!1},{id:"fcp_lounge",userId:"dbs",username:"DatBoiSkeet",text:"DBS Lounge rooms stay music-first. Keep it respectful — see Community Guidelines.",at:s-a,pinned:!1,removed:!1}],fc_lss_crew:[{id:"fcp_lss1",userId:"dbs",username:"DatBoiSkeet",text:"LSS cover art is live in Coming Soon. Members can discuss theories here.",at:s-a,pinned:!1,removed:!1}],fc_ladies_only:[{id:"fcp_lo1",userId:"dbs",username:"DatBoiSkeet",text:"PIKK+ members-only preview chat. Join PIKK+ on Pricing (TEST MODE) to unlock.",at:s-12*36e5,pinned:!0,removed:!1}]};return Us({clubs:i,posts:n,seeded:!0}),{seeded:i.length,clubs:i}}function bh({name:e,description:t,graphic:s,privacy:a="public"}={}){const i=h.user;if(!i)return{error:"signin"};const n=String(e||"").trim().slice(0,48);if(!n)return{error:"name"};const o=["public","members","paid"].includes(a)?a:"public";dt();const r=ct(),c={id:Fc("fc"),name:n,description:String(t||"").trim().slice(0,280),graphic:String(s||"/brand/pikk-logo-square.png").slice(0,200),hostId:i.id,hostName:i.username,privacy:o,official:!1,members:[i.id],followers:[i.id],mods:[i.id],memberCount:1,createdAt:Date.now()};return Us({...r,clubs:[c,...r.clubs],posts:{...r.posts,[c.id]:[]},seeded:!0}),{ok:!0,club:c}}function rn(e,t){dt();const s=ct(),a=s.clubs.findIndex(o=>o.id===e);if(a<0)return{error:"missing"};const i=t({...s.clubs[a]});if(i&&i.error)return i;const n=s.clubs.slice();return n[a]=i,Us({...s,clubs:n}),{ok:!0,club:i}}function Gc(e){const t=h.user;return t?rn(e,s=>{const a=new Set(s.members||[]);return a.add(t.id),{...s,members:[...a],memberCount:a.size}}):{error:"signin"}}function yh(e){const t=h.user;return t?rn(e,s=>{if(s.hostId===t.id)return{error:"host"};const a=(s.members||[]).filter(i=>i!==t.id);return{...s,members:a,memberCount:a.length}}):{error:"signin"}}function kh(e){const t=h.user;return t?rn(e,s=>{const a=new Set(s.followers||[]);return a.add(t.id),{...s,followers:[...a]}}):{error:"signin"}}function wh(e){const t=h.user;return t?rn(e,s=>{const a=(s.followers||[]).filter(i=>i!==t.id);return{...s,followers:a}}):{error:"signin"}}function Vc(e){const t=h.user;if(!t)return!1;const s=Ua(e);return!!(s&&(s.members||[]).includes(t.id))}function Sh(e){const t=h.user;if(!t)return!1;const s=Ua(e);return!!(s&&(s.followers||[]).includes(t.id))}function La(e){const t=h.user;if(!t)return!1;const s=Ua(e);return s?ee()||s.hostId===t.id||(s.mods||[]).includes(t.id):!1}function Hc(e){const t=Ua(e);if(!t)return{ok:!1,reason:"missing"};if(t.privacy==="public")return{ok:!0,reason:"public"};if(t.privacy==="members")return Vc(e)||La(e)?{ok:!0,reason:"member"}:{ok:!1,reason:"members"};if(t.privacy==="paid"){const s=Gt();return({null:0,"skeet+":1,backstage:2,inner:3}[s||"null"]||0)>=1||La(e)?{ok:!0,reason:"paid"}:{ok:!1,reason:"paid"}}return{ok:!0,reason:"public"}}function $h(e){return dt(),(ct().posts[e]||[]).filter(s=>!s.removed).slice().sort((s,a)=>s.pinned&&!a.pinned?-1:!s.pinned&&a.pinned?1:(a.at||0)-(s.at||0))}function Eh(e,t){const s=h.user;if(!s)return{error:"signin"};const a=Hc(e);if(!a.ok)return{error:"gated",reason:a.reason};const i=String(t||"").trim().slice(0,500);if(!i)return{error:"empty"};const n=ct();if(!n.clubs.some(c=>c.id===e))return{error:"missing"};const o={id:Fc("fcp"),userId:s.id,username:s.username,text:i,at:Date.now(),pinned:!1,removed:!1},r=[o,...n.posts[e]||[]].slice(0,100);return Us({...n,posts:{...n.posts,[e]:r}}),{ok:!0,post:o}}function xh(e,t){if(!La(e))return{error:"mod"};const s=ct(),a=(s.posts[e]||[]).map(i=>i.id===t?{...i,pinned:!i.pinned}:i);return Us({...s,posts:{...s.posts,[e]:a}}),{ok:!0}}function Ah(e,t){if(!La(e))return{error:"mod"};const s=ct(),a=(s.posts[e]||[]).map(i=>i.id===t?{...i,removed:!0}:i);return Us({...s,posts:{...s.posts,[e]:a}}),{ok:!0}}const Jr=["instagram","tiktok","facebook","youtube","x","snapchat","other"],zc=[{id:"badge",minVerified:1,label:"Exclusive DBS badge",kind:"badge"},{id:"decoration",minVerified:2,label:"Premium avatar decoration",kind:"decoration"},{id:"skeet7",minVerified:3,label:"7 days PIKK+ (TEST MODE)",kind:"membership_trial",membership:"skeet+",days:7},{id:"skeet30",minVerified:3,requireAllLinked:!0,label:"30 days PIKK+ (all linked · min 3)",kind:"membership_trial",membership:"skeet+",days:30}],Wc=[{n:1,id:"m1",label:"Profile decoration",kind:"decoration"},{n:3,id:"m3",label:"7 days PIKK+ (TEST MODE)",kind:"membership_trial",membership:"skeet+",days:7},{n:5,id:"m5",label:"30 days PIKK+ (TEST MODE)",kind:"membership_trial",membership:"skeet+",days:30},{n:10,id:"m10",label:"Premium profile bundle",kind:"bundle"},{n:25,id:"m25",label:"30 days Backstage (TEST MODE)",kind:"membership_trial",membership:"backstage",days:30},{n:50,id:"m50",label:"30 days Inner Circle (TEST MODE)",kind:"membership_trial",membership:"inner",days:30},{n:100,id:"m100",label:"Founder Promoter badge / VIP",kind:"badge"}];function Yc(){return{platformsLinked:[],challenge:null,submissions:[],rewardsClaimed:[]}}function Jc(){return{code:"",invitees:[],milestonesClaimed:[]}}function Qc(e){const t=Yc();return!e||typeof e!="object"?t:{platformsLinked:Array.isArray(e.platformsLinked)?e.platformsLinked:[],challenge:e.challenge&&typeof e.challenge=="object"?e.challenge:null,submissions:Array.isArray(e.submissions)?e.submissions:[],rewardsClaimed:Array.isArray(e.rewardsClaimed)?e.rewardsClaimed:[]}}function Xc(e){const t=Jc();return!e||typeof e!="object"?t:{code:typeof e.code=="string"?e.code:"",invitees:Array.isArray(e.invitees)?e.invitees:[],milestonesClaimed:Array.isArray(e.milestonesClaimed)?e.milestonesClaimed:[]}}function Et(e){return h={...h,shareEarn:Qc(e)},D(h),h.shareEarn}function Ht(e){return h={...h,referEarn:Xc(e)},D(h),h.referEarn}function Zc(e){if(!e)return"DBS-GUEST";const t=String(e.username||"fan").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8)||"FAN",s=String(e.id||"").replace(/^u_/,"").slice(-4).toUpperCase()||"DEMO";return`DBS-${t}-${s}`}function gs(e){return e+"_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function ua(e=Date.now()){return new Date(e).toISOString().slice(0,10)}function se(){return Qc(h.shareEarn)}function Vo(){return Jr.slice()}function Th(){return zc.map(e=>({...e}))}function Ch({platform:e,handle:t="",url:s="",followers:a=""}={}){if(!h.user)return{error:"signin"};const n=String(e||"").toLowerCase().trim();if(!Jr.includes(n))return{error:"bad_platform"};const o=String(t||"").trim().replace(/^@+/,"").slice(0,64),r=String(s||"").trim().slice(0,240);if(!o&&!r)return{error:"required"};const c=se();if((c.platformsLinked||[]).some(p=>p.platform===n))return{error:"already_linked",shareEarn:c};const d={id:gs("plat"),platform:n,handle:o,url:r,followers:String(a||"").trim().slice(0,32),linkedAt:Date.now()},u={...c,platformsLinked:[...c.platformsLinked||[],d]};return Et(u),{ok:!0,platform:d,shareEarn:se()}}function Ph(e){const t=se(),s={...t,platformsLinked:(t.platformsLinked||[]).filter(a=>a.id!==e)};return Et(s),se()}function Ih(){if(!h.user)return{error:"signin"};const t=se();if(t.challenge&&t.challenge.status==="active")return{error:"already_active",shareEarn:t};const s=Gs().code,a=Date.now(),i={id:gs("ch"),startedAt:a,endsAt:a+24*60*60*1e3,adTitle:"DatBoiSkeet · Long Story Short & Ladies Only",caption:"🔥 Join me on DBS — music, live, vault & more. Long Story Short + Ladies Only Coming Soon. #DBS #PaidPartnership #ad",trackedLink:`https://dbs.app/s/${s}?utm=share24`,status:"active",disclosure:"Incentivized promotion · disclose #ad / Paid partnership"};return Et({...t,challenge:i,submissions:[],rewardsClaimed:(t.rewardsClaimed||[]).filter(n=>n.challengeId!==i.id)}),{ok:!0,challenge:i,shareEarn:se()}}function Mh(){const e=se();if(!e.challenge||e.challenge.status!=="active")return{error:"no_active"};const t={...e.challenge,startedAt:Date.now()-25*60*60*1e3,endsAt:Date.now()-1*60*60*1e3,simulatedElapsed:!0};return Et({...e,challenge:t}),{ok:!0,challenge:t,shareEarn:se()}}function Lh(){const e=se();if(!e.challenge)return{error:"none"};const t={...e.challenge,status:"ended",endedAt:Date.now()};return Et({...e,challenge:t}),{ok:!0,challenge:t,shareEarn:se()}}function Dh({platform:e,postUrl:t=""}={}){if(!h.user)return{error:"signin"};const a=se();if(!a.challenge||a.challenge.status!=="active")return{error:"no_challenge"};const i=String(e||"").toLowerCase().trim();if(!Jr.includes(i))return{error:"bad_platform"};const n=String(t||"").trim().slice(0,400);if(!n)return{error:"required"};if((a.submissions||[]).some(c=>c.platform===i&&(c.status==="pending"||c.status==="verified")))return{error:"duplicate",shareEarn:a};const r={id:gs("sub"),platform:i,postUrl:n,submittedAt:Date.now(),status:"pending",note:"Awaiting 24h continuous visibility check (manual/demo)"};return Et({...a,submissions:[r,...a.submissions||[]]}),{ok:!0,submission:r,shareEarn:se()}}function Ho(e,t,{note:s=""}={}){if(!["pending","verified","rejected"].includes(t))return{error:"bad_status"};const a=se();let i=null;const n=(a.submissions||[]).map(o=>o.id!==e?o:(i={...o,status:t,verifiedAt:t==="verified"?Date.now():o.verifiedAt||null,note:s||(t==="verified"?"Demo verified · 24h visibility assumed (manual)":t==="rejected"?"Rejected · ineligible / deleted / unverified":o.note)},i));return i?(Et({...a,submissions:n}),{ok:!0,submission:i,shareEarn:se()}):{error:"not_found"}}function ed(){const e=se();return new Set((e.submissions||[]).filter(s=>s.status==="verified").map(s=>s.platform)).size}function td(){const e=se(),t=ed(),s=(e.platformsLinked||[]).length,a=new Set((e.rewardsClaimed||[]).map(i=>i.tierId));return zc.filter(i=>{if(a.has(i.id)||t<i.minVerified)return!1;if(i.requireAllLinked){if(s<3)return!1;const n=new Set((e.platformsLinked||[]).map(r=>r.platform)),o=new Set((e.submissions||[]).filter(r=>r.status==="verified").map(r=>r.platform));for(const r of n)if(!o.has(r))return!1}return!0}).map(i=>({...i,verifiedCount:t,linkedCount:s}))}function _h(e){var o;if(!h.user)return{error:"signin"};const a=td().find(r=>r.id===e);if(!a)return{error:"not_claimable"};const i=se(),n={id:gs("srw"),tierId:a.id,label:a.label,kind:a.kind,at:Date.now(),challengeId:((o=i.challenge)==null?void 0:o.id)||null,testMode:!0};return a.membership&&Hi(a.membership,!0),Et({...i,rewardsClaimed:[n,...i.rewardsClaimed||[]]}),{ok:!0,claim:n,shareEarn:se(),membership:Gt()}}function Oh(){return Et(Yc()),se()}function Re(){return Xc(h.referEarn)}function qh(){return Wc.map(e=>({...e}))}function Gs(){const e=h.user,t=Re();if(t.code)return t;const s=Zc(e);return Ht({...t,code:s})}function sd(){return`https://dbs.app/r/${Gs().code}`}function Rh({username:e=""}={}){const t=h.user;if(!t)return{error:"signin"};const s=Gs(),a=String(e||"").trim().slice(0,24)||"Invitee"+(s.invitees.length+1);if(a.toLowerCase()===String(t.username||"").toLowerCase())return{error:"self_referral"};const i={id:gs("inv"),username:a,signedUpAt:Date.now(),activeDays:[],status:"pending",welcomeClaimed:!1,flaggedFraud:!1};return Ht({...s,invitees:[i,...s.invitees||[]]}),{ok:!0,invitee:i,referEarn:Re()}}function Nh(e){const t=Re();let s=null;const a=(t.invitees||[]).map(i=>i.id!==e?i:i.flaggedFraud?(s={error:"fraud",invitee:i},i):(s={...i,welcomeClaimed:!0,welcomeAt:Date.now()},s));return s?s.error?s:(Ht({...t,invitees:a}),{ok:!0,invitee:s,perk:"Welcome badge / profile decoration (TEST MODE)"}):{error:"not_found"}}function Bh(e,{day:t=null}={}){const s=Re();let a=null;const i=(s.invitees||[]).map(n=>{if(n.id!==e)return n;if(n.flaggedFraud)return a={error:"fraud",invitee:n},n;const o=Number(n.signedUpAt)||Date.now(),r=o+7*864e5;let c=t;if(!c){const m=new Set(n.activeDays||[]);let g=null;for(let v=0;v<7;v++){const b=ua(o+v*864e5);if(!m.has(b)){g=b;break}}if(!g)return a={error:"window_full",invitee:n},n;c=g}const d=Date.parse(c+"T12:00:00Z");if(!Number.isFinite(d)||d<o-864e5||d>r)return a={error:"outside_window",invitee:n},n;const u=Array.from(new Set([...n.activeDays||[],c])).sort();let p=n.status;return u.length>=3&&(p="active"),a={...n,activeDays:u,status:p},a});return a?a.error?a:(Ht({...s,invitees:i}),{ok:!0,invitee:a,referEarn:Re()}):{error:"not_found"}}function zo(e,t=!0){const s=Re();let a=null;const i=(s.invitees||[]).map(n=>{var o;return n.id!==e?n:(a={...n,flaggedFraud:!!t,status:t?"fraud":((o=n.activeDays)==null?void 0:o.length)>=3?"active":"pending"},a)});return a?(Ht({...s,invitees:i}),{ok:!0,invitee:a,referEarn:Re()}):{error:"not_found"}}function ad(){return(Re().invitees||[]).filter(t=>t.status==="active"&&!t.flaggedFraud).length}function id(){const e=Re(),t=ad(),s=new Set((e.milestonesClaimed||[]).map(a=>a.milestoneId));return Wc.filter(a=>t>=a.n&&!s.has(a.id)).map(a=>({...a,activeCount:t}))}function Kh(e){if(!h.user)return{error:"signin"};const a=id().find(o=>o.id===e);if(!a)return{error:"not_claimable"};const i=Re(),n={id:gs("rmw"),milestoneId:a.id,n:a.n,label:a.label,kind:a.kind,at:Date.now(),testMode:!0,note:"Distinct from Clippers commissions · TEST MODE · no real billing"};return a.membership&&Hi(a.membership,!0),Ht({...i,milestonesClaimed:[n,...i.milestonesClaimed||[]]}),{ok:!0,claim:n,referEarn:Re(),membership:Gt()}}function jh(){const e=h.user;return Ht({...Jc(),code:Zc(e)}),Re()}function Fh({force:e=!1}={}){if(!h.user)return{error:"signin"};const s=Gs();if(!e&&(s.invitees||[]).length>0)return{error:"already_seeded",referEarn:s};const a=Date.now(),i=864e5,n=[{id:"inv_demo_a",username:"NovaFan",signedUpAt:a-5*i,activeDays:[ua(a-5*i),ua(a-4*i),ua(a-3*i)],status:"active",welcomeClaimed:!0,flaggedFraud:!1},{id:"inv_demo_b",username:"ClipCurious",signedUpAt:a-2*i,activeDays:[ua(a-2*i)],status:"pending",welcomeClaimed:!0,flaggedFraud:!1},{id:"inv_demo_c",username:"BottyMcBot",signedUpAt:a-6*i,activeDays:[],status:"fraud",welcomeClaimed:!1,flaggedFraud:!0}];return Ht({...s,invitees:n,milestonesClaimed:s.milestonesClaimed||[]}),{ok:!0,seeded:n.length,referEarn:Re()}}const on=[{id:"youtube",label:"YouTube",color:"#ff4444",hint:"YouTube Live / Studio"},{id:"tiktok",label:"TikTok",color:"#69c9d0",hint:"TikTok LIVE"},{id:"twitch",label:"Twitch",color:"#9146ff",hint:"Twitch Dashboard"},{id:"facebook",label:"Facebook",color:"#1877f2",hint:"Facebook Live"},{id:"instagram",label:"Instagram",color:"#e1306c",hint:"IG Live (demo)"},{id:"kick",label:"Kick",color:"#53fc18",hint:"Kick Studio"},{id:"custom_rtmp",label:"Custom RTMP",color:"#ffb020",hint:"Any RTMP endpoint"}],Uh=()=>({freeMaxDestinations:2,houseUnlimited:!0,houseUserIds:["dbs"],tiers:{bronze:{id:"bronze",label:"Bronze",price:4.99,maxDestinations:3,placement:!1,badge:"Bronze Streamer",perks:["3 destination slots","Campaign badge on Go Live"]},silver:{id:"silver",label:"Silver",price:9.99,maxDestinations:5,placement:!0,badge:"Silver Streamer",perks:["5 destination slots","Campaign badge","Explore / Live placement flag"]},gold:{id:"gold",label:"Gold",price:19.99,maxDestinations:7,placement:!0,badge:"Gold Streamer",perks:["All 7 destinations","Campaign badge","Priority Explore / Live placement"]}}});function ui(){return{platforms:{},selected:[],session:null,history:[],ingest:null,campaign:{tier:null,status:"none",enrolledAt:null,cancelledAt:null},campaignConfig:null}}function ln(){const e=h.restream||ui();return{...ui(),...e,platforms:e.platforms&&typeof e.platforms=="object"?e.platforms:{},selected:Array.isArray(e.selected)?e.selected:[],history:Array.isArray(e.history)?e.history:[],campaign:{...ui().campaign,...e.campaign||{}}}}function Vs(e){return h={...h,restream:e},D(h),h.restream}function Gh(e){var s,a;if((s=e.ingest)!=null&&s.rtmpUrl&&((a=e.ingest)!=null&&a.streamKey))return e;const t="dbs_demo_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,10);return{...e,ingest:{rtmpUrl:"rtmp://ingest.dbs.local/live",streamKey:t,rotatedAt:Date.now(),note:"TEST MODE demo key · not a real media server"}}}function zt(){let e=ln();const t=e.ingest;return e=Gh(e),e.ingest!==t&&Vs(e),e}function nd(){const e=zt();return on.map(t=>{const s=e.platforms[t.id]||{};return{...t,connected:!!s.connected,connectedAt:s.connectedAt||null,handle:s.handle||"",lastError:s.lastError||null,enabled:s.enabled!==!1}})}function Vh(e,t=""){const s=on.find(n=>n.id===e);if(!s)return{error:"unknown_platform"};const a=zt(),i={...a.platforms,[e]:{id:e,connected:!0,connectedAt:Date.now(),handle:String(t||s.label+" Demo").slice(0,40),lastError:null,enabled:!0}};return Vs({...a,platforms:i}),{ok:!0,platform:nd().find(n=>n.id===e)}}function Hh(e){var n;const t=zt();if(!((n=t.platforms[e])!=null&&n.connected))return{error:"not_connected"};const s={...t.platforms,[e]:{...t.platforms[e],connected:!1,disconnectedAt:Date.now(),lastError:null}},a=(t.selected||[]).filter(o=>o!==e);let i=t.session;return i&&!i.endedAt&&(i={...i,destinations:(i.destinations||[]).map(o=>o.id===e?{...o,status:"disconnected",health:"error"}:o)}),Vs({...t,platforms:s,selected:a,session:i}),{ok:!0}}function zh(e){const t=zt(),s=new Set(Object.values(t.platforms).filter(i=>i.connected).map(i=>i.id)),a=(Array.isArray(e)?e:[]).filter(i=>s.has(i)).slice(0,7);return Vs({...t,selected:a}),{ok:!0,selected:a}}function Wh(e){var a;const t=zt();if(!((a=t.platforms[e])!=null&&a.connected))return{error:"not_connected"};const s=new Set(t.selected||[]);return s.has(e)?s.delete(e):s.add(e),zh([...s])}function rd(){var a,i,n;const e=ln(),t=Uh(),s=e.campaignConfig||{};return{...t,...s,tiers:{...t.tiers,...s.tiers||{},bronze:{...t.tiers.bronze,...((a=s.tiers)==null?void 0:a.bronze)||{}},silver:{...t.tiers.silver,...((i=s.tiers)==null?void 0:i.silver)||{}},gold:{...t.tiers.gold,...((n=s.tiers)==null?void 0:n.gold)||{}}},freeMaxDestinations:Number(s.freeMaxDestinations)>0?Number(s.freeMaxDestinations):t.freeMaxDestinations,houseUnlimited:s.houseUnlimited!==!1,houseUserIds:Array.isArray(s.houseUserIds)?s.houseUserIds:t.houseUserIds}}function od(){return{...ui().campaign,...ln().campaign||{}}}function Yh(){const e=h.user;if(!e)return!1;const t=rd();return e.id==="dbs"||e.username==="DatBoiSkeet"?!0:(t.houseUserIds||[]).includes(e.id)}function ld(){const e=rd();if(Yh()&&e.houseUnlimited)return{max:on.length,source:"house_free",tier:null};const t=od();if(t.status==="active"&&t.tier&&e.tiers[t.tier]){const s=e.tiers[t.tier];return{max:s.maxDestinations,source:"campaign",tier:t.tier,badge:s.badge,placement:!!s.placement}}return{max:e.freeMaxDestinations,source:"free_baseline",tier:null,badge:null,placement:!1}}function Jh(){const e=h.user;if(!e)return{error:"signin"};const t=zt();if(t.session&&!t.session.endedAt)return{error:"already_live"};const s=Object.values(t.platforms).filter(c=>c.connected).map(c=>c.id);if(!s.length)return{error:"no_platforms"};let a=(t.selected||[]).filter(c=>s.includes(c));if(!a.length)return{error:"none_selected"};const i=ld();if(a.length>i.max)return{error:"over_cap",max:i.max,selected:a.length,source:i.source};const n=a.map((c,d)=>{const u=on.find(m=>m.id===c),p=d===a.length-1&&a.length>2?"connecting":"streaming";return{id:c,label:(u==null?void 0:u.label)||c,status:p==="connecting"?"connecting":"streaming",health:p,startedAt:Date.now()}}),o=od(),r={id:gs("rs"),hostId:e.id,hostName:e.username,startedAt:Date.now(),destinations:n,selected:a.slice(),campaignTier:o.status==="active"?o.tier:null,campaignBadge:i.badge||null,placement:!!i.placement,testMode:!0,endedAt:null};return Vs({...t,session:r,selected:a}),{ok:!0,session:r}}function Qh(){const e=zt();if(!e.session||e.session.endedAt)return{error:"offline"};const t={...e.session,endedAt:Date.now(),destinations:(e.session.destinations||[]).map(a=>({...a,status:a.health==="error"?"error":"ended",health:a.health==="error"?"error":"ended"}))},s=[t,...e.history||[]].slice(0,20);return Vs({...e,session:null,history:s}),{ok:!0,session:t,history:s}}function Xh(){const e=ln().session;return e&&!e.endedAt?e:null}function cd(){const e=_().connectPrefs||{};return{ageConfirmed:!!e.ageConfirmed,rulesAccepted:!!e.rulesAccepted}}function Wo(e={}){const t={...cd(),...e};return t.ageConfirmed||(t.rulesAccepted=!1),Tp(s=>({...s,connectPrefs:t})),t}const dd=[{id:"day_one",name:"Day One",blurb:"Joined the Loyalty Club — recognition starts with showing up, not spending.",need:0,kind:"join"},{id:"listener",name:"Listener",blurb:"Logged authorized listening (demo tick). Not purchase-only.",need:1,kind:"listen"},{id:"live_attendee",name:"Live Regular",blurb:"Attended a livestream (demo stub). Healthy participation.",need:1,kind:"live"},{id:"club_member",name:"Club Member",blurb:"Joined a Fan Club discussion community.",need:1,kind:"club"},{id:"helper",name:"Helper",blurb:"Community-helper milestone (welcome tip / guidelines share demo).",need:1,kind:"help"},{id:"top_fan",name:"Top Fan",blurb:"Earned 50+ loyalty points from mixed healthy actions — gifts alone do not unlock this.",needPoints:50}];function ud(e=Date.now()){return new Date(e).toISOString().slice(0,10)}function Ga(){const e=h.loyalty||{};return{points:Number(e.points)||0,history:Array.isArray(e.history)?e.history:[],badges:Array.isArray(e.badges)?e.badges:[],publicVisible:e.publicVisible!==!1,lastActionAt:e.lastActionAt&&typeof e.lastActionAt=="object"?e.lastActionAt:{},dayCounts:e.dayCounts&&typeof e.dayCounts=="object"?e.dayCounts:{}}}function Qr(e){h={...h,loyalty:e},D(h)}function Zh(){return"loy_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function ef(e,{cooldownMs:t=8e3,dailyCap:s=8}={}){const a=Ga(),i=Date.now(),n=Number(a.lastActionAt[e])||0;if(i-n<t)return{ok:!1,reason:"cooldown"};const o=ud(i);return((a.dayCounts[o]||{})[e]||0)>=s?{ok:!1,reason:"daily_cap"}:{ok:!0}}function tf(e){const t=new Set(e.badges||[]),s={};return(e.history||[]).forEach(a=>{s[a.kind]=(s[a.kind]||0)+1}),dd.forEach(a=>{if(!t.has(a.id)){if(a.needPoints!=null){e.points>=a.needPoints&&t.add(a.id);return}if(a.id==="day_one"){((e.history||[]).length>0||e.points>0)&&t.add(a.id);return}(s[a.kind]||0)>=(a.need||1)&&t.add(a.id)}}),[...t]}function Va(){return Ga()}function sf(e){const t=Ga();return Qr({...t,publicVisible:!!e}),Va()}function af(e,{points:t=5,note:s=""}={}){if(!h.user)return{error:"signin"};const i=ef(e);if(!i.ok)return{error:i.reason};const n=Ga(),o=Date.now(),r=ud(o),c={...n.dayCounts,[r]:{...n.dayCounts[r]||{},[e]:((n.dayCounts[r]||{})[e]||0)+1}},d={id:Zh(),at:o,kind:e,points:t,note:String(s||e).slice(0,120)},u={...n,points:n.points+t,history:[d,...n.history].slice(0,80),lastActionAt:{...n.lastActionAt,[e]:o},dayCounts:c};return u.badges.includes("day_one")||(u.history=u.history),u.badges=tf(u),u.badges.includes("day_one")||(u.badges=["day_one",...u.badges]),Qr(u),{ok:!0,loyalty:Va(),entry:d,newBadges:u.badges.filter(p=>!(n.badges||[]).includes(p))}}function pd(){const e=Va(),t=new Set(e.badges||[]);return dd.map(s=>({...s,unlocked:t.has(s.id)}))}function nf(){return Qr({points:0,history:[],badges:[],publicVisible:!0,lastActionAt:{},dayCounts:{}}),Va()}function vs(){const e=h.openMic||{};return{applications:Array.isArray(e.applications)?e.applications:[],seeded:!!e.seeded,houseIndex:typeof e.houseIndex=="number"?e.houseIndex:0}}function cn(e){h={...h,openMic:e},D(h)}function rf(){return"om_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}function Hs({force:e=!1}={}){const t=vs();if(t.seeded&&!e&&t.applications.length>0)return{skipped:!0,applications:t.applications};const s=Date.now(),a=864e5,i=[{id:"om_demo_approved",userId:"u_ria",username:"RiaLoops",talent:"producer",trackTitle:"Midnight Pads (demo)",profileNote:"Beatmaker · looking to collab on LSS energy",rightsCertified:!0,status:"approved",at:s-10*a,reviewedAt:s-9*a},{id:"om_demo_pending",userId:"u_dez",username:"DezOnMic",talent:"rapper",trackTitle:"Porch Light Freestyle",profileNote:"Opt-in showcase · not pay-to-win",rightsCertified:!0,status:"pending",at:s-2*a},{id:"om_demo_rejected",userId:"u_spam",username:"SpamBeats",talent:"dj",trackTitle:"Untitled drop",profileNote:"No rights cert honesty",rightsCertified:!1,status:"rejected",at:s-5*a,reviewedAt:s-4*a,reviewNote:"Rights certification required"}],n=typeof t.houseIndex=="number"?t.houseIndex:0;return cn({applications:i,seeded:!0,houseIndex:n}),{seeded:i.length,applications:i}}function tr({status:e=null}={}){Hs();let t=vs().applications.slice();return e&&(t=t.filter(s=>s.status===e)),t.sort((s,a)=>(a.at||0)-(s.at||0))}function of(){return tr({status:"approved"})}function lf(){const e=vs();return ms(typeof e.houseIndex=="number"?e.houseIndex:0)}function cf(){const e=vs(),t=((typeof e.houseIndex=="number"?e.houseIndex:0)+1)%Bc();return cn({...e,houseIndex:t}),ms(t)}function df({talent:e="rapper",trackTitle:t="",profileNote:s="",rightsCertified:a=!1}={}){const i=h.user;if(!i)return{error:"signin"};if(!a)return{error:"rights"};const n=String(t||"").trim().slice(0,80);if(!n)return{error:"title"};Hs();const o=vs();if(o.applications.some(c=>c.userId===i.id&&c.status==="pending"))return{error:"pending"};const r={id:rf(),userId:i.id,username:i.username,talent:String(e||"other").slice(0,32),trackTitle:n,profileNote:String(s||"").trim().slice(0,240),rightsCertified:!0,status:"pending",at:Date.now()};return cn({...o,applications:[r,...o.applications],seeded:!0}),{ok:!0,application:r}}function sr(e,t,s=""){if(!ee())return{error:"admin"};if(!["pending","approved","rejected"].includes(t))return{error:"status"};const i=vs();let n=null;const o=i.applications.map(r=>r.id!==e?r:(n={...r,status:t,reviewedAt:Date.now(),reviewNote:String(s||"").slice(0,160)},n));return n?(cn({...i,applications:o}),{ok:!0,application:n}):{error:"missing"}}function uf(){var S,$;Hs(),dt();try{Ha(),Qe()}catch{}const e=vs().applications||[],t={pending:0,approved:0,rejected:0};e.forEach(w=>{const P=w.status||"pending";t[P]!==void 0?t[P]+=1:t.pending+=1});const s=e.filter(w=>w.status==="pending").sort((w,P)=>(P.at||0)-(w.at||0)),a=ct().clubs.slice().sort((w,P)=>(P.createdAt||0)-(w.createdAt||0)),i=a.slice(0,5).map(w=>({id:w.id,name:w.name,privacy:w.privacy,official:!!w.official,memberCount:w.memberCount||(w.members||[]).length||0,createdAt:w.createdAt||0})),n=Ga(),r=pd().filter(w=>w.unlocked),c=Vt(),d=Nr();let u=0,p=0,m=0,g=0,v=0;d.forEach(w=>{u=F(u+(w.gross||0)),p=F(p+(w.fees||0)),m=F(m+(w.creatorShare||0)),g=F(g+(w.dbsShare||0)),v+=w.count||0});const b=h.wallet||{balance:0},y=h.catalog||[],k=kc();return{openMic:{total:e.length,byStatus:t,pending:s},fanClubs:{total:a.length,recent:i},loyalty:{points:n.points||0,badgeCount:r.length,badges:r.map(w=>w.name||w.id),publicVisible:n.publicVisible!==!1,historyCount:(n.history||[]).length,note:"Device-local loyalty for signed-in user · not a multi-fan leaderboard"},revenue:{demo:!0,chip:"demo figures · not production",gross:u,fees:p,creatorShare:m,dbsShare:g,earnCount:v,creatorAvailable:F(c.available||0),creatorHolds:F(c.holds||0),fanWalletBalance:Number(b.balance)||0,byCategory:d.filter(w=>w.count>0),catalogPublished:y.filter(w=>w.published).length,catalogTotal:y.length},moderation:{warnings:[],suspensions:[],note:"Stub · Content Polish owns Guidelines copy"},hotFeed:{openAlerts:(h.engagementAlerts||[]).filter(w=>!w.handledAt).length,totalAlerts:(h.engagementAlerts||[]).length,hotPosts:Array.isArray((S=h.hotFeed)==null?void 0:S.posts)?h.hotFeed.posts.length:0,hotLives:Array.isArray(($=h.hotFeed)==null?void 0:$.lives)?h.hotFeed.lives.length:0,note:"§38 · Build posts + Live Social lives"},stats:k}}const pf={frames:"frame",effects:"effect",banners:"banner","name styles":"nameStyle",badges:"badge"},Yo=["frame-rodeo-gold","fx-snowfall","ban-skyline","name-neon","badge-dayone"];function mf(e){const t=e&&typeof e=="object"?e:{},s={};return["frame","effect","banner","nameStyle","badge"].forEach(a=>{typeof t[a]=="string"&&t[a]&&(s[a]=t[a])}),s}function zs(){const e=h.profileShop||{};return{owned:Array.isArray(e.owned)?[...new Set(e.owned.map(String))]:[],equipped:mf(e.equipped),reduceMotion:!!e.reduceMotion}}function Ws(e){h={...h,profileShop:e},D(h)}function jt(){return zs()}function md(e){return e&&pf[e.category]||null}function hf(e){const t=String(e||"");if(!t)return{error:"missing"};const s=zs();return s.owned.includes(t)?{ok:!0,already:!0,shop:jt()}:(Ws({...s,owned:[...s.owned,t]}),{ok:!0,shop:jt()})}function ff(){const e=zs(),t=new Set(e.owned);return Yo.forEach(s=>t.add(s)),Ws({...e,owned:[...t]}),{ok:!0,unlocked:Yo,shop:jt()}}function gf(e){const t=String(e||"");return t.startsWith("frame-")?"frame":t.startsWith("fx-")?"effect":t.startsWith("ban-")?"banner":t.startsWith("name-")?"nameStyle":t.startsWith("badge-")?"badge":null}function vf(e){const t=String(e||""),s=zs();if(!s.owned.includes(t))return{error:"not_owned"};const a=gf(t);if(!a)return{error:"unknown_item"};const i={...s.equipped,[a]:t};return Ws({...s,equipped:i}),{ok:!0,slot:a,shop:jt()}}function bf(e){const t=String(e||"");if(!["frame","effect","banner","nameStyle","badge"].includes(t))return{error:"bad_slot"};const s=zs(),a={...s.equipped};return delete a[t],Ws({...s,equipped:a}),{ok:!0,shop:jt()}}function yf(e){const t=zs();return Ws({...t,reduceMotion:!!e}),jt()}function kf(){return Ws({owned:[],equipped:{},reduceMotion:!1}),jt()}const wf=5,Sf=8,$f=[{id:"hp_maya_1",userId:"maya",username:"MayaBeats",text:"Studio loop dropping later — who wants the stem pack? 🔥",image:"/music/01_Long_Story_Short_Coming_Soon.jpg",mediaType:"image",atOffset:36e5*5,likeUsers:["dbs","fanjay","u_seed_a","u_seed_b","u_seed_c","u_seed_d","clipqueen"],comments:[{id:"hc_m1",userId:"fanjay",username:"FanJay",text:"Send it 🙌"},{id:"hc_m2",userId:"dbs",username:"DatBoiSkeet",text:"Pull up on Spotlight"},{id:"hc_m3",userId:"clipqueen",username:"ClipQueen",text:"Stem pack please"}],shares:5},{id:"hp_jay_1",userId:"fanjay",username:"FanJay",text:"Foreign X-Change fit check from the community — buffalo energy.",image:"/merch/03_blue_buffalo_jacket.jpeg",mediaType:"image",atOffset:36e5*8,likeUsers:["maya","dbs","u_seed_a","u_seed_c","u_seed_d","clipqueen","u_seed_b"],comments:[{id:"hc_j1",userId:"maya",username:"MayaBeats",text:"Jacket hits"},{id:"hc_j2",userId:"clipqueen",username:"ClipQueen",text:"Need this"}],shares:6},{id:"hp_clip_1",userId:"clipqueen",username:"ClipQueen",text:"New clip cut from last Live — tag @DatBoiSkeet if you remix 🎬",image:"/merch/06_black_ptsd_tee.jpeg",mediaType:"video",atOffset:36e5*12,likeUsers:["dbs","maya","fanjay","u_seed_a","u_seed_b","u_seed_c"],comments:[{id:"hc_c1",userId:"dbs",username:"DatBoiSkeet",text:"Clean edit"},{id:"hc_c2",userId:"maya",username:"MayaBeats",text:"Clipping goals"},{id:"hc_c3",userId:"fanjay",username:"FanJay",text:"Saved"},{id:"hc_c4",userId:"u_seed_a",username:"FanA",text:"Fire"}],shares:4},{id:"hp_dbs_boost",userId:"dbs",username:"DatBoiSkeet",text:"Community shoutout — Maya + Jay keeping the feed hot. Keep posting.",image:"/music/02_Ladies_Only_Coming_Soon.jpg",mediaType:"image",atOffset:36e5*3,likeUsers:["maya","fanjay","u_seed_a"],comments:[{id:"hc_d1",userId:"maya",username:"MayaBeats",text:"Grateful 💛"},{id:"hc_d2",userId:"fanjay",username:"FanJay",text:"Lets go"}],shares:2}];function Je(){const e=h.hotFeed||{};return{lives:Array.isArray(e.lives)?e.lives:[],posts:Array.isArray(e.posts)?e.posts:[],seededLives:!!e.seededLives,seededPosts:!!e.seededPosts,seededPostsVer:Number(e.seededPostsVer)||0}}function hd(e){h={...h,hotFeed:e},D(h)}function Ef(){const e={...h.profiles};let t=!1;const s=(a,i,n)=>{e[a]||(e[a]={id:a,username:i,bio:n,avatar:"",followers:[],following:["dbs"],verified:!1},t=!0)};s("maya","MayaBeats","Creator · beats & live demos"),s("fanjay","FanJay","Day-one fan · playlist curator"),s("clipqueen","ClipQueen","Clipper · community edits"),t&&(h={...h,profiles:e})}function Ha(){bc(),Ef();const e=Je(),t=Number(e.seededPostsVer)||0;if(e.seededPosts&&t>=2)return Je();if(e.seededPosts&&t<2){const c={...h.likes||{}},d={...h.comments||{}},u={...h.postShares||{}},p=(m,g,v,b)=>{c[m]=[...new Set([...c[m]||[],...g])];const y=new Set((d[m]||[]).map(S=>S.id)),k=[...d[m]||[]];(v||[]).forEach(S=>{y.has(S.id)||k.push({...S,at:S.at||Date.now()})}),d[m]=k,u[m]=Math.max(Number(u[m]||0),b)};return p("hp_maya_1",["dbs","fanjay","u_seed_a","u_seed_b","u_seed_c","u_seed_d","clipqueen"],[{id:"hc_m3",userId:"clipqueen",username:"ClipQueen",text:"Stem pack please"}],5),p("hp_jay_1",["maya","dbs","u_seed_a","u_seed_c","u_seed_d","clipqueen","u_seed_b"],[{id:"hc_j2",userId:"clipqueen",username:"ClipQueen",text:"Need this"}],6),p("hp_clip_1",["dbs","maya","fanjay","u_seed_a","u_seed_b","u_seed_c"],[{id:"hc_c4",userId:"u_seed_a",username:"FanA",text:"Fire"}],4),c.hp_dbs_boost&&(c.hp_dbs_boost=(c.hp_dbs_boost||[]).slice(0,3),u.hp_dbs_boost=Math.min(Number(u.hp_dbs_boost||0),2)),h={...h,likes:c,comments:d,postShares:u,hotFeed:{...e,seededPosts:!0,seededPostsVer:2}},D(h),Qe(),Je()}const s=new Set((h.posts||[]).map(c=>c.id)),a=[...h.posts||[]],i={...h.likes||{}},n={...h.comments||{}},o={...h.postShares||{}},r=Date.now();return $f.forEach(c=>{s.has(c.id)||(a.unshift({id:c.id,userId:c.userId,username:c.username,text:c.text,image:c.image||"",mediaType:c.mediaType||(c.image?"image":"text"),at:r-(c.atOffset||0),house:c.userId==="dbs"}),i[c.id]=[...c.likeUsers||[]],n[c.id]=(c.comments||[]).map(d=>({...d,text:d.text,at:r-(c.atOffset||0)+6e4})),c.shares&&(o[c.id]=c.shares))}),i.p1&&i.p1.length<3&&(i.p1=[...new Set([...i.p1||[],"maya","fanjay","u_seed_a"])]),i.p2&&i.p2.length<2&&(i.p2=[...new Set([...i.p2||[],"maya","fanjay"])]),(!n.p1||n.p1.length<2)&&(n.p1=[...n.p1||[],{id:"hc_p1a",userId:"maya",username:"MayaBeats",text:"Cover art goes crazy",at:r-8e7},{id:"hc_p1b",userId:"fanjay",username:"FanJay",text:"Been waiting on this",at:r-7e7}]),o.p1=Math.max(o.p1||0,2),o.p2=Math.max(o.p2||0,1),h={...h,posts:a,likes:i,comments:n,postShares:o,hotFeed:{...e,seededPosts:!0,seededPostsVer:2}},D(h),Qe(),Je()}function dn(e){const t=h.likes&&h.likes[e]||[],s=h.comments&&h.comments[e]||[],a=h.postShares&&h.postShares[e]||0;return t.length+s.length+Number(a||0)}function Xr(){const e=h.engagementAlertThresholds||{};return{postScore:Number.isInteger(e.postScore)&&e.postScore>0?e.postScore:10,commentCount:Number.isInteger(e.commentCount)&&e.commentCount>0?e.commentCount:5}}function xf({postScore:e,commentCount:t}={}){if(!ee())return{error:"admin"};const s=a=>Number.isSafeInteger(Number(a))&&Number(a)>=1&&Number(a)<=1e6;return!s(e)||!s(t)?{error:"invalid_threshold"}:(h={...h,engagementAlertThresholds:{postScore:Number(e),commentCount:Number(t)}},D(h),Qe(),{ok:!0,thresholds:Xr()})}function Qe(){const e=Je(),t=h.posts||[],s=t.map(r=>{const c=(h.likes&&h.likes[r.id]||[]).length,d=(h.comments&&h.comments[r.id]||[]).length,u=Number(h.postShares&&h.postShares[r.id]||0),p=c+d+u;return{id:r.id,postId:r.id,score:p,likes:c,comments:d,shares:u,username:r.username,userId:r.userId,preview:(r.text||"").slice(0,120),text:r.text||"",image:r.image||"",mediaType:r.mediaType||(r.image?"image":"text"),at:r.at||0,house:r.userId==="dbs"||!!r.house}}).filter(r=>r.score>=wf).sort((r,c)=>c.score-r.score||c.at-r.at).slice(0,Sf),a=Array.isArray(h.engagementAlerts)?[...h.engagementAlerts]:[],i=new Set(a.filter(r=>r.kind==="post").map(r=>r.refId)),n=Xr();for(const r of t){if(i.has(r.id))continue;const c=(h.likes&&h.likes[r.id]||[]).length,d=(h.comments&&h.comments[r.id]||[]).length,u=Number(h.postShares&&h.postShares[r.id]||0),p=c+d+u;p<n.postScore&&d<n.commentCount||(a.unshift({id:"ea_post_"+r.id+"_"+Date.now().toString(36),kind:"post",refId:r.id,title:String(r.text||"Engaging post").slice(0,80),username:r.username,score:p,mediaType:r.mediaType||"text",at:Date.now(),handledAt:null,handledNote:null}),i.add(r.id))}const o=a.slice(0,60);return h={...h,hotFeed:{lives:e.lives,seededLives:e.seededLives,posts:s,seededPosts:e.seededPosts||s.length>0,seededPostsVer:Number(e.seededPostsVer)||0},engagementAlerts:o},D(h),Je()}function fd(e=8){return Ha(),Je().posts.length||Qe(),(Je().posts||[]).slice(0,Math.max(1,Number(e)||8))}function gd(e){const t=String(e||"");if(!t)return{error:"missing"};if(!(h.posts||[]).find(i=>i.id===t))return{error:"missing"};const a={...h.postShares||{}};return a[t]=Number(a[t]||0)+1,h={...h,postShares:a},D(h),Qe(),{ok:!0,shares:a[t],score:dn(t)}}function Af(e){const t=e||{},s=t.kind==="live"?"live":"post",a=String(t.refId||t.id||"");if(!a)return{error:"missing"};const i=Array.isArray(h.engagementAlerts)?[...h.engagementAlerts]:[],n=i.find(r=>r.kind===s&&r.refId===a&&!r.handledAt);if(n)return{ok:!0,alert:n,deduped:!0};const o={id:t.id||"ea_"+s+"_"+a+"_"+Date.now().toString(36),kind:s,refId:a,title:String(t.title||"Hot item").slice(0,120),username:String(t.username||""),score:Number(t.score)||0,viewers:t.viewers!=null?Number(t.viewers):void 0,gifts:t.gifts!=null?Number(t.gifts):void 0,mediaType:t.mediaType||(s==="live"?"live":"text"),at:t.at||Date.now(),handledAt:t.handledAt||null,handledNote:t.handledNote||null};return h={...h,engagementAlerts:[o,...i].slice(0,60)},D(h),{ok:!0,alert:o}}function Jo({openOnly:e=!0}={}){const t=Array.isArray(h.engagementAlerts)?h.engagementAlerts:[];return(e?t.filter(a=>!a.handledAt):t.slice()).sort((a,i)=>(i.at||0)-(a.at||0))}function Ja(e,t){if(!ee())return{error:"admin"};const s=String(e||"");if(!s)return{error:"missing"};const a=Array.isArray(h.engagementAlerts)?h.engagementAlerts:[];let i=null;const n=a.map(o=>o.id!==s?o:(i={...o,handledAt:Date.now(),handledNote:t!=null?String(t):o.handledNote||"handled"},i));return i?(h={...h,engagementAlerts:n},D(h),{ok:!0,alert:i}):{error:"missing"}}function Tf(e){if(!ee())return{error:"admin"};const t=h.user;if(!t)return{error:"signin"};const s=String(e||""),a=new Set(h.likes&&h.likes[s]||[]);return a.add(t.id),h={...h,likes:{...h.likes,[s]:[...a]}},D(h),Qe(),{ok:!0,count:a.size,score:dn(s)}}function Cf(e,t){if(!ee())return{error:"admin"};const s=h.user;if(!s)return{error:"signin"};const a=String(e||""),i=t.trim();if(!i)return{error:"empty"};const n={id:"c_admin_"+Date.now().toString(36),userId:s.id,username:s.username,text:i,at:Date.now(),admin:!0},o=h.comments&&h.comments[a]||[];return h={...h,comments:{...h.comments,[a]:[...o,n]}},D(h),Qe(),{ok:!0,comment:n,score:dn(a)}}function Pf(e){if(!ee())return{error:"admin"};const t=gd(e);return t.error?t:{ok:!0,shares:t.shares,link:"#/posts",score:t.score}}function Zr(e,t){return Math.max(0,Number(e)||0)+Math.max(0,Number(t)||0)*20}function eo(e){if(!e||typeof e!="object")return null;const t=String(e.id||e.liveId||"");if(!t)return null;const s=String(e.hostId||e.userId||""),a=String(e.hostName||e.username||e.handle||"Creator"),i=Math.max(0,Number(e.viewers)||0),n=Math.max(0,Number(e.giftsTotal??e.gifts)||0),o=e.score!=null&&Number.isFinite(Number(e.score))?Number(e.score):Zr(i,n);return{id:t,hostId:s,hostName:a,title:String(e.title||"Live"),viewers:i,giftsTotal:n,house:!!e.house,example:!0,spikedAt:e.spikedAt||null,score:o}}function vd({force:e=!1}={}){const t=Je();if(t.seededLives&&!e&&(t.lives||[]).length>0)return{skipped:!0,lives:t.lives.map(eo).filter(Boolean)};const s=[{id:"hl_dbs_house",hostId:"dbs",hostName:"DatBoiSkeet",title:"DBS Live · Listening Session",viewers:8420,giftsTotal:186,house:!0},{id:"hl_dbs_vault",hostId:"dbs",hostName:"DatBoiSkeet",title:"Vault Drop Afterparty · House",viewers:3210,giftsTotal:94,house:!0},{id:"hl_skeetfan",hostId:"u_skeetfanatl",hostName:"SkeetFanATL",title:"ATL reacts · Long Story Short",viewers:1540,giftsTotal:42,house:!1},{id:"hl_vaultwatch",hostId:"u_vaultwatcher",hostName:"VaultWatcher",title:"Vault deep cut night",viewers:980,giftsTotal:61,house:!1},{id:"hl_fxclip",hostId:"u_fxclipper",hostName:"FXClipper",title:"Foreign X-Change clips live",viewers:2210,giftsTotal:28,house:!1},{id:"hl_nightowl",hostId:"u_nightowldbs",hostName:"NightOwlDBS",title:"Late night lounge · chill",viewers:412,giftsTotal:15,house:!1},{id:"hl_longstory",hostId:"u_longstorylistener",hostName:"LongStoryListener",title:"LSS theory hour",viewers:128,giftsTotal:7,house:!1},{id:"hl_ladies",hostId:"u_ladiesonlyfan",hostName:"LadiesOnlyFan",title:"Ladies Only countdown",viewers:67,giftsTotal:3,house:!1}].map(a=>({...a,spikedAt:null,score:Zr(a.viewers,a.giftsTotal)}));return hd({...t,lives:s,seededLives:!0}),{ok:!0,lives:s}}function Ys(){return vd(),(Je().lives||[]).map(eo).filter(Boolean).sort((t,s)=>(s.score||0)-(t.score||0)||(s.viewers||0)-(t.viewers||0))}function If(e){const t=String(e||"");if(!t)return{error:"missing"};vd();const s=Je();let a=null;const i=(s.lives||[]).map(o=>{const r=eo(o);if(!r||r.id!==t)return o;const c=r.viewers,d=r.giftsTotal,u=Zr(c,d);return a={...r,viewers:c,giftsTotal:d,score:u,spikedAt:Date.now()},a});if(!a)return{error:"missing"};hd({...s,lives:i,seededLives:!0});const n=Af({kind:"live",refId:a.id,title:a.title,username:a.hostName,score:a.score,viewers:a.viewers,gifts:a.giftsTotal});return{ok:!0,live:a,alert:(n==null?void 0:n.alert)||null,deduped:!!(n!=null&&n.deduped)}}function Mf(){return Ys().filter(s=>s&&!s.house).sort((s,a)=>(a.score||0)-(s.score||0)||(a.viewers||0)-(s.viewers||0)).slice(0,6).map(s=>({id:s.id,hostId:s.hostId,hostName:s.hostName,title:s.title,viewers:s.viewers,giftsTotal:s.giftsTotal,house:!!s.house,score:s.score,spikedAt:s.spikedAt||null,playbacksToday:s.playbacksToday!=null?s.playbacksToday:Math.max(1,Math.round((s.viewers||0)/40))}))}function bd(){const e=new Date().toISOString().slice(0,10),s=(rs({publishedOnly:!0,types:["song"]})||[]).map(i=>{const n=Number(i.playsToday)||Number(i.playCount)||Number(i.plays)||0;let o="";return i.coverRef&&!String(i.coverRef).startsWith("idb:")&&(o=i.coverRef),{id:i.id,title:i.title||"Untitled",artist:i.artist||"DatBoiSkeet",cover:o,playsToday:n,href:"#/music",demo:!1,day:e,status:i.status||(i.published?"Published":"Catalog")}}).filter(i=>i.playsToday>0).sort((i,n)=>n.playsToday-i.playsToday||String(i.title).localeCompare(String(n.title)));return s[0]?s[0]:{id:"demo_most_played_lss",title:"Long Story Short",artist:"DatBoiSkeet",cover:"/music/01_Long_Story_Short_Coming_Soon.jpg",playsToday:900+e.split("-").reduce((i,n)=>i+Number(n),0)%400,href:"#/music",demo:!0,day:e,status:"Coming Soon"}}const Lf="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function to(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||Lf).replace(/\/$/,"")}function Js(){return to()}function ve(){return!!to()}async function at(e,{method:t="GET",body:s}={}){var o,r,c;const a=to();if(!a){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const i=await fetch(a+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await i.json()}catch{}if(!i.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${i.status})`);throw d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.status=i.status,d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d.requestId=(n==null?void 0:n.request_id)||null,d}return n}const Df={me:()=>at("/memberships/me")},Ye={health:()=>at("/health"),me:()=>at("/auth/me"),signup:({email:e,handle:t,displayName:s,password:a,signupRoles:i=["member"],gender:n})=>at("/auth/signup",{method:"POST",body:{email:e,handle:t,display_name:s,password:a,signup_roles:i,...n?{gender:n}:{}}}),login:({email:e,password:t})=>at("/auth/login",{method:"POST",body:{email:e,password:t}}),logout:()=>at("/auth/logout",{method:"POST",body:{}}),verifyEmail:e=>at("/auth/verify",{method:"POST",body:{token:e}}),resendVerification:()=>at("/auth/resend-verification",{method:"POST",body:{}}),forgotPassword:e=>at("/auth/forgot-password",{method:"POST",body:{email:e}}),resetPassword:({token:e,password:t})=>at("/auth/reset-password",{method:"POST",body:{token:e,password:t}})},pi=Object.freeze({GUEST:"guest",DEMO:"demo",AUTHENTICATED:"authenticated"});let Da=null;const ar=new Set;let _s=0;function Ft(){return _s}function pe(e){return e===_s}function mi(){return _s+=1,_s}function un(e){return ar.add(e),()=>ar.delete(e)}function yd(e){const t=Da;if(Da=e,t!==null&&t!==e&&(_s+=1),t!==e)for(const s of[...ar])try{s(t,e)}catch{}}function hi(e){const t=e!=null&&e.id?String(e.id):"";return yd(t||null),Da}function os(){_s+=1,yd(null)}function Fe(){return Da}function _f({demoUser:e=null,session:t=null}={}){var a;return((t==null?void 0:t.liveFromAuthMe)===!0&&((a=t==null?void 0:t.user)!=null&&a.id)?String(t.user.id):Da)?pi.AUTHENTICATED:e?pi.DEMO:pi.GUEST}function Of(e){return e===pi.AUTHENTICATED}const kd="pikk:membership-changed",qf=/^[A-Za-z0-9][A-Za-z0-9_+.-]{0,63}$/,Rf=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,3})?Z$/;function Nf(e){if(typeof e!="string")return!1;const t=Rf.exec(e);if(!t)return!1;const[s,a,i,n,o,r]=t.slice(1).map(Number);if(a<1||a>12||i<1||n>23||o>59||r>59)return!1;const c=new Date(Date.UTC(s,a-1,i,n,o,r));return c.getUTCFullYear()===s&&c.getUTCMonth()===a-1&&c.getUTCDate()===i}let ir=0,it="idle",Lt=null;function pa(){try{const e=typeof window<"u"?window:null;e&&typeof e.dispatchEvent=="function"&&typeof e.CustomEvent=="function"&&e.dispatchEvent(new e.CustomEvent(kd,{detail:pn()}))}catch{}}function Bf(e){const t=e&&typeof e=="object"?e.membership:null;return!t||typeof t!="object"||Array.isArray(t)||t.authoritative!==!0||t.status!=="active"&&t.status!=="inactive"||t.status==="active"&&(typeof t.plan!="string"||!qf.test(t.plan))||t.status==="inactive"&&t.plan!==null&&t.plan!==void 0||t.billing_configured!==void 0&&typeof t.billing_configured!="boolean"||t.current_period_end!==void 0&&t.current_period_end!==null&&!Nf(t.current_period_end)||t.entitlements!==void 0&&t.entitlements!==null&&(typeof t.entitlements!="object"||Array.isArray(t.entitlements))?null:t}function so(e="idle"){ir+=1,Lt=null,ca(null),it=e,pa()}function Pi(){if(!js())return Promise.resolve(null);const e=Fe();if(!e)return(it!=="signed_out"||di().userId)&&so("signed_out"),Promise.resolve(null);if(Lt&&Lt.userId===e)return Lt.promise;const t=++ir;di().userId!==e&&ca(null),it="loading",pa();const s=()=>t===ir&&Fe()===e,a=Promise.resolve().then(()=>Df.me()).then(i=>{if(!s())return null;const n=Bf(i);return n?(ca(n,{userId:e}),it="ready",pa(),di()):(ca(null),it="error",pa(),null)},i=>(s()&&(ca(null),it=i&&i.status===401?"signed_out":"error",pa()),null)).finally(()=>{Lt&&Lt.gen===t&&(Lt=null)});return Lt={userId:e,gen:t,promise:a},a}function pn(){if(!js())return{mode:"demo"};const e=Fe();if(!e)return{mode:"api",phase:"signed_out"};const t=di();return it==="loading"?{mode:"api",phase:"loading"}:it==="error"?{mode:"api",phase:"error"}:it==="signed_out"?{mode:"api",phase:"signed_out"}:it!=="ready"||t.userId!==e?{mode:"api",phase:"loading"}:{mode:"api",phase:"ready",status:t.status,plan:t.plan,billing_configured:t.billing_configured,current_period_end:t.current_period_end,cancel_at_period_end:t.cancel_at_period_end,entitlements:t.entitlements}}un(()=>so(Fe()?"idle":"signed_out"));const Kf="Signed out",jf="Signed out on this device, but the server did not confirm sign-out. Reconnect, then sign in and sign out again to end the server session.";async function wd(){mi();let e=!0;try{await Ye.logout()}catch{e=!1}return os(),ns(),so("signed_out"),{serverConfirmed:e,message:e?Kf:jf}}const Ff={BASE_URL:"/pikk-app/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BASE:"/pikk-app/",VITE_BUILD_SHA:"194014b7406306721d04a658841794d118b3fdde",VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},Sd="pikk.settings.v1",nr=Object.freeze({notifyMessages:!0,notifyLive:!0,notifyDrops:!0,notifyPromos:!1,highContrast:!1,reduceMotion:!1,splashChime:!0,showSplash:!0}),mn=()=>{try{return globalThis.localStorage||null}catch{return null}};function Os(){var e;try{return{...nr,...JSON.parse(((e=mn())==null?void 0:e.getItem(Sd))||"{}")}}catch{return{...nr}}}function Uf(e,t){var a;if(!(e in nr))return Os();const s={...Os(),[e]:!!t};return(a=mn())==null||a.setItem(Sd,JSON.stringify(s)),s}function $d(e=Os(),t=(s=>(s=globalThis.document)==null?void 0:s.documentElement)()){t&&(t.classList.toggle("pikk-high-contrast",!!e.highContrast),t.classList.toggle("pikk-reduce-motion",!!e.reduceMotion))}const Ed="pikk.membership.v1";function xd(){try{const e=typeof import.meta<"u"&&Ff||{};return!!((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||String(e.VITE_PIKK_API_BASE||"").trim())}catch{return!1}}function Ad(){var e;if(xd())return null;try{return JSON.parse(((e=mn())==null?void 0:e.getItem(Ed))||"null")}catch{return null}}function Gf(e){var s;if(xd()||!e||!e.id)return null;const t={id:e.id,name:e.name,price:e.price,at:Date.now(),testMode:!0};return(s=mn())==null||s.setItem(Ed,JSON.stringify(t)),t}const ao=e=>e?`${e.name} (test mode) — billing starts when Stripe is live`:"",Vf="0.1.0",At=(e,t,s,a)=>`<label class="pikk-set-row"><span><strong>${l(t)}</strong>${s?`<small>${l(s)}</small>`:""}</span><input type="checkbox" class="pikk-switch" data-setting="${e}"${a[e]?" checked":""} /></label>`,ut=(e,t,s)=>`<a class="pikk-set-row pikk-set-link" href="${e}"><span><strong>${l(t)}</strong>${s?`<small>${l(s)}</small>`:""}</span><span aria-hidden="true">→</span></a>`,Jt=(e,t,s)=>`<section class="card pikk-set-group" id="set-${e}" aria-labelledby="set-${e}-h"><h2 id="set-${e}-h">${l(t)}</h2>${s}</section>`;function rr(){var n;const e=Os(),t=(n=_())==null?void 0:n.user,s=Ad(),a=ve(),i=t?`<p class="pikk-set-who">Signed in as <strong>@${l(t.username)}</strong> · ${a&&t.authSource==="backend"?"PIKK account":"local demo account"}</p>${ut("#/profile","Edit profile","Name, bio, avatar")}<button type="button" class="btn pikk-set-btn" id="setSignOut">Sign out</button>`:`<p class="pikk-set-who">You're not signed in.</p><a class="btn primary pikk-set-btn" href="#/profile" id="setSignIn">Sign in / Create account</a>`;return L("Settings",`
    ${Jt("account","Account",i+(s?`<p class="pikk-set-member" data-membership>${l(ao(s))}</p>`:"")+ut("#/pricing","Memberships","PIKK+ · Backstage · Inner Circle"))}
    ${Jt("notifications","Notifications",At("notifyMessages","Messages","New messages and requests",e)+At("notifyLive","Live","When creators you follow go live",e)+At("notifyDrops","Music drops","New releases from DatBoiSkeet",e)+At("notifyPromos","Promotions","Offers and PIKK news",e)+'<p class="muted pikk-set-note">Preferences only — push notifications arrive once the PIKK backend is live.</p>')}
    ${Jt("privacy","Privacy",ut("#/crew","PIKK Crew","Who sees your Crew stories")+ut("#/favorites","Favorites","People who rank first in your feeds")+ut("#/guidelines","Community guidelines","")+ut("#/privacy","Privacy","Draft — pending legal review")+ut("#/terms?s=security","Security &amp; data breach","Terms · draft"))}
    ${Jt("appearance","Appearance",At("highContrast","High contrast","Brighter text and borders",e)+At("reduceMotion","Reduce motion","Fewer animations",e))}
    ${Jt("sound","Sound & splash",At("splashChime","Splash chime","Tuning-fork chime when PIKK opens",e)+At("showSplash","Show opening splash","3-second PIKK logo on launch",e))}
    ${Jt("more","Payments & help",ut("#/payments","Payments","Donate, coins, wallet, memberships")+ut("#/support","Support","Help & tickets"))}
    ${Jt("about","About",`<p class="pikk-set-about">PIKK Network · version <strong data-version>${Vf}</strong> · TEST MODE</p><p class="muted pikk-set-note">Settings are saved only on this device until PIKK accounts are live.</p>`)}
  `,{badge:"TEST MODE"})}function or(e=document.getElementById("app")){var t;e==null||e.querySelectorAll("[data-setting]").forEach(s=>s.addEventListener("change",()=>{const a=Uf(s.dataset.setting,s.checked);$d(a),f("Saved on this device")})),(t=e==null?void 0:e.querySelector("#setSignOut"))==null||t.addEventListener("click",async s=>{if(!ve()){Cp(),f("Signed out"),e.innerHTML=rr(),or(e);return}s!=null&&s.currentTarget&&(s.currentTarget.disabled=!0);const{message:a}=await wd();f(a),e.innerHTML=rr(),or(e)})}const Hf=5e3,zf=500,Wf=800,Yf="modulepreload",Jf=function(e){return"/pikk-app/"+e},Qo={},fi=function(t,s,a){let i=Promise.resolve();if(s&&s.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),r=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));i=Promise.allSettled(s.map(c=>{if(c=Jf(c),c in Qo)return;Qo[c]=!0;const d=c.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":Yf,d||(p.as="script"),p.crossOrigin="",p.href=c,r&&p.setAttribute("nonce",r),document.head.appendChild(p),d)return new Promise((m,g)=>{p.addEventListener("load",m),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function n(o){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=o,window.dispatchEvent(r),!r.defaultPrevented)throw o}return i.then(o=>{for(const r of o||[])r.status==="rejected"&&n(r.reason);return t().catch(n)})},Td="pikk.contest.twerk.age18",Cd=()=>{try{return globalThis.localStorage||null}catch{return null}},Qf=()=>{var e;return((e=Cd())==null?void 0:e.getItem(Td))==="yes"};function Xf(){var e;(e=Cd())==null||e.setItem(Td,"yes")}function Zf(){return`<section class="pikk-contest pikk-contest-gate" aria-labelledby="twerkGateH">
    <p class="kicker">Twerk Contest · 18+</p>
    <h1 id="twerkGateH">Are you 18 or older?</h1>
    <p>This contest is for adults only. Confirm you are 18+ to continue. Your answer is saved only on this device.</p>
    <p class="muted">TEST MODE: this is a self-confirmation. Real age verification will be required once PIKK Safety and the backend are live. <a href="#/verify-age">Verify age / ID</a></p>
    <div class="pikk-contest-actions">
      <button type="button" class="pikk-contest-enter" id="twerkGateYes">I'm 18 or older</button>
      <a class="pikk-contest-leave" href="#/home">No, take me back</a>
    </div>
  </section>`}function Pd(){return`<section class="pikk-contest pikk-contest-rules" aria-labelledby="twerkRulesH">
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
  </section>`}const Xo=()=>Qf()?Pd():Zf();function eg(e){return e?e.can_enter?`<form id="twerkEntryForm" class="card"><h2>Go live to compete</h2>
      <p class="muted">Live, solo entries only. Just you on camera.</p>
      <label>Title <input id="twerkEntryTitle" maxlength="120" required></label>
      <div class="pikk-contest-actions"><button type="submit" class="pikk-contest-enter" id="twerkGoLive">Go live (solo)</button></div></form>`:e.gender_ok?'<p>To enter as a contestant, complete ID/age verification first.</p><a class="pikk-contest-enter" href="#/verify-age">Verify age / ID</a>':`<p class="muted">This contest is for women contestants. You can watch and vote.</p>${e.gender_set?"":'<p class="muted">Account gender not set. <a href="#/profile">Set it on your profile</a> if you are a woman who wants to enter.</p>'}`:'<p class="muted">Sign in to see whether you can enter. Watching and voting stay open.</p>'}function lr(e=document.getElementById("app")){var s;(s=e==null?void 0:e.querySelector("#twerkGateYes"))==null||s.addEventListener("click",()=>{var a,i;Xf(),e.innerHTML=Pd(),(i=(a=e.querySelector("h1"))==null?void 0:a.focus)==null||i.call(a),lr(e)});const t=e==null?void 0:e.querySelector("#twerkEntry");t&&fi(()=>Promise.resolve().then(()=>mr),void 0).then(async a=>{var o;if(!a.isVerificationApiConfigured())return;let i=null;try{i=await a.verificationApi.contestEligibility("twerk")}catch(r){if((r==null?void 0:r.status)!==401)return}t.innerHTML=eg(i);const n=async r=>{var d,u;const c=(u=(d=t.querySelector("#twerkEntryTitle"))==null?void 0:d.value)==null?void 0:u.trim();if(c)try{await a.verificationApi.submitEntry("twerk",c,r),t.innerHTML='<p role="status">Entry received. It will be reviewed by moderators before it appears.</p>'}catch(p){(p==null?void 0:p.code)==="age_verification_required"?location.hash="#/verify-age":t.insertAdjacentHTML("beforeend",`<p role="alert">${String((p==null?void 0:p.message)||"Could not submit").replace(/[<>&]/g,"")}</p>`)}};(o=t.querySelector("#twerkEntryForm"))==null||o.addEventListener("submit",r=>{r.preventDefault(),n(!0)})})}const tg={BASE_URL:"/pikk-app/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BASE:"/pikk-app/",VITE_BUILD_SHA:"194014b7406306721d04a658841794d118b3fdde",VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},rt=Object.freeze([{name:"Block Wars",players:"1–2",icon:"🥊",theme:"fighters",artwork:"/games/approved/01_block_wars.jpg",description:"City-based fighters, combos and special moves.",href:"#/blockwars"},{name:"PIKK Playground",players:"1–8",icon:"🎈",theme:"playground",artwork:"/games/approved/02_pikk_playground.jpg",description:"Create your character, race, jump and explore with friends."},{name:"PIKK Clash",players:"1",icon:"💎",theme:"clash",artwork:"/games/approved/03_pikk_clash.jpg",description:"Original neighborhood-themed match puzzles and venue upgrades."},{name:"PIKK Knockout",players:"1",icon:"💥",theme:"knockout",artwork:"/games/approved/04_pikk_knockout.jpg",description:"Stylized physics challenges: launch, bounce and knock targets off moving platforms."},{name:"PIKK Bowling",players:"1–4",icon:"🎳",theme:"bowling",artwork:"/games/approved/05_pikk_bowling.jpg",description:"Compete for strikes, spares and high scores."},{name:"PIKK Pickleball",players:"2–4",icon:"🏓",theme:"pickleball",artwork:"/games/approved/06_pikk_pickleball.jpg",description:"Play singles or doubles on colorful courts."},{name:"PIKK Pool",players:"1–2",icon:"🎱",theme:"pool",artwork:"/games/approved/07_pikk_pool.jpg",description:"Play 8-ball pool against friends or the computer."},{name:"PIKK Cup Pong",players:"2–4",icon:"🥤",theme:"pong",artwork:"/games/approved/08_pikk_cup_pong.jpg",description:"Aim, throw and eliminate opponents’ cups."},{name:"PIKK Poker",players:"2–8",icon:"♠️",theme:"poker",artwork:"/games/approved/09_pikk_poker.jpg",description:"Social Texas Hold’em with nonredeemable Play Chips."},{name:"PIKK Blackjack",players:"1–5",icon:"🃏",theme:"blackjack",artwork:"/games/approved/10_pikk_blackjack.jpg",description:"Try for 21 against the dealer using Play Chips."},{name:"PIKK Slots",players:"1",icon:"🎰",theme:"slots",artwork:"/games/approved/11_pikk_slots.jpg",description:"Entertainment-only reels and virtual Play Chips."},{name:"PIKK Speed",players:"2",icon:"⚡",theme:"speed",artwork:"/games/approved/12_pikk_speed.jpg",description:"Race to play your cards before your opponent."},{name:"PIKK Spades",players:"4",icon:"♠",theme:"spades",artwork:"/games/approved/13_pikk_spades.jpg",description:"Partner strategy and card battles."},{name:"PIKK Dominoes",players:"2–4",icon:"🁢",theme:"dominoes",artwork:"/games/approved/14_pikk_dominoes.jpg",description:"Match tiles and outplay opponents."},{name:"PIKK Chess",players:"2",icon:"♟",theme:"chess",artwork:"/games/approved/15_pikk_chess.jpg",description:"Challenge opponents in a classic strategy game."}]);function _a(e){return e!=null&&e.artwork?(tg&&"/pikk-app/"||"/").replace(/\/?$/,"/")+String(e.artwork).replace(/^\/+/,""):""}const Oa=Object.freeze({videos:[{title:"Video Feed",href:"#/videos",detail:"Watch and discover videos",icon:"▶"},{title:"Shorts & Reels",href:"#/shorts",detail:"Browse short-form clips",icon:"▣"},{title:"Posts",href:"#/posts",detail:"View the community feed",icon:"▤"},{title:"Upload Video",href:"#/posts?type=video",detail:"Available prototype publishing tools · TEST MODE",icon:"⇧"},{title:"24/7 Viral Live",href:"#/viral-live",detail:"Rotating viral clips · preview",icon:"◉"},{title:"Spotlight",href:"#/spotlight",detail:"Featured creators · preview",icon:"✦"},{title:"Clippers",href:"#/clippers",detail:"Clip creators · TEST MODE",icon:"✂"},{title:"Stories",href:"#/story",detail:"Share to Everyone or Crew · TEST MODE",icon:"◌"},{title:"Premieres",detail:"Video premieres · Coming Soon",icon:"▶"}],connect:[{title:"Connect",href:"#/connect",detail:"Discover people and communities",icon:"♧"},{title:"PIKK Communities",href:"#/communities",detail:"Topic discussions, votes and replies · TEST MODE",icon:"#"},{title:"Messages",href:"#/messages",detail:"Open your messages",icon:"✉"},{title:"PIKK Crew",href:"#/crew",detail:"Private story list · TEST MODE",icon:"◎"},{title:"Favorites",href:"#/favorites",detail:"People who rank first · TEST MODE",icon:"★"},{title:"Random Chat",href:"#/connect#connect-random-chat",detail:"Preview only · real matching unavailable",icon:"◉"},{title:"Multistream",href:"#/connect#connect-multistream",detail:"Broadcast connection preview · TEST MODE",icon:"▹"},{title:"Explore",href:"#/explore",detail:"Search people, music, videos, live",icon:"⌕"},{title:"Live Rooms",href:"#/live",detail:"Live room directory · TEST MODE",icon:"●"},{title:"Fan Clubs",href:"#/fanclubs",detail:"Creator fan clubs · TEST MODE",icon:"♛"},{title:"Party Line",href:"#/multiguest",detail:"Multi-guest rooms · preview",icon:"☎"},{title:"Notifications",href:"#/notifications",detail:"Your activity",icon:"🔔"},{title:"City Connect",detail:"City-based rooms · Coming Soon",icon:"⌂"},{title:"Events",detail:"Community events · Coming Soon",icon:"◷"}],dating:[{title:"Discover Dating",href:"#/dating",detail:"Explore dating features · TEST MODE",icon:"♡"},{title:"Messages",href:"#/messages",detail:"Open private messages",icon:"✉"},{title:"My Profile",href:"#/profile",detail:"Review your profile settings",icon:"◉"},{title:"Safety Guidelines",href:"#/guidelines",detail:"Review community safety rules",icon:"◇"},{title:"Matches",detail:"Mutual matches · Coming Soon",icon:"♥"},{title:"Liked You",detail:"Who liked you · Coming Soon",icon:"♡"},{title:"Age & ID Verification",detail:"18+ identity checks · Coming Soon",icon:"✓"},{title:"Report & Block",href:"#/shield",detail:"PIKK Shield safety tools · TEST MODE",icon:"⚑"}],games:[{title:"PIKK Arcade",href:"#/games",detail:"View the full game collection · preview",icon:"♜"},...rt.map(e=>({title:e.name,...e.href?{href:e.href}:{},detail:e.href?"Fighting game · development preview":e.description+" · planned",icon:e.name==="Block Wars"?"▣":"♜"})),{title:"Roast Arena",href:"#/roast-arena",detail:"Roast battles · preview",icon:"🔥"},{title:"PIKK Battles",href:"#/battles",detail:"Streamer vs streamer · audience votes decide · TEST MODE",icon:"⚔"},{title:"Missions",href:"#/missions",detail:"Daily missions · TEST MODE",icon:"★"},{title:"Loyalty Rewards",href:"#/loyalty",detail:"Play Chips & rewards · no cash value",icon:"◆"}],shop:[{title:"PIKK Shop",href:"#/shop",detail:"Browse available products",icon:"▤"},{title:"Marketplace",href:"#/marketplace",detail:"Community listings · TEST MODE",icon:"◇"},{title:"Foreign X-Change",href:"#/merch",detail:"Official merchandise",icon:"✦"},{title:"Creator Pricing",href:"#/pricing",detail:"Explore creator selling information",icon:"$"},{title:"Profile Shop",href:"#/profile-shop",detail:"Creator storefront · preview",icon:"▦"},{title:"Wallet",href:"#/wallet",detail:"Balance & activity · TEST MODE",icon:"◎"},{title:"Sell on PIKK",href:"#/pricing?focus=sell",detail:"Seller rules & apply · TEST MODE",icon:"⇧"},{title:"Orders & Shipping",detail:"Order tracking · Coming Soon",icon:"⛟"},{title:"Refunds",detail:"Returns & disputes · Coming Soon",icon:"↺"}]}),sg=Object.freeze({"Video Feed":"videos","Shorts & Reels":"videos",Posts:"posts","Upload Video":"videos",Connect:"profile","PIKK Communities":"chat",Communities:"chat",Messages:"msg","Random Chat":"camera",Multistream:"live","Discover Dating":"heart","My Profile":"profile","Safety Guidelines":"heart","PIKK Arcade":"game","PIKK Speed":"game","PIKK Blackjack":"game","PIKK Slots":"game","PIKK Poker":"game","PIKK Spades":"game","PIKK Dominoes":"game","PIKK Chess":"game","PIKK Clash":"game","PIKK Knockout":"game","PIKK Playground":"game","PIKK Bowling":"game","PIKK Pickleball":"game","PIKK Pool":"game","PIKK Cup Pong":"game","Block Wars":"game","24/7 Viral Live":"live",Spotlight:"videos",Clippers:"videos",Stories:"camera",Premieres:"videos",Explore:"explore","Live Rooms":"live","Fan Clubs":"heart","Party Line":"chat",Notifications:"msg","City Connect":"explore",Events:"explore",Matches:"heart","Liked You":"heart","Age & ID Verification":"profile","Report & Block":"heart","Roast Arena":"game","PIKK Battles":"live",Missions:"game","Loyalty Rewards":"game","Profile Shop":"merch",Wallet:"merch","Sell on PIKK":"merch","Orders & Shipping":"merch",Refunds:"merch","PIKK Shop":"merch",Marketplace:"merch","Foreign X-Change":"merch","Creator Pricing":"posts"}),Id={videos:"pikkVideosMenu",connect:"pikkConnectMenu",dating:"pikkDatingMenu",games:"pikkGamesMenu",shop:"pikkShopMenu"};function es(e=!1){for(const[t,s]of Object.entries(Id)){const a=document.getElementById(s);if(!a||a.hidden)continue;a.hidden=!0;const i=document.querySelector(`#tabbar a[href="#/${t}"]`);i==null||i.setAttribute("aria-expanded","false"),e&&(i==null||i.focus())}}function ag(e,t){var r,c,d;if(!Object.hasOwn(Oa,e))return;const s=Id[e];let a=document.getElementById(s);a||(a=document.createElement("div"),a.id=s,a.className="pikk-create-overlay",a.hidden=!0,a.innerHTML=`<div class="pikk-create-sheet" role="dialog" aria-modal="true" aria-labelledby="${s}Title">
      <div class="pikk-create-head"><strong id="${s}Title">${e[0].toUpperCase()+e.slice(1)} on PIKK</strong><button type="button" class="btn ghost" data-section-close aria-label="Close ${e} menu">✕</button></div>
      <div class="pikk-create-options pikk-create-grid">${Oa[e].map(u=>{const p=`<span class="pikk-menu-icon" aria-hidden="true">${$a[sg[u.title]||"explore"]}</span><strong class="pikk-menu-title">${u.title}</strong><small>${u.detail}</small>`;return u.href?`<a class="pikk-create-tile" href="${u.href}">${p}</a>`:`<div class="pikk-create-tile pikk-menu-planned" aria-disabled="true">${p}</div>`}).join("")}</div>
      <button type="button" class="pikk-menu-cancel" data-section-close>Cancel</button>
      <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · Production features are not enabled until secure services are available.</p>
    </div>`,document.body.appendChild(a),a.addEventListener("click",u=>{u.target===a||u.target.closest("[data-section-close]")?es(!0):u.target.closest(".pikk-create-options a")&&es()}),document.addEventListener("keydown",u=>{if(a.hidden)return;if(u.key==="Escape"){u.preventDefault(),es(!0);return}if(u.key!=="Tab")return;const p=[...a.querySelectorAll("button:not([disabled]), a[href]")],m=p[0],g=p[p.length-1];if(!m){u.preventDefault();return}a.contains(document.activeElement)?u.shiftKey&&document.activeElement===m?(u.preventDefault(),g.focus()):!u.shiftKey&&document.activeElement===g&&(u.preventDefault(),m.focus()):(u.preventDefault(),(u.shiftKey?g:m).focus())}),window.addEventListener("hashchange",()=>es()));const i=a.hidden;es();const n=document.getElementById("pikkMusicMenu");n&&!n.hidden&&(n.hidden=!0,(r=document.querySelector('#tabbar a[href="#/music"]'))==null||r.setAttribute("aria-expanded","false"));const o=document.getElementById("pikkCreateMenu");o&&!o.hidden&&(o.hidden=!0,(c=document.querySelector('#tabbar a[href="#/create"]'))==null||c.setAttribute("aria-expanded","false")),a.hidden=!i,t==null||t.setAttribute("aria-expanded",String(i)),i?(d=a.querySelector("[data-section-close]"))==null||d.focus():t==null||t.focus()}const Md=Object.freeze([{title:"Create on PIKK",items:[{title:"Post Photos",href:"#/posts?type=picture",detail:"Add photos · TEST MODE",icon:"camera"},{title:"Story",href:"#/story",detail:"Everyone or Crew · TEST MODE",icon:"camera"},{title:"Shorts / Reels",href:"#/posts?type=short",detail:"Short video · TEST MODE",icon:"videos"},{title:"Upload Video",href:"#/posts?type=video",detail:"Long video · TEST MODE",icon:"videos"},{title:"Create Post",href:"#/posts?type=text",detail:"Text / poll / link · TEST MODE",icon:"posts"},{title:"Go Live",href:"#/live?go=1",detail:"Start a stream · TEST MODE",icon:"live"},{title:"Upload Music",href:"#/music?view=upload",detail:"Beat / song · planned",icon:"music"},{title:"Sell Something",href:"#/marketplace",detail:"List a product · TEST MODE",icon:"merch"},{title:"Paid Content",href:"#/pricing",detail:"Premium creator content · planned",icon:"merch"}]},{title:"Social & Community",items:[{title:"Community Post",href:"#/community",detail:"Open community · preview",icon:"chat"},{title:"Reels",href:"#/posts?type=short",detail:"Short video · TEST MODE",icon:"videos"},{title:"Photo Post",href:"#/posts?type=picture",detail:"Photos · TEST MODE",icon:"camera"},{title:"PIKK Crew",href:"#/crew",detail:"Private story list · TEST MODE",icon:"heart"},{title:"Favorites",href:"#/favorites",detail:"People who rank first · TEST MODE",icon:"heart"},{title:"Create Poll",detail:"Interactive polls · Planned",icon:"posts"},{title:"Create Community",href:"#/community",detail:"Community area · preview",icon:"chat"},{title:"Create Chatroom",detail:"Room creation · Planned",icon:"msg"},{title:"Create Event",detail:"Events · Planned",icon:"explore"}]},{title:"Videos & Music",items:[{title:"Music Video",href:"#/posts?type=video",detail:"Video composer · TEST MODE",icon:"videos"},{title:"Short Video",href:"#/posts?type=short",detail:"Short composer · TEST MODE",icon:"videos"},{title:"Upload Song",detail:"Song publishing · Planned",icon:"music"},{title:"Upload Album",detail:"Album publishing · Planned",icon:"music"},{title:"Upload EP",detail:"EP publishing · Planned",icon:"music"},{title:"Upload Beats",detail:"Beat publishing · Planned",icon:"music"},{title:"Create Playlist",href:"#/music",detail:"Open music area · preview",icon:"music"},{title:"Add to Vault",href:"#/vault",detail:"Open Vault · preview",icon:"music"}]},{title:"Live & Commerce",items:[{title:"Schedule Live",detail:"Live scheduling · Planned",icon:"live"},{title:"Live Battle",href:"#/giftbattles",detail:"Battle area · preview",icon:"live"},{title:"List Product",href:"#/marketplace",detail:"Marketplace · TEST MODE",icon:"merch"},{title:"Seller Store",detail:"Store creation · Planned",icon:"merch"},{title:"Exclusive Content",detail:"Exclusive publishing · Planned",icon:"heart"}]},{title:"Creator Tools & Protection",items:[{title:"Creator Dashboard",href:"#/profile",detail:"Creator profile",icon:"profile"},{title:"Manage Content",href:"#/posts",detail:"Posts and content",icon:"posts"},{title:"Drafts",detail:"Draft management · Planned",icon:"posts"},{title:"Artist Protection",href:"#/shield",detail:"PIKK Shield local rights drafts · TEST MODE",icon:"music"},{title:"AI Support",detail:"Support assistant · Planned",icon:"chat"}]}]),ig=Object.freeze(Md.flatMap(e=>e.items)),Ld=Object.freeze([{label:"Songs",href:"#/music?view=songs",detail:"Browse released singles",icon:"♫"},{label:"Albums",href:"#/music?view=albums",detail:"Browse released albums",icon:"▣"},{label:"Beats",href:"#/music?view=beats",detail:"Beat marketplace not yet available",icon:"◉"},{label:"Playlists",href:"#/music?view=playlists",detail:"Verified YouTube playlists",icon:"▤"},{label:"Upload Music",href:"#/music?view=upload",detail:"Creator uploads coming later",icon:"⇧"},{label:"Trending",href:"#/music?view=songs",detail:"Most-played released songs",icon:"↗"},{label:"Music Vault",href:"#/vault",detail:"Vault · preview",icon:"◈"},{label:"AI Artists",href:"#/ai-artists",detail:"AI artist area · labelled AI",icon:"✦"},{label:"Open Mic",href:"#/openmic",detail:"Open mic sessions · TEST MODE",icon:"🎤"},{label:"Artist Earnings",href:"#/earnings",detail:"Creator earnings · TEST MODE",icon:"$"}]),ng=Object.freeze({Songs:"music",Albums:"music",Beats:"music",Playlists:"videos","Upload Music":"music"});function ma(e=!1){const t=document.getElementById("pikkMusicMenu");if(!t||t.hidden)return;t.hidden=!0;const s=document.querySelector('#tabbar a[href="#/music"]');s==null||s.setAttribute("aria-expanded","false"),e&&(s==null||s.focus())}function rg(){let e=document.getElementById("pikkMusicMenu");return e||(e=document.createElement("div"),e.id="pikkMusicMenu",e.className="pikk-create-overlay",e.hidden=!0,e.innerHTML=`<div class="pikk-create-sheet" role="dialog" aria-modal="true" aria-labelledby="pikkMusicMenuTitle">
    <div class="pikk-create-head"><strong id="pikkMusicMenuTitle">Music on PIKK</strong><button type="button" class="btn ghost" data-music-close aria-label="Close music menu">✕</button></div>
    <div class="pikk-create-options pikk-create-grid">
      ${Ld.map(t=>`<a class="pikk-create-tile" href="${t.href}"><span class="pikk-menu-icon" aria-hidden="true">${$a[ng[t.label]||"music"]}</span><strong class="pikk-menu-title">${t.label}</strong><small>${t.detail}</small></a>`).join("")}
    </div>
    <button type="button" class="pikk-menu-cancel" data-music-close>Cancel</button>
    <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · Beat selling and music uploads are not available yet</p>
  </div>`,document.body.appendChild(e),window.addEventListener("hashchange",()=>ma()),e.addEventListener("click",t=>{t.target===e||t.target.closest("[data-music-close]")?ma(!0):t.target.closest(".pikk-create-options a")&&ma()}),document.addEventListener("keydown",t=>{if(e.hidden||(t.key==="Escape"&&(t.preventDefault(),ma(!0)),t.key!=="Tab"))return;const s=[...e.querySelectorAll("a[href], button:not([disabled])")],a=s[0],i=s[s.length-1];if(!a){t.preventDefault();return}e.contains(document.activeElement)?t.shiftKey&&document.activeElement===a?(t.preventDefault(),i.focus()):!t.shiftKey&&document.activeElement===i&&(t.preventDefault(),a.focus()):(t.preventDefault(),(t.shiftKey?i:a).focus())}),e)}function og(e){var i,n;const t=rg(),s=t.hidden,a=document.getElementById("pikkCreateMenu");s&&a&&!a.hidden&&(a.hidden=!0,(i=document.querySelector('#tabbar a[href="#/create"]'))==null||i.setAttribute("aria-expanded","false")),t.hidden=!s,e==null||e.setAttribute("aria-expanded",String(s)),s?(n=t.querySelector("[data-music-close]"))==null||n.focus():e==null||e.focus()}const gi=Object.freeze([{tier:"spotlight",name:"Premium Spotlight",slots:1,day:199,week:999},{tier:"featured",name:"Featured Box",slots:2,day:99,week:499},{tier:"promo",name:"Promo Box",slots:3,day:49,week:249}]),Ie=e=>Object.freeze(e),Ii=Object.freeze([{id:"featured",title:"Featured placements",link:"#/videos",items:gi.map(e=>Ie({name:e.name,day:e.day,week:e.week,slots:e.slots}))},{id:"player",title:"Music Player placement",link:"#/home",items:[Ie({name:"Top PIKK Music Player on Home (Trending / Promoted slot)",day:149,week:699,slots:20})]},{id:"storyrail",title:"Story rail placement",link:"#/home",items:[Ie({name:"Home story rail (Trending / Promoted slot)",day:49,week:229,slots:20})]},{id:"music",title:"Music",link:"#/music",items:[Ie({name:"Trending Music boost (tracks, albums)",day:29,week:129})]},{id:"videos",title:"Videos and Clips",link:"#/videos",items:[Ie({name:"Video / Clip boost",day:19,week:89})]},{id:"live",title:"Live",link:"#/live",items:[Ie({name:"Live stream boost (pre-live + during the live)",perStream:25})]},{id:"shop",title:"Shop",link:"#/shop",items:[Ie({name:"Shop product boost",day:15,week:69}),Ie({name:"Store spotlight",week:59})]},{id:"posts",title:"Posts and Stories",link:"#/posts",items:[Ie({name:"Post / Story boost",day:9,week:39})]},{id:"profiles",title:"Profiles",link:"#/profile",items:[Ie({name:"Profile / Creator boost",day:19,week:89})]},{id:"events",title:"Events",link:"#/openmic",items:[Ie({name:"Event / Open Mic listing",perEvent:25})]},{id:"battles",title:"Battles and Roast",link:"#/giftbattles",items:[Ie({name:"Battles / Roast Arena matchup feature",perMatch:35})]},{id:"communities",title:"Communities",link:"#/communities",items:[Ie({name:"Community spotlight",week:29})]},{id:"dating",title:"Dating boost",link:"#/dating",gate:"18+ only · requires age & ID verification and safety review before launch",items:[Ie({name:"Dating profile boost",hour:4.99,day:14.99})]}]),ys=e=>"$"+(Number.isInteger(e)?e:e.toFixed(2));function lg(e){return[e.hour!=null&&`${ys(e.hour)} / hour`,e.day!=null&&`${ys(e.day)} / 24h`,e.week!=null&&`${ys(e.week)} / 7 days`,e.perStream!=null&&`${ys(e.perStream)} per stream`,e.perEvent!=null&&`${ys(e.perEvent)} per event`,e.perMatch!=null&&`${ys(e.perMatch)} per match`].filter(Boolean)}const Dd=Object.freeze({player:20,storyrail:20,spotlight:1,featured:2,promo:3}),cg=Object.freeze({player:0,storyrail:0,spotlight:0,featured:0,promo:0});function dg(e,t){const s=Math.max(0,e|0),a=Math.min(s,Math.max(0,t|0)),i=s-a;return{cap:s,booked:a,left:i,soldOut:i===0,label:i===0?"Sold out":`${i} of ${s} slots left`}}const ug=e=>`#/promote?s=${e}`;function pg(e={}){return e.promoted&&e.house?"Promoted · House demo":e.trending===!0?"Trending":"House pick"}const Mn=e=>({title:e.title||e.label,href:e.href||"",detail:e.detail||""});function mg(e){return e==="music"?Ld.map(Mn):e==="create"?ig.map(Mn):(Oa[e]||[]).map(Mn)}const hg=Tr.map(e=>e.href.replace("#/","")),fg=Object.freeze({id:"promote",label:"Promote",links:Ii.map(e=>({href:ug(e.id),label:e.title}))}),Zo=[{id:"explore",label:"Explore",href:"#/explore"},{id:"profile",label:"Profile / Sign in",href:"#/profile"},{id:"messages",label:"Messages",href:"#/messages"},{id:"notifications",label:"Notifications",href:"#/notifications"},{id:"settings",label:"Settings",href:"#/settings"},{id:"donate",label:"Donate · PIKK goal",href:"#/donate"},{id:"support",label:"Support · Help & tickets",href:"#/support"}],Ln=e=>"/"+String(e).replace(/^#\/?/,"").split(/[?#]/)[0];function gg(){const e=hg.map(n=>{const o=Tr.find(r=>r.href==="#/"+n);return{id:n,label:o.label,links:mg(n).map(r=>({href:r.href,label:r.title,soon:!r.href,detail:r.detail}))}}),t=new Set(["/home",...e.flatMap(n=>n.links.filter(o=>o.href).map(o=>Ln(o.href))),...Zo.map(n=>Ln(n.href)),"/promote"]),s=fc.flatMap(n=>n.href?[{href:n.href,label:n.label}]:n.links||[]),a=new Set,i=s.filter(n=>{const o=Ln(n.href);return t.has(o)||a.has(o)?!1:(a.add(o),!0)});return[{id:"home",label:"Home",href:"#/home"},...e,fg,...Zo,{id:"more",label:"More",links:i},{id:"updates",label:"What's New · App Updates",href:"#/updates"}]}const vg=3,bg=3e4,_d="pikk.playCounts.v1";let Od={};const qd=()=>{try{return globalThis.localStorage||null}catch{return null}};function Rd(){const e=qd();try{return JSON.parse((e?e.getItem(_d):Od.v)||"{}")}catch{return{}}}function yg(e){const t=JSON.stringify(e),s=qd();s?s.setItem(_d,t):Od.v=t}const el=new Map;function io(e,{kind:t="audio",seconds:s=0,opened:a=!1,source:i="organic",now:n=Date.now()}={}){var u;const o=String(e||"").trim();if(!o||(t==="story"?!a:!(Number(s)>=vg)))return!1;const r=el.get(o);if(r!=null&&n-r<bg)return!1;el.set(o,n);const c=Rd(),d=c[o]||{total:0,promote:0};d.total+=1,i==="promote"&&(d.promote+=1),c[o]=d,yg(c);try{(u=globalThis.dispatchEvent)==null||u.call(globalThis,new CustomEvent("pikk:playcount",{detail:{id:o,count:d.total}}))}catch{}return!0}function Nd(e){var t;return((t=Rd()[String(e||"").trim()])==null?void 0:t.total)||0}function Bd(e,t="audio"){return`${e} ${t==="audio"?e===1?"play":"plays":e===1?"view":"views"} · this device`}function Kd(e=globalThis.document){var s,a;if(!(e!=null&&e.querySelectorAll))return;const t=i=>(String(i).match(/ytimg\.com\/vi(?:_webp)?\/([\w-]{6,})\//)||[])[1];for(const i of e.querySelectorAll('[data-yt], [data-video-id], img[src*="ytimg.com/vi"]')){const n=((s=i.dataset)==null?void 0:s.yt)||((a=i.dataset)==null?void 0:a.videoId)||t(i.getAttribute("src"));if(!n)continue;const o=i.tagName==="IMG"?i.parentElement:i;if(!o)continue;let r=o.querySelector(":scope > .pikk-play-count");const c=Nd(n);if(!c){r==null||r.remove();continue}r||(r=e.createElement?e.createElement("small"):globalThis.document.createElement("small"),r.className="pikk-play-count",o.appendChild(r)),r.dataset.playCountFor=n,r.textContent=Bd(c,"video")}}const tl="https://www.youtube.com/iframe_api";let X=[],ne=0,q=null,Qa=!1,Ge=!1,Xe=!1;const te=new Set;let sl=!1,al=null;const il=new Map;function gt(e){if(!e)return"";try{const t=new URL(e);if(t.hostname.includes("youtu.be"))return t.pathname.slice(1).split("/")[0]||"";const s=t.searchParams.get("v");if(s)return s;const a=t.pathname.match(/\/embed\/([^/?]+)/);if(a)return a[1]==="videoseries"?"":a[1]}catch{}return""}function nl(e){if(!e)return"";try{return new URL(e).searchParams.get("list")||""}catch{return""}}function Is(e){return e?`https://i.ytimg.com/vi/${e}/hqdefault.jpg`:""}function kg(){var n,o;const e=[],t=new Set,s=new Set,a=r=>{if(r.playlistId){if(s.has(r.playlistId))return;s.add(r.playlistId)}else if(r.youtubeId){if(t.has(r.youtubeId))return;t.add(r.youtubeId)}else return;e.push(r)};for(const r of bt){const c=((n=r.links)==null?void 0:n.youtube)||"",d=gt(c)||gt(((o=r.links)==null?void 0:o.youtubeMusic)||"");d&&a({id:r.id,title:r.title,artist:r.artist||"DatBoiSkeet",cover:r.cover||Is(d),youtubeId:d,youtube:c||`https://www.youtube.com/watch?v=${d}`,embed:`https://www.youtube.com/embed/${d}`,links:{...r.links||{},youtube:c||`https://www.youtube.com/watch?v=${d}`},kind:"track"})}for(const r of xr){const c=nl(r.youtube)||nl(r.embed);c&&a({id:r.id,title:r.title,artist:"DatBoiSkeet",cover:Is("DTe4OiX2otg")||"/brand/pikk-logo-square.png",playlistId:c,youtube:r.youtube,embed:r.embed||`https://www.youtube.com/embed/videoseries?list=${c}`,links:{youtube:r.youtube,youtubeMusic:Se.youtubeMusic,spotify:Se.spotify,apple:Se.apple},kind:"mix"})}const i=new Set(["Music Videos"]);for(const r of ge){if(!i.has(r.category||"Music Videos")||!r.featured&&!["dirty-money","93","no-love","bouquet","where-im-from","go-2-work"].includes(r.id)&&!r.featured)continue;const c=gt(r.youtube)||gt(r.embed);if(!c||t.has(c))continue;const d=bt.find(u=>{var p;return gt(((p=u.links)==null?void 0:p.youtube)||"")===c});a({id:r.id,title:r.title,artist:r.artist||"DatBoiSkeet",cover:(d==null?void 0:d.cover)||Is(c),youtubeId:c,youtube:r.youtube,embed:r.embed||`https://www.youtube.com/embed/${c}`,links:{youtube:r.youtube,youtubeMusic:`https://music.youtube.com/watch?v=${c}`,...(d==null?void 0:d.links)||{}},kind:"mv"})}return X=e,ne>=X.length&&(ne=0),X}function pt(e){return String(e||"").toLowerCase().replace(/\(.*?\)/g,"").replace(/[^a-z0-9]+/g," ").trim()}function jd(){var a,i;const e=bd();if(!e)return{item:null,meta:null,playable:!1};const t=pt(e.title),s=X.find(n=>pt(n.title)===t||pt(n.title).includes(t)||t.includes(pt(n.title)));if(s&&(s.youtubeId||s.playlistId))return{item:{...s},meta:e,playable:!0};for(const n of bt){if(pt(n.title)!==t&&!pt(n.title).startsWith(t)&&!t.startsWith(pt(n.title)))continue;const o=((a=n.links)==null?void 0:a.youtube)||"",r=gt(o)||gt(((i=n.links)==null?void 0:i.youtubeMusic)||"");return r?{item:{id:n.id,title:n.title,artist:n.artist||"DatBoiSkeet",cover:n.cover||Is(r),youtubeId:r,youtube:o||`https://www.youtube.com/watch?v=${r}`,embed:`https://www.youtube.com/embed/${r}`,links:{...n.links||{},youtube:o||`https://www.youtube.com/watch?v=${r}`},kind:"track"},meta:e,playable:!0}:{item:{id:n.id,title:n.title,artist:n.artist||"DatBoiSkeet",cover:n.cover||e.cover||"",youtube:o||Se.youtube,embed:"",links:{...n.links||{}},kind:"track"},meta:e,playable:!1}}for(const n of ge){if(pt(n.title)!==t&&!pt(n.title).includes(t))continue;const o=gt(n.youtube)||gt(n.embed);if(o)return{item:{id:n.id,title:n.title,artist:n.artist||"DatBoiSkeet",cover:Is(o),youtubeId:o,youtube:n.youtube,embed:n.embed||`https://www.youtube.com/embed/${o}`,links:{youtube:n.youtube,youtubeMusic:`https://music.youtube.com/watch?v=${o}`},kind:"mv"},meta:e,playable:!0}}return{item:{id:e.id||"most-played",title:e.title||"Most played",artist:e.artist||"DatBoiSkeet",cover:e.cover||"",youtube:"",embed:"",links:{spotify:Se.spotify,apple:Se.apple,youtubeMusic:Se.youtubeMusic,youtube:Se.youtube},kind:"track"},meta:e,playable:!1}}function Fd(){const e=document.getElementById("spPlayNextMost"),t=document.getElementById("spPlayNextSub"),{meta:s,playable:a}=jd();if(e){if(!s){e.hidden=!0;return}if(e.hidden=!1,e.dataset.playable=a?"1":"0",e.dataset.demo=s.demo?"1":"0",e.title=a?`Most played today · ${s.title} → Play next`:`Most played today · ${s.title} (Coming Soon / open platform)`,e.setAttribute("aria-label",`Play next — ${s.title}`),t){const i=s.demo?"DEMO · ":"";t.textContent=`${i}Most played today · ${s.title}`}}}function rl(e){if(!e)return-1;if(!X.length)return X.push(e),ne=0,0;let t=X.findIndex(a=>e.youtubeId&&a.youtubeId===e.youtubeId||e.playlistId&&a.playlistId===e.playlistId||a.id===e.id);if(t===ne)return ne;if(t>=0){const[a]=X.splice(t,1);t<ne&&(ne-=1),e=a}const s=Math.min(ne+1,X.length);return X.splice(s,0,e),s}function wg(){var n,o,r,c;const{item:e,meta:t,playable:s}=jd();if(!t||!e){f("No most-played track yet");return}if(!s){const d=document.getElementById("spOpen"),u=((n=e.links)==null?void 0:n.apple)||((o=e.links)==null?void 0:o.youtubeMusic)||((r=e.links)==null?void 0:r.spotify)||((c=e.links)==null?void 0:c.youtube)||Se.apple;d&&u&&(d.href=u),f(t.demo||t.status==="Coming Soon"?`${t.title} · Coming Soon — no in-app master. Open Music / Stream Everywhere when it drops.`:`${t.title} — open official platform (not in-app audio)`),Fd();return}if(hn()||!!Xe&&Ge&&te.size===0||te.size>0){const d=rl(e);f(d===ne?`Already playing · ${e.title}`:`Queued next · ${e.title}`),be();return}let i=X.findIndex(d=>e.youtubeId&&d.youtubeId===e.youtubeId||e.playlistId&&d.playlistId===e.playlistId||d.id===e.id);i<0&&(i=rl(e)),Wd(i),f(`Playing · ${e.title}`)}const ea=[];function Ud(){var e;return(e=window.YT)!=null&&e.Player?Promise.resolve(window.YT):new Promise(t=>{var a;if(ea.push(t),Qa)return;Qa=!0;const s=window.onYouTubeIframeAPIReady;if(window.onYouTubeIframeAPIReady=()=>{Qa=!1;try{s==null||s()}catch{}const i=window.YT;for(;ea.length;)try{ea.shift()(i)}catch{}qs()},document.querySelector(`script[src="${tl}"]`)){if((a=window.YT)!=null&&a.Player){Qa=!1;const i=window.YT;for(;ea.length;)try{ea.shift()(i)}catch{}qs()}}else{const i=document.createElement("script");i.src=tl,i.async=!0,document.head.appendChild(i)}})}function Gd(){Ud().then(()=>qs()).catch(()=>{})}function qs(){var n;if(!(document.getElementById("dbsStickyFrame")||document.getElementById("dbsYtHost"))||!((n=window.YT)!=null&&n.Player)||q)return;const t=X[ne],s={autoplay:0,controls:0,rel:0,modestbranding:1,playsinline:1,enablejsapi:1,origin:location.origin},a={height:"1",width:"1",playerVars:s,events:{onReady:()=>{be()},onStateChange:o=>{var r;if(clearTimeout(al),o.data===1){if(te.size>0||!Xe){try{(r=q==null?void 0:q.pauseVideo)==null||r.call(q)}catch{}be();return}const c=X[ne];al=setTimeout(()=>{X[ne]===c&&hn()&&(io((c==null?void 0:c.youtubeId)||(c==null?void 0:c.title),{kind:"audio",seconds:3,source:c!=null&&c.promoted?"promote":"organic"}),be())},3e3)}o.data===0&&zd({auto:!0}),be()},onError:()=>{f("YouTube embed error — Open on YouTube"),be()}}};t!=null&&t.playlistId?a.playerVars={...s,listType:"playlist",list:t.playlistId}:t!=null&&t.youtubeId?a.videoId=t.youtubeId:a.videoId="DTe4OiX2otg";const i=document.getElementById("dbsStickyFrame")?"dbsStickyFrame":"dbsYtHost";q=new window.YT.Player(i,a)}function qa({autoplay:e}={autoplay:!1}){const t=X[ne];if(!t||!(q!=null&&q.cueVideoById)){qs();return}try{t.playlistId?(typeof q.loadPlaylist=="function"?q.loadPlaylist({list:t.playlistId,listType:"playlist",index:0}):typeof q.cuePlaylist=="function"&&q.cuePlaylist({list:t.playlistId,listType:"playlist",index:0}),e&&Ge&&te.size===0&&setTimeout(()=>{var s;if(!(te.size>0||!Ge||!Xe))try{(s=q==null?void 0:q.playVideo)==null||s.call(q)}catch{}},250)):t.youtubeId&&(e&&Ge&&te.size===0?q.loadVideoById(t.youtubeId):q.cueVideoById(t.youtubeId))}catch{}be()}function hn(){var e;try{return((e=q==null?void 0:q.getPlayerState)==null?void 0:e.call(q))===1}catch{return!1}}function be(){var p,m,g;const e=X[ne],t=document.getElementById("spArt"),s=document.getElementById("spTitle"),a=document.getElementById("spSub"),i=document.getElementById("spPlay"),n=document.getElementById("spOpen"),o=document.getElementById("spSource"),r=te.size>0,c=!r&&(Xe||hn());t&&e&&(t.src=e.cover||Is(e.youtubeId||"")||"/brand/pikk-logo-square.png",t.alt=e.title||""),s&&(s.textContent=(e==null?void 0:e.title)||"PIKK Music");const d=document.getElementById("spPlays");if(d){const v=e?Nd(e.youtubeId||e.title):0;d.textContent=v?Bd(v,"audio"):""}if(a&&(Ge?r?a.textContent=`Paused · ${[...te][0]} interrupt`:a.textContent=`${(e==null?void 0:e.artist)||"DatBoiSkeet"} · via YouTube (not Spotify in-app)`:a.textContent="Tap Play · YouTube embed · Stream Everywhere"),i&&(i.textContent=c?"❚❚":"▶",i.setAttribute("aria-label",c?"Pause":"Play PIKK Music"),i.dataset.playing=c?"1":"0"),n&&e){const v=((p=e.links)==null?void 0:p.apple)||((m=e.links)==null?void 0:m.youtubeMusic)||((g=e.links)==null?void 0:g.spotify)||e.youtube||Se.apple;n.href=v,n.title="Open on official platform"}o&&(o.textContent=(e==null?void 0:e.kind)==="mix"?"YT Mix":(e==null?void 0:e.kind)==="mv"?"YT MV":"YouTube");const u=document.getElementById("spBadge");u&&(u.textContent=r?"INTERRUPTED":Ge&&c?"PLAYING · YT":"TEST · YT EMBED"),Fd()}function Sg(){var e;if(te.size>0){f("Paused for "+[...te][0]+" — resume when done"),be();return}Ge=!0,Xe=!0,Gd(),qs();try{if(q!=null&&q.playVideo){const t=(e=q.getPlayerState)==null?void 0:e.call(q);t===-1||t===5||t===void 0?qa({autoplay:!0}):q.playVideo()}else{const t=setInterval(()=>{q!=null&&q.playVideo&&(clearInterval(t),qa({autoplay:te.size===0&&Xe}))},120);setTimeout(()=>clearInterval(t),8e3)}}catch{f("Tap Play PIKK Music again if autoplay blocked")}be()}function $g({clearDesire:e}={}){var t;e&&(Xe=!1);try{(t=q==null?void 0:q.pauseVideo)==null||t.call(q)}catch{}be()}function za(e="user"){e&&e!=="user"&&te.add(e),$g({clearDesire:e==="user"}),be()}function Vd(e){var t;if(e?te.delete(e):te.clear(),te.size===0&&Ge&&Xe)try{(t=q==null?void 0:q.playVideo)==null||t.call(q)}catch{}be()}function Mi(e){return Vd(e)}function Rs(){za("video")}function Dn(){za("live")}function Hd(){Mi("live")}function wt(){Mi("video")}function zd({auto:e}={}){X.length&&(ne=(ne+1)%X.length,Xe=!0,e||(Ge=!0),qa({autoplay:Ge&&te.size===0}),be())}function Eg(){X.length&&(ne=(ne-1+X.length)%X.length,Ge=!0,Xe=!0,qa({autoplay:te.size===0}),be())}function Wd(e){e<0||e>=X.length||(ne=e,Ge=!0,Xe=!0,qa({autoplay:te.size===0}),be())}function xg(){var e,t,s,a,i,n;sl||(sl=!0,(e=document.getElementById("spPlay"))==null||e.addEventListener("click",()=>{if(te.size>0){f("Other audio is playing — PIKK music will resume afterward");return}hn()?za("user"):Sg()}),(t=document.getElementById("spPrev"))==null||t.addEventListener("click",()=>{Eg()}),(s=document.getElementById("spNext"))==null||s.addEventListener("click",()=>{zd()}),Dg(),(a=document.getElementById("spOpen"))==null||a.addEventListener("click",o=>{f("Opening external music service (playback depends on provider)")}),(i=document.getElementById("spPlayNextMost"))==null||i.addEventListener("click",()=>{wg()}),(n=document.getElementById("spQueueBtn"))==null||n.addEventListener("click",()=>{const o=document.getElementById("spQueuePanel");if(!o)return;o.hasAttribute("hidden")?(o.removeAttribute("hidden"),o.innerHTML=X.map((c,d)=>`<button type="button" class="sp-q-item${d===ne?" on":""}" data-i="${d}">
              <img src="${c.cover||""}" alt="" width="36" height="36" />
              <span><b>${ol(c.title)}</b><small>${ol(c.artist)} · ${c.kind}</small></span>
            </button>`).join(""),o.querySelectorAll(".sp-q-item").forEach(c=>{c.addEventListener("click",()=>{Wd(Number(c.dataset.i)),o.setAttribute("hidden","")})})):o.setAttribute("hidden","")}),document.addEventListener("click",o=>{const r=document.getElementById("spQueuePanel");!r||r.hasAttribute("hidden")||!o.target.closest("#spQueuePanel")&&!o.target.closest("#spQueueBtn")&&r.setAttribute("hidden","")}))}function ol(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}let ll=!1;function Ag(){ll||(ll=!0,window.addEventListener("dbs:interrupt-music",e=>{var s;const t=((s=e==null?void 0:e.detail)==null?void 0:s.reason)||"user";za(t)}))}function Tg(){kg(),xg(),Ag(),be(),Gd(),setTimeout(()=>qs(),400)}function Cg(e){var a,i;const t=e==="/live",s=e==="/videos"||e==="/home"||e==="/music"||e==="/vault";!t&&te.has("live")&&Mi("live");for(const[n,o]of[...ie.entries()])if(!document.getElementById(n)){o.playing&&(nt=Math.max(0,nt-1));try{(i=(a=o.player)==null?void 0:a.destroy)==null||i.call(a)}catch{}ie.delete(n)}nt===0&&!s&&te.has("video")&&Mi("video"),be()}const ie=new Map;let nt=0,cl=0;function cr(e){var s;if(!e||!(e instanceof Element))return!0;const t=e.id||"";return!!(t==="dbsStickyFrame"||t==="dbsYtHost"||(s=e.closest)!=null&&s.call(e,"#dbs-sticky-player, #stickyPlayer, #dbsStickyFrame, #dbsYtHost"))}function no(e){return e?/youtube\.com\/embed|youtube-nocookie\.com\/embed|youtu\.be\//.test(e):!1}function Pg(e){let t=e.getAttribute("src")||e.src||"";if(!no(t))return!1;let s=!1;return/[?&]enablejsapi=1(?:&|$)/.test(t)||(t+=(t.includes("?")?"&":"?")+"enablejsapi=1",s=!0),/[?&]origin=/.test(t)||(t+=(t.includes("?")?"&":"?")+"origin="+encodeURIComponent(location.origin),s=!0),s&&(e.setAttribute("src",t),e.src=t),!0}function Ig(e){if(e.id&&!ie.has(e.id)&&e.id!=="dbsStickyFrame"&&e.id!=="dbsYtHost"||e.id&&ie.has(e.id))return e.id;cl+=1;const t=`dbs-page-yt-${cl}`;return e.id=t,t}function Mg(e,t){var a,i,n;const s=ie.get(e);if(s){if(clearTimeout(il.get(e)),t.data===1){const o=(n=(i=(a=t.target)==null?void 0:a.getVideoData)==null?void 0:i.call(a))==null?void 0:n.video_id;o&&il.set(e,setTimeout(()=>{var r,c;(r=ie.get(e))!=null&&r.playing&&(io(o,{kind:"video",seconds:3,source:(c=document.querySelector(`#${CSS.escape(e)}`))!=null&&c.closest("[data-promoted]")?"promote":"organic"}),Kd(document))},3e3))}t.data===1?(s.playing||(s.playing=!0,nt+=1),Rs()):(t.data===0||t.data===2)&&(s.playing&&(s.playing=!1,nt=Math.max(0,nt-1)),nt===0&&wt())}}function Yd(e){var n,o;const t=typeof e=="string"?document.getElementById(e):e;if(!t||cr(t))return Promise.resolve(null);let s=t;if(t.tagName!=="IFRAME"&&(s=((n=t.querySelector)==null?void 0:n.call(t,"iframe"))||t),!s||s.tagName!=="IFRAME"||cr(s))return Promise.resolve(null);const a=s.getAttribute("src")||s.src||"";if(!no(a)||!Pg(s))return Promise.resolve(null);const i=Ig(s);return ie.has(i)&&((o=ie.get(i))!=null&&o.player)?Promise.resolve(ie.get(i).player):Ud().then(()=>new Promise(r=>{var p;if(ie.has(i)&&((p=ie.get(i))!=null&&p.player)){r(ie.get(i).player);return}const c=()=>{var m;if(!document.getElementById(i)){r(null);return}if(ie.has(i)&&((m=ie.get(i))!=null&&m.player)){r(ie.get(i).player);return}try{const g=new window.YT.Player(i,{events:{onReady:()=>{},onStateChange:v=>Mg(i,v),onError:()=>{}}});ie.set(i,{player:g,el:s,playing:!1}),s.dataset.dbsYtBound="1",r(g)}catch(g){console.warn("[dbs] bindYoutubeInterrupt failed",i,g),r(null)}};if(s.dataset.dbsYtBound==="1"&&ie.has(i)){r(ie.get(i).player);return}let d=!1;const u=()=>{d||(d=!0,c())};s.addEventListener("load",u,{once:!0}),setTimeout(u,400)}))}function fn(e){const s=[...(e&&e.querySelectorAll?e:document).querySelectorAll("iframe")].filter(a=>{if(cr(a))return!1;const i=a.getAttribute("src")||a.src||"";return no(i)});return Promise.all(s.map(a=>Yd(a)))}function Lg(e){var i,n;const t=typeof e=="string"?document.getElementById(e):e,s=typeof e=="string"?e:t==null?void 0:t.id;if(!s||s==="dbsStickyFrame"||s==="dbsYtHost")return;const a=ie.get(s);if(a){a.playing&&(a.playing=!1,nt=Math.max(0,nt-1),nt===0&&wt());try{(n=(i=a.player)==null?void 0:i.destroy)==null||n.call(i)}catch{}ie.delete(s)}}function Xa(e){if(!Number.isFinite(e)||e<=0)return"--:--";const t=Math.floor(e);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}let _n=!1;function Dg(){var i;const e=document.getElementById("spSeek"),t=document.getElementById("spTimeCur"),s=document.getElementById("spTimeDur"),a=document.getElementById("spVol");!e||!t||!s||(e.addEventListener("input",()=>{_n=!0}),e.addEventListener("change",()=>{var o,r;const n=((o=q==null?void 0:q.getDuration)==null?void 0:o.call(q))||0;n>0&&((r=q.seekTo)==null||r.call(q,Number(e.value)/1e3*n,!0)),_n=!1}),a==null||a.addEventListener("input",()=>{var n;return(n=q==null?void 0:q.setVolume)==null?void 0:n.call(q,Number(a.value))}),(i=document.getElementById("spCast"))==null||i.addEventListener("click",()=>f("Cast is not available yet")),setInterval(()=>{var r,c;const n=((r=q==null?void 0:q.getDuration)==null?void 0:r.call(q))||0,o=((c=q==null?void 0:q.getCurrentTime)==null?void 0:c.call(q))||0;n>0?(e.disabled=!1,_n||(e.value=String(Math.round(o/n*1e3))),t.textContent=o>0?Xa(o):"0:00",s.textContent=Xa(n),e.setAttribute("aria-valuetext",`${Xa(o)} of ${Xa(n)}`),e.style.setProperty("--sp-pct",`${o/n*100}%`)):(e.disabled=!0,t.textContent="--:--",s.textContent="--:--")},500))}const Li=new Set;function De(){const e=(location.hash||"").replace(/^#/,"")||"/home";let t="",s=e;const a=e.indexOf("#");a>=0&&(t=e.slice(a+1).split("?")[0],s=e.slice(0,a));const i=s.startsWith("/")?s:"/"+s,n=i.indexOf("?"),o=n===-1?i:i.slice(0,n),r=n===-1?"":i.slice(n+1),c=o.split("/").filter(Boolean).map((d,u)=>{if(u===0)return d;try{return decodeURIComponent(d)}catch{return d}});return{path:"/"+(c[0]||"home"),parts:c,query:Object.fromEntries(new URLSearchParams(r)),elementId:t,raw:i}}function G(e){const s=(e.startsWith("#")?e:"#"+(e.startsWith("/")?e:"/"+e)).replace(/^#/,"");if((location.hash||"").replace(/^#/,"")===s){Li.forEach(i=>i(De()));return}location.hash=s}function _g(e){return Li.add(e),()=>Li.delete(e)}function Og(){const e=()=>Li.forEach(t=>t(De()));window.addEventListener("hashchange",e),location.hash?e():location.hash="/home"}const qg={BASE_URL:"/pikk-app/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BASE:"/pikk-app/",VITE_BUILD_SHA:"194014b7406306721d04a658841794d118b3fdde",VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},On=qg&&"/pikk-app/"||"/",Es=On.endsWith("/")?On.slice(0,-1):On;function yt(e){if(e==null||e==="")return e;const t=String(e);return/^(https?:|data:|blob:|idb:|#|\/\/)/i.test(t)||Es&&(t===Es||t.startsWith(Es+"/"))?t:t.startsWith("/")?Es+t:(Es||"")+"/"+t}function Jd(e=document){Es&&(e.querySelectorAll("[src]").forEach(t=>{const s=t.getAttribute("src");if(!s)return;const a=yt(s);a!==s&&t.setAttribute("src",a)}),e.querySelectorAll("[srcset]").forEach(t=>{const s=t.getAttribute("srcset");if(!s||!s.includes("/"))return;const a=s.replace(/(^|,\s*)(\/(?!\/)[^\s,]+)/g,(i,n,o)=>n+yt(o));a!==s&&t.setAttribute("srcset",a)}),e.querySelectorAll("[data-zoom]").forEach(t=>{const s=t.getAttribute("data-zoom");if(!s)return;const a=yt(s);a!==s&&t.setAttribute("data-zoom",a)}),e.querySelectorAll("[poster]").forEach(t=>{const s=t.getAttribute("poster");if(!s)return;const a=yt(s);a!==s&&t.setAttribute("poster",a)}))}function Qd(e,t){e&&e.querySelectorAll("a[data-path]").forEach(s=>{const a=s.getAttribute("data-path")===t;s.classList.toggle("on",a),a?s.setAttribute("aria-current","page"):s.removeAttribute("aria-current")})}function Rg(e,t){var i,n,o;const s=(o=(n=(i=t==null?void 0:t.querySelector)==null?void 0:i.call(t,"h1"))==null?void 0:n.textContent)==null?void 0:o.replace(/\s+/g," ").trim();return s?s.slice(0,80):(String((e==null?void 0:e.path)||"/home").split("/").filter(Boolean).pop()||"home").replace(/[-_]+/g," ").replace(/\b\w/g,r=>r.toUpperCase())}function Ng(e,t,s,a=document){const i=Rg(e,t);return a.title=`${i} | PIKK`,s&&(s.textContent=`${i} page loaded`),i}function Bg({drawer:e,scrim:t,trigger:s},a,i=!1){var o;if(!e||!t||!s)return;const n=!!a;e.classList.toggle("open",n),e.setAttribute("aria-hidden",String(!n)),e.inert=!n,t.classList.toggle("show",n),s.setAttribute("aria-expanded",String(n)),s.setAttribute("aria-label",n?"Close navigation menu":"Open navigation menu"),n?(o=e.querySelector("button, a[href]"))==null||o.focus():i&&s.focus()}async function Kg(){var s;if(!ve()){os();return}const e=_().user;e&&e.authSource!=="backend"&&ns();const t=Ft();try{const a=await Ye.me();if(!pe(t))return;a!=null&&a.user?(xs(a.user),hi(a.user),Pi()):os(),qo((a==null?void 0:a.roles)||[])}catch(a){if(!pe(t))return;if((a==null?void 0:a.status)===401){qo([]),os(),((s=_().user)==null?void 0:s.authSource)==="backend"&&ns();return}console.warn("PIKK startup session check failed",a)}}function Xd(e){return`plan ${String(e||"")}`}function jg(e){const t=new Date(e);return Number.isNaN(t.getTime())?"":t.toISOString().slice(0,10)}function Zd(e){if(!e||e.mode!=="api")return null;switch(e.phase){case"signed_out":return"Sign in to see your membership status.";case"loading":return"Checking membership status…";case"error":return"Membership status is unavailable right now."}if(e.status!=="active")return e.billing_configured?"No active membership.":"No active membership · memberships are not available yet.";let t=`Active membership · ${Xd(e.plan)}`;const s=e.current_period_end?jg(e.current_period_end):"";return s&&(t+=e.cancel_at_period_end?` · ends ${s}`:` · current period ends ${s}`),t+=" · member perks are not enabled yet",t}function eu(e){return!e||e.mode!=="api"?null:e.phase==="loading"?"Membership · checking…":e.phase==="error"?"Membership · unavailable":e.phase==="signed_out"?null:e.status==="active"?`Member · ${Xd(e.plan)}`:"No membership"}function tu(e,t){if(!e||typeof e.querySelectorAll!="function")return;const s=Zd(t),a=eu(t);e.querySelectorAll("[data-server-membership]").forEach(i=>{const o=i.getAttribute("data-server-membership")==="chip"?a:s;i.textContent=o||"",i.hidden=!o,i.setAttribute("data-membership-phase",t&&t.phase?t.phase:"demo"),t&&t.phase==="ready"?i.setAttribute("data-membership-status",t.status):i.removeAttribute("data-membership-status")})}const Fg="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function su(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||Fg).replace(/\/$/,"")}function gn(){return!!su()}async function ks(e,{method:t="GET",body:s}={}){var o,r,c;const a=su();if(!a){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const i=await fetch(a+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await i.json()}catch{}if(!i.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${i.status})`);throw d.status=i.status,d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d}return n}const _t={list:()=>ks("/messages/conversations"),unreadCount:()=>ks("/messages/unread-count"),start:e=>ks("/messages/conversations",{method:"POST",body:{handle:e}}),get:e=>ks("/messages/conversations/"+encodeURIComponent(e)),send:(e,t)=>ks("/messages/conversations/"+encodeURIComponent(e)+"/messages",{method:"POST",body:{message:t}}),markRead:e=>ks("/messages/conversations/"+encodeURIComponent(e)+"/read",{method:"POST",body:{}})},Ug="dbs_media_v1",Ns="blobs",Gg=1;function au(){return new Promise((e,t)=>{const s=indexedDB.open(Ug,Gg);s.onupgradeneeded=()=>{const a=s.result;a.objectStoreNames.contains(Ns)||a.createObjectStore(Ns,{keyPath:"id"})},s.onsuccess=()=>e(s.result),s.onerror=()=>t(s.error||new Error("idb open failed"))})}async function Vg(e,t,s={}){const a=await au();return new Promise((i,n)=>{const o=a.transaction(Ns,"readwrite");o.objectStore(Ns).put({id:e,blob:t,mime:t.type||s.mime||"application/octet-stream",name:s.name||"",size:t.size||0,at:Date.now()}),o.oncomplete=()=>i(e),o.onerror=()=>n(o.error)})}async function Hg(e){const t=await au();return new Promise((s,a)=>{const n=t.transaction(Ns,"readonly").objectStore(Ns).get(e);n.onsuccess=()=>s(n.result||null),n.onerror=()=>a(n.error)})}const qn=new Map;async function vn(e){if(!e)return"";if(e.startsWith("idb:")){const t=e.slice(4);if(qn.has(t))return qn.get(t);const s=await Hg(t);if(!(s!=null&&s.blob))return"";const a=URL.createObjectURL(s.blob);return qn.set(t,a),a}return e}function zg(e="blob"){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}function Rn(e,t){return`<article class="pikk-ad-slot pikk-ad-${e.tier}" data-promo-tier="${e.tier}" aria-label="${e.name} slot ${t}, pricing preview">
    <span class="pikk-ad-slot-top"><span class="pikk-ad-slot-icon" aria-hidden="true">▶</span><span class="pikk-ad-slot-number">0${t}</span></span>
    <strong>${e.name}</strong>
    <span class="pikk-ad-slot-description">Available placement · booking coming soon</span>
    <span class="pikk-ad-slot-prices"><b>$${e.day}</b><small>/ 24 hours</small></span>
    <span class="pikk-ad-slot-week">$${e.week} / 7 days</span>
  </article>`}function iu(){return`<section class="pikk-featured-inventory" aria-label="Featured on PIKK sponsored placement pricing">
      <div class="pikk-featured-heading"><div><p class="kicker">Creator &amp; brand visibility</p><h2>Featured on PIKK</h2></div><span class="pikk-featured-sponsored">Sponsored placements</span></div>
      <p class="pikk-featured-intro">Six premium advertising positions on each page. Preview pricing below; booking and checkout are not active yet.</p>
      <div class="pikk-featured-rows">
        <div class="pikk-featured-row pikk-featured-row-hero">${Rn(gi[0],1)}</div>
        <div class="pikk-featured-row pikk-featured-row-two">${[1,2].map(e=>Rn(gi[1],e)).join("")}</div>
        <div class="pikk-featured-row pikk-featured-row-three">${[1,2,3].map(e=>Rn(gi[2],e)).join("")}</div>
      </div>
      <p class="pikk-featured-footnote">Home and Videos placements are priced separately. Rates are introductory proposals; no paid placement or guaranteed views are currently offered.</p>
    </section>`}function Wg(e){return`<div class="pikk-stories-promotions" data-featured-context="videos">
    <section class="pikk-stories-strip" aria-label="PIKK Stories preview">
      <div class="pikk-featured-heading"><div><p class="kicker">Connect in 24 hours</p><h2>PIKK Stories</h2></div><span class="pikk-featured-state">Coming soon</span></div>
      <div class="pikk-stories-preview">
        <div class="pikk-story-preview"><span class="pikk-story-ring"><span aria-hidden="true">＋</span></span><strong>Your Story</strong></div>
        <p>Share moments with your followers. Stories will disappear after 24 hours once publishing launches.</p>
      </div>
    </section>
    ${iu()}
  </div>`}const Yg=Object.freeze(["Music","Rap","Gaming","Dance","Comedy","Sports","Art","Fashion"]),dr=15;function Jg(){return`
  <section class="pikk-hs pikk-matchup" id="homeMatchUp" data-hs="matchup" data-test-mode aria-labelledby="homeMatchUpH">
    <div class="pikk-hs-head"><div><p class="kicker">Random 1-on-1 video chat</p>
      <h2 id="homeMatchUpH">PIKK Match Up <span class="pikk-badge-18" aria-label="18 plus only">18+</span> <span class="chip pikk-mu-test">TEST MODE</span></h2></div></div>
    <p class="pikk-mu-lead">Demo preview only — no camera or microphone is used and no real people are matched.</p>
    <div class="pikk-mu-tags" role="group" aria-label="Interest tags">${Yg.map(t=>`<button type="button" class="pikk-mu-tag" data-mu-tag="${l(t)}" aria-pressed="false">${l(t)}</button>`).join("")}</div>
    <div class="pikk-mu-stage">
      <div class="pikk-mu-tile pikk-mu-you" aria-label="Your tile (placeholder)"><span aria-hidden="true">◉</span><small>You · camera off (demo)</small></div>
      <div class="pikk-mu-tile pikk-mu-them" aria-label="Match tile (placeholder)"><span aria-hidden="true">?</span><small data-mu-status>Demo match placeholder</small></div>
    </div>
    <div class="pikk-mu-timer" aria-live="polite"><span data-mu-time>${dr}</span>s
      <button type="button" class="pikk-mu-btn" data-mu-add>+15s Add time</button></div>
    <div class="pikk-mu-actions">
      <button type="button" class="pikk-mu-btn pikk-mu-start" data-mu-start>Start matching</button>
      <button type="button" class="pikk-mu-btn" data-mu-next disabled>Skip / Next</button>
      <button type="button" class="pikk-mu-btn" data-mu-friend disabled>Add friend</button>
      <button type="button" class="pikk-mu-btn" data-mu-report disabled>Report</button>
      <button type="button" class="pikk-mu-btn" data-mu-block disabled>Block</button>
    </div>
    <p class="pikk-mu-safety" role="note"><strong>Safety:</strong> 18+ only. Never share personal info. Report or Block ends a chat right away. Live matching launches only after age verification and moderation are in place — this is a demo.</p>
  </section>`}function Qg(e){const t=e.querySelector("#homeMatchUp");if(!t)return;const s=g=>t.querySelector(g),a=s("[data-mu-time]"),i=s("[data-mu-status]");let n=dr,o=null,r=0;const c=()=>{o&&clearInterval(o),o=null},d=g=>["[data-mu-next]","[data-mu-friend]","[data-mu-report]","[data-mu-block]"].forEach(v=>{s(v).disabled=!g}),u=()=>[...t.querySelectorAll('.pikk-mu-tag[aria-pressed="true"]')].map(g=>g.dataset.muTag),p=()=>{c(),r+=1,n=dr,a.textContent=n,d(!0);const g=u();i.textContent=`Demo round ${r}${g.length?" · "+g.join(", "):""} · placeholder, not a real user`,o=setInterval(()=>{if(!document.body.contains(t))return c();n-=1,a.textContent=Math.max(n,0),n<=0&&(c(),d(!1),i.textContent="Time up (demo). Tap Start matching again.")},1e3)};t.querySelectorAll(".pikk-mu-tag").forEach(g=>g.addEventListener("click",()=>{const v=g.getAttribute("aria-pressed")!=="true";g.setAttribute("aria-pressed",String(v)),g.classList.toggle("is-on",v)})),s("[data-mu-start]").addEventListener("click",p),s("[data-mu-next]").addEventListener("click",p),s("[data-mu-add]").addEventListener("click",()=>{o&&(n+=15,a.textContent=n)}),s("[data-mu-friend]").addEventListener("click",()=>{i.textContent="Friend request (demo) — not sent; no real user."});const m=g=>{c(),d(!1),i.textContent=`${g} (demo) — chat ended. Real reports go to moderation at launch.`};s("[data-mu-report]").addEventListener("click",()=>m("Reported")),s("[data-mu-block]").addEventListener("click",()=>m("Blocked"))}const Xg=e=>(String(e||"").match(/(?:v=|embed\/|youtu\.be\/)([\w-]{6,})/)||[])[1]||"",dl=e=>{const t=Xg(e);return t?`https://i.ytimg.com/vi/${t}/hqdefault.jpg`:""},ws=(e,t="")=>e?`<img src="${l(e)}" alt="${l(t)}" loading="lazy" decoding="async"/>`:'<span class="hs-ph" aria-hidden="true">◆</span>',He=(e,t,s,a,i,n="")=>`
  <section class="pikk-hs" id="hs-${e}" data-hs="${e}" aria-labelledby="hs-${e}-h">
    <div class="pikk-hs-head"><div><p class="kicker">${l(a)}</p><h2 id="hs-${e}-h">${l(t)}</h2></div><a class="pikk-hs-all" href="${s}" data-see-all>See all →</a></div>
    <div class="pikk-hs-row" role="list">${i}</div>${n?`<p class="pikk-hs-note">${l(n)}</p>`:""}
  </section>`,_e=(e,t,s,a,i="",n="")=>`<a class="pikk-hs-card ${i}" role="listitem" href="${e}"><span class="pikk-hs-media">${t}${n?`<span class="pikk-hs-badge">${l(n)}</span>`:""}</span><strong>${l(s)}</strong>${a?`<small>${l(a)}</small>`:""}</a>`,Zg=["live","connect","posts","videos","music","dating","contest","matchup","battles","shop","more"],Ze=Object.freeze({music:"#/music",posts:"#/posts",videos:"#/videos",live:"#/live",connect:"#/connect",dating:"#/dating",games:"#/games",battles:"#/giftbattles",contest:"#/contest/twerk",shop:"#/shop"}),ev=Object.freeze([["#/clips","Clips","Short clips feed"],["#/openmic","Open Mic","24/7 category · TEST MODE"],["#/spotlight","Spotlight","Request a feature · TEST MODE"],["#/multiguest","Multi-guest Live","Coming soon"],["#/fanclubs","Fan clubs","Coming soon"],["","Events","Coming soon · no page yet"],["#/crew","PIKK Crew","Private story list"],["#/story","Stories","Post a story"],["#/favorites","Favorites","Saved on this device"],["#/payments","$ Payments","Hub · TEST MODE · not live"],["#/wallet","Wallet","Coins · TEST MODE"],["#/earnings","Earnings","Creator payouts · TEST MODE"],["#/loyalty","Loyalty","Rewards · Coming soon"],["#/refer","Refer a friend","Invite link"],["#/ai-artists","AI Artists","Coming soon"],["#/vault","Vault","Exclusive drops · Coming soon"],["#/shield","PIKK Shield","Safety tools"],["#/support","Support","Help & contact"],["#/settings","Settings","Your preferences"],["#/updates","Updates","What’s new"],["#/notifications","Notifications","Your alerts"],["#/profile-shop","Profile shop","Creator storefront · TEST MODE"],["#/share","Share PIKK","Invite & share links"],["#/launch","Launch","Launch plan · Coming soon"],["#/phases","Roadmap phases","What ships next"],["#/guidelines","Community guidelines","Rules & safety"],["#/terms","Terms","Draft terms"],["#/privacy","Privacy","Draft privacy policy"]]);function tv(){const e=bt.map(g=>_e("#/music",ws(g.cover,g.title),g.title,`${g.artist} · ${g.type==="album"?"Album":"Single"}${g.year?" · "+g.year:""}`,"is-square",g.type==="album"?"Album":"Track")).join("")+[["#/music?view=playlists","Playlists","Curated lists"]].map(([g,v,b])=>_e(g,'<span class="hs-ph" aria-hidden="true">♪</span>',v,b,"is-chip")).join(""),s=ge.filter(g=>g.category==="Music Videos").slice(0,6).map((g,v)=>_e(v%3===1?"#/shorts":"#/posts",ws(dl(g.youtube),g.title),g.title,v%3===0?"Picture · house":v%3===1?"Short · house":"Video · house",v%3===1?"is-tall":"is-square",v%3===0?"Photo":v%3===1?"Short":"Video")).join(""),a=ge.slice(0,8).map(g=>_e("#/videos",ws(dl(g.youtube),g.title),g.title,`${g.artist||"DatBoiSkeet"} · PIKK Official`,"is-wide")).join(""),i=[["#/live","Live Rooms","Directory preview · TEST MODE"],["#/live?go=1","Go Live","Start a stream · TEST MODE"],["#/viral-live","24/7 Viral Live","Rotating clips · preview"]].map(([g,v,b])=>_e(g,'<span class="hs-ph hs-live" aria-hidden="true">●</span>',v,b,"is-chip")).join(""),n=[["#/explore","People","Discover creators"],["#/communities","Communities","Topics & votes · TEST MODE"],["#/community","PIKK Lounge","Channel rooms"],["#/live","Live connections","Rooms · TEST MODE"],["#/messages","Messages","Your inbox"],["#/connect#connect-random-chat","Random Chat","18+ · TEST MODE"],["#/connect#connect-multistream","Multi-platform go-live","TEST MODE · no real relay"]].map(([g,v,b])=>_e(g,'<span class="hs-ph" aria-hidden="true">◎</span>',v,b,"is-chip")).join(""),o=_e("#/dating",'<span class="hs-ph hs-18" aria-hidden="true">18+</span>',"PIKK Dating · pre-launch","Adults only · age & ID verification and safety review before launch. No profiles shown.","is-wide is-teaser"),c=_e("#/blockwars",ws("/blockwars-preview/01-title.jpg","Block Wars"),"Block Wars","Coming Soon · gameplay paused","is-wide","Coming Soon")+rt.filter(g=>g.name!=="Block Wars").map(g=>_e("#/games",ws(_a(g),g.name),g.name,"Coming Soon · concept art","is-square","Coming Soon")).join(""),d=[["#/giftbattles","Live Battles","Battle area · preview"],["#/roast-arena","Roast Arena","Matchups · preview"]].map(([g,v,b])=>_e(g,'<span class="hs-ph" aria-hidden="true">⚔</span>',v,b,"is-chip")).join(""),u=je.slice(0,8).map(g=>_e("#/shop",ws(g.image,g.name),g.name,`$${g.price} · Foreign X-Change`,"is-square")).join("")+_e("#/shop",'<span class="hs-ph" aria-hidden="true">⌂</span>',"Foreign X-Change store","Official merch store · checkout on merchant site","is-chip"),m={music:He("music","Music",Ze.music,"Tracks & albums",e),posts:He("posts","Posts",Ze.posts,"Pictures · shorts · videos",s,"House samples from official releases."),videos:He("videos","Videos",Ze.videos,"Long-form",a),live:He("live","Live",Ze.live,"Live now & go live",i,"Live streaming is TEST MODE; no viewer counts are shown."),connect:He("connect","Connect",Ze.connect,"People · communities · live",n),dating:He("dating","Dating",Ze.dating,"18+ · safety-gated",o),games:He("games","Games",Ze.games,"PIKK Arcade · all games",c,"Concept previews · games are not playable yet."),battles:He("battles","Battles & Roast",Ze.battles,"Head-to-head",d),contest:He("contest","Contests",Ze.contest,"18+ · community",'<div class="pikk-hs-contest" role="listitem"><strong class="pikk-contest-title">Twerk Contest</strong><span class="pikk-badge-18" aria-label="18 plus only">18+</span><a class="pikk-contest-enter" href="#/contest/twerk">Enter</a></div>'),matchup:Jg(),more:He("more","More on PIKK","#/explore","Every feature · one tap",ev.map(([g,v,b])=>g?_e(g,'<span class="hs-ph" aria-hidden="true">◆</span>',v,b,"is-chip"):`<div class="pikk-hs-card is-chip is-soon" role="listitem"><span class="pikk-hs-media"><span class="hs-ph" aria-hidden="true">◆</span></span><strong>${l(v)}</strong><small>${l(b)}</small></div>`).join("")),shop:He("shop","Shop",Ze.shop,"Featured products & stores",u)};return`<div class="pikk-home-showcase" id="pikkHomeShowcase">${Zg.map(g=>m[g]).join("")}</div>`}const sv=Object.freeze(["partyline","board","livechat","servers"]),av={partyline:{title:"Party Line",kicker:"Voice + chat rooms",detail:"Drop-in group voice lines with chat. Coming soon — needs Safety review and the backend.",soon:!0},board:{title:"Message Board",kicker:"Public posts & replies",detail:"Short posts, replies and reposts from the community · TEST MODE",href:"#/posts"},livechat:{title:"Live Chat Room",kicker:"Chat during streams",detail:"Chat alongside live rooms · TEST MODE preview",href:"#/live"},servers:{title:"Community Servers",kicker:"Servers & channels",detail:"PIKK Lounge channel rooms and topic communities · TEST MODE",href:"#/community",extra:["#/communities","Browse communities"]}};function iv(){return`<section class="pikk-hub" id="home-hub" aria-label="PIKK community">${sv.map(t=>{const s=av[t],a=`<p class="kicker">${l(s.kicker)}</p><h3>${l(s.title)}</h3><p>${l(s.detail)}</p>`;return s.soon?`<div class="card pikk-hub-card is-soon" id="home-${t}" data-hub="${t}" data-coming-soon role="button" tabindex="0">${a}<span class="chip">Coming soon</span></div>`:`<div class="card pikk-hub-card" id="home-${t}" data-hub="${t}">${a}<div class="row wrap"><a class="btn primary" href="${s.href}">Open ${l(s.title)}</a>${s.extra?`<a class="btn ghost" href="${s.extra[0]}">${l(s.extra[1])}</a>`:""}</div></div>`}).join("")}</section>`}typeof document<"u"&&document.addEventListener("click",e=>{var i,n,o,r;const t=(n=(i=e.target).closest)==null?void 0:n.call(i,"[data-psv]");if(!t)return;const s=(o=t.closest(".pikk-psv"))==null?void 0:o.querySelector("[data-psv-track]");if(!s)return;const a=((r=s.querySelector(".pikk-psv-slide"))==null?void 0:r.getBoundingClientRect().width)||240;s.scrollBy({left:Number(t.dataset.psv)*(a+12),behavior:"smooth"})});const nv={Explore:"🧭","Shorts / Clips":"▶",Music:"🎵",Videos:"🎬",Posts:"📸",Live:"🔴","PIKK Lounge":"💬",Vault:"🔐",Marketplace:"🛍️",Missions:"🎯"},Di=[{id:"toplive",label:"Top live"},{id:"videos",label:"Videos"},{id:"rising",label:"Rising"},{id:"hot",label:"Hot lives"},{id:"songs",label:"Songs"}],rv=8e3,ro="dbs_home_stage_v2",ov=["dbs_home_stage"],nu='<span class="chip pikk-example-tag" title="Example data · not real viewers">Example</span>';function ru(e){const t=Number(e)||0;return t>=1e3?`${(t/1e3).toFixed(t>=1e4?0:1)}k`:String(t)}function Za(e){return e?!!(e.house||e.hostId==="dbs"||e.hostName==="DatBoiSkeet"):!1}function ul(e){return e?!!(e.house||e.userId==="dbs"||e.username==="DatBoiSkeet"):!1}function lv(e=3){const t=Ys(),s=t.filter(n=>!Za(n)),a=t.filter(n=>Za(n)),i=s.slice(0,Math.max(2,e-1));for(a[0]&&i.push(a[0]);i.length<e&&s[i.filter(n=>!Za(n)).length];){const n=s[i.filter(o=>!Za(o)).length];if(!n||i.includes(n))break;i.push(n)}return i.slice(0,e)}function cv(e=4){const t=fd(Math.max(8,e+4)),s=t.filter(n=>!ul(n)),a=t.filter(n=>ul(n)),i=[...s.slice(0,3)];a[0]&&i.push(a[0]);for(const n of s.slice(3)){if(i.length>=e)break;i.includes(n)||i.push(n)}for(const n of a.slice(1)){if(i.length>=e)break;i.includes(n)||i.push(n)}return i.slice(0,e)}function ou(){const e=_().live,t=Ys().map(s=>({...s}));if(e&&!e.endedAt){const s=Math.max(0,Number(e.viewers)||0),a=Math.max(0,Number(e.giftsTotal)||0);t.push({id:e.id||"session",hostId:e.hostId,hostName:e.hostName||"Creator",title:e.title||"Live now",viewers:s,giftsTotal:a,score:s+a*20,house:e.hostId==="dbs"||e.hostName==="DatBoiSkeet"})}return t.sort((s,a)=>(Number(a.viewers)||0)-(Number(s.viewers)||0)||(Number(a.score)||0)-(Number(s.score)||0)),t[0]||null}function vi(e,{rising:t=!1}={}){const s=e.house?"House":t?"Rising":"Hot",a=Number(e.viewers)||0,i=ru(a),n=t&&e.playbacksToday!=null?` · ~${l(String(e.playbacksToday))} playbacks today`:"";return`
    <a class="home-live-card" href="#/live">
      <div class="live-hoodie" aria-hidden="false">
        <span class="live-hoodie-pill">LIVE</span>
        <span class="live-hoodie-viewers" title="${l(i)} watching · example">${l(i)}</span>${nu}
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
    </a>`}function dv(e){return e.mediaType==="video"?"Video":e.image||e.mediaType==="image"?"Pic":"Post"}function uv(e){if(!e)return"";const t=Number(e.playsToday)||0,s=t>=1e3?`${(t/1e3).toFixed(t>=1e4?0:1)}k`:String(t),a=e.cover?`<img class="la-thumb" src="${l(e.cover)}" alt="" loading="lazy" />`:'<span class="la-thumb la-thumb-empty" aria-hidden="true">♪</span>',i=e.demo?" · DEMO seed":"";return`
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
    </li>`}function pv(e){const t=Number(e.viewers)||0,s=ru(t),a=e.house?"House":"Hot";return`
    <li class="la-row la-live">
      <a class="la-main" href="#/live">
        <span class="la-hoodie" aria-label="Live · ${l(s)} watching (example data)">
          <span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span>
          <span class="live-hoodie-viewers">${l(s)}</span>${nu}
        </span>
        <span class="la-body">
          <strong>@${l(e.hostName)}</strong>
          <span class="la-preview">${l(e.title||"Live now")}</span>
          <span class="la-stats muted">${l(s)} watching (example) · ${l(String(e.giftsTotal||0))} gifts · score ${l(String(e.score||0))}</span>
        </span>
      </a>
      <span class="chip">${l(a)}</span>
    </li>`}function mv(e){const t=e.postId||e.id,s=dv(e),a=e.image?`<img class="la-thumb" src="${l(e.image)}" alt="" loading="lazy" />`:`<span class="la-thumb la-thumb-empty" aria-hidden="true">${l(((e.username||"?")[0]||"?").toUpperCase())}</span>`,i=e.house?" · house":"";return`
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
    </li>`}function hv(e){const t=e.coverRef&&!String(e.coverRef).startsWith("idb:")?e.coverRef:"";return`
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
    </li>`}function fv(){for(const e of ov){try{sessionStorage.removeItem(e)}catch{}try{localStorage.removeItem(e)}catch{}}try{localStorage.removeItem(ro)}catch{}}function lu(){fv();try{const e=sessionStorage.getItem(ro);if(Di.some(t=>t.id===e))return e}catch{}return"toplive"}function gv(e){try{sessionStorage.setItem(ro,e)}catch{}}function _i(e){return"$"+Number(e||0).toLocaleString(void 0,{maximumFractionDigits:2})}function vv(e){const t=Math.max(0,e-Date.now()),s=Math.floor(t/36e5),a=Math.floor(t%36e5/6e4);return t<=0?"Ended":`${s}h ${a}m left`}function bv(e){const t=e?Math.min(100,Math.round(e.raised/(e.targetAmount||1)*100)):0;return`<a class="home-goal-slim" id="home-app-goal" href="#/donate" aria-label="PIKK daily goal ${t}% funded. Open Donate">
    <span class="home-goal-slim-label"><strong>PIKK goal</strong><small>${e?`${_i(e.raised)} of ${_i(e.targetAmount)} · TEST MODE`:"No goal today"}</small></span>
    <span class="home-goal-slim-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${t}"><span style="width:${t}%"></span></span>
    <span class="btn primary home-goal-slim-btn">Donate</span>
  </a>`}function cu(e){if(!e)return'<p class="muted" style="margin:0">No daily app goal right now.</p>';const t=Math.min(100,Math.round(e.raised/(e.targetAmount||1)*100));return`
    <div class="home-goal-head"><strong class="home-goal-name">${l(e.name)}</strong>
      <span class="chip home-goal-time" id="homeGoalTimeLeft">${vv(e.endsAt)}</span></div>
    <div class="home-goal-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${t}">
      <div class="home-goal-fill" style="width:${t}%"></div></div>
    <p class="muted home-goal-amounts" style="margin:6px 0 10px">${_i(e.raised)} raised of ${_i(e.targetAmount)} · ${t}%</p>
    <div class="row wrap" style="gap:8px">
      ${[50,100,250].map(s=>`<button type="button" class="btn ghost home-goal-donate" data-goal-id="${l(e.id)}" data-coins="${s}">Donate ${s} coins</button>`).join("")}
      <form class="home-goal-custom-form" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:end">
        <label style="flex:1;min-width:125px">Custom coins
          <input class="home-goal-custom-coins" type="number" inputmode="numeric" min="1" max="1000000" step="1" required placeholder="Enter coins" style="width:100%" />
        </label>
        <button type="submit" class="btn primary">Donate custom</button>
      </form>
    </div>`}function yv(){var Ce;const e=xp.map(M=>`
    <a class="preview-card" href="#${M.route}${M.hash?"#"+M.hash:""}">
      <span class="pc-icon" aria-hidden="true">${nv[M.title]||"◆"}</span>
      <strong>${l(M.title)}</strong>
      <span class="muted">${l(M.blurb)}</span>
    </a>`).join(""),t=Cs.map(M=>`
    <a class="cover-card" href="#/music">
      <div class="cover-frame">
        <span class="badge-cs">${l(M.status)}</span>
        <img src="${l(M.cover)}" alt="${l(M.title)}" loading="lazy" />
      </div>
      <div class="t">${l(M.title)}</div>
      <div class="sub">${l(M.artist)}</div>
    </a>`).join(""),s=ge.filter(M=>(M.category||"Music Videos")==="Music Videos"),a=s.filter(M=>M.featured),i=a.length?a:s.slice(0,6),n=i[0]||s[0]||ge[0],o=xr[0];i.map(M=>`
    <div class="vid">
      <a class="thumb" href="${l(M.youtube)}" target="_blank" rel="noopener" aria-label="Play ${l(M.title)}"><span>▶</span></a>
      <div>
        <strong>${l(M.title)}</strong>
        <div class="muted" style="font-size:12px;margin-top:4px">
          <a href="${l(M.youtube)}" target="_blank" rel="noopener">Watch on YouTube</a>
          · <a href="#/videos">Embed on Videos</a>
        </div>
      </div>
    </div>`).join("");const r=i.map((M,Pe)=>`
    <button type="button" class="mv-pick${Pe===0?" on":""}" data-embed="${l(M.embed)}" data-title="${l(M.title)}" data-yt="${l(M.youtube)}">
      <span class="mv-pick-play" aria-hidden="true">▶</span>
      <span class="mv-pick-t">${l(M.title)}</span>
    </button>`).join("");o&&`${l(kt(o.embed))}${l(o.title)}${l(o.youtube)}`;const d=rs({publishedOnly:!0,types:["picture"]}).map(M=>`
    <div class="cover-card catalog-admin-home" data-id="${l(M.id)}">
      <div class="cover-frame">
        <span class="badge-cs">From Admin</span>
        <img data-idb-src="${l(M.coverRef&&M.coverRef.startsWith("idb:")?M.coverRef:"")}" src="${l(M.coverRef&&!M.coverRef.startsWith("idb:")?M.coverRef:"")}" alt="${l(M.title)}" loading="lazy" />
      </div>
      <div class="t">${l(M.title)}</div>
      <div class="sub">${l(M.artist)}</div>
    </div>`).join("");rs({publishedOnly:!0,types:["video"]}).slice(0,3).map(M=>`
    <div class="vid catalog-admin-home" data-id="${l(M.id)}">
      <a class="thumb" href="${l(M.youtube||"#/videos")}" ${M.youtube?'target="_blank" rel="noopener"':""}><span>▶</span></a>
      <div>
        <strong>${l(M.title)}</strong>
        <div class="muted" style="font-size:12px;margin-top:4px">${l(M.artist)} · Admin</div>
      </div>
    </div>`).join("");const p=_().live,m=p&&!p.endedAt?`<li class="la-row la-session"><a class="la-main" href="#/live"><span class="la-hoodie" aria-label="Live now"><span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span><span class="live-hoodie-viewers">Demo · no real viewers</span></span><span class="la-body"><strong>@${l(p.hostName)}</strong><span class="la-preview">${l(p.title||"Live now")}</span><span class="la-stats muted">${l(String(p.viewers||0))} watching · your session</span></span></a><span class="chip">Live</span></li>`:"",g=bd(),v=uv(g),b=lv(3),y=cv(4),k=rs({publishedOnly:!0,types:["picture"]}).slice(0,2),S=b.map(pv).join(""),$=y.map(mv).join(""),w=k.map(hv).join(""),C=`${v}${m}${S}${$}${w}
        <li class="la-row la-kicker"><span class="la-main la-kicker-main"><span class="la-body"><strong>Ladies Only</strong><span class="la-preview">Art live on Music · playback when it drops</span></span></span><span class="chip">Music</span></li>
        <li class="la-row la-kicker"><a class="la-main" href="#/restream"><span class="la-body"><strong>PIKK Restream</strong><span class="la-preview">Stream to YouTube, TikTok, Twitch &amp; more — free inside PIKK</span></span></a><span class="chip">Restream</span></li>${!v&&!S&&!$&&!w&&!m?'<li class="la-row"><span class="la-main la-kicker-main"><span class="la-body"><span class="la-preview muted">No hot activity yet — engage on Posts / go Live to spike the feed.</span></span></span><span class="chip">TEST</span></li>':""}`,E=lu(),R=Di.map(M=>`
    <button type="button" class="home-stage-tab${M.id===E?" on":""}" role="tab"
      aria-selected="${M.id===E?"true":"false"}" data-stage="${M.id}" id="stage-tab-${M.id}">
      ${l(M.label)}
    </button>`).join(""),x=Ys().slice(0,5),O=Mf().slice(0,5),K=x.map(M=>vi(M)).join("")||'<p class="muted">No hot lives yet — seed from Live / Hot Feed.</p>',I=O.map(M=>vi(M,{rising:!0})).join("")||'<p class="muted">No rising streamers yet.</p>',N=Cs.map(M=>`
    <a class="home-song-card" href="#/music">
      <img src="${l(M.cover)}" alt="" loading="lazy" />
      <div>
        <strong>${l(M.title)}</strong>
        <div class="muted" style="font-size:12px">${l(M.artist)} · ${l(M.status)}</div>
        <span class="chip" style="margin-top:6px">Enhancement · Coming Soon</span>
      </div>
    </a>`).join(""),B=ou(),U=B?vi(B):'<p class="muted">No live streams right now — go Live or check Hot Feed.</p>',J=`
    <div class="home-stage-panel${E==="toplive"?" on":""}" data-panel="toplive" role="tabpanel" id="homeTopLivePanel" ${E==="toplive"?"":"hidden"}>
      <p class="muted home-stage-lead">Top live · highest viewers right now. Red LIVE hoodie on the card · updates as rankings change.</p>
      <div class="home-live-grid" id="homeTopLiveGrid">${U}</div>
      <a class="btn ghost block" href="#/live" style="margin-top:10px">Open Live</a>
    </div>`,j=`
    <div class="home-stage-panel${E==="videos"?" on":""}" data-panel="videos" role="tabpanel" ${E==="videos"?"":"hidden"}>
      <div class="hero-video" id="homeFeaturedVideo">
        <iframe
          id="homeFeaturedIframe"
          src="${l(kt(n.embed))}"
          title="${l(n.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          loading="lazy"></iframe>
      </div>
      <div class="hero-caption">
        <strong id="homeFeaturedTitle">${l(n.title)}</strong>
        <a href="#/videos">All videos →</a>
      </div>
      <div class="mv-carousel" role="tablist" aria-label="Official music videos">${r}</div>
    </div>`,H=`
    <div class="home-stage-panel${E==="rising"?" on":""}" data-panel="rising" role="tabpanel" ${E==="rising"?"":"hidden"}>
      <p class="muted home-stage-lead">Rising streamers · mid-tier creators from §38 Hot Feed signals (non-house). TEST MODE seeds.</p>
      <div class="home-live-grid">${I}</div>
      <a class="btn ghost block" href="#/live" style="margin-top:10px">Open Live</a>
    </div>`,he=`
    <div class="home-stage-panel${E==="hot"?" on":""}" data-panel="hot" role="tabpanel" ${E==="hot"?"":"hidden"}>
      <p class="muted home-stage-lead">Hot lives · ranked by viewers + gifts score (house OK). Strong playbacks / spikes from earlier today count.</p>
      <div class="home-live-grid">${K}</div>
      <a class="btn ghost block" href="#/live" style="margin-top:10px">Open Live</a>
    </div>`,W=`
    <div class="home-stage-panel${E==="songs"?" on":""}" data-panel="songs" role="tabpanel" ${E==="songs"?"":"hidden"}>
      <p class="muted home-stage-lead">Enhancements &amp; songs · Coming Soon covers + featured tracks. Upload &amp; sell on Music when Commerce lands.</p>
      <div class="home-song-grid">${N}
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
    </div>`,Z=`
    <div class="home-stage card" id="homeFeaturedStage" data-active="${l(E)}">
      <div class="home-stage-head">
        <div>
          <p class="kicker" style="margin:0">Featured stage</p>
          <h2 class="home-stage-title">Top live · Videos · Rising · Hot · Songs</h2>
        </div>
        <span class="chip chip-audit">TEST MODE · auto-cycle</span>
      </div>
      <div class="home-stage-tabs" role="tablist" aria-label="Featured stage">${R}</div>
      <div class="home-stage-panels">
        ${J}
        ${j}
        ${H}
        ${he}
        ${W}
      </div>
    </div>`,Q=`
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
    </div>`,de=bv(Ei()),Ne=i.slice(0,6).map((M,Pe)=>{const Xs=new URL(M.youtube).searchParams.get("v")||"",Zs=Xs?`https://i.ytimg.com/vi/${encodeURIComponent(Xs)}/hqdefault.jpg`:"";return`<a class="pikk-home-media-card ${Pe<2?"is-featured":""}" href="${l(M.youtube)}" target="_blank" rel="noopener noreferrer"
       aria-label="Watch ${l(M.title)} on YouTube">
       ${Zs?`<img src="${l(Zs)}" alt="" loading="${Pe<2?"eager":"lazy"}" decoding="async" referrerpolicy="no-referrer"/>`:'<span class="pikk-home-media-fallback" aria-hidden="true">♫</span>'}
       <span class="pikk-home-media-shadow"></span>
       <span class="pikk-home-media-badge">▶ OFFICIAL VIDEO</span>
       <span class="pikk-home-media-title">${l(M.title)}</span>
     </a>`}).join(""),xt=[...bt.map(M=>M.cover),...Cs.slice(0,4).map(M=>M.cover)].filter(Boolean),Wt=[{label:"For You",href:"#/explore"},{label:"Following",href:"#/posts"},{label:"Music",href:"#/music"},{label:"Nearby",href:"#/connect"},{label:"Live",href:"#/live"}].map((M,Pe)=>`
    <a class="pikk-home-circle" href="${M.href}" aria-label="Open ${l(M.label)}">
      <span class="pikk-home-circle-ring">${xt[Pe]?`<img src="${l(xt[Pe])}" alt="" loading="lazy" decoding="async"/>`:'<span aria-hidden="true">●</span>'}</span>
      <small class="pikk-rail-tag">${l(pg(M))}</small>
      <span>${l(M.label)}</span>
    </a>`).join(""),Yt=`
    <section class="pikk-home-visual" id="pikkHomeVisual" aria-labelledby="pikkHomeVisualTitle">
      <div class="pikk-home-visual-top">
        <div><p class="kicker">PIKK DISCOVER</p><h2 id="pikkHomeVisualTitle">Your music. Your world.</h2></div>
        <a href="#/explore" class="pikk-home-visual-more">Explore ↗</a>
      </div>
      <nav class="pikk-home-circle-strip" aria-label="Browse PIKK features">
        <a class="pikk-home-circle pikk-home-circle-me" href="#/posts?compose=1" aria-label="Create a post on PIKK">
          <span class="pikk-home-circle-ring">${(Ce=_().user)!=null&&Ce.avatar?`<img src="${l(_().user.avatar)}" alt="" loading="lazy" decoding="async"/>`:'<span class="pikk-home-circle-avatar" aria-hidden="true"><svg viewBox="0 0 24 24" width="40" height="40"><circle cx="12" cy="8.5" r="4" fill="currentColor"/><path d="M4 21c1.4-4.2 4.6-6.3 8-6.3s6.6 2.1 8 6.3" fill="currentColor"/></svg></span>'}</span>
          <span class="pikk-home-circle-plus" aria-hidden="true">+</span><span>Create</span>
        </a>
        ${Wt}
      </nav>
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
        <a href="#/videos">View all videos →</a>
      </div>
    </section>`,ae=`
    ${de}
    ${Yt}
    ${Z}
    ${tv()}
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



    ${Q}

    <section class="home-arcade card" id="homeArcade" aria-label="PIKK Games featured slideshow">
      <div class="home-arcade-top">
        <div><p class="kicker">Discover the arcade</p><h2>15 GAMES. ONE PIKK.</h2></div>
        <a href="#/games" class="btn ghost">All games →</a>
      </div>
      <div class="home-arcade-stage" aria-live="off">
        ${rt.map((M,Pe)=>`<article class="home-arcade-slide pikk-game-${l(M.theme)}" data-game-slide="${Pe}" ${Pe?"hidden":""}>
          <div class="home-arcade-image">${M.artwork?`<img src="${l(_a(M))}" alt="" loading="lazy" decoding="async" />`:`<span class="home-arcade-symbol" aria-hidden="true">${M.icon}</span>`}</div>
          <div class="home-arcade-info">
            <span class="chip">GAME ${Pe+1} OF 15 · COMING SOON</span>
            <h3>${l(M.name)}</h3>
            <p>${l(M.description)}</p>
            <small>${l(M.players)} ${M.players==="1"?"Player":"Players"} · Preview only</small>
            <a class="btn primary" href="${l(M.href||"#/games")}">View in Arcade</a>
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
    <div class="cover-row" style="margin-bottom:18px">${t}${d}</div>

    <p class="kicker">DatBoiSkeet Network</p>
    <h2 style="margin:0 0 8px;font-size:15px;text-transform:uppercase;letter-spacing:.04em">Explore PIKK</h2>
    <div class="section-swipe" style="margin-bottom:18px">${e}</div>

    ${iv()}

    <div class="card live-activity" id="home-live-activity">
      <div class="live-activity-head">
        <h3><span class="dot" aria-hidden="true"></span> Live activity</h3>
        <span class="chip">TEST MODE</span>
      </div>
      <p class="muted live-activity-lead">Most played today · hot lives · high-engagement posts from creators &amp; community · house updates.</p>
      <ul class="list-plain live-activity-list">
        ${C}
      </ul>
      <div class="row wrap live-activity-links">
        <a class="btn ghost" href="#/music">Music</a>
        <a class="btn ghost" href="#/live">Live</a>
        <a class="btn ghost" href="#/posts">Posts · Hot</a>
      </div>
    </div>
  `;return L("Home",ae,{lead:"Featured stage · PIKK Match Up (TEST MODE) · creator sell DEMO · PIKK Arcade · Party Line · message board · live chat · community servers · live activity."})}function kv(e){var C,E,R,x,O,K;const t=e.querySelector("#homeArcade");if(t){const I=[...t.querySelectorAll("[data-game-slide]")],N=t.querySelector("#homeArcadePosition");let B=0,U=null;const J=(E=(C=window.matchMedia)==null?void 0:C.call(window,"(prefers-reduced-motion: reduce)"))==null?void 0:E.matches,j=W=>{B=(W+I.length)%I.length,I.forEach((Z,Q)=>{Z.hidden=Q!==B}),N&&(N.textContent=`${B+1} / ${I.length}`)},H=()=>{U!==null&&clearInterval(U),U=null};(R=t.querySelector("[data-arcade-prev]"))==null||R.addEventListener("click",()=>{H(),j(B-1)}),(x=t.querySelector("[data-arcade-next]"))==null||x.addEventListener("click",()=>{H(),j(B+1)}),J||(U=setInterval(()=>{if(!document.body.contains(t)){H();return}document.visibilityState==="visible"&&j(B+1)},6500));const he=new MutationObserver(()=>{document.body.contains(t)||(H(),he.disconnect())});he.observe(document.body,{childList:!0,subtree:!0})}du(e),Qg(e);const s=e.querySelector(".page-head");if(s){s.querySelectorAll(".badge-phase, a.badge-phase, .live-hoodie-pill, .live-hoodie").forEach(N=>{N.remove()}),s.querySelectorAll("a, span, button").forEach(N=>{const B=(N.textContent||"").replace(/\s+/g," ").trim();(/^●?\s*LIVE$/i.test(B)||B==="LIVE")&&N.remove()});const I=s.querySelector("h1");I&&[...I.children].forEach(N=>{const B=(N.textContent||"").replace(/\s+/g," ").trim();(/LIVE/i.test(B)||N.classList.contains("badge-phase")||N.classList.contains("live-hoodie-pill"))&&N.remove()})}e.querySelectorAll("[data-idb-src]").forEach(async I=>{const N=I.getAttribute("data-idb-src");if(!N)return;const B=await vn(N);B&&(I.tagName==="IMG"||I.tagName==="VIDEO"||I.tagName==="AUDIO")&&(I.src=B)});const a=e.querySelector("#homeFeaturedIframe"),i=e.querySelector("#homeFeaturedTitle");e.querySelectorAll(".mv-pick").forEach(I=>{I.addEventListener("click",()=>{e.querySelectorAll(".mv-pick").forEach(B=>B.classList.remove("on")),I.classList.add("on");const N=I.dataset.embed||"";a&&N&&(Lg(a),a.removeAttribute("data-dbs-yt-bound"),a.src=N+(N.includes("?")?"&":"?")+"rel=0",a.title=I.dataset.title||"",Yd(a)),i&&(i.textContent=I.dataset.title||"")})}),fn(e);const n=e.querySelector("#bwPreviewVideo"),o=e.querySelector("#bwPreviewPlay");if(n){const I=()=>{if(!o)return;const N=n.paused||n.ended;o.hidden=!N,o.setAttribute("aria-hidden",N?"false":"true")};o==null||o.addEventListener("click",N=>{N.preventDefault(),n.play().catch(()=>{})}),n.addEventListener("play",()=>{Rs(),I()}),n.addEventListener("pause",()=>{wt(),I()}),n.addEventListener("ended",()=>{wt(),I()}),n.addEventListener("pointerdown",()=>{n.paused||Rs()}),I()}const r=2e4;function c(){const I=e.querySelector("#homeTopLiveGrid");if(!I||!document.body.contains(I))return!1;const N=ou();return I.innerHTML=N?vi(N):'<p class="muted">No live streams right now — go Live or check Hot Feed.</p>',!0}let d=setInterval(()=>{c()||(clearInterval(d),d=null)},r);const u=()=>{document.visibilityState==="visible"&&c()};document.addEventListener("visibilitychange",u),window.addEventListener("focus",c);const p=e.querySelector("#homeFeaturedStage");if(!p){const I=new MutationObserver(()=>{document.body.contains(e)||(d&&clearInterval(d),document.removeEventListener("visibilitychange",u),window.removeEventListener("focus",c),I.disconnect())});I.observe(document.body,{childList:!0,subtree:!0});return}const m=[...e.querySelectorAll(".home-stage-tab")],g=[...e.querySelectorAll(".home-stage-panel")];let v=!1,b=null;const y=typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||document.documentElement.classList.contains("reduce-motion")||((K=(O=document.body)==null?void 0:O.classList)==null?void 0:K.contains("reduce-motion"));function k(I){Di.some(N=>N.id===I)||(I="toplive"),p.dataset.active=I,gv(I),m.forEach(N=>{const B=N.dataset.stage===I;N.classList.toggle("on",B),N.setAttribute("aria-selected",B?"true":"false")}),g.forEach(N=>{const B=N.dataset.panel===I;N.classList.toggle("on",B),B?N.removeAttribute("hidden"):N.setAttribute("hidden","")})}function S(){const I=Di.map(U=>U.id),N=p.dataset.active||"toplive",B=I.indexOf(N);k(I[(B+1)%I.length])}function $(){w(),!(v||y)&&(b=setInterval(S,rv))}function w(){b&&(clearInterval(b),b=null)}m.forEach(I=>{I.addEventListener("click",()=>{v=!0,w(),k(I.dataset.stage)})});const P=lu()||"toplive";k(P),y||setTimeout(()=>{!document.body.contains(p)||v||$()},1e4);const T=new MutationObserver(()=>{document.body.contains(p)||(w(),d&&(clearInterval(d),d=null),document.removeEventListener("visibilitychange",u),window.removeEventListener("focus",c),T.disconnect())});T.observe(document.body,{childList:!0,subtree:!0})}function du(e){const t=e.querySelector("#homeAppGoalBody");if(t){const s=()=>{document.body.contains(t)?t.innerHTML=cu(Ei()):(clearInterval(i),document.removeEventListener("visibilitychange",a))},a=()=>{document.visibilityState==="visible"&&s()},i=setInterval(s,3e4);document.addEventListener("visibilitychange",a),t.addEventListener("submit",n=>{var d,u;if(!n.target.matches(".home-goal-custom-form"))return;n.preventDefault();const o=Number((d=n.target.querySelector(".home-goal-custom-coins"))==null?void 0:d.value);if(!Number.isSafeInteger(o)||o<1||o>1e6)return f("Enter 1–1,000,000 whole coins");const r=(u=Ei())==null?void 0:u.id,c=xi(r,o);f(c!=null&&c.ok?"Custom donation sent · TEST MODE":(c==null?void 0:c.error)==="insufficient"?"Not enough demo coins":(c==null?void 0:c.error)==="signin"?"Sign in first":"Donation unavailable · TEST MODE"),s()}),t.addEventListener("click",n=>{const o=n.target.closest(".home-goal-donate");if(!o)return;const r=xi(o.dataset.goalId,Number(o.dataset.coins));f(r&&r.ok?`TEST MODE · ${o.dataset.coins} coins donated (no real payment)`:"TEST MODE · donate unavailable"),s()})}}const wv="194014b7406306721d04a658841794d118b3fdde",Sv=Object.freeze([{title:"Support: Find Answers Faster",detail:"Search help guides with live match counts, clear your search by button or Escape, and browse consistent guide links. Tickets remain saved only on this device; AI agents are not connected.",route:"#/support",pr:276,kind:"SUPPORT · HELP CENTER"},{title:"Support: Accurate Saved-Draft Feedback",detail:"Saving an identical local ticket draft now says it was already saved rather than implying a new support request was submitted. No ticket is sent to staff.",route:"#/support",pr:274,kind:"SUPPORT · LOCAL DRAFTS"},{title:"Support: No Duplicate Drafts",detail:"Repeated saves of the same support issue no longer create duplicate browser-local drafts. Distinct issues can still be saved separately.",route:"#/support",pr:272,kind:"SUPPORT · LOCAL DRAFTS"},{title:"Communities: Accessible Reply Threads",detail:"After posting a local reply, the conversation stays expanded and keyboard focus returns to the correct thread control. Public community hosting is not connected.",route:"#/communities",pr:271,kind:"COMMUNITIES · ACCESSIBILITY"},{title:"Profile: Reliable Member Links",detail:"Follower, following and public-profile links now safely handle usernames and profile IDs containing reserved characters. Account data remains browser-local.",route:"#/profile",pr:270,kind:"PROFILE · NAVIGATION"}]);function $v(){const e=wv.slice(0,8),t=Sv.map((s,a)=>`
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
      <div class="pikk-updates-hero-mark"><img src="${l(yt("brand/pikk-logo-official.png"))}" alt="PIKK official chrome logo" loading="eager"></div>
    </section>
    <section class="pikk-updates-list" aria-label="Recent published updates">
      <h2>Latest verified improvements</h2>
      ${t}
    </section>
    <p class="pikk-updates-note">A refresh reloads this browser's app bundle; it does not clear your account or local demo data. If a change still does not appear, compare the version above with the published source commit.</p>
  `,{lead:"A clear record of recent PIKK improvements."})}function Ev(e){var t;(t=e.querySelector("#pikkUpdatesRefresh"))==null||t.addEventListener("click",()=>{window.location.assign(hc(window.location.href))})}const xv=20*60,Av=250*1024*1024;function Tv({duration:e,size:t,type:s}){return s!=null&&s.startsWith("video/")?!Number.isFinite(t)||t<=0||t>Av?"Video must be under 250 MB for this device-local preview.":!Number.isFinite(e)||e<=0?"Unable to read video duration. Try another file.":e>xv?"PIKKUP Phase 1 videos must be 20 minutes or shorter.":"":"Select a supported video file."}function Cv(e){return new Promise((t,s)=>{const a=URL.createObjectURL(e),i=document.createElement("video");let n=!1;const o=setTimeout(()=>r(new Error("Video metadata timed out")),12e3);function r(c,d){n||(n=!0,clearTimeout(o),i.removeAttribute("src"),i.load(),URL.revokeObjectURL(a),c?s(c):t(d))}i.preload="metadata",i.onloadedmetadata=()=>r(null,i.duration),i.onerror=()=>r(new Error("Cannot read this video file")),i.src=a})}const uu=[{id:"song",label:"Song",acceptCover:"image/*",acceptMedia:"audio/*,.mp3,.m4a,.wav,.aac"},{id:"album",label:"Album",acceptCover:"image/*",acceptMedia:"audio/*,.mp3,.m4a,.wav,.aac"},{id:"video",label:"Video",acceptCover:"image/*",acceptMedia:"video/*,.mp4,.mov,.webm"},{id:"picture",label:"Picture",acceptCover:"image/*",acceptMedia:"image/*"}];function Pv(e){return L("Admin",`<div class="card admin-gate">
      <h3>Staff only</h3>
      <p class="muted">The admin dashboard is for PIKK staff. Access comes from your server-verified account role; it cannot be turned on from the browser.</p>
      <p>Signed in as: <strong>${l((e==null?void 0:e.username)||"guest")}</strong>
        ${e?"":'· <a class="btn" href="#/profile">Sign in</a>'}</p>
    </div>
    <div class="card muted">Full team roles, revenue, and moderation ship later phases.</div>`,{lead:"Gated demo dashboard."})}function Iv(){return`
  <section class="card admin-add" id="adminAdd">
    <h3>Add Content</h3>
    <p class="muted admin-add-note">PIKKUP preview: video uploads must be 20 minutes or shorter and at most 250 MB. Device-local only, not public hosting. TEST MODE · no backend. Metadata → <code>localStorage dbs_v1.catalog</code>. Files → IndexedDB <code>dbs_media_v1</code>. Works on iPhone Safari &amp; desktop. Large files stay on this device only.</p>

    <div class="admin-type-tabs" role="tablist" aria-label="Content type">${uu.map((t,s)=>`<button type="button" class="admin-type-tab${s===0?" on":""}" data-type="${l(t.id)}" role="tab">${l(t.label)}</button>`).join("")}</div>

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
  </section>`}function Mv(e){if(!e.length)return'<div class="card admin-catalog"><h3>Catalog</h3><p class="muted">No admin-added items yet.</p></div>';const t=e.map(s=>{const a=s.coverRef&&!s.coverRef.startsWith("idb:")?l(s.coverRef):"";return`<div class="admin-catalog-row" data-id="${l(s.id)}">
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
    <div class="admin-catalog-list">${t}</div></div>`}function et(e){return"$"+(Number(e)||0).toFixed(2)}function Lv(e){var i,n,o;const t=((i=e.openMic)==null?void 0:i.pending)||[],s=((n=e.openMic)==null?void 0:n.byStatus)||{},a=t.length?t.map(r=>`<div class="row wrap admin-om-row" data-om-id="${l(r.id)}">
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
  </section>`}function Dv(e){const t=e.fanClubs||{total:0,recent:[]},s=t.recent.length?`<ul class="list-plain">${t.recent.map(a=>`<li><span><strong>${l(a.name)}</strong> · ${l(a.privacy)}${a.official?" · official":""}</span><span class="muted">${a.memberCount} members</span></li>`).join("")}</ul>`:'<p class="muted">No clubs yet.</p>';return`<section class="card admin-fanclubs" id="adminFanClubs">
    <h3>Fan Clubs glance</h3>
    <div class="stats">
      <div><strong>${t.total}</strong><span>Clubs</span></div>
    </div>
    ${s}
    <p class="admin-panel-links"><a class="btn" href="#/fanclubs">Open Fan Clubs</a></p>
  </section>`}function _v(e){const t=e.loyalty||{},s=(t.badges||[]).slice(0,6).map(a=>`<span class="chip">${l(a)}</span>`).join(" ")||'<span class="muted">None unlocked</span>';return`<section class="card admin-loyalty" id="adminLoyalty">
    <h3>Loyalty glance</h3>
    <p class="muted">${l(t.note||"Device-local loyalty")}</p>
    <div class="stats">
      <div><strong>${t.points||0}</strong><span>Points</span></div>
      <div><strong>${t.badgeCount||0}</strong><span>Badges</span></div>
      <div><strong>${t.historyCount||0}</strong><span>Actions</span></div>
    </div>
    <p class="admin-badge-row">${s}</p>
    <p class="admin-panel-links"><a class="btn" href="#/loyalty">Open Loyalty Club</a></p>
  </section>`}function Ov(){return`<section class="card admin-quicklinks" id="adminQuickLinks">
    <h3>Quick links</h3>
    <p class="muted">Deep-links only · page ownership stays with Live Social / Commerce / Build.</p>
    ${[{owner:"Live Social",links:[["#/live","Live"],["#/messages","Messages"],["#/giftbattles","Gift battles"],["#/multiguest","Multi-guest"],["#/spotlight","Spotlight"],["#/restream","Restream"],["#/connect","Connect"]]},{owner:"Commerce",links:[["#/marketplace","Marketplace"],["#/wallet","Wallet"],["#/earnings","Earnings"],["#/missions","Missions"],["#/share","Share & Earn"],["#/refer","Refer & Earn"]]},{owner:"Build",links:[["#/explore","Explore"],["#/notifications","Notifications"],["#/fanclubs","Fan Clubs"],["#/loyalty","Loyalty"],["#/openmic","Open Mic"]]}].map(s=>{const a=s.links.map(([i,n])=>`<a class="btn ghost admin-qlink" href="${i}">${l(n)}</a>`).join("");return`<div class="admin-ql-group"><span class="chip">${l(s.owner)}</span><div class="admin-ql-row">${a}</div></div>`}).join("")}
  </section>`}function qv(e){const t=e.revenue||{},s=(t.byCategory||[]).map(a=>`<li><span>${l(a.label||a.category)} ×${a.count}</span><span class="muted">gross ${et(a.gross)} · creator ${et(a.creatorShare)} · PIKK ${et(a.dbsShare)}</span></li>`).join("");return`<section class="card admin-revenue" id="adminRevenue">
    <h3>Revenue / analytics shell</h3>
    <div class="row wrap" style="gap:8px;margin-bottom:8px">
      <span class="chip">TEST MODE</span>
      <span class="chip">${l(t.chip||"demo figures · not production")}</span>
    </div>
    <div class="stats">
      <div><strong>${et(t.gross)}</strong><span>Gross</span></div>
      <div><strong>${et(t.fees)}</strong><span>Fees</span></div>
      <div><strong>${et(t.creatorShare)}</strong><span>Creator net</span></div>
      <div><strong>${et(t.dbsShare)}</strong><span>PIKK net</span></div>
    </div>
    <p class="muted">Creator available ${et(t.creatorAvailable)} · holds ${et(t.creatorHolds)} · fan wallet ${et(t.fanWalletBalance)} · catalog ${t.catalogPublished||0}/${t.catalogTotal||0} published · earning lines ${t.earnCount||0}</p>
    ${s?`<ul class="list-plain">${s}</ul>`:'<p class="muted">No creator earnings in store yet — open Wallet / Earnings (Commerce) to seed demos.</p>'}
    <p class="admin-panel-links">
      <a class="btn" href="#/wallet">Wallet</a>
      <a class="btn" href="#/earnings">Earnings</a>
    </p>
  </section>`}function Rv(e){Ha(),Qe();const t=Xr(),s=Jo({openOnly:!0}),a=Jo({openOnly:!1}).length,i=e.hotFeed||{},n=s.length?s.slice(0,12).map(o=>{const r=o.kind==="live"?'<span class="chip">live</span>':'<span class="chip">post</span>',c=o.kind==="live"?` · viewers ${o.viewers??"—"} · gifts ${o.gifts??"—"}`:` · score ${o.score??0}`,d=o.kind==="post"?`<button type="button" class="btn primary admin-ea-like" data-ref="${l(o.refId)}" data-alert="${l(o.id)}">Like</button>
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
  </section>`}function Nv(e){const t=e.moderation||{};return`<section class="card admin-moderation" id="adminModeration">
    <h3>Moderation stub</h3>
    <p class="muted">${l(t.note||"Stub")}</p>
    <div class="stats">
      <div><strong>${(t.warnings||[]).length}</strong><span>Warnings</span></div>
      <div><strong>${(t.suspensions||[]).length}</strong><span>Suspensions</span></div>
    </div>
    <p class="muted">Empty-state · no enforcement actions stored yet.</p>
    <p class="admin-panel-links"><a class="btn" href="#/guidelines">Community Guidelines</a></p>
  </section>`}function Bv(){De();const{posts:e,clipperApps:t,user:s}=_();if(!ee())return Pv(s);Hs(),dt(),Ha();const a=kc(),i=uf(),n=a.clipperByStatus,o=rs({includeUnpublishedForAdmin:!0});return L("Admin",`<div class="card admin-header">
      <div class="row wrap">
        <span class="chip">TEST MODE</span>
        <span class="chip">role=admin</span>
        <span class="spacer muted">Signed in as <strong>${l(s.username)}</strong></span>
        <button class="btn ghost" id="adminRevoke">Revoke admin</button>
      </div>
      <p class="muted admin-gate-hint">Gate: server-verified staff role (dev demo builds may use the local toggle). Phase 2 panels deep-link to owner pages.</p>
    </div>

    ${Ov()}
    ${Rv(i)}
    ${Lv(i)}
    ${Dv(i)}
    ${_v(i)}
    ${qv(i)}
    ${Nv(i)}

    ${Iv()}
    ${Mv(o)}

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
                   </div>`).join(""):'<p class="muted">None yet — submit via <a href="#/clippers">Clippers</a>.</p>'}</div>`,{lead:"Phase 2 controls · Add Content · Clippers · catalog."})}async function pl(e){if(!e)return"";const t=zg("media");return await Vg(t,e,{name:e.name,mime:e.type}),"idb:"+t}function ml(e){if(!e)return"";try{const t=new URL(e);let s=t.searchParams.get("v");return!s&&t.hostname.includes("youtu.be")&&(s=t.pathname.slice(1)),!s&&t.pathname.startsWith("/embed/")&&(s=t.pathname.split("/")[2]),s?`https://www.youtube.com/embed/${s}`:""}catch{return""}}function Kv(e){var i,n,o;(i=e.querySelector("#adminRevoke"))==null||i.addEventListener("click",()=>{Yi(!1),f("Admin revoked"),G("#/admin")}),e.querySelectorAll(".admin-clip").forEach(r=>{r.addEventListener("click",()=>{yc(r.dataset.id,r.dataset.status),f("Clipper "+r.dataset.status),G("#/admin")})}),e.querySelectorAll(".admin-om").forEach(r=>{r.addEventListener("click",()=>{const c=sr(r.dataset.id,r.dataset.status,r.dataset.status==="rejected"?"Admin reject":"");if(c!=null&&c.error){f(c.error==="admin"?"Admin required":"Open Mic update failed");return}f(r.dataset.status==="approved"?"Open Mic approved":"Open Mic rejected"),G("#/admin")})}),(n=e.querySelector("#adminEngagementThresholdForm"))==null||n.addEventListener("submit",r=>{r.preventDefault();const c=r.currentTarget,d=xf({postScore:c.elements.postScore.value,commentCount:c.elements.commentCount.value});if(d.error)return f(d.error==="admin"?"Admin required":"Enter whole-number thresholds from 1 to 1,000,000");f("Engagement thresholds saved · TEST MODE"),G("#/admin")}),e.querySelectorAll(".admin-ea-like").forEach(r=>{r.addEventListener("click",()=>{const c=Tf(r.dataset.ref);if(c!=null&&c.error)return f(c.error==="admin"?"Admin required":"Like failed");r.dataset.alert&&Ja(r.dataset.alert,"liked"),f("Liked · TEST MODE"),G("#/admin")})}),e.querySelectorAll(".admin-ea-comment").forEach(r=>{r.addEventListener("click",()=>{const c=Cf(r.dataset.ref,"🔥 PIKK team — keep it up! (TEST MODE)");if(c!=null&&c.error)return f(c.error==="admin"?"Admin required":"Comment failed");r.dataset.alert&&Ja(r.dataset.alert,"commented"),f("Comment posted · TEST MODE"),G("#/admin")})}),e.querySelectorAll(".admin-ea-share").forEach(r=>{r.addEventListener("click",async()=>{var u;const c=Pf(r.dataset.ref);if(c!=null&&c.error)return f(c.error==="admin"?"Admin required":"Share failed");const d=`${location.origin}${location.pathname}#/posts?focus=${encodeURIComponent(r.dataset.ref)}`;try{(u=navigator.clipboard)!=null&&u.writeText&&await navigator.clipboard.writeText(d),f("Link copied · share +1 (TEST MODE)")}catch{f("Share +1 (TEST MODE)")}r.dataset.alert&&Ja(r.dataset.alert,"shared"),G("#/admin")})}),e.querySelectorAll(".admin-ea-handle").forEach(r=>{r.addEventListener("click",()=>{const c=Ja(r.dataset.alert,"handled");if(c!=null&&c.error)return f("Could not mark handled");f("Alert handled"),G("#/admin")})}),e.querySelectorAll("img[data-idb-src]").forEach(async r=>{const c=r.getAttribute("data-idb-src");if(!c)return;const d=await vn(c);d&&(r.src=d,r.classList.remove("idb-pending"))});const t=e.querySelector("#adminType"),s=e.querySelector("#adminMediaFile"),a=e.querySelector("#adminCoverFile");e.querySelectorAll(".admin-type-tab").forEach(r=>{r.addEventListener("click",()=>{e.querySelectorAll(".admin-type-tab").forEach(m=>m.classList.remove("on")),r.classList.add("on");const c=r.dataset.type;t&&(t.value=c);const d=uu.find(m=>m.id===c);d&&s&&(s.accept=d.acceptMedia),d&&a&&(a.accept=d.acceptCover);const u=e.querySelector("#adminMediaLabel");u&&(u.textContent=c==="picture"?"Picture file (or use cover only)":c==="video"?"Video file (optional if YouTube link set)":"Audio / media file (optional)");const p=e.querySelector("#adminStreamingFields");p&&(p.style.display=c==="song"||c==="album"?"":"none")})}),e.querySelectorAll(".admin-dropzone").forEach(r=>{const c=r.querySelector(".admin-file-input"),d=r.querySelector(".admin-file-name");r.addEventListener("click",u=>{u.target!==c&&(c==null||c.click())}),r.addEventListener("keydown",u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),c==null||c.click())}),c==null||c.addEventListener("change",()=>{var p;const u=(p=c.files)==null?void 0:p[0];d&&(d.textContent=u?`${u.name} · ${(u.size/1024/1024).toFixed(2)} MB`:"")}),r.addEventListener("dragover",u=>{u.preventDefault(),r.classList.add("drag")}),r.addEventListener("dragleave",()=>r.classList.remove("drag")),r.addEventListener("drop",u=>{var g,v;u.preventDefault(),r.classList.remove("drag");const p=(v=(g=u.dataTransfer)==null?void 0:g.files)==null?void 0:v[0];if(!p||!c)return;const m=new DataTransfer;m.items.add(p),c.files=m.files,c.dispatchEvent(new Event("change"))})}),(o=e.querySelector("#adminAddForm"))==null||o.addEventListener("submit",async r=>{var w,P,T,C,E,R,x,O,K,I,N,B,U,J,j,H,he,W,Z,Q,de,Ne,xt,bs,Wt,Yt;r.preventDefault();const c=e.querySelector("#adminAddStatus"),d=e.querySelector("#adminSave"),u=(P=(w=e.querySelector("#adminTitle"))==null?void 0:w.value)==null?void 0:P.trim(),p=((C=(T=e.querySelector("#adminArtist"))==null?void 0:T.value)==null?void 0:C.trim())||"DatBoiSkeet",m=((E=e.querySelector("#adminType"))==null?void 0:E.value)||"song",g=((x=(R=e.querySelector("#adminCoverUrl"))==null?void 0:R.value)==null?void 0:x.trim())||"",v=((K=(O=e.querySelector("#adminMediaUrl"))==null?void 0:O.value)==null?void 0:K.trim())||"",b=((N=(I=e.querySelector("#adminYoutube"))==null?void 0:I.value)==null?void 0:N.trim())||"",y={spotify:((U=(B=e.querySelector("#adminSpotify"))==null?void 0:B.value)==null?void 0:U.trim())||"",apple:((j=(J=e.querySelector("#adminApple"))==null?void 0:J.value)==null?void 0:j.trim())||"",youtubeMusic:((he=(H=e.querySelector("#adminYtm"))==null?void 0:H.value)==null?void 0:he.trim())||"",tidal:((Z=(W=e.querySelector("#adminTidal"))==null?void 0:W.value)==null?void 0:Z.trim())||"",amazon:((de=(Q=e.querySelector("#adminAmazon"))==null?void 0:Q.value)==null?void 0:de.trim())||"",youtube:b||""},k=!!((Ne=e.querySelector("#adminPublished"))!=null&&Ne.checked),S=(bs=(xt=e.querySelector("#adminCoverFile"))==null?void 0:xt.files)==null?void 0:bs[0],$=(Yt=(Wt=e.querySelector("#adminMediaFile"))==null?void 0:Wt.files)==null?void 0:Yt[0];if(!u){f("Title required");return}if(m==="video"&&$)try{const ae=await Cv($),Ce=Tv({duration:ae,size:$.size,type:$.type});if(Ce){f(Ce),c&&(c.textContent=Ce);return}}catch{const ae="Could not verify video duration. Upload canceled.";f(ae),c&&(c.textContent=ae);return}d&&(d.disabled=!0),c&&(c.textContent="Saving… (large files may take a moment on iPhone)");try{let ae=g,Ce=v;S&&(ae=await pl(S)),$&&(Ce=await pl($)),m==="picture"&&!ae&&Ce&&(ae=Ce);const M=Rp({type:m,title:u,artist:p,coverRef:ae,mediaRef:Ce,youtube:b,streamingLinks:m==="song"||m==="album"?y:{},published:k,embed:ml(b)});if(M!=null&&M.error){f(M.error==="forbidden"?"Admin required":"Could not save"),c&&(c.textContent=""),d&&(d.disabled=!1);return}b&&M.id&&Sc(M.id,{embed:ml(b)}),f(k?"Published to catalog":"Saved as draft"),G("#/admin")}catch(ae){console.error(ae),f("Save failed — file may be too large for this browser"),c&&(c.textContent=String((ae==null?void 0:ae.message)||ae)),d&&(d.disabled=!1)}}),e.querySelectorAll(".admin-cat-pub").forEach(r=>{r.addEventListener("click",()=>{Np(r.dataset.id,r.dataset.on==="1"),f(r.dataset.on==="1"?"Published":"Unpublished"),G("#/admin")})}),e.querySelectorAll(".admin-cat-del").forEach(r=>{r.addEventListener("click",()=>{confirm("Delete this catalog item?")&&(Bp(r.dataset.id),f("Deleted"),G("#/admin"))})})}const jv=["healthy","degraded","down","stale","unknown","demo"],Fv={api:"API",database:"Database",shield:"PIKK Shield",support:"Support",audit:"Audit log",ledger:"Ledger / Revenue",vault:"Vault media",live:"Live",broadcast:"Broadcast",costs:"Costs",backups:"Backups",workers:"Workers (heartbeats)",jobs:"Jobs"};function Uv(e={}){const t=String(e.VITE_PIKK_API_BASE||"").trim();return/^https:\/\//.test(t)?t.replace(/\/+$/,""):""}async function Gv(e,t=globalThis.fetch){if(!e||typeof t!="function")return{state:"not_connected"};let s;try{s=await t(`${e}/admin/ops/summary`,{credentials:"include",headers:{Accept:"application/json"}})}catch{return{state:"not_connected"}}if(s.status===401)return{state:"unauthenticated"};if(s.status===403)return{state:"forbidden"};if(!s.ok)return{state:"error",status:s.status};try{const a=await s.json();return!a||typeof a.panels!="object"?{state:"error",status:s.status}:{state:"ok",summary:a}}catch{return{state:"error",status:s.status}}}function Vv(e,t=Date.now()){return!e||!jv.includes(e.status)?"unknown":e.checkedAt&&e.freshnessLimitSec&&["healthy","degraded"].includes(e.status)&&!((t-Date.parse(e.checkedAt))/1e3<=e.freshnessLimitSec)?"stale":e.status}const Hv={VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"},hl={loading:["Checking…","Contacting the PIKK API."],not_connected:["Not connected","The PIKK API is not connected to this build yet, so there is no live data to show. Nothing on this screen is simulated."],unauthenticated:["Not signed in","Sign in with the PIKK owner account to view Master Mind."],forbidden:["Not authorized","Master Mind is owner-only. The server refused this account."],error:["Unavailable","The PIKK API returned an error. No data is shown rather than guessing."]};function pu(e){const[t,s]=hl[e]||hl.error;return`<article class="card mastermind-state" data-mastermind-state="${l(e)}"><strong>${l(t)}</strong><p class="muted">${l(s)}</p></article>`}function zv(e){if(!e||typeof e!="object")return"";const t=Array.isArray(e.workers)?e.workers.map(a=>`<li><span class="muted">${l(a.worker)}</span> <strong>${l(a.status)}</strong> <span class="muted">${l(a.lastBeatAt?`last beat ${a.ageSec}s ago`:"no heartbeat recorded")}</span></li>`).join(""):"",s=Array.isArray(e.recentFailures)?e.recentFailures.map(a=>`<li><span class="muted">${l(a.kind)}</span> <strong>${l(a.state)}</strong> <span class="muted">attempts ${l(a.attempts)} · ${l(a.error_code||"")} · ${l(a.at)}</span></li>`).join(""):"";return t+s+Object.entries(e).filter(([a])=>a!=="recent"&&a!=="workers"&&a!=="recentFailures").map(([a,i])=>`<li><span class="muted">${l(a)}</span> <strong>${l(typeof i=="object"?JSON.stringify(i):i)}</strong></li>`).join("")}function Wv(e,t=Date.now()){return Object.entries(e.panels).map(([s,a])=>{const i=Vv(a,t);return`<article class="card mastermind-panel" data-panel="${l(s)}">
      <div class="row wrap"><strong>${l(Fv[s]||s)}</strong><span class="chip mastermind-status-${l(i)}">${l(i)}</span></div>
      <p class="muted">Source: ${l((a==null?void 0:a.source)||"none")} · Checked: ${l(a!=null&&a.checkedAt?new Date(a.checkedAt).toLocaleString():"never")}</p>
      <ul class="mastermind-detail">${zv(a==null?void 0:a.detail)}</ul>
    </article>`}).join("")}function Yv(){return L("PIKK Master Mind",`
    <div class="mastermind">
      <header class="row wrap mastermind-head"><img src="${l(yt("brand/pikk-logo-official.png"))}" alt="PIKK" width="40" height="40" loading="eager"/>
        <p class="muted">Owner-only, read-only operations view. Every status comes from the server; unknown means unknown.</p></header>
      <div id="mastermindBody">${pu("loading")}</div>
    </div>`,{badge:"READ-ONLY"})}async function Jv(e=document){const t=e.querySelector("#mastermindBody");if(!t)return;const s=await Gv(Uv(Hv||{}));t.innerHTML=s.state==="ok"?Wv(s.summary):pu(s.state)}const Qv="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function mu(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||Qv).replace(/\/$/,"")}function bn(){return!!mu()}async function Ee(e,{method:t="GET",body:s}={}){var o,r,c;const a=mu();if(!a){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const i=await fetch(a+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await i.json()}catch{}if(!i.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${i.status})`);throw d.status=i.status,d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d}return n}const Be={discover:()=>Ee("/posts"),discoverTopic:e=>Ee("/posts?topic="+encodeURIComponent(e)),myInterestFeed:()=>Ee("/posts?interests=1"),savedPosts:()=>Ee("/posts?bookmarks=1"),bookmark:e=>Ee("/posts/"+encodeURIComponent(e)+"/bookmark",{method:"POST"}),unbookmark:e=>Ee("/posts/"+encodeURIComponent(e)+"/bookmark",{method:"DELETE"}),createTopicText:(e,t)=>Ee("/posts",{method:"POST",body:{kind:"text",topic:e,body:t}}),following:()=>Ee("/feed"),createText:e=>Ee("/posts",{method:"POST",body:{kind:"text",body:e}}),user:e=>Ee("/users/"+encodeURIComponent(String(e||"").replace(/^@/,""))),follow:e=>Ee("/follows",{method:"POST",body:{handle:e}}),like:e=>Ee("/posts/"+encodeURIComponent(e)+"/like",{method:"POST",body:{}}),unlike:e=>Ee("/posts/"+encodeURIComponent(e)+"/like",{method:"DELETE",body:{}}),comments:e=>Ee("/posts/"+encodeURIComponent(e)+"/comments"),comment:(e,t)=>Ee("/posts/"+encodeURIComponent(e)+"/comments",{method:"POST",body:{body:t}})},Xv=Object.freeze(Object.defineProperty({__proto__:null,isPostsApiConfigured:bn,postsApi:Be},Symbol.toStringTag,{value:"Module"}));function Ss(){G("#/posts")}function Zv(){Ha();const e=fd(8);return e.length?`<section class="card hot-strip" id="hotStrip">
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
    </section>`}function fl(e=[]){return e.length?e.map(t=>`<div class="comment"><strong>@${l(t.author||"user")}</strong> ${l(t.body)}<br/><small class="muted">${new Date(t.created_at).toLocaleString()}</small></div>`).join(""):'<p class="muted">No comments yet.</p>'}function eb(e=[],{focusId:t="",currentHandle:s=""}={}){return e.length?e.map(a=>{const i=a.author||"creator",n=t&&t===a.id?" post-focus":"",o=s&&s.toLowerCase()!==String(i).toLowerCase();return`<article class="post persistent-post${n}" data-id="${l(a.id)}" id="post-${l(a.id)}">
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
        <button class="btn ghost persistent-comments-toggle" type="button" data-id="${l(a.id)}">💬 ${Number(a.comment_count)||0}</button>
      </div>
      <div class="comments persistent-comments" data-comments-for="${l(a.id)}" hidden>
        <div class="persistent-comments-list"><p class="muted">Loading comments…</p></div>
        <form class="persistent-comment-form" data-id="${l(a.id)}">
          <div class="row"><input class="persistent-comment-input" name="body" maxlength="2000" required placeholder="Add a comment…" /><button class="btn primary" type="submit">Comment</button></div>
        </form>
      </div>
      <p class="muted" style="font-size:11px;margin:8px 0 0">Saved to PIKK backend.</p>
    </article>`}).join(""):'<div class="card muted">No persistent posts yet.</div>'}function tb(e){var $,w,P,T,C;const t=bn(),{posts:s,likes:a,comments:i,user:n,postShares:o}=_(),r=(($=e==null?void 0:e.query)==null?void 0:$.tab)==="following"?"following":"discover",c=((w=e==null?void 0:e.query)==null?void 0:w.focus)||"",d=new Set((n==null?void 0:n.following)||[]),u=r==="following"&&n?s.filter(E=>d.has(E.userId)||E.userId===n.id):s,p=Ep.map(E=>`<button type="button" class="chip preset-img" data-src="${l(E.src)}" title="${l(E.label)}">${l(E.label)}</button>`).join(""),m=((P=e==null?void 0:e.query)==null?void 0:P.compose)==="1"||((T=e==null?void 0:e.query)==null?void 0:T.type),g=["text","picture","short","video"].includes((C=e==null?void 0:e.query)==null?void 0:C.type)?e.query.type:"",v=n?`
    <div class="card post-create" id="composer">
      <h3>Create</h3>
      <p class="muted" style="margin:0 0 10px">Pick what you’re posting — not separate tabs.</p>
      <div class="post-type-picker" role="group" aria-label="Post type">
        <button type="button" class="post-type-btn${g==="text"?" on":""}" data-type="text">
          <span class="post-type-ico" aria-hidden="true">Aa</span>
          <strong>Text</strong>
          <span class="muted">Words only</span>
        </button>
        <button type="button" class="post-type-btn${g==="picture"?" on":""}" data-type="picture">
          <span class="post-type-ico" aria-hidden="true">🖼</span>
          <strong>Picture</strong>
          <span class="muted">Photo / still</span>
        </button>
        <button type="button" class="post-type-btn${g==="short"?" on":""}" data-type="short">
          <span class="post-type-ico" aria-hidden="true">▶</span>
          <strong>Short</strong>
          <span class="muted">Vertical clip</span>
        </button>
        <button type="button" class="post-type-btn${g==="video"?" on":""}" data-type="video">
          <span class="post-type-ico" aria-hidden="true">🎬</span>
          <strong>Video</strong>
          <span class="muted">Full video</span>
        </button>
      </div>
      <div class="post-compose-body${g||m?"":" is-collapsed"}" id="postComposeBody" ${g?"":"hidden"}>
        <input type="hidden" id="postType" value="${l(g||"picture")}" />
        <p class="chip" id="postTypeChip">${l((g||"picture").charAt(0).toUpperCase()+(g||"picture").slice(1))} post</p>
        <div class="field"><label>Caption</label>
          <textarea id="postText" placeholder="Say something…" maxlength="2000"></textarea></div>
        <div class="field" id="postMediaField">
          <label id="postMediaLabel">Media link (demo)</label>
          <input id="postImg" placeholder="/music/… · YouTube URL · /merch/…" />
        </div>
        <div class="row wrap" id="postPresets" style="margin-bottom:10px">${p}</div>
        <p class="muted" id="postMediaNote" style="font-size:12px;margin:0 0 10px">${t?"Persistent text posting is live. Picture/Short/Video uploads are not connected yet.":"TEST MODE · no real upload — paste a path or YouTube link."}</p>
        <button class="btn primary" id="postSubmit">${t?"Post to PIKK":"Post"}</button>
      </div>
    </div>`:`<div class="card"><p class="muted">Sign in from Profile to post text, a picture, short, or video.</p>
       <a class="btn primary" href="#/profile">Sign in</a></div>`,b=`
    <div class="row wrap" style="margin-bottom:12px;gap:8px">
      <a class="chip pikk-chip${r==="discover"?" on":""}"${r==="discover"?' aria-current="page"':""} href="#/posts">Discover</a>
      <a class="chip pikk-chip${r==="following"?" on":""}"${r==="following"?' aria-current="page"':""} href="#/posts?tab=following">Following</a>
      <a class="btn ghost" href="#/profile/dbs">@DatBoiSkeet</a>
    </div>`,y=u.map(E=>{const R=a[E.id]||[],x=n&&R.includes(n.id),O=i[E.id]||[],K=o&&o[E.id]||0,I=dn(E.id),N=n&&d.has(E.userId),B=c&&c===E.id?" post-focus":"",U=n&&E.userId!==n.id?`<button class="btn ghost follow-btn" data-uid="${l(E.userId)}" data-on="${N?"1":"0"}">${N?"Following":"Follow"}</button>`:"",J=E.userId==="dbs"?'<span class="chip">house</span>':'<span class="chip">community</span>',j=E.mediaType||(E.image?"picture":"text"),H=j==="short"?'<span class="chip">Short</span>':j==="video"?'<span class="chip">Video</span>':j==="picture"||j==="image"?'<span class="chip">Picture</span>':j==="text"?'<span class="chip">Text</span>':"",he=(()=>{const W=(E.mediaUrl||E.image||"").trim();if(!W)return"";if(j==="short"||j==="video"){const Z=/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{6,})/i.exec(W);if(Z)return`<div class="media media-video"><iframe src="https://www.youtube.com/embed/${Z[1]}?rel=0" title="post video" allowfullscreen loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe></div>`;if(W.startsWith("http")||W.endsWith(".mp4")||W.endsWith(".webm"))return`<video class="media" src="${l(W)}" controls playsinline preload="metadata"></video>`}return`<img class="media" src="${l(W)}" alt="" loading="lazy" />`})();return`
      <article class="post${B}" data-id="${l(E.id)}" id="post-${l(E.id)}">
        <div class="meta">
          <a class="avatar" href="#/profile/${l(E.userId)}">${l((E.username||"?")[0].toUpperCase())}</a>
          <div class="spacer">
            <div class="who"><a href="#/profile/${l(E.userId)}">${l(E.username)}</a> ${J}${H}</div>
            <div class="when">${V(E.at)}${I>=5?` · <span class="hot-inline">🔥 ${I}</span>`:""}</div>
          </div>
          ${U}
        </div>
        <p class="body-text">${l(E.text)}</p>
        ${he}
        <div class="post-actions">
          <button class="btn like-btn ${x?"primary":""}" data-id="${l(E.id)}">
            ♥ ${R.length}
          </button>
          <button class="btn ghost comment-toggle" data-id="${l(E.id)}">💬 ${O.length}</button>
          <button class="btn ghost share-btn" data-id="${l(E.id)}" title="Share (demo count)">↗ ${K}</button>
        </div>
        <div class="comments" id="c-${l(E.id)}" hidden>
          ${O.map(W=>`<div class="comment"><b>${l(W.username)}</b> ${l(W.text)}</div>`).join("")||'<div class="muted">No comments yet</div>'}
          ${n?`<div class="row" style="margin-top:8px">
                  <input class="c-input" data-id="${l(E.id)}" placeholder="Add a comment…" style="flex:1;background:#0e0e14;border:1px solid var(--line);border-radius:12px;padding:8px 10px" />
                  <button class="btn primary c-send" data-id="${l(E.id)}">Send</button>
                </div>`:""}
        </div>
      </article>`}).join(""),S=t?'<section id="pikkPersistentPosts" aria-live="polite"><div class="card muted">Loading persistent posts…</div></section>':y||(r==="following"?'<div class="card muted">No posts from people you follow yet. Discover feed has official drops.</div>':'<div class="card muted">No posts yet.</div>');return L("Posts",(t?"":Zv())+v+b+S,{lead:t?"Persistent PIKK text posts · Discover and Following load from the backend. Media uploads are next.":"Demo · this browser only (localStorage) · Post Text, Picture, Short, or Video · not shared across devices."})}function sb(e){var p;const t=bn(),s=e.querySelector("#pikkPersistentPosts"),a=async()=>{var m;if(!(!t||!s))try{const v=typeof location<"u"&&location.hash.includes("tab=following")?await Be.following():await Be.discover();s.innerHTML=eb(v.posts||[],{focusId:new URLSearchParams((location.hash.split("?")[1]||"").split("#")[0]).get("focus")||"",currentHandle:((m=_().user)==null?void 0:m.handle)||""})}catch(g){s.innerHTML=(g==null?void 0:g.status)===401?'<div class="card muted">Sign in from <a href="#/profile">Profile</a> to load persistent PIKK posts.</div>':`<div class="card muted">Could not load persistent posts: ${l((g==null?void 0:g.message)||"Unknown error")}</div>`}};a();const i=e.querySelector(".post-focus");if(i)try{i.scrollIntoView({behavior:"smooth",block:"center"})}catch{}else typeof location<"u"&&(location.hash.includes("compose=1")||location.hash.includes("type="))&&setTimeout(()=>{var m;return(m=e.querySelector("#composer"))==null?void 0:m.scrollIntoView({behavior:"smooth",block:"start"})},50);const n=e.querySelector("#postComposeBody"),o=e.querySelector("#postType"),r=e.querySelector("#postTypeChip"),c=e.querySelector("#postMediaLabel"),d=e.querySelector("#postPresets");function u(m){const g=m||"picture";e.querySelectorAll(".post-type-btn").forEach(k=>k.classList.toggle("on",k.dataset.type===g)),o&&(o.value=g),r&&(r.textContent=g.charAt(0).toUpperCase()+g.slice(1)+" post");const v=e.querySelector("#postMediaField"),b=e.querySelector("#postMediaNote"),y=g==="text";v&&(v.hidden=y),b&&(b.hidden=y),c&&!y&&(c.textContent=g==="short"?"Short clip link (YouTube / demo path)":g==="video"?"Video link (YouTube / demo path)":"Picture link (demo path)"),d&&(d.hidden=g!=="picture"),n&&(n.hidden=!1,n.classList.remove("is-collapsed"))}e.querySelectorAll(".post-type-btn").forEach(m=>{m.addEventListener("click",()=>u(m.dataset.type))}),o!=null&&o.value&&u(o.value),e.querySelectorAll(".preset-img").forEach(m=>{m.addEventListener("click",()=>{const g=e.querySelector("#postImg");g&&(g.value=m.dataset.src||""),f("Picture selected")})}),(p=e.querySelector("#postSubmit"))==null||p.addEventListener("click",async()=>{var m,g;try{const v=(m=e.querySelector("#postText"))==null?void 0:m.value,b=(o==null?void 0:o.value)||"picture",y=(((g=e.querySelector("#postImg"))==null?void 0:g.value)||"").trim();if(t){if(b!=="text")return f("Persistent Picture/Short/Video uploads are not connected yet");if(!(v!=null&&v.trim()))return f("Write some words for a Text post");await Be.createText(v.trim()),f("Text post saved to PIKK"),await a(),e.querySelector("#postText")&&(e.querySelector("#postText").value="");return}if(b==="text"){if(!(v!=null&&v.trim()))return f("Write some words for a Text post");Oo({text:v.trim(),mediaType:"text"}),f("Text posted"),Ss();return}if(!(v!=null&&v.trim())&&!y)return f("Add a caption or media");if((b==="short"||b==="video")&&!y)return f("Add a "+b+" link (TEST MODE)");Oo({text:v||(b==="picture"?"Photo":b==="short"?"Short":"Video"),image:b==="picture"?y:"",mediaType:b,mediaUrl:y}),f(b.charAt(0).toUpperCase()+b.slice(1)+" posted"),Ss()}catch(v){if((v==null?void 0:v.code)==="email_unverified")return f("Verify your email before posting");f(v.message||"Could not post")}}),e.querySelectorAll(".like-btn").forEach(m=>{m.addEventListener("click",()=>{if(Mp(m.dataset.id).error)return f("Sign in to like");Ss()})}),e.querySelectorAll(".comment-toggle").forEach(m=>{m.addEventListener("click",()=>{const g=e.querySelector("#c-"+m.dataset.id);g&&(g.hidden=!g.hidden)})}),e.querySelectorAll(".c-send").forEach(m=>{m.addEventListener("click",()=>{var k;const g=m.dataset.id,v=e.querySelector(`.c-input[data-id="${g}"]`),b=(k=v==null?void 0:v.value)==null?void 0:k.trim();if(!b)return;if(Lp(g,b).error)return f("Sign in to comment");f("Comment added"),Ss()})}),e.querySelectorAll(".share-btn").forEach(m=>{m.addEventListener("click",async()=>{var y;const g=m.dataset.id;if(gd(g).error)return f("Could not share");const b=`${location.origin}${location.pathname}#/posts?focus=${encodeURIComponent(g)}`;try{(y=navigator.clipboard)!=null&&y.writeText&&await navigator.clipboard.writeText(b),f("Shared · link copied (TEST MODE)")}catch{f("Shared · count +1 (TEST MODE)")}Ss()})}),e.addEventListener("click",async m=>{var y,k,S,$,w,P;if(!t)return;const g=(k=(y=m.target).closest)==null?void 0:k.call(y,".persistent-follow");if(g){try{await Be.follow(g.dataset.handle),f("Following @"+g.dataset.handle),await a()}catch(T){f((T==null?void 0:T.code)==="email_unverified"?"Verify your email before following":(T==null?void 0:T.message)||"Could not follow")}return}const v=($=(S=m.target).closest)==null?void 0:$.call(S,".persistent-like");if(v){try{await(v.dataset.liked==="1"?Be.unlike(v.dataset.id):Be.like(v.dataset.id)),await a()}catch(T){f((T==null?void 0:T.code)==="email_unverified"?"Verify your email before liking posts":(T==null?void 0:T.message)||"Could not update like")}return}const b=(P=(w=m.target).closest)==null?void 0:P.call(w,".persistent-comments-toggle");if(b){const T=s==null?void 0:s.querySelector(`[data-comments-for="${CSS.escape(b.dataset.id)}"]`);if(!T)return;if(T.hidden=!T.hidden,!T.hidden){const C=T.querySelector(".persistent-comments-list");if(C)try{const E=await Be.comments(b.dataset.id);C.innerHTML=fl(E.comments||[])}catch(E){C.innerHTML=`<p class="muted">Could not load comments: ${l((E==null?void 0:E.message)||"Unknown error")}</p>`}}}}),s==null||s.addEventListener("submit",async m=>{var y,k,S,$;const g=(k=(y=m.target).closest)==null?void 0:k.call(y,".persistent-comment-form");if(!g||!t)return;m.preventDefault();const v=g.querySelector(".persistent-comment-input"),b=(S=v==null?void 0:v.value)==null?void 0:S.trim();if(b)try{await Be.comment(g.dataset.id,b),v.value="";const w=await Be.comments(g.dataset.id),P=($=g.closest(".persistent-comments"))==null?void 0:$.querySelector(".persistent-comments-list");P&&(P.innerHTML=fl(w.comments||[])),await a(),f("Comment added")}catch(w){f((w==null?void 0:w.code)==="email_unverified"?"Verify your email before commenting":(w==null?void 0:w.message)||"Could not add comment")}}),e.querySelectorAll(".follow-btn").forEach(m=>{m.addEventListener("click",()=>{const g=m.dataset.uid,v=m.dataset.on==="1";if((v?Wi(g):zi(g)).error)return f("Sign in to follow");f(v?"Unfollowed":"Following"),Ss()})})}const ab={"Premium Spotlight":"spotlight","Featured Box":"featured","Promo Box":"promo"},ib=(e,t)=>ab[t.name]||(Dd[e.id]?e.id:null);function nb(){const e=Ii.map(t=>`
    <section class="pikk-promote-group" id="promote-${t.id}" data-promote-section="${t.id}" aria-labelledby="promote-${t.id}-h">
      <div class="pikk-promote-head"><h3 id="promote-${t.id}-h">${l(t.title)}</h3>${t.gate?`<span class="chip pikk-promote-gate">${l(t.gate)}</span>`:""}</div>
      <ul class="pikk-promote-items">${t.items.map(s=>{const a=ib(t,s),i=a?dg(Dd[a],cg[a]):null;return`<li data-promote-option${i?` data-slots="${a}" data-sold-out="${i.soldOut}"`:""}><span>${l(s.name)}</span><span class="pikk-promote-tiers">${lg(s).map(n=>`<small data-price>${l(n)}</small>`).join("")}${i?`<small class="pikk-promote-slots${i.soldOut?" is-sold-out":""}" data-slot-label>${l(i.label)} · TEST MODE (no bookings yet)</small>`:""}</span><button type="button" class="btn ghost" data-promote-book="${l(s.name)}"${i&&i.soldOut?' disabled aria-disabled="true"':""} aria-label="Promote ${l(s.name)} (${i&&i.soldOut?"sold out":"coming soon"})">${i&&i.soldOut?"Sold out":"Promote"}</button></li>`}).join("")}</ul>
      <a class="pikk-promote-open" href="${t.link}">Open ${l(t.title)} →</a>
    </section>`).join("");return L("Promote on PIKK",`
    <p class="pikk-promote-intro">Choose what to promote. Prices are introductory previews. <strong>Booking and checkout are Coming soon</strong> until secure payments (Stripe) are live; nothing is charged and no views are guaranteed.</p>
    <nav class="pikk-promote-jump" aria-label="Promote sections">${Ii.map(t=>`<a class="chip" href="#/promote?s=${t.id}">${l(t.title)}</a>`).join("")}</nav>
    ${iu()}
    <div class="pikk-promote-groups">${e}</div>`,{badge:"TEST MODE · Coming soon"})}function rb(e=document){e.addEventListener("click",s=>{const a=s.target.closest("[data-promote-book]");if(a){if(s.preventDefault(),a.disabled||a.closest('[data-sold-out="true"]')){f(`${a.dataset.promoteBook} · Sold out for this window`);return}f(`${a.dataset.promoteBook} · Coming soon, no payment taken`)}});const t=new URLSearchParams(location.hash.split("?")[1]||"").get("s");t&&Ii.some(s=>s.id===t)&&setTimeout(()=>{var s;return(s=document.getElementById("promote-"+t))==null?void 0:s.scrollIntoView({block:"start"})},60)}function ob(){return L("Donate",`<section class="card home-app-goal home-app-goal-full">
    <p class="kicker">PIKK daily app goal · 24h</p>
    <div id="homeAppGoalBody">${cu(Ei())}</div>
    <p class="chip" style="margin-top:10px">TEST MODE · demo coins only · no real payments</p>
  </section>`,{badge:"TEST MODE"})}const lb=e=>du(e),cb=Object.freeze([{id:"donate",title:"Donate",detail:"PIKK daily app goal · TEST MODE demo coins",href:"#/donate"},{id:"donate-live",title:"Creator & host goals",detail:"Live goals on streams · TEST MODE",href:"#/live"},{id:"coins",title:"Buy coins & gifts",detail:"Coin packs and gifts · Coming soon until Stripe",soon:!0},{id:"promote",title:"Promote bookings",detail:"Placements and boosts · booking Coming soon",href:"#/promote"},{id:"shop",title:"Shop orders & checkout",detail:"Merch checkout on the merchant site; in-app orders Coming soon",href:"#/shop"},{id:"subs",title:"Subscriptions & fan clubs",detail:"Creator fan clubs · TEST MODE",href:"#/fanclubs"},{id:"membership",title:"PIKK memberships",detail:"Plans preview · no billing yet",href:"#/pricing"},{id:"tips",title:"Tips",detail:"Tip creators · Coming soon until Stripe",soon:!0},{id:"wallet",title:"Wallet balance",detail:"Demo coin balance · TEST MODE",href:"#/wallet"},{id:"payouts",title:"Payouts & earnings",detail:"Creator earnings preview · payouts Coming soon",href:"#/earnings"},{id:"history",title:"Payment history",detail:"Receipts and refunds · Coming soon until Stripe",soon:!0}]);function db(){const e=cb.map(t=>t.href?`<a class="pikk-pay-item" href="${t.href}" data-pay="${t.id}"><span class="pikk-pay-ico" aria-hidden="true">$</span><span><strong>${l(t.title)}</strong><small>${l(t.detail)}</small></span><span aria-hidden="true">→</span></a>`:`<div class="pikk-pay-item is-soon" data-pay="${t.id}" data-coming-soon role="button" tabindex="0"><span class="pikk-pay-ico" aria-hidden="true">$</span><span><strong class="pikk-menu-title">${l(t.title)}</strong><small>${l(t.detail)}</small></span><span class="chip">Coming soon</span></div>`).join("");return L("Payments",`<p class="pikk-pay-intro">Everything money on PIKK in one place. <strong>No real payments are processed yet</strong>; secure checkout (Stripe) is Coming soon. Balances are TEST MODE demo coins.</p><div class="pikk-pay-list">${e}</div>`,{badge:"TEST MODE"})}function ub(){}const ke={circle:"pikk.crew.v1",favorites:"pikk.favorites.v1",stories:"pikk.stories.v1"},hu={},fu=()=>{try{return globalThis.localStorage||null}catch{return null}};function yn(e){const t=fu();try{return JSON.parse((t?t.getItem(e):hu[e])||"[]")}catch{return[]}}function Wa(e,t){const s=JSON.stringify(t),a=fu();return a?a.setItem(e,s):hu[e]=s,t}function hs(e){const t=String(e||"").trim().replace(/^@+/,"").toLowerCase();return/^[a-z0-9_.]{2,30}$/.test(t)?t:""}const qt=e=>yn(e).filter(t=>typeof t=="string");function gu(e,t){const s=hs(t);if(!s)return!1;const a=qt(e);return a.includes(s)||Wa(e,[...a,s]),!0}function vu(e,t){const s=hs(t);Wa(e,qt(e).filter(a=>a!==s))}const Ya={list:()=>qt(ke.circle),add:e=>gu(ke.circle,e),remove:e=>vu(ke.circle,e),has:e=>qt(ke.circle).includes(hs(e))},Bt={list:()=>qt(ke.favorites),add:e=>gu(ke.favorites,e),remove:e=>vu(ke.favorites,e),has:e=>qt(ke.favorites).includes(hs(e)),moveUp:e=>{const t=hs(e),s=qt(ke.favorites),a=s.indexOf(t);return a>0&&([s[a-1],s[a]]=[s[a],s[a-1]],Wa(ke.favorites,s)),qt(ke.favorites)},toggle:e=>Bt.has(e)?(Bt.remove(e),!1):Bt.add(e)},gl=Object.freeze({everyone:"Everyone",crew:"PIKK Crew"});function pb({text:e,audience:t="everyone",author:s="you"}){const a=String(e||"").trim().slice(0,280);if(!a)return null;const i={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),text:a,audience:t==="crew"?"crew":"everyone",author:hs(s)||"you",at:Date.now()};return Wa(ke.stories,[i,...yn(ke.stories)].slice(0,50)),i}const mb=24*3600*1e3;function hb(e=Date.now()){return yn(ke.stories).filter(t=>t&&e-t.at<mb)}function fb(e){Wa(ke.stories,yn(ke.stories).filter(t=>t.id!==e))}function gb(e,t=Bt.list(),s=a=>a.author){const a=i=>{const n=t.indexOf(hs(s(i)));return n<0?1/0:n};return[...e].map((i,n)=>[i,n]).sort((i,n)=>a(i[0])-a(n[0])||(n[0].at||0)-(i[0].at||0)||i[1]-n[1]).map(i=>i[0])}const vb=e=>`${e} ${e===1?"person":"people"}`,oo='<p class="pikk-ic-test">TEST MODE · Saved only on this device until PIKK accounts are live. No one is notified.</p>',bb=e=>e==="crew"?'<span class="pikk-ic-badge" title="Crew only">◎ Crew</span>':'<span class="pikk-ic-everyone">Everyone</span>',bu='<span class="pikk-fav-star" aria-hidden="true">★</span>',lo=e=>`<nav class="pikk-ic-subnav" aria-label="Stories and people">${[["#/story","New Story"],["#/crew","PIKK Crew"],["#/favorites","Favorites"]].map(([t,s])=>`<a href="${t}"${t===e?' aria-current="page" class="on"':""}>${s}</a>`).join("")}</nav>`;function co(e){const s=(e==="circle"?Ya:Bt).list();return s.length?`<ul class="pikk-ic-people">${s.map(a=>`<li>${e==="fav"?bu:'<span class="pikk-ic-dot" aria-hidden="true"></span>'}<span>@${l(a)}</span>${e==="fav"?`<button type="button" class="btn ghost" data-up="${l(a)}" aria-label="Move @${l(a)} up">↑</button>`:""}<button type="button" class="btn ghost" data-remove="${l(a)}" aria-label="Remove @${l(a)}">Remove</button></li>`).join("")}</ul>`:`<p class="muted pikk-ic-empty">${e==="circle"?"Your Crew is empty. Add people by @handle.":"No favorites yet. Add people by @handle."}</p>`}function yu(e){return`<form class="pikk-ic-add" data-add-form="${e}"><label class="sr-only" for="ic-add-${e}">@handle</label><input id="ic-add-${e}" name="h" placeholder="@handle" autocomplete="off" maxlength="31" /><button class="btn primary" type="submit">${e==="circle"?"Add to Crew":"Add favorite"}</button></form>`}function yb(){return L("PIKK Crew",`${lo("#/crew")}
    <section class="pikk-ic-hero"><span class="pikk-ic-ring-demo" aria-hidden="true"></span><div><h2>PIKK Crew</h2><p>Share stories with a private list you choose. Stories set to Crew show an electric-blue/red ring and only people on this list can view them.</p></div></section>
    <section class="card pikk-ic-panel"><h3>People in your Crew (<span data-count>${Ya.list().length}</span>)</h3>${yu("circle")}<div data-people="circle">${co("circle")}</div>${oo}</section>`,{badge:"TEST MODE"})}function kb(){return L("Favorites",`${lo("#/favorites")}
    <section class="pikk-ic-hero pikk-fav-hero"><span class="pikk-fav-star big" aria-hidden="true">★</span><div><h2>Favorites</h2><p>Posts and stories from people you favorite rank first in your feeds. Use ↑ to reorder; the first favorite ranks highest. Favorites show a ★ marker.</p></div></section>
    <section class="card pikk-ic-panel"><h3>Your favorites (<span data-count>${Bt.list().length}</span>)</h3>${yu("fav")}<div data-people="fav">${co("fav")}</div>${oo}</section>`,{badge:"TEST MODE"})}function ur(){const e=gb(hb());return e.length?`<ul class="pikk-story-list">${e.map(t=>`<li class="pikk-story-item${t.audience==="crew"?" is-circle":""}"><span class="pikk-story-ring${t.audience==="crew"?" circle":""}" aria-hidden="true">${l(t.author.slice(0,1).toUpperCase())}</span><div><p>${l(t.text)}</p><small>${Bt.has(t.author)?bu+" ":""}@${l(t.author)} · ${bb(t.audience)}</small></div><button type="button" class="btn ghost" data-del-story="${l(t.id)}" aria-label="Delete story">Delete</button></li>`).join("")}</ul>`:'<p class="muted pikk-ic-empty">No stories in the last 24 hours on this device.</p>'}function wb(){return L("New Story",`${lo("#/story")}
    <form class="card pikk-story-form" data-story-form>
      <label for="story-text"><strong>Your story</strong></label>
      <textarea id="story-text" name="text" maxlength="280" rows="3" placeholder="What's happening?"></textarea>
      <fieldset class="pikk-audience"><legend>Who can see this?</legend>
        <label><input type="radio" name="audience" value="everyone" checked /> <span>${gl.everyone}</span></label>
        <label><input type="radio" name="audience" value="crew" /> <span class="pikk-ic-badge">◎ ${gl.crew}</span> <small data-circle-count>(${vb(Ya.list().length)})</small></label>
      </fieldset>
      <p class="muted pikk-aud-hint"><a href="#/crew">Edit Crew list</a></p>
      <button class="btn primary" type="submit">Share story</button>
      ${oo}
    </form>
    <section class="card pikk-ic-panel"><h3>Your recent stories</h3><div data-stories>${ur()}</div></section>`,{badge:"TEST MODE"})}function ku(e,t){var i;const s=t==="circle"?Ya:Bt,a=()=>{e.querySelector(`[data-people="${t}"]`).innerHTML=co(t);const n=e.querySelector("[data-count]");n&&(n.textContent=s.list().length)};(i=e.querySelector(`[data-add-form="${t}"]`))==null||i.addEventListener("submit",n=>{n.preventDefault();const o=n.target.h;s.add(o.value)?(o.value="",a(),f(t==="circle"?"Added to Crew":"Added to Favorites")):f("Enter a valid @handle (2–30 letters, numbers, _ or .)")}),e.addEventListener("click",n=>{const o=n.target.closest("[data-up]");if(o&&s.moveUp){s.moveUp(o.dataset.up),a();return}const r=n.target.closest("[data-remove]");r&&(s.remove(r.dataset.remove),a())})}const Sb=(e=document)=>ku(e,"circle"),$b=(e=document)=>ku(e,"fav");function Eb(e=document){const t=e.querySelector("[data-story-form]");t&&(t.addEventListener("submit",s=>{var i;s.preventDefault();const a=(i=t.querySelector("input[name=audience]:checked"))==null?void 0:i.value;if(a==="crew"&&!Ya.list().length){f("Add people to your Crew first");return}if(!pb({text:t.text.value,audience:a})){f("Write something first");return}t.text.value="",e.querySelector("[data-stories]").innerHTML=ur(),f(a==="crew"?"Shared to Crew · TEST MODE":"Shared to Everyone · TEST MODE")}),e.addEventListener("click",s=>{const a=s.target.closest("[data-del-story]");a&&(fb(a.dataset.delStory),e.querySelector("[data-stories]").innerHTML=ur())}))}function kn(){return ve()}async function wu(){if(!ve())return{apiConfigured:!1,mediaStorage:!1,reachable:!1,healthOk:!1};try{const e=Js(),t=await fetch(e+"/health",{credentials:"include"});if(!t.ok)return{apiConfigured:!0,mediaStorage:!1,reachable:!1,healthOk:!1};const s=await t.json().catch(()=>null);return s?{apiConfigured:!0,mediaStorage:!!(s.capabilities&&s.capabilities.media_storage),healthOk:!!s.ok,reachable:!0}:{apiConfigured:!0,mediaStorage:!1,reachable:!1,healthOk:!1}}catch{return{apiConfigured:!0,mediaStorage:!1,reachable:!1,healthOk:!1}}}async function mt(e,{method:t="GET",body:s,headers:a}={}){var d,u,p;const i=Js();if(!i){const m=new Error("PIKK API is not configured");throw m.code="api_not_configured",m}const n=s instanceof Uint8Array||s instanceof ArrayBuffer||s instanceof Blob,o=await fetch(i+e,{method:t,credentials:"include",headers:s===void 0?a:n?{...a||{}}:{"Content-Type":"application/json",...a||{}},body:s===void 0?void 0:n||typeof s=="string"?s:JSON.stringify(s)}),r=o.headers.get("Content-Type")||"";let c=null;if(r.includes("application/json"))try{c=await o.json()}catch{}if(!o.ok){const m=new Error(((d=c==null?void 0:c.error)==null?void 0:d.message)||`Request failed (${o.status})`);throw m.code=((u=c==null?void 0:c.error)==null?void 0:u.code)||"request_failed",m.status=o.status,m.details=((p=c==null?void 0:c.error)==null?void 0:p.details)||null,m}return c===null?{ok:!0,status:o.status}:c}async function vl(e,t,s="application/octet-stream"){var r,c;const a=Js();if(!a){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const i=t instanceof Blob?t:new Blob([t instanceof Uint8Array?t:new Uint8Array(t)],{type:s}),n=await fetch(`${a}${e}`,{method:"PUT",credentials:"include",headers:{"Content-Type":s},body:i});let o=null;try{o=await n.json()}catch{}if(!n.ok){const d=new Error(((r=o==null?void 0:o.error)==null?void 0:r.message)||`Upload failed (${n.status})`);throw d.code=((c=o==null?void 0:o.error)==null?void 0:c.code)||"request_failed",d.status=n.status,d}return o}const ls=Object.freeze({photo:{maxBytes:20*1024*1024,contentTypes:["image/jpeg","image/png","image/gif","image/webp"],accept:"image/jpeg,image/png,image/gif,image/webp"},video:{maxBytes:500*1024*1024,contentTypes:["video/mp4","video/webm","video/quicktime"],accept:"video/mp4,video/webm,video/quicktime"},audio:{maxBytes:50*1024*1024,contentTypes:["audio/mpeg","audio/wav","audio/x-wav","audio/ogg","audio/flac","audio/mp4","audio/x-m4a"],accept:"audio/mpeg,audio/wav,audio/ogg,audio/flac,audio/mp4,audio/x-m4a"},multipartMinBytes:5*1024*1024,multipartPartBytes:8*1024*1024});function Su(e){const t=String((e==null?void 0:e.type)||"").toLowerCase();for(const[s,a]of Object.entries(ls))if(!(s==="multipartMinBytes"||s==="multipartPartBytes")&&a.contentTypes&&a.contentTypes.includes(t))return s;return null}const xe={listMine:(e=50,{cursor:t}={})=>{const s=new URLSearchParams;return s.set("limit",String(e)),t&&s.set("cursor",t),mt(`/media?${s}`)},createUpload:e=>mt("/media/uploads",{method:"POST",body:e}),putBytes:(e,t)=>vl(`/media/uploads/${encodeURIComponent(e)}`,t),putPart:(e,t,s)=>vl(`/media/uploads/${encodeURIComponent(e)}/parts/${t}`,s),completeParts:e=>mt(`/media/uploads/${encodeURIComponent(e)}/parts/complete`,{method:"POST"}),complete:e=>mt(`/media/${encodeURIComponent(e)}/complete`,{method:"POST"}),cancel:e=>mt(`/media/uploads/${encodeURIComponent(e)}`,{method:"DELETE"}),delete:e=>mt(`/media/${encodeURIComponent(e)}`,{method:"DELETE"}),get:e=>mt(`/media/${encodeURIComponent(e)}`),accessUrl:(e,{download:t=!1}={})=>mt(`/media/${encodeURIComponent(e)}/access-url${t?"?download=1":""}`,{method:"POST"}),usage:()=>mt("/vault/usage")};async function xb(e,{access:t="private",onProgress:s,signal:a}={}){const i=Su(e);if(!i){const u=new Error("Unsupported file type");throw u.code="unsupported_type",u}const n=ls[i];if(e.size>n.maxBytes){const u=new Error(`File exceeds ${i} size limit`);throw u.code="payload_too_large",u}const o=e.size>=ls.multipartMinBytes;s==null||s({phase:"create"});const c=(await xe.createUpload({type:i,content_type:e.type,filename:e.name||"file",size:e.size,access:t,multipart:o})).upload;if(a!=null&&a.aborted){try{await xe.cancel(c.id)}catch{}const u=new Error("Upload cancelled");throw u.code="cancelled",u}if(o){const u=c.part_size||ls.multipartPartBytes,p=c.part_count||Math.ceil(e.size/u);for(let m=1;m<=p;m++){if(a!=null&&a.aborted){try{await xe.cancel(c.id)}catch{}const b=new Error("Upload cancelled");throw b.code="cancelled",b}const g=(m-1)*u,v=Math.min(e.size,g+u);await xe.putPart(c.id,m,e.slice(g,v)),s==null||s({phase:"upload",part:m,partCount:p})}s==null||s({phase:"assemble"}),await xe.completeParts(c.id)}else s==null||s({phase:"upload"}),await xe.putBytes(c.id,e);if(a!=null&&a.aborted){try{await xe.cancel(c.id)}catch{}const u=new Error("Upload cancelled");throw u.code="cancelled",u}s==null||s({phase:"finalize"});const d=await xe.complete(c.id);return s==null||s({phase:"processing",media:d.media}),d}async function Ab(e,{timeoutMs:t=6e4,intervalMs:s=400,signal:a}={}){var o;const i=Date.now();for(;Date.now()-i<t;){if(a!=null&&a.aborted){const d=new Error("Cancelled");throw d.code="cancelled",d}const r=await xe.get(e),c=(o=r==null?void 0:r.media)==null?void 0:o.state;if(c==="ready"||c==="failed"||c==="rejected"||c==="deleted")return r.media;await new Promise(d=>setTimeout(d,s))}const n=new Error("Processing timed out");throw n.code="processing_timeout",n}const Tb=[ls.photo.accept,ls.video.accept,ls.audio.accept].join(",");let Tt=0,Oe=null,Ct=null;function ei(){var s,a;const e=Fe();if(e)return e;const t=(s=_())==null?void 0:s.session;return(t==null?void 0:t.liveFromAuthMe)===!0&&((a=t==null?void 0:t.user)!=null&&a.id)?String(t.user.id):null}function Cb(){const{user:e,session:t}=_(),s=_f({demoUser:e&&!(t!=null&&t.liveFromAuthMe)?e:null,session:t});return Of(s)}function Pb(e){const t=Number(e)||0;return t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KB`:`${(t/(1024*1024)).toFixed(1)} MB`}function $u(e){const t=String(e||"");return/size (did not match|mismatch)/i.test(t)?"Stored size did not match":/type did not match|content does not match/i.test(t)?"File type did not match":/incomplete|object missing/i.test(t)?"Upload incomplete":"Processing failed"}function Ib(e){return!e||!e.phase?"":e.phase==="create"?"Creating upload…":e.phase==="upload"&&e.part&&e.partCount?`Uploading part ${e.part} of ${e.partCount}…`:e.phase==="upload"?"Uploading…":e.phase==="assemble"?"Assembling parts…":e.phase==="finalize"?"Finalizing…":e.phase==="processing"?"Processing (probe only; no thumbnail)…":`${e.phase}…`}function Mb(e){return e!=null&&e.length?`<div class="support-history">${e.map(t=>{const s=t.state==="pending_upload"||t.state==="uploaded",a=t.state==="ready",i=t.state==="processing",n=t.state==="failed"?$u(t.error):"";return`<article class="card" style="margin:0 0 8px" data-vault-media-id="${l(t.id)}">
      <div class="row wrap" style="gap:8px;align-items:center">
        <strong>${l(t.filename||t.id)}</strong>
        <span class="chip">${l(t.state)}</span>
        <span class="chip">${l(t.type||"")}</span>
      </div>
      <p class="muted" style="margin:5px 0;font-size:12px">${Pb(t.size)} · ${l(t.access||"private")}
        ${n?` · ${l(n)}`:""}
        ${a?"":i?" · processing (no thumbnail yet)":""}
      </p>
      <div class="row wrap" style="gap:8px">
        ${a?`<button type="button" class="btn ghost vault-media-open" data-id="${l(t.id)}">Open (signed link)</button>`:""}
        ${a?`<button type="button" class="btn ghost vault-media-delete" data-id="${l(t.id)}">Delete</button>`:""}
        ${s?`<button type="button" class="btn ghost vault-media-cancel" data-id="${l(t.id)}">Cancel upload</button>`:""}
      </div>
    </article>`}).join("")}</div>`:'<p class="muted">No Vault media yet.</p>'}function Lb(){return`
    <div class="card" id="vaultMediaPanel" style="margin-top:16px">
      <h3 style="margin:0 0 6px">My Vault media</h3>
      <p class="muted" style="font-size:12px;margin:0 0 10px" id="vaultMediaReadyStatus">
        ${kn()?"Checking media storage readiness…":"API not configured · Vault media uploads unavailable."}
      </p>
      <p class="muted" style="font-size:11px;margin:0 0 10px">
        Private by default. Thumbnails and video/audio transcoding are <strong>not</strong> available yet
        (probe/checksum only). Signed links are short-lived and are not saved on this device.
      </p>
      <form id="vaultMediaUploadForm" hidden>
        <label class="muted" style="display:block;font-size:12px;margin-bottom:6px" for="vaultMediaFile">
          Photo, video, or audio (server size limits apply)
        </label>
        <input type="file" id="vaultMediaFile" accept="${Tb}" style="margin-bottom:8px" />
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
    </div>`}function tt(e,t,s=!0){e&&(e.hidden=!s,e.textContent=t||"")}function Db(e,t){if(!t||e==null||e==="")return null;try{const s=new URL(String(e),t),a=new URL(t).origin;return s.origin!==a||!s.pathname.startsWith("/media/")?null:s.href}catch{return null}}function _b(e){const t=e&&e.querySelector?e.querySelector("#vaultMediaPanel"):null;if(!t)return;const s=++Tt,a=ei();if(Oe){try{Oe.abort()}catch{}const x=Ct;Oe=null,Ct=null,x&&xe.cancel(x).catch(()=>{})}const i=t.querySelector("#vaultMediaReadyStatus"),n=t.querySelector("#vaultMediaUploadForm"),o=t.querySelector("#vaultMediaFormBlocked"),r=t.querySelector("#vaultMediaList"),c=t.querySelector("#vaultMediaProgress"),d=t.querySelector("#vaultMediaCancelInFlight"),u=t.querySelector("#vaultMediaFile"),p=()=>s===Tt&&!!t.isConnected,m=()=>{const x=ei();return a!=null&&x!=null&&String(a)===String(x)},g=x=>{p()&&(n&&(n.hidden=!0),o&&(o.textContent=x))},v=()=>{!p()||!m()||(n&&(n.hidden=!1),o&&(o.textContent=""))};if(!kn()){i&&(i.textContent="API not configured · Vault media uploads unavailable."),g("Configure the Worker API base to use Vault media. No local upload fallback.");return}if(!Cb()||!a){i&&(i.textContent="Sign in with a verified account to upload or list Vault media."),g("Authenticated verified session required. Demo/local membership unlock is separate and does not grant uploads.");return}const b=t.querySelector("#vaultMediaLoadMore");let y=[],k=null,S=!1,$=0;function w(){r&&(r.innerHTML=Mb(y),b&&(b.hidden=!k,b.disabled=!1,b.textContent="Load more"))}function P(x){const O=new Set,K=[];for(const I of x||[])!(I!=null&&I.id)||O.has(I.id)||(O.add(I.id),K.push(I));return K}async function T({append:x=!1,cursor:O=null}={}){if(!r)return;const K=s,I=a;let N;x?N=$:($+=1,N=$,S=!1);try{const B=await xe.listMine(50,{cursor:O||void 0});if(K!==Tt||!r.isConnected||String(I)!==String(ei()||"")||N!==$)return;const U=B.media||[];x?y=P(y.concat(U)):y=P(U),k=B.next_cursor||null,w()}catch(B){if(K!==Tt||!r.isConnected||String(I)!==String(ei()||"")||N!==$)return;x?f((B==null?void 0:B.message)||"Could not load more"):((B==null?void 0:B.status)===401||(B==null?void 0:B.code)==="unauthenticated"?r.innerHTML='<p class="muted">Sign in from <a href="#/profile">Profile</a> to see your Vault media.</p>':(B==null?void 0:B.status)===403||(B==null?void 0:B.code)==="email_unverified"?r.innerHTML='<p class="muted">Verify your email before using Vault media.</p>':r.innerHTML=`<p class="muted">Could not load media: ${l((B==null?void 0:B.message)||"error")}</p>`,b&&(b.hidden=!0))}}b==null||b.addEventListener("click",async()=>{if(!p()||!m()||!k||S)return;S=!0,b&&(b.disabled=!0,b.textContent="Loading…");const x=k,O=$;try{await T({append:!0,cursor:x})}finally{O===$&&(S=!1)}}),wu().then(async x=>{if(!(!p()||!m()||!(i!=null&&i.isConnected))){if(!x.reachable){i.textContent="Could not reach API /health · uploads disabled.",g("Could not reach API. No local fallback.");return}if(!x.mediaStorage){i.textContent="Media storage not ready (R2 unbound or Worker reports media_storage:false). Uploads disabled — nothing was saved locally.",g("Vault storage unavailable. Mutations are disabled until /health capabilities.media_storage is true.");return}i.textContent="Media storage ready · private uploads use your signed-in session. Thumbnails/transcoding unsupported.",v(),await T()}}).catch(()=>{!p()||!(i!=null&&i.isConnected)||(i.textContent="Could not reach API /health · uploads disabled.",g("Could not reach API. No local fallback."))});let C=null;const E=()=>{if(s===Tt&&Oe){try{Oe.abort()}catch{}const x=Ct;Oe=null,Ct=null,x&&xe.cancel(x).catch(()=>{})}},R=()=>{C&&clearInterval(C),C=setInterval(()=>{if(s!==Tt){clearInterval(C),C=null;return}t.isConnected||(clearInterval(C),C=null,E())},500)};d==null||d.addEventListener("click",()=>{Oe&&s===Tt&&Oe.abort()}),n==null||n.addEventListener("submit",async x=>{var N,B;if(x.preventDefault(),!p()||!m())return;const O=(N=u==null?void 0:u.files)==null?void 0:N[0];if(!O)return f("Choose a photo, video, or audio file");if(!Su(O))return f("Unsupported file type for Vault");if(Oe)try{Oe.abort()}catch{}Oe=new AbortController,Ct=null;const K=Oe.signal;R(),d&&(d.hidden=!1);const I=t.querySelector("#vaultMediaSubmit");I&&(I.disabled=!0),tt(c,"Creating upload…");try{const U=await xb(O,{access:"private",signal:K,onProgress:j=>{var H;p()&&((H=j==null?void 0:j.media)!=null&&H.id&&(Ct=j.media.id),tt(c,Ib(j)))}});if(!p()||!m())return;const J=(B=U==null?void 0:U.media)==null?void 0:B.id;if(Ct=J||null,tt(c,"Waiting for ready…"),J)try{const j=await Ab(J,{signal:K,timeoutMs:9e4});if(!p()||!m())return;if(j.state==="ready")tt(c,`Ready: ${j.filename||J}`),f("Vault upload ready");else{const H=j.state==="failed"?$u(j.error):"";tt(c,`Finished with state ${j.state}${H?": "+H:""}`),f(`Upload ended: ${j.state}`)}}catch(j){if(!p())return;if((j==null?void 0:j.code)==="processing_timeout")tt(c,"Uploaded; processing still running — refresh list shortly.");else throw j}u&&(u.value=""),p()&&m()&&await T()}catch(U){if(!p())return;if((U==null?void 0:U.code)==="cancelled")tt(c,"Upload cancelled."),f("Upload cancelled");else{const j={unauthenticated:"Sign in to upload.",email_unverified:"Verify your email before uploading.",vault_storage_not_configured:"Media storage not configured. Nothing was uploaded.",media_storage_not_configured:"Media storage not configured. Nothing was uploaded.",payload_too_large:"File exceeds the server size limit.",unsupported_type:"Unsupported file type.",quota_exceeded:"Vault quota exceeded."}[U==null?void 0:U.code]||"Upload failed";tt(c,j),f(j)}p()&&m()&&await T().catch(()=>{})}finally{s===Tt&&(Oe=null,Ct=null,C&&(clearInterval(C),C=null)),p()&&(d&&(d.hidden=!0),I&&(I.disabled=!1))}}),r==null||r.addEventListener("click",async x=>{var N,B,U,J,j,H,he,W;if(!p()||!m())return;const O=(B=(N=x.target).closest)==null?void 0:B.call(N,".vault-media-open"),K=(J=(U=x.target).closest)==null?void 0:J.call(U,".vault-media-cancel"),I=(H=(j=x.target).closest)==null?void 0:H.call(j,".vault-media-delete");if(O){const Z=O.getAttribute("data-id");if(!Z)return;O.disabled=!0;try{const Q=await xe.accessUrl(Z);if(!p()||!m())return;const de=Db(Q==null?void 0:Q.url,Js());if(!de){f("Could not open media");return}const Ne=document.createElement("a");Ne.href=de,Ne.target="_blank",Ne.rel="noopener",Ne.click()}catch{p()&&f("Could not open media")}finally{p()&&(O.disabled=!1)}return}if(K){const Z=K.getAttribute("data-id");if(!Z)return;K.disabled=!0;try{const Q=await xe.cancel(Z);if(!p()||!m())return;(he=Q==null?void 0:Q.media)!=null&&he.cleanup_pending?(f("Cancelled · storage cleanup pending"),tt(c,"Cancelled · storage cleanup pending")):f("Upload cancelled"),await T()}catch(Q){p()&&f((Q==null?void 0:Q.message)||"Cancel failed")}finally{p()&&(K.disabled=!1)}return}if(I){const Z=I.getAttribute("data-id");if(!Z||!(typeof window.confirm=="function"?window.confirm("Remove this ready media from your Vault library? Signed links will stop working. Storage cleanup may finish in the background if needed."):!1))return;I.disabled=!0;try{const de=await xe.delete(Z);if(!p()||!m())return;(W=de==null?void 0:de.media)!=null&&W.cleanup_pending?(f("Removed from library · storage cleanup pending"),tt(c,"Removed from library · storage cleanup pending (bytes may still be queued)")):f("Media deleted"),await T()}catch(de){p()&&f((de==null?void 0:de.message)||"Delete failed")}finally{p()&&(I.disabled=!1)}}})}const Ob="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function bi(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||Ob).replace(/\/$/,"")}function qb(){return!!bi()}async function Nn(e){var s,a,i;let t=null;try{t=await e.json()}catch{}if(!e.ok){const n=new Error(((s=t==null?void 0:t.error)==null?void 0:s.message)||`Request failed (${e.status})`);throw n.status=e.status,n.code=((a=t==null?void 0:t.error)==null?void 0:a.code)||"request_failed",n.details=((i=t==null?void 0:t.error)==null?void 0:i.details)||null,n}return t}const Bn={deleteDraft:async e=>{const t=bi();if(!t){const a=new Error("PIKK API is not configured");throw a.code="api_not_configured",a}const s=await fetch(t+"/media/music/"+encodeURIComponent(e),{method:"DELETE",credentials:"include"});return Nn(s)},list:async()=>{const e=await fetch(bi()+"/media/music",{credentials:"include"});return Nn(e)},upload:async({audio:e,title:t,artistName:s,albumTitle:a="",genre:i="",rightsCertified:n=!1,explicitContent:o=!1})=>{const r=bi();if(!r){const u=new Error("PIKK API is not configured");throw u.code="api_not_configured",u}const c=new FormData;c.set("audio",e),c.set("title",t),c.set("artist_name",s),a&&c.set("album_title",a),i&&c.set("genre",i),c.set("rights_certified",n?"true":"false"),c.set("explicit_content",o?"true":"false");const d=await fetch(r+"/media/music",{method:"POST",credentials:"include",body:c});return Nn(d)}},Rb="pikk_music_cleanup_pending:",Nb="pikk_music_cleanup_pending",uo=/^[\w-]{1,80}$/;function Eu(e){const t=e!=null?String(e):"";return!t||!uo.test(t)?null:Rb+t}function xu(e){if(!Array.isArray(e))return[];const t=[],s=new Set;for(const a of e)typeof a!="string"||!uo.test(a)||s.has(a)||(s.add(a),t.push(a));return t}function ta(e){const t=Eu(e);if(!t)return[];try{return xu(JSON.parse(sessionStorage.getItem(t)||"[]"))}catch{return[]}}function ti(e,t){const s=Eu(e);if(s)try{sessionStorage.setItem(s,JSON.stringify(xu(t)))}catch{}}function Bb(){try{sessionStorage.removeItem(Nb)}catch{}}let sa=0,bl=null;function yl(e){G(e)}const pr={apple:"Apple Music",spotify:"Spotify",youtubeMusic:"YouTube Music",youtube:"YouTube",tidal:"Tidal",amazon:"Amazon Music"};function Au(e){if(!e||typeof e!="object")return{};const t={};for(const s of Object.keys(pr)){const a=String(e[s]||"").trim();(a.startsWith("http://")||a.startsWith("https://"))&&(t[s]=a)}return t}function Kb(e){const t=Au(e),s=Object.keys(pr).filter(a=>t[a]);return s.length?s.map(a=>`<a class="btn stream-plat stream-plat-${l(a)}" href="${l(t[a])}" target="_blank" rel="noopener">${l(pr[a])}</a>`).join(""):'<span class="muted" style="font-size:12px">No platform links yet</span>'}function jb(e){try{const t=new URL(e);return t.protocol!=="https:"||t.hostname!=="music.apple.com"||!/^\/[a-z]{2}(?:-[a-z]{2})?\/(?:song|album)\//i.test(t.pathname)?"":"https://embed.music.apple.com"+t.pathname+t.search}catch{return""}}function Kn(e){var o;const t=e.cover?`<img class="stream-cover" src="${l(e.cover)}" alt="${l(e.title)}" loading="lazy" referrerpolicy="no-referrer" />`:'<div class="stream-cover stream-cover-empty" aria-hidden="true">♪</div>',s=e.albumNote?`<div class="muted" style="font-size:11px">${l(e.albumNote)}</div>`:"",a=e.year?` · ${l(String(e.year))}`:"",i=jb((o=e.links)==null?void 0:o.apple),n=i?`<details class="apple-music-embed"><summary>Play in PIKK · Apple Music</summary><iframe title="Apple Music player for ${l(e.title)}" src="${l(i)}" loading="lazy" allow="autoplay *; encrypted-media *; fullscreen *" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation" style="width:100%;height:175px;border:0;border-radius:12px"></iframe><small class="muted">Apple controls playback availability. Full listening may require Apple Music.</small></details>`:"";return`
    <article class="stream-release">
      ${t}
      <div class="stream-meta">
        <span class="chip">${l(e.type||"release")}</span>
        <strong>${l(e.title)}</strong>
        <div class="muted" style="font-size:12px">${l(e.artist||"DatBoiSkeet")}${a}</div>
        ${s}
        ${n}
        <div class="stream-plats">${Kb(e.links)}</div>
      </div>
    </article>`}function kl(e){return e==="inner"?"Inner Circle":e==="backstage"?"Backstage":e==="skeet+"?"PIKK+":"None"}const Fb={skeet:"PIKK+","skeet+":"PIKK+",backstage:"Backstage",inner:"Inner Circle"},wl=e=>Fb[e]||e;function Ub(e){return Sp.map(t=>{const s=t.tier==="backstage"||t.tier==="inner";return e&&Qn(s?"backstage":"skeet")?`
      <article class="vault-card unlocked" data-id="${l(t.id)}">
        <img src="${l(t.cover)}" alt="${l(t.title)}" />
        <div class="vault-meta">
          <span class="chip" style="border-color:var(--line);color:var(--tx)">Unlocked</span>
          <strong>${l(t.title)}</strong>
          <div class="muted" style="font-size:12px">${l(t.artist)} · ${l(t.status)}</div>
          <div class="muted" style="font-size:11px">Requires ${l(wl(t.tier))} · no audio yet</div>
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
          <div class="muted" style="font-size:11px">Join ${l(wl(t.tier))} to unlock</div>
        </div>
      </article>`}).join("")}function Sl(e={}){var $;const t=["songs","albums","beats","playlists","upload"].includes(($=e.query)==null?void 0:$.view)?e.query.view:"",{user:s}=_(),a=Gt(),i=Qn("skeet"),n=new Set((s==null?void 0:s.purchasedTracks)||[]),o=Cs.map(w=>`
    <div class="cover-card" style="flex:0 0 160px">
      <span class="badge-cs">${l(w.status)}</span>
      <img src="${l(w.cover)}" alt="${l(w.title)}" style="width:160px;height:160px" />
      <div class="t">${l(w.title)}</div>
      <div class="muted" style="font-size:11px">${l(w.artist)}</div>
    </div>`).join(""),r=Ar.map(w=>{const P=w.id==="skeet"?"skeet+":w.id==="inner"?"inner":w.id,T=a===P;return`
    <div class="card" style="margin:0">
      <h3>${l(w.name)}</h3>
      <div class="price" style="font-size:22px;font-weight:900">$${w.price}<span class="muted" style="font-size:13px">/mo</span></div>
      <p class="muted">${l(w.blurb)}</p>
      ${s?T?`<button type="button" class="btn ghost block mem-toggle" data-tier="${l(w.id)}" data-on="1">Active · tap to cancel (demo)</button>`:`<button type="button" class="btn primary block mem-toggle" data-tier="${l(w.id)}" data-on="0">Join · TEST MODE</button>`:'<a class="btn primary block" href="#/profile">Sign in to join</a>'}
    </div>`}).join(""),c=Lo.filter(w=>n.has(w.id)),d=Lo.map(w=>{const P=n.has(w.id);return`
      <div class="card" style="margin:0;display:flex;gap:12px;align-items:center">
        <img src="${l(w.cover)}" alt="" style="width:72px;height:72px;border-radius:10px;object-fit:cover;flex:0 0 72px" />
        <div class="spacer">
          <strong>${l(w.title)}</strong>
          <div class="muted" style="font-size:12px">${l(w.artist)} · ${l(w.status)}</div>
          <div style="font-weight:800;margin-top:4px">$${w.price.toFixed(2)}</div>
        </div>
        ${s?P?'<span class="chip">In My Music</span>':`<button type="button" class="btn primary buy-track" data-id="${l(w.id)}">Buy · demo</button>`:'<a class="btn" href="#/profile">Sign in</a>'}
      </div>`}).join(""),u=rs({publishedOnly:!0,types:["song","album"]}),p=u.map(w=>{const P=Au(w.streamingLinks||{});return Object.keys(P).length?{id:w.id,title:w.title,artist:w.artist,type:w.type||"song",cover:w.coverRef&&!String(w.coverRef).startsWith("idb:")?w.coverRef:"",links:P,fromAdmin:!0}:null}).filter(Boolean),m=[...bt,...p];let g="";if(t==="songs"||t==="albums"){const w=t==="albums",P=m.filter(T=>w?T.type==="album":T.type==="single"||T.type==="song");g=`<div class="card" id="music-focused-view">
      <h2>${w?"Albums":"Songs"}</h2>
      <p class="muted">Verified releases and available official listening links.</p>
      <div class="stream-grid">${P.map(Kn).join("")||'<p class="muted">No releases listed in this category yet.</p>'}</div>
      <a class="btn ghost" href="#/music">Music overview</a>
    </div>`}else t==="playlists"?g=`<div class="card" id="music-focused-view">
      <h2>Playlists</h2>
      <p class="muted">Official YouTube playlists open on YouTube. No rehosted audio.</p>
      <div class="row wrap" style="gap:8px">
        ${Yn.map(w=>`<a class="btn ghost" href="${l(w.youtube)}" target="_blank" rel="noopener">${l(w.title)}</a>`).join("")}
      </div>
      <a class="btn ghost" href="#/music">Music overview</a>
    </div>`:(t==="beats"||t==="upload")&&(t==="upload"?qb()?g=`<section class="card" id="music-focused-view">
        <h2>Upload Music</h2>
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
          <label class="toggle" style="margin:8px 0 14px"><input id="musicUploadRights" type="checkbox" required /><span>I certify that I own or control the rights needed to upload this audio. *</span></label>
          <button class="btn primary" type="submit" id="musicUploadSubmit">Upload private draft</button>
          <p class="muted" id="musicUploadStatus" role="status" aria-live="polite" style="margin:10px 0 0"></p>
        </form>
        <div style="margin-top:18px"><h3>My draft uploads</h3><div id="pikkMusicUploadList"><p class="muted">Loading drafts…</p></div></div>
        <a class="btn ghost" href="#/music">Music overview</a>
      </section>`:g=`<div class="card" id="music-focused-view">
        <h2>Upload Music</h2>
        <p class="muted">The creator upload backend is being connected. This screen will not save audio locally or pretend a file was uploaded.</p>
        <a class="btn" href="#/profile">Account / creator profile</a>
        <a class="btn ghost" href="#/music">Music overview</a>
      </div>`:g=`<div class="card" id="music-focused-view">
        <h2>Beats</h2>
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
      </div>`:"",b=bt.find(w=>w.cover)||null,y=bt.filter(w=>w.cover).slice(0,5),S=`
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
    ${g}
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
        <a class="btn" href="${l(Se.youtube)}" target="_blank" rel="noopener">Official channel</a>
        <a class="btn ghost" href="${l(Se.youtubeHandle)}" target="_blank" rel="noopener">@DatBoiSkeet1</a>
        ${Yn.map(w=>`<a class="btn ghost" href="${l(w.youtube)}" target="_blank" rel="noopener">${l(w.title)}</a>`).join("")}
      </div>
      <div class="yt-mix-grid">
        ${xr.map(w=>`
          <article class="yt-mix-card">
            <div class="hero-video" style="margin:0 0 10px">
              <iframe src="${l(kt(w.embed))}" title="${l(w.title)}" allowfullscreen loading="lazy"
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
        <a class="btn stream-plat stream-plat-apple" href="${l(Se.apple)}" target="_blank" rel="noopener">Apple Music · Listen</a>
        <a class="btn ghost stream-plat stream-plat-spotify" href="${l(Se.spotify)}" target="_blank" rel="noopener">Spotify · Alternative</a>
        <a class="btn stream-plat stream-plat-youtubeMusic" href="${l(Se.youtubeMusic)}" target="_blank" rel="noopener">YouTube Music</a>
        <a class="btn stream-plat stream-plat-youtube" href="${l(Se.youtube)}" target="_blank" rel="noopener">YouTube</a>
      </div>
      <div class="stream-grid">
        ${bt.map(Kn).join("")}
        ${p.map(Kn).join("")}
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
      <h2>Vault ${i?'<span class="chip" style="border-color:var(--line);color:var(--tx)">Unlocked · '+l(kl(a))+"</span>":'<span class="chip">Locked</span>'}</h2>
      <p class="muted" style="font-size:12px;margin:6px 0 0" id="vaultApiStatus">Demo membership cards below are separate from real Vault media.${kn()?" Checking storage readiness…":" API not configured."}</p>
      <p class="muted">Exclusive unreleased tracks &amp; previews for members. Nested under Music — not a bottom-nav tab.</p>

      <div class="vault-grid" style="margin:12px 0">
        ${Ub(i)}
      </div>

      ${i?`<div class="vault-lock" style="border-style:solid;border-color:#2a4a3a;color:var(--tx)">
              ✅ Membership active: <strong>${l(kl(a))}</strong>. Exclusive cards above are unlocked.
              Cancel anytime with the tier button below (demo). Purchased My Music items are kept.
            </div>`:`<div class="vault-lock">
              🔒 Vault locked. Sign in, then tap <strong>Join · TEST MODE</strong> on PIKK+ or Backstage below.
              Locked cards show title/cover only — no exclusive content until you join.
            </div>`}

      ${Lb()}

      <h3 style="margin:16px 0 8px">Membership (TEST MODE)</h3>
      <div class="grid-2">${r}</div>
    </div>

  `;return L("Music & Vault",S,{lead:"Singles, albums, Coming Soon, and member Vault."})}function Gb(e=[]){return e.length?`<div class="support-history">${e.map(t=>`<article class="card" style="margin:0 0 8px"><div class="row wrap"><strong>${l(t.title)}</strong><span class="chip">${l(t.status)}</span></div><p class="muted" style="margin:5px 0">${l(t.artist_name)}${t.album_title?" · "+l(t.album_title):""}</p><small class="muted">${l(t.original_name)} · ${Math.max(1,Math.round((Number(t.size_bytes)||0)/1024/1024*10)/10)} MB${t.explicit_content?" · Explicit":""}</small><div style="margin-top:8px"><button type="button" class="btn ghost music-draft-delete" data-id="${l(t.id)}">Delete draft</button></div></article>`).join("")}</div>`:'<p class="muted">No backend music drafts yet.</p>'}function $l(e){const t=document.getElementById("vaultApiStatus");t&&kn()&&wu().then(p=>{t.isConnected&&(p.reachable?p.mediaStorage?t.textContent="Worker reports media storage ready · use My Vault media panel for private uploads (no thumbnails/transcoding yet).":t.textContent="API base set · media storage not ready (R2 unbound / media_storage:false) · My Vault media mutations disabled.":t.textContent="API base set · could not reach /health · My Vault media mutations disabled.")}).catch(()=>{t.isConnected&&(t.textContent="API base set · could not reach /health · My Vault media mutations disabled.")}),_b(e);const s=e.querySelector("#pikkMusicUploadForm"),a=e.querySelector("#pikkMusicUploadList"),i=e.querySelector("#musicUploadStatus");Bb();let n=0;const o=Fe()||null;sa+=1;const r=sa;String(o||"")!==String(bl||"")&&(bl=o,a&&(a.innerHTML=""));const c=()=>r===sa&&String(Fe()||"")===String(o||""),d=async()=>{if(!a)return;const p=++n,m=Fe()||null;if(!m){if(!c()||p!==n)return;a.innerHTML='<p class="muted">Sign in from <a href="#/profile">Profile</a> to view your music drafts.</p>';return}try{const g=await Bn.list();if(!c()||p!==n||String(Fe()||"")!==String(m))return;const v=Array.isArray(g==null?void 0:g.uploads)?g.uploads:[];a.innerHTML=Gb(v);const b=ta(m).filter(y=>!v.some(k=>k&&k.id===y));for(const y of b)a.insertAdjacentHTML("beforeend",`<article class="card" style="margin:0 0 8px" data-cleanup-pending="1"><div class="row wrap"><strong>Draft</strong><span class="chip">cleanup pending</span></div><p class="muted" style="margin:5px 0">Storage delete incomplete — retry required (no automatic sweeper).</p><div style="margin-top:8px"><button type="button" class="btn ghost music-draft-cleanup-retry" data-id="${l(y)}">Retry storage cleanup</button></div></article>`)}catch(g){if(!c()||p!==n)return;a.innerHTML=(g==null?void 0:g.status)===401?'<p class="muted">Sign in from <a href="#/profile">Profile</a> to view your music drafts.</p>':`<p class="muted">Could not load drafts: ${l((g==null?void 0:g.message)||"Unknown error")}</p>`}};a==null||a.addEventListener("click",async p=>{var k,S;const m=p.target.closest(".music-draft-delete,.music-draft-cleanup-retry");if(!m)return;const g=m.classList.contains("music-draft-cleanup-retry"),v=String(m.dataset.id||""),b=Fe()||null;if(!b){f("Sign in required");return}if(!uo.test(v)){ti(b,ta(b).filter($=>$!==v)),(k=m.closest("article"))==null||k.remove(),f("Invalid draft id");return}if(!g&&!confirm("Delete this private music draft?")||m.dataset.busy==="1")return;m.dataset.busy="1",m.disabled=!0;const y=r;try{const $=await Bn.deleteDraft(v),w=y===sa,P=String(Fe()||"")===String(b);if($!=null&&$.cleanup_pending||$!=null&&$.retry_required){if(ti(b,ta(b).concat(v)),!w||!P)return;f($.message||"Storage delete failed — retry Delete to finish. No automatic cleanup.");const T=m.closest("article");T&&(T.dataset.cleanupPending="1",m.textContent="Retry storage cleanup",m.classList.add("music-draft-cleanup-retry"),m.classList.remove("music-draft-delete"),m.disabled=!1,m.dataset.busy="0");return}if(ti(b,ta(b).filter(T=>T!==v)),!w||!P)return;f(g?"Stored audio removed":"Music draft deleted"),await d()}catch($){const w=y===sa,P=String(Fe()||"")===String(b);if(($==null?void 0:$.status)===404||($==null?void 0:$.status)===409){if(ti(b,ta(b).filter(T=>T!==v)),!w||!P)return;(S=m.closest("article"))==null||S.remove(),f(($==null?void 0:$.message)||(($==null?void 0:$.status)===409?"Only private drafts can be deleted":"Draft not found"));return}if(!w||!P)return;f(($==null?void 0:$.message)||"Could not delete music draft"),m.disabled=!1,m.dataset.busy="0"}}),s==null||s.addEventListener("submit",async p=>{var v,b,y,k,S,$,w,P,T,C,E,R;p.preventDefault();const m=(b=(v=e.querySelector("#musicUploadFile"))==null?void 0:v.files)==null?void 0:b[0];if(!m)return f("Choose an audio file");const g=e.querySelector("#musicUploadSubmit");g&&(g.disabled=!0),i&&(i.textContent="Uploading private draft…");try{const x=await Bn.upload({audio:m,title:((k=(y=e.querySelector("#musicUploadTitle"))==null?void 0:y.value)==null?void 0:k.trim())||"",artistName:(($=(S=e.querySelector("#musicUploadArtist"))==null?void 0:S.value)==null?void 0:$.trim())||"",albumTitle:((P=(w=e.querySelector("#musicUploadAlbum"))==null?void 0:w.value)==null?void 0:P.trim())||"",genre:((C=(T=e.querySelector("#musicUploadGenre"))==null?void 0:T.value)==null?void 0:C.trim())||"",rightsCertified:!!((E=e.querySelector("#musicUploadRights"))!=null&&E.checked),explicitContent:!!((R=e.querySelector("#musicUploadExplicit"))!=null&&R.checked)});if(!c())return;i&&(i.textContent=`Draft uploaded: ${x.upload.title}. It is not published yet.`),f("Music draft uploaded"),s.reset(),await d()}catch(x){if(!c())return;const K={unauthenticated:"Sign in to upload music.",email_unverified:"Verify your email before uploading music.",creator_role_required:"Add Creator, Artist or Producer to your PIKK account before uploading.",media_storage_not_configured:"PIKK media storage is not connected yet. No file was uploaded.",rights_required:"Confirm that you own or control the rights to this audio."}[x==null?void 0:x.code]||(x==null?void 0:x.message)||"Could not upload music";i&&(i.textContent=K),f(K)}finally{g&&(g.disabled=!1)}}),a&&d();const u=e.querySelector("#youtube-mixes")||e;fn(u),e.querySelectorAll(".mem-toggle").forEach(p=>{p.addEventListener("click",m=>{m.preventDefault();const g=p.dataset.on==="1",v=Hi(p.dataset.tier,!g);if(v!=null&&v.error)return f("Sign in required — open Profile first");f(g?"Membership cancelled (demo) · My Music purchases kept":`Joined ${p.dataset.tier} (TEST MODE) · Vault unlocked`),yl("#/music"),setTimeout(()=>{var b;return(b=document.getElementById("vault"))==null?void 0:b.scrollIntoView({behavior:"smooth",block:"start"})},40)})}),e.querySelectorAll(".buy-track").forEach(p=>{p.addEventListener("click",m=>{m.preventDefault();const g=Ip(p.dataset.id);if(g!=null&&g.error)return f("Sign in required");f("Added to My Music (demo · no charge)"),yl("#/music")})}),e.querySelectorAll("[data-idb-src]").forEach(async p=>{const m=p.getAttribute("data-idb-src");if(!m)return;const g=await vn(m);g&&(p.tagName==="IMG"||p.tagName==="AUDIO"||p.tagName==="VIDEO")&&(p.src=g)})}const po="pikk_ai_artists_local_drafts_v1",Tu=Object.freeze(["Fully AI-generated music","AI-assisted music with human performance","Human-made music with AI artwork only"]),Vb="AI-generated or AI-assisted";function Hb(e,t=Date.now()){const s=String(e.artist||"").trim().slice(0,80),a=String(e.track||"").trim().slice(0,120),i=String(e.creation||""),n=String(e.description||"").trim().slice(0,600),o=Number(e.price);if(!s||!a||!Tu.includes(i)||!e.confirmed)throw Error("Artist, title, creation type and honest AI disclosure are required.");if(!Number.isFinite(o)||o<0||o>100)throw Error("Preview price must be between $0 and $100.");return{id:"ai-draft-"+t+"-"+Math.random().toString(36).slice(2,8),artist:s,track:a,creation:i,description:n,price:o,createdAt:t,status:"Private local draft · not published",disclosure:Vb}}function mo(e){try{const t=JSON.parse(e.getItem(po)||"[]");return Array.isArray(t)?t.filter(s=>s&&typeof s.id=="string").slice(0,40):[]}catch{return[]}}function zb(e,t){const s=[t,...mo(e)].slice(0,40);return e.setItem(po,JSON.stringify(s)),s}function Wb(e,t){const s=mo(e).filter(a=>a.id!==t);return e.setItem(po,JSON.stringify(s)),s}function Yb(){const e=mo(window.localStorage),t=e.length?e.map(s=>`<article class="card ai-artist-draft"><div class="row wrap"><strong>${l(s.track)}</strong><span class="chip">AI · ${l(s.creation)}</span></div><p class="muted">by ${l(s.artist)} · Preview price $${s.price.toFixed(2)}</p><p class="muted">${l(s.status)}</p><button type="button" class="btn ghost ai-artist-delete" data-id="${l(s.id)}">Delete draft</button></article>`).join(""):'<p class="muted">No AI music drafts saved on this device. This is not a public music catalog.</p>';return L("PIKK AI Artists",`
  <div class="ai-artist-studio">
   <header class="ai-artist-hero"><span class="ai-artist-kicker">PIKK MUSIC · DISTINCT AI CREATOR SPACE</span><h2>AI creativity. Clearly labeled.</h2><p>AI artists can build communities and, once commerce launches, offer songs for purchase. Human musicians remain clearly distinguished in the main music experience.</p><p class="ai-artist-caution"><strong>EARLY ACCESS / TEST MODE:</strong> No AI audio uploads, public profiles, followers, streams or song sales are enabled here yet. Drafts are stored only on this device. Setting a price does not activate checkout.</p></header>
   <div class="ai-artist-policies">
    <article class="card"><h3>AI Artists discovery</h3><p>A separate, opt-in category for fully AI-generated songs and virtual performers, with obvious AI labels on tracks and profiles.</p></article>
    <article class="card"><h3>Real artists stay distinct</h3><p>Human-made music remains clearly identified. AI-assisted works are labeled by their actual contribution; declaring AI artwork alone does not make the song AI-generated.</p></article>
    <article class="card"><h3>Fans and music purchases</h3><p>Planned: follow AI artists, comment, share, listen and buy clearly licensed tracks to keep permanently. No live payments are available in this preview.</p></article>
    <article class="card"><h3>Ownership and safety</h3><p>Creators must disclose AI use, confirm commercial rights and avoid impersonating real artists or cloning voices without permission. Review and appeals will be required before sales.</p></article>
   </div>
   <div class="ai-artist-columns">
    <section class="card ai-artist-panel"><h3>Prepare an AI artist listing</h3><p class="muted">Save a private demo draft. This does not upload music or make it searchable by other users.</p>
     <form id="aiArtistForm">
       <div class="field"><label for="aiArtistName">Artist / virtual artist name *</label><input id="aiArtistName" name="artist" maxlength="80" required /></div>
       <div class="field"><label for="aiTrackName">Song title *</label><input id="aiTrackName" name="track" maxlength="120" required /></div>
       <div class="field"><label for="aiCreationType">How was this made? *</label><select id="aiCreationType" name="creation">${Tu.map(s=>`<option value="${l(s)}">${l(s)}</option>`).join("")}</select></div>
       <div class="field"><label for="aiPreviewPrice">Planned purchase price in USD (preview only)</label><input id="aiPreviewPrice" name="price" type="number" min="0" max="100" step=".01" value="1.00" required /></div>
       <div class="field"><label for="aiDescription">Description (optional)</label><textarea id="aiDescription" name="description" maxlength="600"></textarea></div>
       <label class="ai-artist-certify"><input type="checkbox" id="aiArtistCertify" required /> I accurately disclosed the use of AI and confirm I hold or can obtain the necessary commercial rights, including voice and likeness permissions.</label>
       <button type="submit" class="btn primary">Save private AI music draft</button>
     </form>
    </section>
    <section class="card ai-artist-panel"><h3>My private drafts (${e.length})</h3><div class="ai-artist-drafts">${t}</div><p class="muted">A real AI Artist storefront, public discovery feed and licensed downloadable sales require backend, payments and rights verification.</p></section>
   </div>
  </div>`,{lead:"Dedicated AI music category · Disclosure first"})}function Jb(e){var t;(t=e.querySelector("#aiArtistForm"))==null||t.addEventListener("submit",s=>{s.preventDefault();const a=s.currentTarget;try{const i=Hb({artist:a.elements.artist.value,track:a.elements.track.value,creation:a.elements.creation.value,price:a.elements.price.value,description:a.elements.description.value,confirmed:e.querySelector("#aiArtistCertify").checked});zb(window.localStorage,i),f("Private AI artist draft saved · not published"),location.hash==="#/ai-artists"&&(location.hash="#/ai-artists?updated=1"),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(i){f(i.message)}}),e.querySelectorAll(".ai-artist-delete").forEach(s=>s.addEventListener("click",()=>{Wb(window.localStorage,s.dataset.id),window.dispatchEvent(new HashChangeEvent("hashchange"))}))}const wn="pikk_shield_intake_v1",Oi=30,ho=Object.freeze(["Original creator","Licensed with permission","Authorized representative"]);function Ms(e){const t=String(e||"").trim();if(!t)return"";try{const s=new URL(t);return["https:","http:"].includes(s.protocol)?s.href:""}catch{return""}}function Qb(e,t=Date.now()){const s=String(e.title||"").trim().slice(0,120),a=String(e.owner||"").trim().slice(0,100),i=String(e.rights||""),n=String(e.contact||"").trim().slice(0,180),o=String(e.notes||"").trim().slice(0,800),r=Ms(e.source);if(!s||!a||!n||!ho.includes(i)||!e.certified)throw new Error("Complete title, rights holder, contact, ownership basis and certification.");if(String(e.source||"").trim()&&!r)throw new Error("Use a valid http or https link.");return{id:"shield-"+t+"-"+Math.random().toString(36).slice(2,8),type:"rights-declaration",title:s,owner:a,rights:i,contact:n,notes:o,source:r,at:t,status:"Local draft — not submitted"}}function Bs(e){try{const t=JSON.parse(e.getItem(wn)||"[]");return Array.isArray(t)?t.filter(s=>s&&s.type==="rights-declaration").slice(0,Oi):[]}catch{return[]}}function Xb(e,t){const s=[t,...Bs(e)].slice(0,Oi);return e.setItem(wn,JSON.stringify(s)),s}function Zb(e,t){const s=Bs(e).filter(a=>a.id!==t);return e.setItem(wn,JSON.stringify(s)),s}function ey(e){const t=Bs(e).map(s=>({id:String(s.id||""),type:"rights-declaration",title:String(s.title||""),owner:String(s.owner||""),rights:String(s.rights||""),contact:String(s.contact||""),notes:String(s.notes||""),source:Ms(s.source),at:Number.isFinite(s.at)?s.at:null,status:"Local draft — not submitted"}));return JSON.stringify({format:"PIKK Shield local rights drafts",version:1,drafts:t},null,2)}function ty(e,t){if(typeof t!="string"||t.length>65536)throw new Error("Backup file must be under 64 KB.");let s;try{s=JSON.parse(t)}catch{throw new Error("Invalid JSON backup file.")}if(!s||s.format!=="PIKK Shield local rights drafts"||s.version!==1||!Array.isArray(s.drafts)||s.drafts.length>Oi)throw new Error("Not a supported PIKK Shield backup (maximum 30 drafts).");const a=s.drafts.map((c,d)=>{if(!c||typeof c!="object"||Array.isArray(c))throw new Error("Invalid draft in backup.");for(const u of["id","title","owner","rights","contact","notes","source"])if(typeof c[u]!="string")throw new Error("Invalid draft field: "+u);if(!/^shield-[a-zA-Z0-9-]{1,80}$/.test(c.id)||!c.title.trim()||c.title.length>120||!c.owner.trim()||c.owner.length>100||!ho.includes(c.rights)||!c.contact.trim()||c.contact.length>180||c.notes.length>800||c.source&&(!Ms(c.source)||Ms(c.source)!==c.source)||c.at!==null&&(!Number.isFinite(c.at)||c.at<0))throw new Error("Backup draft "+(d+1)+" contains invalid fields.");return{id:c.id,type:"rights-declaration",title:c.title.trim(),owner:c.owner.trim(),rights:c.rights,contact:c.contact.trim(),notes:c.notes,source:Ms(c.source),at:c.at??Date.now(),status:"Local draft — not submitted"}}),i=Bs(e),n=new Set(i.map(c=>c.id)),o=[];for(const c of a)n.has(c.id)||(n.add(c.id),o.push(c));const r=o.slice(0,Math.max(0,Oi-i.length));return r.length&&e.setItem(wn,JSON.stringify([...r,...i])),{added:r.length,duplicates:a.length-o.length,total:Bs(e).length}}const sy=()=>Bs(window.localStorage);function ay(){const e=sy(),t=e.length?e.map(s=>{const a=Ms(s.source);return`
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
        <p>Record a draft ownership declaration for music you have rights to. This prototype saves information only on this device.</p>
        <p class="shield-notice"><strong>TEST MODE:</strong> No upload scanning, automated fingerprinting, copyright registration, takedown, or staff review is active. These records are not sent to PIKK.</p>
      </header>
      <div class="shield-grid">
        <section class="card shield-panel">
          <h3>Rights declaration draft</h3>
          <p class="muted">Only certify work you own or are authorized to distribute. Do not enter confidential agreements or private documents.</p>
          <form id="shieldForm">
            <div class="field"><label for="shieldTitle">Song or album title *</label><input id="shieldTitle" name="title" maxlength="120" required /></div>
            <div class="field"><label for="shieldOwner">Rights holder / artist *</label><input id="shieldOwner" name="owner" maxlength="100" required /></div>
            <div class="field"><label for="shieldRights">Rights basis *</label><select id="shieldRights" name="rights" required>${ho.map(s=>`<option value="${l(s)}">${l(s)}</option>`).join("")}</select></div>
            <div class="field"><label for="shieldContact">Contact for future review *</label><input id="shieldContact" name="contact" maxlength="180" required placeholder="Artist email or business contact" /></div>
            <div class="field"><label for="shieldSource">Official public source link (optional)</label><input id="shieldSource" name="source" type="url" placeholder="https://..." /></div>
            <div class="field"><label for="shieldNotes">Rights details (optional)</label><textarea id="shieldNotes" name="notes" maxlength="800" placeholder="Describe your original work or license permission"></textarea></div>
            <label class="shield-certify"><input id="shieldCertify" type="checkbox" required /> I certify that I own or am authorized to use these rights, and understand that this is a local draft, not registration or a submitted claim.</label>
            <div class="row wrap shield-form-actions"><button type="submit" class="btn primary">Save rights draft on this device</button><button type="reset" class="btn ghost">Clear form</button></div>
          </form>
        </section>
        <section class="card shield-panel">
          <h3>Protection roadmap</h3>
          <div class="shield-roadmap">
            <div><strong>01 · Rights declarations</strong><span>Local drafts available now; secure submission and admin review not connected</span></div>
            <div><strong>02 · Audio fingerprinting</strong><span>Planned — no matching or altered-audio detection active</span></div>
            <div><strong>03 · Dispute and appeals</strong><span>Planned — no claim or takedown enforcement active</span></div>
            <div><strong>04 · External platform notices</strong><span>Planned — PIKK cannot automatically remove copies from YouTube, Apple or Spotify</span></div>
          </div>
          <div class="row wrap shield-drafts-header"><h3>My local drafts (${e.length})</h3><div class="row wrap shield-backup-actions">${e.length?'<button type="button" class="btn ghost" id="shieldExportDrafts">Download local backup (.json)</button>':""}<button type="button" class="btn ghost" id="shieldImportDrafts">Restore local backup (.json)</button><input id="shieldImportFile" type="file" accept=".json,application/json" hidden aria-label="Choose a PIKK Shield JSON backup" /></div></div>
          <p class="muted shield-backup-notice">Backups contain your contact and rights details. Store them privately. Restoring merges drafts on this device only; it does not register or submit copyright claims.</p>
          ${e.length?`<div class="field shield-search"><label for="shieldDraftSearch">Find a saved draft</label><input id="shieldDraftSearch" type="search" placeholder="Search song or artist" autocomplete="off" /><p class="muted shield-search-count" role="status" aria-live="polite" id="shieldSearchCount">Showing ${e.length} of ${e.length} drafts</p></div>`:""}
          <div class="shield-history">${t}</div>
          ${e.length?'<p class="muted" id="shieldSearchEmpty" hidden>No saved drafts match your search.</p>':""}
        </section>
      </div>
    </div>`,{lead:"Rights declaration preview · No official copyright protection is active yet"})}function iy(e){var i,n,o;(i=e.querySelector("#shieldForm"))==null||i.addEventListener("submit",r=>{r.preventDefault();const c=r.currentTarget;try{const d=Qb({title:c.elements.title.value,owner:c.elements.owner.value,rights:c.elements.rights.value,contact:c.elements.contact.value,source:c.elements.source.value,notes:c.elements.notes.value,certified:e.querySelector("#shieldCertify").checked});Xb(window.localStorage,d),f("Local rights draft saved — not submitted"),location.hash="#/shield?updated=1",window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(d){f(d.message)}});const t=e.querySelector("#shieldImportFile");(n=e.querySelector("#shieldImportDrafts"))==null||n.addEventListener("click",()=>t==null?void 0:t.click()),t==null||t.addEventListener("change",async()=>{var c;const r=(c=t.files)==null?void 0:c[0];if(r)try{if(r.size>65536)throw new Error("Backup file must be under 64 KB.");const d=await r.text();if(!window.confirm("Restore PIKK Shield drafts from this file? Valid drafts will be merged into this browser, without replacing existing drafts."))return;const u=ty(window.localStorage,d);f(`Restored ${u.added} local draft(s); ${u.duplicates} already saved`),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(d){f(d.message||"Unable to restore backup")}finally{t.value=""}}),(o=e.querySelector("#shieldExportDrafts"))==null||o.addEventListener("click",()=>{const r=ey(window.localStorage),c=URL.createObjectURL(new Blob([r],{type:"application/json"})),d=document.createElement("a");d.href=c,d.download="pikk-shield-local-drafts.json",document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(c),1e3),f("Local backup downloaded — store it privately")});const s=e.querySelector("#shieldDraftSearch"),a=[...e.querySelectorAll(".shield-entry")];s==null||s.addEventListener("input",()=>{const r=s.value.trim().toLocaleLowerCase();let c=0;a.forEach(p=>{const m=p.dataset.shieldSearch.includes(r);p.hidden=!m,m&&c++});const d=e.querySelector("#shieldSearchCount");d&&(d.textContent=`Showing ${c} of ${a.length} drafts`);const u=e.querySelector("#shieldSearchEmpty");u&&(u.hidden=c!==0)}),e.querySelectorAll(".shield-delete").forEach(r=>r.addEventListener("click",()=>{var d,u;const c=((u=(d=r.closest(".shield-entry"))==null?void 0:d.querySelector("strong"))==null?void 0:u.textContent)||"this rights draft";window.confirm(`Delete local rights draft "${c}"? This cannot be undone.`)&&(Zb(window.localStorage,r.dataset.id),f("Local draft deleted"),window.dispatchEvent(new HashChangeEvent("hashchange")))}))}const fo="pikk_support_local_tickets_v1",Cu=Object.freeze(["Account & login","Music & artist rights","Livestreams & gifts","Billing & purchases","Safety & reporting","Technical issue","Bug report","Other"]),Pu=40;function ny(e,t=Date.now()){const s=String(e.category||""),a=String(e.subject||"").trim().slice(0,120),i=String(e.message||"").trim().slice(0,1500),n=String(e.contact||"").trim().slice(0,180);if(!Cu.includes(s)||a.length<4||i.length<10||!n)throw Error("Select a topic and enter a subject, contact and detailed message.");return{id:"draft-"+t+"-"+Math.random().toString(36).slice(2,7),category:s,subject:a,message:i,contact:n,createdAt:t,status:"Saved on this device — support inbox coming soon · not submitted"}}function go(e){try{const t=JSON.parse(e.getItem(fo)||"[]");return Array.isArray(t)?t.filter(s=>s&&typeof s.id=="string").slice(0,Pu):[]}catch{return[]}}function ry(e,t){const s=go(e);if(s.some(n=>n.category===t.category&&n.subject===t.subject&&n.message===t.message&&n.contact===t.contact))return s;const i=[t,...s].slice(0,Pu);return e.setItem(fo,JSON.stringify(i)),i}function oy(e,t){const s=go(e).filter(a=>a.id!==t);return e.setItem(fo,JSON.stringify(s)),s}const qi=Object.freeze([{topic:"Music & artist rights",answer:"For copyright protection, review PIKK Shield. Fingerprinting, review and takedowns are not yet operating.",href:"#/shield"},{topic:"Livestreams & gifts",answer:"Check the Live section for available demo features. Real payouts and broadcasts require production integrations.",href:"#/live"},{topic:"Billing & purchases",answer:"Wallet and payments shown in this preview may be demonstration values. Do not assume money was charged or refunded.",href:"#/wallet"},{topic:"Payments & refunds",answer:"No real payments are processed yet, so there is nothing to refund. See the Payments hub for what is live and what is Coming soon.",href:"#/payments"},{topic:"Safety & abuse",answer:"Read the Community Guidelines and use in-app report controls where available. For emergencies contact local authorities.",href:"#/guidelines"},{topic:"Account & login",answer:"This early version does not provide verified human account recovery or password reset via Support.",href:"#/profile"}]);function ly(e){const t=String(e||"").trim().toLowerCase();return t?qi.filter(s=>(s.topic+" "+s.answer).toLowerCase().includes(t)):qi.slice()}const cy=Object.freeze([{id:"faq",title:"Help / FAQ search",href:"#/support?s=faq"},{id:"contact",title:"Contact support",href:"#/support?s=contact"},{id:"bug",title:"Report a problem / bug",href:"#/support?s=bug"},{id:"abuse",title:"Report abuse / safety",href:"#/guidelines"},{id:"payments",title:"Payments & refunds help",href:"#/payments"},{id:"account",title:"Account & login help",href:"#/support?s=account"},{id:"tickets",title:"My tickets",href:"#/support?s=tickets"}]),dy="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Iu(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||dy).replace(/\/$/,"")}function vo(){return!!Iu()}async function aa(e,{method:t="GET",body:s}={}){var o,r,c;const a=Iu();if(!a){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const i=await fetch(a+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await i.json()}catch{}if(!i.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${i.status})`);throw d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.status=i.status,d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d}return n}const uy=Object.freeze({"Account & login":"account","Music & artist rights":"other","Livestreams & gifts":"other","Billing & purchases":"payments","Safety & reporting":"safety","Technical issue":"technical","Bug report":"technical",Other:"other"});function py(e){return uy[e]||"other"}const vt={createTicket:({category:e,subject:t,message:s})=>aa("/support/tickets",{method:"POST",body:{category:py(e),subject:t,message:s}}),listTickets:()=>aa("/support/tickets"),staffList:()=>aa("/support/staff/tickets"),getTicket:e=>aa("/support/tickets/"+encodeURIComponent(e)),reply:(e,t)=>aa("/support/tickets/"+encodeURIComponent(e)+"/messages",{method:"POST",body:{message:t}})};function Mu(e){return e.map(t=>`<a class="support-guide" href="${l(t.href)}"><strong>${l(t.topic)}</strong><span>${l(t.answer)}</span><span class="support-guide-link">View related page →</span></a>`).join("")}function Lu(e,t=""){return String(t).trim()?`${e} matching help ${e===1?"guide":"guides"}`:`Showing all ${e} help guides`}function my(e=[]){return e.length?e.map(t=>`<article class="card support-ticket support-ticket-remote" data-id="${l(t.id)}"><strong>${l(t.subject)}</strong><span class="chip">${l(t.status)}</span><p class="muted">${l(t.category)} · ${new Date(t.created_at).toLocaleDateString()}</p><button class="btn ghost" type="button" data-open-ticket="${l(t.id)}">Open ticket</button></article>`).join(""):'<p class="muted">No submitted support tickets yet.</p>'}function El(e){const t=e==null?void 0:e.ticket,s=(e==null?void 0:e.messages)||[];if(!t)return"";const a=s.map(i=>`<article class="support-thread-message ${i.is_staff?"is-staff":"is-user"}"><strong>${i.is_staff?"PIKK Support":"@"+l(i.handle||"you")}</strong><p>${l(i.body)}</p><small class="muted">${new Date(i.created_at).toLocaleString()}</small></article>`).join("");return`<div class="card support-ticket-detail" data-ticket-detail="${l(t.id)}"><div class="row wrap"><h3 style="margin:0">${l(t.subject)}</h3><span class="chip">${l(t.status)}</span></div><div class="support-thread">${a||'<p class="muted">No messages yet.</p>'}</div>${t.status==="closed"?'<p class="muted">This ticket is closed.</p>':`<form id="pikkSupportReplyForm" data-ticket-id="${l(t.id)}"><div class="field"><label for="pikkSupportReply">Reply</label><textarea id="pikkSupportReply" name="message" minlength="1" maxlength="5000" required></textarea></div><button class="btn primary" type="submit">Send reply</button></form>`}</div>`}function hy(){const e=vo(),t=go(window.localStorage),s=Mu(qi),a=t.length?t.map(r=>`<article class="card support-ticket" data-id="${l(r.id)}"><strong>${l(r.subject)}</strong><span class="chip">${l(r.status)}</span><p class="muted">${l(r.category)} · ${new Date(r.createdAt).toLocaleDateString()}</p><button class="btn ghost support-delete" type="button" data-id="${l(r.id)}">Delete local draft</button></article>`).join(""):'<p class="muted">No support drafts saved on this device.</p>',i=e?'<p>Find relevant help or submit a support ticket to the PIKK support queue. Submitted tickets are tied to your signed-in account.</p><p class="support-warning"><strong>ACCOUNT SUPPORT:</strong> Sign in before submitting. Never include passwords, payment card numbers, government IDs or confidential documents.</p>':'<p>Find relevant help and prepare a support ticket. Human agents, AI chat, account actions and backend tickets are not yet connected.</p><p class="support-warning"><strong>TEST MODE:</strong> Tickets are saved only in this browser. No request is sent to staff. For urgent safety concerns or unauthorized charges, contact the relevant service or authorities directly.</p>',n=e?"":'<div class="field"><label for="pikkSupportContact">Contact *</label><input id="pikkSupportContact" name="contact" maxlength="180" required placeholder="Email or username" /></div>',o=e?'<section class="card support-pane" id="support-tickets"><h3>My tickets</h3><div class="support-history" id="pikkSupportRemoteHistory" aria-live="polite"><p class="muted">Loading submitted tickets…</p></div><div id="pikkSupportRemoteDetail"></div></section>':`<section class="card support-pane" id="support-tickets"><h3>Saved drafts (${t.length})</h3><div class="support-history">${a}</div></section>`;return L("PIKK Support",`
  <div class="support-studio">
   <header class="support-hero"><span class="support-eyebrow">PIKK HELP CENTER · EARLY ACCESS</span><h2>Answers, guidance & support</h2>${i}</header>
   <nav class="support-jump" aria-label="Support sections">${cy.map(r=>`<a class="chip" href="${l(r.href)}" data-support-jump="${l(r.id)}">${l(r.title)}</a>`).join("")}</nav>
   <section class="card support-pane" id="support-faq"><h3>Help / FAQ search</h3><div class="support-search-row"><input id="pikkSupportSearch" type="search" aria-label="Search PIKK help guides" placeholder="Search help (e.g. refund, login, live)" aria-label="Search help" aria-controls="pikkSupportResults" aria-describedby="pikkSupportSearchStatus" /><button class="btn ghost support-search-clear" id="pikkSupportClear" type="button" hidden>Clear search</button></div><p class="support-search-status muted" id="pikkSupportSearchStatus" role="status" aria-live="polite" aria-atomic="true">${Lu(qi.length)}</p><div class="support-guides" id="pikkSupportResults">${s}</div></section>
   <section class="card support-pane" id="support-account"><h3>Account &amp; login help</h3><p class="muted">Sign in or manage your profile from <a href="#/profile">Profile</a>. Password reset by Support is not live yet; never share your password with anyone.</p></section>
   <section class="card support-pane" id="support-links"><h3>Safety, payments &amp; bugs</h3><div class="support-guides"><a class="support-guide" href="#/guidelines"><strong>Report abuse / safety</strong><span>Community Guidelines and how reporting works.</span></a><a class="support-guide" href="#/payments"><strong>Payments &amp; refunds help</strong><span>Payments hub · real payments are Coming soon.</span></a><button type="button" class="support-guide" data-support-bug><strong>Report a problem / bug</strong><span>Prefills the ticket form with Bug report.</span></button></div></section>
   <div class="support-layout">
    <section class="card support-pane" hidden><h3>Find help</h3><div class="support-guides">${s}</div><p class="muted">These are general guides, not an automated resolution or personalized AI answer.</p></section>
    <section class="card support-pane" id="support-contact"><h3>Contact support</h3><p class="muted"><strong>${e?"Submitted to the PIKK support queue.":"Saved on this device — support inbox coming soon."}</strong></p><p class="muted">Do not include passwords, payment card numbers, government IDs or confidential documents.</p>
     <form id="pikkSupportForm">
      <div class="field"><label for="pikkSupportTopic">Issue category *</label><select id="pikkSupportTopic" name="category">${Cu.map(r=>`<option value="${l(r)}">${l(r)}</option>`).join("")}</select></div>
      <div class="field"><label for="pikkSupportSubject">Subject *</label><input id="pikkSupportSubject" name="subject" maxlength="120" minlength="4" required /></div>
      ${n}
      <div class="field"><label for="pikkSupportMessage">Describe the issue *</label><textarea id="pikkSupportMessage" name="message" minlength="10" maxlength="1500" required></textarea></div>
      <button class="btn primary" type="submit">${e?"Submit ticket to PIKK Support":"Save ticket draft locally"}</button>
     </form>
    </section>
   </div>
   ${o}
  </div>`,{lead:e?"Account-linked support tickets · PIKK support queue":"Local help preview · Ticket submission and AI agents are not yet live"})}function fy(e){var m,g;const t=vo(),s=e.querySelector("#pikkSupportResults"),a=e.querySelector("#pikkSupportSearch"),i=e.querySelector("#pikkSupportClear"),n=e.querySelector("#pikkSupportSearchStatus"),o=e.querySelector("#pikkSupportRemoteHistory"),r=e.querySelector("#pikkSupportRemoteDetail"),c=v=>{const b=ly(v);s.innerHTML=b.length?Mu(b):t?'<p class="muted">No matching help yet. <a href="#/support?s=contact">Submit a support ticket</a> below.</p>':'<p class="muted">No matching help yet. <a href="#/support?s=contact">Prepare a local support draft</a> below.</p>',n&&(n.textContent=Lu(b.length,v)),i&&(i.hidden=!String(v).trim())},d=async()=>{if(!(!t||!o))try{const v=await vt.listTickets();o.innerHTML=my(v.tickets||[])}catch(v){o.innerHTML=(v==null?void 0:v.status)===401?'<p class="muted">Sign in from <a href="#/profile">Profile</a> to view submitted tickets.</p>':`<p class="muted">Could not load tickets: ${l(v.message||"Unknown error")}</p>`}};a==null||a.addEventListener("input",()=>c(a.value)),a==null||a.addEventListener("keydown",v=>{v.key==="Escape"&&a.value&&(v.preventDefault(),a.value="",c(""))}),i==null||i.addEventListener("click",()=>{a&&(a.value="",c(""),a.focus())});const u=()=>{var b,y;const v=e.querySelector("#pikkSupportTopic");v&&(v.value="Bug report"),(b=e.querySelector("#support-contact"))==null||b.scrollIntoView({block:"start"}),(y=e.querySelector("#pikkSupportSubject"))==null||y.focus()};(m=e.querySelector("[data-support-bug]"))==null||m.addEventListener("click",u);const p=new URLSearchParams(location.hash.split("?")[1]||"").get("s");p==="bug"?setTimeout(u,80):p&&setTimeout(()=>{var v;return(v=e.querySelector("#support-"+p))==null?void 0:v.scrollIntoView({block:"start"})},80),(g=e.querySelector("#pikkSupportForm"))==null||g.addEventListener("submit",async v=>{var y;v.preventDefault();const b=v.currentTarget;if(t){try{await vt.createTicket({category:b.elements.category.value,subject:b.elements.subject.value,message:b.elements.message.value}),f("Ticket submitted to PIKK Support"),b.reset(),await d(),(y=e.querySelector("#support-tickets"))==null||y.scrollIntoView({block:"start"})}catch(k){f((k==null?void 0:k.status)===401?"Sign in to submit a support ticket":k.message||"Could not submit ticket")}return}try{const k=ny({category:b.elements.category.value,subject:b.elements.subject.value,contact:b.elements.contact.value,message:b.elements.message.value}),$=ry(window.localStorage,k).some(w=>w.id===k.id);f($?"Ticket draft saved locally · not sent":"An identical draft is already saved on this device · not sent"),location.hash==="#/support"&&(location.hash="#/support?updated=1"),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(k){f(k.message)}}),o==null||o.addEventListener("click",async v=>{const b=v.target.closest("[data-open-ticket]");if(!(!b||!r))try{const y=await vt.getTicket(b.dataset.openTicket);r.innerHTML=El(y),r.scrollIntoView({block:"start"})}catch(y){f(y.message||"Could not open ticket")}}),r==null||r.addEventListener("submit",async v=>{if(v.target.id!=="pikkSupportReplyForm")return;v.preventDefault();const b=v.target,y=b.elements.message.value;try{await vt.reply(b.dataset.ticketId,y);const k=await vt.getTicket(b.dataset.ticketId);r.innerHTML=El(k),await d(),f("Reply sent to PIKK Support")}catch(k){f(k.message||"Could not send reply")}}),e.querySelectorAll(".support-delete").forEach(v=>v.addEventListener("click",()=>{oy(window.localStorage,v.dataset.id),f("Local ticket draft deleted"),window.dispatchEvent(new HashChangeEvent("hashchange"))})),t&&d()}const gy="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Du(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||gy).replace(/\/$/,"")}const Ri=()=>!!Du();async function Pt(e,t="GET",s){var o,r;const a=Du();if(!a){const c=new Error("PIKK API is not configured");throw c.code="api_not_configured",c}const i=await fetch(a+e,{method:t,credentials:"include",headers:t==="GET"?void 0:{"Content-Type":"application/json"},body:t==="GET"?void 0:JSON.stringify(s||{})});let n=null;try{n=await i.json()}catch{}if(!i.ok){const c=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${i.status})`);throw c.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",c.status=i.status,c}return n}const Ni=Object.freeze({not_connected:{label:"Not available yet",text:"ID verification provider not connected yet. Dating and 18+ contests stay locked until it is."},not_started:{label:"Not started",text:"Verify you are 18+ with a government ID and a selfie through our verification partner. PIKK keeps only the result."},pending:{label:"Pending",text:"Your verification is in progress. This page updates once the provider sends a result."},needs_review:{label:"Under review",text:"Your verification needs a manual review by the provider."},verified:{label:"Verified 18+",text:"You are verified 18+."},declined:{label:"Declined",text:"Verification was not approved. Contact Support if you think this is a mistake."},expired:{label:"Expired",text:"Your verification session expired. Start again."},signin:{label:"Sign in required",text:"Sign in with a verified email to verify your age."}}),ha={status:()=>Pt("/verification/age"),start:()=>Pt("/verification/age/start","POST"),consentText:()=>Pt("/verification/age/consent"),consent:({version:e,sha256:t,fullName:s})=>Pt("/verification/age/consent","POST",{agree:!0,version:e,sha256:t,full_name:s}),contestEligibility:e=>Pt(`/contests/${encodeURIComponent(e)}/eligibility`),submitEntry:(e,t,s=!1)=>Pt(`/contests/${encodeURIComponent(e)}/${s?"live":"entries"}`,"POST",{title:t}),getGender:()=>Pt("/account/gender"),setGender:e=>Pt("/account/gender","POST",{gender:e})};function yi(e){return(e==null?void 0:e.code)==="api_not_configured"||(e==null?void 0:e.code)==="provider_not_connected"?"not_connected":(e==null?void 0:e.status)===401||(e==null?void 0:e.code)==="email_unverified"?"signin":"not_connected"}function _u(e){try{const t=new URL(e);return t.protocol==="https:"?t.href:null}catch{return null}}function Ou(e,t){return e===!0&&/\S+\s+\S+/.test(String(t||"").trim())&&String(t).trim().length>=3}const mr=Object.freeze(Object.defineProperty({__proto__:null,STATUS_COPY:Ni,isVerificationApiConfigured:Ri,safeHostedUrl:_u,statusFromError:yi,validConsentSignature:Ou,verificationApi:ha},Symbol.toStringTag,{value:"Module"}));function qu(e,t=""){const s=Ni[e]||Ni.not_connected,a=["not_started","declined","expired"].includes(e);return`<div class="card" id="verifyAgeCard" data-status="${l(e)}">
    <h3>Status: <span class="chip">${l(s.label)}</span></h3>
    <p>${l(s.text)}</p>${t}
    ${a?'<button type="button" class="btn primary" id="verifyAgeStart">Verify age / ID</button>':""}
    ${e==="signin"?'<a class="btn primary" href="#/profile">Sign in</a>':""}
    ${e==="verified"?'<a class="btn" href="#/dating">Go to Dating</a>':""}
  </div>`}function vy(){return L("Verify age / ID",`
    <div id="verifyAgeRoot">${qu(Ri()?"pending":"not_connected",Ri()?'<p class="muted">Checking…</p>':"")}</div>
    <div class="card muted"><h3>Privacy</h3><p>Verification is done by an outside provider. PIKK stores only whether you are 18+, the method, the date and the provider reference. PIKK never stores your ID images or date of birth.</p></div>`,{lead:"Required for Dating and 18+ contests."})}async function by(e){const t=e.querySelector("#verifyAgeRoot");if(!t||!Ri())return;const s=async n=>{let o;try{o=await ha.consentText()}catch(p){return a(yi(p))}t.innerHTML=`<div class="card" id="bioConsent">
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
      </div></div>`;const r=t.querySelector("#bioAgree"),c=t.querySelector("#bioName"),d=t.querySelector("#bioSign"),u=()=>{d.disabled=!Ou(r.checked,c.value)};r.addEventListener("change",u),c.addEventListener("input",u),d.addEventListener("click",async()=>{d.disabled=!0;try{await ha.consent({version:o.version,sha256:o.sha256,fullName:c.value.trim()}),f("Consent recorded"),a(n,!0)}catch(p){f((p==null?void 0:p.message)||"Could not record consent"),u()}})},a=(n,o=!1)=>{var r;t.innerHTML=qu(n),(r=t.querySelector("#verifyAgeStart"))==null||r.addEventListener("click",async c=>{if(c.target.disabled=!0,i&&!o)return s(n);try{const d=await ha.start(),u=_u(d==null?void 0:d.hosted_url);if(!u)throw Object.assign(new Error("bad url"),{code:"provider_error"});window.location.assign(u)}catch(d){if((d==null?void 0:d.code)==="biometric_consent_required")return s(n);f((d==null?void 0:d.code)==="provider_not_connected"?Ni.not_connected.text:"Could not start verification. Try again later."),a(yi(d)==="signin"?"signin":n)}})};let i=!0;try{const n=await ha.status();i=(n==null?void 0:n.consent_required)!==!1,a((n==null?void 0:n.status)||"not_connected")}catch(n){a(yi(n))}}const yy="2026-11-02.draft1",ky=`PIKK Biometric Information Notice and Written Consent (DRAFT — lawyer review required)

1. What is collected. To verify that you are 18 or older, our vendor Persona Identities, Inc. ("Persona") collects a photo of your government ID and a selfie/liveness video, and creates face geometry (a biometric identifier) from them to compare your face with your ID photo.
2. Purpose. This is used only to verify your age (18+) and identity for PIKK Dating and as a contestant in 18+ contests. It is not used for advertising, profiling or any other purpose.
3. Who processes it. Persona processes this data as PIKK's vendor. PIKK itself never receives or stores your ID images, selfie, face geometry or date of birth. PIKK stores only: whether you are verified 18+, the method, the date and Persona's reference number.
4. Retention and destruction. Persona keeps the data only under the retention policy PIKK configures and destroys it when the verification purpose is satisfied, and in all cases no later than the earlier of (a) when the purpose is satisfied or (b) 3 years after your last interaction with PIKK (Illinois), or within the time required by Texas and Washington law, whichever is sooner. See the PIKK Biometric Retention Policy at #/biometric-policy.
5. No sale. PIKK and Persona will not sell, lease, trade or otherwise profit from your biometric data.
6. Your choice. You may decline. If you decline, you can still use PIKK, view and vote in contests, but you cannot use Dating or enter 18+ contests as a contestant.

By checking the box and typing your full legal name, you give written consent (electronic signature) to the collection, storage and use of your biometric identifiers and information as described above.`,wy=yy;function Sy(){return L("Biometric Retention Policy",`<div class="card">
    <p class="chip">Draft · lawyer review required · v${wy}</p>
    <p class="muted" style="font-size:12px">Consent text SHA-256: <code id="consentHash">computing…</code></p>
    <h3>What is collected</h3><p>For 18+ age/identity verification only, our vendor Persona collects your government ID photo and a selfie/liveness capture and derives face geometry to match them.</p>
    <h3>What PIKK keeps</h3><p>PIKK stores no biometric identifiers or information: no ID images, selfies, face geometry or date of birth. PIKK keeps only the 18+ result, method, date, Persona's reference number and your signed consent record.</p>
    <h3>Retention and destruction</h3><p>Persona retains biometric data only under the retention policy PIKK configures and must destroy it when the initial purpose (age/identity verification) is satisfied, and in any case no later than 3 years after your last interaction with PIKK (Illinois 740 ILCS 14/15(a)), or sooner where Texas (Bus. &amp; Com. Code §503.001) or Washington (RCW 19.375) law requires.</p>
    <h3>No sale</h3><p>PIKK and Persona will not sell, lease, trade or otherwise profit from biometric data, and will not disclose it except as required by law.</p>
    <h3>Your choices</h3><p>Verification is optional. You may decline and still use PIKK, including watching and voting in contests. Questions or deletion requests: <a href="#/support">Support</a>.</p>
  </div>`,{lead:"Public policy for biometric data used in age verification."})}async function $y(e){var a;const t=e==null?void 0:e.querySelector("#consentHash");if(!t||!((a=globalThis.crypto)!=null&&a.subtle))return;const s=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(ky));t.textContent=[...new Uint8Array(s)].map(i=>i.toString(16).padStart(2,"0")).join("")}function Ey(e=[]){return e.length?e.map(t=>`<button type="button" class="card support-staff-ticket" data-staff-ticket="${l(t.id)}">
    <div class="row wrap"><strong>${l(t.subject)}</strong><span class="chip">${l(t.status)}</span></div>
    <p class="muted" style="margin:5px 0">@${l(t.handle||"user")} · ${l(t.email||"")} · ${l(t.category)}</p>
    <small class="muted">${new Date(t.created_at).toLocaleString()}</small>
  </button>`).join(""):'<p class="muted">No support tickets in the queue.</p>'}function xl(e){const t=e==null?void 0:e.ticket,s=(e==null?void 0:e.messages)||[];return t?`<section class="card"><div class="row wrap"><h3 style="margin:0">${l(t.subject)}</h3><span class="chip">${l(t.status)}</span></div>
   <div class="support-thread" style="margin:12px 0">${s.map(a=>`<article class="support-thread-message ${a.is_staff?"is-staff":"is-user"}"><strong>${a.is_staff?"PIKK Support":"@"+l(a.handle||"user")}</strong><p>${l(a.body)}</p><small class="muted">${new Date(a.created_at).toLocaleString()}</small></article>`).join("")}</div>
   <form id="supportStaffReply" data-ticket-id="${l(t.id)}"><div class="field"><label for="supportStaffMessage">Staff reply</label><textarea id="supportStaffMessage" name="message" maxlength="5000" required></textarea></div><button class="btn primary" type="submit">Send support reply</button></form>
 </section>`:""}function xy(){return vo()?L("Support Staff Queue",'<section class="card"><p class="kicker">PIKK SUPPORT · STAFF ONLY</p><h2>Submitted ticket queue</h2><p class="muted">Requires a real backend <code>support_agent</code> or <code>admin</code> role. Unauthorized accounts cannot read this queue.</p></section><div class="grid-2 support-staff-layout"><section class="card"><h3>Queue</h3><div id="supportStaffQueue"><p class="muted">Loading queue…</p></div></section><div id="supportStaffDetail"></div></div>',{lead:"Persistent account-linked support tickets"}):L("Support Staff Queue",'<div class="card"><h3>Backend support queue unavailable</h3><p class="muted">The production PIKK API endpoint is not configured in this build.</p></div>')}function Ay(e){const t=e.querySelector("#supportStaffQueue"),s=e.querySelector("#supportStaffDetail");if(!t)return;const a=async()=>{try{const i=await vt.staffList();t.innerHTML=Ey(i.tickets||[])}catch(i){t.innerHTML=(i==null?void 0:i.status)===403?'<p class="muted">Your account is signed in but does not have Support Staff permission.</p>':(i==null?void 0:i.status)===401?'<p class="muted">Sign in with a Support Staff account from <a href="#/profile">Profile</a>.</p>':`<p class="muted">Could not load staff queue: ${l((i==null?void 0:i.message)||"Unknown error")}</p>`}};t.addEventListener("click",async i=>{const n=i.target.closest("[data-staff-ticket]");if(!(!n||!s))try{const o=await vt.getTicket(n.dataset.staffTicket);s.innerHTML=xl(o),s.scrollIntoView({block:"start"})}catch(o){f((o==null?void 0:o.message)||"Could not open ticket")}}),s==null||s.addEventListener("submit",async i=>{if(i.target.id!=="supportStaffReply")return;i.preventDefault();const n=i.target,o=n.elements.message.value.trim();if(o)try{await vt.reply(n.dataset.ticketId,o);const r=await vt.getTicket(n.dataset.ticketId);s.innerHTML=xl(r),await a(),f("Support reply sent")}catch(r){f((r==null?void 0:r.message)||"Could not send support reply")}}),a()}const Ty="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Ru(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||Ty).replace(/\/$/,"")}function bo(){return!!Ru()}async function $s(e,{method:t="GET",body:s}={}){var o,r,c;const a=Ru();if(!a){const d=new Error("PIKK API is not configured");throw d.code="api_not_configured",d}const i=await fetch(a+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await i.json()}catch{}if(!i.ok){const d=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${i.status})`);throw d.status=i.status,d.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",d.details=((c=n==null?void 0:n.error)==null?void 0:c.details)||null,d}return n}const Ks={me:()=>$s("/auth/me"),publicProfile:e=>$s("/users/"+encodeURIComponent(String(e||"").replace(/^@/,""))),updateSignupRoles:e=>$s("/account/signup-roles",{method:"POST",body:{signup_roles:e}}),updateProfile:({displayName:e,bio:t,avatarUrl:s})=>$s("/account/profile",{method:"POST",body:{display_name:e,bio:t,avatar_url:s}}),listRoleReviews:(e="")=>$s("/admin/signup-roles"+(e?"?status="+encodeURIComponent(e):"")),reviewRole:({handle:e,role:t,status:s,reason:a})=>$s("/admin/signup-roles/review",{method:"POST",body:{handle:e,role:t,status:s,reason:a}})},Al=["","declared","pending_review","approved","rejected"];function Cy(e=[]){return e.length?e.map(t=>`<article class="card creator-review-row" data-review-row="${l(t.handle)}:${l(t.role)}">
    <div class="row wrap"><strong>@${l(t.handle)} · ${l(t.role)}</strong><span class="chip">${l(t.status)}</span></div>
    <p class="muted" style="margin:6px 0">${l(t.display_name||"")} · ${l(t.email||"")} · declared ${new Date(t.declared_at).toLocaleString()}</p>
    <div class="field"><label>Review reason</label><input class="creator-review-reason" maxlength="500" placeholder="Required reason for status change" /></div>
    <div class="row wrap">
      <button class="btn ghost creator-review-action" data-handle="${l(t.handle)}" data-role="${l(t.role)}" data-status="pending_review">Pending review</button>
      <button class="btn primary creator-review-action" data-handle="${l(t.handle)}" data-role="${l(t.role)}" data-status="approved">Approve</button>
      <button class="btn ghost creator-review-action" data-handle="${l(t.handle)}" data-role="${l(t.role)}" data-status="rejected">Reject</button>
    </div>
  </article>`).join(""):'<p class="muted">No role declarations match this filter.</p>'}function Py(e){var a;if(!bo())return L("Creator Role Review",'<div class="card"><h3>Backend review unavailable</h3><p class="muted">The production PIKK API endpoint is not configured in this build.</p></div>');const t=Al.includes(((a=e==null?void 0:e.query)==null?void 0:a.status)||"")&&e.query.status||"",s=Al.map(i=>`<a class="chip${t===i?" on":""}" href="#/creator-review${i?"?status="+i:""}">${i||"All"}</a>`).join("");return L("Creator Role Review",`
    <section class="card"><p class="kicker">PIKK ADMIN · CREATOR TOOLS</p><h2>Review declared account roles</h2>
      <p class="muted">Requires a real backend Admin role. Approval here changes the account role review status only; payout eligibility, identity/tax checks and other provider approvals remain separate.</p>
      <div class="row wrap">${s}</div>
    </section>
    <section id="creatorReviewQueue" data-filter="${l(t)}"><div class="card muted">Loading creator role declarations…</div></section>
  `,{lead:"Admin-only creator role review queue"})}function Iy(e){const t=e.querySelector("#creatorReviewQueue");if(!t)return;const s=t.dataset.filter||"",a=async()=>{try{const i=await Ks.listRoleReviews(s);t.innerHTML=Cy(i.roles||[])}catch(i){t.innerHTML=(i==null?void 0:i.status)===403?'<div class="card muted">Your signed-in account does not have Admin permission to review creator roles.</div>':(i==null?void 0:i.status)===401?'<div class="card muted">Sign in with an Admin account from <a href="#/profile">Profile</a>.</div>':`<div class="card muted">Could not load role reviews: ${l((i==null?void 0:i.message)||"Unknown error")}</div>`}};t.addEventListener("click",async i=>{var c,d;const n=i.target.closest(".creator-review-action");if(!n)return;const o=n.closest(".creator-review-row"),r=((d=(c=o==null?void 0:o.querySelector(".creator-review-reason"))==null?void 0:c.value)==null?void 0:d.trim())||"";if(r.length<3)return f("Enter a review reason");n.disabled=!0;try{await Ks.reviewRole({handle:n.dataset.handle,role:n.dataset.role,status:n.dataset.status,reason:r}),f("Role review saved"),await a()}catch(u){f((u==null?void 0:u.message)||"Could not save role review"),n.disabled=!1}}),a()}function My(){const t=`
    <div class="card merch-hero">
      <p class="kicker">Physical merch</p>
      <h2 style="margin:0 0 8px">Foreign X-Change</h2>
      <p class="muted">All orders, sizes, shipping, and payment happen on
        <a class="fx-link" href="https://foreignx-change.com" target="_blank" rel="noopener">foreignx-change.com</a>
        — not inside PIKK. Product links open the shop homepage until verified per-item URLs are provided.</p>
      <a class="btn primary" href="https://foreignx-change.com" target="_blank" rel="noopener">Visit Foreign X-Change</a>
      <p class="merch-note" style="margin-top:10px">Hats $30 · Tees $65 · Jackets $200 · prices exclude shipping</p>
    </div>
    <div class="merch-grid">${je.map(s=>`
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
  `;return L("Merch",t,{lead:"Foreign X-Change showcase · 10 products · external checkout only"})}function Ly(e){e.querySelectorAll(".shop-link").forEach(r=>{r.addEventListener("click",()=>{f("TEST MODE — opening Foreign X-Change")})});const t=e.querySelector("#merchLightbox"),s=t==null?void 0:t.querySelector("img"),a=t==null?void 0:t.querySelector(".merch-lightbox-close");let i=null;const n=r=>{var c,d;!t||!s||!a||(i=r,s.src=((c=r.querySelector("img"))==null?void 0:c.currentSrc)||r.dataset.zoom,s.alt=((d=r.querySelector("img"))==null?void 0:d.alt)||"Product preview",t.classList.add("show"),t.setAttribute("aria-hidden","false"),a.focus())},o=()=>{t!=null&&t.classList.contains("show")&&(t.classList.remove("show"),t.setAttribute("aria-hidden","true"),s==null||s.removeAttribute("src"),i!=null&&i.isConnected&&i.focus(),i=null)};e.querySelectorAll(".img-wrap").forEach(r=>{const c=()=>n(r);r.addEventListener("click",c),r.addEventListener("keydown",d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),c())})}),t==null||t.addEventListener("click",o),t==null||t.addEventListener("keydown",r=>{r.key==="Escape"?(r.preventDefault(),o()):r.key==="Tab"&&(r.preventDefault(),a==null||a.focus())})}const Dy=Object.freeze(["female","male","nonbinary","undisclosed"]),Nu=Object.freeze({female:"Female",male:"Male",nonbinary:"Non-binary",undisclosed:"Prefer not to say"}),Tl=()=>'<option value="">Choose…</option>'+Dy.map(e=>`<option value="${e}">${Nu[e]}</option>`).join("");function Bi(e,t=""){const s="#/profile/"+encodeURIComponent(String(e));return t==="public"?s+"?view=public":s}function ze(e){G(e||"#/profile")}function Cl(e){return e.avatar?`<img class="avatar" src="${l(e.avatar)}" alt="" style="object-fit:cover" />`:`<div class="avatar">${l((e.username||"?")[0].toUpperCase())}</div>`}function si(e,t){return t.length?`<div class="card"><h3>${l(e)}</h3>
    <ul class="list-plain">${t.map(s=>`<li><a href="${l(Bi(s.id))}"><span>${l(s.username)}</span></a>
           <a class="chip" href="${l(Bi(s.id))}">View</a></li>`).join("")}</ul></div>`:`<div class="card"><h3>${l(e)}</h3><p class="muted">None yet.</p></div>`}function _y(e){var g,v;const t=((g=e==null?void 0:e.parts)==null?void 0:g[1])||null,s=_(),a=ve()&&s.user&&s.user.authSource!=="backend"?null:s.user,{posts:i}=s,n=!!(t&&a&&t===a.id&&((v=e==null?void 0:e.query)==null?void 0:v.view)==="public"),o=!!t&&(!a||t!==a.id);if(o||n){const b=ps(t);if(!b&&ve()&&o)return L("Profile",`<section id="backendPublicProfile" data-handle="${l(t)}"><div class="card muted">Loading @${l(t)}…</div></section>`,{lead:"Persistent PIKK account profile"});if(!b)return L("Profile",`<div class="card muted">User not found.</div>
         <a class="btn" href="#/profile">Back</a>`);const y=i.filter(P=>P.userId===b.id),k=a&&!n&&(a.following||[]).includes(b.id),S=_o(b.id),$=Jn(b.id),w=`
      <section class="pikk-profile-cover" aria-label="Public PIKK profile">
        <div class="pikk-profile-cover-inner">
          <span class="pikk-profile-cover-kicker">${ve()?"PIKK · LOCAL DEMO PROFILE":"PIKK · CREATOR PROFILE"}</span>
          ${Cl(b)}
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
          <a class="btn ghost" href="#/posts">Posts feed</a>
          ${n?"":'<a class="btn ghost" href="#/profile">My profile</a>'}
        </div>
      </section>
      <div class="card">
        <h3>Posts</h3>
        ${y.length?y.map(P=>`<div style="padding:8px 0;border-bottom:1px solid var(--line)">
                      <div class="muted" style="font-size:11px">${new Date(P.at).toLocaleString()}</div>
                      ${l(P.text)}
                      ${P.image?`<img src="${l(P.image)}" alt="" style="margin-top:8px;border-radius:12px;max-height:200px;object-fit:cover;width:100%" />`:""}
                    </div>`).join(""):'<p class="muted">No posts yet.</p>'}
      </div>
      ${si("Followers",S)}
      ${si("Following",$)}
    `;return L(b.username,w)}if(!a)return L("Profile",`
      <section class="pikk-profile-guest-hero" aria-label="Join PIKK">
        <p class="kicker">PIKK · YOUR PROFILE</p>
        <h2>Your space. Your people. <span>One PIKK.</span></h2>
        <p>Create your PIKK account or sign in to follow creators, post, message and use account tools.</p>
        <span class="chip">${ve()?"Backend account service connected":"Account service configuration pending"}</span>
      </section>
      <div class="card">
        <p class="kicker">PIKK account</p>
        <h3>Create account</h3>
        <div class="field"><label>Display name</label><input id="signupDisplay" autocomplete="name" maxlength="60" /></div>
        <div class="field"><label>Username</label><input id="signupHandle" autocomplete="username" maxlength="30" placeholder="3–30 letters, numbers or _" /></div>
        <div class="field"><label>Email</label><input id="signupEmail" type="email" autocomplete="email" /></div>
        <div class="field"><label>Password</label><input id="signupPassword" type="password" autocomplete="new-password" minlength="10" placeholder="10+ chars · a letter + a number" /></div>
        <div class="field"><label for="signupGender">Gender</label><select id="signupGender" required>${Tl()}</select><small class="muted">Chosen once at signup and cannot be changed later.</small></div>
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
      </div>`,{lead:"Free PIKK fan profile · follow · posts · role apps · TEST MODE."});const r=i.filter(b=>b.userId===a.id),c=_o(a.id),d=Jn(a.id),u=a.memberships||{};let p=`
    <section class="pikk-profile-cover" aria-label="Your PIKK profile">
      <div class="pikk-profile-cover-inner">
        <span class="pikk-profile-cover-kicker">PIKK · MY PROFILE</span>
        ${Cl(a)}
        <div>
          <h2 style="margin:0">${l(a.username)}</h2>
          <p class="muted" style="margin:4px 0 0">${l(a.bio)}</p>
          <span class="chip">${a.authSource==="backend"?a.emailVerified?"Backend account · email verified":"Backend account · verification pending":"Legacy demo account"}</span>
          ${ve()?(()=>{const b=eu(pn());return`<span class="chip" data-server-membership="chip"${b?"":" hidden"}>${l(b||"")}</span>`})():u.skeetPlus||u.backstage||u.innerCircle?`<span class="chip">${u.innerCircle?"Inner Circle":u.backstage?"Backstage":"PIKK+"}</span>`:""}
        </div>
      </div>
      <div class="stats pikk-profile-stats">
        <div><strong>${r.length}</strong><span>Posts</span></div>
        <div><strong>${(a.followers||[]).length}</strong><span>Followers</span></div>
        <div><strong>${(a.following||[]).length}</strong><span>Following</span></div>
      </div>
      <div class="row wrap pikk-profile-shortcuts">
        <a class="btn" href="#/posts">New post</a>
        <a class="btn" href="${l(Bi(a.id,"public"))}">Public view</a>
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

    ${si("Followers",c)}
    ${si("Following",d)}

    <div class="card">
      <h3>Roles &amp; membership</h3>
      <p class="muted" style="margin:0 0 8px">Clipper campaigns, Live creator tools, brand ads, or PIKK+ / Backstage / Inner Circle for Vault access.</p>
      <a class="btn block" href="#/clippers">Apply as Clipper <span class="badge-cs badge-cs-inline">Coming Soon</span></a>
      <a class="btn block" href="#/signup" style="margin-top:8px">Other creator roles</a>
      <a class="btn block" href="#/music" style="margin-top:8px">Music &amp; Vault membership</a>
    </div>

    ${Ba()?`<div class="card">
      <h3>Demo Admin · DEV ONLY</h3>
      <p class="muted" style="font-size:12px">Sets <code>user.role='admin'</code> in localStorage <code>dbs_v1</code>. Dev builds without a backend only; real admin is staff-only.</p>
      <div class="row wrap" style="margin-top:8px">
        <span class="chip">${ee()?"role=admin":"role=fan"}</span>
        <button class="btn ${ee()?"ghost":"primary"}" id="toggleAdmin">${ee()?"Revoke admin":"Enable Demo Admin"}</button>
        <a class="btn" href="#/admin">Open Admin</a>
      </div>
    </div>`:""}
  `;const m=`<div class="card" id="accountGenderCard">
      <h3>Account gender</h3>
      <p id="accountGenderValue"><span class="chip">Loading…</span></p>
      <p class="muted" style="font-size:12px">Chosen at signup and saved on the PIKK server. It cannot be changed. If it was entered by mistake, contact <a href="#/support">Support</a>.</p>
      <div id="accountGenderLegacy" hidden>
        <p class="muted" style="font-size:12px">Your account was created before gender was asked at signup. You can set it once; it locks immediately.</p>
        <div class="row wrap" style="gap:8px"><select id="accountGender" aria-label="Account gender">${Tl()}</select><button type="button" class="btn" id="saveAccountGender">Set once</button></div>
      </div></div>`;return p+=m,L("Profile",p)}function Oy(e){var s,a,i,n,o,r,c,d;const t=e.querySelector("#backendPublicProfile");if(t&&ve()){const u=t.dataset.handle||"";Ks.publicProfile(u).then(p=>{var b,y,k;const m=p==null?void 0:p.user;if(!(m!=null&&m.handle))throw new Error("User not found");const g=m.avatar_url?`<img class="avatar" src="${l(m.avatar_url)}" alt="" style="object-fit:cover" />`:`<div class="avatar">${l((m.display_name||m.handle||"?")[0].toUpperCase())}</div>`,v=((b=_().user)==null?void 0:b.authSource)==="backend"&&((y=_().user)==null?void 0:y.handle)&&_().user.handle.toLowerCase()!==String(m.handle).toLowerCase();t.innerHTML=`
        <section class="pikk-profile-cover" aria-label="Public PIKK profile">
          <div class="pikk-profile-cover-inner">
            <span class="pikk-profile-cover-kicker">PIKK · PUBLIC PROFILE</span>
            ${g}
            <div>
              <h2 style="margin:0">${l(m.display_name||m.handle)}</h2>
              <p class="muted" style="margin:4px 0 0">@${l(m.handle)}</p>
              <p class="muted" style="margin:6px 0 0">${l(m.bio||"")}</p>
            </div>
          </div>
          <div class="row wrap pikk-profile-shortcuts">
            ${v?`<button type="button" class="btn primary" id="backendPubFollow" data-handle="${l(m.handle)}">Follow</button>`:""}
            <a class="btn" href="#/posts">Posts feed</a>
            <a class="btn ghost" href="#/messages?view=new&handle=${encodeURIComponent(m.handle)}">Message</a>
            <a class="btn ghost" href="#/profile">My profile</a>
          </div>
        </section>`,(k=e.querySelector("#backendPubFollow"))==null||k.addEventListener("click",async S=>{const $=S.currentTarget;try{const{postsApi:w}=await fi(async()=>{const{postsApi:P}=await Promise.resolve().then(()=>Xv);return{postsApi:P}},void 0);await w.follow($.dataset.handle),f("Following @"+$.dataset.handle),$.textContent="Following",$.disabled=!0}catch(w){f((w==null?void 0:w.code)==="email_unverified"?"Verify your email before following":(w==null?void 0:w.message)||"Could not follow")}})}).catch(p=>{t.innerHTML=`<div class="card muted">${l((p==null?void 0:p.status)===404?"User not found":(p==null?void 0:p.message)||"Could not load profile")}<br/><a class="btn" href="#/profile">Back</a></div>`})}if(fi(()=>Promise.resolve().then(()=>mr),void 0).then(async u=>{const p=e.querySelector("#accountGenderValue");if(p){if(!u.isVerificationApiConfigured()){p.innerHTML='<span class="chip">Account server not connected</span>';return}try{const m=await u.verificationApi.getGender();m!=null&&m.gender?p.innerHTML=`<span class="chip">${l(Nu[m.gender]||m.gender)} · locked</span>`:(p.innerHTML='<span class="chip">Not set</span>',e.querySelector("#accountGenderLegacy").hidden=!1)}catch{p.innerHTML='<span class="chip">Sign in to see</span>'}}}),(s=e.querySelector("#saveAccountGender"))==null||s.addEventListener("click",async()=>{var p;const u=(p=e.querySelector("#accountGender"))==null?void 0:p.value;if(u&&confirm("Gender can only be set once and cannot be changed. Continue?"))try{await(await fi(()=>Promise.resolve().then(()=>mr),void 0)).verificationApi.setGender(u),f("Saved · locked"),ze("#/profile")}catch(m){f((m==null?void 0:m.code)==="gender_locked"?"Gender is locked. Contact Support if it was entered by mistake.":(m==null?void 0:m.code)==="api_not_configured"?"Account server not connected yet":(m==null?void 0:m.message)||"Could not save")}}),ve()){const u=_().user;if(u&&u.authSource!=="backend"&&ns(),!u||u.authSource==="backend"){const p=Ft();Ye.me().then(m=>{pe(p)&&m!=null&&m.user&&(xs(m.user),hi(m.user),Pi(),(!u||u.id!==m.user.id||!u.emailVerified==!m.user.email_verified)&&ze("#/profile"))}).catch(m=>{if(pe(p)){if(os(),(m==null?void 0:m.status)===401&&(u==null?void 0:u.authSource)==="backend"){ns(),ze("#/profile");return}(m==null?void 0:m.status)!==401&&console.warn("PIKK auth session check failed",m)}})}}(a=e.querySelector("#signupAccountBtn"))==null||a.addEventListener("click",async()=>{var m,g,v,b,y,k,S,$,w;const u=((m=e.querySelector("#signupGender"))==null?void 0:m.value)||"";if(!u){f("Choose your gender. It cannot be changed later.");return}const p=mi();try{const P=await Ye.signup({gender:u,displayName:(v=(g=e.querySelector("#signupDisplay"))==null?void 0:g.value)==null?void 0:v.trim(),handle:(y=(b=e.querySelector("#signupHandle"))==null?void 0:b.value)==null?void 0:y.trim(),email:(S=(k=e.querySelector("#signupEmail"))==null?void 0:k.value)==null?void 0:S.trim(),password:(($=e.querySelector("#signupPassword"))==null?void 0:$.value)||""});if(!pe(p))return;mi(),xs(P.user),hi(P.user),f((w=P.user)!=null&&w.email_verified?"Account created":"Account created · email verification pending"),ze("#/profile")}catch(P){f((P==null?void 0:P.message)||"Could not create account")}}),(i=e.querySelector("#loginAccountBtn"))==null||i.addEventListener("click",async()=>{var u,p,m;try{await Ye.login({email:(p=(u=e.querySelector("#loginEmail"))==null?void 0:u.value)==null?void 0:p.trim(),password:((m=e.querySelector("#loginPassword"))==null?void 0:m.value)||""});const g=mi(),v=await Ye.me();if(!pe(g))return;xs(v.user),hi(v.user),Pi(),f("Signed in"),ze("#/profile")}catch(g){f((g==null?void 0:g.message)||"Could not sign in")}}),(n=e.querySelector("#resendVerifyBtn"))==null||n.addEventListener("click",async()=>{var u;try{const p=await Ye.resendVerification(),m=(u=p==null?void 0:p.verification)==null?void 0:u.delivery;f(m==="email_sent"?"Verification email sent":m==="already_verified"?"Email is already verified":m==="email_provider_not_configured"?"Verification email service is not configured yet":m==="email_send_failed"?"Verification email could not be sent":"Verification request created")}catch(p){f((p==null?void 0:p.message)||"Could not resend verification email")}}),(o=e.querySelector("#signoutBtn"))==null||o.addEventListener("click",async()=>{if(!ve()){os(),ns(),f("Signed out"),ze("#/profile");return}const{message:u}=await wd();f(u),ze("#/profile")}),(r=e.querySelector("#saveProfile"))==null||r.addEventListener("click",async()=>{var v,b;const u=_().user,p=((v=e.querySelector("#editBio"))==null?void 0:v.value)||"",m=((b=e.querySelector("#editAvatar"))==null?void 0:b.value)||"";if((u==null?void 0:u.authSource)==="backend"&&ve()){try{const y=await Ks.updateProfile({displayName:u.username||u.handle,bio:p,avatarUrl:m});xs(y.user),f("Profile saved to PIKK"),ze("#/profile")}catch(y){f((y==null?void 0:y.message)||"Could not save profile")}return}if(Pp({bio:p,avatar:m}).error)return f("Sign in required");f("Profile saved locally"),ze("#/profile")}),(c=e.querySelector("#pubFollow"))==null||c.addEventListener("click",u=>{const p=u.currentTarget,m=p.dataset.uid,g=p.dataset.on==="1";if((g?Wi(m):zi(m)).error)return f("Sign in to follow");f(g?"Unfollowed":"Following"),ze(Bi(m))}),(d=e.querySelector("#toggleAdmin"))==null||d.addEventListener("click",()=>{const u=!ee();if(Yi(u).error)return f("Sign in required");f(u?"Demo Admin enabled":"Admin revoked"),ze("#/profile")})}const qy="https://pikk-api.pikk-0fa.workers.dev".trim().replace(/\/$/,"");function Bu(){return((typeof window<"u"&&typeof window.__PIKK_API_BASE__=="string"?window.__PIKK_API_BASE__.trim():"")||qy).replace(/\/$/,"")}function Ry(){return!!Bu()}const Ny=Object.freeze(["user","post","message","live","room","listing","dating_profile","roast"]),Sn=Object.freeze(["csam","ncii","self_harm","threat","underage","harassment","hate","sexual","violence","impersonation","fraud","copyright","spam","other"]),By="Saved on this device only (demo). Not sent to PIKK moderators.",Ky="Hidden on this device only (demo). This does not block them across PIKK.";async function jn(e,{method:t="GET",body:s}={}){var o,r;const a=Bu();if(!a){const c=new Error("PIKK API is not configured");throw c.code="api_not_configured",c}const i=await fetch(a+e,{method:t,credentials:"include",headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let n=null;try{n=await i.json()}catch{}if(!i.ok){const c=new Error(((o=n==null?void 0:n.error)==null?void 0:o.message)||`Request failed (${i.status})`);throw c.code=((r=n==null?void 0:n.error)==null?void 0:r.code)||"request_failed",c.status=i.status,c}return n}function jy({targetType:e,targetId:t,category:s,details:a}={}){return Ny.includes(e)?!t||String(t).length>64?"invalid_target_id":Sn.includes(s)?a!=null&&String(a).length>2e3?"details_too_long":null:"invalid_category":"invalid_target_type"}const hr={report:({targetType:e,targetId:t,category:s,details:a})=>{const i=jy({targetType:e,targetId:t,category:s,details:a});if(i)return Promise.reject(Object.assign(new Error(i),{code:"validation_failed"}));const n={target_type:e,target_id:String(t),category:s};return a&&(n.details=String(a)),jn("/reports",{method:"POST",body:n})},block:e=>jn("/blocks",{method:"POST",body:{handle:String(e||"").replace(/^@/,"")}}),listReports:()=>jn("/reports")};function Pl(e){switch(e==null?void 0:e.code){case"duplicate_report":return"You already have an open report on this.";case"rate_limited":return"Too many reports right now. Try again later.";case"email_unverified":return"Verify your email before reporting or blocking.";case"unauthenticated":return"Sign in to report or block.";default:return(e==null?void 0:e.message)||"Something went wrong."}}const Fy=/^[A-Za-z0-9_]{3,30}$/;function $n(e){const t=String(e||"").trim().replace(/^@/,"");return Fy.test(t)?t:""}function Uy(e){var t;return!!$n(e)&&Ry()&&((t=_().user)==null?void 0:t.authSource)==="backend"}const Gy={csam:"Child sexual abuse material",ncii:"Non-consensual intimate imagery",self_harm:"Self-harm",threat:"Threat",underage:"Underage user",harassment:"Harassment",hate:"Hate",sexual:"Sexual content",violence:"Violence",impersonation:"Impersonation",fraud:"Fraud / scam",copyright:"Copyright",spam:"Spam",other:"Other"},Il="Choose a report category first.";function yo(e="data-report-category"){return`<select ${e} class="pikk-safety-tap" aria-label="Report category" required><option value="" selected>Report reason…</option>${Sn.map(t=>`<option value="${t}">${Gy[t]||t}</option>`).join("")}</select>`}function Vy(e){return Sn.includes(e)}function wa(e,t,{notify:s=f,details:a="Reported from Messages",category:i=""}={}){const n=$n(t);if(e==="report"&&!Vy(i))return s(Il),Promise.resolve(Il);if(!Uy(n)){const r=e==="block"?"Blocked · "+Ky:"Reported · stub (Guidelines §13) · "+By;return s(r),Promise.resolve(r)}return(e==="block"?hr.block(n).then(()=>"Blocked across PIKK",r=>"Hidden here only — server block failed: "+Pl(r)):hr.report({targetType:"user",targetId:n,category:i,details:a}).then(()=>"Report sent to PIKK moderators",r=>"Report not sent: "+Pl(r))).then(r=>(s(r),r))}function Hy(e,{selfHandle:t=""}={}){const s=$n(e==null?void 0:e.handle);if(!s)return'<div class="card muted">User not found.</div>';const a=t&&t.toLowerCase()===s.toLowerCase();return`<section class="card pikk-server-user" data-server-user="${l(s)}">
    <h2 style="margin:0">${l(e.display_name||s)}</h2>
    <p class="muted" style="margin:4px 0">@${l(s)} <span class="chip">PIKK account</span></p>
    ${e.bio?`<p>${l(e.bio)}</p>`:""}
    ${a?"":`<div class="row wrap" style="gap:6px;margin-top:8px">
      <button type="button" class="btn primary" data-user-message="${l(s)}">Message</button>
      <button type="button" class="btn ghost pikk-safety-tap" data-user-flag="block" data-peer-handle="${l(s)}">Block</button>
      ${yo("data-report-category")}
      <button type="button" class="btn ghost danger pikk-safety-tap" data-user-flag="report" data-peer-handle="${l(s)}">Report</button>
    </div>`}
  </section>`}function zy(e){var s;const t=$n((s=e==null?void 0:e.query)==null?void 0:s.h);return bn()?_().user?t?L("Profile",`<div id="serverUserHost" data-handle="${l(t)}"><div class="card muted">Loading @${l(t)}…</div></div>`):L("Profile",'<div class="card muted">User not found.</div>'):L("Profile",'<div class="card"><a class="btn primary" href="#/profile">Sign in to view PIKK profiles</a></div>'):L("Profile",'<div class="card muted">PIKK user profiles need the PIKK server, which is not connected in this build.</div>')}function Wy(e){e.querySelectorAll("[data-user-flag]").forEach(t=>t.addEventListener("click",()=>{var s;return wa(t.dataset.userFlag==="block"?"block":"report",t.dataset.peerHandle,{details:"Reported from profile",category:((s=e.querySelector("[data-report-category]"))==null?void 0:s.value)||""})})),e.querySelectorAll("[data-user-message]").forEach(t=>t.addEventListener("click",async()=>{try{const s=await _t.start(t.dataset.userMessage);G("#/messages?t="+encodeURIComponent(s.conversation.id))}catch(s){f((s==null?void 0:s.code)==="email_unverified"?"Verify your email before starting messages":(s==null?void 0:s.message)||"Could not start conversation")}}))}async function Yy(e){var s;const t=e.querySelector("#serverUserHost");if(t)try{const a=await Be.user(t.dataset.handle);t.innerHTML=Hy(a.user,{selfHandle:((s=_().user)==null?void 0:s.handle)||""}),Wy(t)}catch(a){t.innerHTML=(a==null?void 0:a.status)===404?'<div class="card muted">User not found.</div>':`<div class="card muted">Could not load profile: ${l((a==null?void 0:a.message)||"Unknown error")}</div>`}}function Jy(e){var s;const t=((s=e==null?void 0:e.query)==null?void 0:s.token)||"";return t?ve()?L("Verify email",`<div class="card" id="verifyEmailCard" data-token="${l(t)}"><h3>Verify your PIKK email</h3><p class="muted" id="verifyEmailStatus">Checking your verification link…</p><a class="btn" href="#/profile">Back to Profile</a></div>`):L("Verify email",'<div class="card"><h3>Account service not connected</h3><p class="muted">PIKK cannot verify this link until the production API endpoint is configured.</p><a class="btn" href="#/profile">Back to Profile</a></div>'):L("Verify email",'<div class="card"><h3>Verification link missing</h3><p class="muted">This verification link does not contain a token. Request a new verification email once email delivery is enabled.</p><a class="btn" href="#/profile">Back to Profile</a></div>')}function Qy(e){const t=e.querySelector("#verifyEmailCard");if(!t)return;const s=e.querySelector("#verifyEmailStatus"),a=t.dataset.token||"";Ye.verifyEmail(a).then(async()=>{try{const i=Ft(),n=await Ye.me();n!=null&&n.user&&pe(i)&&xs(n.user)}catch{}s&&(s.textContent="Email verified. Your PIKK account is ready.")}).catch(i=>{s&&(s.textContent=(i==null?void 0:i.message)||"This verification link is invalid or expired.")})}function Xy(){return ve()?L("Reset password",`<div class="card">
      <p class="kicker">PIKK account</p>
      <h3>Forgot password</h3>
      <p class="muted">Enter your account email. If it matches a PIKK account, we send reset instructions. The response is the same either way.</p>
      <div class="field"><label for="forgotEmail">Email</label><input id="forgotEmail" type="email" autocomplete="email" /></div>
      <button class="btn primary block" id="forgotSubmit" type="button">Send reset link</button>
      <p class="muted" id="forgotStatus" style="margin:10px 0 0" hidden></p>
      <a class="btn ghost" href="#/profile" style="margin-top:12px">Back to Sign in</a>
    </div>`,{lead:"Secure password recovery"}):L("Reset password",'<div class="card"><h3>Account service not connected</h3><p class="muted">Password reset needs the PIKK API.</p><a class="btn" href="#/profile">Back to Profile</a></div>')}function Zy(e){var t;(t=e.querySelector("#forgotSubmit"))==null||t.addEventListener("click",async()=>{var i,n;const s=((n=(i=e.querySelector("#forgotEmail"))==null?void 0:i.value)==null?void 0:n.trim())||"",a=e.querySelector("#forgotStatus");try{const o=await Ye.forgotPassword(s);a&&(a.hidden=!1,a.textContent=(o==null?void 0:o.message)||"If an account exists for that email, password reset instructions were sent."),f("Request received")}catch(o){f((o==null?void 0:o.message)||"Could not start password reset")}})}function ek(){try{if(!String(location.hash||"").includes("token="))return;history.replaceState(null,"",`${location.pathname}${location.search}#/reset-password`)}catch{}}function tk(e){var s;const t=((s=e==null?void 0:e.query)==null?void 0:s.token)||"";return t?ve()?L("Reset password",`<div class="card" id="resetPasswordCard" data-token="${l(t)}">
      <p class="kicker">PIKK account</p>
      <h3>Choose a new password</h3>
      <div class="field"><label for="resetPasswordInput">New password</label><input id="resetPasswordInput" type="password" autocomplete="new-password" minlength="10" placeholder="10+ chars · a letter + a number" /></div>
      <button class="btn primary block" id="resetSubmit" type="button">Update password</button>
      <p class="muted" id="resetStatus" style="margin:10px 0 0" hidden></p>
    </div>`,{lead:"Secure password recovery"}):L("Reset password",'<div class="card"><h3>Account service not connected</h3><p class="muted">PIKK cannot reset this password until the API endpoint is configured.</p><a class="btn" href="#/profile">Back to Profile</a></div>'):L("Reset password",'<div class="card"><h3>Reset link missing</h3><p class="muted">This reset link does not contain a token. Request a new one from Profile.</p><a class="btn" href="#/forgot-password">Forgot password</a></div>')}function sk(e){var a;const t=e.querySelector("#resetPasswordCard");if(!t)return;const s=t.dataset.token||"";t.removeAttribute("data-token"),ek(),(a=e.querySelector("#resetSubmit"))==null||a.addEventListener("click",async()=>{var o;const i=((o=e.querySelector("#resetPasswordInput"))==null?void 0:o.value)||"",n=e.querySelector("#resetStatus");try{const r=await Ye.resetPassword({token:s,password:i});os(),ns(),n&&(n.hidden=!1,n.textContent=(r==null?void 0:r.message)||"Password updated. Sign in with your new password."),f("Password updated"),setTimeout(()=>G("#/profile"),800)}catch(r){f((r==null?void 0:r.message)||"Could not reset password"),n&&(n.hidden=!1,n.textContent=(r==null?void 0:r.message)||"This reset link is invalid or expired.")}})}function Ml(){G("#/clippers")}const ak={pending:"Pending",approved:"Approved",rejected:"Rejected",waitlisted:"Waitlisted"};function ik(){const{clipperApps:e,user:t}=_(),s=e.length,a=e.filter(o=>o.status==="approved").length,i=e.filter(o=>o.status==="pending").length,n=`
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
                <span class="chip">${l(ak[o.status]||o.status)}</span>
                <span class="muted spacer" style="text-align:right">${V(o.at)}</span>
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
  `;return L("Clippers",n,{lead:"Apply → admin approve → paid campaigns & tracked links."})}function nk(e){var t;(t=e.querySelector("#cSubmit"))==null||t.addEventListener("click",()=>{var i,n,o,r,c,d,u,p,m,g,v,b,y,k,S,$,w,P,T;const s=(n=(i=e.querySelector("#cName"))==null?void 0:i.value)==null?void 0:n.trim(),a=(r=(o=e.querySelector("#cEmail"))==null?void 0:o.value)==null?void 0:r.trim();if(!s||!a)return f("Name and email required");Dp({name:s,email:a,age:(c=e.querySelector("#cAge"))==null?void 0:c.value,tiktok:(d=e.querySelector("#cTiktok"))==null?void 0:d.value,instagram:(u=e.querySelector("#cIg"))==null?void 0:u.value,youtube:(p=e.querySelector("#cYt"))==null?void 0:p.value,x:(m=e.querySelector("#cX"))==null?void 0:m.value,facebook:(g=e.querySelector("#cFb"))==null?void 0:g.value,followers:(v=e.querySelector("#cFollowers"))==null?void 0:v.value,views:(b=e.querySelector("#cViews"))==null?void 0:b.value,avgViews:(y=e.querySelector("#cAvgViews"))==null?void 0:y.value,engagement:(k=e.querySelector("#cEngage"))==null?void 0:k.value,frequency:(S=e.querySelector("#cFreq"))==null?void 0:S.value,niche:($=e.querySelector("#cNiche"))==null?void 0:$.value,samples:(w=e.querySelector("#cSamples"))==null?void 0:w.value,analyticsNotes:(P=e.querySelector("#cAnalytics"))==null?void 0:P.value,applicantUserId:((T=_().user)==null?void 0:T.id)||null}),f("Application saved for admin review"),Ml()}),e.querySelectorAll(".clip-status").forEach(s=>{s.addEventListener("click",()=>{yc(s.dataset.id,s.dataset.status),f("Marked "+s.dataset.status),Ml()})})}const rk={rose:"🌹","big-love":"💖","turn-up":"🔥","cash-rain":"💵","bottle-pop":"🍾","money-gun":"💸","diamond-drip":"💎","foreign-whip":"🚗",helicopter:"🚁","private-jet":"✈️","dbs-crown":"👑","dbs-universe":"🌌","battle-win":"✅","battle-crown":"👑","battle-vs":"⚔️","battle-fire":"🔥"},ok={rose:"/gifts/rose.svg","big-love":"/gifts/big-love.svg","turn-up":"/gifts/turn-up.svg","cash-rain":"/gifts/cash-rain.svg","bottle-pop":"/gifts/bottle-pop.svg","money-gun":"/gifts/money-gun.svg","diamond-drip":"/gifts/diamond-drip.svg","foreign-whip":"/gifts/foreign-whip.svg",helicopter:"/gifts/helicopter.svg","private-jet":"/gifts/private-jet.svg","dbs-crown":"/gifts/dbs-crown.svg","dbs-universe":"/gifts/dbs-universe.svg","battle-win":"/gifts/battle-win.svg","battle-crown":"/gifts/battle-crown.svg","battle-vs":"/gifts/battle-vs.svg","battle-fire":"/gifts/battle-fire.svg"},Ll="gift-sticker";function ai(e){return String(e??"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}function lk(e,t){return t&&typeof t=="object"&&t.className?t.className:`${Ll} ${Ll}--${e}`}function Ra(e,t={}){const s=String(e||""),a=lk(s||"unknown",t),i=rk[s]||"🎁",n=ok[s]||null;return n?{src:n,className:a,emoji:i,html:`<img class="${ai(a)}" src="${ai(n)}" alt="" width="48" height="48" decoding="async" draggable="false" data-gift-slug="${ai(s)}" />`}:{src:null,className:a,emoji:i,html:`<span class="${ai(a)} gift-sticker--emoji" aria-hidden="true">${i}</span>`}}function Ut(e,t){return Ra(e,t&&typeof t=="object"&&typeof t!="function"?t:{}).html}const ko=Object.freeze([{id:"women",title:"Women's Rooms",icon:"💗",description:"Conversations, style, wellness, business and community",names:["Ladies Lounge","Girl Talk","Tea Time","What's the Word?","Who Did What?","Beauty Bar","Girls' Night In","Love & Standards","Boss Ladies","Fashion & Fits","Ladies Only Live","Women in Business","Women's Mental Wellness","Dating From Her Side","The Hustle Room: Women"]},{id:"men",title:"Men's Rooms",icon:"🫱🏻‍🫲🏿",description:"Brotherhood, relationships, business, wellness and hobbies",names:["The Man Cave","The Barbershop","Fellas' Night","Men's Corner","Men in Business","Cars & Motors","Fitness & Brotherhood","Fatherhood","Men's Mental Wellness","Dating From His Side","Sports Debate","Gaming Brotherhood","Men's Style","The Hustle Room","Brotherhood & Mentorship"]},{id:"coed",title:"Coed Communities",icon:"🌐",description:"Shared conversations, learning and networking for everyone",names:["Let's Talk","The Hangout","Business Connect & Wealth Academy","Couples Corner","Conspiracy Room","Game Room","Why Are You Single?","What Are You Looking For?","Single & Ready to Mingle","City Connect"]},{id:"dating",title:"Singles & Dating",icon:"💘",description:"Opt-in conversations, introductions and relationship topics",names:["Looking for My Match","The Flirt Zone","Speed Connections","Poly Connections","Date Night Live","Love & Advice"]},{id:"sports",title:"Sports",icon:"🏆",description:"A separate place for every major sport",names:["Sports Central","Basketball","Football","Soccer","Baseball","Hockey"]},{id:"talent",title:"Music & Talent",icon:"🎙️",description:"Rappers, singers, bands, producers and city competitions",names:["The Booth","Producer Room","The Stage","City Takeover"]},{id:"news",title:"News & Innovation",icon:"📰",description:"World events, markets and new ideas",names:["World News","Economy & Markets","Startups & Innovation","Tech Talk","Money Talk"]},{id:"general",title:"General Live",icon:"📡",description:"IRL, gaming, shows, comedy, food, fitness and more",names:["Just Chatting","Gaming","Music","IRL","Sports","Creative","Podcasts & Talk Shows","Food & Cooking","Fitness","Beauty & Fashion","Business & Money Talk","Dating & Connections","Education","News & Commentary","Comedy & Entertainment","Comedy & Roast Battles","Creator Spotlight"]}]);function ck(e,t=""){if(e!=="channels")return"#/live?tab="+encodeURIComponent(e);const s=String(t||"").trim();return s?"#/live?tab=channels&category="+encodeURIComponent(s):"#/live"}function dk(e,t){const s=new Map(e.map(c=>[c[0],c])),a=new Set,i=([c,d,u])=>{const p=c==="Comedy & Roast Battles",m=p?"#/roast-arena":"#/live?tab=channels&category="+encodeURIComponent(c),g=p?"Preview Roast Arena":"Browse channels",v=p?"preview Roast Arena (coming soon)":"browse channels";return'<a class="live-cat-card pikk-live-room-card" href="'+m+'" aria-label="'+t(c)+": "+v+'"><span class="pikk-live-room-emoji" aria-hidden="true">'+t(u)+"</span><strong>"+t(c)+'</strong><p class="muted">'+t(d)+'</p><span class="pikk-live-room-action">'+g+' <span aria-hidden="true">›</span></span></a>'},n=[...ko].sort((c,d)=>+(d.id==="general")-+(c.id==="general")).map(c=>{const d=c.names.map(u=>s.get(u)).filter(Boolean);return d.forEach(u=>a.add(u[0])),'<details class="pikk-live-directory-group" id="pikk-live-group-'+c.id+'"'+(c.id==="coed"||c.id==="general"?" open":"")+'><summary class="pikk-live-directory-summary"><span class="pikk-live-directory-icon" aria-hidden="true">'+c.icon+'</span><span class="pikk-live-directory-label"><strong>'+t(c.title)+"</strong><small>"+t(c.description)+'</small></span><span class="pikk-live-directory-count">'+d.length+' topics</span><span class="pikk-live-directory-chevron" aria-hidden="true">⌄</span></summary><div class="live-cat-cards pikk-live-directory-cards">'+d.map(i).join("")+"</div></details>"}),o=e.filter(c=>!a.has(c[0]));return o.length&&n.push('<details class="pikk-live-directory-group" open><summary class="pikk-live-directory-summary"><span class="pikk-live-directory-icon" aria-hidden="true">✨</span><span class="pikk-live-directory-label"><strong>More Live</strong><small>Additional topics</small></span><span class="pikk-live-directory-count">'+o.length+' topics</span><span class="pikk-live-directory-chevron" aria-hidden="true">⌄</span></summary><div class="live-cat-cards pikk-live-directory-cards">'+o.map(i).join("")+"</div></details>"),'<div class="pikk-live-directory" role="region" aria-label="Live category groups">'+('<div class="card pikk-live-room-search" style="margin-bottom:4px"><label for="liveRoomSearch"><strong>Find a Live topic</strong></label><div class="row wrap" style="gap:8px;margin-top:8px"><input id="liveRoomSearch" type="search" autocomplete="off" placeholder="Search '+e.length+' topics" aria-describedby="liveRoomSearchStatus" style="width:auto;flex:1 1 220px;min-width:0"><button type="button" id="liveRoomSearchClear" class="btn ghost" hidden style="display:none">Clear</button></div><p class="muted small" id="liveRoomSearchStatus" role="status" aria-live="polite">Browse '+e.length+" topics · these filter channels, not hosted rooms.</p></div>")+n.join("")+"</div>"}function uk(e,t){return String(e).toLocaleLowerCase().includes(String(t).trim().toLocaleLowerCase())}function pk(e){const t=e.querySelector("#liveRoomSearch"),s=e.querySelector("#liveRoomSearchClear"),a=e.querySelector("#liveRoomSearchStatus"),i=[...e.querySelectorAll(".pikk-live-directory-group")];if(!t||!s||!a||!i.length)return;let n=null;const o=()=>{const c=t.value.trim();c&&n===null&&(n=i.map(u=>u.open));let d=0;for(const u of i){let p=0;u.querySelectorAll(".pikk-live-room-card").forEach(g=>{var k,S;const v=((k=g.querySelector("strong"))==null?void 0:k.textContent)||"",b=((S=g.querySelector("p"))==null?void 0:S.textContent)||"",y=uk(v+" "+b,c);g.style.display=y?"":"none",y&&p++}),u.style.display=!c||p?"":"none";const m=u.querySelector(".pikk-live-directory-count");if(m){const g=u.querySelectorAll(".pikk-live-room-card").length;m.textContent=c?p+" of "+g+" topics":g+" topics"}c&&p&&(u.open=!0),d+=p}!c&&n!==null&&(i.forEach((u,p)=>{u.open=n[p]}),n=null),s.hidden=!c,s.style.display=c?"":"none",a.textContent=c?d+" matching topic"+(d===1?"":"s")+" · channel discovery only.":"Browse "+d+" topics · these filter channels, not hosted rooms."},r=()=>{t.value="",o(),t.focus()};t.addEventListener("input",o),t.addEventListener("keydown",c=>{c.key==="Escape"&&t.value&&(c.preventDefault(),r())}),s.addEventListener("click",r),o()}const mk=3e4,hk=6e4,fk=Object.freeze([["rose",1],["turn-up",5],["diamond-drip",10]]),fa="Demo viewer (placeholder)";function Dl({gifter:e,giftPts:t=1,now:s=Date.now()}){return{status:"open",gifter:String(e),giftPts:t,openedAt:s,expiresAt:s+mk,challenger:null}}function gk(e,t=Date.now()){return!!e&&e.status==="open"&&t<e.expiresAt}function _l(e,t,s=Date.now()){return e?e.status!=="open"?{ok:!1,reason:"taken",window:e}:s>=e.expiresAt?{ok:!1,reason:"expired",window:{...e,status:"expired"}}:String(t)===e.gifter?{ok:!1,reason:"self",window:e}:{ok:!0,window:{...e,status:"accepted",challenger:String(t)},battle:vk(e.gifter,t,s,e.giftPts)}:{ok:!1,reason:"none"}}function vk(e,t,s=Date.now(),a=0){return{a:{name:String(e),total:a},b:{name:String(t),total:0},startedAt:s,endsAt:s+hk}}function Ku(e,t=Date.now()){return Math.max(0,e.endsAt-t)}function As(e,t=Date.now()){return Ku(e,t)===0}function bk(e,t,s,a=Date.now()){return As(e,a)||!["a","b"].includes(t)||!(s>0)?e:{...e,[t]:{...e[t],total:e[t].total+s}}}function wo(e){if(e.a.total===e.b.total)return{result:"tie",name:null};const t=e.a.total>e.b.total?e.a:e.b;return{result:e.a.total>e.b.total?"a":"b",name:t.name}}function yk(e,t=!1){var n,o;const s=Math.max(0,Number((n=e==null?void 0:e.a)==null?void 0:n.total)||0),a=Math.max(0,Number((o=e==null?void 0:e.b)==null?void 0:o.total)||0),i=wo(e);return!t||i.result==="tie"?{a:s,b:a,pot:s+a,winnerTakesAll:!!t&&i.result!=="tie",tie:i.result==="tie"}:i.result==="a"?{a:s+a,b:0,pot:s+a,winnerTakesAll:!0,tie:!1}:{a:0,b:s+a,pot:s+a,winnerTakesAll:!0,tie:!1}}const kk=24*36e5,wk=24*36e5,ju=10,Ol=()=>({results:[]});function Sk(e,t,s=Date.now()){const a=wo(t),i={a:t.a.name,b:t.b.name,aTotal:t.a.total,bTotal:t.b.total,winner:a.name,at:s};return{results:[...(e==null?void 0:e.results)||[],i].slice(-500)}}function En(e,t,s=Date.now()){return((e==null?void 0:e.results)||[]).some(a=>a.winner===t&&s-a.at<kk&&s>=a.at)}function $k(e,t){let s=0,a=0,i=0;for(const n of(e==null?void 0:e.results)||[])n.a!==t&&n.b!==t||(n.winner?n.winner===t?s++:a++:i++);return{w:s,l:a,t:i}}const ql=e=>Math.floor(e/wk);function Fu(e,t=Date.now()){const s=ql(t),a=new Map;for(const i of(e==null?void 0:e.results)||[]){if(!i.winner||ql(i.at)!==s)continue;const n=i.winner===i.a?i.aTotal:i.bTotal,o=a.get(i.winner)||{name:i.winner,gifts:0,wins:0};o.gifts+=n,o.wins+=1,a.set(i.winner,o)}return[...a.values()].sort((i,n)=>n.gifts-i.gifts||n.wins-i.wins||i.name.localeCompare(n.name)).map((i,n)=>({rank:n+1,...i}))}const Ek=(e,t=Date.now())=>Fu(e,t).slice(0,ju);function xk(e){const t=e-1;return{col:Math.floor(t/2)+1,row:t%2+1}}const Uu="pikk_gb_records_v1";function Qs(){try{return JSON.parse(localStorage.getItem(Uu))||Ol()}catch{return Ol()}}function Ak(e){try{localStorage.setItem(Uu,JSON.stringify(e))}catch{}}const we=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function xn(e,t=Qs(),s=Date.now()){const a=En(t,e,s)?' <span class="pikk-gb-badge" title="Battle Winner · 24h · TEST MODE">🏆 Battle Winner</span>':"";return`<button type="button" class="pikk-gb-name" data-gb-name="${we(e)}">${we(e)}</button>${a}`}function Gu(e){return`<div class="pikk-gb-strip" data-gb-strip="${we(e)}" hidden></div>`}function Tk(e,t){const s=Ek(e,t);if(!s.length)return"";const a=s.map(n=>{const o=xk(n.rank);return`<button type="button" class="pikk-gb-wchip" data-gb-open-list style="grid-column:${o.col};grid-row:${o.row}" aria-label="#${n.rank} ${we(n.name)} ${n.gifts} gifts"><b>#${n.rank}</b> ${we(n.name)}${En(e,n.name,t)?" 🏆":""} <small>${n.gifts}</small></button>`}).join(""),i=Fu(e,t).map(n=>`<li><b>#${n.rank}</b> ${xn(n.name,e,t)} · ${n.gifts} gifts (${n.wins} win${n.wins===1?"":"s"})</li>`).join("");return`<div class="pikk-gb-strip-grid" role="list" aria-label="Today's Battle Winners · top ${ju}">${a}</div>
    <details class="pikk-gb-list"><summary>Today's Battle Winners · full list · TEST MODE (resets every 24h)</summary><ol class="list-plain">${i}</ol></details>`}function Rl(e){const t=Qs(),s=Date.now();e.querySelectorAll("[data-gb-strip]").forEach(a=>{const i=Tk(t,s);a.innerHTML=i,a.hidden=!i})}function Ck(e,t){e._gbNames||(e._gbNames=!0,e.addEventListener("click",s=>{var i;const a=s.target.closest("[data-gb-name]");if(a){const n=$k(Qs(),a.dataset.gbName);t(`${a.dataset.gbName} · Battle record ${n.w}-${n.l}${n.t?`-${n.t}`:""} (W-L${n.t?"-T":""}) · TEST MODE`);return}if(s.target.closest("[data-gb-open-list]")){const n=(i=s.target.closest("[data-gb-strip]"))==null?void 0:i.querySelector("details");n&&(n.open=!0)}}))}const Vu=e=>{const t=Math.ceil(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`};function Hu(e){return`<div class="pikk-gb-controls row wrap" data-gb-controls="${we(e)}" style="gap:6px">
    <button type="button" class="chip pikk-chip" data-gb-giftall="me">🎁 Send gift for all viewers · demo</button>
    <button type="button" class="chip pikk-chip" data-gb-giftall="demo">Demo: placeholder sends gift for all</button>
    <button type="button" class="chip pikk-chip pikk-gb-wta" data-gb-wta aria-pressed="false" title="Optional · TEST MODE demo coins only">🏆 Winner Takes All: Off <small>TEST MODE</small></button>
  </div>
  <details class="pikk-gb-how"><summary>How Gift Battles work</summary>${fr(e)}</details>
  <div class="pikk-gb" data-gb-slot="${we(e)}" hidden aria-live="polite"></div>`}function Pk(e,t,s){const a=e.gifter===t;return`<div class="pikk-gb-tab" role="status">
    <span>🎁 <strong>${we(e.gifter)}</strong> sent a gift for all viewers</span>
    <button type="button" class="chip pikk-chip on" data-gb-accept>⚔️ Challenge to Gift Battle${a?` <small>(as ${we(fa)})</small>`:""}</button>
    <span class="pikk-gb-timer">${Vu(e.expiresAt-s)}</span>
    <small class="muted">${a?"Shown to other viewers for 30s · demo: tap to accept for the placeholder":"First tap wins · 30s"} · TEST MODE</small></div>`}function Nl(e,t,s){const a=e.a.total+e.b.total,i=a?Math.round(e.a.total/a*100):50,n=As(e,s),o=u=>xn(e[u].name),r=u=>fk.map(([p,m])=>`<button type="button" class="chip pikk-chip pikk-gb-gift" data-gb-side="${u}" data-gb-pts="${m}" aria-label="Gift +${m} for ${we(e[u].name)} · TEST MODE">${Ra(p,{className:"gift-sticker gift-sticker--sm"}).html}<small>+${m}</small></button>`).join(""),c=n?wo(e):null,d=n?yk(e,e.wta):null;return`<div class="pikk-gb-head"><strong>⚔️ Gift Battle</strong> <span class="chip">TEST MODE · demo gifts · no charges</span>${e.wta?'<span class="chip pikk-gb-wta-on">🏆 Winner Takes All · TEST MODE</span>':""}<span class="pikk-gb-timer" data-gb-timer>${n?"Ended":Vu(Ku(e,s))}</span></div>
    <div class="pikk-gb-bar" role="img" aria-label="${we(e.a.name)} ${e.a.total} vs ${we(e.b.name)} ${e.b.total}">
      <div class="pikk-gb-a" style="width:${i}%"><span>${o("a")} · ${e.a.total}</span></div>
      <div class="pikk-gb-b" style="width:${100-i}%"><span>${e.b.total} · ${o("b")}</span></div></div>
    ${n?`<p class="pikk-gb-winner" role="status">${Ra("battle-win",{className:"gift-sticker gift-sticker--sm"}).html} <strong>${c.result==="tie"?"Tie":`${we(c.name)} wins`}</strong> · ${e.a.total}–${e.b.total} · TEST MODE</p><p class="pikk-gb-payout muted" data-gb-payout>${d.winnerTakesAll?`Winner Takes All: ${we(c.name)} receives all ${d.pot} demo coins`:`${d.tie&&e.wta?"Tie, so Winner Takes All does not apply: ":""}each side keeps its own: ${we(e.a.name)} ${d.a} · ${we(e.b.name)} ${d.b} demo coins`} · TEST MODE · no real money</p><button type="button" class="chip pikk-chip" data-gb-close>Close</button>`:`<div class="pikk-gb-gifts"><div>${r("a")}</div><div>${r("b")}</div></div><small class="muted">Totals change only by taps on this device · the placeholder side moves only when you tap it.</small>`}`}function Ik(e,{me:t="You",toast:s=()=>{}}={}){Ck(e,s),Rl(e),e.querySelectorAll("[data-gb-slot]").forEach(a=>{const i=e.querySelector(`[data-gb-controls="${a.dataset.gbSlot}"]`);if(!i)return;const n={w:null,b:null,t:null,wta:!1},o=()=>{const c=Date.now();if(n.b)a.innerHTML=Nl(n.b,t,c);else if(gk(n.w,c))a.innerHTML=Pk(n.w,t,c);else{a.hidden=!0,a.innerHTML="",clearInterval(n.t);return}a.hidden=!1,n.b&&As(n.b,c)&&(clearInterval(n.t),n.b.recorded||(n.b={...n.b,recorded:!0},Ak(Sk(Qs(),n.b,c)),Rl(e),a.innerHTML=Nl(n.b,t,c)))},r=()=>{clearInterval(n.t),n.t=setInterval(()=>document.body.contains(a)?o():clearInterval(n.t),1e3)};i.addEventListener("click",c=>{const d=c.target.closest("[data-gb-wta]");if(d){if(n.b&&!As(n.b))return s("Winner Takes All is set before a battle starts");n.wta=!n.wta,d.setAttribute("aria-pressed",String(n.wta)),d.classList.toggle("on",n.wta),d.innerHTML=`🏆 Winner Takes All: ${n.wta?"On":"Off"} <small>TEST MODE</small>`;return}const u=c.target.closest("[data-gb-giftall]");if(u){if(n.b&&!As(n.b))return s("A Gift Battle is already running");n.b=null,n.w=Dl({gifter:u.dataset.gbGiftall==="me"?t:fa}),o(),r()}}),a.addEventListener("pikk-gb-challenge",c=>{var p;const d=String(((p=c.detail)==null?void 0:p.gifter)||fa);if(n.b&&!As(n.b))return s("A Gift Battle is already running");n.b=null,n.w=Dl({gifter:d});const u=_l(n.w,d===t?fa:t);n.w=u.window||n.w,u.ok&&(n.b=u.battle),o(),r()}),a.addEventListener("click",c=>{var u;if(c.target.closest("[data-gb-accept]")){const p=((u=n.w)==null?void 0:u.gifter)===t?fa:t,m=_l(n.w,p);if(n.w=m.window||n.w,!m.ok)return s(m.reason==="expired"?"Challenge expired":"Someone already accepted");n.b={...m.battle,wta:!!n.wta},o(),r();return}const d=c.target.closest("[data-gb-side]");if(d&&n.b){n.b=bk(n.b,d.dataset.gbSide,Number(d.dataset.gbPts)),o();return}c.target.closest("[data-gb-close]")&&(n.b=null,n.w=null,o())})})}function Mk(e,t){const s=e.querySelector("[data-gb-slot]");return s?(s.dispatchEvent(new CustomEvent("pikk-gb-challenge",{detail:{gifter:t}})),!0):!1}const Lk=()=>{try{return!!JSON.parse(localStorage.getItem("dbs_v1")||"{}").user}catch{return!1}};function Dk(){return`
    <div class="card pikk-sb-explainer" id="sbExplainer">
      <h3 style="margin:0 0 6px">Streamer Battles</h3>
      <ol class="gb-rules-list">
        <li>Two streamers go head to head on stage.</li>
        <li>The <strong>audience votes</strong>: one vote per viewer, and votes alone decide the winner.</li>
        <li>Support sent during a battle never changes the score.</li>
        <li>The winner wears the winner badge for 24 hours.</li>
      </ol>
      <p class="muted small">TEST MODE: demo only, no charges, votes count only on this device.</p>
      ${Lk()?"":'<div class="row wrap" style="gap:8px;margin-top:10px"><a class="btn primary" href="#/profile" data-sb-signin>Sign in to vote</a></div>'}
    </div>`}function fr(e){return e!=="live"&&e!=="room"?Dk():`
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
    </div>`}const gr=ko.find(e=>e.id==="general").names,Bl=ko.filter(e=>e.id!=="general"),_k=Object.freeze(["Video","Voice","Text"]),Ok=Object.freeze([[2,"2 min"],[5,"5 min"],[15,"15 min"],[30,"30 min"],[60,"1 hour"],[120,"2 hours"]]),qk=Object.freeze(["🔥","❤️","😂","👏","💯"]),Kt=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Rk(){const e=gr.map(t=>`<button type="button" class="chip pikk-chip pikk-golive-cat" role="radio" aria-checked="false" aria-pressed="false" data-golive-cat="${Kt(t)}">${Kt(t)}</button>`).join("");return`
      <fieldset class="field pikk-golive-cats" id="liveCategoryPick">
        <legend>Category <span class="muted">(pick exactly one · ${gr.length} General Live)</span></legend>
        <div class="row wrap" role="radiogroup" aria-label="Go Live category" style="gap:6px">${e}</div>
        <input type="hidden" id="liveCategory" value="" />
      </fieldset>
      <fieldset class="field pikk-golive-perms" id="livePermissions">
        <legend>Permissions</legend>
        <label>Who can chat <select id="livePermChat"><option value="everyone">Everyone</option><option value="followers">Followers</option><option value="subscribers">Subscribers</option><option value="off">Chat off</option></select></label>
        <label>Guest requests <select id="livePermGuests"><option value="approve">Request · host approves</option><option value="off">Off</option></select></label>
        <label class="row" style="gap:6px"><input type="checkbox" id="livePermGifts" checked /> Allow gifts &amp; donations (demo coins)</label>
        <label class="row" style="gap:6px"><input type="checkbox" id="livePermReplay" /> Save replay (Coming soon)</label>
      </fieldset>`}function Nk(e){const t=e.querySelector("#liveCategory");e.querySelectorAll(".pikk-golive-cat").forEach(s=>s.addEventListener("click",()=>{e.querySelectorAll(".pikk-golive-cat").forEach(a=>{const i=a===s;a.classList.toggle("on",i),a.setAttribute("aria-pressed",String(i)),a.setAttribute("aria-checked",String(i))}),t&&(t.value=s.dataset.goliveCat)}))}function Bk(e){var s,a,i,n,o;const t=((s=e.querySelector("#liveCategory"))==null?void 0:s.value)||"";return{category:gr.includes(t)?t:"",permissions:{chat:((a=e.querySelector("#livePermChat"))==null?void 0:a.value)||"everyone",guests:((i=e.querySelector("#livePermGuests"))==null?void 0:i.value)||"approve",gifts:!!((n=e.querySelector("#livePermGifts"))!=null&&n.checked),replay:!!((o=e.querySelector("#livePermReplay"))!=null&&o.checked)}}}function Kk({user:e,goalHtml:t=""}={}){const s=Bl.map(o=>`<optgroup label="${Kt(o.title)} (${o.names.length})">${o.names.map(r=>`<option value="${Kt(r)}">${Kt(r)}</option>`).join("")}</optgroup>`).join(""),a=_k.map((o,r)=>`<button type="button" class="chip pikk-chip pikk-room-mode${r?"":" on"}" aria-pressed="${r?"false":"true"}" data-room-mode="${o}">${o}</button>`).join(""),i=qk.map(o=>`<button type="button" class="chip pikk-chip pikk-room-react" data-react="${o}" aria-label="React ${o}">${o}</button>`).join(""),n=Ok.map(([o,r])=>`<option value="${o}">${r}</option>`).join("");return`
    <div class="card live-disc-panel pikk-rooms" id="liveTabRooms" data-panel="rooms" data-test-mode>
      <div class="pikk-rooms-head"><h3 style="margin:0">Group Rooms</h3><span class="chip">TEST MODE</span></div>
      <p class="muted small">Pick a topic, then start a Video, Voice or Text session. Demo shell only — no camera or microphone is used and no real people join.</p>
      <div id="roomSetup">
        <label class="field">Topic (${Bl.reduce((o,r)=>o+r.names.length,0)} rooms)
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
        ${Hu("room")}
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
        ${Gu("room")}
        <div class="pikk-room-chat"><ul class="list-plain" id="roomChat" aria-label="Room chat"></ul>
          <form id="roomChatForm" class="row" style="gap:6px"><input id="roomChatInput" maxlength="200" placeholder="Message the room" style="flex:1" aria-label="Chat message" /><button class="btn" type="submit">Send</button></form></div>
        <button type="button" class="btn ghost" id="roomLeave">Leave Room</button>
        <p class="muted small">Safety: be respectful; Block / Report ends contact immediately. Real rooms launch only with moderation and age checks.</p>
      </section>
    </div>`}function jk(e,{toast:t=()=>{},me:s=""}={}){const a=e.querySelector("#liveTabRooms");if(!a)return;const i=d=>a.querySelector(d),n={mode:"Video",msgs:0,reacts:0,hands:0,queue:[],open:!1,pinTimer:null},o=()=>{i("#roomActivity").textContent=`Demo-only activity (this device): 1 participant (you) · ${n.msgs} messages · ${n.reacts} reactions · ${n.hands} hand raises`},r=(d,u)=>{const p=document.createElement("li"),m=d==="You"?s||"You":d;d!=="System"&&En(Qs(),m)&&(p.className="pikk-gb-hl"),p.innerHTML=`<strong>${d==="System"?"System":xn(m)}:</strong> ${Kt(u)}`,i("#roomChat").appendChild(p)},c=()=>{i("#roomQueue").innerHTML=n.queue.length?n.queue.map((d,u)=>`<li class="row" style="gap:6px">✋ ${Kt(d)} <button type="button" class="chip pikk-chip" data-approve="${u}">Approve speaker</button></li>`).join(""):'<li class="muted small">No speaker requests yet.</li>',a.querySelectorAll("[data-approve]").forEach(d=>d.addEventListener("click",()=>{const u=n.queue.splice(+d.dataset.approve,1)[0];r("System",`${u} approved to speak (demo)`),c()}))};a.querySelectorAll(".pikk-room-mode").forEach(d=>d.addEventListener("click",()=>{n.mode=d.dataset.roomMode,a.querySelectorAll(".pikk-room-mode").forEach(u=>{const p=u===d;u.classList.toggle("on",p),u.setAttribute("aria-pressed",String(p))})})),i("#roomStart").addEventListener("click",()=>{const d=i("#roomTopic").value;if(!d)return t("Pick a topic first");i("#roomTitle").textContent=d,i("#roomModeChip").textContent=n.mode+(n.mode==="Text"?" chat":" (demo · no camera/mic)"),i("#roomStage").hidden=n.mode!=="Video",i("#roomVoice").hidden=n.mode!=="Voice",i("#roomSetup").hidden=!0,i("#roomShell").hidden=!1,r("System",`${n.mode} session started in ${d} · TEST MODE`)}),i("#roomRole").addEventListener("change",d=>{i("#roomHostTools").hidden=d.target.value!=="host"}),i("#roomChatForm").addEventListener("submit",d=>{d.preventDefault();const u=i("#roomChatInput").value.trim();u&&(r("You",u),n.msgs++,i("#roomChatInput").value="",o())}),a.querySelectorAll(".pikk-room-react").forEach(d=>d.addEventListener("click",()=>{n.reacts++,o()})),i("#roomRaiseHand").addEventListener("click",d=>{const u=d.currentTarget.getAttribute("aria-pressed")!=="true";d.currentTarget.setAttribute("aria-pressed",String(u)),d.currentTarget.classList.toggle("on",u),u?(n.hands++,n.queue.push("You")):n.queue=n.queue.filter(p=>p!=="You"),c(),o()}),i("#roomOpenMics").addEventListener("click",d=>{n.open=!n.open,d.currentTarget.setAttribute("aria-pressed",String(n.open)),d.currentTarget.classList.toggle("on",n.open),r("System",`Open microphones ${n.open?"on":"off"} (demo)`)}),a.querySelectorAll("[data-host-act]").forEach(d=>d.addEventListener("click",()=>{const u=d.dataset.hostAct;r("System",{cohost:"Open seat made co-host",mute:"Open seat muted",remove:"Open seat removed",block:"Open seat blocked & reported to moderation"}[u]+" (demo · no real user)")})),i("#roomPinBtn").addEventListener("click",()=>{const d=i("#roomPinText").value.trim();if(!d)return t("Write a thank-you first");const u=+i("#roomPinMins").value,p=Date.now()+u*6e4,m=i("#roomPinned");clearInterval(n.pinTimer);const g=()=>{const v=p-Date.now();if(v<=0||!document.body.contains(m)){m.hidden=!0,clearInterval(n.pinTimer);return}m.hidden=!1,m.innerHTML=`📌 <strong>Pinned thank-you</strong> · ${Kt(d)} <small>(${Math.ceil(v/6e4)} min left · TEST MODE)</small>`};g(),n.pinTimer=setInterval(g,15e3)}),i("#roomLeave").addEventListener("click",()=>{clearInterval(n.pinTimer),i("#roomShell").hidden=!0,i("#roomSetup").hidden=!1,i("#roomChat").innerHTML="",Object.assign(n,{msgs:0,reacts:0,hands:0,queue:[]}),c(),o(),t("You left the room")})}function zu(){const e=(De().query||{}).tab;return e==="live"||e==="channels"?"channels":e==="following"||e==="categories"||e==="rooms"?e:"channels"}function Ae(){var s;const e=zu(),t=((s=De().query)==null?void 0:s.category)||"";G(ck(e,t))}function Te(e){return"$"+Number(e||0).toFixed(2)}function Rt(e){const t=Number(e)||0;return t>=1e3?(t/1e3).toFixed(t>=1e4?0:1).replace(/\.0$/,"")+"K":String(t)}function Fk(e="live"){return`
    <nav class="live-cat-chips" aria-label="Live categories">
      ${[{id:"live",href:"#/live?tab=channels",label:"Live"},{id:"openmic",href:"#/openmic",label:"Open Mic / Talent Discovery (24/7)"},{id:"spotlight",href:"#/spotlight",label:"Spotlight (24/7)"},{id:"viral",href:"#/viral-live",label:"Viral Live · Preview"}].map(a=>{const i=a.id===e?" on":"",n=a.id===e?' aria-current="page"':"";return`<a class="live-cat-chip${i}" href="${a.href}"${n}>${l(a.label)}</a>`}).join("")}
    </nav>`}function Uk(e="channels"){return`
    <nav class="live-disc-tabs" aria-label="Live discovery">
      ${[{id:"following",href:"#/live?tab=following",label:"Following"},{id:"clips",href:"#/shorts",label:"Clips"},{id:"channels",href:"#/live?tab=channels",label:"Channels"},{id:"categories",href:"#/live?tab=categories",label:"Categories"},{id:"rooms",href:"#/live?tab=rooms",label:"Group Rooms"}].map(a=>{const i=a.id===e?" on":"",n=a.id===e?' aria-current="page"':"";return`<a class="live-disc-tab${i}" href="${a.href}" data-tab="${a.id}"${n}>${l(a.label)}</a>`}).join("")}
    </nav>`}function Wu(e={}){const t=Kc(),s=t.chipLabel||"House · Music Video",a=t.embed?kt(t.embed,"rel=0"):"",i=e.title||"House catalog · while stages are quiet";return`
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
    </div>`}function Gk(e){const t=e?Jn(e.id):[],s=new Set(t.map(o=>o.id)),a=Ys().filter(o=>s.has(o.hostId)),i=t.length?t.slice(0,12).map(o=>`<a class="chip" href="#/profile/${encodeURIComponent(o.id)}">${l("@"+(o.username||o.id))}</a>`).join(""):'<span class="muted">Nobody followed yet · DEMO</span>';let n;if(!e)n=`
      <p class="muted">Sign in to see lives from accounts you follow.</p>
      <a class="btn primary" href="#/profile">Demo profile</a>
      <p class="chip" style="margin-top:10px">TEST MODE · Following is local demo graph</p>`;else if(!a.length)n=`
      <p class="muted" style="margin:0 0 8px">
        None of the people you follow are live right now (demo filter on seeded Hot lives).
      </p>
      <div class="row wrap" style="gap:6px;margin-bottom:10px">${i}</div>
      <a class="btn ghost" href="#/live?tab=channels">Browse Live channels</a>
      <p class="chip" style="margin-top:10px">TEST MODE · not a scrape</p>
      ${Wu({title:"Meanwhile — DatBoiSkeet house catalog on 24/7 stages"})}`;else{const o=a.map(r=>`
        <article class="hot-live-card${r.house?" is-house":""}" data-live-id="${l(r.id)}">
          <div class="live-hoodie" aria-label="Live · ${l(Rt(r.viewers))} watching (example data)">
            <span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span>
            <span class="live-hoodie-viewers">${l(Rt(r.viewers))}</span><span class="chip pikk-example-tag" title="Example data · not real viewers">Example</span>
          </div>
          <div class="hot-live-body">
            <div class="hot-live-host">@${l(r.hostName)}</div>
            <div class="hot-live-title">${l(r.title)}</div>
            <div class="hot-live-actions row wrap">
              <button type="button" class="btn ghost hot-live-watch" data-id="${l(r.id)}" data-host="${l(r.hostName)}">Watch demo</button>
            </div>
          </div>
        </article>`).join("");n=`
      <p class="muted" style="margin:0 0 8px;font-size:12px">Lives from accounts you follow · ${t.length} following · TEST MODE</p>
      <div class="row wrap" style="gap:6px;margin-bottom:10px">${i}</div>
      <div class="hot-lives-track">${o}</div>`}return`
    <div class="card live-disc-panel" id="liveTabFollowing" data-panel="following">
      <h3 style="margin:0 0 8px">Following</h3>
      ${n}
    </div>`}const Vk=[["The Booth","Rappers, freestyles, hip-hop performances and song previews","🎙️"],["The Stage","Singers, bands, vocalists and instrumental performances","🎤"],["City Takeover","City-versus-city showcases, performances and local pride challenges","🌆"],["Producer Room","Beat showcases, producer collaborations and beat competitions","🎹"],["Ladies Lounge","Women-centered girl talk, beauty, fashion, relationships and community","💅"],["Girl Talk","Everyday conversations, friendships and women’s discussions","💬"],["Tea Time","Celebrity gossip, trending stories and entertainment drama","🫖"],["Who Did What?","Viral moments, celebrity controversies and debates","👀"],["Boss Ladies","Women entrepreneurs, business networking and financial growth","👑"],["Fashion & Fits","Fashion, outfits and personal style","👗"],["Ladies Only Live","Women-centered livestreams and hosted events","🎥"],["What's the Word?","Entertainment news, celebrity conversations, viral moments and trending discussions","🗣️"],["Women in Business","Women entrepreneurs, founders, business networking and mentorship","👩‍💼"],["The Man Cave","Men’s social conversations, sports and community","🤝"],["Men in Business","Men’s entrepreneurship, networking, mentorship and partnerships","👔"],["Girls' Night In","Women-centered social nights, games and discussions","🌙"],["Beauty Bar","Beauty, hair, makeup and skincare conversations","💄"],["Love & Standards","Dating, relationships and boundaries","💗"],["Women's Mental Wellness","Women-centered stress, confidence, emotional wellbeing and peer support","🧠"],["Dating From Her Side","Women-centered dating experiences, relationships and personal standards","💞"],["The Hustle Room: Women","Women-centered side hustles, extra income ideas and building businesses","📈"],["The Barbershop","Men-centered everyday debates, conversation and community","💈"],["Fellas' Night","Men-centered social events and games","🌃"],["Men's Corner","Men-centered life, relationships and personal development","🧢"],["Cars & Motors","Cars, motorcycles, customization and auto culture","🚘"],["Fitness & Brotherhood","Fitness, wellbeing and peer support","💪"],["Fatherhood","Parenting, family responsibilities and raising children","👨‍👧"],["Men's Mental Wellness","Men-centered stress, wellbeing and peer support","🧠"],["Dating From His Side","Men-centered dating experiences and relationship advice","💬"],["Sports Debate","Sports arguments, player comparisons and predictions","🏅"],["Gaming Brotherhood","Gaming, tournaments and player communities","🎮"],["Men's Style","Fashion, grooming, watches and fragrances","⌚"],["The Hustle Room","Careers, side businesses and professional growth","📈"],["Brotherhood & Mentorship","Intergenerational mentoring and peer support","🤝"],["Sports Central","All-sports discussion, fan talk and analysis","🏆"],["Basketball","Basketball discussion and fan streams","🏀"],["Football","American football discussion and fan streams","🏈"],["Soccer","Soccer discussion and fan streams","⚽"],["Baseball","Baseball discussion and fan streams","⚾"],["Hockey","Hockey discussion and fan streams","🏒"],["Tech Talk","AI, gadgets, apps and technology","💻"],["Startups & Innovation","Building businesses, technology and new ideas","🚀"],["World News","International events and global news discussions","🌍"],["Economy & Markets","Inflation, housing, jobs, interest rates and markets","📈"],["Let's Talk","Open conversations, questions and community discussion","🗣️"],["The Hangout","Conversations and social live streams","💬"],["Creator Spotlight","Featured creators and emerging talent","🌟"],["Game Room","Gameplay, tournaments and community games","🎮"],["Why Are You Single?","Coed conversations about single life, dating experiences and relationship challenges","❓"],["What Are You Looking For?","Coed conversations about dating intentions, values and ideal partners","💭"],["Single & Ready to Mingle","Opt-in coed social conversations and introductions for singles","💘"],["Looking for My Match","Opt-in dating live conversations","❤️"],["The Flirt Zone","Dating and connection conversations","💕"],["Speed Connections","Fast-paced introductions and connections","⏱️"],["Poly Connections","Consensual nonmonogamy discussions and connections","🔗"],["Couples Corner","Couples-versus-couples games, trivia, partner challenges, friendly competitions and rematches","💞"],["Date Night Live","Live dating conversations and activities","🌹"],["Love & Advice","Relationship conversations and advice","💌"],["Business Connect & Wealth Academy","Coed business networking and beginner education in entrepreneurship, credit, stocks, crypto, real estate and Roth IRAs","💼"],["City Connect","Meet people by city for friendship, dating, business networking and local conversations","📍"],["Conspiracy Room","Open discussion of theories and claims","🧩"],["Money Talk","Stocks, housing, crypto and financial discussions","💰"],["Just Chatting","Conversations, Q&A and hanging out","💬"],["Gaming","Gameplay, tournaments and community games","🎮"],["Music","Artists, DJs, producers and listening sessions","🎵"],["IRL","Everyday life, travel and outdoor streams","🌎"],["Sports","Sports talk and watch-along discussions","🏀"],["Creative","Art, design, production and making things","🎨"],["Podcasts & Talk Shows","Interviews, panels and conversations","🎙️"],["Food & Cooking","Recipes, kitchens and food reviews","🍳"],["Fitness","Training, wellness and movement","💪"],["Beauty & Fashion","Style, hair, makeup and fashion","✨"],["Business & Money Talk","Entrepreneurs, careers and money discussions","💼"],["Dating & Connections","Opt-in conversations and dating live rooms","❤️"],["Education","Tutorials, learning and study sessions","📚"],["News & Commentary","Current events and opinions","📰"],["Comedy & Entertainment","Comedy, variety and entertainment","🎭"],["Comedy & Roast Battles","1v1, open mic and tournaments","🎤"]];function Hk(){return`
    <div class="card live-disc-panel" id="liveTabCategories" data-panel="categories">
      <div class="pikk-live-directory-hero">
        <span class="pikk-live-directory-kicker">PIKK LIVE · DISCOVER</span>
        <h3>Find your room.</h3>
        <p>Choose a community, explore a sport or find a conversation. Open a section to browse its topics.</p>
        <span class="pikk-live-directory-note">Discovery categories filter channels; a category is not a hosted room or a live stream. No active stream? You'll see an empty result.</span>
      </div>
      ${dk(Vk,l)}
      <h3 style="margin:20px 0 8px">PIKK 24/7 Stages</h3>
      <div class="live-cat-cards">
        <a class="live-cat-card" href="#/openmic"><strong>Open Mic / Talent Discovery</strong><span class="chip">24/7 stage</span><p class="muted">Join the performance queue</p></a>
        <a class="live-cat-card" href="#/spotlight"><strong>Spotlight Live</strong><span class="chip">24/7 stage</span><p class="muted">Keep Going votes and creator performances</p></a>
        <a class="live-cat-card" href="#/shorts"><strong>Clips / Shorts</strong><span class="chip">Watch</span><p class="muted">Watch short videos</p></a>
        <a class="live-cat-card" href="#/viral-live"><strong>PIKK Viral Live</strong><span class="chip">Preview · not broadcasting</span><p class="muted">Explore the future 24/7 trending channel and original video sources</p></a>
      </div>
    </div>`}function zk(e){return e!=null&&e.spikedAt?Date.now()-Number(e.spikedAt)<15*60*1e3:!1}function Wk(e=""){const t=Ys();return`
    <div class="card hot-lives-rail" id="hotLivesRail">
      <div class="row wrap" style="justify-content:space-between;align-items:baseline;gap:8px">
        <h3 style="margin:0">Hot lives · Top streamers</h3>
        <span class="chip">score · viewers + engagement</span>
      </div>
      <p class="muted" style="margin:6px 0 10px;font-size:12px">TEST MODE · seeded demo · not third-party scrape · house + community</p>
      <div class="hot-lives-track">
        ${(e?t.filter(i=>String(i.category||"").toLowerCase()===e.toLowerCase()):t).map(i=>{const n=zk(i);return`
      <article class="hot-live-card${n?" is-hot":""}${i.house?" is-house":""}" data-live-id="${l(i.id)}">
        <div class="live-hoodie" aria-label="Live · ${l(Rt(i.viewers))} watching (example data)">
          <span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span>
          <span class="live-hoodie-viewers" title="${l(Rt(i.viewers))} watching · example">${l(Rt(i.viewers))}</span><span class="chip pikk-example-tag" title="Example data · not real viewers">Example</span>
        </div>
        <div class="hot-live-body">
          <div class="hot-live-host">@${l(i.hostName)}</div>
          <div class="hot-live-title">${l(i.title)}</div>
          <div class="hot-live-chips">
            <span class="chip">${l(Rt(i.viewers))} watching · Example</span>
            ${i.house?'<span class="chip chip-ok">House</span>':""}
            ${n?'<span class="chip live-chip"><span class="dot" aria-hidden="true"></span> HOT</span>':""}
          </div>
          <div class="hot-live-actions row wrap">
            <button type="button" class="btn ghost hot-live-watch" data-id="${l(i.id)}" data-host="${l(i.hostName)}">Watch demo</button>
            <button type="button" class="btn hot-live-spike" data-id="${l(i.id)}">Simulate spike</button>
          </div>
        </div>
      </article>`}).join("")||'<p class="muted">No matching live channels in this category yet.</p>'}
      </div>
    </div>`}function Yk(e){const t=String(e||"queued");return t==="playing"?'<span class="chip live-chip">Playing</span>':t==="played"?'<span class="chip chip-ok">Played</span>':t==="skipped"?'<span class="chip">Skipped</span>':'<span class="chip">Queued</span>'}function qe(e){const t=Number(e)||0;return t>=1e3?(t/1e3).toFixed(t%1e3===0?0:1).replace(/\.0$/,"")+"K":String(t)}function Jk(e,t){if(!e||e.endedAt)return"";const s=Xi(),a=Qp(),i=Xp(e.id).slice(0,12),n=a.map(d=>{const u=d.coins>=Yp,p=s>=d.coins;return`
      <button type="button" class="lg-gift" data-slug="${l(d.slug)}" data-coins="${d.coins}" data-confirm="${u?"1":"0"}" title="${l(d.animation)}">
        <span class="lg-gift-emoji">${Ut(d.slug)}</span>
        <span class="lg-gift-name">${l(d.name)}</span>
        <span class="lg-gift-price">${l(qe(d.coins))} · ${Te(d.usd)}</span>
        ${p?'<span class="chip">Ready</span>':'<span class="chip">Need demo coins</span>'}
        ${u?'<span class="chip lg-confirm-chip">Confirm</span>':""}
      </button>`}).join(""),o=Ji.map(d=>`<button type="button" class="btn ghost lg-buy" data-coins="${d.coins}">${l(qe(d.coins))} · ${Te(d.usd)}</button>`).join(""),r=i.length?i.map(d=>`<li class="lg-hist-row">
            <span class="lg-hist-emoji">${Ut(d.giftSlug)}</span>
            <span><strong>${l(d.giftName)}</strong> · @${l(d.fromUser)} · ${l(qe(d.coins))} coins</span>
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
        <span class="chip">Coins ${l(qe(s))} · TEST MODE</span>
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
    </div>`}function Qk(e,t){var c;if(!e||e.endedAt)return"";const s=!!(t&&e.hostId===t.id),a=Number(((c=_().wallet)==null?void 0:c.balance)||0),i=Pr(e.id),n=$c.map(d=>{const u=d.save>0?`<span class="chip chip-ok lsr-save">Save $${d.save}</span>`:"";return`
      <button type="button" class="lsr-pack" data-pack="${d.pack}" data-price="${d.price}" aria-pressed="false">
        <strong>${l(d.label)}</strong>
        <span class="lsr-pack-price">${Te(d.price)}</span>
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
            ${Yk(d.status)}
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
          <span class="chip">Wallet ${Te(a)}</span>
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
    </div>`}function Xk(e){var o;const t=e.endedAt?Math.max(0,Math.floor((e.endedAt-e.startedAt)/1e3)):Math.max(0,Math.floor((Date.now()-e.startedAt)/1e3)),s=String(Math.floor(t/60)).padStart(2,"0"),a=String(t%60).padStart(2,"0"),i=e.endedAt?`<div class="live-stage-meta"><span class="chip">Ended · ${V(e.endedAt)}</span></div>`:`<div class="live-hoodie live-hoodie--stage" aria-label="Live demo · no real viewers">
          <span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span>
          <span class="live-hoodie-viewers" id="liveViewers" title="TEST MODE demo stream">Demo · no real viewers</span>
        </div>
        <div class="live-stage-meta">
          <span class="chip">${s}:${a}</span>
        </div>`,n=(e.chat||[]).slice(-40).map(r=>`
      <div class="live-chat-row ${r.support?"support":""}${En(Qs(),r.username)?" pikk-gb-hl":""}">
        <strong>${xn(r.username)}</strong>
        <span>${l(r.text)}</span>
      </div>`).join("");return`
    <div class="card live-stage">
      <div class="live-stage-frame" role="img" aria-label="Fake stream stage · TEST MODE">
        <div class="live-stage-brand">
          <img src="/brand/pikk-logo-official.png" alt="PIKK" />
          <div>
            <div class="live-stage-title">${l(e.title)}</div>
            <div class="muted" style="font-size:12px">@${l(e.hostName)} · Follow DatBoiSkeet</div>
          </div>
        </div>
        ${i}
        <p class="live-stage-note">TEST MODE · no camera / no real stream · branding + chat demo only</p>
      </div>

      <div class="row wrap live-earn" style="margin-top:10px">
        <span class="chip">Tips ${Te(e.tipsTotal)}</span>
        <span class="chip">Gifts ${Te(e.giftsTotal||0)}</span>
        <span class="chip">Song reqs (see queue)</span>
        <span class="chip">Coins ${qe(Xi())}</span>
        <span class="chip">Wallet ${Te(((o=_().wallet)==null?void 0:o.balance)||0)}</span>
      </div>

      ${e.endedAt?`<p class="muted" style="margin:10px 0 0">Stream ended. Start another below.</p>
             <button class="btn primary" id="liveRestart">New go-live</button>`:`<div class="row wrap" style="margin-top:10px;gap:8px">
               <button class="btn" id="liveTip" data-kind="tip" data-amt="1">Tip $1 · demo</button>
               <button class="btn ghost" id="liveFocusGifts">Gifts tray</button>
               <button class="btn ghost danger" id="liveEnd">End stream</button>
             </div>
             ${Hu("live")}`}
    </div>

    <div class="card live-chat-card">
      <h3>Live chat</h3>
      ${Gu("live")}
      <div class="live-chat" id="liveChat">${n||'<p class="muted">No messages yet.</p>'}</div>
      ${e.endedAt?"":`<div class="row" style="gap:8px;margin-top:10px">
               <input id="liveChatInput" placeholder="Say something…" maxlength="280" style="flex:1" />
               <button class="btn primary" id="liveChatSend">Send</button>
             </div>`}
    </div>
  `}function Zk(e){const t=Number(e==null?void 0:e.targetAmount)||0;return t<=0?0:Math.min(100,Math.round((Number(e.raised)||0)/t*100))}function ew(e){const t=Math.max(0,Number(e)-Date.now());if(t<=0)return"Ended · 24h window over";const s=Math.floor(t/36e5),a=Math.floor(t%36e5/6e4);return s>=1?`Resets in ${s}h ${a}m`:`Resets in ${a}m`}function Kl(e,t){if(!e||e.endedAt)return"";const s=e.hostId,a=sm(s),i=!!(t&&s&&t.id===s),n=Xi();if(!a)return i?`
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
      </div>`;const o=Zk(a),r=!!(a.completedAt||o>=100),c=o>=100?"Complete":o>=70?"Close":o>=30?"On the way":"Far",d=[50,100,250].map(p=>`<button type="button" class="btn ghost live-goal-donate" data-goal-id="${l(a.id)}" data-coins="${p}" title="≈ $${(p/50).toFixed(0)}">Donate ${p} coins</button>`).join(""),u=i?`<details class="live-goal-edit" style="margin-top:10px">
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
      <p class="muted" style="margin:4px 0 8px;font-size:12px">${l(ew(a.endsAt))} · @${l(a.hostName||e.hostName)} · TEST MODE</p>
      <div class="live-goal-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${o}" aria-label="Goal progress">
        <div class="live-goal-fill" style="width:${o}%"></div>
      </div>
      <p class="live-goal-amounts" style="margin:8px 0 10px">
        <strong>${Te(a.raised)}</strong> / ${Te(a.targetAmount)}
        <span class="muted"> · ${o}%</span>
        <span class="chip" style="margin-left:8px">Coins ${l(qe(n))}</span>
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
        <button class="btn primary" type="submit">Donate custom</button>
      </form>
      <p class="muted" style="margin:8px 0 0;font-size:11px">50 / 100 / 250 coins ≈ $1 / $2 / $5 · 100 coins = $2 · TEST MODE</p>
      ${u}
    </div>`}function tw(e){return e?`
    <div class="card" id="live-go">
      <h3>Go live · TEST MODE</h3>
      <p class="muted">Fake stream UI with title, viewer stub, chat, tips, gifts (coins), and paid song requests. Persisted in localStorage (<code>dbs_v1.live</code> + <code>coins</code> + <code>liveGiftLedger</code> + <code>liveSongRequests</code>).</p>
      <div class="field"><label for="liveTitle">Stream title</label>
        <input id="liveTitle" maxlength="80" placeholder="e.g. Listening session · Long Story Short" value="PIKK Live · ${l(e.username)}" />
      </div>
      ${Rk()}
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
      </div>`}function sw(e){return e.length?`
    <div class="card">
      <h3>Recent streams (this device)</h3>
      <ul class="list-plain">
        ${e.slice(0,8).map(t=>`<li>
              <span><strong>${l(t.title)}</strong><br/><span class="muted" style="font-size:12px">@${l(t.hostName)} · ${V(t.endedAt||t.startedAt)} · tips ${Te(t.tipsTotal)}</span></span>
              <span class="chip">${t.endedAt?"Ended":"Live"}</span>
            </li>`).join("")}
      </ul>
    </div>`:""}function aw(e){if(!e||e.endedAt)return"";const t=Zp(10),s=t.length?t.map((r,c)=>{const d=Ut(r.lastSlug||"rose",{className:"gift-sticker gift-sticker--xs"});return`<div class="live-obar-cell" title="${l(r.username)} · ${Te(r.usd)} today">
            <span class="live-obar-rank">${c+1}</span>
            ${d}
            <span class="live-obar-name">${l(r.username)}</span>
          </div>`}).join(""):'<div class="live-obar-empty muted">No gifters yet today</div>',a=Hr(10),i=a.length?a.map((r,c)=>{const d=Ut("battle-win",{className:"gift-sticker gift-sticker--xs"});return`<div class="live-obar-cell" title="${l(r.username)} · rest of day">
            <span class="live-obar-rank">${c+1}</span>
            ${d}
            <span class="live-obar-name">${l(r.username)}</span>
          </div>`}).join(""):'<div class="live-obar-empty muted">No winners yet today</div>',n=Pr(e.id).find(r=>r.status==="playing");let o="";if(n){const r=n.title||"Song";o=`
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
    </div>`}function iw(e){const t=_c();if(!t)return"";const s=Ut(t.giftSlug||"rose",{className:"gift-sticker"}),i=e&&e.id===t.fromUserId?`<p class="muted" style="margin:8px 0 0;font-size:12px">You triggered this · others can Challenge you · TEST MODE</p>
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
    </div>`}function nw(e){var i,n,o,r,c,d,u,p;Vr();const t=Ds();if(!t||!e)return"";if(t.status==="active"||t.status==="ended"){const m=Math.max(0,Number(t.scoreA)||0),g=Math.max(0,Number(t.scoreB)||0),v=m+g,b=t.status==="active"?Math.max(0,Math.ceil((Number(t.endsAt)-Date.now())/1e3)):0,y=t.winnerName?"@"+l(t.winnerName):"Tie";return`
      <section class="card live-battle-scoreboard" aria-label="Live Gift Battle scoreboard">
        <div class="row wrap" style="justify-content:space-between;align-items:center">
          <strong>⚔️ PIKK Live Battle</strong>
          <span class="chip" id="liveBattleTimer" data-ends-at="${Number(t.endsAt)||0}">${t.status==="active"?b+"s left":"Finished"}</span>
        </div>
        <div class="row" style="justify-content:space-between;gap:12px;margin:12px 0">
          <div><strong>@${l(((i=t.challenger)==null?void 0:i.name)||"Challenger")}</strong><div>${Rt(m)} demo points</div></div>
          <strong>VS</strong>
          <div style="text-align:right"><strong>@${l(((n=t.opponent)==null?void 0:n.name)||"Opponent")}</strong><div>${Rt(g)} demo points</div></div>
        </div>
        <div class="live-battle-score-track" role="progressbar" aria-label="Challenger share of battle points" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v?Math.round(m/v*100):50}" style="height:10px;background:var(--blue);border-radius:10px;overflow:hidden">
          <div style="width:${v?Math.round(m/v*100):50}%;height:100%;background:var(--acc)"></div>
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
      <span class="muted" style="margin-left:8px;font-size:12px">Challenge sent to @${l((p=t.opponent)==null?void 0:p.name)}</span>
      <a class="btn ghost" href="#/giftbattles" style="margin-left:8px">Open Gift Battles</a>
    </div>`}function rw(){const e=Hr(10);return e.length?`
    <div class="card live-gb-day" id="liveGbDayWinners">
      <h3 style="margin:0 0 6px">Gift Battle winners today</h3>
      <p class="muted" style="margin:0 0 8px;font-size:12px">Up to 10 · until end of day · TEST MODE</p>
      <ul class="live-gb-day-list">${e.map((s,a)=>`<li class="live-gb-day-row"><span class="live-gb-day-sticker">${Ut("battle-win",{className:"gift-sticker gift-sticker--xs"})}</span><span class="chip">#${a+1}</span><strong>${l(s.username)}</strong></li>`).join("")}</ul>
    </div>`:""}function ow(){var u;const{user:e,live:t}=_(),s=Up(),a=t&&!t.endedAt,i=!!t,n=zu(),o=((u=De().query)==null?void 0:u.category)||"";let c=`
    <div class="live-disc-panel" data-panel="channels">
      ${o?`<div class="card"><strong>Category: ${l(o)}</strong> <a class="btn ghost" href="#/live?tab=categories">All categories</a> <a class="btn ghost" href="#/live?tab=channels">All channels</a><p class="muted small">Only channels tagged with this category are shown below.</p></div>`:""}
      ${Wk(o)}
      ${o?"":rw()}
      ${a?"":tw(e)}
      ${a?"":Wu({title:"No active Live on this device — house catalog on Spotlight / Open Mic"})}
      ${sw(s)}
      <div class="card">
        <p class="muted" style="margin:0 0 8px">More Live tools</p>
        <div class="row wrap">
          <a class="btn ghost" href="#/connect#connect-multistream">Multi-platform go-live</a>
          <a class="btn ghost" href="#/multiguest">Multi-Guest</a>
          <a class="btn ghost" href="#/shorts">Shorts / Clips</a>
        </div>
        <p class="muted" style="margin:8px 0 0;font-size:12px">Open Mic + Spotlight are 24/7 categories (chips above). Clips live under Watch → Shorts / Clips. Gifts + song requests run during an active Live. Gift Battles is not promoted from this page.</p>
      </div>
    </div>`;n==="following"?c=Gk(e):n==="categories"?c=Hk():n==="rooms"&&(c=Kk({user:e,goalHtml:e&&!a?Kl({hostId:e.id,hostName:e.username},e):e?'<p class="muted small">Your Live daily goal is shown above while you are live (TEST MODE).</p>':'<p class="muted small">Sign in to set a room donation goal (reuses the Live daily goal · TEST MODE).</p>'}));const d=`
    ${Uk(n)}
    ${Fk("live")}
    ${a?aw(t):""}
    ${a?iw(e):""}
    ${a?nw(e):""}
    ${i?Xk(t):""}
    ${a?Kl(t,e):""}
    ${a?Jk(t,e):""}
    ${a?Qk(t,e):""}
    ${c}
  `;return L("PIKK Live",d,{lead:"Following · Clips · Channels · Categories → Shorts · Request Spotlight · TEST MODE.",badge:a?"LIVE":void 0})}const vr=[];let Fn=!1;function lw(e,t){vr.push(t),Yu(e)}function Yu(e){if(Fn)return;const t=e.querySelector("#liveGiftOverlay");if(!t){vr.length=0;return}const s=vr.shift();if(!s)return;Fn=!0;const i=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches?900:s.tier==="cinematic"?4200:s.tier==="premium"?2800:1600;t.innerHTML=`
    <div class="lg-overlay-card lg-tier-${l(s.tier||"small")}" data-slug="${l(s.slug)}">
      <div class="lg-overlay-sticker">${Ut(s.slug)}</div>
      <div class="lg-overlay-copy">
        <strong>${l(s.name)}</strong>
        <span>@${l(s.fromUser)} · ${l(qe(s.coins))} coins</span>
        <span class="muted lg-overlay-brief">${l(s.animation||"")}</span>
      </div>
    </div>`,t.classList.add("is-on"),window.setTimeout(()=>{t.classList.remove("is-on"),t.innerHTML="",Fn=!1,Yu(e)},i)}function cw(e){e.querySelectorAll(".lg-buy").forEach(t=>{t.addEventListener("click",()=>{const s=Ec(Number(t.dataset.coins));if((s==null?void 0:s.error)==="bad_package")return f("Unknown coin pack");if(s!=null&&s.error)return f(String(s.error));f(`+${qe(s.pack.coins)} coins · ${Te(s.pack.usd)} · TEST MODE`),Ae()})}),e.querySelectorAll(".lg-gift").forEach(t=>{t.addEventListener("click",()=>{var r,c,d;const s=t.dataset.slug,a=t.dataset.confirm==="1",i=Mr.find(u=>u.slug===s);if(!i)return f("Gift not found");if(a&&!window.confirm(`Send ${i.name} for ${qe(i.coins)} coins (${Te(i.usd)})?
TEST MODE · demo coins only`))return;const n=(r=_().live)==null?void 0:r.id,o=em({liveId:n,slug:s});if((o==null?void 0:o.error)==="signin")return f("Sign in first");if((o==null?void 0:o.error)==="offline")return f("Not live");if((o==null?void 0:o.error)==="insufficient")return f(`Need ${qe(o.need)} coins — buy a pack below · TEST MODE`);if((o==null?void 0:o.error)==="bad_gift")return f("Unknown gift");if(o!=null&&o.error)return f(String(o.error));lw(e,{slug:i.slug,name:i.name,coins:i.coins,tier:i.tier,animation:i.animation,fromUser:((c=o.entry)==null?void 0:c.fromUser)||((d=_().user)==null?void 0:d.username)||"you"}),f(`Sent ${i.name} · ${qe(i.coins)} coins · TEST MODE`),window.setTimeout(()=>Ae(),200)})})}function dw(e){var o,r;const t=e.querySelector("#lsrPacks"),s=e.querySelector("#lsrTitleFields");if(!t||!s)return;let a=1;const i=()=>{const c=a,d=Array.from({length:c},(u,p)=>`<div class="field"><label>Song ${p+1}</label>
        <input class="lsr-title-input" data-i="${p}" maxlength="80" placeholder="Song title…" /></div>`).join("");s.innerHTML=d},n=c=>{a=Number(c)||1,t.querySelectorAll(".lsr-pack").forEach(d=>{const u=Number(d.dataset.pack)===a;d.classList.toggle("on",u),d.setAttribute("aria-pressed",u?"true":"false")}),i()};t.querySelectorAll(".lsr-pack").forEach(c=>{c.addEventListener("click",()=>n(c.dataset.pack))}),n(1),(o=e.querySelector("#lsrSeedWallet"))==null||o.addEventListener("click",()=>{Xn(50,"Song request demo credit · TEST MODE"),f("+$50 wallet demo · TEST MODE"),Ae()}),(r=e.querySelector("#lsrSubmit"))==null||r.addEventListener("click",()=>{const c=Array.from(e.querySelectorAll(".lsr-title-input")).map(u=>u.value),d=Vp({pack:a,titles:c});if((d==null?void 0:d.error)==="signin")return f("Sign in first");if((d==null?void 0:d.error)==="offline")return f("Not live");if((d==null?void 0:d.error)==="bad_pack")return f("Pick a pack");if((d==null?void 0:d.error)==="title_count")return f(`Enter ${d.need} song title${d.need>1?"s":""}`);if((d==null?void 0:d.error)==="insufficient")return f(`Need ${Te(d.need)} — tap + $50 demo credit · TEST MODE`);if(d!=null&&d.error)return f(String(d.error));f(`Song request submitted · ${Te(d.entry.price)} · TEST MODE`),Ae()}),e.querySelectorAll(".lsr-play").forEach(c=>{c.addEventListener("click",()=>{var v;const d=c.dataset.rid,u=Number(c.dataset.si),m=Pr((v=_().live)==null?void 0:v.id).find(b=>b.requestId===d&&b.songIndex===u);let g;if((m==null?void 0:m.status)==="playing"){if(g=Wp(d,u),(g==null?void 0:g.error)==="host_only")return f("Host only");if(g!=null&&g.error)return f(String(g.error));f("Marked played · TEST MODE")}else{if(g=Hp(d,u),(g==null?void 0:g.error)==="host_only")return f("Host only");if(g!=null&&g.error)return f(String(g.error));f("Now playing · TEST MODE")}Ae()})}),e.querySelectorAll(".lsr-skip").forEach(c=>{c.addEventListener("click",()=>{const d=zp(c.dataset.rid,Number(c.dataset.si));if((d==null?void 0:d.error)==="host_only")return f("Host only");if(d!=null&&d.error)return f(String(d.error));f("Skipped · TEST MODE"),Ae()})})}function uw(e){e.addEventListener("click",t=>{var a,i;const s=_c();if(t.target.closest("#liveGbPopChallenge")){if(!s)return f("Challenge expired");const n=Mk(e,s.fromUser);Uo(s.id),(a=e.querySelector("#liveGbChallengePop"))==null||a.remove(),n||f("Gift Battle runs on the Live stage · TEST MODE");return}t.target.closest("#liveGbPopDismiss")&&(Uo(s==null?void 0:s.id),(i=e.querySelector("#liveGbChallengePop"))==null||i.remove())})}function pw(e){var s,a,i,n,o,r,c,d,u;uw(e),pk(e),e.querySelectorAll(".hot-live-watch").forEach(p=>{p.addEventListener("click",()=>{Dn();const m=p.dataset.host||"creator",g=p.dataset.id||"",v=e.querySelector(`.hot-live-card[data-live-id="${CSS.escape(g)}"]`);e.querySelectorAll(".hot-live-card.is-watching").forEach(b=>b.classList.remove("is-watching")),v==null||v.classList.add("is-watching"),f(`Watching @${m} · demo only`)})}),e.querySelectorAll(".hot-live-spike").forEach(p=>{p.addEventListener("click",()=>{var b;const m=p.dataset.id,g=If(m);if((g==null?void 0:g.error)==="missing")return f("Live not found");if(g!=null&&g.error)return f(String(g.error));const v=((b=g.live)==null?void 0:b.hostName)||"creator";f(g.deduped?`Spike @${v} · Admin alert already open`:`Spike @${v} · Admin engagement alert queued`),Ae()})}),Nk(e),jk(e,{toast:f,me:((s=_().user)==null?void 0:s.username)||"You"}),Ik(e,{toast:f,me:((a=_().user)==null?void 0:a.username)||"You"}),(i=e.querySelector("#liveStart"))==null||i.addEventListener("click",()=>{var k,S,$,w,P,T;const p=(S=(k=e.querySelector("#liveTitle"))==null?void 0:k.value)==null?void 0:S.trim(),m=Bk(e);if(!m.category)return f("Pick one Go Live category");const g=((w=($=e.querySelector("#liveGoalNameGo"))==null?void 0:$.value)==null?void 0:w.trim())||"",v=((T=(P=e.querySelector("#liveGoalAmtGo"))==null?void 0:P.value)==null?void 0:T.trim())||"",b=Number(v);if(g&&!v)return f("Enter a goal amount ($)");if(v&&!g)return f("Enter a goal name");if(v&&(!Number.isFinite(b)||b<=0||!Number.isInteger(b)))return f("Enter a whole-dollar goal amount greater than zero");const y=Ro(p,m);if((y==null?void 0:y.error)==="signin")return f("Sign in first");if((y==null?void 0:y.error)==="already_live")return f("Already live");if(g&&v){const C=Cc({name:g,targetAmount:b});(C==null?void 0:C.error)==="signin"?f("Sign in to set goal"):C!=null&&C.error?f("Goal not set · "+C.error):f(`Live goal set · ${b} · 24h · TEST MODE`)}Dn(),f("You are live · TEST MODE"),Ae()}),(n=e.querySelector("#liveRestart"))==null||n.addEventListener("click",()=>{var g;const p="PIKK Live · "+(((g=_().user)==null?void 0:g.username)||"Demo"),m=Ro(p);if(m!=null&&m.error)return f(String(m.error));Dn(),f("Back live · TEST MODE"),Ae()}),(o=e.querySelector("#liveEnd"))==null||o.addEventListener("click",()=>{Kp(),Hd(),f("Stream ended"),Ae()}),(r=e.querySelector("#liveTip"))==null||r.addEventListener("click",p=>{const m=p.currentTarget,g=Fp({kind:"tip",amount:Number(m.dataset.amt)||1});if((g==null?void 0:g.error)==="signin")return f("Sign in first");if((g==null?void 0:g.error)==="offline")return f("Not live");f("Tip sent · demo"),Ae()});const t=()=>{var v;const p=e.querySelector("#liveChatInput"),m=(v=p==null?void 0:p.value)==null?void 0:v.trim();if(!m)return f("Type a message");const g=jp(m);if((g==null?void 0:g.error)==="signin")return f("Sign in first");if((g==null?void 0:g.error)==="offline")return f("Not live");(g==null?void 0:g.error)!=="empty"&&(p&&(p.value=""),Ae())};(c=e.querySelector("#liveChatSend"))==null||c.addEventListener("click",t),(d=e.querySelector("#liveChatInput"))==null||d.addEventListener("keydown",p=>{p.key==="Enter"&&t()}),(u=e.querySelector("#liveFocusGifts"))==null||u.addEventListener("click",()=>{var p;(p=e.querySelector("#liveGifts"))==null||p.scrollIntoView({behavior:"smooth",block:"start"})}),cw(e),dw(e),mw(e)}function mw(e){var a;(a=e.querySelector("#liveGoalSave"))==null||a.addEventListener("click",()=>{var r,c,d;const i=(c=(r=e.querySelector("#liveGoalName"))==null?void 0:r.value)==null?void 0:c.trim(),n=Number((d=e.querySelector("#liveGoalAmt"))==null?void 0:d.value),o=Cc({name:i,targetAmount:n});if((o==null?void 0:o.error)==="signin")return f("Sign in first");if((o==null?void 0:o.error)==="bad_name")return f("Enter a goal name");if((o==null?void 0:o.error)==="bad_amount")return f("Enter a goal amount ($)");if(o!=null&&o.error)return f(String(o.error));f(`Goal live · $${o.goal.targetAmount} · 24h window · TEST MODE`),Ae()});const t=e.querySelector("#liveGoalSupportMessage"),s=e.querySelector("#liveGoalSupportMessageCount");if(t&&s){const i=()=>{s.textContent=`${t.value.length} / 180`};t.addEventListener("input",i),i()}e.querySelectorAll(".live-goal-custom-form").forEach(i=>{i.addEventListener("submit",n=>{var c,d;n.preventDefault();const o=Number((c=i.querySelector(".live-goal-custom-coins"))==null?void 0:c.value);if(!Number.isSafeInteger(o)||o<1||o>1e6)return f("Enter 1–1,000,000 whole coins");const r=xi(i.dataset.goalId,o,{message:((d=e.querySelector("#liveGoalSupportMessage"))==null?void 0:d.value)||""});if((r==null?void 0:r.error)==="signin")return f("Sign in first");if((r==null?void 0:r.error)==="insufficient")return f("Not enough demo coins");if(r!=null&&r.error)return f("Donation unavailable · TEST MODE");f("Custom donation sent · TEST MODE"),Ae()})}),e.querySelectorAll(".live-goal-donate").forEach(i=>{i.addEventListener("click",()=>{var d,u;const n=i.dataset.goalId,o=Number(i.dataset.coins),r=xi(n,o,{message:((d=e.querySelector("#liveGoalSupportMessage"))==null?void 0:d.value)||""});if((r==null?void 0:r.error)==="signin")return f("Sign in first");if((r==null?void 0:r.error)==="insufficient")return f(`Need ${qe(r.need)} coins — buy a pack in Gifts · TEST MODE`);if((r==null?void 0:r.error)==="expired")return f("Goal ended · 24h window over");if((r==null?void 0:r.error)==="unknown_goal")return f("Goal not found");if((r==null?void 0:r.error)==="invalid_amount")return f("Pick a donate amount");if(r!=null&&r.error)return f(String(r.error));const c=((u=r.donated)==null?void 0:u.usd)??o/50;f(`Donated ${qe(o)} coins ($${Number(c).toFixed(2)}) · TEST MODE`),Ae()})})}const hw={BASE_URL:"/pikk-app/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BASE:"/pikk-app/",VITE_BUILD_SHA:"194014b7406306721d04a658841794d118b3fdde",VITE_PIKK_API_BASE:"https://pikk-api.pikk-0fa.workers.dev"};function fw(e=hw&&"/pikk-app/"||"/"){return String(e).replace(/\/?$/,"/")+"brand/pikk-logo-official.png"}const ki=ge.filter(e=>["dirty-money","93","no-love"].includes(e.id)).map(e=>({id:e.id,title:e.title,artist:"DatBoiSkeet",url:e.youtube,thumbnail:`https://i.ytimg.com/vi/${encodeURIComponent(new URL(e.youtube).searchParams.get("v"))}/hqdefault.jpg`})),jl=[{id:"videos",label:"Videos"},{id:"clips",label:"Viral clips",browseHref:"#/shorts",browseLabel:"Browse existing PIKK Clips"},{id:"songs",label:"Songs",browseHref:"#/music",browseLabel:"Explore PIKK Music"},{id:"photos",label:"Photos",browseHref:"#/home",browseLabel:"Explore PIKK Home"}];function gw(){const e=ki[0],t=ki.map((s,a)=>`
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
        <div class="pikk-viral-hero-mark" aria-hidden="true"><img class="pikk-viral-hero-logo" src="${l(fw())}" alt="" decoding="async" loading="eager"></div>
      </section>

      <div class="pikk-viral-notice" role="status">
        <strong>PREVIEW · NOT BROADCASTING</strong>
        <span>Real-time viewer counts, live chat, engagement ranking and 24/7 playback are not connected. Nothing here is represented as live.</span>
      </div>

      <nav class="pikk-viral-tabs" aria-label="Viral Live content types" role="tablist">
        ${jl.map((s,a)=>`<button type="button" role="tab" data-viral-type="${s.id}" aria-selected="${a===0}" tabindex="${a===0?0:-1}" aria-controls="viral-panel-${s.id}" id="viral-tab-${s.id}">${s.label}</button>`).join("")}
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
        <div class="pikk-viral-section-head"><h3>Up next · source library</h3><span>Manual preview · ${ki.length} existing music videos</span></div>
        <div class="pikk-viral-queue" id="pikkViralQueue" role="group" aria-label="Choose an original video source">${t}</div>
      </section>

      ${jl.filter(s=>s.id!=="videos").map(s=>`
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
  `,{lead:"Discover the planned 24/7 viral channel · preview only"})}function vw(e){const t=e.querySelector("#pikkViralPreview");if(!t)return;t.querySelectorAll("[data-viral-pick]").forEach(n=>{n.addEventListener("click",()=>{const o=Number(n.dataset.viralPick),r=ki[o];r&&(t.querySelector("#pikkViralTitle").textContent=r.title,t.querySelector("#pikkViralCreator").textContent=r.artist+" · Watch from the original publisher",t.querySelector("#pikkViralSource").href=r.url,t.querySelector("#pikkViralThumbnail").src=r.thumbnail,t.querySelectorAll("[data-viral-pick]").forEach(c=>{const d=c===n;c.classList.toggle("is-selected",d),c.setAttribute("aria-pressed",String(d))}))})});const s=Array.from(t.querySelectorAll("[data-viral-pick]"));s.forEach((n,o)=>{n.addEventListener("keydown",r=>{if(!["ArrowRight","ArrowLeft","ArrowDown","ArrowUp","Home","End"].includes(r.key))return;r.preventDefault();const c=s.length-1,d=r.key==="Home"?0:r.key==="End"?c:(o+(["ArrowRight","ArrowDown"].includes(r.key)?1:-1)+s.length)%s.length,u=s[d];u.click(),u.focus(),u.scrollIntoView({block:"nearest",inline:"nearest"})})});const a=Array.from(t.querySelectorAll("[data-viral-type]"));function i(n,o=!1){const r=n.dataset.viralType;a.forEach(c=>{const d=c===n;c.setAttribute("aria-selected",String(d)),c.tabIndex=d?0:-1}),t.querySelectorAll("[data-viral-panel]").forEach(c=>{c.hidden=c.dataset.viralPanel!==r}),o&&(n.focus(),n.scrollIntoView({block:"nearest",inline:"nearest"}))}a.forEach((n,o)=>{n.addEventListener("click",()=>i(n)),n.addEventListener("keydown",r=>{if(!["ArrowRight","ArrowLeft","Home","End"].includes(r.key))return;r.preventDefault();const c=a.length-1,d=r.key==="Home"?0:r.key==="End"?c:(o+(r.key==="ArrowRight"?1:-1)+a.length)%a.length;i(a[d],!0)})})}function ia(){G("#/marketplace")}const bw={pending:"Pending",approved:"Approved",rejected:"Rejected"},yw=[{v:"sponsored_post",label:"Sponsored post"},{v:"livestream_promo",label:"Livestream promo"},{v:"affiliate",label:"Affiliate link"},{v:"storefront",label:"Product storefront"}];function kw(){const{brandApps:e,user:t}=_(),s=rm(),a=s.filter(r=>r.active),i=a.length?a.map(r=>`
      <article class="card market-listing" data-id="${l(r.id)}">
        <div class="row wrap">
          <span class="chip">Sponsored</span>
          <span class="chip">${l(r.disclosure||"Paid partnership")}</span>
          <span class="muted spacer" style="text-align:right;font-size:12px">${V(r.at)}</span>
        </div>
        <h3 style="margin:8px 0 4px">${l(r.title)}</h3>
        <p class="muted" style="margin:0 0 6px">${l(r.brand)}</p>
        <p style="margin:0 0 10px;font-size:14px">${l(r.blurb||"")}</p>
        <div class="row wrap">
          ${r.url?`<a class="btn" href="${l(r.url)}" target="_blank" rel="noopener">Visit offer</a>`:""}
          <button class="btn ghost listing-toggle" data-id="${l(r.id)}" data-active="0">Hide · demo</button>
        </div>
      </article>`).join(""):'<div class="card"><p class="muted" style="margin:0">No active sponsored listings yet. Apply as a brand or create a demo listing below.</p></div>',n=e.length?e.map(r=>`
      <div class="card" style="margin:0 0 10px;background:#12121a" data-app="${l(r.id)}">
        <div class="row wrap">
          <strong>${l(r.brand)}</strong>
          <span class="chip">${l(bw[r.status]||r.status)}</span>
          <span class="muted spacer" style="text-align:right">${V(r.at)}</span>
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
          ${yw.map(r=>`<option value="${r.v}">${l(r.label)}</option>`).join("")}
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
  `;return L("Marketplace",o,{lead:"Brand applications & sponsored listings · localStorage demo."})}function ww(e){var t,s;(t=e.querySelector("#mSubmit"))==null||t.addEventListener("click",()=>{var i,n,o,r,c,d,u;const a=am({brand:(i=e.querySelector("#mBrand"))==null?void 0:i.value,contact:(n=e.querySelector("#mContact"))==null?void 0:n.value,email:(o=e.querySelector("#mEmail"))==null?void 0:o.value,budget:(r=e.querySelector("#mBudget"))==null?void 0:r.value,campaign:(c=e.querySelector("#mCampaign"))==null?void 0:c.value,url:(d=e.querySelector("#mUrl"))==null?void 0:d.value,pitch:(u=e.querySelector("#mPitch"))==null?void 0:u.value});if((a==null?void 0:a.error)==="required")return f("Brand and email required");f("Application saved"),ia()}),e.querySelectorAll(".brand-status").forEach(a=>{a.addEventListener("click",()=>{im(a.dataset.id,a.dataset.status),f("Marked "+a.dataset.status),ia()})}),e.querySelectorAll(".brand-to-listing").forEach(a=>{a.addEventListener("click",()=>{const i=a.dataset.brand||"Brand",n=Ko({title:`${i} · sponsored`,brand:i,blurb:a.dataset.pitch||"Sponsored offer from approved brand application.",url:a.dataset.url||"",disclosure:"Paid partnership · TEST MODE",brandAppId:a.dataset.id});if(n!=null&&n.error)return f("Could not create listing");f("Listing published"),ia()})}),(s=e.querySelector("#lCreate"))==null||s.addEventListener("click",()=>{var i,n,o,r,c;const a=Ko({title:(i=e.querySelector("#lTitle"))==null?void 0:i.value,brand:(n=e.querySelector("#lBrand"))==null?void 0:n.value,blurb:(o=e.querySelector("#lBlurb"))==null?void 0:o.value,url:(r=e.querySelector("#lUrl"))==null?void 0:r.value,disclosure:(c=e.querySelector("#lDisc"))==null?void 0:c.value});if((a==null?void 0:a.error)==="required")return f("Title and brand required");f("Listing published"),ia()}),e.querySelectorAll(".listing-toggle").forEach(a=>{a.addEventListener("click",()=>{nm(a.dataset.id,a.dataset.active==="1"),f(a.dataset.active==="1"?"Listing shown":"Listing hidden"),ia()})})}function Sw(e){const t=Array.isArray(e==null?void 0:e.messages)?e.messages:[],s=t.length?t[t.length-1]:null,a=String((e==null?void 0:e.peerName)||(e==null?void 0:e.peerId)||""),i=String((s==null?void 0:s.text)||"").slice(0,80);return`${a} ${i}`.toLowerCase()}function Ju(e,t,s=!1){const a=Math.max(0,Math.trunc(Number(t)||0)),i=Math.min(a,Math.max(0,Math.trunc(Number(e)||0))),n=`conversation${a===1?"":"s"}`;return s?`Showing ${i} of ${a} ${n}`:`${a} ${n}`}function ue(e){G(e||"#/messages")}function $w(e){const t=e.messages||[];if(!t.length)return"No messages yet";const s=t[t.length-1];return(s.priority?"⚡ ":"")+(s.text||"").slice(0,80)}function Ew(){return L("Messages",`<section class="pikk-msg-flow-hero" aria-label="PIKK messages sign-in">
      <span class="pikk-msg-flow-kicker">PIKK CONNECT · PRIVATE MESSAGES</span>
      <h2>Your conversations. <em>Your circle.</em></h2>
      <p>Try DMs, group conversations and the creator messages with a local demo account.</p>
      <span class="chip">TEST MODE · No server messaging</span>
    </section>
    <div class="card pikk-msg-flow-panel">
      <h3>Sign in required</h3>
      <p class="muted">Private DMs, team inbox, and group chats need a local demo account.</p>
      <a class="btn primary" href="#/profile">Sign in</a>
    </div>`,{lead:"Private messaging & team inbox · TEST MODE"})}function xw(e){const t=_r(),s=t.filter(n=>Ai(n)>0),a=_().messagePrefs||{allowDMs:!0,allowRequests:!0},i=t.map(n=>{const o=n.kind==="group",r=!o&&n.peerId==="dbs",c=[o?'<span class="chip">Group</span>':"",r?'<span class="chip">Team</span>':"",n.request?'<span class="chip">Request</span>':"",n.muted?'<span class="chip">Muted</span>':"",n.blocked?'<span class="chip">Blocked</span>':""].filter(Boolean).join(" "),d=Ai(n),u=d?`<span class="chip msg-unread-chip" aria-label="${d} unread">${d}</span>`:"";return`
      <button type="button" class="msg-thread-row${d?" has-unread":""}" data-search="${l(Sw(n))}" data-unread="${d>0}" data-open-thread="${l(n.id)}">
        <div class="pikk-msg-avatar" aria-hidden="true">${l(String(n.peerName||n.peerId||"?").slice(0,1).toUpperCase())}</div>
        <div class="pikk-msg-thread-body"><div class="msg-thread-top">
          <strong>${l(n.peerName||n.peerId)}</strong>
          <span class="muted">${l(V(n.updatedAt||0))}</span>
        </div>
        <div class="msg-thread-preview muted">${l($w(n))}</div>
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
      <p id="pikkMsgResultCount" class="muted" role="status" aria-live="polite" aria-atomic="true" style="margin:8px 0 0;font-size:.875rem">${Ju(t.length,t.length)}</p>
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
  `}function Aw(){return`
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
    <section class="pikk-msg-contact-grid" aria-label="Available demo contacts">${Ka().map(s=>{const a=s.team||Ic(s.id),i=s.team?"Creator message":a?"Message":"Message request";return`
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
  `}function Tw(){return`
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
  `}function Cw(e,{teamPriorityHint:t=!1}={}){const s=_().user,a=e.kind==="group",i=!a&&e.peerId==="dbs",n=!!e.blocked,o=(e.messages||[]).map(d=>`
      <div class="msg-bubble ${d.from===(s==null?void 0:s.id)?"mine":""} ${d.priority?"priority":""}">
        <div class="msg-bubble-meta">
          <strong>${l(d.fromName||d.from)}</strong>
          ${d.priority?'<span class="chip priority-chip">Priority</span>':""}
          <span class="muted">${l(V(d.at))}</span>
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
          ${a?"":yo("data-report-category")}
          <button type="button" class="btn ghost danger pikk-safety-tap" data-flag="report">Report</button>
        </div>
        ${!a&&!Aa(e)?'<p class="muted msg-device-only-note" style="font-size:12px;margin:6px 0 0">Demo contact · Report and Block save on this device only — not sent to PIKK moderators.</p>':""}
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
  `}function Pw(e=[]){return e.length?e.map(t=>{const s=t.peer_display_name||t.peer_handle||"PIKK user",a=t.last_message||"No messages yet",i=t.last_message_at||t.created_at;return`<button type="button" class="msg-thread-row persistent-msg-row" data-open-remote-thread="${l(t.id)}">
      <div class="pikk-msg-avatar" aria-hidden="true">${l(String(s).slice(0,1).toUpperCase())}</div>
      <div class="pikk-msg-thread-body">
        <div class="msg-thread-top"><strong>${l(s)}</strong><span class="muted">${i?l(V(Date.parse(i))):""}</span></div>
        <div class="msg-thread-preview muted">${l(a.slice(0,100))}</div>
        <div class="msg-thread-chips"><span class="chip">Persistent</span><span class="muted">@${l(t.peer_handle||"user")}</span></div>
      </div>
    </button>`}).join(""):'<div class="msg-empty"><p class="muted">No persistent conversations yet.</p><a class="btn primary" href="#/messages?view=new">Start a chat</a></div>'}function Fl(e,t=""){var o,r,c;const s=e==null?void 0:e.conversation,a=(e==null?void 0:e.messages)||[];if(!s)return'<div class="card muted">Conversation not found.</div>';const i=((o=s.peer)==null?void 0:o.display_name)||((r=s.peer)==null?void 0:r.handle)||"PIKK user",n=a.map(d=>{var p;const u=d.sender_id===t;return`<div class="msg-bubble ${u?"mine":""}">
      <div class="msg-bubble-meta"><strong>${u?"You":"@"+l(d.sender_handle||((p=s.peer)==null?void 0:p.handle)||"user")}</strong><span class="muted">${l(V(Date.parse(d.created_at)))}</span></div>
      <div class="msg-bubble-text">${l(d.body)}</div>
    </div>`}).join("");return`<section class="pikk-msg-flow-hero pikk-msg-flow-hero-thread"><span class="pikk-msg-flow-kicker">PIKK CONNECT · DIRECT MESSAGES</span><h2>${l(i)}</h2><p>Persistent private conversation stored on PIKK.</p><span class="chip">Backend message thread</span></section>
    <div class="card msg-thread-head pikk-msg-flow-panel"><button type="button" class="btn ghost" data-remote-inbox>← Inbox</button><h3 style="margin:10px 0 0">${l(i)}</h3>${(c=s.peer)!=null&&c.handle?`<div class="row wrap" style="margin-top:8px"><button type="button" class="btn ghost pikk-safety-tap" data-remote-flag="block" data-peer-handle="${l(s.peer.handle)}">Block</button>${yo("data-report-category")}<button type="button" class="btn ghost danger pikk-safety-tap" data-remote-flag="report" data-peer-handle="${l(s.peer.handle)}">Report</button></div>`:""}</div>
    <div class="card msg-thread-card pikk-msg-flow-panel">
      <div class="msg-thread" id="remoteMsgThread">${n||'<p class="muted">No messages yet — say hi.</p>'}</div>
      <div class="msg-composer"><input id="remoteMsgInput" placeholder="Message…" maxlength="4000" /><button type="button" class="btn primary" id="remoteMsgSend">Send</button></div>
    </div>`}function Iw(e,t){var i,n,o;if(!t)return L("Messages",'<section class="pikk-msg-flow-hero"><span class="pikk-msg-flow-kicker">PIKK CONNECT · PRIVATE MESSAGES</span><h2>Your conversations.</h2><p>Sign in with your PIKK account to use persistent private messages.</p><span class="chip">Backend messaging</span></section><div class="card"><a class="btn primary" href="#/profile">Sign in</a></div>',{lead:"Persistent private messaging"});const s=((i=e==null?void 0:e.query)==null?void 0:i.view)||"",a=((n=e==null?void 0:e.query)==null?void 0:n.t)||"";if(a)return L("Messages",`<div id="persistentMessageThread" data-thread-id="${l(a)}"><div class="card muted">Loading conversation…</div></div>`,{lead:"Persistent private messaging"});if(s==="new"){const r=((o=e==null?void 0:e.query)==null?void 0:o.handle)||"";return L("Messages",`<section class="pikk-msg-flow-hero"><span class="pikk-msg-flow-kicker">PIKK CONNECT · NEW CONVERSATION</span><h2>Start a private chat.</h2><p>Enter the PIKK username you want to message.</p><span class="chip">Verified accounts only</span></section><div class="card pikk-msg-flow-panel"><button type="button" class="btn ghost" data-remote-inbox>← Inbox</button><form id="remoteNewChatForm" style="margin-top:12px"><div class="field"><label for="remotePeerHandle">PIKK username</label><input id="remotePeerHandle" name="handle" maxlength="30" pattern="[A-Za-z0-9_]{3,30}" autocomplete="off" required placeholder="username" value="${l(r)}" /></div><button class="btn primary" type="submit">Start conversation</button></form></div>`,{lead:"Persistent private messaging"})}return L("Messages",'<section class="pikk-messages-hero"><div><p class="kicker">PIKK CONNECT · MESSAGES</p><h2>Your conversations.</h2><p>Private messages tied to your PIKK account.</p></div><span class="pikk-messages-hero-mark" aria-hidden="true">✉</span></section><div class="pikk-msg-tools"><div class="pikk-msg-tool-actions"><a class="btn primary" href="#/messages?view=new">+ New chat</a></div></div><div class="card"><h3>Inbox</h3><div class="msg-inbox" id="persistentMsgInbox"><p class="muted">Loading conversations…</p></div></div>',{lead:"Persistent private messaging · backend stored"})}async function Qu(e){var i,n,o,r,c,d;const t=_().user;if(!t)return;e.querySelectorAll("[data-remote-inbox]").forEach(u=>u.addEventListener("click",()=>ue("#/messages")));const s=e.querySelector("#persistentMsgInbox");if(s)try{const u=await _t.list();s.innerHTML=Pw(u.conversations||[]),s.querySelectorAll("[data-open-remote-thread]").forEach(p=>p.addEventListener("click",()=>ue("#/messages?t="+encodeURIComponent(p.dataset.openRemoteThread))))}catch(u){s.innerHTML=(u==null?void 0:u.status)===401?'<p class="muted">Your session expired. <a href="#/profile">Sign in again</a>.</p>':`<p class="muted">Could not load messages: ${l((u==null?void 0:u.message)||"Unknown error")}</p>`}(i=e.querySelector("#remoteNewChatForm"))==null||i.addEventListener("submit",async u=>{u.preventDefault();const p=u.currentTarget.elements.handle.value.trim();if(p)try{const m=await _t.start(p);ue("#/messages?t="+encodeURIComponent(m.conversation.id))}catch(m){f((m==null?void 0:m.code)==="email_unverified"?"Verify your email before starting messages":(m==null?void 0:m.message)||"Could not start conversation")}});const a=e.querySelector("#persistentMessageThread");if(a){const u=a.dataset.threadId;try{const p=await _t.get(u);a.innerHTML=Fl(p,t.id),await _t.markRead(u).catch(()=>{}),(n=a.querySelector("[data-remote-inbox]"))==null||n.addEventListener("click",()=>ue("#/messages"));const m=((r=(o=p==null?void 0:p.conversation)==null?void 0:o.peer)==null?void 0:r.handle)||"";a.querySelectorAll("[data-remote-flag]").forEach(b=>b.addEventListener("click",()=>{var y;return wa(b.dataset.remoteFlag==="block"?"block":"report",m,{category:((y=a.querySelector("[data-report-category]"))==null?void 0:y.value)||""})}));const g=async()=>{var k;const b=a.querySelector("#remoteMsgInput"),y=(k=b==null?void 0:b.value)==null?void 0:k.trim();if(!y)return f("Type a message");try{await _t.send(u,y);const S=await _t.get(u);a.innerHTML=Fl(S,t.id),Qu(e),f("Sent")}catch(S){f((S==null?void 0:S.code)==="email_unverified"?"Verify your email before sending messages":(S==null?void 0:S.message)||"Could not send")}};(c=a.querySelector("#remoteMsgSend"))==null||c.addEventListener("click",g),(d=a.querySelector("#remoteMsgInput"))==null||d.addEventListener("keydown",b=>{b.key==="Enter"&&(b.preventDefault(),g())});const v=a.querySelector("#remoteMsgThread");v&&(v.scrollTop=v.scrollHeight)}catch(p){a.innerHTML=(p==null?void 0:p.status)===404?'<div class="card muted">Conversation not found or unavailable.</div>':`<div class="card muted">Could not load conversation: ${l((p==null?void 0:p.message)||"Unknown error")}</div>`}}}function Mw(e){var o,r,c;const t=_().user;if(gn())return Iw(e,t);if(!t)return Ew();Ka(),Or();const s=((o=e==null?void 0:e.query)==null?void 0:o.view)||"",a=((r=e==null?void 0:e.query)==null?void 0:r.t)||"",i=((c=e==null?void 0:e.query)==null?void 0:c.priority)==="1";let n;if(a){const d=Pc(a);d?n=Cw(d,{teamPriorityHint:i&&d.peerId==="dbs"}):n='<div class="card"><p class="muted">Thread not found.</p><button type="button" class="btn" id="msgBackInbox">← Inbox</button></div>'}else s==="new"?n=Aw():s==="team"?n=Tw():n=xw();return L("Messages",n,{lead:"DMs, group chats, and creator messages · TEST MODE"})}function Lw(e,t,{go:s=ue}={}){e.querySelectorAll("[data-flag]").forEach(a=>{a.addEventListener("click",()=>{var n;if(!t)return;const i=a.dataset.flag;if(i==="mute"){const o=Pn(t.id,{muted:!t.muted});f(o.muted?"Muted":"Unmuted")}else if(i==="block")Pn(t.id,{blocked:!t.blocked}).blocked?wa("block",Aa(t)):f("Unblocked on this device");else if(i==="report"){const o=((n=e.querySelector("[data-report-category]"))==null?void 0:n.value)||"";if(!o){wa("report","",{category:o});return}Pn(t.id,{report:!0}),wa("report",Aa(t),{category:o})}s("#/messages?t="+encodeURIComponent(t.id))})})}function Dw(e){var d,u,p,m,g,v,b,y,k,S,$,w,P,T,C,E,R;const t=_().user;if(gn()){Qu(e);return}if(!t)return;const s=()=>ue("#/messages");(d=e.querySelector("#msgBackInbox"))==null||d.addEventListener("click",s),(u=e.querySelector("#msgMarkAllRead"))==null||u.addEventListener("click",()=>{const x=_r().filter(O=>Ai(O)>0);x.length&&(x.forEach(O=>jo(O.id)),f(`${x.length} conversation${x.length===1?"":"s"} marked read`),ue("#/messages"))}),(p=e.querySelector("#msgNewChat"))==null||p.addEventListener("click",()=>ue("#/messages?view=new")),(m=e.querySelector("#pikkNewChatTop"))==null||m.addEventListener("click",()=>ue("#/messages?view=new"));const a=()=>{var J,j;const x=String(((J=e.querySelector("#pikkMsgSearch"))==null?void 0:J.value)||"").trim().toLowerCase(),O=!!((j=e.querySelector("#pikkMsgUnreadOnly"))!=null&&j.checked);let K=0;e.querySelectorAll("#msgInbox [data-open-thread]").forEach(H=>{const he=!x||String(H.dataset.search||"").includes(x),W=!O||H.dataset.unread==="true";H.hidden=!(he&&W),H.hidden||K++});const I=e.querySelectorAll("#msgInbox [data-open-thread]").length,N=e.querySelector("#pikkMsgResultCount");N&&(N.textContent=Ju(K,I,!!(x||O)));const B=e.querySelector("#pikkMsgNoResults");B&&(B.textContent=O?x?"No unread conversations match your search.":"No unread conversations.":"No conversations match your search.",B.hidden=K>0||!x&&!O);const U=e.querySelector("#pikkMsgClearFilters");U&&(U.hidden=!x&&!O)};(g=e.querySelector("#pikkMsgClearFilters"))==null||g.addEventListener("click",()=>{const x=e.querySelector("#pikkMsgSearch"),O=e.querySelector("#pikkMsgUnreadOnly");x&&(x.value=""),O&&(O.checked=!1),a(),x==null||x.focus()});const i=e.querySelector("#pikkMsgSearch");i==null||i.addEventListener("input",a),i==null||i.addEventListener("keydown",x=>{x.key!=="Escape"||!i.value||(x.preventDefault(),x.stopPropagation(),i.value="",a())}),(v=e.querySelector("#pikkMsgUnreadOnly"))==null||v.addEventListener("change",a),(b=e.querySelector("#msgEmptyNew"))==null||b.addEventListener("click",()=>ue("#/messages?view=new")),(y=e.querySelector("#msgOpenTeam"))==null||y.addEventListener("click",()=>ue("#/messages?view=team")),(k=e.querySelector("#pikkGroupTop"))==null||k.addEventListener("click",()=>{var x;return(x=e.querySelector("#msgOpenGroup"))==null?void 0:x.click()}),(S=e.querySelector("#msgOpenGroup"))==null||S.addEventListener("click",()=>{const x=dm();if(x!=null&&x.error){f("Sign in required");return}f("Opened DBS Fans"),ue("#/messages?t="+encodeURIComponent(x.id))}),($=e.querySelector("#msgTeamFree"))==null||$.addEventListener("click",()=>{const x=ka("dbs","DatBoiSkeet");if(x.error)return f("Sign in required");ue("#/messages?t="+encodeURIComponent(x.id))}),(w=e.querySelector("#msgTeamPriority"))==null||w.addEventListener("click",()=>{const x=ka("dbs","DatBoiSkeet");if(x.error)return f("Sign in required");ue("#/messages?t="+encodeURIComponent(x.id)+"&priority=1")}),e.querySelectorAll("[data-start-peer]").forEach(x=>{x.addEventListener("click",()=>{const O=x.dataset.startPeer,K=x.dataset.peerName||O;if(O==="dbs"){ue("#/messages?view=team");return}const I=ka(O,K,{peerHandle:x.dataset.peerHandle||""});if(I.error)return f("Sign in required");I.request&&f("Request thread created · demo"),ue("#/messages?t="+encodeURIComponent(I.id))})}),e.querySelectorAll("[data-open-thread]").forEach(x=>{x.addEventListener("click",()=>{ue("#/messages?t="+encodeURIComponent(x.dataset.openThread))})}),(P=e.querySelector("#msgPrefDMs"))==null||P.addEventListener("change",x=>{Fo({allowDMs:!!x.target.checked}),f(x.target.checked?"DMs allowed":"DMs disabled (stub)")}),(T=e.querySelector("#msgPrefRequests"))==null||T.addEventListener("change",x=>{Fo({allowRequests:!!x.target.checked}),f(x.target.checked?"Requests allowed":"Requests disabled (stub)")});const n=new URLSearchParams(location.hash.split("?")[1]||"").get("t"),o=n?Pc(n):null;o&&jo(o.id),Lw(e,o);const r=x=>{if(!o)return;const O=e.querySelector("#msgInput"),K=(O==null?void 0:O.value)||"";let I;if(o.kind==="group"?I=um(o.id,K):I=lm(o.peerId,o.peerName,K,{priority:!!x}),(I==null?void 0:I.error)==="empty")return f("Type a message");if(I!=null&&I.error)return f("Could not send");f(x?"Priority sent · TEST MODE $2.99 not charged":"Sent"),ue("#/messages?t="+encodeURIComponent(o.id))};(C=e.querySelector("#msgSend"))==null||C.addEventListener("click",()=>r(!1)),(E=e.querySelector("#msgSendPriority"))==null||E.addEventListener("click",()=>r(!0)),(R=e.querySelector("#msgInput"))==null||R.addEventListener("keydown",x=>{x.key==="Enter"&&(x.preventDefault(),r(!1))});const c=e.querySelector("#msgThread");c&&(c.scrollTop=c.scrollHeight)}const Ul=Object.freeze({releases:!0,lives:!0,messages:!0,quietHours:!1}),as=Object.freeze([{key:"releases",title:"New music releases",detail:"Keep track of new DatBoiSkeet music and official drops.",group:"discover"},{key:"lives",title:"Livestreams",detail:"Choose whether you want live-session updates.",group:"discover"},{key:"messages",title:"Messages",detail:"Control conversation notification preferences.",group:"social"},{key:"quietHours",title:"Quiet hours",detail:"Save your preference for a quieter experience.",group:"social"}]);function Gl(e,t){const s=!!t[e.key];return`<label class="pikk-notif-row" for="pikk-notif-${e.key}">
    <span class="pikk-notif-row-copy"><strong>${e.title}</strong><small>${e.detail}</small></span>
    <input id="pikk-notif-${e.key}" type="checkbox" data-k="${e.key}" ${s?"checked":""} />
  </label>`}function _w(){const e=_().notifications||{},t=as.filter(s=>!!e[s.key]).length;return L("Notifications",`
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
          ${as.filter(s=>s.group==="discover").map(s=>Gl(s,e)).join("")}
        </section>
        <section class="pikk-notif-panel" aria-labelledby="pikkNotifSocialTitle">
          <div class="pikk-notif-panel-head"><span class="pikk-notif-panel-icon" aria-hidden="true">✉</span><div><span class="pikk-notif-kicker">YOUR SPACE</span><h3 id="pikkNotifSocialTitle">Social &amp; Focus</h3></div></div>
          ${as.filter(s=>s.group==="social").map(s=>Gl(s,e)).join("")}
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
    </div>`,{lead:"Music, live and social preferences · browser-local demo."})}function Ow(e){var a,i,n;const t=e.querySelector("#notifPrefs");if(!t)return;const s=o=>{const r=["releases","lives","messages"];Tn(Object.fromEntries(r.map(m=>[m,o]))),t.querySelectorAll("input[data-k]").forEach(m=>{r.includes(m.dataset.k)&&(m.checked=o)});const c=_().notifications||{},d=as.filter(m=>!!c[m.key]).length,u=t.querySelector("#pikkNotifEnabled");u&&(u.textContent=`${d} of 4`);const p=t.querySelector("#pikkNotifStatus");p&&(p.textContent=o?"Music, live and message preferences resumed on this device. Real push delivery is not connected.":"Music, live and message preferences paused on this device. Real push delivery is not connected."),f(o?"Alerts resumed":"Alerts paused")};(a=t.querySelector("#pikkNotifPause"))==null||a.addEventListener("click",()=>s(!1)),(i=t.querySelector("#pikkNotifResume"))==null||i.addEventListener("click",()=>s(!0)),(n=t.querySelector("#pikkNotifReset"))==null||n.addEventListener("click",()=>{Tn(Ul),t.querySelectorAll("input[data-k]").forEach(c=>{c.checked=Ul[c.dataset.k]});const o=t.querySelector("#pikkNotifEnabled");o&&(o.textContent="3 of 4");const r=t.querySelector("#pikkNotifStatus");r&&(r.textContent="Notification preferences restored to defaults on this device."),f("Defaults restored")}),t.querySelectorAll("input[data-k]").forEach(o=>{o.addEventListener("change",()=>{const r=o.dataset.k;if(!as.some(m=>m.key===r))return;Tn({[r]:o.checked});const c=_().notifications||{},d=as.filter(m=>!!c[m.key]).length,u=t.querySelector("#pikkNotifEnabled");u&&(u.textContent=`${d} of 4`);const p=t.querySelector("#pikkNotifStatus");p&&(p.textContent=`${as.find(m=>m.key===r).title} preference saved on this device.`),f("Preference saved")})})}function Qt(){G("#/wallet")}function Y(e){return"$"+Number(e||0).toFixed(2)}function ii(e){return Number(e||0).toLocaleString()}const qw={pending:"Pending",completed:"Completed",rejected:"Rejected"};function Rw(){const{wallet:e,user:t,coins:s}=_(),a=e||{balance:0,history:[]},i=Xi(),n=[...(s==null?void 0:s.history)||[]].slice(0,10),o=Jp(),r=Ta(),c=Nr().filter(E=>E.count>0),d=xc(t==null?void 0:t.id),u=[...a.history||[]].slice(-12).reverse(),p=[...r.earnings||[]].slice(0,20),m=r.payouts||[],g=m.find(E=>E.status==="pending"),v=!g&&r.available>=r.threshold,b=r.verification==="demo_verified",y=u.length>0?`<ul class="list-plain">${u.map(E=>`<li>
          <span>${l(E.note||"Entry")}<br/><span class="muted" style="font-size:12px">${V(E.at)}</span></span>
          <strong style="color:${Number(E.amount)>=0?"var(--ok,#6dffb0)":"inherit"}">${Number(E.amount)>=0?"+":""}${Y(E.amount)}</strong>
        </li>`).join("")}</ul>`:'<p class="muted" style="margin:0">No fan USD credit activity yet.</p>',k=o.map(E=>{const R=`pack_${E.coins}`;return`<button type="button" class="card coin-pack-btn" data-coins="${E.coins}" id="${l(R)}" style="text-align:left;cursor:pointer;margin:0;padding:12px;border:1px solid rgba(255,255,255,.08);background:#12121a">
        <div style="font-size:20px;font-weight:900">${ii(E.coins)} <span class="muted" style="font-size:13px;font-weight:600">coins</span></div>
        <div class="muted" style="font-size:13px;margin-top:4px">${Y(E.usd)} · TEST MODE</div>
        <div style="margin-top:8px"><span class="chip">Buy · demo credit</span></div>
      </button>`}).join(""),S=n.length>0?`<ul class="list-plain">${n.map(E=>{const R=Number(E.amount)||0;return`<li>
          <span>${l(E.note||"Coins")}<br/><span class="muted" style="font-size:12px">${V(E.at)}</span></span>
          <strong style="color:${R>=0?"var(--ok,#6dffb0)":"inherit"}">${R>=0?"+":""}${ii(R)}</strong>
        </li>`}).join("")}</ul>`:'<p class="muted" style="margin:0">No coin purchases or gifts yet. Buy a pack below for Live gifts.</p>',$=d.length>0?`<ul class="list-plain">${d.slice(0,8).map(E=>`<li>
          <span>
            <strong>${l(E.note||E.label||"Live gift")}</strong>
            <span class="chip">80/20 NET</span>
            ${E.giftSlug?`<span class="chip">${l(E.giftSlug)}</span>`:""}
            <br/><span class="muted" style="font-size:12px">gross ${Y(E.gross)} · fees ${Y(E.fees)} · net ${Y(E.net)} · ${V(E.at)}</span>
          </span>
          <span style="text-align:right;font-size:13px">
            <strong>${Y(E.creatorShare)}</strong><br/>
            <span class="muted">PIKK ${Y(E.dbsShare)}</span>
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
          ${c.map(E=>`<tr style="border-top:1px solid rgba(255,255,255,.06)">
            <td style="padding:8px 4px"><strong>${l(E.label)}</strong><br/><span class="muted" style="font-size:11px">${E.creatorPct}/${E.dbsPct} · ${E.count} line${E.count===1?"":"s"}</span></td>
            <td style="padding:8px 4px">${Y(E.gross)}</td>
            <td style="padding:8px 4px">${Y(E.fees)}</td>
            <td style="padding:8px 4px">${Y(E.net)}</td>
            <td style="padding:8px 4px"><strong>${Y(E.creatorShare)}</strong></td>
            <td style="padding:8px 4px">${Y(E.dbsShare)}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
    <p class="muted" style="font-size:12px;margin:8px 0 0">Default fees = demo 2.9% + $0.30. <strong>Live catalog gifts (t185u)</strong> treat listed USD as NET (fees $0) then 80/20. Seeded rows labeled in ledger.</p>`:'<p class="muted" style="margin:0">No creator earnings yet. Load demo earnings or receive Live tips/gifts.</p>',P=p.length>0?`<ul class="list-plain">${p.map(E=>`<li>
          <span>
            <strong>${l(E.label)}</strong>
            ${E.payoutId?'<span class="chip">In payout</span>':'<span class="chip">Open</span>'}
            ${E.source==="seed"?'<span class="chip">Demo seed</span>':""}
            ${E.source==="live_gift"?'<span class="chip">Coin gift</span>':""}
            <br/><span class="muted" style="font-size:12px">${l(E.note)} · ${V(E.at)}</span>
          </span>
          <span style="text-align:right;font-size:13px">
            <strong>${Y(E.creatorShare)}</strong><br/>
            <span class="muted">gross ${Y(E.gross)}</span>
          </span>
        </li>`).join("")}</ul>`:"",T=m.length>0?m.map(E=>`<div class="card" style="margin:0 0 10px;background:#12121a" data-payout="${l(E.id)}">
        <div class="row wrap">
          <strong>${Y(E.amount)}</strong>
          <span class="chip">${l(qw[E.status]||E.status)}</span>
          <span class="muted spacer" style="text-align:right;font-size:12px">${V(E.at)}</span>
        </div>
        <p class="muted" style="margin:6px 0;font-size:12px">${l(E.note||"Payout")} · ${(E.earningIds||[]).length} earning line(s)</p>
        ${E.status==="pending"?`<div class="row wrap">
                <button class="btn primary payout-status" data-id="${l(E.id)}" data-status="completed">Mark completed · demo</button>
                <button class="btn ghost payout-status" data-id="${l(E.id)}" data-status="rejected">Reject · release hold</button>
              </div>`:E.reviewedAt?`<p class="muted" style="margin:0;font-size:12px">Reviewed ${V(E.reviewedAt)}</p>`:""}
      </div>`).join(""):'<p class="muted">No payout requests yet.</p>',C=`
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
        <div class="pikk-wallet-metric"><span>Gift coins</span><strong>${ii(i)}</strong><small>Live gifting · demo</small></div>
        <div class="pikk-wallet-metric"><span>Fan USD credits</span><strong>${Y(a.balance)}</strong><small>Tips and requests · demo</small></div>
        <div class="pikk-wallet-metric"><span>Creator available</span><strong>${Y(r.available)}</strong><small>Eligible balance · demo</small></div>
        <div class="pikk-wallet-metric"><span>Creator on hold</span><strong>${Y(r.holds)}</strong><small>Payout review · demo</small></div>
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
      <div style="font-size:32px;font-weight:900;margin-top:8px">${ii(i)} <span class="muted" style="font-size:16px;font-weight:600">coins</span></div>
      <p class="muted" style="margin:4px 0 12px">≈ ${Y(i*.02)} · stored in <code>dbs_v1.coins</code> (not USD <code>wallet</code>). Used for Live gift tray.</p>
      <h4 style="margin:0 0 8px;font-size:14px">Buy coin pack</h4>
      <div class="grid-2" style="gap:10px">${k}</div>
      <p class="muted" style="font-size:12px;margin:10px 0 0">No discounts · packs ${Ji.map(E=>`${E.coins}/$${E.usd}`).join(" · ")}. Demo credit only — no payment processor.</p>
      <h4 style="margin:16px 0 8px;font-size:14px">Recent coin activity</h4>
      ${S}
      <div class="row wrap" style="margin-top:12px">
        <a class="btn ghost" href="#/live">Go to Live · send gifts</a>
        <a class="btn ghost" href="#/earnings?cat=gifts">Gift earnings</a>
      </div>
    </div>

    <div class="card">
      <h3>Fan spendable USD credits</h3>
      <div style="font-size:32px;font-weight:900">${Y(a.balance)}</div>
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
          <div style="font-size:28px;font-weight:900">${Y(r.available)}</div>
        </div>
        <div>
          <p class="muted" style="margin:0;font-size:12px">Holds / in review</p>
          <div style="font-size:28px;font-weight:900">${Y(r.holds)}</div>
        </div>
      </div>
      <div class="row wrap" style="margin-top:10px">
        <span class="chip">Threshold ${Y(r.threshold)}</span>
        <span class="chip">Holds / refunds · demo</span>
        ${g?'<span class="chip">Payout pending</span>':""}
      </div>
      <div class="row wrap" style="margin-top:12px">
        <button class="btn primary" id="cwPayout" ${v?"":"disabled"}>Request payout · TEST MODE</button>
        <button class="btn" id="cwSeed">${(r.earnings||[]).length?"Reload demo earnings":"Load demo earnings"}</button>
        <a class="btn ghost" href="#/earnings">Earnings overview</a>
      </div>
      ${v?'<p class="muted" style="margin:10px 0 0;font-size:12px">Moves available → holds and locks those earning lines until completed or rejected.</p>':`<p class="muted" style="margin:10px 0 0;font-size:12px">${g?"Finish or reject the pending payout before requesting another (anti double-payout).":`Need at least ${Y(r.threshold)} available · currently ${Y(r.available)}.`}</p>`}
      <p class="chip" style="margin-top:10px">Signed in as ${l((t==null?void 0:t.username)||"guest")}</p>
    </div>

    <div class="card" id="wallet-gift-earnings">
      <h3>Live gift earnings · creator view</h3>
      <p class="muted" style="margin:0 0 10px;font-size:13px">80% creator / 20% PIKK on NET catalog gifts. Not shown on Live / gift tray.</p>
      ${$}
    </div>

    <div class="card">
      <h3>Earnings breakdown</h3>
      <p class="muted" style="margin:0 0 10px">Gifts, tips, subscriptions, referrals, Clippers, sponsorships, merch/affiliate — gross → fees → net → creator% / PIKK%.</p>
      ${w}
      ${P?`<h4 style="margin:16px 0 8px;font-size:14px">Ledger (recent)</h4>${P}`:""}
    </div>

    <div class="card">
      <h3>Payout history</h3>
      <p class="muted" style="margin:0 0 10px">On-device demo approve / reject. Completed funds leave holds; rejected releases hold and untags earnings.</p>
      ${T}
    </div>
    </div>
  `;return L("Wallet & Payouts",C,{lead:"Creator Wallet & Payout Center · gift coins + fan USD · TEST MODE."})}function Nw(e){var t,s,a,i,n;e.querySelectorAll(".coin-pack-btn").forEach(o=>{o.addEventListener("click",()=>{const r=Number(o.dataset.coins),c=Ec(r);if((c==null?void 0:c.error)==="bad_package")return f("Unknown pack");if(c!=null&&c.error)return f("Could not buy coins");f(`+${r.toLocaleString()} coins · TEST MODE`),Qt()})}),(t=e.querySelector("#fanCredit5"))==null||t.addEventListener("click",()=>{Xn(5,"Demo credit +$5"),f("+$5 fan credits"),Qt()}),(s=e.querySelector("#fanCredit25"))==null||s.addEventListener("click",()=>{Xn(25,"Demo credit +$25"),f("+$25 fan credits"),Qt()}),(a=e.querySelector("#cwSeed"))==null||a.addEventListener("click",()=>{const o=(Ta().earnings||[]).length>0,r=Lc({force:!0});f(o?"Demo earnings reloaded":`Loaded ${r.seeded||0} demo lines`),Qt()}),(i=e.querySelector("#cwPayout"))==null||i.addEventListener("click",()=>{const o=hm();if((o==null?void 0:o.error)==="pending_exists")return f("Payout already pending");if((o==null?void 0:o.error)==="below_threshold")return f("Below payout threshold");if(o!=null&&o.error)return f("Could not request payout");f("Payout requested · held"),Qt()}),(n=e.querySelector("#cwVerify"))==null||n.addEventListener("click",()=>{const r=Ta().verification!=="demo_verified";gm(r),f(r?"Demo verified":"Verification cleared"),Qt()}),e.querySelectorAll(".payout-status").forEach(o=>{o.addEventListener("click",()=>{const r=fm(o.dataset.id,o.dataset.status);if(r!=null&&r.error)return f("Could not update payout");f("Payout "+o.dataset.status),Qt()})})}function Vl(e){G(e||"#/earnings")}function le(e){return"$"+Number(e||0).toFixed(2)}const Xu=[{id:"all",label:"All"},{id:"gifts",label:"Gifts"},{id:"tips",label:"Tips"},{id:"subscriptions",label:"Subscriptions"},{id:"clippers",label:"Clippers"},{id:"referrals",label:"Referrals"},{id:"sponsorships",label:"Sponsorships"},{id:"merch",label:"Merch"}];function Zu(){var t;const e=(((t=De().query)==null?void 0:t.cat)||"all").toLowerCase();return Xu.some(s=>s.id===e)?e:"all"}function Bw(e){return(e||[]).reduce((t,s)=>(t.gross+=Number(s.gross)||0,t.fees+=Number(s.fees)||0,t.net+=Number(s.net)||0,t.creatorShare+=Number(s.creatorShare)||0,t.dbsShare+=Number(s.dbsShare)||0,t),{gross:0,fees:0,net:0,creatorShare:0,dbsShare:0})}function na(e){return Math.round(Number(e)*100)/100}function Kw(){const e=Ta(),t=mm(),s=Zu(),a=[...e.earnings||[]].sort((b,y)=>(y.at||0)-(b.at||0)),i=s==="all"?a:a.filter(b=>b.category===s||s==="subscriptions"&&b.category==="paid_content"),n=Bw(a),o=Nr(),r=xc(),c=s==="gifts"?`<div class="card" style="margin:0 0 12px;background:#12121a">
      <div class="row wrap">
        <span class="chip">t185u · catalog gifts</span>
        <span class="chip">80% creator / 20% PIKK · NET</span>
        <span class="chip">TEST MODE · listed USD = net</span>
      </div>
      <p class="muted" style="margin:8px 0 0;font-size:13px">Coin gifts from Live use <code>sendLiveGift</code> → creator earnings here. Viewers on Live / gift tray never see this split. ${r.length?`${r.length} gift line(s) on device.`:"Send a catalog gift on an active Live to populate."}</p>
    </div>`:"",d=Xu.map(b=>{const y=b.id==="all"?"#/earnings":`#/earnings?cat=${b.id}`,k=b.id==="all"?a.length:a.filter($=>$.category===b.id||b.id==="subscriptions"&&$.category==="paid_content").length,S=s===b.id;return`<a class="chip earn-filter${S?" active":""}" href="${y}" data-cat="${l(b.id)}" style="${S?"outline:1px solid var(--accent,#6dffb0);font-weight:700":""}">${l(b.label)}${k?` · ${k}`:""}</a>`}).join(""),u=Object.entries(t).map(([b,y])=>`<tr style="border-top:1px solid rgba(255,255,255,.06)">
        <td style="padding:8px 4px"><strong>${l(y.label)}</strong><br/><span class="muted" style="font-size:11px">${l(b)}</span></td>
        <td style="padding:8px 4px">${y.creatorPct}%</td>
        <td style="padding:8px 4px">${y.dbsPct}%</td>
      </tr>`).join(""),p=Object.entries(t).map(([b,y])=>`<option value="${l(b)}">${l(y.label)}</option>`).join(""),m=o.filter(b=>b.count>0).length>0?`<div style="overflow-x:auto;margin-top:8px">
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
            <td style="padding:8px 4px">${le(b.gross)}</td>
            <td style="padding:8px 4px">${le(b.fees)}</td>
            <td style="padding:8px 4px">${le(b.net)}</td>
            <td style="padding:8px 4px"><strong>${le(b.creatorShare)}</strong></td>
            <td style="padding:8px 4px">${le(b.dbsShare)}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>`:"",g=i.length>0?`<ul class="list-plain">${i.map(b=>`<li style="align-items:flex-start">
          <span style="flex:1;min-width:0">
            <strong>${l(b.label||b.category)}</strong>
            ${b.payoutId?'<span class="chip">In payout</span>':'<span class="chip">Open</span>'}
            ${b.source==="seed"?'<span class="chip">Demo seed</span>':""}
            <br/><span class="muted" style="font-size:12px">${l(b.note||"")} · ${V(b.at)}</span>
            <br/><span class="muted" style="font-size:11px">gross ${le(b.gross)} → fees ${le(b.fees)} → net ${le(b.net)} · creator ${b.creatorPct}% / PIKK ${b.dbsPct}%</span>
          </span>
          <span style="text-align:right;font-size:13px;white-space:nowrap">
            <strong>${le(b.creatorShare)}</strong><br/>
            <span class="muted">PIKK ${le(b.dbsShare)}</span>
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
          <div style="font-size:26px;font-weight:900">${le(e.available)}</div>
        </div>
        <div>
          <p class="muted" style="margin:0;font-size:12px">Holds / in review</p>
          <div style="font-size:26px;font-weight:900">${le(e.holds)}</div>
        </div>
        <div>
          <p class="muted" style="margin:0;font-size:12px">Lifetime creator share</p>
          <div style="font-size:22px;font-weight:800">${le(na(n.creatorShare))}</div>
        </div>
        <div>
          <p class="muted" style="margin:0;font-size:12px">Lifetime PIKK share</p>
          <div style="font-size:22px;font-weight:800">${le(na(n.dbsShare))}</div>
        </div>
      </div>
      <div class="row wrap" style="margin-top:10px">
        <span class="chip">Lifetime gross ${le(na(n.gross))}</span>
        <span class="chip">Fees ${le(na(n.fees))}</span>
        <span class="chip">Net ${le(na(n.net))}</span>
        <span class="chip">Threshold ${le(e.threshold)}</span>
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
      ${m?`<h4 style="margin:16px 0 0;font-size:14px">Totals by source (this device)</h4>${m}`:""}
    </div>

    <div class="card">
      <h3>Earnings ledger</h3>
      ${c}
      <div class="row wrap" style="margin:0 0 12px;gap:6px">${d}</div>
      ${g}
    </div>

    <div class="card">
      <h3>Record demo earning</h3>
      <p class="muted" style="margin:0 0 10px;font-size:13px">Adds one line via <code>creditCreatorEarning</code> (same shape as Wallet / Live tips). Not a real charge.</p>
      <form id="earnDemoForm" style="display:grid;gap:10px;max-width:420px">
        <div class="field"><label>Category</label><select name="category" id="earnCat">${p}</select></div>
        <div class="field"><label>Gross amount (USD)</label><input name="gross" id="earnGross" type="number" min="0.01" step="0.01" value="10" required /></div>
        <div class="field"><label>Note (optional)</label><input name="note" id="earnNote" type="text" maxlength="120" placeholder="Manual demo earning" /></div>
        <button class="btn primary" type="submit">Record demo earning</button>
      </form>
    </div>
    </div>
  `;return L("Creator Earnings",v,{lead:"Rewards, commissions & ledger · TEST MODE · payouts on Wallet (§27)."})}function jw(e){var t,s;(t=e.querySelector("#earnSeed"))==null||t.addEventListener("click",()=>{const a=(Ta().earnings||[]).length>0,i=Lc({force:!0});f(a?"Demo earnings reloaded":`Loaded ${i.seeded||0} demo lines`),Vl(Hl(Zu()))}),(s=e.querySelector("#earnDemoForm"))==null||s.addEventListener("submit",a=>{var c,d,u;a.preventDefault();const i=((c=e.querySelector("#earnCat"))==null?void 0:c.value)||"tips",n=Number((d=e.querySelector("#earnGross"))==null?void 0:d.value),o=(((u=e.querySelector("#earnNote"))==null?void 0:u.value)||"").trim()||"Manual demo earning";if(!(n>0))return f("Enter a positive gross amount");const r=Rr({category:i,gross:n,note:o,source:"manual_demo"});f(`Recorded ${le(r.creatorShare)} creator share`),Vl(Hl(i))})}function Hl(e){return!e||e==="all"?"#/earnings":`#/earnings?cat=${e}`}function Xt(){G("#/missions")}const zl={song:"Song",album:"Album",video:"Video",live:"Livestream",app:"DBS App",interview:"Interview"};function Fw(e){return"$"+Number(e||0).toFixed(0)}function Uw(e){const t=Number(e)||0;if(!t)return"No deadline";const s=t-Date.now();if(s<0)return`Ended ${Math.ceil(-s/864e5)}d ago`;const a=Math.ceil(s/864e5);return a<=1?"Due today / tomorrow":`${a}d left`}function Gw(e=14){return new Date(Date.now()+e*864e5).toISOString().slice(0,10)}function ni(){const{user:e}=_();if(e)return e;const t=Na("DemoCreator");return f("Signed in as DemoCreator · local demo"),t||_().user}function Vw(){const{user:e}=_(),t=sn().sort((u,p)=>(p.createdAt||0)-(u.createdAt||0)),s=t.filter(u=>u.status==="active"||u.status==="paused"),a=t.filter(u=>u.status==="ended"||u.status==="draft"),i=new Set(t.flatMap(u=>(u.participants||[]).map(p=>p.userId).filter(Boolean))).size,n=t.reduce((u,p)=>u+(p.submissions||[]).length,0),o=u=>{const p=u.fundSource==="third_party"?'<span class="chip">20% management fee · disclosed</span>':'<span class="chip">DBS-funded · marketing expense</span>',m=th(u.id),g=e&&(u.participants||[]).some(S=>S.userId===e.id),v=(u.submissions||[]).filter(S=>e&&S.userId===e.id),b=m.length>0?m.slice(0,8).map((S,$)=>`<tr style="border-top:1px solid rgba(255,255,255,.06)">
              <td style="padding:6px 4px">${$+1}</td>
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
                <br/><span class="muted" style="font-size:11px">${V(S.at)} · Manual review</span>
              </span>
            </li>`).join("")}</ul>`:'<p class="muted" style="margin:8px 0 0;font-size:13px">No proof submissions yet.</p>',k=u.status==="active"?`<div class="row wrap" style="margin-top:10px;gap:8px">
            ${g?`<span class="chip">Joined</span>
                   <button class="btn" data-bump="${l(u.id)}">+5 demo points</button>`:`<button class="btn primary" data-join="${l(u.id)}">Join mission</button>`}
            <button class="btn ghost" data-status="${l(u.id)}" data-next="paused">Pause</button>
            <button class="btn ghost" data-status="${l(u.id)}" data-next="ended">End mission</button>
          </div>
          ${g?`<form class="msn-proof" data-id="${l(u.id)}" style="display:grid;gap:8px;margin-top:12px;max-width:480px">
                  <div class="field"><label>Submit proof (URL or note)</label>
                    <input name="proof" placeholder="https://… or clip description" maxlength="400" required />
                  </div>
                  <button class="btn" type="submit">Submit for review · +10 pts</button>
                </form>`:""}`:u.status==="paused"?`<div class="row wrap" style="margin-top:10px;gap:8px">
              <button class="btn primary" data-status="${l(u.id)}" data-next="active">Resume</button>
              <button class="btn ghost" data-status="${l(u.id)}" data-next="ended">End mission</button>
            </div>`:`<div class="row wrap" style="margin-top:10px"><span class="chip">Archive · ${l(u.status)}</span></div>`;return`<article class="card pikk-mission-card" data-mission="${l(u.id)}">
      <div class="row wrap">
        <span class="chip">${l(zl[u.promoteType]||u.promoteType)}</span>
        <span class="chip">${l(u.status)}</span>
        <span class="chip">Budget ${Fw(u.budget)}</span>
        <span class="chip">${l(Uw(u.deadline))}</span>
        ${p}
        <span class="muted spacer" style="text-align:right;font-size:12px">${V(u.createdAt)}</span>
      </div>
      <h3 style="margin:10px 0 4px">${l(u.title)}</h3>
      <p class="muted" style="margin:0 0 6px;font-size:13px">${l(u.reward||"")}</p>
      <p class="muted" style="margin:0;font-size:12px">
        Fund: <strong>${u.fundSource==="third_party"?"Third-party":"DBS"}</strong>
        ${u.fundSource==="third_party"?" · 20% management fee (disclosed)":" · not a creator commission — marketing expense"}
        · ${(u.participants||[]).length} joined · ${(u.submissions||[]).length} submissions
        ${g?` · your proofs: ${v.length}`:""}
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
              ${Object.entries(zl).map(([u,p])=>`<option value="${u}">${l(p)}</option>`).join("")}
            </select>
          </div>
          <div class="field"><label>Budget (USD)</label><input name="budget" id="msnBudget" type="number" min="0" step="1" value="500" /></div>
        </div>
        <div class="grid-2">
          <div class="field"><label>Deadline</label><input name="deadline" id="msnDeadline" type="date" value="${Gw(14)}" /></div>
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
  `;return L("Missions",d,{lead:"Promotional campaigns · Clippers & creators · TEST MODE (§6)."})}function Hw(e){var t,s,a;(t=e.querySelector("#msnSeed"))==null||t.addEventListener("click",()=>{const i=sn().length>0,n=sh({force:!0});f(i?"Demo missions reloaded":`Loaded ${n.seeded||0} demo missions`),Xt()}),(s=e.querySelector("#msnSignIn"))==null||s.addEventListener("click",()=>{ni(),Xt()}),(a=e.querySelector("#msnCreate"))==null||a.addEventListener("submit",i=>{var m,g,v,b,y,k;i.preventDefault();const n=((m=e.querySelector("#msnTitle"))==null?void 0:m.value)||"",o=((g=e.querySelector("#msnType"))==null?void 0:g.value)||"app",r=Number((v=e.querySelector("#msnBudget"))==null?void 0:v.value)||0,c=((b=e.querySelector("#msnDeadline"))==null?void 0:b.value)||"",d=((y=e.querySelector("#msnFund"))==null?void 0:y.value)||"dbs",u=((k=e.querySelector("#msnReward"))==null?void 0:k.value)||"",p=Jm({title:n,promoteType:o,budget:r,deadline:c,fundSource:d,reward:u,status:"active"});if(p.error)return f("Title required");f(`Mission created · ${p.title}`),Xt()}),e.querySelectorAll("[data-join]").forEach(i=>{i.addEventListener("click",()=>{ni();const n=i.getAttribute("data-join"),o=Xm(n);if(o.error==="signin")return f("Sign in required");if(o.error==="already_joined")return f("Already joined");if(o.error==="not_active")return f("Mission not active");if(o.error)return f("Could not join");f("Joined mission · referral code assigned"),Xt()})}),e.querySelectorAll("[data-bump]").forEach(i=>{i.addEventListener("click",()=>{ni();const n=i.getAttribute("data-bump"),o=eh(n,5);if(o.error)return f(o.error==="not_joined"?"Join first":"Bump failed");f("+5 demo points"),Xt()})}),e.querySelectorAll("[data-status]").forEach(i=>{i.addEventListener("click",()=>{const n=i.getAttribute("data-status"),o=i.getAttribute("data-next");if(Qm(n,o).error)return f("Status update failed");f(`Mission → ${o}`),Xt()})}),e.querySelectorAll("form.msn-proof").forEach(i=>{i.addEventListener("submit",n=>{var d;n.preventDefault(),ni();const o=i.getAttribute("data-id"),r=((d=i.querySelector('[name="proof"]'))==null?void 0:d.value)||"",c=Zm(o,{proof:r});if(c.error==="required")return f("Enter a URL or note");if(c.error==="not_joined")return f("Join first");if(c.error==="not_active")return f("Mission not active");if(c.error)return f("Submit failed");f("Proof submitted · pending manual review · +10 pts"),Xt()})})}const zw="AL:Alabama,AK:Alaska,AZ:Arizona,AR:Arkansas,CA:California,CO:Colorado,CT:Connecticut,DE:Delaware,FL:Florida,GA:Georgia,HI:Hawaii,ID:Idaho,IL:Illinois,IN:Indiana,IA:Iowa,KS:Kansas,KY:Kentucky,LA:Louisiana,ME:Maine,MD:Maryland,MA:Massachusetts,MI:Michigan,MN:Minnesota,MS:Mississippi,MO:Missouri,MT:Montana,NE:Nebraska,NV:Nevada,NH:New Hampshire,NJ:New Jersey,NM:New Mexico,NY:New York,NC:North Carolina,ND:North Dakota,OH:Ohio,OK:Oklahoma,OR:Oregon,PA:Pennsylvania,RI:Rhode Island,SC:South Carolina,SD:South Dakota,TN:Tennessee,TX:Texas,UT:Utah,VT:Vermont,VA:Virginia,WA:Washington,WV:West Virginia,WI:Wisconsin,WY:Wyoming,DC:District of Columbia".split(",").map(e=>e.split(":")),Ww=new Map(zw.flatMap(([e,t])=>[[e.toLowerCase(),e],[t.toLowerCase(),e]])),Nt=e=>String(e||"").trim().replace(/\s+/g," ").toLowerCase(),Wl=e=>Ww.get(Nt(e))||Nt(e),Yw=(e,t)=>!t||[e.username,e.bio,e.title,e.text,e.hostName,e.artist,e.type].some(s=>Nt(s).includes(t));function ep({query:e="",keywordQuery:t,locationLabel:s=""}={}){const a=String(t===void 0?e:t).trim(),i=String(s||"").trim();return[a?"for “"+a+"”":"",i?"in "+i:""].filter(Boolean).join(" ")}function Yl(e,{city:t="",state:s=""}={}){if(!e||e.locationDiscoverable!==!0||e.private===!0||e.isPrivate===!0)return!1;const a=e.location&&typeof e.location=="object"?e.location:e;return!Nt(a.city)||!Nt(a.state)?!1:(!t||Nt(a.city)===Nt(t))&&(!s||Wl(a.state)===Wl(s))}function Jw(e,{city:t="",state:s="",query:a=""}={}){const i=Nt(a),n=m=>Yl(m,{city:t,state:s})&&Yw(m,i),o=e.exploreDiscoverable===!0&&Yl(e.user,{city:t,state:s}),r=Object.values(e.profiles||{}).filter(m=>{var g;return(((g=e.user)==null?void 0:g.id)==null||m.id!==e.user.id||o)&&n(m)});e.exploreDiscoverable===!0&&n(e.user)&&!r.some(m=>m.id===e.user.id)&&r.push(e.user);const c=(e.posts||[]).filter(n),d=(e.catalog||[]).filter(m=>m.published===!0&&n(m)),u=e.live&&!e.live.endedAt&&n(e.live)?[{...e.live,status:"live"}]:[],p=(e.liveHistory||[]).filter(n).map(m=>({...m,status:"ended"}));return{query:String(a||"").trim()||"City & State",keywordQuery:String(a||"").trim(),locationLabel:[t,s].map(m=>String(m||"").trim()).filter(Boolean).join(", "),profiles:r,posts:c,music:d.filter(m=>m.type==="song"||m.type==="album"),videos:d.filter(m=>m.type==="video"),pictures:d.filter(m=>m.type==="picture"),lives:[...u,...p],products:(e.listings||[]).filter(m=>m.active!==!1&&n(m))}}const Qw=[{id:"trending",label:"Trending"},{id:"following",label:"Following"},{id:"discover",label:"Discover"}];function Xw(){return!!_().exploreDiscoverable}function Ke({href:e,title:t,meta:s,chip:a}){return`<a class="explore-hit" href="${l(e)}">
    <div>
      <strong>${l(t)}</strong>
      <div class="muted" style="font-size:12px;margin-top:2px">${l(s||"")}</div>
    </div>
    ${a?`<span class="chip">${l(a)}</span>`:""}
  </a>`}function It(e,t,s){return t?`<div class="card explore-section">
    <h3>${l(e)}</h3>
    <div class="explore-hits">${t}</div>
  </div>`:`<div class="card explore-section">
      <h3>${l(e)}</h3>
      <p class="muted" style="margin:0">${l(s||"No matches")}</p>
    </div>`}function Ki(e){if(!e||!e.query)return`<div class="card" id="exploreResults">
      <p class="muted" style="margin:0">Search creators, fans, songs, albums, videos, posts, livestreams, and products. Exact locations are never indexed.</p>
    </div>`;const t=l(ep(e)),s=e.posts.length+e.profiles.length+e.music.length+e.videos.length+e.lives.length+e.products.length+e.pictures.length;if(!s)return`<div class="card" id="exploreResults">
      <p style="margin:0 0 6px"><strong>No results ${t}</strong></p>
      <p class="muted" style="margin:0">${e.locationLabel?"Only content explicitly opted into city/state discovery can appear here. No matching public location tags are available in this demo.":"Try another keyword, or browse Trending / Discover below. Report spam from a result’s destination page (demo shell)."}</p>
    </div>`;const a=e.posts.slice(0,8).map(m=>Ke({href:"#/posts",title:(m.text||"").slice(0,90)||"Post",meta:`@${m.username||"user"} · ${V(m.at||Date.now())}`,chip:"Post"})).join(""),i=e.profiles.slice(0,8).map(m=>Ke({href:`#/profile/${encodeURIComponent(m.id)}`,title:`@${m.username||m.id}`,meta:(m.bio||"Creator / fan").slice(0,80),chip:m.verified?"Verified":"Profile"})).join(""),n=e.music.slice(0,8).map(m=>Ke({href:"#/music",title:m.title,meta:`${m.artist||"Artist not credited"} · ${m.type}`,chip:m.type==="album"?"Album":"Song"})).join(""),o=e.videos.slice(0,8).map(m=>Ke({href:"#/videos",title:m.title,meta:`${m.artist||"Artist not credited"} · Video catalog`,chip:"Video"})).join(""),r=e.pictures.slice(0,8).map(m=>Ke({href:"#/home",title:m.title,meta:`${m.artist||"Creator not credited"} · picture`,chip:"Picture"})).join(""),c=e.lives.slice(0,8).map(m=>Ke({href:"#/live",title:m.title||"Livestream",meta:`@${m.hostName||"host"} · ${m.status==="live"?"LIVE now":"Ended"}`,chip:m.status==="live"?"Live":"Replay"})).join(""),d=e.products.slice(0,8).map(m=>Ke({href:"#/marketplace",title:m.title,meta:`${m.brand||"Brand"} · ${m.disclosure||"Sponsored"}`,chip:"Ad"})).join(""),u=e.query.toLowerCase(),p=e.locationLabel?"":[...Cs.filter(m=>m.title.toLowerCase().includes(u)||m.artist.toLowerCase().includes(u)||u.includes("music")||u.includes("song")||u.includes("album")).map(m=>Ke({href:"#/music",title:m.title,meta:`${m.artist} · ${m.status}`,chip:"Cover"})),...ge.filter(m=>m.title.toLowerCase().includes(u)||(m.artist||"").toLowerCase().includes(u)||u.includes("video")||u.includes("mv")).map(m=>Ke({href:"#/videos",title:m.title,meta:`${m.artist||"Artist not credited"} · Official MV`,chip:"MV"}))].join("");return`<div id="exploreResults">
    <p class="muted" style="margin:0 0 10px">${s} result${s===1?"":"s"} ${t}</p>
    ${It("People",i,"No matching creators or fans")}
    ${It("Posts",a,"No matching posts")}
    ${It("Music (catalog)",n,"No published songs/albums")}
    ${It("Videos (catalog)",o,"No published videos")}
    ${It("Pictures",r,"No published pictures")}
    ${It("Livestreams",c,"No live or history matches")}
    ${It("Products / ads",d,"No marketplace listings")}
    ${p?It("Music-based picks",p):""}
  </div>`}function Zw(){const e=ym(10);return e.length?`<div class="section-swipe explore-trend">
    ${e.map(t=>`<a class="preview-card" href="${l(t.href)}">
        <strong>${l(t.title)}</strong>
        <span class="muted">${l(t.subtitle)}${t.score?` · ♥${t.score}`:""}</span>
      </a>`).join("")}
  </div>`:'<p class="muted">Nothing trending yet — like posts or publish catalog items.</p>'}function eS(){const e=_().user;if(!e)return'<div class="card"><p class="muted" style="margin:0">Sign in on <a href="#/profile">Profile</a> to see accounts you follow. Demo only — no exact locations.</p></div>';const t=e.following||[];return t.length?`<div class="card explore-section"><h3>Following</h3><div class="explore-hits">${t.map(a=>{var n;const i=((n=_().profiles)==null?void 0:n[a])||{id:a,username:a};return Ke({href:`#/profile/${encodeURIComponent(i.id)}`,title:`@${i.username||i.id}`,meta:(i.bio||"Following").slice(0,80),chip:"Following"})}).join("")}</div></div>`:`<div class="card"><p class="muted" style="margin:0">You're not following anyone yet. Discover suggested accounts below, then follow from their profile.</p></div>`}function tS(){const t=km().slice(0,8).map(a=>Ke({href:`#/profile/${encodeURIComponent(a.id)}`,title:`@${a.username}`,meta:(a.bio||"Suggested").slice(0,80),chip:a.verified?"Verified":"Suggest"})).join(""),s=Cs.map(a=>Ke({href:"#/music",title:a.title,meta:`${a.artist} · music-based`,chip:"Cover"})).join("");return`
    <div class="card">
      <h3>Discoverability (opt-in)</h3>
      <p class="muted" style="margin:0 0 10px">Appear in Explore suggestions. Off by default. No exact locations stored or shown.</p>
      <label class="row" style="gap:8px;align-items:center">
        <input type="checkbox" id="exploreDiscoverable" ${Xw()?"checked":""} />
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
    </div>`}function sS(){const e=_().exploreTab||"trending",t=Qw.map(i=>`<button type="button" role="tab" id="explore-tab-${i.id}" aria-controls="explorePanel" aria-selected="${i.id===e}" tabindex="${i.id===e?0:-1}" class="shop-chip${i.id===e?" on":""}" data-explore-tab="${i.id}">${l(i.label)}</button>`).join("");let s="";e==="following"?s=eS():e==="discover"?s=tS():s=`<div class="card">
      <h3>Trending Across PIKK</h3>
      <p class="muted" style="margin:0 0 10px">High-engagement public posts and seeded demo cards (not a full engagement pipeline).</p>
      ${Zw()}
    </div>
    <div id="exploreResultsWrap">${Ki(null)}</div>`;const a=`
    <div class="card explore-search">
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
  `;return L("Explore",a,{lead:"Universal search & discovery across PIKK.",badge:"Phase 2 demo"})}function Jl(e,t){var c,d,u,p,m,g,v,b,y;const s=((c=e.querySelector("#exploreCity"))==null?void 0:c.value.trim())||"",a=((d=e.querySelector("#exploreState"))==null?void 0:d.value.trim())||"",i=s||a?Jw(_(),{city:s,state:a,query:t}):bm(t),n=e.querySelector("#exploreResultsWrap");if(n)n.innerHTML=Ki(i);else{const k=e.querySelector("#explorePanel");if(k){let S=k.querySelector("#exploreLiveInsert");S||(S=document.createElement("div"),S.id="exploreLiveInsert",k.prepend(S)),S.innerHTML=Ki(i)}}const o=(((u=i.posts)==null?void 0:u.length)||0)+(((p=i.profiles)==null?void 0:p.length)||0)+(((m=i.music)==null?void 0:m.length)||0)+(((g=i.videos)==null?void 0:g.length)||0)+(((v=i.lives)==null?void 0:v.length)||0)+(((b=i.products)==null?void 0:b.length)||0)+(((y=i.pictures)==null?void 0:y.length)||0),r=e.querySelector("#exploreSearchStatus");if(r){const k=ep(i);r.textContent=i.query?`${o} result${o===1?"":"s"} ${k||"across PIKK"}.`:"Enter a keyword, city or state to search."}i.query&&f(o?`${o} result(s)`:"No matches")}function aS(e){var p;const t=e.querySelector("#exploreQ"),s=e.querySelector("#exploreGo"),a=e.querySelector("#exploreClear"),i=e.querySelector("#exploreCity"),n=e.querySelector("#exploreState"),o=()=>Jl(e,(t==null?void 0:t.value)||"");s==null||s.addEventListener("click",o);function r(){var v;clearTimeout(c),t&&(t.value=""),i&&(i.value=""),n&&(n.value="");const m=e.querySelector("#exploreResultsWrap");m&&(m.innerHTML=Ki(null)),(v=e.querySelector("#exploreLiveInsert"))==null||v.remove();const g=e.querySelector("#exploreSearchStatus");g&&(g.textContent="Ready to search PIKK."),f("Cleared")}a==null||a.addEventListener("click",r);let c;t==null||t.addEventListener("input",()=>{clearTimeout(c),c=setTimeout(o,220)});for(const m of[i,n])m==null||m.addEventListener("input",()=>{clearTimeout(c),c=setTimeout(o,220)}),m==null||m.addEventListener("keydown",g=>{g.key==="Escape"&&(t!=null&&t.value||i!=null&&i.value||n!=null&&n.value)?(g.preventDefault(),r(),m.focus()):g.key==="Enter"&&(g.preventDefault(),clearTimeout(c),o())});t==null||t.addEventListener("keydown",m=>{m.key==="Escape"&&(t.value||i!=null&&i.value||n!=null&&n.value)?(m.preventDefault(),r(),t.focus()):m.key==="Enter"&&(m.preventDefault(),clearTimeout(c),o())});const d=[...e.querySelectorAll("[data-explore-tab]")];function u(m,g=!1){var k;const v=(t==null?void 0:t.value)||"",b=(i==null?void 0:i.value)||"",y=(n==null?void 0:n.value)||"";if(clearTimeout(c),Do({exploreTab:m}),G("/explore"),v.trim()||b.trim()||y.trim()){const S=document.getElementById("app"),$=S==null?void 0:S.querySelector("#exploreQ");if($){$.value=v;const w=S.querySelector("#exploreCity"),P=S.querySelector("#exploreState");w&&(w.value=b),P&&(P.value=y),Jl(S,v)}}g&&((k=document.getElementById("explore-tab-"+m))==null||k.focus())}d.forEach((m,g)=>{m.addEventListener("click",()=>u(m.dataset.exploreTab)),m.addEventListener("keydown",v=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(v.key))return;v.preventDefault();const b=d.length-1,y=v.key==="Home"?0:v.key==="End"?b:(g+(v.key==="ArrowRight"?1:-1)+d.length)%d.length;u(d[y].dataset.exploreTab,!0)})}),(p=e.querySelector("#exploreDiscoverable"))==null||p.addEventListener("change",m=>{Do({exploreDiscoverable:!!m.target.checked}),f(m.target.checked?"Discoverable on":"Discoverable off")})}let wi=null;const Ls=e=>`${Number(e)||0} vote${Number(e)===1?"":"s"}`;function ht(e){G("#/giftbattles")}function Ql(){wi&&(clearInterval(wi),wi=null)}function So(e){const t=Math.max(0,Math.ceil(e/1e3)),s=Math.floor(t/60),a=t%60;return`${s}:${String(a).padStart(2,"0")}`}const Xl="Two live streamers · 60s round · audience votes decide · gifts don't score · 24-hour champion badge · TEST MODE";function iS(){const e=(t,s,a)=>`<div class="gb-split-tile" style="flex:1;min-width:0;text-align:center;border:2px dashed currentColor;border-radius:12px;padding:10px">
      <div class="muted" style="font-size:12px">Sample stream · preview</div>
      <strong>${t}</strong>
      <div class="gb-gifts">TEST gifts: ${s} <span class="muted">(does not score)</span></div>
      <div class="gb-score">${Ls(a)}</div>
    </div>`;return`
    <div class="card" data-gb-signed-out>
      <span class="chip">TEST MODE · preview · sample data</span>
      <h3 style="margin:8px 0 4px">PIKK Battles: streamer vs streamer</h3>
      <p class="muted" style="margin:0">Two live streamers battle in a ${en/1e3}-second round. Then the audience votes, and the most votes wins. Viewers can send TEST gifts, but gifts don&apos;t score. The winner gets a ${Br/36e5}-hour champion badge.</p>
      <p class="muted" style="margin:6px 0 0;font-size:12px"><em>Owner verification needed:</em> vote length (${Ca/1e3}s placeholder), tie handling, badge on a repeat or newer win, and who counts as a streamer.</p>
    </div>
    <div class="card" data-gb-preview="split" aria-label="Sample split screen (preview)">
      <h3 style="margin:0 0 8px">Sample split screen</h3>
      <div class="gb-split" style="display:flex;gap:8px;align-items:stretch">${e("Streamer A (sample)",10,2)}<div class="gb-vs" aria-hidden="true" style="align-self:center">VS</div>${e("Streamer B (sample)",25,1)}</div>
    </div>
    <div class="card" data-gb-preview="vote" aria-label="Sample vote screen (preview)">
      <div class="gb-countdown"><span class="gb-countdown-label">Vote: who won? (sample)</span> <span class="gb-countdown-clock">0:${String(Ca/1e3).padStart(2,"0")}</span></div>
      <p><strong>3 of 5 eligible viewers voted</strong> <span class="chip">sample</span></p>
      <p class="muted">In a battle, viewers tap a streamer&apos;s name to vote. Streamer A wins this sample on votes even with fewer gifts.</p>
    </div>
    `}function nS(){return`
    <div class="card gb-rules">
      <h3>How PIKK Battles work</h3>
      <ul class="gb-rules-list">
        <li><strong>Streamer vs streamer.</strong> A live streamer invites another live streamer; the invited streamer accepts or declines. Viewers cannot be contestants.</li>
        <li>Split screen · <strong>${en/1e3}-second</strong> countdown starts when the invite is accepted.</li>
        <li>After the countdown, a <strong>${Ca/1e3}s audience vote</strong> <em>(vote length · owner verification needed)</em>. One vote per eligible viewer; the two streamers cannot vote.</li>
        <li><strong>Audience votes decide the winner, not gifts.</strong> Viewers can still send TEST gifts to a streamer; the gift tally is shown but does not score.</li>
        <li>Most votes wins and the winner is announced. Equal votes = tie, no badge <em>(tie handling · owner verification needed)</em>.</li>
        <li>The winner gets a <strong>${Br/36e5}-hour champion badge</strong>, counted from the moment of the win <em>(repeat win / newer champion · owner verification needed)</em>.</li>
      </ul>
      <p class="muted" style="margin:10px 0 0">TEST MODE · TEST gifts only · no real payments, wallet charges or server events.</p>
    </div>`}function rS(e){if(!e)return`
      <div class="card">
        <h3>Champion Spotlight</h3>
        <p class="muted" style="margin:0">No active champion. Win a battle to earn the 24-hour champion badge.</p>
      </div>`;const t=Math.max(0,(e.championUntil||0)-Date.now()),s=Math.floor(t/36e5),a=Math.floor(t%36e5/6e4);return`
    <div class="card gb-champion" role="status">
      <div class="row wrap" style="gap:8px;align-items:center">
        <span class="gb-sticker-slot" aria-hidden="true">${Ra("battle-crown",{className:"gift-sticker gift-sticker--battle"}).html}</span>
        <div class="chip" data-gb-badge>Champion · 24-hour badge</div>
      </div>
      <h3 class="gb-champion-name">${l(e.username)}</h3>
      <p class="muted" style="margin:0">
        ${l(Ls(e.score))} · badge expires in ~${s}h ${a}m
        (<time data-gb-badge-expires datetime="${new Date(e.championUntil).toISOString()}">${l(new Date(e.championUntil).toLocaleString())}</time>)
      </p>
    </div>`}function oS(e,t){return e?`
      <div class="card gb-live-banner">
        <span class="chip">LIVE</span>
        <strong style="margin-left:8px">${l(t.title||"Live")}</strong>
        <p class="muted" style="margin:6px 0 0">You are streaming, so you can invite another live streamer <em>(who counts as a streamer · owner verification needed)</em>.</p>
      </div>`:`
    <div class="card" data-gb-gate="not-streamer">
      <h3>Only streamers can battle</h3>
      <p class="muted">PIKK Battles are streamer vs streamer. Go live first, then invite another live streamer. Viewers cannot be contestants.</p>
      <a class="btn primary" href="#/live">Go live first</a>
    </div>`}function $o(e){const t=(s,a,i,n)=>`<div class="gb-split-tile" data-gb-tile="${n}" style="flex:1;min-width:0;text-align:center;border:2px dashed currentColor;border-radius:12px;padding:10px">
      <div class="muted" style="font-size:12px">TEST MODE · placeholder stream · no camera</div>
      <strong>${l(s.name)}</strong>
      <div class="gb-gifts" id="gbGift${n}">TEST gifts: ${l(String(a))} <span class="muted">(does not score)</span></div>
      ${i==null?"":`<div class="gb-score" id="gbVotes${n}">${l(Ls(i))}</div>`}
    </div>`;return`<div class="gb-split" role="group" aria-label="Split screen" style="display:flex;gap:8px;align-items:stretch">
      ${t(e.challenger,e.giftA||0,e.status==="voting"||e.status==="ended"?e.votesA||0:null,"A")}<div class="gb-vs" aria-hidden="true" style="align-self:center">VS</div>${t(e.opponent,e.giftB||0,e.status==="voting"||e.status==="ended"?e.votesB||0:null,"B")}
    </div>`}function lS(e){return`
    <div class="card gb-battle" data-gb-status="pending">
      <h3>Invite sent</h3>
      <p><strong>${l(e.challenger.name)}</strong> invited streamer <strong>${l(e.opponent.name)}</strong>. The countdown starts when they accept.</p>
      ${$o(e)}
      <p class="muted" style="margin-top:10px">Test control: act as the invited test streamer.</p>
      <div class="row wrap" style="gap:8px">
        <button type="button" class="btn primary" id="gbAccept">Accept as ${l(e.opponent.name)}</button>
        <button type="button" class="btn ghost" id="gbDecline">Decline as ${l(e.opponent.name)}</button>
      </div>
    </div>`}function cS(e){const t=Math.max(0,(e.endsAt||0)-Date.now()),s=(a,i)=>[1,5,10].map(n=>`<button type="button" class="btn" data-gb-gift="${a}" data-kind="gift" data-amt="${n}">TEST gift ${n} → ${l(i.name)}</button>`).join("");return`
    <div class="card gb-battle" data-gb-status="active">
      <div class="gb-countdown" aria-live="polite" aria-atomic="true">
        <span class="gb-countdown-label">Time left</span>
        <span class="gb-countdown-clock" id="gbClock">${l(So(t))}</span>
      </div>
      ${$o(e)}
      <h3 style="margin-top:16px">Viewers: send a TEST gift to a streamer</h3>
      <div class="row wrap" style="gap:8px">${s("challenger",e.challenger)}</div>
      <div class="row wrap" style="gap:8px;margin-top:8px">${s("opponent",e.opponent)}</div>
      <p class="muted" style="margin:8px 0 0">TEST gifts only · they do not score; audience votes decide the winner · no wallet charge or payment.</p>
    </div>`}let Ts=Dc[0];function dS(e){const t=Math.max(0,(e.voteEndsAt||0)-Date.now()),{voted:s,eligible:a}=xm(e),i=Fr(e);i.includes(Ts)||(Ts=i[0]);const n=(e.voters||[]).includes(Ts);return`
    <div class="card gb-battle" data-gb-status="voting">
      <div class="gb-countdown" aria-live="polite" aria-atomic="true">
        <span class="gb-countdown-label">Vote: who won?</span>
        <span class="gb-countdown-clock" id="gbVoteClock">${l(So(t))}</span>
      </div>
      <p class="muted" style="margin:0 0 8px">Vote window ${Ca/1e3}s <em>(owner verification needed)</em> · audience votes decide the winner, not gifts · streamers cannot vote.</p>
      ${$o(e)}
      <p data-gb-turnout style="margin-top:10px"><strong>${s} of ${a} eligible viewers voted</strong> <span class="chip">TEST MODE · test viewer list</span></p>
      <label>Acting as test viewer: <select id="gbViewer">${i.map(o=>`<option ${o===Ts?"selected":""}>${l(o)}</option>`).join("")}</select></label>
      ${n?'<p class="muted">This viewer already voted.</p>':`<p>Tap a streamer to vote:</p>
      <p><button type="button" class="btn primary gb-vote-tap" data-gb-vote="challenger">${l(e.challenger.name)}</button>
      <button type="button" class="btn primary gb-vote-tap" data-gb-vote="opponent">${l(e.opponent.name)}</button></p>`}
    </div>`}function uS(e){var i,n;let t="Tie",s="Equal votes · no badge (tie handling · owner verification needed)";e.result==="win"&&e.winnerName?(t=`Winner · ${e.winnerName}`,s="24-hour champion badge awarded from the moment of the win"):e.result==="declined"&&(t="Declined",s="The invited streamer declined");const a=e.result==="win"?Ra("battle-win",{className:"gift-sticker gift-sticker--battle"}).html:"";return`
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
    </div>`}function pS(e,t){if(!e)return"";const s=Tm().map(a=>`<option value="${l(a.id)}">${l(a.name)} — ${l(a.bio)}</option>`).join("");return`
    <div class="card">
      <h3>Invite a live streamer</h3>
      ${t.invitationsEnabled?"":'<p class="gb-warn">Invitations are disabled in prefs — enable below to invite.</p>'}
      <label class="field"><span>Streamer</span><select id="gbOpponent">${s}</select></label>
      <div class="row wrap" style="gap:8px;margin-top:12px">
        <button type="button" class="btn primary" id="gbInvite" ${t.invitationsEnabled?"":"disabled"}>Send battle invite</button>
      </div>
      <p class="muted" style="margin:10px 0 0">Test streamers only · TEST MODE</p>
    </div>`}function mS(){const e=Hr(10),t=e.length?e.map((s,a)=>`<li class="gb-day-row">${Ut("battle-win",{className:"gift-sticker gift-sticker--xs"})}<span class="chip">#${a+1}</span><strong>${l(s.username)}</strong></li>`).join(""):'<li class="muted">No winners yet today</li>';return`
    <div class="card gb-day-board" id="gbDayWinners">
      <div class="row wrap" style="justify-content:space-between;gap:8px">
        <h3 style="margin:0">Today&apos;s winners</h3>
        <span class="chip">${e.length}/10 · won today · badge 24h</span>
      </div>
      <p class="muted" style="margin:6px 0 8px;font-size:12px">Winners of battles that ended today · TEST MODE</p>
      <ol class="gb-list gb-day-list">${t}</ol>
    </div>`}function hS(){const e=_m(12),t=qm(15),s=e.length?e.map(i=>{var o,r;const n=i.result==="win"?`Winner ${i.winnerName}`:i.result==="tie"?"Tie":i.result||i.status;return`<li>
            <strong>${l(n)}</strong>
            <span class="muted"> · ${l(((o=i.challenger)==null?void 0:o.name)||"?")} ${l(Ls(i.scoreA))} vs ${l(((r=i.opponent)==null?void 0:r.name)||"?")} ${l(Ls(i.scoreB))} · ${l(V(i.endedAt||i.createdAt||0))} · ${l(i.mode||"")}</span>
          </li>`}).join(""):'<li class="muted">No battles yet.</li>';return`
    <div class="card">
      <h3>Top winners (local)</h3>
      <ol class="gb-list">${t.length?t.map((i,n)=>`<li><span class="chip">#${n+1}</span> <strong>${l(i.username)}</strong> <span class="muted">${i.wins} win${i.wins===1?"":"s"} · ${l(Ls(i.points))}</span></li>`).join(""):'<li class="muted">Win a battle to appear here.</li>'}</ol>
    </div>
    <div class="card">
      <h3>Battle history</h3>
      <ul class="gb-list">${s}</ul>
    </div>`}function fS(e){return`
    <div class="card">
      <h3>Battle prefs</h3>
      <label class="toggle"><span>Allow battle invitations</span>
        <input type="checkbox" id="gbPrefInvites" ${e.invitationsEnabled?"checked":""}/>
      </label>
      <p class="muted" style="margin:8px 0 0">When off, new challenges are blocked. Existing active battles can still finish.</p>
    </div>`}function Zl(){const{user:e,live:t}=_();if(!e)return L("PIKK Battles",fr("battles")+iS(),{lead:Xl});Vr();const s=Ds(),a=Ur(),i=Om(),n=!!(t&&!t.endedAt);let o="";(s==null?void 0:s.status)==="pending"?o=lS(s):(s==null?void 0:s.status)==="active"?o=cS(s):(s==null?void 0:s.status)==="voting"?o=dS(s):(s==null?void 0:s.status)==="ended"?o=uS(s):o=pS(n,a);const r=`
    ${fr("battles")}
    ${nS()}
    ${rS(i)}
    ${mS()}
    ${oS(n,t)}
    ${o}
    ${hS()}
    ${fS(a)}
  `;return L("PIKK Battles",r,{lead:Xl,badge:(s==null?void 0:s.status)==="active"?"BATTLE":i?"CHAMP":void 0})}function ec(e){var a,i,n,o,r,c,d;Ql(),(a=e.querySelector("#gbPrefInvites"))==null||a.addEventListener("change",u=>{Cm({invitationsEnabled:u.target.checked}),f(u.target.checked?"Invitations on":"Invitations off")}),(i=e.querySelector("#gbInvite"))==null||i.addEventListener("click",()=>{var m;const u=Pm({opponentId:(m=e.querySelector("#gbOpponent"))==null?void 0:m.value}),p={signin:"Sign in first",invites_disabled:"Invitations disabled",not_streamer:"Only live streamers can invite",opponent_not_streamer:"You can only invite a live streamer",battle_in_progress:"Battle already in progress",self:"Pick another streamer"};if(u!=null&&u.error)return f(p[u.error]||String(u.error));f("Invite sent · waiting for the streamer to accept"),ht()});const t=()=>{var u,p;return(p=(u=Ds())==null?void 0:u.opponent)==null?void 0:p.id};(n=e.querySelector("#gbAccept"))==null||n.addEventListener("click",()=>{const u=Im({actorId:t()});if(u!=null&&u.error)return f(String(u.error));f("Battle started · 1:00"),ht()}),(o=e.querySelector("#gbDecline"))==null||o.addEventListener("click",()=>{const u=Mm({actorId:t()});if(u!=null&&u.error)return f(String(u.error));f("Invite declined"),ht()}),(r=e.querySelector("#gbClear"))==null||r.addEventListener("click",()=>{const u=Lm();if(u!=null&&u.error)return f("Battle still running");ht()}),e.querySelectorAll("[data-gb-gift]").forEach(u=>{u.addEventListener("click",()=>{var v;const p=Dm({side:u.dataset.gbGift,kind:u.dataset.kind||"gift",amount:Number(u.dataset.amt)||2,label:u.dataset.label||""});if(p!=null&&p.error)return f(p.error==="signin"?"Sign in first":"No active battle");if(((v=p.battle)==null?void 0:v.status)==="ended"){f(p.battle.result==="win"?`Winner · ${p.battle.winnerName}`:"Tie!"),ht();return}const m=e.querySelector("#gbGiftA"),g=e.querySelector("#gbGiftB");m&&g?(m.firstChild.textContent=`TEST gifts: ${p.battle.giftA} `,g.firstChild.textContent=`TEST gifts: ${p.battle.giftB} `):ht()})}),(c=e.querySelector("#gbViewer"))==null||c.addEventListener("change",u=>{Ts=u.target.value,ht()}),e.querySelectorAll("[data-gb-vote]").forEach(u=>{u.addEventListener("click",()=>{const p=Am({viewerId:Ts,side:u.dataset.gbVote});if(p!=null&&p.error)return f(String(p.error));f("Vote counted"),ht()})});const s=e.querySelector("#gbClock")||e.querySelector("#gbVoteClock");if(s){const u=(d=Ds())==null?void 0:d.status;wi=setInterval(()=>{const p=Vr();if(!p||p.status!==u){Ql(),(p==null?void 0:p.status)==="ended"&&f(p.result==="win"?`Winner · ${p.winnerName}`:"Tie!"),ht();return}const m=Math.max(0,((p.status==="voting"?p.voteEndsAt:p.endsAt)||0)-Date.now());s.textContent=So(m)},250)}}function Me(){G("#/multiguest")}function gS(e){return(String(e||"?").trim().slice(0,2)||"?").toUpperCase()}function vS(e){const t=_().user;return!t||!e?!1:(t.following||[]).includes(e)}function Eo(e){return((e==null?void 0:e.guests)||[]).filter(t=>t.status==="joined")}function bS(e){return((e==null?void 0:e.guests)||[]).filter(t=>t.status==="invited")}function br(e,t){var a,i;return`${Number(((i=(a=e==null?void 0:e.giftSplit)==null?void 0:a.shares)==null?void 0:i[t])||0).toFixed(0)}%`}function yS(){return L("Multi-Guest Live",`<div class="card">
      <h3>Sign in required</h3>
      <p class="muted">Start a multi-guest demo session as host. No camera / WebRTC — fake stage tiles only.</p>
      <a class="btn primary" href="#/profile">Sign in</a>
    </div>`,{lead:"Invite 2–4 co-hosts · disclosed gift splits · TEST MODE"})}function kS(){return`
    <div class="card mg-intro">
      <h3>Multi-Guest Livestreams</h3>
      <ul class="mg-rules">
        <li>Host invites <strong>2–4 guests</strong> with separate profiles &amp; Follow.</li>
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
    </div>`}function Un({role:e,name:t,sub:s,muted:a,empty:i,followId:n}){if(i)return`
      <div class="mg-tile mg-tile-empty" aria-label="Empty guest slot">
        <div class="mg-avatar mg-avatar-empty">+</div>
        <div class="mg-tile-name muted">Open slot</div>
        <div class="mg-tile-sub muted">Invite a guest</div>
      </div>`;const o=a?'<span class="chip">Muted</span>':"",r=n&&n!=="dbs"?vS(n)?`<button class="btn ghost mg-follow" data-follow="${l(n)}" data-on="1">Following</button>`:`<button class="btn ghost mg-follow" data-follow="${l(n)}" data-on="0">Follow</button>`:n==="dbs"?'<a class="btn ghost" href="#/profile">Follow PIKK</a>':"";return`
    <div class="mg-tile ${e==="host"?"mg-tile-host":""} ${a?"mg-muted":""}">
      <div class="mg-avatar" aria-hidden="true">${l(gS(t))}</div>
      <div class="mg-tile-name">${l(t)}</div>
      <div class="mg-tile-sub">${l(s||"")} ${o}</div>
      <div class="mg-tile-actions">${r}</div>
    </div>`}function wS(e){var n,o;const t=Eo(e),s=[];s.push(Un({role:"host",name:e.hostName,sub:"Host",followId:e.hostId===((n=_().user)==null?void 0:n.id)?"dbs":e.hostId}));for(let r=0;r<(e.maxGuests||4);r++){const c=t[r];c?s.push(Un({role:"guest",name:c.username,sub:"Guest",muted:c.muted,followId:c.id})):s.push(Un({empty:!0}))}const a=(o=e.giftSplit)!=null&&o.disclosed?'<span class="chip">Split disclosed</span>':'<span class="chip">Split pending</span>',i=e.broadcastReady?'<span class="chip">Broadcast ready</span>':'<span class="chip">Setup</span>';return`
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
      <div class="mg-grid" role="list">${s.join("")}</div>
      <div class="row wrap" style="gap:8px;margin-top:12px">
        <a class="btn ghost" href="#/music">PIKK Music</a>
        <a class="btn ghost" href="#/live">Solo Live</a>
        <button class="btn ghost danger" id="mgEnd">End session</button>
      </div>
    </div>`}function SS(e){const t=Rm(),s=new Set((e.guests||[]).filter(u=>u.status==="invited"||u.status==="joined").map(u=>u.id)),a=t.filter(u=>u.id!==e.hostId&&!s.has(u.id)),i=bS(e),n=Eo(e),o=a.length?a.map(u=>`<option value="${l(u.id)}">${l(u.username)} — ${l(u.bio||"demo")}</option>`).join(""):'<option value="">No more demo guests</option>',r=i.length?i.map(u=>`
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
            <span class="muted" style="font-size:12px"> · gift ${l(br(e,u.id))}</span>
          </span>
          <span class="row wrap" style="gap:6px">
            <button class="btn ghost mg-mute" data-id="${l(u.id)}" data-muted="${u.muted?"1":"0"}">
              ${u.muted?"Unmute":"Mute"}
            </button>
            <button class="btn ghost mg-leave" data-id="${l(u.id)}">Leave (sim)</button>
            <button class="btn ghost danger mg-remove" data-id="${l(u.id)}">Remove</button>
          </span>
        </li>`).join(""):'<li class="muted">No guests on stage yet — invite below.</li>',d=n.length+i.length>=(e.maxGuests||4);return`
    <div class="card">
      <h3>Guests &amp; moderation</h3>
      <p class="muted" style="margin:0 0 8px">Host simulates Accept/Decline. Up to ${l(String(e.maxGuests||4))} guests.</p>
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
    </div>`}function $S(e){var o,r;const t=Eo(e),s=[{id:e.hostId,username:e.hostName,role:"Host"},...t.map(c=>({id:c.id,username:c.username,role:"Guest"}))],a=((o=e.giftSplit)==null?void 0:o.mode)||"equal",i=!!((r=e.giftSplit)!=null&&r.disclosed),n=s.map(c=>{var u,p;const d=Number(((p=(u=e.giftSplit)==null?void 0:u.shares)==null?void 0:p[c.id])||0);return`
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
      <p class="muted" style="margin:8px 0 0">Host share: <strong>${l(br(e,e.hostId))}</strong>
        · Guests: ${t.length?t.map(c=>`@${l(c.username)} ${l(br(e,c.id))}`).join(" · "):"none yet"}</p>
      ${i?`<p class="mg-ok" style="margin:10px 0 0">✓ Split disclosed ${e.giftSplit.disclosedAt?"· "+V(e.giftSplit.disclosedAt):""}. Broadcast ready (demo).</p>`:`<div class="row wrap" style="gap:8px;margin-top:12px">
               ${a==="custom"?'<button class="btn" id="mgSplitApply">Apply custom %</button>':""}
               <button class="btn primary" id="mgDisclose">Disclose &amp; ready broadcast</button>
             </div>
             <p class="muted" style="margin:8px 0 0">Custom % must total 100 among host + joined guests.</p>`}
    </div>`}function ES(e){return`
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
    </div>`}function tc(e){return e.length?`
    <div class="card">
      <h3>Recent multi-guest sessions</h3>
      <ul class="mg-list">${e.slice(0,8).map(s=>{var i;const a=(s.guests||[]).filter(n=>n.status==="joined"||n.joinedAt).length;return`<li><strong>${l(s.title)}</strong> · ${l(String(a))} guests · ${V(s.endedAt||s.startedAt)}
        ${(i=s.giftSplit)!=null&&i.disclosed?" · split disclosed":""}</li>`}).join("")}</ul>
    </div>`:`
      <div class="card">
        <h3>Recent multi-guest sessions</h3>
        <p class="muted" style="margin:0">No ended sessions yet.</p>
      </div>`}function xS(e){return`
    <div class="card">
      <h3>Start multi-guest session</h3>
      <p class="muted">You host as <strong>@${l(e.username)}</strong>. Invite demo contacts next — no real stream.</p>
      <div class="field" style="margin-top:10px">
        <span>Session title</span>
        <input id="mgTitle" maxlength="80" placeholder="e.g. Friday collab freestyle" value="PIKK Multi-Guest Demo" />
      </div>
      <button class="btn primary" id="mgStart" style="margin-top:12px">Start as host</button>
    </div>`}function AS(){const t=_().user;if(!t)return yS();tn();const s=Ia(),a=Nm();return!s||s.endedAt?L("Multi-Guest Live",`${kS()}${xS(t)}${tc(a)}`,{lead:"2–4 co-hosts · gift split disclosure · TEST MODE"}):L("Multi-Guest Live",`${wS(s)}${SS(s)}${$S(s)}${ES(s)}${tc(a)}`,{lead:"Active collab session · fake stage · TEST MODE"})}function TS(e){var s,a,i,n,o,r,c,d,u;if(!e)return;(s=e.querySelector("#mgStart"))==null||s.addEventListener("click",()=>{var g;const p=((g=e.querySelector("#mgTitle"))==null?void 0:g.value)||"",m=Bm(p);if(m.error==="signin")return f("Sign in first");if(m.error==="session_in_progress")return f("Session already active");f("Multi-guest session started"),Me()}),(a=e.querySelector("#mgEnd"))==null||a.addEventListener("click",()=>{const p=Wm();if(p.error)return f(p.error==="host_only"?"Host only":"No session");f("Session ended"),Me()}),(i=e.querySelector("#mgInviteBtn"))==null||i.addEventListener("click",()=>{var g,v;const p=(g=e.querySelector("#mgInviteSelect"))==null?void 0:g.value;if(!p)return f("Pick a guest");const m=Km(p);if(m.error==="full")return f("Guest slots full");if(m.error==="already_invited")return f("Already invited");if(m.error)return f("Invite failed: "+m.error);f("Invited @"+(((v=m.guest)==null?void 0:v.username)||p)),Me()}),e.querySelectorAll(".mg-accept").forEach(p=>{p.addEventListener("click",()=>{var g;const m=jm(p.getAttribute("data-id"));if(m.error==="full")return f("Stage full");if(m.error)return f("Accept failed");f("@"+(((g=m.guest)==null?void 0:g.username)||"")+" joined"),Me()})}),e.querySelectorAll(".mg-decline").forEach(p=>{p.addEventListener("click",()=>{if(Fm(p.getAttribute("data-id")).error)return f("Decline failed");f("Invite declined"),Me()})}),e.querySelectorAll(".mg-mute").forEach(p=>{p.addEventListener("click",()=>{const m=p.getAttribute("data-id"),g=p.getAttribute("data-muted")==="1";if(Vm(m,!g).error)return f("Mute failed");f(g?"Unmuted":"Muted"),Me()})}),e.querySelectorAll(".mg-leave").forEach(p=>{p.addEventListener("click",()=>{if(Um(p.getAttribute("data-id")).error)return f("Leave failed");f("Guest left"),Me()})}),e.querySelectorAll(".mg-remove").forEach(p=>{p.addEventListener("click",()=>{if(Gm(p.getAttribute("data-id")).error)return f("Remove failed");f("Guest removed"),Me()})}),e.querySelectorAll(".mg-follow").forEach(p=>{p.addEventListener("click",()=>{const m=p.getAttribute("data-follow");p.getAttribute("data-on")==="1"?(Wi(m),f("Unfollowed")):(zi(m),f("Following")),Me()})}),(n=e.querySelector("#mgSplitEqual"))==null||n.addEventListener("click",()=>{if(da({mode:"equal",disclose:!1}).error)return f("Split failed");f("Equal split applied"),Me()}),(o=e.querySelector("#mgSplitCustom"))==null||o.addEventListener("click",()=>{var g;const p=Ia();if(da({mode:"custom",shares:((g=p==null?void 0:p.giftSplit)==null?void 0:g.shares)||{},disclose:!1}).error)return f("Could not switch to custom");f("Custom split — edit % then Apply"),Me()}),(r=e.querySelector("#mgSplitApply"))==null||r.addEventListener("click",()=>{const p={};e.querySelectorAll(".mg-share-input").forEach(g=>{p[g.getAttribute("data-id")]=Number(g.value)||0});const m=da({mode:"custom",shares:p,disclose:!1});if(m.error==="split_total")return f(`Percents total ${m.total}% — need 100%`);if(m.error)return f("Apply failed");f("Custom split saved"),Me()}),(c=e.querySelector("#mgDisclose"))==null||c.addEventListener("click",()=>{var g;const p=Ia();if(((g=p==null?void 0:p.giftSplit)==null?void 0:g.mode)==="custom"){const v={},b=e.querySelectorAll(".mg-share-input");if(b.length){b.forEach(k=>{v[k.getAttribute("data-id")]=Number(k.value)||0});const y=da({mode:"custom",shares:v,disclose:!1});if(y.error==="split_total")return f(`Percents total ${y.total}% — need 100%`)}}const m=zm();if(m.error==="split_total")return f(`Percents total ${m.total}% — need 100%`);if(m.error)return f("Disclose failed");f("Gift split disclosed · broadcast ready (demo)"),Me()});const t=()=>{const p=e.querySelector("#mgChatInput"),m=(p==null?void 0:p.value)||"",g=Hm(m);if(g.error==="empty")return f("Type a message");if(g.error)return f("Chat failed");p&&(p.value=""),Me()};(d=e.querySelector("#mgChatSend"))==null||d.addEventListener("click",t),(u=e.querySelector("#mgChatInput"))==null||u.addEventListener("keydown",p=>{p.key==="Enter"&&(p.preventDefault(),t())})}function Le(e){G(e?`#/fanclubs?club=${encodeURIComponent(e)}`:"#/fanclubs")}function ft(e="DemoFan"){const{user:t}=_();if(t)return t;const s=Na(e);return f(`Signed in as ${e} · local demo`),s||_().user}function tp(e){return e==="paid"?"Paid / PIKK+":e==="members"?"Members only":"Public"}function CS(e,t){const s=t===e.id,a=[e.official?'<span class="chip">Official DBS</span>':"",`<span class="chip">${l(tp(e.privacy))}</span>`,`<span class="chip">${e.memberCount||0} members</span>`].filter(Boolean).join(" ");return`<button type="button" class="fanclub-card${s?" on":""}" data-open-club="${l(e.id)}" data-search="${l(`${e.name||""} ${e.hostName||""} ${e.description||""}`)}" aria-label="Open ${l(e.name)} club">
    <div class="row" style="gap:10px;align-items:center">
      <img src="${l(e.graphic||"/brand/pikk-logo-square.png")}" alt="" width="48" height="48" style="border-radius:12px;object-fit:cover;background:#111" />
      <div style="flex:1;min-width:0">
        <strong>${l(e.name)}</strong>
        <div class="muted" style="font-size:12px;margin-top:2px">Host @${l(e.hostName)} · Discover DatBoiSkeet</div>
        <div class="row wrap" style="gap:6px;margin-top:6px">${a}</div>
      </div>
    </div>
  </button>`}function PS(e){const t=Ua(e);if(!t)return'<div class="card"><p class="muted" style="margin:0">Club not found.</p><button class="btn" data-back-list>Back to clubs</button></div>';const s=_().user,a=Vc(t.id),i=Sh(t.id),n=La(t.id),o=Hc(t.id),r=Gt(),c=o.ok?"":`<div class="card" style="border-color:rgba(245,158,11,.35)">
          <h3 style="margin:0 0 6px">${t.privacy==="paid"?"PIKK+ room":"Members only"}</h3>
          <p class="muted" style="margin:0 0 10px">${t.privacy==="paid"?"This room uses membership permissions (PIKK+ or higher). TEST MODE unlock below — no real charge.":"Join the club to enter the discussion room."}</p>
          ${t.privacy==="paid"?`<button class="btn primary" id="fcUnlockSkeet">Unlock PIKK+ · TEST MODE</button>
                 <a class="btn" href="#/pricing">Pricing</a>
                 <p class="chip" style="margin-top:8px">Current membership: ${l(r||"none")}</p>`:`<button class="btn primary" data-join="${l(t.id)}">Join club</button>`}
        </div>`,d=o.ok?$h(t.id):[],u=o.ok?d.length?d.map(m=>{const g=n?`<div class="row wrap" style="gap:6px;margin-top:6px">
                   <button class="btn ghost" data-pin="${l(m.id)}" data-club="${l(t.id)}">${m.pinned?"Unpin":"Pin"} · mod</button>
                   <button class="btn ghost" data-remove="${l(m.id)}" data-club="${l(t.id)}">Remove · mod</button>
                 </div>`:"";return`<li style="padding:10px 0;border-top:1px solid rgba(255,255,255,.06)">
              <div class="row" style="justify-content:space-between;gap:8px">
                <strong>@${l(m.username)}</strong>
                <span class="muted" style="font-size:12px">${l(V(m.at))}${m.pinned?" · pinned":""}</span>
              </div>
              <p style="margin:6px 0 0">${l(m.text)}</p>
              ${g}
            </li>`}).join(""):'<li class="muted" style="padding:8px 0">No posts yet — start the discussion.</li>':"",p=o.ok?`<form id="fcPostForm" class="card" style="margin-top:10px">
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
            <span class="chip">${l(tp(t.privacy))}</span>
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
           ${p}`:""}
  `}function IS(e){var d;dt();const t=Uc(),s=((d=e==null?void 0:e.query)==null?void 0:d.club)||"",{user:a}=_(),i=t.map(u=>CS(u,s)).join(""),n=t.filter(u=>u.privacy==="public").length,o=t.length-n,r=`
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
        ${Ba()?'<button class="btn ghost" type="button" id="fcAdmin">Toggle demo admin</button>':""}
        <p class="chip" style="margin-top:10px">TEST MODE · no real payments · DBS branding stays prominent</p>
      </form>
    </div>`,c=s?PS(s):`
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
    `;return L("Fan Clubs",`<div class="fanclubs-studio">${c}</div>`,{lead:"Creator communities inside DBS Lounge · DEMO.",badge:"Phase 2 demo"})}function MS(e){var a,i,n,o,r,c,d;e.querySelectorAll("[data-fc-jump]").forEach(u=>u.addEventListener("click",()=>{var m;const p=u.getAttribute("data-fc-jump");(m=e.querySelector(`#${p}`))==null||m.scrollIntoView({behavior:"smooth",block:"start"})}));const t=e.querySelector("#fcSearch"),s=()=>{const u=String((t==null?void 0:t.value)||"").trim().toLocaleLowerCase(),p=[...e.querySelectorAll(".fanclub-card[data-search]")];let m=0;p.forEach(b=>{const y=(b.dataset.search||"").toLocaleLowerCase().includes(u);b.hidden=!y,y&&(m+=1)});const g=e.querySelector("#fcSearchStatus");g&&(g.textContent=`Showing ${m} of ${p.length} clubs`);const v=e.querySelector("#fcNoResults");v&&(v.hidden=m>0||!u)};t==null||t.addEventListener("input",s),t==null||t.addEventListener("keydown",u=>{u.key!=="Escape"||!t.value||(u.preventDefault(),u.stopPropagation(),t.value="",s())}),e.querySelectorAll("[data-open-club]").forEach(u=>{u.addEventListener("click",()=>Le(u.getAttribute("data-open-club")))}),(a=e.querySelector("[data-back-list]"))==null||a.addEventListener("click",()=>Le()),(i=e.querySelector("#fcSignIn"))==null||i.addEventListener("click",()=>{ft("DemoFan"),Le()}),(n=e.querySelector("#fcAdmin"))==null||n.addEventListener("click",()=>{var p,m;ft("DemoAdmin");const u=!ee();Yi(u),f(u?"Demo admin on":"Demo admin off"),Le(((p=e.querySelector("[data-leave],[data-join]"))==null?void 0:p.getAttribute("data-leave"))||((m=e.querySelector("[data-join]"))==null?void 0:m.getAttribute("data-join"))||void 0)}),(o=e.querySelector("#fcSeedBtn"))==null||o.addEventListener("click",()=>{dt({force:!0}),f("Demo clubs reseeded"),Le()}),(r=e.querySelector("#fcCreateForm"))==null||r.addEventListener("submit",u=>{var y,k,S,$,w;u.preventDefault(),ft("DemoCreator");const p=(y=e.querySelector("#fcName"))==null?void 0:y.value,m=(k=e.querySelector("#fcDesc"))==null?void 0:k.value,g=((S=e.querySelector("#fcGraphic"))==null?void 0:S.value)||"/brand/pikk-logo-square.png",v=(($=e.querySelector("#fcPrivacy"))==null?void 0:$.value)||"public",b=bh({name:p,description:m,graphic:g,privacy:v});if(b.error==="signin")return f("Sign in required");if(b.error==="name")return f("Name required");f("Club created · TEST MODE"),Le((w=b.club)==null?void 0:w.id)}),e.querySelectorAll("[data-join]").forEach(u=>{u.addEventListener("click",()=>{ft();const p=u.getAttribute("data-join");if(Gc(p).error)return f("Could not join");f("Joined club"),Le(p)})}),e.querySelectorAll("[data-leave]").forEach(u=>{u.addEventListener("click",()=>{ft();const p=u.getAttribute("data-leave"),m=yh(p);if(m.error==="host")return f("Host cannot leave — transfer later");if(m.error)return f("Could not leave");f("Left club"),Le(p)})}),e.querySelectorAll("[data-follow]").forEach(u=>{u.addEventListener("click",()=>{ft();const p=u.getAttribute("data-follow");kh(p),f("Following · optional"),Le(p)})}),e.querySelectorAll("[data-unfollow]").forEach(u=>{u.addEventListener("click",()=>{ft();const p=u.getAttribute("data-unfollow");wh(p),f("Unfollowed"),Le(p)})}),(c=e.querySelector("#fcUnlockSkeet"))==null||c.addEventListener("click",()=>{ft(),Hi("skeet+",!0),f("PIKK+ unlocked · TEST MODE");const u=new URLSearchParams(location.hash.split("?")[1]||"");Le(u.get("club")||void 0)}),(d=e.querySelector("#fcPostForm"))==null||d.addEventListener("submit",u=>{var b;u.preventDefault(),ft();const m=new URLSearchParams(location.hash.split("?")[1]||"").get("club"),g=(b=e.querySelector("#fcPostText"))==null?void 0:b.value,v=Eh(m,g);if(v.error==="gated")return f("Room gated");if(v.error==="empty")return f("Write something");if(v.error)return f("Could not post");f("Posted"),Le(m)}),e.querySelectorAll("[data-pin]").forEach(u=>{u.addEventListener("click",()=>{const p=u.getAttribute("data-club");if(xh(p,u.getAttribute("data-pin")).error==="mod")return f("Mods only");f("Pin toggled · TEST MODE"),Le(p)})}),e.querySelectorAll("[data-remove]").forEach(u=>{u.addEventListener("click",()=>{const p=u.getAttribute("data-club");if(Ah(p,u.getAttribute("data-remove")).error==="mod")return f("Mods only");f("Post removed · TEST MODE"),Le(p)})})}function yr(){G("#/loyalty")}function kr(){const{user:e}=_();if(e)return e;const t=Na("LoyalFan");return f("Signed in as LoyalFan · local demo"),t||_().user}function ri(e,t,s){var i;kr();const a=af(e,{points:t,note:s});if(a.error==="signin")return f("Sign in required");if(a.error==="cooldown")return f("Anti-farming · wait a few seconds");if(a.error==="daily_cap")return f("Daily cap hit · come back tomorrow (demo)");if(a.error)return f("Could not record");(a.newBadges||[]).filter(n=>n!=="day_one"||(a.loyalty.badges||[]).includes("day_one")),(i=a.newBadges)!=null&&i.length?f(`+${t} pts · badge: ${a.newBadges.join(", ")}`):f(`+${t} pts · ${s}`),yr()}function LS(){const{user:e}=_(),t=Va(),a=pd().map(o=>{const r=o.unlocked;return`<div class="card" style="opacity:${r?1:.55};margin:0">
        <div class="row" style="justify-content:space-between;gap:8px">
          <strong>${l(o.name)}</strong>
          <span class="chip">${r?"Unlocked":"Locked"}</span>
        </div>
        <p class="muted" style="margin:6px 0 0;font-size:12px">${l(o.blurb)}</p>
      </div>`}).join(""),i=(t.history||[]).length===0?'<p class="muted" style="margin:0">No actions yet — try a listen tick or join a club.</p>':`<ul class="list-plain">${(t.history||[]).slice(0,12).map(o=>`<li style="padding:8px 0;border-top:1px solid rgba(255,255,255,.06)">
            <div class="row" style="justify-content:space-between">
              <span><strong>+${o.points}</strong> · ${l(o.note||o.kind)}</span>
              <span class="muted" style="font-size:12px">${l(V(o.at))}</span>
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
    `,{lead:"Recognition for healthy participation · DEMO.",badge:"Phase 2 demo"})}function DS(e){var t,s,a,i,n,o;(t=e.querySelector("#loyListen"))==null||t.addEventListener("click",()=>ri("listen",5,"Authorized listening tick")),(s=e.querySelector("#loyLive"))==null||s.addEventListener("click",()=>ri("live",8,"Attended live (stub)")),(a=e.querySelector("#loyHelp"))==null||a.addEventListener("click",()=>ri("help",6,"Shared community helper tip")),(i=e.querySelector("#loyClub"))==null||i.addEventListener("click",()=>{kr(),dt();const r=Uc(),c=r.find(d=>d.privacy==="public")||r[0];c&&Gc(c.id),ri("club",10,c?`Joined ${c.name}`:"Joined Fan Club")}),(n=e.querySelector("#loyPublic"))==null||n.addEventListener("change",r=>{kr(),sf(r.target.checked),f(r.target.checked?"Public visibility on":"Achievements private"),yr()}),(o=e.querySelector("#loyReset"))==null||o.addEventListener("click",()=>{nf(),f("Loyalty demo reset"),yr()})}function Zt(){G("#/openmic")}function Gn(e="MicHopeful"){const{user:t}=_();if(t)return t;const s=Na(e);return f(`Signed in as ${e} · local demo`),s||_().user}function sc(e){return`<span class="chip">${l(e==="approved"?"Approved":e==="rejected"?"Rejected":"Pending")}</span>`}function _S(){const e=lf(),t=e.chipLabel||"House rotation",s=e.embed?kt(e.embed,"rel=0"):"";return`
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
    </div>`}function OS(){Hs();const{user:e}=_(),t=ee(),s=of(),a=e?tr().filter(d=>d.userId===e.id):[],i=t?tr({status:"pending"}):[],n=a.filter(d=>d.status==="pending").length,o=s.length===0?'<p class="muted" style="margin:0">No approved performers yet.</p>':s.map(d=>`<article class="card" style="margin:0 0 10px">
              <div class="row" style="justify-content:space-between;gap:8px">
                <div>
                  <strong>${l(d.trackTitle)}</strong>
                  <div class="muted" style="font-size:12px">@${l(d.username)} · ${l(d.talent)}</div>
                </div>
                ${sc("approved")}
              </div>
              <p style="margin:8px 0 0">${l(d.profileNote||"Featured in PIKK Open Mic showcase.")}</p>
              <p class="muted" style="font-size:11px;margin:8px 0 0">Not a paid ranking · discovery showcase</p>
            </article>`).join(""),r=a.length===0?'<p class="muted" style="margin:0">You have no applications yet.</p>':`<ul class="list-plain">${a.map(d=>`<li style="padding:10px 0;border-top:1px solid rgba(255,255,255,.06)">
              <div class="row" style="justify-content:space-between">
                <strong>${l(d.trackTitle)}</strong>
                ${sc(d.status)}
              </div>
              <div class="muted" style="font-size:12px">${l(d.talent)} · ${l(V(d.at))}</div>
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
    ${_S()}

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
        ${Ba()?`<button class="btn ghost" id="omAdmin">${t?"Admin on":"Toggle demo admin"}</button>`:""}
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
    `,{lead:"24/7 house catalog when idle · opt-in talent showcase · DEMO.",badge:"Phase 2 demo"})}function qS(e){var t,s,a,i,n;e.querySelectorAll("[data-om-jump]").forEach(o=>{o.addEventListener("click",()=>{const r=o.getAttribute("data-om-jump"),c=r==="omApplyCard"||r==="omShowcaseCard"?e.querySelector("#"+r):null;c==null||c.scrollIntoView({behavior:"smooth",block:"start"})})}),(t=e.querySelector("#omSignIn"))==null||t.addEventListener("click",()=>{Gn(),Zt()}),(s=e.querySelector("#omAdmin"))==null||s.addEventListener("click",()=>{Gn("DemoAdmin");const o=!ee();Yi(o),f(o?"Demo admin on":"Demo admin off"),Zt()}),(a=e.querySelector("#omSeed"))==null||a.addEventListener("click",()=>{Hs({force:!0}),f("Open Mic demos reseeded"),Zt()}),(i=e.querySelector("#omForm"))==null||i.addEventListener("submit",o=>{var d,u,p,m;o.preventDefault(),Gn();const r=(d=e.querySelector("#omRights"))==null?void 0:d.checked,c=df({talent:(u=e.querySelector("#omTalent"))==null?void 0:u.value,trackTitle:(p=e.querySelector("#omTitle"))==null?void 0:p.value,profileNote:(m=e.querySelector("#omNote"))==null?void 0:m.value,rightsCertified:!!r});if(c.error==="rights")return f("Rights certification required");if(c.error==="title")return f("Title required");if(c.error==="pending")return f("You already have a pending application");if(c.error)return f("Could not submit");f("Application submitted · pending review"),Zt()}),e.querySelectorAll("[data-om-approve]").forEach(o=>{o.addEventListener("click",()=>{if(sr(o.getAttribute("data-om-approve"),"approved").error==="admin")return f("Admin only");f("Approved · showcase"),Zt()})}),e.querySelectorAll("[data-om-reject]").forEach(o=>{o.addEventListener("click",()=>{if(sr(o.getAttribute("data-om-reject"),"rejected","Demo reject").error==="admin")return f("Admin only");f("Rejected"),Zt()})}),(n=e.querySelector("#omNextHouse"))==null||n.addEventListener("click",()=>{const o=cf();f("Next house · "+(o.chipLabel||"House")),Zt()})}let We=null,is="all";try{const e=sessionStorage.getItem("dbs_shop_cat");e&&(is=e,sessionStorage.removeItem("dbs_shop_cat"));const t=sessionStorage.getItem("dbs_shop_preview");t&&(We=t,sessionStorage.removeItem("dbs_shop_preview"))}catch{}function Mt(){G("#/profile-shop")}function Ot(e){return ci.find(t=>t.id===e)||null}function sp(e){return md(e)}function RS(e){const t={...e.equipped},s=We?Ot(We):null;if(s){const a=sp(s);a&&(t[a]=s.id)}return t}function NS(e){return`rarity-${l(e||"rare")}`}function BS(e){return`$${Number(e).toFixed(2)}`}function KS(e){const{user:t}=_(),s=RS(e),a=s.frame?Ot(s.frame):null,i=s.effect?Ot(s.effect):null,n=s.banner?Ot(s.banner):null,o=s.nameStyle?Ot(s.nameStyle):null,r=s.badge?Ot(s.badge):null,c=(t==null?void 0:t.username)||"DemoFan",d=e.reduceMotion,u=i?`shop-fx shop-fx--${l(i.id.replace(/^fx-/,""))}${d?" shop-fx--still":""}`:"",p=o?`shop-name shop-name--${l(o.id.replace(/^name-/,""))}`:"shop-name",m=a?`shop-avatar-frame shop-frame--${l(a.id.replace(/^frame-/,""))}`:"shop-avatar-frame";return`
    <div class="shop-preview card" id="shopPreview">
      <div class="row wrap" style="justify-content:space-between;gap:8px;margin-bottom:10px">
        <h3 style="margin:0">Live preview</h3>
        <span class="chip">CONCEPT</span>
      </div>
      <div class="${n?`shop-preview-banner shop-banner--${l(n.id.replace(/^ban-/,""))}`:"shop-preview-banner shop-banner--default"}" aria-hidden="true">
        <span class="shop-banner-emoji">${n?l(n.emoji):"🎧"}</span>
      </div>
      <div class="shop-preview-body ${u}">
        <div class="${m}">
          <div class="shop-avatar-inner">${l(c.slice(0,1).toUpperCase())}</div>
          ${a?`<span class="shop-frame-emoji" aria-hidden="true">${l(a.emoji)}</span>`:""}
        </div>
        <div class="shop-preview-meta">
          <div class="${p}">${l(c)}</div>
          <p class="muted small" style="margin:4px 0 0">Cosmetic preview only · not a status grant</p>
          ${r?`<span class="shop-cosmetic-badge" title="Cosmetic style — not Verified/Founder">${l(r.emoji)} ${l(r.name)}</span>`:'<span class="muted small">No cosmetic badge equipped</span>'}
        </div>
      </div>
      <div class="shop-equipped-row">
        ${["frame","effect","banner","nameStyle","badge"].map(v=>{const b=s[v],y=b?Ot(b):null,k=v==="nameStyle"?"Name":v.charAt(0).toUpperCase()+v.slice(1);return`<span class="shop-eq-chip ${y?"on":""}">${l(k)}: ${y?l(y.emoji+" "+y.name):"—"}</span>`}).join("")}
      </div>
    </div>`}function jS(e,t){const s=t.owned.includes(e.id),a=sp(e),i=a&&t.equipped[a]===e.id,n=We===e.id;return`
    <article class="cosmetic-card ${NS(e.rarity)} ${n?"is-selected":""} ${s?"is-owned":""} ${i?"is-equipped":""}" data-id="${l(e.id)}">
      <div class="cosmetic-art" role="button" tabindex="0" data-preview="${l(e.id)}" aria-label="Preview ${l(e.name)}">
        <span class="cosmetic-emoji">${l(e.emoji)}</span>
        <span class="concept-flag">CONCEPT</span>
        ${s?'<span class="owned-flag">Owned</span>':""}
        ${i?'<span class="equipped-flag">Equipped</span>':""}
      </div>
      <div class="body">
        <div class="name">${l(e.name)}</div>
        <div class="meta">${l(e.category)} · ${l(e.rarity)}</div>
        <div class="price">${BS(e.price)} <span class="chip" style="margin-left:4px">TEST MODE</span></div>
        <div class="cosmetic-actions row wrap" style="gap:6px;margin-top:8px">
          <button type="button" class="btn ghost shop-act" data-act="preview" data-id="${l(e.id)}">Preview</button>
          ${s?i?`<button type="button" class="btn shop-act" data-act="unequip" data-slot="${l(a)}" data-id="${l(e.id)}">Unequip</button>`:`<button type="button" class="btn primary shop-act" data-act="equip" data-id="${l(e.id)}">Equip</button>`:`<button type="button" class="btn primary shop-act" data-act="unlock" data-id="${l(e.id)}">Unlock · TEST MODE</button>`}
        </div>
      </div>
    </article>`}function FS(){const e=jt(),t=is==="all"?ci:ci.filter(n=>n.category===is),s=$p.map(n=>`<button type="button" class="shop-chip ${is===n.id?"on":""}" data-cat="${l(n.id)}" aria-pressed="${is===n.id?"true":"false"}">${l(n.label)}</button>`).join(""),a=t.length===0?'<p class="muted">No cosmetics in this category.</p>':`<div class="cosmetic-grid">${t.map(n=>jS(n,e)).join("")}</div>`,i=`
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

    ${KS(e)}

    <div class="card">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:center;margin-bottom:10px">
        <h3 style="margin:0">Catalog · ${ci.length} items</h3>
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
  `;return L("Profile Shop",i,{lead:"PIKK digital cosmetics · live preview · CONCEPT / TEST MODE.",badge:"Phase 2 · CONCEPT"})}function US(e){var s,a,i;e.querySelectorAll(".shop-chip").forEach(n=>{n.addEventListener("click",()=>{is=n.dataset.cat||"all",Mt();const o=[...document.querySelectorAll(".shop-chip")].find(r=>r.dataset.cat===is);o==null||o.focus()})}),(s=e.querySelector("#shopReduceMotion"))==null||s.addEventListener("change",n=>{yf(n.target.checked),f(n.target.checked?"Motion reduced":"Motion on"),Mt()}),(a=e.querySelector("#shopBundle"))==null||a.addEventListener("click",()=>{var o;const n=ff();f(`Starter bundle unlocked · ${((o=n.unlocked)==null?void 0:o.length)||0} items · no charge`),Mt()}),(i=e.querySelector("#shopReset"))==null||i.addEventListener("click",()=>{kf(),We=null,f("Demo inventory reset"),Mt()});const t=n=>{We=n,f("Preview updated"),Mt()};e.querySelectorAll("[data-preview]").forEach(n=>{n.addEventListener("click",()=>t(n.dataset.preview)),n.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),t(n.dataset.preview))})}),e.querySelectorAll(".shop-act").forEach(n=>{n.addEventListener("click",()=>{const o=n.dataset.act,r=n.dataset.id;if(o==="preview")return t(r);if(o==="unlock"){const c=hf(r);return c.error?f("Could not unlock"):(We=r,f(c.already?"Already owned · TEST MODE":"Unlocked · TEST MODE · no charge"),Mt())}if(o==="equip"){const c=vf(r);return c.error==="not_owned"?f("Unlock first · TEST MODE"):c.error?f("Could not equip"):(We=r,f("Equipped"),Mt())}if(o==="unequip"){const c=n.dataset.slot;if(bf(c).error)return f("Could not unequip");const u=We?Ot(We):null;return u&&md(u)===c&&(We=null),f("Unequipped"),Mt()}})})}const GS=["All","Hats","Shirts","Jackets"],VS=["Ladies Shop","Men's Shop","Beauty & Hair","Fashion & Accessories","Lifestyle & Home","Creator Brands","Live Shopping","Deals"];function HS(e,t="All",s=""){const a=String(s||"").trim().toLocaleLowerCase();return e.filter(i=>(t==="All"||i.category===t)&&(!a||`${i.name} ${i.category}`.toLocaleLowerCase().includes(a)))}function zS(e,t="featured"){const s=[...e];return t==="price-asc"?s.sort((a,i)=>Number(a.price)-Number(i.price)):t==="price-desc"?s.sort((a,i)=>Number(i.price)-Number(a.price)):t==="name-asc"?s.sort((a,i)=>String(a.name).localeCompare(String(i.name))):s}function WS(e){return`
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
    </article>`}function YS(){const e=GS.map(i=>`<button type="button" class="chip pikk-chip pikk-shop-filter${i==="All"?" on":""}"
      data-category="${l(i)}" aria-pressed="${i==="All"?"true":"false"}">${l(i)}</button>`).join(""),t=VS.map(i=>`<li><span>${l(i)}</span><span class="chip">Coming Soon</span></li>`).join(""),a=[je.find(i=>i.id==="jacket-black")||je.find(i=>i.category==="Jackets"),je.find(i=>i.id==="hat-716-orange")||je.find(i=>i.category==="Hats"),je.find(i=>i.id==="tee-ptsd")||je.find(i=>i.category==="Shirts")].filter(Boolean).map(i=>'<a class="pikk-shop-featured-product" href="'+l(i.shopUrl)+'" target="_blank" rel="noopener noreferrer" aria-label="View '+l(i.name)+' on Foreign X-Change"><img src="'+l(i.image)+'" alt="'+l(i.name)+'" loading="eager" decoding="async" /><span>'+l(i.category)+"</span></a>").join("");return L("PIKK Shop",`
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
      <p class="muted small" id="pikkShopCount" aria-live="polite">${je.length} items</p>
      <div class="merch-grid pikk-shop-premium-grid pikk-shop-real-grid" id="pikkShopProducts">${je.map(WS).join("")}</div>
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
  `,{lead:"Physical merchandise · external checkout · future verified storefronts"})}function JS(e){var m;const t=e.querySelector("#pikkShopSearch"),s=[...e.querySelectorAll(".pikk-shop-product")],a=[...e.querySelectorAll(".pikk-shop-filter, .pikk-shop-category")],i=e.querySelector("#pikkShopCount"),n=e.querySelector("#pikkShopEmpty"),o=e.querySelector("#pikkShopReset"),r=e.querySelector("#pikkShopSort"),c=e.querySelector("#pikkShopProducts"),d=new Map(s.map(g=>[g.dataset.productId,g]));let u="All";function p(){const g=new Set(HS(je,u,(t==null?void 0:t.value)||"").map(v=>v.id));for(const v of zS(je,(r==null?void 0:r.value)||"featured")){const b=d.get(v.id);b&&(c==null||c.appendChild(b))}for(const v of s){const b=g.has(v.dataset.productId);v.hidden=!b,v.style.display=b?"":"none"}if(i&&(i.textContent=`${g.size} ${g.size===1?"item":"items"}`),n&&(n.hidden=g.size>0),o){const v=u!=="All"||!!(t!=null&&t.value.trim())||((r==null?void 0:r.value)||"featured")!=="featured";o.hidden=!v,o.style.display=v?"":"none"}for(const v of a){const b=v.dataset.category===u;v.setAttribute("aria-pressed",String(b)),v.classList.toggle("on",b)}}t==null||t.addEventListener("input",p),t==null||t.addEventListener("keydown",g=>{g.key!=="Escape"||!t.value||g.isComposing||(g.preventDefault(),g.stopPropagation(),t.value="",p())}),r==null||r.addEventListener("change",p),o==null||o.addEventListener("click",()=>{u="All",t&&(t.value=""),r&&(r.value="featured"),p(),t==null||t.focus()}),(m=e.querySelector("[data-shop-scroll]"))==null||m.addEventListener("click",()=>{var g,v,b;t==null||t.focus({preventScroll:!0}),(b=e.querySelector("#pikkShopCatalog"))==null||b.scrollIntoView({behavior:(v=(g=window.matchMedia)==null?void 0:g.call(window,"(prefers-reduced-motion: reduce)"))!=null&&v.matches?"instant":"smooth",block:"start"})});for(const g of a)g.addEventListener("click",()=>{var v;u=g.dataset.category||"All",p(),g.classList.contains("pikk-shop-category")&&((v=e.querySelector("#pikkShopCatalog"))==null||v.scrollIntoView({behavior:"auto",block:"start"}))})}let Si=null;function fe(){G("#/spotlight")}function Vn(){Si&&(clearInterval(Si),Si=null)}function ap(e){const t=Math.max(0,Math.ceil(e/1e3)),s=Math.floor(t/60),a=t%60;return`${s}:${String(a).padStart(2,"0")}`}function xo(e){return e==="freestyle"?"Live Freestyle":e==="beat"?"Beat":e==="music_video"?"Music Video":"Song"}function QS(e){const t=_().user;return!t||!e?!1:(t.following||[]).includes(e)}function Ao(){return!!_().user}function XS(){return L("24/7 Spotlight",`<div class="card">
      <h3>Sign in required</h3>
      <p class="muted">Join the FIFO Spotlight queue, vote Keep Going / Play Another, and chat from a local demo account.</p>
      <a class="btn primary" href="#/profile">Sign in</a>
    </div>`,{lead:"Continuous music showcase · votes ≠ paid advantage · TEST MODE"})}function ZS(e){return`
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
    </div>`}function e0(e,{showSkip:t=!0}={}){const s=e.chipLabel||e.status||"House rotation",a=e.embed?kt(e.embed,"rel=0"):"";return`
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
        ${e.cover?`<img class="sp-cover" src="${l(yt(e.cover))}" alt="" />`:""}
        <div>
          <div class="sp-now-title">${l(e.title)}</div>
          <div class="sp-now-meta">${l(e.artist||"DatBoiSkeet")} · house catalog</div>
          <p class="muted sp-note">${l(e.note||"Approved catalog filler · not a live act")}</p>
          ${e.youtube?`<p style="margin:8px 0 0"><a class="btn ghost" href="${l(e.youtube)}" target="_blank" rel="noopener">Open on YouTube</a></p>`:""}
        </div>
      </div>
      ${t&&Ao()?`<div class="row wrap" style="gap:8px;margin-top:12px">
               <button class="btn" id="spSkipHouse">Skip house · next</button>
               <span class="muted" style="font-size:12px;align-self:center">Join queue takes the stage over house · Skip advances catalog</span>
             </div>`:""}
    </div>`}function t0(e,t){if(!e||e.house){const v=e&&e.house?{id:e.id,title:e.title,artist:e.artist,embed:e.embed,youtube:e.youtube,chipLabel:e.chipLabel||"House · Music Video",note:e.note,cover:e.cover,kind:e.houseKind}:Kc();return e0(v)}const s=_().user,a=e.type==="freestyle",i=a&&e.endsAt?Math.max(0,e.endsAt-Date.now()):null,n=Object.keys(e.keepGoingVotes||{}).length,o=Object.keys(e.playAnotherVotes||{}).length,r=e.userId,c=QS(r),d=s&&s.id===e.userId,u=e.reactions||{fire:0,heart:0,clap:0},p=a?`<div class="sp-timer" aria-live="polite">
         <div class="sp-timer-label">Freestyle timer · ext ${e.extensions||0}/${t.maxExtensions}</div>
         <div class="sp-timer-clock" id="spClock">${ap(i||0)}</div>
         <div class="muted" style="font-size:12px">Keep Going ${n}/${t.keepGoing} · refresh recovers endsAt</div>
       </div>`:`<div class="sp-timer">
         <div class="sp-timer-label">Uploaded · play ${e.playCount||1}/${t.maxUploadStreak}</div>
         <div class="muted" style="font-size:12px">No real audio in TEST MODE · use End set when finished</div>
       </div>`,m=e.awaitingPlayAnother?`<div class="card sp-vote">
         <h3>Play Another?</h3>
         <p class="muted">Audience vote · ${o}/${t.playAnother} · window ends ${e.playAnotherDeadline?V(e.playAnotherDeadline):"soon"} (deadline-based)</p>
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
         </div>`:"",g=d?"":c?`<button class="btn ghost sp-follow" data-follow="${l(r)}" data-on="1">Following</button>`:`<button class="btn ghost sp-follow" data-follow="${l(r)}" data-on="0">Follow</button>`;return`
    <div class="card sp-stage">
      <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:center">
        <div class="chip">On stage · ${l(xo(e.type))}</div>
        <span class="chip">TEST MODE</span>
      </div>
      <div class="sp-now">
        <div class="sp-avatar" aria-hidden="true">${l((e.username||"?").slice(0,2).toUpperCase())}</div>
        <div>
          <div class="sp-now-title">${l(e.title)}</div>
          <div class="sp-now-meta">${l(e.artist||e.username)} · ${l(e.username)}</div>
          <div class="row wrap sp-perf-actions" style="gap:8px;margin-top:8px">
            ${g}
            <a class="btn ghost" href="#/profile">Profile</a>
            <a class="btn ghost" href="#/music">Music</a>
            <a class="btn ghost" href="#/giftbattles">Gifts</a>
            <a class="btn ghost" href="#/live">Live</a>
          </div>
        </div>
      </div>
      ${p}
      <div class="row wrap sp-reacts" style="gap:8px;margin-top:10px">
        <button class="btn ghost sp-react" data-kind="fire">🔥 ${u.fire||0}</button>
        <button class="btn ghost sp-react" data-kind="heart">❤️ ${u.heart||0}</button>
        <button class="btn ghost sp-react" data-kind="clap">👏 ${u.clap||0}</button>
      </div>
    </div>
    ${m}`}function s0(e,t,s){const a=r=>Math.max(1,(r+(t?1:0))*2),i=(e||[]).map((r,c)=>`
      <li class="sp-q-row">
        <div>
          <strong>${l(r.username)}</strong>
          <span class="muted"> · ${l(xo(r.type))} · ${l(r.title)}</span>
          <div class="muted" style="font-size:12px">${c===0?"Next up":`#${c+1}`} · ~${a(c)} min wait (stub)</div>
        </div>
        <div class="row wrap" style="gap:6px">
          ${s&&r.userId===s.id?'<button class="btn ghost sp-leave-q">Leave</button>':""}
          ${Ao()?`<button class="btn ghost sp-remove-q" data-qid="${l(r.id)}" title="Demo moderator">Remove</button>`:""}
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
    </div>`}function a0(e){if(!Ao())return"";const t=ee()?"Admin":"Demo moderator · TEST MODE",s=e&&!e.house;return`
    <div class="card sp-mod">
      <h3>Moderator controls</h3>
      <p class="muted" style="margin-top:0"><span class="chip">${l(t)}</span> Skip / remove for safety · fair order otherwise. House Skip → next queue or next house.</p>
      <div class="row wrap" style="gap:8px">
        <button class="btn" id="spSkip" ${e?"":"disabled"}>Skip current</button>
        ${s&&e.type!=="freestyle"&&!e.awaitingPlayAnother?'<button class="btn ghost" id="spEndSet">End set</button>':""}
      </div>
    </div>`}function i0(e){const t=_().user;return!e||e.house||e.type==="freestyle"||e.awaitingPlayAnother||!t||t.id!==e.userId?"":`
    <div class="card">
      <h3>Your set</h3>
      <p class="muted">No real audio file — tap End set when your demo track “finishes”.</p>
      <button class="btn primary" id="spEndSetSelf">End set</button>
    </div>`}function n0(e){return!e||e.house?"":`
    <div class="card sp-chat-card">
      <h3>Stage chat</h3>
      <div class="sp-chat" id="spChat">${(e.chat||[]).slice(-20).map(s=>`<div class="sp-chat-row ${s.system?"system":""}"><strong>${l(s.username)}</strong>${l(s.text)}</div>`).join("")||'<div class="muted">No messages yet</div>'}</div>
      <form id="spChatForm" class="row" style="gap:8px;margin-top:8px">
        <input id="spChatInput" maxlength="200" placeholder="Say something…" style="flex:1" />
        <button class="btn primary" type="submit">Send</button>
      </form>
    </div>`}function r0(e){return e.length?`
    <div class="card">
      <h3>Recent stage</h3>
      <ul class="sp-list">${e.slice(0,12).map(s=>`<li><strong>${l(s.username)}</strong> · ${l(xo(s.type))} · ${l(s.title)}
         <span class="muted"> · ${l(s.reason||"ended")} · ${V(s.endedAt)}</span></li>`).join("")}</ul>
    </div>`:`
      <div class="card">
        <h3>Recent stage</h3>
        <p class="muted" style="margin:0">No completed turns yet.</p>
      </div>`}function o0(){me();const e=_().user;if(!e)return XS();const t=ce(),s=vh(12);return L("24/7 Spotlight",`${ZS(t.thresholds)}
     ${t0(t.nowPlaying,t.thresholds)}
     ${i0(t.nowPlaying)}
     ${a0(t.nowPlaying)}
     ${s0(t.queue,t.nowPlaying,e)}
     ${n0(t.nowPlaying)}
     ${r0(s)}`,{lead:"Always-on music showcase · FIFO queue · votes ≠ wagers · TEST MODE"})}function l0(e){var n,o,r,c,d,u,p,m,g,v,b;Vn(),me();const s=ce().nowPlaying;if(s&&s.type==="freestyle"&&s.endsAt){const y=e.querySelector("#spClock");Si=setInterval(()=>{me();const k=ce().nowPlaying;if(!k||k.type!=="freestyle"||!k.endsAt){Vn(),fe();return}const S=Math.max(0,k.endsAt-Date.now());y&&(y.textContent=ap(S)),S<=0&&(Vn(),me(),fe())},250)}if(s&&s.awaitingPlayAnother&&s.playAnotherDeadline){const y=Math.max(0,s.playAnotherDeadline-Date.now())+50;setTimeout(()=>{me(),fe()},Math.min(y,35e3))}(n=e.querySelector("#spJoinForm"))==null||n.addEventListener("submit",y=>{var P,T,C;y.preventDefault();const k=((P=e.querySelector("#spType"))==null?void 0:P.value)||"song",S=((T=e.querySelector("#spTitle"))==null?void 0:T.value)||"",$=((C=e.querySelector("#spArtist"))==null?void 0:C.value)||"",w=oh({type:k,title:S,artist:$});if(w.error==="signin")return f("Sign in first");if(w.error==="already_queued")return f("You already have a queue/stage spot");f(k==="freestyle"?"Freestyle — you're up or in queue":"Joined Spotlight queue"),fe()}),(o=e.querySelector("#spLeaveQueue"))==null||o.addEventListener("click",()=>{if(Go().error)return f("Not in queue");f("Left queue"),fe()}),e.querySelectorAll(".sp-leave-q").forEach(y=>{y.addEventListener("click",()=>{Go(),f("Left queue"),fe()})}),e.querySelectorAll(".sp-remove-q").forEach(y=>{y.addEventListener("click",()=>{lh(y.getAttribute("data-qid")),f("Removed from queue (demo mod)"),fe()})});const a=()=>{ce().nowPlaying,ch();const y=ce().nowPlaying;y&&y.house?f("Next house · "+(y.chipLabel||"House")):f(y?"Skipped · "+(y.username||"next")+" on stage":"Skipped"),fe()};(r=e.querySelector("#spSkip"))==null||r.addEventListener("click",a),(c=e.querySelector("#spSkipHouse"))==null||c.addEventListener("click",a);const i=()=>{const y=dh();if(y.error==="max_streak"||y.ok){f(y.error==="max_streak"?"Max 3 in a row — advancing":"Play Another? vote open"),fe();return}y.error?f("Cannot end set: "+y.error):fe()};(d=e.querySelector("#spEndSet"))==null||d.addEventListener("click",i),(u=e.querySelector("#spEndSetSelf"))==null||u.addEventListener("click",i),(p=e.querySelector("#spKeepGoing"))==null||p.addEventListener("click",()=>{const y=uh();if(y.error==="already_voted")return f("Already voted");if(y.error==="max_extensions")return f("Max extensions reached");if(y.error)return f(y.error);f("Keep Going counted"),fe()}),(m=e.querySelector("#spSimKeepGoing"))==null||m.addEventListener("click",()=>{ph(2),f("+2 simulated fan votes"),fe()}),(g=e.querySelector("#spPlayAnother"))==null||g.addEventListener("click",()=>{const y=mh();if(y.error==="already_voted")return f("Already voted");if(y.error)return f(y.error);f("Play Another vote counted"),fe()}),(v=e.querySelector("#spSimPlayAnother"))==null||v.addEventListener("click",()=>{hh(2),f("+2 simulated fan votes"),fe()}),e.querySelectorAll(".sp-follow").forEach(y=>{y.addEventListener("click",()=>{const k=y.getAttribute("data-follow");y.getAttribute("data-on")==="1"?(Wi(k),f("Unfollowed")):(zi(k),f("Following")),fe()})}),e.querySelectorAll(".sp-react").forEach(y=>{y.addEventListener("click",()=>{fh(y.getAttribute("data-kind")||"fire"),fe()})}),(b=e.querySelector("#spChatForm"))==null||b.addEventListener("submit",y=>{y.preventDefault();const k=e.querySelector("#spChatInput"),S=gh((k==null?void 0:k.value)||"");if(S.error!=="empty"){if(S.error)return f(S.error);k&&(k.value=""),fe()}})}const ip="Not available — WebRTC + age assurance required before launch";function ra(){G("#/connect")}function c0(){var u;const e=nd(),s=zt().selected||[],a=Xh(),i=ld(),n=Number(i==null?void 0:i.max)||0,o=!!a,r=e.map(p=>{const m=s.includes(p.id),g=p.connected?`<span class="chip">Linked${p.handle?" · "+l(p.handle):""}</span>`:'<span class="chip muted-chip">Not linked</span>';return`
      <div class="connect-mp-plat ${p.connected?"on":""}" data-plat="${l(p.id)}">
        <div class="row wrap" style="justify-content:space-between;gap:8px;align-items:center">
          <div>
            <strong>${l(p.label)}</strong>
            <div class="muted" style="font-size:12px">${l(p.hint||"")}</div>
          </div>
          ${g}
        </div>
        <div class="row wrap" style="gap:6px;margin-top:8px;align-items:center">
          ${p.connected?`<button type="button" class="btn ghost connect-mp-disconnect" data-id="${l(p.id)}">Unlink</button>
                 <label class="connect-mp-select">
                   <input type="checkbox" class="connect-mp-dest" data-id="${l(p.id)}" ${m?"checked":""} ${o?"disabled":""} />
                   Include
                 </label>`:`<button type="button" class="btn primary connect-mp-connect" data-id="${l(p.id)}">Link</button>`}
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
    </div>`}function wr(){const e=cd(),t=e.ageConfirmed&&e.rulesAccepted;return L("PIKK Connect",`<div class="connect-monkey" id="connectMonkey">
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
            <a class="btn ghost" href="#/girl-talk">Girl Talk</a>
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
          <strong>${ip}</strong>
          <p class="muted small">TEST MODE — this is a preview, not a real matching request. No match was created, no camera was requested, and no WebRTC connection was attempted.</p>
        </div>
        <p class="muted small" style="margin-top:10px">Controls are mockups until launch. Prefs save on this device.</p>
      </div>

      ${c0()}

      <div class="card">
        <p class="muted" style="margin:0 0 8px">PIKK Connect <strong>does not replace</strong> Live, Messages, or Spotlight. Meanwhile:</p>
        <a class="btn" href="#/live">Live</a> <a class="btn" href="#/messages">Messages</a> <a class="btn" href="#/spotlight">Spotlight</a> <a class="btn ghost" href="#/shorts">Shorts / Clips</a>
      </div>
    </div>`,{lead:"1:1 discovery shell · multi-platform go-live · TEST MODE",badge:"Shell · no WebRTC"})}function d0(e){var t,s;e.querySelectorAll(".connect-mp-connect").forEach(a=>{a.addEventListener("click",()=>{const i=a.dataset.id,n=Vh(i,"");if(n!=null&&n.error)return f(String(n.error));f(`Linked ${i} · TEST MODE`),ra()})}),e.querySelectorAll(".connect-mp-disconnect").forEach(a=>{a.addEventListener("click",()=>{Hh(a.dataset.id),f("Unlinked · TEST MODE"),ra()})}),e.querySelectorAll(".connect-mp-dest").forEach(a=>{a.addEventListener("change",()=>{Wh(a.dataset.id),ra()})}),(t=e.querySelector("#connectMpGoLive"))==null||t.addEventListener("click",()=>{const a=Jh();if((a==null?void 0:a.error)==="signin")return f("Sign in first");if((a==null?void 0:a.error)==="none_selected")return f("Select at least one destination");if(a!=null&&a.error)return f(String(a.error));f("Multi-platform session started · TEST MODE"),ra()}),(s=e.querySelector("#connectMpEnd"))==null||s.addEventListener("click",()=>{Qh(),f("Session ended"),ra()})}function Sr(e=document,t){var i,n,o;const s=()=>{if(typeof t=="function")return t();e.innerHTML=wr(),Sr(e)};(i=e.querySelector("#connect-age"))==null||i.addEventListener("change",r=>{const c=r.target.checked;Wo(c?{ageConfirmed:!0}:{ageConfirmed:!1,rulesAccepted:!1}),s()}),(n=e.querySelector("#connect-rules"))==null||n.addEventListener("change",r=>{Wo({rulesAccepted:r.target.checked}),s()}),(o=e.querySelector("#connect-start"))==null||o.addEventListener("click",()=>{const r=e.querySelector("#connect-blocked");r==null||r.removeAttribute("hidden"),f(ip)}),d0(e);const a=De().elementId;(a==="connect-random-chat"||a==="connect-multistream")&&requestAnimationFrame(()=>{var r,c,d,u;(u=e.querySelector(`#${a}`))==null||u.scrollIntoView({behavior:(d=(c=(r=globalThis.window)==null?void 0:r.matchMedia)==null?void 0:c.call(r,"(prefers-reduced-motion: reduce)"))!=null&&d.matches?"instant":"smooth",block:"start"})})}async function oi(e,{method:t="GET",body:s,signal:a}={}){var r,c;const i=Js();if(!i)throw Object.assign(new Error("PIKK API not configured"),{code:"api_not_configured"});const n=await fetch(i+e,{method:t,credentials:"include",cache:"no-store",signal:a,headers:s===void 0?void 0:{"Content-Type":"application/json"},body:s===void 0?void 0:JSON.stringify(s)});let o=null;try{o=await n.json()}catch{}if(!n.ok)throw Object.assign(new Error(((r=o==null?void 0:o.error)==null?void 0:r.message)||"Request failed"),{status:n.status,code:(c=o==null?void 0:o.error)==null?void 0:c.code});return o}const np={interestCatalog:e=>oi("/interests/catalog",{signal:e}),topics:e=>oi("/interests/topics",{signal:e}),myInterests:e=>oi("/interests/me",{signal:e}),saveInterests:(e,t)=>oi("/interests/me",{method:"PUT",body:{interests:e},signal:t})},u0=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;function p0(e){const t={pokemon:"Pokémon",bmx:"BMX",atvs:"ATVs","dirt-bikes":"Dirt Bikes","western-lifestyle":"Western Lifestyle","home-and-lifestyle":"Home & Lifestyle"};return Object.hasOwn(t,e)?t[e]:e.split("-").map(s=>s[0].toUpperCase()+s.slice(1)).join(" ")}function m0(e){const t=e==null?void 0:e.interests;if(!Array.isArray(t)||!t.length||t.length>100||new Set(t).size!==t.length||!t.every(s=>typeof s=="string"&&s.length<=64&&u0.test(s)))throw new Error("Interest catalog unavailable");return[...t]}function $r(e,t){const s=e==null?void 0:e.interests;if(!Array.isArray(s)||new Set(s).size!==s.length||!s.every(a=>t.includes(a)))throw new Error("Interest preferences unavailable");return t.filter(a=>s.includes(a))}async function h0(e,t){const[s,a]=await Promise.all([e.interestCatalog(t),e.myInterests(t)]),i=m0(s);return{catalog:i,selected:$r(a,i)}}async function f0(e,t,s,a){const i=$r({interests:s},t),n=$r(await e.saveInterests(i,a),t);if(n.length!==i.length||n.some((o,r)=>o!==i[r]))throw new Error("The server did not confirm your selection");return n}function g0(){return L("PIKK Interests",`
    <section class="card" id="pikkInterests" aria-label="Private interest preferences">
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
      <a class="btn ghost" href="#/connect" style="margin-top:12px">Back to Connect</a>
    </section>
  `)}function v0(e,t=np){const s=e.querySelector("#pikkInterests");if(!s)return;const a=s.querySelector("#interestForm"),i=s.querySelector("#interestOptions"),n=s.querySelector("#interestFields"),o=s.querySelector("#interestStatus"),r=s.querySelector("#interestRetry"),c=s.querySelector("#interestSignIn"),d=s.querySelector("#interestSave"),u=s.querySelector("#interestClear"),p=s.querySelector("#interestCount");let m=[],g=[],v=!1,b=0,y=Ft();const k=R=>s.isConnected&&R===b&&pe(y);function S(R,x){const O=(R==null?void 0:R.status)===401||(R==null?void 0:R.status)===403;o.textContent=O?"Sign in with your PIKK account to access private interests.":x?"Could not load interests. No preferences were saved locally.":"Unable to save. Your changes have not been confirmed. Try saving again.",c.hidden=!O,r.hidden=!x||O,(x||O)&&(a.hidden=!0)}function $(R){v=R,n.disabled=R,d.disabled=R,u.disabled=R}function w(){p.textContent=g.length+" selected"}function P(){i.replaceChildren();for(const R of m){const x=s.ownerDocument.createElement("label");x.className="btn ghost";const O=s.ownerDocument.createElement("input");O.type="checkbox",O.value=R,O.checked=g.includes(R),O.addEventListener("change",()=>{v||(g=m.filter(K=>K===R?O.checked:g.includes(K)),w(),o.textContent="Unsaved changes.")}),x.append(O,s.ownerDocument.createTextNode(" "+p0(R))),i.append(x)}w()}async function T(){y=Ft();const R=++b;r.hidden=!0,c.hidden=!0,a.hidden=!0,o.textContent="Loading your preferences…",$(!0);try{const x=await h0(t);if(!k(R))return;m=x.catalog,g=x.selected,P(),a.hidden=!1,o.textContent="Choose your interests, then save."}catch(x){k(R)&&S(x,!0)}finally{k(R)&&$(!1)}}const C=un(()=>{!s.isConnected||pe(y)||(b++,m=[],g=[],i.replaceChildren(),w(),$(!1),a.hidden=!0,r.hidden=!1,c.hidden=!0,o.textContent="Your account changed. Reload your preferences.")}),E=new MutationObserver(()=>{s.isConnected||(C(),E.disconnect())});E.observe(s.ownerDocument.body,{childList:!0,subtree:!0}),r.addEventListener("click",T),u.addEventListener("click",()=>{v||(g=[],P(),o.textContent="Unsaved changes. Save to clear your preferences.")}),a.addEventListener("submit",async R=>{if(R.preventDefault(),v||a.hidden)return;if(!pe(y)){a.hidden=!0,r.hidden=!1,o.textContent="Your account changed. Reload your preferences.";return}const x=++b,O=[...g];$(!0),o.textContent="Saving your preferences…";try{const K=await f0(t,m,O);if(!k(x))return;g=K,P(),o.textContent="Your interests are saved to your PIKK account."}catch(K){k(x)&&S(K,!1)}finally{k(x)&&$(!1)}}),T()}async function ac(e,t){const s=Js();if(!s)throw new Error("PIKK API not configured");const a=await fetch(s+"/api/girl-talk/"+e,{credentials:"include",cache:"no-store",signal:t});let i=null;try{i=await a.json()}catch{}if(!a.ok)throw Object.assign(new Error("Girl Talk unavailable"),{status:a.status});return i}const b0={eligibility:e=>ac("eligibility",e),categories:e=>ac("categories",e)};function y0(){return L("Girl Talk",`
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
      <a class="girl-action" href="#/connect" style="margin-top:12px">Back to Connect</a>
    </section>`)}function k0(e,t=b0){const s=e.querySelector("#pikkGirlTalk");if(!s)return;const a=s.querySelector("#girlTalkStatus"),i=s.querySelector("#girlTalkDirectory"),n=s.querySelector("#girlTalkCategories"),o=s.querySelector("#girlTalkSignIn"),r=s.querySelector("#girlTalkAge"),c=s.querySelector("#girlTalkRetry");let d=0,u=Ft(),p;function m(){i.hidden=!0,n.replaceChildren(),o.hidden=!0,r.hidden=!0,c.hidden=!0}async function g(){p==null||p.abort(),p=new AbortController;const y=p.signal;u=Ft();const k=++d;m(),a.textContent="Checking access…";const S=()=>s.isConnected&&k===d&&pe(u);try{const $=await t.eligibility(y);if(!S())return;if(($==null?void 0:$.isEligible)!==!0){a.textContent=($==null?void 0:$.reason)==="email_verification_required"?"Verify your email to continue.":($==null?void 0:$.reason)==="age_verification_required"?"Verify your adult status to continue.":"Your account is not eligible for this private community.",o.hidden=($==null?void 0:$.reason)!=="email_verification_required",r.hidden=($==null?void 0:$.reason)!=="age_verification_required",c.hidden=!1;return}const w=await t.categories(y);if(!S())return;if(!Array.isArray(w==null?void 0:w.categories)||!w.categories.every(P=>P&&typeof P.slug=="string"&&typeof P.name=="string"&&typeof P.description=="string"))throw new Error("Invalid catalog");for(const P of w.categories){const T=s.ownerDocument,C=T.createElement("details"),E=T.createElement("summary"),R=T.createElement("p");C.className="girl-category",E.textContent=P.name,R.textContent=P.description,C.append(E,R),n.append(C)}a.textContent="Welcome to the Girl Talk category directory.",i.hidden=!1}catch($){if(!S())return;m(),a.textContent=($==null?void 0:$.status)===401?"Sign in with your PIKK account to continue.":($==null?void 0:$.status)===403?"Access is restricted for this account.":"Girl Talk is temporarily unavailable.",o.hidden=($==null?void 0:$.status)!==401,c.hidden=!1}}const v=un(()=>{s.isConnected&&!pe(u)&&(d++,p==null||p.abort(),m(),a.textContent="Your account changed. Check access again.",c.hidden=!1)}),b=new MutationObserver(()=>{s.isConnected||(p==null||p.abort(),v(),b.disconnect())});b.observe(s.ownerDocument.body,{childList:!0,subtree:!0}),c.addEventListener("click",g),g()}function w0(e){const t=e==null?void 0:e.topics,s=i=>typeof i=="string"&&i.length<=100&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(i);if(!Array.isArray(t)||!t.length||t.length>300||new Set(t.map(i=>i==null?void 0:i.id)).size!==t.length||t.some(i=>!i||!s(i.id)||typeof i.label!="string"||!i.label.trim()||i.label.length>100||i.parent!==null&&!s(i.parent)))throw new Error("Topic catalog unavailable");const a=new Set(t.filter(i=>i.parent===null).map(i=>i.id));if(t.some(i=>i.parent!==null&&!a.has(i.parent)))throw new Error("Topic hierarchy unavailable");return t.map(({id:i,label:n,parent:o})=>({id:i,label:n,parent:o}))}function S0(e,t){var s,a;return((s=e.find(i=>i.id===t))==null?void 0:s.id)||((a=e.find(i=>i.parent===null))==null?void 0:a.id)||""}function $0(){return L("PIKK Topic Discussions",`
  <section class="card" id="pikkTopicDiscussions">
    <p class="kicker">PIKK CONNECT · INTERESTS</p>
    <h2>Find the conversation</h2>
    <p>Browse interests and gaming genres. Discuss games; third-party games are not playable inside PIKK.</p>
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
  </section>`)}function E0(e,t={interests:np,posts:Be,safety:hr}){const s=e.querySelector("#pikkTopicDiscussions");if(!s)return;const a=s.querySelector("#topicChoice"),i=s.querySelector("#topicStatus"),n=s.querySelector("#topicFeed"),o=s.querySelector("#topicCompose"),r=s.querySelector("#topicSignIn"),c=Ft(),d=De().query.feed==="personalized",u=De().query.feed==="saved";let p=[],m=0,g=!1;const v=T=>s.isConnected&&T===m&&pe(c),b=T=>{i.textContent=(T==null?void 0:T.status)===401?"Sign in to read and participate.":(T==null?void 0:T.code)==="email_unverified"?"Verify your email before posting.":"Request failed. Please retry.",(T==null?void 0:T.status)===401&&(r.hidden=!1,o.hidden=!0,n.replaceChildren())},k=un(()=>{!s.isConnected||pe(c)||(m++,n.replaceChildren(),o.hidden=!0,a.disabled=!0,i.textContent="Account changed. Reopen this page.")}),S=new MutationObserver(()=>{s.isConnected||(k(),S.disconnect())});S.observe(s.ownerDocument.body,{childList:!0,subtree:!0});function $(T){n.innerHTML=T.length?T.map(C=>`<article class="card topic-post" data-id="${l(C.id)}">
   <strong>@${l(C.author||"member")}</strong><p class="body-text">${l(C.body)}</p>
   <div class="row wrap" style="gap:8px">
    <button type="button" class="btn ghost" data-action="like" data-liked="${Number(C.liked_by_me)?1:0}">${Number(C.liked_by_me)?"Unlike":"Like"} · ${Number(C.like_count)||0}</button>
    <button type="button" class="btn ghost" data-action="comments">Comments · ${Number(C.comment_count)||0}</button>
    <button type="button" class="btn ghost" data-action="bookmark" data-saved="${Number(C.bookmarked_by_me)?1:0}">${Number(C.bookmarked_by_me)?"Unsave":"Save"}</button>
    <button type="button" class="btn ghost" data-action="report">Report</button>
   </div>
   <div class="topic-comments" hidden><div class="topic-comment-list"></div><form class="topic-comment-form"><label>Comment <input name="body" required maxlength="2000"></label><button class="btn ghost" type="submit">Send</button></form></div>
   <form class="topic-report-form" hidden><label>Report reason <select name="category">${Sn.map(E=>`<option value="${l(E)}">${l(E.replaceAll("_"," "))}</option>`).join("")}</select></label><button class="btn ghost" type="submit">Submit report</button></form>
  </article>`).join(""):u?'<p class="muted">No accessible saved posts yet.</p>':d?'<p class="muted">No posts match your saved interests yet. <a href="#/interests">Choose interests</a> or <a href="#/topics">browse topics</a>.</p>':'<p class="muted">No posts in this topic yet. Start the conversation.</p>'}async function w(){const T=++m;n.replaceChildren(),o.hidden=!0,i.textContent="Loading posts…";try{const C=await(u?t.posts.savedPosts():d?t.posts.myInterestFeed():t.posts.discoverTopic(a.value));if(!v(T))return;if(!Array.isArray(C==null?void 0:C.posts))throw new Error;$(C.posts),o.hidden=d||u,r.hidden=!0,i.textContent=u?"Your private saved posts.":d?"Latest posts matching your saved interests.":"Showing latest posts in this topic."}catch(C){v(T)&&b(C)}}async function P(){const T=++m;if(d||u){a.hidden=!0,s.querySelector('label[for="topicChoice"]').hidden=!0,await w();return}try{if(p=w0(await t.interests.topics()),!v(T))return;a.innerHTML=p.map(C=>`<option value="${l(C.id)}">${C.parent?" — ":""}${l(C.label)}</option>`).join(""),a.value=S0(p,De().query.topic),a.disabled=!1,await w()}catch(C){v(T)&&b(C)}}a.addEventListener("change",()=>{pe(c)&&G("#/topics?topic="+encodeURIComponent(a.value))}),o.addEventListener("submit",async T=>{if(T.preventDefault(),d||u||g||!pe(c)||o.hidden)return;const C=s.querySelector("#topicBody"),E=C.value.trim(),R=a.value,x=m;if(E){g=!0,o.querySelector("button").disabled=!0;try{await t.posts.createTopicText(R,E),v(x)&&(C.value="",await w())}catch(O){v(x)&&b(O)}finally{g=!1,o.querySelector("button").disabled=!1}}}),n.addEventListener("click",async T=>{const C=T.target.closest("[data-action]"),E=C==null?void 0:C.closest(".topic-post");if(!E||!pe(c))return;const R=m,x=E.dataset.id,O=C.dataset.action;C.disabled=!0;try{if(O==="like"&&(await(C.dataset.liked==="1"?t.posts.unlike(x):t.posts.like(x)),v(R)&&await w()),O==="bookmark"&&(await(C.dataset.saved==="1"?t.posts.unbookmark(x):t.posts.bookmark(x)),v(R)&&await w()),O==="report"&&(E.querySelector(".topic-report-form").hidden=!E.querySelector(".topic-report-form").hidden),O==="comments"){const K=E.querySelector(".topic-comments");if(K.hidden=!K.hidden,!K.hidden){const I=await t.posts.comments(x);v(R)&&E.isConnected&&(K.querySelector(".topic-comment-list").innerHTML=(I.comments||[]).map(N=>`<p><strong>@${l(N.author||"member")}</strong> ${l(N.body)}</p>`).join("")||"<p>No comments yet.</p>")}}}catch(K){v(R)&&b(K)}finally{C.disabled=!1}}),n.addEventListener("submit",async T=>{const C=T.target,E=C.closest(".topic-post");if(!E||!pe(c))return;T.preventDefault();const R=C.querySelector("button");if(R.disabled)return;R.disabled=!0;const x=m;try{if(C.classList.contains("topic-comment-form")){const O=C.elements.body,K=O.value.trim();if(!K)return;await t.posts.comment(E.dataset.id,K),v(x)&&(O.value="",await w())}C.classList.contains("topic-report-form")&&(await t.safety.report({targetType:"post",targetId:E.dataset.id,category:C.elements.category.value}),v(x)&&(C.hidden=!0,i.textContent="Report submitted to PIKK."))}catch(O){v(x)&&b(O)}finally{R.disabled=!1}}),P()}const rp="pikk_forum_local_v1",cs=[["music","Music & Artists","♫"],["business","Business & Money","$"],["relationships","Relationships","♡"],["gaming","Gaming","♜"],["sports","Sports","★"],["entertainment","Entertainment","▶"],["lifestyle","Lifestyle","✦"],["general","General Discussion","#"]],Er=new Set(cs.map(e=>e[0])),oa=e=>String(e||"").trim();function la(){try{const e=JSON.parse(localStorage.getItem(rp)||"{}");return{posts:Array.isArray(e.posts)?e.posts.filter(t=>t&&Er.has(t.topic)).slice(-150):[],votes:e.votes&&typeof e.votes=="object"?e.votes:{},hidden:Array.isArray(e.hidden)?e.hidden:[]}}catch{return{posts:[],votes:{},hidden:[]}}}function li(e){try{return localStorage.setItem(rp,JSON.stringify(e)),!0}catch{return f("Local storage unavailable"),!1}}function x0(e,t,s,a){var o;let i=e.posts.filter(r=>!e.hidden.includes(r.id)&&(s==="all"||r.topic===s));const n=r=>Object.entries(e.votes).reduce((c,d)=>c+(d[0].startsWith(r.id+":")&&Number(d[1])||0),0);if(i.sort((r,c)=>{var d,u;return a==="top"?n(c)-n(r):a==="discussed"?(((d=c.replies)==null?void 0:d.length)||0)-(((u=r.replies)==null?void 0:u.length)||0):c.when-r.when}),!i.length){const r=((o=cs.find(d=>d[0]===s))==null?void 0:o[1])||"this community";return'<div class="pikk-forum-empty" role="status">'+(s==="all"?"No discussions yet. Start the first conversation on this browser.":"No discussions in "+l(r)+" yet. Choose All discussions to browse other topics, or start a conversation here.")+"</div>"}return i.map(r=>{var p;const c=((p=cs.find(m=>m[0]===r.topic))==null?void 0:p[1])||"Community",d=Array.isArray(r.replies)?r.replies:[],u=Number(e.votes[r.id+":"+((t==null?void 0:t.id)||"guest")])||0;return'<article class="pikk-forum-post"><div class="pikk-forum-votes"><button data-fvote="1" data-id="'+l(r.id)+'" aria-label="Upvote '+l(r.title)+'" aria-pressed="'+(u===1)+'" '+(t?"":"disabled")+">▲</button><b>"+n(r)+'</b><button data-fvote="-1" data-id="'+l(r.id)+'" aria-label="Downvote '+l(r.title)+'" aria-pressed="'+(u===-1)+'" '+(t?"":"disabled")+'>▼</button></div><div class="pikk-forum-post-content"><p class="pikk-forum-meta">'+l(c)+" · u/"+l(r.author)+" · local preview</p><h3>"+l(r.title)+'</h3><p class="pikk-forum-text">'+l(r.body)+'</p><button class="pikk-forum-reply-button" data-fopen="'+l(r.id)+'" aria-expanded="false" aria-controls="pikk-forum-thread-'+l(r.id)+'">▤ '+d.length+" replies</button> "+(t&&t.id!==r.owner?'<button class="pikk-forum-reply-button" data-freport="'+l(r.id)+'">◇ Hide / report locally</button>':"")+'<div class="pikk-forum-thread" id="pikk-forum-thread-'+l(r.id)+'" data-thread="'+l(r.id)+'" hidden>'+d.map(m=>'<p class="pikk-forum-comment"><strong>'+l(m.author)+"</strong> "+l(m.body)+"</p>").join("")+(t?'<form data-freply="'+l(r.id)+'"><label for="pikk-forum-reply-'+l(r.id)+'">Reply</label><textarea id="pikk-forum-reply-'+l(r.id)+'" maxlength="1000" required rows="2" placeholder="Join the discussion"></textarea><button class="btn primary" type="submit">Reply · local</button></form>':'<a href="#/profile" class="btn ghost">Sign in to reply</a>')+"</div></div></article>"}).join("")}function A0(){const e=_().user,t=cs.map(s=>'<button data-ftopic="'+s[0]+'" type="button" aria-pressed="false"><span>'+s[2]+"</span>"+l(s[1])+"</button>").join("");return L("PIKK Communities",'<section class="pikk-forum-hero"><p class="kicker">PIKK CONNECT · TOPICS & DISCUSSIONS</p><h2>Find your people. <span>Start the conversation.</span></h2><p>Explore communities around what matters to you. Discuss, upvote, reply and discover new ideas.</p><a class="btn ghost" href="#/community">PIKK Lounge</a> <a class="btn ghost" href="#/posts">Social Posts</a></section><p class="pikk-forum-warning"><b>TEST MODE:</b> These conversations and votes are saved only in this browser. No public posting, account verification or server-side moderation is active.</p><div id="pikkForum" class="pikk-forum-layout"><aside class="pikk-forum-sidebar"><h3>Explore topics</h3><button class="on" data-ftopic="all" aria-pressed="true">✦ All discussions</button>'+t+'</aside><main class="pikk-forum-center"><nav class="pikk-forum-sort" aria-label="Sort posts"><button class="on" data-fsort="new" aria-pressed="true">✦ New</button><button data-fsort="top" aria-pressed="false">▲ Top</button><button data-fsort="discussed" aria-pressed="false">▤ Discussed</button></nav><div class="pikk-forum-topic-board"><h3>Discover communities</h3><div class="pikk-forum-topic-cards">'+cs.map(s=>'<button data-ftopic="'+s[0]+'" aria-pressed="false"><span>'+s[2]+"</span><strong>"+l(s[1])+"</strong></button>").join("")+'</div></div><section class="pikk-forum-compose"><h3>Start a discussion</h3>'+(e?'<form id="pikkForumForm"><label for="pikkForumTopic">Community</label><select id="pikkForumTopic">'+cs.map(s=>'<option value="'+s[0]+'">'+l(s[1])+"</option>").join("")+'</select><label for="pikkForumTitle">Title</label><input id="pikkForumTitle" required maxlength="110" placeholder="What is on your mind?" /><label for="pikkForumBody">Discussion</label><textarea id="pikkForumBody" required maxlength="4000" rows="3" placeholder="Ask a question or share a thought..."></textarea><button class="btn primary" type="submit">Publish locally · TEST MODE</button></form>':'<p class="muted">Sign in with a PIKK demo account to write discussions and vote.</p><a href="#/profile" class="btn primary">Sign in</a>')+'</section><section><h3 class="pikk-forum-feed-title">Community discussions</h3><p id="pikkForumFilterStatus" class="muted" role="status" aria-live="polite"></p><div id="pikkForumFeed"></div></section></main><aside class="pikk-forum-info"><h3>About PIKK Communities</h3><p>Topic-based discussion with an original PIKK look, separate from the live Lounge and social feed.</p><h3>Community safety</h3><p>Respect others. No harassment, hate, scams or personal information. Reports on this preview only hide posts on your device.</p><a href="#/guidelines">Community Guidelines</a></aside></div>',{lead:"Topic communities · discussions · voting · replies · local preview"})}function T0(e){const t=e.querySelector("#pikkForum");if(!t)return;let s="all",a="new";const i=()=>_().user,n=t.querySelector("#pikkForumFeed"),o=t.querySelector("#pikkForumFilterStatus"),r=()=>{var v;const u=la();n.innerHTML=x0(u,i(),s,a);const p=u.posts.filter(b=>!u.hidden.includes(b.id)&&(s==="all"||b.topic===s)).length,m=s==="all"?"All discussions":((v=cs.find(b=>b[0]===s))==null?void 0:v[1])||"Community",g={new:"Newest first",top:"Top voted",discussed:"Most discussed"}[a];o.textContent=`${m} · ${p} ${p===1?"discussion":"discussions"} · ${g}`},c=new URLSearchParams(location.hash.split("?")[1]||"").get("topic");Er.has(c)&&(s=c);function d(u,p,m){t.querySelectorAll(u).forEach(g=>{let v=g.dataset[p]===m;g.classList.toggle("on",v),g.setAttribute("aria-pressed",String(v))})}d("[data-ftopic]","ftopic",s),t.addEventListener("click",u=>{var y;const p=u.target.closest("[data-ftopic]");if(p){s=p.dataset.ftopic,d("[data-ftopic]","ftopic",s);const k=t.querySelector("#pikkForumTopic");k&&s!=="all"&&(k.value=s),r();return}const m=u.target.closest("[data-fsort]");if(m){a=m.dataset.fsort,d("[data-fsort]","fsort",a),r();return}const g=u.target.closest("[data-fopen]");if(g){const k=t.querySelector('[data-thread="'+g.dataset.fopen+'"]');k&&(k.hidden=!k.hidden,g.setAttribute("aria-expanded",String(!k.hidden)));return}const v=u.target.closest("[data-fvote]");if(v&&i()){const k=la(),S=v.dataset.id+":"+i().id,$=Number(v.dataset.fvote);if(k.votes[S]=k.votes[S]===$?0:$,li(k)){const w=v.dataset.id,P=v.dataset.fvote;r(),(y=[...n.querySelectorAll("[data-fvote]")].find(T=>T.dataset.id===w&&T.dataset.fvote===P))==null||y.focus()}return}const b=u.target.closest("[data-freport]");if(b&&i()){if(!confirm("Hide this post on this browser? This will NOT submit a report to a server."))return;const k=la();k.hidden.push(b.dataset.freport),li(k)&&r(),f("Hidden locally only — no server report submitted")}}),t.addEventListener("submit",u=>{var m,g,v,b;const p=u.target;if(!(!(p instanceof HTMLFormElement)||!i())){if(u.preventDefault(),p.id==="pikkForumForm"){const y=oa((m=p.querySelector("input"))==null?void 0:m.value),k=oa((g=p.querySelector("textarea"))==null?void 0:g.value),S=(v=p.querySelector("select"))==null?void 0:v.value;if(!y||!k||!Er.has(S))return;const $=la();$.posts.push({id:"local-"+Date.now()+"-"+Math.random().toString(36).slice(2,8),owner:i().id,author:oa(i().username).slice(0,30)||"Member",title:y,body:k,topic:S,when:Date.now(),replies:[]}),li($)&&(s=S,d("[data-ftopic]","ftopic",s),p.reset(),r(),f("Saved only on this browser · TEST MODE"))}else if(p.dataset.freply){const y=oa((b=p.querySelector("textarea"))==null?void 0:b.value);if(!y)return;const k=la(),S=k.posts.find($=>$.id===p.dataset.freply);if(!S)return;if(S.replies||(S.replies=[]),S.replies.push({author:oa(i().username).slice(0,30)||"Member",body:y}),li(k)){r();const $=t.querySelector('[data-thread="'+S.id+'"]'),w=t.querySelector('[data-fopen="'+S.id+'"]');$&&w&&($.hidden=!1,w.setAttribute("aria-expanded","true"),w.focus()),f("Reply saved locally")}}}}),r()}function C0(){const e=ge.filter(s=>(s.category||"")==="Music Videos"&&s.embed);return(e.length?e:ge.filter(s=>s.embed)).slice(0,10).map((s,a)=>({id:`clip_${s.id}`,videoId:s.id,title:s.title,artist:s.artist||"DatBoiSkeet",embed:s.embed,youtube:s.youtube,blurb:a%3===0?"Clip cut · DEMO":a%3===1?"Highlight · DEMO":"Short · DEMO"}))}function P0(e,t){return`
    <article class="shorts-card" data-clip-id="${l(e.id)}" id="shorts-card-${t}">
      <div class="shorts-stage">
        <div class="shorts-embed hero-video">
          <iframe
            src="${l(kt(e.embed))}"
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
            <a class="btn ghost" href="#/videos">Full Videos</a>
            <a class="btn ghost" href="#/live">Live channels</a>
          </div>
        </div>
      </div>
    </article>`}function ic(){const e=C0(),s=`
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
      ${e.map(P0).join("")||'<p class="muted">No demo clips seeded.</p>'}
    </div>
    <p class="muted" style="margin:12px 0 0;font-size:12px;text-align:center">
      End of DEMO feed · ${e.length} clips · Scroll for more when real clip uploads ship
    </p>`;return L("Shorts / Clips",s,{lead:"Posts · short-form feed · Picture / Short / Video create on Posts · TEST MODE"})}function nc(e){fn(e),e.querySelectorAll(".shorts-card").forEach(t=>{t.addEventListener("focusin",()=>{t.classList.add("is-focus")})}),e.querySelector(".shorts-card")||f("No demo clips · add MVs in data.js")}const ji=[{id:"ny",name:"NY",tag:"East coast",still:"/blockwars-preview/preview-ny-still.jpg",fighter:"Brooklyn Brawler",blurb:"Street-pressured power from the five boroughs. Heavy combos, tight corners — TEST MODE teaser only."},{id:"la",name:"LA",tag:"West coast",still:"/blockwars-preview/preview-la-still.jpg",fighter:"Sunset Striker",blurb:"Flashy footwork under neon skies. Style meets speed — Coming Soon, not a real match engine."},{id:"chi",name:"Chicago",tag:"Midwest",still:"/blockwars-preview/preview-chi-still.jpg",fighter:"Windy City Wall",blurb:"Defense-first grit from the lakefront. Hold the block — lobby demo only, no live fights yet."}];function I0(e){return ji.map(t=>{const s=t.id===e?" is-active":"",a=t.id===e?"true":"false";return`<button type="button" class="bw-city-card${s}" data-city="${l(t.id)}" aria-pressed="${a}" aria-label="${l(t.name)} fighter"><img src="${l(t.still)}" alt="" width="120" height="160" loading="lazy" decoding="async" /><span class="bw-city-meta"><span class="bw-city-name">${l(t.name)}</span><span class="bw-city-tag">${l(t.tag)}</span></span></button>`}).join("")}function M0(e){return`<div class="bw-focus" id="bwFocus" data-city="${l(e.id)}"><div class="bw-focus-still"><img id="bwFocusImg" src="${l(e.still)}" alt="${l(e.fighter)}" width="110" height="140" /></div><div class="bw-focus-copy"><p class="bw-focus-city">${l(e.name)} · ${l(e.tag)}</p><h3 id="bwFocusName">${l(e.fighter)}</h3><p id="bwFocusBlurb">${l(e.blurb)}</p></div></div>`}function L0(){const e=ji[0],t=`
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
        ${I0(e.id)}
      </div>

      ${M0(e)}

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
    </div>`;return L("Block Wars",t,{lead:"Coming Soon · lobby fighter select · preview video · not playable yet."})}function D0(e,t){const s=ji.find(c=>c.id===t)||ji[0];e.querySelectorAll(".bw-city-card").forEach(c=>{const d=c.getAttribute("data-city")===s.id;c.classList.toggle("is-active",d),c.setAttribute("aria-pressed",d?"true":"false")});const a=e.querySelector("#bwFocus"),i=e.querySelector("#bwFocusImg"),n=e.querySelector("#bwFocusName"),o=e.querySelector("#bwFocusBlurb"),r=e.querySelector(".bw-focus-city");a&&a.setAttribute("data-city",s.id),i&&(i.src=s.still,i.alt=s.fighter),n&&(n.textContent=s.fighter),o&&(o.textContent=s.blurb),r&&(r.textContent=`${s.name} · ${s.tag}`)}function _0(e){var i,n;(i=e.querySelector("#bwCityGrid"))==null||i.addEventListener("click",o=>{const r=o.target.closest(".bw-city-card");r&&(o.preventDefault(),D0(e,r.getAttribute("data-city")))}),(n=e.querySelector("#bwEnterArena"))==null||n.addEventListener("click",o=>{o.preventDefault(),f("Block Wars arena is Coming Soon — lobby demo only. No match engine yet.")});const t=e.querySelector("#bwCsVideo"),s=e.querySelector("#bwCsPlay");if(!t)return;const a=()=>{if(!s)return;const o=t.paused||t.ended;s.hidden=!o,s.setAttribute("aria-hidden",o?"false":"true")};s==null||s.addEventListener("click",o=>{o.preventDefault(),t.play().catch(()=>{})}),t.addEventListener("play",()=>{Rs(),a()}),t.addEventListener("pause",()=>{wt(),a()}),t.addEventListener("ended",()=>{wt(),a()}),t.addEventListener("pointerdown",()=>{t.paused||Rs()}),a()}function O0(){return L("PIKK Arcade",`
    <section class="pikk-arcade-intro card" aria-label="PIKK Arcade">
      <div class="pikk-arcade-heading">
        <div>
          <p class="kicker">Play · Compete · Hang out</p>
          <div class="pikk-arcade-brand"><img src="${l(_a({artwork:"/brand/pikk-logo-official.png"}))}" alt="PIKK" loading="eager" decoding="async"/><span>ARCADE</span></div>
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
      ${rt.map((e,t)=>`
        <article class="pikk-arcade-card pikk-game-${l(e.theme)}">
          <div class="pikk-arcade-card-header"><span class="pikk-arcade-number">${t+1}</span><h3>${l(e.name)}</h3></div>
          <div class="pikk-arcade-art" aria-label="${l(e.name)} preview artwork">
            ${e.artwork?`<img src="${l(_a(e))}" alt="${l(e.name)} concept artwork" loading="lazy" decoding="async"/>`:`<span class="pikk-arcade-symbol" aria-hidden="true">${e.icon}</span>`}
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
  `,{lead:"Fifteen upcoming games · mobile-first catalog · previews only"})}function q0(e){const t=rt.length,s=(Math.trunc(Number(e)||0)%t+t)%t,a=rt[s];return{index:s,total:t,title:a.name,description:a.description,players:a.players,image:_a(a)}}function op(e,t){const s=String(t||"").trim().toLowerCase();return!s||[e.name,e.description].join(" ").toLowerCase().includes(s)}function rc(e){return rt.flatMap((t,s)=>op(t,e)?[s]:[])}function R0(e){var y;const t=e.querySelector(".pikk-arcade-grid");if(!t)return;const s=e.querySelector("#pikkArcadeSearch");if(s){const k=[...((y=t.querySelectorAll)==null?void 0:y.call(t,".pikk-arcade-card"))||[]],S=e.querySelector("#pikkArcadeSearchClear"),$=e.querySelector("#pikkArcadeSearchStatus"),w=e.querySelector("#pikkArcadeNoMatches"),P=()=>{const T=s.value;let C=0;k.forEach((E,R)=>{const x=op(rt[R],T);E.hidden=!x,x&&C++}),S&&(S.hidden=!T),w&&(w.hidden=C!==0),$&&($.textContent=T.trim()?"Showing "+C+" of "+rt.length+" games":"Showing all "+rt.length+" games")};s.addEventListener("input",P),s.addEventListener("keydown",T=>{T.key!=="Escape"||!s.value||T.isComposing||(T.preventDefault(),s.value="",P())}),S==null||S.addEventListener("click",()=>{s.value="",P(),s.focus()}),P()}const a=e.querySelector("#pikkArcadeLightbox");if(!a||typeof a.showModal!="function")return;let i=0,n=null,o=rc("");const r=a.querySelector("[data-arcade-prev]"),c=a.querySelector("[data-arcade-next]"),d=a.querySelector("[data-arcade-full-image]"),u=a.querySelector("[data-arcade-title]"),p=a.querySelector("[data-arcade-description]"),m=a.querySelector("[data-arcade-players]"),g=a.querySelector("[data-arcade-counter]"),v=k=>{const S=q0(k);i=S.index,d.src=S.image,d.alt=S.title+" concept artwork",u.textContent=S.title,p.textContent=S.description,m.textContent=S.players+(S.players==="1"?" Player · Preview only":" Players · Preview only"),g.textContent=String(o.indexOf(i)+1).padStart(2,"0")+" / "+String(o.length).padStart(2,"0")},b=k=>{const S=o.indexOf(i);if(S===-1||o.length<2)return;const $=(S+k+o.length)%o.length;v(o[$])};t.addEventListener("click",k=>{const S=k.target.closest("[data-game-preview]");if(!S)return;n=S;const $=Number(S.dataset.gamePreview);o=rc(s==null?void 0:s.value),o.includes($)||(o=[$]),r&&(r.disabled=o.length<2),c&&(c.disabled=o.length<2),v($),a.showModal()}),a.addEventListener("click",k=>{k.target===a||k.target.closest("[data-arcade-close]")?a.close():k.target.closest("[data-arcade-prev]")?b(-1):k.target.closest("[data-arcade-next]")&&b(1)}),a.addEventListener("keydown",k=>{(k.key==="ArrowLeft"||k.key==="ArrowRight")&&(k.preventDefault(),b(k.key==="ArrowRight"?1:-1))}),a.addEventListener("close",()=>{n!=null&&n.isConnected&&n.focus()})}function N0(){return L("PIKK Dating & Connections",`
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
  `,{lead:"Dating · mutual matches · live connections"})}function B0(e){const t=new Set(["dating-discover","dating-experiences","dating-live","dating-safety"]),s=[...e.querySelectorAll("[data-dating-jump]")];function a(n,o=!1){if(!t.has(n))return;const r=e.querySelector("#"+n);if(r&&(s.forEach(c=>{const d=c.dataset.datingJump===n;c.classList.toggle("is-active",d),c.setAttribute("aria-pressed",String(d))}),o)){const c=window.matchMedia("(prefers-reduced-motion: reduce)").matches;r.scrollIntoView({behavior:c?"auto":"smooth",block:"start"}),r.focus({preventScroll:!0})}}s.forEach(n=>n.addEventListener("click",()=>a(n.dataset.datingJump,!0)));const i=De().elementId;t.has(i)&&window.setTimeout(()=>{e.querySelector("#"+i)&&a(i,!0)},80)}const An=Object.freeze({roundSeconds:60,baseRounds:3,voteSeconds:10,rematchSeconds:5}),K0=Object.freeze({tiebreakerRounds:1,contestantsMayVote:!1,rematchRequiresAllContestants:!0}),Fi=An.roundSeconds,To=An.voteSeconds,Ui=An.rematchSeconds,Sa=An.baseRounds;let j0=0;const Co=()=>new Date().toISOString();function F0({inviterId:e,inviteeId:t,consentAccepted:s,blocked:a=!1}){if(s!==!0)return{error:"consent_required"};if(a)return{error:"blocked"};const i=Co();return{id:`test-rvi-${++j0}`,inviter_id:e,invitee_id:t,mode:"roast_1v1",status:"pending",inviter_consent_at:i,invitee_consent_at:null,created_at:i,testMode:!0}}function oc(e,{accept:t,consentAccepted:s}){return!e||e.status!=="pending"?{error:"not_found"}:t?s!==!0?{error:"consent_required"}:{...e,status:"accepted",invitee_consent_at:Co()}:{...e,status:"declined"}}function U0(e){return!!e&&e.status==="accepted"&&!!e.inviter_consent_at&&!!e.invitee_consent_at}function lp(e,{eligibleViewerIds:t=[],rules:s=K0}={}){if(!U0(e))throw new Error("consent_required: both contestants must accept before a match starts");const a=[e.inviter_id,e.invitee_id],i={mode:"roast_1v1"};return{testMode:!0,inviteId:e.id,contestants:a,...i,rules:s,eligibleViewerIds:[...new Set(t)].filter(n=>s.contestantsMayVote||!a.includes(n)),phase:"round",round:1,seconds:Fi,votes:[0,0],votersThisRound:[],scores:[0,0],roundWinners:[],gifts:[0,0],rematchAgreement:{},rematch:null,reports:[],winner:null,result:null,tieBreaker:!1,tiebreakersPlayed:0}}function G0(e,t,s){if(e.phase!=="vote"||![0,1].includes(t)||!e.eligibleViewerIds.includes(s)||e.votersThisRound.includes(s)||!e.rules.contestantsMayVote&&e.contestants.includes(s))return e;const a=[...e.votes];return a[t]+=1,{...e,votes:a,votersThisRound:[...e.votersThisRound,s]}}function V0(e){return{voted:e.votersThisRound.length,eligible:e.eligibleViewerIds.length}}function H0(e,t,s=1){if(!["round","vote"].includes(e.phase)||![0,1].includes(t)||!(s>0))return e;const a=[...e.gifts];return a[t]+=s,{...e,gifts:a}}function z0(e,t,s){var o;if(e.phase!=="rematch"||!e.contestants.includes(s)||s in e.rematchAgreement)return e;const a={...e.rematchAgreement,[s]:!!t};return t?(((o=e.rules)==null?void 0:o.rematchRequiresAllContestants)!==!1?e.contestants.every(r=>a[r]===!0):!0)?{...e,rematchAgreement:a,rematch:"agreed",phase:"finished",seconds:0}:{...e,rematchAgreement:a}:{...e,rematchAgreement:a,rematch:"declined",phase:"finished",seconds:0}}function W0(e,t){if(e.rematch!=="agreed"||(t==null?void 0:t.id)!==e.inviteId)throw new Error("rematch_not_agreed");return lp(t,{eligibleViewerIds:e.eligibleViewerIds})}function Y0(e,{reporterId:t,targetId:s,reason:a}){return!t||!a?e:{...e,reports:[...e.reports,{reporterId:t,targetId:s||null,reason:a,at:Co(),localOnly:!0}]}}function cp(e){if(!["round","vote","rematch"].includes(e.phase))return e;if(e.seconds>1)return{...e,seconds:e.seconds-1};if(e.phase==="round")return{...e,phase:"vote",seconds:To,votes:[0,0],votersThisRound:[]};if(e.phase==="vote"){const t=e.votes[0]===e.votes[1]?null:e.votes[0]>e.votes[1]?0:1,s=[...e.scores];t!==null&&(s[t]+=1);const a=[...e.roundWinners,t];if(e.round>=Sa&&s[0]!==s[1]){const n=s[0]>s[1]?0:1;return{...e,scores:s,roundWinners:a,winner:n,result:"winner",phase:"rematch",seconds:Ui}}if(e.round>=Sa&&e.tiebreakersPlayed>=e.rules.tiebreakerRounds)return{...e,scores:s,roundWinners:a,winner:null,result:"tie",phase:"finished",seconds:0};const i=e.round>=Sa;return{...e,scores:s,roundWinners:a,phase:"round",round:e.round+1,seconds:Fi,votes:[0,0],votersThisRound:[],tieBreaker:i,tiebreakersPlayed:e.tiebreakersPlayed+(i?1:0)}}return{...e,phase:"finished",seconds:0,rematch:e.rematch||"expired"}}const Gi=["test-viewer-1","test-viewer-2","test-viewer-3"],St={"1v1":{root:"roast-1v1",names:["Challenger (test)","Opponent (test)"]}},J0=(e,t,s)=>St[e].names[t.contestants.indexOf(s)],ds={},Ue=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Q0=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`;function us(e){e!=null&&e.timer&&clearInterval(e.timer),e&&(e.timer=null)}function lc(e){const t=ds[e];us(t),t.timer=setInterval(()=>{if(!document.getElementById(St[e].root))return us(t);t.match=cp(t.match),t.match.phase==="finished"&&us(t),Vi(e)},1e3)}const cc=e=>e.error?`<p class="muted" role="alert">${Ue(e.error)}</p>`:"";function X0(e){const t=St["1v1"].names,s=e.invite;return s?s.status==="declined"?`<h3>Invite declined</h3><p>${Ue(t[1])} declined. No match was started.</p><button type="button" class="btn" data-roast="reset">Start over</button>`:`<h3>Step 2 · Opponent responds</h3><p>Pending TEST invite <code>${Ue(s.id)}</code> from ${Ue(t[0])} (challenger consent recorded).</p>
    <label><input type="checkbox" data-consent="opponent"> I (opponent) accept the Roast Arena rules and consent to being roasted.</label>
    <p><button type="button" class="btn primary" data-roast="accept">Accept</button> <button type="button" class="btn" data-roast="decline">Decline</button></p>${cc(e)}`:`<h3>Step 1 · Challenger sends invite</h3>
      <label><input type="checkbox" data-consent="challenger"> I (challenger) accept the Roast Arena rules and consent to being roasted.</label>
      <p><button type="button" class="btn primary" data-roast="invite">Send TEST invite to ${Ue(t[1])}</button></p>${cc(e)}`}function dc(e,t,s){const a=St[e].names;return`<div class="card roast-panel" data-roast-panel="${t}" style="flex:1;min-width:140px;text-align:center">
    <div style="aspect-ratio:3/4;margin-bottom:6px;display:flex;align-items:center;justify-content:center;border:2px dashed currentColor;border-radius:12px;opacity:.8">
      <div><strong>TEST MODE</strong><br><span class="muted">Placeholder tile · no camera connected</span></div></div>
    <h4>${Ue(a[t])}</h4>
    <p>Rounds won: <strong>${s.scores[t]}</strong></p>
    <p class="muted">Test gifts: ${s.gifts[t]} (not counted for winner)</p>
    ${["round","vote"].includes(s.phase)?`<button type="button" class="btn" data-roast-gift="${t}">Send TEST gift</button>`:""}
  </div>`}function Z0(e,t){const s=t.match,a=St[e].names,i=s.tieBreaker?"Tie Breaker":`Round ${s.round}`,n=s.phase==="round"?i:s.phase==="vote"?`${i} · Vote: who won?`:s.phase==="rematch"?"Result · Run It Back?":"Match finished",o=s.result==="winner"?`<p data-roast-result="winner"><strong>Winner (audience votes): ${Ue(a[s.winner])}</strong></p>`:s.result==="tie"?'<p data-roast-result="tie"><strong>Result: Tie</strong> (tiebreaker round was also tied)</p>':"",r=s.votersThisRound.includes(t.viewer);return`<p class="chip">TEST MODE · local only · no server, video or real payments</p>
    <div class="card"><strong>On-screen rules (automated, no host):</strong> ${Sa} rounds of ${Fi}s, then a vote after each round (vote window ${To}s). One vote per viewer per round. Winner is decided by votes only; gifts are tallied separately. If tied after ${Sa} rounds, one tiebreaker round is played, then it ends as a tie. Contestants cannot vote. A rematch needs every contestant to agree (decision window ${Ui}s, rematch rounds are also ${Fi}s).</div>
    <h3 aria-live="polite">${n} · <span data-roast-clock>${Q0(s.seconds)}</span></h3>
    <div class="row" style="display:flex;gap:12px">${dc(e,0,s)}${dc(e,1,s)}</div>
    <p>Round votes so far: ${s.votes[0]} – ${s.votes[1]} · Round winners: ${s.roundWinners.map(c=>c===null?"tie":a[c].split(" ")[0]).join(", ")||"—"}</p>
    <label>Acting as test viewer: <select data-roast-viewer>${Gi.map(c=>`<option ${c===t.viewer?"selected":""}>${c}</option>`).join("")}</select></label>
    ${s.phase==="vote"?(({voted:c,eligible:d})=>`<p data-roast-turnout><strong>${c} of ${d} eligible viewers voted</strong> <span class="chip">TEST MODE · test viewer list</span></p>`)(V0(s)):""}
    ${s.phase==="vote"?r?'<p class="muted">This viewer already voted this round.</p>':`<p data-roast-vote-screen><strong data-roast-vote-round>${i}</strong> · Tap a name to vote who won:</p><p><button type="button" class="btn primary roast-tap" data-roast-vote="0" aria-label="Vote for ${Ue(a[0])}">${Ue(a[0])}</button> <button type="button" class="btn primary roast-tap" data-roast-vote="1" aria-label="Vote for ${Ue(a[1])}">${Ue(a[1])}</button></p>`:""}
    ${o}
    ${s.phase==="rematch"?`<p><strong>Rematch? Every contestant must agree within ${Ui}s.</strong> Viewers do not vote on rematches.</p><ul data-roast-rematch-list>${s.contestants.map(c=>`<li>${Ue(J0(e,s,c))}: ${c in s.rematchAgreement?s.rematchAgreement[c]?"<strong>Yes</strong>":"No":`<button type="button" class="btn roast-tap" data-roast-rematch="yes" data-contestant="${c}">Rematch: Yes</button> <button type="button" class="btn roast-tap" data-roast-rematch="no" data-contestant="${c}">Rematch: No</button>`}</li>`).join("")}</ul>`:""}
    ${s.rematch==="agreed"?'<p data-roast-rematch-status="agreed">All contestants agreed. <button type="button" class="btn primary" data-roast="rematch">Start rematch</button></p>':s.rematch==="declined"?'<p data-roast-rematch-status="declined">Rematch declined by a contestant. Match over.</p>':s.rematch==="expired"?'<p data-roast-rematch-status="expired">Rematch window closed without agreement. Match over.</p>':""}
    <p><button type="button" class="btn" data-roast="report">Report (stub)</button> <button type="button" class="btn" data-roast="skip">Skip to next phase (test control)</button></p>
    ${s.reports.length?`<p class="muted" data-roast-reports>${s.reports.length} report(s) recorded locally only. Not sent to moderators.</p>`:""}`}function Vi(e){const t=document.getElementById(St[e].root),s=ds[e];!t||!s||(t.innerHTML=s.match?Z0(e,s):X0(s))}function e$(e,t){const s=t.target.closest("[data-roast],[data-roast-vote],[data-roast-gift],[data-roast-rematch]");if(!s)return;const a=ds[e],i=document.getElementById(St[e].root),n=r=>{var c;return((c=i.querySelector(`[data-consent="${r}"]`))==null?void 0:c.checked)===!0};a.error="";const o=s.dataset.roast;if(o==="invite"){const r=F0({inviterId:"test-challenger",inviteeId:"test-opponent",consentAccepted:n("challenger")});r.error?a.error="You must accept the rules and consent before inviting.":a.invite=r}else if(o==="accept"){const r=oc(a.invite,{accept:!0,consentAccepted:n("opponent")});r.error?a.error="That member must accept the rules and consent first.":(a.invite=r,r.status==="accepted"&&(a.match=lp(r,{eligibleViewerIds:Gi}),lc(e)))}else o==="decline"?a.invite=oc(a.invite,{accept:!1}):o==="reset"?(us(a),ds[e]={viewer:Gi[0]}):o==="rematch"?(a.match=W0(a.match,a.invite),lc(e)):o==="report"?a.match=Y0(a.match,{reporterId:a.viewer,reason:"test report"}):o==="skip"?(a.match=cp({...a.match,seconds:1}),a.match.phase==="finished"&&us(a)):s.dataset.roastVote!==void 0?a.match=G0(a.match,Number(s.dataset.roastVote),a.viewer):s.dataset.roastGift!==void 0?a.match=H0(a.match,Number(s.dataset.roastGift),1):s.dataset.roastRematch!==void 0&&(a.match=z0(a.match,s.dataset.roastRematch==="yes",s.dataset.contestant),a.match.phase==="finished"&&us(a));Vi(e)}function t$(){for(const e of Object.keys(St)){us(ds[e]);const t=document.getElementById(St[e].root);t&&(ds[e]={viewer:Gi[0]},t.addEventListener("click",s=>e$(e,s)),t.addEventListener("change",s=>{s.target.matches("[data-roast-viewer]")&&(ds[e].viewer=s.target.value,Vi(e))}),Vi(e))}}function s$(){return L("PIKK Roast Arena",`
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
        <li>Results display the round winner, cumulative score and a separate gifts leaderboard. The <strong>audience voting window is the only break</strong> (${To} seconds, owner-approved) between rounds. The next round starts immediately after voting closes. If the final match vote is tied, an automatic <strong>tiebreaker final round</strong> begins after voting closes. At the end of a decided match, each contestant has ${Ui} seconds to choose <strong>Rematch: Yes</strong> or <strong>Rematch: No</strong>; a rematch proceeds only if both contestants agree. Viewers do not vote on rematches.</li>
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
  `,{lead:"Live comedy competitions · audience votes and gifts tracked separately"})}const ga={instagram:"Instagram",tiktok:"TikTok",facebook:"Facebook",youtube:"YouTube",x:"X",snapchat:"Snapchat",other:"Other"};function a$(e){return((e==null?void 0:e.path)||"")==="/refer"?"refer":"share"}function oe(e){G(e==="refer"?"#/refer":"#/share")}function st(){const{user:e}=_();if(e)return e;const t=Na("DemoCreator");return f("Signed in as DemoCreator · local demo"),t||_().user}function i$(e){const t=Number(e)-Date.now();if(t<=0)return"24h window ended (demo)";const s=Math.floor(t/36e5),a=Math.floor(t%36e5/6e4);return`${s}h ${a}m left`}function n$(e){return`<div class="admin-type-tabs rewards-tabs" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:14px" role="tablist">
    <a class="admin-type-tab ${e==="share"?"on":""}" href="#/share" role="tab" aria-selected="${e==="share"}">Share &amp; Earn</a>
    <a class="admin-type-tab ${e==="refer"?"on":""}" href="#/refer" role="tab" aria-selected="${e==="refer"}">Refer &amp; Earn</a>
  </div>`}function r$(){const{user:e}=_(),t=se(),s=t.platformsLinked||[],a=t.challenge,i=t.submissions||[],n=t.rewardsClaimed||[],o=ed(),r=td(),c=Th(),d=s.length>0?`<ul class="list-plain">${s.map(y=>`<li>
          <span><strong>${l(ga[y.platform]||y.platform)}</strong>
            ${y.handle?`<br/><span class="muted" style="font-size:12px">@${l(String(y.handle).replace(/^@+/,""))}</span>`:""}
            ${y.url?`<br/><span class="muted" style="font-size:11px">${l(y.url)}</span>`:""}
          </span>
          <button class="btn ghost" type="button" data-unlink="${l(y.id)}">Remove</button>
        </li>`).join("")}</ul>`:'<p class="muted" style="margin:0;font-size:13px">No platforms linked yet — optional. Never asked for social passwords.</p>',u=Vo().filter(y=>!s.some(k=>k.platform===y)).map(y=>`<option value="${y}">${l(ga[y]||y)}</option>`).join("");let p="";if(!a)p=`<div class="card">
      <h3>24-hour social challenge</h3>
      <p class="muted" style="margin:0 0 10px;font-size:13px">Optional promo · separate from paid Clippers. Post official DBS ad + tracked link · keep live 24h · manual/demo verification (not guaranteed auto-check).</p>
      <button class="btn primary" id="shStart" >Start challenge · TEST MODE</button>
    </div>`;else{const y=a.status==="active",k=Date.now()>=Number(a.endsAt);p=`<div class="card">
      <div class="row wrap" style="gap:8px;margin-bottom:8px">
        <span class="chip">${y?k?"Window ended · demo":"Active":"Ended"}</span>
        <span class="chip">TEST MODE</span>
        <span class="chip">${l(i$(a.endsAt))}</span>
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
    </div>`}const m=Vo().map(y=>`<option value="${y}">${l(ga[y]||y)}</option>`).join(""),g=i.length>0?`<ul class="list-plain">${i.map(y=>`<li style="align-items:flex-start">
          <span style="flex:1;min-width:0">
            <strong>${l(ga[y.platform]||y.platform)}</strong>
            <span class="chip">${l(y.status)}</span>
            <br/><a href="${l(y.postUrl)}" target="_blank" rel="noopener" style="font-size:13px;word-break:break-all">${l(y.postUrl)}</a>
            <br/><span class="muted" style="font-size:11px">${V(y.submittedAt)} · ${l(y.note||"")}</span>
          </span>
          ${y.status==="pending"?`<span class="row wrap" style="gap:4px">
                  <button class="btn" type="button" data-verify="${l(y.id)}">Verify · demo</button>
                  <button class="btn ghost" type="button" data-reject="${l(y.id)}">Reject</button>
                </span>`:""}
        </li>`).join("")}</ul>`:'<p class="muted" style="margin:0;font-size:13px">No post URLs submitted yet.</p>',v=c.map(y=>{const k=n.some($=>$.tierId===y.id),S=r.some($=>$.id===y.id);return`<tr style="border-top:1px solid rgba(255,255,255,.06)">
        <td style="padding:8px 4px"><strong>${l(y.label)}</strong><br/><span class="muted" style="font-size:11px">≥${y.minVerified} verified platform${y.minVerified===1?"":"s"}${y.requireAllLinked?" · all linked (≥3)":""}</span></td>
        <td style="padding:8px 4px">${k?'<span class="chip">Claimed</span>':S?`<button class="btn primary" type="button" data-claim-share="${l(y.id)}">Claim</button>`:`<span class="muted" style="font-size:12px">Locked (${o}/${y.minVerified})</span>`}</td>
      </tr>`}).join(""),b=n.length>0?`<ul class="list-plain">${n.map(y=>`<li>
          <span>${l(y.label)}<br/><span class="muted" style="font-size:11px">${V(y.at)} · TEST MODE</span></span>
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

    ${p}

    ${a?`<div class="card">
      <h3>Submit post URLs</h3>
      <p class="muted" style="margin:0 0 10px;font-size:13px">Paste the public post link for each platform. Admin Verify/Reject below (demo).</p>
      <form id="shSubmitForm" class="row wrap" style="gap:8px;align-items:flex-end">
        <div class="field" style="margin:0;min-width:140px"><label>Platform</label><select id="shSubPlat">${m}</select></div>
        <div class="field" style="margin:0;flex:1;min-width:180px"><label>Post URL</label><input id="shSubUrl" type="url" placeholder="https://…" required /></div>
        <button class="btn primary" type="submit">Submit</button>
      </form>
      <div style="margin-top:12px">${g}</div>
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
  `}function o$(){const{user:e}=_(),t=Gs(),s=sd(),a=t.invitees||[],i=ad(),n=id(),o=qh(),r=t.milestonesClaimed||[],c=Gt(),d=o.find(v=>i<v.n),u=d?`${i} / ${d.n} verified active → ${d.label}`:i>=100?"All milestones unlocked":`${i} verified active`,p=a.length>0?`<ul class="list-plain">${a.map(v=>{const b=(v.activeDays||[]).length;return`<li style="align-items:flex-start">
            <span style="flex:1;min-width:0">
              <strong>${l(v.username)}</strong>
              <span class="chip">${l(v.status)}</span>
              ${v.flaggedFraud?'<span class="chip">Fraud flag</span>':""}
              ${v.welcomeClaimed?'<span class="chip">Welcome claimed</span>':""}
              <br/><span class="muted" style="font-size:12px">Active days: ${b}/3 · ${l((v.activeDays||[]).join(", ")||"none")} · signed ${V(v.signedUpAt)}</span>
            </span>
            <span class="row wrap" style="gap:4px;justify-content:flex-end">
              ${!v.welcomeClaimed&&!v.flaggedFraud?`<button class="btn ghost" type="button" data-welcome="${l(v.id)}">Welcome perk</button>`:""}
              ${!v.flaggedFraud&&v.status!=="active"?`<button class="btn" type="button" data-activeday="${l(v.id)}">Mark active day</button>`:""}
              ${v.flaggedFraud?`<button class="btn ghost" type="button" data-unfraud="${l(v.id)}">Clear fraud</button>`:`<button class="btn ghost" type="button" data-fraud="${l(v.id)}">Flag fraud</button>`}
            </span>
          </li>`}).join("")}</ul>`:'<p class="muted" style="margin:0;font-size:13px">No invitees yet — simulate a signup or load demo referrals.</p>',m=o.map(v=>{const b=r.some(k=>k.milestoneId===v.id),y=n.some(k=>k.id===v.id);return`<tr style="border-top:1px solid rgba(255,255,255,.06)">
        <td style="padding:8px 4px"><strong>${v.n}</strong> verified active</td>
        <td style="padding:8px 4px">${l(v.label)}</td>
        <td style="padding:8px 4px">${b?'<span class="chip">Claimed</span>':y?`<button class="btn primary" type="button" data-claim-ref="${l(v.id)}">Claim</button>`:`<span class="muted" style="font-size:12px">${i}/${v.n}</span>`}</td>
      </tr>`}).join(""),g=r.length>0?`<ul class="list-plain">${r.map(v=>`<li>
          <span>${l(v.label)}<br/><span class="muted" style="font-size:11px">${V(v.at)} · not Clippers pay</span></span>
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
      <div style="margin-top:12px">${p}</div>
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
          <tbody>${m}</tbody>
        </table>
      </div>
      <h4 style="margin:16px 0 8px;font-size:14px">Claim history</h4>
      ${g}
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
  `}function l$(e){return dp(e||{path:"/share"})}function c$(e){return dp(e||{path:"/refer"})}function dp(e){const t=a$(e),s=`
    ${n$(t)}
    ${t==="refer"?o$():r$()}
  `;return L("DBS Rewards",s,{lead:t==="refer"?"Refer & Earn · verified active friends · TEST MODE (§33).":"Share & Earn · 24h social promo · TEST MODE (§32)."})}function d$(e){up(e,"share")}function u$(e){up(e,"refer")}function up(e,t){var a,i,n,o,r,c,d,u,p,m,g,v,b;const s=t||(location.hash.includes("/refer")?"refer":"share");(a=e.querySelector("#rwSignIn"))==null||a.addEventListener("click",()=>{st(),oe(s)}),(i=e.querySelector("#shLinkForm"))==null||i.addEventListener("submit",y=>{var P,T,C;y.preventDefault(),st();const k=(P=e.querySelector("#shPlat"))==null?void 0:P.value,S=((T=e.querySelector("#shHandle"))==null?void 0:T.value)||"",$=((C=e.querySelector("#shUrl"))==null?void 0:C.value)||"",w=Ch({platform:k,handle:S,url:$});if(w.error==="signin")return f("Sign in required");if(w.error==="already_linked")return f("Already linked");if(w.error==="required")return f("Handle or URL required");if(w.error)return f("Could not link");f(`Linked ${ga[k]||k}`),oe("share")}),e.querySelectorAll("[data-unlink]").forEach(y=>{y.addEventListener("click",()=>{Ph(y.getAttribute("data-unlink")),f("Platform removed"),oe("share")})}),(n=e.querySelector("#shStart"))==null||n.addEventListener("click",()=>{st();const y=Ih();if(y.error==="signin")return f("Sign in required");if(y.error==="already_active")return f("Challenge already active");if(y.error)return f("Could not start");f("Challenge started · 24h window"),oe("share")}),(o=e.querySelector("#shCopyLink"))==null||o.addEventListener("click",async()=>{var k;const y=((k=e.querySelector("#shTracked"))==null?void 0:k.value)||"";try{await navigator.clipboard.writeText(y),f("Tracked link copied")}catch{f("Copy manually")}}),(r=e.querySelector("#shCopyCaption"))==null||r.addEventListener("click",async()=>{var S;const k=((S=se().challenge)==null?void 0:S.caption)||"";try{await navigator.clipboard.writeText(k),f("Caption copied")}catch{f("Copy manually")}}),(c=e.querySelector("#shSim24"))==null||c.addEventListener("click",()=>{if(Mh().error)return f("No active challenge");f("Simulated 24h elapsed"),oe("share")}),(d=e.querySelector("#shEnd"))==null||d.addEventListener("click",()=>{Lh(),f("Challenge ended"),oe("share")}),(u=e.querySelector("#shSubmitForm"))==null||u.addEventListener("submit",y=>{var w,P;y.preventDefault(),st();const k=(w=e.querySelector("#shSubPlat"))==null?void 0:w.value,S=((P=e.querySelector("#shSubUrl"))==null?void 0:P.value)||"",$=Dh({platform:k,postUrl:S});if($.error==="required")return f("Post URL required");if($.error==="duplicate")return f("Already submitted for this platform");if($.error==="no_challenge")return f("Start a challenge first");if($.error)return f("Submit failed");f("Submitted · pending demo verification"),oe("share")}),e.querySelectorAll("[data-verify]").forEach(y=>{y.addEventListener("click",()=>{Ho(y.getAttribute("data-verify"),"verified"),f("Verified · demo (manual)"),oe("share")})}),e.querySelectorAll("[data-reject]").forEach(y=>{y.addEventListener("click",()=>{Ho(y.getAttribute("data-reject"),"rejected"),f("Rejected"),oe("share")})}),e.querySelectorAll("[data-claim-share]").forEach(y=>{y.addEventListener("click",()=>{st();const k=_h(y.getAttribute("data-claim-share"));if(k.error==="not_claimable")return f("Not claimable yet");if(k.error)return f("Claim failed");f(`Claimed · ${k.claim.label}`),oe("share")})}),(p=e.querySelector("#shReset"))==null||p.addEventListener("click",()=>{Oh(),f("Share demo reset"),oe("share")}),(m=e.querySelector("#refCopy"))==null||m.addEventListener("click",async()=>{var k;st(),Gs();const y=((k=e.querySelector("#refLink"))==null?void 0:k.value)||sd();try{await navigator.clipboard.writeText(y),f("Referral link copied")}catch{f("Copy manually")}}),(g=e.querySelector("#refInviteForm"))==null||g.addEventListener("submit",y=>{var $;y.preventDefault(),st();const k=(($=e.querySelector("#refInviteName"))==null?void 0:$.value)||"",S=Rh({username:k});if(S.error==="self_referral")return f("Self-referral blocked");if(S.error==="signin")return f("Sign in required");if(S.error)return f("Could not add invitee");f(`Invitee ${S.invitee.username} signed up`),oe("refer")}),e.querySelectorAll("[data-welcome]").forEach(y=>{y.addEventListener("click",()=>{const k=Nh(y.getAttribute("data-welcome"));if(k.error==="fraud")return f("Flagged fraud");if(k.error)return f("Welcome claim failed");f(k.perk||"Welcome perk claimed"),oe("refer")})}),e.querySelectorAll("[data-activeday]").forEach(y=>{y.addEventListener("click",()=>{const k=Bh(y.getAttribute("data-activeday"));if(k.error==="fraud")return f("Flagged fraud");if(k.error==="outside_window")return f("Outside first-7-day window");if(k.error==="window_full")return f("All 7 demo days already marked");if(k.error)return f("Could not mark day");const S=(k.invitee.activeDays||[]).length;f(S>=3?`${k.invitee.username} → verified active (${S} days)`:`Active day ${S}/3 for ${k.invitee.username}`),oe("refer")})}),e.querySelectorAll("[data-fraud]").forEach(y=>{y.addEventListener("click",()=>{zo(y.getAttribute("data-fraud"),!0),f("Flagged as fraud · demo"),oe("refer")})}),e.querySelectorAll("[data-unfraud]").forEach(y=>{y.addEventListener("click",()=>{zo(y.getAttribute("data-unfraud"),!1),f("Fraud flag cleared"),oe("refer")})}),e.querySelectorAll("[data-claim-ref]").forEach(y=>{y.addEventListener("click",()=>{st();const k=Kh(y.getAttribute("data-claim-ref"));if(k.error==="not_claimable")return f("Not claimable yet");if(k.error)return f("Claim failed");f(`Milestone claimed · ${k.claim.label}`),oe("refer")})}),(v=e.querySelector("#refSeed"))==null||v.addEventListener("click",()=>{st();const y=Fh({force:!0});if(y.error==="signin")return f("Sign in required");f(`Loaded ${y.seeded||0} demo invitees`),oe("refer")}),(b=e.querySelector("#refReset"))==null||b.addEventListener("click",()=>{st(),jh(),f("Refer demo reset"),oe("refer")})}function p$(e){return{badge:`Phase ${e} shell`}}function uc(e){return`
    <article class="card pikk-video-tile">
      <div class="hero-video" style="margin:0 0 10px">
        <iframe src="${l(kt(e.embed))}" title="${l(e.title)}" allowfullscreen loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
      </div>
      <span class="chip">${l(e.category||"Music Videos")}</span>
      <h3 style="margin:8px 0 4px">${l(e.title)}</h3>
      <p class="muted" style="margin:0 0 8px">${l(e.artist||"DatBoiSkeet")}</p>
      <div class="row wrap">
        <a class="btn" href="${l(e.youtube)}" target="_blank" rel="noopener">Open on YouTube</a>
        <button class="btn ghost video-share" data-url="${l(e.youtube)}" data-title="${l(e.title)}">Share link</button>
      </div>
    </article>`}function m$(){var c;const e=["Music Videos","Mixes","Interviews"],t={};ge.forEach(d=>{const u=d.category||"Music Videos";(t[u]||(t[u]=[])).push(d)});const s=e.filter(d=>{var u;return(u=t[d])==null?void 0:u.length}).map(d=>{const u=t[d].map(uc).join("");return`<section class="pikk-video-section" data-video-category="${l(d)}"><h3>${l(d)}</h3><div class="pikk-video-grid">${u}</div></section>`}).join(""),a=Object.keys(t).filter(d=>!e.includes(d)).map(d=>`<section class="pikk-video-section" data-video-category="${l(d)}"><h3>${l(d)}</h3><div class="pikk-video-grid">${t[d].map(uc).join("")}</div></section>`).join(""),i=rs({publishedOnly:!0,types:["video"]}),n=i.map(d=>{const u=d.youtube||"",p=d.embed||"";if(p||u){const m=p||"";return`<article class="card catalog-admin-video" data-id="${l(d.id)}">
          ${m?`<div class="hero-video" style="margin:0 0 10px"><iframe src="${l(kt(m))}" title="${l(d.title)}" allowfullscreen loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe></div>`:""}
          <span class="chip">Admin</span>
          <h3 style="margin:8px 0 4px">${l(d.title)}</h3>
          <p class="muted">${l(d.artist)}</p>
          ${u?`<a class="btn" href="${l(u)}" target="_blank" rel="noopener">Open on YouTube</a>`:""}
        </article>`}return`<article class="card catalog-admin-video" data-id="${l(d.id)}">
        <span class="chip">Admin · uploaded</span>
        <h3 style="margin:8px 0 4px">${l(d.title)}</h3>
        <p class="muted">${l(d.artist)}</p>
        ${d.coverRef?`<img data-idb-src="${l(d.coverRef.startsWith("idb:")?d.coverRef:"")}" src="${l(d.coverRef.startsWith("idb:")?"":d.coverRef)}" alt="" class="catalog-cover" style="width:100%;max-height:220px;object-fit:cover;border-radius:12px;margin:8px 0" />`:""}
        ${d.mediaRef?`<video class="catalog-video" data-idb-src="${l(d.mediaRef.startsWith("idb:")?d.mediaRef:"")}" src="${l(d.mediaRef.startsWith("idb:")?"":d.mediaRef)}" controls playsinline webkit-playsinline preload="metadata" style="width:100%;border-radius:12px;background:#000"></video>`:'<p class="muted">No media file</p>'}
      </article>`}).join(""),o={};wp.forEach(d=>{var u;(o[u=d.category]||(o[u]=[])).push(d)});const r=Object.entries(o).map(([d,u])=>`
      <div class="card pikk-video-coming-card" data-video-coming-category="${l(d)}">
        <h3>${l(d)}</h3>
        <p class="muted" style="margin:0 0 8px">No verified URLs in repo yet — titles from plan §9 only. No invented view counts.</p>
        <ul class="list-plain">${u.map(p=>`<li><span>${l(p.title)}</span><span class="chip">Coming Soon</span></li>`).join("")}</ul>
      </div>`).join("");return L("Videos & Interviews",`${Wg()}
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
    <nav class="pikk-video-filters" aria-label="Video categories">
      <button type="button" class="on" data-videos-filter="All" aria-pressed="true">All</button>
      <button type="button" data-videos-filter="Music Videos" aria-pressed="false">Music Videos</button>
      <button type="button" data-videos-filter="Mixes" aria-pressed="false">Mixes</button>
      <button type="button" data-videos-filter="Interviews" aria-pressed="false">Interviews</button>
      ${i.length?'<button type="button" data-videos-filter="Admin" aria-pressed="false">Admin</button>':""}
    </nav>
    <p class="card pikk-video-source-info pikk-video-filter-status muted" role="status" aria-live="polite" data-video-filter-status>Showing all video categories and upcoming titles.</p>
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
    </section>`,{lead:"Official MVs · Mixes · Interviews · admin uploads."})}function h$(e){var o;const t=[...e.querySelectorAll("[data-videos-filter]")],s=[...e.querySelectorAll(".pikk-video-section[data-video-category]")],a=[...e.querySelectorAll("[data-video-coming-category]")],i=e.querySelector(".pikk-video-coming-list"),n=e.querySelector("[data-video-filter-status]");t.forEach(r=>r.addEventListener("click",()=>{const c=r.dataset.videosFilter||"All";t.forEach(u=>{const p=u===r;u.classList.toggle("on",p),u.setAttribute("aria-pressed",p?"true":"false")}),s.forEach(u=>{const p=c==="All"||u.dataset.videoCategory===c;u.hidden=!p}),a.forEach(u=>{u.hidden=c!=="All"&&u.dataset.videoComingCategory!==c});const d=a.some(u=>!u.hidden);if(i&&(i.hidden=!d),n){const u=s.some(p=>!p.hidden);n.textContent=c==="All"?"Showing all video categories and upcoming titles.":u?`Showing ${c}${d?" and upcoming titles":""}.`:d?`No published ${c} videos yet. Upcoming titles are listed below.`:`No published ${c} videos yet.`}})),(o=e.querySelector(".pikk-video-filters"))==null||o.addEventListener("keydown",r=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(r.key))return;const c=t.indexOf(r.target);if(c<0||!t.length)return;r.preventDefault();const d=r.key==="Home"?0:r.key==="End"?t.length-1:(c+(r.key==="ArrowRight"?1:-1)+t.length)%t.length;t[d].focus(),t[d].click()}),fn(e),e.querySelectorAll("video.catalog-video").forEach(r=>{r.addEventListener("play",()=>Rs()),r.addEventListener("pause",()=>wt()),r.addEventListener("ended",()=>wt())}),e.querySelectorAll(".video-share").forEach(r=>{r.addEventListener("click",async()=>{const c=r.dataset.url||"";try{await navigator.clipboard.writeText(c),f("Link copied")}catch{f(c||"Copy failed")}})}),e.querySelectorAll("[data-idb-src]").forEach(async r=>{const c=(r.getAttribute("data-idb-src")||"").trim();if(c)try{const d=await vn(c);if(!d){r.tagName==="VIDEO"&&r.insertAdjacentHTML("afterend",'<p class="muted" style="font-size:12px">Media blob missing — re-upload from Admin.</p>');return}if((r.tagName==="IMG"||r.tagName==="VIDEO"||r.tagName==="AUDIO")&&(r.setAttribute("src",d),r.src=d,r.tagName==="VIDEO"||r.tagName==="AUDIO")){r.setAttribute("playsinline",""),r.setAttribute("webkit-playsinline",""),r.controls=!0;try{r.load()}catch{}}}catch(d){console.warn("idb media hydrate failed",c,d)}})}function f$(){const e=js(),t=e?`<p class="pikk-member-status" data-member-status data-server-membership="text" role="status">${l(Zd(pn())||"")}</p>`:`<p class="pikk-member-status" data-member-status role="status">${l(ao(Ad()))}</p>`,s=Ar.map(n=>`<li class="pikk-tier" data-tier="${l(n.id)}"><span><strong>${l(n.name)}</strong><br/><small class="muted">${l(n.blurb||"")}</small></span><strong>$${n.price}/mo</strong><button type="button" class="btn primary pikk-join" data-join="${l(n.id)}"${e?' disabled aria-disabled="true" title="Membership checkout is not available yet"':""}>${n.id==="inner"?"Join":"Subscribe"}</button></li>`).join(""),a=_().creatorSellApps||[],i=a.length?`<ul class="list-plain" style="margin-top:10px">${a.slice(0,8).map(n=>`<li><span>${l(n.name)} · ${l(n.contact)} · ${l(n.sells)}</span><span class="chip">${l(n.status||"pending")}</span></li>`).join("")}</ul>`:'<p class="muted" style="margin:8px 0 0;font-size:12px">No applications on this device yet.</p>';return L("Pricing",`<div class="card">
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
     </div>`,{lead:"Sell music, videos, beats &amp; merch · rules &amp; fees · apply form · memberships &amp; gifts — admin-adjustable."})}function g$(e){var s;C$(e||document),typeof location<"u"&&(location.hash.includes("focus=sell")||location.hash.includes("creator-sell"))&&setTimeout(()=>{var a;return(a=document.getElementById("creator-sell"))==null?void 0:a.scrollIntoView({behavior:"smooth",block:"start"})},60),(s=e.querySelector("#csSubmit"))==null||s.addEventListener("click",()=>{var c,d,u,p,m,g;const a=(d=(c=e.querySelector("#csName"))==null?void 0:c.value)==null?void 0:d.trim(),i=(p=(u=e.querySelector("#csContact"))==null?void 0:u.value)==null?void 0:p.trim(),n=((m=e.querySelector("#csSells"))==null?void 0:m.value)||"both",o=!!((g=e.querySelector("#csAgree"))!=null&&g.checked);if(!a||!i)return f("Name and email/handle required");if(!o)return f("Agree to rules & fees to continue");const r=_p({name:a,contact:i,sells:n,agreed:o});if(r!=null&&r.error)return f(r.error==="rules"?"Agree to rules & fees to continue":"Name and email/handle required");f("Application saved · TEST MODE"),G("#/pricing?focus=sell")})}function v$(){return L("Community Guidelines",`<div class="card">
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
    </div>`,{lead:"Rules for posts, chat, Live & Lounge — plan §13."})}const Hn=[{id:"dbs-lounge",cat:"NETWORK",hash:"#dbs-lounge",name:"PIKK Lounge",blurb:"Main hub · official announcements & network news",chip:"Hub"},{id:"conversation",cat:"NETWORK",hash:"#the-conversation",name:"The Conversation",blurb:"Public music & fan discussion threads",chip:"Public"},{id:"listening",cat:"VOICE / LISTENING",hash:"#listening-rooms",name:"Listening Rooms",blurb:"Listening parties & reactions to new releases",chip:"Parties"},{id:"backstage",cat:"MEMBERS",hash:"#backstage-rooms",name:"Backstage Rooms",blurb:"Tier-restricted spaces for PIKK+ / Backstage / Inner Circle",chip:"Members"},{id:"live-rooms",cat:"NETWORK",hash:"#live-rooms",name:"Live Rooms",blurb:"Scheduled community events & discussions",chip:"Events"},{id:"spotlight",cat:"NETWORK",hash:"#the-spotlight",name:"The Spotlight",blurb:"Featured fan conversations & creator posts",chip:"Featured"}],pc={"dbs-lounge":[{who:"PIKK · System",text:"Welcome to PIKK Lounge — DatBoiSkeet’s channel-style community hub.",tag:"DEMO"},{who:"TEST MODE",text:"Live chat isn’t connected yet. These rows are placeholders so the room pane feels real.",tag:"DEMO"}],conversation:[{who:"DEMO",text:"Drop takes on new releases here once Phase 2 chat ships.",tag:"DEMO"}],listening:[{who:"DEMO",text:"Listening parties will sync reactions here — preview only.",tag:"DEMO"}],backstage:[{who:"DEMO",text:"Member-tier rooms unlock with PIKK+ / Backstage / Inner Circle.",tag:"DEMO"}],"live-rooms":[{who:"DEMO",text:"Scheduled community events will list here — no live presence yet.",tag:"DEMO"}],spotlight:[{who:"DEMO",text:"Featured fan conversations land here in Phase 2.",tag:"DEMO"}]},b$=[{name:"DatBoiSkeet",role:"Owner"},{name:"SkeetMod",role:"Mod · DEMO"},{name:"FanDemo01",role:"DEMO"},{name:"ListenerX",role:"DEMO"}];function y$(e){const s=(pc[e.id]||pc["dbs-lounge"]).map(a=>`<div class="lounge-msg">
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
  </div>`}function k$(){const e=[],t=new Set;Hn.forEach(n=>{t.has(n.cat)||(t.add(n.cat),e.push(n.cat))});const s=e.map(n=>{const o=Hn.filter(r=>r.cat===n).map(r=>`<button type="button" class="lounge-channel${r.id==="dbs-lounge"?" on":""}" data-channel="${l(r.id)}" aria-pressed="${r.id==="dbs-lounge"?"true":"false"}">
            <span class="lounge-hash">#</span>
            <span class="lounge-channel-label">${l(r.name)}</span>
            <span class="chip lounge-channel-chip">${l(r.chip)}</span>
          </button>`).join("");return`<div class="lounge-cat-block">
        <p class="lounge-cat-label">${l(n)}</p>
        ${o}
      </div>`}).join(""),a=Hn.map(y$).join(""),i=b$.map(n=>`<li><span class="lounge-member-dot" aria-hidden="true"></span><span><strong>${l(n.name)}</strong><br/><span class="muted" style="font-size:11px">${l(n.role)}</span></span></li>`).join("");return L("PIKK Lounge",`<div class="card lounge-intro">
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
        ${a}
      </section>
      <aside class="lounge-members" aria-label="Demo members">
        <p class="lounge-cat-label">MEMBERS · DEMO</p>
        <ul class="lounge-member-list">${i}</ul>
        <p class="muted" style="font-size:11px;margin:8px 4px 0">Placeholder names — not live presence.</p>
      </aside>
    </div>`,{lead:"Discord-inspired channels · DatBoiSkeet branded.",...p$(2)})}function w$(e=document){const t=e.querySelector("#loungeDiscord")||e,s=[...t.querySelectorAll(".lounge-channel")],a=[...t.querySelectorAll(".lounge-pane")];s.length&&s.forEach(i=>{i.addEventListener("click",()=>{const n=i.dataset.channel;s.forEach(o=>{const r=o===i;o.classList.toggle("on",r),o.setAttribute("aria-pressed",r?"true":"false")}),a.forEach(o=>{o.dataset.pane===n?o.removeAttribute("hidden"):o.setAttribute("hidden","")})})})}const S$=Object.freeze([{id:"creator",label:"Creator",note:"General creator tools and profile publishing."},{id:"artist",label:"Artist",note:"Music uploads and artist tools."},{id:"streamer",label:"Streamer",note:"Livestream creator tools."},{id:"producer",label:"Producer",note:"Beat/music creator tools."},{id:"publisher",label:"Publisher",note:"Publishing/rights workflow declaration."},{id:"seller",label:"Seller",note:"Marketplace/storefront tools."},{id:"advertiser",label:"Advertiser",note:"Business advertising tools."},{id:"clipper",label:"Clipper",note:"Clipper campaigns and submissions."}]);function $$(){const e=bo(),t=S$.map(s=>`<label class="card creator-role-choice" style="margin:0" data-role-card="${l(s.id)}"><span class="row" style="align-items:flex-start"><input type="checkbox" name="creatorRole" value="${l(s.id)}" /><span class="spacer"><strong>${l(s.label)}</strong><br/><small class="muted">${l(s.note)}</small></span><span class="chip creator-role-state" data-role-state="${l(s.id)}">not selected</span></span></label>`).join("");return L("Signup & Creator Apps",`<div class="card">
      <p class="kicker">Join PIKK</p>
      <h2 style="margin:0 0 8px">Your PIKK account</h2>
      <p>Everyone uses one PIKK account. Creator roles are declarations on that account—not separate accounts.</p>
      <p class="muted" style="margin:8px 0 12px">${e?"<strong>Backend account roles are connected.</strong> Sign in, then select the roles that describe how you plan to use PIKK.":"<strong>Account role service is not connected in this build.</strong> Role changes will not be saved until the production API endpoint is configured."}</p>
      <a class="btn primary" href="#/profile">Open Profile / Sign in</a>
      <a class="btn ghost" href="#/guidelines" style="margin-left:8px">Read Guidelines</a>
      <p class="muted" style="margin:10px 0 0;font-size:12px">By using PIKK you agree to the <a href="#/terms">Terms</a> (draft), including <a href="#/terms?s=security">Security &amp; Data Breach / Limitation of Liability</a>, and the <a href="#/privacy">Privacy</a> notice.</p>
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
    </div>`,{lead:e?"Real account role declarations + specialized creator applications":"Creator role manager waiting for production API configuration"})}function E$(e){if(!bo())return;const t=e.querySelector("#creatorRoleForm"),s=e.querySelector("#creatorRoleStatus");if(!t)return;const a=i=>{s&&(s.textContent=i)};Ks.me().then(i=>{const n=(i.signup_roles||[]).map(r=>typeof r=="string"?{role:r,status:"declared"}:r),o=new Map(n.map(r=>[r.role,r.status||"declared"]));e.querySelectorAll('input[name="creatorRole"]').forEach(r=>{r.checked=o.has(r.value);const c=e.querySelector(`[data-role-state="${CSS.escape(r.value)}"]`);c&&(c.textContent=o.get(r.value)||"not selected")}),a("Current account roles and review statuses loaded.")}).catch(i=>{a((i==null?void 0:i.status)===401?"Sign in from Profile to manage creator roles.":(i==null?void 0:i.message)||"Could not load account roles.")}),t.addEventListener("submit",async i=>{i.preventDefault();const n=[...e.querySelectorAll('input[name="creatorRole"]:checked')].map(r=>r.value),o=t.querySelector('button[type="submit"]');o&&(o.disabled=!0),a("Saving account roles…");try{const c=((await Ks.updateSignupRoles(n)).signup_roles||[]).filter(d=>d!=="member");e.querySelectorAll('input[name="creatorRole"]').forEach(d=>{const u=e.querySelector(`[data-role-state="${CSS.escape(d.value)}"]`);u&&(u.textContent=c.includes(d.value)?"declared":"not selected")}),a(c.length?"Saved role declarations: "+c.join(", ")+". Review status may be updated separately where required.":"Saved as Member only."),f("Account roles saved")}catch(r){a((r==null?void 0:r.status)===401?"Sign in to save account roles.":(r==null?void 0:r.message)||"Could not save account roles.")}finally{o&&(o.disabled=!1)}})}function x$(){const t=[{label:"Registration & role approval",status:"Demo",note:"Profile/signup local demo · real auth later"},{label:"Moderation / reporting / appeals",status:"TODO",note:"Guidelines copy ready · enforcement UI Phase 2"},{label:"Payments & refunds",status:"TEST",note:"TEST MODE only · no real charges"},{label:"Creator payouts verification",status:"SHELL",note:"Wallet / KYC stubs · not launch-ready"},{label:"Music & video rights",status:"Partial",note:"3 official MVs · streaming links still SHELL"},{label:"Gift-battle fraud prevention",status:"SHELL",note:"Gift Battles not wired for launch"},{label:"Livestream safety",status:"Demo",note:"Go-live demo PASS · age/safety stack incomplete"},{label:"Background audio pause/resume",status:"PARTIAL",note:"§17 sticky top YT player + pauseDbsPlayer hooks"},{label:"Account recovery / optional 2FA",status:"TODO",note:"Local demo sign-in only"},{label:"Loyalty analytics consent",status:"SHELL",note:"Privacy/consent controls before launch"},{label:"PIKK Connect safety (age + WebRTC)",status:"Blocked",note:"Must not launch without assurance"}].map(s=>`<li><span><strong>${l(s.label)}</strong><br/><span class="muted" style="font-size:12px">${l(s.note)}</span></span><span class="chip">${l(s.status)}</span></li>`).join("");return L("Launch Readiness",`<div class="card">
      <p class="kicker">Before public launch</p>
      <h2 style="margin:0 0 8px">Checklist · plan §31</h2>
      <p class="muted" style="margin:0 0 12px">Statuses mirror current STATUS.md — Content Polish owns copy here; Progress Checker owns any DONE claim. This page stays a SHELL until Checker PASSes.</p>
      <ul class="list-plain">${t}</ul>
    </div>

    <div class="card">
      <h3>Fan onboarding</h3>
      <p class="muted" style="margin:0">Show new fans how to discover DatBoiSkeet music &amp; MVs, follow the official profile, post respectfully, listen via Music/Vault Coming Soon covers, shop Foreign X-Change externally, and join PIKK Lounge when rooms go live. Keep TEST MODE honesty until real auth ships.</p>
    </div>

    <div class="card">
      <h3>Creator onboarding</h3>
      <p class="muted" style="margin:0">Separate path: apply for Creator / Clipper / Brand / Affiliate / Seller → admin review → unlock tools → complete identity, age, tax, and payout verification before earnings. Tie every role to Community Guidelines and suspension policy.</p>
      <p class="chip" style="margin-top:10px">Phased rollout · measure cost &amp; performance</p>
    </div>`,{lead:"Pre-launch checklist with honest demo status · §31."})}function A$(){const e=[{n:1,title:"Foundation",summary:"Videos, Music/Vault, Posts, profiles, followers, engagement alerts, Clippers applications.",status:"DONE",items:[{label:"§1 Posts",status:"DONE",href:"#/posts"},{label:"§2 Clippers apply",status:"DONE",href:"#/clippers"},{label:"§7 Profiles",status:"DONE",href:"#/profile"},{label:"§8 Music & Vault",status:"DONE",href:"#/music"},{label:"§9 Videos & Interviews",status:"DONE",href:"#/videos"},{label:"§14 Streaming links",status:"DONE",href:"#/music"},{label:"§19 Loading splash",status:"DONE",href:"#/home"},{label:"§20 Home dashboard",status:"DONE",href:"#/home"},{label:"§21 Merch showcase",status:"DONE",href:"#/merch"},{label:"§34 Coming Soon covers",status:"DONE",href:"#/music"},{label:"§17 Home MV + continuous play",status:"PARTIAL",href:"#/home",note:"Sticky top YT player · Stream Everywhere open links · PENDING AUDIT"}]},{n:2,title:"Growth & Creator Economy",summary:"Clipper campaigns, missions, referrals, creator earnings, and payouts.",status:"DONE",items:[{label:"§5 Creator Earnings",status:"DONE",href:"#/earnings"},{label:"§6 Missions",status:"DONE",href:"#/missions"},{label:"§27 Wallet & Payouts",status:"DONE",href:"#/wallet"},{label:"§32 Share & Earn",status:"DONE",href:"#/share"},{label:"§33 Refer & Earn",status:"DONE",href:"#/refer"},{label:"§10 Pricing",status:"DONE",href:"#/pricing"},{label:"§11 Admin dashboard",status:"DONE",href:"#/admin"},{label:"§16 Signup / Creator apps",status:"DONE",href:"#/signup"},{label:"§24 Explore",status:"DONE",href:"#/explore"},{label:"§25 Notifications",status:"DONE",href:"#/notifications"},{label:"§26 Fan Clubs",status:"DONE",href:"#/fanclubs"},{label:"§28 Loyalty Club",status:"DONE",href:"#/loyalty"},{label:"§22 Profile Shop cosmetics",status:"DONE",href:"#/shop",note:"Checker PASS · cosmetics demo"}]},{n:3,title:"Live & Marketplace",summary:"Creator livestreaming, gifts, donations, advertising, creator subscriptions, and Marketplace.",status:"DONE",items:[{label:"§3 Live",status:"DONE",href:"#/live"},{label:"§4 Marketplace ads",status:"DONE",href:"#/marketplace"},{label:"§18 Messages",status:"DONE",href:"#/messages"},{label:"§23 Gift Battles",status:"DONE",href:"#/giftbattles"},{label:"§29 Multi-Guest Live",status:"DONE",href:"#/multiguest"},{label:"§30 Open Mic",status:"DONE",href:"#/openmic"},{label:"§35 24/7 Spotlight",status:"DONE",href:"#/spotlight"},{label:"§36 Connect (opt-in shell)",status:"DONE",href:"#/connect"},{label:"§37 Restream + streamer tiers",status:"DONE",href:"#/restream"},{label:"§13 Guidelines",status:"DONE",href:"#/guidelines"},{label:"§15 Community / Lounge",status:"DONE",href:"#/community"},{label:"§31 Launch readiness",status:"DONE",href:"#/launch"}]}],t=a=>a==="DONE"?"chip chip-ok":a==="PARTIAL"?"chip chip-partial":a==="PENDING AUDIT"?"chip chip-audit":"chip",s=e.map(a=>{const i=a.items.map(n=>{const o=n.note?`<br/><span class="muted" style="font-size:12px">${l(n.note)}</span>`:"";return`<li><span>${n.href?`<a href="${l(n.href)}" style="color:inherit;text-decoration:none"><strong>${l(n.label)}</strong></a>`:`<strong>${l(n.label)}</strong>`}${o}</span><span class="${t(n.status)}">${l(n.status)}</span></li>`}).join("");return`<div class="card">
      <div class="row wrap" style="gap:8px;align-items:center;margin-bottom:8px">
        <span class="chip">Phase ${a.n}</span>
        <span class="${t(a.status)}">${l(a.status)}</span>
      </div>
      <h2 style="margin:0 0 6px">${l(a.title)}</h2>
      <p class="muted" style="margin:0 0 12px">${l(a.summary)}</p>
      <ul class="list-plain">${i}</ul>
    </div>`}).join(`

    `);return L("Development Phases",`<div class="card">
      <p class="kicker">Plan §12</p>
      <h2 style="margin:0 0 8px">Roadmap · what shipped vs remaining</h2>
      <p class="muted" style="margin:0">Phase 1–3 from the DatBoiSkeet developer plan. Chips mirror STATUS.md — <strong>DONE</strong> needs Checker PASS; <strong>PARTIAL</strong> and <strong>PENDING AUDIT</strong> are not launch-complete.</p>
      <p class="muted" style="margin:10px 0 0">Still open: <a href="#/home">§17 sticky player</a> (YT embed · no PIKK-hosted audio yet) · <a href="#/shop">§22 Profile Shop</a> (awaiting Checker) · identity/payout verification &amp; fraud controls before activating real money features.</p>
    </div>

    ${s}

    <div class="card">
      <h3>Before activating paid features</h3>
      <p class="muted" style="margin:0">Implement identity and payout verification, payment security, copyright controls, moderation, and fraud prevention before turning on real charges, gifts, or payouts. See <a href="#/launch">Launch Readiness</a>.</p>
    </div>`,{lead:"Phase 1 · Phase 2 · Phase 3 roadmap with live status chips · §12."})}function T$(e){return L("Not found",`<div class="card"><p>No page for <code>${l(e)}</code>.</p><a class="btn" href="#/home">Home</a></div>`)}function C$(e){if(js()){tu(e,pn()),Pi();return}const t=e.querySelector("[data-join-confirm]");t&&e.querySelectorAll("[data-join]").forEach(s=>s.addEventListener("click",()=>{const a=Ar.find(i=>i.id===s.dataset.join);a&&(t.hidden=!1,t.innerHTML=`<div role="dialog" aria-modal="false" aria-labelledby="joinH" class="pikk-join-dialog"><h4 id="joinH">Join ${l(a.name)} · $${a.price}/mo</h4><p>TEST MODE: no card is charged. Your choice is saved on this device; billing starts when Stripe is live.</p><button type="button" class="btn primary" data-join-ok="${l(a.id)}">Confirm ${l(a.name)}</button> <button type="button" class="btn ghost" data-join-cancel>Cancel</button></div>`,t.querySelector("[data-join-ok]").addEventListener("click",()=>{const i=Gf(a);e.querySelector("[data-member-status]").textContent=ao(i),t.hidden=!0,t.innerHTML=""}),t.querySelector("[data-join-cancel]").addEventListener("click",()=>{t.hidden=!0,t.innerHTML=""}))}))}function P$(){return L("Create on PIKK",`<div class="pikk-create-page">${pp()}
    <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · uploads depend on available prototype tools</p></div>`)}const I$={"/home":{render:yv,bind:kv},"/create":{render:P$},"/promote":{render:nb,bind:rb},"/donate":{render:ob,bind:lb},"/payments":{render:db,bind:ub},"/story":{render:wb,bind:Eb},"/crew":{render:yb,bind:Sb},"/favorites":{render:kb,bind:$b},"/updates":{render:$v,bind:Ev},"/posts":{render:tb,bind:sb},"/music":{render:Sl,bind:$l},"/ai-artists":{render:Yb,bind:Jb},"/shield":{render:ay,bind:iy},"/support":{render:hy,bind:fy},"/verify-age":{render:vy,bind:by},"/biometric-policy":{render:Sy,bind:$y},"/support-staff":{render:xy,bind:Ay},"/creator-review":{render:Py,bind:Iy},"/vault":{render:Sl,bind:$l},"/merch":{render:My,bind:Ly},"/profile":{render:_y,bind:Oy},"/user":{render:zy,bind:Yy},"/verify-email":{render:Jy,bind:Qy},"/forgot-password":{render:Xy,bind:Zy},"/reset-password":{render:tk,bind:sk},"/clippers":{render:ik,bind:nk},"/videos":{render:m$,bind:h$},"/live":{render:ow,bind:pw},"/viral-live":{render:gw,bind:vw},"/explore":{render:sS,bind:aS},"/marketplace":{render:kw,bind:ww},"/earnings":{render:Kw,bind:jw},"/missions":{render:Vw,bind:Hw},"/pricing":{render:f$,bind:g$},"/admin":{render:Bv,bind:Kv},"/mastermind":{render:Yv,bind:Jv},"/guidelines":{render:v$},"/settings":{render:rr,bind:or},"/contest":{render:Xo,bind:lr},"/contest/twerk":{render:Xo,bind:lr},"/community":{render:k$,bind:w$},"/communities":{render:A0,bind:T0},"/signup":{render:$$,bind:E$},"/terms":{render:bp,bind:kp},"/privacy":{render:yp},"/messages":{render:Mw,bind:Dw},"/shop":{render:YS,bind:JS},"/profile-shop":{render:FS,bind:US},"/giftbattles":{render:Zl,bind:ec},"/battles":{render:Zl,bind:ec},"/notifications":{render:_w,bind:Ow},"/fanclubs":{render:IS,bind:MS},"/wallet":{render:Rw,bind:Nw},"/loyalty":{render:LS,bind:DS},"/multiguest":{render:AS,bind:TS},"/openmic":{render:OS,bind:qS},"/launch":{render:x$},"/phases":{render:A$},"/share":{render:l$,bind:d$},"/refer":{render:c$,bind:u$},"/spotlight":{render:o0,bind:l0},"/restream":{render:()=>(queueMicrotask(()=>{location.hash="/connect#connect-multistream"}),wr()),bind:Sr},"/shorts":{render:ic,bind:nc},"/clips":{render:ic,bind:nc},"/connect":{render:wr,bind:Sr},"/girl-talk":{render:y0,bind:k0},"/interests":{render:g0,bind:v0},"/topics":{render:$0,bind:E0},"/blockwars":{render:L0,bind:_0},"/games":{render:O0,bind:R0},"/dating":{render:N0,bind:B0},"/roast-arena":{render:s$,bind:t$}};function Po(){var t,s,a;const e=document.getElementById("tabbar");if(_().user)try{Or()}catch{}e.innerHTML=Tr.map(i=>{const o="/"+i.href.replace(/^#/,"").replace(/^\//,"").split(/[?#]/)[0],r=l(i.label);return`<a${i.primary?' class="tab-primary"':""} href="${i.href}" data-path="${o}" aria-label="${r}"${i.href==="#/create"?' aria-haspopup="dialog" aria-controls="pikkCreateMenu" aria-expanded="false"':i.href==="#/music"?' aria-haspopup="dialog" aria-controls="pikkMusicMenu" aria-expanded="false"':Oa[o.slice(1)]?` aria-haspopup="dialog" aria-controls="pikk${r}Menu" aria-expanded="false"`:""}><span class="tab-ico">${i.href==="#/create"?`<img class="pikk-create-logo-icon" src="${yt("/brand/pikk-logo-badge.png")}" alt="" width="40" height="29" decoding="async" />`:$a[i.icon]||""}</span><span>${r}</span></a>`}).join("");for(const i of Object.keys(Oa))(t=e.querySelector(`a[href="#/${i}"]`))==null||t.addEventListener("click",n=>{n.preventDefault(),ag(i,n.currentTarget)});(s=e.querySelector('a[href="#/music"]'))==null||s.addEventListener("click",i=>{i.preventDefault(),es(),og(i.currentTarget)}),(a=e.querySelector('a[href="#/create"]'))==null||a.addEventListener("click",i=>{var o;ma(),es(),i.preventDefault();const n=M$();n.hidden=!n.hidden,i.currentTarget.setAttribute("aria-expanded",String(!n.hidden)),n.hidden||(o=n.querySelector("[data-create-close]"))==null||o.focus()}),e.style.gridTemplateColumns="",e.classList.remove("tabbar-scroll"),e.classList.add("tabbar-reshaped","tabbar-fit7")}function pp(){return Md.map(e=>{const t=e.items.map(s=>{const a=`<span class="pikk-menu-icon" aria-hidden="true">${$a[s.icon]||$a.explore}</span><strong class="pikk-menu-title">${l(s.title)}</strong><small>${l(s.detail)}</small>`;return s.href?`<a href="${l(s.href)}" class="pikk-create-tile">${a}</a>`:`<div class="pikk-create-tile pikk-create-tile-planned" aria-disabled="true">${a}</div>`}).join("");return`<section class="pikk-create-menu-group" aria-label="${l(e.title)}"><h3>${l(e.title)}</h3><div class="pikk-create-options pikk-create-grid">${t}</div></section>`}).join("")}const mp=()=>{const e=(location.hash.replace(/^#/,"")||"/home").split(/[?#]/)[0];document.querySelectorAll(".pikk-explore-rail a").forEach(t=>{t.getAttribute("href").slice(1)===e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")})};window.addEventListener("hashchange",mp);mp();function M$(){let e=document.getElementById("pikkCreateMenu");if(e)return e;e=document.createElement("div"),e.id="pikkCreateMenu",e.className="pikk-create-overlay",e.hidden=!0,e.innerHTML=`<div class="pikk-create-sheet" role="dialog" aria-modal="true" aria-label="Create on PIKK">
    <div class="pikk-create-head"><strong>Create on PIKK</strong><button type="button" class="btn ghost" data-create-close aria-label="Close create menu">✕</button></div>
    ${pp()}
    <button type="button" class="pikk-menu-cancel" data-create-close>Cancel</button>
    <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · uploads depend on available prototype tools</p>
  </div>`,document.body.appendChild(e);const t=(s=!1)=>{e.hidden=!0;const a=document.querySelector('#tabbar a[href="#/create"]');a==null||a.setAttribute("aria-expanded","false"),s&&(a==null||a.focus())};return window.addEventListener("hashchange",()=>t()),e.addEventListener("click",s=>{s.target===e||s.target.closest("[data-create-close]")?t(!0):s.target.closest(".pikk-create-options a")&&t()}),document.addEventListener("keydown",s=>{if(!e.hidden&&(s.key==="Escape"&&(s.preventDefault(),t(!0)),s.key==="Tab")){const a=[...e.querySelectorAll("a[href], button:not([disabled])")],i=a[0],n=a[a.length-1];if(!i){s.preventDefault();return}e.contains(document.activeElement)?s.shiftKey&&document.activeElement===i?(s.preventDefault(),n.focus()):!s.shiftKey&&document.activeElement===n&&(s.preventDefault(),i.focus()):(s.preventDefault(),(s.shiftKey?n:i).focus())}}),e}function L$(){const e=document.getElementById("tabbar");if(!e)return;Po();const t=De();Qd(e,t.path);try{hp()}catch{}}function D$(){const e=document.getElementById("sideNav"),t=De(),s="#"+(t.raw||t.path),a="#"+t.path,i=gg().map(n=>{if(n.href)return`<a class="drawer-direct${n.href===a||n.href===s?" on":""}" href="${n.href}">${l(n.label)}</a>`;const o=n.links||[],r=o.some(p=>p.href===a||p.href===s),c=r?" open":"",d=r?" has-active":"",u=o.map(p=>p.href?`<a class="drawer-link${p.href===a||p.href===s?" on":""}" href="${p.href}">${l(p.label)}</a>`:`<span class="drawer-link drawer-soon" aria-disabled="true">${l(p.label)} <small>· ${l(/planned/i.test(p.detail||"")?"Planned":"Coming Soon")}</small></span>`).join("");return`<div class="drawer-group${c}${d}" data-group="${l(n.id)}"><button type="button" class="drawer-cat" aria-expanded="${r?"true":"false"}"><span>${l(n.label)}</span><span class="drawer-caret" aria-hidden="true"></span></button><div class="drawer-children" role="group">${u}</div></div>`}).join("");e.innerHTML=`<h2 class="drawer-brand"><img src="${yt("/brand/pikk-logo-official.png")}" alt="" width="140" height="33" decoding="async" /><span>PIKK Network</span></h2>${i}`}function va(e,t=!1){Bg({drawer:document.getElementById("sideNav"),scrim:document.getElementById("scrim"),trigger:document.getElementById("menuBtn")},e,t)}function _$(e){const t=e.path;Po(),Qd(document.getElementById("tabbar"),t),document.querySelectorAll("#sideNav a").forEach(n=>{const o=n.getAttribute("href")||"";n.classList.toggle("on",o==="#"+t||o==="#"+e.raw)});const s="#"+t,a="#"+e.raw;document.querySelectorAll("#sideNav .drawer-group").forEach(n=>{const o=[...n.querySelectorAll("a")].some(c=>c.getAttribute("href")===s||c.getAttribute("href")===a);n.classList.toggle("open",o),n.classList.toggle("has-active",o);const r=n.querySelector(".drawer-cat");r&&r.setAttribute("aria-expanded",o?"true":"false")});const i=document.getElementById("headerMsg");if(i&&(i.hidden=!1),_().user&&!gn())try{Or()}catch{}hp()}function zn(e){const t=document.getElementById("headerMsgBadge"),s=document.getElementById("headerMsg");if(!(!t||!s))if(e>0){const a=e>99?"99+":String(e);t.textContent=a,t.hidden=!1,s.setAttribute("aria-label",`Messages, ${e} unread`)}else t.textContent="",t.hidden=!0,s.setAttribute("aria-label","Messages")}function hp(){var t;if(gn()&&((t=_().user)==null?void 0:t.authSource)==="backend"){_t.unreadCount().then(s=>zn(Number((s==null?void 0:s.unread)||0))).catch(()=>zn(0));return}let e=0;try{e=Dt()}catch{e=0}zn(e)}function O$(e){var i;va(!1);const t=document.getElementById("app"),s=I$[e.path],a=s?s.render(e):T$(e.path);t.innerHTML=a,Jd(t),(i=s==null?void 0:s.bind)==null||i.call(s,t),Kd(t),_$(e),Ng(e,t,document.getElementById("pikkRouteAnnouncer")),Cg(e.path),window.scrollTo(0,0),(e.path==="/music"||e.path==="/vault")&&(location.hash.includes("vault")||e.path==="/vault")&&setTimeout(()=>{var n;return(n=document.getElementById("vault"))==null?void 0:n.scrollIntoView({behavior:"smooth"})},50),e.path==="/pricing"&&(location.hash.includes("focus=sell")||location.hash.includes("creator-sell"))&&setTimeout(()=>{var n;return(n=document.getElementById("creator-sell"))==null?void 0:n.scrollIntoView({behavior:"smooth",block:"start"})},50),e.path==="/wallet"&&(e.elementId==="wallet-coins"||e.query.section==="coins"||location.hash.includes("wallet-coins"))&&setTimeout(()=>{var n;return(n=document.getElementById("wallet-coins"))==null?void 0:n.scrollIntoView({behavior:"smooth",block:"start"})},50),e.path==="/live"&&(e.query.go==="1"||e.elementId==="live-go"||location.hash.includes("go=1"))&&setTimeout(()=>{var n;return(n=document.getElementById("live-go"))==null?void 0:n.scrollIntoView({behavior:"smooth",block:"start"})},50)}function q$(){if(new URLSearchParams(location.search).has("holdSplash"))return;const e=document.getElementById("splash");!e||e.classList.contains("hide")||(e.classList.add("hide"),Op(),setTimeout(()=>e.remove(),zf))}function R$(){if(!Os().splashChime)return;const e=document.getElementById("splashChime");if(!e)return;const t=()=>{const a=e.play();a&&typeof a.catch=="function"&&a.catch(()=>{})};t();const s=()=>{t(),window.removeEventListener("pointerdown",s),window.removeEventListener("keydown",s)};window.addEventListener("pointerdown",s,{once:!0}),window.addEventListener("keydown",s,{once:!0})}function N$(){window.addEventListener("dbs:interrupt-music",e=>{var s;const t=((s=e==null?void 0:e.detail)==null?void 0:s.reason)||"route";za(t)}),window.addEventListener("dbs:resume-music",e=>{var s;const t=(s=e==null?void 0:e.detail)==null?void 0:s.reason;t==="live"?Hd():t==="video"?wt():Vd(t)})}function B$(){window.addEventListener(kd,e=>{try{tu(document,e.detail)}catch{}})}function K$(){window.addEventListener("dbs:messages-unread",()=>{try{L$()}catch{}})}async function j$(){var e;if((e=document.getElementById("pikkSkipContent"))==null||e.addEventListener("click",()=>{var t;(t=document.getElementById("app"))==null||t.focus()}),bc(),Jd(document),Po(),D$(),Tg(),N$(),K$(),B$(),document.getElementById("menuBtn").addEventListener("click",()=>va(!0)),document.getElementById("scrim").addEventListener("click",()=>va(!1,!0)),document.addEventListener("keydown",t=>{var s;t.key!=="Escape"||!((s=document.getElementById("sideNav"))!=null&&s.classList.contains("open"))||(t.preventDefault(),va(!1,!0))}),document.getElementById("sideNav").addEventListener("click",t=>{const s=t.target.closest(".drawer-cat");if(s){t.preventDefault();const a=s.closest(".drawer-group"),i=!a.classList.contains("open");document.querySelectorAll("#sideNav .drawer-group").forEach(n=>{const o=i&&n===a;n.classList.toggle("open",o);const r=n.querySelector(".drawer-cat");r&&r.setAttribute("aria-expanded",o?"true":"false")});return}t.target.closest("a")&&va(!1)}),document.getElementById("notifBtn").addEventListener("click",()=>{location.hash="/notifications"}),await Kg(),_g(O$),Og(),$d(),(!qp()||!Os().showSplash)&&!new URLSearchParams(location.search).has("holdSplash")){const t=document.getElementById("splash");t&&t.remove()}else{setTimeout(()=>R$(),Wf);let t=!1;setTimeout(()=>{t||(t=!0,q$())},Hf)}}j$();const Io=".pikk-menu-planned, .pikk-create-tile-planned, .drawer-soon, .pikk-notif-planned, [data-coming-soon]";function fp(e){var s,a;const t=(((s=e.querySelector(".pikk-menu-title, strong"))==null?void 0:s.textContent)||((a=e.firstChild)==null?void 0:a.textContent)||"").trim();f(t?`${t} · Coming Soon`:"Coming Soon")}document.addEventListener("click",e=>{var s,a;const t=(a=(s=e.target).closest)==null?void 0:a.call(s,Io);t&&(e.preventDefault(),fp(t))});document.addEventListener("keydown",e=>{var s,a;if(e.key!=="Enter"&&e.key!==" ")return;const t=(a=(s=e.target).closest)==null?void 0:a.call(s,Io);t&&(e.preventDefault(),fp(t))});new MutationObserver(()=>{document.querySelectorAll(Io).forEach(e=>{e.hasAttribute("tabindex")||(e.setAttribute("tabindex","0"),e.setAttribute("role","button"))})}).observe(document.body,{childList:!0,subtree:!0});document.addEventListener("click",e=>{var s,a;const t=(a=(s=e.target).closest)==null?void 0:a.call(s,".pikk-home-circle-strip .pikk-home-circle");t&&io("story:"+(t.getAttribute("href")||t.textContent.trim()),{kind:"story",opened:!0,source:t.closest("[data-promoted]")?"promote":"organic"})});
