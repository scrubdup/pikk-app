import { ApiError, json } from './http.js';
import { privateCommunityEligibility } from './private-community.js';
export const MENS_ROOM_CATEGORIES = Object.freeze([
  {
    "slug": "mens-talk",
    "name": "Men’s Talk & Discussions",
    "description": "Everyday conversations, opinions, life experiences, personal goals and peer support."
  },
  {
    "slug": "entertainment",
    "name": "Men’s Entertainment & Trends",
    "description": "Actors, artists, music, movies, television, comedy, culture and trending stories."
  },
  {
    "slug": "mens-news",
    "name": "Men in the News",
    "description": "Entrepreneurs, athletes, entertainers, educators, political figures and verified news; separate fact from rumor."
  },
  {
    "slug": "fashion",
    "name": "Men’s Fashion & Style",
    "description": "Streetwear, designer fashion, suits, sneakers, accessories, watches and outfit inspiration."
  },
  {
    "slug": "grooming",
    "name": "Grooming & Skincare",
    "description": "Skincare, cologne, grooming routines and product discussions."
  },
  {
    "slug": "hair-beard",
    "name": "Haircuts, Hair & Beards",
    "description": "Haircuts, hairstyles, braids, locs, fades, beard care and barber recommendations."
  },
  {
    "slug": "fitness",
    "name": "Workouts, Fitness & Strength",
    "description": "Strength training, sports conditioning, movement, mobility and recovery."
  },
  {
    "slug": "health",
    "name": "Men’s Health & Wellness",
    "description": "General wellness, preventive care, healthy habits, sleep and professionally reviewed information."
  },
  {
    "slug": "mental-health",
    "name": "Mental Health & Emotional Wellness",
    "description": "Stress, loneliness, anxiety, depression awareness, seeking support and healthy coping."
  },
  {
    "slug": "affirmations",
    "name": "Affirmations, Faith & Motivation",
    "description": "Encouragement, prayer, spirituality, confidence and healthy goal setting."
  },
  {
    "slug": "relationships",
    "name": "Dating & Relationships",
    "description": "Dating, communication, trust, boundaries, breakups and healthy partnerships."
  },
  {
    "slug": "marriage",
    "name": "Becoming a Better Husband & Partner",
    "description": "Marriage, listening, accountability, communication and strengthening relationships."
  },
  {
    "slug": "fatherhood",
    "name": "Fatherhood & Raising Children",
    "description": "Parenting, co-parenting, supporting children’s goals, school, substance-use and depression awareness, and family relationships."
  },
  {
    "slug": "food",
    "name": "Food, Recipes & Nutrition",
    "description": "Traditional and trendy worldwide meals, cooking, balanced nutrition, shakes, juices and food reviews."
  },
  {
    "slug": "sports",
    "name": "Sports & Competition",
    "description": "Teams, athletes, sports discussions, debates, fitness challenges and original competitions."
  },
  {
    "slug": "cars",
    "name": "Cars, Motorcycles & Motorsports",
    "description": "Car culture, builds, restoration, motorcycles, dirt bikes and ATVs."
  },
  {
    "slug": "technology",
    "name": "Technology & Gaming Culture",
    "description": "Technology, gadgets, gaming communities, articles and game discussions."
  },
  {
    "slug": "business",
    "name": "Business & Entrepreneurship",
    "description": "Business planning, work, professional networking and entrepreneurial experiences."
  },
  {
    "slug": "money",
    "name": "Money & Financial Literacy",
    "description": "Budgeting, saving, building financial knowledge and discussion of money topics; dedicated Money Watch is separate."
  },
  {
    "slug": "mentorship",
    "name": "Big Brother Mentorship",
    "description": "Adult mentorship, career and life guidance, fatherhood and personal development."
  },
  {
    "slug": "opportunities",
    "name": "Men’s Opportunity Center",
    "description": "Jobs, career training, apprenticeships, scholarships, grants and business opportunities."
  },
  {
    "slug": "support",
    "name": "Men’s Support Center",
    "description": "Grief, breakups, divorce, domestic abuse, addiction recovery, mental-health resources and healing; not emergency care."
  },
  {
    "slug": "ask-the-men",
    "name": "Ask the Men",
    "description": "Questions, dilemmas, community advice and constructive conversations."
  },
  {
    "slug": "game-night",
    "name": "Men’s Game Night",
    "description": "Original group trivia, discussion games, group competitions and challenges."
  },
  {
    "slug": "shopping",
    "name": "Men’s Shopping & Product Reviews",
    "description": "Fragrances, grooming products, sneakers, watches, clothing, tools and deals."
  },
  {
    "slug": "keep-growing",
    "name": "Better Man & Personal Development",
    "description": "Integrity, discipline, self-care, education, ambition and becoming a reliable person."
  },
  {
    "slug": "life-stages",
    "name": "Men Through Every Stage of Life",
    "description": "Young adults, single men, husbands, fathers, divorced men, and men over 40, 50 and 60."
  },
  {
    "slug": "documentaries",
    "name": "Documentaries, True Crime & History",
    "description": "Authorized documentaries, history, evidence-based true crime and clearly labeled theories."
  },
  {
    "slug": "nightlife",
    "name": "Restaurants, Nightlife & Deals",
    "description": "Food and restaurant discussions, sports bars, social outings, clubs and venue reviews."
  },
  {
    "slug": "barber-booking",
    "name": "Barbers, Grooming & Appointments",
    "description": "Discuss barber and grooming services; appointment booking is planned."
  },
  {
    "slug": "wellness-tracker",
    "name": "Personal Wellness Tracker",
    "description": "Private mood, habits, sleep, health and personal-goal tracking; tracker is not enabled."
  },
  {
    "slug": "outdoors",
    "name": "Outdoors, Travel & Lifestyle",
    "description": "Fishing, camping, hiking, travel, ranching, hobbies and outdoor activities."
  }
].map(Object.freeze));
export async function mensRoomRoute(env,ctx,method,path){
  const p=path.startsWith('/api/')?path.slice(4):path;
  if(method!=='GET'||!['/mens-room/eligibility','/mens-room/categories'].includes(p))return null;
  const access=await privateCommunityEligibility(env,ctx,'male');
  if(p.endsWith('/eligibility'))return json(200,access);
  if(!access.isEligible)throw new ApiError(403,'mens_room_access_denied','Men’s Room access is restricted');
  return json(200,{categories:MENS_ROOM_CATEGORIES,capabilities:{directory:true,privatePosts:false,privateChat:false,voiceRooms:false,wellnessTracker:false,booking:false}});
}
