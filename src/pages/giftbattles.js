import { renderGiftBattleExplainer } from '../live-gift-battle.js';
import { getState } from '../store.js';
import {
  listDemoBattleStreamers,
  GB_DURATION_MS,
  GB_CHAMPION_MS,
  GB_VOTE_MS,
  castBattleVote,
  battleVoteTurnout,
  battleEligibleVoters,
  GB_TEST_VIEWERS,
  getGiftBattlePrefs,
  setGiftBattlePrefs,
  getActiveGiftBattle,
  startGiftBattle,
  acceptGiftBattle,
  declineGiftBattle,
  clearActiveGiftBattle,
  recordBattleGift,
  tickGiftBattle,
  listBattleHistory,
  getChampion,
  listTopBattleWinners,
  listDailyBattleWinners,
  getGiftBattleDayWindow,
} from '../battles-store.js';
import { esc, toast, shellPage, timeAgo } from '../ui.js';
import { navigate } from '../router.js';
import { getGiftSticker, giftStickerHtml } from '../gifts-stickers.js';

let countdownTimer = null;

function refresh(hash) {
  navigate(hash || '#/giftbattles');
}

function stopCountdown() {
  if (countdownTimer) {
    clearInterval(countdownTimer);
    countdownTimer = null;
  }
}

function fmtClock(msLeft) {
  const s = Math.max(0, Math.ceil(msLeft / 1000));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

function renderSignIn() {
  return shellPage(
    'PIKK Battles',
    `<div class="card">
      <h3>Sign in required</h3>
      <p class="muted">Battles need a local demo account so scores and history persist on this device.</p>
      <a class="btn primary" href="#/profile">Sign in</a>
    </div>`,
    { lead: 'Streamer vs streamer · audience votes · TEST MODE' }
  );
}

function renderRules() {
  return `
    <div class="card gb-rules">
      <h3>How PIKK Battles work</h3>
      <ul class="gb-rules-list">
        <li><strong>Streamer vs streamer.</strong> Invite another live streamer; they accept or decline.</li>
        <li>Split screen · <strong>${GB_DURATION_MS / 1000}-second</strong> countdown when accepted.</li>
        <li>Then a <strong>${GB_VOTE_MS / 1000}s audience vote</strong>. One vote per viewer; streamers cannot vote.</li>
        <li><strong>Audience votes decide the winner, not gifts.</strong> Gifts are shown but do not score.</li>
        <li>Winner gets a <strong>${GB_CHAMPION_MS / 3600000}-hour champion badge</strong>. Equal votes = tie, no badge.</li>
      </ul>
      <p class="muted" style="margin:10px 0 0">TEST MODE · no real payments · no gambling.</p>
    </div>`;
}

function renderChampion(champ) {
  if (!champ) {
    return `<div class="card"><h3>Champion Spotlight</h3><p class="muted" style="margin:0">No active champion. Win a battle to claim the badge.</p></div>`;
  }
  const left = Math.max(0, (champ.championUntil || 0) - Date.now());
  const hrs = Math.floor(left / 3600000);
  const mins = Math.floor((left % 3600000) / 60000);
  return `
    <div class="card gb-champion" role="status">
      <div class="chip">Champion · 24-hour badge</div>
      <h3 class="gb-champion-name">${esc(champ.username)}</h3>
      <p class="muted" style="margin:0">${esc(String(champ.score))} votes · badge expires in ~${hrs}h ${mins}m</p>
    </div>`;
}

function renderLiveGate(liveActive, live) {
  if (liveActive) {
    return `<div class="card gb-live-banner"><span class="chip">LIVE</span> <strong style="margin-left:8px">${esc(live.title || 'Live')}</strong>
      <p class="muted" style="margin:6px 0 0">You are streaming — you can invite another live streamer.</p></div>`;
  }
  return `<div class="card" data-gb-gate="not-streamer">
      <h3>Only streamers can battle</h3>
      <p class="muted">PIKK Battles are streamer vs streamer. Go live first, then invite another streamer. Viewers vote only.</p>
      <a class="btn primary" href="#/live">Go live first</a>
    </div>`;
}

function renderPending(battle) {
  return `<div class="card gb-battle" data-gb-status="pending">
      <h3>Challenge pending</h3>
      <p><strong>${esc(battle.challenger.name)}</strong> challenged <strong>${esc(battle.opponent.name)}</strong></p>
      <div class="row wrap" style="gap:8px;margin-top:12px">
        <button type="button" class="btn primary" id="gbAccept">Accept</button>
        <button type="button" class="btn ghost" id="gbDecline">Decline</button>
      </div>
    </div>`;
}

function renderActive(battle) {
  const msLeft = Math.max(0, (battle.endsAt || 0) - Date.now());
  return `<div class="card gb-battle" data-gb-status="active">
      <div class="gb-countdown" aria-live="polite"><span class="gb-countdown-label">Battle time</span>
        <span class="gb-countdown-clock" id="gbClock">${esc(fmtClock(msLeft))}</span></div>
      <div class="gb-scoreboard" role="group" aria-label="Battle sides">
        <div class="gb-side"><div class="muted">Challenger</div><strong>${esc(battle.challenger.name)}</strong>
          <div class="muted">Gifts (display only): ${esc(String(battle.giftA || 0))}</div></div>
        <div class="gb-vs" aria-hidden="true">VS</div>
        <div class="gb-side"><div class="muted">Opponent</div><strong>${esc(battle.opponent.name)}</strong>
          <div class="muted">Gifts (display only): ${esc(String(battle.giftB || 0))}</div></div>
      </div>
      <p class="muted" style="margin:8px 0 0">TEST gifts do not score · audience votes after the timer.</p>
      <div class="row wrap" style="gap:8px;margin-top:12px">
        <button type="button" class="btn" data-gb-gift="challenger" data-amt="2">Gift challenger (demo)</button>
        <button type="button" class="btn ghost" data-gb-gift="opponent" data-amt="2">Gift opponent (demo)</button>
      </div>
    </div>`;
}

function renderVoting(battle) {
  const msLeft = Math.max(0, (battle.voteEndsAt || 0) - Date.now());
  const { voted, eligible } = battleVoteTurnout(battle);
  const voters = battleEligibleVoters(battle);
  let actingViewer = voters[0];
  const already = (battle.voters || []).includes(actingViewer);
  return `<div class="card gb-battle" data-gb-status="voting">
      <div class="gb-countdown" aria-live="polite"><span class="gb-countdown-label">Vote window</span>
        <span class="gb-countdown-clock" id="gbClock">${esc(fmtClock(msLeft))}</span></div>
      <p class="muted">Audience votes decide the winner · streamers cannot vote.</p>
      <p data-gb-turnout><strong>${voted} of ${eligible} eligible viewers voted</strong> <span class="chip">TEST MODE</span></p>
      <p>Votes: <strong>${esc(battle.challenger.name)}</strong> ${esc(String(battle.votesA || 0))} —
        <strong>${esc(battle.opponent.name)}</strong> ${esc(String(battle.votesB || 0))}</p>
      ${already ? '<p class="muted">This test viewer already voted.</p>' : `<p>Tap a streamer to vote:</p>
      <p><button type="button" class="btn primary gb-vote-tap" data-gb-vote="challenger">${esc(battle.challenger.name)}</button>
      <button type="button" class="btn primary gb-vote-tap" data-gb-vote="opponent">${esc(battle.opponent.name)}</button></p>`}
    </div>`;
}

function renderEnded(battle) {
  let headline = 'Tie';
  let sub = 'equal votes · no badge';
  if (battle.result === 'win' && battle.winnerName) {
    headline = `Winner · ${battle.winnerName}`;
    sub = 'Audience votes · 24h champion badge';
  } else if (battle.result === 'declined') {
    headline = 'Declined';
    sub = 'Challenge was declined';
  }
  return `<div class="card gb-battle gb-ended" data-gb-status="ended">
      <div class="chip">${battle.result === 'win' ? 'Winner' : battle.result === 'tie' ? 'Tie' : 'Ended'}</div>
      <h3 class="gb-winner-banner">${esc(headline)}</h3>
      <p class="muted">${esc(sub)}</p>
      <p>Votes: ${esc(battle.challenger?.name || '?')} ${esc(String(battle.scoreA || battle.votesA || 0))} —
        ${esc(battle.opponent?.name || '?')} ${esc(String(battle.scoreB || battle.votesB || 0))}</p>
      <button type="button" class="btn primary" id="gbClear">New challenge</button>
    </div>`;
}

function renderChallengeForm(prefs) {
  const streamers = listDemoBattleStreamers();
  const opts = streamers.map((s) => `<option value="${esc(s.id)}">${esc(s.name)} — ${esc(s.bio)}</option>`).join('');
  return `<div class="card">
      <h3>Start a streamer battle</h3>
      <p class="muted">You are the challenger. Pick a demo live streamer opponent.</p>
      ${!prefs.invitationsEnabled ? `<p class="gb-warn">Invitations disabled — enable below.</p>` : ''}
      <label class="field"><span>Opponent streamer</span><select id="gbOpponent">${opts}</select></label>
      <div class="row wrap" style="gap:8px;margin-top:12px">
        <button type="button" class="btn primary" id="gbStart" ${!prefs.invitationsEnabled ? 'disabled' : ''}>Send challenge</button>
      </div>
    </div>`;
}

function renderHistoryAndTops() {
  const hist = listBattleHistory(12);
  const tops = listTopBattleWinners(15);
  const histRows = hist.length
    ? hist.map((h) => {
        const label = h.result === 'win' ? `Winner ${h.winnerName}` : h.result === 'tie' ? 'Tie' : h.result || h.status;
        return `<li><strong>${esc(label)}</strong>
          <span class="muted"> · ${esc(h.challenger?.name || '?')} ${esc(String(h.scoreA || 0))} vs ${esc(h.opponent?.name || '?')} ${esc(String(h.scoreB || 0))} votes · ${esc(timeAgo(h.endedAt || h.createdAt || 0))}</span></li>`;
      }).join('')
    : '<li class="muted">No battles yet.</li>';
  const topRows = tops.length
    ? tops.map((t, i) => `<li><span class="chip">#${i + 1}</span> <strong>${esc(t.username)}</strong> <span class="muted">${t.wins} win${t.wins === 1 ? '' : 's'}</span></li>`).join('')
    : '<li class="muted">Win a battle to appear here.</li>';
  return `<div class="card"><h3>Top winners (local)</h3><ol class="gb-list">${topRows}</ol></div>
    <div class="card"><h3>Battle history</h3><ul class="gb-list">${histRows}</ul></div>`;
}

function renderPrefs(prefs) {
  return `<div class="card"><h3>Battle prefs</h3>
      <label class="toggle"><span>Allow battle invitations</span>
        <input type="checkbox" id="gbPrefInvites" ${prefs.invitationsEnabled ? 'checked' : ''}/>
      </label></div>`;
}

export function renderGiftBattles() {
  const { user, live } = getState();
  if (!user) return renderSignIn();
  tickGiftBattle();
  const battle = getActiveGiftBattle();
  const prefs = getGiftBattlePrefs();
  const champ = getChampion();
  const liveActive = !!(live && !live.endedAt);

  let battleBlock = '';
  if (battle?.status === 'pending') battleBlock = renderPending(battle);
  else if (battle?.status === 'active') battleBlock = renderActive(battle);
  else if (battle?.status === 'voting') battleBlock = renderVoting(battle);
  else if (battle?.status === 'ended') battleBlock = renderEnded(battle);
  else battleBlock = renderChallengeForm(prefs);

  const body = `${renderGiftBattleExplainer()}${renderRules()}${renderChampion(champ)}${renderLiveGate(liveActive, live)}${battleBlock}${renderHistoryAndTops()}${renderPrefs(prefs)}`;
  return shellPage('PIKK Battles', body, {
    lead: 'Streamer vs streamer · audience votes · TEST MODE',
    badge: battle?.status === 'active' || battle?.status === 'voting' ? 'BATTLE' : champ ? 'CHAMP' : undefined,
  });
}

export function bindGiftBattles(root) {
  stopCountdown();
  root.querySelector('#gbPrefInvites')?.addEventListener('change', (e) => {
    setGiftBattlePrefs({ invitationsEnabled: e.target.checked });
    toast(e.target.checked ? 'Invitations on' : 'Invitations off');
  });
  root.querySelector('#gbStart')?.addEventListener('click', () => {
    const opponentId = root.querySelector('#gbOpponent')?.value;
    const res = startGiftBattle({ opponentId });
    if (res?.error === 'signin') return toast('Sign in first');
    if (res?.error === 'invites_disabled') return toast('Invitations disabled');
    if (res?.error === 'battle_in_progress') return toast('Battle already in progress');
    toast('Challenge sent');
    refresh();
  });
  root.querySelector('#gbAccept')?.addEventListener('click', () => {
    const res = acceptGiftBattle();
    if (res?.error) return toast(String(res.error));
    toast('Battle started');
    refresh();
  });
  root.querySelector('#gbDecline')?.addEventListener('click', () => {
    const res = declineGiftBattle();
    if (res?.error) return toast(String(res.error));
    toast('Challenge declined');
    refresh();
  });
  root.querySelector('#gbClear')?.addEventListener('click', () => {
    const res = clearActiveGiftBattle();
    if (res?.error) return toast('Battle still running');
    refresh();
  });
  root.querySelectorAll('[data-gb-gift]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const res = recordBattleGift({ side: btn.dataset.gbGift, amount: Number(btn.dataset.amt) || 2 });
      if (res?.error) return toast(String(res.error));
      toast('Demo gift recorded (does not score)');
      refresh();
    });
  });
  root.querySelectorAll('[data-gb-vote]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const viewerId = GB_TEST_VIEWERS[0];
      const res = castBattleVote({ viewerId, side: btn.dataset.gbVote });
      if (res?.error === 'already_voted') return toast('Already voted');
      if (res?.error) return toast(String(res.error));
      toast('Vote counted');
      refresh();
    });
  });
  const clock = root.querySelector('#gbClock');
  if (clock) {
    countdownTimer = setInterval(() => {
      const cur = tickGiftBattle();
      if (!cur || cur.status === 'ended') {
        stopCountdown();
        if (cur?.status === 'ended') toast(cur.result === 'win' ? `Winner · ${cur.winnerName}` : 'Tie!');
        refresh();
        return;
      }
      const msLeft = Math.max(0, ((cur.status === 'voting' ? cur.voteEndsAt : cur.endsAt) || 0) - Date.now());
      clock.textContent = fmtClock(msLeft);
    }, 250);
  }
}
