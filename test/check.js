// node test/check.js : checks patterns, words, stories, grammar labs, placement, and tens of thousands of generated cards.
const fs = require('fs'), path = require('path'), js = f => fs.readFileSync(path.join(__dirname, '../js', f), 'utf8');
new Function('fail', 'bookJson', ['patterns-1.js', 'patterns-2.js', 'patterns-3.js', 'words.js', 'stories.js', 'examples.js', 'meet.js', 'sentences.js', 'prints.js', 'engine.js', 'learn.js', 'drills.js', 'books.js', 'casual.js'].map(js).join('\n') + `
const bad = {}; const flag = (why, c) => { (bad[why] ??= new Set()).add(typeof c === 'string' ? c : c.key + ' | ' + c.q + ' | ' + JSON.stringify(c.opts || c.toks) + ' | ' + JSON.stringify(c.a)); };
const ids = PATTERNS.map(p => p.id);
ids.filter(i => !ROUTE.includes(i)).forEach(i => flag('not on the route', i));
ROUTE.filter((x, i) => !ids.includes(x) || ROUTE.indexOf(x) !== i).forEach(i => flag('bad route entry', i));
for (const p of PATTERNS) {
  for (const k of ['formula', 'hook', 'rule', 'tag']) if (!p[k]) flag('pattern missing ' + k, p.id);
}
const test = (c, p) => {
  for (const k of ['ask', 'full', 'ev', 'say', 'kind', 'key']) if (!c[k]) flag('missing ' + k, c);
  if (!c.q && !c.hear) flag('no question', c);
  if (/undefined|\\bnull\\b(?! acht| Uhr)|NaN/.test([c.q, c.sub, c.full, c.en, c.opts].join(' ').replace('null = ', ''))) flag('broken text', c);
  if ((c.full.match(/\\*/g) || []).length % 2) flag('odd stars', c);
  if (c.kind === 'pick' || c.kind === 'fix') {
    if (c.opts.filter(o => o === c.a).length !== 1) flag('answer not offered once', c);
    if (new Set(c.opts).size !== c.opts.length) flag('duplicate options', c);
    if (c.opts.length < 2) flag('too few options', c);
    if (c.opts.some(o => /\\*/.test(o))) flag('star in option', c);
  }
  if (c.kind === 'type' && !c.a.every(Boolean)) flag('no typed answer', c);
  if (c.kind === 'type' && judge(c.a[0], c.a, c) !== 'right') flag('typed answer rejected', c);
  if (c.kind === 'speak' && (!c.a.every(Boolean) || !judgeSpeech([c.a[0]], c.a, c).ok)) flag('speak answer rejected', c);
  if (c.kind === 'build') {
    const tiles = [...c.toks]; if (c.spare) tiles.splice(tiles.indexOf(c.spare), 1);
    if (c.a.some(a => a.split(' ').sort().join() !== tiles.join(' ').split(' ').sort().join())) flag('tiles do not match', c);
    if (c.spare && (c.need !== tiles.length || tiles.includes(c.spare))) flag('spare tile is not spare', c);
  }
  if (c.needArt && (!c.a.every(a => /^(der|die|das) /.test(a)) || judge(c.a[0].replace(/^\\S+/, c.a[0].startsWith('der') ? 'das' : 'der'), [c.a[0]], c) !== 'wrong-art')) flag('wrong article accepted', c);
  if (c.needArt && !articleMissing(c.a[0].replace(/^\\S+ /, ''), c)) flag('bare noun not sent back', c);
  // The direction tag must match what is asked: a German answer never says "to English", and a translation always has a tag
  if (c.dir && !/^(de-en|en-de|de-no|no-de)$/.test(c.dir)) flag('bad direction', c);
  if (/^(Say it in German|Type it in German|Build the sentence|Official 24-hour time)$/.test(c.ask) && !/^(en|no)-de$/.test(c.dir || '')) flag('should go into German', c);
  if (c.ask === 'What does it mean?' && c.dir !== 'de-en') flag('should go into English', c);
  if (/^(Fill the gap|Fix the mistake|der, die or das\\?|Read it aloud|Use it in the sentence|Complete the sentence)/.test(c.ask) && c.dir) flag('stays in German but has a direction', c);
  const h = getHint(c, p); if (!h || typeof h.text !== 'string' || !h.text) flag('bad hint', c);
  const em = explainMiss(c, c.opts?.[0] || '', p); if (typeof em !== 'string') flag('bad explainMiss', c); if (p?.hook && em === p.hook) flag('tip is not about this card', c); if (p && !em) flag('no tip on a miss', c);
};
let n = 0;
for (const p of PATTERNS) { for (const t of [false, true]) for (let k = 0; k < (p.gen ? 350 : p.items.length * 6); k++, n++) test(patternCard(p, p.gen ? -1 : k % p.items.length, t, true), p); }
for (const w of WORDS) for (let b = 0; b < 5; b++, n++) test(wordCard(w, b, { type: true, audio: true, speak: true }), null);
// Every single word is met in a sentence, starting with story lines
{
  let fromStory = 0;
  for (const w of WORDS) {
    const ex = getWordExample(w);
    if (!ex && !w.framed) continue;
    if (!ex || !ex.de || !ex.en || !ex.q || !ex.match) flag('missing word example', w.id);
    else if (ex.fromStory) fromStory++;
    const cl = wordCard(w, 4, { type: true, audio: true, speak: true, forceMode: 'cloze' });
    test(cl, null);
    const sp = wordCard(w, 4, { type: true, audio: true, speak: true, forceMode: 'speak' });
    test(sp, null);
    const dc = wordCard(w, 3, { type: true, audio: true, speak: true, forceMode: 'dictate' });
    test(dc, null);
    // Whole-sentence cards: build it from tiles, hear it and pick the meaning, hear it and type it
    const n = ex ? ex.de.replace(/[.?!…]+$/, '').trim().split(/\s+/).length : 0;
    if (n >= 4 && n <= 9) { const sb = wordCard(w, 3, { type: true, audio: true, speak: true, forceMode: 'sbuild' }); test(sb, null); if (sb.kind !== 'build' || sb.full !== ex.marked) flag('bad sentence build', sb); }
    if (n >= 3) { const sh = wordCard(w, 2, { type: true, audio: true, speak: true, forceMode: 'shear' }); test(sh, null); if (!sh.hear || sh.q || sh.a !== ex.en) flag('bad sentence listening', sh); }
    if (n >= 3 && n <= 8 && ex.de.length <= 60) { const sd = wordCard(w, 3, { type: true, audio: true, speak: true, forceMode: 'sdict' }); test(sd, null); if (judge(ex.de.toLowerCase().replace(/[,.!?]/g, ''), sd.a, sd) === 'wrong') flag('sentence dictation too strict', sd); }
  }
  if (fromStory < 200) flag('too few story examples', String(fromStory));
  // Production ratio check on strong words (box 4)
  let prod = 0, clozeCnt = 0;
  const framed = WORDS.filter(w => w.framed); // casual phrases have no example sentence
  for (let i = 0; i < 400; i++) {
    const c = wordCard(framed[i % framed.length], 4, { type: true, audio: true, speak: true });
    if (c.kind !== 'pick') prod++;
    if (c.mode === 'cloze' || c.sent) clozeCnt++;
  }
  if (prod < 300) flag('box 4 words too little production', prod + '/400');
  if (clozeCnt < 200) flag('box 4 words too few sentence cards', clozeCnt + '/400');
  // Speech grading checks
  if (!judgeSpeech(['der Hund'], ['Hund'], { g: 'r' }).ok) flag('judgeSpeech basic', 'der Hund');
  if (!judgeSpeech(['Ich habe 2 Hunde'], ['Ich habe zwei Hunde']).ok) flag('judgeSpeech numbers', '2/zwei');
  if (judgeSpeech(['völlig falsch'], ['der Tisch'], { g: 'r' }).ok) flag('judgeSpeech false positive', 'wrong');
}
for (const w of WORDS) {
  if (!w.en || !w.de) flag('word without meaning', w.id);
  if (!w.g && w.pl) flag('plural on a non-noun', w.id);
  if (/[res]/.test(w.g) && w.g && !w.pl) flag('noun without plural', w.id);
  if (w.g && w.g !== 'p' && !/^[A-ZÄÖÜ]/.test(w.de)) flag('noun in lower case', w.id);
}
const byG = {};
for (const p of PATTERNS) for (const x of p.items) if (x.k === 'gender') (byG[bare(x.de)] ??= new Set()).add(x.g);
for (const w of WORDS) if (byG[w.de] && 'res'.includes(w.g) && w.g) byG[w.de].add(w.g);
for (const p of PATTERNS) for (const x of p.items) if (p.opts === 'plural') { const [a, nw] = x.left.split(' '), w = WORDS.find(y => y.de === nw && ART[y.g] === a); if (w && w.pl !== bare(x.a)) flag('plural disagrees', nw + ': ' + w.pl + ' / ' + bare(x.a)); }
for (const [k, v] of Object.entries(byG)) if (v.size > 1) flag('two genders', k);

// Stories checks
for (const s of STORIES) {
  if (!s.title || !s.level || !s.sentences.length) flag('bad story', s.id);
  for (const pid of s.patterns) if (!PAT[pid]) flag('story bad pattern', s.id + ':' + pid);
  for (const st of s.sentences) if (!st.de || !st.en) flag('story empty sentence', s.id);
  for (const st of s.sentences) if (!s.cast?.[st.by]) flag('story line without a speaker', s.id + ': ' + st.de);
  for (const [name, [sex, en]] of Object.entries(s.cast || {})) if (!'mf'.includes(sex) || !en || !s.sentences.some(st => st.by === name)) flag('bad story cast', s.id + ': ' + name);
  for (const q of s.quiz) {
    if (!q.opts.includes(q.a)) flag('story quiz answer missing', s.id + ':' + q.q);
    if (new Set(q.opts).size !== q.opts.length) flag('story quiz dup opts', s.id + ':' + q.q);
  }
}

// Story voices: a real man or woman where the device has one, a shifted pitch where it does not
{
  const V = (name, lang = 'de-DE') => ({ name, lang }), goog = V('Google Deutsch'), katja = V('Microsoft Katja Online (Natural) - German (Germany)'), conrad = V('Microsoft Conrad Online (Natural) - German (Germany)'), jonas = V('Microsoft Jonas Online (Natural) - German (Austria)', 'de-AT'), plain = V('German Germany');
  const is = (why, got, voice, shifted) => { if (got.voice !== voice || (got.pitch !== 1) !== shifted) flag('castVoice ' + why, got.voice?.name + ' ' + got.pitch); };
  is('edge man', castVoice('m', [jonas, katja, conrad], katja), conrad, false);
  is('edge woman', castVoice('f', [jonas, katja, conrad], katja), katja, false);
  is('chrome man', castVoice('m', [goog], goog), goog, true);
  is('chrome woman', castVoice('f', [goog], goog), goog, false);
  if (castVoice('m', [plain], plain).pitch >= castVoice('f', [plain], plain).pitch) flag('castVoice unknown', 'same pitch');
}

// Grammar lab checks
for (const det of ['def', 'indef', 'poss', 'none']) {
  for (const cas of ['n', 'a', 'd', 'g']) {
    for (const g of ['r', 'e', 's', 'p']) {
      const r = declinePhrase(det, cas, g, 'groß', 0);
      if (!r.full || /undefined|NaN/.test(r.full + r.why)) flag('bad declinePhrase', [det, cas, g].join(':'));
    }
  }
}
for (let i = 0; i < NOUNS.length; i++) {
  const n = NOUNS[i];
  const r = declinePhrase('def', 'n', n.g, 'neu', i);
  if (r.det !== DEF[n.g].n) flag('declinePhrase gender mismatch', n.n + ':' + r.full);
  const p = declinePhrase('def', 'd', 'p', 'neu', i);
  if (p.det !== 'den') flag('declinePhrase plural dative', n.n + ':' + p.full);
}
const allVerbs = uniq([...Object.keys(SPECIAL_VERBS), ...REG.map(v => v[0]), ...STEM.map(v => v[0]), ...STRONG.map(v => v.inf)]);
for (const inf of allVerbs) {
  const v = conjugateFull(inf);
  if (!v.present || v.present.length !== 6 || !v.past || v.past.length !== 6 || /undefined|NaN/.test(v.present.join(' ') + v.past.join(' ') + v.perfect + v.konj2)) flag('bad conjugateFull', inf);
  if (/(?:durf|wuss|brach|dach|kann|rann|soll|woll|moch)teen\b/.test(v.past.join(' '))) flag('conjugateFull double-e past', inf + ':' + v.past.join(','));
  if (v.bracket[0] === 'Ich' && (v.bracket[1] === 'hat' || v.bracket[1] === 'ist')) flag('conjugateFull Ich hat/ist', inf + ':' + v.bracket.join(' '));
}
const eq = (label, got, want) => { if (got !== want) flag('regression ' + label, got + ' !== ' + want); };
{
  const v = conjugateFull('dürfen');
  eq('dürfen ich', v.present[0], 'darf'); eq('dürfen du', v.present[1], 'darfst'); eq('dürfen wir past', v.past[3], 'durften'); eq('dürfen konj2', v.konj2, 'dürfte');
}
{
  const v = conjugateFull('wissen');
  eq('wissen ich', v.present[0], 'weiß'); eq('wissen du', v.present[1], 'weißt'); eq('wissen wir past', v.past[3], 'wussten'); eq('wissen konj2', v.konj2, 'wüsste');
}
{
  const v = conjugateFull('raten');
  eq('raten du', v.present[1], 'rätst'); eq('raten er', v.present[2], 'rät');
}
{
  const v = conjugateFull('lassen');
  eq('lassen du', v.present[1], 'lässt'); eq('lassen er', v.present[2], 'lässt');
}
{
  const v = conjugateFull('umsteigen');
  eq('umsteigen ich', v.present[0], 'steige um'); eq('umsteigen er', v.present[2], 'steigt um');
  if (!v.sub[2].includes('umsteigt')) flag('regression umsteigen sub', v.sub.join(' '));
}
{
  const v = conjugateFull('kommen');
  eq('kommen konj2', v.konj2, 'käme');
}

// Typing nudge & article-preserving judge checks
eq('nudge umlaut', typingNudge('tur', ['Tür'], { g: 'e', full: 'die Tür' }), 'Right! Mind the umlaut.');
eq('nudge typo', typingNudge('schreibem', ['schreiben'], {}), 'Close! Watch the spelling.');
eq('nudge noun cap', typingNudge('hund', ['Hund'], { g: 'r', full: 'der Hund' }), 'Right! Remember German nouns are capitalized.');
eq('nudge stem', typingNudge('machst', ['machen'], {}), 'Right stem — check the ending!');
eq('judge noun optional art', judge('der Hund', ['Hund']), 'right');
eq('judge genitive keeps art ok', judge('der Frau', ['der Frau']), 'right');
eq('judge genitive keeps art wrong', judge('die Frau', ['der Frau']), 'wrong');
eq('judge genitive bare wrong', judge('Frau', ['der Frau']), 'wrong');
eq('wrong art judge', judge('die Hund', ['Hund'], { g: 'r', full: 'der Hund' }), 'wrong-art');
if (!typingNudge('die Hund', ['Hund'], { g: 'r', full: 'der Hund' }).includes('wrong article')) flag('wrong art nudge', 'die Hund');
eq('right art judge', judge('der Hund', ['Hund'], { g: 'r', full: 'der Hund' }), 'right');

// Fix cards must never include the wrong prompt sentence as an option
for (const p of PATTERNS) {
  for (let i = 0; i < p.items.length; i++) {
    const it = p.items[i];
    if (it.k !== 'fix') continue;
    const c = patternCard(p, i, false, false);
    if (c.opts.length < 3) flag('fix too few opts', p.id + ':' + i);
    if (c.opts.includes(it.wrong)) flag('fix includes wrong prompt', p.id + ':' + i);
  }
}

// Fading gender hint check
{
  const c = patternCard(PAT.c1, -1, false, false, { hideGender: true });
  if (c.sub) flag('hideGender did not clear sub', c.key);
  if (!c.genderHint) flag('hideGender missing genderHint', c.key);
  if (!/der|die|das/.test(getHint(c, PAT.c1).text)) flag('hideGender hint missing article', c.key);
}

// detectConfusion check
eq('detectConfusion dem/den', detectConfusion({ a: 'dem' }, 'den'), 'dem ↔ den');

// declinePhrase sentence & patternId check
{
  const dp = declinePhrase('def', 'a', 'r', 'groß', 0);
  if (!dp.sentence || !dp.sentence.includes(dp.full)) flag('declinePhrase sentence', dp.sentence);
  if (!PAT[dp.patternId]) flag('declinePhrase patternId', String(dp.patternId));
}

// Inflected Read Studio lookup checks
if (!lookupWord('kleinen', STORIES[1])) flag('lookupWord adj', 'kleinen');
if (!lookupWord('trinke', STORIES[2])) flag('lookupWord verb', 'trinke');
if (!lookupWord('sieben', STORIES[2])) flag('lookupWord number', 'sieben');
if (!lookupWord('Freunden', STORIES[2])) flag('lookupWord dative pl', 'Freunden');
if (!lookupWord('abfuhr', STORIES[3])) flag('lookupWord sep verb', 'abfuhr');
if (!PAT[verbPatternId('sprechen')] || !PAT[verbPatternId('machen')] || !PAT[verbPatternId('können')]) flag('verbPatternId', 'missing');

// Every word of every story has a meaning, and every note is really in its sentence
for (const s of STORIES) for (const st of s.sentences) {
  lineWords(st.de).forEach((t, k) => { if (!lookupIn(t, st.de, k, s)?.en) flag('story word without a meaning', s.id + ': ' + t); });
  for (const [phrase, , tip] of st.notes || []) if (!tip || phrase.split(' ... ').some(half => !st.de.includes(half))) flag('story note not in its sentence', s.id + ': ' + phrase);
}
// What a word means in its sentence: split verbs, polite you, capitals at the start
for (const [line, word, want] of [
  ['Paul macht den Schirm auf.', 'macht', 'aufmachen = to open'], ['Paul macht den Schirm auf.', 'auf', 'aufmachen = to open'], ['Paul macht das Essen.', 'macht', 'machen = to do'],
  ['Er kauft im Supermarkt ein und geht nach Hause.', 'kauft', 'einkaufen'], ['Er kauft im Supermarkt ein und geht nach Hause.', 'geht', 'gehen = to go'], ['Aber ziehen Sie bitte die Schuhe aus.', 'ziehen', 'ausziehen'],
  ['Die Augen fielen ihr fast zu.', 'fielen', 'zufallen'], ['Das hängt vom Wetter ab.', 'hängt', 'depend'], ['Er hielt ihn und lief hin und her.', 'lief', 'laufen'], ['Der Tisch steht auf dem Teppich.', 'steht', 'stehen'],
  ['Ich weiß es nicht.', 'weiß', 'wissen'], ['Der Schnee ist weiß.', 'weiß', 'white'], ['Zahlen Sie bar?', 'Zahlen', 'zahlen = to pay'], ['Die Zahlen sind falsch.', 'Zahlen', 'die Zahl'],
  ['Haben Sie Zeit?', 'Sie', 'you (polite)'], ['Wo ist sie?', 'sie', 'she, her / they, them'], ['Das ist im Café.', 'Café', ''],
]) { const k = lineWords(line).indexOf(word), hit = k < 0 ? null : lookupIn(word, line, k, null); if (k < 0 || want && !(hit?.base + ' = ' + hit?.en).includes(want)) flag('word in its sentence', line + ' ' + word + ': ' + hit?.base + ' = ' + hit?.en); }

// The books: German and English line up, the numbers on the shelf are true, the pages hold everything once, and every word is explained
{
  const gloss = bookJson('words');
  for (const [k, v] of Object.entries(gloss)) if (v.length !== 3 || !v[0] || !v[2] || !['', 'r', 'e', 's', 'p'].includes(v[1])) flag('bad book gloss', k);
  for (const b of BOOKS) {
    const t = bookJson(b.id), pages = bookPages(t), words = t.de.reduce((a, l) => a + l.split(/\\s+/).filter(x => /[A-Za-zÀ-ÿ]/.test(x)).length, 0);
    if (t.de.length !== t.en.length || [...t.de, ...t.en].some(l => !l || l !== l.trim())) flag('book lines do not match', b.id);
    if (t.de.length !== b.lines || words !== b.words) flag('book numbers are wrong', b.id + ' ' + t.de.length + ' lines, ' + words + ' words');
    for (const list of [t.p, t.ch || []]) if (list.some((x, k) => !(x >= 0 && x < t.de.length) || k && x <= list[k - 1])) flag('book starts out of order', b.id);
    if (pages[0][0] !== 0 || pages.at(-1)[1] !== t.de.length || pages.some(([from, to], k) => to <= from || k && from !== pages[k - 1][1])) flag('book pages leave a gap', b.id);
    for (const c of t.ch || []) if (!pages.some(([from]) => from === c)) flag('chapter starts in the middle of a page', b.id + ' ' + c);
    if (!LEVEL_ORDER.includes(b.lv) || !PRINTS.some(p => p.id === b.print) || !b.title || !b.en || !b.blurb) flag('bad book card', b.id);
    t.de.forEach((l, i) => {
      if (breaths(l).join(' ') !== l.replace(/\\s+/g, ' ')) flag('breaths lose a word', b.id + ' ' + i);
      lineWords(l).forEach((w, k) => { if (!bookWord(w, gloss, l, k)?.en) flag('book word without a meaning', b.id + ': ' + w); });
    });
    for (const pg of pages.slice(0, 40)) { const c = bookCheck(t, pg); if (c.i < pg[0] || c.i >= pg[1] || !c.opts.includes(c.i) || c.opts.length < 3 || new Set(c.opts.map(k => t.en[k])).size !== c.opts.length) flag('bad page question', b.id + ' ' + pg); }
  }
  const S = { books: {} }; if (nextBook(S).id !== 'baeume') flag('nextBook', 'Kafka should come first'); S.books.gesetz = [9, 5, 9]; if (nextBook(S).id !== 'gesetz' || nextBook(S, 'gesetz').id === 'gesetz' || openBooks(S).length !== 1) flag('nextBook', 'an open book goes on');
}

// World focus & non-build safety checks
for (const [wid] of WORLDS) {
  const wl = PATTERNS.filter(p => p.world === wid);
  if (!wl.length) flag('empty world', wid);
  else patternCard(wl[0]);
}
for (const id of ['w1', 'w2', 'w3', 'w4', 'w6']) {
  if (!PAT[id]) flag('missing build-only pattern', id);
}
if (!PATTERNS.some(p => p.gen || p.items.some(x => x.k !== 'build'))) flag('no non-build patterns', 'all');

// Placement checks
if (PLACEMENT.length !== 10) flag('placement count', String(PLACEMENT.length));
for (const q of PLACEMENT) if (!q.opts.includes(q.a)) flag('placement missing answer', q.q);
eq('placement zero', scorePlacement({}).level, 'A1');
eq('placement A1 cleared', scorePlacement({ A1: 2 }).level, 'A2');
eq('placement A2 cleared', scorePlacement({ A1: 2, A2: 2, B1: 1 }).level, 'B1');
eq('placement slip on A1 tolerated', scorePlacement({ A1: 1, A2: 2, B1: 2 }).level, 'B2');
eq('placement all aced', scorePlacement({ A1: 2, A2: 2, B1: 2, B2: 2, C1: 2 }).level, 'C1');
// B1 placement must skip A1/A2 words AND spread reviews out (no 82-card spike on one day!)
{
  const now = 1766000000000, DAY = 24 * 36e5;
  const st = { from: 0, p: {}, w: {}, set: { onboarded: false } };
  const res = scorePlacement({ A1: 2, A2: 2, B1: 1 });
  applyPlacement(st, res, now);
  const first30Unseen = WORDS.filter(w => !st.w[w.id]).slice(0, 30);
  if (first30Unseen.some(w => w.level === 'A1' || w.level === 'A2')) flag('B1 placement still shows easy words', first30Unseen.map(w => w.level).join(','));
  const byDay = {};
  for (const ps of Object.values(st.p)) {
    const d = Math.floor((ps.due - now) / DAY);
    byDay[d] = (byDay[d] || 0) + 1;
  }
  for (const ws of Object.values(st.w)) {
    const d = Math.floor((ws[1] - now) / DAY);
    byDay[d] = (byDay[d] || 0) + 1;
  }
  const maxOneDay = Math.max(0, ...Object.values(byDay));
  if (maxOneDay > 12) flag('placement review spike', 'max ' + maxOneDay + ' due on one day');
}

// Multi-device CRDT sync check: 30 answers on device A + 20 on device B = 50 (not 30!)
{
  const makeDevState = (did, n, okCnt, xpVal, day, patId) => ({
    at: 1000, ans: n, ok: okCnt, xp: xpVal, best: 5, combo: 2, from: 0,
    fill: okCnt % 20, seed: Math.floor(okCnt / 20) + 1, posters: Array.from({ length: Math.floor(okCnt / 20) }, (_, i) => i + 1),
    days: { [day]: n }, newDays: { [day]: 3 },
    dev: { [did]: { ans: n, ok: okCnt, xp: xpVal, printOk: okCnt, days: { [day]: n }, newDays: { [day]: 3 }, p: { [patId]: { n, ok: okCnt } }, conf: { vocab: { n, miss: n - okCnt } } } },
    p: { [patId]: { n, ok: okCnt, h: '11111111', c: 900, t: 1000, box: 1, due: 5000 } },
    w: {}, conf: { vocab: { n, miss: n - okCnt } }, stories: {}, pb: {}, set: {},
  });
  const devA = makeDevState('d_aaaaaaaa', 30, 25, 300, '2026-12-19', 'd1');
  const devB = makeDevState('d_bbbbbbbb', 20, 17, 200, '2026-12-19', 'd1');
  const m1 = mergeStates(devA, devB);
  eq('sync sum ans', m1.ans, 50);
  eq('sync sum ok', m1.ok, 42);
  eq('sync sum xp', m1.xp, 500);
  eq('sync sum day', m1.days['2026-12-19'], 50);
  eq('sync sum pattern n', m1.p.d1.n, 50);
  eq('sync sum posters', m1.posters.length, 2);
  eq('sync sum fill', m1.fill, 2);
  // Idempotency check
  const m2 = mergeStates(m1, devA);
  eq('sync idempotent ans', m2.ans, 50);
  eq('sync idempotent day', m2.days['2026-12-19'], 50);
}

// The Decoder is one idea: once 3 sound shifts are cracked, the route skips the rest, but keeps spelling rules and false friends.
{
  const st = { from: 0, p: {}, w: {} };
  for (const id of ['th', 'dt']) st.p[id] = { c: 1 };
  eq('decoder still on route after 2', frontierInfo(st).id, 'g1');
  const mid = { from: ROUTE.indexOf('pf'), p: { th: { c: 1 }, dt: { c: 1 }, tz: { c: 1 } }, w: {} };
  if (isShift(PAT[frontierInfo(mid).id])) flag('decoder not skipped after 3', frontierInfo(mid).id);
  const late = { from: ROUTE.indexOf('pron'), p: { th: { c: 1 }, dt: { c: 1 }, tz: { c: 1 } }, w: {} };
  eq('spelling rules kept on route', frontierInfo(late).id, 'pron');
}

// 90 simulated days of 30 cards on the real scheduler. Someone who gets more right must be given more new words, and the word gates must hold.
{
  const live = (rate, days = 90) => {
    const sim = { from: 0, p: {}, w: {}, conf: {}, fit: 1, rw: '' };
    let t = 1766000000000, cards = 0, made = 0, seed = 42;
    const roll = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    const unseen = [...WORDS]; let queue = [];
    for (let day = 0; day < days; day++) {
      let fresh = 0;
      for (let i = 0; i < 30; i++, cards++, t += 30000) {
        const ok = roll() < rate, dueW = Object.keys(sim.w).filter(id => sim.w[id][1] <= t), dueP = Object.keys(sim.p).filter(id => sim.p[id].c && sim.p[id].due <= t), fi = frontierInfo(sim);
        const again = queue.findIndex(q => q[0] <= cards);
        let kind = nextKind({ stage: i < Math.min(15, dueW.length + dueP.length) ? 'review' : 'new', dueWords: dueW.length, duePatterns: dueP.length, newLeft: newWordPace(sim, dueW.length) - fresh, frontier: !!fi.id, roll });
        let id = again >= 0 ? queue.splice(again, 1)[0][1] : '';
        if (!id && (kind === 'pattern' || kind === 'due-pattern')) {
          const pid = kind === 'pattern' ? fi.id : dueP[0], s = sim.p[pid] ||= { n: 0, ok: 0, h: '', c: 0, t: 0, box: 0, due: 0 };
          const card = patternCard(PAT[pid], -1, s.c ? roll() < .8 : s.n >= 2 && roll() < .6, true, { allowSpeak: !!s.c, spare: !!s.c });
          if (isRecall(card)) made++;
          stepPattern(s, pid, { ok, recall: isRecall(card), now: t });
          continue;
        }
        id ||= kind === 'due-word' ? dueW[0] : kind === 'ahead' ? fadingWord(sim, t)?.id : '';
        if (!id) { while (sim.w[unseen[0].id]) unseen.shift(); id = unseen[0].id; }
        const ws = sim.w[id], card = wordCard(WORD[id], ws?.[0] ?? 0, { type: true, audio: true, speak: true }), g = gradeOf(card, ok);
        if (!ws) fresh++;
        if (g.recall) { made++; sim.fit = fitAfter(sim.fit, ws, ok, t); }
        sim.rw = (sim.rw + (ok ? 1 : 0)).slice(-40);
        sim.w[id] = reviewWord(ws, g.grade, { recall: g.recall, now: t, fit: sim.fit, roll: roll() });
        if (!(sim.w[id][4] > 0)) queue.push([cards + 4, id]);
      }
      queue = [];
      for (let li = 1; li < LEVEL_ORDER.length; li++) if (PATTERNS.some(p => p.level === LEVEL_ORDER[li] && sim.p[p.id]?.c) && !levelWordStats(sim, LEVEL_ORDER[li - 1]).unlocked) flag('word gate violated', 'cracked ' + LEVEL_ORDER[li] + ' before ' + LEVEL_ORDER[li - 1] + ' words known');
      t += DAY_MS - 30 * 30000;
    }
    return { met: Object.keys(sim.w).length, known: WORDS.filter(w => (sim.w[w.id]?.[0] ?? 0) >= 3).length, cracked: crackedCount(sim), made: Math.round(made / cards * 100), fit: sim.fit };
  };
  const slow = live(.8), mid = live(.88), fast = live(.97);
  for (const [name, r] of [['80%', slow], ['88%', mid], ['97%', fast]]) console.log('90 days at ' + name + ' right: ' + r.met + ' words met, ' + r.known + ' known, ' + r.cracked + ' patterns cracked, ' + r.made + '% recalled rather than picked');
  if (mid.known < 250) flag('90 days: too few words known', String(mid.known));
  if (fast.met < slow.met * 1.25) flag('pace does not follow accuracy', slow.met + ' / ' + fast.met);
  if (mid.made < 45) flag('90 days: too little recall', mid.made + '%');
}

// Memory: a miss shortens the gap, recall beats recognising, a slow answer earns less than a quick one, and the same day proves little
{
  const D = DAY_MS, now = 1766000000000, ws = [3, now, now - 7 * D, 0, 5, 5], gap = (g, o = {}) => (reviewWord(ws, g, { now, ...o })[1] - now) / D;
  if (!(gap(1) < gap(2) && gap(2) < gap(3) && gap(3) < gap(4))) flag('memory grades out of order', [1, 2, 3, 4].map(g => gap(g)).join());
  if (!(gap(3, { recall: false }) < gap(3))) flag('recognising counts as much as recalling', 'gap');
  if (!(gap(3, { fit: 2 }) > gap(3) * 1.8)) flag('personal fit ignored', String(gap(3, { fit: 2 })));
  const first = reviewWord(undefined, 3, { recall: false, now }), second = reviewWord(first, 4, { now: now + 2e5 }), third = reviewWord(second, 4, { now: now + 4e5 });
  if (first[4] !== 0 || first[1] - now > D / 24) flag('a recognised word is not asked again soon', String(first));
  if (!(second[4] > 1 && second[1] - now > D && second[0] === 2)) flag('second meeting does not count', String(second));
  if (third[4] > second[4]) flag('cramming on one day inflates a word', third[4] + ' > ' + second[4]);
  for (const b of [2, 3, 4, 5, 6, 7]) if (boxOf(strengthOf([b, 0, 0])) !== b) flag('old save changes box', String(b));
  let up = 1, down = 1; for (let i = 0; i < 20; i++) { up = fitAfter(up, [3, 0, now - 8 * D, 0, 5, 5], true, now); down = fitAfter(down, [3, 0, now - 5 * D, 0, 5, 5], i % 2, now); }
  if (!(up > 1.3 && down < .8)) flag('personal fit does not learn', up + ' / ' + down);
}

// Wrong answers must look the part: spelling and shape alone, with no German, may not find the right option much more often than luck (25%)
{
  const shape = (q, o) => -Math.abs(plainOf(q.split(',')[0]).split(' ').length - plainOf(o.split(',')[0]).split(' ').length);
  for (const mode of ['de', 'en']) {
    let hit = 0, n = 0;
    for (const w of WORDS.slice(0, 700)) if (!looksEnglish(w)) for (let k = 0; k < 3; k++) {
      const c = wordCard(w, 0, { forceMode: mode }), s = c.opts.map(o => Math.max(...(mode === 'de' ? o : c.q).split(',').map(x => alike(mode === 'de' ? c.q : x, mode === 'de' ? x : o))) * 2 + shape(c.q, o) * .35), m = Math.max(...s), top = c.opts.filter((_, i) => s[i] === m);
      if (c.opts.length < 4) flag('fewer than 4 options', c);
      n++; if (top.includes(c.a)) hit += 1 / top.length;
    }
    const pct = Math.round(hit / n * 100); console.log('guessable with no German (' + mode + '): ' + pct + '%');
    if (pct > 38) flag('options give the answer away', mode + ' ' + pct + '%');
  }
}

// Sentence practice: every item, in every way it can be asked
{
  const ids = l => l.map(x => x.id), all = { type: true, typeMore: true, audio: true, speak: true };
  for (const [name, l] of [['bend', BENDS], ['everyday', REALS], ['reply', REPLIES], ['make', MAKES]]) { if (new Set(ids(l)).size !== l.length) flag('two sentence items share an id', name); if (l.some(x => LEVEL_IDX[x.level] === undefined)) flag('sentence item without a level', name); }
  for (const b of BENDS) { if (b.steps.length < 4 || new Set(b.steps.map(s => s.de)).size !== b.steps.length) flag('bad bend', b.id); for (const [i, s] of b.steps.entries()) if (!s.en || i && !s.why || !/[.!?]$/.test(s.de)) flag('bend step incomplete', b.id + ': ' + s.de); }
  for (const r of REPLIES) if (r.bad.length !== 2 || r.bad.some(b => !b.why || b.de === r.good.de) || !r.hear.en) flag('bad reply', r.id);
  for (const r of REALS) if (!r.why || r.book === r.real) flag('bad everyday pair', r.id);
  for (const m of MAKES) if (!m.task || !m.de || !m.en) flag('writing task without an example', m.id);
  const own = { de: 'Ich trinke heute Abend noch einen Kaffee.', en: 'I am having a coffee tonight.', at: 1 };
  for (const key of [...Object.keys(SENT), 'o:x']) for (const ws of [undefined, [1, 0, 0, 0, 0, 5, 9], [4, 0, 0, 0, 30, 5, 9]]) {
    const st = { s: ws ? { [key]: ws } : {}, own: { x: own }, w: {}, p: {} };
    const modes = key[0] === 'b' ? ['', 'build', 'type', 'speak', ...(ws ? ['hear', 'dict'] : [])] : key[0] === 'e' ? ['', 'meet', 'make', 'hear'] : key[0] === 'a' ? ['', 'pick', 'build', 'type', 'speak'] : ['', 'build', 'type', 'speak'];
    for (const mode of modes) for (const step of key[0] === 'b' ? SENT[key].x.steps.map((_, i) => i) : [-1]) {
      const c = sentCard(st, key, { ...all, mode, step }); n++; test(c, null);
      if (c.src.t !== 's' || c.src.id !== key || !c.key.startsWith(key)) flag('sentence card has the wrong source', c);
      if (c.kind === 'build') { const right = c.a[0].split(' ').length; if (right < 2) flag('sentence too short to build', c); }
      if (c.from && c.from.de === bare(c.full)) flag('changed sentence is the same', c);
      if (c.kind === 'speak' && c.from && !nothingNew(c.from.de, c.say) && judgeSpeech([c.from.de], c.a, c).ok) flag('saying the old sentence counts as right', c);
      if (c.kind === 'type' && c.from && judge(c.from.de, c.a, c) === 'right') flag('typing the old sentence counts as right', c);
    }
    const quiet = sentCard(st, key, {}); test(quiet, null); if (quiet.hear || ['type', 'speak'].includes(quiet.kind)) flag('sentence card ignores the settings', quiet);
  }
  const dict = { src: { t: 's', id: 'b:x' } };
  if (judge('ich habe keine zeit', ['Ich hab keine Zeit.'], dict) === 'wrong') flag('hab and habe should both count', 'typing');
  if (judge('Ich habe keinen Zeit.', ['Ich hab keine Zeit.'], dict) !== 'wrong') flag('a wrong ending counts as right in a sentence', 'keinen');
}
// Which sentence comes next: a family is finished before anything else starts, all kinds take turns, and nothing is left out
{
  const st = { s: {}, w: {}, p: {}, own: {}, wordFloor: 'A1' }, met = { b: 0, a: 0, e: 0 }; let t = 1766000000000, open = '', left = 0;
  for (let i = 0; i < 900; i++, t += 60000) {
    const k = nextTalk(st, x => x === open && !isOpenBend(st, x), t, 99); if (!k) { flag('nothing to talk about', String(i)); break; }
    if (left && k !== open) flag('a family was interrupted', open + ' by ' + k);
    if (!st.s[k]) met[k[0]]++;
    const c = sentCard(st, k, { type: true, audio: true, speak: true }); st.s[k] = reviewSent(st.s[k], c, 3, { recall: true, now: t }); open = k; left = isOpenBend(st, k) ? 1 : 0;
    if (i === 60 && !(met.b >= 4 && met.a >= 8 && met.e >= 8)) flag('sentence kinds do not take turns', JSON.stringify(met));
  }
  if (Object.keys(st.s).length !== Object.keys(SENT).length) flag('some sentences never come up', Object.keys(SENT).filter(k => !st.s[k]).join());
  if (nextTalk({ s: {}, own: {} }, () => false, t, 3)[0] === 'b') flag('a family starts with no room to finish it', 'room');
  if (dueSents({ s: { 'o:gone': [1, 0, 0, 0, 0, 0], 'e:nope': [1, 0, 0, 0, 0, 0] }, own: { gone: { gone: 1 } } }, t).length) flag('a removed sentence is still due', 'own');
}
// The daily run: the plan adds up, and at least two cards in three are whole sentences
{
  for (const goal of [15, 30, 50, 100]) for (const due of [0, 4, 200]) { const p = dailyPlan(goal, due); if (p.review + p.fresh + p.talk !== goal || p.review > due || p.make < 1) flag('daily plan does not add up', goal + '/' + due); }
  const { review, fresh, talk, make } = dailyPlan(30, 60), set = { type: true, audio: true, speak: true }, whole = c => !!(c.sent || c.contextDe || c.src.t === 'p' && bare(c.full).split(' ').length > 2), easy = PATTERNS.filter(p => p.level === 'A1'), learn = WORDS.filter(w => w.level === 'A1').slice(0, 200); let yes = 0, all = 0;
  for (let k = 0; k < 100; k++) {
    for (let i = 0; i < review; i++, all++) yes += whole(wordCard(any(learn), 1 + i % 4, set));
    for (let i = 0; i < fresh; i++, all++) yes += whole(i % 3 === 2 ? patternCard(any(easy)) : wordCard(any(learn), i % 3, set)); // every third new card is grammar
    yes += talk + make; all += talk + make;
  }
  const pct = Math.round(yes / all * 100); console.log('daily run, whole sentences: ' + pct + '%'); if (pct < 66) flag('daily run is not mostly sentences', pct + '%');
}
// Your own sentences: kept, asked again, removed for good, and the same on every device
{
  const now = 1766000000000, a = { s: {}, own: {}, made: {}, books: {} }, id = keepOwn(a, 'Ich lerne seit drei Wochen Deutsch.', 'I have been learning German for three weeks.', now);
  if (!id || !a.own[id] || !a.s['o:' + id]) flag('own sentence not kept', String(id));
  if (keepOwn(a, 'Ja.', 'Yes.', now)) flag('one word kept as a sentence', 'Ja.');
  const b = JSON.parse(JSON.stringify(a)); dropOwn(a, id); b.s['e:' + REALS[0].id] = [2, now, now, 1, 3, 5]; b.books.k = [40, now, 40]; a.books.k = [12, now + 5, 55]; a.s['b:' + BENDS[0].id] = [1, now, now, 0, 1, 5, 2]; b.s['b:' + BENDS[0].id] = [1, now, now + 9, 0, 1, 5, 1];
  for (const [x, y] of [[a, b], [b, a]]) { const m = {}; mergeSentences(m, x, y);
    if (m.own[id].de || !m.own[id].gone) flag('removed sentence comes back after syncing', id); if (!m.s['e:' + REALS[0].id]) flag('sentence memory lost in syncing', 'e'); if (m.s['b:' + BENDS[0].id][6] !== 2) flag('steps of a family lost in syncing', 'b'); if (String(m.books.k) !== String([12, now + 5, 55])) flag('place in the book lost in syncing', String(m.books.k)); }
  for (let i = 0; i < OWN_MAX + 5; i++) keepOwn(a, 'Das ist Satz Nummer ' + i + '.', 'This is sentence ' + i + '.', now + i);
  if (Object.values(a.own).filter(x => x.de).length > OWN_MAX) flag('own sentences grow without end', 'own');
  const made = {}; let last = ''; for (let i = 0; i < MAKES.length + 3; i++) { const m = nextMake({ made, w: {}, p: {}, wordFloor: 'A1' }, [], 1); if (!m || m.id === last) { flag('writing task repeats', String(m?.id)); break; } made[last = m.id] = now + i; }
  if (nextMake({ made: {}, w: {}, p: {} }, ['r Hund'], 0).id !== 'w:r Hund') flag('writing task ignores the word of the day', 'Hund');
}

// Rivals, ink and unlocks
for (const id of RIVALS.flat()) if (!PAT[id]) flag('rival does not exist', id);
{
  const st = { p: { g1: { n: 4 } }, w: {} };
  for (const p of PATTERNS) { const c = patternCard(p), l = clues(p, c, st); if (l.length < 3) flag('too few clues', p.id + ' ' + l.length); if (l.some(x => bare(x) === bare(c.ev))) flag('clue gives the answer', p.id); }
  if (!(inkFor({ kind: 'pick' }) < inkFor({ kind: 'type' }))) flag('ink does not reward recall', 'pick/type');
  const s = { seed: 1, posters: [], p: {} }, seen = new Set(); for (let i = 0; i < TOTAL_EDITIONS; i++) { const at = (s.seed - 1) % TOTAL_EDITIONS; if (PRINTS[at % PRINTS.length].need) flag('locked landscape printed', String(at)); seen.add(at); s.posters.push(s.seed); s.seed = nextSeed(s); }
  if (seen.size !== PRINTS.filter(p => !p.need).length * 3) flag('prints repeat too early', String(seen.size));
  // finishing any print after cracking enough patterns brings up the landscape that just opened, and not one pattern sooner
  PRINTS.forEach((print, i) => { if (!print.need) return; for (const [seed, posters] of [[3, [1, 2, 3]], [6, [1, 2, 3, 4, 5, 6]], [PRINTS.length + 2, [1, 2, 3, 4, 5, 6, PRINTS.length + 1, PRINTS.length + 2]]]) for (const less of [0, 1]) {
    const o = { seed, posters: [...posters, ...PRINTS.map((x, k) => x.need && x.need < print.need ? k + 1 : 0).filter(Boolean)], p: Object.fromEntries(PATTERNS.slice(0, print.need - less).map(p => [p.id, { c: 1 }])) }, next = (nextSeed(o) - 1) % PRINTS.length;
    if (less ? next === i : seed > 3 && next !== i) flag(less ? 'landscape opens too early' : 'unlocked landscape does not come next', print.id + ' after ' + seed + ': ' + nextSeed(o)); } });
}

// Casual page checks
{
  const named = CASUAL_GROUPS.flatMap(g => g[2]), have = THEMES.filter(t => t.casual).map(t => t.name);
  for (const n of named) if (!have.includes(n)) flag('casual group without theme', n);
  for (const n of have) if (!named.includes(n)) flag('casual theme not on the page', n);
  for (const c of CHATS) for (const l of c.lines) if (l.length < 3 || l.length > 4 || l.some(x => x === '')) flag('broken chat line', c.id);
  for (const t of THEMES.filter(t => t.name === 'Text abbreviations')) for (const w of t.words) if (/^Short for/.test(w.note) && !w.long) flag('abbreviation without long form', w.id);
  for (const g of CASUAL_GROUPS) if (!groupWords(g[0]).length) flag('empty casual group', g[0]);
  if (CASUAL.length < 1850 || WORDS.length < 6200) flag('vocabulary shrank', WORDS.length + '/' + CASUAL.length);
  for (const w of WORDS) if (/[~=;]/.test(w.de + w.en + w.note)) flag('stray separator', w.id);
}

// Prints checks (8 base prints x 3 seasonal editions = 24)
if (PRINTS.length !== 8) flag('prints count', String(PRINTS.length));
if (TOTAL_EDITIONS !== 24) flag('editions count', String(TOTAL_EDITIONS));
for (let s = 1; s <= TOTAL_EDITIONS; s++) {
  const { print } = getPrintMeta(s);
  if (!print.id || !print.title || print.layers.length !== 20) flag('bad print', print.id);
  if (print.layers.some(fn => /'#[0-9a-f]{6}'/i.test(fn))) flag('fixed colour shows before it is printed', print.id);
  for (const n of [0, 1, 10, 20]) {
    const svg = renderPrintSvg(s, n, n === 10, 't-' + s + '-' + n);
    if (!svg.includes('<svg') || /undefined|NaN/.test(svg)) flag('bad print svg', print.id + ':' + n);
  }
}
{
  const e1 = getPrintMeta(1).print, e2 = getPrintMeta(PRINTS.length + 1).print, e3 = getPrintMeta(PRINTS.length * 2 + 1).print;
  if (e1.inks.night === e2.inks.night && e1.accent === e2.accent) flag('edition 2 same as 1', 'alpen');
  if (e1.inks.night === e3.inks.night && e1.accent === e3.accent) flag('edition 3 same as 1', 'alpen');
  if (e2.inks.night === e3.inks.night && e2.accent === e3.accent) flag('edition 3 same as 2', 'alpen');
}

console.log(PATTERNS.length + ' patterns, ' + WORDS.length + ' words, ' + STRONG.length + ' strong verbs, ' + STORIES.length + ' stories, ' + PRINTS.length + ' prints, ' + n + ' cards checked');
for (const [k, v] of Object.entries(bad)) console.log('\\n' + k + ' (' + v.size + ')\\n  ' + [...v].slice(0, 12).join('\\n  '));
if (Object.keys(bad).length) process.exitCode = 1; else console.log('All good.');
`)(null, id => JSON.parse(fs.readFileSync(path.join(__dirname, '../books', id + '.json'), 'utf8')));
