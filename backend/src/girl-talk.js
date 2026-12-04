import { ApiError, json } from './http.js';
import { requireActive } from './auth.js';

// Directory only. Never expose private discussions through ordinary /posts.
// Age assurance comes from the server, account gender is self-declared (not ID-derived).
export const GIRL_TALK_CATEGORIES = Object.freeze([
  {
    "slug": "girl-talk",
    "name": "Girl Talk / Discussions",
    "description": "Everyday conversations, questions, anonymous advice (future), life goals and relationships."
  },
  {
    "slug": "trends-grwm",
    "name": "Girl Trends & GRWM",
    "description": "Trends, beauty routines, lifestyle and creator discussions."
  },
  {
    "slug": "makeup-skincare",
    "name": "Makeup & Skincare",
    "description": "Tutorials, product comparisons and routines."
  },
  {
    "slug": "hair",
    "name": "Hair & Hairstyles",
    "description": "Wigs, braids, natural hair, cuts, styles and care."
  },
  {
    "slug": "nails-lashes",
    "name": "Nails & Lashes",
    "description": "Styles, inspiration and product reviews."
  },
  {
    "slug": "fashion",
    "name": "Fashion & Luxury",
    "description": "Outfits, shoes, bags, fragrances and affordable alternatives."
  },
  {
    "slug": "health-wellness",
    "name": "Health & Wellness",
    "description": "General wellness, menstrual and menopause education, professionally reviewed resources."
  },
  {
    "slug": "fitness",
    "name": "Fitness & Movement",
    "description": "Strength, movement, recovery and wellbeing."
  },
  {
    "slug": "affirmations",
    "name": "Affirmations & Spirituality",
    "description": "Encouragement, prayer, confidence and personal growth."
  },
  {
    "slug": "tea",
    "name": "Daily Tea & Women in the News",
    "description": "Entertainment, entrepreneurs, educators, politics, relationships and verified news; distinguish fact from rumor."
  },
  {
    "slug": "relationships",
    "name": "Relationships & Marriage",
    "description": "Communication, dating, trust, marriage, breakups and personal development."
  },
  {
    "slug": "food-kitchen",
    "name": "Food & Kitchen",
    "description": "Traditional, trending and nourishing global recipes, shakes, juices and food reviews."
  },
  {
    "slug": "motherhood",
    "name": "Motherhood & Family",
    "description": "Pregnancy education, raising children, goals, substance-use and mental-health awareness, family support."
  },
  {
    "slug": "boss-women",
    "name": "Boss Women & Business",
    "description": "Careers, entrepreneurship, funding, scholarships and networking."
  },
  {
    "slug": "soft-life",
    "name": "Self-care & Every Life Stage",
    "description": "Young adulthood, single life, marriage, motherhood, divorce, and women over 40, 50 and 60."
  },
  {
    "slug": "shopping",
    "name": "Shopping & Reviews",
    "description": "Product comparisons, recommendations and deals."
  },
  {
    "slug": "documentaries",
    "name": "Documentaries & True Crime",
    "description": "Authorized viewing discussions, evidence-based true crime and clearly labeled theories."
  },
  {
    "slug": "sisterhood",
    "name": "Big Sister Mentorship",
    "description": "Adult mentorship, career, motherhood and relationship guidance."
  },
  {
    "slug": "opportunities",
    "name": "Women's Opportunity Center",
    "description": "Jobs, scholarships, grants, training and business opportunities."
  },
  {
    "slug": "support",
    "name": "Women's Support Center",
    "description": "Grief, healing, domestic abuse, addiction recovery and mental-health resources; not emergency care."
  },
  {
    "slug": "ask-the-girls",
    "name": "Ask the Girls",
    "description": "Community questions, advice and dilemmas."
  },
  {
    "slug": "game-night",
    "name": "Girls Game Night",
    "description": "Original group trivia, discussion games and competitions."
  },
  {
    "slug": "beauty-booking",
    "name": "Beauty & Style Appointments",
    "description": "Discover hair, makeup and beauty service topics; appointment booking is a separate future feature."
  },
  {
    "slug": "nightlife",
    "name": "Brunch, Nightlife & Deals",
    "description": "Restaurant, brunch, venue, food and lifestyle discussion topics."
  },
  {
    "slug": "dancer-community",
    "name": "Exotic Dancer Work Experiences",
    "description": "Adults-only professional safety, workplace experiences and venue recommendations; no explicit content."
  },
  {
    "slug": "wellness-tracker",
    "name": "Personal Wellness Tracker",
    "description": "Private cycle, pregnancy, mood and goal tracking; tracker itself is not enabled."
  }
].map(Object.freeze));

export async function girlTalkEligibility(env, ctx) {
  const s = requireActive(ctx);
  const row = await env.DB.prepare('SELECT gender,age_verified_18 FROM users WHERE id=? AND disabled_at IS NULL AND banned_at IS NULL').bind(s.user.id).first();
  if (!row) return { isEligible:false, reason:'account_unavailable' };
  if (!s.user.email_verified) return { isEligible:false, reason:'email_verification_required' };
  if (row.gender !== 'female') return { isEligible:false, reason:'not_eligible' };
  if (row.age_verified_18 !== 1) return { isEligible:false, reason:'age_verification_required' };
  return { isEligible:true, reason:null };
}
export async function girlTalkRoute(env, ctx, method, path) {
  const p = path.startsWith('/api/') ? path.slice(4) : path;
  if (method !== 'GET' || !['/girl-talk/eligibility','/girl-talk/categories'].includes(p)) return null;
  const access = await girlTalkEligibility(env,ctx);
  if (p.endsWith('/eligibility')) return json(200,access);
  if (!access.isEligible) throw new ApiError(403,'girl_talk_access_denied','Girl Talk access is restricted');
  return json(200,{categories:GIRL_TALK_CATEGORIES, capabilities:{directory:true,privatePosts:false,privateChat:false,voiceRooms:false,wellnessTracker:false,booking:false}});
}
