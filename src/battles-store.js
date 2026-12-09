/**
 * PIKK Battles store slice — streamer vs streamer + audience votes (t463u)
 * Self-contained TEST MODE (localStorage dbs_gb_battles_v1).
 */
import { getState } from './store.js';

const LS_KEY = 'dbs_gb_battles_v1';

function loadGb() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return { active: null, history: [], champions: [], prefs: { invitationsEnabled: true } };
}

let gbState = loadGb();

function gbBucket() {
  return gbState || loadGb();
}

function saveGiftBattles(gb) {
  gbState = { ...(gb || loadGb()) };
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(gbState));
  } catch (_) {}
  return gbState;
}

const state = {
  get user() { return getState().user; },
  get live() { return getState().live; },
  get profiles() { return getState().profiles || {}; },
  get giftBattles() { return gbBucket(); },
};

function save() {}

export const GB_DURATION_MS = 60_000;
export const GB_CHAMPION_MS = 24 * 60 * 60 * 1000;
export const GB_WINNER_RULE = Object.freeze({ decidedBy: 'audience_votes', giftsScore: false });
export const GB_VOTE_TIMING_OWNER_VERIFICATION_NEEDED = Object.freeze({ voteSeconds: 10 });
export const GB_VOTE_MS = GB_VOTE_TIMING_OWNER_VERIFICATION_NEEDED.voteSeconds * 1000;
export const GB_TIE_OWNER_VERIFICATION_NEEDED = Object.freeze({ onTie: 'tie_no_badge' });
export const GB_TEST_VIEWERS = Object.freeze(['test-viewer-1', 'test-viewer-2', 'test-viewer-3']);
const GB_DAILY_WINNERS_CAP = 10;
export function gbChampionExpiresAt(winAt) { return Number(winAt) + GB_CHAMPION_MS; }
function gbEndOfLocalDay(now = Date.now()) {
  const d = new Date(now);
  d.setHours(23, 59, 59, 999);
  return d.getTime();
}
function gbStartOfLocalDay(now = Date.now()) {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
const GB_DEMO_STREAMERS = [
  { id: 'streamer_maya', name: 'MayaBeats', bio: 'Test streamer · live now', live: true },
  { id: 'streamer_jay', name: 'JayOnAir', bio: 'Test streamer · live now', live: true },
];
export function isBattleStreamer(userId, st = state) {
  if (!userId) return false;
  if (GB_DEMO_STREAMERS.some((x) => x.id === userId && x.live)) return true;
  return !!(st.live && !st.live.endedAt && st.live.hostId === userId);
}
function finalizeBattleIfNeeded(battle, now = Date.now()) {
  if (!battle) return battle;
  if (battle.status === 'active') {
    if (now < (battle.endsAt || 0)) return battle;
    const voteStart = battle.endsAt || now;
    battle = { ...battle, status: 'voting', voteStartedAt: voteStart, voteEndsAt: voteStart + GB_VOTE_MS, votesA: 0, votesB: 0, voters: [] };
  }
  if (battle.status !== 'voting' || now < (battle.voteEndsAt || 0)) return battle;
  const a = Number(battle.votesA || 0);
  const b = Number(battle.votesB || 0);
  let result = 'tie';
  let winnerId = null;
  let winnerName = null;
  if (a > b) { result = 'win'; winnerId = battle.challenger?.id; winnerName = battle.challenger?.name; }
  else if (b > a) { result = 'win'; winnerId = battle.opponent?.id; winnerName = battle.opponent?.name; }
  const endedAt = battle.voteEndsAt || now;
  return {
    ...battle,
    status: 'ended',
    result,
    winnerId,
    winnerName,
    scoreA: a,
    scoreB: b,
    endedAt,
    championUntil: result === 'win' ? gbChampionExpiresAt(endedAt) : null,
  };
}
function commitEndedBattle(ended) {
  if (!ended || ended.status !== 'ended') return ended;
  const gb = gbBucket();
  const history = [ended, ...(gb.history || [])].slice(0, 50);
  let champions = gb.champions || [];
  if (ended.result === 'win' && ended.winnerId) {
    champions = [
      {
        userId: ended.winnerId,
        username: ended.winnerName,
        score: ended.winnerId === ended.challenger?.id ? ended.scoreA : ended.scoreB,
        endedAt: ended.endedAt,
        championUntil: ended.championUntil,
        battleId: ended.id,
        mode: ended.mode || 'demo',
      },
      ...champions,
    ].slice(0, 30);
  }
  saveGiftBattles({ ...gb, active: ended, history, champions });
  return ended;
}
export function battleEligibleVoters(battle, st = state) {
  return [...GB_TEST_VIEWERS];
}
export function battleVoteTurnout(battle) {
  const eligible = battleEligibleVoters(battle).length;
  const voted = (battle?.voters || []).length;
  return { voted, eligible };
}
export function castBattleVote({ viewerId, side } = {}) {
  let battle = getActiveGiftBattle();
  if (!battle || battle.status !== 'voting') return { error: 'not_voting' };
  if (!viewerId) return { error: 'no_viewer' };
  if ((battle.voters || []).includes(viewerId)) return { error: 'already_voted', battle };
  const voters = [...(battle.voters || []), viewerId];
  const patch = side === 'opponent'
    ? { votesB: Number(battle.votesB || 0) + 1, voters }
    : { votesA: Number(battle.votesA || 0) + 1, voters };
  battle = { ...battle, ...patch };
  saveGiftBattles({ ...gbBucket(), active: battle });
  return { battle };
}
export function listDemoBattleStreamers() {
  return GB_DEMO_STREAMERS.map((s) => ({ ...s }));
}
export function getGiftBattlePrefs() {
  return { invitationsEnabled: true, ...(gbBucket().prefs || {}) };
}
export function setGiftBattlePrefs(patch = {}) {
  const gb = gbBucket();
  const prefs = { ...(gb.prefs || {}), ...patch };
  return saveGiftBattles({ ...gb, prefs });
}
export function getActiveGiftBattle() {
  const gb = gbBucket();
  let active = gb.active;
  if (!active) return null;
  const finalized = finalizeBattleIfNeeded(active);
  if (finalized && finalized.status === 'ended' && active.status !== 'ended') {
    return commitEndedBattle(finalized);
  }
  if (finalized !== active) {
    saveGiftBattles({ ...gb, active: finalized });
  }
  return finalized;
}
export function startGiftBattle({ opponentId } = {}) {
  const user = state.user;
  if (!user) return { error: 'signin' };
  if (!getGiftBattlePrefs().invitationsEnabled) return { error: 'invites_disabled' };
  if (getActiveGiftBattle()?.status === 'active' || getActiveGiftBattle()?.status === 'voting' || getActiveGiftBattle()?.status === 'pending') {
    return { error: 'battle_in_progress' };
  }
  const streamers = listDemoBattleStreamers();
  const opp = streamers.find((s) => s.id === opponentId) || streamers[0];
  if (!opp) return { error: 'no_opponent' };
  const battle = {
    id: 'gb_' + Date.now(),
    status: 'pending',
    mode: 'streamer',
    challenger: { id: user.id, name: user.username || 'You' },
    opponent: { id: opp.id, name: opp.name },
    giftA: 0,
    giftB: 0,
    votesA: 0,
    votesB: 0,
    voters: [],
    createdAt: Date.now(),
    durationMs: GB_DURATION_MS,
  };
  saveGiftBattles({ ...gbBucket(), active: battle });
  return { battle };
}
export function acceptGiftBattle({ actorId } = {}) {
  const battle = getActiveGiftBattle();
  if (!battle || battle.status !== 'pending') return { error: 'no_pending' };
  if (!getGiftBattlePrefs().invitationsEnabled) return { error: 'invites_disabled' };
  const now = Date.now();
  const next = {
    ...battle,
    status: 'active',
    startedAt: now,
    endsAt: now + (battle.durationMs || GB_DURATION_MS),
  };
  saveGiftBattles({ ...gbBucket(), active: next });
  return { battle: next };
}
export function declineGiftBattle({ actorId } = {}) {
  const battle = getActiveGiftBattle();
  if (!battle || battle.status !== 'pending') return { error: 'no_pending' };
  const ended = { ...battle, status: 'ended', result: 'declined', endedAt: Date.now() };
  const gb = gbBucket();
  const history = [ended, ...(gb.history || [])].slice(0, 50);
  saveGiftBattles({ ...gb, active: null, history });
  return { battle: ended };
}
export function clearActiveGiftBattle() {
  const battle = getActiveGiftBattle();
  if (battle && (battle.status === 'active' || battle.status === 'voting')) return { error: 'battle_running' };
  saveGiftBattles({ ...gbBucket(), active: null });
  return { ok: true };
}
export function getLiveGbChallengePop() { return gbBucket().liveGbChallengePop || null; }
export function dismissLiveGbChallengePop() {
  saveGiftBattles({ ...gbBucket(), liveGbChallengePop: null });
}
export function challengeGifterFromPop() {
  return { error: 'use_startGiftBattle' };
}
export function recordBattleGift({ side = 'challenger', kind = 'gift', amount = 2, label = '' } = {}) {
  let battle = getActiveGiftBattle();
  if (!battle || battle.status !== 'active') return { error: 'no_active' };
  const pts = Number(amount) || 0;
  if (side === 'opponent') battle = { ...battle, giftB: Number(battle.giftB || 0) + pts };
  else battle = { ...battle, giftA: Number(battle.giftA || 0) + pts };
  saveGiftBattles({ ...gbBucket(), active: battle });
  return { battle };
}
export function tickGiftBattle() {
  const before = gbBucket().active;
  const after = getActiveGiftBattle();
  return after;
}
export function listBattleHistory(limit = 20) {
  return (gbBucket().history || []).slice(0, limit);
}
export function getChampion(now = Date.now()) {
  for (const c of gbBucket().champions || []) {
    if (c.championUntil && now <= c.championUntil) return c;
  }
  return null;
}
export function listTopBattleWinners(limit = 15) {
  const map = new Map();
  for (const h of gbBucket().history || []) {
    if (h.result !== 'win' || !h.winnerId) continue;
    const cur = map.get(h.winnerId) || { userId: h.winnerId, username: h.winnerName, wins: 0, points: 0 };
    cur.wins += 1;
    cur.points += Number(h.scoreA || 0) + Number(h.scoreB || 0);
    map.set(h.winnerId, cur);
  }
  return [...map.values()].sort((a, b) => b.wins - a.wins).slice(0, limit);
}
export function listDailyBattleWinners(limit = GB_DAILY_WINNERS_CAP, now = Date.now()) {
  const cap = Math.min(Math.max(1, Number(limit) || GB_DAILY_WINNERS_CAP), GB_DAILY_WINNERS_CAP);
  const start = gbStartOfLocalDay(now);
  const end = gbEndOfLocalDay(now);
  const seen = new Set();
  const out = [];
  for (const c of gbBucket().champions || []) {
    if (!c?.userId || seen.has(c.userId)) continue;
    const at = Number(c.endedAt || 0);
    if (at < start || at > end) continue;
    if (c.championUntil && now > c.championUntil) continue;
    seen.add(c.userId);
    out.push(c);
    if (out.length >= cap) break;
  }
  return out;
}
export function getGiftBattleDayWindow(now = Date.now()) {
  return { start: gbStartOfLocalDay(now), end: gbEndOfLocalDay(now), cap: GB_DAILY_WINNERS_CAP };
}
