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
  } catch { /* Invalid link. */ }
  return null;
}

