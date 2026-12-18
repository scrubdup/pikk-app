import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { INTERESTS, parseInterests, readInterests, saveInterests, permittedOrigin } from '../src/lib/interests.ts'

test('catalog contains requested interests; reject arbitrary fields and invalid tags', () => {
  for (const item of ['gaming','pokemon','comics','anime','bmx','atvs','western-lifestyle','history','stocks']) assert.ok(INTERESTS.includes(item))
  assert.deepEqual(parseInterests({interests:['bmx','gaming','bmx']}), ['gaming','bmx'])
  assert.deepEqual(parseInterests({interests:[]}), [])
  for (const input of [null, [], {}, {interests:['unknown']}, {interests:[5]}, {interests:['music'], userId:2}, {interests:Array(100).fill('music')}]) assert.equal(parseInterests(input),null)
})
test('private persistence, replacement, clear, foreign key cascade and valid JSON constraints', async () => {
  const sql = new DatabaseSync(':memory:')
  sql.exec('PRAGMA foreign_keys=ON; CREATE TABLE users(id INTEGER PRIMARY KEY); INSERT INTO users VALUES(1),(2);')
  sql.exec(readFileSync(new URL('../migrations/0017_interest_preferences.sql',import.meta.url),'utf8'))
  const db={prepare(query){return {bind(...args){return {async first(){return sql.prepare(query).get(...args)}, async run(){return sql.prepare(query).run(...args)}}}}}}
  assert.deepEqual(await readInterests(db,1),{interests:[],updatedAt:null})
  await saveInterests(db,1,['gaming','cars'])
  await saveInterests(db,2,['history'])
  assert.deepEqual((await readInterests(db,1)).interests,['gaming','cars'])
  assert.deepEqual((await readInterests(db,2)).interests,['history'])
  await saveInterests(db,1,['anime'])
  assert.deepEqual((await readInterests(db,1)).interests,['anime'])
  await saveInterests(db,1,[])
  assert.deepEqual((await readInterests(db,1)).interests,[])
  assert.throws(()=>sql.exec("UPDATE user_interest_preferences SET interests_json='invalid' WHERE user_id=2"))
  sql.exec('DELETE FROM users WHERE id=2')
  assert.equal((await readInterests(db,2)).updatedAt,null)
  sql.close()
})
test('cross-origin access is limited to published frontend and same-origin; local development only',()=>{
  const url='https://pikk-api.example.workers.dev/interests/me'
  assert.equal(permittedOrigin('https://scrubdup.github.io',url,'production'),true)
  assert.equal(permittedOrigin('https://pikk-api.example.workers.dev',url,'production'),true)
  assert.equal(permittedOrigin('https://scrubdup.github.io.evil.example',url,'production'),false)
  assert.equal(permittedOrigin('null',url,'production'),false)
  assert.equal(permittedOrigin('http://localhost:5173',url,'production'),false)
  assert.equal(permittedOrigin('http://localhost:5173',url,'development'),true)
})
