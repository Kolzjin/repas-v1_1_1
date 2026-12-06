// Proxy CORS optionnel (Cloudflare Workers, offre gratuite). Ne relaie que l'API Flipp.
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
export default {
  async fetch(req) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const target = new URL(req.url).searchParams.get('url') || '';
    if (!target.startsWith('https://flyers-ng.flippback.com/')) return new Response('forbidden', { status: 403, headers: CORS });
    const r = await fetch(target, { headers: { 'user-agent': 'Mozilla/5.0' } });
    return new Response(r.body, { status: r.status, headers: { ...CORS, 'content-type': 'application/json' } });
  }
};
