import { shellPage, esc } from '../ui.js';
export const MONEY_WATCH_OPTIONS = Object.freeze([
  ['Stocks & markets','#/topics?topic=stocks','Discuss stocks and investing topics.'],
  ['Crypto','#/topics?topic=crypto','Discuss crypto and digital assets.'],
  ['Business & entrepreneurship','#/topics?topic=business','Discuss business ideas and opportunities.'],
  ['Financial literacy','#/topics?topic=financial-literacy','Discuss budgeting, saving and financial education.'],
  ['Economic & market news','#/topics?topic=financial-literacy-economic-news','Community economic discussion; verified market updates planned.'],
  ['Market watchlists',null,'Planned · market data and personal watchlists.'],
  ['Money opportunities','#/topics?topic=opportunities','Community opportunity leads; independently evaluate every offer.'],
]);
export function renderMoneyWatch(){
  return shellPage('Money Watch',`<section class="card" id="pikkMoneyWatch" aria-label="Money Watch">
    <p class="kicker money-kicker">PIKK · MONEY WATCH</p><h2>Your money discussions</h2>
    <p>Separate financial community directory. Discussion topics open in PIKK's shared topic feed. Live quotes, trading, news feeds and lesson tools are not active.</p>
    <div class="directory-grid">${MONEY_WATCH_OPTIONS.map(([title,href,detail])=>{
      const content=`<strong>${esc(title)}</strong><small>${esc(detail)}</small>`;
      return href ? `<a class="btn ghost directory-tile money-action" href="${esc(href)}">${content}</a>` :
        `<span class="btn ghost directory-tile money-action directory-planned" aria-disabled="true">${content}</span>`;
    }).join('')}</div>
    <p>Community posts are not verified financial advice.</p>
    <a class="btn ghost money-action" href="#/directory">Back to Directory</a>
  </section>`);
}
