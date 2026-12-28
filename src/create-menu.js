// Approved creator actions. A link is present only when an actual existing route opens a relevant workflow.
// Future-only tools render as visible, non-clickable Planned tiles, never as misleading links.
export const CREATE_MENU_GROUPS = Object.freeze([
  // Owner-approved primary sheet (docs/owner-requirements/APPROVED_VISUAL_REFERENCES/04_actual_create_menu.jpeg).
  { title: 'Create on PIKK', items: [
    { title: 'Post Photos', href: '#/posts?type=picture', detail: 'Add photos · TEST MODE', icon: 'camera' },
    { title: 'Story', href: '#/story', detail: 'Everyone or Crew · TEST MODE', icon: 'camera' },
    { title: 'Shorts / Reels', href: '#/posts?type=short', detail: 'Short video · TEST MODE', icon: 'videos' },
    { title: 'Upload Video', href: '#/posts?type=video', detail: 'Long video · TEST MODE', icon: 'videos' },
    { title: 'Create Post', href: '#/posts?type=text', detail: 'Text / poll / link · TEST MODE', icon: 'posts' },
    { title: 'Go Live', href: '#/live?go=1', detail: 'Start a stream · TEST MODE', icon: 'live' },
    { title: 'Upload Music', href: '#/music?view=upload', detail: 'Beat / song · planned', icon: 'music' },
    { title: 'Sell Something', href: '#/marketplace', detail: 'List a product · TEST MODE', icon: 'merch' },
    { title: 'Paid Content', href: '#/pricing', detail: 'Premium creator content · planned', icon: 'merch' },
  ]},
  ...[
  {
    "title": "Community creation",
    "items": [
      {
        "title": "Community Post",
        "detail": "Community-specific publishing · Planned",
        "icon": "chat"
      },
      {
        "title": "Create Poll",
        "href": "#/polls",
        "detail": "Create a persistent poll · activation pending",
        "icon": "posts"
      },
      {
        "title": "Create Community",
        "detail": "Community creation · Planned",
        "icon": "chat"
      },
      {
        "title": "Create Chatroom",
        "detail": "Room creation · Planned",
        "icon": "msg"
      },
      {
        "title": "Create Event",
        "detail": "Events · Planned",
        "icon": "explore"
      }
    ]
  },
  {
    "title": "Music & video production",
    "items": [
      { "title": "PIKK Edit Studio", "href": "#/edit-studio", "detail": "Local video editing and export", "icon": "videos" },
      { "title": "Camera Studio", "href": "#/camera-studio", "detail": "Local camera preview and original effects", "icon": "camera" },
      {
        "title": "Upload Song",
        "detail": "Song publishing · Planned",
        "icon": "music"
      },
      {
        "title": "Upload Album",
        "detail": "Album publishing · Planned",
        "icon": "music"
      },
      {
        "title": "Upload EP",
        "detail": "EP publishing · Planned",
        "icon": "music"
      },
      {
        "title": "Upload Beats",
        "detail": "Beat publishing · Planned",
        "icon": "music"
      },
      {
        "title": "Create Playlist",
        "detail": "Playlist creation · Planned",
        "icon": "music"
      },
      {
        "title": "Add to Vault",
        "detail": "Vault publishing · Planned",
        "icon": "music"
      },
      {
        "title": "Clippers",
        "href": "#/clippers",
        "detail": "Clip creators · TEST MODE",
        "icon": "videos"
      }
    ]
  },
  {
    "title": "Broadcast & sell",
    "items": [
      {
        "title": "Schedule Live",
        "detail": "Live scheduling · Planned",
        "icon": "live"
      },
      {
        "title": "PIKK Broadcast",
        "href": "#/restream",
        "detail": "Connect streaming platforms · TEST MODE; no live relay",
        "icon": "live"
      },
      {
        "title": "Seller Store",
        "detail": "Store creation · Planned",
        "icon": "merch"
      },
      {
        "title": "Exclusive Content",
        "detail": "Exclusive publishing · Planned",
        "icon": "heart"
      },
      {
        "title": "Creator Pricing",
        "href": "#/pricing?focus=sell",
        "detail": "Seller rules & apply · TEST MODE",
        "icon": "merch"
      }
    ]
  },
  {
    "title": "Creator tools & growth",
    "items": [
      {
        "title": "PIKK Creator Studio",
        "href": "#/creator-studio",
        "detail": "Camera, private media, music drafts and publishing tools",
        "icon": "explore"
      },
      {
        "title": "PIKK Talent Connect",
        "href": "#/topics?topic=talent",
        "detail": "Talent and collaboration discussions · portfolios and hiring planned",
        "icon": "explore"
      },
      {
        "title": "Creator Dashboard",
        "detail": "Dedicated creator dashboard · Planned",
        "icon": "profile"
      },
      {
        "title": "Manage Content",
        "detail": "Creator content management · Planned",
        "icon": "posts"
      },
      {
        "title": "Drafts",
        "detail": "Draft management · Planned",
        "icon": "posts"
      },
      {
        "href": "#/earnings",
        "detail": "Creator earnings · TEST MODE",
        "icon": "merch",
        "title": "Artist Earnings"
      },
      {
        "title": "Share & Earn",
        "href": "#/share",
        "detail": "Invite and share · TEST MODE",
        "icon": "profile"
      },
      {
        "title": "Refer & Earn",
        "href": "#/refer",
        "detail": "Referral program · TEST MODE",
        "icon": "profile"
      },
      {
        "title": "Artist Protection",
        "href": "#/shield",
        "detail": "PIKK Shield local rights drafts · TEST MODE",
        "icon": "music"
      },
      {
        "title": "AI Support",
        "detail": "Support assistant · Planned",
        "icon": "chat"
      }
    ]
  }
]
]);
export const CREATE_MENU_ITEMS = Object.freeze(CREATE_MENU_GROUPS.flatMap(group => group.items));
