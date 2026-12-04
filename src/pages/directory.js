import { shellPage, esc } from '../ui.js';
export const DIRECTORY_GROUPS = Object.freeze([
  {
    "title": "Communities & conversations",
    "items": [
      [
        "Girl Talk",
        "#/girl-talk",
        "Protected directory"
      ],
      [
        "Men’s Room",
        "#/mens-room",
        "Protected adult men’s directory"
      ],
      [
        "Money Watch",
        "#/money-watch",
        "Separate financial discussion hub"
      ],
      [
        "PIKK Talk",
        "#/posts",
        "Current short-post feed · dedicated Talk hub planned"
      ],
      [
        "PIKK News 24/7",
        null,
        "Planned · news sources and live discussions"
      ],
      [
        "PIKK Sports Central",
        "#/topics?topic=sports",
        "Sports discussion · scores and fixtures planned"
      ],
      [
        "PIKK Friendship Match",
        null,
        "Planned · non-dating friendship matching"
      ],
      [
        "My Interests",
        "#/interests",
        "Private preferences"
      ],
      [
        "Topic Discussions",
        "#/topics",
        "Browse all available discussions"
      ],
      [
        "PIKK Messages",
        "#/messages",
        "Your conversations"
      ]
    ]
  },
  {
    "title": "Interests & lifestyles",
    "items": [
      [
        "Gaming Community",
        "#/topics?topic=gaming",
        "Gaming discussions by genre"
      ],
      [
        "Anime",
        "#/topics?topic=anime",
        "Anime, manga and cosplay"
      ],
      [
        "Comics",
        "#/topics?topic=comics",
        "Comic fan discussions"
      ],
      [
        "Pokémon Fans",
        "#/topics?topic=pokemon",
        "Collecting and game discussions"
      ],
      [
        "Car Culture",
        "#/topics?topic=cars",
        "Cars, builds and restoration"
      ],
      [
        "Skateboarding",
        "#/topics?topic=skateboarding",
        "Skater discussions"
      ],
      [
        "BMX",
        "#/topics?topic=bmx",
        "BMX discussions"
      ],
      [
        "Dirt Bikes",
        "#/topics?topic=dirt-bikes",
        "Dirt biking discussions"
      ],
      [
        "ATVs",
        "#/topics?topic=atvs",
        "ATV discussions"
      ],
      [
        "Motorcycles",
        "#/topics?topic=motorcycles",
        "Motorcycle discussions"
      ],
      [
        "Western Lifestyle",
        "#/topics?topic=western-lifestyle",
        "Rodeo, ranching and country living"
      ],
      [
        "Food & Recipes",
        "#/topics?topic=cooking",
        "Cooking discussions · recipe library planned"
      ],
      [
        "Beauty Booking",
        null,
        "Planned · appointments"
      ],
      [
        "World History",
        "#/topics?topic=history",
        "Global history and notable people"
      ],
      [
        "PIKK Inspiration",
        null,
        "Planned · inspiration boards"
      ]
    ]
  },
  {
    "title": "Shopping, career & learning",
    "items": [
      [
        "PIKK Shop",
        "#/shop",
        "Current shop"
      ],
      [
        "PIKK Marketplace",
        "#/marketplace",
        "Existing marketplace preview · local listings planned"
      ],
      [
        "PIKK Talent Connect",
        null,
        "Planned · talent and professional portfolios"
      ],
      [
        "PIKK Opportunities",
        null,
        "Planned · jobs, grants and scholarships"
      ],
      [
        "PIKK Education",
        "#/topics?topic=education",
        "Education discussions · courses planned"
      ],
      [
        "Financial Literacy",
        null,
        "Planned · financial literacy lessons in Money Watch"
      ],
      [
        "Business Connect",
        "#/topics?topic=business",
        "Business discussions"
      ],
      [
        "PIKK Creator Studio",
        null,
        "Planned · production creator tools"
      ]
    ]
  },
  {
    "title": "Entertainment & activity",
    "items": [
      [
        "PIKK Events",
        null,
        "Planned · events and tickets"
      ],
      [
        "PIKK Podcasts",
        "#/topics?topic=podcasts",
        "Podcast discussion · channel publishing planned"
      ],
      [
        "PIKK Watch Parties",
        null,
        "Planned · authorized shared viewing"
      ],
      [
        "PIKK Reviews",
        null,
        "Planned · review hub"
      ],
      [
        "PIKK Challenges",
        "#/missions",
        "Existing missions preview"
      ],
      [
        "PIKK Polls",
        "#/communities",
        "Existing community preview"
      ],
      [
        "PIKK Memories",
        null,
        "Planned · saved memories"
      ],
      [
        "PIKK Translation",
        null,
        "Planned · translation"
      ],
      [
        "PIKK Rewards",
        "#/loyalty",
        "Existing loyalty preview"
      ],
      [
        "PIKK Saved Posts",
        "#/topics?feed=saved",
        "Private saved posts"
      ]
    ]
  }
]);
export function renderDirectory(){
  const grid = DIRECTORY_GROUPS.map(group=>`<section class="card directory-group"><h2>${esc(group.title)}</h2>
    <div class="directory-grid">${group.items.map(([title,href,detail])=>{
      const content=`<strong>${esc(title)}</strong><small>${esc(detail)}</small>`;
      return href ? `<a class="btn ghost directory-tile" href="${esc(href)}">${content}</a>` :
        `<span class="btn ghost directory-tile directory-planned" aria-disabled="true">${content}</span>`;
    }).join('')}</div></section>`).join('');
  return shellPage('PIKK Directory',`<section id="pikkDirectory" aria-label="All PIKK sections">
    <p>Find your section. Available pages and discussion topics open directly; planned features are marked and cannot be opened yet.</p>${grid}
    <a class="btn ghost" href="#/connect">Back to Connect</a></section>`);
}
