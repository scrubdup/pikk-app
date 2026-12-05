import { describe, it, expect, vi } from 'vitest';
import { ApiError, corsHeaders, errorResponse, readBoundedText, readJson } from '../src/http.js';

const request = (body, headers = {}) => new Request('https://example.test/test', {
  method: 'POST', body, headers: { 'Content-Type': 'application/json', ...headers },
});
describe('bounded request parsing', () => {
  it('accepts valid JSON with parameters and rejects prefix lookalike content types', async () => {
    expect(await readJson(request('{"ok":true}', {'Content-Type':'application/json; charset=utf-8'}))).toEqual({ok:true});
    await expect(readJson(request('{}', {'Content-Type':'application/jsonp'}))).rejects.toMatchObject({status:415});
  });
  it('counts actual UTF-8 bytes rather than JavaScript characters', async () => {
    const body = '{"v":"ééé"}';
    expect(await readJson(request(body), 14)).toEqual({v:'ééé'});
    await expect(readJson(request(body), 13)).rejects.toMatchObject({status:413});
  });
  it('rejects declared oversize bodies before consuming them', async () => {
    await expect(readBoundedText(request('x', {'Content-Length':'999'}), 4)).rejects.toMatchObject({status:413});
  });
  it('rejects oversize bodies without trusting the content length', async () => {
    await expect(readBoundedText(request('12345'), 4)).rejects.toMatchObject({status:413});
  });
  it('decodes split UTF-8 characters and preserves signed webhook text', async () => {
    const bytes = new TextEncoder().encode('é\n');
    const body = new ReadableStream({start(c){c.enqueue(bytes.slice(0,1));c.enqueue(bytes.slice(1));c.close();}});
    const req = new Request('https://example.test/test', {method:'POST',body});
    expect(await readBoundedText(req,3)).toBe('é\n');
  });
  it('cancels an oversized stream rather than reading more chunks', async () => {
    let cancelled = false;
    const body = new ReadableStream({start(c){c.enqueue(new Uint8Array(8));},cancel(){cancelled=true;}});
    const req = new Request('https://example.test/test',{method:'POST',body});
    await expect(readBoundedText(req,4)).rejects.toMatchObject({status:413});
    expect(cancelled).toBe(true);
  });
});

describe('safe API error responses',()=>{
  it('returns standards-compatible retry delay for rate-limited callers',async()=>{
    const r=errorResponse(new ApiError(429,'rate_limited','Too many requests',{retry_after_seconds:17}),'req-1');
    expect(r.status).toBe(429);expect(r.headers.get('Retry-After')).toBe('17');
    expect((await r.json()).error.details.retry_after_seconds).toBe(17);
    expect(errorResponse(new ApiError(400,'bad','Bad',{retry_after_seconds:17}),'req-2').headers.has('Retry-After')).toBe(false);
    expect(errorResponse(new ApiError(429,'rate_limited','Too many',{retry_after_seconds:-2}),'req-3').headers.has('Retry-After')).toBe(false);
  });
  it('exposes retry and request correlation only to allowed CORS origin',()=>{
    const env={ALLOWED_ORIGIN:'https://app.example.test'};
    expect(corsHeaders(env,request('{}',{Origin:env.ALLOWED_ORIGIN}))['Access-Control-Expose-Headers']).toBe('Retry-After, X-Request-Id');
    expect(corsHeaders(env,request('{}',{Origin:'https://untrusted.example.test'}))['Access-Control-Expose-Headers']).toBeUndefined();
  });
  it('never copies unexpected private exception strings into response or logs',async()=>{
    const log=vi.spyOn(console,'error').mockImplementation(()=>{});
    try{
      const r=errorResponse(new Error('private@example.test secret-token-123'),'req-redact');
      expect(r.status).toBe(500);expect(JSON.stringify(await r.json())).not.toMatch(/private@example|secret-token/);
      expect(log).toHaveBeenCalledWith('unhandled','req-redact','internal_error');
      expect(JSON.stringify(log.mock.calls)).not.toMatch(/private@example|secret-token/);
    }finally{log.mockRestore();}
  });
});
