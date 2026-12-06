import {guardianTriage} from './guardian-triage.js';
// Read-only PIKK security signals. This internal scheduled check never blocks users, issues credentials,
// contacts external services, or runs autonomous agents. Explicit activation required.
export const SECURITY_PATROL_CRON='1,6,11,16,21,26,31,36,41,46,51,56 * * * *';
export const PATROL_WINDOW_MS=5*60*1000;
export const PATROL_LOOKBACK_MS=15*60*1000;
export const SIGNAL_THRESHOLDS=Object.freeze({failedLogins:25,signups:50,urgentReports:1});
const integer=n=>Number.isInteger(n)&&n>=0?n:null;
const validDate=s=>typeof s==='string'&&!Number.isNaN(Date.parse(s))?s:null;
export function classifySignals(counts) {
 return Object.entries(SIGNAL_THRESHOLDS).filter(([key,limit])=>Number.isInteger(counts[key])&&counts[key]>=limit).map(([key])=>key);
}
export async function collectSecuritySignals(env,now=Date.now()) {
 const end=new Date(now).toISOString(),start=new Date(now-PATROL_LOOKBACK_MS).toISOString();
 const recent=await env.DB.prepare(`SELECT action,COUNT(*) AS n FROM audit_log WHERE created_at>=? AND created_at<=?
   AND action IN('auth.login_failed','auth.signup') GROUP BY action`).bind(start,end).all();
 const counts={failedLogins:0,signups:0,urgentReports:0};
 for(const row of recent.results){if(row.action==='auth.login_failed')counts.failedLogins=Number(row.n);if(row.action==='auth.signup')counts.signups=Number(row.n);}
 const urgent=await env.DB.prepare("SELECT COUNT(*) AS n FROM reports WHERE status='open' AND priority<=1").first();
 counts.urgentReports=Number(urgent?.n??0);
 return counts;
}
export async function runSecurityPatrolScheduled(env,_event,now=Date.now()){
 if(env.SECURITY_PATROL_ENABLED!=='true')return {skipped:'disabled'};
 const window=Math.floor(now/PATROL_WINDOW_MS);
 const counts=await collectSecuritySignals(env,now),signals=classifySignals(counts);
 const triage=guardianTriage(counts);
 const meta=JSON.stringify({counts,signals,window,guardianStatus:triage.status,patrolReports:triage.patrolReports,reserveSlotsRecommended:triage.reserveSlotsRecommended});
 // Deterministic ID: at most one aggregate record per five-minute window across retries/isolates.
 const r=await env.DB.prepare(`INSERT INTO audit_log(id,action,meta,created_at)
   VALUES(?,?,?,?) ON CONFLICT(id) DO NOTHING`).bind('security_patrol_'+window,signals.length?'security.patrol_alert':'security.patrol_check',meta,new Date(now).toISOString()).run();
 return {recorded:!!r.meta.changes,signals};
}
function decodeRecord(row) {
 const checkedAt=validDate(row?.created_at);
 let data;try{data=JSON.parse(row?.meta);}catch{data=null;}
 const counts=Object.fromEntries(Object.keys(SIGNAL_THRESHOLDS).map(k=>[k,integer(data?.counts?.[k])]));
 return !checkedAt||Object.values(counts).some(n=>n===null)?null:{checkedAt,counts,signals:classifySignals(counts)};
}
export async function recentSecurityAlerts(env,now=Date.now()){
 const since=new Date(now-24*60*60*1000).toISOString(),until=new Date(now).toISOString();
 const r=await env.DB.prepare(`SELECT meta,created_at FROM audit_log WHERE action='security.patrol_alert' AND created_at>=? AND created_at<=? ORDER BY created_at DESC LIMIT 20`).bind(since,until).all();
 // Never return raw metadata, IP addresses, user IDs or stored signal labels.
 return r.results.map(decodeRecord).filter(x=>x&&x.signals.length);
}
export async function securityPatrolPanel(env,now=Date.now()){
 const configured=env.SECURITY_PATROL_ENABLED==='true';
 const freshLimit=600;
 const source='PIKK Engine scheduled aggregate security check';
 const base={source,freshnessLimitSec:freshLimit};
 if(!configured)return {...base,status:'unknown',checkedAt:null,detail:{configured:false,reason:'Not activated. No continuous security patrol has been verified.'}};
 const r=await env.DB.prepare(`SELECT action,meta,created_at FROM audit_log WHERE action IN('security.patrol_check','security.patrol_alert') ORDER BY created_at DESC LIMIT 1`).first();
 if(!r)return {...base,status:'unknown',checkedAt:null,detail:{configured:true,reason:'No patrol run recorded.'}};
 const decoded=decodeRecord(r);
 if(!decoded)return {...base,status:'unknown',checkedAt:null,detail:{configured:true,reason:'Invalid patrol record.'}};
 const {checkedAt,counts,signals}=decoded;
 const recentAlerts=await recentSecurityAlerts(env,now);
 const age=(now-Date.parse(checkedAt))/1000;
 const status=age<0?'unknown':age>freshLimit?'stale':signals.length?'degraded':'healthy';
 return {...base,status,checkedAt,detail:{configured:true,counts,signals,thresholds:SIGNAL_THRESHOLDS,windowMinutes:15,guardian:guardianTriage(counts,{stale:status==='stale'||status==='unknown'}),recentAlerts,alertHistoryHours:24,note:'Counts are review signals, not proof of abuse. No automated blocking, outside alert delivery or agent execution.'}};
}
