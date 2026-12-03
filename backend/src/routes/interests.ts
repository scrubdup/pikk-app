import { Hono } from 'hono'
import { requireAuth } from '../lib/middleware'
import { INTERESTS, MAX_BODY_BYTES, parseInterests, readInterests, saveInterests, permittedOrigin } from '../lib/interests'

const interests = new Hono<{ Bindings: { DB: D1Database; ENVIRONMENT: string } }>()
interests.get('/catalog', c => c.json({ interests: INTERESTS }))
interests.use('/me', async (c, next) => {
  c.header('Cache-Control', 'private, no-store')
  if (!permittedOrigin(c.req.header('origin'), c.req.url, c.env.ENVIRONMENT)) {
    return c.json({ error: 'origin not permitted' }, 403)
  }
  await next()
})
interests.get('/me', requireAuth, async c => {
  try { return c.json(await readInterests(c.env.DB, c.get('user').id)) }
  catch { return c.json({ error: 'interest preferences unavailable' }, 503) }
})
interests.put('/me', requireAuth, async c => {
  const contentType = c.req.header('content-type')?.split(';')[0].trim().toLowerCase()
  if (contentType !== 'application/json') return c.json({ error: 'JSON required' }, 415)
  const reader = c.req.raw.body?.getReader()
  if (!reader) return c.json({ error: 'JSON required' }, 400)
  let size = 0
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let raw = ''
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > MAX_BODY_BYTES) {
        await reader.cancel()
        return c.json({ error: 'request too large' }, 413)
      }
      raw += decoder.decode(value, { stream: true })
    }
    raw += decoder.decode()
  } catch { return c.json({ error: 'invalid request body' }, 400) }
  finally { reader.releaseLock() }
  let input: unknown
  try { input = JSON.parse(raw) } catch { return c.json({ error: 'invalid JSON' }, 400) }
  const selected = parseInterests(input)
  if (selected === null) return c.json({ error: 'invalid interests' }, 400)
  try { return c.json(await saveInterests(c.env.DB, c.get('user').id, selected)) }
  catch { return c.json({ error: 'interest preferences unavailable' }, 503) }
})
export default interests
