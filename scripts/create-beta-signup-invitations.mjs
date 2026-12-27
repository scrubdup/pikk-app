// Local owner-operated helper. Never run in CI or send output to shared logs.
// Enter tester emails one per line, then EOF. Outputs secret codes and a separate digest manifest.
import { createInterface } from 'node:readline/promises';
import { randomToken } from '../backend/src/crypto.js';
import { betaInviteDigest } from '../backend/src/beta-registration.js';

const emails = new Set();
const read = createInterface({ input: process.stdin, terminal: false });
if (process.stdin.isTTY) process.stderr.write('Enter up to 50 tester emails, one per line. Finish with EOF (Ctrl+D on Unix, Ctrl+Z then Enter on Windows).\n');
for await (const line of read) {
  const email = line.trim().toLowerCase();
  if (!email) continue;
  if (!/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,63}$/.test(email)) throw new Error('Invalid email input');
  emails.add(email);
  if (emails.size > 50) throw new Error('Maximum 50 invitations');
}
if (!emails.size) throw new Error('Enter at least one tester email');
const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000;
const manifest = [];
const invitations = [];
for (const email of emails) {
  const code = randomToken(32);
  invitations.push({ email, code, expiresAt: new Date(expiresAt).toISOString() });
  manifest.push({ digest: await betaInviteDigest(email, code), expiresAt });
}
process.stdout.write(JSON.stringify({ invitations, manifest }, null, 2) + '\n');
