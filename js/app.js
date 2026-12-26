// Camino Español — UI controller, cloud sync, Read Studio, Verb/Pronoun Labs, Regional Atlas, Checkups & all 10 views.
{
const $ = id => document.getElementById(id);
const NOW = () => Date.now();
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/* ================= State (v5: A0–C2 Latin American Spanish) ================= */
const KEY = 'camino-espanol';
const DEV_STORE = 'camino-espanol-dev-id';
const KNOWN_TAGS = new Set([...PATTERNS.map(p => p.tag).filter(Boolean), 'vocab', 'gender', 'plural', 'serestar', 'prep', 'subj', 'latam']);
let devId = '';
try {
  devId = localStorage.getItem(DEV_STORE) || '';
  if (!/^d_[a-f0-9]{8}$/.test(devId)) {
    const b = new Uint8Array(4);
    if (globalThis.crypto?.getRandomValues) crypto.getRandomValues(b);
    else for (let i = 0; i < 4; i++) b[i] = Math.floor(Math.random() * 256);
    devId = 'd_' + [...b].map(x => x.toString(16).padStart(2, '0')).join('');
    localStorage.setItem(DEV_STORE, devId);
  }
} catch { devId = 'd_local000'; }

const REGIONS = [['auto', 'Auto (LatAm)'], ['es-MX', 'Mexico (es-MX)'], ['es-CO', 'Colombia (es-CO)'], ['es-AR', 'Argentina (es-AR)'], ['es-CL', 'Chile (es-CL)'], ['es-PE', 'Peru (es-PE)'], ['es-PR', 'Puerto Rico (es-PR)'], ['es-US', 'US Spanish (es-US)'], ['es-ES', 'Spain (es-ES)']];
const fresh = () => ({
  v: 5, at: 0, xp: 0, ans: 0, ok: 0, combo: 0, best: 0, from: 0,
  days: {}, newDays: {}, dev: {}, daily: null,
  p: {}, w: {}, conf: {}, stories: {}, lessons: {},
  s: {}, own: {}, made: {}, books: {},
  saved: { p: [], w: [] },
  misses: {}, pairs: {},
  grace: { used: [], shields: 0 },
  wordFloor: 'A0',
  stage: 1, stageAt: 0,
  transfer: { r: '', pred: 0, gap: 0, at: 0 },
  checkups: [],
  strands: {},
  fluency: { bestWpm: 0, runs: 0, lastAt: 0 },
  seed: 1, fill: 0, ink: 0, posters: [], pb: {},
  fit: 1, rw: '',
  set: { sound: true, voice: true, voiceName: '', region: 'auto', showVos: true, showVosotros: false, slow: false, type: true, typeMode: 'normal', speak: true, newWords: 0, auto: false, theme: 'auto', goal: 30, vol: 75, onboarded: false, pinPrint: 0, dailyBook: false },
  focus: '', mode: 'daily',
});
const NEW_WORDS = [0, 4, 6, 8, 12, 16, 20];
const num = (v, d = 0) => Number.isFinite(+v) ? Math.max(0, +v) : d;
const validFocus = f => typeof f === 'string' && (
  (f.startsWith('p:') && PAT[f.slice(2)]) ||
  (f.startsWith('t:') && THEMES.some(x => x.name === f.slice(2))) ||
  (f.startsWith('w:') && WORLDS.some(x => x[0] === f.slice(2))) ||
  (f.startsWith('tag:') && KNOWN_TAGS.has(f.slice(4))) ||
  (f.startsWith('cg:') && CASUAL_GROUPS.some(g => g[0] === f.slice(3))) ||
  ['casual', 'due-words', 'gender-words', 'leech-words', 'saved', 'traps', 'blitz-miss'].includes(f)
);

function clean(o) {
  const s = fresh(); if (!o || typeof o !== 'object') return s;
  for (const k of ['at', 'xp', 'ans', 'ok', 'combo', 'best', 'from', 'seed', 'fill']) s[k] = Math.floor(num(o[k], s[k]));
  s.from %= ROUTE.length; s.fill %= 20; s.seed = Math.max(1, s.seed || 1); s.ink = num(o.ink) >= 1 ? 1 : 0;
  s.fit = o.fit > 0 ? hold(+o.fit, .4, 3) : 1; s.rw = String(o.rw || '').replace(/[^01]/g, '').slice(-40);
  for (const [k, v] of Object.entries(o.days || {})) if (/^\d{4}-\d\d-\d\d$/.test(k)) s.days[k] = num(v);
  for (const [k, v] of Object.entries(o.newDays || {})) if (/^\d{4}-\d\d-\d\d$/.test(k)) s.newDays[k] = num(v);
  for (const [did, dv] of Object.entries(o.dev || {})) {
    if (!dv || typeof dv !== 'object') continue;
    const out = { ans: Math.floor(num(dv.ans)), ok: Math.floor(num(dv.ok)), xp: Math.floor(num(dv.xp)), printOk: Math.floor(num(dv.printOk)), days: {}, newDays: {}, strands: {}, p: {}, conf: {} };
    for (const [dk, n] of Object.entries(dv.days || {})) if (/^\d{4}-\d\d-\d\d$/.test(dk)) out.days[dk] = Math.floor(num(n));
    for (const [dk, n] of Object.entries(dv.newDays || {})) if (/^\d{4}-\d\d-\d\d$/.test(dk)) out.newDays[dk] = Math.floor(num(n));
    for (const [wk, st] of Object.entries(dv.strands || {})) if (/^\d{4}-W\d\d$/.test(wk) && st) out.strands[wk] = { l: num(st.l), i: num(st.i), o: num(st.o), f: num(st.f) };
    for (const [pid, pv] of Object.entries(dv.p || {})) if (PAT[pid] && pv) out.p[pid] = { n: Math.floor(num(pv.n)), ok: Math.floor(num(pv.ok)) };
    for (const [tk, cv] of Object.entries(dv.conf || {})) if (cv) out.conf[tk] = { n: Math.floor(num(cv.n)), miss: Math.floor(num(cv.miss)) };
    s.dev[String(did).slice(0, 24)] = out;
  }
  if (o.daily && /^\d{4}-\d\d-\d\d$/.test(o.daily.day || '')) {
    s.daily = {
      day: o.daily.day,
      stage: DAILY_STAGES.includes(o.daily.stage) ? o.daily.stage : 'review',
      reviewDone: Math.floor(num(o.daily.reviewDone)), reviewTarget: Math.floor(num(o.daily.reviewTarget)),
      newDone: Math.floor(num(o.daily.newDone)), newTarget: Math.floor(num(o.daily.newTarget)),
      ...Object.fromEntries(['talkDone', 'talkTarget', 'makeDone', 'makeTarget', 'coldDone'].map(k => [k, Math.floor(num(o.daily[k]))])),
      storyId: typeof o.daily.storyId === 'string' && STORIES.some(x => x.id === o.daily.storyId) ? o.daily.storyId : '',
      storyDone: !!o.daily.storyDone, book: BOOK[o.daily.book] ? o.daily.book : '',
      storyScore: Math.floor(num(o.daily.storyScore)), n: Math.floor(num(o.daily.n)), ok: Math.floor(num(o.daily.ok)),
      xp: Math.floor(num(o.daily.xp)), base: Math.floor(num(o.daily.base)),
      newWordIds: Array.isArray(o.daily.newWordIds) ? uniq(o.daily.newWordIds.filter(id => WORD[id])).slice(0, 60) : [],
      crackedIds: Array.isArray(o.daily.crackedIds) ? uniq(o.daily.crackedIds.filter(id => PAT[id])).slice(0, 40) : [],
    };
  }
  for (const [k, v] of Object.entries(o.own || {})) if (/^[a-z0-9]{1,10}$/.test(k) && v) {
    if (v.gone) s.own[k] = { gone: 1, at: num(v.at) };
    else if (typeof v.es === 'string' && typeof v.en === 'string' && v.es && v.en) s.own[k] = { es: v.es.slice(0, 300), en: v.en.slice(0, 300), at: num(v.at) };
  }
  for (const [k, v] of Object.entries(o.s || {})) if (Array.isArray(v) && sentItem(s, k)) {
    s.s[k] = [Math.min(7, Math.floor(num(v[0]))), num(v[1]), num(v[2]), Math.floor(num(v[3])), num(v[4]), Math.min(10, num(v[5]))];
    if (k[0] === 'b') s.s[k][6] = Math.min(SENT[k].x.steps.length, Math.floor(num(v[6])));
  }
  for (const [k, v] of Object.entries(o.made || {})) if (MAKES.some(m => m.id === k) || (k.startsWith('w:') && WORD[k.slice(2)])) s.made[k] = num(v);
  for (const [k, v] of Object.entries(o.books || {})) if (/^[a-z0-9-]{1,40}$/.test(k) && Array.isArray(v)) s.books[k] = [0, 1, 2].map(i => Math.floor(num(v[i])));
  for (const [k, v] of Object.entries(o.p || {})) if (PAT[k] && v) s.p[k] = { n: num(v.n), ok: num(v.ok), h: String(v.h || '').replace(/[^01]/g, '').slice(-10), c: num(v.c), t: num(v.t), box: Math.min(6, num(v.box)), due: num(v.due), q: Math.min(9, num(v.q)) };
  for (const [k, v] of Object.entries(o.w || {})) if (WORD[k] && Array.isArray(v)) s.w[k] = [Math.min(7, Math.floor(num(v[0]))), num(v[1]), num(v[2]), Math.floor(num(v[3])), ...(v.length > 4 ? [num(v[4]), Math.min(10, num(v[5]))] : [])];
  for (const [k, v] of Object.entries(o.conf || {})) if (v && typeof v === 'object') s.conf[k] = { n: num(v.n), miss: num(v.miss), r: String(v.r || '').replace(/[^01]/g, '').slice(-16) };
  for (const [k, v] of Object.entries(o.stories || {})) if (v && typeof v === 'object') s.stories[k] = { done: !!v.done, score: num(v.score) };
  for (const [k, v] of Object.entries(o.lessons || {})) if (/^u\d+l\d+$/.test(k) && v && typeof v === 'object') s.lessons[k] = { done: !!v.done, at: num(v.at), ok: Math.floor(num(v.ok)) };
  if (o.saved && typeof o.saved === 'object') { s.saved.p = Array.isArray(o.saved.p) ? uniq(o.saved.p.filter(id => PAT[id])).slice(0, 200) : []; s.saved.w = Array.isArray(o.saved.w) ? uniq(o.saved.w.filter(id => WORD[id])).slice(0, 400) : []; }
  for (const [k, v] of Object.entries(o.misses || {})) if (v && num(v.m) > 0) s.misses[k] = { m: Math.min(999, Math.floor(num(v.m))), ok: Math.min(5, Math.floor(num(v.ok))), at: num(v.at), tag: typeof v.tag === 'string' ? v.tag : 'vocab', label: String(v.label || '').slice(0, 48) };
  for (const [k, v] of Object.entries(o.pairs || {})) if (typeof k === 'string' && k.includes(' ↔ ') && num(v) > 0) s.pairs[k.slice(0, 40)] = Math.min(999, Math.floor(num(v)));
  if (Array.isArray(o.posters)) s.posters = o.posters.map(x => Math.max(1, Math.floor(num(x)))).slice(-400);
  if (o.grace && typeof o.grace === 'object') { s.grace.used = Array.isArray(o.grace.used) ? uniq(o.grace.used.filter(k => /^\d{4}-\d\d-\d\d$/.test(k))).slice(-90) : []; s.grace.shields = Math.min(3, Math.floor(num(o.grace.shields))); }
  s.wordFloor = LEVEL_ORDER.includes(o.wordFloor) ? o.wordFloor : 'A0';
  s.stage = hold(Math.floor(num(o.stage, 1)) || 1, 1, 7);
  s.stageAt = num(o.stageAt);
  if (o.transfer && typeof o.transfer === 'object') s.transfer = { r: String(o.transfer.r || '').replace(/[^01]/g, '').slice(-36), pred: hold(+o.transfer.pred || 0, 0, 1), gap: hold(+o.transfer.gap || 0, -1, 1), at: num(o.transfer.at) };
  if (Array.isArray(o.checkups)) s.checkups = o.checkups.filter(c => c && num(c.at) > 0).map(c => ({ ...c, at: num(c.at) })).slice(-40);
  for (const [wk, st] of Object.entries(o.strands || {})) if (/^\d{4}-W\d\d$/.test(wk) && st) s.strands[wk] = { l: num(st.l), i: num(st.i), o: num(st.o), f: num(st.f) };
  if (o.fluency) s.fluency = { bestWpm: num(o.fluency.bestWpm), runs: Math.floor(num(o.fluency.runs)), lastAt: num(o.fluency.lastAt) };
  for (const d of DECKS) { const b = o.pb?.[d.id]; if (b) s.pb[d.id] = { s: num(b.s), t: Array.isArray(b.t) ? b.t.map(x => num(x)).slice(0, 200) : [] }; }
  for (const k of ['sound', 'voice', 'slow', 'type', 'speak', 'onboarded', 'showVos', 'showVosotros', 'dailyBook', 'auto']) if (typeof o.set?.[k] === 'boolean') s.set[k] = o.set[k];
  s.set.typeMode = ['off', 'normal', 'more'].includes(o.set?.typeMode) ? o.set.typeMode : (o.set?.type === false ? 'off' : 'normal');
  s.set.type = s.set.typeMode !== 'off';
  s.set.region = REGIONS.some(r => r[0] === o.set?.region) ? o.set.region : 'auto';
  s.set.newWords = NEW_WORDS.includes(o.set?.newWords) ? o.set.newWords : 0;
  s.set.voiceName = typeof o.set?.voiceName === 'string' ? o.set.voiceName.slice(0, 120) : '';
  s.set.theme = ['auto', 'light', 'dark'].includes(o.set?.theme) ? o.set.theme : 'auto';
  s.set.goal = [15, 30, 50, 100].includes(o.set?.goal) ? o.set.goal : 30;
  s.set.vol = Number.isFinite(+o.set?.vol) ? Math.max(0, Math.min(100, Math.round(+o.set.vol))) : 75;
  s.set.pinPrint = Math.max(0, Math.min(TOTAL_EDITIONS, Math.floor(num(o.set?.pinPrint))));
  s.focus = validFocus(o.focus) && o.focus !== 'blitz-miss' ? o.focus : '';
  s.mode = ['daily', 'mix', 'talk', 'write', 'review', 'new', 'weak'].includes(o.mode) ? o.mode : 'daily';
  if (!isOpen(PRINTS[(s.seed - 1) % TOTAL_EDITIONS % PRINTS.length], crackedCount(s))) s.seed = nextSeed(s);
  hydrateBaseDev(s);
  return s;
}
function merge(a, b) {
  const m = mergeStates(a, b);
  for (const x of [a, b]) for (const k in x.misses) if (!m.misses[k] || x.misses[k].at > m.misses[k].at) m.misses[k] = { ...x.misses[k] };
  m.saved = { p: uniq([...(a.saved?.p || []), ...(b.saved?.p || [])]).slice(0, 200), w: uniq([...(a.saved?.w || []), ...(b.saved?.w || [])]).slice(0, 400) };
  m.grace = { used: uniq([...(a.grace?.used || []), ...(b.grace?.used || [])]).slice(-90), shields: Math.max(a.grace?.shields || 0, b.grace?.shields || 0) };
  m.wordFloor = LEVEL_ORDER.indexOf(a.wordFloor) >= LEVEL_ORDER.indexOf(b.wordFloor) ? a.wordFloor : b.wordFloor;
  return clean(m);
}
function recordDevAnswer({ ok, xpGain = 0, day = dayKey(), isNewWord = false, patId = '', tag = '', colours = 0 }) {
  const d = ensureDevSlot(S, devId);
  d.ans++; if (ok) d.ok++; if (xpGain > 0) d.xp += xpGain; d.printOk += colours;
  d.days[day] = (d.days[day] || 0) + 1; if (isNewWord) d.newDays[day] = (d.newDays[day] || 0) + 1;
  if (patId) { d.p[patId] ||= { n: 0, ok: 0 }; d.p[patId].n++; if (ok) d.p[patId].ok++; }
  if (tag) { d.conf[tag] ||= { n: 0, miss: 0 }; d.conf[tag].n++; if (!ok) d.conf[tag].miss++; }
}

/* ================= Blitz Decks (16 Spanish decks) ================= */
const hasNonBuild = p => p.gen || p.items.some(x => x.k !== 'build');
function pickBlitzCard(list) {
  const safe = list.filter(hasNonBuild), pool = safe.length ? safe : PATTERNS.filter(hasNonBuild), p = any(pool);
  for (let i = 0; i < 20; i++) { const c = patternCard(p); if (c.kind !== 'build' && c.kind !== 'type') return c; }
  const idx = p.items.findIndex(x => x.k !== 'build' && !(x.k === 'fix' && (x.decoys?.length || 0) < 1));
  return patternCard(p, idx >= 0 ? idx : 0, false, false);
}
const fromPats = f => { const l = PATTERNS.filter(f); return () => pickBlitzCard(l.length ? l : PATTERNS); };
const DECKS = [
  { id: 'known', name: 'Known reflex', note: 'Only words & patterns you already know. Pure speed.', make() {
    const kw = WORDS.filter(w => (S.w[w.id]?.[0] ?? 0) >= 2), kp = PATTERNS.filter(p => S.p[p.id]?.c && !isShift(p));
    if (kw.length + kp.length < 10) return wordCard(any(WORDS.slice(0, 60)), 1, { tap: true });
    if (kp.length && (!kw.length || Math.random() < .4)) return pickBlitzCard(kp);
    const w = any(kw); return wordCard(w, Math.max(2, S.w[w.id]?.[0] || 2), { tap: true });
  } },
  { id: 'art', name: 'el / la / el*', note: 'Gender reflex — plus el agua traps.', make() { const l = WORDS.filter(w => ART[w.g] && w.g !== 'mf'); return Math.random() < .5 ? wordCard(any(l), 1, { forceMode: 'art' }) : pickBlitzCard(PATTERNS.filter(p => p.world === 'nouns' && p.opts === 'gender')); } },
  { id: 'snd', name: 'Sounds & tildes', note: 'Seseo, yeísmo, stress & accent traps.', make: fromPats(p => p.world === 'sounds') },
  { id: 'cog', name: 'Cognates & traps', note: 'Instant vocabulary + false friends.', make: fromPats(p => p.world === 'cognates') },
  { id: 'wrd', name: 'Core words', note: 'Words you met plus the first 300.', make() { const l = WORDS.filter((w, i) => i < 300 || S.w[w.id]); return wordCard(any(l), any([0, 1]), { tap: true }); } },
  { id: 'cas-es', name: 'Casual & slang', note: 'Everyday talk from Mexico to Patagonia.', make: () => wordCard(any(CASUAL), any([0, 1]), { tap: true }) },
  { id: 'txt', name: 'Texting', note: 'pq, ntp, tqm, mñn: read texts fast.', make: () => wordCard(any(groupWords('text').length ? groupWords('text') : CASUAL), any([0, 0, 1]), { tap: true }) },
  { id: 'ser', name: 'ser vs estar', note: 'Identity, location & adjective flips.', make: fromPats(p => ['pr4', 'pr5', 'pr6'].includes(p.id)) },
  { id: 'por', name: 'por vs para', note: 'Cause vs purpose at full speed.', make: fromPats(p => ['pp1', 'pp2'].includes(p.id)) },
  { id: 'vrb', name: 'Present verbs', note: 'Regulars, stem-changers, -go & gustar.', make: fromPats(p => p.world === 'present') },
  { id: 'pst', name: 'Past tenses', note: 'Preterite, imperfect & UV/U/I/J roots.', make: fromPats(p => p.world === 'past') },
  { id: 'prn', name: 'Pronouns & se', note: 'lo/la/le, se lo & accidental se.', make: fromPats(p => p.world === 'pronouns') },
  { id: 'sbj', name: 'Subjunctive', note: 'WEIRDO, ESCAPA, si clauses & C1 triggers.', make: fromPats(p => p.world === 'subjunctive') },
  { id: 'lat', name: 'LatAm & voseo', note: 'MX, CO, AR/UY, Caribbean & Chile.', make: fromPats(p => p.world === 'latam' || p.id === 'im5') },
  { id: 'num', name: 'Numbers & clocks', note: '0–999, schedules & un cuarto para.', make: fromPats(p => p.world === 'numbers') },
  { id: 'adv', name: 'C1 / C2 Gauntlet', note: 'Rhetoric, nuance, idioms & Spanglish.', make: fromPats(p => ['C1', 'C2', 'B2'].includes(p.level)) },
];

/* ================= Storage & Cloud Save ================= */
let S = fresh(), saveOk = true;
try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch { }
const canCloud = /^https?:$/.test(location.protocol);
let cloudConfigured = canCloud;
let syncState = canCloud ? 'idle' : 'local', syncTimer = 0, syncBusy = false, syncDirty = false, lastSyncedAt = 0;

function updateSyncHud() {
  const b = $('sync-btn'); if (!b) return;
  b.classList.remove('is-ok', 'is-busy', 'is-err');
  if (!canCloud || !cloudConfigured) {
    b.textContent = 'Local';
    b.title = canCloud ? 'Saved in this browser (connect Vercel Blob to enable cloud sync)' : 'Saved in this browser';
    return;
  }
  if (syncState === 'busy') { b.textContent = 'Saving'; b.classList.add('is-busy'); }
  else if (syncState === 'synced') { b.textContent = 'Saved'; b.classList.add('is-ok'); }
  else if (syncState === 'error') { b.textContent = 'Offline'; b.classList.add('is-err'); }
  else b.textContent = 'Cloud';
}
async function syncPull(silent = true) {
  if (!canCloud) return false;
  syncState = 'busy'; updateSyncHud();
  try {
    const res = await fetch('/api/progress', { cache: 'no-store' }); if (!res.ok) throw new Error();
    const json = await res.json();
    if (json.configured === false) {
      cloudConfigured = false; syncDirty = false; syncState = 'local'; updateSyncHud();
      if (!silent) toast('Saved locally — connect Vercel Blob to sync across devices.');
      return false;
    }
    cloudConfigured = true;
    if (json.found && json.data) { S = merge(S, clean(json.data)); findVoice(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } refresh(); }
    syncState = 'synced'; lastSyncedAt = NOW(); updateSyncHud();
    if (!silent) toast(json.found ? 'Synced with cloud' : 'Cloud save ready');
    return true;
  } catch { syncState = 'error'; updateSyncHud(); if (!silent) toast('Offline — saved locally.'); return false; }
}
async function syncPush(useBeacon = false, reset = false) {
  clearTimeout(syncTimer); syncTimer = 0; if (!canCloud || !cloudConfigured) return;
  if (syncBusy && !reset && !useBeacon) { syncDirty = true; return; }
  syncBusy = true; syncDirty = false; syncState = 'busy'; updateSyncHud();
  try {
    const res = await fetch('/api/progress', { method: 'PUT', keepalive: !!useBeacon, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(reset ? { data: S, reset: true } : { data: S }) });
    if (res.status === 503) {
      const body = await res.json().catch(() => null);
      if (body?.error === 'unconfigured') { cloudConfigured = false; syncState = 'local'; return; }
    }
    if (!res.ok) throw new Error();
    syncState = 'synced'; lastSyncedAt = NOW();
  } catch { syncState = 'error'; syncDirty = true; }
  finally { syncBusy = false; updateSyncHud(); }
}
function save() {
  S.at = NOW(); staleViews();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { saveOk = false; }
  if (canCloud && cloudConfigured) { syncDirty = true; clearTimeout(syncTimer); syncTimer = setTimeout(() => syncPush(false), 1800); }
}

/* ================= Theme & Sound & Latin American Voice ================= */
const THEME_ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
const THEME_ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
const VOL_ICON_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg>';
const VOL_ICON_LOW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>';
const VOL_ICON_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6M16 9l6 6"/></svg>';
const darkMQ = matchMedia('(prefers-color-scheme:dark)');
const isDarkNow = () => S.set.theme === 'dark' || (S.set.theme === 'auto' && darkMQ.matches);
function applyTheme() {
  if (S.set.theme === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = S.set.theme;
  const dark = isDarkNow(), tb = $('theme-btn');
  if (tb) { tb.innerHTML = dark ? THEME_ICON_SUN : THEME_ICON_MOON; tb.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme'); }
  const mb = $('mute'); if (mb) { mb.innerHTML = !S.set.sound || !S.set.vol ? VOL_ICON_OFF : S.set.vol < 45 ? VOL_ICON_LOW : VOL_ICON_ON; mb.setAttribute('aria-pressed', String(!S.set.sound || !S.set.vol)); }
}
darkMQ.addEventListener('change', applyTheme);

let ac;
const sfx = {
  tone(f, at = 0, len = .12, type = 'triangle', vol = .1) {
    const sc = !S.set.sound || S.set.vol <= 0 ? 0 : S.set.vol / 100; if (!sc) return;
    try { ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(Math.max(.0002, vol * sc), t); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); } catch { }
  },
  ok(n = 0) { const sc = [0, 2, 4, 7, 9, 12, 14, 16]; this.tone(392 * 2 ** (sc[Math.min(n, 7)] / 12), 0, .14, 'triangle', .1); this.tone(587 * 2 ** (Math.min(n, 4) / 24), .06, .16, 'sine', .07); },
  no() { this.tone(190, 0, .14, 'sawtooth', .06); this.tone(140, .11, .2, 'sawtooth', .06); },
  win() { [0, 4, 7, 12, 16].forEach((n, i) => this.tone(392 * 2 ** (n / 12), i * .08, .28, 'triangle', .1)); },
};

let toastT = 0;
function toast(msg) {
  const el = $('toast'); if (!el || !msg) return;
  el.textContent = msg; el.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2800);
}

let voice = null, curAudio = null, speakTimer = 0, speakSeq = 0;
const ttsBlobCache = new Map();
const esVoices = () => (window.speechSynthesis?.getVoices() || []).filter(v => /^es/i.test(v.lang));
const speechLocale = () => S.set.region && S.set.region !== 'auto' ? S.set.region : 'es-MX';
const findVoice = () => {
  const l = esVoices();
  if (S.set.voiceName) { const exact = l.find(v => v.name === S.set.voiceName); if (exact) { voice = exact; return; } }
  if (S.set.region && S.set.region !== 'auto') { const reg = l.find(v => v.lang.toLowerCase().startsWith(S.set.region.toLowerCase())); if (reg) { voice = reg; return; } }
  const latam = l.filter(v => LATAM_LOCALE.test(v.lang));
  const pool = latam.length ? latam : l;
  voice = pool.find(v => /google|natural|premium|enhanced/i.test(v.name)) || pool[0] || null;
};
if (window.speechSynthesis) { findVoice(); speechSynthesis.addEventListener?.('voiceschanged', () => { findVoice(); if (viewNow === 'progress') drawProgress(); }); }
const canHear = () => S.set.sound && S.set.voice && S.set.vol > 0 && (!!voice || canCloud);
const cleanSpeakText = t => String(t || '').replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, '').replace(/\s*\.\.\./g, '').replace(/ \/ /g, ', ').replace(/·/g, '').replace(/\*/g, '').replace(/[_`]/g, '').replace(/\s+/g, ' ').trim();
function chunkSpeakText(t, max = 180) {
  const s = cleanSpeakText(t); if (!s) return [];
  if (s.length <= max) return [s];
  const out = []; let cur = '';
  for (const part of s.split(/(?<=[.!?¿¡,;:])\s+/)) {
    if ((cur + ' ' + part).trim().length <= max) cur = (cur + ' ' + part).trim();
    else { if (cur) out.push(cur); cur = part.length <= max ? part : part.slice(0, max); }
  }
  if (cur) out.push(cur);
  return out;
}
function stopSpeech() {
  speakSeq++;
  clearTimeout(speakTimer); speakTimer = 0;
  if (curAudio) { try { curAudio.pause(); curAudio.currentTime = 0; } catch { } curAudio = null; }
  try { speechSynthesis?.cancel(); } catch { }
}
async function playTTSFallback(text, rate, vol, seq, asked, onEnd) {
  if (!canCloud) {
    if (asked) toast('No Spanish voice is installed in this browser yet.');
    onEnd?.(); return;
  }
  const chunks = chunkSpeakText(text, 180), lang = speechLocale();
  const playIdx = async i => {
    if (seq !== speakSeq || i >= chunks.length) { onEnd?.(); return; }
    const key = lang + '|' + chunks[i];
    let src = ttsBlobCache.get(key);
    if (!src) {
      try {
        const res = await fetch(`/api/tts?lang=${encodeURIComponent(lang)}&q=${encodeURIComponent(chunks[i])}`);
        if (!res.ok) throw new Error(String(res.status));
        const blob = await res.blob();
        if (!blob.size) throw new Error('empty');
        src = URL.createObjectURL(blob);
        if (ttsBlobCache.size > 160) { const first = ttsBlobCache.keys().next().value; URL.revokeObjectURL(ttsBlobCache.get(first)); ttsBlobCache.delete(first); }
        ttsBlobCache.set(key, src);
      } catch {
        if (seq === speakSeq && asked) toast('Audio is unavailable right now — check your connection.');
        onEnd?.(); return;
      }
    }
    if (seq !== speakSeq) return;
    const a = new Audio(src);
    a.playbackRate = Math.max(0.55, Math.min(1.4, rate));
    a.volume = Math.max(0, Math.min(1, vol));
    curAudio = a;
    a.onended = () => { if (curAudio === a) curAudio = null; playIdx(i + 1); };
    a.onerror = () => { if (curAudio === a) curAudio = null; if (seq === speakSeq && asked) toast('Could not play audio clip.'); onEnd?.(); };
    try { await a.play(); } catch { if (curAudio === a) curAudio = null; if (seq === speakSeq && asked) toast('Tap again to allow audio playback.'); onEnd?.(); }
  };
  playIdx(0);
}
function speak(text, asked = false, rate = null, as = null, onEnd = null) {
  const clean = cleanSpeakText(text);
  if (!clean) { onEnd?.(); return; }
  if (!asked && (!S.set.sound || !S.set.voice || S.set.vol <= 0)) { onEnd?.(); return; }
  stopSpeech();
  const seq = speakSeq;
  const useRate = rate ?? (S.set.slow ? 0.72 : 0.94);
  const useVol = S.set.vol > 0 ? S.set.vol / 100 : (asked ? 0.85 : 0);
  if (!voice) findVoice();
  const picked = as?.voice || voice;
  // Prefer reliable MP3 TTS when no real Spanish voice is installed in the browser/OS
  if (!picked || !window.SpeechSynthesisUtterance || !window.speechSynthesis) {
    playTTSFallback(clean, useRate, useVol, seq, asked, onEnd);
    return;
  }
  const runSynth = () => {
    if (seq !== speakSeq) return;
    let started = false, finished = false;
    const finish = ok => { if (finished) return; finished = true; clearTimeout(wd); if (ok) onEnd?.(); else if (seq === speakSeq) playTTSFallback(clean, useRate, useVol, seq, asked, onEnd); };
    const u = new SpeechSynthesisUtterance(clean);
    u.voice = picked; u.lang = picked.lang || speechLocale(); u.pitch = as?.pitch ?? 1; u.rate = useRate; u.volume = useVol;
    const wd = setTimeout(() => { if (!started && seq === speakSeq) { try { speechSynthesis.cancel(); } catch { } finish(false); } }, 1100);
    u.onstart = () => { started = true; clearTimeout(wd); };
    u.onend = () => finish(true);
    u.onerror = () => finish(false);
    try {
      if (speechSynthesis.paused) speechSynthesis.resume();
      speechSynthesis.speak(u);
    } catch { finish(false); }
  };
  if (speechSynthesis.speaking || speechSynthesis.pending) speakTimer = setTimeout(runSynth, 35);
  else runSynth();
}
function playLines(lines, rate = .92, onLine = () => {}) {
  stopSpeech(); let idx = 0, alive = true;
  const step = () => {
    if (!alive || idx >= lines.length) { onLine(null); return; }
    onLine(idx);
    const parts = Array.isArray(lines[idx]) ? lines[idx] : [lines[idx]];
    const txt = parts.join(' ');
    speak(txt, true, rate, null, () => { idx++; if (alive) speakTimer = setTimeout(step, 240); });
  };
  step(); return () => { alive = false; stopSpeech(); };
}
function speakHVPT(text, lv = 'A2', idx = 0, onEnd = null) {
  const list = esVoices(), chosen = list.length ? list[idx % list.length] : voice;
  const rate = { A0: .82, A1: .86, A2: .93, B1: 1.0, B2: 1.05, C1: 1.1, C2: 1.12 }[lv] || .95;
  let fired = false; const done = () => { if (!fired) { fired = true; onEnd?.(); } };
  if (!text) { setTimeout(done, 120); return false; }
  speak(text, true, rate, chosen ? { voice: chosen, pitch: 1 } : null, done);
  setTimeout(done, Math.min(10000, 2200 + String(text).length * 90));
  return true;
}

/* ================= Prints & Sheets ================= */
const shot = (seed, n, box) => `url("${printShot(seed, n, box)}")`;
const activePrintSeed = () => S.set.pinPrint || S.seed;
const fitPrint = () => { const w = $('print-wrap'), g = w?.firstElementChild; if (g && !app.matches) g.setAttribute('preserveAspectRatio', w.clientWidth / w.clientHeight > .8 ? 'xMidYMid meet' : 'xMidYMid slice'); };
if ($('print-wrap')) new ResizeObserver(fitPrint).observe($('print-wrap'));
function drawPrint(freshN = 0) {
  const showSeed = activePrintSeed(), showFill = S.set.pinPrint ? 20 : S.fill;
  const { print } = getPrintMeta(showSeed), root = document.documentElement.style;
  root.setProperty('--night', print.inks.night); root.setProperty('--sun', print.accent);
  $('print-wrap').innerHTML = renderPrintSvg(showSeed, showFill, S.set.pinPrint ? 0 : +freshN, 'main', app.matches ? stripBox(showSeed, 560, 190) : undefined);
  fitPrint();
  const printed = Math.min(20, S.fill + S.ink / 2);
  $('st-print').textContent = `${Math.floor(printed)}${printed % 1 ? '½' : ''} of 20`;
  $('print-name').textContent = print.title;
  if ($('print-sub')) $('print-sub').textContent = print.subtitle;
  $('inks').innerHTML = blockColours(showSeed).map((c, i) => `<i${i < showFill ? ` style="background:${c}"` : ''}${i < showFill && i >= showFill - freshN ? ' class="fresh"' : !S.set.pinPrint && i === showFill && S.ink ? ` class="half" style="--c:${c}"` : ''}></i>`).join('');
  applyTheme();
}
function drawStrip() {
  const on = !['course', 'play', 'patterns', 'texting'].includes(viewNow) && !(viewNow === 'blitz' && run);
  $('strip').hidden = !on; if (!on) return;
  const s = activePrintSeed();
  $('strip').style.backgroundImage = openStoryId && viewNow === 'read' ? shot(storyPrint(openStoryId), 12, stripBox(storyPrint(openStoryId))) : shot(s, S.set.pinPrint ? 20 : Math.max(S.fill, 12), stripBox(s));
}
function openSheet(html, seed = activePrintSeed(), n = S.set.pinPrint ? 20 : Math.max(S.fill, 12)) {
  $('sheet-in').innerHTML = html; $('sheet-art').hidden = !seed;
  if (seed) $('sheet-art').style.backgroundImage = shot(seed, n, stripBox(seed, 760, 130));
  const d = $('sheet'); if (!d.open) d.showModal(); $('sheet-in').focus({ preventScroll: true });
  if ($('s-close')) $('s-close').onclick = () => d.close();
}
function openPrint(seed) {
  const { print } = getPrintMeta(seed), pinned = S.set.pinPrint === seed;
  openSheet(`<img class="full-print" alt="" src="${printShot(seed, 20, '0 0 400 500')}"><h2 id="s-title">${esc(print.title)}</h2><p class="lead">${esc(print.subtitle)}</p>
    <div class="row"><button class="btn" id="dl-svg" type="button">Download SVG</button><button class="btn alt" id="pin-print" type="button">${pinned ? 'Auto-rotate theme' : 'Use as theme'}</button><button class="btn alt" id="s-close" type="button">Close</button></div>`, 0);
  $('pin-print').onclick = () => { S.set.pinPrint = pinned ? 0 : seed; save(); drawPrint(); drawStrip(); openPrint(seed); };
  $('dl-svg').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([renderPrintSvg(seed, 20)], { type: 'image/svg+xml' })); a.download = `camino-espanol-${print.id}.svg`; a.click(); };
}
$('print-wrap').onclick = () => openPrint(activePrintSeed());

/* ================= HUD & Stats ================= */
function streakNow() {
  let n = 0; const d = new Date();
  if (!S.days[dayKey(d)]) d.setDate(d.getDate() - 1);
  while (S.days[dayKey(d)] || S.grace.used.includes(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function hud() {
  const st = streakNow(); $('streak').textContent = st ? `${st}d` : '';
  const lv = Math.floor(Math.sqrt(S.xp / 50)) + 1, pct = Math.min(100, Math.round(((S.xp - (lv - 1) ** 2 * 50) / (lv ** 2 * 50 - (lv - 1) ** 2 * 50)) * 100));
  $('level').innerHTML = `Lv ${lv}<i style="width:${pct}%"></i>`;
  const todayN = S.days[dayKey()] || 0, goal = S.set.goal || 30, gp = Math.min(100, Math.round(todayN / goal * 100));
  $('st-today').textContent = `${todayN}/${goal}`; if ($('st-goal-bar')) $('st-goal-bar').style.width = gp + '%';
  if ($('st-today-m')) $('st-today-m').textContent = `${todayN}/${goal}`; if ($('st-goal-bar-m')) $('st-goal-bar-m').style.width = gp + '%';
  $('st-xp').textContent = S.xp.toLocaleString('en');
  $('combo').textContent = S.combo >= 3 ? `${S.combo} in a row` : '';
  updateSyncHud();
}

/* ================= Helper APIs ================= */
async function askTutor(payload) {
  if (!canCloud) return null;
  try {
    const res = await fetch('/api/tutor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(42000) });
    if (!res.ok) return null;
    return await res.json();
  } catch { return null; }
}
const ACCENT_CHARS = ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'];
const accentBar = () => `<div class="umls" data-acc>${ACCENT_CHARS.map(c => `<button type="button" data-ch="${c}" aria-label="Insert ${c}">${c}</button>`).join('')}</div>`;
function wireAccentBar(root, input) {
  const bar = root.querySelector('[data-acc]'); if (!bar || !input) return;
  bar.onmousedown = e => e.preventDefault();
  bar.onclick = e => { const b = e.target.closest('[data-ch]'); if (!b) return; input.focus(); input.setRangeText(b.dataset.ch, input.selectionStart ?? input.value.length, input.selectionEnd ?? input.value.length, 'end'); };
}

function gain(xp, halfColours = 0) {
  S.xp += xp;
  let totalHalf = S.ink + halfColours, full = Math.floor(totalHalf / 2); S.ink = totalHalf % 2;
  S.fill += full; let finished = false;
  if (S.fill >= 20) { S.fill %= 20; S.posters.push(S.seed); S.seed = nextSeed(S); S.grace.shields = Math.min(3, S.grace.shields + 1); finished = true; sfx.win(); toast(`Print complete! New landscape unlocked.`); }
  drawPrint(full); hud(); return { full, finished };
}

/* ================= Scheduling & Play Engine ================= */
const pst = id => S.p[id] ||= { n: 0, ok: 0, h: '', c: 0, t: 0, box: 0, due: 0 };
const ones = h => [...String(h || '')].filter(x => x === '1').length;
const duePatterns = () => { const now = NOW(); return Object.keys(S.p).filter(id => S.p[id].c && (S.p[id].due || 0) <= now); };
const dueWords = () => { const now = NOW(); return WORDS.filter(w => S.w[w.id] && S.w[w.id][1] <= now); };
const dueCount = () => duePatterns().length + dueWords().length + dueSents(S).length;
const opt = () => ({ type: S.set.typeMode !== 'off', typeMore: S.set.typeMode === 'more', audio: canHear(), speak: !!(window.SpeechRecognition || window.webkitSpeechRecognition) && S.set.speak });
const newWordsToday = () => S.newDays[dayKey()] || 0;
const newWordsGoal = () => S.set.newWords || newWordPace(S, dueWords().length);
const newWordsNeed = () => Math.max(0, newWordsGoal() - newWordsToday());
const leechWords = () => WORDS.filter(w => S.w[w.id] && (S.w[w.id][3] || 0) >= 2 && S.w[w.id][0] < 3);

function pickDailyStoryId() {
  const lvIdx = Math.max(LEVEL_IDX[S.wordFloor] || 0, maxUnlockedLevelIdx(S));
  const curLv = LEVEL_ORDER[Math.min(LEVEL_ORDER.length - 1, lvIdx)];
  return STORIES.find(s => s.level === curLv && !S.stories[s.id]?.done)?.id || STORIES.find(s => !S.stories[s.id]?.done)?.id || STORIES[0].id;
}
function ensureDailyRun() {
  const today = dayKey();
  if (S.daily && S.daily.day === today) return S.daily;
  const plan = dailyPlan(S.set.goal || 30, dueCount());
  S.daily = { day: today, stage: plan.review > 0 ? 'review' : 'new', reviewDone: 0, reviewTarget: plan.review, newDone: 0, newTarget: plan.fresh, talkDone: 0, talkTarget: plan.talk, makeDone: 0, makeTarget: plan.make, coldDone: 0, storyId: pickDailyStoryId(), storyDone: false, book: '', storyScore: 0, n: 0, ok: 0, xp: 0, base: knownInAMonth(S), newWordIds: [], crackedIds: [] };
  return S.daily;
}
function advanceDailyStage() {
  const d = ensureDailyRun();
  if (d.stage === 'review' && d.reviewDone >= d.reviewTarget) d.stage = d.newTarget > 0 ? 'new' : 'talk';
  if (d.stage === 'new' && d.newDone >= d.newTarget) d.stage = d.talkTarget > 0 ? 'talk' : 'make';
  if (d.stage === 'talk' && d.talkDone >= d.talkTarget) d.stage = d.makeTarget > 0 ? 'make' : 'story';
  if (d.stage === 'make' && d.makeDone >= d.makeTarget) d.stage = 'story';
}
function drawModeBar() {
  const modes = [['daily', 'Daily'], ['mix', 'Mix'], ['talk', 'Sentences'], ['write', 'Write'], ['review', 'Review'], ['new', 'New'], ['weak', 'Weak']];
  $('mode-bar').innerHTML = modes.map(([k, l]) => `<button type="button" class="pill${S.mode === k && !S.focus ? ' on' : ''}" data-m="${k}">${l}</button>`).join('');
  $('mode-bar').onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; S.mode = b.dataset.m; S.focus = ''; save(); nextCard(); };
  $('unfocus').hidden = !S.focus;
  $('unfocus').onclick = () => { S.focus = ''; save(); nextCard(); };
}
function drawDailyBar() {
  const el = $('daily-bar');
  if (S.focus || S.mode !== 'daily') { el.hidden = true; return; }
  const d = ensureDailyRun(); el.hidden = false;
  const steps = [['Review', d.reviewDone, d.reviewTarget], ['Meet', d.newDone, d.newTarget], ['Talk', d.talkDone, d.talkTarget], ['Write', d.makeDone, d.makeTarget], ['Read', d.storyDone ? 1 : 0, 1]];
  el.innerHTML = `<div class="daily-steps">${steps.map(([lbl, a, b], i) => {
    const pct = b ? Math.min(100, Math.round(a / b * 100)) : 100;
    const isNow = DAILY_STAGES[i] === d.stage;
    return `<div class="dstep${isNow ? ' now' : ''}"><i style="--p:${pct}%"></i>${lbl} <b>${a}/${b}</b></div>`;
  }).join('')}</div>`;
}

function focusPool() {
  const f = S.focus;
  if (f.startsWith('p:')) return { kind: 'pat', list: [PAT[f.slice(2)]].filter(Boolean) };
  if (f.startsWith('w:')) return { kind: 'pat', list: PATTERNS.filter(p => p.world === f.slice(2)) };
  if (f.startsWith('tag:')) return { kind: 'pat', list: PATTERNS.filter(p => p.tag === f.slice(4)) };
  if (f.startsWith('t:')) return { kind: 'word', list: THEMES.find(t => t.name === f.slice(2))?.words || [] };
  if (f.startsWith('cg:')) return { kind: 'word', list: groupWords(f.slice(3)) };
  if (f === 'casual') return { kind: 'word', list: CASUAL };
  if (f === 'due-words') return { kind: 'word', list: dueWords() };
  if (f === 'gender-words') return { kind: 'word', list: WORDS.filter(w => ART[w.g] && w.g !== 'mf') };
  if (f === 'leech-words') return { kind: 'word', list: leechWords() };
  if (f === 'saved') return { kind: 'saved', p: S.saved.p.map(id => PAT[id]).filter(Boolean), w: S.saved.w.map(id => WORD[id]).filter(Boolean) };
  return null;
}

function pickCard() {
  const patCard = (p, allowClues = true) => {
    const c = patternCard(p, -1, opt().type, opt().audio, opt());
    const st = S.p[p.id];
    if (allowClues && !st?.c && (st?.n || 0) < 3 && !c.hear && c.kind !== 'speak' && typeof clues === 'function') {
      const cl = clues(p, c, S); if (cl?.length) c.clues = cl;
    }
    return c;
  };
  const fp = focusPool();
  if (fp) {
    if (fp.kind === 'pat' && fp.list.length) return patCard(any(fp.list), !S.focus.startsWith('p:') || !S.p[fp.list[0].id]?.c);
    if (fp.kind === 'word' && fp.list.length) { const w = any(fp.list); return wordCard(w, S.w[w.id]?.[0] ?? 0, opt()); }
    if (fp.kind === 'saved') { const all = [...fp.p.map(p => () => patCard(p)), ...fp.w.map(w => () => wordCard(w, S.w[w.id]?.[0] ?? 0, opt()))]; if (all.length) return any(all)(); }
  }
  const stage = S.mode === 'daily' ? ensureDailyRun().stage : S.mode;
  if (stage === 'make' || stage === 'write') return { special: 'make' };
  if (stage === 'story') return { special: 'story' };
  if (stage === 'done') return { special: 'done' };
  if (stage === 'talk') {
    const dueS = dueSents(S);
    if (dueS.length && Math.random() < dueShare(dueS.length)) return sentCard(S, dueS[0], opt());
    const key = nextTalk(S); if (key) return sentCard(S, key, opt());
  }
  const dw = dueWords(), dp = duePatterns(), fi = frontierInfo(S);
  const weak = stage === 'weak' ? weakTag(S) : null;
  if (weak) { const l = PATTERNS.filter(p => p.tag === weak.tag); if (l.length) return patCard(any(l)); }
  const k = nextKind({ stage: stage === 'mix' ? 'mix' : stage === 'review' ? 'review' : stage === 'new' ? 'new' : 'mix', dueWords: dw.length, duePatterns: dp.length, newLeft: newWordsNeed(), frontier: !!fi.id });
  if (k === 'due-word' && dw.length) return wordCard(dw[0], S.w[dw[0].id][0], opt());
  if (k === 'due-pattern' && dp.length) return patCard(PAT[any(dp)], false);
  if (k === 'new-word') {
    const unseen = WORDS.filter(w => !S.w[w.id] && LEVEL_IDX[w.level] >= (LEVEL_IDX[S.wordFloor] || 0));
    if (unseen.length) return wordCard(unseen[0], 0, opt());
  }
  if (fi.id) return patCard(PAT[fi.id]);
  const fadeW = fadingWord(S); if (fadeW) return wordCard(fadeW, S.w[fadeW.id]?.[0] ?? 1, opt());
  return wordCard(any(WORDS.slice(0, 120)), 0, opt());
}

let cur = null, rack = [];
window.GAME = { get card() { return cur; } };

function drawMeta(c) {
  const p = c?.src?.t === 'p' ? PAT[c.src.id] : null;
  if (p) {
    const st = S.p[p.id] || { n: 0, ok: 0, h: '', c: 0 };
    $('pname').textContent = p.title;
    $('pnote').textContent = st.c ? `${p.level} · Cracked` : `${p.level} · ${p.teaser}`;
    $('pips').innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="${i < ones(String(st.h).slice(-5)) ? 'on' : ''}"></i>`).join('');
  } else if (c?.src?.t === 'w') {
    const w = WORD[c.src.id], b = S.w[w.id]?.[0] ?? 0;
    $('pname').textContent = w?.theme || 'Vocabulary';
    $('pnote').textContent = `${w?.level || ''} · ${b >= 3 ? 'Familiar' : b ? 'Learning' : 'New word'}`;
    $('pips').innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="${i < Math.min(5, b) ? 'on' : ''}"></i>`).join('');
  } else if (c?.src?.t === 's') {
    $('pname').textContent = c.title || c.scene || 'Real Spanish';
    $('pnote').textContent = `${c.level || ''} · Whole sentence`;
    $('pips').innerHTML = '';
  } else { $('pname').textContent = 'Camino Español'; $('pnote').textContent = 'Latin American Spanish · A0–C2'; $('pips').innerHTML = ''; }
  const bmb = $('bm-btn');
  if (bmb && c?.src && (c.src.t === 'w' || c.src.t === 'p')) {
    const on = c.src.t === 'p' ? S.saved.p.includes(c.src.id) : S.saved.w.includes(c.src.id);
    bmb.hidden = false; bmb.setAttribute('aria-pressed', String(on)); bmb.querySelector('span').textContent = on ? 'Saved' : 'Save';
  } else if (bmb) bmb.hidden = true;
}

function showWelcome() {
  drawModeBar(); $('daily-bar').hidden = true; $('ck-banner').hidden = true; $('hint-box').hidden = true; drawMeta(null);
  $('card').innerHTML = `<div class="welcome">
    <p class="ask"><span>Latin American Spanish</span><span>A0 → C2</span></p>
    <h1>¡Bienvenido a Camino Español!</h1>
    <p class="lead">Learn from zero to near-native Latin American Spanish through sounds, cognates, 151 grammar patterns, 4,500+ words, regional slang across 5 regions, graded stories, literature, and live conjugation labs.</p>
    <div class="welcome-chips"><i class="chip m">el</i> masculine <i class="chip f">la</i> feminine <i class="chip fa">el* / el/la</i> special gender</div>
    <h2 class="welcome-q">Where should we start?</h2>
    <div class="welcome-choices">
      <button class="choice-card primary" id="w-zero" type="button"><b>Start the Course from zero (A0)</b><span>Real step-by-step lessons: 5 vowels, sounds, accents, cognates &amp; Day-1 dialogues — before any flashcards.</span></button>
      <button class="choice-card" id="w-some" type="button"><b>I know the basics (A2)</b><span>Jump into past tenses, ser vs estar, por vs para &amp; everyday drills.</span></button>
      <button class="choice-card" id="w-place" type="button"><b>Find my level</b><span>Adaptive C-Test + Audio EIT placement test in Checkup.</span></button>
    </div>
  </div>`;
  $('w-zero').onclick = () => { S.wordFloor = 'A0'; S.set.onboarded = true; save(); openCourseLesson('u0l1'); };
  $('w-some').onclick = () => { S.wordFloor = 'A2'; S.set.onboarded = true; save(); nextCard(); };
  $('w-place').onclick = () => { S.set.onboarded = true; save(); location.hash = 'checkup'; setTimeout(() => startAdaptivePlacementUI(), 80); };
}

function showMakeCard(root) {
  const m = nextMake(S, S.daily?.newWordIds || [], S.daily?.makeDone || 0);
  drawMeta({ src: { t: 's' }, title: 'Write in your own words', level: m.level });
  root.innerHTML = `<div class="make">
    <p class="ask"><span>Write</span><span class="dir"><b>ES</b></span></p>
    <div class="q en l">${esc(m.task)}</div>
    <form id="mk-form"><textarea id="mk-in" lang="es" placeholder="Escribe una frase en español…" autocomplete="off" spellcheck="false"></textarea>${accentBar()}
      <div class="row make-acts"><button class="btn" type="submit">Check with Tutor</button><button class="btn alt" id="mk-skip" type="button">Compare with model</button></div>
    </form>
    <div id="mk-out"></div>
  </div>`;
  wireAccentBar(root, $('mk-in'));
  cur = { making: true, done: false, root, next: () => { if (S.mode === 'daily') { S.daily.makeDone++; advanceDailyStage(); } S.made[m.id] = NOW(); save(); nextCard(); } };
  const finish = (html) => {
    cur.done = true;
    $('mk-out').innerHTML = `<div class="back on yes wide"><div>${html}<div class="model">Example:<b lang="es">${esc(m.es)}</b><span>${esc(m.en)}</span></div></div><div class="back-btns"><button class="btn go" id="mk-go" type="button">Continue</button></div></div>`;
    $('mk-go').onclick = () => cur.next();
  };
  $('mk-skip').onclick = () => finish('<p class="note">Compare your idea with this natural Latin American example:</p>');
  $('mk-form').onsubmit = async e => {
    e.preventDefault(); const said = $('mk-in').value.trim(); if (!said) return;
    $('mk-out').innerHTML = '<p class="sub">Checking…</p>';
    const out = await askTutor({ job: 'check', said, task: m.task, word: m.word?.es || '', level: m.level });
    if (!out) return finish(`<p class="note">Tutor offline — compare what you wrote (<span lang="es">${esc(said)}</span>) with the example:</p>`);
    if (out.better) keepOwn(S, out.better, out.en);
    else if (out.verdict === 'perfect') keepOwn(S, said, out.en);
    addStrandMinutes(S, devId, 'o', 1); gain(10, 2);
    finish(`<div class="tag">${esc(out.verdict.toUpperCase())}</div>${out.better ? `<div class="sol" lang="es">${esc(out.better)}</div>` : `<div class="sol" lang="es">${esc(said)}</div>`}${out.natural ? `<p class="why">Everyday LatAm: <b lang="es">${esc(out.natural)}</b> (${esc(out.naturalEn)})</p>` : ''}${out.notes?.length ? `<dl class="fixes">${out.notes.map(n => `<div><dt lang="es"><s>${esc(n.said)}</s> <b>${esc(n.better)}</b></dt><dd>${esc(n.why)}</dd></div>`).join('')}</dl>` : ''}`);
  };
}

function showDailyStoryCard(root) {
  const st = STORIES.find(x => x.id === S.daily?.storyId) || STORIES[0];
  drawMeta({ src: { t: 's' }, title: st.title, level: st.level });
  root.innerHTML = `<div class="daily-story"><p class="ask"><span>Daily Reading</span><span>${st.level} · ${st.minutes} min</span></p>
    <h3>${esc(st.title)}</h3><p class="lead">${esc(st.summary)}</p>
    <div class="row"><button class="btn" id="ds-open" type="button">Read story</button><button class="btn alt" id="ds-skip" type="button">Finish daily run</button></div></div>`;
  cur = { root, next: () => { S.daily.storyDone = true; S.daily.stage = 'done'; save(); nextCard(); } };
  $('ds-open').onclick = () => { S.daily.storyDone = true; S.daily.stage = 'done'; save(); location.hash = 'read'; setTimeout(() => openToRead(st), 40); };
  $('ds-skip').onclick = () => cur.next();
}

function showDailyDoneCard(root) {
  const d = ensureDailyRun();
  root.innerHTML = `<div class="win"><h2>¡Excelente trabajo!</h2><p>Today's Camino Español daily run is complete.</p>
    <div class="nums"><div><b>${d.n}</b>cards</div><div><b>${d.n ? Math.round(d.ok / d.n * 100) : 100}%</b>right</div><div><b>+${d.xp}</b>XP</div></div>
    <div class="row"><button class="btn go" id="dr-mix" type="button">Keep practicing (Mix)</button><button class="btn alt" id="dr-tx" type="button">Text someone</button></div></div>`;
  cur = { root, next: () => { S.mode = 'mix'; save(); nextCard(); } };
  $('dr-mix').onclick = () => cur.next();
  $('dr-tx').onclick = () => { location.hash = 'texting'; };
}

/* Interactive word-by-word breakdown inside answered cards (mirrors baseline tapWords / tellWord) */
function tapWords(back, card) {
  const solEl = back.querySelector('.sol');
  const lines = [
    ...(solEl && lineWords(bare(solEl.textContent)).length > 2 && !/[=:]/.test(solEl.textContent) && (card.src?.t !== 'p' || /[.!?…]$/.test(solEl.textContent.trim())) ? [solEl] : []),
    ...[...back.querySelectorAll('.back-ex [lang=es]')].filter(el => lineWords(el.textContent).length > 1),
  ];
  for (const el of lines) {
    el.classList.add('taps');
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), texts = [];
    while (walk.nextNode()) if (!walk.currentNode.parentElement.closest('s')) texts.push(walk.currentNode);
    for (const t of texts) {
      const span = document.createElement('span');
      span.innerHTML = esc(t.data).replace(/&#\d+;|[A-Za-zÀ-ÖØ-öø-ÿÑñÜü]+/g, m => m[0] === '&' ? m : `<span class="sw">${m}</span>`);
      t.replaceWith(...span.childNodes);
    }
  }
  if (lines.length && !back.querySelector('.told')) {
    const anchor = back.querySelector('.lit-row') || back.querySelector('.back-ex') || back.querySelector('.why') || back.querySelector('.note') || solEl;
    anchor?.insertAdjacentHTML('afterend', '<p class="told">Tap any Spanish word to inspect &amp; hear it.</p>');
  }
  return lines.length > 0;
}
function tellWord(back, sw) {
  const raw = sw.textContent, hit = lookupWord(raw, null), lit = hit?.word && typeof literalOf === 'function' ? literalOf(hit.word) : null;
  back.querySelectorAll('.sw.on').forEach(x => x.classList.remove('on')); sw.classList.add('on');
  const dispBase = hit ? (hit.g ? hit.base.replace(/^(el\/la|el|la|los|las) /i, '') : hit.base) : raw;
  const gChip = hit?.g ? `<i class="chip ${hit.g}">${ART[hit.g] || 'el/la'}</i>` : '';
  const litHtml = lit?.bits?.length ? `<span class="lit">${lit.bits.map(([e, g]) => `<span><b>${esc(e)}</b><i>${esc(g)}</i></span>`).join('')}</span>` : '';
  const told = back.querySelector('.told');
  if (told) told.innerHTML = `${gChip}<b lang="es">${esc(dispBase)}</b><span>${esc(hit ? hit.en : 'Tap Hear on the line for context.')}</span>${litHtml}`;
  speak(raw, true, .92);
}

/* Only auto-play or show prompt audio when it matches the EXACT text displayed on the question card */
const promptSayOf = c => {
  if (c.hear && c.say) return c.say;
  if (c.talk && c.line?.es) return c.line.es;
  if (!c.dir?.startsWith('en') && c.kind !== 'fix' && c.kind !== 'build' && !/___/.test(c.q || '') && c.q && c.say && cleanText(bare(c.q)) === cleanText(c.say)) return c.say;
  return '';
};
const answerSayOf = c => c.sayAfter || c.say || '';

function renderCard(host, c, onDone) {
  host.innerHTML = '';
  const promptSay = promptSayOf(c), answerSay = answerSayOf(c);
  const dirHtml = c.dir ? `<span class="dir"><b>${c.dir.startsWith('es') ? 'ES' : c.dir.startsWith('no') ? '123' : 'EN'}</b><i>→</i><b>${c.dir.endsWith('es') ? 'ES' : c.dir.endsWith('no') ? '123' : 'EN'}</b></span>` : '';
  const qLen = bare(c.q || '').length, qCls = `${c.dir?.startsWith('en') ? 'en ' : ''}${qLen > 45 ? 'l' : qLen > 20 ? 'm' : ''}`;
  const sayBtn = promptSay ? `<button class="q-say" type="button" data-say aria-label="Hear Spanish">${VOL_ICON_ON}</button>` : '';
  const cluesHtml = c.clues?.length ? `<div class="clues"><b>Find the rule in these</b><div class="clues-row">${c.clues.map(x => `<span>${hl(x)}</span>`).join('')}</div></div>` : '';
  let body = `${cluesHtml}<p class="ask"><span>${esc(c.ask)}</span>${dirHtml}</p>`;
  if (c.from?.es) body += `<p class="from"><b lang="es">${esc(c.from.es)}</b><span>${esc(c.from.en || '')}</span></p>`;
  if (c.hear) body += `<div class="hear-wrap"><button class="hear" type="button" data-say>${VOL_ICON_ON}<span>Listen</span></button><button class="plain" type="button" data-slow>Slowly</button></div>${c.showQ && c.q ? `<div class="q ${qCls}" lang="${c.dir?.startsWith('en') ? 'en' : 'es'}">${hl(c.q)}</div>` : ''}`;
  else if (c.q) body += `<div class="q-row"><div class="q ${c.kind === 'fix' ? 'fix-wrong' : qCls}" lang="${c.dir?.startsWith('en') ? 'en' : 'es'}">${c.marked ? hl(c.marked) : hl(c.q)}</div>${sayBtn}</div>`;
  if (c.sub) body += `<div class="sub">${c.sub}</div>`;
  if (c.guess && c.lit?.bits?.length) body += `<div class="clues"><b>Literally:</b> <span class="lit">${c.lit.bits.map(([e, g]) => `<span><b>${esc(e)}</b><i>${esc(g)}</i></span>`).join('')}</span></div>`;

  if (c.kind === 'pick' || c.kind === 'fix') {
    const isArtOpt = c.opts.every(o => ['el', 'la', 'el*'].includes(o));
    body += `<div class="opts${c.opts.length === 3 ? ' three' : ''}${c.kind === 'fix' ? ' one' : ''}${c.dir === 'en-es' ? ' de' : ''}">${c.opts.map((o, i) => {
      const cls = isArtOpt ? (o === 'el' ? ' m' : o === 'la' ? ' f' : ' fa') : '';
      return `<button type="button" class="opt${cls}" data-i="${i}"><small>${i + 1}</small>${esc(o)}</button>`;
    }).join('')}</div>`;
  } else if (c.kind === 'type') {
    body += `<form class="typed${c.sent ? ' long' : ''}" id="tform"><input id="tin" lang="es" placeholder="${c.needArt ? 'el / la + word' : 'Type in Spanish…'}" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn" type="submit">Check</button></form>${accentBar()}`;
  } else if (c.kind === 'build') {
    body += `<div class="line" id="bline"></div><div class="tiles" id="btiles">${c.toks.map((t, i) => `<button type="button" class="tile" data-t="${i}"><small>${i < 9 ? i + 1 : ''}</small>${esc(t)}</button>`).join('')}</div><div class="row"><button class="btn" id="bcheck" type="button">Check</button><button class="plain" id="bundo" type="button">Undo</button></div>`;
  } else if (c.kind === 'speak') {
    body += `<div class="speak-box"><button type="button" class="mic-btn" id="sp-mic">Speak</button><div class="speak-live" id="sp-live" lang="es"></div><div class="row speak-acts"><button type="button" class="plain" id="sp-type">Type instead</button></div></div>`;
  }
  body += `<div class="back" id="cback"></div>`;
  host.innerHTML = body;
  const started = performance.now(), state = { card: c, root: host, done: false, ok: false, helped: false, used: [], timer: 0, choose: () => {}, put: () => {}, next: null };

  host.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(promptSay, true));
  host.querySelectorAll('[data-slow]').forEach(b => b.onclick = () => speak(promptSay, true, .66));
  if (promptSay) speak(promptSay);

  const cancelAuto = () => { if (state.timer) { clearTimeout(state.timer); state.timer = 0; } host.querySelector('.back-timer')?.classList.add('paused'); };
  const finish = (ok, said, nudge = '') => {
    if (state.done) return; state.done = true; state.ok = ok;
    const ms = performance.now() - started, pat = c.src?.t === 'p' ? PAT[c.src.id] : null;
    const cmp = !ok && said && (c.kind === 'type' || c.kind === 'build') && typeof FX !== 'undefined' ? FX.compare(said, c.a) : null;
    const diag = !ok && said ? diagnose(c, said) : { sure: false, text: '' };
    const why = !ok ? (diag.sure ? diag.text : explainMiss(c, said, pat)) : (c.why || '');
    const back = host.querySelector('#cback');
    const litHtml = c.lit?.bits?.length && !c.guess ? `<div class="lit-row"><span class="lit">${c.lit.bits.map(([e, g]) => `<span><b>${esc(e)}</b><i>${esc(g)}</i></span>`).join('')}</span>${c.lit.why ? `<p class="why">${esc(c.lit.why)}</p>` : ''}</div>` : '';
    const diffHtml = cmp?.notes?.length ? `<div class="fix-diff" lang="es">${hl(cmp.marked)}</div><dl class="fixes">${cmp.notes.slice(0, 3).map(n => `<div><dt lang="es"><s>${esc(n.said)}</s> <b>${esc(n.better)}</b></dt><dd>${hl(n.why)}</dd></div>`).join('')}</dl>` : '';
    const showEx = c.example?.es && !['cloze', 'gap', 'meet', 'sbuild', 'shear', 'sdict'].includes(c.mode);
    const exHtml = showEx ? `<div class="back-ex"><span lang="es">${hl(c.example.marked || c.example.es)}</span><span class="back-ex-en">${esc(c.example.en || '')}</span></div>` : '';
    const solText = bare(c.full || (Array.isArray(c.a) ? c.a[0] : c.a));
    back.className = `back on ${ok ? 'yes' : 'no'}`;
    back.innerHTML = `${ok && S.set.auto && viewNow === 'play' ? '<div class="back-timer" aria-hidden="true"><i></i></div>' : ''}<div><div class="tag">${ok ? (nudge ? '✓ Right' : '✓ ¡Bien!') : '✕ Not quite'}${nudge ? `<span>${esc(nudge)}</span>` : ''}</div>
      <div class="sol" lang="es">${hl(c.full || (Array.isArray(c.a) ? c.a[0] : c.a))}</div>
      ${c.en ? `<div class="note">${esc(c.en)}</div>` : ''}
      ${diffHtml}
      ${why && !cmp?.notes?.length ? `<p class="why">${hl(why)}</p>` : ''}${litHtml}${exHtml}</div>
      <div class="back-btns">${answerSay ? `<button class="plain" type="button" id="b-hear">Hear</button>` : ''}<button class="btn go" type="button" id="b-next">Continue</button></div>`;
    tapWords(back, c);
    back.onclick = e => {
      const sw = e.target.closest('.sw');
      if (sw) { cancelAuto(); tellWord(back, sw); }
    };
    back.querySelector('#b-hear')?.addEventListener('click', () => { cancelAuto(); speak(answerSay, true); });
    const goNext = () => { cancelAuto(); onDone(state, ok, ms, said); };
    state.next = goNext;
    back.querySelector('#b-next').onclick = goNext;
    back.querySelector('#b-next').focus({ preventScroll: true });
    if (ok) sfx.ok(S.combo); else sfx.no();
    const waitMs = Math.max(1900, Math.min(4800, 1450 + solText.length * 45));
    const scheduleAuto = () => {
      if (!ok || !S.set.auto || viewNow !== 'play' || !state.done) return;
      const bar = back.querySelector('.back-timer i');
      if (bar) { bar.style.transition = `transform ${waitMs}ms linear`; requestAnimationFrame(() => { bar.style.transform = 'scaleX(0)'; }); }
      state.timer = setTimeout(goNext, waitMs);
    };
    if (answerSay) {
      let autoSet = false;
      const kick = () => { if (!autoSet) { autoSet = true; scheduleAuto(); } };
      speak(answerSay, false, null, null, kick);
      if (!canHear()) kick();
    } else scheduleAuto();
    onDone.after?.(state, ok, ms, said);
  };

  if (c.kind === 'pick' || c.kind === 'fix') {
    state.choose = i => {
      if (state.done || i < 0 || i >= c.opts.length) return;
      const picked = c.opts[i], ok = picked === c.a;
      host.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (c.opts[k] === c.a) b.classList.add('yes'); else if (k === i) b.classList.add('no'); else b.classList.add('dim'); });
      finish(ok, picked);
    };
    host.querySelectorAll('.opt').forEach((b, i) => b.onclick = () => state.choose(i));
  } else if (c.kind === 'type') {
    const inp = host.querySelector('#tin'); wireAccentBar(host, inp); inp?.focus({ preventScroll: true });
    host.querySelector('#tform').onsubmit = e => {
      e.preventDefault(); const val = inp.value.trim(); if (!val) return;
      if (articleMissing(val, c)) { toast('Include the article (el or la)!'); return; }
      const j = judge(val, c.a, c);
      const turnedOk = j === 'wrong' && c.sent && !c.exactAccent && typeof alsoTurned === 'function' && c.a.some(ans => alsoTurned(ans).some(t => cleanText(t) === cleanText(val)));
      const ok = turnedOk || j === 'right' || j === 'accent' || j === 'tilde-n' || j === 'typo';
      inp.classList.add(ok ? 'is-ok' : 'is-no'); inp.disabled = true;
      finish(ok, val, turnedOk ? 'Natural word order!' : typingNudge(val, c.a, c));
    };
  } else if (c.kind === 'build') {
    const lineEl = host.querySelector('#bline');
    const drawLine = () => { lineEl.innerHTML = state.used.map(idx => `<button type="button" class="tile" data-u="${idx}">${esc(c.toks[idx])}</button>`).join('') + (c.end ? `<span>${esc(c.end)}</span>` : ''); };
    state.put = i => { if (state.done || state.used.includes(i) || i < 0 || i >= c.toks.length) return; state.used.push(i); host.querySelector(`[data-t="${i}"]`).disabled = true; drawLine(); };
    state.undo = () => { if (!state.used.length) return; const i = state.used.pop(); host.querySelector(`[data-t="${i}"]`).disabled = false; drawLine(); };
    host.querySelectorAll('[data-t]').forEach(b => b.onclick = () => state.put(+b.dataset.t));
    lineEl.onclick = e => { const b = e.target.closest('[data-u]'); if (!b) return; const idx = +b.dataset.u; state.used = state.used.filter(x => x !== idx); host.querySelector(`[data-t="${idx}"]`).disabled = false; drawLine(); };
    host.querySelector('#bundo').onclick = state.undo;
    host.querySelector('#bcheck').onclick = () => {
      const built = state.used.map(i => c.toks[i]).join(' ');
      const exactOk = c.a.some(ans => cleanText(built) === cleanText(ans));
      const turnedOk = !exactOk && typeof alsoTurned === 'function' && c.a.some(ans => alsoTurned(ans).some(t => cleanText(t) === cleanText(built)));
      const ok = exactOk || turnedOk;
      lineEl.classList.add(ok ? 'is-ok' : 'is-no'); finish(ok, built, turnedOk ? 'Natural word order!' : '');
    };
    drawLine();
  } else if (c.kind === 'speak') {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    host.querySelector('#sp-type').onclick = () => { const nextSt = renderCard(host, { ...c, kind: 'type' }, onDone); if (host === $('card') || host === $('bcard')) cur = nextSt; };
    host.querySelector('#sp-mic').onclick = () => {
      if (!SR) { const nextSt = renderCard(host, { ...c, kind: 'type' }, onDone); if (host === $('card') || host === $('bcard')) cur = nextSt; return; }
      const btn = host.querySelector('#sp-mic'), live = host.querySelector('#sp-live');
      btn.classList.add('listening'); btn.textContent = 'Listening…';
      const rec = new SR(); rec.lang = speechLocale(); rec.interimResults = false; rec.maxAlternatives = 4;
      rec.onresult = e => {
        const alts = [...e.results[0]].map(x => x.transcript); live.textContent = alts[0];
        const res = judgeSpeech(alts, c.a, c); btn.classList.remove('listening'); finish(res.ok, res.best);
      };
      rec.onerror = () => { btn.classList.remove('listening'); btn.textContent = 'Try again'; };
      rec.start();
    };
  }
  return state;
}

function recordAnswer(c, ok, ms, said) {
  S.ans++; if (ok) { S.ok++; S.combo++; S.best = Math.max(S.best, S.combo); } else S.combo = 0;
  S.days[dayKey()] = (S.days[dayKey()] || 0) + 1;
  const gInfo = gradeOf(c, ok, { ms, helped: cur?.helped || false, touch: app.matches });
  const xpGain = ok ? (isRecall(c) ? 12 : 8) : 2;
  let colours = 0, isNewWord = false, patId = '', tag = 'vocab';
  if (c.src?.t === 'w') {
    const prev = S.w[c.src.id]; isNewWord = !prev;
    if (isNewWord) { S.newDays[dayKey()] = (S.newDays[dayKey()] || 0) + 1; if (S.daily) S.daily.newWordIds = uniq([...(S.daily.newWordIds || []), c.src.id]).slice(0, 60); }
    S.fit = fitAfter(S.fit, prev, ok);
    S.w[c.src.id] = reviewWord(prev, gInfo.grade, { recall: gInfo.recall, fit: S.fit });
    S.rw = (S.rw + (ok ? '1' : '0')).slice(-40);
    if (ok) colours = inkFor(c, { ws: prev });
    if (WORD[c.src.id]?.g) tag = 'gender';
  } else if (c.src?.t === 'p') {
    patId = c.src.id; tag = PAT[patId]?.tag || 'vocab';
    const ps = pst(patId), cracked = stepPattern(ps, patId, { ok, quick: gInfo.quick, recall: gInfo.recall, fit: S.fit });
    if (cracked) { if (S.daily) S.daily.crackedIds = uniq([...(S.daily.crackedIds || []), patId]); toast(`Pattern cracked: ${PAT[patId].title}!`); }
    if (ok) colours = inkFor(c, { cracked });
  } else if (c.src?.t === 's') {
    S.s[c.src.id] = reviewSent(S.s[c.src.id], c, gInfo.grade, { recall: gInfo.recall, fit: S.fit });
    if (ok) colours = inkFor(c);
  }
  S.conf[tag] ||= { n: 0, miss: 0, r: '' }; S.conf[tag].n++; if (!ok) S.conf[tag].miss++; S.conf[tag].r = (S.conf[tag].r + (ok ? '1' : '0')).slice(-16);
  if (!ok) {
    const pair = detectConfusion(c, said); if (pair) S.pairs[pair] = (S.pairs[pair] || 0) + 1;
    const mk = c.src.t + ':' + c.src.id; S.misses[mk] = { m: (S.misses[mk]?.m || 0) + 1, ok: 0, at: NOW(), tag, label: bare(c.ev || c.q || mk).slice(0, 48) };
  }
  if (S.mode === 'daily' && !S.focus && S.daily) {
    S.daily.n++; if (ok) S.daily.ok++; S.daily.xp += xpGain;
    if (S.daily.stage === 'review') S.daily.reviewDone++;
    else if (S.daily.stage === 'new') S.daily.newDone++;
    else if (S.daily.stage === 'talk') S.daily.talkDone++;
    advanceDailyStage();
  }
  addStrandMinutes(S, devId, c.src?.t === 's' ? 'o' : 'l', 0.5);
  recordDevAnswer({ ok, xpGain, isNewWord, patId, tag, colours });
  gain(xpGain, colours);
  if (ok && c.ev) { rack.unshift(c.ev); rack = rack.slice(0, 4); $('rack').innerHTML = rack.map(r => `<div>${esc(r)}</div>`).join(''); }
  save();
}

function nextCard() {
  if (!S.set.onboarded) return showWelcome();
  drawModeBar(); drawDailyBar(); $('hint-box').hidden = true;
  const ck = checkupNudge(S), ckb = $('ck-banner');
  if (ck && ckb) { ckb.hidden = false; ckb.innerHTML = `<span>${esc(ck.text)}</span><button class="btn" id="ck-go" type="button">Open Checkup</button>`; $('ck-go').onclick = () => { location.hash = 'checkup'; }; }
  else if (ckb) ckb.hidden = true;
  const c = pickCard();
  if (c.special === 'make') return showMakeCard($('card'));
  if (c.special === 'story') return showDailyStoryCard($('card'));
  if (c.special === 'done') return showDailyDoneCard($('card'));
  drawMeta(c);
  let recorded = false;
  const handler = (st, ok, ms, said) => { if (!recorded) { recorded = true; recordAnswer(c, ok, ms, said); } nextCard(); };
  handler.after = (st, ok, ms, said) => { if (!recorded) { recorded = true; recordAnswer(c, ok, ms, said); } };
  cur = renderCard($('card'), c, handler);
}
function enterPlay() { if (!cur) nextCard(); }

/* ================= Course View (10 Units, 45 Zero-to-C2 Guided Lessons) ================= */
let openLessonId = '', stopLessonPlay = null;
const richTxt = s => esc(String(s || '')).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/`([^`]+)`/g, '<span class="cchip">$1</span>');
const printSeedById = id => { const idx = PRINTS.findIndex(p => p.id === id); return idx >= 0 ? idx + 1 : 1; };
function openCourseLesson(id) {
  stopLessonPlay?.(); stopSpeech();
  openLessonId = id;
  if (viewNow !== 'course') { location.hash = 'course'; return; }
  drawCourse();
}
function closeCourseLesson() {
  stopLessonPlay?.(); stopSpeech();
  openLessonId = '';
  drawCourse();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
const LESSON_GFX = {
  u0l1: () => ['The 5 Pure Vowels — Mouth & Tongue Positions', 'Fixed single-sound vowels across every syllable', GFX.vowels()],
  u0l2: () => ['Latin American Consonant Cheat Sheet', 'Seseo, yeísmo, tap vs. trill r, and silent h', GFX.consonants()],
  u0l3: () => ['3-Rule Stress & Tilde Decision Tree', 'Pronounce any Spanish word right on the first try', GFX.stressFlow()],
  u2l1: () => ['ser vs. estar — DOCTOR vs. PLACE', 'Plus adjective flips and the event-location rule', GFX.serEstar()],
  u2l5: () => ['Boot Verbs — Stem-Changing Map', 'Inside the boot shifts; nosotros stays regular', GFX.bootVerb('querer', ['quiero', 'quieres', 'quiere', 'queremos', 'quieren'])],
  u3l2: () => ['Double Object Pronoun Bridge', 'le/les → se before lo/la/los/las & attached tildes', GFX.pronounBridge()],
  u4l4: () => ['Preterite vs. Imperfect — Snapshot vs. Movie', 'Interrupting events cutting across ongoing scenes', GFX.pastTimeline()],
  u5l3: () => ['por vs. para — Cause/Path vs. Destination/Goal', 'One spatial metaphor unlocks every use', GFX.porPara()],
  u6l1: () => ['Indicative → Subjunctive Bridge', 'Cross the WEIRDO/ESCAPA bridge and flip the ending vowel', GFX.subjunctiveBridge()],
  u6l2: () => ['WEIRDO & ESCAPA Subjunctive Triggers', 'Wishes, emotions, doubt & ojalá lead to the mood cloud', GFX.subjunctiveBridge()],
  u7l1: () => ['Mexico in the Latin American Dialect Map', 'Tap any region to explore pronunciation and slang', GFX.latamMap('mx')],
  u7l2: () => ['Colombia & Andes in the Dialect Map', 'Warm usted, clear cadence, and Highland Spanish', GFX.latamMap('co')],
  u7l3: () => ['Argentina & Uruguay (Rioplatense)', 'Voseo, sheísmo, and Río de la Plata rhythm', GFX.latamMap('ar')],
  u7l4: () => ['Caribbean & Chile on the Dialect Map', 'Rapid coastal cadence decoded alongside Chilean voseo', GFX.latamMap('car')],
  u9l4: () => ['Ideal Weekly 4-Strand Balance', '25% Language · 25% Input · 25% Output · 25% Fluency', GFX.strandDonut({ l: 25, i: 25, o: 25, f: 25 })],
};
const gfxCard = (title, sub, svg, extra = '') => `<div class="gfx-card ${extra}"><div class="gfx-head"><h3>${esc(title)}</h3>${sub ? `<small>${esc(sub)}</small>` : ''}</div>${svg}</div>`;

function drawCourse() {
  const shelf = $('course-shelf'), view = $('course-lesson');
  if (!shelf || !view) return;
  if (openLessonId) {
    const lesson = COURSE_LESSONS.find(l => l.id === openLessonId);
    if (lesson) { shelf.hidden = true; view.hidden = false; renderLesson(view, lesson); return; }
    openLessonId = '';
  }
  shelf.hidden = false; view.hidden = true;
  const total = COURSE_LESSONS.length, doneN = COURSE_LESSONS.filter(l => S.lessons?.[l.id]?.done).length;
  const nextL = COURSE_LESSONS.find(l => !S.lessons?.[l.id]?.done) || COURSE_LESSONS[0];
  const pct = total ? Math.round(doneN / total * 100) : 0;
  $('course-prog').innerHTML = `<div><b>${doneN} of ${total} lessons completed</b><small style="display:block;color:var(--soft)">${pct}% through zero-to-C2 Latin American Spanish</small></div><span class="bar"><i style="width:${pct}%"></i></span><button type="button" class="btn" id="c-resume">${doneN ? 'Continue: ' + esc(nextL.num) : 'Start Lesson 0.1'}</button>`;
  $('c-resume').onclick = () => openCourseLesson(nextL.id);
  $('course-units').innerHTML = COURSE_UNITS.map(u => {
    const ls = COURSE_LESSONS.filter(l => l.unit === u.id), uDone = ls.filter(l => S.lessons?.[l.id]?.done).length;
    const seed = printSeedById(u.print);
    return `<section class="cunit" id="cu-${u.id}">
      <div class="cunit-head" style="background-image:${shot(seed, 16, stripBox(seed, 900, 180))}">
        <div class="cunit-head-l">${typeof GFX !== 'undefined' ? `<div class="unit-medallion">${GFX.unitBadge(u.id)}</div>` : ''}<div><h2>${esc(u.num)}: ${esc(u.title)}</h2><p>${esc(u.sub)}</p></div></div>
        <span class="cunit-badge">${esc(u.level)} · ${uDone}/${ls.length}</span>
      </div>
      <div class="clessons">${ls.map(l => {
        const isDone = !!S.lessons?.[l.id]?.done, isNext = nextL && l.id === nextL.id && !isDone;
        return `<button type="button" class="clesson${isDone ? ' done' : ''}${isNext ? ' next' : ''}" data-cl="${l.id}"><div class="clesson-top"><span>Lesson ${esc(l.num)} · ${esc(l.level)}</span><span>${isDone ? 'Done ✓' : `~${l.mins || 6} min`}</span></div><b>${esc(l.title)}</b><span class="cs">${esc(l.sub)}</span></button>`;
      }).join('')}</div>
    </section>`;
  }).join('');
  $('course-units').onclick = e => { const b = e.target.closest('[data-cl]'); if (b) openCourseLesson(b.dataset.cl); };
}
function renderLesson(view, l) {
  const unit = COURSE_UNITS.find(u => u.id === l.unit), idx = COURSE_LESSONS.indexOf(l);
  const prevL = idx > 0 ? COURSE_LESSONS[idx - 1] : null, nextL = idx >= 0 && idx < COURSE_LESSONS.length - 1 ? COURSE_LESSONS[idx + 1] : null;
  const isDone = !!S.lessons?.[l.id]?.done;
  const tipLabels = { hack: 'Shortcut', trap: 'Watch out', latam: 'Latin America note', culture: 'Culture note' };
  const dlgList = [];
  const renderBlock = (b, bi) => {
    if (b.t === 'explain') return `<div class="cblk cblk-explain">${b.h ? `<h2>${esc(b.h)}</h2>` : ''}${(b.p || []).map(x => `<p>${richTxt(x)}</p>`).join('')}</div>`;
    if (b.t === 'tip') return `<div class="ctip ${esc(b.kind || 'hack')}"><b>${esc(b.h || tipLabels[b.kind] || 'Note')}</b><p>${richTxt(b.body)}</p></div>`;
    if (b.t === 'sounds') return `<div class="cblk">${b.h ? `<h2>${esc(b.h)}</h2>` : ''}<div class="csound-grid">${(b.items || []).map(s => `<button type="button" class="csound" data-csay="${esc(s.es)}"><div class="csound-top"><span class="csound-sym">${esc(s.sym)}</span><span class="csound-ipa">${esc(s.ipa || '')}</span></div><span class="csound-ex" lang="es">▶ ${esc(s.es)}${s.exEn ? ` · ${esc(s.exEn)}` : ''}</span><small><b>${esc(s.en)}</b>${s.tip ? ' — ' + esc(s.tip) : ''}</small></button>`).join('')}</div></div>`;
    if (b.t === 'table') return `<div class="cblk">${b.h ? `<h2>${esc(b.h)}</h2>` : ''}<div class="ctable-wrap"><table class="ctable"><thead><tr>${(b.cols || []).map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${(b.rows || []).map(r => `<tr>${r.map(cell => {
      if (cell && typeof cell === 'object') { const spk = cell.say || cell.es || cell.text || ''; return `<td><button type="button" class="cplay-inline" data-csay="${esc(spk)}" lang="es">${esc(cell.es || cell.text || '')}</button>${cell.en ? `<span class="cplay-sub">${esc(cell.en)}</span>` : ''}</td>`; }
      return `<td>${richTxt(cell)}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table></div></div>`;
    if (b.t === 'contrast') return `<div class="cblk">${b.h ? `<h2>${esc(b.h)}</h2>` : ''}<div class="ccontrast-grid">${(b.items || []).map(it => {
      if ('bad' in it) { const gSay = it.say || it.good; return `<div class="ccontrast"><div class="ccontrast-pair"><div class="cp-box bad"><b lang="es">✕ ${esc(it.bad)}</b><small>Avoid</small></div><button type="button" class="cp-box good" data-csay="${esc(gSay)}"><b lang="es">✓ ${esc(it.good)}</b><small>${gSay !== it.good ? `Tap to hear “${esc(gSay)}”` : 'Tap to hear'}</small></button></div><p>${richTxt(it.why)}</p></div>`; }
      return `<div class="ccontrast"><div class="ccontrast-pair"><button type="button" class="cp-box" data-csay="${esc(it.left)}"><b lang="es">▶ ${esc(it.left)}</b><small>${esc(it.leftEn || '')}</small></button><button type="button" class="cp-box" data-csay="${esc(it.right)}"><b lang="es">▶ ${esc(it.right)}</b><small>${esc(it.rightEn || '')}</small></button></div><p>${richTxt(it.why)}</p></div>`;
    }).join('')}</div></div>`;
    if (b.t === 'steps') return `<div class="cblk">${b.h ? `<h2>${esc(b.h)}</h2>` : ''}<div class="csteps">${(b.items || []).map(([lbl, ex, spk]) => `<div class="cstep"><b>${esc(lbl)}</b>${spk ? `<button type="button" class="cplay-inline" data-csay="${esc(spk)}" lang="es">${richTxt(ex)}</button>` : `<span>${richTxt(ex)}</span>`}</div>`).join('')}</div></div>`;
    if (b.t === 'dialogue') {
      const di = dlgList.push(b.lines || []) - 1;
      return `<div class="cblk">${b.h ? `<h2>${esc(b.h)}</h2>` : ''}<div class="cdlg" data-dlg="${di}"><div class="cdlg-head"><span class="badge">${esc(b.setting || 'Dialogue')}</span><div class="row"><button type="button" class="pill" data-dplay="${di}">Play dialogue</button><button type="button" class="pill" data-den="${di}">Hide English</button></div></div>${(b.lines || []).map((ln, li) => `<div class="cdlg-line" data-dl="${di}-${li}"><div class="cdlg-who">${esc(ln.who)}</div><div><div class="cdlg-es" lang="es">${esc(ln.es)}</div><div class="cdlg-en">${esc(ln.en)}</div>${ln.note ? `<div class="cdlg-note">${richTxt(ln.note)}</div>` : ''}</div><button type="button" class="ico-btn" data-dsay="${di}-${li}" aria-label="Play line">▶</button></div>`).join('')}</div></div>`;
    }
    if (b.t === 'try') return `<div class="ctry" data-try="${bi}"><div class="ctry-q">Quick check: ${esc(b.q)}</div><div class="ctry-opts">${(b.opts || []).map((o, oi) => `<button type="button" class="ctry-opt" data-to="${oi}">${esc(o)}</button>`).join('')}</div><div class="ctry-why" hidden>${richTxt(b.why || '')}${b.say ? ` <button type="button" class="try-say-btn" data-csay="${esc(b.say)}">▶ “${esc(b.say)}”</button>` : ''}</div></div>`;
    return '';
  };
  const gfxEntry = typeof GFX !== 'undefined' && LESSON_GFX[l.id] ? LESSON_GFX[l.id]() : null;
  view.innerHTML = `<div class="lesson-view">
    <div class="lesson-head">
      <div class="row" style="justify-content:space-between"><button type="button" class="plain" id="cl-back">← All units &amp; lessons</button><span class="badge">${esc(unit?.num || '')} · Lesson ${esc(l.num)}</span></div>
      <div class="lesson-meta"><span class="lv-pill">${esc(l.level)}</span><span>~${l.mins || 6} min</span>${isDone ? '<span style="color:var(--ok)">Completed ✓</span>' : ''}</div>
      <h1>${esc(l.title)}</h1>
      <p class="lead">${esc(l.sub)}</p>
      ${l.sourceNote ? `<p class="lesson-src">${esc(l.sourceNote)}</p>` : ''}
      ${l.goals?.length ? `<div class="lesson-goals"><b>In this lesson you’ll learn</b><ul>${l.goals.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>` : ''}
    </div>
    ${gfxEntry ? gfxCard(gfxEntry[0], gfxEntry[1], gfxEntry[2], 'gfx-lesson') : ''}
    ${(l.blocks || []).map(renderBlock).join('')}
    ${l.vocab?.length ? `<div class="cblk"><h2>Key words from this lesson</h2><div class="cgloss">${l.vocab.map(([es, en, g]) => `<button type="button" class="cgloss-item" data-csay="${esc(es)}">${g ? `<i class="chip ${g}">${ART[g] || 'el/la'}</i>` : ''}<b lang="es">${esc(es)}</b><span>${esc(en)}</span></button>`).join('')}</div></div>` : ''}
    <div class="lesson-foot">
      <div class="row"><button type="button" class="btn" id="cl-done">${isDone ? 'Completed ✓' : 'Mark lesson complete (+25 XP)'}</button>${l.patterns?.[0] ? `<button type="button" class="btn alt" id="cl-drill">Drill these patterns in Play →</button>` : ''}</div>
      ${l.patterns?.length ? `<div class="lesson-pats"><span>Related drills:</span>${l.patterns.filter(id => PAT[id]).map(id => `<button type="button" class="pill" data-cp="${id}">${esc(PAT[id].title)}</button>`).join('')}</div>` : ''}
      <div class="lesson-nav">${prevL ? `<button type="button" class="btn alt" id="cl-prev">← ${esc(prevL.num)}: ${esc(prevL.title)}</button>` : '<span></span>'}${nextL ? `<button type="button" class="btn" id="cl-next">Next: ${esc(nextL.num)} ${esc(nextL.title)} →</button>` : ''}</div>
    </div>
  </div>`;
  window.scrollTo({ top: 0 });
  $('cl-back').onclick = closeCourseLesson;
  if ($('cl-prev')) $('cl-prev').onclick = () => openCourseLesson(prevL.id);
  if ($('cl-next')) $('cl-next').onclick = () => { if (!S.lessons?.[l.id]?.done) { S.lessons[l.id] = { done: true, at: NOW(), ok: S.lessons[l.id]?.ok || 0 }; addStrandMinutes(S, devId, 'i', l.mins || 5); gain(25, 4); save(); } openCourseLesson(nextL.id); };
  $('cl-done').onclick = () => {
    if (!S.lessons?.[l.id]?.done) {
      S.lessons[l.id] = { done: true, at: NOW(), ok: S.lessons[l.id]?.ok || 0 };
      S.set.onboarded = true;
      addStrandMinutes(S, devId, 'i', l.mins || 5);
      gain(25, 4); sfx.win(); save();
      toast(`Lesson ${l.num} complete! +25 XP`);
    }
    renderLesson(view, l);
  };
  if ($('cl-drill')) $('cl-drill').onclick = () => { S.set.onboarded = true; S.focus = 'p:' + l.patterns[0]; cur = null; save(); location.hash = 'play'; };
  view.onclick = e => {
    const regEl = e.target.closest('.map-reg[data-reg]');
    if (regEl) { atlasReg = regEl.dataset.reg; location.hash = 'tables'; setTimeout(() => { setSeg($('v-tables'), 'atlas'); drawTables(); $('atlas-' + atlasReg)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60); return; }
    const say = e.target.closest('[data-csay]'); if (say) return speak(say.dataset.csay, true, .92);
    const cp = e.target.closest('[data-cp]'); if (cp) return openPatternSheet(PAT[cp.dataset.cp]);
    const ds = e.target.closest('[data-dsay]'); if (ds) { const [di, li] = ds.dataset.dsay.split('-').map(Number), ln = dlgList[di]?.[li]; if (ln) speak(ln.es, true, .92, castVoice(ln.sex || 'f', esVoices(), voice)); return; }
    const de = e.target.closest('[data-den]'); if (de) { const box = view.querySelector(`[data-dlg="${de.dataset.den}"]`); const hide = box.classList.toggle('cdlg-hide'); de.textContent = hide ? 'Show English' : 'Hide English'; return; }
    const dp = e.target.closest('[data-dplay]'); if (dp) {
      stopLessonPlay?.(); const di = +dp.dataset.dplay, lines = dlgList[di] || []; let i = 0, alive = true;
      const go = () => {
        view.querySelectorAll('.cdlg-line.speaking').forEach(x => x.classList.remove('speaking'));
        if (!alive || i >= lines.length) return;
        const ln = lines[i], el = view.querySelector(`[data-dl="${di}-${i}"]`); el?.classList.add('speaking');
        speak(ln.es, true, .92, castVoice(ln.sex || 'f', esVoices(), voice), () => { i++; if (alive) speakTimer = setTimeout(go, 240); });
      };
      go(); stopLessonPlay = () => { alive = false; stopSpeech(); view.querySelectorAll('.cdlg-line.speaking').forEach(x => x.classList.remove('speaking')); }; return;
    }
    const to = e.target.closest('[data-to]'); if (to) {
      const box = to.closest('[data-try]'), b = l.blocks[+box.dataset.try], picked = b.opts[+to.dataset.to], ok = picked === b.a;
      box.querySelectorAll('.ctry-opt').forEach((x, xi) => { x.disabled = true; if (b.opts[xi] === b.a) x.classList.add('yes'); else if (x === to) x.classList.add('no'); });
      box.querySelector('.ctry-why').hidden = false;
      if (ok) { sfx.ok(); S.lessons[l.id] = { ...(S.lessons[l.id] || {}), ok: (S.lessons[l.id]?.ok || 0) + 1 }; save(); } else sfx.no();
    }
  };
}

/* ================= Patterns View (14 Worlds, 151 Patterns) ================= */
let pLv = 'All', pSt = 'All', pFind = '';
function drawPatterns() {
  const cracked = crackedCount(S);
  $('pat-sum').textContent = `${cracked} of ${PATTERNS.length} patterns cracked across ${WORLDS.length} worlds (A0–C2). Tap any pattern to practice or inspect its rule.`;
  $('pat-levels').innerHTML = ['All', ...LEVEL_ORDER].map(l => `<button type="button" class="pill${pLv === l ? ' on' : ''}" data-pl="${l}">${l}</button>`).join('');
  $('pat-status').innerHTML = ['All', 'Cracked', 'Learning', 'New'].map(l => `<button type="button" class="pill${pSt === l ? ' on' : ''}" data-ps="${l}">${l}</button>`).join('');
  $('world-jump').innerHTML = WORLDS.map(([id, title]) => `<a class="pill" href="#wd-${id}">${esc(title)}</a>`).join('');
  const q = pFind.toLowerCase();
  const match = p => (pLv === 'All' || p.level === pLv) && (pSt === 'All' || (pSt === 'Cracked' ? !!S.p[p.id]?.c : pSt === 'Learning' ? (!S.p[p.id]?.c && (S.p[p.id]?.n || 0) > 0) : !S.p[p.id]?.n)) && (!q || `${p.title} ${p.teaser} ${p.rule} ${p.hook} ${p.formula}`.toLowerCase().includes(q));
  const worldPrints = Object.fromEntries(WORLDS.map(([id], i) => [id, (i % PRINTS.length) + 1]));
  $('pat-list').innerHTML = WORLDS.map(([wid, title, desc]) => {
    const list = PATTERNS.filter(p => p.world === wid && match(p)); if (!list.length) return '';
    const done = list.filter(p => S.p[p.id]?.c).length;
    return `<section class="world" id="wd-${wid}"><div class="banner" style="background-image:${shot(worldPrints[wid], 18, stripBox(worldPrints[wid]))}"></div>
      <div class="world-head"><h2>${esc(title)}</h2><div class="row"><span class="badge">${done}/${list.length} cracked</span><button class="btn alt" type="button" data-dw="${wid}">Practice world</button></div></div>
      <p>${esc(desc)}</p><div class="quilt">${list.map(p => {
        const st = S.p[p.id], pct = st?.c ? 100 : Math.min(95, Math.round((st?.ok || 0) / 5 * 100));
        return `<button type="button" class="pat${st?.c ? ' cracked' : ''}" data-p="${p.id}"><b>${esc(p.title)}</b><small>${hl(p.teaser)}</small><div class="pat-top"><span>${p.level}</span><span>${st?.c ? 'Cracked ✓' : st?.n ? `${st.ok}/${st.n}` : 'New'}</span></div><span class="pat-bar"><i style="width:${pct}%"></i></span></button>`;
      }).join('')}</div></section>`;
  }).join('') || '<p class="lead">No patterns match that filter.</p>';
  $('pat-levels').onclick = e => { const b = e.target.closest('[data-pl]'); if (b) { pLv = b.dataset.pl; drawPatterns(); } };
  $('pat-status').onclick = e => { const b = e.target.closest('[data-ps]'); if (b) { pSt = b.dataset.ps; drawPatterns(); } };
  $('pat-find').oninput = e => { pFind = e.target.value; drawPatterns(); };
  $('pat-list').onclick = e => {
    const dw = e.target.closest('[data-dw]'); if (dw) { S.focus = 'w:' + dw.dataset.dw; cur = null; location.hash = 'play'; return; }
    const pb = e.target.closest('[data-p]'); if (pb) openPatternSheet(PAT[pb.dataset.p]);
  };
}
function openPatternSheet(p) {
  if (!p) return;
  const st = S.p[p.id] || { n: 0, ok: 0, h: '', c: 0, box: 0 };
  const acc = st.n ? Math.round(st.ok / st.n * 100) + '%' : 'New';
  const pips = Array.from({ length: 5 }, (_, i) => `<i class="${i < ones(String(st.h).slice(-5)) ? 'on' : ''}"></i>`).join('');
  const exs = [];
  for (let i = 0; i < (p.items?.length || 0) && exs.length < 4; i++) {
    const it = p.items[i];
    if (it.k === 'map') exs.push([bare(it.es), bare(it.en)]);
    else if (it.k === 'gap') { const m = it.es.match(/^(.*?)\[([^\]]+)\](.*)$/); if (m) exs.push([`${m[1]}${m[2].split('/')[0].trim()}${m[3]}`, it.en || '']); }
    else if (it.k === 'fix') exs.push([it.right, it.en || 'Corrected form']);
    else if (it.k === 'build') exs.push([it.es.replace(/_/g, ' '), it.en || '']);
    else if (it.k === 'gender') exs.push([`${it.g === 'f' ? 'la' : 'el'} ${bare(it.es)}`, it.en || '']);
    else if (it.k === 'eq') exs.push([bare(it.a), bare(it.left)]);
  }
  const rivals = typeof rivalsOf === 'function' ? rivalsOf(p.id).slice(0, 5) : [];
  const lesson = typeof COURSE_LESSONS !== 'undefined' ? COURSE_LESSONS.find(l => l.patterns?.includes(p.id)) : null;
  openSheet(`<p class="badge">${p.level} · ${esc(WORLDS.find(w => w[0] === p.world)?.[1] || '')}</p><h2 id="s-title">${esc(p.title)}</h2>
    <div class="dossier-stats"><span class="pips" role="img" aria-label="${ones(String(st.h).slice(-5))} of 5">${pips}</span><b>${st.c ? 'Cracked ✓' : st.n ? `${st.ok}/${st.n} (${acc})` : 'Not started'}</b>${st.box ? `<span>Box ${st.box}</span>` : ''}</div>
    <div class="formula">${esc(p.formula)}</div><p>${hl(p.rule)}</p>
    ${p.why ? `<div class="card-note"><b>Why Spanish works this way:</b> ${esc(p.why)}</div>` : ''}
    <p><b>Memory hook:</b> ${hl(p.hook)}</p>${p.trap ? `<p><b>Watch out:</b> ${hl(p.trap)}</p>` : ''}
    ${exs.length ? `<div class="dossier-exs">${exs.map(([es, en]) => `<button type="button" class="dossier-ex" data-pex="${esc(es)}"><div><b lang="es">${esc(es)}</b>${en ? `<br><small>${esc(en)}</small>` : ''}</div><span>▶</span></button>`).join('')}</div>` : ''}
    ${rivals.length ? `<div class="dossier-rivals"><span>Compare with:</span>${rivals.map(rid => `<button type="button" class="pill" data-prival="${rid}">${esc(PAT[rid].title)}</button>`).join('')}</div>` : ''}
    <div class="row"><button class="btn" id="ps-drill" type="button">Drill this pattern</button>${lesson ? `<button class="btn alt" id="ps-lesson" type="button">Lesson ${esc(lesson.num)} →</button>` : ''}<button class="btn alt" id="s-close" type="button">Close</button></div>`);
  $('sheet-in').querySelectorAll('[data-pex]').forEach(b => b.onclick = () => speak(b.dataset.pex, true, .92));
  $('sheet-in').querySelectorAll('[data-prival]').forEach(b => b.onclick = () => openPatternSheet(PAT[b.dataset.prival]));
  if ($('ps-lesson')) $('ps-lesson').onclick = () => { $('sheet').close(); openCourseLesson(lesson.id); };
  $('ps-drill').onclick = () => { $('sheet').close(); S.focus = 'p:' + p.id; cur = null; location.hash = 'play'; };
}

/* ================= Read View (35 Stories + 10 Books) ================= */
let rLv = 'All', openStoryId = '', openBookId = '', stopStoryPlay = null;
const storyPrint = id => { const idx = Math.max(0, STORIES.findIndex(s => s.id === id)); return (idx % PRINTS.length) + 1; };
function drawRead() {
  if (openStoryId) return drawStoryReader(STORIES.find(s => s.id === openStoryId));
  if (openBookId) return showBook($('read-view'), openBookId, bookUI());
  $('read-shelf').hidden = false; $('read-view').hidden = true;
  $('read-levels').innerHTML = ['All', ...LEVEL_ORDER, 'Books'].map(l => `<button type="button" class="pill${rLv === l ? ' on' : ''}" data-rl="${l}">${l}</button>`).join('');
  $('read-levels').onclick = e => { const b = e.target.closest('[data-rl]'); if (b) { rLv = b.dataset.rl; drawRead(); } };
  const booksHtml = (rLv === 'All' || rLv === 'Books') ? BOOKS.map(b => {
    const pr = printById(b.print) || 1;
    return `<button type="button" class="story-card" data-bk="${b.id}"><div class="art" style="background-image:${shot(pr, 16, stripBox(pr))}"><span class="art-tag art-ready">${b.lv} · ${esc(b.who)}</span></div><h3 lang="es">${esc(b.title)}</h3><p>${esc(b.en)} — ${esc(b.blurb)}</p></button>`;
  }).join('') : '';
  const storiesHtml = rLv === 'Books' ? '' : STORIES.filter(s => rLv === 'All' || s.level === rLv).map((s, i) => {
    const pr = storyPrint(s.id), done = S.stories[s.id]?.done;
    return `<button type="button" class="story-card" data-st="${s.id}"><div class="art" style="background-image:${shot(pr, done ? 20 : 12, stripBox(pr))}"><span class="art-tag${done ? '' : ' art-ready'}">${s.level}${done ? ' ✓' : ` · ${s.minutes}m`}</span></div><h3 lang="es">${esc(s.title)}</h3><p>${esc(s.summary)}</p></button>`;
  }).join('');
  $('story-grid').innerHTML = booksHtml + storiesHtml;
  $('story-grid').onclick = e => {
    const b = e.target.closest('[data-bk]'); if (b) { openToRead(null, b.dataset.bk); return; }
    const s = e.target.closest('[data-st]'); if (s) openToRead(STORIES.find(x => x.id === s.dataset.st));
  };
}
const bookUI = () => ({ S: () => S, save, speak, play: playLines, stop: stopSpeech, toast, ask: askTutor, reward: ok => { sfx[ok ? 'ok' : 'no'](); gain(ok ? 5 : 1, ok ? 1 : 0); }, gain: x => gain(x, 1), win: () => { sfx.win(); gain(25, 4); }, back: closeReading, open: id => { openBookId = id; drawRead(); } });
function openToRead(story, book = '') {
  stopStoryPlay?.(); stopSpeech();
  openStoryId = story ? story.id : ''; openBookId = book;
  $('read-shelf').hidden = true; $('read-view').hidden = false; drawStrip();
  if (story) drawStoryReader(story); else showBook($('read-view'), book, bookUI());
}
function closeReading() { stopStoryPlay?.(); stopSpeech(); openStoryId = ''; openBookId = ''; drawStrip(); drawRead(); }
const lensState = { g: false, v: false, s: false, c: false, k: false, r: false, en: false, blur: false };
function annotateSentence(sent) {
  let html = esc(sent.es).replace(WORD_RE, '<span class="sw">$&</span>');
  for (const [phrase, role] of (sent.notes || [])) {
    const cls = { m: 'hl-m', f: 'hl-f', a: 'hl-a', v2: 'hl-v2', vend: 'hl-vend', conn: 'hl-conn', subj: 'hl-subj', latam: 'hl-latam', pron: 'hl-pron', prep: 'hl-prep' }[role];
    if (!cls) continue;
    for (const piece of phrase.split('...').map(x => x.replace(/^[,;\s]+|[,;\s]+$/g, '')).filter(Boolean)) {
      const escP = esc(piece).replace(WORD_RE, '<span class="sw">$&</span>');
      html = html.replace(escP, `<span class="${cls}">${escP}</span>`);
    }
  }
  return html;
}
function drawStoryReader(st) {
  const rv = $('read-view');
  rv.innerHTML = `<button type="button" class="plain" id="rd-back">All stories</button><h1 lang="es">${esc(st.title)}</h1><p class="lead">${esc(st.summary)} (${st.level} · ${esc(st.topic)})</p>
    <div class="row tools"><button class="btn" id="rd-play" type="button">Read aloud</button><button class="btn alt" id="rd-slow" type="button">Slowly</button><button class="btn alt" id="rd-stop" type="button" hidden>Stop</button></div>
    <div class="lens-bar"><span class="lbl">Lens:</span>${[['g', 'Gender'], ['v', 'Verbs'], ['s', 'Subjunctive'], ['c', 'Pronouns/Prep'], ['k', 'Connectors'], ['r', 'LatAm'], ['en', 'English'], ['blur', 'Listen First']].map(([k, l]) => `<button type="button" class="pill${lensState[k] ? ' on' : ''}" data-ln="${k}">${l}</button>`).join('')}</div>
    <div class="story-body box" id="story-body" data-lg="${+lensState.g}" data-lv="${+lensState.v}" data-ls="${+lensState.s}" data-lc="${+lensState.c}" data-lk="${+lensState.k}" data-lr="${+lensState.r}" data-len="${+lensState.en}" data-lblur="${+lensState.blur}">
      ${st.sentences.map((ln, i) => `<div class="sent" data-s="${i}"><div class="sent-top"><div class="who">${esc(ln.by)}</div><div class="sent-de" lang="es">${annotateSentence(ln)}</div><div class="sent-acts"><button type="button" class="ico-btn play-from-btn" data-say="${i}" aria-label="Play line">▶</button><button type="button" class="ico-btn peek-btn" data-pk="${i}">EN</button></div></div><div class="sent-en">${esc(ln.en)}</div></div>`).join('')}
    </div>
    <div class="word-pop" id="rd-pop" hidden></div>
    <div class="story-pats"><span>Patterns:</span>${st.patterns.filter(id => PAT[id]).map(id => `<button type="button" class="pill" data-sp="${id}">${esc(PAT[id].title)}</button>`).join('')}</div>
    <div class="story-quiz">${st.quiz.map((q, qi) => `<div class="sq" data-qi="${qi}"><b>${esc(q.q)}</b><div class="sq-opts">${q.opts.map(o => `<button type="button" data-qo="${esc(o)}">${esc(o)}</button>`).join('')}</div><p class="sq-why" hidden>${esc(q.why)}</p></div>`).join('')}</div>`;
  $('rd-back').onclick = closeReading;
  rv.querySelectorAll('[data-ln]').forEach(b => b.onclick = () => { lensState[b.dataset.ln] = !lensState[b.dataset.ln]; drawStoryReader(st); });
  rv.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => openPatternSheet(PAT[b.dataset.sp]));
  const playAt = (start, rate) => {
    stopStoryPlay?.(); let alive = true, i = start; $('rd-stop').hidden = false;
    const go = () => {
      rv.querySelectorAll('.sent.speaking').forEach(x => x.classList.remove('speaking'));
      if (!alive || i >= st.sentences.length) { $('rd-stop').hidden = true; return; }
      const ln = st.sentences[i], el = rv.querySelector(`[data-s="${i}"]`); el?.classList.add('speaking');
      const v = castVoice(st.cast?.[ln.by]?.[0] || 'f', esVoices(), voice);
      speak(ln.es, true, rate, v, () => { i++; if (alive) speakTimer = setTimeout(go, 260); });
    };
    go(); stopStoryPlay = () => { alive = false; stopSpeech(); $('rd-stop').hidden = true; };
  };
  $('rd-play').onclick = () => playAt(0, .94); $('rd-slow').onclick = () => playAt(0, .68); $('rd-stop').onclick = () => stopStoryPlay?.();
  $('story-body').onclick = e => {
    const sb = e.target.closest('[data-say]'); if (sb) { const ln = st.sentences[+sb.dataset.say]; return speak(ln.es, true, .92, castVoice(st.cast?.[ln.by]?.[0] || 'f', esVoices(), voice)); }
    const pk = e.target.closest('[data-pk]'); if (pk) return rv.querySelector(`[data-s="${pk.dataset.pk}"]`).classList.toggle('is-peek');
    const de = e.target.closest('.sent-de'); if (de && lensState.blur) de.classList.toggle('unblurred');
    const sw = e.target.closest('.sw'); if (!sw) return;
    const raw = sw.textContent, hit = lookupWord(raw, st);
    const pop = $('rd-pop'); pop.hidden = false;
    const dispBase = hit ? (hit.g ? hit.base.replace(/^(el\/la|el|la|los|las) /i, '') : hit.base) : raw;
    pop.innerHTML = `${hit?.g ? `<i class="chip ${hit.g}">${ART[hit.g] || 'el/la'}</i>` : ''}<b lang="es">${esc(dispBase)}</b><span>${esc(hit ? hit.en : 'Tap Hear to listen.')}</span><button type="button" class="plain" id="wp-say">Hear</button><button type="button" class="plain" id="wp-x">Close</button>`;
    pop.querySelector('#wp-say').onclick = () => speak(raw, true); pop.querySelector('#wp-x').onclick = () => { pop.hidden = true; };
  };
  let qDone = 0, qOk = 0;
  rv.querySelectorAll('.sq-opts button').forEach(b => b.onclick = () => {
    const box = b.closest('.sq'), qi = +box.dataset.qi, q = st.quiz[qi], ok = b.dataset.qo === q.a;
    box.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.dataset.qo === q.a) x.classList.add('yes'); else if (x === b) x.classList.add('no'); });
    box.querySelector('.sq-why').hidden = false; qDone++; if (ok) { qOk++; sfx.ok(); } else sfx.no();
    if (qDone === st.quiz.length) { S.stories[st.id] = { done: true, score: Math.max(S.stories[st.id]?.score || 0, Math.round(qOk / qDone * 100)) }; addStrandMinutes(S, devId, 'i', st.minutes || 2); gain(15 + qOk * 5, 2); save(); toast(`Story finished: ${qOk}/${qDone}!`); }
  });
}

/* ================= Blitz View (16 Decks) ================= */
let run = null, clockT = 0;
function stopClock() { clearInterval(clockT); clockT = 0; }
function drawDecks() {
  $('blitz-menu').hidden = false; $('blitz-run').hidden = true;
  $('decks').innerHTML = DECKS.map((d, i) => {
    const pr = (i % PRINTS.length) + 1, pb = S.pb[d.id]?.s || 0;
    return `<button type="button" class="deck" data-d="${d.id}"><div class="deck-art" style="background-image:${shot(pr, 16, stripBox(pr))}"></div>${pb ? `<em>${pb}<small>best</small></em>` : ''}<div class="deck-t"><b>${esc(d.name)}</b><span>${esc(d.note)}</span></div></button>`;
  }).join('');
  $('decks').onclick = e => { const b = e.target.closest('[data-d]'); if (b) startBlitz(b.dataset.d); };
  $('blitz-fluency').onclick = () => { location.hash = 'checkup'; setTimeout(() => startFluencyUI(), 50); };
}
function startBlitz(id) {
  const deck = DECKS.find(d => d.id === id); if (!deck) return;
  $('blitz-menu').hidden = true; $('blitz-run').hidden = false; drawStrip();
  run = { deck, score: 0, left: 60, pb: S.pb[id]?.s || 0, paused: false };
  $('r-pb').textContent = run.pb || '—'; $('r-score').textContent = '0';
  const tick = () => { if (!run || run.paused) return; run.left -= 0.1; $('r-left').textContent = Math.max(0, Math.ceil(run.left)) + 's'; $('r-clock').style.transform = `scaleX(${Math.max(0, run.left / 60)})`; if (run.left <= 0) endBlitz(); };
  clockT = setInterval(tick, 100);
  const next = () => {
    if (!run) return; run.paused = false;
    const c = deck.make();
    const h = () => next();
    h.after = (st, ok) => { if (!run) return; run.paused = true; if (ok) run.score++; else run.left -= 3; $('r-score').textContent = run.score; $('r-you').style.width = Math.min(100, run.score / Math.max(10, run.pb) * 100) + '%'; };
    cur = renderCard($('bcard'), c, h);
  };
  $('b-quit').onclick = () => { stopClock(); run = null; cur = null; drawDecks(); drawStrip(); };
  next();
}
function endBlitz() {
  stopClock(); if (!run) return;
  const { deck, score, pb } = run; run = null;
  if (score > pb) S.pb[deck.id] = { s: score, t: [] };
  addStrandMinutes(S, devId, 'f', 1); gain(score * 3, Math.floor(score / 3)); save();
  $('bcard').innerHTML = `<div class="win"><h2>Time! ${score} right</h2><p>${score > pb ? 'New personal best!' : `Best: ${pb}`}</p><div class="row"><button class="btn" id="br-again" type="button">Run again</button><button class="btn alt" id="br-back" type="button">All decks</button></div></div>`;
  $('br-again').onclick = () => startBlitz(deck.id); $('br-back').onclick = () => { drawDecks(); drawStrip(); };
}

/* ================= Words View (4,500+ Words) ================= */
let wLv = 'All', wPos = 'All', wSt = 'All', wFind = '';
function openWordSheet(w) {
  const exs = getWordExamples(w), lit = typeof literalOf === 'function' ? literalOf(w) : null, saved = S.saved.w.includes(w.id);
  openSheet(`<div class="pop-word">${w.g ? `<i class="chip ${w.g}">${ART[w.g] || 'el/la'}</i>` : ''}<h2 id="s-title" lang="es">${esc(withArt(w))}</h2></div>
    <p class="lead">${esc(w.en)}${w.pl && w.pl !== '-' ? ` · Plural: <b lang="es">${esc(w.pl)}</b>` : ''}</p>
    ${w.note ? `<div class="card-note">${esc(w.note)}</div>` : ''}
    ${lit?.bits?.length ? `<div class="lit-row"><span class="lit">${lit.bits.map(([e, g]) => `<span><b>${esc(e)}</b><i>${esc(g)}</i></span>`).join('')}</span>${lit.why ? `<p class="why">${esc(lit.why)}</p>` : ''}</div>` : ''}
    ${exs.map(ex => `<div class="word-ex"><div class="word-ex-de" lang="es">${esc(ex.es)}</div><div class="word-ex-en">${esc(ex.en)}</div></div>`).join('')}
    <div class="row"><button class="btn" id="ws-say" type="button">Hear it</button><button class="btn alt" id="ws-save" type="button">${saved ? 'Unsave' : 'Save'}</button><button class="btn alt" id="s-close" type="button">Close</button></div>`);
  $('ws-say').onclick = () => speak(sayOf(w), true);
  $('ws-save').onclick = () => { S.saved.w = saved ? S.saved.w.filter(x => x !== w.id) : uniq([...S.saved.w, w.id]); save(); openWordSheet(w); };
}
function drawWords() {
  const knownN = WORDS.filter(w => (S.w[w.id]?.[0] ?? 0) >= 3).length, metN = Object.keys(S.w).length;
  $('word-sum').textContent = `${metN} met · ${knownN} known of ${WORDS.length.toLocaleString('en')} words across ${THEMES.length} themes (A0–C2).`;
  $('word-levels').innerHTML = ['All', ...LEVEL_ORDER].map(l => `<button type="button" class="pill${wLv === l ? ' on' : ''}" data-wl="${l}">${l}</button>`).join('');
  $('word-pos').innerHTML = [['All', 'All'], ['n', 'Nouns'], ['v', 'Verbs'], ['p', 'Phrases'], ['o', 'Other']].map(([k, l]) => `<button type="button" class="pill${wPos === k ? ' on' : ''}" data-wp="${k}">${l}</button>`).join('');
  $('word-status').innerHTML = ['All', 'Known', 'Learning', 'Due', 'Saved'].map(l => `<button type="button" class="pill${wSt === l ? ' on' : ''}" data-ws="${l}">${l}</button>`).join('');
  $('drill-saved-words').hidden = !S.saved.w.length;
  const q = wFind.toLowerCase(), now = NOW();
  const filt = w => (wLv === 'All' || w.level === wLv) && (wPos === 'All' || w.pos === wPos) && (wSt === 'All' || (wSt === 'Known' ? (S.w[w.id]?.[0] ?? 0) >= 3 : wSt === 'Learning' ? (!!S.w[w.id] && S.w[w.id][0] < 3) : wSt === 'Due' ? (!!S.w[w.id] && S.w[w.id][1] <= now) : S.saved.w.includes(w.id))) && (!q || `${w.es} ${w.en} ${w.note} ${w.theme}`.toLowerCase().includes(q));
  $('word-list').innerHTML = THEMES.map(t => {
    const ws = t.words.filter(filt); if (!ws.length) return '';
    const kn = ws.filter(w => (S.w[w.id]?.[0] ?? 0) >= 3).length;
    return `<details class="theme"${q ? ' open' : ''}><summary><b>${esc(t.name)}</b><span>${t.level} · ${kn}/${ws.length}</span><span class="bar"><i style="width:${Math.round(kn / ws.length * 100)}%"></i></span></summary>
      <div class="wl">${ws.slice(0, 120).map(w => { const say = sayOf(w), showExp = w.long && !SPOKEN_CLIPS.has(w.es); return `<div class="w-row"><button type="button" class="w" data-w="${esc(w.id)}"><span>${w.g ? `<i class="chip ${w.g}">${ART[w.g] || 'el/la'}</i> ` : ''}<b lang="es">${esc(w.es)}</b>${showExp ? `<small class="w-full-hint">(${esc(w.long)})</small>` : ''}${w.note ? `<small class="w-note">${esc(w.note)}</small>` : ''}</span><span class="en">${esc(w.en)}</span></button><button type="button" class="w-say" data-say="${esc(say)}" aria-label="Hear ${esc(say)}">${VOL_ICON_LOW}</button></div>`; }).join('')}</div></details>`;
  }).join('') || '<p class="lead">No words match that search.</p>';
  $('word-levels').onclick = e => { const b = e.target.closest('[data-wl]'); if (b) { wLv = b.dataset.wl; drawWords(); } };
  $('word-pos').onclick = e => { const b = e.target.closest('[data-wp]'); if (b) { wPos = b.dataset.wp; drawWords(); } };
  $('word-status').onclick = e => { const b = e.target.closest('[data-ws]'); if (b) { wSt = b.dataset.ws; drawWords(); } };
  $('find').oninput = e => { wFind = e.target.value; drawWords(); };
  $('word-list').onclick = e => { const s = e.target.closest('[data-say]'); if (s) return speak(s.dataset.say, true); const w = e.target.closest('[data-w]'); if (w && WORD[w.dataset.w]) openWordSheet(WORD[w.dataset.w]); };
  $('drill-due-words').onclick = () => { S.focus = 'due-words'; cur = null; location.hash = 'play'; };
  $('drill-gender-words').onclick = () => { S.focus = 'gender-words'; cur = null; location.hash = 'play'; };
  $('drill-saved-words').onclick = () => { S.focus = 'saved'; cur = null; location.hash = 'play'; };
}

/* ================= Tables, Verb Lab, Pronoun Stack Lab & LatAm Atlas ================= */
const labState = { verb: 'tener', det: 'def', num: 'sg', adjIdx: 1, nounIdx: 2, place: 'after', iop: 'le', dop: 'lo', pmode: 'conj', pverb: 'dar' };
let atlasReg = '';
const allVerbList = () => uniq([...Object.keys(SPECIAL_ES), ...REG_AR.map(v => v[0]), ...REG_ER.map(v => v[0]), ...REG_IR.map(v => v[0]), ...STRONG_ES.map(v => v.inf)]).sort(ABC);
function drawTables() {
  const vList = allVerbList(), v = conjugateFull(labState.verb);
  const ag = buildAgreementPhrase(labState.det, labState.num, labState.adjIdx, labState.nounIdx, labState.place);
  const ps = buildPronounStack(labState.iop, labState.dop, labState.pmode, labState.pverb);
  const isBoot = v.present && v.present[0] && v.present[3] && v.present[0].slice(0, 2) !== v.present[3].slice(0, 2) || ['querer', 'poder', 'pedir', 'jugar', 'dormir', 'sentir', 'volver', 'entender', 'pensar', 'encontrar', 'servir', 'preferir', 'empezar', 'comenzar'].includes(labState.verb);
  const tenseBox = (title, arr, labels = PRON_ES) => `<div class="tense-box"><h4>${title}</h4>${arr.map((f, i) => `<div><span>${labels[i]}</span><b lang="es">${esc(f)}</b></div>`).join('')}</div>`;
  $('lab-area').innerHTML = `<div class="labs-grid">
    <div class="lab" data-seg="verb"><div class="lab-head"><h2>Verb Lab</h2><div class="lab-verb-pick"><select id="lb-verb">${vList.map(x => `<option${x === labState.verb ? ' selected' : ''}>${x}</option>`).join('')}</select><button class="btn alt" id="lb-vsay" type="button">Hear</button></div></div>
      <div class="lab-out"><span class="badge">${esc(v.en || 'Regular verb')} · Gerund: <b lang="es">${esc(v.gerund)}</b> · Participle: <b lang="es">${esc(v.participle)}</b></span><div class="lab-phrase" lang="es">${esc(v.inf)} → ${esc(v.present[0])} / ${esc(v.preterite[0])} / ${esc(v.subjPres[0])}</div>${S.set.showVos ? `<div class="lab-sent">Rioplatense <b>vos</b>: <b lang="es">vos ${esc(v.vos)}</b> · Command: <b lang="es">¡${esc(v.impAff[1])}!</b></div>` : ''}${S.set.showVosotros ? `<div class="lab-sent">Spain passive ref. (not used in LatAm): <b>vosotros</b> uses <i>-áis / -éis / -ís</i> in present and <i>os</i> instead of <i>se</i>.</div>` : ''}</div>
      <div class="tense-grid">${tenseBox('Presente', v.present)}${tenseBox('Pretérito', v.preterite)}${tenseBox('Imperfecto', v.imperfect)}${tenseBox('Futuro', v.future)}${tenseBox('Condicional', v.conditional)}${tenseBox('Subjuntivo Pres.', v.subjPres)}${tenseBox('Subj. Imp. (-ra)', v.subjImp)}${tenseBox('Imperativo Af.', v.impAff, ['tú', 'vos', 'usted', 'nosotros', 'ustedes'])}</div>
      ${typeof GFX !== 'undefined' && isBoot ? gfxCard(`Present Tense Boot Diagram: ${labState.verb}`, 'Inside the boot shifts; nosotros stays regular', GFX.bootVerb(labState.verb, v.present)) : ''}
    </div>
    <div class="lab" data-seg="phrase"><div class="lab-head"><h2>Agreement &amp; Pronoun Stack Lab</h2></div>
      <div class="lab-out ${ag.g}"><div class="lab-phrase" lang="es">${esc(ag.full)}</div><span>${esc(ag.en)}</span><div class="lab-sent">${esc(ag.why)}</div></div>
      <div class="lab-controls">
        <div class="lab-row"><span class="lbl">Article</span>${[['def', 'el/la'], ['indef', 'un/una'], ['dem', 'este/a'], ['poss', 'mi/mis']].map(([k, l]) => `<button type="button" class="pill${labState.det === k ? ' on' : ''}" data-det="${k}">${l}</button>`).join('')}</div>
        <div class="lab-row"><span class="lbl">Number</span>${[['sg', 'Singular'], ['pl', 'Plural']].map(([k, l]) => `<button type="button" class="pill${labState.num === k ? ' on' : ''}" data-num="${k}">${l}</button>`).join('')} ${[['after', 'After noun'], ['before', 'Before noun']].map(([k, l]) => `<button type="button" class="pill${labState.place === k ? ' on' : ''}" data-plc="${k}">${l}</button>`).join('')}</div>
        <div class="lab-row"><span class="lbl">Noun</span><select id="lb-noun">${LAB_NOUNS.map((n, i) => `<option value="${i}"${i === labState.nounIdx ? ' selected' : ''}>${n.es} (${n.g})</option>`).join('')}</select><select id="lb-adj">${LAB_ADJS.map((a, i) => `<option value="${i}"${i === labState.adjIdx ? ' selected' : ''}>${a.m} (${a.en})</option>`).join('')}</select></div>
      </div>
      <div class="lab-out"><div class="pron-stack"><span class="pron-pill${ps.seFlip ? ' se' : ''}">${esc(ps.p1)}</span><span class="pron-pill">${esc(ps.p2)}</span></div><div class="lab-phrase" lang="es">${esc(ps.out)}</div><span>${esc(ps.meaning)}</span><div class="lab-sent">${esc(ps.note)}</div></div>
      <div class="lab-controls">
        <div class="lab-row"><span class="lbl">To whom</span>${['me', 'te', 'le', 'nos', 'les'].map(k => `<button type="button" class="pill${labState.iop === k ? ' on' : ''}" data-iop="${k}">${k}</button>`).join('')}</div>
        <div class="lab-row"><span class="lbl">What</span>${['lo', 'la', 'los', 'las'].map(k => `<button type="button" class="pill${labState.dop === k ? ' on' : ''}" data-dop="${k}">${k}</button>`).join('')}</div>
        <div class="lab-row"><span class="lbl">Form</span>${[['conj', 'Conjugated'], ['inf', 'Infinitive'], ['ger', 'Gerund'], ['cmd', 'Aff. Cmd'], ['neg', 'Neg. Cmd']].map(([k, l]) => `<button type="button" class="pill${labState.pmode === k ? ' on' : ''}" data-pm="${k}">${l}</button>`).join('')}</div>
      </div>
      ${typeof GFX !== 'undefined' ? gfxCard('Double Pronoun Bridge', 'le/les → se before lo/la/los/las & attached stress arc', GFX.pronounBridge()) : ''}
    </div></div>`;
  $('atlas-area').innerHTML = `${typeof GFX !== 'undefined' ? gfxCard('Interactive Latin American Dialect Map', 'Click any region to highlight its sounds, pronouns & local slang', GFX.latamMap(atlasReg), 'atlas-map-wrap') : ''}
    <div class="atlas-grid">${REGIONAL_ATLAS.map(r => `<article class="atlas-card${atlasReg === r.id ? ' is-hi' : ''}" id="atlas-${r.id}"><div class="atlas-card-head"><h3>${r.flag} ${esc(r.name)}</h3>${atlasReg === r.id ? '<span class="cunit-badge">Selected</span>' : ''}</div><div class="atlas-sub">${esc(r.city)} · You: <b>${esc(r.you)}</b></div><dl><dt>Pronunciation</dt><dd>${esc(r.sounds)}</dd><dt>Grammar quirks</dt><dd>${esc(r.grammar)}</dd></dl><div class="pair-chips">${r.vocab.map(([es, en]) => `<span class="pair-chip"><b lang="es">${esc(es)}</b><small>${esc(en)}</small></span>`).join('')}</div></article>`).join('')}</div>`;
  $('table-tabs').innerHTML = `<a href="#tb-strong" class="on">Strong Verbs (${STRONG_ES.length})</a><a href="#tb-por">Por vs Para</a><a href="#tb-ser">Ser vs Estar</a><a href="#tb-subj">Subjunctive Triggers</a>`;
  $('table-list').innerHTML = `<div class="tb on" id="tb-strong"><h2>Strong &amp; Irregular Verbs (${STRONG_ES.length})</h2><p>Click any verb to load it into the Verb Lab above.</p><div class="scroll"><table><thead><tr><th>Infinitive</th><th>Family</th><th>Present (él)</th><th>Preterite (yo)</th><th>Participle</th><th>Future</th><th>Subj. (yo)</th><th>English</th></tr></thead><tbody>${STRONG_ES.map(x => `<tr data-lv="${x.inf}"><td><b lang="es">${esc(x.inf)}</b></td><td>${esc(x.cls)}</td><td lang="es">${esc(x.stem)}</td><td lang="es">${esc(x.pret)}</td><td lang="es">${esc(x.part)}</td><td lang="es">${esc(x.fut)}</td><td lang="es">${esc(x.subj)}</td><td>${esc(x.en)}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="tb on" id="tb-por"><h2>Por vs Para</h2>${typeof GFX !== 'undefined' ? gfxCard('Spatial Metaphor: Cause/Path vs. Destination/Goal', 'Compare every core trigger side by side', GFX.porPara()) : ''}<div class="decision-lab"><div class="decision-card"><h3>POR (Cause / Means / Path)</h3><p><b>C</b>ause (por lluvia) · <b>E</b>xchange ($10 por) · <b>D</b>uration (por dos horas) · <b>T</b>hrough/around (por el parque) · <b>M</b>eans (por teléfono) · Fixed: por favor, por si acaso, por cierto, por fin.</p></div><div class="decision-card"><h3>PARA (Destination / Goal)</h3><p><b>D</b>estination (para México) · <b>R</b>ecipient (para ti) · <b>P</b>urpose (para estudiar) · <b>D</b>eadline (para el viernes) · <b>E</b>mployer (para Google) · <b>O</b>pinion (para mí) · Fixed: para colmo, no es para tanto.</p></div></div></div>
    <div class="tb on" id="tb-ser"><h2>Ser vs Estar</h2>${typeof GFX !== 'undefined' ? gfxCard('DOCTOR vs. PLACE + Meaning Flips', 'Identity & events vs. states & physical location', GFX.serEstar()) : ''}<div class="decision-lab"><div class="decision-card"><h3>SER (DOCTOR)</h3><p><b>D</b>escription · <b>O</b>ccupation · <b>C</b>haracteristic · <b>T</b>ime/Date · <b>O</b>rigin · <b>R</b>elationship · Plus location of <b>events</b> (La fiesta es aquí).</p></div><div class="decision-card"><h3>ESTAR (PLACE)</h3><p><b>P</b>osition · <b>L</b>ocation (physical!) · <b>A</b>ction (-ndo) · <b>C</b>ondition/health · <b>E</b>motion · Watch flips: listo (clever vs ready), rico (rich vs tasty), aburrido (boring vs bored).</p></div></div></div>
    <div class="tb on" id="tb-subj"><h2>Subjunctive WEIRDO &amp; ESCAPA</h2>${typeof GFX !== 'undefined' ? gfxCard('Certainty → Mood Cloud Bridge', 'Cross the trigger bridge and flip the ending vowel', GFX.subjunctiveBridge()) : ''}<div class="decision-lab"><div class="decision-card"><h3>WEIRDO (Noun Clauses)</h3><p><b>W</b>ishes (quiero que) · <b>E</b>motions (me alegra que) · <b>I</b>mpersonal (es importante que) · <b>R</b>ecommendations (te sugiero que) · <b>D</b>oubt/Denial (dudo que, no creo que) · <b>O</b>jalá.</p></div><div class="decision-card"><h3>ESCAPA (Always Subjunctive)</h3><p><b>E</b>n caso de que · <b>S</b>in que · <b>C</b>on tal de que · <b>A</b>ntes de que · <b>P</b>ara que · <b>A</b> menos que.</p></div></div></div>`;
  const aa = $('atlas-area');
  aa.onclick = e => {
    const regEl = e.target.closest('.map-reg[data-reg]'); if (!regEl) return;
    atlasReg = atlasReg === regEl.dataset.reg ? '' : regEl.dataset.reg;
    drawTables();
    if (atlasReg) $('atlas-' + atlasReg)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  aa.onkeydown = e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const regEl = e.target.closest('.map-reg[data-reg]'); if (!regEl) return;
    e.preventDefault(); atlasReg = regEl.dataset.reg; drawTables();
    $('atlas-' + atlasReg)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  const la = $('lab-area');
  la.querySelector('#lb-verb').onchange = e => { labState.verb = e.target.value; drawTables(); };
  la.querySelector('#lb-vsay').onclick = () => speak(`${v.inf} — ${v.present[0]}, ${v.preterite[0]}, ${v.subjPres[0]}`, true);
  la.querySelector('#lb-noun').onchange = e => { labState.nounIdx = +e.target.value; drawTables(); };
  la.querySelector('#lb-adj').onchange = e => { labState.adjIdx = +e.target.value; drawTables(); };
  la.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.det) labState.det = b.dataset.det;
    else if (b.dataset.num) labState.num = b.dataset.num;
    else if (b.dataset.plc) labState.place = b.dataset.plc;
    else if (b.dataset.iop) labState.iop = b.dataset.iop;
    else if (b.dataset.dop) labState.dop = b.dataset.dop;
    else if (b.dataset.pm) labState.pmode = b.dataset.pm;
    else return;
    drawTables();
  };
  $('table-list').querySelector('#tb-strong').onclick = e => { const tr = e.target.closest('[data-lv]'); if (tr) { labState.verb = tr.dataset.lv; setSeg($('v-tables'), 'verb'); drawTables(); } };
  setSeg($('v-tables'));
}

/* ================= Progress View ================= */
function drawProgress() {
  const sSum = strandSummary(S), knownW = WORDS.filter(w => (S.w[w.id]?.[0] ?? 0) >= 3).length, acc = S.ans ? Math.round(S.ok / S.ans * 100) : 0;
  const weak = Object.entries(S.conf || {}).map(([t, v]) => ({ t, rate: Math.round((1 - (v.miss || 0) / Math.max(1, v.n || 1)) * 100), n: v.n || 0 })).filter(x => x.n >= 3).sort((a, b) => a.rate - b.rate);
  const vList = esVoices();
  $('stats').innerHTML = `<div class="nums" data-seg="now"><div class="month"><b>${knownInAMonth(S)}</b>still known in a month</div><div><b>${crackedCount(S)}/${PATTERNS.length}</b>patterns</div><div><b>${knownW}</b>known words</div><div><b>${acc}%</b>accuracy</div><div><b>${S.xp.toLocaleString('en')}</b>XP</div></div>
    <div class="two" data-seg="now">
      <div class="prog-card"><h2>CEFR Progress (A0–C2)</h2>${LEVEL_ORDER.map(lv => { const st = levelWordStats(S, lv); return `<div class="lv"><b>${lv}</b><span class="bar" style="flex:1"><i style="width:${Math.round(st.known / Math.max(1, st.total) * 100)}%"></i></span><small>${st.known}/${st.total} words</small></div>`; }).join('')}</div>
      <div class="prog-card"><h2>Weekly 4-Strand Balance</h2><div class="gfx-donut-wrap">${typeof GFX !== 'undefined' ? GFX.strandDonut(sSum.pct) : ''}<div class="strand-bars">${[['l', 'Language'], ['i', 'Input'], ['o', 'Output'], ['f', 'Fluency']].map(([k, lbl]) => `<div class="strand-row"><b>${lbl}</b><span class="strand-track"><i style="width:${sSum.pct[k]}%"></i></span><span>${sSum.totals[k]}m (${sSum.pct[k]}%)</span></div>`).join('')}</div></div><p class="fine">${esc(sSum.tip)}</p></div>
    </div>
    <div class="two" data-seg="practice">
      <div class="prog-card"><h2>Accuracy by Topic</h2>${weak.length ? weak.map(x => `<button type="button" class="radar-row" data-tag="${x.t}"><b>${esc(x.t)}</b><span class="bar"><i style="width:${x.rate}%"></i></span><span>${x.rate}% (${x.n})</span></button>`).join('') : '<p class="fine">Answer a few cards to see your topic breakdown.</p>'}</div>
      <div class="prog-card"><h2>Confusion Pairs</h2>${Object.keys(S.pairs).length ? `<div class="pair-chips">${Object.entries(S.pairs).sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, v]) => `<span class="pair-chip">${esc(k)}<small>×${v}</small></span>`).join('')}</div>` : '<p class="fine">No confusion pairs logged yet.</p>'}</div>
    </div>
    <div class="prog-card wide" data-seg="prints"><h2>Latin American Woodblock Collection (24 Editions)</h2><div class="collector-grid">${Array.from({ length: TOTAL_EDITIONS }, (_, i) => {
      const seed = i + 1, { print } = getPrintMeta(seed), base = PRINTS[i % PRINTS.length], open = isOpen(base, crackedCount(S));
      const done = S.posters.includes(seed) || seed === S.seed;
      return `<button type="button" class="col-item${seed === activePrintSeed() ? ' active' : ''}${open ? '' : ' locked'}" data-pr="${seed}"><img alt="${esc(print.title)}" src="${printShot(seed, open ? (done ? 20 : 12) : 0, '0 0 400 500')}"><div class="col-meta"><b>${esc(print.title)}</b><small>${open ? (seed > PRINTS.length ? 'Ed. ' + (Math.floor(i / PRINTS.length) + 1) : 'Open') : `Need ${base.need}`}</small></div></button>`;
    }).join('')}</div></div>
    <div class="prog-card wide" data-seg="set"><h2>Settings</h2>
      <div class="set"><div><b>Latin American Region / Voice</b><small>Tunes speech recognition and TTS accent preference</small></div><select id="st-region">${REGIONS.map(([k, l]) => `<option value="${k}"${S.set.region === k ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
      <div class="set"><div><b>Voice</b><small>${vList.length ? 'Choose a browser voice or keep Auto (uses cloud TTS fallback if needed)' : 'Using Camino Español cloud voice for your selected region'}</small></div><div class="voice-row">${vList.length ? `<select id="st-voice"><option value="">Auto (best LatAm)</option>${vList.map(v => `<option value="${esc(v.name)}"${S.set.voiceName === v.name ? ' selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select>` : ''}<button type="button" id="st-vtest">Test</button></div></div>
      <div class="set"><div><b>Next card</b><small>Auto-advance after a right answer once you have read it and audio finishes. Wrong answers always wait.</small></div><button type="button" id="st-auto" aria-pressed="${S.set.auto}">${S.set.auto ? 'By itself' : 'Wait for me'}</button></div>
      <div class="set"><div><b>Show Rioplatense <i>vos</i> forms</b><small>Displays voseo in the Verb Lab</small></div><button type="button" id="st-vos" aria-pressed="${S.set.showVos}">${S.set.showVos ? 'On' : 'Off'}</button></div>
      <div class="set"><div><b>Show Spain <i>vosotros</i> note</b><small>Passive reference only — LatAm uses <i>ustedes</i></small></div><button type="button" id="st-vosotros" aria-pressed="${S.set.showVosotros}">${S.set.showVosotros ? 'On' : 'Off'}</button></div>
      <div class="set"><div><b>Daily Goal</b><small>Cards per daily run</small></div><div class="row">${[15, 30, 50, 100].map(g => `<button type="button" class="pill${S.set.goal === g ? ' on' : ''}" data-gl="${g}">${g}</button>`).join('')}</div></div>
      <div class="set"><div><b>Typing Mode</b><small>How often cards ask you to type full Spanish</small></div><div class="row">${['off', 'normal', 'more'].map(m => `<button type="button" class="pill${S.set.typeMode === m ? ' on' : ''}" data-tm="${m}">${m}</button>`).join('')}</div></div>
      <div class="set"><div><b>Volume</b><small>Chimes and Spanish voice</small></div><div class="vol-row"><input id="st-vol" type="range" min="0" max="100" value="${S.set.vol}"><span class="vol-pct">${S.set.vol}%</span></div></div>
      <div class="set"><div><b>Slow Speech</b><small>Reads Spanish at 0.72× speed</small></div><button type="button" id="st-slow" aria-pressed="${S.set.slow}">${S.set.slow ? 'On' : 'Off'}</button></div>
      <div class="set"><div><b>Theme</b></div><div class="row">${['auto', 'light', 'dark'].map(t => `<button type="button" class="pill${S.set.theme === t ? ' on' : ''}" data-th="${t}">${t}</button>`).join('')}</div></div>
      <div class="set"><div><b>Reset Local Progress</b><small>Clears saved progress on this browser</small></div><button type="button" id="st-reset">Reset</button></div>
    </div>`;
  const st = $('stats');
  st.querySelectorAll('[data-tag]').forEach(b => b.onclick = () => { S.focus = 'tag:' + b.dataset.tag; cur = null; location.hash = 'play'; });
  st.querySelectorAll('[data-pr]').forEach(b => b.onclick = () => openPrint(+b.dataset.pr));
  st.querySelector('#st-region').onchange = e => { S.set.region = e.target.value; findVoice(); save(); toast(`Voice region set to ${e.target.value}`); };
  if (st.querySelector('#st-voice')) st.querySelector('#st-voice').onchange = e => { S.set.voiceName = e.target.value; findVoice(); save(); };
  st.querySelector('#st-vtest').onclick = () => speak('Hola, ¿cómo estás hoy?', true);
  st.querySelector('#st-auto').onclick = () => { S.set.auto = !S.set.auto; save(); drawProgress(); };
  st.querySelector('#st-vos').onclick = () => { S.set.showVos = !S.set.showVos; save(); drawProgress(); };
  st.querySelector('#st-vosotros').onclick = () => { S.set.showVosotros = !S.set.showVosotros; save(); drawProgress(); };
  st.querySelectorAll('[data-gl]').forEach(b => b.onclick = () => { S.set.goal = +b.dataset.gl; save(); drawProgress(); hud(); });
  st.querySelectorAll('[data-tm]').forEach(b => b.onclick = () => { S.set.typeMode = b.dataset.tm; S.set.type = b.dataset.tm !== 'off'; save(); drawProgress(); });
  st.querySelector('#st-vol').oninput = e => { S.set.vol = +e.target.value; st.querySelector('.vol-pct').textContent = S.set.vol + '%'; applyTheme(); save(); };
  st.querySelector('#st-slow').onclick = () => { S.set.slow = !S.set.slow; save(); drawProgress(); };
  st.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { S.set.theme = b.dataset.th; applyTheme(); save(); drawProgress(); });
  st.querySelector('#st-reset').onclick = () => { if (confirm('Reset all Camino Español progress on this device?')) { S = fresh(); save(); refresh(); toast('Progress reset.'); } };
  setSeg($('v-progress'));
}

/* ================= Checkup View (C-Tests, EIT, Cold Transfer, Placement, Boss Exams, Fluency) ================= */
function drawCheckup() {
  const cs = checkupStats(S);
  $('ck-area').innerHTML = `<div data-seg="hub">
    <div class="ck-metrics"><div class="ck-metric"><b>Stage ${cs.stage}/7</b><span>Measured SLA stage</span></div><div class="ck-metric"><b>${cs.lastCt ? cs.lastCt.pct + '%' : '—'}</b><span>Last C-Test</span></div><div class="ck-metric"><b>${cs.lastEit ? cs.lastEit.avg + '/4' : '—'}</b><span>Last Audio EIT</span></div><div class="ck-metric"><b>${cs.passedBoss.length ? cs.passedBoss.join(', ') : 'None'}</b><span>Boss Exams Passed</span></div></div>
    <div class="ck-grid">
      <div class="ck-card"><h3>Adaptive Placement</h3><p>Short C-Test + Audio EIT to pinpoint your real A0–C2 starting floor.</p><div class="row"><button class="btn" id="ck-place" type="button">Start Placement</button></div></div>
      <div class="ck-card"><h3>C-Test (18 Passages)</h3><p>20 unseen word-halves from A1 to C2 — tests real grammar &amp; vocab transfer.</p><div class="row"><select id="ck-ctlv">${['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(l => `<option>${l}</option>`).join('')}</select><button class="btn" id="ck-ct" type="button">Run C-Test</button></div></div>
      <div class="ck-card"><h3>Audio EIT (7 Stages)</h3><p>42 Pienemann-staged Spanish sentences — listen, hold in memory, repeat.</p><div class="row"><button class="btn" id="ck-eit" type="button">Start EIT</button></div></div>
      <div class="ck-card"><h3>Cold Transfer Audit</h3><p>Blind unseen recall across words &amp; patterns you already studied — zero hints.</p><div class="row"><button class="btn" id="ck-cold" type="button">Run Cold Audit</button></div></div>
      <div class="ck-card"><h3>4/3/2 Fluency Sprint</h3><p>Repeat one topic faster each round (90s → 60s → 45s) speaking or typing.</p><div class="row"><button class="btn" id="ck-fl" type="button">Start Sprint</button></div></div>
    </div>
    <div class="ck-boss"><h2>CEFR Boss Exams</h2><div class="row">${['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(lv => `<button type="button" class="btn alt" data-bs="${lv}">${lv}${cs.passedBoss.includes(lv) ? ' ✓' : ''}</button>`).join('')}</div></div>
    <details class="ext-audio"><summary>Recommended Latin American Listening Resources</summary>${NATIVE_AUDIO_LINKS.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener"><b>${esc(l.name)} <span class="reg-tag">${esc(l.level)}</span></b><small>${esc(l.note)}</small></a>`).join('')}</details>
  </div>
  <div data-seg="history" class="ck-hist">${S.checkups.length ? [...S.checkups].reverse().map(c => `<div class="ck-hrow"><b>${esc(c.kind.toUpperCase())}</b><span>${esc(c.level || '')}</span><span>${esc(c.summary || '')}</span><small>${new Date(c.at).toLocaleDateString()}</small></div>`).join('') : '<p class="lead">No checkups recorded yet.</p>'}</div>`;
  $('ck-place').onclick = startAdaptivePlacementUI;
  $('ck-ct').onclick = () => startCTestUI($('ck-ctlv').value);
  $('ck-eit').onclick = startEITUI;
  $('ck-cold').onclick = startColdAuditUI;
  $('ck-fl').onclick = startFluencyUI;
  $('ck-area').querySelectorAll('[data-bs]').forEach(b => b.onclick = () => startBossExamUI(b.dataset.bs));
  setSeg($('v-checkup'));
}
function startCTestUI(lv) {
  const pool = CTEST_PASSAGES.filter(p => p.level === lv), passage = any(pool.length ? pool : CTEST_PASSAGES), ct = makeCTest(passage, { gaps: 20 });
  $('ck-area').innerHTML = `<div class="ck-run"><div class="ck-head"><h2>${esc(passage.title)} (${lv})</h2><button class="plain" id="ct-back" type="button">Back</button></div>
    <div class="ctest-box" lang="es">${ct.tokens.map(tok => tok.gap ? `<span class="cgap"><b>${esc(tok.gap.head)}</b><input data-g="${tok.gap.idx}" style="--w:${Math.max(3, tok.gap.tail.length + 1)}ch" autocomplete="off" spellcheck="false"></span>` : esc(tok.t)).join('')}</div>
    ${accentBar()}<div class="row"><button class="btn" id="ct-sub" type="button">Grade C-Test</button></div><div id="ct-res"></div></div>`;
  $('ct-back').onclick = drawCheckup;
  const firstIn = $('ck-area').querySelector('[data-g]'); wireAccentBar($('ck-area'), firstIn);
  $('ct-sub').onclick = () => {
    const vals = ct.gaps.map(g => $('ck-area').querySelector(`[data-g="${g.idx}"]`)?.value || ''), res = gradeCTest(ct, vals);
    res.items.forEach(it => { const el = $('ck-area').querySelector(`[data-g="${it.idx}"]`); if (el) { el.disabled = true; el.classList.add(it.ok ? 'is-ok' : 'is-no'); if (!it.ok) el.insertAdjacentHTML('afterend', `<span class="cgap-fix">${esc(it.want)}</span>`); } });
    S.checkups.push({ kind: 'ctest', level: lv, pct: res.pct, summary: `${res.ok}/${res.total} (${res.pct}%)`, at: NOW() }); addStrandMinutes(S, devId, 'i', 3); save();
    $('ct-res').innerHTML = `<div class="card-note"><b>Score: ${res.ok}/${res.total} (${res.pct}%)</b></div>`;
  };
}
function startEITUI() {
  const items = pickEIT(S, { countPerStage: 1 }); let i = 0; const res = [];
  const show = () => {
    if (i >= items.length) {
      const m = measureStage(res); S.stage = m.stage; S.stageAt = NOW();
      S.checkups.push({ kind: 'eit', level: `Stage ${m.stage}`, avg: m.avg, summary: `Stage ${m.stage}/7 · avg ${m.avg}/4`, at: NOW() }); save();
      $('ck-area').innerHTML = `<div class="ck-run"><h2>Measured Stage ${m.stage} of 7 (avg ${m.avg}/4)</h2><div class="eit-list">${res.map(r => `<div class="eit-row ${r.score >= 3 ? 'pass' : r.score >= 2 ? 'warn' : 'fail'}"><span class="eit-stage">S${r.stage}</span><div><b lang="es">${esc(r.expected)}</b><br><small>${esc(r.got || '—')}</small></div><b>${r.score}/4</b></div>`).join('')}</div><button class="btn" id="eit-done" type="button">Done</button></div>`;
      $('eit-done').onclick = drawCheckup; return;
    }
    const it = items[i];
    $('ck-area').innerHTML = `<div class="ck-run"><p class="ask"><span>Item ${i + 1} of ${items.length}</span><span>Stage ${it.stage} · ${it.level}</span></p>
      <div class="row"><button class="btn" id="ei-play" type="button">Play sentence</button><button class="plain" id="ei-back" type="button">Back</button></div>
      <form class="typed long" id="ei-f"><input id="ei-in" lang="es" placeholder="Repeat exactly what you heard…" autocomplete="off"><button class="btn" type="submit">Next</button></form>${accentBar()}</div>`;
    wireAccentBar($('ck-area'), $('ei-in'));
    $('ei-back').onclick = drawCheckup;
    $('ei-play').onclick = () => speakHVPT(it.es, it.level, i);
    $('ei-f').onsubmit = e => { e.preventDefault(); res.push({ stage: it.stage, ...scoreEIT(it, $('ei-in').value) }); i++; show(); };
    speakHVPT(it.es, it.level, i);
  };
  show();
}
function startAdaptivePlacementUI() {
  $('ck-area').innerHTML = `<div class="ck-run"><div class="ck-head"><h2>Adaptive Placement</h2><button class="plain" id="ap-back" type="button">Back</button></div>
    <p class="lead">Pick your best guess to start — you’ll take a 20-gap C-Test followed by a short Audio EIT so your floor matches real production.</p>
    <div class="row">${['A1', 'A2', 'B1', 'B2', 'C1'].map(lv => `<button type="button" class="btn alt" data-ap="${lv}">${lv}</button>`).join('')}</div></div>`;
  $('ap-back').onclick = drawCheckup;
  $('ck-area').querySelectorAll('[data-ap]').forEach(b => b.onclick = () => {
    const lv = b.dataset.ap;
    const passage = CTEST_PASSAGES.find(p => p.level === lv) || CTEST_PASSAGES[0], ct = makeCTest(passage, { gaps: 20 });
    $('ck-area').innerHTML = `<div class="ck-run"><div class="ck-head"><h2>Step 1/2: ${esc(passage.title)} (${lv})</h2><button class="plain" id="ap-x" type="button">Cancel</button></div>
      <div class="ctest-box" lang="es">${ct.tokens.map(tok => tok.gap ? `<span class="cgap"><b>${esc(tok.gap.head)}</b><input data-g="${tok.gap.idx}" style="--w:${Math.max(3, tok.gap.tail.length + 1)}ch" autocomplete="off" spellcheck="false"></span>` : esc(tok.t)).join('')}</div>
      ${accentBar()}<div class="row"><button class="btn" id="ap-sub" type="button">Next: Audio EIT</button></div></div>`;
    $('ap-x').onclick = drawCheckup; wireAccentBar($('ck-area'), $('ck-area').querySelector('[data-g]'));
    $('ap-sub').onclick = () => {
      const ctRes = gradeCTest(ct, ct.gaps.map(g => $('ck-area').querySelector(`[data-g="${g.idx}"]`)?.value || ''));
      const stageList = [1, 2, 3, 4, 5, 6, 7], items = pickEIT(S, { stages: stageList, countPerStage: 1 });
      let i = 0; const eitRes = [];
      const next = () => {
        if (i >= items.length) {
          const p = scoreAdaptivePlacement([{ level: lv, pct: ctRes.pct }], eitRes);
          S.wordFloor = p.level; S.stage = p.stage; S.stageAt = NOW();
          S.checkups.push({ kind: 'placement', level: p.level, pct: p.ctestPct, avg: p.eitAvg, summary: `Placed at ${p.level} · C-Test ${p.ctestPct}% · EIT ${p.eitAvg}/4`, at: NOW() });
          save(); toast(`Placed at ${p.level}!`); drawCheckup(); return;
        }
        const it = items[i];
        $('ck-area').innerHTML = `<div class="ck-run"><p class="ask"><span>Step 2/2: Audio EIT (${i + 1}/${items.length})</span><span>Stage ${it.stage}</span></p>
          <div class="row"><button class="btn" id="ap-play" type="button">Play</button><button class="plain" id="ap-skip" type="button">Skip remaining</button></div>
          <form class="typed long" id="ap-f"><input id="ap-in" lang="es" placeholder="Type what you heard…" autocomplete="off"><button class="btn" type="submit">Next</button></form>${accentBar()}</div>`;
        wireAccentBar($('ck-area'), $('ap-in')); $('ap-play').onclick = () => speakHVPT(it.es, it.level, i);
        $('ap-skip').onclick = () => { i = items.length; next(); };
        $('ap-f').onsubmit = e => { e.preventDefault(); eitRes.push({ stage: it.stage, ...scoreEIT(it, $('ap-in').value) }); i++; next(); };
        speakHVPT(it.es, it.level, i);
      };
      next();
    };
  });
}
function startColdAuditUI() {
  const elig = coldEligibility(S);
  if (!elig.ready) { toast('Study at least 6 words or patterns for 2–3 days before running a Cold Transfer Audit.'); return; }
  const targets = sampleColdProbe(S, { count: 12 }), outcomes = []; let idx = 0;
  const runNext = () => {
    if (idx >= targets.length) {
      const tr = recordTransfer(S, outcomes, NOW()), okN = outcomes.filter(o => o.ok).length;
      S.checkups.push({ kind: 'cold', level: S.wordFloor, pct: Math.round(okN / outcomes.length * 100), summary: `${okN}/${outcomes.length} blind recall (gap ${Math.round(tr.gap * 100)}%)`, at: NOW() });
      save();
      $('ck-area').innerHTML = `<div class="ck-run"><h2>Cold Audit Complete: ${okN}/${outcomes.length}</h2><p class="lead">Predicted vs actual recall gap: ${Math.round(tr.gap * 100)}%. Scheduler fit tuned to ${S.fit}×.</p><button class="btn" id="ca-done" type="button">Done</button></div>`;
      $('ca-done').onclick = drawCheckup; return;
    }
    const c = coldProbeCard(S, targets[idx]);
    $('ck-area').innerHTML = `<div class="ck-run"><p class="ask"><span>Cold Audit ${idx + 1}/${targets.length}</span><span>Zero hints</span></p><div class="card" id="ca-card"></div></div>`;
    renderCard($('ca-card'), c, (st, ok) => { outcomes.push({ ok, pred: c.pred }); idx++; runNext(); });
  };
  runNext();
}
function startBossExamUI(lv) {
  const exam = buildBossExam(S, lv);
  $('ck-area').innerHTML = `<div class="ck-run"><div class="ck-head"><h2>${lv} Boss Exam — Step 1/3: C-Test</h2><button class="plain" id="bs-x" type="button">Cancel</button></div>
    <p class="lead">${esc(exam.ctest.title)}</p>
    <div class="ctest-box" lang="es">${exam.ctest.tokens.map(tok => tok.gap ? `<span class="cgap"><b>${esc(tok.gap.head)}</b><input data-g="${tok.gap.idx}" style="--w:${Math.max(3, tok.gap.tail.length + 1)}ch" autocomplete="off" spellcheck="false"></span>` : esc(tok.t)).join('')}</div>
    ${accentBar()}<div class="row"><button class="btn" id="bs-next" type="button">Next: Audio EIT</button></div></div>`;
  $('bs-x').onclick = drawCheckup; wireAccentBar($('ck-area'), $('ck-area').querySelector('[data-g]'));
  $('bs-next').onclick = () => {
    const ctRes = gradeCTest(exam.ctest, exam.ctest.gaps.map(g => $('ck-area').querySelector(`[data-g="${g.idx}"]`)?.value || ''));
    let ei = 0; const eitRes = [];
    const runProbes = () => {
      if (!exam.probes.length) return finish(-1);
      let pi = 0, pOk = 0;
      const stepP = () => {
        if (pi >= exam.probes.length) return finish(Math.round(pOk / exam.probes.length * 100));
        const c = coldProbeCard(S, exam.probes[pi]);
        $('ck-area').innerHTML = `<div class="ck-run"><p class="ask"><span>${lv} Boss — Step 3/3: Recall Probe ${pi + 1}/${exam.probes.length}</span><span>No hints</span></p><div class="card" id="bs-card"></div></div>`;
        renderCard($('bs-card'), c, (st, ok) => { if (ok) pOk++; pi++; stepP(); });
      };
      stepP();
    };
    const finish = probePct => {
      const m = measureStage(eitRes), verdict = scoreBossExam(lv, { ctestPct: ctRes.pct, eitAvg: m.avg, probePct, missedTags: ctRes.missedTags, stage: m.stage });
      S.checkups.push({ kind: 'boss', level: lv, passed: verdict.passed, pct: ctRes.pct, avg: m.avg, summary: `${verdict.passed ? 'PASSED' : 'Retry'} · CT ${ctRes.pct}% · EIT ${m.avg}/4${probePct >= 0 ? ` · Recall ${probePct}%` : ''}`, at: NOW() });
      save();
      $('ck-area').innerHTML = `<div class="ck-run"><h2>${verdict.passed ? `¡${lv} Boss Exam Passed!` : `${lv} Boss Exam — Keep Practicing`}</h2>
        <div class="ck-metrics"><div class="ck-metric"><b>${ctRes.pct}%</b><span>C-Test (need ${verdict.minCT}%)</span></div><div class="ck-metric"><b>${m.avg}/4</b><span>Audio EIT (need ${verdict.minEIT})</span></div><div class="ck-metric"><b>${probePct >= 0 ? probePct + '%' : 'N/A'}</b><span>Recall (need ${verdict.minProbe}%)</span></div></div>
        ${verdict.weak ? `<p class="lead">Focus area to sharpen next: <b>${esc(verdict.weak)}</b></p>` : ''}
        <button class="btn" id="bs-done" type="button">Done</button></div>`;
      $('bs-done').onclick = drawCheckup;
    };
    const stepE = () => {
      if (ei >= exam.eitItems.length) return runProbes();
      const it = exam.eitItems[ei];
      $('ck-area').innerHTML = `<div class="ck-run"><p class="ask"><span>${lv} Boss — Step 2/3: Audio EIT ${ei + 1}/${exam.eitItems.length}</span><span>Stage ${it.stage}</span></p>
        <div class="row"><button class="btn" id="bse-play" type="button">Play</button></div>
        <form class="typed long" id="bse-f"><input id="bse-in" lang="es" placeholder="Type what you heard…" autocomplete="off"><button class="btn" type="submit">Next</button></form>${accentBar()}</div>`;
      wireAccentBar($('ck-area'), $('bse-in')); $('bse-play').onclick = () => speakHVPT(it.es, it.level, ei);
      $('bse-f').onsubmit = e => { e.preventDefault(); eitRes.push({ stage: it.stage, ...scoreEIT(it, $('bse-in').value) }); ei++; stepE(); };
      speakHVPT(it.es, it.level, ei);
    };
    stepE();
  };
}
function startFluencyUI() {
  const pr = any(FLUENCY_PROMPTS.filter(p => LEVEL_IDX[p.level] <= Math.max(2, LEVEL_IDX[S.wordFloor] + 1)));
  mountFluencySprint($('ck-area'), { ...pr, speechLang: speechLocale(), askTutor, onSaveOwn: (es, en) => { keepOwn(S, es, en); save(); }, onFinish: ({ bestWpm, totalMins }) => { S.fluency.bestWpm = Math.max(S.fluency.bestWpm, bestWpm); S.fluency.runs++; S.fluency.lastAt = NOW(); addStrandMinutes(S, devId, 'f', totalMins); save(); drawCheckup(); }, onClose: drawCheckup });
}

/* ================= Routing, Global Shortcuts & Init ================= */
let viewNow = '';
const VIEW_NAMES = { course: 'Course', play: 'Play', patterns: 'Patterns', read: 'Read', blitz: 'Blitz', words: 'Words', casual: 'Casual', texting: 'Texting', tables: 'Tables & Atlas', progress: 'Progress', checkup: 'Checkup' };
const VIEWS = { course: drawCourse, play: enterPlay, patterns: drawPatterns, read: drawRead, blitz: drawDecks, words: drawWords, casual: () => drawCasual({ $, speak, voices: esVoices, getVoice: () => voice, openWord: openWordSheet, drill: f => { S.focus = f; cur = null; location.hash = 'play'; } }), texting: () => drawTexting({ $, speak, voices: esVoices, getVoice: () => voice, toast }), tables: drawTables, progress: drawProgress, checkup: drawCheckup };
function refresh() { hud(); drawPrint(); drawStrip(); if (VIEWS[viewNow] && viewNow !== 'play') VIEWS[viewNow](); }
function route() {
  const h = location.hash.slice(1) || 'course', v = VIEWS[h] ? h : 'course', from = viewNow;
  if (from && from !== v) { stopChat(); stopStoryPlay?.(); stopLessonPlay?.(); stopClock(); }
  viewNow = v; HOST.view = v;
  document.querySelectorAll('#nav a, #bnav a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + v));
  document.querySelectorAll('#nav span').forEach(sp => sp.classList.toggle('on', !!sp.querySelector('[aria-current]')));
  const grp = GROUPS.find(g => g.includes(v)) || GROUPS[0];
  $('page-title').innerHTML = grp.map(x => `<a href="#${x}"${x === v ? ' aria-current="page"' : ''}>${VIEW_NAMES[x]}</a>`).join('');
  slideTo(from, v); drawStrip(); VIEWS[v]();
}
HOST.running = () => !!run; HOST.draw = v => VIEWS[v]?.(); HOST.route = route;
addEventListener('hashchange', route);
$('theme-btn').onclick = () => { S.set.theme = isDarkNow() ? 'light' : 'dark'; applyTheme(); save(); };
$('mute').onclick = () => { S.set.sound = !S.set.sound; applyTheme(); save(); };
$('sync-btn').onclick = () => canCloud ? syncPull(false) : toast('Progress saves automatically in this browser.');
$('hint-btn').onclick = () => { if (!cur?.card) return; cur.helped = true; const h = getHint(cur.card, PAT[cur.card.src?.id]); $('hint-box').hidden = false; $('hint-box').innerHTML = `<b>Hint:</b> ${esc(h.text)}${h.rule ? `<br><small>${hl(h.rule)}</small>` : ''}`; };
$('rule').onclick = () => { if (cur?.card?.src?.t === 'p') openPatternSheet(PAT[cur.card.src.id]); else toast('Open Patterns to inspect rules.'); };
$('bm-btn').onclick = () => { const c = cur?.card; if (!c?.src) return; const arr = c.src.t === 'p' ? 'p' : 'w'; S.saved[arr] = S.saved[arr].includes(c.src.id) ? S.saved[arr].filter(x => x !== c.src.id) : uniq([...S.saved[arr], c.src.id]); save(); drawMeta(c); };
$('help-btn').onclick = () => openSheet(`<h2 id="s-title">Shortcuts</h2><div class="keys"><kbd>1–4</kbd><span>Answer / tile</span><kbd>Space / Enter</kbd><span>Next card</span><kbd>H</kbd><span>Hint</span><kbd>E</kbd><span>Pattern rule</span><kbd>B</kbd><span>Save/bookmark</span><kbd>R</kbd><span>Hear Spanish</span><kbd>S</kbd><span>Slow audio</span><kbd>Backspace</kbd><span>Undo tile</span></div><button class="btn alt" id="s-close" type="button">Close</button>`);
$('mb-place').onclick = () => { $('legend').hidden = true; location.hash = 'checkup'; setTimeout(startAdaptivePlacementUI, 50); };
$('lg-close').onclick = () => { $('legend').hidden = true; };
addEventListener('keydown', e => {
  if (e.target.matches('input,textarea,select') || $('sheet').open) return;
  if (e.key === '?') return $('help-btn').click();
  if (viewNow !== 'play' && !(viewNow === 'blitz' && run)) return;
  if (!cur) return;
  if (cur.done && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); cur.next?.(); return; }
  if (!cur.done && /^[1-9]$/.test(e.key)) { const i = +e.key - 1; if (cur.card?.kind === 'build') cur.put?.(i); else cur.choose?.(i); }
  if (!cur.done && e.key === 'Backspace' && cur.card?.kind === 'build') { e.preventDefault(); cur.undo?.(); }
  if (e.key.toLowerCase() === 'r' && cur.card?.say) speak(cur.card.say, true);
  if (e.key.toLowerCase() === 's' && cur.card?.say) speak(cur.card.say, true, .66);
  if (e.key.toLowerCase() === 'h' && viewNow === 'play') $('hint-btn').click();
  if (e.key.toLowerCase() === 'e' && viewNow === 'play') $('rule').click();
  if (e.key.toLowerCase() === 'b' && viewNow === 'play') $('bm-btn').click();
});

if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('./sw.js').catch(() => { });
if (canCloud) {
  document.addEventListener('visibilitychange', () => { if (document.hidden && syncDirty) syncPush(true); else if (!document.hidden && NOW() - lastSyncedAt > 60000) syncPull(true); });
  addEventListener('pagehide', () => { if (syncDirty) syncPush(true); });
  addEventListener('online', () => { if (syncDirty) syncPush(false); else syncPull(true); });
}
applyTheme(); hud(); drawPrint(); route(); if (canCloud) syncPull(true);
}
