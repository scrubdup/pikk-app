import { request } from '../api/auth-client.js';
import {shellPage,esc} from '../ui.js';
const topics=[['Coding & development','#/topics?topic=technology-coding'],['AI agents & bots','#/topics?topic=technology-ai-agents'],['Prompt engineering','#/topics?topic=technology-prompts'],['AI tips & learning','#/topics?topic=technology-ai-learning'],['AI tools','#/topics?topic=technology-ai-tools'],['AI news','#/talk?topic=news-ai'],['AI creative tools','#/ai-artists'],['Technology news','#/talk?topic=news-technology'],['Hardware & devices','#/topics?topic=technology-hardware']];
const starters = [
  ['Music promo', 'Draft a music release promo. Ask me for the artist, song title, release date, and the tone first.'],
  ['Livestream title', 'Help me write five short livestream titles. Ask what the stream is about and who it is for.'],
  ['Post caption', 'Help me write three post captions. Ask what I am posting and what action I want people to take.'],
  ['Content plan', 'Help me plan a week of content. Ask about my goal and the formats I can realistically make.'],
];
const modes = [
  ['general', 'Ask anything'], ['web', 'Search the web'], ['image', 'Create an image'],
  ['creator', 'Creator Studio'], ['summary', 'Summarize text'], ['rewrite', 'Rewrite or translate'],
  ['coding', 'Explain code'],
];

export function renderAiHub() {
  return shellPage('PIKK AI', `
    <section class="pikk-ai-workspace card" aria-label="PIKK AI assistant">
      <div class="pikk-ai-toolbar">
        <span class="chip">Hosted preview</span><span class="muted pikk-ai-engine-note">INFINITY engine connection pending</span>
        <div class="row wrap">
          <button type="reset" form="pikk-ai-form" class="btn ghost" data-ai-reset>New chat</button>
          <a class="btn ghost" href="#/support?s=tickets">Support</a>
        </div>
      </div>
      <div class="pikk-ai-welcome" data-ai-welcome>
        <span class="pikk-ai-mark" aria-hidden="true">✦</span>
        <h2>What can I help you with?</h2>
        <div class="pikk-ai-starters" aria-label="Prompt starters">
          ${starters.map(([label, prompt]) => `<button type="button" class="btn ghost" data-ai-starter="${esc(prompt)}">${esc(label)}</button>`).join('')}
        </div>
      </div>
      <div class="pikk-ai-conversation" data-ai-chat role="log" aria-label="Conversation"></div>
      <form id="pikk-ai-form" class="pikk-ai-composer" data-pikk-ai>
        <label class="sr-only" for="pikk-ai-prompt">Your message</label>
        <textarea id="pikk-ai-prompt" name="prompt" rows="3" placeholder="Message PIKK AI…" maxlength="2000" required></textarea>
        <div class="pikk-ai-composer-bar">
          <label class="sr-only" for="pikk-ai-mode">Task</label>
          <select id="pikk-ai-mode" name="mode">${modes.map(([value, label]) => `<option value="${value}">${label}</option>`).join('')}</select>
          <details class="pikk-ai-attachment"><summary>Attach text</summary>
            <label for="pikk-ai-file">Text file, up to 3 KB</label>
            <input id="pikk-ai-file" name="attachment" type="file" accept=".txt,.md,.csv,.json,.log">
          </details>
          <button type="submit" class="btn primary">Send ↑</button>
        </div>
        <p role="status" data-ai-status></p>
        <div class="row wrap">
          <button type="button" class="btn ghost" data-ai-copy disabled>Copy last reply</button>
          <button type="button" class="btn ghost" data-ai-export disabled>Download chat</button>
        </div>
      </form>
      <p class="muted"><a href="#/profile">Sign in with a verified PIKK account</a> to use the hosted preview when available. PIKK AI is the public-facing assistant; the isolated INFINITY connection is not active yet.</p>
    </section>
    <details class="card pikk-ai-resources"><summary>AI and technology communities</summary>
      <div class="grid-2">${topics.map(([name, href]) => `<a class="btn ghost" href="${esc(href)}">${esc(name)}</a>`).join('')}</div>
    </details>
  `);
}

export function bindAiHub(root) {
  const form = root.querySelector('[data-pikk-ai]');
  if (!form) return;
  const status = form.querySelector('[data-ai-status]');
  const chat = root.querySelector('[data-ai-chat]');
  const input = form.elements.prompt;
  const send = form.querySelector('[type="submit"]');
  const reset = root.querySelector('[data-ai-reset]');
  const welcome = root.querySelector('[data-ai-welcome]');
  const copy = form.querySelector('[data-ai-copy]');
  const download = form.querySelector('[data-ai-export]');
  const modePicker = form.elements.mode;
  const attachmentInput = form.elements.attachment;
  modePicker.addEventListener('change', () => {
    attachmentInput.disabled = ['web', 'image'].includes(modePicker.value);
  });
  let transcript = [];
  let history = [];

  const append = (label, content) => {
    const entry = document.createElement('div');
    entry.className = 'pikk-ai-message';
    entry.dataset.role = label === 'You' ? 'user' : 'assistant';
    welcome.hidden = true;
    const heading = document.createElement('strong');
    heading.textContent = label;
    const text = document.createElement('p');
    text.style.whiteSpace = 'pre-wrap';
    text.style.overflowWrap = 'anywhere';
    text.textContent = content;
    entry.append(heading, text);
    chat.append(entry);
    chat.scrollTop = chat.scrollHeight;
    return entry;
  };
  root.querySelectorAll('[data-ai-starter]').forEach(button => {
    button.addEventListener('click', () => {
      input.value = button.dataset.aiStarter;
      input.focus();
    });
  });
  form.addEventListener('reset', event => {
    event.preventDefault();
    welcome.hidden = false;
    history = [];
    transcript = [];
    form.elements.attachment.value = '';
    download.disabled = true;
    chat.replaceChildren();
    input.value = '';
    copy.disabled = true;
    status.textContent = 'New chat ready.';
    input.focus();
  });
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(transcript.at(-1).content);
      status.textContent = 'Last reply copied.';
    } catch {
      status.textContent = 'Clipboard unavailable. You can select and copy the reply.';
    }
  });
  download.addEventListener('click', () => {
    const text = transcript.map(({ role, content }) => `${role === 'user' ? 'You' : 'PIKK AI'}\n${content}`).join('\n\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'PIKK-AI-conversation.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const prompt = input.value.trim();
    if (!prompt || send.disabled) return;
    status.textContent = 'Thinking…';
    send.disabled = reset.disabled = true;
    try {
      const mode = modePicker.value;
      const file = attachmentInput.disabled ? undefined : attachmentInput.files[0];
      if (file && (file.size > 3072 || !/\.(txt|md|csv|json|log)$/i.test(file.name))) {
        throw new Error('Choose a supported text file up to 3 KB.');
      }
      const attachment = file ? await file.text() : undefined;
      const data = await request('/pikk-ai/chat', { method: 'POST', body: { prompt, history, attachment, mode } });
      if (!form.isConnected) return;
      const imageUrl = mode === 'image' && typeof data?.image === 'string' && data.image.startsWith('/9j')
        ? 'data:image/jpeg;base64,' + data.image : '';
      const reply = imageUrl ? 'Image created.' : data?.response;
      if (typeof reply !== 'string') throw new Error('PIKK AI returned no answer.');
      append('You', prompt);
      const entry = append('PIKK AI', reply);
      if (imageUrl) {
        const image = document.createElement('img');
        image.src = imageUrl;
        image.alt = 'Generated image: ' + prompt;
        image.style.maxWidth = '100%';
        const save = document.createElement('a');
        save.href = imageUrl;
        save.download = 'PIKK-AI-image.jpg';
        save.textContent = 'Download image';
        entry.append(image, save);
      }
      if (Array.isArray(data.sources) && data.sources.length) {
        const sources = document.createElement('ol');
        for (const source of data.sources) {
          if (!/^https:\/\//i.test(source.url)) continue;
          const item = document.createElement('li');
          const link = document.createElement('a');
          link.href = source.url;
          link.textContent = source.title;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          item.append(link);
          sources.append(item);
        }
        entry.append(sources);
      }
      if (!imageUrl && mode !== 'web') {
        history = [...history, { role: 'user', content: prompt }, { role: 'assistant', content: reply.slice(0, 2000) }].slice(-4);
      }
      if (input.value.trim() === prompt) input.value = '';
      transcript.push({ role: 'user', content: prompt }, { role: 'assistant', content: reply });
      download.disabled = false;
      copy.disabled = false;
      status.textContent = 'Answer ready.';
    } catch (error) {
      status.textContent = error.status === 404 ? 'Hosted PIKK AI is awaiting activation.' : error.message;
    } finally {
      send.disabled = reset.disabled = false;
    }
  });
}
