// Pure helpers for the real interest-preferences screen; no local/demo storage.
const VALID_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
export function interestLabel(id) {
  const special = { pokemon: 'Pokémon', bmx: 'BMX', atvs: 'ATVs', 'dirt-bikes': 'Dirt Bikes', 'western-lifestyle': 'Western Lifestyle', 'home-and-lifestyle': 'Home & Lifestyle' }
  return Object.hasOwn(special,id) ? special[id] : id.split('-').map(word => word[0].toUpperCase()+word.slice(1)).join(' ')
}
export function validateCatalog(value) {
  const ids = value?.interests
  if (!Array.isArray(ids) || !ids.length || ids.length > 100 || new Set(ids).size !== ids.length ||
      !ids.every(id => typeof id === 'string' && id.length <= 64 && VALID_ID.test(id))) {
    throw new Error('Interest catalog unavailable')
  }
  return [...ids]
}
export function validateSelection(value, catalog) {
  const ids = value?.interests
  if (!Array.isArray(ids) || new Set(ids).size !== ids.length || !ids.every(id=>catalog.includes(id))) {
    throw new Error('Interest preferences unavailable')
  }
  return catalog.filter(id=>ids.includes(id))
}
export async function loadInterestPreferences(api, signal) {
  const [rawCatalog, rawPrefs] = await Promise.all([api.interestCatalog(signal), api.myInterests(signal)])
  const catalog = validateCatalog(rawCatalog)
  return {catalog, selected: validateSelection(rawPrefs, catalog)}
}
export async function persistInterestPreferences(api, catalog, selected, signal) {
  const ordered = validateSelection({interests:selected}, catalog)
  const result = validateSelection(await api.saveInterests(ordered,signal),catalog)
  if (result.length !== ordered.length || result.some((id,i)=>id!==ordered[i])) {
    throw new Error('The server did not confirm your selection')
  }
  return result
}
