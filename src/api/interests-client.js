import { getPikkApiBase } from './auth-client.js';
async function request(path,{method='GET',body,signal}={}){
  const base=getPikkApiBase();
  if(!base) throw Object.assign(new Error('PIKK API not configured'),{code:'api_not_configured'});
  const res=await fetch(base+path,{method,credentials:'include',cache:'no-store',signal,
    headers:body===undefined?undefined:{'Content-Type':'application/json'},
    body:body===undefined?undefined:JSON.stringify(body)});
  let data=null;try{data=await res.json()}catch{}
  if(!res.ok) throw Object.assign(new Error(data?.error?.message||'Request failed'),{status:res.status,code:data?.error?.code});
  return data;
}
export const interestApi={
  interestCatalog:signal=>request('/interests/catalog',{signal}),
  topics:signal=>request('/interests/topics',{signal}),
  myInterests:signal=>request('/interests/me',{signal}),
  saveInterests:(interests,signal)=>request('/interests/me',{method:'PUT',body:{interests},signal}),
};
