import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const L = await import('../src/pages/legal.js');
const read = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
test('t377u: Terms has exact Security & Data Breach text, draft label, anchor; linked from Privacy + Signup', () => {
  const exact = 'PIKK aims to protect personal information, but no online service can guarantee absolute security. By creating an account, you acknowledge that unauthorized access, cyberattacks and data breaches may occur. To the extent permitted by applicable law, PIKK and its owners seek to limit liability for losses caused by third-party attacks beyond PIKK’s reasonable control. Nothing in this notice waives rights or remedies that cannot lawfully be waived, excuses PIKK from its own applicable legal obligations, or limits liability where prohibited. PIKK will investigate security incidents and provide notifications when required by law.';
  const t = L.renderTerms();
  assert.ok(t.includes(exact)); assert.match(t, /Security &amp; Data Breach \/ Limitation of Liability/);
  assert.match(t, /Draft — pending legal review/); assert.match(t, /id="terms-security"/);
  assert.match(L.renderPrivacy(), /href="#\/terms\?s=security"/);
  assert.match(L.renderSignupSecurityNotice(), /href="#\/terms\?s=security"/);
  assert.ok(L.renderSignupSecurityNotice().includes(exact));
  assert.match(read('src/pages/shells.js'), /renderSignupSecurityNotice\(\)/);
  const m = read('src/main.js'); assert.match(m, /'\/terms': \{ render: renderTerms, bind: bindTerms \}/); assert.match(m, /'\/privacy': \{ render: renderPrivacy \}/);
});
