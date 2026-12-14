import { favorites } from '../circle-store.js';
import { postsApi } from '../api/posts-client.js';
import { request as homeAiRequest } from '../api/auth-client.js';
import { publisherSection, bindPublisherFeed } from '../home-publisher-feed.js';
import { roomShelf, bindRoomShelf } from './test-rooms.js';
import { VIDEOS, COMING_SOON, HOME_SECTIONS, YOUTUBE_MIXES, STREAMING_RELEASES } from '../data.js';
import { notifyVideoPlaying, notifyVideoIdle, bindPageYoutubeEmbeds, bindYoutubeInterrupt, destroyPageYtPlayer } from '../player.js';
import { listCatalog, getState, listHotLives, listRisingStreamers, getHotPosts, getMostPlayedSongToday, getAppDailyGoal, donateToGoal } from '../store.js';
import { esc, shellPage, ytEmbedSrc, toast } from '../ui.js';
import { resolveMediaSrc } from '../media-db.js';
import { PIKK_GAMES, arcadeArtSrc } from '../games/arcade-catalog.js';
import { renderStoriesAndPromotions } from '../featured-promos.js';
import { placementTag } from '../promote-data.js';
import { renderHomeShowcase, renderHomeShop } from '../home-showcase.js';
import { renderHomeEcosystem } from '../home-ecosystem.js';
import { renderHomeDaily } from '../home-daily.js';
import { bindHomeMatchUp } from '../home-matchup.js';
import { renderHomeMediaSlideshow, renderHomeCommunityHub, HOME_HUB_ORDER } from '../home-hub.js';
export { HOME_HUB_ORDER };

const SECTION_ICONS = {
  Explore: '🧭',
  'Shorts / Clips': '▶',

  Music: '🎵',
  Videos: '🎬',
  Posts: '📸',
  Live: '🔴',
  'PIKK Lounge': '💬',
  Vault: '🔐',
  Marketplace: '🛍️',
  Missions: '🎯',
};

const STAGE_TABS = [
  { id: 'toplive', label: 'Top live' },
  { id: 'videos', label: 'Videos' },
  { id: 'rising', label: 'Rising' },
  { id: 'hot', label: 'Hot lives' },
  { id: 'songs', label: 'Songs' },
];

const STAGE_CYCLE_MS = 8000;
const STAGE_PREF_KEY = 'dbs_home_stage_v2';
const STAGE_PREF_LEGACY_KEYS = ['dbs_home_stage'];

/** t208u: seeded viewer counts are example data — always tagged. */
export const EXAMPLE_TAG = '<span class="chip pikk-example-tag" title="Example data · not real viewers">Example</span>';
function fmtViewers(n) {
  const v = Number(n) || 0;
  if (v >= 1000) return `${(v / 1000).toFixed(v >= 10000 ? 0 : 1)}k`;
  return String(v);
}


function isHouseLive(l) {
  if (!l) return false;
  return !!(l.house || l.hostId === 'dbs' || l.hostName === 'DatBoiSkeet');
}

function isHousePost(h) {
  if (!h) return false;
  return !!(h.house || h.userId === 'dbs' || h.username === 'DatBoiSkeet');
}

/** Community-first lives: ~2–3 non-house + at most 1 house. */
function pickActivityLives(limit = 3) {
  const all = listHotLives();
  const community = all.filter((l) => !isHouseLive(l));
  const house = all.filter((l) => isHouseLive(l));
  const out = community.slice(0, Math.max(2, limit - 1));
  if (house[0]) out.push(house[0]);
  while (out.length < limit && community[out.filter((l) => !isHouseLive(l)).length]) {
    const next = community[out.filter((l) => !isHouseLive(l)).length];
    if (!next || out.includes(next)) break;
    out.push(next);
  }
  return out.slice(0, limit);
}

/** Community-first posts: ≥2–3 non-house before any house shoutout. */
function pickActivityPosts(limit = 4) {
  const all = getHotPosts(Math.max(8, limit + 4));
  const community = all.filter((p) => !isHousePost(p));
  const house = all.filter((p) => isHousePost(p));
  const out = [...community.slice(0, 3)];
  if (house[0]) out.push(house[0]);
  for (const p of community.slice(3)) {
    if (out.length >= limit) break;
    if (!out.includes(p)) out.push(p);
  }
  for (const p of house.slice(1)) {
    if (out.length >= limit) break;
    if (!out.includes(p)) out.push(p);
  }
  return out.slice(0, limit);
}

/** Highest-viewed live for Featured Stage · Top live (hot seeds + active session). */
function topLiveForBadge() {
  const session = getState().live;
  const candidates = listHotLives().map((l) => ({ ...l }));
  if (session && !session.endedAt) {
    const viewers = Math.max(0, Number(session.viewers) || 0);
    const gifts = Math.max(0, Number(session.giftsTotal) || 0);
    candidates.push({
      id: session.id || 'session',
      hostId: session.hostId,
      hostName: session.hostName || 'Creator',
      title: session.title || 'Live now',
      viewers,
      giftsTotal: gifts,
      score: viewers + gifts * 20,
      house: session.hostId === 'dbs' || session.hostName === 'DatBoiSkeet',
    });
  }
  candidates.sort(
    (a, b) =>
      (Number(b.viewers) || 0) - (Number(a.viewers) || 0) ||
      (Number(b.score) || 0) - (Number(a.score) || 0)
  );
  return candidates[0] || null;
}

const HOME_LIVE_TOPICS = ['Just Chatting','Gaming','IRL','Basketball','Football','Tennis','Podcasts & Talk Shows','Food & Cooking','Fitness','Business & Money Talk','Education','Documentaries','Reactions & Commentary','Music','Comedy & Roast Battles','City Connect'];
function renderTopLiveChoices() {
  const session = getState().live;
  return `${session && !session.endedAt ? liveCard(session) : '<p class="muted">No verified active broadcasts available. Explore a live topic or start a test stream.</p>'}
    <div class="pikk-home-live-topics">${HOME_LIVE_TOPICS.map(name => `<a class="btn ghost" href="#/live?tab=channels&category=${encodeURIComponent(name)}">${esc(name)}</a>`).join('')}</div>`;
}

function liveCard(l, { rising = false } = {}) {
  const tag = l.house ? 'House' : rising ? 'Rising' : 'Hot';
  const viewers = Number(l.viewers) || 0;
  const viewersLabel = fmtViewers(viewers);
  const extra =
    rising && l.playbacksToday != null
      ? ` · ~${esc(String(l.playbacksToday))} playbacks today`
      : '';
  return `
    <a class="home-live-card" href="#/live">
      <div class="live-hoodie" aria-hidden="false">
        <span class="live-hoodie-pill">LIVE</span>
        <span class="live-hoodie-viewers" title="${esc(viewersLabel)} watching · example">${esc(viewersLabel)}</span>${EXAMPLE_TAG}
      </div>
      <div class="home-live-top">
        <span class="home-live-dot" aria-hidden="true"></span>
        <strong>@${esc(l.hostName)}</strong>
        <span class="chip home-live-chip">${esc(tag)}</span>
      </div>
      <div class="home-live-title">${esc(l.title || 'Live now')}</div>
      <div class="home-live-stats muted">
        ${esc(viewersLabel)} watching (example) · ${esc(String(l.giftsTotal || 0))} gifts
        ${extra}
      </div>
      <div class="home-live-score muted">Score ${esc(String(l.score || 0))} · TEST MODE seed</div>
    </a>`;
}


function mediaChipLabel(h) {
  if (h.mediaType === 'video') return 'Video';
  if (h.image || h.mediaType === 'image') return 'Pic';
  return 'Post';
}

function activityMostPlayedRow(song) {
  if (!song) return '';
  const plays = Number(song.playsToday) || 0;
  const playsLabel = plays >= 1000 ? `${(plays / 1000).toFixed(plays >= 10000 ? 0 : 1)}k` : String(plays);
  const thumb = song.cover
    ? `<img class="la-thumb" src="${esc(song.cover)}" alt="" loading="lazy" />`
    : `<span class="la-thumb la-thumb-empty" aria-hidden="true">♪</span>`;
  const demo = song.demo ? ' · DEMO seed' : '';
  return `
    <li class="la-row la-song">
      <a class="la-main" href="#/music">
        ${thumb}
        <span class="la-body">
          <strong>${esc(song.title || 'Track')}</strong>
          <span class="la-preview">${esc(song.artist || 'DatBoiSkeet')} · ${esc(playsLabel)} plays today${esc(demo)}</span>
          <span class="la-stats muted">${esc(song.status || 'Music')} · ${esc(song.day || 'today')}</span>
        </span>
      </a>
      <span class="chip la-chip-played">Most played · today</span>
    </li>`;
}

function activityLiveRow(l) {
  const viewers = Number(l.viewers) || 0;
  const viewersLabel = fmtViewers(viewers);
  const tag = l.house ? 'House' : 'Hot';
  return `
    <li class="la-row la-live">
      <a class="la-main" href="#/live">
        <span class="la-hoodie" aria-label="Live · ${esc(viewersLabel)} watching (example data)">
          <span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span>
          <span class="live-hoodie-viewers">${esc(viewersLabel)}</span>${EXAMPLE_TAG}
        </span>
        <span class="la-body">
          <strong>@${esc(l.hostName)}</strong>
          <span class="la-preview">${esc(l.title || 'Live now')}</span>
          <span class="la-stats muted">${esc(viewersLabel)} watching (example) · ${esc(String(l.giftsTotal || 0))} gifts · score ${esc(String(l.score || 0))}</span>
        </span>
      </a>
      <span class="chip">${esc(tag)}</span>
    </li>`;
}

function activityPostRow(h) {
  const id = h.postId || h.id;
  const chip = mediaChipLabel(h);
  const thumb = h.image
    ? `<img class="la-thumb" src="${esc(h.image)}" alt="" loading="lazy" />`
    : `<span class="la-thumb la-thumb-empty" aria-hidden="true">${esc(((h.username || '?')[0] || '?').toUpperCase())}</span>`;
  const house = h.house ? ' · house' : '';
  return `
    <li class="la-row la-post">
      <a class="la-main" href="#/posts?focus=${esc(id)}">
        ${thumb}
        <span class="la-body">
          <strong>@${esc(h.username || 'creator')}</strong>
          <span class="la-preview">${esc((h.preview || h.text || 'Hot post').slice(0, 72))}</span>
          <span class="la-stats muted">♥ ${esc(String(h.likes || 0))} · 💬 ${esc(String(h.comments || 0))} · ↗ ${esc(String(h.shares || 0))} · score ${esc(String(h.score || 0))}${esc(house)}</span>
        </span>
      </a>
      <span class="chip">${esc(chip)}</span>
    </li>`;
}

function activityPicRow(c) {
  const src = c.coverRef && !String(c.coverRef).startsWith('idb:') ? c.coverRef : '';
  const thumb = src
    ? `<img class="la-thumb" src="${esc(src)}" alt="" loading="lazy" />`
    : `<span class="la-thumb la-thumb-empty" aria-hidden="true">📷</span>`;
  return `
    <li class="la-row la-pic">
      <a class="la-main" href="#/posts">
        ${thumb}
        <span class="la-body">
          <strong>${esc(c.title || 'Picture')}</strong>
          <span class="la-preview">${esc(c.artist || 'DatBoiSkeet')} · from Admin catalog</span>
          <span class="la-stats muted">High-engagement pic · TEST MODE</span>
        </span>
      </a>
      <span class="chip">Pic</span>
    </li>`;
}

function clearLegacyStagePrefs() {
  for (const key of STAGE_PREF_LEGACY_KEYS) {
    try { sessionStorage.removeItem(key); } catch (_) {}
    try { localStorage.removeItem(key); } catch (_) {}
  }
  /* Also clear accidental localStorage write of the new key from older experiments */
  try { localStorage.removeItem(STAGE_PREF_KEY); } catch (_) {}
}

function readStagePref() {
  clearLegacyStagePrefs();
  try {
    const v = sessionStorage.getItem(STAGE_PREF_KEY);
    if (STAGE_TABS.some((t) => t.id === v)) return v;
  } catch (_) {}
  return 'toplive';
}

function writeStagePref(id) {
  try {
    sessionStorage.setItem(STAGE_PREF_KEY, id);
  } catch (_) {}
}

/** §17 featured video + §20 dashboard + §34 covers + §39 stage rotation on Home */

/* t255u Home daily app goal (Design UI; store API owned by LS) */
function fmtGoalCoins(n) { return Math.round(Number(n || 0)*50).toLocaleString()+' coins'; }
function goalTimeLeft(endsAt) {
  const ms = Math.max(0, endsAt - Date.now());
  const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000);
  return ms <= 0 ? 'Ended' : `${h}h ${m}m left`;
}
export function slimGoalBar(g) {
  const configured = Number(g?.targetAmount) > 0;
  const pct = configured ? Math.min(100, Math.round((g.raised / g.targetAmount) * 100)) : 0;
  return `<a class="home-goal-slim" id="home-app-goal" href="#/donate" aria-label="PIKK Community Donations${configured ? ' · '+pct+'% funded' : ''}. Open Donate">
    <span class="home-goal-slim-label"><strong>PIKK Community Donations</strong><small>${configured ? `${esc(g.name)} · ${fmtGoalCoins(g.raised)} of ${fmtGoalCoins(g.targetAmount)} · TEST MODE` : 'Support PIKK · demo coins'}</small></span>
    ${configured ? `<span class="home-goal-slim-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></span>` : ''}
    <span class="btn primary home-goal-slim-btn">Donate</span>
  </a>`;
}

export function appGoalInner(g) {
  if (!g) return '<p class="muted" style="margin:0">No daily app goal right now.</p>';
  const configured = Number(g.targetAmount) > 0;
  const pct = configured ? Math.min(100, Math.round((g.raised / g.targetAmount) * 100)) : 0;
  return `
    ${configured ? `<div class="home-goal-head"><strong class="home-goal-name">${esc(g.name)}</strong>
      <span class="chip home-goal-time" id="homeGoalTimeLeft">${goalTimeLeft(g.endsAt)}</span></div>
    <div class="home-goal-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
      <div class="home-goal-fill" style="width:${pct}%"></div></div>
    <p class="muted home-goal-amounts" style="margin:6px 0 10px">${fmtGoalCoins(g.raised)} raised of ${fmtGoalCoins(g.targetAmount)} · ${pct}%</p>` : `<p class="muted">Support PIKK with any amount of demo coins. No community target is set.</p>`}
    <div class="row wrap" style="gap:8px">
      ${[50, 100, 250].map((c) => `<button type="button" class="btn ghost home-goal-donate" data-goal-id="${esc(g.id)}" data-coins="${c}">Donate ${c} coins · USD ${(c/50).toFixed(2)} demo</button>`).join('')}
      <form class="home-goal-custom-form" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:end">
        <label style="flex:1;min-width:125px">Custom coins
          <input class="home-goal-custom-coins" type="number" inputmode="numeric" min="1" max="1000000" step="1" required placeholder="Enter coins" style="width:100%" />
        </label>
        <output class="home-goal-usd" aria-live="polite">USD estimate: $0.00</output>
        <button type="submit" class="btn primary">Donate custom</button>
      </form>
    </div>`;
}

export function renderHome() {
  const previews = HOME_SECTIONS.map(
    (s) => `
    <a class="preview-card" href="#${s.route}${s.hash ? '#' + s.hash : ''}">
      <span class="pc-icon" aria-hidden="true">${SECTION_ICONS[s.title] || '◆'}</span>
      <strong>${esc(s.title)}</strong>
      <span class="muted">${esc(s.blurb)}</span>
    </a>`
  ).join('');

  const covers = COMING_SOON.map(
    (c) => `
    <a class="cover-card" href="#/music">
      <div class="cover-frame">
        <span class="badge-cs">${esc(c.status)}</span>
        <img src="${esc(c.cover)}" alt="${esc(c.title)}" loading="lazy" />
      </div>
      <div class="t">${esc(c.title)}</div>
      <div class="sub">${esc(c.artist)}</div>
    </a>`
  ).join('');

  const musicVideos = VIDEOS.filter((v) => (v.category || 'Music Videos') === 'Music Videos');
  const homeMVs = musicVideos.filter((v) => v.featured);
  const orderedVideos = [...homeMVs, ...musicVideos.filter(v => !homeMVs.includes(v))];
  const carouselMVs = orderedVideos.slice(0, 10);
  const featured = carouselMVs[0] || musicVideos[0] || VIDEOS[0];
  const mix = YOUTUBE_MIXES[0];
  const vids = carouselMVs
    .map(
      (v) => `
    <div class="vid">
      <a class="thumb" href="${esc(v.youtube)}" target="_blank" rel="noopener" aria-label="Play ${esc(v.title)}"><span>▶</span></a>
      <div>
        <strong>${esc(v.title)}</strong>
        <div class="muted" style="font-size:12px;margin-top:4px">
          <a href="${esc(v.youtube)}" target="_blank" rel="noopener">Watch on YouTube</a>
          · <a href="#/videos">Embed on Videos</a>
        </div>
      </div>
    </div>`
    )
    .join('');
  const mvCarousel = carouselMVs
    .map(
      (v, i) => `
    <button type="button" class="mv-pick${i === 0 ? ' on' : ''}" data-embed="${esc(v.embed)}" data-title="${esc(v.title)}" data-yt="${esc(v.youtube)}">
      <span class="mv-pick-play" aria-hidden="true">▶</span>
      <span class="mv-pick-t">${esc(v.title)}</span>
    </button>`
    )
    .join('');
  const mixHome = mix
    ? `<div class="card home-mix" id="home-dbs-mix">
        <h3>DatBoiSkeet Mix</h3>
        <p class="muted" style="margin:0 0 10px">Stream from the original YouTube Mix playlist — not rehosted.</p>
        <div class="hero-video" style="margin:0 0 10px">
          <iframe src="${esc(ytEmbedSrc(mix.embed))}" title="${esc(mix.title)}" allowfullscreen loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
        </div>
        <div class="row wrap" style="gap:8px">
          <a class="btn" href="${esc(mix.youtube)}" target="_blank" rel="noopener">Play on YouTube</a>
          <a class="btn ghost" href="#/music#youtube-mixes">Music · Mixes</a>
          <a class="btn ghost" href="#/videos">All videos</a>
        </div>
      </div>`
    : '';

  const adminPics = listCatalog({ publishedOnly: true, types: ['picture'] });
  const adminPicHtml = adminPics
    .map(
      (c) => `
    <div class="cover-card catalog-admin-home" data-id="${esc(c.id)}">
      <div class="cover-frame">
        <span class="badge-cs">From Admin</span>
        <img data-idb-src="${esc(c.coverRef && c.coverRef.startsWith('idb:') ? c.coverRef : '')}" src="${esc(c.coverRef && !c.coverRef.startsWith('idb:') ? c.coverRef : '')}" alt="${esc(c.title)}" loading="lazy" />
      </div>
      <div class="t">${esc(c.title)}</div>
      <div class="sub">${esc(c.artist)}</div>
    </div>`
    )
    .join('');

  const adminHomeVids = listCatalog({ publishedOnly: true, types: ['video'] }).slice(0, 3);
  const adminHomeVidHtml = adminHomeVids
    .map(
      (c) => `
    <div class="vid catalog-admin-home" data-id="${esc(c.id)}">
      <a class="thumb" href="${esc(c.youtube || '#/videos')}" ${c.youtube ? 'target="_blank" rel="noopener"' : ''}><span>▶</span></a>
      <div>
        <strong>${esc(c.title)}</strong>
        <div class="muted" style="font-size:12px;margin-top:4px">${esc(c.artist)} · Admin</div>
      </div>
    </div>`
    )
    .join('');

  const liveNow = getState().live;
  const liveSessionRow =
    liveNow && !liveNow.endedAt
      ? `<li class="la-row la-session"><a class="la-main" href="#/live"><span class="la-hoodie" aria-label="Live now"><span class="live-hoodie-pill"><span class="dot" aria-hidden="true"></span> LIVE</span><span class="live-hoodie-viewers">Demo · no real viewers</span></span><span class="la-body"><strong>@${esc(liveNow.hostName)}</strong><span class="la-preview">${esc(liveNow.title || 'Live now')}</span><span class="la-stats muted">${esc(String(liveNow.viewers || 0))} watching · your session</span></span></a><span class="chip">Live</span></li>`
      : '';

  /* Live activity · community-first high-engagement mix + most played song */
  const mostPlayed = getMostPlayedSongToday();
  const mostPlayedRow = activityMostPlayedRow(mostPlayed);
  const activityLives = pickActivityLives(3);
  const activityPosts = pickActivityPosts(4);
  const activityPics = listCatalog({ publishedOnly: true, types: ['picture'] }).slice(0, 2);
  const activityLiveRows = activityLives.map(activityLiveRow).join('');
  const activityPostRows = activityPosts.map(activityPostRow).join('');
  const activityPicRows = activityPics.map(activityPicRow).join('');
  const houseKickers = `
        <li class="la-row la-kicker"><span class="la-main la-kicker-main"><span class="la-body"><strong>Ladies Only</strong><span class="la-preview">Art live on Music · playback when it drops</span></span></span><span class="chip">Music</span></li>
        <li class="la-row la-kicker"><a class="la-main" href="#/restream"><span class="la-body"><strong>PIKK Restream</strong><span class="la-preview">Stream to YouTube, TikTok, Twitch &amp; more — free inside PIKK</span></span></a><span class="chip">Restream</span></li>`;
  const activityEmpty =
    !mostPlayedRow && !activityLiveRows && !activityPostRows && !activityPicRows && !liveSessionRow
      ? `<li class="la-row"><span class="la-main la-kicker-main"><span class="la-body"><span class="la-preview muted">No hot activity yet — engage on Posts / go Live to spike the feed.</span></span></span><span class="chip">TEST</span></li>`
      : '';
  /* Order: most played → live session → community lives → community posts → pics → kickers */
  const liveActivityList = `${mostPlayedRow}${liveSessionRow}${activityLiveRows}${activityPostRows}${activityPicRows}${houseKickers}${activityEmpty}`;

  /* §39 stage panels */
  const activeTab = readStagePref();
  const stageTabs = STAGE_TABS.map(
    (t) => `
    <button type="button" class="home-stage-tab${t.id === activeTab ? ' on' : ''}" role="tab"
      aria-selected="${t.id === activeTab ? 'true' : 'false'}" data-stage="${t.id}" id="stage-tab-${t.id}">
      ${esc(t.label)}
    </button>`
  ).join('');

  const hotLives = listHotLives().slice(0, 5);
  const rising = listRisingStreamers().slice(0, 5);

  const hotCards = hotLives.map((l) => liveCard(l)).join('') || `<p class="muted">No hot lives yet — seed from Live / Hot Feed.</p>`;
  const risingCards = rising.map((l) => liveCard(l, { rising: true })).join('') || `<p class="muted">No rising streamers yet.</p>`;

  const songCards = COMING_SOON.map(
    (c) => `
    <a class="home-song-card" href="#/music">
      <img src="${esc(c.cover)}" alt="" loading="lazy" />
      <div>
        <strong>${esc(c.title)}</strong>
        <div class="muted" style="font-size:12px">${esc(c.artist)} · ${esc(c.status)}</div>
        <span class="chip" style="margin-top:6px">Enhancement · Coming Soon</span>
      </div>
    </a>`
  ).join('');

  const topLiveInner = renderTopLiveChoices();

  const toplivePanel = `
    <div class="home-stage-panel${activeTab === 'toplive' ? ' on' : ''}" data-panel="toplive" role="tabpanel" id="homeTopLivePanel" ${activeTab === 'toplive' ? '' : 'hidden'}>
      <p class="muted home-stage-lead">Live broadcasts and topics · real broadcasts require a connected streaming provider.</p>
      <div class="home-live-grid" id="homeTopLiveGrid">${topLiveInner}</div>
      <a class="btn ghost block" href="#/live" style="margin-top:10px">Open Live</a>
    </div>`;

  const videosPanel = `
    <div class="home-stage-panel${activeTab === 'videos' ? ' on' : ''}" data-panel="videos" role="tabpanel" ${activeTab === 'videos' ? '' : 'hidden'}>
      <div class="hero-video" id="homeFeaturedVideo">
        <iframe
          id="homeFeaturedIframe"
          src="${esc(ytEmbedSrc(featured.embed))}"
          title="${esc(featured.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          loading="lazy"></iframe>
      </div>
      <div class="hero-caption">
        <strong id="homeFeaturedTitle">${esc(featured.title)}</strong>
        <a href="#/videos">All videos →</a>
      </div>
      <div class="mv-carousel" role="tablist" aria-label="Official music videos">${mvCarousel}</div>
    </div>`;

  const risingPanel = `
    <div class="home-stage-panel${activeTab === 'rising' ? ' on' : ''}" data-panel="rising" role="tabpanel" ${activeTab === 'rising' ? '' : 'hidden'}>
      <p class="muted home-stage-lead">Rising streamers · mid-tier creators from §38 Hot Feed signals (non-house). TEST MODE seeds.</p>
      <div class="home-live-grid">${risingCards}</div>
      <a class="btn ghost block" href="#/live" style="margin-top:10px">Open Live</a>
    </div>`;

  const hotPanel = `
    <div class="home-stage-panel${activeTab === 'hot' ? ' on' : ''}" data-panel="hot" role="tabpanel" ${activeTab === 'hot' ? '' : 'hidden'}>
      <p class="muted home-stage-lead">Hot lives · ranked by viewers + gifts score (house OK). Strong playbacks / spikes from earlier today count.</p>
      <div class="home-live-grid">${hotCards}</div>
      <a class="btn ghost block" href="#/live" style="margin-top:10px">Open Live</a>
    </div>`;

  const songsPanel = `
    <div class="home-stage-panel${activeTab === 'songs' ? ' on' : ''}" data-panel="songs" role="tabpanel" ${activeTab === 'songs' ? '' : 'hidden'}>
      <p class="muted home-stage-lead">Enhancements &amp; songs · Coming Soon covers + featured tracks. Upload &amp; sell on Music when Commerce lands.</p>
      <div class="home-song-grid">${songCards}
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
    </div>`;

  const stageBlock = `
    <div class="home-stage card" id="homeFeaturedStage" data-active="${esc(activeTab)}">
      <div class="home-stage-head">
        <div>
          <p class="kicker" style="margin:0">Featured stage</p>
          <h2 class="home-stage-title">Top live · Videos · Rising · Hot · Songs</h2>
        </div>
        <a class="btn ghost" href="#/live?tab=categories">View more Live →</a><span class="chip chip-audit">TEST MODE · auto-cycle</span>
      </div>
      <div class="home-stage-tabs" role="tablist" aria-label="Featured stage">${stageTabs}</div>
      <div class="home-stage-panels">
        ${toplivePanel}
        ${videosPanel}
        ${risingPanel}
        ${hotPanel}
        ${songsPanel}
      </div>
    </div>`;


  const bwPreview = `
    <div class="card bw-preview" id="home-blockwars-preview">
      <div class="bw-preview-head">
        <div>
          <p class="kicker" style="margin:0">Games · Coming soon</p>
          <h3 class="bw-preview-title">Block Wars</h3>
        </div>
        <span class="chip bw-preview-chip">Preview · not live</span>
      </div>
      <p class="muted bw-preview-lead">NY · LA · Chicago fighters — teaser only. Gameplay ships later.</p>
      <div class="bw-preview-frame">
        <video
          id="bwPreviewVideo"
          class="bw-preview-video"
          poster="/blockwars-preview/frames/01.jpg"
          src="/blockwars-preview/blockwars-fighters-preview.mp4"
          playsinline
          webkit-playsinline
          preload="metadata"
          controls
          controlslist="nodownload noplaybackrate"
          aria-label="Block Wars fighter preview"></video>
        <button type="button" class="bw-preview-play" id="bwPreviewPlay" aria-label="Play Block Wars preview">
          <span class="bw-preview-play-icon" aria-hidden="true">▶</span>
          <span class="bw-preview-play-label">Watch preview</span>
        </button>
      </div>
      <div class="bw-preview-foot muted">~12s fighter slideshow · Coming soon on PIKK</div>
    </div>`;

  const sellPromo = `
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
    </div>`;

  // t351u: slim goal bar directly under the player on Home; full view lives at #/donate.
  const appGoalCard = slimGoalBar(getAppDailyGoal());

  // Editorial content uses only existing verified artist videos and cover artwork.
  // No invented creators, view counts, live audiences or substitute model photos.
  const mediaFeatureItems = orderedVideos.slice(0, 12).map((v, index) => {
    const youtubeId = new URL(v.youtube).searchParams.get('v') || '';
    const image = youtubeId ? `https://i.ytimg.com/vi/${encodeURIComponent(youtubeId)}/hqdefault.jpg` : '';
    return `<a class="pikk-home-media-card ${index < 2 ? 'is-featured' : ''}" href="${esc(v.youtube)}" target="_blank" rel="noopener noreferrer"
       aria-label="Watch ${esc(v.title)} on YouTube">
       ${image ? `<img src="${esc(image)}" alt="" loading="${index < 2 ? 'eager' : 'lazy'}" decoding="async" referrerpolicy="no-referrer"/>` : '<span class="pikk-home-media-fallback" aria-hidden="true">♫</span>'}
       <span class="pikk-home-media-shadow"></span>
       <span class="pikk-home-media-badge">▶ OFFICIAL VIDEO</span>
       <span class="pikk-home-media-title">${esc(v.title)}</span>
     </a>`;
  }).join('');
  // Mockup story rail — only existing real artwork (official release covers, then Coming Soon covers).
  const storyArt = [...STREAMING_RELEASES.map((r) => r.cover), ...COMING_SOON.slice(0, 4).map((c) => c.cover)].filter(Boolean);
  const STORY_RAIL = [
    { label: 'For You', href: '#/explore' },
    { label: 'Following', href: '#/posts' },
    { label: 'Music', href: '#/music' },
    { label: 'Nearby', href: '#/connect' },
    { label: 'Live', href: '#/live' },
  ];
  // The rail can grow with verified releases; activity status must never come from seeded demo viewers.
  const live = getState().live;
  const activeOwnDemo = !!(getState().user && live && !live.endedAt && live.hostId === getState().user.id);
  const liveRailTag = activeOwnDemo ? 'LIVE · TEST' : 'Live rooms';
  const officialStoryPicks = carouselMVs.slice(0, 6).map(v => {
    const id = new URL(v.youtube).searchParams.get('v');
    return {label:v.title, href:v.youtube, cover:id ? `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg` : '', external:true};
  });
  const extendedRail = [...STORY_RAIL, ...officialStoryPicks];
  const realCoverCircles = extendedRail.map((c, i) => `
    <a class="pikk-home-circle" href="${esc(c.href)}" ${c.external ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="Open ${esc(c.label)}">
      <span class="pikk-home-circle-ring"><span class="pikk-home-circle-avatar" aria-hidden="true">${esc(c.label.charAt(0))}</span>${c.cover || storyArt[i] ? `<img src="${esc(c.cover || storyArt[i])}" alt="" loading="lazy" decoding="async"/>` : ''}</span>
      ${c.label === 'Live' ? `<small class="pikk-rail-tag${activeOwnDemo ? ' is-live-test' : ''}">${esc(liveRailTag)}</small>` : `<small class="pikk-rail-tag">${esc(placementTag(c))}</small>`}
      <span>${esc(c.label)}</span>
    </a>`).join('');
  const visualFeed = `
    <section class="pikk-home-visual" id="pikkHomeVisual" aria-labelledby="pikkHomeVisualTitle">
      <div class="pikk-home-visual-top">
        <div><p class="kicker">PIKK DISCOVER · ONE APP</p><h2 id="pikkHomeVisualTitle">Your music. <span>Your world.</span></h2><p class="pikk-premium-home-lead">Discover music, meet people and find what’s happening.</p></div>
        <div class="row wrap"><a class="btn primary" href="#/live?go=1">Go Live</a><a href="#/explore" class="pikk-home-visual-more">Explore ↗</a></div>
      </div>
      <nav class="pikk-premium-shortcuts" aria-label="Popular destinations"><a href="#/interests"><span aria-hidden="true">✦</span><strong>My interests</strong><small>Make PIKK yours</small></a><a href="#/posts?tab=artists"><span aria-hidden="true">♫</span><strong>Artists</strong><small>Discover new voices</small></a><a href="#/live"><span aria-hidden="true">◉</span><strong>Find live room</strong><small>Browse live categories</small></a><a href="#/explore"><span aria-hidden="true">⌕</span><strong>Explore</strong><small>Discover all of PIKK</small></a></nav>
      <div class="pikk-story-divider"><strong>Stories &amp; picks</strong><div class="pikk-story-scroll-actions"><a href="#/story">View stories ›</a><button type="button" data-story-prev aria-label="Scroll stories left" aria-controls="pikkHomeStoryRail">‹</button><button type="button" data-story-next aria-label="Scroll stories right" aria-controls="pikkHomeStoryRail">›</button></div></div>
      <nav id="pikkHomeStoryRail" class="pikk-home-circle-strip" tabindex="0" aria-label="Browse PIKK stories and house picks; swipe or use the scroll arrows">
        <a class="pikk-home-circle pikk-home-circle-me" href="#/posts?compose=1" aria-label="Create a post on PIKK">
          <span class="pikk-home-circle-ring"><span class="pikk-home-circle-avatar" aria-hidden="true"><svg viewBox="0 0 24 24" width="40" height="40"><circle cx="12" cy="8.5" r="4" fill="currentColor"/><path d="M4 21c1.4-4.2 4.6-6.3 8-6.3s6.6 2.1 8 6.3" fill="currentColor"/></svg></span>${getState().user?.avatar ? `<img src="${esc(getState().user.avatar)}" alt="" loading="lazy" decoding="async"/>` : ''}<span class="pikk-home-circle-plus" aria-hidden="true">+</span></span><span>Create</span>
        </a>
        <a class="pikk-home-circle pikk-home-story-add" href="#/story" aria-label="Add a story"><span class="pikk-home-circle-ring"><span class="pikk-home-circle-avatar" aria-hidden="true">＋</span></span><span>Add Story</span></a>
        ${realCoverCircles}
      </nav>
    </section>
    <section class="card" aria-label="PIKK AI Super Assistant" style="border:1px solid #42649b;background:#121827;padding:clamp(18px,4vw,28px);margin-block:12px;border-radius:18px">
      <h2 style="color:#69aaff;font-size:clamp(22px,5vw,30px);margin:0 0 6px">✦ PIKK AI Super Assistant</h2>
      <form id="homeAiComposer">
        <textarea name="prompt" aria-label="Ask PIKK Anything" placeholder="Ask PIKK Anything…" rows="5" maxlength="2000" required style="width:100%;box-sizing:border-box;min-height:148px;resize:vertical;background:#1b2432;border:0;border-radius:16px;padding:14px;font-size:16px"></textarea>
        <div class="row wrap"><label class="btn ghost" style="position:relative;overflow:hidden;min-height:44px">📎 Attach<input aria-label="Attach text file" type="file" name="attachment" accept=".txt,.md,.csv,.json,.log" style="position:absolute;inset:0;opacity:0;width:100%;cursor:pointer"></label><button class="btn primary" type="submit">Send ↑</button><a class="btn ghost" href="#/ai-hub">Full assistant</a></div>
        <p class="muted" style="margin:4px 0;font-size:12px">Ask · Create · Discover · Analyze</p><p role="status" data-home-ai-status style="margin:0"></p><div data-home-ai-answer style="white-space:pre-wrap;overflow-wrap:anywhere"></div>
      </form>
    </section>
    <section class="card" id="homeMorningBriefing" style="background:#101521;padding:18px;border-radius:22px"><div style="display:flex;align-items:center;gap:12px"><span aria-hidden="true" style="font-size:32px;color:#69aaff">☀</span><h2 style="font-size:clamp(24px,5vw,32px)">What You Missed</h2></div><p>Catch up on people you follow and topics you enjoy.</p><div data-personal-catchup aria-live="polite"><p>Sign in to see your personal updates.</p></div><div class="card" style="background:#182335;border-radius:16px;padding:16px"><h3>Latest headlines</h3><button type="button" class="btn ghost" data-briefing-load hidden>Retry news updates</button><button type="button" class="btn ghost" data-briefing-listen hidden>Listen to news</button><p data-briefing-status role="status">Checking for news updates…</p><div data-briefing-answer style="white-space:pre-wrap;overflow-wrap:anywhere"></div></div><details open><summary style="font-size:19px;font-weight:700;padding:16px 0">World updates</summary><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/talk?topic=news"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#69aaff;width:28px;text-align:center">◎</span><span>World & Breaking News</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/money-watch"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#69aaff;width:28px;text-align:center">▥</span><span>Politics & Economy</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/money-watch"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#69aaff;width:28px;text-align:center">↗</span><span>Stocks & Market News</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/money-watch"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#69aaff;width:28px;text-align:center">₿</span><span>Crypto & Overnight Trading</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/talk"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#69aaff;width:28px;text-align:center">▣</span><span>Entertainment News</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/topics?topic=sports"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#69aaff;width:28px;text-align:center">♜</span><span>Sports & Results</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/explore"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#69aaff;width:28px;text-align:center">⌖</span><span>Local News & Weather</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/talk?topic=news-technology"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#69aaff;width:28px;text-align:center">▤</span><span>Technology & AI</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/topics?topic=opportunities"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#69aaff;width:28px;text-align:center">▣</span><span>Jobs & Business Opportunities</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/topics?topic=history"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#69aaff;width:28px;text-align:center">▥</span><span>History & Education</span></span><span aria-hidden="true">›</span></a></details><details open><summary style="font-size:19px;font-weight:700;padding:16px 0">Your PIKK updates</summary><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/posts"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#ff3137;width:28px;text-align:center">▧</span><span>Posts you missed</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/live"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#ff3137;width:28px;text-align:center">▣</span><span>Live highlights and replays</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/music"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#ff3137;width:28px;text-align:center">♫</span><span>New music releases</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/messages"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#ff3137;width:28px;text-align:center">▢</span><span>Messages and mentions</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/talk"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#ff3137;width:28px;text-align:center">♨</span><span>Trending conversations</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/topics?topic=opportunities"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#ff3137;width:28px;text-align:center">▣</span><span>New opportunities</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/notifications"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#ff3137;width:28px;text-align:center">◉</span><span>Notifications</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/favorites"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#ff3137;width:28px;text-align:center">★</span><span>Favorite people & saved content</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/story"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#ff3137;width:28px;text-align:center">▧</span><span>Stories</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/community"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#ff3137;width:28px;text-align:center">♧</span><span>Community discussions</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/missions"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#ff3137;width:28px;text-align:center">⚑</span><span>Daily challenges</span></span><span aria-hidden="true">›</span></a><a class="catchup-row" style="display:flex;justify-content:space-between;min-height:64px;margin:0;border:0;border-bottom:1px solid #293343;border-radius:0;text-align:left;white-space:normal" href="#/marketplace"><span style="display:flex;align-items:center;gap:14px"><span aria-hidden="true" style="font-size:24px;color:#ff3137;width:28px;text-align:center">◇</span><span>Marketplace discoveries</span></span><span aria-hidden="true">›</span></a></details></section>
    <section class="card"><h2>What's Hot 🔥</h2><div class="grid-2">
      <a class="btn ghost" style="min-height:96px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:10px;background:#401c1c;border-radius:16px;padding:14px;white-space:normal;text-align:left" href="#/viral-live"><span aria-hidden="true" style="font-size:24px">🔥</span><strong>Viral Now</strong></a><a class="btn ghost" style="min-height:96px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:10px;background:#182f54;border-radius:16px;padding:14px;white-space:normal;text-align:left" href="#/talk?topic=news"><span aria-hidden="true" style="font-size:24px">▤</span><strong>Breaking News</strong></a><a class="btn ghost" style="min-height:96px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:10px;background:#202e43;border-radius:16px;padding:14px;white-space:normal;text-align:left" href="#/music"><span aria-hidden="true" style="font-size:24px">♫</span><strong>New Music</strong></a><a class="btn ghost" style="min-height:96px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:10px;background:#303342;border-radius:16px;padding:14px;white-space:normal;text-align:left" href="#/talk"><span aria-hidden="true" style="font-size:24px">▢</span><strong>Trending Talks</strong></a><a class="btn ghost" style="min-height:96px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:10px;background:#401c1c;border-radius:16px;padding:14px;white-space:normal;text-align:left" href="#/live"><span aria-hidden="true" style="font-size:24px">●</span><strong>Live Now</strong></a><a class="btn ghost" style="min-height:96px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:10px;background:#182f54;border-radius:16px;padding:14px;white-space:normal;text-align:left" href="#/shorts"><span aria-hidden="true" style="font-size:24px">▶</span><strong>Trending Shorts</strong></a><a class="btn ghost" style="min-height:96px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:10px;background:#202e43;border-radius:16px;padding:14px;white-space:normal;text-align:left" href="#/topics?topic=sports"><span aria-hidden="true" style="font-size:24px">⚑</span><strong>Sports Talk</strong></a><a class="btn ghost" style="min-height:96px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:10px;background:#303342;border-radius:16px;padding:14px;white-space:normal;text-align:left" href="#/money-watch"><span aria-hidden="true" style="font-size:24px">↗</span><strong>Money Watch</strong></a><a class="btn ghost" style="min-height:96px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:10px;background:#202e43;border-radius:16px;padding:14px;white-space:normal;text-align:left" href="#/openmic"><span aria-hidden="true" style="font-size:24px">♫</span><strong>Talent Spotlight</strong></a><a class="btn ghost" style="min-height:96px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:10px;background:#401c1c;border-radius:16px;padding:14px;white-space:normal;text-align:left" href="#/roast-arena"><span aria-hidden="true" style="font-size:24px">⚔</span><strong>Roast Battles</strong></a><a class="btn ghost" style="min-height:96px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:10px;background:#182f54;border-radius:16px;padding:14px;white-space:normal;text-align:left" href="#/marketplace"><span aria-hidden="true" style="font-size:24px">◇</span><strong>Marketplace</strong></a><a class="btn ghost" style="min-height:96px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:10px;background:#303342;border-radius:16px;padding:14px;white-space:normal;text-align:left" href="#/communities"><span aria-hidden="true" style="font-size:24px">♧</span><strong>Trending Communities</strong></a>
    </div></section>
    <section class="card" id="homeTodayEngagement" aria-label="PIKK Today"><p class="kicker">PIKK TODAY</p><h2>What's your PIKK today?</h2><p>Pick a daily activity. Live availability and rewards depend on the destination.</p><div class="grid-2"><a class="btn ghost" href="#/music" style="white-space:normal;display:block"><strong>Song of the Day</strong><small style="display:block">Listen and discuss your favorite bar</small></a><a class="btn ghost" href="#/live" style="white-space:normal;display:block"><strong>Live Now</strong><small style="display:block">Discover active rooms</small></a><a class="btn ghost" href="#/clippers" style="white-space:normal;display:block"><strong>Clip Challenge</strong><small style="display:block">Explore creator clip challenges</small></a><a class="btn ghost" href="#/dating" style="white-space:normal;display:block"><strong>Dating Prompt</strong><small style="display:block">What song describes you?</small></a><a class="btn ghost" href="#/blockwars" style="white-space:normal;display:block"><strong>City Battle</strong><small style="display:block">Explore city competition</small></a><a class="btn ghost" href="#/merch" style="white-space:normal;display:block"><strong>Daily Drop</strong><small style="display:block">Discover Foreign X-Change</small></a><a class="btn ghost" href="#/topics?topic=talk" style="white-space:normal;display:block"><strong>Faith & Family</strong><small style="display:block">Share a positive thought</small></a><a class="btn ghost" href="#/communities" style="white-space:normal;display:block"><strong>Your City</strong><small style="display:block">Find local conversations</small></a><a class="btn ghost" href="#/missions" style="white-space:normal;display:block"><strong>Daily Mission</strong><small style="display:block">Post, create or participate</small></a></div><div class="row wrap" style="margin-top:12px"><a class="btn ghost" href="#/topics?feed=personalized">My interest feed</a><a class="btn ghost" href="#/posts">Posts & conversations</a><a class="btn ghost" href="#/favorites">Favorites</a></div></section>
    ${renderHomeShop()}
    <section class="pikk-home-visual" aria-label="More discovery">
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
        ${mediaFeatureItems}
      </div>
      <div class="pikk-home-media-footer">
        <p class="muted">Real official releases · Video thumbnails from YouTube · No fabricated views or live counts</p>
        <a href="#/videos">View more videos →</a>
      </div>
    </section>`;

  const body = `
    ${appGoalCard}
    ${visualFeed}
    ${stageBlock}

    <section class="card home-discovery-strip" aria-label="What You Need"><p class="kicker">Daily inspiration, news and conversations</p><div class="pikk-section-heading"><h2>What You Need</h2><a class="btn ghost" href="#/directory">View more →</a></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px">
      ${[['Girl Talk','Women’s lifestyle, wellness & conversations','#/girl-talk'],['Money Watch','Market discussion, business & crypto','#/money-watch'],['Men’s Room','Lifestyle, fitness & conversations','#/mens-room'],['Tech news','Devices and innovation','#/talk?topic=news-technology'],['Camera Studio','Try original PIKK effects','#/camera-studio'],['Sports Central','Sports discussion','#/live?tab=categories'],['Creator Studio','Create posts, pictures and shorts','#/posts?compose=1'],['Games & battles','Arcade and competition','#/games'],['Marketplace','Shop & discover','#/marketplace'],['Education','Learning and discussion','#/topics'],['Donate & gifts','Support creators · test coins','#/donate'],['Politics','News & debate','#/topics?topic=politics'],['History','Learn & discuss','#/topics?topic=history'],['Cooking','Recipes','#/topics?topic=cooking'],['Fitness','Wellness','#/topics?topic=fitness'],['Gaming','Fan discussions','#/topics?topic=gaming'],['Anime','Fan discussions','#/topics?topic=anime'],['Business','Opportunities','#/topics?topic=opportunities'],['Lifestyle','Home & style','#/topics?topic=home-and-lifestyle']].map(([name,desc,href])=>`<a class="preview-card" href="${href}" style="min-width:0;padding:10px;min-height:64px;overflow-wrap:anywhere"><strong style="font-size:13px">${esc(name)}</strong><span class="muted" style="font-size:11px;line-height:1.2">${esc(desc)}</span></a>`).join('')}
    </div>${renderHomeDaily()}<p class="muted">Community discussions</p><details aria-label="Today's hot topics" style="margin-top:12px"><summary style="font-weight:700;padding:12px 0">PIKK Daily Debate 🔥</summary>${(() => { const prompts=[["Would you rather have a loyal partner building a future or a wealthy partner with little time for you?","Should a man build his future before entering a serious relationship?","Should bills be split equally when one partner earns much more?"],["What makes a friendship worth keeping?","What is the biggest lesson you learned about success?","Should couples share phone passwords?"],["What is a relationship green flag people overlook?","How do you balance ambition and family time?","Can a relationship recover after trust is broken?"],["What does financial independence mean to you?","What advice would you give your younger self?","Should couples combine finances or keep separate accounts?"]]; const now=new Date(); const day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000); const pick=prompts[day%prompts.length]; return [['Girl Talk','#/girl-talk',pick[0],'#401c1c'],['Men’s Room','#/mens-room',pick[1],'#182f54'],['Relationship Debate','#/topics?topic=talk',pick[2],'#401c1c']].map(([label,href,question,bg],i)=>`<article class="card" style="background:${bg};padding:16px;border-radius:16px;margin:10px 0"><p class="kicker">${esc(label)} · Daily discussion</p><h3>${esc(question)}</h3>${i===2?'<p>Women’s perspective · Men’s perspective · Everyone welcome</p>':''}<div class="row wrap" style="gap:8px"><a class="btn ghost" href="${href}">Discuss</a><button class="btn ghost" type="button" data-daily-debate-share="${esc(question)}" data-debate-href="${esc(href)}">Share topic</button><a class="btn ghost" href="#/party-line">Browse voice rooms</a><a class="btn ghost" href="#/live">Browse video rooms</a></div><small class="muted">Dedicated topic rooms and reactions are not active yet.</small></article>`).join(''); })()}</details><details aria-label="Daily money and news" style="margin-top:12px"><summary style="font-weight:700;padding:12px 0">Money & News Today · World News · Government & Politics</summary><article class="card" style="padding:16px;background:#182f54"><h3>PIKK Money Watch</h3><div class="row wrap" style="gap:8px">${['S&P 500','NASDAQ','Dow Jones','Bitcoin','Ethereum','Solana'].map(name=>`<a class="btn ghost" href="#/money-watch">${esc(name)}</a>`).join('')}</div><p>Market charts and prices require a connected market data feed.</p><a class="btn ghost" href="#/money-watch">Market news & analysis →</a></article>${[['World News','Global headlines and international developments','#/talk?topic=news'],['Government & Politics','Policy, elections and government updates from multiple perspectives','#/talk?topic=politics']].map(([title,desc,href])=>`<article class="card" style="padding:16px;margin-top:10px"><h3>${esc(title)}</h3><p>${esc(desc)}</p><a class="btn ghost" href="${href}">Read & discuss →</a></article>`).join('')}<small class="muted">Daily verified headlines and live market charts are not connected yet.</small></details></section>
    <section class="home-arcade card" id="homeArcade" aria-label="PIKK Games featured slideshow">
      <div class="home-arcade-top">
        <div><p class="kicker">Discover the arcade</p><h2>PIKK Games</h2></div>
        <a href="#/games" class="btn ghost">All games →</a>
      </div>
      <div class="home-arcade-stage" aria-live="off">
        ${PIKK_GAMES.filter(game => game.name !== 'Block Wars').map((game, index) => `<article class="home-arcade-slide pikk-game-${esc(game.theme)}" data-game-slide="${index}" ${index ? 'hidden' : ''}>
          <div class="home-arcade-image">${game.artwork ? `<img src="${esc(arcadeArtSrc(game))}" alt="" loading="lazy" decoding="async" />` : `<span class="home-arcade-symbol" aria-hidden="true">${game.icon}</span>`}</div>
          <div class="home-arcade-info">
            <span class="chip">GAME ${index+1} OF ${PIKK_GAMES.filter(game => game.name !== 'Block Wars').length} · COMING SOON</span>
            <h3>${esc(game.name)}</h3>
            <p>${esc(game.description)}</p>
            <small>${esc(game.players)} ${game.players==='1'?'Player':'Players'} · Preview only</small>
            <a class="btn primary" href="${esc(game.href || '#/games')}">View in Arcade</a>
          </div>
        </article>`).join('')}
      </div>
      <div class="home-arcade-controls">
        <button type="button" class="btn ghost" data-arcade-prev aria-label="Previous game">‹</button>
        <span id="homeArcadePosition" aria-live="polite">1 / ${PIKK_GAMES.filter(game => game.name !== 'Block Wars').length}</span>
        <button type="button" class="btn ghost" data-arcade-next aria-label="Next game">›</button>
      </div>
      <p class="muted" style="font-size:11px;margin:8px 0 0">Concept previews · Games are not playable yet</p>
    </section>
    ${renderHomeShowcase(`    ${renderHomeCommunityHub()}
    ${roomShelf()}

    <div class="card live-activity" id="home-live-activity">
      <div class="live-activity-head">
        <h3><span class="dot" aria-hidden="true"></span> Live activity</h3>
        <span class="chip">TEST MODE</span>
      </div>
      <p class="muted live-activity-lead">Most played today · hot lives · high-engagement posts from creators &amp; community · house updates.</p>
      <ul class="list-plain live-activity-list">
        ${liveActivityList}
      </ul>
      <div class="row wrap live-activity-links">
        <a class="btn ghost" href="#/music">Music</a>
        <a class="btn ghost" href="#/live">Live</a>
        <a class="btn ghost" href="#/posts">Posts · Hot</a>
      </div>
    </div>
`)}
    ${renderHomeEcosystem()}




    <section class="pikk-home-discover" aria-label="PIKK quick discovery">
      <div class="pikk-home-discover-heading">
        <div><p class="kicker">Search PIKK</p><h2>Quick search</h2></div>
        <a href="#/explore" class="pikk-home-explore-cta" aria-label="Open Explore search">⌕ Explore all</a>
      </div>

    </section>
    ${sellPromo}





    <p class="kicker">Coming Soon</p>
    <h2 style="margin:0 0 8px;font-size:15px;text-transform:uppercase;letter-spacing:.04em">Upcoming Releases</h2>
    <div class="cover-row" style="margin-bottom:18px">${covers}${adminPicHtml}</div>



    ${publisherSection()}
  `;

  /* t227u / reject fix: never pass badge / badgeHtml / badgeHref — HOME title stays clean */
  return shellPage('Home', body, {
    lead: 'Discover music, videos, communities, culture, games, shopping and creator tools — all in one PIKK. Features in development are marked TEST MODE or Planned.',
  }).replace('<header class="page-head">', '<header class="page-head" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0;padding:0">');
}

export function bindHome(root) {
  root.querySelectorAll('[data-daily-debate-share]').forEach(button => button.addEventListener('click', async () => {
    const text = button.dataset.dailyDebateShare;
    const url = new URL(button.dataset.debateHref, location.href).href;
    try {
      if (navigator.share) await navigator.share({title:'PIKK Daily Debate',text,url});
      else if (navigator.clipboard) { await navigator.clipboard.writeText(text+' '+url); button.textContent='Copied'; }
      else button.textContent='Sharing unavailable';
    } catch (error) { if (error.name !== 'AbortError') button.textContent='Sharing unavailable'; }
  }));

  const homeGoal = root.querySelector('#home-app-goal');
  const homeHeading = root.querySelector('.page-head');
  if (homeGoal && homeHeading) homeHeading.after(homeGoal), homeGoal.before(homeHeading), homeHeading.style.display = 'none';
  const briefing = root.querySelector('#homeMorningBriefing');
  if (briefing) {
    const load = briefing.querySelector('[data-briefing-load]');
    const listen = briefing.querySelector('[data-briefing-listen]');
    const status = briefing.querySelector('[data-briefing-status]');
    const answer = briefing.querySelector('[data-briefing-answer]');
    let since = Date.now() - 86400000;
    // A device-local visit gap is a proxy for overnight absence, not actual sleep detection.
    try {
      const key = 'pikk.home.lastVisit.v1.' + (getState().user?.id || 'guest');
      const now = new Date();
      const previous = Number(localStorage.getItem(key) || 0);
      if (previous > 0 && previous < now.getTime()) since = previous;
      const overnight = previous > 0 && now.getTime() - previous >= 6 * 3600000 && new Date(previous).toDateString() !== now.toDateString() && now.getHours() < 12;
      briefing.querySelector('h2').textContent = overnight ? 'While You Were Sleeping' : 'What You Missed';
      localStorage.setItem(key, String(now.getTime()));
    } catch { /* Default to What You Missed. */ }
    const personal = briefing.querySelector('[data-personal-catchup]');
    if (personal && getState().user?.id) {
      const preferenceKey = 'pikk.catchup.hidden.v1.' + getState().user.id;
      let hidden = new Set();
      try { hidden = new Set(JSON.parse(localStorage.getItem(preferenceKey)||'[]')); } catch {}
      const favoriteHandles = new Set(favorites.list());
      personal.textContent = 'Loading your updates…';
      Promise.allSettled([postsApi.following(), postsApi.myInterestFeed(), postsApi.discover()]).then(results => {
        if (!personal.isConnected) return;
        const seen = new Set(); const ranked = [];
        results.forEach((result, tier) => { if (result.status !== 'fulfilled') return; for (const post of (result.value?.posts || [])) {
          if (!post.id || seen.has(post.id) || hidden.has('post:'+post.id) || (post.topic && hidden.has('topic:'+post.topic)) || !(Date.parse(post.created_at) > since)) continue;
          seen.add(post.id); ranked.push({post,tier:favoriteHandles.has(String(post.author||'').replace(/^@/,'').toLowerCase()) ? -1 : tier});
        }});
        ranked.sort((a,b)=>a.tier-b.tier || Date.parse(b.post.created_at)-Date.parse(a.post.created_at));
        personal.replaceChildren();
        const heading = document.createElement('h3'); heading.textContent='Your personal catch-up'; personal.append(heading);
        for (const {post,tier} of ranked.slice(0,12)) {
          const link=document.createElement('a'); link.className='preview-card'; link.style.display='block'; link.href='#/posts?focus='+encodeURIComponent(post.id);
          const name=document.createElement('strong'); name.textContent='@'+(post.author||'creator');
          const detail=document.createElement('p'); detail.textContent=String(post.body||'New post').slice(0,180);
          const reason=document.createElement('small'); reason.textContent=tier===-1?'Favorite person':['Following','Your interests','Discover'][tier];
          link.append(name,detail,reason);
          const item=document.createElement('article'); item.append(link);
          const dismiss=document.createElement('button'); dismiss.type='button'; dismiss.className='btn ghost'; dismiss.textContent='Not interested';
          dismiss.addEventListener('click',()=>{hidden.add('post:'+post.id); if(post.topic && tier>=1) hidden.add('topic:'+post.topic); try {localStorage.setItem(preferenceKey,JSON.stringify([...hidden].slice(-1000)));} catch {} item.remove();});
          item.append(dismiss); personal.append(item);
        }
        if (!ranked.length) personal.append(results.every(r=>r.status==='rejected')?'Personal updates unavailable.':'No new matching posts found since your last visit.');
      });
    }
    const loadNews = async () => {
      if (load.disabled) return;
      load.hidden = true; load.disabled = true; status.textContent = 'Loading news updates…';
      try {
        const data = await homeAiRequest('/pikk-ai/chat',{method:'POST',body:{mode:'web',prompt:'Summarize verified world news from the past 12 hours as of '+new Date().toISOString()+'. Include politics, economy, markets, crypto, entertainment and sports. Distinguish market hours and cite dated sources. Do not invent prices or results.'}});
        if (typeof data?.response !== 'string') throw new Error('No briefing returned.');
        answer.textContent = data.response;
        if (Array.isArray(data.sources)) for (const source of data.sources) {
          if (!/^https:\/\//i.test(source.url)) continue;
          const link = document.createElement('a'); link.href=source.url; link.textContent=source.title||source.url; link.target='_blank'; link.rel='noopener noreferrer'; answer.append(document.createElement('br'),link);
        }
        listen.hidden = !('speechSynthesis' in window); status.textContent='Latest news updates';
      } catch(error) {status.textContent='News updates are currently unavailable.'; load.hidden=true;}
      finally {load.disabled=false;}
    };
    load.addEventListener('click',loadNews);
    if (getState().user?.id) { const key='pikk.news.catchup.v1.'+getState().user.id; let cached; try {cached=JSON.parse(sessionStorage.getItem(key)||'null');} catch {} if (!cached || Date.now()-cached.at>3600000) {try {sessionStorage.setItem(key,JSON.stringify({at:Date.now()}));} catch {} loadNews();} else {status.textContent='News categories are available below.';} } else {status.textContent='Sign in for automatic news updates.';}
    listen.addEventListener('click',()=>{window.speechSynthesis.cancel();window.speechSynthesis.speak(new SpeechSynthesisUtterance(answer.textContent));});
  }

  const ai = root.querySelector('#homeAiComposer');
  ai?.addEventListener('submit', async event => {
    event.preventDefault();
    const button = ai.querySelector('button[type="submit"]');
    const status = ai.querySelector('[data-home-ai-status]');
    const answer = ai.querySelector('[data-home-ai-answer]');
    if (button.disabled) return;
    const prompt = ai.elements.prompt.value.trim();
    if (!prompt) return;
    button.disabled = true;
    status.textContent = 'Thinking…';
    try {
      const file = ai.elements.attachment.files[0];
      if (file && (file.size > 3072 || !/\.(txt|md|csv|json|log)$/i.test(file.name))) throw new Error('Choose a supported text file up to 3 KB.');
      const data = await homeAiRequest('/pikk-ai/chat', {method:'POST',body:{prompt,mode:'general',attachment:file ? await file.text() : undefined}});
      if (typeof data?.response !== 'string') throw new Error('No answer returned.');
      answer.textContent = data.response;
      status.textContent = 'Answer ready.';
    } catch (error) { status.textContent = error.message || 'Assistant unavailable.'; }
    finally { button.disabled = false; }
  });

  bindPublisherFeed(root);
  bindRoomShelf(root);
  const rail = root.querySelector('#pikkHomeStoryRail');
  if (rail) {
    for (const img of rail.querySelectorAll('.pikk-home-circle-ring img')) {
      img.addEventListener('error', () => img.remove(), { once: true });
      if (img.complete && !img.naturalWidth) img.remove();
    }
    const prev = root.querySelector('[data-story-prev]'), next = root.querySelector('[data-story-next]');
    const update = () => { prev.disabled = rail.scrollLeft <= 1; next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2; };
    const scroll = direction => rail.scrollBy({left:direction * Math.max(90, rail.clientWidth * .75), behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ? 'instant' : 'smooth'});
    prev.addEventListener('click', () => scroll(-1)); next.addEventListener('click', () => scroll(1));
    rail.addEventListener('scroll', update, {passive:true});
    rail.addEventListener('keydown', e => { if (e.target === rail && ['ArrowLeft','ArrowRight'].includes(e.key)) { e.preventDefault(); scroll(e.key === 'ArrowLeft' ? -1 : 1); } });
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(update); observer.observe(rail);
      const cleanup = new MutationObserver(() => { if (!rail.isConnected) { observer.disconnect(); cleanup.disconnect(); } }); cleanup.observe(document.body,{childList:true,subtree:true});
    }
    update();
  }

  // 15-game Home carousel: independent from Featured Stage, respects reduced motion.
  const arcade = root.querySelector('#homeArcade');
  if (arcade) {
    const slides = [...arcade.querySelectorAll('[data-game-slide]')];
    const counter = arcade.querySelector('#homeArcadePosition');
    let current = 0;
    let carouselTimer = null;
    const motionReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    const showGame = (next) => {
      current = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => { slide.hidden = i !== current; });
      if (counter) counter.textContent = `${current+1} / ${slides.length}`;
    };
    const stopGameRotation = () => { if (carouselTimer !== null) clearInterval(carouselTimer); carouselTimer = null; };
    arcade.querySelector('[data-arcade-prev]')?.addEventListener('click', () => {
      stopGameRotation(); showGame(current - 1);
    });
    arcade.querySelector('[data-arcade-next]')?.addEventListener('click', () => {
      stopGameRotation(); showGame(current + 1);
    });
    if (!motionReduced) {
      carouselTimer = setInterval(() => {
        if (!document.body.contains(arcade)) { stopGameRotation(); return; }
        if (document.visibilityState === 'visible') showGame(current + 1);
      }, 6500);
    }
    const teardown = new MutationObserver(() => {
      if (!document.body.contains(arcade)) { stopGameRotation(); teardown.disconnect(); }
    });
    teardown.observe(document.body, { childList: true, subtree: true });
  }

  bindAppGoal(root);
  bindHomeMatchUp(root);

  /* t227u reject fix: hard-clear any LIVE chrome that landed in the Home page-head */
  const pageHead = root.querySelector('.page-head');
  if (pageHead) {
    pageHead.querySelectorAll('.badge-phase, a.badge-phase, .live-hoodie-pill, .live-hoodie').forEach((el) => {
      el.remove();
    });
    pageHead.querySelectorAll('a, span, button').forEach((el) => {
      const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (/^●?\s*LIVE$/i.test(t) || t === 'LIVE') el.remove();
    });
    const h1 = pageHead.querySelector('h1');
    if (h1) {
      /* Keep only the title text node(s); drop leftover badge children */
      [...h1.children].forEach((ch) => {
        const t = (ch.textContent || '').replace(/\s+/g, ' ').trim();
        if (/LIVE/i.test(t) || ch.classList.contains('badge-phase') || ch.classList.contains('live-hoodie-pill')) {
          ch.remove();
        }
      });
    }
  }

  root.querySelectorAll('[data-idb-src]').forEach(async (el) => {
    const ref = el.getAttribute('data-idb-src');
    if (!ref) return;
    const src = await resolveMediaSrc(ref);
    if (src && (el.tagName === 'IMG' || el.tagName === 'VIDEO' || el.tagName === 'AUDIO')) {
      el.src = src;
    }
  });

  const iframe = root.querySelector('#homeFeaturedIframe');
  const titleEl = root.querySelector('#homeFeaturedTitle');
  root.querySelectorAll('.mv-pick').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('.mv-pick').forEach((b) => b.classList.remove('on'));
      btn.classList.add('on');
      const embed = btn.dataset.embed || '';
      if (iframe && embed) {
        destroyPageYtPlayer(iframe);
        iframe.removeAttribute('data-dbs-yt-bound');
        iframe.src = embed + (embed.includes('?') ? '&' : '?') + 'rel=0';
        iframe.title = btn.dataset.title || '';
        bindYoutubeInterrupt(iframe);
      }
      if (titleEl) titleEl.textContent = btn.dataset.title || '';
    });
  });

  // §17: YT IFrame API binder (real play inside embed) — Media Links player.js
  bindPageYoutubeEmbeds(root);


  /* Block Wars Coming Soon teaser — tap-to-play; interrupt sticky on play (§17) */
  const bwVid = root.querySelector('#bwPreviewVideo');
  const bwPlay = root.querySelector('#bwPreviewPlay');
  if (bwVid) {
    const syncBwOverlay = () => {
      if (!bwPlay) return;
      const show = bwVid.paused || bwVid.ended;
      bwPlay.hidden = !show;
      bwPlay.setAttribute('aria-hidden', show ? 'false' : 'true');
    };
    bwPlay?.addEventListener('click', (e) => {
      e.preventDefault();
      bwVid.play().catch(() => {});
    });
    bwVid.addEventListener('play', () => {
      notifyVideoPlaying();
      syncBwOverlay();
    });
    bwVid.addEventListener('pause', () => {
      notifyVideoIdle();
      syncBwOverlay();
    });
    bwVid.addEventListener('ended', () => {
      notifyVideoIdle();
      syncBwOverlay();
    });
    bwVid.addEventListener('pointerdown', () => {
      if (!bwVid.paused) notifyVideoPlaying();
    });
    syncBwOverlay();
  }

  /* t227u — Top live panel tracks highest-viewed live (~20s) */
  const HOME_TOP_LIVE_MS = 20000;
  function refreshTopLivePanel() {
    const grid = root.querySelector('#homeTopLiveGrid');
    if (!grid || !document.body.contains(grid)) return false;
    grid.innerHTML = renderTopLiveChoices();
    return true;
  }
  let topLiveTimer = setInterval(() => {
    if (!refreshTopLivePanel()) {
      clearInterval(topLiveTimer);
      topLiveTimer = null;
    }
  }, HOME_TOP_LIVE_MS);
  const onVis = () => {
    if (document.visibilityState === 'visible') refreshTopLivePanel();
  };
  document.addEventListener('visibilitychange', onVis);
  window.addEventListener('focus', refreshTopLivePanel);

  /* §39 stage tabs + auto-cycle */
  const stage = root.querySelector('#homeFeaturedStage');
  if (!stage) {
    const obsEarly = new MutationObserver(() => {
      if (!document.body.contains(root)) {
        if (topLiveTimer) clearInterval(topLiveTimer);
        document.removeEventListener('visibilitychange', onVis);
        window.removeEventListener('focus', refreshTopLivePanel);
        obsEarly.disconnect();
      }
    });
    obsEarly.observe(document.body, { childList: true, subtree: true });
    return;
  }

  const tabs = [...root.querySelectorAll('.home-stage-tab')];
  const panels = [...root.querySelectorAll('.home-stage-panel')];
  let paused = false;
  let timer = null;

  const reduceMotion =
    (typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
    document.documentElement.classList.contains('reduce-motion') ||
    document.body?.classList?.contains('reduce-motion');

  function showStage(id) {
    if (!STAGE_TABS.some((t) => t.id === id)) id = 'toplive';
    stage.dataset.active = id;
    writeStagePref(id);
    tabs.forEach((t) => {
      const on = t.dataset.stage === id;
      t.classList.toggle('on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    panels.forEach((p) => {
      const on = p.dataset.panel === id;
      p.classList.toggle('on', on);
      if (on) p.removeAttribute('hidden');
      else p.setAttribute('hidden', '');
    });
  }

  function nextStage() {
    const ids = STAGE_TABS.map((t) => t.id);
    const cur = stage.dataset.active || 'toplive';
    const i = ids.indexOf(cur);
    showStage(ids[(i + 1) % ids.length]);
  }

  function startCycle() {
    stopCycle();
    if (paused || reduceMotion) return;
    timer = setInterval(nextStage, STAGE_CYCLE_MS);
  }

  function stopCycle() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  tabs.forEach((t) => {
    t.addEventListener('click', () => {
      paused = true;
      stopCycle();
      showStage(t.dataset.stage);
    });
  });

  /* Force first paint via v2 pref (defaults toplive; legacy keys cleared in readStagePref) */
  const preferred = readStagePref() || 'toplive';
  showStage(preferred);
  // Delay auto-cycle ≥ one full STAGE_CYCLE_MS so first paint stays Top live for audit proof.
  // User tap still pauses immediately via tab click handlers.
  if (!reduceMotion) {
    setTimeout(() => {
      if (!document.body.contains(stage) || paused) return;
      startCycle();
    }, 10000);
  }

  // Clean up when navigating away (router re-renders)
  const obs = new MutationObserver(() => {
    if (!document.body.contains(stage)) {
      stopCycle();
      if (topLiveTimer) {
        clearInterval(topLiveTimer);
        topLiveTimer = null;
      }
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('focus', refreshTopLivePanel);
      obs.disconnect();
    }
  });
  obs.observe(document.body, { childList: true, subtree: true });
}

/** Full donate goal view binding (Home legacy + #/donate). */
export function bindAppGoal(root) {
  /* t255u app goal: donate chips + countdown refresh */
  const goalBox = root.querySelector('#homeAppGoalBody');
  if (goalBox) {
    const redraw = () => { if (document.body.contains(goalBox)) goalBox.innerHTML = appGoalInner(getAppDailyGoal()); else { clearInterval(goalTimer); document.removeEventListener('visibilitychange', goalVis); } };
    const goalVis = () => { if (document.visibilityState === 'visible') redraw(); };
    const goalTimer = setInterval(redraw, 30000);
    document.addEventListener('visibilitychange', goalVis);
    goalBox.addEventListener('input', (e) => {
      if (!e.target.matches('.home-goal-custom-coins')) return;
      const n = Number(e.target.value);
      const out = e.target.closest('form')?.querySelector('.home-goal-usd');
      if (out) out.textContent = `USD estimate: ${(Number.isSafeInteger(n) && n > 0 && n <= 1000000 ? n / 50 : 0).toFixed(2)}`;
    });
    goalBox.addEventListener('submit', (e) => {
      if (!e.target.matches('.home-goal-custom-form')) return;
      e.preventDefault();
      const amount = Number(e.target.querySelector('.home-goal-custom-coins')?.value);
      if (!Number.isSafeInteger(amount) || amount < 1 || amount > 1000000) return toast('Enter 1–1,000,000 whole coins');
      const goalId = getAppDailyGoal()?.id;
      const result = donateToGoal(goalId, amount);
      toast(result?.ok ? 'Custom donation sent · TEST MODE' : result?.error === 'insufficient' ? 'Not enough demo coins' : result?.error === 'signin' ? 'Sign in first' : 'Donation unavailable · TEST MODE');
      redraw();
    });
    goalBox.addEventListener('click', (e) => {
      const b = e.target.closest('.home-goal-donate');
      if (!b) return;
      const r = donateToGoal(b.dataset.goalId, Number(b.dataset.coins));
      toast(r && r.ok ? `TEST MODE · ${b.dataset.coins} coins donated (no real payment)` : 'TEST MODE · donate unavailable');
      redraw();
    });
  }

}
