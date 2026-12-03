// Deliberately localhost-only. No production accounts, credentials, or data.
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
const base = 'http://127.0.0.1:8793'
async function call(path, {method='GET', token, body, headers={}} = {}) {
  const res = await fetch(base+path,{
    method,
    headers: {...(token?{Authorization:'Bearer '+token}:{}),
      ...(body!==undefined?{'Content-Type':'application/json'}:{}), ...headers},
    ...(body!==undefined?{body:JSON.stringify(body)}:{}),
    signal: AbortSignal.timeout(15000),
  })
  return {status:res.status, data:await res.json()}
}
async function signup() {
  const id=randomUUID()
  const out=await call('/auth/signup',{method:'POST',body:{email:'interest-'+id+'@example.com',password:'PIKK-Local-Test-9!'+id.slice(0,8),displayName:'Interest smoke'}})
  assert.equal(out.status,201,'local signup must succeed')
  assert.ok(typeof out.data.sessionId==='string' && out.data.sessionId.length>0)
  return out.data.sessionId
}
assert.equal((await call('/interests/catalog')).status,200)
assert.equal((await call('/interests/me')).status,401)
const a=await signup(), b=await signup()
assert.deepEqual((await call('/interests/me',{token:a})).data.interests,[])
assert.equal((await call('/interests/me',{method:'PUT',token:a,body:{interests:['gaming'],userId:2}})).status,400)
assert.equal((await call('/interests/me',{token:a,headers:{Origin:'https://evil.example'}})).status,403)
const saved=await call('/interests/me',{method:'PUT',token:a,body:{interests:['gaming','anime']}})
assert.equal(saved.status,200)
assert.deepEqual(saved.data.interests,['gaming','anime'])
assert.deepEqual((await call('/interests/me',{token:b})).data.interests,[])
assert.deepEqual((await call('/interests/me',{token:a})).data.interests,['gaming','anime'])
assert.equal((await call('/interests/me',{method:'PUT',token:a,body:{interests:[]}})).status,200)
assert.deepEqual((await call('/interests/me',{token:a})).data.interests,[])
console.log('Local Worker: anonymous denial, signup, validation, origin check, isolation, save and clear passed.')
