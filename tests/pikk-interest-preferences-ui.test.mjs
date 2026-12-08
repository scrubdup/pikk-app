import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { loadInterestPreferences,persistInterestPreferences,validateCatalog,validateSelection,interestLabel } from '../src/lib/interest-preferences.js'
test('validate server catalog and selections; stable order, safe text labels',()=>{
  const catalog=validateCatalog({interests:['music','pokemon','bmx']})
  assert.deepEqual(validateSelection({interests:['bmx','music']},catalog),['music','bmx'])
  assert.equal(interestLabel('pokemon'),'Pokémon')
  for (const x of [{interests:['<script>']},{interests:['music','music']},{interests:[]}]) assert.throws(()=>validateCatalog(x))
  assert.throws(()=>validateSelection({interests:['unknown']},catalog))
})
test('load and save through server, including clear; failures do not claim persistence',async ()=>{
  let current=['music']
  const api={interestCatalog:async()=>({interests:['music','gaming']}),myInterests:async()=>({interests:current}),saveInterests:async(ids)=>({interests:current=ids})}
  const initial=await loadInterestPreferences(api)
  assert.deepEqual(initial.selected,['music'])
  assert.deepEqual(await persistInterestPreferences(api,initial.catalog,['gaming']),['gaming'])
  assert.deepEqual((await loadInterestPreferences(api)).selected,['gaming'])
  assert.deepEqual(await persistInterestPreferences(api,initial.catalog,[]),[])
  await assert.rejects(()=>persistInterestPreferences({...api,saveInterests:async()=>({interests:['music']})},initial.catalog,['gaming']))
  await assert.rejects(()=>loadInterestPreferences({...api,myInterests:async()=>{throw Object.assign(new Error('unauthorized'),{status:401})}}),{status:401})
})
test('route and API are connected without localStorage fallback',()=>{
  const file=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
  assert.match(file('src/main.js'), /'\/interests':\s*\{ render: renderInterests, bind: bindInterests \}/)
  assert.match(file('src/pages/connect.js'), /href="#\/interests"/)
  assert.match(file('src/api/interests-client.js'), /request\('\/interests\/me',\{method:'PUT'/)
  assert.doesNotMatch(file('src/pages/interests.js'), /localStorage|sessionStorage/)
})
