import { shellPage } from '../ui.js';
import { mensRoomApi } from '../api/mens-room-client.js';
import { bindPrivateCommunity } from './girl-talk.js';
export function renderMensRoom(){
 return shellPage('Men’s Room',`<section class="card" id="pikkMensRoom" aria-label="Men’s Room private community">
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
 </section>`);
}
export function bindMensRoom(root,client=mensRoomApi){
 return bindPrivateCommunity(root,client,{panelId:'pikkMensRoom',prefix:'mensRoom',label:'Men’s Room',categoryClass:'mens-category'});
}
