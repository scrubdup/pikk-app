import { request } from '../api/auth-client.js';
import {shellPage,esc} from '../ui.js';
const topics=[['Coding & development','#/topics?topic=technology-coding'],['AI agents & bots','#/topics?topic=technology-ai-agents'],['Prompt engineering','#/topics?topic=technology-prompts'],['AI tips & learning','#/topics?topic=technology-ai-learning'],['AI tools','#/topics?topic=technology-ai-tools'],['AI news','#/talk?topic=news-ai'],['AI creative tools','#/ai-artists'],['Technology news','#/talk?topic=news-technology'],['Hardware & devices','#/topics?topic=technology-hardware']];
const starters = [
  ['Music promo', 'Draft a music release promo. Ask me for the artist, song title, release date, and the tone first.'],
  ['Livestream title', 'Help me write five short livestream titles. Ask what the stream is about and who it is for.'],
  ['Post caption', 'Help me write three post captions. Ask what I am posting and what action I want people to take.'],
  ['Content plan', 'Help me plan a week of content. Ask about my goal and the formats I can realistically make.'],
];
export function renderAiHub(){return shellPage('PIKK AI',`<section class="card" aria-labelledby="pikk-ai-heading"><h2 id="pikk-ai-heading">Ask PIKK AI</h2><p>Get help drafting captions, planning content, or exploring an idea.</p><div class="row wrap" aria-label="Prompt starters">${starters.map(([label, prompt]) => `<button type="button" class="btn ghost" data-ai-starter="${esc(prompt)}">${esc(label)}</button>`).join('')}<a class="btn ghost" href="#/support?s=tickets">Get PIKK support</a></div><div data-ai-chat role="log" aria-label="Conversation" style="max-height:50vh;overflow:auto"></div><form data-pikk-ai><div class="field"><label for="pikk-ai-prompt">Your message</label><textarea id="pikk-ai-prompt" name="prompt" rows="4" maxlength="2000" required></textarea></div><button type="submit" class="btn primary">Send</button><p role="status" data-ai-status></p><button type="button" class="btn ghost" data-ai-reset>New chat</button><button type="button" class="btn ghost" data-ai-copy disabled>Copy last reply</button></form><p class="muted">Hosted preview · Verified PIKK account required when enabled. <a href="#/profile">Open account</a></p></section><section class="card"><h2>Artificial intelligence</h2><p>Explore coding, bots, prompts, practical AI tips, creative tools and technology communities.</p><div class="grid-2">${topics.map(([name,href])=>`<a class="btn ghost" href="${esc(href)}">${esc(name)}</a>`).join('')}</div><p class="muted">Community discussions; automated source-verified news ingestion and personalized lessons are not connected yet.</p></section>`);}

export function bindAiHub(root) {
  const form = root.querySelector('[data-pikk-ai]');
  if (!form) return;
  const status = form.querySelector('[data-ai-status]');
  const chat = root.querySelector('[data-ai-chat]');
  const input = form.elements.prompt;
  const send = form.querySelector('[type="submit"]');
  const reset = form.querySelector('[data-ai-reset]');
  const copy = form.querySelector('[data-ai-copy]');
  let history = [];

  const append = (label, content) => {
    const entry = document.createElement('div');
    entry.className = 'card';
    const heading = document.createElement('strong');
    heading.textContent = label;
    const text = document.createElement('p');
    text.style.whiteSpace = 'pre-wrap';
    text.style.overflowWrap = 'anywhere';
    text.textContent = content;
    entry.append(heading, text);
    chat.append(entry);
    chat.scrollTop = chat.scrollHeight;
  };
  root.querySelectorAll('[data-ai-starter]').forEach(button => {
    button.addEventListener('click', () => {
      input.value = button.dataset.aiStarter;
      input.focus();
    });
  });
  reset.addEventListener('click', () => {
    history = [];
    chat.replaceChildren();
    input.value = '';
    copy.disabled = true;
    status.textContent = 'New chat ready.';
    input.focus();
  });
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(history.at(-1).content);
      status.textContent = 'Last reply copied.';
    } catch {
      status.textContent = 'Clipboard unavailable. You can select and copy the reply.';
    }
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const prompt = input.value.trim();
    if (!prompt || send.disabled) return;
    status.textContent = 'Thinking…';
    send.disabled = reset.disabled = true;
    try {
      const data = await request('/pikk-ai/chat', { method: 'POST', body: { prompt, history } });
      if (!form.isConnected) return;
      if (typeof data?.response !== 'string') throw new Error('PIKK AI returned no answer.');
      append('You', prompt);
      append('PIKK AI', data.response);
      history = [...history, { role: 'user', content: prompt }, { role: 'assistant', content: data.response.slice(0, 2000) }].slice(-4);
      if (input.value.trim() === prompt) input.value = '';
      copy.disabled = false;
      status.textContent = 'Answer ready.';
    } catch (error) {
      status.textContent = error.status === 404 ? 'Hosted PIKK AI is awaiting activation.' : error.message;
    } finally {
      send.disabled = reset.disabled = false;
    }
  });
}
