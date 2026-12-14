import { EXTERNAL_LIVE_CATEGORY, externalLiveLink } from './external-live.js';
import {ApiError, json, readJson} from './http.js';
import {requireActive, requireVerified} from './auth.js';
import {requireString} from './validate.js';
import {NOT_BLOCKED_SQL} from './blocks.js';
import {rateLimit} from './ratelimit.js';

// One non-redeemable 100-coin allowance per account, plus credits minus purchases.
// Receipts are both the transfer ledger and durable admission tickets.
const balance = '(100 + (SELECT COALESCE(SUM(amount),0) FROM test_room_receipts WHERE seller=?1) - (SELECT COALESCE(SUM(amount),0) FROM test_room_receipts WHERE buyer=?1))';
const listing = `SELECT r.*,u.handle,EXISTS(SELECT 1 FROM test_room_receipts t WHERE t.room=r.id AND t.buyer=?1) AS purchased
 FROM test_rooms r JOIN users u ON u.id=r.owner WHERE u.banned_at IS NULL AND ${NOT_BLOCKED_SQL('r.owner')}`;

export async function testRoomsRoute(env,req,ctx,method,url) {
  if(env.TEST_ROOMS_ENABLED!=='true') throw new ApiError(503,'rooms_disabled','Shared test rooms are not activated');
  const session=method==='GET'?requireActive(ctx):requireVerified(ctx);
  const uid=session.user.id, db=env.DB, path=url.pathname, now=new Date().toISOString();
  const channel=path.match(/^\/test-rooms\/lounge\/(dbs-lounge|conversation|listening|live-rooms|spotlight)$/)?.[1];
  if(channel){
    if(method==='GET'){
      const messages=await db.prepare(`SELECT m.id,m.body,m.reply_to,u.handle FROM test_lounge_messages m JOIN users u ON u.id=m.author WHERE m.channel=?2 AND u.banned_at IS NULL AND ${NOT_BLOCKED_SQL('m.author')} ORDER BY m.id DESC LIMIT 100`).bind(uid,channel).all();
      return json(200,{messages:messages.results.reverse()});
    }
    if(method==='POST'){
      if(session.status.muted_until) throw new ApiError(403,'account_muted','Posting unavailable');
      await rateLimit(env,'lounge:message:'+uid,60,60);
      const b=await readJson(req),body=requireString(b,'body',{max:2000}),reply=b.reply_to??null;
      if(reply!==null&&(!Number.isSafeInteger(reply)||!await db.prepare(`SELECT 1 FROM test_lounge_messages m JOIN users u ON u.id=m.author WHERE u.banned_at IS NULL AND ${NOT_BLOCKED_SQL('m.author')} AND m.channel=?2 AND m.id=?3`).bind(uid,channel,reply).first())) throw new ApiError(422,'invalid_reply','Reply is unavailable');
      await db.prepare('INSERT INTO test_lounge_messages(channel,author,body,reply_to) VALUES(?,?,?,?)').bind(channel,uid,body,reply).run();
      return json(201,{posted:true});
    }
  }
  if (path === '/test-rooms/followed-broadcasts' && method === 'GET') {
    const alerts = await db.prepare(`SELECT p.id,p.title,p.url,p.created,u.handle
      FROM follows f JOIN test_category_posts p ON p.author=f.followee_id
      JOIN users u ON u.id=p.author
      WHERE f.follower_id=?1 AND p.category=?2 AND p.kind='video' AND p.created>=f.created_at
      AND u.banned_at IS NULL AND ${NOT_BLOCKED_SQL('p.author')}
      ORDER BY p.created DESC LIMIT 30`).bind(uid, EXTERNAL_LIVE_CATEGORY).all();
    return json(200, { alerts: alerts.results.filter(alert => externalLiveLink(alert.url))
      .map(({ id, title, created, handle }) => ({ id, title, created, handle })) });
  }
  if(path==='/test-rooms' && method==='GET'){
    const category=url.searchParams.get('category')||'', owner=url.searchParams.get('owner')||'';
    const query=(url.searchParams.get('q')||'').trim().slice(0,100).toLowerCase();
    const rooms=await db.prepare(listing+" AND (?2='' OR r.category=?2) AND (?3='' OR u.handle=?3) AND (?4='' OR instr(lower(r.title || ' ' || r.category || ' ' || u.handle),?4)>0) ORDER BY r.created DESC LIMIT 100").bind(uid,category,owner,query).all();
    const wallet=await db.prepare('SELECT '+balance+' AS balance,(SELECT COALESCE(SUM(amount),0) FROM test_room_receipts WHERE seller=?1) AS earnings').bind(uid).first();
    const receipts=await db.prepare('SELECT r.id,r.title,t.amount,t.created FROM test_room_receipts t JOIN test_rooms r ON r.id=t.room WHERE buyer=? ORDER BY t.created DESC LIMIT 100').bind(uid).all();
    const posts=await db.prepare(`SELECT p.id,p.title,p.kind,p.url,p.category,u.handle FROM test_category_posts p JOIN users u ON u.id=p.author WHERE u.banned_at IS NULL AND ${NOT_BLOCKED_SQL('p.author')} AND (?2='' OR p.category=?2) AND (?3='' OR u.handle=?3) AND (?4='' OR instr(lower(p.title || ' ' || p.category || ' ' || u.handle),?4)>0) ORDER BY p.created DESC LIMIT 100`).bind(uid,category,owner,query).all();
    return json(200,{rooms:rooms.results,posts:posts.results.filter(post => post.category.toLowerCase() !== EXTERNAL_LIVE_CATEGORY.toLowerCase() || (post.kind === 'video' && externalLiveLink(post.url))),wallet,receipts:receipts.results});
  }
  const broadcastId = path.match(/^\/test-rooms\/broadcasts\/([a-f0-9-]{36})$/)?.[1];
  if (broadcastId && method === 'GET') {
    const broadcast = await db.prepare(`SELECT p.id,p.title,p.url,u.handle,p.author=?1 AS can_edit
      FROM test_category_posts p JOIN users u ON u.id=p.author
      WHERE p.id=?2 AND p.category=?3 AND p.kind='video' AND u.banned_at IS NULL AND ${NOT_BLOCKED_SQL('p.author')}`)
      .bind(uid,broadcastId,EXTERNAL_LIVE_CATEGORY).first();
    if (!broadcast || !externalLiveLink(broadcast.url)) throw new ApiError(404,'not_found','Broadcast unavailable');
    return json(200,{broadcast});
  }
  if (broadcastId && method === 'PUT') {
    if (session.status.muted_until) throw new ApiError(403,'account_muted','Posting unavailable');
    await rateLimit(env,'test-room:post:'+uid,30,3600);
    const body = await readJson(req);
    const title = requireString(body,'title',{max:100});
    const link = externalLiveLink(requireString(body,'url',{max:500}));
    if (!link) throw new ApiError(422,'invalid_external_broadcast','Use a supported public broadcast link.');
    const result = await db.prepare("UPDATE test_category_posts SET title=?,url=? WHERE id=? AND author=? AND category=? AND kind='video'")
      .bind(title,link,broadcastId,uid,EXTERNAL_LIVE_CATEGORY).run();
    if (!result.meta?.changes) throw new ApiError(404,'not_found','Broadcast unavailable');
    return json(200,{id:broadcastId});
  }
  if(path==='/test-rooms/posts' && method==='POST'){
    if(session.status.muted_until) throw new ApiError(403,'account_muted','Posting unavailable');
    await rateLimit(env,'test-room:post:'+uid,30,3600);
    const b=await readJson(req), category=requireString(b,'category',{max:80}),title=requireString(b,'title',{max:500});
    if(!['post','video','short','photo'].includes(b.kind)) throw new ApiError(422,'invalid_kind','Select a post type');
    let link=null;
    const creatorLink = ['music', 'merch'].includes(category.toLowerCase()) && b.kind === 'post';
    if(b.kind!=='post' || creatorLink){
      try{const parsed=new URL(requireString(b,'url',{max:2000}));if(parsed.protocol!=='https:'||parsed.username||parsed.password)throw Error();link=parsed.href}
      catch{throw new ApiError(422,'invalid_link','Enter a public HTTPS media link')}
    }
    if (category.toLowerCase() === EXTERNAL_LIVE_CATEGORY.toLowerCase()) {
      link = b.kind === 'video' ? externalLiveLink(link) : null;
      if (!link) throw new ApiError(422, 'invalid_external_broadcast', 'Use a supported public broadcast link.');
    }
    const id=crypto.randomUUID();
    await db.prepare('INSERT INTO test_category_posts VALUES(?,?,?,?,?,?,?)').bind(id,category,uid,b.kind,title,link,now).run();
    return json(201,category===EXTERNAL_LIVE_CATEGORY?{id,broadcast_room:true}:{id});
  }
  if(path==='/test-rooms' && method==='POST'){
    if(session.status.muted_until) throw new ApiError(403,'account_muted','Posting unavailable');
    await rateLimit(env,'test-room:create:'+uid,10,3600);
    const b=await readJson(req),title=requireString(b,'title',{max:100}),category=requireString(b,'category',{max:80});
    if(!['room','topic'].includes(b.kind)||!Number.isSafeInteger(b.price)||b.price<0||b.price>100) throw new ApiError(422,'invalid_listing','Choose a room or topic and a price from 0 to 100 test coins');
    const id=crypto.randomUUID();
    let starts=null;
    if(b.starts_at){
      if(b.kind!=='room'||typeof b.starts_at!=='string'||!Number.isFinite(Date.parse(b.starts_at))) throw new ApiError(422,'invalid_time','Select a valid room start time');
      starts=new Date(b.starts_at).toISOString();
    }
    await db.prepare('INSERT INTO test_rooms VALUES(?,?,?,?,?,?,?,?)').bind(id,uid,title,category,b.kind,b.price,now,starts).run();
    return json(201,{id});
  }
  const match=path.match(/^\/test-rooms\/([a-f0-9-]+)(?:\/(join|messages))?$/);
  if(!match) throw new ApiError(404,'not_found','Room not found');
  const room=await db.prepare(listing+' AND r.id=?2').bind(uid,match[1]).first();
  if(!room) throw new ApiError(404,'not_found','Room not found');
  const admitted=room.owner===uid||room.price===0||Boolean(room.purchased);
  if(method==='POST' && match[2]==='join'){
    if(!admitted){
      // Funds check and transfer are a single SQLite statement, including concurrent retries.
      await db.prepare('INSERT OR IGNORE INTO test_room_receipts(room,buyer,seller,amount,created) SELECT ?2,?1,?3,?4,?5 WHERE '+balance+'>=?4').bind(uid,room.id,room.owner,room.price,now).run();
      if(!await db.prepare('SELECT 1 FROM test_room_receipts WHERE room=? AND buyer=?').bind(room.id,uid).first()) throw new ApiError(409,'insufficient_coins','Insufficient test coins');
    }
    return json(200,{admitted:true});
  }
  if(method==='GET'&&!match[2]){
    const messages=admitted?await db.prepare(`SELECT m.id,m.body,m.reply_to,u.handle FROM test_room_messages m JOIN users u ON u.id=m.author WHERE m.room=?2 AND u.banned_at IS NULL AND ${NOT_BLOCKED_SQL('m.author')} ORDER BY m.id DESC LIMIT 100`).bind(uid,room.id).all():{results:[]};
    return json(200,{room,admitted,messages:messages.results.reverse()});
  }
  if(method==='POST'&&match[2]==='messages'){
    if(!admitted||session.status.muted_until) throw new ApiError(403,'posting_unavailable','Room access required to post');
    await rateLimit(env,'test-room:message:'+uid,60,60);
    const b=await readJson(req),body=requireString(b,'body',{max:2000}),reply=b.reply_to??null;
    if(reply!==null&&(!Number.isSafeInteger(reply)||!await db.prepare(`SELECT 1 FROM test_room_messages m JOIN users u ON u.id=m.author WHERE u.banned_at IS NULL AND ${NOT_BLOCKED_SQL('m.author')} AND m.room=?2 AND m.id=?3`).bind(uid,room.id,reply).first())) throw new ApiError(422,'invalid_reply','Reply is unavailable');
    await db.prepare('INSERT INTO test_room_messages(room,author,body,created,reply_to) VALUES(?,?,?,?,?)').bind(room.id,uid,body,now,reply).run();
    return json(201,{posted:true});
  }
  throw new ApiError(404,'not_found','Unknown room action');
}
