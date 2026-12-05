import {describe,it,expect} from 'vitest';
import {env} from 'cloudflare:test';
import {newUser,grantRole,call} from './helpers.js';
import {collectSecuritySignals,runSecurityPatrolScheduled,securityPatrolPanel,classifySignals,PATROL_WINDOW_MS} from '../src/security-patrol.js';
import worker from '../src/index.js';
import config from '../wrangler.jsonc?raw';
import { SECURITY_PATROL_CRON } from '../src/security-patrol.js';
import { runVaultCron } from '../src/vault-cron.js';
const now=Date.parse('2026-11-01T15:00:00Z');
const at=t=>new Date(t).toISOString();
const seed=async(action,n,t)=>{for(let i=0;i<n;i++)await env.DB.prepare("INSERT INTO audit_log(id,action,ip,meta,created_at) VALUES(?,?,?,?,?)").bind(crypto.randomUUID(),action,'example-secret-ip','private@example.test',at(t)).run();};
describe('PIKK internal security signal patrol',()=>{
 it('disabled by default; does not write on scheduled delivery',async()=>{
   const before=(await env.DB.prepare("SELECT COUNT(*) AS n FROM audit_log WHERE action LIKE 'security.patrol_%'").first()).n;
   expect(await runSecurityPatrolScheduled(env,{},now)).toEqual({skipped:'disabled'});
   expect((await securityPatrolPanel(env,now)).status).toBe('unknown');
   expect((await env.DB.prepare("SELECT COUNT(*) AS n FROM audit_log WHERE action LIKE 'security.patrol_%'").first()).n).toBe(before);
 });
 it('detects aggregate threshold signals, ignores old data and deduplicates same window', async()=>{
   await seed('auth.login_failed',25,now-1000); await seed('auth.signup',50,now-2000);await seed('auth.login_failed',10,now-3600000);
   const cfg={...env,SECURITY_PATROL_ENABLED:'true'};
   expect(await collectSecuritySignals(cfg,now)).toMatchObject({failedLogins:25,signups:50});
   expect(classifySignals({failedLogins:24,signups:49,urgentReports:0})).toEqual([]);
   const first=await runSecurityPatrolScheduled(cfg,{},now);
   expect(first.recorded).toBe(true);expect(first.signals).toEqual(expect.arrayContaining(['failedLogins','signups']));
   expect((await runSecurityPatrolScheduled(cfg,{},now+1000)).recorded).toBe(false);
   const p=await securityPatrolPanel(cfg,now+1000);
   expect(p.status).toBe('degraded');expect(p.detail.configured).toBe(true);
   expect(JSON.stringify(p)).not.toMatch(/example-secret-ip|private@example.test|actor_id/);
   expect((await securityPatrolPanel(cfg,now+PATROL_WINDOW_MS*3)).status).toBe('stale');
 });
 it('retains prior alerts after a healthy check and sanitizes historical records',async()=>{
   const historyStart=now+48*60*60*1000;
   const cfg={...env,SECURITY_PATROL_ENABLED:'true'};
   await seed('auth.login_failed',25,historyStart-1000);
   await runSecurityPatrolScheduled(cfg,{},historyStart);
   const later=historyStart+16*60*1000;
   await runSecurityPatrolScheduled(cfg,{},later);
   const add=(id,t,meta)=>env.DB.prepare("INSERT INTO audit_log(id,action,meta,created_at) VALUES(?,'security.patrol_alert',?,?)").bind(id,meta,at(t)).run();
   await add('bad_record',historyStart-2000,'not JSON');
   const meta=JSON.stringify({counts:{failedLogins:0,signups:51,urgentReports:0,secret:'private@example.test'},signals:['untrusted'],ip:'secret-ip'});
   await add('prior_valid',historyStart-3000,meta);await add('old_record',historyStart-25*60*60*1000,meta);
   const p=await securityPatrolPanel(cfg,later+1000);
   expect(p.status).toBe('healthy');expect(p.detail.recentAlerts).toHaveLength(2);
   expect(p.detail.recentAlerts[0].signals).toEqual(['failedLogins']);expect(p.detail.recentAlerts[1].signals).toEqual(['signups']);
   expect(JSON.stringify(p)).not.toMatch(/private@example|secret-ip|untrusted|bad_record|old_record/);
 });
 it('owner summary exposes disabled truth; non-owner cannot read it',async()=>{
   const u=await newUser();await env.DB.prepare("DELETE FROM user_roles WHERE role='owner'").run();await grantRole(u.id,'owner');
   const result=await call('GET','/admin/ops/summary',{cookie:u.cookie});
   expect(result.status).toBe(200);expect(result.json.panels.securityPatrol).toMatchObject({status:'unknown',detail:{configured:false}});
   expect((await call('GET','/admin/ops/summary',{cookie:(await newUser()).cookie})).status).toBe(403);
 });
 it('approved deployment enables only the dedicated aggregate patrol and keeps agent execution disabled',async()=>{
   expect(config).toContain('"SECURITY_PATROL_ENABLED": "true"');
   expect(config).toContain('"AGENT_SECURITY_ENABLED": "false"');
   expect(config).toContain(SECURITY_PATROL_CRON);
   expect(await runVaultCron({...env,VAULT_CRON_ENABLED:'true'},{cron:SECURITY_PATROL_CRON})).toEqual({skipped:'dedicated security patrol schedule'});
 });
 it('scheduled dispatcher invokes patrol only when its own flag is enabled',async()=>{
   const waits=[];await worker.scheduled({cron:SECURITY_PATROL_CRON},{...env,SECURITY_PATROL_ENABLED:'true',MASTERMIND_JOBS_ENABLED:'true',VAULT_CRON_ENABLED:'true'},{waitUntil:p=>waits.push(p)});await Promise.all(waits);
   const r=await env.DB.prepare("SELECT count(*) AS n FROM audit_log WHERE action IN ('security.patrol_alert','security.patrol_check')").first();
   expect(r.n).toBeGreaterThan(0);
 });
});
