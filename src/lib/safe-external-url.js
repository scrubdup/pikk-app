// Untrusted user-entered outbound links must be explicit HTTPS URLs, never active script/data schemes.
export function safeExternalUrl(value) {
  if (typeof value !== 'string') return '';
  const raw=value.trim();
  if (!/^https:\/\//i.test(raw) || raw.length>300 || /[\x00-\x1f\x7f\\]/.test(raw)) return '';
  try {
    const url=new URL(raw);
    if (url.protocol!=='https:' || !url.hostname || url.username || url.password || url.href.length>300) return '';
    return url.href;
  } catch { return ''; }
}
