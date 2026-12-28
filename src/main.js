import {renderTestRooms,bindTestRooms} from './pages/test-rooms.js';
import { renderTerms, bindTerms, renderPrivacy } from './pages/legal.js';
import { renderSettings, bindSettings } from './pages/settings.js';
import { getSettings, applyAppearance } from './settings-store.js';
import { SPLASH_HOLD_MS, SPLASH_FADE_MS, SPLASH_CLICK_MS } from './splash-config.js';
import { renderTwerkContest, bindTwerkContest } from './pages/contest.js';
import './styles.css';
import './pikk-mockup.css';
import './pikk-pages.css';
import './pikk-duotone.css';
import './skip-content.css';
import './page-announcement.css';
import './featured-promos.css';
import './viral-live.css';
import './earnings-premium.css';
import './messages-premium.css';
import './notifications-premium.css';
import './wallet-premium.css';
import './loyalty-premium.css';
import './missions-premium.css';
import './clippers-premium.css';
import './fanclubs-premium.css';
import './openmic-premium.css';
import './shield.css';
import './creator-rights-policy.css';
import './ai-artists.css';
import './dating-premium.css';
import './support.css';
import { SECTION_MENU_ITEMS, closeSectionMenus, toggleSectionMenu } from './section-menus.js';
import { CREATE_MENU_GROUPS } from './create-menu.js';
import { DRAWER_GROUPS, TABBAR } from './data.js';
import { drawerGroups } from './nav-sections.js';
import {
  initDbsPlayer,
  onRouteForPlayer,
  pauseDbsPlayer,
  resumeDbsPlayerIfAllowed,
  notifyVideoPlaying,
  notifyVideoIdle,
  notifyLiveOpen,
  notifyLiveClosed,
} from './player.js';
import { getState, ensureDemoPosts, markSplash, shouldShowSplash, getUnreadMessageCount, ensureDemoUnreadMessages } from './store.js';
import { startRouter, onRoute, getRoute } from './router.js';
import { ICONS, esc, shellPage, toast } from './ui.js';
import { asset, rewriteAssetUrls } from './asset.js';
import { markActiveTab } from './tabbar-state.js';
import { updateRouteIdentity } from './page-announcement.js';
import { applyDrawerState } from './drawer-state.js';
import { toggleMusicMenu, closeMusicMenu } from './music-menu.js';
import { restoreBackendSession } from './auth/restore-session.js';
import { getLiveAuthMeUserId, onLiveAuthChange } from './auth/readiness.js';
import { MEMBERSHIP_EVENT } from './membership-sync.js';
import { paintMembershipStatus } from './membership-view.js';
import { messagesApi, isMessagesApiConfigured } from './api/messages-client.js';

import { renderHome, bindHome } from './pages/home.js';
import { renderUpdates, bindUpdates } from './pages/updates.js';
import { renderAdmin, bindAdmin } from './pages/admin.js';
import { renderMastermind, bindMastermind } from './pages/mastermind.js';
import { renderPosts, bindPosts } from './pages/posts.js';
import { renderPromote, bindPromote } from './pages/promote.js';
import { renderDonate, bindDonate } from './pages/donate.js';
import { renderPayments, bindPayments } from './pages/payments.js';
import { decoratePlayCounts, recordPlay } from './play-counter.js';
import { renderStory, bindStory, renderCrew, bindCrew, renderFavorites, bindFavorites } from './pages/circle.js';
import './circle.css';
import './pikk-polish-connect.css';
import './pikk-polish-videos.css';
import './pikk-polish-profile.css';
import './pikk-t422u.css';
import './section-accents.css';
import './pikk-visual-evolution.css';
import './pikk-creator-studio.css';
import './pikk-chips.css';
import './pikk-splash.css';
import { renderMusic, bindMusic } from './pages/music.js';
import { renderAIArtists, bindAIArtists } from './pages/ai-artists.js';
import { renderShield, bindShield } from './pages/shield.js';
import { renderCreatorRightsPolicy, bindCreatorRightsPolicy } from './pages/creator-rights-policy.js';
import { renderSupport, bindSupport } from './pages/support.js';
import { renderVerifyAge, bindVerifyAge } from './pages/verify-age.js';
import { renderBiometricPolicy, bindBiometricPolicy } from './pages/biometric-policy.js';
import { renderSupportStaff, bindSupportStaff } from './pages/support-staff.js';
import { renderCreatorReview, bindCreatorReview } from './pages/creator-review.js';
import { renderMerch, bindMerch } from './pages/merch.js';
import { renderProfile, bindProfile } from './pages/profile.js';
import { renderUser, bindUser } from './pages/user.js';
import { renderVerifyEmail, bindVerifyEmail } from './pages/verify-email.js';
import { renderForgotPassword, bindForgotPassword } from './pages/forgot-password.js';
import { renderResetPassword, bindResetPassword } from './pages/reset-password.js';
import { renderClippers, bindClippers } from './pages/clippers.js';
import { renderLive, bindLive } from './pages/live.js';
import { renderViralLive, bindViralLive } from './pages/viral-live.js';
import { renderMarketplace, bindMarketplace } from './pages/marketplace.js';
import { renderMessages, bindMessages } from './pages/messages.js';
import { renderNotifications, bindNotifications } from './pages/notifications.js';
import { renderWallet, bindWallet } from './pages/wallet.js';
import { renderEarnings, bindEarnings } from './pages/earnings.js';
import { renderMissions, bindMissions } from './pages/missions.js';
import { renderExplore, bindExplore } from './pages/explore.js';
import { renderGiftBattles, bindGiftBattles } from './pages/giftbattles.js';
import { renderMultiGuest, bindMultiGuest } from './pages/multiguest.js';
import { renderFanClubs, bindFanClubs } from './pages/fanclubs.js';
import { renderLoyalty, bindLoyalty } from './pages/loyalty.js';
import { renderOpenMic, bindOpenMic } from './pages/openmic.js';
import { renderShop, bindShop } from './pages/shop.js';
import { renderPikkShop, bindPikkShop } from './pages/pikk-shop.js';
import { renderSpotlight, bindSpotlight } from './pages/spotlight.js';
import { renderConnect, bindConnect } from './pages/connect.js';
import { renderInterests, bindInterests } from './pages/interests.js';
import { renderGirlTalk, bindGirlTalk } from './pages/girl-talk.js';
import { renderMensRoom, bindMensRoom } from './pages/mens-room.js';
import { renderDirectory } from './pages/directory.js';
import { renderPartyLine, bindPartyLine } from './pages/party-line.js';
import { renderEditStudio, bindEditStudio } from './pages/edit-studio.js';
import { renderCameraStudio, bindCameraStudio } from './pages/camera-studio.js';
import { renderCreatorStudio, bindCreatorStudio } from './pages/creator-studio.js';
import { bindAiHub, renderAiHub } from './pages/ai-hub.js';
import { renderMoneyWatch } from './pages/money-watch.js';
import { renderTalk, renderTopicPosts, bindTopicPosts } from './pages/topic-posts.js';
import { renderPolls, bindPolls } from './pages/polls.js';
import { renderCommunities, bindCommunities } from './pages/communities.js';
import { renderShorts, bindShorts } from './pages/shorts.js';
import { renderBlockWars, bindBlockWars } from './pages/blockwars.js';
import { renderGames, bindGames } from './pages/games.js';
import { renderDating, bindDating } from './pages/dating.js';
import { renderRoastArena, bindRoastArena } from './pages/roast-arena.js';
import {
  renderVideos,
  bindVideos,
  renderPricing,
  bindPricing,
  renderGuidelines,
  renderCommunity,
  bindCommunity,
  renderSignup,
  bindSignup,
  renderLaunch,
  renderPhases,
  renderShare,
  bindShare,
  renderRefer,
  bindRefer,
  renderNotFound,
} from './pages/shells.js';

/* #/create deep link (or a tap before JS binds) renders the same real Create options as the sheet. */
function renderCreatePage() {
  return shellPage('Create on PIKK', `<div class="pikk-create-page">${createMenuMarkup()}
    <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · uploads depend on available prototype tools</p></div>`);
}

const ROUTES = {
  '/home': { render: renderHome, bind: bindHome },
  '/create': { render: renderCreatePage },
  '/promote': { render: renderPromote, bind: bindPromote },
  '/donate': { render: renderDonate, bind: bindDonate },
  '/payments': { render: renderPayments, bind: bindPayments },
  '/story': { render: renderStory, bind: bindStory },
  '/crew': { render: renderCrew, bind: bindCrew },
  '/favorites': { render: renderFavorites, bind: bindFavorites },
  '/updates': { render: renderUpdates, bind: bindUpdates },
  '/posts': { render: renderPosts, bind: bindPosts },
  '/music': { render: renderMusic, bind: bindMusic },
  '/ai-artists': { render: renderAIArtists, bind: bindAIArtists },
  '/shield': { render: renderShield, bind: bindShield },
  '/creator-rights': { render: renderCreatorRightsPolicy, bind: bindCreatorRightsPolicy },
  '/support': { render: renderSupport, bind: bindSupport },
  '/verify-age': { render: renderVerifyAge, bind: bindVerifyAge },
  '/biometric-policy': { render: renderBiometricPolicy, bind: bindBiometricPolicy },
  '/support-staff': { render: renderSupportStaff, bind: bindSupportStaff },
  '/creator-review': { render: renderCreatorReview, bind: bindCreatorReview },
  '/vault': { render: renderMusic, bind: bindMusic },
  '/merch': { render: renderMerch, bind: bindMerch },
  '/profile': { render: renderProfile, bind: bindProfile },
  '/sign-in': { render: renderProfile, bind: bindProfile },
  '/user': { render: renderUser, bind: bindUser },
  '/verify-email': { render: renderVerifyEmail, bind: bindVerifyEmail },
  '/forgot-password': { render: renderForgotPassword, bind: bindForgotPassword },
  '/reset-password': { render: renderResetPassword, bind: bindResetPassword },
  '/clippers': { render: renderClippers, bind: bindClippers },
  '/videos': { render: renderVideos, bind: bindVideos },
  '/live': { render: renderLive, bind: bindLive },
  '/viral-live': { render: renderViralLive, bind: bindViralLive },
  '/explore': { render: renderExplore, bind: bindExplore },
  '/marketplace': { render: renderMarketplace, bind: bindMarketplace },
  '/earnings': { render: renderEarnings, bind: bindEarnings },
  '/missions': { render: renderMissions, bind: bindMissions },
  '/pricing': { render: renderPricing, bind: bindPricing },
  '/admin': { render: renderAdmin, bind: bindAdmin },
  '/mastermind': { render: renderMastermind, bind: bindMastermind },
  '/guidelines': { render: renderGuidelines },
  '/settings': { render: renderSettings, bind: bindSettings },
  '/contest': { render: renderTwerkContest, bind: bindTwerkContest }, // only contest today: #/contest/twerk
  '/contest/twerk': { render: renderTwerkContest, bind: bindTwerkContest },
  '/test-rooms': { render: renderTestRooms, bind: bindTestRooms },
  '/community': { render: renderCommunity, bind: bindCommunity },
  '/communities': { render: renderCommunities, bind: bindCommunities },
  '/polls': { render: renderPolls, bind: bindPolls },
  '/signup': { render: renderSignup, bind: bindSignup },
  '/terms': { render: renderTerms, bind: bindTerms },
  '/privacy': { render: renderPrivacy },
  '/messages': { render: renderMessages, bind: bindMessages },
  '/shop': { render: renderPikkShop, bind: bindPikkShop },
  '/profile-shop': { render: renderShop, bind: bindShop },
  '/giftbattles': { render: renderGiftBattles, bind: bindGiftBattles },
  '/battles': { render: renderGiftBattles, bind: bindGiftBattles }, // same PIKK Battles page
  '/notifications': { render: renderNotifications, bind: bindNotifications },
  '/fanclubs': { render: renderFanClubs, bind: bindFanClubs },
  '/wallet': { render: renderWallet, bind: bindWallet },
  '/loyalty': { render: renderLoyalty, bind: bindLoyalty },
  '/multiguest': { render: renderMultiGuest, bind: bindMultiGuest },
  '/openmic': { render: renderOpenMic, bind: bindOpenMic },
  '/launch': { render: renderLaunch },
  '/phases': { render: renderPhases },
  '/share': { render: renderShare, bind: bindShare },
  '/refer': { render: renderRefer, bind: bindRefer },
  '/spotlight': { render: renderSpotlight, bind: bindSpotlight },
  '/restream': {
    render: () => {
      // t198u · no Restream brand — deep-link folds into Connect multi-platform
      queueMicrotask(() => {
        location.hash = '/connect#connect-multistream';
      });
      return renderConnect();
    },
    bind: bindConnect,
  },
  '/shorts': { render: renderShorts, bind: bindShorts },
  '/clips': { render: renderShorts, bind: bindShorts },
  '/connect': { render: renderConnect, bind: bindConnect },
  '/directory': { render: renderDirectory },
  '/money-watch': { render: renderMoneyWatch },
  '/party-line': { render: renderPartyLine, bind: bindPartyLine },
  '/edit-studio': { render: renderEditStudio, bind: bindEditStudio },
  '/camera-studio': { render: renderCameraStudio, bind: bindCameraStudio },
  '/creator-studio': { render: renderCreatorStudio, bind: bindCreatorStudio },
  '/ai-hub': { render: renderAiHub, bind: bindAiHub },
  '/mens-room': { render: renderMensRoom, bind: bindMensRoom },
  '/girl-talk': { render: renderGirlTalk, bind: bindGirlTalk },
  '/interests': { render: renderInterests, bind: bindInterests },
  '/topics': { render: renderTopicPosts, bind: bindTopicPosts },
  '/talk': { render: renderTalk, bind: bindTopicPosts },
  '/blockwars': { render: renderBlockWars, bind: bindBlockWars },
  '/games': { render: renderGames, bind: bindGames },
  '/dating': { render: renderDating, bind: bindDating },
  '/roast-arena': { render: renderRoastArena, bind: bindRoastArena },
};

function buildTabbar() {
  const el = document.getElementById('tabbar');
  /* t290u — Messages unread lives in header only; still seed demo when signed in */
  if (getState().user) {
    try {
      ensureDemoUnreadMessages();
    } catch (_) {
      /* demo seed best-effort */
    }
  }
  el.innerHTML = TABBAR.map((t) => {
    const raw = t.href.replace(/^#/, '');
    const pathOnly = '/' + raw.replace(/^\//, '').split(/[?#]/)[0];
    const label = esc(t.label);
    const primaryClass = t.primary ? ' class="tab-primary"' : '';
    return `<a${primaryClass} href="${t.href}" data-path="${pathOnly}" aria-label="${label}"${t.href === '#/create' ? ' aria-haspopup="dialog" aria-controls="pikkCreateMenu" aria-expanded="false"' : t.href === '#/music' ? ' aria-haspopup="dialog" aria-controls="pikkMusicMenu" aria-expanded="false"' : SECTION_MENU_ITEMS[pathOnly.slice(1)] ? ` aria-haspopup="dialog" aria-controls="pikk${label}Menu" aria-expanded="false"` : ''}><span class="tab-ico">${t.href === '#/create' ? `<img class="pikk-create-logo-icon" src="${asset('/brand/pikk-logo-badge.png')}" alt="" width="40" height="29" decoding="async" />` : (ICONS[t.icon] || '')}</span><span>${label}</span></a>`;
  }).join('');
  for (const name of Object.keys(SECTION_MENU_ITEMS)) {
    el.querySelector(`a[href="#/${name}"]`)?.addEventListener('click', event => {
      event.preventDefault();
      toggleSectionMenu(name, event.currentTarget);
    });
  }
  el.querySelector('a[href="#/music"]')?.addEventListener('click', (event) => {
    event.preventDefault();
    closeSectionMenus();
    toggleMusicMenu(event.currentTarget);
  });
  el.querySelector('a[href="#/create"]')?.addEventListener('click', (event) => {
    closeMusicMenu();
    closeSectionMenus();
    event.preventDefault();
    const panel = ensureCreateMenu();
    panel.hidden = !panel.hidden;
    event.currentTarget.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) panel.querySelector('[data-create-close]')?.focus();
  });
  el.style.gridTemplateColumns = '';
  /* Fit all bottom navigation tabs, including Dating and Connect, without horizontal scroll. */
  el.classList.remove('tabbar-scroll');
  el.classList.add('tabbar-reshaped', 'tabbar-fit7');
}

function createMenuMarkup() {
  return CREATE_MENU_GROUPS.map(group => {
    const tiles = group.items.map(item => {
      const contents = `<span class="pikk-menu-icon" aria-hidden="true">${ICONS[item.icon] || ICONS.explore}</span><strong class="pikk-menu-title">${esc(item.title)}</strong><small>${esc(item.detail)}</small>`;
      return item.href
        ? `<a href="${esc(item.href)}" class="pikk-create-tile">${contents}</a>`
        : `<div class="pikk-create-tile pikk-create-tile-planned" aria-disabled="true">${contents}</div>`;
    }).join('');
    return `<section class="pikk-create-menu-group" aria-label="${esc(group.title)}"><h3>${esc(group.title)}</h3><div class="pikk-create-options pikk-create-grid">${tiles}</div></section>`;
  }).join('');
}

// t394: mark the active quick-nav rail chip (shared glossy selected token)
const syncRail = () => {
  const path = (location.hash.replace(/^#/, '') || '/home').split(/[?#]/)[0];
  document.querySelectorAll('.pikk-explore-rail a').forEach((a) => {
    const on = a.getAttribute('href').slice(1) === path;
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
};
window.addEventListener('hashchange', syncRail); syncRail();

function ensureCreateMenu() {
  let panel = document.getElementById('pikkCreateMenu');
  if (panel) return panel;
  panel = document.createElement('div');
  panel.id = 'pikkCreateMenu';
  panel.className = 'pikk-create-overlay';
  panel.hidden = true;
  panel.innerHTML = `<div class="pikk-create-sheet" role="dialog" aria-modal="true" aria-label="Create on PIKK">
    <div class="pikk-create-head"><strong>Create on PIKK</strong><button type="button" class="btn ghost" data-create-close aria-label="Close create menu">✕</button></div>
    ${createMenuMarkup()}
    <button type="button" class="pikk-menu-cancel" data-create-close>Cancel</button>
    <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · uploads depend on available prototype tools</p>
  </div>`;
  document.body.appendChild(panel);
  const closeMenu = (restoreFocus = false) => {
    panel.hidden = true;
    const trigger = document.querySelector('#tabbar a[href="#/create"]');
    trigger?.setAttribute('aria-expanded', 'false');
    if (restoreFocus) trigger?.focus();
  };
  // A route change must never leave the Create dialog covering the destination.
  window.addEventListener('hashchange', () => closeMenu());
  panel.addEventListener('click', (e) => {
    if (e.target === panel || e.target.closest('[data-create-close]')) closeMenu(true);
    else if (e.target.closest('.pikk-create-options a')) closeMenu();
  });
  document.addEventListener('keydown', (e) => {
    if (panel.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeMenu(true); }
    if (e.key === 'Tab') {
      const focusable = [...panel.querySelectorAll('a[href], button:not([disabled])')];
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (!first) { e.preventDefault(); return; }
      // Keep keyboard focus inside the modal even when focus starts outside it.
      if (!panel.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  return panel;
}

function refreshTabBadges() {
  const el = document.getElementById('tabbar');
  if (!el) return;
  buildTabbar();
  const route = getRoute();
  markActiveTab(el, route.path);
  try {
    refreshHeaderMsgBadge();
  } catch (_) {
    /* header may not be mounted */
  }
}

function buildDrawer() {
  const el = document.getElementById('sideNav');
  const route = getRoute();
  const activeHash = '#' + (route.raw || route.path);
  const activePath = '#' + route.path;

  const groupsHtml = drawerGroups().map((g) => {
    if (g.href) {
      const on = g.href === activePath || g.href === activeHash ? ' on' : '';
      return `<a class="drawer-direct${on}" href="${g.href}">${esc(g.label)}</a>`;
    }
    const links = g.links || [];
    const hasActive = links.some((l) => l.href === activePath || l.href === activeHash);
    const open = hasActive ? ' open' : '';
    const activeCls = hasActive ? ' has-active' : '';
    let previousGroup='';
    const children = links
      .map((l) => {
        const heading=l.group&&l.group!==previousGroup?`<h3 class="drawer-subheading">${esc(l.group)}</h3>`:'';
        previousGroup=l.group||'';
        if (!l.href) return heading+`<span class="drawer-link drawer-soon" aria-disabled="true">${esc(l.label)} <small>· ${esc(/planned/i.test(l.detail || '') ? 'Planned' : 'Coming Soon')}</small></span>`;
        const on = l.href === activePath || l.href === activeHash ? ' on' : '';
        return heading+`<a class="drawer-link${on}" href="${l.href}">${esc(l.label)}</a>`;
      })
      .join('');
    return (
      `<div class="drawer-group${open}${activeCls}" data-group="${esc(g.id)}">` +
      `<button type="button" class="drawer-cat" aria-expanded="${hasActive ? 'true' : 'false'}">` +
      `<span>${esc(g.label)}</span>` +
      `<span class="drawer-caret" aria-hidden="true"></span>` +
      `</button>` +
      `<div class="drawer-children" role="group">${children}</div>` +
      `</div>`
    );
  }).join('');

  el.innerHTML = `<h2 class="drawer-brand"><img src="${asset('/brand/pikk-logo-official.png')}" alt="" width="140" height="33" decoding="async" /><span>PIKK Network</span></h2>${groupsHtml}`;
}

function setDrawer(open, restoreFocus = false) {
  applyDrawerState({
    drawer: document.getElementById('sideNav'),
    scrim: document.getElementById('scrim'),
    trigger: document.getElementById('menuBtn'),
  }, open, restoreFocus);
}

function syncSignInEntry() {
  const signedIn = !!getLiveAuthMeUserId();
  const link = document.getElementById('pikkSignInLink');
  if (link) link.hidden = signedIn;
  const profile = document.getElementById('headerProfile');
  if (profile) {
    const label = signedIn ? 'Profile' : 'Sign in / Profile';
    profile.setAttribute('aria-label', label);
    profile.title = label;
    const caption = profile.querySelector('.header-profile-label');
    if (caption) caption.textContent = signedIn ? 'Profile' : 'Sign in';
  }
}

function updateChrome(route) {
  syncSignInEntry();
  const path = route.path;
  const aiEntry = document.getElementById('pikkAiPlayerLink');
  if (aiEntry) aiEntry.hidden = path === '/ai-hub' || path === '/home';
  buildTabbar();
  markActiveTab(document.getElementById('tabbar'), path);
  document.querySelectorAll('#sideNav a').forEach((a) => {
    const href = a.getAttribute('href') || '';
    a.classList.toggle('on', href === '#' + path || href === '#' + route.raw);
  });
  // Accordion: keep the category that owns the active route open (one at a time)
  const activeHref = '#' + path;
  const activeRaw = '#' + route.raw;
  document.querySelectorAll('#sideNav .drawer-group').forEach((g) => {
    const match = [...g.querySelectorAll('a')].some(
      (a) => a.getAttribute('href') === activeHref || a.getAttribute('href') === activeRaw
    );
    g.classList.toggle('open', match);
    g.classList.toggle('has-active', match);
    const btn = g.querySelector('.drawer-cat');
    if (btn) btn.setAttribute('aria-expanded', match ? 'true' : 'false');
  });
  /* t290u/t291u — Messages always in Sign-in slot (tierPill removed from HTML).
   * Sign in lives on Profile (#/profile) only. Signed-out Messages → #/messages. */
  const headerMsg = document.getElementById('headerMsg');
  if (headerMsg) headerMsg.hidden = false;
  if (getState().user && !isMessagesApiConfigured()) {
    try {
      ensureDemoUnreadMessages();
    } catch (_) {
      /* demo seed best-effort */
    }
  }
  refreshHeaderMsgBadge();
}

/** t290u/t291u · header Messages unread badge (Messages always visible) */
function paintHeaderMsgBadge(unread) {
  const badge = document.getElementById('headerMsgBadge');
  const link = document.getElementById('headerMsg');
  if (!badge || !link) return;
  if (unread > 0) {
    const n = unread > 99 ? '99+' : String(unread);
    badge.textContent = n;
    badge.hidden = false;
    link.setAttribute('aria-label', `Messages, ${unread} unread`);
  } else {
    badge.textContent = '';
    badge.hidden = true;
    link.setAttribute('aria-label', 'Messages');
  }
}

function refreshHeaderMsgBadge() {
  if (isMessagesApiConfigured() && getState().user?.authSource === 'backend') {
    messagesApi.unreadCount()
      .then((data) => paintHeaderMsgBadge(Number(data?.unread || 0)))
      .catch(() => paintHeaderMsgBadge(0));
    return;
  }
  let unread = 0;
  try {
    unread = getUnreadMessageCount();
  } catch (_) {
    unread = 0;
  }
  paintHeaderMsgBadge(unread);
}

function render(route) {
  // Route changes always dismiss the drawer without stealing focus from navigation.
  setDrawer(false);
  const app = document.getElementById('app');
  const entry = ROUTES[route.path];
  const html = entry ? entry.render(route) : renderNotFound(route.path);
  app.innerHTML = html;
  rewriteAssetUrls(app);
  entry?.bind?.(app);
  decoratePlayCounts(app);
  updateChrome(route);
  updateRouteIdentity(route, app, document.getElementById('pikkRouteAnnouncer'));
  onRouteForPlayer(route.path);
  window.scrollTo(0, 0);
  // Vault deep-link
  if ((route.path === '/music' || route.path === '/vault') && (location.hash.includes('vault') || route.path === '/vault')) {
    setTimeout(() => document.getElementById('vault')?.scrollIntoView({ behavior: 'smooth' }), 50);
  }
  // Creator sell apply deep-link (#/pricing?focus=sell → #creator-sell)
  if (route.path === '/pricing' && (location.hash.includes('focus=sell') || location.hash.includes('creator-sell'))) {
    setTimeout(() => document.getElementById('creator-sell')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }
  // Gift coins deep-link (#/wallet#wallet-coins or ?section=coins)
  if (
    route.path === '/wallet' &&
    (route.elementId === 'wallet-coins' ||
      route.query.section === 'coins' ||
      location.hash.includes('wallet-coins'))
  ) {
    setTimeout(() => document.getElementById('wallet-coins')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }
  // t209u · bottom Go Live → start-stream card
  if (route.path === '/live' && (route.query.go === '1' || route.elementId === 'live-go' || location.hash.includes('go=1'))) {
    setTimeout(() => document.getElementById('live-go')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }
}



function hideSplash() {
  // Design/QA: ?holdSplash=1 keeps official logo splash visible for screenshots
  if (new URLSearchParams(location.search).has('holdSplash')) return;
  const splash = document.getElementById('splash');
  if (!splash || splash.classList.contains('hide')) return;
  splash.classList.add('hide');
  markSplash();
  setTimeout(() => splash.remove(), SPLASH_FADE_MS);
}

/** §19 t178u — play tuning-fork chime once; swallow autoplay blocks. */
function playSplashChime() {
  if (!getSettings().splashChime) return;
  const el = document.getElementById('splashChime');
  if (!el) return;
  const tryPlay = () => {
    const p = el.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  };
  tryPlay();
  // Unlock on first gesture if browser blocked autoplay
  const unlock = () => {
    tryPlay();
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('keydown', unlock);
  };
  window.addEventListener('pointerdown', unlock, { once: true });
  window.addEventListener('keydown', unlock, { once: true });
}


/** §17 Build call-site bridge — Media Links owns player.js. Anyone may:
 *   dispatchEvent(new CustomEvent('dbs:interrupt-music', { detail: { reason: 'live'|'video'|'route' } }))
 *   dispatchEvent(new CustomEvent('dbs:resume-music', { detail: { reason: 'live'|'video' } }))
 * Do NOT fire on track skip/prev or Open Spotify/Apple/YTM (#spOpen).
 */
function wireMusicInterruptBridge() {
  window.addEventListener('dbs:interrupt-music', (e) => {
    const reason = e?.detail?.reason || 'route';
    pauseDbsPlayer(reason);
  });
  window.addEventListener('dbs:resume-music', (e) => {
    const reason = e?.detail?.reason;
    if (reason === 'live') notifyLiveClosed();
    else if (reason === 'video') notifyVideoIdle();
    else resumeDbsPlayerIfAllowed(reason);
  });
}

/** t212u · Messages unread badge: store markThreadRead → refresh tabbar */
/** Repaint mounted read-only membership status nodes when the server membership state changes. */
function wireMembershipStatus() {
  window.addEventListener(MEMBERSHIP_EVENT, (e) => {
    try { paintMembershipStatus(document, e.detail); } catch (_) { /* page may not show membership */ }
  });
}

function wireMessagesUnreadBadge() {
  window.addEventListener('dbs:messages-unread', () => {
    try {
      refreshTabBadges();
    } catch (_) {
      /* tabbar may not be mounted yet */
    }
  });
}


async function boot() {
  // Do not use a #app anchor: PIKK uses the URL hash for routing.
  document.getElementById('pikkSkipContent')?.addEventListener('click', () => {
    document.getElementById('app')?.focus();
  });
  ensureDemoPosts();
  rewriteAssetUrls(document);
  buildTabbar();
  buildDrawer();
  initDbsPlayer();
  wireMusicInterruptBridge();
  wireMessagesUnreadBadge();
  wireMembershipStatus();

  document.getElementById('menuBtn').addEventListener('click', () => setDrawer(true));
  document.getElementById('scrim').addEventListener('click', () => setDrawer(false, true));
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !document.getElementById('sideNav')?.classList.contains('open')) return;
    event.preventDefault();
    setDrawer(false, true);
  });
  document.getElementById('sideNav').addEventListener('click', (e) => {
    const cat = e.target.closest('.drawer-cat');
    if (cat) {
      e.preventDefault();
      const group = cat.closest('.drawer-group');
      const willOpen = !group.classList.contains('open');
      document.querySelectorAll('#sideNav .drawer-group').forEach((g) => {
        const open = willOpen && g === group;
        g.classList.toggle('open', open);
        const b = g.querySelector('.drawer-cat');
        if (b) b.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      return;
    }
    if (e.target.closest('a')) setDrawer(false);
  });
  document.getElementById('notifBtn').addEventListener('click', () => {
    location.hash = '/notifications';
  });

  onLiveAuthChange(syncSignInEntry);
  await restoreBackendSession();
  syncSignInEntry();
  onRoute(render);
  startRouter();

  // Splash §19 t178u: official logo + tuning fork · hold 5s (t393u) when shown.
  // Subsequent visits skip via shouldShowSplash(); ?holdSplash=1 for evidence.
  applyAppearance();
  if ((!shouldShowSplash() || !getSettings().showSplash) && !new URLSearchParams(location.search).has('holdSplash')) {
    const splash = document.getElementById('splash');
    if (splash) splash.remove();
  } else {
    // t407u: chime synced to the cursor click on the play button
    setTimeout(() => playSplashChime(), SPLASH_CLICK_MS);
    let done = false;
    const ready = () => {
      if (done) return;
      done = true;
      hideSplash();
    };
    // Fixed 5s hold (t393u) from boot (user ask t178u); same as safety max.
    setTimeout(ready, SPLASH_HOLD_MS);
  }
}

boot();

// Coming Soon / Planned tiles: tapping shows an honest "Coming Soon" toast instead of doing nothing.
const COMING_SOON_SELECTOR = '.pikk-menu-planned, .pikk-create-tile-planned, .drawer-soon, .pikk-notif-planned, [data-coming-soon]';
function comingSoonToast(el) {
  const title = (el.querySelector('.pikk-menu-title, strong')?.textContent || el.firstChild?.textContent || '').trim();
  toast(title ? `${title} · Coming Soon` : 'Coming Soon');
}
document.addEventListener('click', (e) => {
  const el = e.target.closest?.(COMING_SOON_SELECTOR);
  if (el) { e.preventDefault(); comingSoonToast(el); }
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const el = e.target.closest?.(COMING_SOON_SELECTOR);
  if (el) { e.preventDefault(); comingSoonToast(el); }
});
new MutationObserver(() => {
  document.querySelectorAll(COMING_SOON_SELECTOR).forEach((el) => {
    if (!el.hasAttribute('tabindex')) { el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button'); }
  });
}).observe(document.body, { childList: true, subtree: true });

// t347u: a story-rail open counts as one story view (same shared counter; impressions never count).
document.addEventListener('click', (e) => {
  const c = e.target.closest?.('.pikk-home-circle-strip .pikk-home-circle');
  if (c) recordPlay('story:' + (c.getAttribute('href') || c.textContent.trim()), { kind: 'story', opened: true, source: c.closest('[data-promoted]') ? 'promote' : 'organic' });
});
