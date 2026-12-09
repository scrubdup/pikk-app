// t401u/t402u — viewer-vs-viewer Gift Battle inside a Live stream or Group Room.
// Flow: a viewer sends a gift "for all viewers" → a "Challenge to Gift Battle" tab is offered to everyone else
// for 30s → the FIRST tap starts a 60s battle (gifter vs challenger) → more total gift points wins.
// Own local TEST MODE state only — does NOT touch the store.js gift-battle model (owned by the Battles bot).
// No charges, no server/payment events, no random numbers, no lasting title or badge.
import { getGiftSticker } from './gifts-stickers.js';

export const CHALLENGE_WINDOW_MS = 30000;
export const BATTLE_MS = 60000;
export const GB_GIFTS = Object.freeze([['rose', 1], ['turn-up', 5], ['diamond-drip', 10]]);
export const DEMO_PLACEHOLDER = 'Demo viewer (placeholder)';

export function openChallengeWindow({ gifter, giftPts = 1, now = Date.now() }) {
  return { status: 'open', gifter: String(gifter), giftPts, openedAt: now, expiresAt: now + CHALLENGE_WINDOW_MS, challenger: null };
}
export function isWindowOpen(w, now = Date.now()) { return !!w && w.status === 'open' && now < w.expiresAt; }
export function tryAccept(w, challenger, now = Date.now()) {
  if (!w) return { ok: false, reason: 'none' };
  if (w.status !== 'open') return { ok: false, reason: 'taken', window: w };
  if (now >= w.expiresAt) return { ok: false, reason: 'expired', window: { ...w, status: 'expired' } };
  if (String(challenger) === w.gifter) return { ok: false, reason: 'self', window: w };
  const window = { ...w, status: 'accepted', challenger: String(challenger) };
  return { ok: true, window, battle: startBattle(w.gifter, challenger, now, w.giftPts) };
}
export function startBattle(gifter, challenger, now = Date.now(), openingPts = 0) {
  return { a: { name: String(gifter), total: openingPts }, b: { name: String(challenger), total: 0 }, startedAt: now, endsAt: now + BATTLE_MS };
}
export function timeLeftMs(b, now = Date.now()) { return Math.max(0, b.endsAt - now); }
export function isBattleOver(b, now = Date.now()) { return !b || now >= b.endsAt; }
export function addGiftPoints(b, side, pts) {
  if (!b || !pts) return b;
  const key = side === 'b' ? 'b' : 'a';
  return { ...b, [key]: { ...b[key], total: (b[key].total || 0) + Number(pts) } };
}
export function battleResult(b) {
  if (!b) return null;
  const at = b.a?.total || 0, bt = b.b?.total || 0;
  if (at === bt) return { result: 'tie', winner: null, a: at, b: bt };
  return { result: 'win', winner: at > bt ? b.a?.name : b.b?.name, a: at, b: bt };
}

export function renderGiftBattleExplainer() {
  return `<div class="card gb-live-explainer">
    <h3>Gift Battle (during Live)</h3>
    <p class="muted">Viewer vs viewer · 60s · voluntary TEST gifts · first to accept challenge starts it · recognition only · no wallet transfer between fans.</p>
  </div>`;
}
