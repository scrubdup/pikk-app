export function normalizeTopics(value) {
  const topics=value?.topics;
  const valid=id=>typeof id==='string' && id.length<=100 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id);
  if(!Array.isArray(topics)||!topics.length||topics.length>300||new Set(topics.map(t=>t?.id)).size!==topics.length||
     topics.some(t=>!t||!valid(t.id)||typeof t.label!=='string'||!t.label.trim()||t.label.length>100||
       (t.parent!==null&&!valid(t.parent)))) throw new Error('Topic catalog unavailable');
  const roots=new Set(topics.filter(t=>t.parent===null).map(t=>t.id));
  if(topics.some(t=>t.parent!==null&&!roots.has(t.parent))) throw new Error('Topic hierarchy unavailable');
  return topics.map(({id,label,parent})=>({id,label,parent}));
}
export function pickTopic(topics,wanted){return topics.find(t=>t.id===wanted)?.id || topics.find(t=>t.parent===null)?.id || ''}
