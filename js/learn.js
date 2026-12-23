/* How Camino Español decides what comes next: FSRS-5 memory, pace, rival patterns, ink, and unlocks.
   DOM-free, so test/check.js can run it in Node. Loaded after engine.js. */

const DAY_MS = 864e5;
const KEEP = .87;
const FSRS = [.40255, 1.18385, 3.173, 15.69105, 7.1949, .5345, 1.4604, .0046, 1.54575, .1192, 1.01925, 1.9395, .11, .29605, 2.2698, .2315, 2.9898];
const hold = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const recallChance = (days, strength) => (1 + 19 / 81 * Math.max(0, days) / Math.max(.05, strength)) ** -.5;
const gapDays = (strength, fit = 1) => strength * fit * 81 / 19 * (KEEP ** -2 - 1);
const BOX_DAYS = [0, 0, 1.5, 5, 13, 32, 80, 185];
const boxOf = s => s <= 0 ? 1 : 2 + [3.2, 9, 22, 55, 130].filter(x => s >= x).length;
const strengthOf = ws => !ws ? 0 : ws[4] ?? BOX_DAYS[ws[0]] ?? 0;
const firstDiff = g => hold(FSRS[4] - Math.exp(FSRS[5] * (g - 1)) + 1, 1, 10);

function fade(strength, diff, grade, days) {
  const w = FSRS, r = recallChance(days, strength);
  const d = hold(w[7] * firstDiff(4) + (1 - w[7]) * (diff - w[6] * (grade - 3) * (10 - diff) / 9), 1, 10);
  if (days < .5) return [grade === 1 ? strength * .5 : Math.max(strength, Math.min(1.2, strength * 1.4)), d];
  if (grade === 1) return [Math.max(.4, Math.min(strength, w[11] * diff ** -w[12] * ((strength + 1) ** w[13] - 1) * Math.exp(w[14] * (1 - r)))), d];
  return [strength * (1 + Math.exp(w[8]) * (11 - diff) * strength ** -w[9] * (Math.exp(w[10] * (1 - r)) - 1) * (grade === 2 ? w[15] : grade === 4 ? w[16] : 1)), d];
}

function reviewWord(ws, grade, { recall = true, now = Date.now(), fit = 1, roll = .5 } = {}) {
  const box = ws?.[0] ?? 0, miss = (ws?.[3] || 0) + (grade === 1 ? 1 : 0), old = strengthOf(ws);
  const out = (b, days, s, d) => [b, Math.round(now + days * DAY_MS), now, miss, Math.round(s * 100) / 100, Math.round(d * 10) / 10];
  if (!(old > 0)) {
    if (grade === 1) return out(0, 0, 0, 0);
    if (!recall && box < 1) return out(1, 10 / 1440, 0, 0);
    const g = recall ? Math.min(grade, ws ? 3 : 4) : 2, s = FSRS[g - 1] * .7;
    return out(boxOf(s), Math.max(.8, gapDays(s, fit)) * (.95 + .1 * roll), s, firstDiff(g));
  }
  const days = (now - ws[2]) / DAY_MS;
  let [s, d] = fade(old, ws[5] || 5, grade, days);
  if (grade === 1) return out(Math.max(1, Math.min(box - 1, boxOf(s))), 10 / 1440, s, d);
  if (!recall) s = old + (s - old) * .55;
  const next = out(boxOf(s), Math.max(.8, gapDays(s, fit)) * (.95 + .1 * roll), s, d);
  if (days < .5) next[1] = Math.max(next[1], ws[1]);
  return next;
}

function fitAfter(fit, ws, ok, now = Date.now()) {
  const s = strengthOf(ws), days = ws ? (now - ws[2]) / DAY_MS : 0;
  if (!(s > 0) || days < .8) return fit;
  return Math.round(hold(fit * Math.exp(.12 * ((ok ? 1 : 0) - recallChance(days, s * fit))), .4, 3) * 1000) / 1000;
}

const knownInAMonth = (state, now = Date.now()) => Math.round(Object.values(state.w || {}).reduce((n, ws) => { const s = strengthOf(ws); return s > 0 ? n + recallChance((now - ws[2]) / DAY_MS + 30, s * (state.fit || 1)) : n; }, 0));

function expectedMs(card, touch = false) {
  const q = (card.q || '').length, a = String(Array.isArray(card.a) ? card.a[0] : card.a || '').length;
  const ms = card.kind === 'type' ? 2600 + a * (touch ? 430 : 300) : card.kind === 'build' ? 2600 + (card.need ?? card.toks.length) * 1000
    : card.kind === 'speak' ? 5500 : card.kind === 'fix' ? 5500 : 2300 + Math.min(q, 90) * 38;
  return ms + (card.hear ? 2200 : 0);
}
function gradeOf(card, ok, { ms = 0, helped = false, touch = false } = {}) {
  const recall = isRecall(card), pace = ms > 0 ? ms / expectedMs(card, touch) : 1.2;
  return { recall, quick: ok && !helped && pace < 1, grade: !ok ? 1 : helped || pace > 2.6 ? 2 : recall && pace < 1 ? 4 : 3 };
}
const isRecall = card => ['type', 'build', 'speak'].includes(card.kind);

function newWordPace(state, due = 0) {
  const r = String(state.rw || ''), hitsN = [...r].filter(x => x === '1').length, rate = (hitsN + 8.7) / (r.length + 10);
  const pace = rate >= .93 ? 20 : rate >= .89 ? 16 : rate >= .84 ? 12 : rate >= .77 ? 8 : 5;
  return Math.max(3, Math.round(pace * (due > 80 ? .25 : due > 40 ? .5 : 1)));
}

const PATTERN_GAPS = [20, 72, 168, 384, 720, 1440, 2160].map(h => h * 36e5);
const hits = h => [...String(h)].filter(x => x === '1').length;
const cracks = (s, id) => (isShift(PAT[id]) && s.n === 3 && s.ok === 3) || (s.n === 5 && s.ok === 5) || (s.n >= 8 && hits(s.h.slice(-8)) >= 7) || (s.q || 0) >= 5;
function stepPattern(s, id, { ok, quick = false, recall = false, now = Date.now(), fit = 1 }) {
  s.n++; s.ok += ok ? 1 : 0; s.h = (s.h + (ok ? 1 : 0)).slice(-10); s.t = now;
  s.q = !ok ? 0 : quick ? Math.min(9, (s.q || 0) + (recall ? 2 : 1)) : s.q || 0;
  const later = b => now + PATTERN_GAPS[b] * hold(fit, .7, 2);
  if (!s.c) {
    if (!cracks(s, id)) return false;
    s.c = now; s.box = isShift(PAT[id]) ? 4 : 1; s.due = later(s.box);
    return true;
  }
  s.box = ok ? Math.min(6, (s.box || 0) + (quick && recall ? 2 : 1)) : Math.max(0, (s.box || 1) - 2);
  s.due = ok ? later(s.box) : now + 6e5;
  return false;
}

/* Spanish rival patterns: easily confused concepts paired together to build sharp discrimination. */
const RIVALS = [
  ['sn7', 'sn8', 'sn10'], ['cg1', 'cg2', 'cg3', 'cg4', 'cg5', 'cg6', 'cg8', 'cg9'],
  ['gn1', 'gn2', 'gn3', 'gn4', 'gn5', 'gn6', 'gn7'], ['ar1', 'ar2', 'ar3', 'ar4'],
  ['ad3', 'ad4', 'ad5'], ['ad6', 'ad7', 'ad8'], ['ad9', 'ad10'],
  ['pr1', 'pr2', 'pr3'], ['pr4', 'pr5', 'pr6', 'pr15'], ['pr10', 'pr11', 'pr12', 'pr13', 'pr14'],
  ['po1', 'po2', 'po3', 'po4'], ['po5', 'po6', 'po7', 'po8'],
  ['pa1', 'pa2', 'pa3', 'pa4', 'pa5', 'pa6', 'pa7'], ['pa8', 'pa9', 'pa10', 'pa11', 'pa12', 'pa13'],
  ['fu1', 'fu2', 'fu3', 'fu4', 'fu5', 'fu6', 'fu7', 'fu8'],
  ['im1', 'im2', 'im3', 'im4', 'im5', 'im6'],
  ['sb1', 'sb2', 'sb3', 'sb4', 'sb5'], ['sb6', 'sb7', 'sb8', 'sb9', 'sb10', 'sb11', 'sb12', 'sb13'],
  ['pp1', 'pp2', 'pp3', 'pp6', 'pp7', 'pp10'], ['nm1', 'nm2', 'nm4', 'nm5'],
  ['la1', 'la2', 'la3', 'la4', 'la5', 'la6', 'la7', 'la8'], ['av1', 'av2', 'av3', 'av4', 'av10', 'av11'],
];
const rivalsOf = id => uniq(RIVALS.filter(g => g.includes(id)).flat()).filter(x => x !== id && PAT[x]);
const metRivals = (state, id) => rivalsOf(id).filter(x => state.p?.[x]?.n > 0);
function clues(p, card, state) {
  const from = (q, n) => { const seen = new Set(); for (let i = 0; i < 24 && seen.size < n; i++) { const c = patternCard(q); if (c.ev !== card.ev && bare(c.ev) !== bare(card.full) && !bare(c.ev).includes(bare(String(Array.isArray(card.a) ? card.a[0] : card.a)) + ' =')) seen.add(c.ev); } return [...seen]; };
  const rival = metRivals(state, p.id)[0];
  return shuffle([...from(p, rival ? 3 : 4), ...(rival ? from(PAT[rival], 1) : [])]);
}

function weakTag(state) {
  const l = Object.entries(state.conf || {}).map(([tag, v]) => { const r = String(v.r || ''), n = r.length; return { tag, n: v.n || 0, rate: n >= 8 ? (n - hits(r) + .5) / (n + 2) : ((v.miss || 0) + .5) / ((v.n || 0) + 2) }; }).filter(x => x.n >= 8).sort((a, b) => b.rate - a.rate);
  return l[0] && l[0].rate > .12 ? { ...l[0], share: hold((l[0].rate - .08) * .9, .05, .25) } : null;
}

const inkFor = (card, { ws = null, cracked = false, now = Date.now() } = {}) => (isRecall(card) ? 2 : 1) + (ws && strengthOf(ws) > 0 && now - ws[2] >= 3 * DAY_MS ? 1 : 0) + (cracked ? 4 : 0);

const crackedCount = state => PATTERNS.filter(p => state.p?.[p.id]?.c).length;
const isOpen = (print, n) => n >= (print.need || 0);
function nextSeed(state) {
  const n = crackedCount(state), at = s => (s - 1) % TOTAL_EDITIONS, base = s => at(s) % PRINTS.length, done = [...(state.posters || []), state.seed];
  let best = state.seed + 1, low = Infinity;
  for (let s = state.seed + 1; s <= state.seed + TOTAL_EDITIONS; s++) {
    if (!isOpen(PRINTS[base(s)], n)) continue;
    const cost = done.filter(x => at(x) === at(s)).length * 1e4 + (done.some(x => base(x) === base(s)) ? 1e3 : 0) + Math.floor(at(s) / PRINTS.length) * 100 + (s - state.seed) / 100;
    if (cost < low) { low = cost; best = s; }
  }
  return best;
}

function nextKind({ stage = 'mix', dueWords = 0, duePatterns = 0, newLeft = 0, frontier = false, roll = Math.random }) {
  const due = dueWords + duePatterns, pickDue = () => roll() < dueWords / due ? 'due-word' : 'due-pattern';
  if (due && stage !== 'new' && (stage === 'review' || roll() < (due > 25 ? .7 : .5))) return pickDue();
  if (newLeft > 0) return !frontier || roll() < .5 ? 'new-word' : 'pattern';
  if (due) return pickDue();
  const r = roll();
  return frontier && r < .6 ? 'pattern' : r < .82 ? 'ahead' : 'new-word';
}

function fadingWord(state, now = Date.now(), skip = () => false) {
  let best = null, low = 2;
  for (const [id, ws] of Object.entries(state.w || {})) { const s = strengthOf(ws), r = s > 0 ? recallChance((now - ws[2]) / DAY_MS, s * (state.fit || 1)) : .5; if (r < low && WORD[id] && !skip(id)) { low = r; best = WORD[id]; } }
  return best;
}

function recordSingleProbe(state, { ok, pred = .85 } = {}, now = Date.now()) {
  state.transfer ||= { r: '', pred: 0, gap: 0, at: 0 };
  const tr = state.transfer;
  const prevR = String(tr.r || ''), prevN = prevR.length;
  const r = (prevR + (ok ? '1' : '0')).slice(-36);
  const p = hold(Number.isFinite(+pred) ? +pred : .85, .1, .99);
  const wPred = prevN > 0 ? (tr.pred * Math.min(prevN, 35) + p) / Math.min(prevN + 1, 36) : p;
  const actual = hits(r) / Math.max(1, r.length);
  tr.r = r;
  tr.pred = Math.round(wPred * 1000) / 1000;
  tr.gap = Math.round((actual - wPred) * 1000) / 1000;
  tr.at = now;
  if (r.length >= 6 && Math.abs(tr.gap) > 0.08) {
    const nudge = Math.exp(0.06 * hold(tr.gap, -0.35, 0.35));
    state.fit = Math.round(hold((state.fit || 1) * nudge, 0.4, 3) * 1000) / 1000;
  }
  return tr;
}

function recordTransfer(state, results = [], now = Date.now()) {
  if (!Array.isArray(results) || !results.length) return state.transfer || { r: '', pred: 0, gap: 0, at: now };
  state.transfer ||= { r: '', pred: 0, gap: 0, at: 0 };
  const tr = state.transfer;
  const prevR = String(tr.r || '');
  const addBits = results.map(x => x.ok ? '1' : '0').join('');
  const r = (prevR + addBits).slice(-36);
  const batchPred = results.reduce((s, x) => s + hold(Number.isFinite(+x.pred) ? +x.pred : .85, .1, .99), 0) / results.length;
  const actual = hits(r) / Math.max(1, r.length);
  const pred = prevR.length ? (tr.pred * Math.min(prevR.length, 24) + batchPred * results.length) / (Math.min(prevR.length, 24) + results.length) : batchPred;
  const gap = actual - pred;
  tr.r = r;
  tr.pred = Math.round(pred * 1000) / 1000;
  tr.gap = Math.round(gap * 1000) / 1000;
  tr.at = now;
  if (results.length >= 6 && Math.abs(gap) > 0.08) {
    const nudge = Math.exp(0.2 * hold(gap, -0.45, 0.45));
    state.fit = Math.round(hold((state.fit || 1) * nudge, 0.4, 3) * 1000) / 1000;
  }
  return tr;
}

function bossReady(state, lv) {
  if (!lv || lv === 'A0') return false;
  const prev = (state?.checkups || []).filter(c => c.kind === 'boss' && c.level === lv && c.passed);
  if (prev.length) return false;
  const pAt = PATTERNS.filter(p => p.level === lv);
  const wAt = WORDS.filter(w => w.level === lv);
  const pCracked = pAt.filter(p => state?.p?.[p.id]?.c).length;
  const wKnown = wAt.filter(w => (state?.w?.[w.id]?.[0] ?? 0) >= 3).length;
  return (pAt.length && pCracked / pAt.length >= 0.7) && (wAt.length && wKnown / wAt.length >= 0.35);
}

function checkupNudge(state, now = Date.now()) {
  const cks = state?.checkups || [];
  for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) {
    if (bossReady(state, lv)) return { kind: 'boss', level: lv, text: `Ready for your ${lv} Boss Exam — prove it on unseen Spanish.` };
  }
  const ans = state?.ans || 0;
  if (ans >= 120) {
    const lastCold = [...cks].reverse().find(c => c.kind === 'cold');
    if (!lastCold || now - lastCold.at > 14 * DAY_MS) {
      const elig = typeof coldEligibility === 'function' ? coldEligibility(state) : { ready: false };
      if (elig.ready) return { kind: 'cold', text: 'Cold Transfer Check due — 12 unseen recall items, zero hints.' };
    }
    const lastCt = [...cks].reverse().find(c => c.kind === 'ctest');
    if (!lastCt || now - lastCt.at > 21 * DAY_MS) return { kind: 'ctest', text: 'Run an unseen C-Test to measure true reading & grammar depth.' };
  }
  return null;
}

function checkupStats(state) {
  const cks = state?.checkups || [];
  const lastCt = [...cks].reverse().find(c => c.kind === 'ctest');
  const lastEit = [...cks].reverse().find(c => c.kind === 'eit');
  const lastCold = [...cks].reverse().find(c => c.kind === 'cold');
  const passedBoss = uniq(cks.filter(c => c.kind === 'boss' && c.passed).map(c => c.level));
  return {
    lastCt, lastEit, lastCold, passedBoss,
    trGap: state?.transfer?.gap || 0,
    trN: String(state?.transfer?.r || '').length,
    stage: state?.stage || 1,
    totalRuns: cks.length,
  };
}
