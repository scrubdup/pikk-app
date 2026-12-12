import { it, expect } from 'vitest';
import { env } from 'cloudflare:test';
import { headlines, publisherFeed } from '../src/daily-publishers.js';
import { suggestTicketGuide } from '../src/help-assistant.js';
const date='2026-12-11T12:00:00Z', now=Date.parse(date);
it('reads dated RSS and Atom links, dropping duplicates and unsafe links',()=>{
 const item=link=>`<item><title>A &amp; B</title><link>${link}</link><pubDate>${date}</pubDate></item>`;
 const rows=headlines('<rss><channel>'+item('https://news.test/a')+item('https://news.test/a')+item('javascript:alert(0)')+'</channel></rss>',['World','Publisher'],now);
 expect(rows).toHaveLength(1);
 expect(rows[0].title).toBe('A & B');
 const atom=`<feed><entry><title>Recipe</title><updated>${date}</updated><link rel="self" href="https://news.test/self"/><link rel="alternate" href="https://news.test/story"/></entry></feed>`;
 expect(headlines(atom,['Recipes','Kitchen'],now)[0].url).toBe('https://news.test/story');
 expect(headlines(atom,['Recipes','Kitchen'],now+91*86400000)).toEqual([]);
});
it('reads the migrated publisher store',async()=>expect((await publisherFeed(env)).items).toEqual([]));
it('requires a ticket owned by the requester before suggesting help',async()=>{
 await expect(suggestTicketGuide(env,'unknown','missing')).rejects.toMatchObject({status:404});
});
