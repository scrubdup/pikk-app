import {it,expect} from 'vitest';
import {env} from 'cloudflare:test';
import {newUser,grantRole,call} from './helpers.js';
import {rightsIntakeRoute} from '../src/rights-intake.js';
async function evidence(u,name,policy='private',state='ready'){
 const id='med_'+name+'_'+crypto.randomUUID().replaceAll('-',''),at=new Date().toISOString();
 await env.DB.prepare("INSERT INTO media(id,owner_id,media_type,object_key,filename,declared_content_type,size_bytes,access_policy,state,created_at,updated_at) VALUES(?,?,'audio',?,'evidence.mp3','audio/mpeg',100,?,?,?,?)").bind(id,u.id,'vault/audio/'+u.id+'/'+id,policy,state,at,at).run();
 return id;
}
it('secure rights intake requires verified ownership, private ready evidence and human review; never authorizes claims',async()=>{
 const artist=await newUser(),other=await newUser(),unverified=await newUser({verify:false}),staff=await newUser();
 await grantRole(staff.id,'dmca');
 const own=await evidence(artist,'own'),foreign=await evidence(other,'other'),publicId=await evidence(artist,'public','public');
 const body={title:'Test song',rights_holder:'Test artist',work_type:'recording',rights_basis:'nonexclusive_license',territories:['US'],rights_notes:'Nonexclusive beat; no external claim permitted.',third_party_material:true,evidence_ids:[own],attested:true};
 const submit=(u,b)=>call('POST','/rights/intakes',{cookie:u?.cookie,body:b});
 expect((await submit(null,body)).status).toBe(401);
 expect((await submit(unverified,body)).status).toBe(403);
 expect((await submit(artist,{...body,attested:false})).status).toBe(422);
 expect((await submit(artist,{...body,evidence_ids:[foreign]})).status).toBe(422);
 expect((await submit(artist,{...body,evidence_ids:[publicId]})).status).toBe(422);
 const created=await submit(artist,body);expect(created.status).toBe(201);const id=created.json.intake.id;
 expect(created.json.intake.external_claims_allowed).toBe(false);
 const list=await call('GET','/rights/intakes',{cookie:artist.cookie});
 expect(list.json.intakes[0].evidence_ids).toEqual([own]);expect(list.json.intakes[0].external_claims_allowed).toBe(false);
 expect((await call('GET','/rights/intakes',{cookie:other.cookie})).json.intakes).toEqual([]);
 expect((await call('GET','/admin/rights-intakes',{cookie:other.cookie})).status).toBe(403);
 const queue=await call('GET','/admin/rights-intakes',{cookie:staff.cookie});
 expect(queue.json.intakes[0].id).toBe(id);expect(queue.json.intakes[0].evidence_count).toBe(1);
 expect(JSON.stringify(queue.json)).not.toContain(own);expect(JSON.stringify(queue.json)).not.toContain('vault/audio');
 await grantRole(artist.id,'dmca');
 const review=(u,decision)=>call('POST','/admin/rights-intakes/'+id+'/review',{cookie:u.cookie,body:{decision,reason:'Need additional evidence'}});
 expect((await review(artist,'needs_evidence')).status).toBe(409);
 expect((await review(staff,'approved')).status).toBe(422);
 expect((await review(staff,'needs_evidence')).status).toBe(200);
 expect((await call('POST','/rights/intakes/'+id+'/withdraw',{cookie:other.cookie,body:{}})).status).toBe(404);
 const withdrawn=await call('POST','/rights/intakes/'+id+'/withdraw',{cookie:artist.cookie,body:{}});
 expect(withdrawn.status).toBe(200);expect(withdrawn.json.intake.external_claims_allowed).toBe(false);
 expect((await review(staff,'rejected')).status).toBe(409);
 expect((await env.DB.prepare('SELECT state FROM rights_intake_events WHERE intake_id=? ORDER BY id').bind(id).all()).results.map(x=>x.state)).toEqual(['submitted','needs_evidence','withdrawn']);
 await expect(env.DB.prepare('DELETE FROM rights_intake_events WHERE intake_id=?').bind(id).run()).rejects.toThrow();
});
it('production activation is off unless explicitly configured',async()=>{
 await expect(rightsIntakeRoute({...env,RIGHTS_INTAKE_ENABLED:'false'},new Request('https://api.test/rights/intakes'),{},'GET','/rights/intakes')).rejects.toMatchObject({status:503,code:'rights_intake_disabled'});
});
