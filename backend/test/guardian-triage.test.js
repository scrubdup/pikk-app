import {describe,it,expect} from 'vitest';
import {guardianTriage} from '../src/guardian-triage.js';
describe('Guardian aggregate advisory',()=>{
 const normal={failedLogins:0,signups:0,urgentReports:0};
 it('does not imply security guarantee',()=>expect(guardianTriage(normal)).toMatchObject({status:'no-threshold-exceeded',confirmedBreach:false,executedActions:0,spawnedWorkers:0}));
 it('coordinates role recommendations without executing',()=>expect(guardianTriage({failedLogins:25,signups:50,urgentReports:1})).toMatchObject({status:'review-required',recommendedRoles:['account-patrol','firewall-patrol','trust-safety'],executedActions:0,spawnedWorkers:0}));
 it('fails closed for missing or invalid signals',()=>{for(const counts of [null,{}, {...normal,failedLogins:-1},{...normal,signups:'50'}])expect(guardianTriage(counts).status).toBe('unknown');});
 it('honors stop and stale state',()=>{expect(guardianTriage(normal,{killSwitch:true}).status).toBe('stopped');expect(guardianTriage(normal,{stale:true}).status).toBe('unknown');});
});
