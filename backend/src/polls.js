import {ApiError,json,readJson} from './http.js';
import {requireActive,requireVerified} from './auth.js';
import {newId} from './crypto.js';
import {requireString} from './validate.js';
import {rateLimit} from './ratelimit.js';
import {NOT_BLOCKED_SQL} from './blocks.js';
import {findInterestTopic} from './interest-topics.js';
async function list(env,uid,id=null){
 const rows=await env.DB.prepare(`SELECT p.id,p.body AS question,u.handle AS author,p.created_at,c.closed_at,o.option_id,o.label,
 (SELECT COUNT(*) FROM community_poll_votes v WHERE v.post_id=p.id AND v.option_id=o.option_id) AS votes,
 (SELECT option_id FROM community_poll_votes v WHERE v.post_id=p.id AND v.user_id=?1) AS voted_option,p.author_id=?1 AS owned
 FROM (SELECT p.* FROM posts p JOIN community_polls c ON c.post_id=p.id JOIN users u ON u.id=p.author_id
 WHERE p.deleted_at IS NULL AND u.banned_at IS NULL AND ${NOT_BLOCKED_SQL('p.author_id')} AND (?2 IS NULL OR p.id=?2)
 ORDER BY p.created_at DESC,p.id DESC LIMIT 50) p JOIN users u ON u.id=p.author_id JOIN community_polls c ON c.post_id=p.id JOIN community_poll_options o ON o.post_id=p.id ORDER BY p.created_at DESC,p.id DESC,o.option_id`).bind(uid,id).all();
 const polls=new Map();
 for(const x of rows.results){if(!polls.has(x.id))polls.set(x.id,{id:x.id,question:x.question,author:x.author,created_at:x.created_at,closed_at:x.closed_at,voted_option:x.voted_option,owned:!!x.owned,options:[]});polls.get(x.id).options.push({id:x.option_id,label:x.label,votes:Number(x.votes)});}
 return [...polls.values()];
}
export async function pollsRoute(env,req,ctx,method,path){
 if(!path.startsWith('/polls'))return null;
 if(env.PIKK_POLLS_ENABLED!=='true')throw new ApiError(503,'polls_disabled','Persistent polls are not activated');
 const db=env.DB,m=path.match(/^\/polls\/([A-Za-z0-9_-]{1,64})(?:\/(vote|close))?$/);
 if(method==='GET'&&(path==='/polls'||m&&!m[2])){
  const s=requireActive(ctx),rows=await list(env,s.user.id,m?.[1]||null);
  if(m&&!rows.length)throw new ApiError(404,'not_found','Poll not found');
  return json(200,m?{poll:rows[0]}:{polls:rows});
 }
 if(method==='POST'&&path==='/polls'){
  const s=requireVerified(ctx);if(s.status.muted_until)throw new ApiError(403,'account_muted','Account muted');
  await rateLimit(env,'poll:create:'+s.user.id,10,3600);
  const b=await readJson(req),question=requireString(b,'question',{max:500});
  if(!Array.isArray(b.options)||b.options.length<2||b.options.length>6||b.options.some(x=>typeof x!=='string'||!x.trim()||x.length>120))throw new ApiError(422,'invalid_options','Provide two to six options');
  const options=b.options.map(x=>x.trim());if(new Set(options.map(x=>x.toLowerCase())).size!==options.length)throw new ApiError(422,'duplicate_options','Options must differ');
  const topic=b.topic===undefined?null:findInterestTopic(b.topic);if(b.topic!==undefined&&!topic)throw new ApiError(422,'invalid_topic','Unknown topic');
  const id=newId('pst'),at=new Date().toISOString();
  const writes=[db.prepare("INSERT INTO posts(id,author_id,kind,body,created_at) VALUES(?,?,'poll',?,?)").bind(id,s.user.id,question,at),db.prepare('INSERT INTO community_polls(post_id) VALUES(?)').bind(id),...options.map((label,i)=>db.prepare('INSERT INTO community_poll_options(post_id,option_id,label) VALUES(?,?,?)').bind(id,i,label))];
  if(topic)writes.push(db.prepare('INSERT INTO post_interest_topics(post_id,topic_id) VALUES(?,?)').bind(id,topic.id));
  await db.batch(writes);return json(201,{poll:(await list(env,s.user.id,id))[0]});
 }
 if(method==='POST'&&m&&m[2]==='vote'){
  const s=requireVerified(ctx);if(s.status.muted_until)throw new ApiError(403,'account_muted','Account muted');
  await rateLimit(env,'poll:vote:'+s.user.id,60,3600);
  const b=await readJson(req),id=m[1];if(!Number.isInteger(b.option_id)||b.option_id<0||b.option_id>5)throw new ApiError(422,'invalid_option','Choose a valid option');
  const changed=await db.prepare(`INSERT INTO community_poll_votes(post_id,user_id,option_id,created_at)
 SELECT p.id,?1,o.option_id,?4 FROM posts p JOIN users u ON u.id=p.author_id JOIN community_polls c ON c.post_id=p.id JOIN community_poll_options o ON o.post_id=p.id AND o.option_id=?3
 WHERE p.id=?2 AND p.deleted_at IS NULL AND u.banned_at IS NULL AND c.closed_at IS NULL AND ${NOT_BLOCKED_SQL('p.author_id')}
 ON CONFLICT(post_id,user_id) DO NOTHING`).bind(s.user.id,id,b.option_id,new Date().toISOString()).run();
  const p=(await list(env,s.user.id,id))[0];if(!p)throw new ApiError(404,'not_found','Poll not found');
  if(!changed.meta.changes&&p.voted_option!==b.option_id)throw new ApiError(409,'vote_unavailable','Poll closed, invalid option, or vote already recorded');
  return json(200,{poll:p});
 }
 if(method==='POST'&&m&&m[2]==='close'){
  const s=requireVerified(ctx),id=m[1];
  const changed=await db.prepare("UPDATE community_polls SET closed_at=? WHERE post_id=? AND closed_at IS NULL AND EXISTS(SELECT 1 FROM posts p WHERE p.id=community_polls.post_id AND p.author_id=? AND p.deleted_at IS NULL)").bind(new Date().toISOString(),id,s.user.id).run();
  if(!changed.meta.changes)throw new ApiError(409,'poll_unavailable','Cannot close this poll');
  return json(200,{poll:(await list(env,s.user.id,id))[0]});
 }
 throw new ApiError(404,'not_found','Unknown poll route');
}
