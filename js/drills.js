/* Sentence practice for Camino Español: turns js/sentences.js into cards and decides which one comes next.
   DOM-free, so test/check.js can run it in Node. Loaded after learn.js. */

const SENT = {};
for (const [t, l] of [['b', BENDS], ['e', REALS], ['a', REPLIES]]) for (const x of l) SENT[`${t}:${x.id}`] = { key: `${t}:${x.id}`, t, level: x.level, x };
const sentItem = (state, key) => SENT[key] || (key.startsWith('o:') && state.own?.[key.slice(2)]?.es ? { key, t: 'o', level: 'A1', x: state.own[key.slice(2)] } : null);
const stepsSeen = ws => ws?.[6] || 0;
const isOpenBend = (state, key) => key[0] === 'b' && !!SENT[key] && stepsSeen(state.s?.[key]) < SENT[key].x.steps.length;
const openBend = state => Object.keys(state.s || {}).find(k => isOpenBend(state, k)) || '';
const dueSents = (state, now = Date.now()) => Object.keys(state.s || {}).filter(k => state.s[k][1] <= now && sentItem(state, k) && !isOpenBend(state, k)).sort((a, b) => state.s[a][1] - state.s[b][1]);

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

const TALK_SHARE = { b: 1, a: 2, e: 2 };
function nextTalk(state, skip = () => false, now = Date.now(), room = 99) {
  const open = openBend(state); if (open) return open;
  const had = { b: 0, a: 0, e: 0 }; for (const k of Object.keys(state.s || {})) if (SENT[k]) had[k[0]]++;
  for (const t of Object.keys(TALK_SHARE).filter(t => t !== 'b' || room > 3).sort((a, b) => had[a] / TALK_SHARE[a] - had[b] / TALK_SHARE[b])) { const k = newSent(state, t); if (k && !skip(k)) return k; }
  const met = Object.keys(state.s || {}).filter(k => sentItem(state, k) && !skip(k));
  return met.sort((a, b) => fresh01(state, a, now) - fresh01(state, b, now))[0] || '';
}
const fresh01 = (state, k, now) => { const ws = state.s[k], s = strengthOf(ws); return s > 0 ? recallChance((now - ws[2]) / DAY_MS, s * (state.fit || 1)) : .5; };

function reviewSent(ws, card, grade, how) {
  const out = reviewWord(ws, grade, how);
  if (card.src.id[0] === 'b') out[6] = Math.max(stepsSeen(ws), (card.step ?? 0) + 1);
  return out;
}

function markChange(from, to) {
  const key = w => cleanText(w), a = from.split(' ').map(key), words = to.split(' '), b = words.map(key), L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const kept = new Set(); let i = 0, j = 0;
  while (i < a.length && j < b.length) { if (a[i] === b[j]) { kept.add(j); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  if (kept.size < Math.min(2, words.length - 1)) return to;
  let out = '', on = false;
  words.forEach((w, n) => { const m = !kept.has(n), [, lead, core, end] = w.match(/^([¿¡"']*)(.*?)([.,!?…"']*)$/), last = m && (n === words.length - 1 || kept.has(n + 1)); out += (n ? ' ' : '') + (m && !on ? lead + '*' : lead) + (last ? core + '*' + end : core + end); on = m && !last; });
  return out;
}

function tiles(es, also = [], from = '') {
  const cut = d => sentToks(d), toks = cut(es), low = toks.map(cleanText), sorted = l => [...l].map(cleanText).sort().join(' ');
  const old = from ? cut(from).filter(t => !low.includes(cleanText(t))) : [], spare = old.length ? any(old) : SPARE[toks.find(t => SPARE[t] && !low.includes(SPARE[t]))] || '';
  return { toks: shuffle(spare ? [...toks, spare] : toks), ...(spare ? { spare, need: toks.length } : {}), end: sentEnd(es), a: uniq([toks.join(' '), ...also.filter(d => sorted(cut(d)) === sorted(toks)).map(d => { const left = [...toks]; return cut(d).map(t => left.splice(left.findIndex(x => cleanText(x) === cleanText(t)), 1)[0]).join(' '); })]) };
}
const nothingNew = (from, es) => { const had = cleanText(from).split(' '); return cleanText(es).split(' ').every(w => had.includes(w)); };
const others = (l, x, f) => shuffle(l.filter(y => y !== x)).map(f);
const nearLevel = (l, x) => { const n = LEVEL_IDX[x.level], near = l.filter(y => Math.abs(LEVEL_IDX[y.level] - n) <= 1); return near.length > 4 ? near : l; };

function sentCard(state, key, { type = false, typeMore = false, audio = false, speak = false, step = -1, mode = '' } = {}) {
  const it = sentItem(state, key); if (!it) return null;
  const { t, x } = it, ws = state.s?.[key], first = !ws, s = strengthOf(ws), c = { src: { t: 's', id: key }, level: it.level, sent: true, talk: true, note: true, g: '', sub: '' };
  const produce = (es, also, en, from, easy) => {
    const n = sentToks(es).length, ways = [...(n <= 11 ? easy ? ['build', 'build'] : ['build'] : []), ...(type ? easy ? ['type'] : ['type', 'type', ...(typeMore ? ['type'] : [])] : []), ...(speak && !easy && es.length < 60 && !(from && nothingNew(from, es)) ? ['speak'] : [])];
    const m = mode && mode !== 'hear' && mode !== 'dict' ? mode : any(ways.length ? ways : ['build']);
    Object.assign(c, { mode: m, dir: 'en-es', q: en, a: uniq([es, ...also]), say: es, full: from ? markChange(from, es) : es, en, ev: `${es} = ${en}`, esq: false });
    if (m === 'build') Object.assign(c, { kind: 'build', ask: from ? 'Change the sentence' : 'Build the sentence', lower: true }, tiles(es, also, from));
    else Object.assign(c, { kind: m, ask: from ? 'Change the sentence' : m === 'type' ? 'Type it in Spanish' : 'Say it in Spanish' });
  };
  const listen = (es, en, wrong, m) => m === 'dict'
    ? Object.assign(c, { mode: 'dict', kind: 'type', hear: true, ask: 'Listen and type the sentence', q: '', a: [es], say: es, full: es, en, ev: `${es} = ${en}` })
    : Object.assign(c, { mode: 'hear', kind: 'pick', hear: true, ask: 'Listen. What does it mean?', dir: 'es-en', q: '', opts: few(en, wrong), a: en, say: es, full: es, en, ev: `${es} = ${en}` });

  if (t === 'b') {
    const n = x.steps.length, seen = stepsSeen(ws), open = seen < n, i = step >= 0 ? step : open ? seen : rnd(n), st = x.steps[i];
    Object.assign(c, { key: `${key}:${i}`, step: i, why: st.why, title: x.title });
    const wrong = [...shuffle(x.steps.filter(y => y !== st)).slice(0, 2), ...shuffle(any(nearLevel(BENDS, x)).steps)].map(y => y.en);
    if (open && !i) return Object.assign(c, { mode: 'meet', kind: 'pick', ask: 'What does it mean?', dir: 'es-en', q: st.es, esq: true, opts: few(st.en, wrong), a: st.en, say: st.es, full: st.es, en: st.en, ev: `${st.es} = ${st.en}` });
    if (open || step >= 0) { const from = x.steps[Math.max(0, i - 1)]; if (i) c.from = from; produce(st.es, st.also, st.en, i ? from.es : '', open && i < 3); return c; }
    const m = mode || any(audio ? ['', '', '', '', 'hear', ...(type ? ['dict', 'dict'] : [])] : ['']);
    if (m === 'hear' || m === 'dict') return listen(st.es, st.en, wrong, m);
    const from = s < 12 ? any(x.steps.filter(y => y !== st)) : null;
    if (from) c.from = from;
    produce(st.es, st.also, st.en, from?.es || '', false);
    return c;
  }
  if (t === 'e') {
    Object.assign(c, { key, why: x.why, talk: false });
    const m = mode || (first || ws[0] < 1 ? 'meet' : any(['make', 'make', ...(audio ? ['hear'] : [])]));
    if (m === 'hear') return listen(x.real, x.en, others(nearLevel(REALS, x), x, y => y.en), 'hear');
    if (m === 'meet' || !type || x.real.length > 48) return Object.assign(c, { mode: 'meet', kind: 'pick', ask: 'How would a Latin American friend say it?', q: x.book, esq: true, sub: esc(x.en), opts: few(x.real, others(nearLevel(REALS, x), x, y => y.real)), a: x.real, say: x.real, full: x.real, en: x.en, ev: `${x.real} = ${x.en}` });
    return Object.assign(c, { mode: 'make', kind: 'type', ask: 'Say it the everyday way', q: x.book, esq: true, sub: esc(x.en), a: [x.real], say: x.real, full: x.real, en: x.en, ev: `${x.real} = ${x.en}` });
  }
  if (t === 'a') {
    const { hear, good, bad } = x;
    Object.assign(c, { key, scene: x.scene, line: hear, why: '' });
    if (mode === 'pick' || !mode && (first || ws[0] < 1)) return Object.assign(c, { mode: 'pick', kind: 'pick', hear: audio, ask: `${x.scene}. What do you say?`, q: audio ? '' : hear.es, esq: true, opts: shuffle([good.es, ...bad.map(b => b.es)]), a: good.es, whyBy: Object.fromEntries(bad.map(b => [b.es, b.why])), say: hear.es, sayAfter: good.es, full: good.es, en: good.en, ev: `${hear.es} · ${good.es} = ${good.en}` });
    produce(good.es, [], good.en, '', false);
    return Object.assign(c, { ask: `${x.scene}. Answer them.`, hear: audio, showQ: true, say: hear.es, sayAfter: good.es, ev: `${hear.es} · ${good.es} = ${good.en}` });
  }
  Object.assign(c, { key, why: '', mine: true }); produce(x.es, [], x.en, '', false); return c;
}

function nextMake(state, words = [], done = 0) {
  const made = state.made || {}, w = done % 2 ? null : [...words].reverse().map(id => WORD[id]).find(w => w && w.pos !== 'p' && !made['w:' + w.id] && !/\.\.\./.test(w.es));
  if (w) { const ex = getWordExample(w); return { id: 'w:' + w.id, level: w.level, word: w, task: `Use ${withArt(w)} (${w.en}) in a sentence that is true for you.`, es: ex?.es || '', en: ex?.en || '' }; }
  const floor = LEVEL_IDX[state.wordFloor] || 0, top = Math.max(floor, maxUnlockedLevelIdx(state)) + 1, open = MAKES.filter(m => !made[m.id]);
  return open.find(m => LEVEL_IDX[m.level] >= floor && LEVEL_IDX[m.level] <= top) || open[0] || [...MAKES].sort((a, b) => made[a.id] - made[b.id])[0];
}
const OWN_MAX = 200;
const ownId = es => { let h = 5381; for (const ch of cleanText(es)) h = (h * 33 ^ ch.codePointAt(0)) >>> 0; return h.toString(36); };
function keepOwn(state, es, en, now = Date.now()) {
  if (!es || !en || sentToks(es).length > 14 || sentToks(es).length < 3) return '';
  const id = ownId(es); state.own ||= {}; state.s ||= {};
  if (state.own[id]?.es) return id;
  state.own[id] = { es, en, at: now }; state.s['o:' + id] ||= [1, now + 20 * 36e5, now, 0, 0, 0];
  const l = Object.entries(state.own).filter(([, x]) => x.es); if (l.length > OWN_MAX) for (const [k] of l.sort((a, b) => a[1].at - b[1].at).slice(0, l.length - OWN_MAX)) dropOwn(state, k);
  return id;
}
function dropOwn(state, id) { if (state.own?.[id]) state.own[id] = { gone: 1, at: state.own[id].at || 0 }; delete state.s?.['o:' + id]; }

const dueShare = n => n > 12 ? .85 : n > 5 ? .6 : n ? .35 : 0;
function dailyPlan(goal, due) {
  const [r, f] = due > goal * 3 ? [.6, .1] : due > goal * 1.3 ? [.45, .2] : [.3, .3], review = Math.min(Math.round(goal * r), due), fresh = Math.round(goal * f);
  return { review, fresh, talk: goal - review - fresh, make: goal <= 15 ? 1 : goal <= 30 ? 2 : goal <= 50 ? 3 : 4 };
}
const DAILY_STAGES = ['review', 'new', 'talk', 'make', 'story', 'done'];
