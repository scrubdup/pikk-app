// Guardian advisory triage uses only existing aggregate patrol counts.
// Never executes an action, issues credentials, or creates jobs.
const RULES=Object.freeze([
 {signal:'failedLogins',limit:25,roles:['account-patrol','firewall-patrol'],recommendation:'Review authentication rate limits and possible credential abuse.'},
 {signal:'signups',limit:50,roles:['account-patrol','firewall-patrol'],recommendation:'Review registration abuse controls and legitimate signup volume.'},
 {signal:'urgentReports',limit:1,roles:['trust-safety'],recommendation:'Review urgent reports through authorized moderation.'}
]);
const TEAMS=Object.freeze([
 {id:'account-patrol',signals:['failedLogins','signups']},
 {id:'firewall-patrol',signals:['failedLogins','signups']},
 {id:'trust-safety',signals:['urgentReports']},
 {id:'engine',signals:[]}
]);
// Fixed, isolated logical patrol evaluators; no credentials, network calls, or dynamic agent creation.
function reports(counts,status){
 return TEAMS.map(team=>{
  const signals=status==='unknown'||status==='stopped'?[]:RULES.filter(r=>team.signals.includes(r.signal)&&counts[r.signal]>=r.limit).map(r=>r.signal);
  return {role:team.id,status:status==='unknown'||status==='stopped'?status:signals.length?'review-required':'no-threshold-exceeded',signals};
 });
}
export function guardianTriage(counts, {stale=false,killSwitch=false}={}){
 const invalid=!counts||RULES.some(r=>!Number.isSafeInteger(counts[r.signal])||counts[r.signal]<0);
 const base={mode:'advisory-only',executedActions:0,spawnedWorkers:0,confirmedBreach:false};
 if(killSwitch)return {...base,status:'stopped',signals:[],recommendedRoles:[],recommendations:[],patrolReports:reports(null,'stopped'),reserveSlotsRecommended:0};
 if(stale||invalid)return {...base,status:'unknown',signals:[],recommendedRoles:['engine'],recommendations:['Verify patrol health and aggregate records.'],patrolReports:reports(null,'unknown'),reserveSlotsRecommended:0};
 const matched=RULES.filter(r=>counts[r.signal]>=r.limit);
 return {...base,status:matched.length?'review-required':'no-threshold-exceeded',
 signals:matched.map(r=>r.signal),recommendedRoles:[...new Set(matched.flatMap(r=>r.roles))],
 recommendations:matched.map(r=>r.recommendation),patrolReports:reports(counts,'evaluated'),reserveSlotsRecommended:Math.min(2,matched.length),ownerReviewRequired:matched.length>0};
}
