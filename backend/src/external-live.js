export const EXTERNAL_LIVE_CATEGORY = 'External Live';

export function externalLiveLink(input) {
  try {
    const url = new URL(input);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
    if (['www.youtube.com', 'youtube.com'].includes(url.hostname) &&
        /^\/live\/[\w-]{11}\/?$/.test(url.pathname)) {
      return 'https://www.youtube.com' + url.pathname.replace(/\/$/, '');
    }
    if (['www.twitch.tv', 'twitch.tv'].includes(url.hostname) &&
        /^\/[a-z0-9_]{3,25}\/?$/i.test(url.pathname) &&
        !['directory', 'downloads', 'settings', 'subscriptions', 'inventory', 'dashboard', 'videos', 'wallet', 'drops', 'search'].includes(url.pathname.replaceAll('/', '').toLowerCase())) {
      return 'https://www.twitch.tv/' + url.pathname.replaceAll('/', '').toLowerCase();
    }
    if (['kick.com', 'www.kick.com'].includes(url.hostname) &&
        /^\/[a-z0-9_][a-z0-9_-]{1,24}\/?$/i.test(url.pathname) &&
        !['browse','categories','dashboard','following','search','settings','terms','privacy','login','signup','about','community','help','partners','security','dmca'].includes(url.pathname.replaceAll('/', '').toLowerCase())) {
      return 'https://kick.com/' + url.pathname.replaceAll('/', '').toLowerCase();
    }
    const path = url.pathname.replace(/\/$/, '');
    if (['tiktok.com', 'www.tiktok.com', 'm.tiktok.com'].includes(url.hostname) &&
        /^\/@[a-z0-9_.]{2,24}\/live$/i.test(path)) {
      return 'https://www.tiktok.com' + path;
    }
    if (['x.com', 'www.x.com', 'twitter.com', 'www.twitter.com'].includes(url.hostname) &&
        /^\/i\/broadcasts\/[a-z0-9]{5,40}$/i.test(path)) {
      return 'https://x.com' + path;
    }
    if (['facebook.com', 'www.facebook.com', 'm.facebook.com'].includes(url.hostname)) {
      if (path === '/watch' || path === '/live') {
        const id = url.searchParams.get('v');
        if (/^\d+$/.test(id || '')) return 'https://www.facebook.com/watch/?v=' + id;
      }
      if (/^\/(?:[\w.-]+\/videos\/\d+|share\/v\/[\w-]+)$/.test(path)) {
        return 'https://www.facebook.com' + path;
      }
    }
    if (url.hostname === 'fb.watch' && /^\/(?:v\/)?[a-z0-9_-]+$/i.test(path)) {
      return 'https://fb.watch' + path + '/';
    }
  } catch { /* Invalid link. */ }
  return null;
}

