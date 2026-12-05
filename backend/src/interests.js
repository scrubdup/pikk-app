import { ApiError, json, readJson } from './http.js';
import { requireActive } from './auth.js';
export const INTERESTS = Object.freeze(["music","gaming","anime","comics","pokemon","cars","skateboarding","bmx","dirt-bikes","atvs","motorcycles","western-lifestyle","horses","fashion","beauty","history","business","stocks","crypto","cooking","fitness","sports","technology","parenting","travel","fishing","art","photography","education","podcasts","collectibles","crafts","books","science","home-and-lifestyle","talk","news","politics","entertainment","opportunities","events","reviews","financial-literacy","talent"]);
const allowed = new Set(INTERESTS);
export function parseInterests(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input) ||
      Object.keys(input).length !== 1 || !Array.isArray(input.interests) ||
      input.interests.length > INTERESTS.length ||
      !input.interests.every(id => typeof id === 'string' && allowed.has(id))) return null;
  const selected = new Set(input.interests);
  return INTERESTS.filter(id => selected.has(id));
}
export async function interestRoute(env, req, ctx, method, path) {
  if (method === 'GET' && path === '/interests/catalog') return json(200,{interests:INTERESTS});
  if (path !== '/interests/me' || !['GET','PUT'].includes(method)) return null;
  const userId = requireActive(ctx).user.id;
  const origin=req.headers.get('Origin');
  if (origin && origin !== env.ALLOWED_ORIGIN) throw new ApiError(403,'bad_origin','Origin not allowed');
  try {
    if (method === 'GET') {
      const row=await env.DB.prepare('SELECT interests_json, updated_at FROM user_interest_preferences WHERE user_id=?').bind(userId).first();
      if(!row) return json(200,{interests:[],updatedAt:null});
      const interests=parseInterests({interests:JSON.parse(row.interests_json)});
      if(!interests) throw new Error('invalid stored preferences');
      return json(200,{interests,updatedAt:row.updated_at});
    }
    const input=await readJson(req,4096);
    const interests=parseInterests(input);
    if(!interests) throw new ApiError(400,'invalid_interests','Select only catalog interests');
    const updatedAt=new Date().toISOString();
    await env.DB.prepare(`INSERT INTO user_interest_preferences(user_id,interests_json,updated_at)
      VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET interests_json=excluded.interests_json,updated_at=excluded.updated_at`)
      .bind(userId,JSON.stringify(interests),updatedAt).run();
    return json(200,{interests,updatedAt});
  } catch(err) {
    if(err instanceof ApiError) throw err;
    throw new ApiError(503,'interests_unavailable','Interest preferences temporarily unavailable');
  }
}
