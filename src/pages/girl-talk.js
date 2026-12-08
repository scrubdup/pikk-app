import { shellPage } from '../ui.js';
import { girlTalkApi } from '../api/girl-talk-client.js';
import { currentAuthGeneration, isAuthGenerationCurrent, onLiveAuthChange } from '../auth/readiness.js';
export function renderGirlTalk(){
  return shellPage('Girl Talk',`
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
    </section>`);
}
export function bindGirlTalk(root,client=girlTalkApi){
  return bindPrivateCommunity(root,client,{panelId:'pikkGirlTalk',prefix:'girlTalk',label:'Girl Talk',categoryClass:'girl-category'});
}
export function bindPrivateCommunity(root,client,{panelId,prefix,label,categoryClass}){
  const panel=root.querySelector('#'+panelId);if(!panel)return;
  const status=panel.querySelector('#'+prefix+'Status'),directory=panel.querySelector('#'+prefix+'Directory'),
  list=panel.querySelector('#'+prefix+'Categories'),signIn=panel.querySelector('#'+prefix+'SignIn'),
  age=panel.querySelector('#'+prefix+'Age'),retry=panel.querySelector('#'+prefix+'Retry');
  let generation=0,authGeneration=currentAuthGeneration(), controller;
  function clear(){directory.hidden=true;list.replaceChildren();signIn.hidden=true;age.hidden=true;retry.hidden=true;}
  async function load(){
    controller?.abort();controller=new AbortController();const signal=controller.signal;
    authGeneration=currentAuthGeneration();const v=++generation;clear();status.textContent='Checking access…';
    const alive=()=>panel.isConnected && v===generation && isAuthGenerationCurrent(authGeneration);
    try {
      const access=await client.eligibility(signal);if(!alive())return;
      if(access?.isEligible!==true){
        status.textContent=access?.reason==='email_verification_required'?'Verify your email to continue.':access?.reason==='age_verification_required'?'Verify your adult status to continue.':'Your account is not eligible for this private community.';
        signIn.hidden=access?.reason!=='email_verification_required';age.hidden=access?.reason!=='age_verification_required';retry.hidden=false;return;
      }
      const data=await client.categories(signal);if(!alive())return;
      if(!Array.isArray(data?.categories)||!data.categories.every(c=>c&&typeof c.slug==='string'&&typeof c.name==='string'&&typeof c.description==='string'))throw new Error('Invalid catalog');
      for(const c of data.categories){
        const doc=panel.ownerDocument, detail=doc.createElement('details'),title=doc.createElement('summary'),desc=doc.createElement('p');
        detail.className=categoryClass;if(categoryClass==='mens-category')title.className='btn ghost';title.textContent=c.name;desc.textContent=c.description;detail.append(title,desc);list.append(detail);
      }
      status.textContent='Welcome to the '+label+' category directory.';directory.hidden=false;
    }catch(err){if(!alive())return;clear();status.textContent=err?.status===401?'Sign in with your PIKK account to continue.':err?.status===403?'Access is restricted for this account.':label+' is temporarily unavailable.';signIn.hidden=err?.status!==401;retry.hidden=false;}
  }
  const unsubscribe=onLiveAuthChange(()=>{if(panel.isConnected && !isAuthGenerationCurrent(authGeneration)){generation++;controller?.abort();clear();status.textContent='Your account changed. Check access again.';retry.hidden=false;}});
  const observer=new MutationObserver(()=>{if(!panel.isConnected){controller?.abort();unsubscribe();observer.disconnect();}});
  observer.observe(panel.ownerDocument.body,{childList:true,subtree:true});retry.addEventListener('click',load);load();
}
