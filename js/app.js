// The interface: state, smart scheduling, cloud sync, Read Studio, Grammar Labs, and all seven views.
{
const $ = id => document.getElementById(id);
const NOW = () => Date.now();
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/* ================= State (v3: words carry a memory strength; v1 and v2 saves still load) ================= */
const KEY = 'german-speedrun';
const DEV_STORE = 'german-speedrun-dev-id';
const KNOWN_TAGS = new Set([...PATTERNS.map(p => p.tag).filter(Boolean), 'vocab', 'gender', 'plural']);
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

const fresh = () => ({
  v: 3, at: 0, xp: 0, ans: 0, ok: 0, combo: 0, best: 0, from: 0,
  days: {}, newDays: {}, dev: {}, daily: null,
  p: {}, w: {}, conf: {}, stories: {},
  s: {}, own: {}, made: {}, books: {}, // sentences, your own ones, what you have written about, your place in each book
  saved: { p: [], w: [] },
  misses: {}, pairs: {},
  grace: { used: [], shields: 0 },
  wordFloor: 'A1',
  seed: 1, fill: 0, ink: 0, posters: [], pb: {},
  fit: 1, rw: '',
  set: { sound: true, voice: true, voiceName: '', slow: false, type: true, typeMode: 'normal', speak: true, newWords: 0, speed: 1, theme: 'auto', goal: 30, vol: 70, onboarded: false, pinPrint: 0, dailyBook: false },
  focus: '', mode: 'daily',
});
const NEW_WORDS = [0, 4, 6, 8, 12, 16, 20];
const num = (v, d = 0) => Number.isFinite(+v) ? Math.max(0, +v) : d;
const validFocus = f => typeof f === 'string' && (
  (f.startsWith('p:') && PAT[f.slice(2)]) ||
  (f.startsWith('t:') && THEMES[f.slice(2)]) ||
  (f.startsWith('w:') && WORLDS.some(x => x[0] === f.slice(2))) ||
  (f.startsWith('tag:') && KNOWN_TAGS.has(f.slice(4))) ||
  (f.startsWith('cg:') && CASUAL_GROUPS.some(g => g[0] === f.slice(3))) ||
  ['casual', 'due-words', 'gender-words', 'leech-words', 'saved', 'traps', 'blitz-miss'].includes(f)
);
/* Older saves counted six landscapes in three editions. Two more came along, so later prints get a new number. */
const moveSeed = (seed, old) => { if (!old || seed <= 6) return seed; const at = (seed - 1) % 18; return Math.floor((seed - 1) / 18) * TOTAL_EDITIONS + Math.floor(at / 6) * PRINTS.length + at % 6 + 1; };
function clean(o) {
  const s = fresh(); if (!o || typeof o !== 'object') return s;
  for (const k of ['at', 'xp', 'ans', 'ok', 'combo', 'best', 'from', 'seed', 'fill']) s[k] = Math.floor(num(o[k], s[k]));
  const old = num(o.v) < 3;
  s.from %= ROUTE.length; s.fill %= 20; s.seed = moveSeed(s.seed || 1, old); s.ink = num(o.ink) >= 1 ? 1 : 0;
  s.fit = o.fit > 0 ? hold(+o.fit, .4, 3) : 1; s.rw = String(o.rw || '').replace(/[^01]/g, '').slice(-40);
  for (const [k, v] of Object.entries(o.days || {})) if (/^\d{4}-\d\d-\d\d$/.test(k)) s.days[k] = num(v);
  for (const [k, v] of Object.entries(o.newDays || {})) if (/^\d{4}-\d\d-\d\d$/.test(k)) s.newDays[k] = num(v);
  for (const [did, dv] of Object.entries(o.dev || {})) {
    if (!dv || typeof dv !== 'object') continue;
    const out = { ans: Math.floor(num(dv.ans)), ok: Math.floor(num(dv.ok)), xp: Math.floor(num(dv.xp)), printOk: Math.floor(num(dv.printOk)), days: {}, newDays: {}, p: {}, conf: {} };
    for (const [dk, n] of Object.entries(dv.days || {})) if (/^\d{4}-\d\d-\d\d$/.test(dk)) out.days[dk] = Math.floor(num(n));
    for (const [dk, n] of Object.entries(dv.newDays || {})) if (/^\d{4}-\d\d-\d\d$/.test(dk)) out.newDays[dk] = Math.floor(num(n));
    for (const [pid, pv] of Object.entries(dv.p || {})) if (PAT[pid] && pv) out.p[pid] = { n: Math.floor(num(pv.n)), ok: Math.floor(num(pv.ok)) };
    for (const [tk, cv] of Object.entries(dv.conf || {})) if (cv) out.conf[tk] = { n: Math.floor(num(cv.n)), miss: Math.floor(num(cv.miss)) };
    s.dev[String(did).slice(0, 24)] = out;
  }
  if (o.daily && typeof o.daily === 'object' && /^\d{4}-\d\d-\d\d$/.test(o.daily.day || '')) {
    s.daily = {
      day: o.daily.day,
      stage: DAILY_STAGES.includes(o.daily.stage) ? o.daily.stage : 'review',
      reviewDone: Math.floor(num(o.daily.reviewDone)),
      reviewTarget: Math.floor(num(o.daily.reviewTarget)),
      newDone: Math.floor(num(o.daily.newDone)),
      newTarget: Math.floor(num(o.daily.newTarget)),
      ...Object.fromEntries(['talkDone', 'talkTarget', 'makeDone', 'makeTarget'].map(k => [k, Math.floor(num(o.daily[k]))])),
      storyId: typeof o.daily.storyId === 'string' && STORIES.some(x => x.id === o.daily.storyId) ? o.daily.storyId : '',
      storyDone: !!o.daily.storyDone,
      book: BOOK[o.daily.book] ? o.daily.book : '',
      storyScore: Math.floor(num(o.daily.storyScore)),
      n: Math.floor(num(o.daily.n)),
      ok: Math.floor(num(o.daily.ok)),
      xp: Math.floor(num(o.daily.xp)),
      base: Math.floor(num(o.daily.base)),
      newWordIds: Array.isArray(o.daily.newWordIds) ? uniq(o.daily.newWordIds.filter(id => WORD[id])).slice(0, 60) : [],
      crackedIds: Array.isArray(o.daily.crackedIds) ? uniq(o.daily.crackedIds.filter(id => PAT[id])).slice(0, 40) : [],
    };
  }
  if (s.daily && s.daily.stage !== 'done' && !s.daily.talkTarget) s.daily = null; // a run started before there were sentences in it: plan it again
  for (const [k, v] of Object.entries(o.own || {})) if (/^[a-z0-9]{1,10}$/.test(k) && v && typeof v === 'object') {
    if (v.gone) s.own[k] = { gone: 1, at: num(v.at) };
    else if (typeof v.de === 'string' && typeof v.en === 'string' && v.de && v.en) s.own[k] = { de: v.de.slice(0, 300), en: v.en.slice(0, 300), at: num(v.at) };
  }
  for (const [k, v] of Object.entries(o.s || {})) if (Array.isArray(v) && sentItem(s, k)) {
    s.s[k] = [Math.min(7, Math.floor(num(v[0]))), num(v[1]), num(v[2]), Math.floor(num(v[3])), num(v[4]), Math.min(10, num(v[5]))];
    if (k[0] === 'b') s.s[k][6] = Math.min(SENT[k].x.steps.length, Math.floor(num(v[6])));
  }
  for (const [k, v] of Object.entries(o.made || {})) if (MAKES.some(m => m.id === k) || (k.startsWith('w:') && WORD[k.slice(2)])) s.made[k] = num(v);
  for (const [k, v] of Object.entries(o.books || {})) if (/^[a-z0-9-]{1,40}$/.test(k) && Array.isArray(v)) s.books[k] = [0, 1, 2].map(i => Math.floor(num(v[i])));
  for (const [k, v] of Object.entries(o.p || {})) if (PAT[k] && v) s.p[k] = { n: num(v.n), ok: num(v.ok), h: String(v.h || '').replace(/[^01]/g, '').slice(-10), c: num(v.c), t: num(v.t), box: Math.min(6, num(v.box)), due: num(v.due), q: Math.min(9, num(v.q)) };
  for (const [k, v] of Object.entries(o.w || {})) if (WORD[k] && Array.isArray(v)) {
    s.w[k] = [Math.min(7, Math.floor(num(v[0]))), num(v[1]), num(v[2]), Math.floor(num(v[3])), ...(v.length > 4 ? [num(v[4]), Math.min(10, num(v[5]))] : [])];
  }
  for (const [k, v] of Object.entries(o.conf || {})) if (v && typeof v === 'object') s.conf[k] = { n: num(v.n), miss: num(v.miss), r: String(v.r || '').replace(/[^01]/g, '').slice(-16) };
  for (const [k, v] of Object.entries(o.stories || {})) if (v && typeof v === 'object') s.stories[k] = { done: !!v.done, score: num(v.score) };
  if (o.saved && typeof o.saved === 'object') {
    s.saved.p = Array.isArray(o.saved.p) ? uniq(o.saved.p.filter(id => PAT[id])).slice(0, 200) : [];
    s.saved.w = Array.isArray(o.saved.w) ? uniq(o.saved.w.filter(id => WORD[id])).slice(0, 400) : [];
  }
  for (const [k, v] of Object.entries(o.misses || {})) {
    if (v && typeof v === 'object' && num(v.m) > 0) {
      s.misses[k] = { m: Math.min(999, Math.floor(num(v.m))), ok: Math.min(5, Math.floor(num(v.ok))), at: num(v.at), tag: typeof v.tag === 'string' ? v.tag : 'vocab', label: String(v.label || '').slice(0, 48) };
    }
  }
  for (const [k, v] of Object.entries(o.pairs || {})) if (typeof k === 'string' && k.includes(' ↔ ') && num(v) > 0) s.pairs[k.slice(0, 40)] = Math.min(999, Math.floor(num(v)));
  if (Array.isArray(o.posters)) s.posters = o.posters.map(x => moveSeed(Math.floor(num(x)), old)).slice(-400);
  if (o.grace && typeof o.grace === 'object') {
    s.grace.used = Array.isArray(o.grace.used) ? uniq(o.grace.used.filter(k => /^\d{4}-\d\d-\d\d$/.test(k))).slice(-90) : [];
    s.grace.shields = Math.min(3, Math.floor(num(o.grace.shields)));
  } else if (s.posters.length > 0) {
    s.grace.shields = Math.min(2, s.posters.length);
  }
  s.wordFloor = LEVEL_ORDER.includes(o.wordFloor) ? o.wordFloor : 'A1';
  for (const d of DECKS) { const b = o.pb?.[d.id]; if (b) s.pb[d.id] = { s: num(b.s), t: Array.isArray(b.t) ? b.t.map(x => num(x)).slice(0, 200) : [] }; }
  for (const k of ['sound', 'voice', 'slow', 'type', 'speak', 'onboarded']) if (typeof o.set?.[k] === 'boolean') s.set[k] = o.set[k];
  s.set.typeMode = ['off', 'normal', 'more'].includes(o.set?.typeMode) ? o.set.typeMode : (o.set?.type === false ? 'off' : 'normal');
  s.set.type = s.set.typeMode !== 'off';
  s.set.newWords = NEW_WORDS.includes(o.set?.newWords) && !(old && o.set.newWords === 6) ? o.set.newWords : 0; // 6 was the old default, 0 follows how well it is going
  s.set.voiceName = typeof o.set?.voiceName === 'string' ? o.set.voiceName.slice(0, 120) : '';
  s.set.speed = [0, 1, 2].includes(o.set?.speed) ? o.set.speed : 1;
  s.set.theme = ['auto', 'light', 'dark'].includes(o.set?.theme) ? o.set.theme : 'auto';
  s.set.goal = [15, 30, 50, 100].includes(o.set?.goal) ? o.set.goal : 30;
  s.set.vol = Number.isFinite(+o.set?.vol) ? Math.max(0, Math.min(100, Math.round(+o.set.vol))) : 70;
  s.set.dailyBook = o.set?.dailyBook === true;
  s.set.pinPrint = Math.max(0, Math.min(TOTAL_EDITIONS, moveSeed(Math.floor(num(o.set?.pinPrint)), old)));
  s.focus = validFocus(o.focus) && o.focus !== 'blitz-miss' ? o.focus : '';
  s.mode = ['daily', 'mix', 'talk', 'write', 'review', 'new', 'weak'].includes(o.mode) ? o.mode : 'daily';
  if (!isOpen(PRINTS[(s.seed - 1) % TOTAL_EDITIONS % PRINTS.length], crackedCount(s))) s.seed = nextSeed(s); // adding two devices up can land on a locked landscape
  hydrateBaseDev(s);
  return s;
}
function merge(a, b) {
  const m = mergeStates(a, b);
  // Preserve app-specific collections (saved, misses, grace, wordFloor)
  for (const x of [a, b]) {
    for (const k in x.misses) {
      if (!m.misses[k] || x.misses[k].at > m.misses[k].at || (x.misses[k].at === m.misses[k].at && x.misses[k].m > m.misses[k].m)) m.misses[k] = { ...x.misses[k] };
    }
  }
  m.saved = {
    p: uniq([...(a.saved?.p || []), ...(b.saved?.p || [])]).slice(0, 200),
    w: uniq([...(a.saved?.w || []), ...(b.saved?.w || [])]).slice(0, 400),
  };
  m.grace = {
    used: uniq([...(a.grace?.used || []), ...(b.grace?.used || [])]).slice(-90),
    shields: Math.max(a.grace?.shields || 0, b.grace?.shields || 0),
  };
  m.wordFloor = LEVEL_ORDER.indexOf(a.wordFloor) >= LEVEL_ORDER.indexOf(b.wordFloor) ? a.wordFloor : b.wordFloor;
  return clean(m);
}
function recordDevAnswer({ ok, xpGain = 0, day = dayKey(), isNewWord = false, patId = '', tag = '', colours = 0 }) {
  const d = ensureDevSlot(S, devId);
  d.ans++;
  if (ok) d.ok++;
  if (xpGain > 0) d.xp += xpGain;
  d.printOk += colours;
  d.days[day] = (d.days[day] || 0) + 1;
  if (isNewWord) d.newDays[day] = (d.newDays[day] || 0) + 1;
  if (patId) {
    d.p[patId] ||= { n: 0, ok: 0 };
    d.p[patId].n++;
    if (ok) d.p[patId].ok++;
  }
  if (tag) {
    d.conf[tag] ||= { n: 0, miss: 0 };
    d.conf[tag].n++;
    if (!ok) d.conf[tag].miss++;
  }
}
function recordDevXp(xpGain) {
  if (xpGain > 0) ensureDevSlot(S, devId).xp += xpGain;
}

/* ================= Blitz decks (11 decks) ================= */
const isArt = c => c.opts?.length === 3 && c.opts[0] === 'der' && c.a.length === 3 && c.ask.startsWith('der');
/* Article and gender-world cards keep their meaning and explanation visible after a right answer. */
const holds = c => isArt(c) || (c.src.t === 'p' && PAT[c.src.id].world === 'gender');
/* Consistent reading-based auto-advance delay for right answers in Play mode. */
function nextDelay(back, card, willSpeak, speed) {
  if (speed >= 2) return 0;
  const text = ['.sol', '.note', '.back-ex', '.why']
    .map(sel => back?.querySelector(sel)?.textContent || '')
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = text ? text.split(' ').length : 0;
  const fast = speed === 0;
  const readMs = fast ? 600 + words * 100 : 1000 + words * 210;
  const audioMs = willSpeak && canHear()
    ? (card.say || '').length * (fast ? 40 : 60) + (fast ? 200 : 400)
    : 0;
  const minMs = fast ? 850 : 1500;
  const maxMs = fast ? 2800 : card.src.t === 's' && card.why ? 9000 : 5500; // a sentence with a note takes longer to read
  return Math.max(minMs, Math.min(maxMs, Math.max(readMs, audioMs)));
}
const fromPats = f => { const l = PATTERNS.filter(f); return () => patternCard(any(l.length ? l : PATTERNS)); };
const hasNonBuild = p => p.gen || p.items.some(x => x.k !== 'build');
function pickBlitzCard(list) {
  const safe = list.filter(hasNonBuild);
  const pool = safe.length ? safe : PATTERNS.filter(hasNonBuild);
  const p = any(pool);
  for (let i = 0; i < 20; i++) {
    const c = patternCard(p);
    if (c.kind !== 'build') return c;
  }
  const idx = p.items.findIndex(x => x.k !== 'build');
  return patternCard(p, idx >= 0 ? idx : 0);
}
const DECKS = [
  { id: 'art', name: 'der die das', note: 'Three buttons. Pure reflex.', make() { const l = WORDS.filter(w => ART[w.g] && w.level < 'B2'); if (Math.random() < .5) return wordCard(any(l), 1, { forceMode: 'art' }); return patternCard(any(PATTERNS.filter(p => p.world === 'gender' && p.id !== 'g11'))); } },
  { id: 'dec', name: 'Decoder', note: 'Read German words you were never taught.', make: fromPats(p => p.world === 'decode') },
  { id: 'wrd', name: 'Words', note: 'The words you have met, plus the first 250.', make() { const l = WORDS.filter((w, i) => i < 250 || S.w[w.id]); return wordCard(any(l), any([0, 1]), { tap: true }); } },
  { id: 'cas-de', name: 'Casual German', note: 'Sweet talk, slang and what people really say.', make: () => wordCard(any(CASUAL), any([0, 1]), { tap: true }) },
  { id: 'txt', name: 'Texting', note: 'vllt, hdl, kp: read German texts at full speed.', make: () => wordCard(any(groupWords('text')), any([0, 0, 1]), { tap: true }) },
  { id: 'vrb', name: 'Verbs', note: 'Endings, vowel changes, modals & dual prefixes.', make: fromPats(p => p.world === 'verbs') },
  { id: 'cas', name: 'Case endings', note: 'den, dem, des, prepositions and every adjective ending.', make: fromPats(p => p.world === 'cases' && !['c12', 'c13', 'c15'].includes(p.id)) },
  { id: 'ord', name: 'Word order', note: 'V2, brackets, weil/dass, connectors & traps.', make: () => pickBlitzCard(PATTERNS.filter(p => p.world === 'order' || p.id === 'x17')) },
  { id: 'str', name: 'Strong verbs', note: 'All irregular vowel families & lone wolves.', make: fromPats(p => ['s1', 's2', 's3', 's4', 's5', 's6', 't5', 't9'].includes(p.id)) },
  { id: 'num', name: 'Numbers and clocks', note: '48 or 84? Halb vier? 24-hour schedules.', make: fromPats(p => p.world === 'num') },
  { id: 'adv', name: 'B2 / C1 Gauntlet', note: 'Passive, Konjunktiv, traps, academic German.', make: () => pickBlitzCard(PATTERNS.filter(p => ['B2', 'C1'].includes(p.level))) },
  { id: 'wk', name: 'Weak spots', note: 'Rapid fire from your lowest-accuracy patterns.', make: () => { const l = Object.keys(S.p).filter(id => S.p[id].n >= 3 && ones(S.p[id].h) / Math.max(1, S.p[id].h.length) < .85).map(id => PAT[id]); return pickBlitzCard(l.length ? l : PATTERNS); } },
  { id: 'any', name: 'Everything', note: 'All 126 patterns and words, shuffled.', make() { if (Math.random() < .32) return wordCard(any(WORDS.slice(0, 700)), any([0, 1]), { tap: true }); return pickBlitzCard(PATTERNS); } },
];

/* ================= Local Storage + Single-Owner Vercel Private Blob Cloud Save ================= */
let S = fresh(), saveOk = true;
try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch { }

const canCloud = /^https?:$/.test(location.protocol);
let syncState = canCloud ? 'idle' : 'local'; // local | idle | busy | synced | error
let syncTimer = 0, syncBusy = false, syncDirty = false, lastSyncedAt = 0;

function updateSyncHud() {
  const b = $('sync-btn');
  if (!b) return;
  b.classList.remove('is-ok', 'is-busy', 'is-err');
  if (!canCloud) { b.textContent = 'This device'; b.title = 'Progress is saved in this browser'; return; }
  if (syncState === 'busy') { b.textContent = 'Saving'; b.classList.add('is-busy'); }
  else if (syncState === 'synced') { b.textContent = 'Saved'; b.classList.add('is-ok'); b.title = 'Progress saved automatically across all your devices'; }
  else if (syncState === 'error') { b.textContent = 'Offline'; b.classList.add('is-err'); b.title = 'Could not reach the cloud. Saved on this device.'; }
  else { b.textContent = 'Cloud'; b.title = 'Cloud save ready'; }
}

async function syncPull(silent = true) {
  if (!canCloud) return false;
  syncState = 'busy'; updateSyncHud();
  try {
    const res = await fetch('/api/progress', { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    let needsPush = false;
    if (json.found && json.data) {
      const beforeAns = S.ans, beforeOnb = S.set.onboarded, remote = clean(json.data);
      S = merge(S, remote);
      applyGraceIfNeeded(true);
      findVoice();
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { }
      if (S.ans > remote.ans || (S.set.onboarded && !remote.set.onboarded)) needsPush = true;
      if (S.ans !== beforeAns || S.set.onboarded !== beforeOnb || Object.keys(remote.p).length || Object.keys(remote.w).length) refresh();
    } else if (S.ans > 0 || S.set.onboarded || Object.keys(S.p).length || Object.keys(S.w).length) {
      needsPush = true;
    }
    syncState = 'synced'; lastSyncedAt = NOW(); updateSyncHud();
    if (needsPush) syncPush(false);
    if (!silent) toast(json.found ? 'Synced with cloud' : 'Cloud save ready');
    return true;
  } catch {
    syncState = 'error'; updateSyncHud();
    if (!silent) toast('Could not reach the cloud. Saved on this device.');
    return false;
  }
}

async function syncPush(useBeacon = false, reset = false) {
  clearTimeout(syncTimer); syncTimer = 0;
  if (!canCloud) return;
  if (useBeacon && !reset && navigator.sendBeacon) {
    try {
      const blob = new Blob([JSON.stringify({ data: S })], { type: 'application/json' });
      if (navigator.sendBeacon('/api/progress', blob)) { syncDirty = false; return; } // it refuses more than 64 KB; then save the normal way
    } catch { }
  }
  if (syncBusy && !reset) { syncDirty = true; return; }
  syncBusy = true; syncDirty = false; syncState = 'busy'; updateSyncHud();
  try {
    const res = await fetch('/api/progress', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reset ? { data: S, reset: true } : { data: S }),
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    if (!reset) {
      try {
        const json = await res.json();
        if (json?.data && typeof json.data === 'object') {
          const before = S.ans;
          S = merge(S, clean(json.data));
          try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { }
          if (S.ans !== before) { hud(); drawPrint(false); }
        }
      } catch { }
    }
    syncState = 'synced'; lastSyncedAt = NOW();
  } catch {
    syncState = 'error'; syncDirty = true;
  } finally {
    syncBusy = false; updateSyncHud();
    if (syncDirty && syncState !== 'error') syncTimer = setTimeout(() => syncPush(false), 3000);
  }
}

const THEME_ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
const THEME_ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
const darkMQ = matchMedia('(prefers-color-scheme:dark)');
const isDarkNow = () => S.set.theme === 'dark' || (S.set.theme === 'auto' && darkMQ.matches);
function applyTheme() {
  if (S.set.theme === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = S.set.theme;
  const dark = isDarkNow();
  const tb = $('theme-btn');
  if (tb) {
    tb.innerHTML = dark ? THEME_ICON_SUN : THEME_ICON_MOON;
    tb.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    tb.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = dark ? (getComputedStyle(document.documentElement).getPropertyValue('--night').trim() || '#1c1a3b') : '#ffffff';
}
darkMQ.addEventListener('change', applyTheme);
function save() {
  S.at = NOW(); staleViews();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { saveOk = false; }
  if (canCloud) {
    syncDirty = true;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => syncPush(false), 1500);
  }
}
addEventListener('visibilitychange', () => {
  if (document.hidden && syncDirty) syncPush(true);
  else if (!document.hidden && canCloud && NOW() - lastSyncedAt > 20000) syncPull(true);
});
addEventListener('pagehide', () => { if (syncDirty) syncPush(true); });
addEventListener('online', () => {
  if (!canCloud) return;
  if (syncDirty) syncPush(false);
  else if (syncState === 'error') syncPull(true);
});

/* ================= Sound, Volume & Voice ================= */
let ac;
const VOL_ICON_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg>';
const VOL_ICON_LOW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>';
const VOL_ICON_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6M16 9l6 6"/></svg>';
const volScale = () => (!S.set.sound || S.set.vol <= 0) ? 0 : S.set.vol / 100;
function tone(f, at = 0, len = .12, type = 'triangle', vol = .1) {
  const sc = volScale();
  if (sc <= 0) return;
  try {
    ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(Math.max(.0002, vol * sc), t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
  } catch { }
}
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const sfx = {
  ok: n => { tone(392 * 2 ** (SCALE[Math.min(n, SCALE.length - 1)] / 12), 0, .14, 'triangle', .1); tone(587 * 2 ** (Math.min(n, 4) / 24), .06, .16, 'sine', .07); },
  no: () => { tone(190, 0, .14, 'sawtooth', .06); tone(140, .11, .2, 'sawtooth', .06); },
  win: () => [0, 4, 7, 12, 16].forEach((n, i) => tone(392 * 2 ** (n / 12), i * .08, .28, 'triangle', .1)),
};
let voice = null;
const deVoices = () => (window.speechSynthesis?.getVoices() || []).filter(v => /^de/i.test(v.lang));
const findVoice = () => {
  const l = deVoices();
  voice = l.find(v => /google|natural|premium|enhanced/i.test(v.name)) || l[0] || null;
};
if (window.speechSynthesis) {
  findVoice();
  speechSynthesis.addEventListener?.('voiceschanged', () => {
    findVoice();
    if (viewNow === 'progress') drawProgress();
  });
}
const canHear = () => !!voice && S.set.sound && S.set.voice && S.set.vol > 0;
/* Which voice reads line i of a story: each person in the cast keeps their own. */
const lineVoice = (story, i) => castVoice(story.cast[story.sentences[i].by][0], deVoices(), voice);
function speak(text, asked = false, rate = null, as = null) {
  text = String(text || '').replace(/\s*\.\.\./g, '').replace(/ \/ /g, ', ').replace(/·/g, '');
  if (!text) return;
  if (voice) {
    if (!asked && !canHear()) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = as?.voice || voice; u.lang = u.voice.lang; u.pitch = as?.pitch ?? 1; u.rate = rate ?? (S.set.slow ? 0.7 : 0.95);
    u.volume = S.set.vol > 0 ? S.set.vol / 100 : (asked ? 0.4 : 0);
    speechSynthesis.speak(u);
  } else if (asked) toast('No German voice is installed on this device.');
}

/* ================= Prints: the landscape on the press, and the page inked to match ================= */
const phone = app; // the phone layout, see shell.js
const shot = (seed, n, box) => `url("${printShot(seed, n, box)}")`;
/* A wide frame shows more landscape at the sides; a narrow one crops them. Never the top or bottom. */
const fitPrint = () => { const w = $('print-wrap'), g = w.firstElementChild; if (g && !phone.matches) g.setAttribute('preserveAspectRatio', w.clientWidth / w.clientHeight > .8 ? 'xMidYMid meet' : 'xMidYMid slice'); };
const frame = new ResizeObserver(fitPrint); frame.observe($('print-wrap'));
const activePrintSeed = () => S.set.pinPrint || S.seed;
function drawPrint(fresh = 0) {
  const showSeed = activePrintSeed(), showFill = S.set.pinPrint ? 20 : S.fill;
  const { print } = getPrintMeta(showSeed), root = document.documentElement.style;
  root.setProperty('--night', print.inks.night); root.setProperty('--sun', print.accent);
  fresh = S.set.pinPrint ? 0 : +fresh;
  $('print-wrap').innerHTML = renderPrintSvg(showSeed, showFill, fresh, 'main', phone.matches ? stripBox(showSeed, 560, 190) : undefined);
  fitPrint(); const printed = Math.min(20, S.fill + S.ink / 2); $('st-print').textContent = `${Math.floor(printed)}${printed % 1 ? '½' : ''} of 20 colours`; $('print-name').textContent = print.title;
  if ($('print-sub')) $('print-sub').textContent = print.subtitle;
  $('inks').innerHTML = blockColours(showSeed).map((c, i) => `<i${i < showFill ? ` style="background:${c}"` : ''}${i < showFill && i >= showFill - fresh ? ' class="fresh"' : !S.set.pinPrint && i === showFill && S.ink ? ` class="half" style="--c:${c}"` : ''} title="Colour ${i + 1} of 20${i < showFill ? ' (printed)' : ''}"></i>`).join('');
  $('inks').setAttribute('aria-label', `${showFill} of 20 colours printed`);
  applyTheme();
}
function openCurrentPrint() {
  const showSeed = activePrintSeed(), showFill = S.set.pinPrint ? 20 : S.fill;
  const { print } = getPrintMeta(showSeed);
  openSheet(`<img class="full-print" alt="" src="${printShot(showSeed, showFill, '0 0 400 500')}"><h2 id="s-title">${esc(print.title)}</h2><p class="lead">${esc(print.subtitle)}. ${S.set.pinPrint ? 'Pinned theme.' : `${S.fill} of 20 colours printed.`}</p>
    <div class="row"><button class="btn" id="cp-prog" type="button">View collection</button><button class="btn alt" id="s-close" type="button">Close</button></div>`, 0);
  $('cp-prog').onclick = () => { $('sheet').close(); location.hash = 'progress'; };
}
$('print-wrap').onclick = openCurrentPrint;
$('print-wrap').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCurrentPrint(); } };
phone.addEventListener('change', () => drawPrint());
function drawStrip() {
  const on = !['play', 'patterns'].includes(viewNow) && !(viewNow === 'blitz' && run);
  $('strip').hidden = !on;
  const showSeed = activePrintSeed();
  if (on) $('strip').style.backgroundImage = openStoryId && viewNow === 'read' ? shot(storyPrint(openStoryId), S.stories[openStoryId]?.done ? 20 : 11, stripBox(storyPrint(openStoryId))) : openBookId && viewNow === 'read' ? shot(bookPrint(openBookId), 14, stripBox(bookPrint(openBookId))) : shot(showSeed, S.set.pinPrint ? 20 : Math.max(S.fill, 12), stripBox(showSeed));
}
function openSheet(html, seed = activePrintSeed(), n = S.set.pinPrint ? 20 : Math.max(S.fill, 12)) {
  $('sheet-in').innerHTML = html; $('sheet-art').hidden = !seed; if (seed) $('sheet-art').style.backgroundImage = shot(seed, n, stripBox(seed, 760, 130));
  const d = $('sheet'); if (!d.open) d.showModal(); d.scrollTop = $('sheet-in').scrollTop = 0; if ($('s-close')) $('s-close').onclick = () => d.close();
}
function openPrint(seed) {
  const { print } = getPrintMeta(seed);
  const pinned = S.set.pinPrint === seed;
  openSheet(`<img class="full-print" alt="" src="${printShot(seed, 20, '0 0 400 500')}"><h2 id="s-title">${esc(print.title)}</h2><p class="lead">${esc(print.subtitle)}</p>
    <div class="row"><button class="btn" id="dl-png" type="button">Download PNG</button><button class="btn alt" id="dl-svg" type="button">Download SVG</button><button class="btn alt" id="pin-print" type="button">${pinned ? 'Auto-rotate theme' : 'Use as theme'}</button><button class="btn alt" id="s-close" type="button">Close</button></div>`, 0);
  $('pin-print').onclick = () => {
    S.set.pinPrint = pinned ? 0 : seed;
    save(); drawPrint(false); drawStrip(); openPrint(seed);
    toast(pinned ? 'Themes now rotate with each print' : `Using ${print.title} as your theme`);
  };
  $('dl-svg').onclick = () => {
    const blob = new Blob([renderPrintSvg(seed, 20)], { type: 'image/svg+xml' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `german-speedrun-${print.id}.svg`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 500);
  };
  $('dl-png').onclick = () => {
    const svgText = renderPrintSvg(seed, 20).replace('<svg ', '<svg width="1200" height="1500" ');
    const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 1200; canvas.height = 1500;
        canvas.getContext('2d').drawImage(img, 0, 0, 1200, 1500);
        canvas.toBlob(blob => {
          if (!blob) return toast('Could not export PNG on this browser.');
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = `german-speedrun-${print.id}.png`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 500);
        }, 'image/png');
      } catch {
        toast('Could not export PNG — try Download SVG.');
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.onerror = () => { URL.revokeObjectURL(url); toast('Could not export PNG — try Download SVG.'); };
    img.src = url;
  };
}

/* ================= Smart Scheduling & SRS ================= */
const HOUR = 36e5;
const pst = id => S.p[id] ||= { n: 0, ok: 0, h: '', c: 0, t: 0, box: 0, due: 0 };
const ones = h => [...h].filter(x => x === '1').length;
const strength = id => { const s = S.p[id]; if (!s?.c) return 0; const good = ones(s.h) / Math.max(1, s.h.length); return s.ok >= 35 && good >= .9 ? 3 : s.ok >= 15 && good >= .8 ? 2 : 1; };
const duePatterns = () => { const now = NOW(); return Object.keys(S.p).filter(id => S.p[id].c && (S.p[id].due || 0) <= now); };
const dueWords = () => { const now = NOW(); return WORDS.filter(w => S.w[w.id] && S.w[w.id][1] <= now); };
const dueCount = () => duePatterns().length + dueWords().length + dueSents(S).length;
const leechWords = () => WORDS.filter(w => { const ws = S.w[w.id]; return ws && (ws[3] || 0) >= 2 && ws[0] < 3; }).sort((a, b) => (S.w[b.id][3] || 0) - (S.w[a.id][3] || 0));
const weakPatterns = () => Object.keys(S.p).filter(id => S.p[id].n >= 4 && ones(S.p[id].h) / Math.max(1, S.p[id].h.length) < .82);
const frontier = () => frontierInfo(S).id;

const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
const canSpeechRec = !!SpeechRec;
let muteAudioSession = false, muteSpeakSession = false, activeRec = null;
const canListenNow = () => canHear() && !muteAudioSession;
const canSpeakNow = () => canSpeechRec && S.set.speak && !muteSpeakSession;

let step = 0, drained = 0, queue = [], recent = [], panels = [], blitzMissQueue = [];
const opt = () => ({ type: S.set.typeMode !== 'off', typeMore: S.set.typeMode === 'more', audio: canListenNow(), speak: canSpeakNow() });
const newWordsToday = () => S.newDays[dayKey()] || 0;
const newWordsGoal = () => S.set.newWords || newWordPace(S, dueWords().length);
const newWordsNeed = () => Math.max(0, newWordsGoal() - newWordsToday());

function pickDailyStoryId() {
  const lvIdx = Math.max(LEVEL_IDX[S.wordFloor] || 0, maxUnlockedLevelIdx(S));
  const curLv = LEVEL_ORDER[Math.min(LEVEL_ORDER.length - 1, lvIdx)];
  const unreadAtLevel = STORIES.find(st => st.level === curLv && !S.stories[st.id]?.done);
  if (unreadAtLevel) return unreadAtLevel.id;
  const unreadAny = STORIES.find(st => (LEVEL_IDX[st.level] ?? 0) >= lvIdx && !S.stories[st.id]?.done) || STORIES.find(st => !S.stories[st.id]?.done);
  if (unreadAny) return unreadAny.id;
  const dayNum = Math.floor(NOW() / (24 * HOUR));
  const pool = STORIES.filter(st => st.level === curLv);
  return (pool.length ? pool : STORIES)[dayNum % (pool.length ? pool.length : STORIES.length)].id;
}
function ensureDailyRun(forceFresh = false) {
  const today = dayKey();
  if (!forceFresh && S.daily && S.daily.day === today) {
    if (!S.daily.storyId) S.daily.storyId = pickDailyStoryId();
    return S.daily;
  }
  const plan = dailyPlan(S.set.goal || 30, dueCount());
  S.daily = {
    day: today,
    stage: plan.review > 0 ? 'review' : 'new',
    reviewDone: 0,
    reviewTarget: plan.review,
    newDone: 0,
    newTarget: plan.fresh,
    talkDone: 0,
    talkTarget: plan.talk,
    makeDone: 0,
    makeTarget: plan.make,
    storyId: pickDailyStoryId(),
    storyDone: false,
    book: '',
    storyScore: 0,
    n: 0,
    ok: 0,
    xp: 0,
    base: knownInAMonth(S),
    newWordIds: [],
    crackedIds: [],
  };
  return S.daily;
}
function isSavedSrc(src) {
  if (!src) return false;
  return src.t === 'p' ? S.saved.p.includes(src.id) : S.saved.w.includes(src.id);
}
function updateBookmarkBtn(c) {
  const b = $('bm-btn'); if (!b) return;
  if (!c?.src || c.src.t === 's') { b.hidden = true; return; }
  const on = isSavedSrc(c.src);
  b.hidden = false;
  b.setAttribute('aria-pressed', String(on));
  b.querySelector('span').textContent = on ? 'Saved' : 'Save';
  b.title = on ? 'Remove bookmark (B)' : 'Bookmark this card (B)';
}
function toggleBookmark(src) {
  if (!src || src.t === 's') return false;
  const arr = src.t === 'p' ? S.saved.p : S.saved.w;
  const i = arr.indexOf(src.id);
  const added = i < 0;
  if (added) arr.push(src.id); else arr.splice(i, 1);
  save();
  toast(added ? 'Saved to bookmarks' : 'Removed from bookmarks');
  if (cur?.card?.src?.t === src.t && cur.card.src.id === src.id) updateBookmarkBtn(cur.card);
  drawModeBar();
  return added;
}
function recordOutcome(card, ok, choseText = '') {
  if (!card?.src || card.src.t === 's') return;
  const pat = card.src.t === 'p';
  if (pat && !PAT[card.src.id]) return;
  const tag = pat ? (PAT[card.src.id].tag || 'vocab') : (card.mode === 'art' ? 'gender' : card.mode === 'pl' ? 'plural' : 'vocab');
  S.conf[tag] ||= { n: 0, miss: 0, r: '' };
  S.conf[tag].n++;
  if (!ok) S.conf[tag].miss++;
  S.conf[tag].r = ((S.conf[tag].r || '') + (ok ? '1' : '0')).slice(-16);
  const idx = pat ? /^\w+:(\d+)/.exec(card.key || '')?.[1] : null;
  const missKey = !pat ? 'w:' + card.src.id : PAT[card.src.id].gen ? 'p:' + card.src.id : idx != null ? 'i:' + card.src.id + ':' + idx : 'p:' + card.src.id;
  if (!ok) {
    const prev = S.misses[missKey];
    const label = bare(pat ? (card.full || PAT[card.src.id].title) : (WORD[card.src.id] ? withArt(WORD[card.src.id]) : card.full || '')).slice(0, 48);
    S.misses[missKey] = { m: (prev?.m || 0) + 1, ok: 0, at: NOW(), tag, label };
    const pair = detectConfusion(card, choseText);
    if (pair) S.pairs[pair] = (S.pairs[pair] || 0) + 1;
    const mk = Object.entries(S.misses);
    if (mk.length > 60) {
      mk.sort((a, b) => (b[1].m * 10 + b[1].at / 1e12) - (a[1].m * 10 + a[1].at / 1e12));
      S.misses = Object.fromEntries(mk.slice(0, 60));
    }
    const pk = Object.entries(S.pairs);
    if (pk.length > 24) {
      pk.sort((a, b) => b[1] - a[1]);
      S.pairs = Object.fromEntries(pk.slice(0, 24));
    }
  } else if (S.misses[missKey]) {
    const entry = S.misses[missKey];
    entry.ok = (entry.ok || 0) + 1;
    if (entry.ok >= 2) {
      entry.m = Math.max(0, entry.m - 1);
      entry.ok = 0;
      if (entry.m <= 0) delete S.misses[missKey];
    }
  }
}
function pcard(id, allowTypeOverride = null) {
  const p = PAT[id], s = pst(id), tm = S.set.typeMode, early = s.n < 2 && !s.c;
  if (!p.gen && early) { const c = patternCard(p, s.n % p.items.length, false, false); return { ...c, clues: clues(p, c, S) }; }
  const canType = allowTypeOverride ?? (tm === 'off' || early ? false : Math.random() < (tm === 'more' ? (s.c ? .95 : .85) : (s.c ? .88 : .7)));
  const allowAudio = canListenNow() && (s.c || (p.world === 'num' && s.n >= 2));
  const allowSpeak = canSpeakNow() && s.c;
  const hideGender = strength(id) >= 2;
  let c; for (let i = 0; i < 12; i++) { c = patternCard(p, -1, canType, allowAudio, { hideGender, allowSpeak, spare: !!s.c }); if (!recent.includes(c.key)) break; }
  return early ? { ...c, clues: clues(p, c, S) } : c;
}
/* While you crack a pattern, now and then one it is easy to mix up with comes in between */
function crackCard(id) {
  const rivals = metRivals(S, id);
  return pcard(rivals.length && pst(id).n >= 3 && Math.random() < .25 ? any(rivals) : id);
}
const wordNow = (w, more = {}) => wordCard(w, S.w[w.id]?.[0] ?? 0, { ...opt(), ...more });
const isRecent = w => recent.includes('w:' + w.id);
const scard = (key, more = {}) => sentCard(S, key, { ...opt(), ...more });
const justHad = key => recent.some(k => k === key || k.startsWith(key + ':'));
function wcard(list = WORDS, forceMode = '', preferNew = false) {
  const now = NOW(), due = list.filter(w => S.w[w.id] && S.w[w.id][1] <= now && !isRecent(w)).sort((a, b) => S.w[a.id][1] - S.w[b.id][1]);
  const floorIdx = LEVEL_ORDER.indexOf(S.wordFloor || 'A1');
  const unseenAll = list.filter(w => !S.w[w.id] && !isRecent(w));
  const unseenFloor = list === WORDS && floorIdx > 0 ? unseenAll.filter(w => LEVEL_ORDER.indexOf(w.level) >= floorIdx) : unseenAll;
  const next = unseenFloor[0] || unseenAll[0];
  let w;
  if (preferNew && next) w = next;
  else if (due.length && (!next || newWordsNeed() <= 0 || Math.random() < .6)) w = any(due.slice(0, 6));
  else if (next) w = next;
  else { const here = new Set(list.map(x => x.id)); w = fadingWord(S, now, id => !here.has(id) || isRecent(WORD[id])) || any(list); }
  return wordNow(w, { forceMode });
}
/* Practice for one weak topic, from what you have already met */
function tagCard(tag) {
  if (Math.random() < .4) { const mc = pickWeightedMiss(([, v]) => v.tag === tag); if (mc) return mc; }
  const now = NOW(), met = f => WORDS.filter(w => f(w) && S.w[w.id] && S.w[w.id][1] > now && !isRecent(w));
  if (tag === 'gender' && Math.random() < .5) { const l = met(w => ART[w.g]); if (l.length > 3) return wordNow(any(l), { forceMode: 'art' }); }
  if (tag === 'plural' && Math.random() < .5) { const l = met(w => w.pl && w.pl !== '-'); if (l.length > 3) return wordNow(any(l), { forceMode: 'pl' }); }
  const l = PATTERNS.filter(p => p.tag === tag && S.p[p.id]?.n && !isShift(p));
  return l.length ? pcard(any(l).id) : null;
}
function makeMissCard(missKey) {
  if (missKey.startsWith('w:')) {
    const w = WORD[missKey.slice(2)];
    return w ? wordNow(w) : null;
  }
  if (missKey.startsWith('i:')) {
    const [, pid, idxStr] = missKey.split(':');
    const p = PAT[pid], idx = +idxStr;
    if (p && p.items[idx]) return patternCard(p, idx, false, canHear());
    return p ? pcard(pid) : null;
  }
  if (missKey.startsWith('p:')) {
    const pid = missKey.slice(2);
    return PAT[pid] ? pcard(pid) : null;
  }
  return null;
}
function pickWeightedMiss(filterFn = null) {
  let entries = Object.entries(S.misses).filter(([k, v]) => v && v.m > 0 && (!filterFn || filterFn([k, v])));
  if (!entries.length) return null;
  const fresh = entries.filter(([k]) => !recent.includes(k));
  if (fresh.length) entries = fresh;
  const total = entries.reduce((sum, [, v]) => sum + v.m, 0);
  let r = Math.random() * total;
  const picked = entries.find(([, v]) => (r -= v.m) <= 0) || entries[0];
  return makeMissCard(picked[0]);
}
function pick() {
  const i = queue.findIndex(q => q.at <= step); if (i >= 0) return queue.splice(i, 1)[0].make();
  if (S.focus === 'blitz-miss') {
    const nextMiss = blitzMissQueue.shift();
    if (nextMiss) return nextMiss;
    S.focus = ''; save(); toast('Blitz misses reviewed! Back to Mix.');
  }
  if (S.focus === 'saved') {
    const sp = S.saved.p.filter(id => PAT[id]), sw = S.saved.w.filter(id => WORD[id]);
    if (sp.length && (!sw.length || Math.random() < .5)) return pcard(any(sp));
    if (sw.length) return wordNow(WORD[any(sw)]);
    S.focus = ''; save(); toast('No saved items left — back to Mix.');
  }
  if (S.focus === 'traps') {
    if (Math.random() < .7) { const mc = pickWeightedMiss(); if (mc) return mc; }
    const wp = weakPatterns();
    if (wp.length) return pcard(any(wp));
    const lw = leechWords();
    if (lw.length) return wcard(lw);
    const worst = Object.entries(S.conf).filter(([, v]) => v.n >= 3).sort((a, b) => b[1].miss / b[1].n - a[1].miss / a[1].n)[0]?.[0];
    if (worst) {
      const tp = PATTERNS.filter(p => p.tag === worst);
      if (tp.length) return pcard(any(tp).id);
    }
    S.focus = ''; save(); toast('No trouble spots yet — back to Mix.');
  }
  if (S.focus.startsWith('tag:')) {
    const tag = S.focus.slice(4);
    if (Math.random() < .5) { const mc = pickWeightedMiss(([, v]) => v.tag === tag); if (mc) return mc; }
    if (tag === 'gender' && Math.random() < .45) return wcard(WORDS.filter(w => ART[w.g]), 'art');
    if (tag === 'plural' && Math.random() < .45) return wcard(WORDS.filter(w => w.pl && w.pl !== '-'), 'pl');
    if (tag === 'vocab' && Math.random() < .5) return wcard();
    const tp = PATTERNS.filter(p => p.tag === tag);
    if (tp.length) return pcard(any(tp).id);
  }
  if (S.focus === 'casual') return wcard(CASUAL);
  if (S.focus.startsWith('cg:')) return wcard(groupWords(S.focus.slice(3)));
  if (S.focus === 'due-words') { const dw = dueWords(); return wcard(dw.length ? dw : WORDS); }
  if (S.focus === 'gender-words') return wcard(WORDS.filter(w => ART[w.g]), 'art');
  if (S.focus === 'leech-words') { const lw = leechWords(); return wcard(lw.length ? lw : WORDS); }
  if (S.focus[0] === 'p') return pcard(S.focus.slice(2));
  if (S.focus[0] === 't') return wcard(THEMES[S.focus.slice(2)].words);
  if (S.focus[0] === 'w') { const l = PATTERNS.filter(p => p.world === S.focus.slice(2)); if (l.length) return pcard(any(l).id); }

  let stage = 'mix';
  if (S.mode === 'daily') {
    const dr = ensureDailyRun();
    if (dr.stage === 'review' && (dr.reviewDone >= dr.reviewTarget || !dueCount())) { dr.stage = 'new'; save(); }
    stage = dr.stage === 'review' || dr.stage === 'talk' ? dr.stage : 'new';
  }
  if (S.mode === 'review') {
    if (dueCount()) stage = 'review';
    else { S.mode = 'mix'; save(); toast('All due items cleared! Back to Mix.'); }
  }
  if (S.mode === 'weak') {
    if (Math.random() < .6) { const mc = pickWeightedMiss(); if (mc) return mc; }
    const wp = weakPatterns();
    if (wp.length) return pcard(any(wp));
    const lw = leechWords();
    if (lw.length) return wcard(lw);
    const mc = pickWeightedMiss(); if (mc) return mc;
    S.mode = 'mix'; save(); toast('No weak spots left! Back to Mix.');
  }
  if (S.mode === 'new') stage = 'new';
  if (S.mode === 'talk') stage = 'talk';
  return pickNext(stage);
}
/* What to ask next, from what is due, what is new today and what goes wrong most. Sentences first, the rest is nextKind() in learn.js. */
function pickNext(stage) {
  const ds = dueSents(S).filter(k => !justHad(k)), others = dueWords().length + duePatterns().length;
  if (ds.length && Math.random() < (stage === 'review' ? ds.length / (ds.length + others) : stage === 'talk' ? openBend(S) ? 0 : dueShare(ds.length) : stage === 'mix' ? .25 : 0)) { const c = scard(any(ds.slice(0, 5))); if (c) return c; }
  if (stage === 'talk' || Math.random() < (stage === 'mix' ? .45 : S.mode === 'new' ? .4 : 0)) { const k = nextTalk(S, justHad, NOW(), S.mode === 'daily' && !S.focus ? S.daily.talkTarget - S.daily.talkDone : 99), c = k && scard(k); if (c) return c; }
  const f = frontier(), dw = dueWords().filter(w => !isRecent(w)).sort((a, b) => S.w[a.id][1] - S.w[b.id][1]), dp = duePatterns().filter(id => !recent.some(k => k.startsWith(id + ':')));
  if (f && S.ans < 4) return pcard(f);
  const weak = stage !== 'review' && weakTag(S);
  if (weak && Math.random() < weak.share) { const c = tagCard(weak.tag); if (c && !recent.includes(c.key)) return c; }
  const kind = nextKind({ stage, dueWords: dw.length, duePatterns: dp.length, newLeft: S.mode === 'new' ? 9 : newWordsNeed(), frontier: !!f });
  if (kind === 'due-word') return wordNow(any(dw.slice(0, 6)));
  if (kind === 'due-pattern') return pcard(any(dp));
  if (kind === 'pattern' && f) return crackCard(f);
  if (kind === 'ahead') { const w = fadingWord(S, NOW(), id => isRecent(WORD[id])); if (w) return wordNow(w); }
  return wcard(WORDS, '', true);
}

/* ================= One card on screen (shared by Play & Blitz) ================= */
let cur = null;
const G = { der: 'r', die: 'e', das: 's' };
const chipped = s => hl(s).replace(/^(der|die|das)(?= )/, m => `<i class="chip ${G[m]}">${m}</i>`);
const ttl = s => hl(s).replace(/(^|[\s(])(-\S+)/g, '$1<span class="nb">$2</span>');
const solved = c => c.src.t === 's' ? hl(c.full) : c.g === 'p' ? hl(c.full).replace(/^die/, '<i class="chip p">die</i>') : c.src.t === 'w' || c.full.match(/^(der|die|das) \S+(,|$)/) ? chipped(c.full) : hl(c.full);

const buildHint = p => {
  if (!p) return 'Tap the tiles in German order.';
  if (['w1', 'w2', 'v5', 'v11'].includes(p.id)) return 'First slot, verb second, rest in the middle, final verb at the end.';
  if (p.id === 'w3') return 'Watch where the verb lands after the connector.';
  if (p.id === 'w4') return 'Clause first — notice what touches the comma.';
  if (p.id === 'w5') return 'Question word (or verb) goes first.';
  if (p.id === 'w6') return 'Order: when, how, where.';
  return 'Tap the tiles in German order.';
};
function stopSpeechRec() {
  if (activeRec) { try { activeRec.abort(); } catch { } activeRec = null; }
}
const MIC_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>';

/* Which way a card goes. The German side is always the filled block, so it sits left when you read and right when you produce. */
let lastDir = '';
function dirTag(dir) {
  const turned = !!lastDir && !!dir && dir !== lastDir; if (dir) lastDir = dir;
  if (!dir) return '';
  const [a, b] = dir.split('-'), side = k => k === 'de' ? '<b>German</b>' : `<span>${k === 'en' ? 'English' : '123'}</span>`;
  return `<span class="dir${turned ? ' turned' : ''}">${side(a)}<i role="img" aria-label="to">→</i>${side(b)}</span>`;
}

const TOUCH = matchMedia('(pointer:coarse)');
addEventListener('visibilitychange', () => { if (cur) cur.away = true; }); // a card you left open tells nothing about your speed
function show(root, card, done, quick) {
  clearTimeout(cur?.timer);
  stopSpeechRec();
  const typing = card.kind === 'type', build = card.kind === 'build', fix = card.kind === 'fix', speaking = card.kind === 'speak', art = isArt(card), len = card.q.length;
  const q = (card.marked ? hl(card.marked) : esc(card.q)).replace(/___?/g, '<span class="gap">&nbsp;</span>');
  const patObj = card.src.t === 'p' ? PAT[card.src.id] : null;
  const isDePrompt = card.deq !== undefined ? card.deq && !card.hear : !card.hear && !build && !fix && !/[_]/.test(card.q) && !['Say it in German', 'Type it in German', 'Official 24-hour time'].includes(card.ask) && !/^\d/.test(card.q) && !/[a-z] (the|to|it)\b/.test(card.q);
  const dir = card.dir || '', enPrompt = /^(en|no)-/.test(dir), enAnswers = /-(en|no)$/.test(dir);
  const qTag = `<h2 class="q ${enPrompt ? 'en ' : ''}${fix ? 'fix-wrong' : len > 28 ? 'l' : len > 13 ? 'm' : ''}" ${enPrompt || fix || (speaking && card.ask === 'Say it in German') || /[a-z] (the|to|it)\b/.test(card.q) ? '' : 'lang="de"'}>${q}</h2>`;
  const ctxHtml = card.contextDe ? `<p class="ctx-sent" lang="de">${hl(card.contextDe)}</p>` : '';
  const hearHtml = `<div class="hear-wrap"><button class="hear" type="button"><svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="9" fill="var(--sun)"/><path d="M24 17v30l25-15z" fill="var(--night)"/></svg>Play it again</button><button class="plain hear-slow" type="button">Slow <kbd>S</kbd></button></div>`;
  const speakHtml = `<div class="speak-box"><button type="button" class="mic-btn" id="mic-btn">${MIC_ICON}<span>Tap to speak</span></button><p class="speak-live" id="speak-live" aria-live="polite"></p><div class="row speak-acts">${card.ask === 'Read it aloud' ? '<button class="plain" type="button" id="sp-hear">Hear example</button>' : ''}<button class="plain" type="button" id="sp-type">Type instead</button><button class="plain" type="button" id="sp-mute">Can’t speak now</button><button class="plain" type="button" id="sp-show">Show me</button></div></div>`;
  const cluesHtml = card.clues?.length ? `<div class="clues"><b>Find the rule in these</b>${card.clues.map(x => `<span>${hl(x)}</span>`).join('')}</div>` : '';
  const fromHtml = card.from ? `<p class="from"><b lang="de">${esc(card.from.de)}</b><span>${esc(card.from.en)}</span></p>` : '';
  const wide = card.opts?.some(o => o.length > 30) || card.src.t === 's' && card.opts?.length === 3;
  root.innerHTML = cluesHtml + `<p class="ask"><span>${esc(card.ask || 'Pick one')}</span>${dirTag(dir)}</p>` +
    fromHtml + (card.hear ? hearHtml + (card.showQ ? qTag : '') : isDePrompt ? `<div class="q-row">${qTag}<button type="button" class="q-say" title="Hear pronunciation (R)" aria-label="Hear pronunciation">${VOL_ICON_ON}</button></div>` : qTag) +
    ctxHtml +
    ((build || card.hear) && !(card.src.t === 's' && card.sub) ? '' : `<p class="sub">${card.sub || (card.en && card.src.t === 'p' && !fix ? esc(card.en) : '')}${card.sub && card.en && card.sub.includes('chip') ? ' &nbsp; ' + esc(card.en) : ''}</p>`) +
    (build ? `<p class="slots-hint${patObj ? '' : card.spare ? ' plainly' : ' plainly bare'}"><span>${esc(buildHint(patObj))} </span>${card.spare ? 'One tile is left over.' : ''}</p><div class="line"></div><div class="tiles"></div><div class="row"><button class="plain" type="button" id="b-undo">Undo</button><button class="plain" type="button" id="b-show">Show me</button></div>` :
      speaking ? speakHtml :
      typing ? `<form class="typed${card.a[0].length > 24 ? ' long' : ''}"><input id="answer" aria-label="Your answer" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" lang="de"${/^(en|no)-de$/.test(dir) ? ' placeholder="in German"' : ''}><button class="btn" type="submit">Check</button></form><div class="umls">${[...'äöüß'].map(x => `<button type="button" tabindex="-1">${x}</button>`).join('')}<span class="uml-note">ae, oe, ue and ss work too</span>${card.hear ? '<button class="plain" type="button" id="t-nolisten">Can’t listen now</button>' : ''}<button class="plain" type="button" id="t-show">Show me</button></div>${card.needArt ? '<div class="need-art" hidden><span>Right word. Which article?</span><button type="button" class="r">der</button><button type="button" class="e">die</button><button type="button" class="s">das</button></div>' : ''}` :
        `<div class="opts ${art ? 'three' : fix || wide ? 'one' : ''} ${enAnswers || art ? '' : 'de'}">${card.opts.map((o, i) => `<button type="button" class="opt ${art ? G[o] : ''}" data-i="${i}"${enAnswers ? '' : ' lang="de"'}><small>${i + 1}</small>${esc(o)}</button>`).join('')}</div>`) +
    `<div class="back" aria-live="polite"></div>`;
  root.classList.remove('enter'); void root.offsetWidth; root.classList.add('enter');
  const me = cur = { root, card, done: false, ok: false, timer: 0, paused: false, used: [], hinted: false, helped: false, away: document.hidden, t0: performance.now(), ms: 0, nudge: '', choseText: '', promptSay: isDePrompt ? bare(card.q) : '' };
  me.pauseTimer = () => {
    clearTimeout(me.timer); me.timer = 0; me.paused = true;
    const bar = root.querySelector('.back-timer');
    if (bar && !bar.hidden) {
      const fill = bar.querySelector('i');
      if (fill) { fill.style.transform = getComputedStyle(fill).transform; fill.style.transition = 'none'; }
      bar.classList.add('paused');
    }
  };
  me.startTimer = (ms, onDone) => {
    clearTimeout(me.timer); me.timer = 0; me.paused = false;
    if (!ms || ms <= 0) return;
    const back = root.querySelector('.back');
    const bar = back?.querySelector('.back-timer');
    if (bar) {
      bar.hidden = false; bar.classList.remove('paused');
      const fill = bar.querySelector('i');
      if (fill) {
        fill.style.transition = 'none';
        fill.style.transform = 'scaleX(1)';
        void fill.offsetWidth;
        fill.style.transition = `transform ${ms}ms linear`;
        fill.style.transform = 'scaleX(0)';
      }
    }
    me.timer = setTimeout(() => { if (cur === me && !me.paused) onDone(); }, ms);
  };
  const qSay = root.querySelector('.q-say');
  if (qSay) qSay.onclick = () => speak(me.promptSay, true, 0.92);
  const finish = (ok, note = '', choseText = '') => {
    if (me.done) return; me.done = true; me.ok = ok; me.choseText = choseText; me.ms = me.away ? 0 : performance.now() - me.t0; me.helped ||= me.hinted;
    stopSpeechRec();
    const hold = me.hold = holds(card);
    root.querySelectorAll('.opt').forEach(b => {
      b.disabled = true;
      const v = card.opts[b.dataset.i];
      if (v === card.a) b.classList.add('yes');
      else if (+b.dataset.i === me.chose) b.classList.add('no');
      else b.classList.add('dim');
    });
    root.querySelectorAll('.tile,.need-art button,.umls button,.typed .btn,#b-undo,#b-show,#t-show,#t-nolisten,#mic-btn,#sp-type,#sp-mute,#sp-show').forEach(b => b.disabled = true);
    const inp = root.querySelector('input');
    if (inp) { inp.readOnly = true; inp.classList.add(ok ? 'is-ok' : 'is-no'); }
    const line = root.querySelector('.line');
    if (line) line.classList.add(ok ? 'is-ok' : 'is-no');

    const back = root.querySelector('.back');
    back.classList.add('on', ok ? 'yes' : 'no'); if (card.src.t === 's' || card.sent) back.classList.add('wide'); if (quick && ok && !hold) back.classList.add('brief');
    const rule = done(ok, me);
    const why = !ok ? card.whyBy?.[choseText] || explainMiss(card, choseText, patObj) : (card.why || '');
    const subNote = note || (card.src.t === 'w' || /=/.test(card.full) ? (card.src.t === 'w' ? card.en : '') : card.en || '');
    const big = s => card.lower ? s[0].toUpperCase() + s.slice(1) : s;
    const answer = card.kind === 'build' ? big( card.a[0]) + card.end : (card.kind === 'type' || card.kind === 'speak') ? card.a[0] : card.a, missed = !ok && choseText;
    const sol = missed ? `<s>${esc(big(choseText))}</s> ${esc(answer)}` : solved(card);
    const ex = card.example && card.mode !== 'cloze' && (!card.sent || card.mode === 'meet') ? card.example : null;
    const exHtml = card.line ? `<p class="back-ex"><span lang="de">${esc(card.line.de)}</span> <span class="back-ex-en">${esc(card.line.en)}</span></p>` : ex ? `<p class="back-ex"><span lang="de">${hl(ex.marked)}</span> <span class="back-ex-en">${esc(ex.en)}${ex.fromStory ? ` · <em>${esc(ex.source)}</em>` : ''}</span></p>` : '';
    const showWhy = (!ok && (why || rule)) || (ok && !!why && (hold || (card.note && !quick)));
    back.innerHTML = `<div class="back-timer" hidden><i></i></div><div><p class="tag">${ok ? (me.quick ? 'Right, and quick' : 'Right') : 'Not quite'}${ok ? `<span>+${me.gained} XP</span><span>${colourText(me.ink)}</span>` : ''}</p><p class="sol">${sol}</p>` +
      (missed && bare(card.full) !== answer ? `<p class="note">${solved(card)}</p>` : '') + (subNote && subNote !== answer ? `<p class="note${hold ? ' mean' : ''}">${esc(subNote)}</p>` : '') +
      exHtml +
      (showWhy ? `<p class="why">${hl(why || rule)}</p>` : '') +
      `</div><div class="back-btns"><button class="plain say" type="button">Hear <kbd>R</kbd></button><button class="plain slow" type="button">Slow <kbd>S</kbd></button>${ex && card.mode !== 'meet' ? '<button class="plain say-ex" type="button">Sentence</button>' : ''}${!ok && choseText && card.src.t === 's' && ['type', 'speak'].includes(card.kind) && !card.hear && canCloud ? '<button class="plain mine-too" type="button">Is mine right too?</button>' : ''}<button class="btn go" type="button">Continue</button></div>`;

    if ((!ok || hold) && !app.matches) back.scrollIntoView({ block: 'nearest' });
    back.onclick = e => { if (!e.target.closest('button,a') && me.timer) me.pauseTimer(); };
    const after = card.sayAfter || card.say;
    back.querySelector('.say').onclick = e => { e.stopPropagation(); if (!quick) me.pauseTimer(); speak(after, true, 0.95); };
    back.querySelector('.slow').onclick = e => { e.stopPropagation(); if (!quick) me.pauseTimer(); speak(after, true, 0.65); };
    const sayEx = back.querySelector('.say-ex');
    if (sayEx && ex) sayEx.onclick = e => { e.stopPropagation(); if (!quick) me.pauseTimer(); speak(ex.de, true, 0.92); };
    const mt = back.querySelector('.mine-too');
    if (mt) mt.onclick = async e => {
      e.stopPropagation(); mt.disabled = true; mt.textContent = 'Checking…';
      const { out, fail } = await askTutor({ job: 'same', en: card.en, want: card.a[0] + (card.end || ''), said: choseText });
      if (cur !== me) return;
      const p = document.createElement('p'); p.className = 'why'; p.textContent = fail || (out.right ? 'Yes, yours is right too. ' : 'Not this time. ') + out.why;
      back.firstElementChild.nextElementSibling.appendChild(p); mt.remove();
      if (out?.right) { back.classList.replace('no', 'yes'); back.querySelector('.tag').textContent = 'Right'; back.querySelector('.sol').textContent = choseText; root.querySelector('input')?.classList.replace('is-no', 'is-ok'); me.regrade?.(); }
    };
    const go = back.querySelector('.go'); if (go) go.onclick = me.next;
    if (ok && !quick && S.set.speed < 2) {
      const waitMs = nextDelay(back, card, !!me.willSpeak, S.set.speed);
      if (waitMs > 0) me.startTimer(waitMs, () => me.next?.());
    }
  };
  me.choose = i => { if (me.done || !(i in card.opts)) return; me.chose = i; finish(card.opts[i] === card.a, '', card.opts[i]); };
  me.finish = finish;
  me.reveal = () => finish(false, 'You will see this one again soon.');
  if (card.hear) {
    root.querySelector('.hear').onclick = () => speak(card.say, true);
    const hs = root.querySelector('.hear-slow'); if (hs) hs.onclick = () => speak(card.say, true, 0.65);
    setTimeout(() => cur === me && speak(card.say, true), 120);
  }
  root.querySelectorAll('.opt').forEach(b => b.onclick = () => me.choose(+b.dataset.i));
  if (typing) {
    const inp = root.querySelector('input'), form = root.querySelector('form');
    form.onsubmit = e => {
      e.preventDefault(); if (me.done) return me.next(); if (!inp.value.trim()) return;
      const needArt = root.querySelector('.need-art');
      if (articleMissing(inp.value, card) && card.a.some(a => judge(inp.value, [a.replace(/^(der|die|das) /, '')]) !== 'wrong')) { needArt.hidden = false; needArt.classList.remove('nudge'); void needArt.offsetWidth; needArt.classList.add('nudge'); inp.setSelectionRange(0, 0); return; }
      const j = judge(inp.value, card.a, card);
      if (j === 'typo') me.helped = true;
      const nudge = typingNudge(inp.value, card.a, card);
      me.nudge = nudge;
      finish(j !== 'wrong' && j !== 'wrong-art', nudge, inp.value.trim());
    };
    root.querySelectorAll('.umls button').forEach(b => {
      if (b.id === 't-show' || b.id === 't-nolisten') return;
      b.onclick = () => { const p = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, p) + b.textContent + inp.value.slice(inp.selectionEnd ?? p); inp.focus(); inp.setSelectionRange(p + 1, p + 1); };
    });
    root.querySelectorAll('.need-art button').forEach(b => { b.onclick = () => { inp.value = b.textContent + ' ' + inp.value.trim(); form.requestSubmit(); }; });
    const ts = root.querySelector('#t-show'); if (ts) ts.onclick = me.reveal;
    const tnl = root.querySelector('#t-nolisten');
    if (tnl) tnl.onclick = () => { muteAudioSession = true; toast('Listening & dictation paused for this session'); me.next?.(); };
    inp.focus({ preventScroll: true });
  }
  if (speaking) {
    const micBtn = root.querySelector('#mic-btn'), live = root.querySelector('#speak-live');
    let listening = false;
    me.toggleMic = () => {
      if (me.done) return;
      if (listening) { stopSpeechRec(); listening = false; micBtn.classList.remove('listening'); micBtn.querySelector('span').textContent = 'Tap to speak'; return; }
      if (!SpeechRec) { toast('Speech recognition is not supported in this browser.'); return; }
      window.speechSynthesis?.cancel();
      const rec = activeRec = new SpeechRec();
      rec.lang = 'de-DE'; rec.interimResults = true; rec.maxAlternatives = 5; rec.continuous = false;
      listening = true;
      micBtn.classList.add('listening');
      micBtn.querySelector('span').textContent = 'Listening…';
      live.textContent = '';
      let gotFinal = false;
      rec.onresult = ev => {
        const res = ev.results[ev.results.length - 1];
        const alts = [...res].map(x => x.transcript.trim()).filter(Boolean);
        if (alts[0]) live.textContent = `“${alts[0]}”`;
        if (res.isFinal) {
          gotFinal = true;
          const judged = judgeSpeech(alts, card.a, card);
          finish(judged.ok, judged.ok ? `Heard: “${judged.best}”` : '', judged.best);
        }
      };
      rec.onerror = ev => {
        listening = false; activeRec = null;
        micBtn.classList.remove('listening');
        micBtn.querySelector('span').textContent = 'Tap to speak';
        if (ev.error === 'not-allowed') { live.textContent = 'Microphone blocked. Tap “Type instead” or allow mic access.'; }
        else if (ev.error !== 'aborted') { live.textContent = 'Didn’t catch that — tap the mic to try again.'; }
      };
      rec.onend = () => {
        listening = false; if (activeRec === rec) activeRec = null;
        if (!me.done) {
          micBtn.classList.remove('listening');
          micBtn.querySelector('span').textContent = 'Tap to speak';
          if (!gotFinal && live.textContent) {
            const cleaned = live.textContent.replace(/^“|”$/g, '');
            const judged = judgeSpeech([cleaned], card.a, card);
            if (judged.ok) finish(true, `Heard: “${judged.best}”`, judged.best);
          }
        }
      };
      try { rec.start(); } catch { listening = false; micBtn.classList.remove('listening'); }
    };
    micBtn.onclick = me.toggleMic;
    const spHear = root.querySelector('#sp-hear'); if (spHear) spHear.onclick = () => speak(card.say, true, 0.9);
    const spShow = root.querySelector('#sp-show'); if (spShow) spShow.onclick = me.reveal;
    const spMute = root.querySelector('#sp-mute'); if (spMute) spMute.onclick = () => { muteSpeakSession = true; toast('Speaking paused for this session'); me.next?.(); };
    const spType = root.querySelector('#sp-type');
    if (spType) spType.onclick = () => {
      stopSpeechRec();
      const typedCard = { ...card, kind: 'type', ask: 'Type it in German', dir: card.dir || 'en-de', q: card.ask === 'Read it aloud' ? bare(card.en || card.q) : card.q };
      const nextMe = show(root, typedCard, done, quick);
      nextMe.next = me.next;
    };
  }
  if (build) {
    const line = root.querySelector('.line'), pool = root.querySelector('.tiles'), need = card.need ?? card.toks.length;
    const draw = () => {
      line.innerHTML = me.used.map((t, i) => `<button type="button" class="tile" data-u="${i}">${esc(card.toks[t])}</button>`).join('') + (me.used.length === need ? `<span>${esc(card.end)}</span>` : '');
      pool.innerHTML = card.toks.map((t, i) => me.used.includes(i) ? '' : `<button type="button" class="tile" data-t="${i}"><small>${i + 1}</small>${esc(t)}</button>`).join('');
    };
    me.put = i => {
      if (me.done || me.used.includes(i) || !(i in card.toks)) return;
      me.used.push(i); draw();
      if (me.used.length === need) {
        const built = me.used.map(t => card.toks[t]).join(' ');
        finish(card.a.includes(built), '', built + card.end);
      }
    };
    me.undo = i => { if (me.done) return; me.used.splice(i ?? me.used.length - 1, 1); draw(); };
    root.onclick = e => { const b = e.target.closest('.tile'); if (!b) return; if (b.dataset.t) me.put(+b.dataset.t); else me.undo(+b.dataset.u); };
    const bu = root.querySelector('#b-undo'); if (bu) bu.onclick = () => me.undo();
    const bs = root.querySelector('#b-show'); if (bs) bs.onclick = me.reveal;
    draw();
  } else root.onclick = null;
  return me;
}

/* ================= Play & Companion Panel ================= */
/* Everything one answer changes in your progress. Play and Blitz both come through here. */
const tagOf = c => c.src.t === 's' ? '' : c.src.t === 'p' ? PAT[c.src.id].tag || 'vocab' : c.mode === 'art' ? 'gender' : c.mode === 'pl' ? 'plural' : 'vocab';
const colourText = half => half === 1 ? 'half a colour' : half === 2 ? '1 colour' : `${half >> 1}${half % 2 ? '½' : ''} colours`;
function learnFrom(c, ok, me, times = 1) {
  const now = NOW(), day = dayKey(), pat = c.src.t === 'p', sen = c.src.t === 's', id = c.src.id, ws = pat ? null : sen ? S.s[id] : S.w[id], isNewWord = !pat && !sen && !ws;
  const g = gradeOf(c, ok, { ms: me.ms, helped: me.helped, touch: TOUCH.matches });
  S.ans++; S.days[day] = (S.days[day] || 0) + 1; if (isNewWord) S.newDays[day] = (S.newDays[day] || 0) + 1;
  recordOutcome(c, ok, me.choseText || '');
  let cracked = false, xp = ok ? Math.round((g.recall ? 20 : 10) * times) : 0;
  if (pat) cracked = stepPattern(pst(id), id, { ok, quick: g.quick, recall: g.recall, now, fit: S.fit });
  else if (sen) {
    const how = { recall: g.recall, now, fit: S.fit, roll: Math.random() };
    S.s[id] = reviewSent(ws, c, g.grade, how);
    me.regrade = () => { S.s[id] = reviewSent(ws, c, 3, how); queue = queue.filter(q => q.id !== c.key); save(); };
  } else {
    if (ws) { if (g.recall) S.fit = fitAfter(S.fit, ws, ok, now); S.rw = (S.rw + (ok ? 1 : 0)).slice(-40); }
    S.w[id] = reviewWord(ws, g.grade, { recall: g.recall, now, fit: S.fit, roll: Math.random() });
  }
  if (cracked) xp += 100;
  if (ok) S.ok++;
  S.xp += xp;
  // Half colours wait in S.ink. The print and this device's counter always go up by the same whole number, or two devices could not be added up.
  const half = ok ? inkFor(c, { ws, cracked, now }) : 0, colours = (S.ink + half) >> 1; S.ink = (S.ink + half) % 2; S.fill += colours;
  recordDevAnswer({ ok, xpGain: xp, day, isNewWord, patId: pat ? id : '', tag: tagOf(c), colours });
  let finished = 0;
  if (S.fill >= 20) {
    finished = S.seed; S.posters.push(finished);
    const extra = S.fill - 20; S.fill = 20; drawPrint(colours);
    S.seed = nextSeed(S); S.fill = extra;
  } else if (half) drawPrint(colours);
  Object.assign(me, { quick: g.quick, gained: xp, ink: half });
  return { ws, isNewWord, cracked, xp, finished };
}
/* Landscapes that this pattern has just unlocked */
const justOpened = () => PRINTS.filter(p => p.need && p.need === crackedCount(S));

let round = { n: 0, ok: 0, t: NOW(), xp: 0 };
const racks = {};
const mult = () => 1 + Math.min(4, Math.floor(S.combo / 5));
const level = xp => Math.floor(Math.sqrt(xp / 120)) + 1, levelAt = l => (l - 1) ** 2 * 120;

function hud() {
  const l = level(S.xp);
  $('level').innerHTML = `Rank ${l}<i style="width:${Math.round((S.xp - levelAt(l)) / (levelAt(l + 1) - levelAt(l)) * 100)}%"></i>`;
  $('level').title = `${S.xp.toLocaleString('en')} XP · Next rank at ${levelAt(l + 1).toLocaleString('en')} XP`;
  const d = streakDays(); $('streak').textContent = d ? `Day ${d}` : '';
  const muted = !S.set.sound || S.set.vol <= 0;
  $('mute').innerHTML = muted ? VOL_ICON_OFF : S.set.vol < 45 ? VOL_ICON_LOW : VOL_ICON_ON;
  $('mute').setAttribute('aria-pressed', muted);
  $('mute').setAttribute('aria-label', muted ? 'Unmute audio' : 'Mute audio');
  const vs = $('vol'); if (vs && +vs.value !== (muted ? 0 : S.set.vol)) vs.value = muted ? 0 : S.set.vol;
  const todayN = S.days[dayKey()] || 0;
  const pct = Math.min(100, Math.round(todayN / S.set.goal * 100));
  $('st-today').textContent = `${todayN} of ${S.set.goal}`;
  if ($('st-goal-bar')) $('st-goal-bar').style.width = `${pct}%`;
  if ($('st-today-m')) $('st-today-m').textContent = `${todayN}/${S.set.goal}`;
  if ($('st-goal-bar-m')) $('st-goal-bar-m').style.width = `${pct}%`;
  $('st-xp').textContent = S.xp.toLocaleString('en');
  $('combo').textContent = S.combo > 1 ? `${S.combo} in a row${mult() > 1 ? `, ×${mult()}` : ''}` : '';
  updateSyncHud();
  applyTheme();
}

/* The rule, as a reminder under the card: only after the answer, so a review still tests you */
function drawNote(c, answered) {
  const p = c.src.t === 'p' && answered && pst(c.src.id).c ? PAT[c.src.id] : null;
  $('nb-note').hidden = !p; if (p) $('nb-note').innerHTML = `<b>${esc(p.formula || p.title)}</b>`;
}

function applyGraceIfNeeded(silent = false) {
  const today = new Date(), todayK = dayKey(today);
  if (S.days[todayK]) return;
  const y = new Date(today); y.setDate(y.getDate() - 1); const yK = dayKey(y);
  if (S.days[yK] || S.grace.used.includes(yK)) return;
  const d2 = new Date(today); d2.setDate(d2.getDate() - 2); const d2K = dayKey(d2);
  if ((S.days[d2K] || S.grace.used.includes(d2K)) && S.grace.shields > 0) {
    S.grace.shields--;
    S.grace.used.push(yK);
    if (S.grace.used.length > 90) S.grace.used = S.grace.used.slice(-90);
    save();
    if (!silent) toast('Streak shield saved yesterday!');
  }
}
const hasDay = k => !!(S.days[k] > 0 || S.grace.used.includes(k));
function streakDays() {
  const d = new Date(); let n = 0;
  if (!hasDay(dayKey(d))) d.setDate(d.getDate() - 1);
  while (hasDay(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

function drawModeBar() {
  const due = dueCount();
  const wk = weakPatterns().length + Object.keys(S.misses).length;
  const savedCnt = S.saved.p.length + S.saved.w.length;
  const dailyDone = S.daily && S.daily.day === dayKey() && S.daily.stage === 'done';
  const modes = [
    ['daily', 'Daily', dailyDone ? '✓' : '', false],
    ['mix', 'Mix', '', false],
    ['talk', 'Sentences', '', false],
    ['write', 'Write', '', false],
    ['review', 'Due', due ? String(due) : '', due === 0],
    ['new', 'New', '', false],
    ['weak', 'Weak', wk ? String(wk) : '', wk === 0],
  ];
  let html = S.focus ? '' : modes.map(([id, label, cnt, empty]) => `<button type="button" class="pill ${S.mode === id && !S.focus ? 'on' : ''} ${empty ? 'empty' : ''}" data-mode="${id}">${label}${cnt ? `<span class="cnt">${cnt}</span>` : ''}</button>`).join('');
  if (!S.focus && savedCnt > 0) {
    html += `<button type="button" class="pill" data-open-saved="1">Saved<span class="cnt">${savedCnt}</span></button>`;
  }
  if (S.focus) {
    const label = S.focus === 'casual' ? 'Casual German' : S.focus.startsWith('cg:') ? CASUAL_GROUPS.find(g => g[0] === S.focus.slice(3))[1] : S.focus === 'due-words' ? 'Due words'
      : S.focus === 'gender-words' ? 'der, die, das'
      : S.focus === 'leech-words' ? 'Tricky words'
      : S.focus === 'saved' ? 'Saved'
      : S.focus === 'traps' ? 'Trouble spots'
      : S.focus === 'blitz-miss' ? `Blitz misses (${blitzMissQueue.length + 1})`
      : S.focus.startsWith('tag:') ? `Focus: ${S.focus.slice(4)}`
      : S.focus[0] === 'p' ? PAT[S.focus.slice(2)].title
      : S.focus[0] === 't' ? THEMES[S.focus.slice(2)].name
      : WORLDS.find(x => x[0] === S.focus.slice(2))?.[1] || 'Focus';
    html += `<span class="pill on">${esc(label)}</span>`;
  }
  $('mode-bar').innerHTML = html;
  $('mode-bar').querySelectorAll('[data-open-saved]').forEach(b => b.onclick = () => {
    S.focus = 'saved'; save(); next();
  });
  $('mode-bar').querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
    const m = b.dataset.mode;
    if (m === 'review' && due === 0) { S.mode = 'mix'; toast('Nothing is due right now — showing Mix.'); }
    else if (m === 'weak' && wk === 0) { S.mode = 'mix'; toast('No weak spots yet — keep playing in Mix.'); }
    else { S.mode = m; }
    S.focus = ''; save(); next();
  });
}
$('legend').hidden = S.set.onboarded || S.ans > 8;
$('lg-close').onclick = () => { S.set.onboarded = true; save(); $('legend').hidden = true; };
if ($('mb-place')) $('mb-place').onclick = openPlacement;

const daysText = n => n < 1 ? 'today' : n < 2 ? 'a day' : n < 60 ? Math.round(n) + ' days' : Math.round(n / 30) + ' months';
const lastTime = t => { const n = (NOW() - t) / DAY_MS; return n < .8 ? '' : `Last seen ${daysText(Math.max(1, n))} ago.`; };
const nextTime = t => { const n = (t - NOW()) / DAY_MS; return n < .1 ? 'Coming back in a few cards.' : n < .8 ? 'Coming back later today.' : `Coming back in ${daysText(Math.max(1, n))}.`; };
function meta(c, answered) {
  $('hint-box').hidden = true;
  if (c.src.t === 'p') {
    const p = PAT[c.src.id], s = pst(p.id), h = [...s.h.slice(-8)];
    $('pname').textContent = s.c ? p.title : p.teaser;
    $('pnote').textContent = `${p.level}. ` + (s.c ? `${['', 'Cracked', 'Strong', 'Mastered'][strength(p.id)]}, back for review.` : s.n < 2 ? 'New pattern. Misses are free.' : isShift(p) ? '3 right in a row cracks it.' : '7 of 8 right cracks it, or 5 quick ones in a row.');
    $('pips').innerHTML = [...Array(8)].map((_, i) => `<i class="${h[i] === '1' ? 'on' : h[i] ? 'no' : 'gap'}${answered === 'right' && i === h.length - 1 ? ' just' : ''}"></i>`).join('');
    $('pips').setAttribute('aria-label', `${ones(h.join(''))} of the last ${h.length} right.`);
  } else if (c.src.t === 's') {
    const id = c.src.id, ws = S.s[id], b = ws?.[0] ?? 0, steps = c.step === undefined ? 0 : SENT[id].x.steps.length, open = steps && isOpenBend(S, id);
    $('pname').textContent = c.title || { e: 'Everyday German', a: 'Answer them', o: 'Your own sentence' }[id[0]];
    $('pnote').textContent = `${c.mine ? 'You wrote this.' : c.level + '.'} ` + (steps && (open || answered && c.step === steps - 1 && stepsSeen(ws) === steps && ws[2] > NOW() - 5000 && c.step) ? `Sentence ${c.step + 1} of ${steps}.` : !ws ? 'New. Misses are free.' : answered ? nextTime(ws[1]) : strengthOf(ws) > 0 ? lastTime(ws[2]) : 'Now from memory.');
    const n = steps && open ? steps : 6, on = steps && open ? stepsSeen(ws) : b;
    $('pips').innerHTML = [...Array(n)].map((_, i) => `<i class="${i < on ? 'on' : 'gap'}${answered === 'right' && i === on - 1 ? ' just' : ''}"></i>`).join('');
    $('pips').setAttribute('aria-label', steps && open ? `Sentence ${c.step + 1} of ${steps}` : `Strength ${b} of 6`);
  } else {
    const w = WORD[c.src.id], b = S.w[w.id]?.[0] ?? -1;
    $('pname').textContent = w.theme;
    $('pnote').textContent = `${w.level}. ` + (b < 0 ? 'New word. Misses are free.' : answered ? nextTime(S.w[w.id][1]) : !(strengthOf(S.w[w.id]) > 0) ? 'You have just met. Now from memory.' : `${b >= 3 ? 'You know this one.' : 'Still learning this one.'} ${lastTime(S.w[w.id][2])}`);
    $('pips').innerHTML = [...Array(6)].map((_, i) => `<i class="${i < b ? 'on' : 'gap'}${answered === 'right' && i === Math.max(0, b - 1) ? ' just' : ''}"></i>`).join('');
    $('pips').setAttribute('aria-label', `Word strength ${Math.max(0, b)} of 6`);
  }
  $('rule').hidden = c.src.t !== 'p';
  $('hint-btn').hidden = false;
  $('unfocus').hidden = !S.focus;
  updateBookmarkBtn(c);
  drawModeBar();
  drawNote(c, answered);
}
function triggerHint() {
  if (!cur || !cur.card || cur.done) return;
  const c = cur.card, p = c.src.t === 'p' ? PAT[c.src.id] : null;
  if (cur.hinted) { if (p) sheet(p, true); return; }
  cur.hinted = true;
  const h = getHint(c, p);
  $('hint-box').innerHTML = `${esc(h.text)}${p ? ' <small>Press again for the whole rule.</small>' : ''}`;
  $('hint-box').hidden = false;
  if (h.elim.length) h.elim.forEach(idx => {
    const btn = cur.root.querySelector(`.opt[data-i="${idx}"]`);
    if (btn && !btn.disabled) { btn.classList.add('dim'); btn.disabled = true; }
  });
}
$('hint-btn').onclick = triggerHint;
const rackKey = c => c.src.t === 'w' ? 'words' : c.src.id;
const drawRack = c => { const own = c.src.t === 's' && cur?.card !== c ? hl(c.ev) : ''; $('rack').innerHTML = (racks[rackKey(c)] || []).filter(x => x !== own).map(x => `<div>${x}</div>`).join(''); };
function drawDailyBar() {
  const bar = $('daily-bar');
  if (!bar) return;
  const on = S.mode === 'daily' && !S.focus && S.set.onboarded;
  bar.hidden = !on;
  if (!on) return;
  const dr = ensureDailyRun();
  const fi = frontierInfo(S);
  const at = DAILY_STAGES.indexOf(dr.stage), steps = [['review', 'Review', dr.reviewDone, dr.reviewTarget], ['new', 'New', dr.newDone, dr.newTarget], ['talk', 'Sentences', dr.talkDone, dr.talkTarget], ['make', 'Your own', dr.makeDone, dr.makeTarget], ['story', 'Read', dr.storyDone ? 1 : 0, 1]];
  const gateHtml = fi.blockedBy ? `<span class="daily-gate">Unlock ${fi.blockedBy.nextLevel} patterns: ${fi.blockedBy.known}/${fi.blockedBy.required} ${fi.blockedBy.prevLevel} words</span>` : '';
  bar.innerHTML = `<div class="daily-steps" role="status">${steps.map(([st, label, n, of]) => {
    const i = DAILY_STAGES.indexOf(st), past = i < at || !of, now = i === at;
    return `<span class="dstep ${past ? 'done' : now ? 'now' : ''}" style="--p:${past ? 100 : now ? Math.round(Math.min(n, of) / of * 100) : 0}%"${now ? ` aria-label="${label}, ${Math.min(n, of)} of ${of}"` : ''}><i></i>${label}${now && of > 1 ? ` <b>${Math.min(n, of)}/${of}</b>` : ''}</span>`;
  }).join('')}</div>${gateHtml}`;
}

function setPlayChrome(showChrome) {
  const top = document.querySelector('#v-play .top');
  const mt = document.querySelector('#v-play .meta');
  if (top) top.hidden = !showChrome;
  if (mt) mt.hidden = !showChrome;
  if (!showChrome) {
    $('legend').hidden = true;
    $('nb-note').hidden = true;
    $('hint-box').hidden = true;
    $('rack').innerHTML = '';
    if ($('daily-bar')) $('daily-bar').hidden = true;
  }
}

function showWelcome() {
  setPlayChrome(false);
  $('card').innerHTML = `<div class="welcome">
    <p class="ask">German Speedrun</p>
    <h1>Learn German by spotting patterns</h1>
    <p class="lead">Guess first, crack the rule, then bend whole sentences until they are yours. Every right answer prints colour into a German landscape.</p>
    <p class="welcome-chips"><span><i class="chip r">der</i> <i class="chip e">die</i> <i class="chip s">das</i></span><span>These colours always mean gender. Green is right, red is wrong.</span></p>
    <h2 class="welcome-q">Are you new to German, or do you know some?</h2>
    <div class="welcome-choices">
      <button type="button" class="choice-card primary" id="w-new"><b>I’m new to German</b><span>Start at A1 with your first daily run: easy wins, everyday sentences, and a short café story.</span></button>
      <button type="button" class="choice-card" id="w-some"><b>I know some German</b><span>Take a 2-minute check (10 quick questions) to skip easy grammar and words and jump to your level.</span></button>
    </div>
  </div>`;
  cur = { root: $('card'), done: false, ok: false, timer: 0 };
  $('w-new').onclick = () => { S.set.onboarded = true; S.mode = 'daily'; save(); next(); };
  $('w-some').onclick = () => openPlacement();
}

/* ================= Your own sentences ================= */
const TUTOR_FAIL = {
  busy: 'Too many at once for the free AI. Try again in a minute.',
  credit: 'Today’s free AI allowance is used up. It fills up again within a day.',
  key: 'The AI key (GEMINI_API_KEY) is missing or was not accepted.',
  offline: 'You are offline, so nobody can check this right now.',
  failed: 'The AI did not answer. Try again in a moment.',
};
async function askTutor(job) {
  if (!canCloud) return { fail: 'Checking only works on the website, not in a local copy.' };
  try {
    const res = await fetch('/api/tutor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(job), signal: AbortSignal.timeout(50000) });
    const out = await res.json().catch(() => null);
    return res.ok && out ? { out } : { fail: TUTOR_FAIL[out?.error] || TUTOR_FAIL.failed };
  } catch { return { fail: navigator.onLine === false ? TUTOR_FAIL.offline : TUTOR_FAIL.failed }; }
}
/* XP, colours and the day's count for something that is not a card */
function reward(ok, xp, half) {
  const day = dayKey(), colours = (S.ink + half) >> 1;
  S.ans++; if (ok) S.ok++; S.days[day] = (S.days[day] || 0) + 1; S.xp += xp;
  S.ink = (S.ink + half) % 2; S.fill += colours;
  recordDevAnswer({ ok, xpGain: xp, day, colours });
  round.n++; if (ok) round.ok++; round.xp += xp;
  if (S.fill < 20) return drawPrint(colours);
  const finished = S.seed, extra = S.fill - 20, r = { ...round }, gotShield = S.grace.shields < 3;
  S.posters.push(finished); S.fill = 20; drawPrint(colours); S.seed = nextSeed(S); S.fill = extra; if (gotShield) S.grace.shields++;
  round = { n: 0, ok: 0, t: NOW(), xp: 0 };
  panels.push(() => printPanel(finished, r, gotShield));
}
const MADE = { perfect: ['Perfect', 'Nothing to change.'], good: ['Nearly there', 'They would understand you. This is smoother:'], fix: ['Good try', 'This is how it goes:'], english: ['In German', 'Here is how to say that:'] };
function showMake(task, draft = '') {
  setPlayChrome(true); drawModeBar(); drawDailyBar();
  const daily = S.mode === 'daily' && !S.focus, count = Object.values(S.own).filter(x => x.de).length;
  $('pname').textContent = 'Your own words'; $('pnote').textContent = `${task.level}. ${count ? `${count} sentence${count > 1 ? 's' : ''} of yours in review.` : 'What you write comes back as a card tomorrow.'}`;
  $('pips').innerHTML = ''; $('rack').innerHTML = '';
  $('rule').hidden = $('hint-btn').hidden = $('hint-box').hidden = $('nb-note').hidden = true; updateBookmarkBtn(null);
  $('card').innerHTML = `<p class="ask"><span>Write it, or say it</span></p><h2 class="q en l">${esc(task.task)}</h2>
    <form class="make"><textarea id="mk-in" rows="2" maxlength="600" lang="de" aria-label="Your sentence in German" placeholder="auf Deutsch" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" enterkeyhint="done">${esc(draft)}</textarea>
    <div class="row"><button class="btn" type="submit" id="mk-go">Check it</button>${canSpeakNow() ? `<button type="button" class="mic-btn small" id="mk-mic">${MIC_ICON}<span>Speak</span></button>` : ''}<span class="umls">${[...'äöüß'].map(x => `<button type="button" tabindex="-1" data-ch="${x}">${x}</button>`).join('')}</span></div></form>
    <div class="row make-acts">${task.de ? '<button class="plain" type="button" id="mk-ex">Show me one</button>' : ''}<button class="plain" type="button" id="mk-other">Something else</button>${daily ? '<button class="plain" type="button" id="mk-skip">Skip</button>' : ''}</div>
    <p class="model" id="mk-model" hidden></p><p class="fine">Checked by Google’s free Gemini. Google may read what is sent, so leave out private details.</p>
    <div class="back" aria-live="polite"></div>`;
  $('card').classList.remove('enter'); void $('card').offsetWidth; $('card').classList.add('enter'); $('card-shell').scrollTop = 0;
  const root = $('card'), box = $('mk-in'), go = $('mk-go'), back = root.querySelector('.back'), me = cur = { root, done: false, ok: false, timer: 0, making: true };
  const model = () => { const m = $('mk-model'); m.hidden = false; m.innerHTML = `<b lang="de">${esc(task.de)}</b> ${esc(task.en)}`; };
  const leave = () => { stopSpeechRec(); next(); };
  const step1 = () => { if (daily) { const dr = ensureDailyRun(); dr.makeDone++; if (dr.makeDone >= dr.makeTarget) dr.stage = 'story'; } S.made[task.id] = NOW(); };
  if ($('mk-ex')) $('mk-ex').onclick = () => { model(); $('mk-ex').hidden = true; };
  $('mk-other').onclick = () => { S.made[task.id] = NOW(); save(); stopSpeechRec(); showMake(nextMake(S, [], 1)); };
  if ($('mk-skip')) $('mk-skip').onclick = () => { step1(); save(); leave(); };
  root.querySelector('.umls').onmousedown = e => e.preventDefault();
  root.querySelector('.umls').onclick = e => { const b = e.target.closest('[data-ch]'); if (b) { box.focus(); box.setRangeText(b.dataset.ch, box.selectionStart, box.selectionEnd, 'end'); } };
  box.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (me.done) me.next(); else root.querySelector('form').requestSubmit(); } };
  const mic = $('mk-mic');
  if (mic) mic.onclick = () => {
    if (activeRec) return stopSpeechRec();
    window.speechSynthesis?.cancel();
    const rec = activeRec = new SpeechRec(), had = box.value.trim(), off = () => { if (activeRec === rec) activeRec = null; mic.classList.remove('listening'); mic.querySelector('span').textContent = 'Speak'; };
    rec.lang = 'de-DE'; rec.interimResults = true; rec.continuous = false;
    rec.onresult = ev => { box.value = (had ? had + ' ' : '') + [...ev.results].map(r => r[0].transcript).join(' ').trim(); };
    rec.onerror = ev => { off(); if (ev.error === 'not-allowed') toast('Microphone blocked. Allow it in the browser, or type.'); else if (ev.error !== 'aborted') toast('Didn’t catch that. Tap to try again.'); };
    rec.onend = off;
    try { rec.start(); mic.classList.add('listening'); mic.querySelector('span').textContent = 'Listening…'; } catch { off(); }
  };
  const finish = (verdict, html, keep) => {
    me.done = true; me.ok = verdict === 'perfect' || verdict === 'good';
    box.readOnly = true; go.hidden = true; if (mic) mic.hidden = true; root.querySelectorAll('.make-acts,.umls,.fine').forEach(x => x.hidden = true);
    const kept = keep ? keepOwn(S, keep[0], keep[1], NOW()) : '', xp = verdict === 'perfect' ? 40 : 30; // trying is what counts, so a mistake costs next to nothing
    step1(); reward(me.ok, xp, 4); if (me.ok) sfx.ok(2);
    back.className = `back on wide ${me.ok ? 'yes' : 'try'}`; back.innerHTML = `<div class="back-timer" hidden><i></i></div><div><p class="tag">${MADE[verdict]?.[0] || 'Done'}<span>+${xp} XP</span><span>2 colours</span></p>${html}${kept ? '<p class="note">This sentence comes back tomorrow.</p>' : ''}</div><div class="back-btns">${keep ? '<button class="plain say" type="button">Hear <kbd>R</kbd></button>' : ''}<button class="btn go" type="button">Continue</button></div>`;
    if (keep) { const say = () => speak(keep[0], true, .92); back.querySelector('.say').onclick = say; cur.card = { src: { t: 's', id: 'o:' }, say: keep[0], hear: true }; speak(keep[0]); }
    me.next = leave; back.querySelector('.go').onclick = me.next; save(); hud(); drawDailyBar();
    back.scrollIntoView({ block: 'nearest' }); if (!TOUCH.matches) back.querySelector('.go').focus({ preventScroll: true });
  };
  root.querySelector('form').onsubmit = async e => {
    e.preventDefault(); const said = box.value.replace(/\s+/g, ' ').trim(); if (!said || me.busy || me.done) return;
    stopSpeechRec(); me.busy = true; go.disabled = true; go.textContent = 'Reading…'; back.className = 'back';
    const { out, fail } = await askTutor({ job: 'check', said, task: task.task, word: task.word ? withArt(task.word) : '', level: task.level });
    me.busy = false; if (cur !== me) return; go.disabled = false; go.textContent = 'Check it';
    if (fail) {
      if (task.de) model();
      back.className = 'back on wide try'; back.innerHTML = `<div class="back-timer" hidden><i></i></div><div><p class="tag">Not checked</p><p class="note">${esc(fail)}${task.de ? ' Compare yours with the example above.' : ''}</p></div><div class="back-btns"><button class="plain" type="button" id="mk-again">Try again</button><button class="btn go" type="button">Move on</button></div>`;
      $('mk-again').onclick = () => root.querySelector('form').requestSubmit(); back.querySelector('.go').onclick = () => { step1(); reward(true, 20, 2); save(); hud(); leave(); };
      return;
    }
    const best = out.better || said, [, line] = MADE[out.verdict] || MADE.good;
    finish(out.verdict, `${out.better ? `<p class="note">${line}</p><p class="sol" lang="de">${out.verdict === 'english' ? esc(out.better) : txMarked(said, out.better)}</p>` : `<p class="note">${line}</p>`}<p class="note mean">${esc(out.en)}</p>
      ${out.notes.length ? `<dl class="fixes">${out.notes.map(n => `<div><dt lang="de">${n.said ? `<s>${esc(n.said)}</s> ` : ''}<b>${esc(n.better)}</b></dt><dd>${esc(n.why)}</dd></div>`).join('')}</dl>` : ''}
      ${out.natural ? `<p class="back-ex">A friend would say: <span lang="de">${esc(out.natural)}</span> <span class="back-ex-en">${esc(out.naturalEn)}</span></p>` : ''}`, out.en ? [out.natural && sentToks(out.natural).length >= 3 ? out.natural : best, out.natural && sentToks(out.natural).length >= 3 ? out.naturalEn || out.en : out.en] : null);
  };
  if (!TOUCH.matches) box.focus({ preventScroll: true });
}

/* What a book needs from the app. The save is asked for each time: a sync can replace it while you read. */
const bookUi = more => ({
  S: () => S, save, speak: text => speak(text, true), play: playLines, stop: stopStoryAudio, ask: askTutor,
  gain: xp => { S.xp += xp; recordDevXp(xp); hud(); }, reward: ok => { reward(ok, ok ? 10 : 2, 1); save(); hud(); (ok ? sfx.ok : sfx.no)(); }, win: () => sfx.win(), ...more,
});
/* The reading part of the daily run with a real book: one page, or as many as you like */
function showDailyBook(dr) {
  setPlayChrome(true); drawModeBar(); drawDailyBar();
  $('pname').textContent = 'Read a page'; $('pnote').textContent = 'One page is enough for today.';
  $('pips').innerHTML = ''; $('rule').hidden = true; $('hint-btn').hidden = true; $('hint-box').hidden = true; $('nb-note').hidden = true; $('rack').innerHTML = '';
  updateBookmarkBtn(null);
  $('card').innerHTML = '<div class="daily-story"></div>';
  cur = { root: $('card'), done: false, ok: false, timer: 0 };
  const open = id => showBook($('card').firstElementChild, id, bookUi({
    open, back: () => {}, other: () => { S.set.dailyBook = false; save(); showDailyStory(dr); },
    done: () => { dr.storyDone = true; dr.stage = 'done'; dr.book = id; dr.xp += 10; save(); hud(); drawDailyBar(); showDailyResults(dr); },
  }));
  open(nextBook(S).id);
}
function showDailyStory(dr) {
  if (S.set.dailyBook) return showDailyBook(dr);
  const story = STORIES.find(s => s.id === dr.storyId) || STORIES[0];
  setPlayChrome(true);
  drawModeBar();
  drawDailyBar();
  $('pname').textContent = `Daily story · ${story.title}`;
  $('pnote').textContent = `${story.level}. Read or listen, tap any word for meaning, then answer the quick check.`;
  $('pips').innerHTML = '';
  $('rule').hidden = true; $('hint-btn').hidden = true; $('hint-box').hidden = true; $('nb-note').hidden = true; $('rack').innerHTML = '';
  updateBookmarkBtn(null);

  const dQuiz = {}, dOrder = story.quiz.map(q => shuffle(q.opts));
  let showEn = false;
  const finishStory = (skipped = false) => {
    stopStoryAudio();
    const sc = Object.values(dQuiz).filter(x => x.ok).length;
    if (!skipped) {
      const prev = S.stories[story.id];
      const prevScore = prev?.done ? prev.score : 0;
      const gain = Math.max(0, sc - prevScore) * 20;
      S.stories[story.id] = { done: true, score: Math.max(sc, prevScore) };
      if (gain > 0) { S.xp += gain; dr.xp += gain; recordDevXp(gain); }
      dr.storyScore = sc;
    }
    dr.storyDone = true;
    dr.stage = 'done';
    save(); hud(); drawDailyBar();
    showDailyResults(dr);
  };

  $('card').innerHTML = `<div class="daily-story" data-at="story">
    <div class="segs" role="group" aria-label="Parts of the story"><button type="button" data-go="story">Story</button><button type="button" data-go="quiz">Questions</button></div>
    <div class="row tools" data-seg="story">
      <button type="button" class="btn" id="ds-play">Read it to me</button>
      <button type="button" class="btn alt" id="ds-slow">Slowly</button>
      <button type="button" class="btn alt" id="ds-stop" hidden>Stop</button>
      <button type="button" class="pill" id="ds-en">Show English</button>
      <button type="button" class="plain" id="ds-book" style="margin-left:auto">Read ${esc(nextBook(S).who)} instead</button>
      <button type="button" class="plain" id="ds-skip">Skip story</button>
    </div>
    <div class="story-body box" id="ds-body" data-seg="story">${story.sentences.map((st, i) => `<div class="sent" data-s="${i}"><div class="sent-top">${whoHtml(story, i)}<div class="sent-de" lang="de">${st.de.replace(WORD_RE, m => `<span class="sw" data-sw="${esc(m)}">${m}</span>`)}</div><div class="sent-acts"><button type="button" class="ico-btn" data-say="${i}">Hear</button></div></div><div class="sent-en" data-en="${i}" hidden>${enLine(story, i)}</div></div>`).join('')}<button type="button" class="btn to-quiz" data-go="quiz">Answer the questions</button></div>
    <div id="ds-pop" class="word-pop" hidden></div>
    <div class="story-quiz box" data-seg="quiz"><h3>Quick check</h3>${story.quiz.map((q, qi) => `<div class="sq" data-qi="${qi}"><b>${qi + 1}. ${esc(q.q)}</b><div class="sq-opts">${dOrder[qi].map(o => `<button type="button" data-qo="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="sq-why" hidden></div></div>`).join('')}</div>
  </div>`;
  setSeg($('card').querySelector('.daily-story'));
  cur = { root: $('card'), done: false, ok: false, timer: 0 };

  const playDailyAudio = rate => {
    if (!voice) return toast('No German voice is installed on this device.');
    stopStoryAudio();
    const token = {}; readAudio = token;
    $('ds-stop').hidden = false;
    let i = 0;
    const stepSent = () => {
      if (readAudio !== token || viewNow !== 'play') return;
      if (i >= story.sentences.length) { readAudio = null; if ($('ds-stop')) $('ds-stop').hidden = true; document.querySelectorAll('#ds-body .sent.speaking').forEach(el => el.classList.remove('speaking')); return; }
      document.querySelectorAll('#ds-body .sent.speaking').forEach(el => el.classList.remove('speaking'));
      const row = document.querySelector(`#ds-body .sent[data-s="${i}"]`);
      if (row) { row.classList.add('speaking'); if (app.matches) row.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      const u = new SpeechSynthesisUtterance(story.sentences[i].de), as = lineVoice(story, i);
      u.voice = as.voice; u.lang = as.voice.lang; u.pitch = as.pitch; u.rate = rate; u.volume = S.set.vol > 0 ? S.set.vol / 100 : 0.4;
      i++;
      u.onend = () => { if (readAudio === token) stepSent(); };
      u.onerror = () => { if (readAudio === token) { readAudio = null; if ($('ds-stop')) $('ds-stop').hidden = true; } };
      speechSynthesis.speak(u);
    };
    stepSent();
  };
  $('ds-play').onclick = () => playDailyAudio(0.92);
  $('ds-slow').onclick = () => playDailyAudio(0.65);
  $('ds-stop').onclick = () => { stopStoryAudio(); if ($('ds-stop')) $('ds-stop').hidden = true; };
  $('ds-en').onclick = () => {
    showEn = !showEn;
    $('ds-en').classList.toggle('on', showEn);
    $('ds-body').dataset.len = showEn ? '1' : '0';
    $('ds-body').querySelectorAll('[data-en]').forEach(el => el.hidden = !showEn);
  };
  $('ds-skip').onclick = () => finishStory(true);
  $('ds-book').onclick = () => { stopStoryAudio(); S.set.dailyBook = true; save(); showDailyBook(dr); };
  $('ds-body').onclick = e => {
    const sy = e.target.closest('[data-say]');
    if (sy) { stopStoryAudio(); speak(story.sentences[+sy.dataset.say].de, true, null, lineVoice(story, +sy.dataset.say)); return; }
    const sw = e.target.closest('.sw'); if (!sw) return;
    const raw = sw.dataset.sw, found = tapped(sw, story), pop = $('ds-pop');
    pop.hidden = false;
    if (found) {
      const { base, g, en } = found, shownBase = base.replace(/^(der|die|das) /i, '');
      pop.innerHTML = `${g && ART[g] ? `<i class="chip ${g}">${ART[g]}</i>` : ''}<b>${esc(g && ART[g] ? shownBase : base)}</b><span class="en">${esc(en)}</span><button type="button" class="plain" id="dsp-say">Hear</button><button type="button" class="plain" id="dsp-x">Close</button>`;
      $('dsp-say').onclick = () => speak(base, true);
    } else {
      pop.innerHTML = `<b>${esc(raw)}</b><button type="button" class="plain" id="dsp-say">Hear</button><button type="button" class="plain" id="dsp-x">Close</button>`;
      $('dsp-say').onclick = () => speak(raw, true);
    }
    $('dsp-x').onclick = () => { pop.hidden = true; };
    speak(raw, true);
  };
  $('card').querySelectorAll('.sq').forEach(box => {
    const qi = +box.dataset.qi, q = story.quiz[qi];
    box.querySelectorAll('[data-qo]').forEach(btn => btn.onclick = () => {
      if (dQuiz[qi] !== undefined) return;
      const chosen = btn.dataset.qo, ok = chosen === q.a;
      dQuiz[qi] = { chosen, ok };
      box.querySelectorAll('[data-qo]').forEach(x => { x.disabled = true; const cls = x.dataset.qo === q.a ? 'yes' : x === btn ? 'no' : ''; if (cls) x.classList.add(cls); });
      const why = box.querySelector('.sq-why'); why.hidden = false; why.textContent = (ok ? 'Right. ' : 'Not quite. ') + q.why;
      if (Object.keys(dQuiz).length === story.quiz.length) {
        const doneWrap = document.createElement('div');
        doneWrap.className = 'row';
        doneWrap.style.marginTop = '12px';
        doneWrap.innerHTML = '<button type="button" class="btn" id="ds-finish">Finish daily run</button>';
        $('card').querySelector('.story-quiz').appendChild(doneWrap);
        $('ds-finish').onclick = () => finishStory(false);
        doneWrap.scrollIntoView({ block: 'nearest' });
      }
    });
  });
}

function showDailyResults(dr) {
  setPlayChrome(true);
  drawModeBar();
  drawDailyBar();
  sfx.win();
  const story = STORIES.find(s => s.id === dr.storyId);
  const acc = dr.n ? Math.round(dr.ok / dr.n * 100) : 100;
  const newW = (dr.newWordIds || []).map(id => WORD[id]).filter(Boolean);
  const month = knownInAMonth(S), dayEnd = new Date(); dayEnd.setHours(47, 59, 59);
  const tomorrow = [...Object.values(S.w).map(w => w[1]), ...Object.values(S.p).filter(p => p.c).map(p => p.due), ...Object.values(S.s).map(x => x[1])].filter(t => t <= +dayEnd).length;
  const crackedP = (dr.crackedIds || []).map(id => PAT[id]).filter(Boolean), today0 = new Date().setHours(0, 0, 0, 0), wrote = Object.values(S.own).filter(x => x.de && x.at >= today0);
  $('pname').textContent = 'Daily run complete';
  $('pnote').textContent = `${streakDays()} day streak · ${S.days[dayKey()] || 0} answers today`;
  $('pips').innerHTML = '';
  $('rule').hidden = true; $('hint-btn').hidden = true; $('hint-box').hidden = true; $('nb-note').hidden = true; $('rack').innerHTML = '';
  updateBookmarkBtn(null);
  $('card').innerHTML = `<div class="win">
    <h2>Daily run complete!</h2>
    <div class="nums">
      <div><b>${dr.n}</b>cards</div>
      <div><b>${acc}%</b>accuracy</div>
      <div><b>+${dr.xp}</b>XP</div>
      <div><b>${streakDays()}</b>day streak</div>
      <div><b>${month}${month > (dr.base || 0) ? `<small> +${month - (dr.base || 0)} today</small>` : ''}</b>words you would still know in a month</div>
    </div>
    <p>${tomorrow ? `Tomorrow ${tomorrow} card${tomorrow === 1 ? '' : 's'} will be ready to review.` : 'Nothing is due tomorrow, so it will be all new ground.'}</p>
    ${newW.length ? `<p>New words met today (tap to hear):</p><div class="exs">${newW.map(w => `<button type="button" data-drsay="${esc(withArt(w))}">${esc(withArt(w))} = ${esc(w.en)}</button>`).join('')}</div>` : ''}
    ${wrote.length ? `<p>Sentences you wrote today:</p><div class="exs">${wrote.map(x => `<button type="button" data-drsay="${esc(x.de)}">${esc(x.de)}</button>`).join('')}</div>` : ''}
    ${crackedP.length ? `<p>Patterns cracked: ${crackedP.map(p => `<b>${esc(p.title)}</b>`).join(', ')}</p>` : ''}
    ${dr.book ? `<p>You read a page of <b lang="de">${esc(BOOK[dr.book].title)}</b> (${esc(BOOK[dr.book].by)}).</p>` : story && S.stories[story.id]?.done ? `<p>Story read: <b>${esc(story.title)}</b> (${story.level})</p>` : ''}
    <div class="row">
      <button class="btn" id="dr-mix" type="button">Keep playing (Mix)</button>
      <button class="btn alt" id="dr-blitz" type="button">60s Blitz</button>
      <button class="btn alt" id="dr-again" type="button">Bonus daily run</button>
    </div>
  </div>`;
  $('card').querySelectorAll('[data-drsay]').forEach(b => b.onclick = () => speak(b.dataset.drsay, true));
  $('dr-mix').onclick = () => { S.mode = 'mix'; S.focus = ''; save(); next(); };
  $('dr-blitz').onclick = () => { location.hash = 'blitz'; };
  $('dr-again').onclick = () => { ensureDailyRun(true); save(); next(); };
  cur = { root: $('card'), done: true, ok: true, next: () => { S.mode = 'mix'; save(); next(); }, timer: 0 };
}

function next() {
  clearTimeout(cur?.timer);
  stopSpeechRec();
  if (panels.length) return panels.shift()();
  if (!S.set.onboarded && S.ans === 0 && !Object.keys(S.p).length && !Object.keys(S.w).length && !S.focus) {
    return showWelcome();
  }
  setPlayChrome(true);
  if (S.mode === 'daily' && !S.focus) {
    const dr = ensureDailyRun();
    if ((dr.stage === 'make' || dr.stage === 'story') && queue.length && drained++ < 10) queue[0].at = 0; // first the cards that are still waiting to be asked again
    else if (dr.stage === 'make') { queue = []; return showMake(nextMake(S, dr.newWordIds, dr.makeDone)); }
    else if (dr.stage === 'story') { queue = []; drained = 0; return showDailyStory(dr); }
    if (dr.stage === 'done') return showDailyResults(dr);
  }
  if (S.mode === 'write' && !S.focus) return showMake(nextMake(S, [], 1));
  if (scrollY) scrollTo(0, 0);
  $('card-shell').scrollTop = 0;
  step++; const c = pick(); recent = [c.key, ...recent].slice(0, 10);
  meta(c); drawDailyBar(); drawRack(c);
  const me = show($('card'), c, (ok, me) => answered(c, ok, me)); me.next = next;
}
function answered(c, ok, me) {
  const pat = c.src.t === 'p', s = pat ? pst(c.src.id) : null, free = pat ? s.n < 2 && !s.c : c.src.t === 's' ? !S.s[c.src.id] : !S.w[c.src.id], before = level(S.xp), k = dayKey(), first = !S.days[k];
  if (ok) { S.combo++; S.best = Math.max(S.best, S.combo); sfx.ok(S.combo - 1); } else { if (!free) S.combo = 0; sfx.no(); }
  const { isNewWord, cracked, xp: xpGain, finished } = learnFrom(c, ok, me, mult());
  round.n++; if (ok) round.ok++; round.xp += xpGain;
  if (S.ans >= 8 && !$('legend').hidden) { S.set.onboarded = true; $('legend').hidden = true; }
  if (pat && !s.c && s.n === 24) panels.push(() => rulePanel(PAT[c.src.id], false));

  // Advance Daily Run progress when in daily mode
  if (S.mode === 'daily' && !S.focus) {
    const dr = ensureDailyRun();
    dr.n++; if (ok) dr.ok++; dr.xp += xpGain;
    if (isNewWord && !dr.newWordIds.includes(c.src.id)) dr.newWordIds.push(c.src.id);
    if (cracked && !dr.crackedIds.includes(c.src.id)) dr.crackedIds.push(c.src.id);
    if (dr.stage === 'review') {
      dr.reviewDone++;
      if (dr.reviewDone >= dr.reviewTarget) dr.stage = 'new';
    } else if (dr.stage === 'new') {
      dr.newDone++;
      if (dr.newDone >= dr.newTarget) dr.stage = 'talk';
    } else if (dr.stage === 'talk' && c.src.t === 's') {
      dr.talkDone++;
      if (dr.talkDone >= dr.talkTarget && !openBend(S)) dr.stage = 'make'; // never stop in the middle of a family
    }
  }

  const src = c.src, qid = src.t === 's' ? c.key : src.id, later = (gap, make) => queue.push({ at: step + gap + rnd(3), id: qid, make });
  queue = queue.filter(q => q.id !== qid);
  if (src.t === 's') {
    if (!ok) later(3, () => scard(src.id, { step: c.step ?? -1, mode: c.kind === 'pick' && src.id[0] !== 'b' ? c.mode : '' }) || pickNext('talk'));
    else if (src.id[0] !== 'b' && !(strengthOf(S.s[src.id]) > 0)) later(4, () => scard(src.id) || pickNext('talk')); // you spotted it, now say it yourself
  } else if (src.t === 'w') {
    if (!ok) later(3, () => wordNow(WORD[src.id], S.set.type || c.kind !== 'type' ? { forceMode: c.mode } : {})); // the same task again: that is the one you missed
    else if (!(S.w[src.id][4] > 0)) later(4, () => wordNow(WORD[src.id])); // you recognised it, now pull it out of memory
  } else if (!ok) {
    const idx = /^\w+:(\d+)/.exec(c.key)?.[1];
    later(3, () => PAT[src.id].gen ? { ...c, clues: undefined } : patternCard(PAT[src.id], +idx, c.kind === 'type'));
  }
  { const key = rackKey(c), html = c.src.t === 'w' || isArt(c) ? chipped(c.src.t === 'w' ? c.ev : c.full + ' = ' + c.en) : hl(c.ev); racks[key] = [html, ...(racks[key] || []).filter(x => x !== html)].slice(0, 6); }
  if (cracked) { if (S.focus === 'p:' + c.src.id) S.focus = ''; panels.push(() => rulePanel(PAT[c.src.id], true)); }
  if (finished) {
    const r = { ...round }, gotShield = S.grace.shields < 3;
    if (gotShield) S.grace.shields++;
    round = { n: 0, ok: 0, t: NOW(), xp: 0 };
    panels.push(() => printPanel(finished, r, gotShield));
  }
  if (level(S.xp) > before) toast(`Rank ${level(S.xp)}!`);
  else if (S.days[k] === S.set.goal && S.mode !== 'daily') toast(`Daily goal reached (${S.set.goal})!`);
  else if (first && streakDays() > 1) toast(`${streakDays()} days in a row!`);
  save(); hud(); meta(c, ok ? 'right' : 'wrong'); drawDailyBar(); drawRack(c);
  if (ok) { $('combo').classList.remove('pop'); void $('combo').offsetWidth; $('combo').classList.add('pop'); }
  const willSpeak = !!c.sayAfter || !c.hear || !ok;
  if (willSpeak) speak(c.sayAfter || c.say);
  if (ok && S.set.speed < 2) {
    // Wait until after back.innerHTML renders so nextDelay measures the actual visible feedback text.
    me.willSpeak = willSpeak;
  }
  return pat && (s.c || s.n > 9) ? PAT[c.src.id].rule : '';
}
function panel(html, cls = '') {
  $('card').innerHTML = `<div class="win ${cls}">${html}<button class="btn go" type="button">Keep going</button></div>`;
  $('pips').innerHTML = ''; $('rule').hidden = true; $('hint-btn').hidden = true; $('hint-box').hidden = true; $('nb-note').hidden = true; $('rack').innerHTML = '';
  updateBookmarkBtn(null);
  cur = { root: $('card'), done: true, ok: true, next, timer: 0 }; $('card').querySelector('.go').onclick = next;
}
const examples = (p, n = 6) => { const seen = new Set(); for (let i = 0; i < n * 4 && seen.size < n; i++) seen.add(hl((p.gen ? patternCard(p) : patternCard(p, i % p.items.length)).ev)); return `<div class="exs">${[...seen].map(x => `<span>${x}</span>`).join('')}</div>`; };
function rulePanel(p, won) {
  $('pname').textContent = p.title; $('pnote').textContent = won ? '+100 XP' : ''; if (won) sfx.win();
  const readyStory = won ? STORIES.find(st => !S.stories[st.id]?.done && st.patterns.includes(p.id) && st.patterns.filter(pid => S.p[pid]?.c).length >= Math.ceil(st.patterns.length * 0.75)) : null;
  panel(`<h2>${won ? 'Cracked it' : 'Here is the rule'}</h2>${p.formula ? `<div class="formula">${esc(p.formula)}</div>` : ''}<p>${ttl(p.rule)}</p>${p.hook ? `<p>${hl(p.hook)}</p>` : ''}${examples(p, 6)}${won ? justOpened().map(x => `<p><b>You have unlocked a new landscape: ${esc(x.title)}.</b> It comes up after this print.</p>`).join('') : ''}${readyStory ? `<button class="btn alt" id="rp-story" type="button">Read “${esc(readyStory.title)}” (${readyStory.level})</button>` : ''}`);
  if (readyStory && $('rp-story')) $('rp-story').onclick = () => { openBookId = ''; openStoryId = readyStory.id; drawn.delete('read'); location.hash = 'read'; };
}
function printPanel(seed, r, gotShield = false) {
  sfx.win();
  const { print } = getPrintMeta(seed), secs = Math.round((NOW() - r.t) / 1000);
  $('pname').textContent = print.title; $('pnote').textContent = print.subtitle;
  panel(`<h2>${esc(print.title)} is finished</h2>
    <div class="win-print"><img alt="" src="${printShot(seed, 20, '0 0 400 500')}"></div>
    <div class="nums"><div><b>${Math.round(r.ok / Math.max(1, r.n) * 100)}%</b>right</div><div><b>${secs < 600 ? `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}` : Math.round(secs / 60) + ' min'}</b>time</div><div><b>${r.xp}</b>XP</div></div>
    <p>It is in your collection under Progress.${gotShield ? ' +1 streak shield earned!' : ''} Next up: ${esc(getPrintMeta(S.seed).print.title)}.</p>`);
  const go = () => { drawPrint(false); next(); };
  cur.next = go; $('card').querySelector('.go').onclick = go;
}

if ($('bm-btn')) $('bm-btn').onclick = () => { if (cur?.card?.src) toggleBookmark(cur.card.src); };
$('rule').onclick = () => { const c = cur?.card; if (c?.src.t === 'p') sheet(PAT[c.src.id], true); };
$('unfocus').onclick = () => { S.focus = ''; save(); next(); };
$('mute').onclick = () => {
  if (S.set.sound && S.set.vol > 0) { S.set.sound = false; window.speechSynthesis?.cancel(); }
  else { S.set.sound = true; if (S.set.vol <= 0) S.set.vol = 50; }
  save(); hud();
};
$('sync-btn').onclick = openSync;
$('theme-btn').onclick = () => { S.set.theme = isDarkNow() ? 'light' : 'dark'; save(); applyTheme(); if (viewNow === 'progress') drawProgress(); };
$('help-btn').onclick = openShortcuts;

/* ================= Modals: Cloud Save, Pattern Dossier, Shortcuts, Placement ================= */
function openSync() {
  const status = !canCloud ? 'Progress is saved in this browser. Open the deployed site to save automatically across all your devices.'
    : syncState === 'synced' ? 'Your progress saves automatically and stays in sync wherever you open the site.'
      : syncState === 'busy' ? 'Saving now…'
        : syncState === 'error' ? 'The cloud can’t be reached right now. Your progress is safe on this device and will sync automatically when back online.' : 'Cloud save is ready.';
  openSheet(`<h2 id="s-title">Cloud save</h2><p class="lead">${esc(status)}</p>
    <p>${S.ans.toLocaleString('en')} answers · ${S.xp.toLocaleString('en')} XP · ${Object.keys(S.w).length} words met.</p>
    <div class="row">${canCloud ? '<button class="btn" id="sync-now" type="button">Sync now</button>' : ''}<button class="btn alt" id="s-close" type="button">Close</button></div>`);
  if (canCloud && $('sync-now')) $('sync-now').onclick = async () => { await syncPull(false); await syncPush(false); openSync(); };
}

function openShortcuts() {
  openSheet(`<h2 id="s-title">Keyboard shortcuts</h2><div class="keys">${[['1 to 4', 'Pick an answer, or place a tile'], ['Space', 'Next card (or tap mic)'], ['H', 'Hint, press twice for the rule'], ['E', 'Show the rule'], ['B', 'Save / bookmark this card'], ['M', 'Start / stop microphone'], ['R', 'Hear it'], ['S', 'Hear it slowly'], ['Backspace', 'Take back a tile'], ['← →', 'Turn the page in a book'], ['?', 'This list']].map(([k, t]) => `<kbd>${k}</kbd><span>${t}</span>`).join('')}</div>
    <div class="row"><button class="btn alt" id="s-close" type="button">Close</button></div>`);
}

function openPlacement() {
  let idx = 0; const hits = {};
  const render = () => {
    if (idx >= PLACEMENT.length) {
      const res = scorePlacement(hits);
      openSheet(`<h2 id="s-title">Start at ${res.level}</h2>
        <p>${esc(res.summary)}</p>
        <p class="lead">${res.preCrackIds.length ? `This marks ${res.preCrackIds.length} earlier patterns and ${res.preWordIds.length} earlier words as known, with light check-in reviews spread across the coming weeks.` : 'You begin with the very first sound shift and A1 words.'}</p>
        <div class="row"><button class="btn" id="pl-apply" type="button">Start at ${res.level}</button><button class="btn alt" id="s-close" type="button">Cancel</button></div>`);
      $('pl-apply').onclick = () => {
        applyPlacement(S, res, NOW());
        S.wordFloor = res.level;
        S.daily = null;
        save(); $('sheet').close(); playNow(); toast(`Ready at ${res.level}!`);
      };
      return;
    }
    const q = PLACEMENT[idx], opts = shuffle(q.opts);
    openSheet(`<p class="lead">Question ${idx + 1} of ${PLACEMENT.length}</p>
      <h2 id="s-title">${esc(q.q)}</h2>
      <p class="lead">${esc(q.en)}</p>
      <div class="opts">${opts.map(o => `<button type="button" class="opt bare" data-po="${esc(o)}">${esc(o)}</button>`).join('')}</div>
      <div class="row"><button class="btn alt" id="pl-skip" type="button">I don’t know</button><button class="plain" id="s-close" type="button">Stop</button></div>`);
    $('sheet-in').querySelectorAll('[data-po]').forEach(b => b.onclick = () => {
      if (b.dataset.po === q.a) hits[q.level] = (hits[q.level] || 0) + 1;
      idx++; render();
    });
    $('pl-skip').onclick = () => { idx++; render(); };
  };
  render();
}

function sheet(p, reveal) {
  const s = S.p[p.id], known = s?.c || reveal, i = ROUTE.indexOf(p.id);
  const d = $('sheet'); cur?.pauseTimer?.();
  openSheet(`<h2 id="s-title">${ttl(known ? p.title : p.teaser)}</h2>
    <p class="lead">${p.level}. ${s?.n ? `${s.ok} of ${s.n} right${s.c ? ', cracked' : ''}.` : 'Not played yet.'}</p>
    ${known && p.formula ? `<div class="formula">${esc(p.formula)}</div>` : ''}
    <p id="s-rule">${known ? ttl(p.rule) : 'You have not cracked this one yet. Drill it and spot what the examples share.'}</p>
    ${known && p.hook ? `<p>${hl(p.hook)}</p>` : ''}
    ${known && p.trap ? `<p><span class="label">Watch out.</span> ${hl(p.trap)}</p>` : ''}
    ${known ? examples(p) : ''}
    <div class="row">
      <button class="btn" id="s-drill" type="button">Drill this</button>
      ${known ? '' : '<button class="btn alt" id="s-show" type="button">Show the rule</button>'}
      ${s?.c ? '' : '<button class="btn alt" id="s-mark" type="button">I know this</button><button class="btn alt" id="s-from" type="button">Start the route here</button>'}
      <button class="btn alt" id="s-close" type="button">Close</button>
    </div>`, worldPrint(p.world), worldFill(p.world));
  $('s-drill').onclick = () => { d.close(); S.focus = 'p:' + p.id; save(); playNow(); };
  if ($('s-show')) $('s-show').onclick = () => sheet(p, true);
  if ($('s-mark')) $('s-mark').onclick = () => { const st = pst(p.id); st.c = NOW(); st.box = 2; st.due = NOW() + PATTERN_GAPS[2]; save(); d.close(); refresh(); toast('Marked as known'); };
  if ($('s-from')) $('s-from').onclick = () => { d.close(); S.from = i; S.focus = ''; save(); toast('The route now starts here'); playNow(); };
}
$('sheet').onclick = e => { if (e.target === $('sheet')) $('sheet').close(); };
$('sheet').addEventListener('close', () => { if (cur?.done && cur.ok && !cur.paused && cur.card && viewNow === 'play') next(); });
function playNow() { panels = []; queue = []; parked = null; if (viewNow === 'play') next(); else { cur = null; location.hash = 'play'; } }

/* ================= Keyboard ================= */
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === '?' && !e.target.matches?.('input,textarea')) { e.preventDefault(); return openShortcuts(); }
  if (e.key === 'Escape') {
    if (viewNow === 'read') { const pop = $('word-pop'); if (pop && !pop.hidden) { pop.hidden = true; return; } }
    const bk = document.querySelector('.view:not([hidden]) .bk-pop:not([hidden]) [data-do="x"]'); if (bk) return bk.click();
  }
  if (viewNow === 'read' && openBookId && !$('sheet').open && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { const b = $('read-view').querySelector(e.key === 'ArrowRight' ? '.bk-next' : '.bk-prev'); if (b) { e.preventDefault(); b.click(); } return; }
  if (!cur || $('sheet').open) return;
  const v = location.hash.slice(1) || 'play', live = v === 'play' || (v === 'blitz' && run); if (!live) return;
  const inField = e.target.matches?.('input,textarea'), onCtl = e.target.closest?.('header,.meta,#b-quit,.say,.slow,#mode-bar');
  if (inField && !(cur.done && (e.key === ' ' || e.key === 'Enter'))) return;
  if (onCtl && (e.key === ' ' || e.key === 'Enter')) return;
  if (e.key === ' ' || e.key === 'Enter') { if (e.repeat) return e.preventDefault(); if (cur.done) { e.preventDefault(); cur.next?.(); } else if (cur.toggleMic && !onCtl) { e.preventDefault(); cur.toggleMic(); } else if (!onCtl && e.target === document.body) e.preventDefault(); return; }
  if (/^[1-9]$/.test(e.key)) { e.preventDefault(); if (e.repeat) return; if (cur.done) { if (cur.ok) cur.next?.(); } else if (cur.put) cur.put(+e.key - 1); else cur.choose?.(+e.key - 1); }
  else if (e.key === 'Backspace' && cur.undo) { e.preventDefault(); cur.undo(); }
  else if (e.key.toLowerCase() === 'm' && cur.toggleMic && !cur.done) { e.preventDefault(); cur.toggleMic(); }
  else if (e.key.toLowerCase() === 'r' && cur.card && (cur.done || cur.card.hear || cur.promptSay)) { if (cur.done && viewNow === 'play') cur.pauseTimer?.(); speak(cur.done || cur.card.hear ? cur.card.say : cur.promptSay, true, 0.95); }
  else if (e.key.toLowerCase() === 's' && cur.card && (cur.done || cur.card.hear || cur.promptSay)) { if (cur.done && viewNow === 'play') cur.pauseTimer?.(); speak(cur.done || cur.card.hear ? cur.card.say : cur.promptSay, true, 0.65); }
  else if (e.key.toLowerCase() === 'h' && v === 'play') triggerHint();
  else if (e.key.toLowerCase() === 'b' && v === 'play' && cur.card?.src) toggleBookmark(cur.card.src);
  else if (e.key.toLowerCase() === 'e' && v === 'play' && cur.card?.src.t === 'p') sheet(PAT[cur.card.src.id], true);
});

/* ================= Blitz ================= */
let run = null;
/* Picture number i from the six landscapes everyone has, in their first edition, then the second and the third */
const pictureNo = i => Math.floor(i / 6) * PRINTS.length + i % 6 + 1;
const WEAK_DECK = { gender: 'art', plural: 'wk', case: 'cas', prep: 'cas', adj: 'cas', verb: 'vrb', past: 'str', order: 'ord', mood: 'adv', vocab: 'wrd' };
function drawDecks() {
  const weak = weakTag(S), tip = weak && WEAK_DECK[weak.tag], list = [...DECKS].sort((a, b) => (b.id === tip) - (a.id === tip));
  $('decks').innerHTML = list.map(d => {
    const no = DECKS.indexOf(d), seed = pictureNo(no), best = S.pb[d.id]?.s || 0;
    return `<button class="deck${d.id === tip ? ' tip' : ''}" type="button" data-d="${d.id}"><span class="deck-art" style='background-image:${shot(seed, 8 + Math.min(12, best >> 1), stripBox(seed, 440, 200))}'></span><span class="deck-t"><b>${d.name}</b><span>${d.id === tip ? `Good for you now: you miss ${Math.round(weak.rate * 100)}% on ${weak.tag}. ` : ''}${d.note}</span></span>${best ? `<em><small>Best</small>${best}</em>` : ''}</button>`;
  }).join('');
}
$('decks').onclick = e => { const b = e.target.closest('[data-d]'); if (b) startRun(DECKS.find(d => d.id === b.dataset.d)); };
function startRun(deck) {
  const pb = S.pb[deck.id]; run = { deck, t0: performance.now(), lost: 0, score: 0, n: 0, times: [], misses: [], combo: 0, pb, printsFinished: [], ink: 0 };
  $('blitz-menu').hidden = true; $('blitz-run').hidden = false; drawStrip(); $('r-row').hidden = !pb; $('r-pb').textContent = pb?.s ?? ''; $('b-quit').textContent = 'Stop this run'; document.querySelector('.clock').hidden = document.querySelector('.race').hidden = false; scrollTo(0, 0);
  const mine = run, tick = () => {
    if (run !== mine || run.over) return; const el = (run.pause || performance.now()) - run.t0 + run.lost, left = 60000 - el;
    $('r-clock').style.transform = `scaleX(${Math.max(0, left / 60000)})`;
    const top = Math.max(20, pb?.s || 0, run.score), ghost = pb ? pb.t.filter(t => t <= el).length : 0; $('r-you').style.width = run.score / top * 100 + '%'; $('r-best').style.width = ghost / top * 100 + '%'; $('r-score').textContent = run.score;
    if (left <= 0) return endRun(); requestAnimationFrame(tick);
  }; runNext(); tick();
}
function runNext() {
  if (!run || run.over) return; if (run.pause) { run.t0 += performance.now() - run.pause; run.pause = 0; } let c, i = 0; do c = run.deck.make(); while (recent.includes(c.key) && i++ < 10); recent = [c.key, ...recent].slice(0, 10);
  const me = show($('bcard'), c, (ok, me2) => {
    run.n++; const { cracked, finished } = learnFrom(c, ok, me2, .6);
    if (ok) { run.score++; run.combo++; run.times.push(Math.round(performance.now() - run.t0 + run.lost)); sfx.ok(run.combo - 1); }
    else { run.combo = 0; run.lost += 3000; run.misses.push(c); sfx.no(); }
    run.ink += me2.ink;
    if (cracked) toast('Pattern cracked: ' + PAT[c.src.id].title);
    if (finished) { if (S.grace.shields < 3) S.grace.shields++; run.printsFinished.push(finished); drawPrint(false); toast(`Finished print: ${getPrintMeta(finished).print.title}!`); }
    save(); hud(); if (holds(c)) run.pause = performance.now(); me2.timer = setTimeout(runNext, holds(c) ? 1600 : ok ? 180 : 1200); return '';
  }, true); me.next = runNext;
}
function endRun() {
  const r = run; r.over = true; clearTimeout(cur?.timer); const best = r.pb?.s || 0, rec = r.score > best; if (rec) S.pb[r.deck.id] = { s: r.score, t: r.times }; save(); hud(); if (rec) sfx.win();
  document.querySelector('.clock').hidden = document.querySelector('.race').hidden = true; $('b-quit').textContent = 'All decks';
  const miss = [...new Map(r.misses.map(c => [c.key, c])).values()].slice(0, 8);
  const printNote = r.printsFinished.length
    ? `<p>Finished ${r.printsFinished.length} print${r.printsFinished.length > 1 ? 's' : ''}: <b>${r.printsFinished.map(sd => esc(getPrintMeta(sd).print.title)).join(', ')}</b> (+${colourText(r.ink)})</p>`
    : r.score > 0 ? `<p>+${colourText(r.ink)} printed on ${esc(getPrintMeta(S.seed).print.title)} (${S.fill}/20).</p>` : '';
  $('bcard').innerHTML = `<div class="win"><h2>${rec ? (best ? 'New best run' : 'First run on the board') : 'Time is up'}</h2><div class="nums"><div><b>${r.score}</b>right</div><div><b>${r.n ? Math.round(r.score / r.n * 100) : 0}%</b>accuracy</div><div><b>${Math.max(best, r.score)}</b>best</div></div>${printNote}${miss.length ? `<p>You missed these (tap to hear):</p><div class="exs">${miss.map(c => `<button type="button" data-bsay="${esc(c.say)}">${hl(c.full)}${c.src.t === 'w' ? ' = ' + esc(c.en) : ''}</button>`).join('')}</div>` : ''}<div class="row"><button class="btn go" type="button">Run it again</button>${miss.length ? '<button class="btn alt" id="b-drill-miss" type="button">Drill these misses</button>' : ''}</div></div>`;
  $('bcard').querySelectorAll('[data-bsay]').forEach(b => b.onclick = () => speak(b.dataset.bsay, true));
  if ($('b-drill-miss')) $('b-drill-miss').onclick = () => { blitzMissQueue = miss.slice(); S.focus = 'blitz-miss'; save(); playNow(); };
  const again = () => { if (performance.now() - ended > 500) startRun(r.deck); }, ended = performance.now();
  cur = { root: $('bcard'), done: true, ok: false, next: again, timer: 0 }; $('bcard').querySelector('.go').onclick = again;
}
function stopRun() { if (!run) return; clearTimeout(cur?.timer); run.over = true; run = null; cur = null; $('blitz-run').hidden = true; $('blitz-menu').hidden = false; drawDecks(); drawStrip(); }
$('b-quit').onclick = stopRun;

/* ================= Patterns: every world has a landscape that gains colour as you crack it ================= */
const worldPrint = id => pictureNo(WORLDS.findIndex(x => x[0] === id));
const worldFill = id => { const l = PATTERNS.filter(p => p.world === id); return Math.round(20 * l.filter(p => S.p[p.id]?.c).length / l.length); };
let patLv = 'All', patSt = 'All';
function drawPatterns() {
  const n = PATTERNS.filter(p => S.p[p.id]?.c).length, fi = frontierInfo(S), f = S.focus[0] === 'p' ? S.focus.slice(2) : fi.id;
  const gateMsg = fi.blockedBy ? ` Next tier (${fi.blockedBy.nextLevel}) unlocks after ${fi.blockedBy.known}/${fi.blockedBy.required} ${fi.blockedBy.prevLevel} words are known.` : '';
  $('pat-sum').textContent = `${n} of ${PATTERNS.length} cracked. Every one you crack puts more colour in its landscape.${gateMsg}`;
  $('pat-levels').innerHTML = ['All', 'A1', 'A2', 'B1', 'B2', 'C1'].map(l => `<button type="button" class="pill ${patLv === l ? 'on' : ''}" data-plv="${l}">${l}</button>`).join('');
  $('pat-status').innerHTML = ['All', 'Due', 'Cracked', 'In Progress', 'New'].map(l => `<button type="button" class="pill ${patSt === l ? 'on' : ''}" data-pst="${l}">${l}</button>`).join('');
  const q = fold($('pat-find').value || ''), now = NOW();
  const match = p => {
    if (patLv !== 'All' && p.level !== patLv) return false;
    const s = S.p[p.id];
    if (patSt === 'Due' && !(s?.c && (s.due || 0) <= now)) return false;
    if (patSt === 'Cracked' && !s?.c) return false;
    if (patSt === 'In Progress' && !(s?.n && !s.c)) return false;
    if (patSt === 'New' && s?.n) return false;
    if (q && !fold(p.title + ' ' + p.teaser + ' ' + p.rule + ' ' + (p.formula || '')).includes(q)) return false;
    return true;
  };
  if ($('world-jump')) {
    $('world-jump').innerHTML = WORLDS.map(([id, name]) => {
      const all = PATTERNS.filter(p => p.world === id);
      const cr = all.filter(p => S.p[p.id]?.c).length;
      const hasMatch = all.some(match);
      return `<button type="button" class="pill ${hasMatch ? '' : 'empty'}" data-jump="${id}">${esc(name)}<span class="cnt">${cr}/${all.length}</span></button>`;
    }).join('');
  }
  $('pat-list').innerHTML = WORLDS.map(([id, name, note]) => {
    const items = PATTERNS.filter(p => p.world === id && match(p));
    if (!items.length) return '';
    const allInWorld = PATTERNS.filter(p => p.world === id), crackedInWorld = allInWorld.filter(p => S.p[p.id]?.c).length;
    return `<div class="world" id="world-${id}"><div class="banner" style='background-image:${shot(worldPrint(id), worldFill(id), stripBox(worldPrint(id), 1200, 150))}'></div><div class="world-head"><h2>${name}</h2><div class="row"><span class="lead">${crackedInWorld} of ${allInWorld.length} cracked</span><button type="button" class="btn alt" data-dw="${id}">Drill them all</button></div></div><p>${note}</p><div class="quilt">${items.map(p => {
      const s = S.p[p.id], st = strength(p.id), isDue = s?.c && (s.due || 0) <= now;
      const inProg = !!(s?.n && !s.c);
      const stLabel = isDue ? 'Due for review' : st ? ['', 'Cracked', 'Strong', 'Mastered'][st] : inProg ? `${ones(s.h.slice(-8))} of ${Math.min(8, s.h.length)} right` : p.id === f ? 'Up next' : 'New';
      const pct = inProg ? Math.min(100, Math.round(ones(s.h.slice(-8)) / 7 * 100)) : 0;
      return `<button type="button" class="pat ${p.id === f ? 'now' : ''} ${st ? 'cracked' : ''}" data-p="${p.id}">
        <b>${ttl(s?.c ? p.title : p.teaser)}</b>${s?.c && p.formula ? `<small>${esc(p.formula)}</small>` : ''}
        <span class="pat-top"><span>${p.level}</span><span>${stLabel}</span></span>
        ${inProg ? `<span class="pat-bar" aria-hidden="true"><i style="width:${pct}%"></i></span>` : ''}
      </button>`;
    }).join('')}</div></div>`;
  }).join('') || '<p class="lead">No patterns match that filter.</p>';
}
$('pat-find').oninput = drawPatterns;
$('pat-levels').onclick = e => { const b = e.target.closest('[data-plv]'); if (b) { patLv = b.dataset.plv; drawPatterns(); } };
$('pat-status').onclick = e => { const b = e.target.closest('[data-pst]'); if (b) { patSt = b.dataset.pst; drawPatterns(); } };
if ($('world-jump')) $('world-jump').onclick = e => {
  const b = e.target.closest('[data-jump]'); if (!b) return;
  const el = $('world-' + b.dataset.jump);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
$('pat-list').onclick = e => {
  const dw = e.target.closest('[data-dw]'); if (dw) { S.focus = 'w:' + dw.dataset.dw; save(); return playNow(); }
  const b = e.target.closest('[data-p]'); if (b) sheet(PAT[b.dataset.p], false);
};

/* ================= Read Studio ================= */
let readLv = 'All', openStoryId = null, openBookId = '', readAudio = null, readShadow = false, shadowTimer = 0;
const storyQuizState = {}, storyQuizOrder = {}, storyPeeked = {}, storyUnblurred = {};
const STORY_PRINT = { cafe: 'altstadt', wohnung: 'berlin', muenchen: 'alpen', bahnhof: 'viadukt', handy: 'altstadt', 'berlin-wg': 'berlin', arzt: 'schwarzwald', see: 'alpen', verspaetung: 'viadukt', vorstellung: 'berlin', geburtstag: 'nordsee', 'warum-deutsch': 'altstadt', homeoffice: 'schwarzwald', nachrichten: 'nordsee', komposita: 'viadukt', gemuetlichkeit: 'schwarzwald',
  baeckerei: 'schwarzwald', schirm: 'berlin', momo: 'nordsee', nachbar: 'altstadt', sonntag: 'viadukt', krimi: 'nordsee', flohmarkt: 'berlin', geige: 'altstadt', nebel: 'alpen', schalter: 'schwarzwald', nachtzug: 'viadukt', rezept: 'nordsee' };
/* Stories that share a landscape each get another edition of it */
const storyPrint = id => { const land = STORY_PRINT[id] || 'alpen', same = STORIES.filter(s => (STORY_PRINT[s.id] || 'alpen') === land); return printById(land) + Math.max(0, same.findIndex(s => s.id === id)) % 3 * PRINTS.length; };
const lens = { g: true, v: false, c: false, k: false, en: false, blur: false };
function stopStoryAudio() {
  readAudio = null;
  clearTimeout(shadowTimer); shadowTimer = 0;
  window.speechSynthesis?.cancel();
  document.querySelectorAll('.sent.speaking,.sent.shadowing').forEach(el => el.classList.remove('speaking', 'shadowing'));
  document.querySelectorAll('.shadow-bar').forEach(el => el.remove());
  const st = $('rd-stop'); if (st) st.hidden = true;
  document.querySelectorAll('.ln.speaking').forEach(el => el.classList.remove('speaking'));
  document.querySelectorAll('.bk-stop').forEach(el => { el.hidden = true; });
}
/* Reads lines aloud, each one in breaths. onLine hears which line is next, and null at the end. */
function playLines(lines, rate, onLine) {
  if (!voice) return toast('No German voice is installed on this device.');
  stopStoryAudio();
  const token = readAudio = {}, bits = lines.flatMap((l, i) => l.map((text, k) => ({ text, i, first: !k })));
  const step = () => {
    if (readAudio !== token) return;
    const bit = bits.shift(); if (!bit) { readAudio = null; return onLine(null); }
    if (bit.first) onLine(bit.i);
    const u = new SpeechSynthesisUtterance(bit.text);
    u.voice = voice; u.lang = voice.lang; u.rate = rate; u.volume = S.set.vol > 0 ? S.set.vol / 100 : 0.4;
    u.onend = step; u.onerror = () => { if (readAudio === token) { readAudio = null; onLine(null); } };
    speechSynthesis.speak(u);
  };
  step();
}
function playStory(story, rate, startIdx = 0) {
  if (!voice) return toast('No German voice is installed on this device.');
  stopStoryAudio();
  const token = {};
  readAudio = token;
  const stopBtn = $('rd-stop'); if (stopBtn) stopBtn.hidden = false;
  let i = startIdx;
  const nextSent = () => {
    if (readAudio !== token || viewNow !== 'read' || openStoryId !== story.id) return;
    if (i >= story.sentences.length) return stopStoryAudio();
    document.querySelectorAll('.sent.speaking,.sent.shadowing').forEach(el => el.classList.remove('speaking', 'shadowing'));
    document.querySelectorAll('.shadow-bar').forEach(el => el.remove());
    const idx = i++;
    const row = document.querySelector(`.sent[data-s="${idx}"]`);
    if (row) { row.classList.add('speaking'); row.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    const sentStart = NOW();
    const u = new SpeechSynthesisUtterance(story.sentences[idx].de), as = lineVoice(story, idx);
    u.voice = as.voice; u.lang = as.voice.lang; u.pitch = as.pitch; u.rate = rate;
    u.volume = S.set.vol > 0 ? S.set.vol / 100 : 0.4;
    u.onend = () => {
      if (readAudio !== token) return;
      if (!readShadow || !row) return nextSent();
      const waitMs = Math.min(7000, Math.max(2200, Math.round((NOW() - sentStart) * 1.35)));
      row.classList.remove('speaking');
      row.classList.add('shadowing');
      const bar = document.createElement('div');
      bar.className = 'shadow-bar';
      bar.innerHTML = `<span>Repeat aloud…</span><div class="shadow-track"><i class="shadow-fill" style="transition:transform ${waitMs}ms linear"></i></div><button type="button" class="plain">Skip</button>`;
      row.appendChild(bar);
      requestAnimationFrame(() => { const f = bar.querySelector('.shadow-fill'); if (f) f.style.transform = 'scaleX(0)'; });
      const advance = () => { clearTimeout(shadowTimer); shadowTimer = 0; bar.remove(); row.classList.remove('shadowing'); if (readAudio === token) nextSent(); };
      bar.querySelector('button').onclick = advance;
      shadowTimer = setTimeout(advance, waitMs);
    };
    u.onerror = () => { if (readAudio === token) stopStoryAudio(); };
    speechSynthesis.speak(u);
  };
  nextSent();
}
function drawRead() {
  drawStrip();
  if (openBookId) return drawBook(openBookId);
  if (openStoryId) return drawStoryReader(STORIES.find(x => x.id === openStoryId));
  $('read-shelf').hidden = false; $('read-view').hidden = true; $('read-view').dataset.book = '';
  $('read-levels').innerHTML = ['All', 'A1', 'A2', 'B1', 'B2', 'C1', 'Grimm', 'Kafka'].map(l => `<button type="button" class="pill ${readLv === l ? 'on' : ''}" data-rlv="${l}">${l}</button>`).join('');
  const list = STORIES.filter(s => readLv === 'All' || s.level === readLv);
  const books = BOOKS.filter(b => readLv === 'All' || b.who === readLv), top = nextBook(S), going = !!S.books[top.id];
  $('story-grid').innerHTML = (readLv === 'All' ? `<button type="button" class="keep" data-book="${top.id}"><span class="art" style='background-image:${shot(bookPrint(top.id), 14, stripBox(bookPrint(top.id), 400, 200))}'></span><span class="keep-t"><small>${going ? 'Keep reading' : `Straight up ${esc(top.who)}`}</small><b lang="de">${esc(top.title)}</b><span>${going ? `${Math.round(bookShare(S, top.id) * 100)}% read. ${esc(top.blurb)}` : esc(top.blurb)}</span></span></button>` : '') + list.map(s => {
    const st = S.stories[s.id];
    const ready = !st?.done && s.patterns.length && s.patterns.every(pid => S.p[pid]?.c);
    return `<button type="button" class="story-card" data-story="${s.id}"><span class="art" style='background-image:${shot(storyPrint(s.id), st?.done ? 20 : 11, stripBox(storyPrint(s.id), 400, 200))}'>${st?.done ? `<span class="art-tag">${st.score}/${s.quiz.length} ✓</span>` : ready ? '<span class="art-tag art-ready">Ready</span>' : ''}</span>
      <h3>${esc(s.title)}</h3><p>${esc(s.summary)}</p>
      <span class="badges"><span class="badge">${s.level}</span>${s.topic ? `<span class="badge">${esc(s.topic)}</span>` : ''}<span class="badge">${s.minutes} min</span></span>
    </button>`;
  }).join('') + books.map(b => {
    const share = bookShare(S, b.id), n = b.words > 1000 ? `${Math.round(b.words / 1000)},000 words` : `${b.lines} lines`;
    return `<button type="button" class="story-card" data-book="${b.id}"><span class="art" style='background-image:${shot(bookPrint(b.id), share === 1 ? 20 : 11, stripBox(bookPrint(b.id), 400, 200))}'>${share === 1 ? '<span class="art-tag">Read ✓</span>' : S.books[b.id] ? `<span class="art-tag art-ready">${Math.round(share * 100)}%</span>` : ''}</span>
      <h3 lang="de">${esc(b.title)}</h3><p>${esc(b.blurb)}</p>
      <span class="badges"><span class="badge">${esc(b.by)}</span><span class="badge">about ${b.lv}</span><span class="badge">${n}</span></span>
    </button>`;
  }).join('');
}
const bookPrint = id => { const land = BOOK[id].print, same = BOOKS.filter(b => b.print === land); return printById(land) + (same.findIndex(b => b.id === id) + 1) % 3 * PRINTS.length; };
function drawBook(id) {
  const view = $('read-view');
  if (view.dataset.book === id && !view.hidden) return; // it is open: a sync in the background must not turn your page
  $('read-shelf').hidden = true; view.hidden = false; view.dataset.story = '';
  const open = to => { openBookId = to; view.dataset.book = ''; drawBook(to); scrollTo(0, 0); };
  showBook(view, id, bookUi({ open, back: () => { openBookId = ''; view.classList.remove('book'); drawRead(); } }));
}
$('read-levels').onclick = e => { const b = e.target.closest('[data-rlv]'); if (b) { readLv = b.dataset.rlv; drawRead(); } };
$('story-grid').onclick = e => {
  const book = e.target.closest('[data-book]');
  if (book) { openBookId = book.dataset.book; openStoryId = null; drawRead(); scrollTo(0, 0); return; }
  const b = e.target.closest('[data-story]');
  if (b) {
    openStoryId = b.dataset.story;
    delete storyQuizState[openStoryId];
    delete storyQuizOrder[openStoryId];
    delete storyPeeked[openStoryId];
    delete storyUnblurred[openStoryId];
    drawRead();
    scrollTo(0, 0);
  }
};

/* The speaker's name beside a story line, on every line of a conversation, once when one person tells it all. */
const showWho = (story, i) => !i || Object.keys(story.cast).length > 1;
const whoHtml = (story, i) => `<div class="who" lang="de">${showWho(story, i) ? esc(story.sentences[i].by) + ':' : ''}</div>`;
const enLine = (story, i) => (showWho(story, i) ? `<b>${esc(story.cast[story.sentences[i].by][1])}:</b> ` : '') + esc(story.sentences[i].en);
/* The meaning of a tapped word in its sentence */
const tapped = (sw, story) => { const de = sw.closest('.sent-de'), i = +sw.closest('[data-s]').dataset.s; return lookupIn(sw.dataset.sw, story.sentences[i].de, [...de.querySelectorAll('.sw')].indexOf(sw), story); };
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function annotateSentence(sent) {
  let html = esc(sent.de);
  const marks = [];
  const wrapWords = s => s.replace(WORD_RE, m => `<span class="sw" data-sw="${esc(m)}">${m}</span>`);
  // "um ... zu machen" marks both halves
  const sorted = (sent.notes || []).flatMap(([phrase, role, tip]) => phrase.split(' ... ').map(half => [half, role, tip])).sort((a, b) => b[0].length - a[0].length);
  for (const [phrase, role, tip] of sorted) {
    const ep = esc(phrase);
    const re = new RegExp(`(?<![A-Za-zÄÖÜäöüß])${escRe(ep)}(?![A-Za-zÄÖÜäöüß])`);
    const m = re.exec(html);
    if (m) {
      const tok = `\u0000${marks.length}\u0001`;
      marks.push(`<span class="hl-${role}" data-tip="${esc(tip)}" title="${esc(tip)}">${wrapWords(ep)}</span>`);
      html = html.slice(0, m.index) + tok + html.slice(m.index + ep.length);
    }
  }
  html = wrapWords(html);
  html = html.replace(/\u0000(\d+)\u0001/g, (_, i) => marks[+i]);
  return html;
}
function renderLensKeyHtml() {
  return [
    lens.g ? '<span><i class="chip r">der</i> <i class="chip e">die</i> <i class="chip s">das</i></span>' : '',
    lens.v ? '<span><span class="hl-v2" style="background:var(--sun);color:var(--night);padding:.02em .22em">Verb</span> position</span>' : '',
    lens.c ? '<span><span style="text-decoration:underline 3px;text-underline-offset:4px">Acc</span> · <span style="text-decoration:underline dotted 3px;text-underline-offset:4px">Dat</span> · <span style="text-decoration:underline double 3px;text-underline-offset:4px">Gen</span></span>' : '',
    lens.k ? '<span><span style="background:var(--ink);color:var(--bg);padding:.02em .22em;border-radius:4px">Connector</span></span>' : '',
  ].filter(Boolean).join('');
}
function applyReadLenses(story) {
  const rv = $('read-view'), body = $('story-body');
  if (!body) return;
  const unblurred = storyUnblurred[story.id] ||= new Set();
  rv.querySelectorAll('[data-lens]').forEach(b => b.classList.toggle('on', !!lens[b.dataset.lens]));
  body.dataset.lg = lens.g ? '1' : '0';
  body.dataset.lv = lens.v ? '1' : '0';
  body.dataset.lc = lens.c ? '1' : '0';
  body.dataset.lk = lens.k ? '1' : '0';
  body.dataset.len = lens.en ? '1' : '0';
  body.dataset.lblur = lens.blur ? '1' : '0';
  const lk = $('lens-key');
  if (lk) { const html = renderLensKeyHtml(); lk.innerHTML = html; lk.hidden = !html; }
  body.querySelectorAll('[data-peek]').forEach(pk => { pk.hidden = lens.en; });
  if (lens.blur) body.querySelectorAll('.sent-de').forEach(el => { if (!unblurred.has(+el.dataset.si)) el.classList.remove('unblurred'); });
}
function drawStoryReader(story) {
  if (!story) { openStoryId = null; return drawRead(); }
  stopStoryAudio();
  $('read-shelf').hidden = true; $('read-view').hidden = false; $('read-view').dataset.book = ''; $('read-view').classList.remove('book');
  const savedQ = storyQuizState[story.id] ||= {};
  const quizOrder = storyQuizOrder[story.id] ||= story.quiz.map(q => shuffle(q.opts));
  const peeked = storyPeeked[story.id] ||= new Set();
  const unblurred = storyUnblurred[story.id] ||= new Set();
  const allAnswered = Object.keys(savedQ).length === story.quiz.length;
  const lensBtn = (k, label) => `<button type="button" class="pill ${lens[k] ? 'on' : ''}" data-lens="${k}">${label}</button>`;
  const keyHtml = renderLensKeyHtml();
  if ($('read-view').dataset.story !== story.id) { $('read-view').dataset.story = story.id; $('read-view').dataset.at = 'story'; }
  $('read-view').innerHTML = `<button type="button" class="plain" id="rd-back">All stories</button>
    <h1>${esc(story.title)}</h1>
    <p class="lead">${story.level}. ${esc(story.summary)} Tap any word to hear it and see what it means.</p>
    <div class="segs" role="group" aria-label="Parts of the story"><button type="button" data-go="story">Story</button><button type="button" data-go="quiz">Questions</button></div>
    <div class="row tools" data-seg="story"><button type="button" class="btn" id="rd-play">Read it to me</button><button type="button" class="btn alt" id="rd-slow">Slowly</button><button type="button" class="pill ${readShadow ? 'on' : ''}" id="rd-shadow" aria-pressed="${readShadow}">Shadowing</button><button type="button" class="btn alt" id="rd-stop" hidden>Stop</button></div>
    <div class="lens-bar" data-seg="story"><span class="lbl">Show</span>${lensBtn('g', 'Genders')}${lensBtn('v', 'Verbs')}${lensBtn('c', 'Cases')}${lensBtn('k', 'Connectors')}${lensBtn('en', 'English')}${lensBtn('blur', 'Listen first')}</div>
    <div class="lens-key" id="lens-key" data-seg="story"${keyHtml ? '' : ' hidden'}>${keyHtml}</div>
    <div class="story-body box" id="story-body" data-seg="story" data-lg="${lens.g ? 1 : 0}" data-lv="${lens.v ? 1 : 0}" data-lc="${lens.c ? 1 : 0}" data-lk="${lens.k ? 1 : 0}" data-len="${lens.en ? 1 : 0}" data-lblur="${lens.blur ? 1 : 0}">${story.sentences.map((st, i) => `<div class="sent${peeked.has(i) ? ' is-peek' : ''}" data-s="${i}"><div class="sent-top">${whoHtml(story, i)}<div class="sent-de${unblurred.has(i) ? ' unblurred' : ''}" data-si="${i}" lang="de">${annotateSentence(st)}</div><div class="sent-acts"><button type="button" class="ico-btn play-from-btn" data-playfrom="${i}" title="Play from here" aria-label="Play from sentence ${i + 1}">▶</button><button type="button" class="ico-btn peek-btn ${peeked.has(i) ? 'on' : ''}" data-peek="${i}" aria-pressed="${peeked.has(i)}" title="Toggle English for this sentence"${lens.en ? ' hidden' : ''}>EN</button><button type="button" class="ico-btn" data-say="${i}">Hear</button></div></div><div class="sent-en" data-en="${i}">${enLine(story, i)}</div></div>`).join('')}</div>
    <div id="word-pop" data-seg="story" hidden></div>
    <div class="box quiz-box" data-seg="quiz"><div class="story-pats"><span>Patterns in this story</span>${story.patterns.map(pid => PAT[pid] ? `<button type="button" class="pill" data-openpat="${pid}">${esc(PAT[pid].title)}</button>` : '').join('')}</div>
    <div class="story-quiz"><h2>Did you get it?</h2>${story.quiz.map((q, qi) => {
      const prev = savedQ[qi];
      const opts = quizOrder[qi] || q.opts;
      return `<div class="sq" data-qi="${qi}"><b>${qi + 1}. ${esc(q.q)}</b><div class="sq-opts">${opts.map(o => {
        const cls = prev ? (o === q.a ? 'yes' : o === prev.chosen ? 'no' : '') : '';
        return `<button type="button" data-qo="${esc(o)}"${prev ? ' disabled' : ''}${cls ? ` class="${cls}"` : ''}>${esc(o)}</button>`;
      }).join('')}</div><div class="sq-why"${prev ? '' : ' hidden'}>${prev ? esc((prev.ok ? 'Right. ' : 'Not quite. ') + q.why) : ''}</div></div>`;
    }).join('')}${allAnswered ? '<div><button type="button" class="plain" id="rd-retry">Retry quiz</button></div>' : ''}</div></div>`;
  setSeg($('read-view'));
  $('rd-back').onclick = () => { stopStoryAudio(); openStoryId = null; drawRead(); };
  $('rd-play').onclick = () => playStory(story, 0.92, 0);
  $('rd-slow').onclick = () => playStory(story, 0.65, 0);
  $('rd-shadow').onclick = () => {
    readShadow = !readShadow;
    $('rd-shadow').classList.toggle('on', readShadow);
    $('rd-shadow').setAttribute('aria-pressed', String(readShadow));
    toast(readShadow ? 'Shadowing on: pause after each line to repeat aloud' : 'Shadowing off');
  };
  $('rd-stop').onclick = stopStoryAudio;
  if ($('rd-retry')) $('rd-retry').onclick = () => { storyQuizState[story.id] = {}; delete storyQuizOrder[story.id]; drawStoryReader(story); };
  $('read-view').querySelectorAll('[data-lens]').forEach(b => b.onclick = () => {
    const k = b.dataset.lens;
    lens[k] = !lens[k];
    if (k === 'blur' && lens.blur) unblurred.clear();
    applyReadLenses(story);
  });
  $('read-view').querySelectorAll('[data-openpat]').forEach(b => b.onclick = () => sheet(PAT[b.dataset.openpat], true));
  $('story-body').onclick = e => {
    const pf = e.target.closest('[data-playfrom]');
    if (pf) { playStory(story, 0.92, +pf.dataset.playfrom); return; }
    const pk = e.target.closest('[data-peek]');
    if (pk) {
      const idx = +pk.dataset.peek;
      const on = peeked.has(idx);
      if (on) peeked.delete(idx); else peeked.add(idx);
      pk.classList.toggle('on', !on);
      pk.setAttribute('aria-pressed', String(!on));
      pk.closest('.sent')?.classList.toggle('is-peek', !on);
      return;
    }
    const sy = e.target.closest('[data-say]');
    if (sy) { stopStoryAudio(); speak(story.sentences[+sy.dataset.say].de, true, null, lineVoice(story, +sy.dataset.say)); return; }
    const blurredDe = e.target.closest('.sent-de');
    if (blurredDe && lens.blur && !blurredDe.classList.contains('unblurred')) {
      e.stopPropagation();
      unblurred.add(+blurredDe.dataset.si);
      blurredDe.classList.add('unblurred');
      return;
    }
    const sw = e.target.closest('.sw');
    if (!sw) return;
    e.stopPropagation();
    stopStoryAudio();
    const raw = sw.dataset.sw;
    const tip = sw.closest('[data-tip]')?.dataset.tip || '';
    const found = tapped(sw, story);
    const dictWord = found?.word || null;
    const pop = $('word-pop'); pop.hidden = false; pop.className = 'word-pop';
    const addBtn = dictWord ? `<button type="button" class="plain" id="wp-add">${S.w[dictWord.id] ? 'Review soon' : 'Add to review'}</button>` : '';
    const bmBtn = dictWord ? `<button type="button" class="plain" id="wp-bm">${isSavedSrc({ t: 'w', id: dictWord.id }) ? '★ Saved' : '☆ Save'}</button>` : '';
    const tipHtml = tip ? `<span class="tip">${esc(tip)}</span>` : '';
    if (found) {
      const { base, g, en } = found;
      const shownBase = base.replace(/^(der|die|das) /i, '');
      pop.innerHTML = `${g && ART[g] ? `<i class="chip ${g}">${ART[g]}</i>` : ''}<b>${esc(g && ART[g] ? shownBase : base)}</b><span class="en">${esc(en)}</span><button type="button" class="plain" id="wp-say">Hear</button>${addBtn}${bmBtn}<button type="button" class="plain" id="wp-x">Close</button>${tipHtml}`;
      $('wp-say').onclick = () => speak(base, true);
    } else {
      pop.innerHTML = `<b>${esc(raw)}</b><button type="button" class="plain" id="wp-say">Hear</button>${addBtn}${bmBtn}<button type="button" class="plain" id="wp-x">Close</button>${tipHtml}`;
      $('wp-say').onclick = () => speak(raw, true);
    }
    if (dictWord && $('wp-bm')) {
      $('wp-bm').onclick = () => {
        const added = toggleBookmark({ t: 'w', id: dictWord.id });
        $('wp-bm').textContent = added ? '★ Saved' : '☆ Save';
      };
    }
    if (dictWord && $('wp-add')) {
      $('wp-add').onclick = () => {
        const ws = S.w[dictWord.id]; S.w[dictWord.id] = ws ? Object.assign([...ws], { 1: NOW() }) : [0, NOW(), NOW(), 0, 0, 0];
        save(); hud();
        $('wp-add').textContent = 'Added';
        $('wp-add').disabled = true;
        toast('Added to due words');
      };
    }
    $('wp-x').onclick = () => { pop.hidden = true; };
    speak(raw, true);
  };
  $('read-view').querySelectorAll('.sq').forEach(box => {
    const qi = +box.dataset.qi, q = story.quiz[qi];
    box.querySelectorAll('[data-qo]').forEach(btn => btn.onclick = () => {
      if (savedQ[qi] !== undefined) return;
      const chosen = btn.dataset.qo, ok = chosen === q.a;
      savedQ[qi] = { chosen, ok };
      if (!ok && story.patterns[0] && PAT[story.patterns[0]]) {
        recordOutcome({ src: { t: 'p', id: story.patterns[0] }, key: 'story:' + story.id + ':' + qi, full: q.a, a: q.a }, false, chosen);
        save();
      }
      box.querySelectorAll('[data-qo]').forEach(x => { x.disabled = true; const cls = x.dataset.qo === q.a ? 'yes' : x === btn ? 'no' : ''; if (cls) x.classList.add(cls); });
      const why = box.querySelector('.sq-why'); why.hidden = false; why.textContent = (ok ? 'Right. ' : 'Not quite. ') + q.why;
      if (Object.keys(savedQ).length === story.quiz.length) {
        const sc = Object.values(savedQ).filter(x => x.ok).length;
        const prev = S.stories[story.id];
        const prevScore = prev?.done ? prev.score : 0;
        const gain = Math.max(0, sc - prevScore) * 20;
        S.stories[story.id] = { done: true, score: Math.max(sc, prevScore) };
        if (gain > 0) recordDevXp(gain);
        S.xp += gain; save(); hud(); drawStrip();
        toast(`${sc} of ${story.quiz.length} right${gain ? `, +${gain} XP` : ''}`);
        if (!$('rd-retry')) {
          const r = document.createElement('div');
          r.innerHTML = '<button type="button" class="plain" id="rd-retry">Retry quiz</button>';
          $('read-view').querySelector('.story-quiz').appendChild(r);
          $('rd-retry').onclick = () => { storyQuizState[story.id] = {}; delete storyQuizOrder[story.id]; drawStoryReader(story); };
        }
      }
    });
  });
}

/* ================= Words ================= */
let wLv = 'All', wPos = 'All', wSt = 'All', wLimit = 180;
const wrow = w => `<div class="w-row"><button type="button" class="w" data-w="${esc(w.id)}"><span lang="de">${w.g ? `<i class="chip ${w.g}">${w.g === 'p' ? 'die' : ART[w.g]}</i> ` : ''}${esc(w.de)}${w.pl && w.pl !== '-' ? ` <small>${esc(w.pl)}</small>` : ''}${S.saved.w.includes(w.id) ? '<span class="w-star" aria-label="Saved">★</span>' : ''}</span><span class="en">${esc(w.en)}${w.note ? `<small class="w-note">${esc(w.note)}</small>` : ''}</span></button><button type="button" class="w-say" data-wsay="${esc(w.id)}" title="Hear pronunciation" aria-label="Hear ${esc(w.de)}">${VOL_ICON_ON}</button></div>`;
const known = w => (S.w[w.id]?.[0] ?? 0) >= 3;
function openWordSheet(w) {
  const b = S.w[w.id]?.[0] ?? -1, saved = isSavedSrc({ t: 'w', id: w.id }), ex = getWordExample(w);
  openSheet(`<h2 id="s-title">${w.g ? `<i class="chip ${w.g}">${w.g === 'p' ? 'die' : ART[w.g]}</i> ` : ''}${esc(w.de)}${w.pl && w.pl !== '-' ? ` <small style="font-size:.6em;font-weight:500;color:var(--soft)">die ${esc(w.pl)}</small>` : ''}</h2>
    <p class="lead">${esc(w.en)}</p>
    <p class="badge">${esc(w.level)} · ${esc(w.theme)}</p>
    ${ex ? `<div class="word-ex"><p class="word-ex-de" lang="de">${hl(ex.marked)}</p><p class="word-ex-en">${esc(ex.en)}${ex.fromStory ? ` · <em>From “${esc(ex.source)}”</em>` : ''}</p></div>` : ''}
    <div class="pips" aria-label="Word strength ${Math.max(0, b)} of 6">${[...Array(6)].map((_, i) => `<i class="${i < b ? 'on' : 'gap'}"></i>`).join('')}</div>
    <div class="row">
      <button class="btn" id="ws-say" type="button">Hear</button>
      ${ex ? '<button class="btn alt" id="ws-say-ex" type="button">Hear sentence</button>' : ''}
      <button class="btn alt" id="ws-slow" type="button">Slow</button>
      <button class="btn alt" id="ws-bm" type="button">${saved ? '★ Saved' : '☆ Save'}</button>
      <button class="btn alt" id="ws-know" type="button">${known(w) ? 'Reset progress' : 'I know this'}</button>
      <button class="btn alt" id="s-close" type="button">Close</button>
    </div>`, 0);
  $('ws-say').onclick = () => speak(sayOf(w), true, 0.95);
  if ($('ws-say-ex') && ex) $('ws-say-ex').onclick = () => speak(ex.de, true, 0.92);
  $('ws-slow').onclick = () => speak(sayOf(w), true, 0.65);
  $('ws-bm').onclick = () => {
    const on = toggleBookmark({ t: 'w', id: w.id });
    $('ws-bm').textContent = on ? '★ Saved' : '☆ Save';
    if (viewNow === 'words') drawWords();
  };
  $('ws-know').onclick = () => {
    if (known(w)) delete S.w[w.id];
    else S.w[w.id] = [4, NOW() + 7 * 24 * HOUR, NOW(), S.w[w.id]?.[3] || 0, 13, 5];
    save(); hud(); openWordSheet(w);
    if (viewNow === 'words') drawWords();
  };
}
function drawWords() {
  const q = fold($('find').value || ''), met = Object.keys(S.w).length, k = WORDS.filter(known).length, now = NOW();
  $('word-sum').textContent = `${WORDS.length.toLocaleString('en')} words in ${THEMES.length} themes. You have met ${met} and know ${k}. Tap a word for details or the speaker to hear it.`;
  $('word-levels').innerHTML = ['All', 'A1', 'A2', 'B1', 'B2', 'C1'].map(l => `<button type="button" class="pill ${wLv === l ? 'on' : ''}" data-wlv="${l}">${l}</button>`).join('');
  $('word-pos').innerHTML = [['All', 'All'], ['n', 'Nouns'], ['v', 'Verbs'], ['p', 'Phrases'], ['o', 'Other']].map(([id, lb]) => `<button type="button" class="pill ${wPos === id ? 'on' : ''}" data-wpos="${id}">${lb}</button>`).join('');
  $('word-status').innerHTML = ['All', 'Due', 'Saved', 'Known', 'New'].map(l => `<button type="button" class="pill ${wSt === l ? 'on' : ''}" data-wst="${l}">${l}</button>`).join('');
  if ($('drill-saved-words')) $('drill-saved-words').hidden = S.saved.w.length === 0;
  const pass = w => {
    if (wLv !== 'All' && w.level !== wLv) return false;
    if (wPos !== 'All' && w.pos !== wPos) return false;
    if (wSt === 'Due' && !(S.w[w.id] && S.w[w.id][1] <= now)) return false;
    if (wSt === 'Saved' && !S.saved.w.includes(w.id)) return false;
    if (wSt === 'Known' && !known(w)) return false;
    if (wSt === 'New' && S.w[w.id]) return false;
    return true;
  };
  if (q || wLv !== 'All' || wPos !== 'All' || wSt !== 'All') {
    const hit = WORDS.filter(w => pass(w) && (!q || fold(w.de).includes(q) || fold(w.pl || '').includes(q) || w.en.toLowerCase().includes($('find').value.trim().toLowerCase())));
    const shown = hit.slice(0, wLimit);
    const more = hit.length > wLimit ? `<div class="word-more"><button type="button" class="btn alt" id="word-more">Show more (${hit.length - wLimit} left)</button></div>` : '';
    $('word-list').innerHTML = hit.length ? `<p class="lead">${hit.length > wLimit ? `Showing ${shown.length} of ${hit.length}` : hit.length} matching word${hit.length === 1 ? '' : 's'}</p><div class="wl">${shown.map(wrow).join('')}</div>${more}` : '<p class="lead">No word matches. Try fewer filters.</p>';
    return;
  }
  const open = new Set([...$('word-list').querySelectorAll('details[open]')].map(d => +d.dataset.t));
  if (!$('word-list').children.length || !$('word-list').querySelector('details')) open.add(0);
  $('word-list').innerHTML = THEMES.map((t, i) => {
    const n = t.words.filter(known).length;
    return `<details class="theme" data-t="${i}" ${open.has(i) ? 'open' : ''}><summary><b>${esc(t.name)}</b><span>${t.level}</span><span class="bar" aria-hidden="true"><i style="width:${n / t.words.length * 100}%"></i></span><span>${n} of ${t.words.length}</span></summary><button class="plain" type="button" data-drill="${i}">Drill these words</button><div class="wl">${open.has(i) ? t.words.map(wrow).join('') : ''}</div></details>`;
  }).join('');
  $('word-list').querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => { const l = d.querySelector('.wl'); if (d.open && !l.children.length) l.innerHTML = THEMES[d.dataset.t].words.map(wrow).join(''); }));
}
$('find').oninput = () => { wLimit = 180; drawWords(); };
$('word-levels').onclick = e => { const b = e.target.closest('[data-wlv]'); if (b) { wLv = b.dataset.wlv; wLimit = 180; drawWords(); } };
$('word-pos').onclick = e => { const b = e.target.closest('[data-wpos]'); if (b) { wPos = b.dataset.wpos; wLimit = 180; drawWords(); } };
$('word-status').onclick = e => { const b = e.target.closest('[data-wst]'); if (b) { wSt = b.dataset.wst; wLimit = 180; drawWords(); } };
$('drill-due-words').onclick = () => { S.focus = 'due-words'; save(); playNow(); };
$('drill-gender-words').onclick = () => { S.focus = 'gender-words'; save(); playNow(); };
if ($('drill-saved-words')) $('drill-saved-words').onclick = () => { S.focus = 'saved'; save(); playNow(); };
$('word-list').onclick = e => {
  if (e.target.closest('#word-more')) { wLimit += 180; return drawWords(); }
  const ws = e.target.closest('[data-wsay]');
  if (ws) { e.stopPropagation(); speak(sayOf(WORD[ws.dataset.wsay]), true); return; }
  const w = e.target.closest('[data-w]'), d = e.target.closest('[data-drill]');
  if (w) openWordSheet(WORD[w.dataset.w]);
  if (d) { S.focus = 't:' + d.dataset.drill; save(); playNow(); }
};

/* ================= Tables & Interactive Labs ================= */
const labState = { det: 'def', cas: 'n', g: 'r', adj: 'groß', nounIdx: 0, verb: 'sprechen', verbQuery: '' };
function drawLabs() {
  const d = declinePhrase(labState.det, labState.cas, labState.g, labState.adj, labState.nounIdx);
  const v = conjugateFull(labState.verb);
  const allVerbs = uniq(['sein', 'haben', 'werden', 'können', 'müssen', 'dürfen', 'wollen', 'sollen', 'mögen', 'wissen', 'tun', ...REG.map(x => x[0]), ...STEM.map(x => x[0]), ...STRONG.filter(x => !x.inf.includes(' ')).map(x => x.inf)]).sort(ABC);
  const vq = fold(labState.verbQuery || '');
  const verbList = vq ? allVerbs.filter(inf => {
    const info = conjugateFull(inf);
    return fold(inf).includes(vq) || fold(info.en).includes(vq);
  }) : allVerbs;
  const shownVerbs = verbList.length ? verbList : allVerbs;
  const vPatId = verbPatternId(labState.verb);
  const pPatId = d.patternId || (labState.det === 'none' ? 'a3' : labState.det === 'def' ? 'a1' : 'a2');
  $('lab-area').innerHTML = `<div class="labs-grid">
    <div class="lab" data-seg="phrase">
      <div class="lab-head"><h2>Build a phrase</h2><div class="lab-acts"><button type="button" class="btn alt" id="lab-say">Hear it</button><button type="button" class="btn alt" id="lab-drill-phrase">Drill this</button></div></div>
      <div class="lab-out ${labState.g}">
        <span>${esc(d.caseLabel)}</span>
        <div class="lab-phrase">${d.det ? esc(d.det) + ' ' : ''}${esc(d.adjBase)}<u>${esc(d.adjEnd)}</u> ${esc(d.noun)}</div>
        <div class="lab-sent">${esc(d.sentence)}</div>
        <span>${esc(d.why)}</span>
      </div>
      <div class="lab-controls">
        <div class="lab-row"><span class="lbl">Article</span>${[['def', 'der/die/das'], ['indef', 'ein/keine'], ['poss', 'mein'], ['none', 'none']].map(([k, l]) => `<button type="button" class="pill ${labState.det === k ? 'on' : ''}" data-ld="det:${k}">${l}</button>`).join('')}</div>
        <div class="lab-row"><span class="lbl">Case</span>${[['n', 'Nom'], ['a', 'Acc'], ['d', 'Dat'], ['g', 'Gen']].map(([k, l]) => `<button type="button" class="pill ${labState.cas === k ? 'on' : ''}" data-ld="cas:${k}">${l}</button>`).join('')}</div>
        <div class="lab-row"><span class="lbl">Gender</span>${[['r', 'der'], ['e', 'die'], ['s', 'das'], ['p', 'plural']].map(([k, l]) => `<button type="button" class="pill ${labState.g === k ? 'on' : ''}" data-ld="g:${k}">${l}</button>`).join('')}</div>
        <div class="lab-row"><span class="lbl">Words</span>
          <select id="lab-adj" aria-label="Adjective">${ADJ.map(([a]) => `<option value="${a}" ${a === labState.adj ? 'selected' : ''}>${a}</option>`).join('')}</select>
          <select id="lab-noun" aria-label="Noun">${NOUNS.map((x, i) => `<option value="${i}" ${i === labState.nounIdx ? 'selected' : ''}>${ART[x.g]} ${x.n}</option>`).join('')}</select>
        </div>
      </div>
    </div>
    <div class="lab" data-seg="verb">
      <div class="lab-head">
        <h2>Build a verb</h2>
        <div class="lab-acts"><button type="button" class="btn alt" id="lab-verb-say">Hear it</button><button type="button" class="btn alt" id="lab-drill-verb">Drill family</button></div>
      </div>
      <div class="lab-verb-pick">
        <input id="lab-verb-find" class="search-in" type="search" value="${esc(labState.verbQuery)}" autocomplete="off" spellcheck="false" placeholder="Filter verbs (DE or EN)" aria-label="Filter verbs">
        <select id="lab-verb" aria-label="Choose verb">${shownVerbs.map(inf => `<option value="${inf}" ${inf === labState.verb ? 'selected' : ''}>${inf}</option>`).join('')}</select>
      </div>
      <p class="lead">${esc(v.inf)}, ${esc(v.en)}. ${esc(v.family)}.</p>
      <div class="mini-grid">
        ${['ich', 'du', 'er', 'wir', 'ihr', 'sie'].map((p, i) => `<div><span>${p}</span><b>${esc(v.present[i])}</b></div>`).join('')}
      </div>
      <div class="mini-grid stacked">${[['past', v.past[0]], ['perfect', v.perfect], ['would', v.konj2]].map(([k, x]) => `<div><span>${k}</span><b>${esc(x)}</b></div>`).join('')}</div>
      ${v.imperative && v.imperative !== '—' ? `<div class="verb-imp"><span>imperative</span><b>${esc(v.imperative)}</b></div>` : ''}
      <div>
        <div class="slot-demo">
          <div class="slot-box"><small>first slot</small>${esc(v.bracket[0])}</div>
          <div class="slot-box v"><small>verb second</small>${esc(v.bracket[1])}</div>
          <div class="slot-box"><small>middle</small>${esc(v.bracket[2])}</div>
          <div class="slot-box v"><small>verb at the end</small>${esc(v.bracket[3])}</div>
        </div>
        <div class="slot-demo" style="margin-top:6px">
          <div class="slot-box"><small>connector</small>${esc(v.sub[0])}</div>
          <div class="slot-box"><small>middle</small>${esc(v.sub[1])}</div>
          <div class="slot-box v"><small>verb at the end</small>${esc(v.sub[2])}</div>
        </div>
      </div>
    </div>
  </div>`;
  setSeg($('v-tables'));
  $('lab-area').querySelectorAll('[data-ld]').forEach(b => b.onclick = () => {
    const [k, val] = b.dataset.ld.split(':');
    labState[k] = val;
    if (k === 'g' && val !== 'p' && NOUNS[labState.nounIdx]?.g !== val) {
      const idx = NOUNS.findIndex(x => x.g === val);
      if (idx >= 0) labState.nounIdx = idx;
    }
    drawLabs();
  });
  $('lab-adj').onchange = e => { labState.adj = e.target.value; drawLabs(); };
  $('lab-noun').onchange = e => {
    labState.nounIdx = +e.target.value;
    if (labState.g !== 'p' && NOUNS[labState.nounIdx]) labState.g = NOUNS[labState.nounIdx].g;
    drawLabs();
  };
  $('lab-verb').onchange = e => { labState.verb = e.target.value; drawLabs(); };
  $('lab-verb-find').oninput = e => {
    const pos = e.target.selectionStart;
    labState.verbQuery = e.target.value;
    const q = fold(labState.verbQuery);
    const hits = q ? allVerbs.filter(inf => fold(inf).includes(q) || fold(conjugateFull(inf).en).includes(q)) : allVerbs;
    if (hits.length && !hits.includes(labState.verb)) labState.verb = hits[0];
    drawLabs();
    const inp = $('lab-verb-find');
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  };
  $('lab-say').onclick = () => speak(d.sentence, true);
  $('lab-verb-say').onclick = () => speak(`${v.inf}, er ${v.present[2]}, ${v.past[0]}, ${v.perfect.replace(/ \(.*?\)/, '')}`, true);
  $('lab-drill-phrase').onclick = () => { if (PAT[pPatId]) { S.focus = 'p:' + pPatId; save(); playNow(); } };
  $('lab-drill-verb').onclick = () => { if (PAT[vPatId]) { S.focus = 'p:' + vPatId; save(); playNow(); } };
}

const TABLES = [
  { id: 'art', t: 'the, a, my', n: 'Same letters everywhere: r, e, s (Nom); n, e, s (Acc); m, r, m, n (Dat); s, r, s, r (Gen).', gh: 1, h: ['', 'der', 'die', 'das', 'plural'], r: [['Subject (Nom)', 'de*r*', 'di*e*', 'da*s*', 'di*e*'], ['Object (Acc)', 'de*n*', 'di*e*', 'da*s*', 'di*e*'], ['Dative', 'de*m*', 'de*r*', 'de*m*', 'de*n* (+ n)'], ['Genitive', 'de*s* (+ s)', 'de*r*', 'de*s* (+ s)', 'de*r*'], ['ein · Nom', 'ein', 'ein*e*', 'ein', 'mein*e*'], ['ein · Acc', 'eine*n*', 'ein*e*', 'ein', 'mein*e*'], ['ein · Dat', 'eine*m*', 'eine*r*', 'eine*m*', 'meine*n*'], ['ein · Gen', 'eine*s*', 'eine*r*', 'eine*s*', 'meine*r*']] },
  { id: 'adj', t: 'Adjective endings', n: 'After der: -e or -en. After ein: show the missing gender ending. Alone: borrow der/die/das.', gh: 1, h: ['', 'der', 'die', 'das', 'plural'], r: [['der … Nom', 'gut*e*', 'gut*e*', 'gut*e*', 'gut*en*'], ['der … Acc', 'gut*en*', 'gut*e*', 'gut*e*', 'gut*en*'], ['der … Dat', 'gut*en*', 'gut*en*', 'gut*en*', 'gut*en*'], ['ein … Nom', 'gut*er*', 'gut*e*', 'gut*es*', 'gut*en*'], ['ein … Acc', 'gut*en*', 'gut*e*', 'gut*es*', 'gut*en*'], ['ein … Dat', 'gut*en*', 'gut*en*', 'gut*en*', 'gut*en*'], ['Alone · Nom', 'gut*er*', 'gut*e*', 'gut*es*', 'gut*e*'], ['Alone · Acc', 'gut*en*', 'gut*e*', 'gut*es*', 'gut*e*'], ['Alone · Dat', 'gut*em*', 'gut*er*', 'gut*em*', 'gut*en*']] },
  { id: 'pron', t: 'Pronouns', n: 'Object -ch, dative -r. The er row mirrors der, den, dem.', h: ['', 'Nom', 'Acc', 'Dat', 'Possessive'], r: [['I', 'ich', 'mi*ch*', 'mi*r*', 'mein'], ['you', 'du', 'di*ch*', 'di*r*', 'dein'], ['he', 'e*r*', 'ih*n*', 'ih*m*', 'sein'], ['she', 'si*e*', 'si*e*', 'ih*r*', 'ihr'], ['it', 'e*s*', 'e*s*', 'ih*m*', 'sein'], ['we', 'wi*r*', 'uns', 'uns', 'unser'], ['you all', 'ihr', 'eu*ch*', 'eu*ch*', 'euer'], ['they', 'si*e*', 'si*e*', 'ihne*n*', 'ihr'], ['you (formal)', 'Si*e*', 'Si*e*', 'Ihne*n*', 'Ihr']] },
  { id: 'verbs', t: 'Verbs, present', n: 'One ending per person. Modals drop it for ich and er.', h: ['', 'machen', 'schlafen', 'können', 'haben', 'sein'], r: [['ich', 'mach*e*', 'schlaf*e*', 'kann', 'hab*e*', 'bin'], ['du', 'mach*st*', 'schläf*st*', 'kann*st*', 'ha*st*', 'bi*st*'], ['er, sie, es', 'mach*t*', 'schläf*t*', 'kann', 'ha*t*', 'is*t*'], ['wir', 'mach*en*', 'schlaf*en*', 'könn*en*', 'hab*en*', 'sind'], ['ihr', 'mach*t*', 'schlaf*t*', 'könn*t*', 'hab*t*', 'sei*d*'], ['sie, Sie', 'mach*en*', 'schlaf*en*', 'könn*en*', 'hab*en*', 'sind']] },
  { id: 'preps', t: 'Prepositions & case', n: 'Four groups cover almost every German preposition.', h: ['Case', 'Prepositions'], r: [['Accusative (DOGFU)', 'durch, für, gegen, ohne, um, bis'], ['Dative', 'aus, bei, mit, nach, seit, von, zu, gegenüber'], ['Two-way (wohin=Acc, wo=Dat)', 'an, auf, hinter, in, neben, über, unter, vor, zwischen'], ['Genitive', 'wegen, trotz, während, statt, aufgrund, anhand, infolge, innerhalb, außerhalb, mithilfe']], nolit: 1 },
  { id: 'conn', t: 'Connectors & word order', n: 'Sort every connector into Pos 0, Pos 1, or Verb End.', h: ['Type', 'Connectors', 'Verb position'], r: [['Pos 0 (ADUSO)', 'und, aber, oder, denn, sondern', 'Unchanged (Subject + Verb)'], ['Pos 1 (adverbial)', 'deshalb, trotzdem, dann, dennoch, allerdings, hingegen, infolgedessen', 'Immediately after connector'], ['Subordinator', 'weil, dass, wenn, ob, obwohl, damit, bevor, nachdem, als, indem, sofern, zumal, obgleich', 'At the VERY END'], ['Two-part', 'entweder…oder, weder…noch, sowohl…als auch, zwar…aber, je…desto', 'Paired across clauses']], nolit: 1 },
  { id: 'pref', t: 'Verb prefixes', n: 'Separable vs inseparable vs dual prefixes.', h: ['Kind', 'Prefixes', 'Perfekt ge-'], r: [['Inseparable (unstressed)', 'be-, ge-, er-, ver-, ent-, zer-, emp-, miss-', 'NO ge- (verkauft)'], ['Separable (stressed)', 'ab-, an-, auf-, aus-, ein-, mit-, vor-, weg-, zu-, zurück-, fern-', 'ge- inside (aufgemacht)'], ['Dual (meaning changes!)', 'durch-, über-, um-, unter-, wieder-', 'Stressed = splits; unstressed = glued']], nolit: 1 },
  { id: 'part', t: 'Flavour particles', n: 'Small words that add warmth and nuance to everyday German.', h: ['Particle', 'Nuance', 'Example'], r: [['mal', 'Softens a request ("just")', 'Komm mal her!'], ['doch', 'Contradicts / urges ("yes! / do!")', 'Setz dich doch!'], ['ja', 'Shared knowledge ("as you know")', 'Du weißt ja, dass…'], ['halt / eben', 'Shrug ("just how it is")', 'Das ist halt so.'], ['denn', 'Warms up a question', 'Was machst du denn?'], ['wohl', 'Guess / probably', 'Er ist wohl krank.']], nolit: 1 },
  { id: 'mood', t: 'Passive & Konjunktiv', n: 'Core templates for actions, politeness, and news reports.', h: ['Form', 'Formula', 'Example'], r: [['Passive (present)', 'wird + PP', 'Das Haus wird gebaut.'], ['Passive (past)', 'wurde + PP', 'Es wurde 1990 gebaut.'], ['Passive (Perfekt)', 'ist + PP + worden', 'Es ist gebaut worden.'], ['Konjunktiv II (would)', 'würde + inf / hätte / wäre / könnte', 'Wenn ich Zeit hätte, käme ich.'], ['Konjunktiv I (news)', 'inf stem + -e (er sei, er habe)', 'Er sagt, er sei krank.']], nolit: 1 },
];
function drawTables() {
  drawLabs();
  if ($('table-list').children.length) return;
  $('table-tabs').innerHTML = TABLES.map(t => `<a href="#tb-${t.id}">${t.t}</a>`).join('') + `<a href="#tb-strong">Strong verbs (${STRONG.length})</a>`;
  const cell = (x, t) => { if (t.nolit) return hl(x); const m = x.match(/^(.*?)\*(.+?)\*(.*)$/); return m ? `<button type="button" class="cell" data-e="${m[2]}">${esc(m[1])}<u>${m[2]}</u></button>${esc(m[3])}` : esc(x); };
  const fams = { '1a': 'ei, ie, ie', '1b': 'ei, i, i', 2: 'ie, o, o', '3a': 'i, a, u', '3b': 'i, a, o', 4: 'e, a, o', 5: 'e, a, e', 6: 'a, u, a', 7: 'a, ie, a', x: 'Lone wolves & modals' };
  $('table-list').innerHTML = TABLES.map(t => `<div class="tb" id="tb-${t.id}"><h2>${t.t}</h2><p>${t.n}</p><div class="scroll"><table><thead><tr>${t.h.map((h, i) => `<th>${t.gh && i > 0 && i < 4 ? `<i class="chip ${'res'[i - 1]}">${h}</i>` : h}</th>`).join('')}</tr></thead><tbody>${t.r.map(r => `<tr>${r.map((x, i) => i ? `<td>${cell(x, t)}</td>` : `<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div></div>`).join('') +
    `<div class="tb" id="tb-strong"><h2>Strong verbs by family</h2><p>${STRONG.length} verbs, grouped by how the vowel moves. * means it uses sein. Tap any row to open it in the verb lab.</p><input id="strong-find" class="search-in strong-find" type="search" autocomplete="off" spellcheck="false" placeholder="Filter strong verbs (German or English)" aria-label="Filter strong verbs"><p id="strong-empty" class="lead" hidden>No strong verbs match that search.</p>${Object.entries(fams).map(([c, n]) => `<div class="scroll fam"><table><thead><tr><th style="width:24%">${n}</th><th>er …</th><th>past</th><th>participle</th><th>meaning</th></tr></thead><tbody>${STRONG.filter(v => v.cls === c).map(v => `<tr data-load-verb="${esc(v.inf)}"><td>${v.inf}</td><td>${v.er}</td><td>${v.pret}</td><td>${v.part}${v.aux === 'ist' ? ' *' : ''}</td><td>${esc(v.en)}</td></tr>`).join('')}</tbody></table></div>`).join('')}</div>`;
  const sf = $('strong-find');
  if (sf) sf.oninput = () => {
    const q = fold(sf.value || '');
    let total = 0;
    $('tb-strong').querySelectorAll('.fam').forEach(fam => {
      let vis = 0;
      fam.querySelectorAll('tbody tr').forEach(tr => {
        const show = !q || fold(tr.textContent).includes(q);
        tr.hidden = !show;
        if (show) vis++;
      });
      fam.hidden = vis === 0;
      total += vis;
    });
    if ($('strong-empty')) $('strong-empty').hidden = total > 0;
  };
  $('table-list').onclick = e => {
    const tr = e.target.closest('tr[data-load-verb]');
    if (tr) {
      const inf = tr.dataset.loadVerb;
      labState.verb = inf;
      labState.verbQuery = '';
      drawLabs();
      if (app.matches) { setSeg($('v-tables'), 'verb'); toTop($('v-tables')); return; }
      $('lab-area').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const b = e.target.closest('.cell'); if (!b) return; const was = b.classList.contains('lit'), scope = b.closest('.tb'); scope.querySelectorAll('.cell').forEach(c => c.classList.toggle('lit', !was && c.dataset.e === b.dataset.e));
  };
  $('table-tabs').onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const id = a.getAttribute('href').slice(1); showTable(id); if (app.matches) $('table-list').scrollTop = 0; else $(id)?.scrollIntoView({ behavior: 'smooth' }); };
  showTable('tb-' + TABLES[0].id);
}
/* A phone shows one table at a time */
function showTable(id) {
  $('table-list').querySelectorAll('.tb').forEach(t => t.classList.toggle('on', t.id === id));
  $('table-tabs').querySelectorAll('a').forEach(a => a.classList.toggle('on', a.hash === '#' + id));
}

/* ================= Progress ================= */
let resetArmed = false;
function drawProgress() {
  const done = PATTERNS.filter(p => S.p[p.id]?.c).length;
  const weak = Object.entries(S.p).filter(([, s]) => s.n >= 5 && ones(s.h) / Math.max(1, s.h.length) < .82).sort((a, b) => ones(a[1].h) / a[1].h.length - ones(b[1].h) / b[1].h.length).slice(0, 6);
  const leeches = leechWords().slice(0, 6);
  const d = new Date(); d.setDate(d.getDate() - 7 * 11 - (d.getDay() + 6) % 7);
  const cal = []; for (let i = 0; i < 84; i++) {
    const k = dayKey(d), n = S.days[k] || 0, sh = !n && S.grace.used.includes(k);
    cal.push(d > new Date() ? '' : `<i class="${sh ? 'sh' : n > 100 ? 'c' : n > 40 ? 'b' : n ? 'a' : ''}" title="${sh ? `${k}: Streak shield used` : `${k}: ${n} answers`}"></i>`);
    d.setDate(d.getDate() + 1);
  }
  const lv = ['A1', 'A2', 'B1', 'B2', 'C1'].map(l => {
    const ps = PATTERNS.filter(p => p.level === l), ws = WORDS.filter(w => w.level === l);
    const a = ps.filter(p => S.p[p.id]?.c).length, b = ws.filter(known).length;
    const pct = Math.round(((ps.length ? a / ps.length : 0) + (ws.length ? b / ws.length : 0)) * 50);
    return `<div class="set"><span class="lv"><b>${l}</b><small>${a} of ${ps.length} patterns, ${b} of ${ws.length} words</small></span><span class="bar"><i style="width:${pct}%"></i></span></div>`;
  }).join('');
  const radar = Object.entries(S.conf)
    .filter(([, v]) => v.n >= 3)
    .map(([k, v]) => {
      const rStr = v.r || '';
      const rate = rStr.length >= 4
        ? Math.round((rStr.length - ones(rStr)) / rStr.length * 100)
        : Math.round(v.miss / v.n * 100);
      return { k, rate, n: v.n };
    })
    .sort((a, b) => b.rate - a.rate).slice(0, 6);
  const topPairs = Object.entries(S.pairs).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const topMisses = Object.entries(S.misses).sort((a, b) => b[1].m - a[1].m || b[1].at - a[1].at).slice(0, 6);
  const hasTraps = topMisses.length > 0 || radar.length > 0;
  const tog = (k, name, note) => `<div class="set"><span>${name}<small>${note}</small></span><button type="button" data-set="${k}" aria-pressed="${S.set[k]}">${S.set[k] ? 'On' : 'Off'}</button></div>`;
  const mine = Object.entries(S.own).filter(([, x]) => x.de).sort((a, b) => b[1].at - a[1].at);
  const now = NOW();
  const dueNowP = Object.keys(S.p).filter(id => S.p[id].c && (S.p[id].due || 0) <= now).length;
  const dueNowW = WORDS.filter(w => S.w[w.id] && S.w[w.id][1] <= now).length;
  const dueCount = dueNowP + dueNowW + dueSents(S, now).length;
  const comingUp = [...Object.values(S.p).filter(p => p.c).map(p => p.due), ...WORDS.filter(w => S.w[w.id]).map(w => S.w[w.id][1]), ...Object.values(S.s).map(x => x[1])];
  const within = (from, to) => comingUp.filter(t => t > now + from * HOUR && t <= now + to * HOUR).length, due24 = within(0, 24), due7d = within(24, 168);
  const weakCount = weakPatterns().length + Object.keys(S.misses).length;
  const dailyDoneToday = S.daily && S.daily.day === dayKey() && S.daily.stage === 'done';
  const primaryAct = !dailyDoneToday ? ['daily', S.ans === 0 ? 'Start daily run' : 'Continue daily run'] : dueCount > 0 ? ['review', `Review ${dueCount} due`] : weakCount > 0 ? ['weak', `Drill ${weakCount} weak spots`] : ['mix', 'Keep playing'];
  const collector = PRINTS.map((p, idx) => {
    const matchingSeeds = S.posters.filter(s => getPrintMeta(s).baseId === p.id);
    const cnt = matchingSeeds.length;
    const latestSeed = cnt ? matchingSeeds.reduce((best, s) => s > best ? s : best, matchingSeeds[0]) : idx + 1;
    const isActive = getPrintMeta(activePrintSeed()).baseId === p.id;
    const edMeta = getPrintMeta(latestSeed);
    const edBadge = edMeta.editionIndex > 0 ? `Ed ${edMeta.editionIndex + 1}` : cnt > 1 ? `×${cnt}` : '✓';
    if (cnt > 0) return `<button type="button" class="col-item" data-print="${latestSeed}" aria-label="Open ${esc(p.title)}"><img alt="" src="${printShot(latestSeed, 20, '0 0 400 500')}"><span class="col-meta"><b>${esc(p.title)}</b><small>${edBadge}</small></span></button>`;
    if (isActive) return `<button type="button" class="col-item active" data-curprint="1" aria-label="Open ${esc(p.title)}"><img alt="" src="${printShot(activePrintSeed(), S.fill, '0 0 400 500')}"><span class="col-meta"><b>${esc(p.title)}</b><small>${S.fill}/20</small></span></button>`;
    return `<div class="col-item locked"><img alt="" src="${printShot(idx + 1, 0, '0 0 400 500')}"><span class="col-meta"><b>${esc(p.title)}</b><small>${isOpen(p, done) ? 'Coming up' : `Crack ${p.need - done} more pattern${p.need - done > 1 ? 's' : ''}`}</small></span></div>`;
  }).join('');
  $('stats').innerHTML = `<div class="nums" data-seg="now"><div class="month"><b>${knownInAMonth(S)}</b>words you would still know in a month</div><div><b>${S.ans}</b>answers</div><div><b>${S.ans ? Math.round(S.ok / S.ans * 100) : 0}%</b>accuracy</div><div><b>${done}/${PATTERNS.length}</b>patterns</div><div><b>${WORDS.filter(known).length}</b>words known</div><div><b>${Object.values(S.stories).filter(x => x.done).length}/${STORIES.length}</b>stories read</div><div><b>${streakDays()}</b>day streak</div></div>
  <div class="row" data-seg="now"><button class="btn" type="button" id="pg-primary" data-act="${primaryAct[0]}">${primaryAct[1]}</button><button class="btn alt" type="button" id="pg-place">Find my level</button></div>
  <div class="two">
    <div class="prog-card" data-seg="now"><h2>Levels</h2><div>${lv}</div></div>
    <div class="prog-card" data-seg="practice"><h2>Upcoming reviews</h2>
      <div class="forecast"><div><b>${dueCount}</b><span>Due now</span></div><div><b>${due24}</b><span>Next 24h</span></div><div><b>${due7d}</b><span>This week</span></div></div>
      ${leeches.length ? `<div class="weak">${leeches.map(w => `<button type="button" data-leech="${esc(w.id)}"><span>${w.g ? `<i class="chip ${w.g}">${w.g === 'p' ? 'die' : ART[w.g]}</i> ` : ''}${esc(w.de)} · <small>${esc(w.en)}</small></span><b>${S.w[w.id][3]}× missed</b></button>`).join('')}</div><div class="row"><button type="button" class="btn alt" id="pg-leech-drill">Drill tricky words</button></div>` : '<p class="lead">No tricky words flagged yet. Repeatedly missed words show up here.</p>'}
    </div>
    <div class="prog-card" data-seg="practice"><h2>What trips you up</h2>
      ${hasTraps ? `<div class="row"><button type="button" class="btn alt" id="pg-traps">Practice what trips me up</button></div>` : ''}
      <div>${radar.length ? radar.map(r => `<button type="button" class="radar-row" data-tag="${esc(r.k)}"><b>${esc(r.k)}</b><span class="bar"><i style="width:${r.rate}%"></i></span><span>${r.rate}% missed →</span></button>`).join('') : '<p class="lead">Play a few cards and your blind spots show up here.</p>'}</div>
      ${topPairs.length ? `<p class="subhead">Top mix-ups</p><div class="pair-chips">${topPairs.map(([pair, cnt]) => `<span class="pair-chip">${esc(pair)}<small>${cnt}×</small></span>`).join('')}</div>` : ''}
      ${topMisses.length ? `<p class="subhead">Recurring traps</p><div class="miss-list">${topMisses.map(([mk, v]) => `<div class="miss-row"><button type="button" class="miss-go" data-miss-go="${esc(mk)}"><span>${esc(v.label || mk)}</span><small>${v.m}×</small></button><button type="button" class="miss-x" data-miss-x="${esc(mk)}" aria-label="Dismiss">×</button></div>`).join('')}</div>` : ''}
    </div>
    <div class="prog-card" data-seg="now"><h2>Last 12 weeks</h2><div class="cal-wrap"><div class="cal-days" aria-hidden="true"><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span><span></span></div><div class="cal">${cal.join('')}</div></div><div class="cal-leg" aria-hidden="true"><span>Less</span><i></i><i class="a"></i><i class="b"></i><i class="c"></i><span>More</span><i class="sh" title="Streak shield used"></i><span>Shield</span></div></div>
    <div class="prog-card wide" data-seg="prints"><h2>Your prints</h2>
      <p class="lead">${S.posters.length ? `${S.posters.length} finished. There are ${PRINTS.length} landscapes in three editions each. Tap a finished one to download it or use it as your theme.` : 'Twenty colours finish a landscape.'} Typing or building an answer prints a whole colour, picking one prints half, and cracking a pattern prints two more.</p>
      <div class="collector-grid">${collector}</div>
    </div>
    <div class="prog-card" data-seg="practice"><h2>Your own sentences</h2>
      ${mine.length ? `<p class="lead">You wrote these. They come back as cards.</p><div class="miss-list">${mine.map(([id, x]) => `<div class="miss-row"><button type="button" class="miss-go" data-own-say="${id}"><span><span lang="de">${esc(x.de)}</span> <small>${esc(x.en)}</small></span></button><button type="button" class="miss-x" data-own-x="${id}" aria-label="Remove ${esc(x.de)}">×</button></div>`).join('')}</div>` : '<p class="lead">Nothing yet. Each daily run asks you to write something of your own, and the corrected sentence ends up here.</p>'}
      <div class="row"><button type="button" class="btn alt" id="pg-write">Write something</button></div>
    </div>
    <div class="prog-card" data-seg="practice"><h2>Weakest patterns</h2><div class="weak">${weak.length ? weak.map(([id, s]) => `<button type="button" data-weak="${id}"><span>${ttl(s.c ? PAT[id].title : PAT[id].teaser)}</span><b>${Math.round(ones(s.h) / s.h.length * 100)}%</b></button>`).join('') : '<p class="lead">Nothing is below 82% yet.</p>'}</div></div>
    <div class="prog-card" data-seg="set"><h2>Settings</h2><div>
      <div class="set"><span>Volume<small>Tones and the German voice</small></span><div class="vol-row"><input id="pg-vol" type="range" min="0" max="100" step="5" value="${S.set.sound ? S.set.vol : 0}" aria-label="Volume"><span class="vol-pct" id="pg-vol-pct">${S.set.sound ? S.set.vol : 0}%</span><button type="button" id="pg-vol-test">Test</button></div></div>
      ${tog('sound', 'Sounds', 'Tones for right and wrong')}
      ${tog('voice', 'German voice', voice ? 'Reads answers aloud' : 'No German voice found on this device')}
      ${tog('slow', 'Slow voice', 'Speaks at 0.7 speed')}
      <div class="set"><span>Typing cards<small>Off = tap only, Normal = active production, More = extra typing</small></span><button type="button" data-typemode>${{ off: 'Off', normal: 'Normal', more: 'More' }[S.set.typeMode]}</button></div>
      ${tog('speak', 'Speaking cards', canSpeechRec ? 'Say German words and phrases aloud using your microphone' : 'Not supported in this browser (try Chrome, Edge, or Safari)')}
      <div class="set"><span>New words per day<small>${S.set.newWords ? 'Daily target' : 'Auto adds more when you get most right'} (${newWordsToday()} of ${newWordsGoal()} met today)</small></span><button type="button" data-newwords>${S.set.newWords || 'Auto'}</button></div>
      <div class="set"><span>Vocab level<small>Minimum level for new words in Mix</small></span><button type="button" data-wfloor>${S.wordFloor}</button></div>
      <div class="set"><span>Streak shields<small>${S.grace.shields} of 3 (earn 1 per finished print)</small></span><span class="badge">${S.grace.shields ? '🛡️'.repeat(S.grace.shields) : 'None'}</span></div>
      <div class="set"><span>Theme<small>Auto follows your device</small></span><button type="button" data-theme>${{ auto: 'Auto', light: 'Light', dark: 'Dark' }[S.set.theme]}</button></div>
      <div class="set"><span>Daily goal<small>Answers per day</small></span><button type="button" data-goal>${S.set.goal}</button></div>
      <div class="set"><span>Speed<small>How fast right answers move on (scales with text). Wrong answers wait; tap feedback or audio to pause</small></span><button type="button" data-speed>${['Fast', 'Normal', 'Manual'][S.set.speed]}</button></div>
    </div></div>
    <div class="prog-card" data-seg="set"><h2>Backup</h2>
      <p class="lead">${canCloud ? 'Your progress saves automatically to the cloud across every device you use. Copy or paste JSON below for a manual backup.' : saveOk ? 'Progress is saved in this browser. Copy it here to move it somewhere else.' : 'This browser blocks saving, so copy your progress before you leave.'}</p>
      <textarea class="io" id="io" aria-label="Progress data" spellcheck="false" placeholder="Copied progress goes here"></textarea>
      <div class="row"><button class="btn alt" type="button" data-io="copy">Copy progress</button><button class="btn alt" type="button" data-io="load">Load from the box</button><button class="btn alt" type="button" data-io="reset">${resetArmed ? 'Tap again to erase' : 'Erase progress'}</button></div>
    </div>
  </div>`;
  setSeg($('v-progress'));
}
$('stats').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'pg-place') return openPlacement();
  if (b.id === 'pg-sync') return openSync();
  if (b.id === 'pg-primary') { S.focus = ''; S.mode = b.dataset.act || 'mix'; save(); return playNow(); }
  if (b.id === 'pg-leech-drill') { S.focus = 'leech-words'; save(); return playNow(); }
  if (b.id === 'pg-traps') { S.focus = 'traps'; save(); return playNow(); }
  if (b.dataset.tag) { S.focus = 'tag:' + b.dataset.tag; save(); return playNow(); }
  if (b.dataset.missX) { delete S.misses[b.dataset.missX]; save(); drawProgress(); return; }
  if (b.dataset.missGo) {
    const mk = b.dataset.missGo;
    if (mk.startsWith('w:')) { const w = WORD[mk.slice(2)]; if (w) openWordSheet(w); return; }
    const pid = mk.split(':')[1];
    if (PAT[pid]) { S.focus = 'p:' + pid; save(); return playNow(); }
    return;
  }
  if (b.id === 'pg-write') { S.focus = ''; S.mode = 'write'; save(); return playNow(); }
  if (b.dataset.ownSay) { const x = S.own[b.dataset.ownSay]; if (x) speak(x.de, true); return; }
  if (b.dataset.ownX) { dropOwn(S, b.dataset.ownX); save(); drawProgress(); return; }
  if (b.dataset.leech) { const w = WORD[b.dataset.leech]; if (w) speak(withArt(w), true); return; }
  if (b.dataset.curprint) return openCurrentPrint();
  const { set, weak, io } = b.dataset;
  if (set) { S.set[set] = !S.set[set]; save(); hud(); drawProgress(); }
  if ('typemode' in b.dataset) { const o = ['off', 'normal', 'more']; S.set.typeMode = o[(o.indexOf(S.set.typeMode) + 1) % 3]; S.set.type = S.set.typeMode !== 'off'; save(); drawProgress(); }
  if ('newwords' in b.dataset) { const o = NEW_WORDS; S.set.newWords = o[(o.indexOf(S.set.newWords) + 1) % o.length]; save(); drawProgress(); }
  if ('wfloor' in b.dataset) { S.wordFloor = LEVEL_ORDER[(LEVEL_ORDER.indexOf(S.wordFloor) + 1) % LEVEL_ORDER.length]; save(); drawProgress(); }
  if ('speed' in b.dataset) { S.set.speed = (S.set.speed + 1) % 3; save(); drawProgress(); }
  if ('theme' in b.dataset) { const o = ['auto', 'light', 'dark']; S.set.theme = o[(o.indexOf(S.set.theme) + 1) % 3]; save(); applyTheme(); drawProgress(); }
  if ('goal' in b.dataset) { const o = [15, 30, 50, 100]; S.set.goal = o[(o.indexOf(S.set.goal) + 1) % 4]; save(); hud(); drawProgress(); }
  if (weak) sheet(PAT[weak], false);
  if (b.dataset.print) openPrint(+b.dataset.print);
  if (b.id === 'pg-vol-test') tone(440, 0, .14, 'triangle', .1);
  if (io === 'copy') { const t = JSON.stringify(S); $('io').value = t; navigator.clipboard?.writeText(t).then(() => toast('Copied')).catch(() => { $('io').select(); toast('Select and copy'); }); }
  if (io === 'load') { let o; try { o = JSON.parse($('io').value); } catch { } if (!o || typeof o !== 'object' || !('ans' in o)) return toast('Not a valid saved progress text'); S = clean(o); parked = null; findVoice(); save(); refresh(); toast('Progress loaded'); }
  if (io === 'reset') {
    if (!resetArmed) { resetArmed = true; drawProgress(); setTimeout(() => { resetArmed = false; if (viewNow === 'progress') drawProgress(); }, 4000); }
    else {
      resetArmed = false; const set = S.set; S = fresh(); S.set = set; queue = []; panels = []; parked = null;
      for (const k in racks) delete racks[k];
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { }
      if (canCloud) {
        clearTimeout(syncTimer); syncTimer = 0; syncDirty = false;
        syncPush(false, true);
        drawPrint(); refresh(); toast('Progress erased on this device and cloud');
      } else {
        drawPrint(); refresh(); toast('Progress erased');
      }
    }
  }
};
$('stats').addEventListener('input', e => {
  if (e.target.id !== 'pg-vol') return;
  const v = +e.target.value; S.set.vol = v; S.set.sound = v > 0;
  const pct = $('pg-vol-pct'); if (pct) pct.textContent = `${v}%`;
  hud();
});
$('stats').addEventListener('change', e => {
  if (e.target.id !== 'pg-vol') return;
  save(); if (S.set.sound && S.set.vol > 0) tone(440, 0, .09, 'triangle', .1);
});

/* ================= Views & Boot ================= */
let toastT, viewNow = '';
function toast(t) { $('toast').textContent = t; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 2300); }
/* Leaving Play keeps the card you were on, and coming back picks it up again. */
let parked = null;
const cardTerms = () => JSON.stringify([S.mode, S.focus, dayKey(), opt()]);
function enterPlay() {
  const p = parked; parked = null;
  if (!p || p.terms !== cardTerms() || (p.card && p.done)) return next();
  cur = p;
  if (!app.matches) p.root.querySelector('#answer')?.focus({ preventScroll: true });
}
const VIEW_NAMES = { play: 'Play', patterns: 'Patterns', read: 'Read', blitz: 'Blitz', words: 'Words', casual: 'Casual', texting: 'Texting', tables: 'Tables', progress: 'Progress' };
const VIEWS = { play: enterPlay, patterns: drawPatterns, read: drawRead, blitz: drawDecks, words: drawWords, casual: () => drawCasual({ $, speak, known, wrow, toast, getVoice: () => voice, voices: deVoices, volume: () => S.set.vol > 0 ? S.set.vol / 100 : .4, drill: f => { S.focus = f; save(); playNow(); } }), texting: () => drawTexting({ $, speak, toast, getVoice: () => voice, voices: deVoices, ping: () => S.set.sound && tone(880, 0, .09, 'sine', .07) }), tables: drawTables, progress: drawProgress };
$('go-texting').onclick = () => { location.hash = '#texting'; };
function route() {
  const v = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'play'; if (v === viewNow) return;
  clearTimeout(cur?.timer); stopSpeechRec(); if (viewNow === 'blitz') stopRun(); if (viewNow === 'read' || readAudio) stopStoryAudio();
  if (viewNow === 'play') { if (cur) cur.terms = cardTerms(); parked = cur; if ($('ds-stop')) $('ds-stop').hidden = true; }
  stopChat();
  const from = viewNow; cur = null; viewNow = HOST.view = v;
  slideTo(from, v);
  const group = GROUPS.find(g => g.includes(v)), here = (a, on) => on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  $('page-title').innerHTML = group.map(x => `<a href="#${x}">${VIEW_NAMES[x]}</a>`).join('');
  document.querySelectorAll('#nav a, #page-title a').forEach(a => here(a, a.hash === '#' + v));
  document.querySelectorAll('#nav > span').forEach(x => x.classList.toggle('on', !!x.querySelector('[aria-current]')));
  document.querySelectorAll('#bnav a').forEach(a => here(a, group.includes(a.hash.slice(1))));
  scrollTo(0, 0); drawStrip();
  if (v === 'play') enterPlay(); else if (!app.matches || !drawn.has(v)) { VIEWS[v](); drawn.add(v); }
  prepNeighbours();
}
function refresh() { hud(); drawPrint(false); drawStrip(); if (viewNow !== 'blitz' && viewNow !== 'tables' && !(viewNow === 'play' && (cur?.card || cur?.making) && !cur.done)) VIEWS[viewNow]?.(); }
addEventListener('hashchange', route);
Object.assign(HOST, { running: () => !!run && !run.over, draw: v => VIEWS[v](), route });
applyGraceIfNeeded(true);
setSeg($('v-casual')); setSeg($('v-progress'));
drawPrint(false); hud(); route();
if (canCloud) syncPull(true);
if (canCloud && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
window.GAME = { get card() { return cur; }, get state() { return S; }, openPlacement, openShortcuts, openSync };
}
