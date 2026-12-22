// node test/ai.mjs : checks the shared AI module and the tutor without calling the real model. fetch() is replaced, so nothing leaves this computer.
import assert from 'node:assert/strict';
import { ask } from '../api/_ai.mjs';
import { POST, prompts, readBody, tidy } from '../api/tutor.mjs';

const real = globalThis.fetch, quiet = console.error; console.error = () => {};
let calls = [];
const answer = (body, status = 200) => ({ ok: status < 400, status, json: async () => body });
const said = o => answer({ status: 'completed', steps: [{ type: 'thought', content: [] }, { type: 'model_output', content: [{ type: 'text', text: JSON.stringify(o) }] }] });
const fake = (...replies) => { calls = []; globalThis.fetch = async (url, init) => { calls.push({ url, headers: init.headers, body: JSON.parse(init.body) }); const r = replies[Math.min(calls.length, replies.length) - 1]; if (r instanceof Error) throw r; return r; }; };
const job = { system: 'S', input: 'I', schema: { type: 'object' } }, models = ['one', 'two', 'three'];
const kind = async () => { try { await ask(job, 'k', models); return 'answered'; } catch (e) { return e.kind; } };

// one request, in the shape the Gemini API documents, to Google and nowhere else
fake(said({ a: 1 })); assert.deepEqual(await ask(job, 'k', models), { a: 1 }); assert.equal(calls.length, 1);
assert.equal(new URL(calls[0].url).host, 'generativelanguage.googleapis.com'); assert.equal(calls[0].headers['x-goog-api-key'], 'k'); assert.ok(!calls[0].url.includes('key='));
assert.deepEqual([calls[0].body.model, calls[0].body.input, calls[0].body.system_instruction, calls[0].body.store], ['one', 'I', 'S', false]); assert.equal(calls[0].body.response_format.mime_type, 'application/json');

// a model that is busy, gone, down or talking nonsense hands over to the next
for (const bad of [answer({ error: { code: 'rate_limit_exceeded' } }, 429), answer({ error: { code: 'model_not_found' } }, 404), answer(null, 503), answer({ steps: [] }), new TypeError('network')]) { fake(bad, said({ ok: 1 })); assert.deepEqual(await ask(job, 'k', models), { ok: 1 }); assert.deepEqual(calls.map(c => c.body.model), ['one', 'two']); }
// and when nobody answers, the reason is the most useful one
const daily = answer({ error: { code: 'quota_exceeded' } }, 429), minute = answer({ error: { code: 'rate_limit_exceeded' } }, 429);
fake(daily); assert.equal(await kind(), 'credit'); assert.equal(calls.length, 3);
fake(daily, minute, daily); assert.equal(await kind(), 'busy');
fake(answer(null, 500), daily, answer(null, 500)); assert.equal(await kind(), 'credit');
fake(answer({ error: { code: 'authentication' } }, 401)); assert.equal(await kind(), 'key'); assert.equal(calls.length, 1);
await assert.rejects(ask(job, '', models), e => e.kind === 'key');

// the tutor only takes its own four jobs, and long input is cut
assert.equal(readBody({ job: 'constructor' }), null); assert.equal(readBody({ job: 'check', said: 'Hallo' }), null); assert.equal(readBody(null), null); assert.equal(readBody({ job: 'same', said: 'a', want: 'b' }), null); assert.equal(readBody({ job: 'cefr', said: 'Hallo' }), null);
const b = readBody({ job: 'check', said: 'Ich habe gestern nach Berlin gefahren. ' + 'x'.repeat(5000), task: 'Say what you did.', level: 'Z9' }); assert.equal(b.said.length, 600); assert.equal(b.level, 'A2');
const bc = readBody({ job: 'cefr', said: 'a'.repeat(2000), task: 'Describe your week.', level: 'B1' }); assert.equal(bc.said.length, 1200); assert.equal(bc.level, 'B1');
for (const x of [{ job: 'check', said: 'a', task: 'b', word: 'Bock' }, { job: 'same', said: 'a', want: 'b', en: 'c' }, { job: 'explain', text: 'Er ging.' }, { job: 'explain', text: 'Er ging.', word: 'ging' }, { job: 'cefr', said: 'Heute gehe ich ins Kino.', task: 'Say your plan.', level: 'A2' }]) { const p = prompts(readBody(x)); assert.ok(p.system.length > 100 && p.input && p.schema.required.length); assert.ok(!/undefined/.test(p.system + p.input)); }
const ct = tidy({ passed: true, cefr: 'Z9', scores: { task: 9, syntax: -1, accuracy: 3.6, range: '4' }, strengths: ' Clear ', fixFirst: ' Verb slot 2 ', bestSentence: 'Heute gehe ich ins Kino.', bestEn: 'Today I am going to the cinema.' }, bc);
assert.deepEqual([ct.passed, ct.cefr, ct.scores], [true, 'below', { task: 5, syntax: 0, accuracy: 4, range: 4 }]);
assert.equal(tidy({ passed: false, cefr: 'A1', scores: {}, bestSentence: '', bestEn: 'ignored' }, bc).bestEn, '');

// answers are cleaned before they reach the page
const c = readBody({ job: 'check', said: 'Ich habe gestern nach Berlin gefahren.', task: 'Say what you did.' }), n = (s, t) => ({ said: s, better: t, why: 'Because.' });
let r = tidy({ verdict: 'fix', better: 'Ich bin gestern nach Berlin gefahren.', en: 'I went to Berlin.', notes: [n('habe', 'bin'), n('niemals', 'nie')], natural: 'Ich bin gestern nach Berlin gefahren', naturalEn: 'x' }, c);
assert.equal(r.verdict, 'fix'); assert.equal(r.notes.length, 1); assert.equal(r.natural, ''); assert.equal(r.naturalEn, '');
r = tidy({ verdict: 'fix', better: 'ich habe gestern nach berlin gefahren', notes: [n('Ich', 'ich')] }, c); assert.deepEqual([r.verdict, r.better, r.notes.length], ['perfect', '', 0]);
assert.equal(tidy({ right: 'yes' }, { job: 'same' }), null); assert.deepEqual(tidy({ right: true, why: ' ok ' }, { job: 'same' }), { right: true, why: 'ok' });
assert.equal(tidy({ en: '' }, { job: 'explain' }), null); const parts = (text, ...de) => tidy({ en: 'x', parts: [{ de: 'Er' }, ...de.map(d => ({ de: d, en: 'e' }))] }, { job: 'explain', text }).parts.map(p => p.de);
assert.deepEqual(parts('Er ging.', 'Er', 'gang.'), ['Er', 'ging.']); // a misquoted piece gets the book's words back
assert.deepEqual(parts('aus unruhigen Träumen erwachte, fand er sich', 'aus unruhigem Träumen erwachte,', 'fand er sich'), ['aus unruhigen Träumen erwachte,', 'fand er sich']);
assert.deepEqual(parts('Er ging nach Hause.', 'Er', 'something quite different and long', 'nach Hause.'), ['Er', 'nach Hause.']);
assert.equal(tidy({ en: 'x', parts: [{ de: 'gehen', en: 'to go' }] }, { job: 'explain', text: 'Er ging.', word: 'ging' }).parts.length, 1); // but a word's dictionary form need not be in the sentence

// only the site itself gets an answer
const post = (headers, body) => POST(new Request('https://x.test/api/tutor', { method: 'POST', headers: { host: 'x.test', ...headers }, body: JSON.stringify(body) }));
process.env.GEMINI_API_KEY = 'k'; fake(said({ right: true, why: 'Fine.' }));
assert.equal((await post({}, {})).status, 403); assert.equal((await post({ origin: 'https://evil.test' }, {})).status, 403); assert.equal((await post({ origin: 'https://x.test' }, {})).status, 400);
const ok = await post({ origin: 'https://x.test' }, { job: 'same', said: 'a', want: 'b', en: 'c' }); assert.equal(ok.status, 200); assert.deepEqual(await ok.json(), { right: true, why: 'Fine.' });
fake(daily); const none = await post({ origin: 'https://x.test' }, { job: 'same', said: 'a', want: 'b', en: 'c' }); assert.equal(none.status, 502); assert.deepEqual(await none.json(), { error: 'credit' });
globalThis.fetch = real; console.error = quiet;
console.log('AI module and tutor: all good.');
