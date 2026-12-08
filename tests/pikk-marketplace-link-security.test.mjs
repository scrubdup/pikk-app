import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {safeExternalUrl} from '../src/lib/safe-external-url.js';

test('only explicit credential-free HTTPS offer URLs are allowed',()=>{
  assert.equal(safeExternalUrl('https://example.com/shop?a=1&b=2'),'https://example.com/shop?a=1&b=2');
  assert.equal(safeExternalUrl(' HTTPS://EXAMPLE.COM '),'https://example.com/');
  for(const value of ['javascript:alert(1)','data:text/html,hello','file:///tmp/a','http://example.com','//example.com','https:example.com','https://u:p@example.com','https://good.example@bad.example','https://exa\nmple.com','https://example.com\\@bad.example','https://','https://example.com/'+ 'a'.repeat(300),null]) assert.equal(safeExternalUrl(value),'',String(value));
});
test('marketplace validates existing listing links and each submission path',()=>{
  const src=readFileSync(new URL('../src/pages/marketplace.js',import.meta.url),'utf8');
  assert.match(src,/href="\$\{esc\(safeExternalUrl\(l.url\)\)\}"/);
  assert.match(src,/rel="noopener noreferrer"/);
  assert.equal((src.match(/if\(rawUrl&&!url\)return toast/g)||[]).length,3);
  assert.doesNotMatch(src,/href="\$\{esc\(l.url\)\}"/);
});
