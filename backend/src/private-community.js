import { requireActive } from './auth.js';
// Account gender is self-declared and server-stored, not established from ID documents.
// Adult assurance and verified email are checked on every request; no client-provided identities.
export async function privateCommunityEligibility(env,ctx,gender){
  const s=requireActive(ctx);
  const row=await env.DB.prepare('SELECT gender,age_verified_18 FROM users WHERE id=? AND disabled_at IS NULL AND banned_at IS NULL').bind(s.user.id).first();
  if(!row)return {isEligible:false,reason:'account_unavailable'};
  if(!s.user.email_verified)return {isEligible:false,reason:'email_verification_required'};
  if(row.gender!==gender)return {isEligible:false,reason:'not_eligible'};
  if(row.age_verified_18!==1)return {isEligible:false,reason:'age_verification_required'};
  return {isEligible:true,reason:null};
}
