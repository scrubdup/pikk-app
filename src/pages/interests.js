import { shellPage } from '../ui.js'
import { interestApi } from '../api/interests-client.js'
import { currentAuthGeneration, isAuthGenerationCurrent, onLiveAuthChange } from '../auth/readiness.js'
import { interestLabel, loadInterestPreferences, persistInterestPreferences } from '../lib/interest-preferences.js'

export function renderInterests() {
  return shellPage('PIKK Interests', `
    <section class="card pikk-interests-premium" id="pikkInterests" aria-label="Private interest preferences">
      <p class="kicker">PIKK CONNECT · DISCOVERY</p>
      <h2>What are you into?</h2>
      <p>Choose the topics you want to follow. Your choices are private, optional and saved to your account. Your interest feed shows recent posts matching your selections.</p>
      <p id="interestStatus" role="status" aria-live="polite">Loading your preferences…</p>
      <a href="#/profile" class="btn ghost" id="interestSignIn" hidden>Sign in to PIKK</a>
      <button class="btn ghost" type="button" id="interestRetry" hidden>Try again</button>
      <form id="interestForm" hidden>
        <fieldset id="interestFields" style="border:0;padding:0;margin:0;min-width:0">
          <legend>Choose interests</legend>
          <div id="interestOptions" class="row wrap" style="gap:12px;margin:12px 0"></div>
        </fieldset>
        <p id="interestCount" aria-live="polite">0 selected</p>
        <div class="row wrap" style="gap:8px">
          <button class="btn primary" type="submit" id="interestSave">Save interests</button>
          <button class="btn ghost" type="button" id="interestClear">Clear all</button>
        </div>
      </form>
      <a class="btn primary" href="#/topics?feed=personalized" style="margin-top:12px">My interest feed</a>
      <a class="btn ghost" href="#/topics">Browse topic discussions</a>
      <a class="btn ghost" href="#/posts?tab=interests">My interests in Posts</a>
      <a class="btn ghost" href="#/music#artist-discovery">Discover music artists</a>
      <a class="btn ghost" href="#/videos#artist-discovery">Discover artist videos</a>
      <a class="btn ghost" href="#/connect" style="margin-top:12px">Back to Connect</a>
    </section>
  `)
}

export function bindInterests(root, client = interestApi) {
  const panel = root.querySelector('#pikkInterests')
  if (!panel) return
  const form = panel.querySelector('#interestForm'), options = panel.querySelector('#interestOptions')
  const fields = panel.querySelector('#interestFields'), status = panel.querySelector('#interestStatus')
  const retry = panel.querySelector('#interestRetry'), signIn = panel.querySelector('#interestSignIn')
  const save = panel.querySelector('#interestSave'), clear = panel.querySelector('#interestClear')
  const count = panel.querySelector('#interestCount')
  let catalog = [], selected = [], busy = false, generation = 0, authGeneration = currentAuthGeneration()
  const alive = (version) => panel.isConnected && version === generation && isAuthGenerationCurrent(authGeneration)
  function showError(err, loading) {
    const signedOut = err?.status === 401 || err?.status === 403
    status.textContent = signedOut ? 'Sign in with your PIKK account to access private interests.' :
      (loading ? 'Could not load interests. No preferences were saved locally.' :
        'Unable to save. Your changes have not been confirmed. Try saving again.')
    signIn.hidden = !signedOut
    retry.hidden = !loading || signedOut
    if (loading || signedOut) form.hidden = true
  }
  function setBusy(value) { busy=value; fields.disabled=value; save.disabled=value; clear.disabled=value }
  function countSelected() { count.textContent = selected.length + ' selected' }
  function renderOptions() {
    options.replaceChildren()
    for (const id of catalog) {
      const label = panel.ownerDocument.createElement('label')
      label.className = 'btn ghost pikk-interest-option'
      const input = panel.ownerDocument.createElement('input')
      input.type = 'checkbox'; input.value = id; input.checked = selected.includes(id)
      input.addEventListener('change', () => {
        if (busy) return
        selected = catalog.filter(item => item===id ? input.checked : selected.includes(item))
        countSelected()
        status.textContent = 'Unsaved changes.'
      })
      label.append(input, panel.ownerDocument.createTextNode(' '+interestLabel(id)))
      options.append(label)
    }
    countSelected()
  }
  async function load() {
    authGeneration = currentAuthGeneration()
    const version = ++generation
    retry.hidden = true; signIn.hidden = true; form.hidden = true
    status.textContent='Loading your preferences…'; setBusy(true)
    try {
      const data = await loadInterestPreferences(client)
      if (!alive(version)) return
      catalog=data.catalog; selected=data.selected
      renderOptions(); form.hidden=false
      status.textContent='Choose your interests, then save.'
    } catch (err) { if (alive(version)) showError(err,true) }
    finally { if (alive(version)) setBusy(false) }
  }
  const unsubscribe = onLiveAuthChange(() => {
    if (!panel.isConnected || isAuthGenerationCurrent(authGeneration)) return
    generation++; catalog=[]; selected=[]; options.replaceChildren(); countSelected()
    setBusy(false); form.hidden=true; retry.hidden=false; signIn.hidden=true
    status.textContent='Your account changed. Reload your preferences.'
  })
  const observer = new MutationObserver(() => {
    if (!panel.isConnected) { unsubscribe(); observer.disconnect() }
  })
  observer.observe(panel.ownerDocument.body, {childList:true,subtree:true})
  retry.addEventListener('click',load)
  clear.addEventListener('click',()=>{
    if (busy) return
    selected=[]; renderOptions(); status.textContent='Unsaved changes. Save to clear your preferences.'
  })
  form.addEventListener('submit',async (event)=>{
    event.preventDefault()
    if (busy || form.hidden) return
    if (!isAuthGenerationCurrent(authGeneration)) { form.hidden=true; retry.hidden=false; status.textContent='Your account changed. Reload your preferences.'; return }
    const version = ++generation
    const snapshot = [...selected]
    setBusy(true); status.textContent='Saving your preferences…'
    try {
      const confirmed = await persistInterestPreferences(client,catalog,snapshot)
      if (!alive(version)) return
      selected = confirmed; renderOptions()
      status.textContent='Your interests are saved to your PIKK account.'
    } catch (err) { if (alive(version)) showError(err,false) }
    finally { if (alive(version)) setBusy(false) }
  })
  void load()
}
