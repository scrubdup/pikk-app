import { shellPage, esc, toast } from '../ui.js';
import { getAppDailyGoal, getState, getCoinBalance, sendCreatorSupport } from '../store.js';
import { appGoalInner, bindAppGoal } from './home.js';
import { SUPPORT_TYPES } from '../creator-support.js';
export function renderDonate(route={}) {
  const q=route.query||{}, target=String(q.to||'').slice(0,120), kind=SUPPORT_TYPES.includes(q.kind)?q.kind:'profile';
  return shellPage('Donate & gifts', `<section class="card creator-support-panel">
    <p class="kicker">Support any creator</p><h2>Gift or donate</h2>
    <p>Support a profile, picture, post, short, video or live host using demo coins. <strong>TEST MODE · no money or real creator payout.</strong></p>
    <form id="creatorSupportForm" data-content="${esc(String(q.content||'').slice(0,150))}" data-kind="${esc(kind)}">
      <label>Recipient (username or account ID)<input name="recipient" value="${esc(target)}" required maxlength="120" ${target?'readonly':''}/></label>
      <p>Supporting: ${esc(kind)} · <span id="creatorSupportBalance">${getCoinBalance()}</span> demo coins available</p>
      <label>Gift / donation amount (coins)<input type="number" name="coins" min="1" max="100000" step="1" value="50" required/></label>
      <label>Message (optional)<textarea name="message" maxlength="180"></textarea></label>
      ${getState().user?'<button type="submit" class="btn primary">Send demo gift / donation</button>':'<a class="btn primary" href="#/profile">Sign in to support</a>'}
      <a class="btn ghost" href="#/wallet">View wallet</a><a class="btn ghost" href="#/payments">View payments</a>
      <p role="status" id="creatorSupportStatus"></p>
    </form>
  </section><section class="card home-app-goal home-app-goal-full">
    <p class="kicker">PIKK Community Donations</p>
    <div id="homeAppGoalBody">${appGoalInner(getAppDailyGoal())}</div>
    <p class="chip" style="margin-top:10px">TEST MODE · demo coins only · no real payments</p>
  </section>`, { badge: 'TEST MODE' });
}
export function bindDonate(root) {
  bindAppGoal(root);
  const form=root.querySelector('#creatorSupportForm');
  form?.addEventListener('submit',e=>{
    e.preventDefault();const d=new FormData(form);
    const result=sendCreatorSupport({recipient:d.get('recipient'),kind:form.dataset.kind,content:form.dataset.content,coins:d.get('coins'),message:d.get('message')});
    const message=result.ok?'Demo support recorded on this device. No real money or payout.':({signin:'Sign in first.',self:'You cannot send a gift to yourself.',insufficient:'Not enough demo coins.',invalid_amount:'Enter a valid coin amount.',invalid_target:'Enter a valid recipient.'}[result.error]||'Unable to send.');
    root.querySelector('#creatorSupportStatus').textContent=message;
    root.querySelector('#creatorSupportBalance').textContent=getCoinBalance();
    toast(message);
  });
}
