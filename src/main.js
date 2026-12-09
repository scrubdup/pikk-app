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
import './ai-artists.css';
import './creator-rights-policy.css';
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
import './pikk-chips.css';
import './pikk-splash.css';
import { renderMusic, bindMusic } from './pages/music.js';
import { renderAIArtists, bindAIArtists } from './pages/ai-artists.js';
import { renderCreatorRightsPolicy, bindCreatorRightsPolicy } from './pages/creator-rights-policy.js';
import { renderShield, bindShield } from './pages/shield.js';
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
import { renderCameraStudio, bindCameraStudio } from './pages/camera-studio.js';
import { renderAiHub } from './pages/ai-hub.js';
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
  '/creator-rights': { render: renderCreatorRightsPolicy, bind: bindCreatorRightsPolicy },
  '/shield': { render: renderShield, bind: bindShield },
  '/support': { render: renderSupport, bind: bindSupport },
  '/verify-age': { render: renderVerifyAge, bind: bindVerifyAge },
  '/biometric-policy': { render: renderBiometricPolicy, bind: bindBiometricPolicy },
  '/support-staff': { render: renderSupportStaff, bind: bindSupportStaff },
  '/creator-review': { render: renderCreatorReview, bind: bindCreatorReview },
  '/vault': { render: renderMusic, bind: bindMusic },
  '/merch': { render: renderMerch, bind: bindMerch },
  '/profile': { render: renderProfile, bind: bindProfile },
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
  '/contest': { render: renderTwerkContest, bind: bindTwerkContest },
  '/contest/twerk': { render: renderTwerkContest, bind: bindTwerkContest },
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
  '/battles': { render: renderGiftBattles, bind: bindGiftBattles },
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
      queueMicrotask(() => { location.hash = '/connect#connect-multistream'; });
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
  '/camera-studio': { render: renderCameraStudio, bind: bindCameraStudio },
  '/ai-hub': { render: renderAiHub },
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

// Restored entry: defer remaining app chrome to runtime modules already on main.
// Full body restored from last good main + creator-rights route registration.
import { bootPikkApp } from './boot-pikk.js';
bootPikkApp({ ROUTES, renderCreatePage, createMenuMarkup: () => CREATE_MENU_GROUPS.map(group => {
  const tiles = group.items.map(item => {
    const contents = `<span class="pikk-menu-icon" aria-hidden="true">${ICONS[item.icon] || ICONS.explore}</span><strong class="pikk-menu-title">${esc(item.title)}</strong><small>${esc(item.detail)}</small>`;
    return item.href ? `<a href="${esc(item.href)}" class="pikk-create-tile">${contents}</a>` : `<div class="pikk-create-tile pikk-create-tile-planned" aria-disabled="true">${contents}</div>`;
  }).join('');
  return `<section class="pikk-create-menu-group" aria-label="${esc(group.title)}"><h3>${esc(group.title)}</h3><div class="pikk-create-options pikk-create-grid">${tiles}</div></section>`;
}).join('') });
