// node test/texting.mjs : checks the Spanish texting simulator's server rules and page helpers without calling the model.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { tidy, readBody, POST, PEOPLE, systemPrompt } from '../api/texting.mjs';

const raw = (feedback, more = {}) => ({ texts: [{ es: '¡Qué chido!', en: 'How cool!' }], reaction: '', ideas: [], feedback, ...more });
const note = (said, better, why = 'Because.') => ({ said, better, why });

let r = tidy(raw({ verdict: 'fix', better: 'Estoy cansado hoy', notes: [note('soy', 'estoy'), note('nunca', 'jamás')] }), 'soy cansado hoy');
assert.equal(r.feedback.verdict, 'fix'); assert.deepEqual(r.feedback.notes.map(n => n.said), ['soy']);
r = tidy(raw({ verdict: 'fix', better: 'Qué bueno que estás aquí', notes: [note('que', 'qué')] }), 'que bueno que estas aqui');
assert.equal(r.feedback.verdict, 'perfect'); assert.equal(r.feedback.notes.length, 0); assert.equal(r.feedback.better, '');
r = tidy(raw({ verdict: 'perfect', better: 'x', notes: [note('a', 'b')] }), 'a'); assert.deepEqual(r.feedback, { verdict: 'perfect', better: '', notes: [] });
r = tidy(raw({ verdict: 'english', better: '¿Cómo estás?', notes: [note('', 'Cómo')] }), 'how are you'); assert.equal(r.feedback.verdict, 'english'); assert.equal(r.feedback.notes.length, 1);
assert.equal(tidy(raw({}, { texts: [] }), 'a'), null); assert.equal(tidy(null, 'a'), null);
assert.equal(tidy(raw({}, { reaction: 'lol' }), 'a').reaction, ''); assert.equal(tidy(raw({}, { reaction: '❤️' }), 'a').reaction, '❤️');

assert.equal(readBody({ person: 'constructor', history: [{ me: true, text: 'hi' }] }), null);
assert.equal(readBody({ person: 'camila', history: [{ me: false, text: 'hi' }] }), null);
assert.equal(readBody(null), null);
const b = readBody({ person: 'camila', level: 'x', history: Array.from({ length: 60 }, () => ({ me: true, text: 'a'.repeat(9999) })) });
assert.equal(b.level, 'normal'); assert.equal(b.history.length, 24); assert.equal(b.history[0].text.length, 400);
const call = (headers, body = '{}') => POST(new Request('https://x.test/api/texting', { method: 'POST', headers: { host: 'x.test', ...headers }, body }));
assert.equal((await call({})).status, 403); assert.equal((await call({ origin: 'https://evil.test' })).status, 403);
assert.equal((await call({ origin: 'https://x.test' })).status, 400); assert.equal((await call({ origin: 'https://x.test' }, 'nope')).status, 400);

const page = new Function(fs.readFileSync(new URL('../js/texting.js', import.meta.url), 'utf8').replace(/^/, "const esc = s => String(s).replace(/[&<>\"']/g, c => `&#${c.charCodeAt(0)};`);\n") + '\nreturn { TEXTERS, TX_LEVELS, txMarked, txFace };')();
assert.deepEqual(page.TEXTERS.map(t => t.id).sort(), Object.keys(PEOPLE).sort());
for (const t of page.TEXTERS) { assert.ok(t.openers.length > 1); for (const o of t.openers) assert.equal(o.ideas.length, 3); assert.ok(!/undefined/.test(page.txFace(t.face))); for (const [l] of page.TX_LEVELS) assert.ok(!/undefined/.test(systemPrompt(t.id, l))); }
assert.equal(page.txMarked('soy cansado hoy', 'Estoy cansado hoy.'), '<mark>Estoy</mark> cansado hoy.');
assert.ok(!page.txMarked('a', '<img src=x>').includes('<img'));
console.log('Spanish texting simulator: all good.');
