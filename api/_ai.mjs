// The one place that talks to the AI. It only uses models of the Gemini API that are free, with the key in GEMINI_API_KEY.
// There is no paid fallback on purpose: when the free allowance is used up, the page says so.
// Each model has its own allowance, so when one is busy or used up the next one answers. Change the list with GEMINI_MODELS.
const URL_ = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const MODELS = (process.env.GEMINI_MODELS || 'gemini-helium,gemini-3.8-flash,gemini-3.5-flash-lite').split(',').map(s => s.trim()).filter(Boolean);
const TOTAL_MS = 40000, ONE_MS = 9000, PER_MINUTE = 20;

export const str = { type: 'string' };
export const obj = props => ({ type: 'object', additionalProperties: false, required: Object.keys(props), properties: props });
export const clip = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
export const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
/* Two German texts that only differ in capitals, punctuation or ä/ae */
export const same = (a, b) => { const f = s => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^\p{L}\p{N}]+/gu, ' ').trim(); return f(a) === f(b); };

const fail = (kind, message, status) => Object.assign(new Error(message || kind), { kind, status });
/* What went wrong, in the page's words: busy (try again in a minute), credit (today's free allowance is gone), key, failed */
function kindOf(status, error) {
  const code = `${error?.code || ''} ${error?.status || ''}`.toLowerCase();
  if (status === 429) return /quota_exceeded/.test(code) ? 'credit' : 'busy';
  if (status === 402) return 'credit';
  if (status === 401 || status === 403 || (status === 400 && /api key/i.test(error?.message || ''))) return 'key';
  return 'failed';
}

async function askOne(model, { system, input, schema }, key, ms) {
  const res = await fetch(URL_, {
    method: 'POST', signal: AbortSignal.timeout(ms),
    headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model, input, system_instruction: system, store: false, // store: false: Google does not keep the exchange for later
      generation_config: { thinking_level: 'low', max_output_tokens: 6000 },
      response_format: { type: 'text', mime_type: 'application/json', schema },
    }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw fail(kindOf(res.status, data?.error), clip(data?.error?.message, 200), res.status);
  const text = (data?.steps || []).filter(s => s?.type === 'model_output').flatMap(s => s.content || []).filter(c => c?.type === 'text').map(c => c.text).join('');
  try { return JSON.parse(text); } catch { throw fail('failed', `unreadable answer, status ${clip(data?.status, 40)}`); }
}

/* {system, input, schema} -> the model's answer as an object */
export async function ask(job, key = process.env.GEMINI_API_KEY, models = MODELS) {
  if (!key) throw fail('key', 'GEMINI_API_KEY is not set');
  const until = Date.now() + TOTAL_MS; let worst = null;
  for (const [i, model] of models.entries()) {
    const left = until - Date.now(); if (left < 3000) break;
    try { return await askOne(model, job, key, i < models.length - 1 ? Math.min(ONE_MS, left) : left); } catch (err) {
      const e = err?.kind ? err : fail('failed', err?.message);
      console.error('ai', model, e.kind, e.status || '', e.message);
      if (e.kind === 'key') throw e; // the same key will not work for the next model either
      if (!worst || e.kind === 'busy' || worst.kind === 'failed') worst = e; // busy passes soonest, so that is what to tell the user
    }
  }
  throw worst || fail('failed', 'no model answered');
}

const hits = new Map();
function tooFast(ip) {
  const now = Date.now(), l = (hits.get(ip) || []).filter(t => now - t < 60000);
  l.push(now); hits.set(ip, l); if (hits.size > 500) hits.clear();
  return l.length > PER_MINUTE;
}
/* A POST handler: only the site itself may call it, because it spends the owner's free allowance.
   read(body) checks the input and returns null when it is no good, run(input) returns what to send back or null. */
export const handler = (name, read, run) => async request => {
  const origin = request.headers.get('origin'), host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  let from = ''; try { from = new URL(origin).host; } catch { }
  if (!from || from !== host) return reply(403, { error: 'origin' });
  if (tooFast(request.headers.get('x-forwarded-for')?.split(',')[0] || 'local')) return reply(429, { error: 'busy' });
  const input = read(await request.json().catch(() => null));
  if (!input) return reply(400, { error: 'bad' });
  try {
    const out = await run(input);
    return out ? reply(200, out) : reply(502, { error: 'failed' });
  } catch (err) {
    console.error(name, err?.kind || '', err?.message);
    return reply(err?.kind === 'busy' ? 429 : 502, { error: err?.kind || 'failed' });
  }
};
