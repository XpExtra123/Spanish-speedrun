// node test/texting.mjs : checks the texting simulator's server rules and page helpers without calling the model.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { tidy, readBody, POST, PEOPLE, systemPrompt } from '../api/texting.mjs';

const raw = (feedback, more = {}) => ({ texts: [{ de: 'Cool!', en: 'Cool!' }], reaction: '', ideas: [], feedback, ...more });
const note = (said, better, why = 'Because.') => ({ said, better, why });

// feedback that contradicts itself or quotes words the user never wrote is cleaned up
let r = tidy(raw({ verdict: 'fix', better: 'Ich bin gefahren', notes: [note('habe', 'bin'), note('niemals', 'nie')] }), 'ich habe gefahren');
assert.equal(r.feedback.verdict, 'fix'); assert.deepEqual(r.feedback.notes.map(n => n.said), ['habe']);
r = tidy(raw({ verdict: 'fix', better: 'Schön, dass du da bist!', notes: [note('schoen', 'schön')] }), 'schoen dass du da bist');
assert.equal(r.feedback.verdict, 'perfect'); assert.equal(r.feedback.notes.length, 0); assert.equal(r.feedback.better, '');
r = tidy(raw({ verdict: 'perfect', better: 'x', notes: [note('a', 'b')] }), 'a'); assert.deepEqual(r.feedback, { verdict: 'perfect', better: '', notes: [] });
r = tidy(raw({ verdict: 'english', better: 'Wie geht’s?', notes: [note('', 'Wie')] }), 'how are you'); assert.equal(r.feedback.verdict, 'english'); assert.equal(r.feedback.notes.length, 1);
assert.equal(tidy(raw({}, { texts: [] }), 'a'), null); assert.equal(tidy(null, 'a'), null);
assert.equal(tidy(raw({}, { reaction: 'lol' }), 'a').reaction, ''); assert.equal(tidy(raw({}, { reaction: '❤️' }), 'a').reaction, '❤️');

// only known people and a last text from the user are accepted; long input is cut
assert.equal(readBody({ person: 'constructor', history: [{ me: true, text: 'hi' }] }), null);
assert.equal(readBody({ person: 'lena', history: [{ me: false, text: 'hi' }] }), null);
assert.equal(readBody(null), null);
const b = readBody({ person: 'lena', level: 'x', history: Array.from({ length: 60 }, () => ({ me: true, text: 'a'.repeat(9999) })) });
assert.equal(b.level, 'normal'); assert.equal(b.history.length, 24); assert.equal(b.history[0].text.length, 400);
const call = (headers, body = '{}') => POST(new Request('https://x.test/api/texting', { method: 'POST', headers: { host: 'x.test', ...headers }, body }));
assert.equal((await call({})).status, 403); assert.equal((await call({ origin: 'https://evil.test' })).status, 403);
assert.equal((await call({ origin: 'https://x.test' })).status, 400); assert.equal((await call({ origin: 'https://x.test' }, 'nope')).status, 400);

// the page and the server know the same people, and page helpers escape what they show
const page = new Function(fs.readFileSync(new URL('../js/engine.js', import.meta.url), 'utf8').match(/^const esc = .*$/m)[0] + '\n' + fs.readFileSync(new URL('../js/texting.js', import.meta.url), 'utf8') + '\nreturn { TEXTERS, TX_LEVELS, txMarked, txFace };')();
assert.deepEqual(page.TEXTERS.map(t => t.id).sort(), Object.keys(PEOPLE).sort());
for (const t of page.TEXTERS) { assert.ok(t.openers.length > 1); for (const o of t.openers) assert.equal(o.ideas.length, 3); assert.ok(!/undefined/.test(page.txFace(t.face))); for (const [l] of page.TX_LEVELS) assert.ok(!/undefined/.test(systemPrompt(t.id, l))); }
assert.equal(page.txMarked('ich habe gestern nach berlin gefahren', 'Ich bin gestern nach Berlin gefahren.'), 'Ich <mark>bin</mark> gestern nach Berlin gefahren.');
assert.ok(!page.txMarked('a', '<img src=x>').includes('<img'));
console.log('Texting simulator: all good.');
