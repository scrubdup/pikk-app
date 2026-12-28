// Private service-binding relay. No user-controlled destinations or credentials.
const MAX = 65536;
const MODES = new Set(['general','creator','summary','rewrite','coding','web']);
const fields = ['version','scope','mode','messages','max_tokens','allow_tools','allow_owner_memory'];
const fail = (status=503) => Response.json({error:'PIKK AI unavailable'}, {status,headers:{'Cache-Control':'no-store'}});
async function bounded(response, limit) {
  const reader = response.body?.getReader();
  if (!reader) throw Error('empty');
  let bytes=0; const decoder=new TextDecoder('utf-8',{fatal:true}); let result='';
  try { while(true){const {done,value}=await reader.read(); if(done)break; bytes+=value.byteLength; if(bytes>limit)throw Error('size'); result+=decoder.decode(value,{stream:true});} return JSON.parse(result+decoder.decode()); }
  finally { await reader.cancel().catch(()=>{}); reader.releaseLock(); }
}
function validate(b) {
  if(!b || typeof b!=='object'||Array.isArray(b)||Object.keys(b).length!==fields.length||!fields.every(k=>Object.hasOwn(b,k)))return false;
  if(b.version!==1||b.scope!=='pikk-public'||!MODES.has(b.mode)||b.allow_tools!==false||b.allow_owner_memory!==false||!Number.isInteger(b.max_tokens)||b.max_tokens<1||b.max_tokens>384)return false;
  const m=b.messages;
  return Array.isArray(m)&&[2,4,6].includes(m.length)&&m.every((x,i)=>x&&typeof x==='object'&&Object.keys(x).length===2&&Object.hasOwn(x,'role')&&Object.hasOwn(x,'content')&&x.role===(i===0?'system':i%2?'user':'assistant')&&typeof x.content==='string'&&x.content.trim()&&new TextEncoder().encode(x.content).length<=32768);
}
export async function relay(request,env,send=fetch){
  if(new URL(request.url).pathname!=='/v1/pikk/assist'||request.method!=='POST')return fail(404);
  if(env.PUBLIC_INFERENCE_ENABLED!=='true')return fail();
  if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get('Content-Type')||''))return fail(415);
  try{
    const origin=new URL(env.UPSTREAM_ORIGIN);
    if(origin.protocol!=='https:'||origin.username||origin.password||origin.port||origin.pathname!=='/'||origin.search||origin.hash||!origin.hostname.includes('.')||origin.hostname==='localhost'||/^[\d.]+$/.test(origin.hostname))return fail();
    const token=env.PUBLIC_INFERENCE_TOKEN, accessId=env.CF_ACCESS_CLIENT_ID, accessSecret=env.CF_ACCESS_CLIENT_SECRET;
    if(typeof token!=='string'||token.length<32||!accessId||!accessSecret)return fail();
    const body=await bounded(request,MAX);
    if(!validate(body))return fail(422);
    const resp=await send(new URL('/v1/pikk/assist',origin),{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','Authorization':`Bearer ${token}`,'CF-Access-Client-Id':accessId,'CF-Access-Client-Secret':accessSecret},body:JSON.stringify(body),redirect:'error',signal:AbortSignal.timeout(17000)});
    if(!resp.ok||resp.redirected||!/^application\/json(?:\s*;|$)/i.test(resp.headers.get('Content-Type')||''))return fail();
    const data=await bounded(resp,32768);
    if(data?.version!==1||data.scope!=='pikk-public'||typeof data.response!=='string'||!data.response.trim()||data.response.length>8000)return fail();
    return Response.json({version:1,scope:'pikk-public',response:data.response.trim()},{headers:{'Cache-Control':'no-store'}});
  }catch{return fail();}
}
export default {fetch(request,env){return relay(request,env);}};
