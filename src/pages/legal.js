// t377u — Terms + Privacy (drafts). No terms/privacy route existed, so these are new. Draft — pending legal review.
import { shellPage } from '../ui.js';
import { renderMusicRightsNotice } from '../music-rights-notice.js';
export const SECURITY_HREF = '#/terms?s=security';
export const SECURITY_TEXT = 'PIKK aims to protect personal information, but no online service can guarantee absolute security. By creating an account, you acknowledge that unauthorized access, cyberattacks and data breaches may occur. To the extent permitted by applicable law, PIKK and its owners seek to limit liability for losses caused by third-party attacks beyond PIKK’s reasonable control. Nothing in this notice waives rights or remedies that cannot lawfully be waived, excuses PIKK from its own applicable legal obligations, or limits liability where prohibited. PIKK will investigate security incidents and provide notifications when required by law.';
export function renderSignupSecurityNotice() {
  return `<section class="card pikk-legal-section" aria-label="Security and data breach notice" data-signup-security-notice>
      <h3>Security &amp; Data Breach Notice</h3>
      <p class="muted">Draft — pending legal review. ${SECURITY_TEXT}</p>
      <p><a href="${SECURITY_HREF}">Security &amp; Limitation of Liability</a> · <a href="#/terms">Terms (draft)</a> · <a href="#/privacy">Privacy (draft)</a></p>
    </section>`;
}
const draft = '<span class="chip pikk-legal-draft">Draft — pending legal review</span>';
export function renderTerms() {
  return shellPage('Terms', `
    <div class="card"><p class="kicker">PIKK Terms of Service</p>${draft}<p>Full Terms ship before public launch. See also <a href="#/guidelines">Community Guidelines</a> and <a href="#/privacy">Privacy</a>.</p></div>
    <section class="card pikk-legal-section" id="terms-security" aria-labelledby="terms-security-h">
      <h2 id="terms-security-h">Security &amp; Data Breach / Limitation of Liability</h2>${draft}
      <p>${SECURITY_TEXT}</p>
    </section>
    <section class="card pikk-legal-section" id="terms-music-rights" aria-labelledby="terms-music-rights-h">
      <h2 id="terms-music-rights-h">Music, Beats &amp; Intellectual Property Protection</h2>${draft}
      <p>Proposed policy: creators retain ownership except where a separate valid agreement transfers or licenses rights. A purchase is not an automatic copyright assignment. Uploaders must have permission for the rights they use. Rights verification and human review must precede external claims.</p>
      <p>PIKK plans a formal U.S. DMCA process, including a designated agent, public reporting instructions, notices and counter-notices, repeat-infringer procedures, appeals and secure review records. Designation and legal review are pending. This page is not an active DMCA agent designation or a final agreement.</p>
      <p><a href="https://www.copyright.gov/dmca-directory/" target="_blank" rel="noopener noreferrer">U.S. Copyright Office designated-agent directory</a></p>
      ${renderMusicRightsNotice()}
    </section>`, { badge: 'DRAFT' });
}
export function renderPrivacy() {
  return shellPage('Privacy', `
    <div class="card"><p class="kicker">PIKK Privacy</p>${draft}<p>TEST MODE: PIKK account details and some activity are handled by the backend. The full Privacy Policy, including data collection, retention, rights and incident response, requires legal review before public launch.</p>
    <p><a href="${SECURITY_HREF}">Security &amp; Data Breach / Limitation of Liability</a></p></div>`, { badge: 'DRAFT' });
}
export function bindTerms() {
  if (typeof location !== 'undefined' && /[?&]s=security\b/.test(location.hash)) setTimeout(() => document.getElementById('terms-security')?.scrollIntoView({ block: 'start' }), 50);
}
