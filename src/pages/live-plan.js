const MAX_HOURS = 744;
const DELIVERY_PER_THOUSAND = 1;
const STORAGE_PER_THOUSAND = 5;
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function estimateLivePlan(hours, averageViewers, keepRecording) {
  if (!Number.isFinite(hours) || hours <= 0 || hours > MAX_HOURS ||
      !Number.isSafeInteger(averageViewers) || averageViewers < 0) return null;
  const broadcastMinutes = Math.ceil(hours * 60);
  const viewerMinutes = broadcastMinutes * averageViewers;
  if (!Number.isSafeInteger(viewerMinutes)) return null;
  const delivery = viewerMinutes * DELIVERY_PER_THOUSAND / 1000;
  const storage = keepRecording ? Math.ceil(broadcastMinutes / 1000) * STORAGE_PER_THOUSAND : 0;
  return { broadcastMinutes, viewerMinutes, delivery, storage, total: delivery + storage };
}

export function renderLivePlan() {
  return `<section class="card" aria-labelledby="live-plan-heading">
    <h3 id="live-plan-heading">Hosted streaming plan · TEST MODE</h3>
    <p>Estimate a month of browser streaming. Actual delivery depends on how long viewers watch. Estimates use Cloudflare Stream rates before tax and any PIKK fees.</p>
    <form data-live-plan>
      <div class="field"><label for="live-plan-hours">Broadcast hours per month</label><input id="live-plan-hours" name="hours" type="number" min="0.1" max="${MAX_HOURS}" step="0.1" value="10" required></div>
      <div class="field"><label for="live-plan-viewers">Average simultaneous viewers</label><input id="live-plan-viewers" name="viewers" type="number" min="0" step="1" value="10" required></div>
      <label><input type="checkbox" name="recording" checked> Estimate capacity for the live recordings</label>
      <button class="btn" type="submit">Calculate estimate</button>
      <p role="status" data-live-plan-result></p>
    </form>
    <p class="muted">Storage is purchased in account-wide blocks. This estimate assumes new recording capacity for all planned hours when selected. Existing recordings and replay viewing can add costs. Hosted checkout is unavailable in test mode.</p>
    <p>Streaming with OBS or a provider app? Share the external link above and have that provider deliver the video.</p>
  </section>`;
}

export function bindLivePlan(root) {
  const form = root.querySelector('[data-live-plan]');
  if (!form) return;
  const output = form.querySelector('[data-live-plan-result]');
  const update = () => {
    const estimate = estimateLivePlan(form.elements.hours.valueAsNumber, form.elements.viewers.valueAsNumber, form.elements.recording.checked);
    output.textContent = estimate ?
      `${estimate.viewerMinutes.toLocaleString('en-US')} viewer-minutes · ${usd.format(estimate.delivery)} delivery + ${usd.format(estimate.storage)} recording capacity = ${usd.format(estimate.total)} estimated per month` :
      'Enter up to 744 broadcast hours and a nonnegative whole number of viewers.';
  };
  form.addEventListener('submit', event => { event.preventDefault(); update(); });
  form.addEventListener('input', update);
  update();
}
