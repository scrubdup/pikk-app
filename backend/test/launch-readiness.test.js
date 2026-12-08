import {it,expect} from 'vitest';
import {env} from 'cloudflare:test';
import {launchReadinessPanel} from '../src/launch-readiness.js';
it('reports missing configuration, disabled flags and schema states without secrets',async()=>{
 const local={...env,MEDIA:undefined,MEDIA_BACKUP:undefined,VAULT_SIGNING_KEY:undefined,RESEND_API_KEY:'private-secret-credential',EMAIL_FROM:undefined,STRIPE_WEBHOOK_SECRET:undefined,MEMBERSHIP_BILLING:'disabled',AGENT_SECURITY_ENABLED:'false',RIGHTS_INTAKE_ENABLED:'false',SECURITY_PATROL_ENABLED:'false',MASTERMIND_JOBS_ENABLED:'false'};
 const p=await launchReadinessPanel(local);
 expect(p.status).toBe('degraded');
 expect(p.detail['Primary Vault storage']).toContain('media_binding');
 expect(p.detail['Email delivery']).toContain('email_from_address');
 expect(p.detail['Agent security']).toBe('Inactive; schema present');
 expect(p.detail['Secure rights intake']).toBe('Inactive; schema present');
 expect(p.detail['Security patrol']).toBe('Inactive');
 expect(p.detail['Launch readiness']).toContain('Not a launch pass');
 expect(JSON.stringify(p)).not.toMatch(/private-secret-credential|RESEND_API_KEY|STRIPE_WEBHOOK_SECRET/);
});
it('configured flags do not claim provider connectivity or runtime health',async()=>{
 const p=await launchReadinessPanel({...env,AGENT_SECURITY_ENABLED:'true',RIGHTS_INTAKE_ENABLED:'true',SECURITY_PATROL_ENABLED:'true',MASTERMIND_JOBS_ENABLED:'true'});
 expect(p.detail['Agent security']).toContain('runtime not verified');
 expect(p.detail['Secure rights intake']).toContain('runtime not verified');
 expect(p.detail['PIKK Broadcast']).toContain('not verified');
 expect(p.status).not.toBe('healthy');
});

it('reflects only actual recent patrol status, never an enabled flag alone',async()=>{
 const cfg={...env,SECURITY_PATROL_ENABLED:'true'};
 for(const [status,label] of [['healthy','Live scheduled check verified'],['degraded','Live scheduled check verified — review alerts'],['stale','Last scheduled check is stale'],['unknown','Flag enabled — scheduled execution not verified']]){
  const p=await launchReadinessPanel(cfg,{status});expect(p.detail['Security patrol']).toBe(label);expect(p.status).not.toBe('healthy');
 }
});
