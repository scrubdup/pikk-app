import { PIKK_GAMES } from './games/arcade-catalog.js';
import { ICONS, esc } from './ui.js';
// Shared navigation catalogue: drawer, bottom menus and directory.
const groups = {
  "videos": [
    {
      "title": "Watch & discover",
      "items": [
        {
          "title": "Video Feed",
          "href": "#/videos",
          "detail": "Watch and discover videos",
          "icon": "▶"
        },
        {
          "title": "Shorts & Reels",
          "href": "#/shorts",
          "detail": "Browse short-form clips",
          "icon": "▣"
        },
        {
          "title": "24/7 Viral Live",
          "href": "#/viral-live",
          "detail": "Rotating viral clips · preview",
          "icon": "◉"
        },
        {
          "title": "Live Rooms",
          "href": "#/live",
          "detail": "Live room directory · TEST MODE",
          "icon": "●"
        },
        {
          "title": "Spotlight",
          "href": "#/spotlight",
          "detail": "Featured creators · preview",
          "icon": "✦"
        }
      ]
    },
    {
      "title": "Watch together",
      "items": [
        {
          "title": "PIKK Watch Parties",
          "detail": "Planned · authorized shared viewing",
          "icon": "explore"
        },
        {
          "title": "Premieres",
          "detail": "Video premieres · Coming Soon",
          "icon": "▶"
        }
      ]
    }
  ],
  "connect": [
    {
      "title": "Start here",
      "items": [
        {
          "title": "Connect",
          "href": "#/connect",
          "detail": "Discover people and communities",
          "icon": "♧"
        },
        {
          "title": "PIKK Directory",
          "href": "#/directory",
          "detail": "All sections and planned features",
          "icon": "▤"
        }
      ]
    },
    {
      "title": "People & communication",
      "items": [
        {
          "title": "Messages",
          "href": "#/messages",
          "detail": "Open your messages",
          "icon": "✉"
        },
        {
          "title": "Random Chat",
          "href": "#/connect#connect-random-chat",
          "detail": "Preview only · real matching unavailable",
          "icon": "◉"
        },
        {
          "title": "Party Line",
          "href": "#/party-line",
          "detail": "State room directory · voice/video connection pending",
          "icon": "☎"
        },
        {
          "title": "Group Video Rooms",
          "href": "#/multiguest",
          "detail": "Existing multi-guest room preview",
          "icon": "live"
        },
        {
          "title": "City Connect",
          "detail": "City-based rooms · Coming Soon",
          "icon": "⌂"
        },
        {
          "title": "PIKK Crew",
          "href": "#/crew",
          "detail": "Private story list · TEST MODE",
          "icon": "◎"
        },
        {
          "title": "Favorites",
          "href": "#/favorites",
          "detail": "People who rank first · TEST MODE",
          "icon": "★"
        },
        {
          "title": "Fan Clubs",
          "href": "#/fanclubs",
          "detail": "Creator fan clubs · TEST MODE",
          "icon": "♛"
        },
        {
          "title": "PIKK Friendship Match",
          "detail": "Planned · non-dating friendship matching",
          "icon": "explore"
        }
      ]
    },
    {
      "title": "Communities & conversations",
      "items": [
        {
          "title": "Girl Talk",
          "href": "#/girl-talk",
          "detail": "Protected adult women’s directory",
          "icon": "♡"
        },
        {
          "title": "Men’s Room",
          "href": "#/mens-room",
          "detail": "Protected adult men’s directory",
          "icon": "♧"
        },
        {
          "title": "PIKK Talk",
          "href": "#/talk",
          "detail": "Short text posts and community news discussions",
          "icon": "explore"
        },
        {
          "title": "Posts",
          "href": "#/posts",
          "detail": "General text and media posts",
          "icon": "explore"
        },
        {
          "title": "PIKK Communities",
          "href": "#/communities",
          "detail": "Topic discussions, polls, votes and replies · TEST MODE",
          "icon": "#"
        },
        {
          "title": "PIKK Lounge",
          "href": "#/community",
          "detail": "Community area · preview",
          "icon": "chat"
        },
        {
          "title": "Topic Discussions",
          "href": "#/topics",
          "detail": "Browse all available discussions",
          "icon": "explore"
        },
        {
          "title": "My Interests",
          "href": "#/interests",
          "detail": "Private preferences",
          "icon": "explore"
        },
        {
          "title": "PIKK Saved Posts",
          "href": "#/topics?feed=saved",
          "detail": "Private saved posts",
          "icon": "explore"
        },
        {
          "title": "PIKK Polls",
          "href": "#/polls",
          "detail": "Persistent polls · TEST MODE",
          "icon": "explore"
        },
        {
          "title": "PIKK Memories",
          "detail": "Planned · saved memories",
          "icon": "explore"
        }
      ]
    },
    {
      "title": "News, sports & culture",
      "items": [
        {
          "title": "PIKK News 24/7",
          "href": "#/talk?topic=news",
          "detail": "Community news discussions · verified live news planned",
          "icon": "explore"
        },
        {
          "title": "AI & Technology",
          "href": "#/ai-hub",
          "detail": "Coding, tools, prompts and AI discussions",
          "icon": "explore"
        },
        {
          "title": "PIKK Sports Central",
          "href": "#/topics?topic=sports",
          "detail": "Sports discussion · scores and fixtures planned",
          "icon": "explore"
        },
        {
          "title": "PIKK Events",
          "href": "#/topics?topic=events",
          "detail": "Community event discussions · tickets planned",
          "icon": "explore"
        },
        {
          "title": "World History",
          "href": "#/topics?topic=history",
          "detail": "Global history and notable people",
          "icon": "explore"
        },
        {
          "title": "Food & Recipes",
          "href": "#/topics?topic=cooking",
          "detail": "Cooking discussions · recipe library planned",
          "icon": "explore"
        },
        {
          "title": "Anime",
          "href": "#/topics?topic=anime",
          "detail": "Anime, manga and cosplay",
          "icon": "explore"
        },
        {
          "title": "Comics",
          "href": "#/topics?topic=comics",
          "detail": "Comic fan discussions",
          "icon": "explore"
        }
      ]
    },
    {
      "title": "Hobbies & lifestyles",
      "items": [
        {
          "title": "Car Culture",
          "href": "#/topics?topic=cars",
          "detail": "Cars, builds and restoration",
          "icon": "explore"
        },
        {
          "title": "Skateboarding",
          "href": "#/topics?topic=skateboarding",
          "detail": "Skater discussions",
          "icon": "explore"
        },
        {
          "title": "BMX",
          "href": "#/topics?topic=bmx",
          "detail": "BMX discussions",
          "icon": "explore"
        },
        {
          "title": "Dirt Bikes",
          "href": "#/topics?topic=dirt-bikes",
          "detail": "Dirt biking discussions",
          "icon": "explore"
        },
        {
          "title": "ATVs",
          "href": "#/topics?topic=atvs",
          "detail": "ATV discussions",
          "icon": "explore"
        },
        {
          "title": "Motorcycles",
          "href": "#/topics?topic=motorcycles",
          "detail": "Motorcycle discussions",
          "icon": "explore"
        },
        {
          "title": "Western Lifestyle",
          "href": "#/topics?topic=western-lifestyle",
          "detail": "Rodeo, ranching and country living",
          "icon": "explore"
        }
      ]
    },
    {
      "title": "Money, learning & opportunities",
      "items": [
        {
          "title": "Money Watch",
          "href": "#/money-watch",
          "detail": "Financial discussion directory",
          "icon": "$"
        },
        {
          "title": "Business Connect",
          "href": "#/topics?topic=business",
          "detail": "Business discussions",
          "icon": "explore"
        },
        {
          "title": "Financial Literacy",
          "href": "#/topics?topic=financial-literacy",
          "detail": "Community financial education discussion · structured lessons planned",
          "icon": "explore"
        },
        {
          "title": "PIKK Education",
          "href": "#/topics?topic=education",
          "detail": "Education discussions · courses planned",
          "icon": "explore"
        },
        {
          "title": "PIKK Opportunities",
          "href": "#/topics?topic=opportunities",
          "detail": "Community job, grant and freelance leads · applications planned",
          "icon": "explore"
        }
      ]
    }
  ],
  "dating": [
    {
      "title": "Dating & matches",
      "items": [
        {
          "title": "Discover Dating",
          "href": "#/dating",
          "detail": "Explore dating features · TEST MODE",
          "icon": "♡"
        },
        {
          "title": "Matches",
          "detail": "Mutual matches · Coming Soon",
          "icon": "♥"
        },
        {
          "title": "Liked You",
          "detail": "Who liked you · Coming Soon",
          "icon": "♡"
        }
      ]
    },
    {
      "title": "Safety & verification",
      "items": [
        {
          "title": "Age & ID Verification",
          "detail": "Verification settings · provider availability varies",
          "icon": "✓",
          "href": "#/verify-age"
        },
        {
          "title": "Safety Guidelines",
          "href": "#/guidelines",
          "detail": "Review community safety rules",
          "icon": "◇"
        },
        {
          "title": "Report & Block",
          "href": "#/shield",
          "detail": "PIKK Shield safety tools · TEST MODE",
          "icon": "⚑"
        }
      ]
    }
  ],
  "shop": [
    {
      "title": "Shop & marketplace",
      "items": [
        {
          "title": "PIKK Shop",
          "href": "#/shop",
          "detail": "Browse available products",
          "icon": "▤"
        },
        {
          "title": "Marketplace",
          "href": "#/marketplace",
          "detail": "Community listings · TEST MODE",
          "icon": "◇"
        },
        {
          "title": "Foreign X-Change",
          "href": "#/merch",
          "detail": "Official merchandise",
          "icon": "✦"
        },
        {
          "title": "Profile Shop",
          "href": "#/profile-shop",
          "detail": "Creator storefront · preview",
          "icon": "▦"
        },
        {
          "title": "PIKK Inspiration",
          "detail": "Planned · inspiration boards",
          "icon": "explore"
        },
        {
          "title": "PIKK Reviews",
          "href": "#/topics?topic=reviews",
          "detail": "Community product, music, food and game reviews · dedicated ratings planned",
          "icon": "explore"
        },
        {
          "title": "Beauty Booking",
          "detail": "Planned · appointments",
          "icon": "explore"
        }
      ]
    },
    {
      "title": "Purchases & payments",
      "items": [
        {
          "title": "Wallet",
          "href": "#/wallet",
          "detail": "Balance & activity · TEST MODE",
          "icon": "◎"
        },
        {
          "title": "Payments",
          "href": "#/payments",
          "detail": "Payments hub · TEST MODE",
          "icon": "merch"
        },
        {
          "title": "Donate",
          "href": "#/donate",
          "detail": "PIKK goal · TEST MODE",
          "icon": "heart"
        },
        {
          "title": "Orders & Shipping",
          "detail": "Order tracking · Coming Soon",
          "icon": "⛟"
        },
        {
          "title": "Refunds",
          "detail": "Returns & disputes · Coming Soon",
          "icon": "↺"
        }
      ]
    }
  ]
};
groups.connect.push({"title":"PIKK content hubs","items":[{"title":"Democrats vs. Republicans","href":"#/topics?topic=politics-democrats-vs-republicans","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"Democratic Discussion","href":"#/topics?topic=politics-democrats","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"Republican Discussion","href":"#/topics?topic=politics-republicans","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"Independent & Moderate Discussion","href":"#/topics?topic=politics-independents","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"Bipartisan Debates","href":"#/topics?topic=politics-debates","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"Conspiracy & Mysteries","href":"#/topics?topic=entertainment-mysteries","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"True Crime & Murder Documentaries","href":"#/topics?topic=entertainment-true-crime","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"PIKK Beauty Studio","href":"#/topics?topic=beauty-tutorials","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"PIKK Courtroom","href":"#/topics?topic=talk-courtroom","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"PIKK History","href":"#/topics?topic=history","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"PIKK Science","href":"#/topics?topic=science-discoveries","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"PIKK Spirituality","href":"#/topics?topic=talk-spirituality","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"PIKK Relationship Court","href":"#/topics?topic=talk-relationship-court","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"PIKK Storytime","href":"#/topics?topic=talk-storytime","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"PIKK DIY","href":"#/topics?topic=home-and-lifestyle-diy","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"},{"title":"PIKK Cooking","href":"#/topics?topic=cooking-classes","detail":"Community discussions · dedicated media and live programming planned","icon":"explore"}]});
const gameTiles=PIKK_GAMES.map(game=>({title:game.name,...(game.href?{href:game.href}:{}),detail:game.href?'Fighting game · development preview':game.description+' · planned',icon:'game'}));
export const SECTION_MENU_GROUPS=Object.freeze({
 videos:groups.videos, connect:groups.connect, dating:groups.dating,
 games:[
 {title:'PIKK Arcade & games',items:[{title:'PIKK Arcade',href:'#/games',detail:'View the full game collection · preview',icon:'game'},...gameTiles]},
 {title:'Battles, challenges & rewards',items:[{"title":"Roast Arena","href":"#/roast-arena","detail":"Roast battles · preview","icon":"🔥"},{"title":"PIKK Battles","href":"#/battles","detail":"Streamer vs streamer · audience votes decide · TEST MODE","icon":"⚔"},{"title":"Missions & PIKK Challenges","href":"#/missions","detail":"Daily missions · TEST MODE","icon":"★"},{"title":"Loyalty Rewards","href":"#/loyalty","detail":"Play Chips & rewards · no cash value","icon":"◆"}]},
 {title:'Gaming fan communities (discussions, not external games)',items:[{"title":"Gaming Community","href":"#/topics?topic=gaming","detail":"Gaming discussions by genre","icon":"explore"},{"title":"Pokémon Fans","href":"#/topics?topic=pokemon","detail":"Collecting and game discussions","icon":"explore"}]}
 ],shop:groups.shop
});
export const SECTION_MENU_ITEMS=Object.freeze(Object.fromEntries(Object.entries(SECTION_MENU_GROUPS).map(([key,list])=>[key,list.flatMap(g=>g.items)])));
const MENU_ICON_KEYS = Object.freeze({
  'Video Feed': 'videos', 'Shorts & Reels': 'videos', 'Posts': 'posts', 'Upload Video': 'videos',
  'Connect': 'profile', 'PIKK Communities': 'chat', 'Communities': 'chat', 'Messages': 'msg', 'Random Chat': 'camera', 'Multistream': 'live',
  'Discover Dating': 'heart', 'My Profile': 'profile', 'Safety Guidelines': 'heart',
  'PIKK Arcade': 'game', 'PIKK Speed': 'game', 'PIKK Blackjack': 'game', 'PIKK Slots': 'game', 'PIKK Poker': 'game', 'PIKK Spades': 'game', 'PIKK Dominoes': 'game', 'PIKK Chess': 'game', 'PIKK Clash': 'game', 'PIKK Knockout': 'game', 'PIKK Playground': 'game', 'PIKK Bowling': 'game', 'PIKK Pickleball': 'game', 'PIKK Pool': 'game', 'PIKK Cup Pong': 'game', 'Block Wars': 'game',
  '24/7 Viral Live': 'live', 'Spotlight': 'videos', 'Clippers': 'videos', 'Stories': 'camera', 'Premieres': 'videos',
  'Explore': 'explore', 'Live Rooms': 'live', 'Fan Clubs': 'heart', 'Party Line': 'chat', 'Notifications': 'msg', 'City Connect': 'explore', 'Events': 'explore',
  'Matches': 'heart', 'Liked You': 'heart', 'Age & ID Verification': 'profile', 'Report & Block': 'heart',
  'Roast Arena': 'game', 'PIKK Battles': 'live', 'Missions': 'game', 'Loyalty Rewards': 'game',
  'Profile Shop': 'merch', 'Wallet': 'merch', 'Sell on PIKK': 'merch', 'Orders & Shipping': 'merch', 'Refunds': 'merch',
  'PIKK Shop': 'merch', 'Marketplace': 'merch', 'Foreign X-Change': 'merch', 'Creator Pricing': 'posts',
});

const IDS = { videos: 'pikkVideosMenu', connect: 'pikkConnectMenu', dating: 'pikkDatingMenu', games: 'pikkGamesMenu', shop: 'pikkShopMenu' };

export function closeSectionMenus(restoreFocus = false) {
  for (const [name, id] of Object.entries(IDS)) {
    const panel = document.getElementById(id);
    if (!panel || panel.hidden) continue;
    panel.hidden = true;
    const trigger = document.querySelector(`#tabbar a[href="#/${name}"]`);
    trigger?.setAttribute('aria-expanded', 'false');
    if (restoreFocus) trigger?.focus();
  }
}

export function toggleSectionMenu(name, trigger) {
  if (!Object.hasOwn(SECTION_MENU_ITEMS, name)) return;
  const id = IDS[name];
  let panel = document.getElementById(id);
  if (!panel) {
    panel = document.createElement('div');
    panel.id = id;
    panel.className = 'pikk-create-overlay';
    panel.hidden = true;
    // All labels and URLs are fixed, audited developer literals; no untrusted HTML.
    panel.innerHTML = `<div class="pikk-create-sheet" role="dialog" aria-modal="true" aria-labelledby="${id}Title">
      <div class="pikk-create-head"><strong id="${id}Title">${name[0].toUpperCase() + name.slice(1)} on PIKK</strong><button type="button" class="btn ghost" data-section-close aria-label="Close ${name} menu">✕</button></div>
      ${SECTION_MENU_GROUPS[name].map(group=>`<section class="pikk-create-menu-group" aria-label="${esc(group.title)}"><h3>${esc(group.title)}</h3><div class="pikk-create-options pikk-create-grid">${group.items.map(item=>{const inner=`<span class="pikk-menu-icon" aria-hidden="true">${ICONS[MENU_ICON_KEYS[item.title] || item.icon || 'explore'] || ICONS.explore}</span><strong class="pikk-menu-title">${esc(item.title)}</strong><small>${esc(item.detail)}</small>`;return item.href?`<a class="pikk-create-tile" href="${esc(item.href)}">${inner}</a>`:`<div class="pikk-create-tile pikk-menu-planned" aria-disabled="true">${inner}</div>`;}).join('')}</div></section>`).join('')}
      <button type="button" class="pikk-menu-cancel" data-section-close>Cancel</button>
      <p class="muted" style="font-size:11px;margin:10px 0 0">TEST MODE · Production features are not enabled until secure services are available.</p>
    </div>`;
    document.body.appendChild(panel);
    panel.addEventListener('click', event => {
      if (event.target === panel || event.target.closest('[data-section-close]')) closeSectionMenus(true);
      else if (event.target.closest('.pikk-create-options a')) closeSectionMenus();
    });
    document.addEventListener('keydown', event => {
      if (panel.hidden) return;
      if (event.key === 'Escape') { event.preventDefault(); closeSectionMenus(true); return; }
      if (event.key !== 'Tab') return;
      const focusable = [...panel.querySelectorAll('button:not([disabled]), a[href]')];
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (!first) { event.preventDefault(); return; }
      if (!panel.contains(document.activeElement)) { event.preventDefault(); (event.shiftKey ? last : first).focus(); }
      else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    window.addEventListener('hashchange', () => closeSectionMenus());
  }
  const opening = panel.hidden;
  closeSectionMenus();
  const music = document.getElementById('pikkMusicMenu');
  if (music && !music.hidden) {
    music.hidden = true;
    document.querySelector('#tabbar a[href="#/music"]')?.setAttribute('aria-expanded', 'false');
  }
  const create = document.getElementById('pikkCreateMenu');
  if (create && !create.hidden) {
    create.hidden = true;
    document.querySelector('#tabbar a[href="#/create"]')?.setAttribute('aria-expanded', 'false');
  }
  panel.hidden = !opening;
  trigger?.setAttribute('aria-expanded', String(opening));
  if (opening) panel.querySelector('[data-section-close]')?.focus();
  else trigger?.focus();
}
