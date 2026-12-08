const idOk=id=>typeof id==='string'&&/^pst_[A-Za-z0-9_-]{1,60}$/.test(id);
export function validPoll(p){
 if(!p||!idOk(p.id)||typeof p.question!=='string'||typeof p.author!=='string'||typeof p.owned!=='boolean'||!Array.isArray(p.options)||p.options.length<2||p.options.length>6)return null;
 const ids=new Set();
 const options=[];
 for(const o of p.options){
  if(!o||!Number.isInteger(o.id)||o.id<0||o.id>5||ids.has(o.id)||typeof o.label!=='string'||!Number.isInteger(o.votes)||o.votes<0)return null;
  ids.add(o.id);options.push({id:o.id,label:o.label,votes:o.votes});
 }
 if(p.voted_option!==null&&!ids.has(p.voted_option))return null;
 if(p.closed_at!==null&&typeof p.closed_at!=='string')return null;
 return {id:p.id,question:p.question,author:p.author,owned:p.owned,closed_at:p.closed_at,voted_option:p.voted_option,options};
}
export function normalizePoll(question,values){
 const q=String(question||'').trim(),options=values.map(v=>String(v||'').trim()).filter(Boolean);
 if(!q||q.length>500||options.length<2||options.length>6||options.some(v=>v.length>120)||new Set(options.map(v=>v.toLowerCase())).size!==options.length)throw new Error('Enter a question and two to six distinct options.');
 return {question:q,options};
}
async function request(base,path,body,fetchImpl){
 if(!/^https:\/\//.test(base||''))return {state:'not_connected'};
 try{
 const opts={credentials:'include',headers:{Accept:'application/json'}};
 if(body!==undefined){opts.method='POST';opts.headers['Content-Type']='application/json';opts.body=JSON.stringify(body);}
 const r=await fetchImpl(base+path,opts),data=await r.json().catch(()=>null);
 if(r.status===503&&data?.error?.code==='polls_disabled')return {state:'inactive'};
 if(r.status===401)return {state:'unauthenticated'};if(r.status===403)return {state:'forbidden'};
 if(!r.ok)return {state:'error',code:data?.error?.code};
 return {state:'ok',data};
 }catch{return {state:'not_connected'};}
}
export async function loadPolls(base,fetchImpl=globalThis.fetch){
 const r=await request(base,'/polls',undefined,fetchImpl);if(r.state!=='ok')return r;
 if(!Array.isArray(r.data?.polls))return {state:'error'};
 const polls=r.data.polls.map(validPoll);return polls.some(x=>!x)?{state:'error'}:{state:'ok',polls};
}
export async function changePoll(base,action,{id,option_id,question,options}={},fetchImpl=globalThis.fetch){
 let path,body;
 if(action==='create'){path='/polls';try{body=normalizePoll(question,options);}catch{return {state:'invalid_action'};}}
 else if(action==='vote'&&idOk(id)&&Number.isInteger(option_id)&&option_id>=0&&option_id<=5){path='/polls/'+id+'/vote';body={option_id};}
 else if(action==='close'&&idOk(id)){path='/polls/'+id+'/close';body={};}
 else return {state:'invalid_action'};
 const r=await request(base,path,body,fetchImpl);if(r.state!=='ok')return r;
 const p=validPoll(r.data?.poll);return p&&(!id||p.id===id)&& (action!=='vote'||p.voted_option===option_id)&&(action!=='close'||p.closed_at!==null)?{state:'ok',poll:p}:{state:'error'};
}
