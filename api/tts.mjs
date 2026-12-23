// Keyless Spanish TTS proxy for Camino Español so "Tap to hear" plays real Latin American audio
// on every browser and device — even when no OS Spanish speechSynthesis voice is installed.
const ALLOWED_LANGS = new Set(['es-MX', 'es-CO', 'es-AR', 'es-CL', 'es-PE', 'es-PR', 'es-US', 'es-ES', 'es-419']);
const MAX_LEN = 200;
const hits = new Map();

function tooFast(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < 60000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 1000) hits.clear();
  return list.length > 90;
}

export async function GET(request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (tooFast(ip)) return new Response('Too many requests', { status: 429, headers: { 'Cache-Control': 'no-store' } });

  const url = new URL(request.url);
  const rawQ = String(url.searchParams.get('q') || '').replace(/\s+/g, ' ').trim();
  const rawLang = String(url.searchParams.get('lang') || 'es-MX').trim();
  const lang = ALLOWED_LANGS.has(rawLang) ? (rawLang === 'es-419' ? 'es-MX' : rawLang) : 'es-MX';

  if (!rawQ) return new Response('Missing q', { status: 400, headers: { 'Cache-Control': 'no-store' } });
  const q = rawQ.slice(0, MAX_LEN);

  try {
    const upstream = 'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl='
      + encodeURIComponent(lang) + '&q=' + encodeURIComponent(q);
    const res = await fetch(upstream, {
      signal: AbortSignal.timeout(8000),
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    if (!res.ok) {
      return new Response('TTS upstream error', { status: 502, headers: { 'Cache-Control': 'no-store' } });
    }
    const audio = await res.arrayBuffer();
    if (!audio.byteLength) {
      return new Response('Empty audio', { status: 502, headers: { 'Cache-Control': 'no-store' } });
    }
    return new Response(audio, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=86400, s-maxage=604800',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response('TTS unavailable', { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}
