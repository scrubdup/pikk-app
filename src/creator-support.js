// TEST MODE: universal creator support entry points. No checkout or payout.
import { esc } from './ui.js';
export const SUPPORT_TYPES = Object.freeze(['profile','post','picture','short','video','live']);
export function supportHref(recipient, type='profile', content='') {
  return '#/donate?' + new URLSearchParams({to:String(recipient||''),kind:type,content:String(content||'')});
}
export function supportLink(recipient, type='profile', content='') {
  if (!recipient) return '';
  return `<a class="btn ghost support-creator-link" href="${esc(supportHref(recipient,type,content))}">Gift / Donate</a>`;
}
