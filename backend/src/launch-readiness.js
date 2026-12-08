import {activationReadiness} from './readiness-config.js';
import {billingSummary} from './membership-config.js';
import {securityPatrolPanel} from './security-patrol.js';
const REQUIRED_AGENT=['agent_identities','agent_owner_controls','agent_security_audit','agent_work'];
const REQUIRED_RIGHTS=['rights_intakes','rights_intake_events'];
async function schemaState(env,names){
 try{const slots=names.map(()=>'?').join(',');const r=await env.DB.prepare(`SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table' AND name IN (${slots})`).bind(...names).first();return r?.n===names.length?'present':'missing';}catch{return 'unknown';}
}
const configLabel=r=>r.configured?'Configured — end-to-end not verified':'Missing: '+r.missing.join(', ');
const featureLabel=(flag,schema)=>flag?'Enabled flag; schema '+schema+' — runtime not verified':'Inactive; schema '+schema;
export async function launchReadinessPanel(env,patrolResult){
 const billing=await billingSummary(env),r=activationReadiness(env,billing);
 const [agents,rights]=await Promise.all([schemaState(env,REQUIRED_AGENT),schemaState(env,REQUIRED_RIGHTS)]);
 const agentFlag=env.AGENT_SECURITY_ENABLED==='true',rightsFlag=env.RIGHTS_INTAKE_ENABLED==='true';
 const patrolFlag=env.SECURITY_PATROL_ENABLED==='true',jobsFlag=env.MASTERMIND_JOBS_ENABLED==='true';
 const patrol=patrolFlag?(patrolResult||await securityPatrolPanel(env)):null;
 const patrolLabel=!patrolFlag?'Inactive':patrol?.status==='healthy'?'Live scheduled check verified':patrol?.status==='degraded'?'Live scheduled check verified — review alerts':patrol?.status==='stale'?'Last scheduled check is stale':'Flag enabled — scheduled execution not verified';
 const detail={
  'Email delivery':configLabel(r.email_delivery),
  'Primary Vault storage':configLabel(r.media_storage),
  'Backup Vault storage':configLabel(r.media_backup),
  'Vault signing':configLabel(r.vault_signing),
  'Payments webhook':configLabel(r.payments_webhook),
  'Membership billing':r.membership_billing.configured?'Configured — test checkout not verified':'Inactive: '+(r.membership_billing.reason||'not configured'),
  'Agent security':featureLabel(agentFlag,agents),
  'Secure rights intake':featureLabel(rightsFlag,rights),
  'Security patrol':patrolLabel,
  'Master Mind scheduled jobs':jobsFlag?'Flag enabled — scheduled execution not verified':'Inactive',
  'PIKK Broadcast':'Live relay and external platform connections not verified',
  'Copyright enforcement':'Fingerprinting, rights verification and external claims not verified',
  'Launch readiness':'Not a launch pass. Configuration presence is not evidence of provider connectivity or end-to-end success.'
 };
 const blockers=[r.email_delivery,r.media_storage,r.media_backup,r.vault_signing,r.payments_webhook,r.membership_billing].some(x=>!x.configured)||!agentFlag||!rightsFlag||!patrolFlag||patrol?.status!=='healthy'||!jobsFlag||agents!=='present'||rights!=='present';
 return {status:blockers?'degraded':'unknown',source:'Read-only configuration and schema checks',checkedAt:new Date().toISOString(),freshnessLimitSec:300,detail};
}
