import { ApiError } from './http.js';

export async function searchPikkWeb(env, query) {
  const url = new URL('https://api.search.brave.com/res/v1/web/search');
  url.search = new URLSearchParams({ q: query, count: '5', safesearch: 'strict', text_decorations: 'false' });
  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json', 'X-Subscription-Token': env.BRAVE_SEARCH_API_KEY },
      signal: AbortSignal.timeout(8000),
      redirect: 'error',
    });
    if (!response.ok) throw new Error();
    const data = await response.json();
    return (Array.isArray(data.web?.results) ? data.web.results : []).slice(0, 5).flatMap(result => {
      try {
        const link = new URL(result.url);
        if (link.protocol !== 'https:' || link.username || link.password) return [];
        return [{
          url: link.href,
          title: String(result.title || link.hostname).slice(0, 160),
          excerpt: String(result.description || '').slice(0, 450),
        }];
      } catch {
        return [];
      }
    });
  } catch {
    throw new ApiError(503, 'pikk_search_unavailable', 'Web search could not complete. Try again later.');
  }
}

export async function createPikkImage(env, prompt) {
  try {
    const result = await env.AI.run('@cf/black-forest-labs/flux-1-schnell', { prompt });
    const image = result?.image;
    if (typeof image !== 'string' || image.length > 4_000_000 || !/^\/9j[A-Za-z0-9+/]*={0,2}$/.test(image)) {
      throw new Error();
    }
    return image;
  } catch {
    throw new ApiError(503, 'pikk_image_unavailable', 'PIKK AI could not create an image from that prompt.');
  }
}
