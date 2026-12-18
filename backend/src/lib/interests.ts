// Public taxonomy and private persistence are shared by all interest hubs.
export const INTERESTS = Object.freeze([
  'music','gaming','anime','comics','pokemon','cars','skateboarding','bmx',
  'dirt-bikes','atvs','motorcycles','western-lifestyle','horses','fashion',
  'beauty','history','business','stocks','crypto','cooking','fitness','sports',
  'technology','parenting','travel','fishing','art','photography','education',
  'podcasts','collectibles','crafts','books','science','home-and-lifestyle',
] as const)
export type Interest = typeof INTERESTS[number]
const allowed = new Set<string>(INTERESTS)
export const MAX_BODY_BYTES = 4096

export function parseInterests(input: unknown): Interest[] | null {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) return null
  const body = input as Record<string, unknown>
  if (Object.keys(body).length !== 1 || !Array.isArray(body.interests)) return null
  const values = body.interests
  if (values.length > INTERESTS.length || !values.every(v => typeof v === 'string' && allowed.has(v))) return null
  // Stable catalog order avoids ordering-dependent duplicates.
  const selected = new Set(values)
  return INTERESTS.filter(v => selected.has(v))
}

export async function readInterests(db: D1Database, userId: number) {
  const row = await db.prepare('SELECT interests_json, updated_at FROM user_interest_preferences WHERE user_id = ?').bind(userId).first<{interests_json:string;updated_at:string}>()
  if (!row) return { interests: [], updatedAt: null }
  const parsed = parseInterests({ interests: JSON.parse(row.interests_json) })
  if (!parsed) throw new Error('invalid stored preference record')
  return { interests: parsed, updatedAt: row.updated_at }
}

export async function saveInterests(db: D1Database, userId: number, interests: Interest[]) {
  const updatedAt = new Date().toISOString()
  await db.prepare(`INSERT INTO user_interest_preferences (user_id, interests_json, updated_at)
    VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET interests_json=excluded.interests_json, updated_at=excluded.updated_at`)
    .bind(userId, JSON.stringify(interests), updatedAt).run()
  return { interests, updatedAt }
}

export function permittedOrigin(origin: string | undefined, requestUrl: string, environment: string) {
  if (!origin) return true // non-browser requests still require a valid session
  if (origin === 'https://scrubdup.github.io' || origin === new URL(requestUrl).origin) return true
  return environment === 'development' && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
}
