import { request } from '../api/auth-client.js';
import {shellPage,esc} from '../ui.js';
const topics=[['Coding & development','#/topics?topic=technology-coding'],['AI agents & bots','#/topics?topic=technology-ai-agents'],['Prompt engineering','#/topics?topic=technology-prompts'],['AI tips & learning','#/topics?topic=technology-ai-learning'],['AI tools','#/topics?topic=technology-ai-tools'],['AI news','#/talk?topic=news-ai'],['AI creative tools','#/ai-artists'],['Technology news','#/talk?topic=news-technology'],['Hardware & devices','#/topics?topic=technology-hardware']];
export function renderAiHub(){return shellPage('PIKK AI',`<section class="card" aria-labelledby="pikk-ai-heading"><h2 id="pikk-ai-heading">Ask PIKK AI</h2><p>Get help drafting captions, planning content, or exploring an idea.</p><form data-pikk-ai><div class="field"><label for="pikk-ai-prompt">Your message</label><textarea id="pikk-ai-prompt" name="prompt" rows="4" maxlength="2000" required></textarea></div><button type="submit" class="btn primary">Send</button><p role="status" data-ai-status></p><p hidden data-ai-answer style="white-space:pre-wrap;overflow-wrap:anywhere"></p></form><p class="muted">Hosted preview · Verified PIKK account required when enabled. <a href="#/profile">Open account</a></p></section><section class="card"><h2>Artificial intelligence</h2><p>Explore coding, bots, prompts, practical AI tips, creative tools and technology communities.</p><div class="grid-2">${topics.map(([name,href])=>`<a class="btn ghost" href="${esc(href)}">${esc(name)}</a>`).join('')}</div><p class="muted">Community discussions; automated source-verified news ingestion and personalized lessons are not connected yet.</p></section>`);}

export function bindAiHub(root) {
  const form = root.querySelector('[data-pikk-ai]');
  if (!form) return;
  const status = form.querySelector('[data-ai-status]');
  const answer = form.querySelector('[data-ai-answer]');
  const button = form.querySelector('button');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const prompt = form.elements.prompt.value.trim();
    if (!prompt || button.disabled) return;
    answer.hidden = true;
    status.textContent = 'Thinking…';
    button.disabled = true;
    try {
      const data = await request('/pikk-ai/chat', { method: 'POST', body: { prompt } });
      if (typeof data?.response !== 'string') throw new Error('PIKK AI returned no answer.');
      answer.textContent = data.response;
      answer.hidden = false;
      status.textContent = 'Answer ready.';
    } catch (error) {
      status.textContent = error.status === 404 ? 'Hosted PIKK AI is awaiting activation.' : error.message;
    } finally {
      button.disabled = false;
    }
  });
}
