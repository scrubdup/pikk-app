import { getPikkApiBase } from './auth-client.js';
async function get(path,signal){
  const base=getPikkApiBase();
  if(!base) throw new Error('PIKK API not configured');
  const res=await fetch(base+'/api/girl-talk/'+path,{credentials:'include',cache:'no-store',signal});
  let data=null;try{data=await res.json()}catch{}
  if(!res.ok) throw Object.assign(new Error('Girl Talk unavailable'),{status:res.status});
  return data;
}
export const girlTalkApi={eligibility:signal=>get('eligibility',signal),categories:signal=>get('categories',signal)};
