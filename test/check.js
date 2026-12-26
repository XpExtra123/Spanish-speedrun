// node test/check.js : validates Camino Español patterns, words, stories, books, labs, placement, CRDT sync, and tens of thousands of generated cards.
const fs = require('fs'), path = require('path'), js = f => fs.readFileSync(path.join(__dirname, '../js', f), 'utf8');
new Function('bookJson', ['patterns-1.js', 'patterns-2.js', 'patterns-3.js', 'words.js', 'stories.js', 'examples.js', 'meet.js', 'sentences.js', 'literal.js', 'prints.js', 'graphics.js', 'engine.js', 'fixes.js', 'learn.js', 'drills.js', 'checkups.js', 'assess.js', 'fluency.js', 'books.js', 'casual.js', 'course-1.js', 'course-2.js', 'course-3.js'].map(js).join('\n') + `
const bad = {};
const flag = (why, c) => { (bad[why] ??= new Set()).add(typeof c === 'string' ? c : c.key + ' | ' + c.q + ' | ' + JSON.stringify(c.opts || c.toks) + ' | ' + JSON.stringify(c.a)); };
const eq = (label, got, want) => { if (got !== want) flag('regression ' + label, got + ' !== ' + want); };

const ids = PATTERNS.map(p => p.id);
if (PATTERNS.length !== 151) flag('pattern count', String(PATTERNS.length));
ids.filter(i => !ROUTE.includes(i)).forEach(i => flag('not on the route', i));
ROUTE.filter((x, i) => !ids.includes(x) || ROUTE.indexOf(x) !== i).forEach(i => flag('bad route entry', i));
for (const p of PATTERNS) {
  if (!p.why || /[*|]/.test(p.why)) flag('pattern without a reason', p.id);
  for (const k of ['formula', 'hook', 'rule', 'tag']) if (!p[k]) flag('pattern missing ' + k, p.id);
  for (const k of ['title', 'teaser', 'rule', 'hook', 'trap']) if (p[k] && ['*', '~~'].some(x => hl(p[k]).includes(x))) flag('stray mark in ' + k, p.id);
}

// Literal meanings coverage (every multi-word non-noun phrase in WORDS)
for (const w of WORDS) {
  if (/ /.test(w.es) && w.pos !== 'n' && !LITERAL[w.id]) flag('phrase without its literal meaning', w.id);
}
const litHome = new Set(WORDS.flatMap(w => [w.id, w.es]));
for (const [k, l] of Object.entries(LITERAL)) {
  if (!litHome.has(k)) flag('literal meaning of an unknown word', k);
  if (l.bits.length !== l.n || l.bits.some(b => !b[0] || !b[1])) flag('literal meaning does not match word for word', k);
  if (/[*~|=]/.test(l.why + l.bits.flat().join(''))) flag('stray mark in a literal meaning', k);
}

// Card invariant verifier
const test = (c, p) => {
  for (const k of ['ask', 'full', 'ev', 'say', 'kind', 'key']) if (!c[k]) flag('missing ' + k, c);
  if (!c.q && !c.hear) flag('no question', c);
  if (/undefined|\\bnull\\b(?! hypothesis)|NaN/.test([c.q, c.sub, c.full, c.en, c.opts].join(' ').replace('null = ', ''))) flag('broken text', c);
  if ((c.full.match(/\\*/g) || []).length % 2) flag('odd stars', c);
  if (c.kind === 'pick' || c.kind === 'fix') {
    if (c.opts.filter(o => o === c.a).length !== 1) flag('answer not offered once', c);
    if (new Set(c.opts).size !== c.opts.length) flag('duplicate options', c);
    if (c.opts.length < 2) flag('too few options', c);
    if (c.opts.some(o => o !== 'el*' && /\\*/.test(o))) flag('star in option', c);
  }
  if (c.kind === 'type' && !c.a.every(Boolean)) flag('no typed answer', c);
  if (c.kind === 'type' && judge(c.a[0], c.a, c) !== 'right') flag('typed answer rejected', c);
  if (c.kind === 'speak' && (!c.a.every(Boolean) || !judgeSpeech([c.a[0]], c.a, c).ok)) flag('speak answer rejected', c);
  if (c.kind === 'build') {
    const tiles = [...c.toks]; if (c.spare) tiles.splice(tiles.indexOf(c.spare), 1);
    const normSort = s => s.toLowerCase().split(' ').sort().join();
    if (normSort(c.a[0]) !== normSort(tiles.join(' '))) flag('tiles do not match', c);
    if (c.spare && (c.need !== tiles.length || tiles.includes(c.spare))) flag('spare tile is not spare', c);
  }
  if (c.needArt) {
    if (!c.a.every(a => /^(el|la|los|las) /.test(a))) flag('needArt missing article', c);
    const wrongArt = c.a[0].startsWith('el ') ? c.a[0].replace(/^el /, 'la ') : c.a[0].replace(/^la /, 'el ');
    if (judge(wrongArt, [c.a[0]], c) !== 'wrong-art') flag('wrong article accepted', c);
    if (!articleMissing(c.a[0].replace(/^\\S+ /, ''), c)) flag('bare noun not sent back', c);
  }
  if (c.dir && !/^(es-en|en-es|es-no|no-es)$/.test(c.dir)) flag('bad direction', c);
  const h = getHint(c, p); if (!h || typeof h.text !== 'string' || !h.text) flag('bad hint', c);
  const em = explainMiss(c, c.opts?.[0] || '', p); if (typeof em !== 'string') flag('bad explainMiss', c);
};

let n = 0;
for (const p of PATTERNS) {
  for (const t of [false, true]) {
    const tries = p.gen ? 200 : p.items.length * 4;
    for (let k = 0; k < tries; k++, n++) test(patternCard(p, p.gen ? -1 : k % p.items.length, t, true), p);
  }
}
for (const w of WORDS) {
  for (let b = 0; b < 5; b++, n++) test(wordCard(w, b, { type: true, audio: true, speak: true }), null);
}

// Examples, meet sentences & word quality
for (const w of WORDS) {
  if (!w.en || !w.es) flag('word without meaning', w.id);
  if (!w.g && w.pl) flag('plural on a non-noun', w.id);
  if (/[~=;]/.test(w.es + w.en + w.note)) flag('stray separator in word', w.id);
  if (w.g && !['m', 'f', 'fa', 'mf', 'p'].includes(w.g)) flag('bad gender tag', w.id + ':' + w.g);
}
if (WORDS.length < 4200) flag('vocabulary shrank', String(WORDS.length));
if (CASUAL.length < 500) flag('casual vocabulary shrank', String(CASUAL.length));
for (const [k, v] of Object.entries(CURATED_EXAMPLES)) {
  if (!WORD[k]) flag('curated example bad id', k);
  if (!v[0] || !v[1] || !blankMatch(v[0], v[2] || WORD[k]?.es)) flag('curated example mismatch', k);
}
for (const [k, v] of Object.entries(MEET)) {
  if (!WORD[k]) flag('meet sentence bad id', k);
  if ((v[0].match(/\\*/g) || []).length !== 2) flag('meet sentence stars', k);
}
{
  let withEx = 0, fromStory = 0, multiEx = 0;
  for (const w of WORDS) {
    const exs = getWordExamples(w);
    if (exs.length) withEx++;
    if (exs.length >= 2) multiEx++;
    if (exs.some(e => e.fromStory)) fromStory++;
  }
  console.log('examples: ' + withEx + ' words with examples, ' + multiEx + ' multi-context, ' + fromStory + ' from stories');
  if (withEx < 1000) flag('too few word examples', String(withEx));
  if (fromStory < 200) flag('too few story examples', String(fromStory));
}

// Stories checks (35 stories, A0-C2, valid pattern IDs, cast, notes, quizzes)
if (STORIES.length !== 35) flag('story count', String(STORIES.length));
for (const s of STORIES) {
  if (!s.title || !LEVEL_ORDER.includes(s.level) || !s.sentences.length) flag('bad story', s.id);
  for (const pid of s.patterns) if (!PAT[pid]) flag('story bad pattern', s.id + ':' + pid);
  for (const st of s.sentences) {
    if (!st.es || !st.en) flag('story empty sentence', s.id);
    if (!s.cast?.[st.by]) flag('story line without speaker', s.id + ': ' + st.es);
    for (const [phrase, role, tip] of st.notes || []) {
      if (!tip || !phrase || phrase.split('...').map(x => x.replace(/^[,;\\s]+|[,;\\s]+$/g, '')).filter(Boolean).some(part => !st.es.includes(part))) flag('story note not in sentence', s.id + ': ' + phrase);
      if (!['m', 'f', 'a', 'v2', 'vend', 'conn', 'subj', 'latam', 'pron', 'prep'].includes(role)) flag('story bad role', s.id + ':' + role);
    }
  }
  for (const [name, [sex, en]] of Object.entries(s.cast || {})) if (!'mf'.includes(sex) || !en || !s.sentences.some(st => st.by === name)) flag('bad story cast', s.id + ':' + name);
  for (const q of s.quiz) {
    if (!q.opts.includes(q.a) || new Set(q.opts).size !== q.opts.length) flag('bad story quiz', s.id + ':' + q.q);
  }
}

// Voice casting (Latin American voices)
{
  const V = (name, lang = 'es-MX') => ({ name, lang });
  const paulina = V('Paulina', 'es-MX'), jorge = V('Jorge', 'es-MX'), dalia = V('Microsoft Dalia Online (Natural) - Spanish (Mexico)'), goog = V('Google español', 'es-US');
  if (castVoice('m', [paulina, jorge, dalia], dalia).voice !== jorge) flag('castVoice', 'did not pick male voice');
  if (castVoice('f', [paulina, jorge, dalia], jorge).voice !== dalia && castVoice('f', [paulina, jorge, dalia], jorge).voice !== paulina) flag('castVoice', 'did not pick female voice');
  if (castVoice('m', [goog], goog).pitch >= 1) flag('castVoice', 'did not lower pitch for male fallback');
}

// Interactive labs: agreement, pronoun stack (le lo -> se lo), full conjugator & strong verbs
for (const det of ['def', 'indef', 'dem', 'poss']) for (const num of ['sg', 'pl']) for (const pl of ['after', 'before']) {
  for (let ni = 0; ni < LAB_NOUNS.length; ni++) {
    const r = buildAgreementPhrase(det, num, 0, ni, pl);
    if (!r.full || /undefined|NaN/.test(r.full + r.why)) flag('bad agreement lab', det + ':' + num + ':' + ni);
  }
}
eq('el agua fría', buildAgreementPhrase('def', 'sg', 4, 2, 'after').full, 'el agua fría');
eq('la fría agua', buildAgreementPhrase('def', 'sg', 4, 2, 'before').full, 'la fría agua');
eq('un gran libro', buildAgreementPhrase('indef', 'sg', 1, 0, 'before').full, 'un gran libro');
eq('el problema bueno', buildAgreementPhrase('def', 'sg', 0, 3, 'after').full, 'el problema bueno');
eq('le lo -> se lo', buildPronounStack('le', 'lo', 'conj', 'dar').out, 'se lo di.');
eq('les la -> se la', buildPronounStack('les', 'la', 'neg', 'enviar').out, '¡No se la envíes!');
eq('me lo cmd', buildPronounStack('me', 'lo', 'cmd', 'dar').out, '¡dámelo!');
eq('ser vos', conjugateFull('ser').vos, 'sos');
eq('tener vos', conjugateFull('tener').vos, 'tenés');
eq('hablar vos', conjugateFull('hablar').vos, 'hablás');
eq('hacer pret yo', conjugateFull('hacer').preterite[0], 'hice');
eq('decir pp', conjugateFull('decir').participle, 'dicho');
eq('ir subj', conjugateFull('ir').subjPres[0], 'vaya');
if (STRONG_ES.length !== 108) flag('strong verb count', String(STRONG_ES.length));
for (const inf of uniq([...Object.keys(SPECIAL_ES), ...REG_AR.map(v => v[0]), ...REG_ER.map(v => v[0]), ...REG_IR.map(v => v[0]), ...STRONG_ES.map(v => v.inf)])) {
  const v = conjugateFull(inf);
  if (v.present.length !== 5 || v.preterite.length !== 5 || v.subjPres.length !== 5 || /undefined|NaN/.test(v.present.join(' ') + v.preterite.join(' ') + v.subjPres.join(' '))) flag('bad conjugateFull', inf);
}

// Diagnostics, accents, ñ, articles & speech grading
eq('accent judge', judge('cafe', ['café']), 'accent');
eq('tilde-n judge', judge('ano', ['año']), 'tilde-n');
eq('exactAccent strict', judge('hablo', ['habló'], { exactAccent: true }), 'wrong');
eq('wrong article', judge('la libro', ['libro'], { g: 'm', needArt: true }), 'wrong-art');
eq('right article', judge('el libro', ['libro'], { g: 'm', needArt: true }), 'right');
eq('judgeSpeech basic', judgeSpeech(['el agua'], ['el agua']).ok, true);
eq('judgeSpeech number', judgeSpeech(['tengo 2 gatos'], ['tengo dos gatos']).ok, true);
eq('judgeSpeech wrong', judgeSpeech(['completamente falso'], ['la mesa']).ok, false);
eq('diagnose le lo', diagnose({ a: ['se lo di'] }, 'le lo di').sure, true);
eq('diagnose ser/estar', diagnose({ a: ['está'] }, 'es').sure, true);
eq('diagnose por/para', diagnose({ a: ['para'] }, 'por').sure, true);
eq('diagnose ñ', diagnose({ a: ['año'] }, 'ano').sure, true);
eq('detectConfusion por/para', detectConfusion({ a: 'por' }, 'para'), 'para ↔ por');

// Fix cards never include the wrong prompt as an option (or convert to type when no decoys exist)
for (const p of PATTERNS) for (let i = 0; i < p.items.length; i++) {
  const it = p.items[i]; if (it.k !== 'fix') continue;
  const c = patternCard(p, i, false, false);
  if (c.kind === 'fix' && (c.opts.length < 2 || c.opts.includes(it.wrong))) flag('bad fix card', p.id + ':' + i);
  if (c.kind === 'type' && (!c.a.includes(it.right))) flag('bad fix type card', p.id + ':' + i);
}

// Books checks (10 Spanish books + books/words.json)
{
  const gloss = bookJson('words');
  for (const [k, v] of Object.entries(gloss)) {
    if (!Array.isArray(v) || v.length !== 3 || !v[0] || !v[2] || !['', 'm', 'f', 'fa', 'mf', 'p'].includes(v[1])) flag('bad book gloss', k);
  }
  if (BOOKS.length !== 10) flag('books count', String(BOOKS.length));
  let totalWords = 0, unglossed = 0;
  for (const b of BOOKS) {
    const t = bookJson(b.id), pages = bookPages(t), wc = t.es.reduce((a, l) => a + l.split(/\\s+/).filter(x => /[A-Za-zÀ-ÿ]/.test(x)).length, 0);
    totalWords += wc;
    if (t.es.length !== t.en.length || [...t.es, ...t.en].some(l => !l || l !== l.trim())) flag('book lines mismatch', b.id);
    if (t.es.length !== b.lines || wc !== b.words) flag('book metadata mismatch', b.id + ' ' + t.es.length + '/' + wc + ' vs ' + b.lines + '/' + b.words);
    if (!LEVEL_ORDER.includes(b.lv) || !PRINTS.some(p => p.id === b.print) || !b.title || !b.en) flag('bad book meta', b.id);
    t.es.forEach((l, i) => {
      if (breaths(l).join(' ') !== l.replace(/\\s+/g, ' ')) flag('breaths lost words', b.id + ':' + i);
      lineWords(l).forEach((w, k) => { if (!bookWord(w, gloss, l, k)?.en) { unglossed++; flag('book word without meaning', b.id + ':' + w); } });
    });
    for (const pg of pages) { const c = bookCheck(t, pg); if (c.i < pg[0] || c.i >= pg[1] || !c.opts.includes(c.i)) flag('bad page check', b.id); }
  }
  console.log('books: ' + BOOKS.length + ' books, ' + totalWords + ' words, ' + Object.keys(gloss).length + ' gloss entries, ' + unglossed + ' unglossed');
}

// Sentences, BENDS, REALS, REPLIES, MAKES
{
  for (const [name, l] of [['bend', BENDS], ['real', REALS], ['reply', REPLIES], ['make', MAKES]]) {
    if (new Set(l.map(x => x.id)).size !== l.length) flag('dup sentence id', name);
    if (l.some(x => LEVEL_IDX[x.level] === undefined)) flag('sentence bad level', name);
  }
  if (BENDS.length !== 52) flag('bends count', String(BENDS.length));
  if (REALS.length !== 100) flag('reals count', String(REALS.length));
  if (REPLIES.length !== 75) flag('replies count', String(REPLIES.length));
  if (MAKES.length !== 51) flag('makes count', String(MAKES.length));
  for (const b of BENDS) {
    if (!BEND_STAGE[b.id] || BEND_STAGE[b.id] < 1 || BEND_STAGE[b.id] > 7) flag('bend missing stage', b.id);
    if (b.steps.length < 4) flag('short bend', b.id);
    for (const [i, s] of b.steps.entries()) if (!s.es || !s.en || (i && !s.why)) flag('bend step incomplete', b.id);
  }
  for (const key of Object.keys(SENT)) {
    const c = sentCard({ s: {}, own: {}, w: {}, p: {} }, key, { type: true, audio: true, speak: true });
    test(c, null); n++;
  }
  const st = { s: {}, own: {}, made: {}, books: {} };
  const oid = keepOwn(st, 'Estoy aprendiendo español todos los días.', 'I am learning Spanish every day.', 1000);
  if (!oid || !st.own[oid]?.es || !st.s['o:' + oid]) flag('keepOwn failed', String(oid));
  dropOwn(st, oid);
  if (st.own[oid]?.es || !st.own[oid]?.gone) flag('dropOwn failed', oid);
}

// Casual groups & chats
{
  const named = CASUAL_GROUPS.flatMap(g => g[2]), have = THEMES.filter(t => t.casual).map(t => t.name);
  for (const x of named) if (!have.includes(x)) flag('casual group without theme', x);
  for (const x of have) if (!named.includes(x)) flag('casual theme missing from page', x);
  for (const g of CASUAL_GROUPS) if (!groupWords(g[0]).length) flag('empty casual group', g[0]);
  if (CHATS.length !== 24) flag('chat count', String(CHATS.length));
  for (const c of CHATS) for (const l of c.lines) if (l.length < 3 || l.some(x => x === '')) flag('broken chat line', c.id);
}

// Prints (8 LatAm prints × 20 layers × 3 editions = 24)
if (PRINTS.length !== 8 || TOTAL_EDITIONS !== 24) flag('prints count', PRINTS.length + '/' + TOTAL_EDITIONS);
for (let s = 1; s <= TOTAL_EDITIONS; s++) {
  const { print } = getPrintMeta(s);
  if (!print.id || !print.title || print.layers.length !== 20) flag('bad print', print.id);
  for (const fill of [0, 1, 10, 20]) {
    const svg = renderPrintSvg(s, fill, fill === 10, 'chk-' + s + '-' + fill);
    if (!svg.includes('<svg') || /undefined|NaN/.test(svg)) flag('bad print svg', print.id + ':' + fill);
  }
}

// C-Test (18), EIT (42 across 7 stages), Cold Transfer, Boss Exams, Fluency, CRDT v5
{
  if (CTEST_PASSAGES.length !== 18) flag('ctest count', String(CTEST_PASSAGES.length));
  for (const p of CTEST_PASSAGES) {
    const ct = makeCTest(p, { gaps: 20 });
    if (ct.gaps.length !== 20) flag('ctest gap count', p.id + ':' + ct.gaps.length);
    const okRes = gradeCTest(ct, ct.gaps.map(g => g.tail));
    if (okRes.ok !== 20 || okRes.pct !== 100) flag('ctest exact grading failed', p.id);
    const noAccRes = gradeCTest(ct, ct.gaps.map(g => stripVowels(g.tail)));
    if (noAccRes.ok !== 20) flag('ctest accent-tolerant grading failed', p.id);
  }
  if (EIT_BANK.length !== 42) flag('eit count', String(EIT_BANK.length));
  for (const it of EIT_BANK) {
    if (it.stage < 1 || it.stage > 7 || !it.es) flag('eit bad item', it.id);
    const sc = scoreEIT(it, it.es);
    if (sc.score !== 4 || !sc.syntaxOk) flag('eit exact rejected', it.id + ':' + sc.score + ':' + sc.syntaxOk);
  }
  if (FLUENCY_PROMPTS.length !== 18) flag('fluency count', String(FLUENCY_PROMPTS.length));
  const fs = calcFluencyStats('Pues eh yo camino por el parque y tomo café', 30, 1);
  if (fs.words !== 9 || fs.fillers !== 1 || fs.wpm !== 18) flag('calcFluencyStats wrong', JSON.stringify(fs));
  if (RIVALS.flat().some(id => !PAT[id])) flag('invalid rival ID', RIVALS.flat().filter(id => !PAT[id]).join(','));
  if (REGIONAL_ATLAS.length !== 6) flag('regional atlas count', String(REGIONAL_ATLAS.length));

  // Boss Exam shape & scoring
  const now = 1766000000000, st = { w: {}, p: {}, s: {}, fit: 1, transfer: { r: '', pred: 0, gap: 0, at: 0 } };
  WORDS.slice(0, 30).forEach(w => { st.w[w.id] = [4, now + DAY_MS, now - 5 * DAY_MS, 0, 10, 5]; });
  PATTERNS.filter(p => !isShift(p)).slice(0, 8).forEach(p => { st.p[p.id] = { n: 8, ok: 7, h: '11111110', c: now - 10 * DAY_MS, t: now - 5 * DAY_MS, box: 2, due: now + DAY_MS }; });
  const boss = buildBossExam(st, 'B1');
  if (boss.ctest.gaps.length !== 20 || boss.eitItems.length < 2 || !boss.probes.length) flag('boss exam shape', JSON.stringify([boss.ctest.gaps.length, boss.eitItems.length, boss.probes.length]));
  if (!scoreBossExam('B1', { ctestPct: 75, eitAvg: 3.1, probePct: 80 }).passed) flag('boss exam should pass', 'B1');
  if (scoreBossExam('B1', { ctestPct: 90, eitAvg: 3.8, probePct: 40 }).passed) flag('boss exam floor ignored', 'B1');

  // CRDT v5 merge + idempotency
  const mk = (did, ans, ok, xp, day) => ({
    v: 5, at: 1000, ans, ok, xp, best: 5, combo: 2, from: 0, fill: ok % 20, seed: 1, posters: [],
    days: { [day]: ans }, newDays: { [day]: 3 },
    dev: { [did]: { ans, ok, xp, printOk: ok, days: { [day]: ans }, newDays: { [day]: 3 }, strands: {}, p: { pr1: { n: ans, ok } }, conf: {} } },
    p: { pr1: { n: ans, ok, h: '1111', c: 900, t: 1000, box: 1, due: 5000 } }, w: {}, s: {}, own: {}, made: {}, books: {}, conf: {}, stories: {}, pb: {}, set: {},
  });
  const m1 = mergeStates(mk('d_a', 30, 25, 300, '2026-12-22'), mk('d_b', 20, 17, 200, '2026-12-22'));
  eq('crdt sum ans', m1.ans, 50); eq('crdt sum ok', m1.ok, 42); eq('crdt sum xp', m1.xp, 500); eq('crdt v5', m1.v, 5);
  eq('crdt idempotent', mergeStates(m1, mk('d_a', 30, 25, 300, '2026-12-22')).ans, 50);
}

// 90-day FSRS simulation at 80% / 88% / 97%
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
          const card = patternCard(PAT[pid], -1, s.c ? roll() < .8 : s.n >= 2 && roll() < .6, true, { allowSpeak: !!s.c });
          if (isRecall(card)) made++;
          stepPattern(s, pid, { ok, recall: isRecall(card), now: t });
          continue;
        }
        id ||= kind === 'due-word' ? dueW[0] : kind === 'ahead' ? fadingWord(sim, t)?.id : '';
        if (!id) { while (unseen.length && sim.w[unseen[0].id]) unseen.shift(); id = unseen[0]?.id; }
        if (!id) continue;
        const ws = sim.w[id], card = wordCard(WORD[id], ws?.[0] ?? 0, { type: true, audio: true, speak: true }), g = gradeOf(card, ok);
        if (!ws) fresh++;
        if (g.recall) { made++; sim.fit = fitAfter(sim.fit, ws, ok, t); }
        sim.rw = (sim.rw + (ok ? 1 : 0)).slice(-40);
        sim.w[id] = reviewWord(ws, g.grade, { recall: g.recall, now: t, fit: sim.fit, roll: roll() });
        if (!(sim.w[id][4] > 0)) queue.push([cards + 4, id]);
      }
      queue = [];
      t += DAY_MS - 30 * 30000;
    }
    return { met: Object.keys(sim.w).length, known: WORDS.filter(w => (sim.w[w.id]?.[0] ?? 0) >= 3).length, cracked: crackedCount(sim), made: Math.round(made / cards * 100) };
  };
  const slow = live(.8), mid = live(.88), fast = live(.97);
  for (const [name, r] of [['80%', slow], ['88%', mid], ['97%', fast]]) console.log('90 days at ' + name + ': ' + r.met + ' words met, ' + r.known + ' known, ' + r.cracked + ' patterns cracked, ' + r.made + '% recall');
  if (mid.known < 200) flag('90 days: too few words known', String(mid.known));
  if (fast.met < slow.met * 1.15) flag('pace does not follow accuracy', slow.met + '/' + fast.met);
}

// Course checks (10 units, 45 interactive zero-to-C2 lessons)
{
  if (COURSE_UNITS.length !== 10) flag('course unit count', String(COURSE_UNITS.length));
  if (COURSE_LESSONS.length !== 45) flag('course lesson count', String(COURSE_LESSONS.length));
  const uIds = new Set(COURSE_UNITS.map(u => u.id));
  const lIds = new Set();
  for (const u of COURSE_UNITS) if (!PRINTS.some(p => p.id === u.print)) flag('course bad print', u.id + ':' + u.print);
  for (const l of COURSE_LESSONS) {
    if (lIds.has(l.id)) flag('course dup lesson', l.id); lIds.add(l.id);
    if (!uIds.has(l.unit)) flag('course bad unit', l.id + ':' + l.unit);
    if (!LEVEL_ORDER.includes(l.level)) flag('course bad level', l.id + ':' + l.level);
    if (!l.title || !l.sub || !l.goals?.length || !l.blocks?.length) flag('course incomplete lesson', l.id);
    for (const pid of l.patterns || []) if (!PAT[pid]) flag('course bad pattern', l.id + ':' + pid);
    const tries = l.blocks.filter(b => b.t === 'try');
    if (tries.length < 3) flag('course too few checks', l.id + ':' + tries.length);
    for (const tr of tries) if (!tr.q || !Array.isArray(tr.opts) || !tr.opts.includes(tr.a) || new Set(tr.opts).size !== tr.opts.length || !tr.why) flag('course bad try check', l.id + ':' + tr.q);
    if (/[äöÄÖß]/.test(JSON.stringify(l))) flag('course German char', l.id);
    for (const [es] of l.vocab || []) if (/[()+/]/.test(es)) flag('course vocab dirty es', l.id + ':' + es);
    for (const bl of l.blocks || []) {
      if (bl.t === 'try' && bl.say) {
        const ref = cleanText(bl.q + ' ' + bl.a + ' ' + (bl.why || '')).split(' ');
        const extra = cleanText(bl.say).split(' ').filter(w => w && !ref.includes(w));
        if (extra.length) flag('course try say extra', l.id + ':' + bl.say);
      }
      if (bl.t === 'contrast') for (const it of bl.items || []) {
        if ('bad' in it && !it.say && (/\\bOR\\b/.test(it.good) || /[()]/.test(it.good))) flag('course contrast dirty good', l.id + ':' + it.good);
      }
    }
  }
}

// Graphics library checks (12 SVG infographic & medallion generators)
{
  const gCalls = [
    ['vowels', GFX.vowels()],
    ['consonants', GFX.consonants()],
    ['stressFlow', GFX.stressFlow()],
    ['bootVerb', GFX.bootVerb('querer', ['quiero', 'quieres', 'quiere', 'queremos', 'quieren'])],
    ['serEstar', GFX.serEstar()],
    ['porPara', GFX.porPara()],
    ['pastTimeline', GFX.pastTimeline()],
    ['pronounBridge', GFX.pronounBridge()],
    ['subjunctiveBridge', GFX.subjunctiveBridge()],
    ['latamMap', GFX.latamMap('mx')],
    ['strandDonut', GFX.strandDonut({ l: 25, i: 25, o: 25, f: 25 })],
    ...COURSE_UNITS.map(u => ['unitBadge:' + u.id, GFX.unitBadge(u.id)]),
  ];
  for (const [name, svg] of gCalls) {
    if (typeof svg !== 'string' || !svg.includes('<svg') || !svg.includes('</svg>') || /undefined|NaN|\\bnull\\b/.test(svg)) flag('bad GFX svg', name);
  }
}

// Deep diagnostic checks (FX.compare, FX.turned, isFormSlip)
{
  eq('FX.compare exact right', FX.compare('Voy al cine mañana.', ['Voy al cine mañana.']).notes.length, 0);
  eq('FX.compare turned ok', FX.compare('Mañana voy al cine.', ['Voy al cine mañana.']).notes.length, 0);
  eq('alsoTurned includes fronted', alsoTurned('Voy al cine mañana.').some(t => cleanText(t) === 'mañana voy al cine'), true);
  if (!FX.compare('Ojalá llueve mañana.', ['Ojalá llueva mañana.']).notes.length) flag('FX subj', 'missed ojalá');
  if (!FX.compare('bibir', ['vivir']).notes.length) flag('FX b/v', 'missed bibir');
  if (!FX.compare('Tengo dos lapizes.', ['Tengo dos lápices.']).notes.length) flag('FX -ces', 'missed lapizes');
  if (!FX.compare('Me gusta los tacos.', ['Me gustan los tacos.']).notes.length) flag('FX gustar', 'missed plural');
  if (!FX.compare('Voy a ver María.', ['Voy a ver a María.']).notes.length) flag('FX personal a', 'missed personal a');
  eq('isFormSlip hablo/habla', isFormSlip('hablo', 'habla'), true);
  eq('isFormSlip librp/libro', isFormSlip('librp', 'libro'), false);
}

// Voice-vs-text parity across all 151 pattern cards (including GEN)
for (const p of PATTERNS) {
  for (let i = 0; i < (p.gen ? 30 : p.items.length); i++) {
    const c = patternCard(p, p.gen ? -1 : i, false, true);
    const q = cleanText(bare(c.q || '')), s = cleanText(c.say || ''), f = cleanText(bare(c.full || ''));
    if (s && !f.includes(s) && s !== q) flag('pattern say mismatch', p.id + ' | ' + s + ' not in ' + f);
  }
}

console.log(PATTERNS.length + ' patterns, ' + WORDS.length + ' words, ' + STRONG_ES.length + ' strong verbs, ' + STORIES.length + ' stories, ' + COURSE_LESSONS.length + ' lessons, ' + PRINTS.length + ' prints, ' + CTEST_PASSAGES.length + ' C-Tests, ' + EIT_BANK.length + ' EIT items, ' + n + ' cards checked');
for (const [k, v] of Object.entries(bad)) console.log('\\n' + k + ' (' + v.size + ')\\n  ' + [...v].slice(0, 12).join('\\n  '));
if (Object.keys(bad).length) process.exitCode = 1; else console.log('All good.');
`)(id => JSON.parse(fs.readFileSync(path.join(__dirname, '../books', id + '.json'), 'utf8')));
