/* Sentence practice: turns js/sentences.js into cards and decides which one comes next.
   DOM-free, so test/check.js can run it in Node. Loaded after learn.js.
   Every item has a key: b: (bend one sentence), e: (everyday German), a: (answer someone), o: (a sentence of your own).
   Memory sits in state.s, in the same shape as a word: [box, due, last, misses, strength, difficulty], plus how many steps of a bend you have seen. */

const SENT = {};
for (const [t, l] of [['b', BENDS], ['e', REALS], ['a', REPLIES]]) for (const x of l) SENT[`${t}:${x.id}`] = { key: `${t}:${x.id}`, t, level: x.level, x };
const sentItem = (state, key) => SENT[key] || (key.startsWith('o:') && state.own?.[key.slice(2)]?.de ? { key, t: 'o', level: 'A1', x: state.own[key.slice(2)] } : null);
const stepsSeen = ws => ws?.[6] || 0;
const isOpenBend = (state, key) => key[0] === 'b' && !!SENT[key] && stepsSeen(state.s?.[key]) < SENT[key].x.steps.length;
/* A bend you have started but not finished: it goes on where you stopped */
const openBend = state => Object.keys(state.s || {}).find(k => isOpenBend(state, k)) || '';
const dueSents = (state, now = Date.now()) => Object.keys(state.s || {}).filter(k => state.s[k][1] <= now && sentItem(state, k) && !isOpenBend(state, k)).sort((a, b) => state.s[a][1] - state.s[b][1]);
/* The next new item of one kind: bends steer toward your measured Pienemann stage (S.stage / S.stage+1), then fallback by level */
function newSent(state, t) {
  const floor = LEVEL_IDX[state.wordFloor] || 0, l = Object.values(SENT).filter(i => i.t === t && !state.s?.[i.key]);
  if (t === 'b' && typeof BEND_STAGE !== 'undefined' && (state.stage || 0) >= 1) {
    const st = state.stage || 1;
    const atStage = l.find(i => {
      const bs = BEND_STAGE[i.x.id] || 0;
      return (bs === st || bs === st + 1) && LEVEL_IDX[i.level] >= floor;
    }) || l.find(i => (BEND_STAGE[i.x.id] || 0) === st || (BEND_STAGE[i.x.id] || 0) === st + 1);
    if (atStage) return atStage.key;
  }
  return (l.find(i => LEVEL_IDX[i.level] >= floor) || l[0])?.key || '';
}
/* For every family of bends, two answers and two everyday lines. room: how many cards are left, since a family is five or six in a row. */
const TALK_SHARE = { b: 1, a: 2, e: 2 };
function nextTalk(state, skip = () => false, now = Date.now(), room = 99) {
  const open = openBend(state); if (open) return open;
  const had = { b: 0, a: 0, e: 0 }; for (const k of Object.keys(state.s || {})) if (SENT[k]) had[k[0]]++;
  for (const t of Object.keys(TALK_SHARE).filter(t => t !== 'b' || room > 3).sort((a, b) => had[a] / TALK_SHARE[a] - had[b] / TALK_SHARE[b])) { const k = newSent(state, t); if (k && !skip(k)) return k; }
  const met = Object.keys(state.s || {}).filter(k => sentItem(state, k) && !skip(k)); // everything has been met: the one closest to fading
  return met.sort((a, b) => fresh01(state, a, now) - fresh01(state, b, now))[0] || '';
}
const fresh01 = (state, k, now) => { const ws = state.s[k], s = strengthOf(ws); return s > 0 ? recallChance((now - ws[2]) / DAY_MS, s * (state.fit || 1)) : .5; };

function reviewSent(ws, card, grade, how) {
  const out = reviewWord(ws, grade, how);
  if (card.src.id[0] === 'b') out[6] = Math.max(stepsSeen(ws), (card.step ?? 0) + 1);
  return out;
}

/* ---------- Cards ---------- */
/* The words of a sentence that were not in the one before, between stars */
function markChange(from, to) {
  const key = w => cleanText(w), a = from.split(' ').map(key), words = to.split(' '), b = words.map(key), L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const kept = new Set(); let i = 0, j = 0;
  while (i < a.length && j < b.length) { if (a[i] === b[j]) { kept.add(j); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  if (kept.size < Math.min(2, words.length - 1)) return to; // a new sentence altogether: marking everything says nothing
  let out = '', on = false;
  words.forEach((w, n) => { const m = !kept.has(n), [, core, end] = w.match(/^(.*?)([.,!?…]*)$/), last = m && (n === words.length - 1 || kept.has(n + 1)); out += (n ? ' ' : '') + (m && !on ? '*' : '') + (last ? core + '*' + end : w); on = m && !last; });
  return out;
}
/* The first tile must not give itself away with its capital letter */
const isNounTile = t => { const w = t.replace(/[^A-Za-zÄÖÜäöüß]/g, ''); return /^[A-ZÄÖÜ]/.test(w) && ['r', 'e', 's', 'p'].some(g => WORD[`${g} ${w}`]); };
const lowerFirst = l => l.map((t, i) => i || isNounTile(t) || /^(Sie|Ihnen|Ihr\w*)$/.test(t) ? t : t[0].toLowerCase() + t.slice(1));
function tiles(de, also = [], from = '') {
  const cut = d => lowerFirst(sentToks(d)), toks = cut(de), low = toks.map(cleanText), sorted = l => [...l].map(cleanText).sort().join(' ');
  const old = from ? cut(from).filter(t => !low.includes(cleanText(t))) : [], spare = old.length ? any(old) : SPARE[toks.find(t => SPARE[t] && !low.includes(SPARE[t]))] || '';
  return { toks: shuffle(spare ? [...toks, spare] : toks), ...(spare ? { spare, need: toks.length } : {}), end: sentEnd(de), a: uniq([toks.join(' '), ...also.filter(d => sorted(cut(d)) === sorted(toks)).map(d => { const left = [...toks]; return cut(d).map(t => left.splice(left.findIndex(x => cleanText(x) === cleanText(t)), 1)[0]).join(' '); })]) }; // another order, spelled with the same tiles
}
const nothingNew = (from, de) => { const had = cleanText(from).split(' '); return cleanText(de).split(' ').every(w => had.includes(w)); };
const others = (l, x, f) => shuffle(l.filter(y => y !== x)).map(f);
const nearLevel = (l, x) => { const n = LEVEL_IDX[x.level], near = l.filter(y => Math.abs(LEVEL_IDX[y.level] - n) <= 1); return near.length > 4 ? near : l; };

/* key: which item. opt: {type, typeMore, audio, speak}, what the settings allow. step: which bend to ask, otherwise the next or a random one. */
function sentCard(state, key, { type = false, typeMore = false, audio = false, speak = false, step = -1, mode = '' } = {}) {
  const it = sentItem(state, key); if (!it) return null;
  const { t, x } = it, ws = state.s?.[key], first = !ws, s = strengthOf(ws), c = { src: { t: 's', id: key }, level: it.level, sent: true, talk: true, note: true, g: '', sub: '' };
  /* the ways to ask for a whole German sentence when you have the English */
  const produce = (de, also, en, from, easy) => {
    if (!from || !nothingNew(from, de)) also = [...also, ...[de, ...also].flatMap(alsoTurned)]; // "Heute hab ich" is as right as "Ich hab heute", unless the order is the exercise
    const n = sentToks(de).length, ways = [...(n <= 11 ? easy ? ['build', 'build'] : ['build'] : []), ...(type ? easy ? ['type'] : ['type', 'type', ...(typeMore ? ['type'] : [])] : []), ...(speak && !easy && de.length < 60 && !(from && nothingNew(from, de)) ? ['speak'] : [])]; // the microphone hears words, not their order
    const m = mode && mode !== 'hear' && mode !== 'dict' ? mode : any(ways.length ? ways : ['build']);
    Object.assign(c, { mode: m, dir: 'en-de', q: en, a: uniq([de, ...also]), say: de, full: from ? markChange(from, de) : de, en, ev: `${de} = ${en}`, deq: false });
    if (m === 'build') Object.assign(c, { kind: 'build', ask: from ? 'Change the sentence' : 'Build the sentence', lower: true }, tiles(de, also, from));
    else Object.assign(c, { kind: m, ask: from ? 'Change the sentence' : m === 'type' ? 'Type it in German' : 'Say it in German' });
  };
  const listen = (de, en, wrong, m) => m === 'dict'
    ? Object.assign(c, { mode: 'dict', kind: 'type', hear: true, ask: 'Listen and type the sentence', q: '', a: [de], say: de, full: de, en, ev: `${de} = ${en}` })
    : Object.assign(c, { mode: 'hear', kind: 'pick', hear: true, ask: 'Listen. What does it mean?', dir: 'de-en', q: '', opts: few(en, wrong), a: en, say: de, full: de, en, ev: `${de} = ${en}` });

  if (t === 'b') {
    const n = x.steps.length, seen = stepsSeen(ws), open = seen < n, i = step >= 0 ? step : open ? seen : rnd(n), st = x.steps[i];
    Object.assign(c, { key: `${key}:${i}`, step: i, why: st.why, title: x.title });
    const wrong = [...shuffle(x.steps.filter(y => y !== st)).slice(0, 2), ...shuffle(any(nearLevel(BENDS, x)).steps)].map(y => y.en);
    if (open && !i) return Object.assign(c, { mode: 'meet', kind: 'pick', ask: 'What does it mean?', dir: 'de-en', q: st.de, deq: true, opts: few(st.en, wrong), a: st.en, say: st.de, full: st.de, en: st.en, ev: `${st.de} = ${st.en}` });
    if (open || step >= 0) { const from = x.steps[Math.max(0, i - 1)]; if (i) c.from = from; produce(st.de, st.also, st.en, i ? from.de : '', open && i < 3); return c; }
    const m = mode || any(audio ? ['', '', '', '', 'hear', ...(type ? ['dict', 'dict'] : [])] : ['']);
    if (m === 'hear' || m === 'dict') return listen(st.de, st.en, wrong, m);
    const from = s < 12 ? any(x.steps.filter(y => y !== st)) : null; // once it sits, there is nothing to lean on
    if (from) c.from = from;
    produce(st.de, st.also, st.en, from?.de || '', false);
    return c;
  }
  if (t === 'e') {
    Object.assign(c, { key, why: x.why, talk: false });
    const m = mode || (first || ws[0] < 1 ? 'meet' : any(['make', 'make', ...(audio ? ['hear'] : [])]));
    if (m === 'hear') return listen(x.real, x.en, others(nearLevel(REALS, x), x, y => y.en), 'hear');
    if (m === 'meet' || !type || x.real.length > 44) return Object.assign(c, { mode: 'meet', kind: 'pick', ask: 'How would a German friend say it?', q: x.book, deq: true, sub: esc(x.en), opts: few(x.real, others(nearLevel(REALS, x), x, y => y.real)), a: x.real, say: x.real, full: x.real, en: x.en, ev: `${x.real} = ${x.en}` });
    return Object.assign(c, { mode: 'make', kind: 'type', ask: 'Say it the everyday way', q: x.book, deq: true, sub: esc(x.en), a: [x.real], say: x.real, full: x.real, en: x.en, ev: `${x.real} = ${x.en}` });
  }
  if (t === 'a') {
    const { hear, good, bad } = x;
    Object.assign(c, { key, scene: x.scene, line: hear, why: '' });
    if (mode === 'pick' || !mode && (first || ws[0] < 1)) return Object.assign(c, { mode: 'pick', kind: 'pick', hear: audio, ask: `${x.scene}. What do you say?`, q: audio ? '' : hear.de, deq: true, opts: shuffle([good.de, ...bad.map(b => b.de)]), a: good.de, whyBy: Object.fromEntries(bad.map(b => [b.de, b.why])), say: hear.de, sayAfter: good.de, full: good.de, en: good.en, ev: `${hear.de} · ${good.de} = ${good.en}` });
    produce(good.de, [], good.en, '', false); // you know what they asked, now answer it yourself
    return Object.assign(c, { ask: `${x.scene}. Answer them.`, hear: audio, showQ: true, say: hear.de, sayAfter: good.de, ev: `${hear.de} · ${good.de} = ${good.en}` });
  }
  Object.assign(c, { key, why: '', mine: true }); produce(x.de, [], x.en, '', false); return c;
}

/* ---------- Making your own sentences ---------- */
/* What to write about next. words: ids met today. A word from today first, then a situation you have not had, then the one longest ago. */
function nextMake(state, words = [], done = 0) {
  const made = state.made || {}, w = done % 2 ? null : [...words].reverse().map(id => WORD[id]).find(w => w && w.pos !== 'p' && !made['w:' + w.id] && !/\.\.\./.test(w.de));
  if (w) { const ex = getWordExample(w); return { id: 'w:' + w.id, level: w.level, word: w, task: `Use ${withArt(w)} (${w.en}) in a sentence that is true for you.`, de: ex?.de || '', en: ex?.en || '' }; }
  const floor = LEVEL_IDX[state.wordFloor] || 0, top = Math.max(floor, maxUnlockedLevelIdx(state)) + 1, open = MAKES.filter(m => !made[m.id]);
  return open.find(m => LEVEL_IDX[m.level] >= floor && LEVEL_IDX[m.level] <= top) || open[0] || [...MAKES].sort((a, b) => made[a.id] - made[b.id])[0];
}
const OWN_MAX = 200;
const ownId = de => { let h = 5381; for (const ch of cleanText(de)) h = (h * 33 ^ ch.codePointAt(0)) >>> 0; return h.toString(36); };
/* Your corrected sentence comes back tomorrow, like a word you are learning. Too long is no fun to repeat. */
function keepOwn(state, de, en, now = Date.now()) {
  if (!de || !en || sentToks(de).length > 14 || sentToks(de).length < 3) return '';
  const id = ownId(de); state.own ||= {}; state.s ||= {};
  if (state.own[id]?.de) return id;
  state.own[id] = { de, en, at: now }; state.s['o:' + id] ||= [1, now + 20 * 36e5, now, 0, 0, 0];
  const l = Object.entries(state.own).filter(([, x]) => x.de); if (l.length > OWN_MAX) for (const [k] of l.sort((a, b) => a[1].at - b[1].at).slice(0, l.length - OWN_MAX)) dropOwn(state, k);
  return id;
}

/* ---------- The daily run: about two thirds whole sentences ---------- */
/* A sentence of your own you don't want to see again. The mark stays, or another device would bring it back. */
function dropOwn(state, id) { if (state.own?.[id]) state.own[id] = { gone: 1, at: state.own[id].at || 0 }; delete state.s?.['o:' + id]; }

/* How often the sentence stage goes back to one that is waiting instead of opening a new one: the longer the queue, the more often */
const dueShare = n => n > 12 ? .85 : n > 5 ? .6 : n ? .35 : 0;
function dailyPlan(goal, due) {
  const [r, f] = due > goal * 3 ? [.6, .1] : due > goal * 1.3 ? [.45, .2] : [.3, .3], review = Math.min(Math.round(goal * r), due), fresh = Math.round(goal * f); // a long queue is worked off before much new is added
  return { review, fresh, talk: goal - review - fresh, make: goal <= 15 ? 1 : goal <= 30 ? 2 : goal <= 50 ? 3 : 4 }; // what reviews don't need goes to sentences
}
const DAILY_STAGES = ['review', 'new', 'talk', 'make', 'story', 'done'];
