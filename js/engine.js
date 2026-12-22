// Turns content into cards & provides grammar labs. No DOM in here, so test/check.js can run it in Node.
// A card: { key, src, kind: 'pick'|'type'|'build'|'fix', ask, q, sub, opts, a, full, en, ev, say, g, why, dir }
// dir says which way a translation card goes: 'de-en', 'en-de', 'de-no' (German to a number) or 'no-de'. Cards that stay in German have none.
const ART = { r: 'der', e: 'die', s: 'das' };
const rnd = n => Math.floor(Math.random() * n);
const any = a => a[rnd(a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => [...new Set(a)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
/* Marks in the lesson texts: *German or the part to notice*, **important**, ~~wrong, never say this~~ */
const hl = s => esc(s).replace(/~~(.+?)~~/g, '<s>$1</s>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<mark>$1</mark>');
const bare = s => s.replace(/\*/g, '');
const spoken = s => bare(s).replace(/·/g, '').replace(/\(.*?\)/g, '').trim();
const few = (right, decoys, n = 4) => shuffle([right, ...shuffle(uniq(decoys).filter(d => d && d !== right)).slice(0, n - 1)]);
const ABC = (a, b) => a.localeCompare(b, 'de');

/* ---------- Story voices: a man's or woman's German voice if the device has one, otherwise the usual voice pitched to suit ---------- */
const VOICE_SEX = {
  f: /\b(google deutsch|female|katja|amala|seraphina|hedda|anna|petra|helena|ingrid|leni|elke|gisela|klarissa|louisa|maja|tanja|flo|sandy|shelley)/i,
  m: /\b(male|conrad|killian|florian|stefan|markus|yannick|martin|viktor|christoph|bernd|kasper|klaus|ralf|jonas|jan|reed|eddy|rocko)\b/i,
};
const voiceSex = v => VOICE_SEX.m.test(v.name) ? 'm' : VOICE_SEX.f.test(v.name) ? 'f' : '';
function castVoice(sex, voices, main) {
  if (!main || voiceSex(main) === sex) return { voice: main, pitch: 1 };
  const score = v => (/natural|premium|enhanced|google/i.test(v.name) ? 4 : 0) + (/^de[-_]DE/i.test(v.lang) ? 2 : 0) - (/\b(flo|sandy|shelley|reed|eddy|rocko)\b/i.test(v.name) ? 1 : 0);
  const fit = voices.filter(v => voiceSex(v) === sex).sort((a, b) => score(b) - score(a))[0];
  if (fit) return { voice: fit, pitch: 1 };
  const known = voiceSex(main);
  return { voice: main, pitch: sex === 'm' ? (known ? .7 : .75) : (known ? 1.35 : 1.1) };
}

/* ---------- Typed answers: ae/oe/ue count as umlauts, missing umlaut or 1-char typo passes with a nudge ---------- */
const cleanText = s => bare(s).toLowerCase().replace(/[.,!?;:·]/g, ' ').replace(/\s+/g, ' ').trim();
const norm = s => cleanText(s).replace(/^(der|die|das|sich) (?=.)/, '');
const longRaw = s => cleanText(s).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const longForm = s => norm(s).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const foldRaw = s => longRaw(s).replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u');
const fold = s => longForm(s).replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u');
const needsArt = accepted => accepted.some(a => /^(der|die|das|den|dem|des|ein\w*|mein\w*|kein\w*) /i.test(bare(String(a || '')).trim()));
function levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i), cur = new Array(n + 1);
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    for (let j = 1; j <= n; j++) {
      cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] : 1 + Math.min(prev[j - 1], prev[j], cur[j - 1]);
    }
    [prev, cur] = [cur, prev];
  }
  return prev[n];
}
/* Whole sentences you make yourself. Spoken and written forms are the same thing (hab, habe; geht's, geht es; was, etwas),
   a slip of the finger passes, but a wrong ending is a wrong ending: that is what the exercise is about. */
const TALK_WORDS = { etwas: 'was', gerne: 'gern', alleine: 'allein', selber: 'selbst', drauf: 'darauf', drueber: 'darueber', nen: 'einen', ne: 'eine', aufs: 'auf das', ans: 'an das', ins: 'in das' };
function talkForm(s, loose = true) {
  const t = longRaw(String(s).replace(/[’`´]/g, "'")).replace(/'(?=s\b)/g, '').replace(/['"„“”…–-]/g, ' ').replace(/\s+/g, ' ').trim().split(' ');
  if (!loose) return t.join(' ');
  const out = t.map(w => TALK_WORDS[w] || w.replace(/^(geht|gibt|hab|hat|wird|war|mach|kann|soll|wenn|sag|er|ich)s$/, '$1 es')).join(' ').split(' ');
  return out.map((w, i) => w.length > 3 && w.endsWith('e') && (out[i - 1] === 'ich' || out[i + 1] === 'ich') ? w.slice(0, -1) : w).join(' ');
}
const ENDING_WORD = /^((d|m|s|k)?ein(e[mnrs]?)?|d(er|ie|as|en|em|es)|(uns|eu)e?re?[mnrs]?|ihre?[mnrs]?|ihn(en)?|ihm|(m|d|s)ich|(m|d)ir|(wel|die|je)(che)?s?e?[rnms]?)$/;
function judgeSent(typed, accepted, card) {
  const loose = card.talk !== false, t = talkForm(typed, loose), forms = accepted.map(a => talkForm(a, loose)), flat = s => s.replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u');
  if (!t) return 'wrong';
  if (forms.includes(t)) return 'right';
  if (forms.some(a => flat(a) === flat(t))) return 'umlaut';
  const raw = cleanText(typed).split(' '), a = t.split(' ');
  const slip = (x, y, i) => x === y || (y.length >= 4 && levenshtein(x, y) <= 1 && !ENDING_WORD.test(x) && !(a.length === raw.length && lookupWord(/^[A-ZÄÖÜ]/.test(y) ? x[0].toUpperCase() + x.slice(1) : raw[i])));
  return forms.some(f => { const b = f.split(' '); return b.length === a.length && b.every((y, i) => slip(a[i], y, i)) && b.filter((y, i) => y !== a[i]).length <= Math.max(1, Math.floor(b.length / 5)); }) ? 'typo' : 'wrong';
}
function judge(typed, accepted, card = null) {
  if (card?.src?.t === 's') return judgeSent(typed, accepted, card);
  const keep = needsArt(accepted), lf = keep ? longRaw : longForm, fl = keep ? foldRaw : fold;
  if (!keep && card?.g && ART[card.g]) {
    const m = cleanText(typed).match(/^(der|die|das)\s+(.+)$/);
    if (m && m[1] !== ART[card.g]) return 'wrong-art';
  }
  const lt = lf(typed);
  if (!lt) return 'wrong';
  if (accepted.some(a => lf(a) === lt)) return 'right';
  if (card?.src?.t === 'p' && card.opts?.some(o => lf(String(o)) === lt)) return 'wrong'; // one of the traps on this very card is no slip: Garten for Gärten
  const ft = fl(typed);
  if (accepted.some(a => fl(a) === ft)) return 'umlaut';
  if (card?.needArt) {
    const [, art = '', noun = ''] = cleanText(typed).match(/^(\S+) (.+)$/) || [], close = a => { const n = foldRaw(a.replace(/^\S+ /, '')); return levenshtein(foldRaw(noun), n) <= (n.length >= 5 ? 1 : 0); };
    if (noun && accepted.some(a => close(a) && cleanText(a).split(' ')[0] !== art) && !accepted.some(a => close(a) && cleanText(a).split(' ')[0] === art)) return 'wrong-art';
  }
  const room = card?.sent ? Math.max(1, Math.floor(lt.length / 15)) : 1;
  const near = lt.length >= 5 && accepted.find(a => { const la = lf(a); return la.length >= 5 && levenshtein(lt, la) <= room; });
  if (near) return isFormSlip(typed, near, card?.src?.t === 'p') ? 'wrong' : 'typo'; // kein for keine is grammar, not spelling (js/fixes.js)
  return 'wrong';
}
function speechNorm(s) {
  return cleanText(String(s || '')).replace(/\b\d+\b/g, m => { const n = +m; return n >= 0 && n <= 1000 ? numDE(n) : m; });
}
function lcsLen(a, b, fuzzy = false) {
  const m = a.length, n = b.length;
  if (!m || !n) return 0;
  let prev = new Array(n + 1).fill(0), cur = new Array(n + 1).fill(0);
  const eqTok = (x, y) => x === y || (fuzzy && y.length >= 5 && levenshtein(x, y) <= 1);
  for (let i = 1; i <= m; i++) {
    cur[0] = 0;
    for (let j = 1; j <= n; j++) {
      cur[j] = eqTok(a[i - 1], b[j - 1]) ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
    }
    [prev, cur] = [cur, prev];
  }
  return prev[n];
}
function judgeSpeech(transcripts, accepted, card = null) {
  const list = (Array.isArray(transcripts) ? transcripts : [transcripts]).filter(Boolean);
  if (!list.length) return { ok: false, best: '' };
  const acc = (Array.isArray(accepted) ? accepted : [accepted]).filter(Boolean);
  const must = card?.src?.t === 's' ? [...String(card.full || '').matchAll(/\*(.+?)\*/g)].flatMap(m => fold(speechNorm(m[1])).split(' ')).filter(Boolean) : []; // the part that was meant to change has to be heard
  for (const raw of list) {
    const t = speechNorm(raw);
    if (!t) continue;
    const j = judge(t, acc, card);
    if (j === 'right' || j === 'umlaut' || j === 'typo') return { ok: true, best: raw.trim() };
    const tToks = fold(t).split(' ').filter(Boolean);
    const tSorted = [...tToks].sort().join(' ');
    for (const a of acc) {
      const aNorm = speechNorm(a);
      if (fold(t) === fold(aNorm) || foldRaw(t) === foldRaw(aNorm)) return { ok: true, best: raw.trim() };
      const aToks = fold(aNorm).split(' ').filter(Boolean);
      if (must.length >= 2 ? lcsLen(tToks, must) < must.length : must.some(w => !tToks.includes(w))) continue;
      if (aToks.length >= 2) {
        // Reject exact-multiset word-order swaps (e.g. "Morgen ich fahre" vs "Morgen fahre ich")
        if (tToks.length === aToks.length && tSorted === [...aToks].sort().join(' ') && tToks.join(' ') !== aToks.join(' ')) continue;
        if (tToks.length > Math.ceil(aToks.length * 1.35)) continue;
        const lcs = lcsLen(tToks, aToks, true);
        if (aToks.length <= 3) {
          if (lcs === aToks.length) return { ok: true, best: raw.trim() };
        } else if (lcs / aToks.length >= 0.85) {
          return { ok: true, best: raw.trim() };
        }
      } else if (aToks.length === 1 && tToks.includes(aToks[0])) {
        return { ok: true, best: raw.trim() };
      }
    }
  }
  return { ok: false, best: list[0]?.trim() || '' };
}
/* A noun is learned with its article, so a bare noun is sent back once instead of being marked */
const articleMissing = (typed, card) => !!card?.needArt && !/^\s*(der|die|das|den|dem|des)\s+\S/i.test(typed);
function typingNudge(typed, accepted, card) {
  const j = judge(typed, accepted, card);
  if (j === 'wrong-art') {
    const ft = fold(typed), lt = longForm(typed);
    const wordOk = accepted.some(a => longForm(a) === lt || fold(a) === ft);
    return wordOk
      ? `Right word, wrong article. It is ${ART[card.g]} ${bare(accepted[0]).replace(/^(der|die|das) /, '')}.`
      : `Watch the article (${ART[card.g]}) and spelling.`;
  }
  if (j === 'umlaut') return 'Right! Mind the umlaut.';
  if (j === 'typo') return 'Close! Watch the spelling.';
  if (j === 'right') {
    const isNoun = (card?.g && card.g !== 'p') || /^(der|die|das) [A-ZÄÖÜ]/.test(bare(card?.full || ''));
    if (isNoun && !needsArt(accepted)) {
      const cleaned = bare(String(typed || '')).trim().replace(/^(der|die|das)\s+/i, '');
      const hasCapAns = accepted.some(a => /^[A-ZÄÖÜ]/.test(bare(String(a || '')).trim().replace(/^(der|die|das)\s+/i, '')));
      if (hasCapAns && /^[a-zäöü]/.test(cleaned)) return 'Right! Remember German nouns are capitalized.';
    }
    return '';
  }
  if (card?.src?.t === 's' || card?.sent) return ''; // a whole sentence: the reason under it says more than its first letters
  const lf = needsArt(accepted) ? longRaw : longForm, lt = lf(typed);
  if (lt.length >= 4) {
    const stemMatch = accepted.some(a => {
      const la = lf(a);
      let k = 0;
      while (k < lt.length && k < la.length && lt[k] === la[k]) k++;
      return k >= 3 && k >= Math.min(4, Math.floor(la.length * 0.6));
    });
    if (stemMatch) return 'Right stem — check the ending!';
  }
  return '';
}

/* ---------- Parsing ---------- */
function parseLine(l) {
  if (l[0] === '!') {
    const [wrong, right, why = '', en = '', decoys = ''] = l.slice(1).trim().split('|');
    return {
      k: 'fix',
      wrong: wrong.trim(),
      right: right.trim(),
      why: why.trim(),
      en: en.trim(),
      decoys: decoys ? decoys.split('/').map(s => s.trim()).filter(Boolean) : [],
    };
  }
  if (l[0] === '>') {
    const [de, en, ...alt] = l.slice(1).trim().split('|');
    return { k: 'build', de, en, alt };
  }
  const mg = l.match(/^([res]) ([^|]+)\|([^|]+)(?:\|(.+))?$/);
  if (mg) return { k: 'gender', g: mg[1], de: mg[2], en: mg[3], why: mg[4] || '' };
  const parts = l.split('|');
  const de = parts[0], en = parts[1] || '', why = parts[2] || '';
  if (de.includes('[')) return { k: 'gap', de, en, why };
  if (de.includes(' = ')) {
    const [left, right] = de.split(' = '), [a, ...no] = right.split(' / ');
    return { k: 'eq', left, a, no, en, why };
  }
  return { k: 'map', de, en, why };
}
const PAT = {};
for (const p of PATTERNS) { PAT[p.id] = p; p.items = p.lines.map(parseLine); }

/* ---------- Plural decoys ---------- */
function umlaut(w) {
  const m = w.match(/^(.*)(au|[aouAOU])([^aouAOU]*)$/);
  if (!m) return w;
  return m[1] + ({ au: 'äu', a: 'ä', o: 'ö', u: 'ü', A: 'Ä', O: 'Ö', U: 'Ü' })[m[2]] + m[3];
}
function pluralDecoys(w) {
  const u = umlaut(w);
  return /e$/.test(w) ? [w, w + 'n', w + 's', w + 'r', u + 'n'] : /(er|el|en)$/.test(w) ? [w, u, w + 's', w + 'e', w + 'n'].filter(x => !/nn$/.test(x)) : [w + 'e', u + 'e', w + 'en', u + 'er', w + 's', w];
}

/* ---------- Generators: endless cards from tables ---------- */
const PRON = ['ich', 'du', 'er', 'wir', 'ihr', 'sie (they)'];
const REG = `machen|to make;spielen|to play;lernen|to learn;wohnen|to live;kaufen|to buy;arbeiten|to work;tanzen|to dance;kochen|to cook;hören|to hear;fragen|to ask;sagen|to say;warten|to wait;suchen|to look for;lachen|to laugh;reisen|to travel;glauben|to believe;bezahlen|to pay;brauchen|to need;lieben|to love;öffnen|to open;antworten|to answer;putzen|to clean`.split(';').map(x => x.split('|'));
const needsE = stem => /([td]|[^lrhmn]n)$/.test(stem) && !/hn$/.test(stem);
function conjugate(inf) {
  const st = inf.slice(0, -2), e = needsE(st) ? 'e' : '', s = /[sßzx]$/.test(st);
  return [st + 'e', st + (s ? 't' : e + 'st'), st + e + 't', inf, st + e + 't', inf];
}
const ending = (form, stem) => form.startsWith(stem) && form.length > stem.length ? `${stem}*${form.slice(stem.length)}*` : `*${form}*`;

const STEM = `schlafen|schläfst|schläft|to sleep;fahren|fährst|fährt|to drive;laufen|läufst|läuft|to run;tragen|trägst|trägt|to carry;waschen|wäschst|wäscht|to wash;fallen|fällst|fällt|to fall;halten|hältst|hält|to hold;sprechen|sprichst|spricht|to speak;essen|isst|isst|to eat;geben|gibst|gibt|to give;nehmen|nimmst|nimmt|to take;helfen|hilfst|hilft|to help;treffen|triffst|trifft|to meet;vergessen|vergisst|vergisst|to forget;werfen|wirfst|wirft|to throw;brechen|brichst|bricht|to break;lesen|liest|liest|to read;sehen|siehst|sieht|to see;empfehlen|empfiehlst|empfiehlt|to recommend;stehlen|stiehlst|stiehlt|to steal`.split(';').map(x => x.split('|'));

// gender, noun, genitive, plural, dative plural, English, English plural
const NOUNS = `r|Hund|Hundes|Hunde|Hunden|dog|dogs;r|Mann|Mannes|Männer|Männern|man|men;r|Tisch|Tisches|Tische|Tischen|table|tables;r|Wagen|Wagens|Wagen|Wagen|car|cars;r|Freund|Freundes|Freunde|Freunden|friend|friends;r|Stuhl|Stuhls|Stühle|Stühlen|chair|chairs;r|Koffer|Koffers|Koffer|Koffern|suitcase|suitcases;e|Frau|Frau|Frauen|Frauen|woman|women;e|Katze|Katze|Katzen|Katzen|cat|cats;e|Stadt|Stadt|Städte|Städten|city|cities;e|Lampe|Lampe|Lampen|Lampen|lamp|lamps;e|Tasche|Tasche|Taschen|Taschen|bag|bags;e|Tür|Tür|Türen|Türen|door|doors;s|Kind|Kindes|Kinder|Kindern|child|children;s|Haus|Hauses|Häuser|Häusern|house|houses;s|Buch|Buches|Bücher|Büchern|book|books;s|Bild|Bildes|Bilder|Bildern|picture|pictures;s|Zimmer|Zimmers|Zimmer|Zimmern|room|rooms;s|Pferd|Pferdes|Pferde|Pferden|horse|horses`.split(';').map(x => { const [g, n, gen, pl, dpl, en, ens] = x.split('|'); return { g, n, gen, pl, dpl, en, ens }; });
const DAT_PL_EXTRA = [
  { pl: 'Autos', dpl: 'Autos', en: 'cars', why: 'Plurals ending in -s do NOT add -n in the dative!' },
  { pl: 'Hotels', dpl: 'Hotels', en: 'hotels', why: 'Plurals ending in -s do NOT add -n in the dative!' },
  { pl: 'Büros', dpl: 'Büros', en: 'offices', why: 'Plurals ending in -s do NOT add -n in the dative!' },
  { pl: 'Parks', dpl: 'Parks', en: 'parks', why: 'Plurals ending in -s do NOT add -n in the dative!' },
  { pl: 'Mädchen', dpl: 'Mädchen', en: 'girls', why: 'Plurals already ending in -n stay the same in dative!' },
  { pl: 'Eltern', dpl: 'Eltern', en: 'parents', why: 'Plurals already ending in -n stay the same in dative!' },
];
const DEF = { r: { n: 'der', a: 'den', d: 'dem', g: 'des' }, e: { n: 'die', a: 'die', d: 'der', g: 'der' }, s: { n: 'das', a: 'das', d: 'dem', g: 'des' }, p: { n: 'die', a: 'die', d: 'den', g: 'der' } };
const EINS = { r: { n: '', a: 'en', d: 'em', g: 'es' }, e: { n: 'e', a: 'e', d: 'er', g: 'er' }, s: { n: '', a: '', d: 'em', g: 'es' }, p: { n: 'e', a: 'e', d: 'en', g: 'er' } };
const ADJ = [['groß', 'big'], ['klein', 'small'], ['alt', 'old'], ['neu', 'new'], ['schön', 'beautiful']];
const WEAK = (g, c) => g !== 'p' && (c === 'n' || (c === 'a' && g !== 'r')) ? 'e' : 'en';
const MIXED = (g, c) => g === 'p' || c === 'd' || c === 'g' ? 'en' : g === 'e' ? 'e' : g === 's' ? 'es' : c === 'n' ? 'er' : 'en';
const BARE = { r: { n: 'er', a: 'en', d: 'em', g: 'en' }, e: { n: 'e', a: 'e', d: 'er', g: 'er' }, s: { n: 'es', a: 'es', d: 'em', g: 'en' }, p: { n: 'e', a: 'e', d: 'en', g: 'er' } };
const MASS = `r|Kaffee|Kaffee|kalt|cold coffee;r|Wein|Wein|gut|good wine;r|Tee|Tee|heiß|hot tea;r|Käse|Käse|alt|old cheese;e|Milch|Milch|frisch|fresh milk;e|Suppe|Suppe|heiß|hot soup;e|Musik|Musik|laut|loud music;s|Wasser|Wasser|kalt|cold water;s|Brot|Brot|frisch|fresh bread;s|Bier|Bier|deutsch|German beer;p|Leute|Leuten|nett|nice people;p|Blumen|Blumen|frisch|fresh flowers;p|Kinder|Kindern|klein|small children`.split(';').map(x => x.split('|'));
const nounForm = (x, g, c) => g === 'p' ? (c === 'd' ? x.dpl : x.pl) : c === 'g' ? x.gen : x.n;
const baseChip = x => `<i class="chip ${x.g}">${ART[x.g]}</i> ${x.n}`;

const VOWELS = { '1a': ['ei', 'ie', 'ie'], '1b': ['ei', 'i', 'i'], 2: ['ie', 'o', 'o'], '3a': ['i', 'a', 'u'], '3b': ['i', 'a', 'o'], 4: ['e', 'a', 'o'], 5: ['e', 'a', 'e'], 6: ['a', 'u', 'a'], 7: ['a', 'ie', 'a'] };
function swapVowel(form, v, to) {
  const sp = form.match(/^(.+?)( (?:um|ab|an|auf|aus|ein|mit|vor|zurück|fern))$/);
  const suffix = sp ? sp[2] : '', core = sp ? sp[1] : form;
  const tail = /en$/.test(core) ? 'en' : '', body = tail ? core.slice(0, -2) : core;
  if (v === 'ie' && !body.includes('ie')) v = 'ü';
  const i = body.lastIndexOf(v);
  return i < 0 ? form : body.slice(0, i) + to + body.slice(i + v.length) + tail + suffix;
}
const markVowel = (form, v) => {
  const sp = form.match(/^(.+?)( (?:um|ab|an|auf|aus|ein|mit|vor|zurück|fern))$/);
  const core = sp ? sp[1] : form;
  if (v === 'ie' && !core.slice(0, -2).includes('ie') && core.includes('ü')) v = 'ü';
  return swapVowel(form, v, `*${v}*`);
};

const ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
function numDE(n) {
  if (n < 20) return ONES[n];
  if (n < 100) { const o = n % 10; return (o ? (o === 1 ? 'ein' : ONES[o]) + 'und' : '') + TENS[Math.floor(n / 10)]; }
  if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return (h === 1 ? 'ein' : ONES[h]) + 'hundert' + (r ? numDE(r) : ''); }
  const t = Math.floor(n / 1000), r = n % 1000; return (t === 1 ? 'ein' : numDE(t)) + 'tausend' + (r ? numDE(r) : '');
}
function timeDE(h, m) {
  const H = ONES[h], N = ONES[h % 12 + 1];
  return { 0: H + ' Uhr', 5: 'fünf nach ' + H, 10: 'zehn nach ' + H, 15: 'Viertel nach ' + H, 20: 'zwanzig nach ' + H, 25: 'fünf vor halb ' + N, 30: 'halb ' + N, 35: 'fünf nach halb ' + N, 40: 'zwanzig vor ' + N, 45: 'Viertel vor ' + N, 50: 'zehn vor ' + N, 55: 'fünf vor ' + N }[m].replace('eins Uhr', 'ein Uhr');
}
function time24DE(h, m) {
  const H = h === 1 ? 'ein' : numDE(h);
  return `${H} Uhr${m ? ' ' + numDE(m) : ''}`;
}
const clock = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
const clock2 = (h, m) => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
const numberCard = (n, others, allowAudio = false, allowType = false) => {
  const word = numDE(n), tens = word.match(/(zehn|zig|ßig)$/), shown = n > 20 && n % 10 && n < 100 ? word.replace('und', '*und*') : tens ? word.slice(0, -tens[0].length) + `*${tens[0]}*` : word;
  const hear = allowAudio && Math.random() < .35;
  if (hear) {
    if (allowType && Math.random() < .25) {
      return { key: 'nhd' + n, kind: 'type', ask: 'Listen. Type the number', dir: 'de-no', q: '', hear: true, a: [String(n), word], full: `${n} = ${shown}`, ev: `${n} ${shown}`, say: word, typed: true };
    }
    return { key: 'nh' + n, ask: 'Listen. Which number?', dir: 'de-no', q: '', hear: true, opts: few(String(n), others.filter(x => x > 0 && x !== n).map(String)), a: String(n), full: `${n} = ${shown}`, ev: `${n} ${shown}`, say: word, typed: false };
  }
  const out = Math.random() < .5;
  return { key: 'n' + n + out, ask: out ? 'Which number?' : 'Say it in German', dir: out ? 'de-no' : 'no-de', q: out ? word : String(n), opts: few(out ? String(n) : word, others.filter(x => x > 0 && x !== n).map(x => out ? String(x) : numDE(x))), a: out ? String(n) : word, full: `${n} = ${shown}`, ev: `${n} ${shown}`, say: word, typed: !out };
};

const TWOWAY = [
  ['Er stellt die Lampe neben', 'He puts the lamp next to', 's', 'Bett', 'das', 'dem', 'Action (stellen = put upright, wohin?) → accusative!'],
  ['Die Lampe steht neben', 'The lamp stands next to', 's', 'Bett', 'dem', 'das', 'Position (stehen = standing, wo?) → dative!'],
  ['Sie legt das Buch auf', 'She lays the book on', 'r', 'Tisch', 'den', 'dem', 'Action (legen = lay down, wohin?) → accusative!'],
  ['Das Buch liegt auf', 'The book lies on', 'r', 'Tisch', 'dem', 'den', 'Position (liegen = lying flat, wo?) → dative!'],
  ['Ich setze das Kind auf', 'I set the child on', 'r', 'Stuhl', 'den', 'dem', 'Action (setzen = seat, wohin?) → accusative!'],
  ['Das Kind sitzt auf', 'The child sits on', 'r', 'Stuhl', 'dem', 'den', 'Position (sitzen = sitting, wo?) → dative!'],
  ['Er hängt das Bild an', 'He hangs the picture on', 'e', 'Wand', 'die', 'der', 'Action (hängen = hang up, wohin?) → accusative!'],
  ['Das Bild hängt an', 'The picture hangs on', 'e', 'Wand', 'der', 'die', 'Position (hängen = hanging, wo?) → dative!'],
  ['Sie stellt die Flasche in', 'She puts the bottle in', 'r', 'Kühlschrank', 'den', 'dem', 'Action (stellen, wohin?) → accusative!'],
  ['Die Flasche steht in', 'The bottle is in', 'r', 'Kühlschrank', 'dem', 'den', 'Position (stehen, wo?) → dative!'],
  ['Er legt den Schlüssel unter', 'He puts the key under', 'e', 'Zeitung', 'die', 'der', 'Action (legen, wohin?) → accusative!'],
  ['Der Schlüssel liegt unter', 'The key lies under', 'e', 'Zeitung', 'der', 'die', 'Position (liegen, wo?) → dative!'],
  ['Wir stellen das Sofa vor', 'We put the sofa in front of', 's', 'Fenster', 'das', 'dem', 'Action (stellen, wohin?) → accusative!'],
  ['Das Sofa steht vor', 'The sofa stands in front of', 's', 'Fenster', 'dem', 'das', 'Position (stehen, wo?) → dative!'],
];

const GEN = {
  regular() {
    const [inf, en] = any(REG), f = conjugate(inf), i = rnd(6), st = inf.slice(0, -2);
    return { key: inf + i, ask: 'Finish the verb', q: `${PRON[i]} ___`, sub: `${inf}, ${en}`, opts: few(f[i], [...f, st + 'st', st + 't', st + 'et']).sort(ABC), a: f[i], full: `${PRON[i]} ${ending(f[i], st)}`, say: PRON[i].replace(/ \(.*/, '') + ' ' + f[i], typed: 1 };
  },
  stem() {
    const [inf, du, er, en] = any(STEM), st = inf.slice(0, -2), i = any([0, 1, 1, 2, 2, 2, 3, 4]), ihr = st + (needsE(st) ? 'et' : 't');
    const f = [st + 'e', du, er, inf, ihr];
    return { key: inf + i, ask: 'Finish the verb', q: `${PRON[i]} ___`, sub: `${inf}, ${en}`, opts: few(f[i], [...f, (st + 'st').replace('sss', 'ss'), er + 'e']).sort(ABC), a: f[i], full: i === 1 || i === 2 ? `${PRON[i]} *${f[i]}* (${inf})` : `${PRON[i]} ${f[i]} (${inf})`, say: PRON[i] + ' ' + f[i], typed: 1 };
  },
  acc(p, allowAudio, hideGender = false) {
    const x = any(NOUNS), def = Math.random() < .5, subj = Math.random() < .3, c = subj ? 'n' : 'a';
    const [de, en] = subj ? (def ? ['Wo ist', 'Where is'] : ['Das ist', 'That is']) : any([['Ich sehe', 'I see'], ['Er sucht', 'He is looking for'], ['Sie braucht', 'She needs'], ['Wir zeichnen', 'We are drawing']]);
    const a = def ? DEF[x.g][c] : 'ein' + EINS[x.g][c], end = subj && def ? '?' : '.';
    const hint = baseChip(x);
    return { key: de + x.n + def, ask: 'Fill the gap', q: `${de} ___ ${x.n}${end}`, sub: hideGender ? '' : hint, genderHint: hint, en: `${en} ${def ? 'the' : x.en[0].match(/[aeiou]/) ? 'an' : 'a'} ${x.en}${end}`, opts: def ? ['der', 'die', 'das', 'den'] : ['ein', 'eine', 'einen', 'einem'], a, full: `${de} *${a}* ${x.n}${end}`, g: x.g, typed: 1, why: subj ? 'After sein (Das ist / Wo ist), always use nominative.' : x.g === 'r' ? 'Masculine direct object: der → den, ein → einen.' : 'Only masculine changes in accusative — die and das stay the same.' };
  },
  dat(p, allowAudio, hideGender = false) {
    const x = any(NOUNS), pl = Math.random() < .25, g = pl ? 'p' : x.g, det = any(pl ? ['def', 'mein'] : ['def', 'ein', 'mein']);
    const [de, en] = any([['Ich träume von', 'I dream of'], ['Wir reden von', 'We are talking about'], ['Das passt zu', 'That goes with']]);
    const a = det === 'def' ? DEF[g].d : det + EINS[g].d, n = nounForm(x, g, 'd');
    const hint = pl ? `<i class="chip p">die</i> ${x.pl} (plural)` : baseChip(x);
    return { key: de + n + det, ask: 'Fill the gap', q: `${de} ___ ${n}.`, sub: hideGender ? '' : hint, genderHint: hint, en: `${en} ${{ def: 'the', ein: 'a', mein: 'my' }[det]} ${pl ? x.ens : x.en}.`, opts: det === 'def' ? ['dem', 'den', 'der', 'die'] : [det + 'e', det + 'em', det + 'en', det + 'er'], a, full: `${de} *${a}* ${n}.`, typed: 1, why: 'von and zu always trigger dative: m, r, m, n.' };
  },
  dativePl() {
    const prep = any([['mit', 'with'], ['bei', 'at / with'], ['aus', 'from'], ['von', 'of / from'], ['zu', 'to']]);
    const useExtra = Math.random() < .35;
    if (useExtra) {
      const e = any(DAT_PL_EXTRA);
      return { key: 'dp:' + prep[0] + e.pl, ask: 'Dative plural noun', q: `${prep[0]} den ___`, sub: `<i class="chip p">die</i> ${e.pl} (plural)`, en: `${prep[1]} the ${e.en}`, opts: few(e.dpl, [e.pl + 'n', e.pl + 'en', e.pl.slice(0, -1)]), a: e.dpl, full: `${prep[0]} den *${e.dpl}*`, typed: 1, why: e.why };
    }
    const pool = NOUNS.filter(x => !/[ns]$/.test(x.pl)), x = any(pool);
    return { key: 'dp:' + prep[0] + x.pl, ask: 'Dative plural noun', q: `${prep[0]} den ___`, sub: `<i class="chip p">die</i> ${x.pl} (plural)`, en: `${prep[1]} the ${x.ens}`, opts: few(x.dpl, [x.pl, x.pl + 's', x.n + 'en']), a: x.dpl, full: `${prep[0]} den ${x.pl}*n*`, typed: 1, why: `Dative plural adds -n to the noun: die ${x.pl} → den ${x.dpl}.` };
  },
  twoWay(p, allowAudio, hideGender = false) {
    const [pre, en, g, noun, a, wrong, why] = any(TWOWAY);
    const other = g === 'r' ? ['der', 'das'] : g === 'e' ? ['die', 'das'] : ['der', 'die'];
    const hint = baseChip({ g, n: noun });
    return { key: 'tw:' + pre + noun, ask: 'Fill the gap', q: `${pre} ___ ${noun}.`, sub: hideGender ? '' : hint, genderHint: hint, en: `${en} the ${noun.toLowerCase()}.`, opts: few(a, [wrong, ...other]), a, full: `${pre} *${a}* ${noun}.`, g, typed: 1, why };
  },
  genv(p, allowAudio, hideGender = false) {
    const x = any(NOUNS), [de, en] = any([['Das ist der Name', 'That is the name of'], ['Ich mag die Farbe', 'I like the colour of'], ['Das ist ein Foto', 'That is a photo of'], ['Trotz', 'Despite'], ['Wegen', 'Because of']]);
    const a = `${DEF[x.g].g} ${x.gen}`, dots = /^(Trotz|Wegen)/.test(de) ? ' …' : '.';
    const hint = baseChip(x);
    return { key: de + x.n, ask: 'Fill the gap', q: `${de} ___${dots}`, sub: hideGender ? '' : hint, genderHint: hint, en: `${en} the ${x.en}${dots}`, opts: few(a, [`des ${x.n}`, `${DEF[x.g].n} ${x.n}`, `den ${x.n}`, `${x.g === 'e' ? 'des ' + x.n + 's' : 'der ' + x.gen}`]).sort(ABC), a, full: x.g === 'e' ? `${de} *der* ${x.gen}${dots}` : `${de} *des* ${ending(x.gen, x.n)}${dots}`, typed: 1, why: x.g === 'e' ? 'Feminine genitive uses der (no ending on the noun).' : 'Masculine/neuter genitive uses des + -(e)s on the noun.' };
  },
  adj(kind, hideGender = false) {
    const x = any(NOUNS), [ad, aen] = any(ADJ), pl = Math.random() < .2, g = pl ? 'p' : x.g, c = any(['n', 'n', 'a', 'a', 'd', 'd', 'g']);
    const [de, en] = { n: ['Das ist', 'That is'], a: ['Ich sehe', 'I see'], d: ['Er träumt von', 'He dreams of'], g: ['Wegen', 'Because of'] }[c];
    const start = c === 'n' && pl ? 'Das sind' : de, dots = c === 'g' ? ' …' : '.';
    const det = kind === 'weak' ? DEF[g][c] : (pl ? 'mein' : 'ein') + EINS[g][c], end = (kind === 'weak' ? WEAK : MIXED)(g, c), n = nounForm(x, g, c);
    const eDet = kind === 'weak' ? 'the' : pl ? 'my' : /^[aeiou]/.test(aen) ? 'an' : 'a';
    const why = kind === 'weak'
      ? (end === 'e' ? 'After der/die/das, basic Nom/Acc singular takes -e.' : 'After der/die/das, dative/genitive/plural/masc-acc all take -en.')
      : (end === 'er' || end === 'es' ? `ein hides the gender here, so the adjective shows -${end}.` : `After ein/mein here, the adjective takes -${end}.`);
    const hint = pl ? `<i class="chip p">die</i> ${x.pl} (plural)` : baseChip(x);
    return { key: kind + start + ad + n, ask: 'Pick the ending', q: `${start} ${det} ${ad}__ ${n}${dots}`, sub: hideGender ? '' : hint, genderHint: hint, en: `${c === 'n' && pl ? 'Those are' : en} ${eDet} ${aen} ${pl ? x.ens : x.en}${dots}`, opts: few(ad + end, ['e', 'en', 'er', 'es'].map(e => ad + e)).sort(ABC), a: ad + end, full: `${start} ${det} ${ad}*${end}* ${n}${dots}`, typed: 1, why };
  },
  weak(p, allowAudio, hideGender = false) { return GEN.adj('weak', hideGender); },
  mixed(p, allowAudio, hideGender = false) { return GEN.adj('mixed', hideGender); },
  strongadj(p, allowAudio, hideGender = false) {
    const [g, n, dn, ad, en] = any(MASS), c = any(['n', 'a', 'd']), end = BARE[g][c];
    const [de, e2] = { n: [g === 'p' ? 'Das sind' : 'Das ist', g === 'p' ? 'Those are' : 'That is'], a: ['Ich mag', 'I like'], d: ['Es beginnt mit', 'It starts with'] }[c];
    const hint = g === 'p' ? `<i class="chip p">die</i> ${n} (plural)` : baseChip({ g, n });
    return { key: de + ad + n, ask: 'Pick the ending', q: `${de} ${ad}__ ${c === 'd' ? dn : n}.`, sub: hideGender ? '' : hint, genderHint: hint, en: `${e2} ${en}.`, opts: few(ad + end, ['e', 'en', 'er', 'es', 'em'].map(e => ad + e)).sort(ABC), a: ad + end, full: `${de} ${ad}*${end}* ${c === 'd' ? dn : n}.`, typed: 1, why: `No article: the adjective borrows the ending -${end} from ${DEF[g][c]}.` };
  },
  weakpart() {
    const [inf, en] = any(REG.filter(v => v[0] !== 'bezahlen' && v[0] !== 'reisen')), st = inf.slice(0, -2), e = needsE(st) ? 'e' : '', a = `ge${st}${e}t`;
    return { key: 'pp' + inf, ask: 'Past participle', q: 'Ich habe ___.', sub: `${inf}, ${en}`, opts: few(a, [`ge${inf}`, st + e + 't', `ge${st}${e ? '' : 'e'}t`]).sort(ABC), a, full: `Ich habe *ge*${st}*${e}t*.`, ev: `${inf}: *ge*${st}*${e}t*`, typed: 1, why: e ? 'Stems ending in -t/-d/-fn add a cushion -e- before -t.' : 'Regular verbs wrap the stem in ge- … -t.' };
  },
  ablaut(p) {
    const pool = STRONG.filter(x => p.cls.includes(x.cls) && !x.inf.includes(' '));
    const v = any(pool), V = VOWELS[v.cls], past = Math.random() < .5, a = past ? v.pret : v.part, right = past ? V[1] : V[2];
    const st = v.inf.slice(0, -2);
    const hasInsep = /^(ver|be|ge|ent|er|zer|emp)/.test(v.inf) && !/^(geben|ber)/.test(v.inf);
    const reg = past ? st + (needsE(st) ? 'ete' : 'te') : (hasInsep ? '' : 'ge') + st + (needsE(st) ? 'et' : 't');
    const swapped = shuffle(['a', 'e', 'i', 'ie', 'o', 'u'].filter(x => x !== right)).map(x => swapVowel(a, right, x)).filter(x => x !== a);
    const opts = few(a, [...swapped.slice(0, 2), reg, a + 'e', a + 't']);
    const row = `${markVowel(v.inf, V[0])}, ${swapVowel(v.pret, V[1], `*${V[1]}*`)}, ${swapVowel(v.part, V[2], `*${V[2]}*`)}`;
    const who = v.inf === 'gelingen' || v.inf === 'geschehen' ? 'es' : 'er';
    return { key: v.inf + past, ask: past ? 'Simple past' : 'Past participle', q: past ? `${who} ___` : `${who} ${v.aux} ___`, sub: `${v.inf}, ${v.en}`, opts, a, full: row, ev: row, say: `${v.inf}, ${v.pret}, ${v.part}`, typed: 1, why: `Vowel family ${V[0]} → ${V[1]} → ${V[2]}.` };
  },
  strongX() {
    const pool = STRONG.filter(x => x.cls === 'x' && !['können', 'müssen', 'dürfen', 'wollen', 'sollen', 'mögen', 'sein', 'haben', 'werden', 'bringen', 'denken', 'kennen', 'wissen', 'rennen'].includes(x.inf));
    const v = any(pool), past = Math.random() < .5, a = past ? v.pret : v.part;
    const base = v.inf.replace(/^(auf|zurück|ein)/, ''), st = base.slice(0, -2);
    const decoys = [st + 'te', 'ge' + st + 't', v.pret === a ? v.part : v.pret, v.inf, st + 'e'];
    const row = `${v.inf}, *${v.pret}*, *${v.part}*`;
    return { key: 'sx:' + v.inf + past, ask: past ? 'Simple past' : 'Past participle', q: past ? `er ___` : `er ${v.aux} ___`, sub: `${v.inf}, ${v.en}`, opts: few(a, decoys), a, full: row, ev: row, say: `${v.inf}, ${v.pret}, ${v.part}`, typed: 1, why: `High-frequency irregular verb: ${v.inf} → ${v.pret} → ${v.aux} ${v.part}.` };
  },
  numA(p, allowAudio, hideGender, allowType = false) { const n = any([3, 4, 5, 6, 7, 8, 9, 13, 14, 15, 16, 17, 18, 19, 30, 40, 50, 60, 70, 80, 90, 11, 12, 20]), o = n > 19 ? n / 10 : n % 10; return numberCard(n, [o, o + 10, o * 10, 12, 20, 11, 17, 70], allowAudio, allowType); },
  numB(p, allowAudio, hideGender, allowType = false) {
    const t = 2 + rnd(8), o = 1 + rnd(9), n = t * 10 + o, h = Math.random() < .25 ? (1 + rnd(9)) * 100 : 0;
    return numberCard(h + n, [h + o * 10 + t, h + n + 10 > h + 99 ? h + n - 10 : h + n + 10, h + t * 10 + (o % 9) + 1, h + o * 10 + (t % 9) + 1], allowAudio, allowType);
  },
  time(p, allowAudio) {
    const h = 1 + rnd(12), m = any([0, 5, 10, 15, 15, 20, 25, 30, 30, 30, 35, 40, 45, 45, 50, 55]), H = h % 12 + 1, B = (h + 10) % 12 + 1, a = timeDE(h, m);
    const near = [[H, m], [B, m], [h, (60 - m) % 60], [h, (m + 30) % 60]];
    const full = a.replace(/halb|Viertel vor|Viertel nach/, '*$&*');
    if (allowAudio && Math.random() < .35) {
      return { key: 'th' + h + m, ask: 'Listen. What time is it?', dir: 'de-no', q: '', hear: true, opts: few(clock(h, m), near.map(([x, y]) => clock(x, y))), a: clock(h, m), full: `${clock(h, m)} = ${full}`, ev: `${clock(h, m)} ${full}`, say: a, why: m === 30 ? `halb ${ONES[H]} means half way TO ${H} (${clock(h, m)}).` : '' };
    }
    const out = Math.random() < .6;
    return { key: 't' + h + m + out, ask: out ? 'What time is it?' : 'Say it in German', dir: out ? 'de-no' : 'no-de', q: out ? a : clock(h, m), opts: few(out ? clock(h, m) : a, near.map(([x, y]) => out ? clock(x, y) : timeDE(x, y))), a: out ? clock(h, m) : a, full: `${clock(h, m)} = ${full}`, ev: `${clock(h, m)} ${full}`, say: a, why: m === 30 ? `halb ${ONES[H]} means half way TO ${H} (${clock(h, m)}).` : '' };
  },
  clock24(p, allowAudio) {
    const h = rnd(24), m = any([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
    const a = time24DE(h, m);
    const near = [[(h + 12) % 24, m], [(h + 1) % 24, m], [h, (m + 15) % 60], [h, (60 - m) % 60]];
    if (allowAudio && Math.random() < .35) {
      return { key: 'c24h:' + h + ':' + m, ask: 'Listen. Which time is it?', dir: 'de-no', q: '', hear: true, opts: few(clock2(h, m), near.map(([x, y]) => clock2(x, y))), a: clock2(h, m), full: `${clock2(h, m)} = *${a}*`, ev: `${clock2(h, m)} ${a}`, say: a, why: '24-hour clock reads strictly left-to-right: [Hour] Uhr [Minutes].' };
    }
    const out = Math.random() < .55;
    return { key: 'c24:' + h + ':' + m + out, ask: out ? 'Which time is it?' : 'Official 24-hour time', dir: out ? 'de-no' : 'no-de', q: out ? a : clock2(h, m), opts: few(out ? clock2(h, m) : a, near.map(([x, y]) => out ? clock2(x, y) : time24DE(x, y))), a: out ? clock2(h, m) : a, full: `${clock2(h, m)} = *${a}*`, ev: `${clock2(h, m)} ${a}`, say: a, why: '24-hour clock reads strictly left-to-right: [Hour] Uhr [Minutes].' };
  },
};

/* ---------- Cards from pattern items ---------- */
const DECODE = PATTERNS.filter(p => p.world === 'decode' && p.id !== 'false' && p.id !== 'pron').flatMap(p => p.items);
const samePrefix = (a, b) => { let i = 0; a = a.toLowerCase(); b = b.toLowerCase().replace('to ', ''); while (i < a.length && a[i] === b[i]) i++; return i; };
function patternCard(p, i = -1, allowType = false, allowAudio = false, opts = {}) {
  const { hideGender = false, allowSpeak = false, spare = false } = opts || {};
  if (p.gen) {
    const c = GEN[p.gen](p, allowAudio, hideGender, allowType);
    if (!c.kind) c.kind = 'pick';
    c.src = { t: 'p', id: p.id }; c.key = p.id + ':' + c.key; c.say ??= bare(c.full); c.ev ??= c.full; c.en ??= '';
    if (allowType && c.hear && c.typed !== false && c.kind === 'pick') {
      c.kind = 'type'; c.ask = 'Listen and type what you hear'; c.a = [c.a];
    } else if (allowType && c.typed && c.kind === 'pick' && !c.hear) {
      c.kind = 'type'; c.a = [c.a];
    }
    return c;
  }
  if (i < 0) i = rnd(p.items.length);
  const x = p.items[i], c = { key: p.id + ':' + i, src: { t: 'p', id: p.id }, kind: 'pick', ask: p.ask, sub: '', en: x.en, why: x.why || '' };
  if (x.k === 'fix') {
    const fallback = shuffle(p.items.filter(y => y !== x && y.k === 'fix').map(y => y.right)).filter(d => d !== x.wrong && d !== x.right);
    const decoys = x.decoys?.length ? x.decoys.filter(d => d !== x.wrong && d !== x.right) : fallback;
    Object.assign(c, { kind: 'fix', ask: 'Fix the mistake', q: x.wrong, sub: esc(x.en), opts: few(x.right, decoys, 3), a: x.right, full: `${x.right}`, ev: `${x.right}`, say: spoken(x.right), why: x.why, en: x.en, typed: 1 });
  }
  if (x.k === 'gender') Object.assign(c, { ask: 'der, die or das?', q: bare(x.de), sub: esc(x.en), opts: ['der', 'die', 'das'], a: ART[x.g], full: `${ART[x.g]} ${x.de}`, g: x.g });
  if (x.k === 'gap') {
    const [, pre, mid, post] = x.de.match(/^(.*)\[(.+?)\](.*)$/), o = mid.split('/');
    Object.assign(c, { ask: 'Fill the gap', q: `${pre}___${post}`, sub: esc(x.en), opts: [...o].sort(ABC), a: o[0], full: `${pre}*${o[0]}*${post}`, typed: o[0].length <= 24 && !/[()]/.test(o[0]) });
  }
  if (x.k === 'build') {
    const end = x.de.match(/[.?!]$/)[0], toks = s => s.replace(/[.?!]$/, '').split(' ').map(t => t.replace(/_/g, ' ')), t = toks(x.de);
    Object.assign(c, { kind: 'build', ask: 'Build the sentence', dir: 'en-de', q: x.en, toks: shuffle(t), end, a: [x.de, ...x.alt].map(s => toks(s).join(' ')), full: t.join(' ') + end, en: '' });
    if (spare) addSpare(c);
    c.ev = c.full;
  }
  if (x.k === 'eq') {
    const a = bare(x.a), noun = x.left.replace(/^(der|die|das) /, '');
    Object.assign(c, { q: x.left, sub: esc(x.en), opts: few(a, x.no.length ? x.no : pluralDecoys(noun)), a, full: `${x.left}, ${x.a}`, typed: !/[!(]/.test(x.left + x.a) && p.id !== 'n4' });
    if (p.opts === 'plural') { c.full = `${x.left}, die ${x.a}`; c.g = { der: 'r', die: 'e', das: 's' }[x.left.slice(0, 3)]; }
  }
  if (x.k === 'map') {
    const out = p.oneway || p.id === 'false' ? true : Math.random() < .42, pool = p.items.filter(y => y !== x);
    const a = bare(out ? x.en : x.de).replace(/·/g, '');
    let no = (p.world === 'decode' && !['false', 'pron'].includes(p.id) ? shuffle(pool).slice(0, 4).concat(shuffle(DECODE).slice(0, 4)) : pool).filter(y => bare(y.en) !== bare(x.en) && bare(y.de) !== bare(x.de)).map(y => bare(out ? y.en : y.de));
    if (p.decoys) no = [...[...p.decoys].sort((m, n) => samePrefix(bare(x.de), n) - samePrefix(bare(x.de), m)).slice(0, 1), ...shuffle(no).slice(0, 2)];
    const hear = allowAudio && p.id !== 'false' && p.id !== 'pron' && Math.random() < .28;
    const dictate = hear && allowType && !p.oneway && spoken(x.de).length <= 28;
    if (dictate) {
      const ans = spoken(x.de);
      Object.assign(c, { key: c.key + 'dict', kind: 'type', ask: 'Listen and type what you hear', q: '', hear: true, a: [ans], full: `${x.de} = ${x.en}`, ev: `${x.de} = ${x.en}`, say: ans, en: x.en, typed: true });
    } else {
      Object.assign(c, { key: c.key + out + (hear ? 'h' : ''), ask: hear ? 'Listen. What did you hear?' : out ? p.ask || 'What does it mean?' : 'Say it in German', dir: ['pron', 'x14'].includes(p.id) ? '' : out ? 'de-en' : hear ? '' : 'en-de', q: hear ? '' : out ? bare(x.de) : bare(x.en), hear, opts: few(a, no), a, full: `${x.de} = ${x.en}`, ev: `${x.de} = ${x.en}`, say: spoken(x.de), en: '', typed: !out && !p.oneway && !hear });
    }
  }
  c.ev ??= c.full;
  c.say ??= spoken(c.full);
  if (allowType && c.typed && c.kind === 'pick' && !c.hear) { c.kind = 'type'; c.a = [c.a]; }
  if (allowSpeak && (c.kind === 'type' || c.kind === 'pick') && !c.hear && p.world !== 'decode' && c.say && c.say.length <= 48 && !c.say.includes(',') && Math.random() < .15) {
    const ansText = c.say;
    c.kind = 'speak';
    c.ask = 'Read it aloud'; c.dir = '';
    c.q = ansText;
    c.sub = esc(c.en || bare(c.full));
    c.a = [ansText];
  }
  return c;
}

/* ---------- Smart Mistake Diagnostics ---------- */
const GENDER_SUFFIX_RULES = [
  [/ung$/i, 'die', '-ung is always die (feminine).'],
  [/heit$/i, 'die', '-heit is always die (feminine).'],
  [/keit$/i, 'die', '-keit is always die (feminine).'],
  [/schaft$/i, 'die', '-schaft is always die (feminine).'],
  [/ion$/i, 'die', '-ion is always die (feminine).'],
  [/tät$/i, 'die', '-tät is always die (feminine).'],
  [/ik$/i, 'die', '-ik is mostly die (feminine).'],
  [/chen$/i, 'das', '-chen is always das.'],
  [/lein$/i, 'das', '-lein is always das.'],
  [/ment$/i, 'das', '-ment is mostly das (neuter).'],
  [/um$/i, 'das', '-um is almost always das (neuter).'],
  [/ling$/i, 'der', '-ling is always der (masculine).'],
  [/ismus$/i, 'der', '-ismus is always der (masculine).'],
  [/(?<!e)ist$/i, 'der', '-ist (people) is der (masculine).'],
  [/ent$/i, 'der', '-ent (people) is der (masculine).'],
  [/ant$/i, 'der', '-ant (people) is der (masculine).'],
  [/or$/i, 'der', '-or is mostly der (masculine).'],
  [/(?<!e)ig$/i, 'der', '-ig is mostly der (masculine).'],
  [/in$/i, 'die', 'Female -in nouns are always die (feminine).'],
];
/* Say why for this card. Never the pattern's hook: it is often about a different word. */
function explainMiss(card, chosen, pattern) {
  if (card.why) return card.why;
  if (card.ask === 'der, die or das?' && card.q) {
    const w = card.q.replace(/\*|·/g, '').trim();
    for (const [re, g, msg] of GENDER_SUFFIX_RULES) {
      if (re.test(w) && g === card.a) return chosen ? `You picked ${chosen}, but ${msg}` : msg;
    }
    if (/^Ge/.test(w) && card.a === 'das') return 'Words starting with Ge- are mostly das.';
    if (/e$/.test(w) && card.a === 'die') return 'About 90% of nouns ending in -e are die.';
  }
  return pattern?.rule || '';
}

/* ---------- Progressive Hints (non-spoiler clue + decoy elimination) ---------- */
function getHint(card, pattern) {
  const elim = [];
  if (card.src?.t === 's' && card.kind !== 'pick') {
    const n = card.a[0].split(' ').length, first = card.a[0].split(' ')[0].replace(/[.,!?]/g, '');
    return { text: `${card.why ? card.why + ' ' : ''}Starts with “${first}”, ${n} words.`, elim };
  }
  if (card.src?.t === 's' && card.line) return { text: `They said: “${card.line.de}”`, elim };
  if ((card.kind === 'pick') && Array.isArray(card.opts) && card.opts.length >= 4) {
    const wrongs = card.opts.map((o, i) => o === card.a ? -1 : i).filter(i => i >= 0);
    elim.push(...shuffle(wrongs).slice(0, card.opts.length >= 4 ? 1 : 0));
  }
  const gPrefix = card.genderHint && !card.sub
    ? `${bare(card.genderHint.replace(/<[^>]+>/g, '')).trim()} · `
    : '';
  if (card.kind === 'type') {
    const ans = bare(String(card.a[0] || ''));
    const clue = ans.length > 2 ? `Starts with "${ans.slice(0, 2)}…" (${ans.length} letters).` : `Starts with "${ans[0]}…".`;
    return { text: `${gPrefix}${pattern?.formula ? pattern.formula + ' · ' : ''}${clue}`, elim };
  }
  if (card.kind === 'speak') {
    const ans = bare(String(card.a[0] || ''));
    const clue = ans.length > 2 ? `Starts with "${ans.slice(0, 2)}…".` : `Say "${ans}".`;
    return { text: `Tap the mic and speak clearly. ${clue}`, elim };
  }
  if (card.kind === 'build') {
    const first = card.a[0].split(' ')[0];
    return { text: `Start with "${first}" · ${pattern?.formula || 'Check where the verb sits.'}`, elim };
  }
  if (card.ask === 'der, die or das?') {
    const w = card.q.replace(/\*|·/g, '').trim();
    for (const [re, , msg] of GENDER_SUFFIX_RULES) {
      if (re.test(w)) return { text: `Look at the ending: ${msg.split(' ')[0]}`, elim };
    }
    return { text: pattern?.formula || 'Watch the ending or the category of the noun.', elim };
  }
  if (card.kind === 'fix') {
    return { text: pattern?.formula || 'Read both aloud. One copies English word for word.', elim };
  }
  return { text: gPrefix + (pattern?.formula || pattern?.hook || 'Look closely at what all examples in this pattern share.'), elim };
}

/* ---------- Confusion Pair Detector (passive weakness tracking) ---------- */
const CONF_TOKENS = new Set([
  'der', 'die', 'das', 'den', 'dem', 'des',
  'ein', 'eine', 'einen', 'einem', 'einer', 'eines',
  'kein', 'keine', 'keinen', 'keinem', 'keiner', 'keines',
  'als', 'wenn', 'weil', 'denn', 'ob', 'dass', 'obwohl', 'damit', 'bevor', 'nachdem', 'während',
  'hat', 'ist', 'bin', 'habe', 'war', 'wurde', 'worden', 'geworden', 'sind', 'haben', 'sein',
  'auf', 'an', 'in', 'für', 'mit', 'zu', 'von', 'bei', 'aus', 'nach', 'seit', 'über', 'unter', 'vor', 'hinter', 'neben', 'zwischen', 'wegen', 'trotz',
  'mich', 'mir', 'dich', 'dir', 'ihn', 'ihm', 'sie', 'ihr', 'ihnen', 'uns', 'euch',
  'wo', 'wohin', 'woher', 'wer', 'wen', 'wem', 'was',
]);
function detectConfusion(card, chosen) {
  if (!card || !chosen) return '';
  const exp = cleanText(Array.isArray(card.a) ? card.a[0] : card.a || '');
  const got = cleanText(chosen);
  if (!exp || !got || exp === got) return '';
  if (CONF_TOKENS.has(exp) && CONF_TOKENS.has(got)) {
    return [exp, got].sort().join(' ↔ ');
  }
  if (!exp.includes(' ') && !got.includes(' ') && exp.length >= 4 && got.length >= 4) {
    let k = 0;
    while (k < exp.length && k < got.length && exp[k] === got[k]) k++;
    const endA = exp.slice(k), endB = got.slice(k);
    if (k >= 3 && endA.length <= 3 && endB.length <= 3 && (endA || endB)) {
      const a = endA ? '-' + endA : 'Ø', b = endB ? '-' + endB : 'Ø';
      return [a, b].sort().join(' ↔ ');
    }
  }
  return '';
}

/* ---------- Interactive Grammar Labs (Tables) ---------- */
const CASE_LABELS = { n: 'Nominative (subject)', a: 'Accusative (direct object)', d: 'Dative (indirect / static)', g: 'Genitive (possession)' };
const DET_FORMS = {
  def: { r: { n: 'der', a: 'den', d: 'dem', g: 'des' }, e: { n: 'die', a: 'die', d: 'der', g: 'der' }, s: { n: 'das', a: 'das', d: 'dem', g: 'des' }, p: { n: 'die', a: 'die', d: 'den', g: 'der' } },
  indef: { r: { n: 'ein', a: 'einen', d: 'einem', g: 'eines' }, e: { n: 'eine', a: 'eine', d: 'einer', g: 'einer' }, s: { n: 'ein', a: 'ein', d: 'einem', g: 'eines' }, p: { n: 'keine', a: 'keine', d: 'keinen', g: 'keiner' } },
  poss: { r: { n: 'mein', a: 'meinen', d: 'meinem', g: 'meines' }, e: { n: 'meine', a: 'meine', d: 'meiner', g: 'meiner' }, s: { n: 'mein', a: 'mein', d: 'meinem', g: 'meines' }, p: { n: 'meine', a: 'meine', d: 'meinen', g: 'meiner' } },
  none: { r: { n: '', a: '', d: '', g: '' }, e: { n: '', a: '', d: '', g: '' }, s: { n: '', a: '', d: '', g: '' }, p: { n: '', a: '', d: '', g: '' } },
};
function declinePhrase(detKind, cas, g, adj, nounIdx) {
  const x = NOUNS[nounIdx % NOUNS.length] || NOUNS[0];
  const det = DET_FORMS[detKind]?.[g]?.[cas] ?? '';
  const adjEnd = detKind === 'def' ? WEAK(g, cas) : detKind === 'none' ? BARE[g][cas] : MIXED(g, cas);
  const noun = nounForm(x, g, cas);
  const adjForm = adj + adjEnd;
  const full = [det, adjForm, noun].filter(Boolean).join(' ');
  const rule = detKind === 'def'
    ? `Weak declension (after der/die/das): article carries the case, so adjective takes -${adjEnd}.`
    : detKind === 'none'
      ? `Strong declension (no article): adjective borrows the -${adjEnd} ending from ${DEF[g][cas]}.`
      : `Mixed declension (after ein/mein/kein): ${['er', 'es'].includes(adjEnd) ? 'article hides gender, so adjective shows -' + adjEnd : 'adjective relaxes to -' + adjEnd}.`;
  const sentence = cas === 'n'
    ? `${g === 'p' ? 'Das sind' : 'Das ist'} ${full}.`
    : cas === 'a'
      ? `Ich sehe ${full}.`
      : cas === 'd'
        ? `Er spricht mit ${full}.`
        : `Wegen ${full} bleiben wir hier.`;
  const patternId = detKind === 'def' ? 'a1' : detKind === 'none' ? 'a3' : 'a2';
  return { det, adjBase: adj, adjEnd, adjForm, noun, full, g, cas, caseLabel: CASE_LABELS[cas], nounEn: g === 'p' ? x.ens : x.en, why: rule, sentence, patternId };
}

const KONJ2 = {
  kommen: 'käme', gehen: 'ginge', geben: 'gäbe', finden: 'fände', sehen: 'sähe',
  nehmen: 'nähme', lassen: 'ließe', bleiben: 'bliebe', stehen: 'stände', verstehen: 'verstände',
  bringen: 'brächte', denken: 'dächte', kennen: 'kennte', liegen: 'läge', sitzen: 'säße',
  sprechen: 'spräche', fahren: 'führe', schlafen: 'schliefe', tragen: 'trüge', halten: 'hielte',
  helfen: 'hülfe', trinken: 'tränke', ziehen: 'zöge', fliegen: 'flöge', heißen: 'hieße',
  bitten: 'bäte', laufen: 'liefe', essen: 'äße', lesen: 'läse', treffen: 'träfe', schreiben: 'schriebe',
};
const SPECIAL_VERBS = {
  sein: { inf: 'sein', en: 'to be', family: 'Helper (irregular)', aux: 'ist', present: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], past: ['war', 'warst', 'war', 'waren', 'wart', 'waren'], perfect: 'ist gewesen', konj2: 'wäre', imperative: 'Sei! / Seid! / Seien Sie!', v2: ['Heute', 'bin', 'ich müde.'], bracket: ['Er', 'ist', 'gestern spät', 'gekommen.'], sub: ['…, weil', 'ich müde', 'bin.'] },
  haben: { inf: 'haben', en: 'to have', family: 'Helper (irregular)', aux: 'hat', present: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], past: ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'], perfect: 'hat gehabt', konj2: 'hätte', imperative: 'Hab! / Habt! / Haben Sie!', v2: ['Heute', 'habe', 'ich Zeit.'], bracket: ['Wir', 'haben', 'einen Film', 'gesehen.'], sub: ['…, dass', 'er keine Zeit', 'hat.'] },
  werden: { inf: 'werden', en: 'to become / will', family: 'Helper (irregular)', aux: 'ist', present: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'], past: ['wurde', 'wurdest', 'wurde', 'wurden', 'wurdet', 'wurden'], perfect: 'ist geworden', konj2: 'würde', imperative: 'Werde! / Werdet! / Werden Sie!', v2: ['Es', 'wird', 'jetzt dunkel.'], bracket: ['Das Haus', 'wird', 'gerade', 'gebaut.'], sub: ['…, weil', 'es kalt', 'wird.'] },
  können: { inf: 'können', en: 'can / to be able to', family: 'Modal verb', aux: 'hat', present: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'], past: ['konnte', 'konntest', 'konnte', 'konnten', 'konntet', 'konnten'], perfect: 'hat gekonnt (double inf: können)', konj2: 'könnte', imperative: '—', v2: ['Ich', 'kann', 'schwimmen.'], bracket: ['Du', 'kannst', 'heute mit uns', 'kommen.'], sub: ['…, weil', 'ich helfen', 'kann.'] },
  müssen: { inf: 'müssen', en: 'must / to have to', family: 'Modal verb', aux: 'hat', present: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'], past: ['musste', 'musstest', 'musste', 'mussten', 'musstet', 'mussten'], perfect: 'hat gemusst (double inf: müssen)', konj2: 'müsste', imperative: '—', v2: ['Ich', 'muss', 'jetzt gehen.'], bracket: ['Er', 'muss', 'lange', 'arbeiten.'], sub: ['…, dass', 'wir warten', 'müssen.'] },
  dürfen: { inf: 'dürfen', en: 'may / to be allowed to', family: 'Modal verb', aux: 'hat', present: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'], past: ['durfte', 'durftest', 'durfte', 'durften', 'durftet', 'durften'], perfect: 'hat gedurft (double inf: dürfen)', konj2: 'dürfte', imperative: '—', v2: ['Hier', 'darf', 'man parken.'], bracket: ['Ihr', 'dürft', 'heute länger', 'bleiben.'], sub: ['…, weil', 'ich hier sitzen', 'darf.'] },
  wollen: { inf: 'wollen', en: 'to want', family: 'Modal verb', aux: 'hat', present: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'], past: ['wollte', 'wolltest', 'wollte', 'wollten', 'wolltet', 'wollten'], perfect: 'hat gewollt (double inf: wollen)', konj2: 'wollte', imperative: '—', v2: ['Ich', 'will', 'Deutsch lernen.'], bracket: ['Wir', 'wollen', 'bald nach Berlin', 'fahren.'], sub: ['…, dass', 'er mitkommen', 'will.'] },
  sollen: { inf: 'sollen', en: 'should / to be supposed to', family: 'Modal verb', aux: 'hat', present: ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'], past: ['sollte', 'solltest', 'sollte', 'sollten', 'solltet', 'sollten'], perfect: 'hat gesollt (double inf: sollen)', konj2: 'sollte', imperative: '—', v2: ['Ich', 'soll', 'dich fragen.'], bracket: ['Du', 'sollst', 'mehr Wasser', 'trinken.'], sub: ['…, weil', 'ich früh aufstehen', 'soll.'] },
  mögen: { inf: 'mögen', en: 'to like', family: 'Modal verb', aux: 'hat', present: ['mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen'], past: ['mochte', 'mochtest', 'mochte', 'mochten', 'mochtet', 'mochten'], perfect: 'hat gemocht', konj2: 'möchte', imperative: '—', v2: ['Ich', 'mag', 'dieses Buch.'], bracket: ['Sie', 'möchte', 'einen Kaffee', 'trinken.'], sub: ['…, weil', 'sie Musik', 'mag.'] },
  wissen: { inf: 'wissen', en: 'to know (a fact)', family: 'Irregular verb', aux: 'hat', present: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'], past: ['wusste', 'wusstest', 'wusste', 'wussten', 'wusstet', 'wussten'], perfect: 'hat gewusst', konj2: 'wüsste', imperative: 'Wisse! / Wisst! / Wissen Sie!', v2: ['Das', 'weiß', 'ich nicht.'], bracket: ['Er', 'hat', 'die Antwort', 'gewusst.'], sub: ['…, weil', 'ich es nicht', 'weiß.'] },
  tun: { inf: 'tun', en: 'to do', family: 'Irregular verb', aux: 'hat', present: ['tue', 'tust', 'tut', 'tun', 'tut', 'tun'], past: ['tat', 'tatst', 'tat', 'taten', 'tatet', 'taten'], perfect: 'hat getan', konj2: 'täte', imperative: 'Tu! / Tut! / Tun Sie!', v2: ['Heute', 'tue', 'ich wenig.'], bracket: ['Was', 'hat', 'er gestern', 'getan?'], sub: ['…, was', 'sie jeden Tag', 'tut.'] },
};
function conjugateFull(inf) {
  if (SPECIAL_VERBS[inf]) return SPECIAL_VERBS[inf];
  const reg = REG.find(v => v[0] === inf);
  const st = STEM.find(v => v[0] === inf);
  const sg = STRONG.find(v => v.inf === inf);
  const baseInf = sg ? sg.inf : st ? st[0] : reg ? reg[0] : inf;
  const en = sg ? sg.en : st ? st[3] : reg ? reg[1] : '';
  const hasSep = sg && sg.er.includes(' ');
  const [erForm, sep = ''] = hasSep ? sg.er.split(' ') : [sg ? sg.er : '', ''];
  const coreInf = sep && baseInf.startsWith(sep) ? baseInf.slice(sep.length) : baseInf;
  const corePres = conjugate(coreInf);
  const regEr = corePres[2];
  if (st) { corePres[1] = st[1]; corePres[2] = st[2]; }
  else if (sg && erForm) {
    corePres[2] = erForm;
    if (erForm !== regEr) {
      if (/(ss|ß|s|z)t$/.test(erForm)) corePres[1] = erForm;
      else if (/ten$/.test(coreInf)) corePres[1] = erForm + 'st';
      else corePres[1] = erForm.replace(/t$/, 'st');
    }
  }
  const pres = sep ? corePres.map(f => `${f} ${sep}`) : corePres;
  const coreStem = coreInf.slice(0, -2), e = needsE(coreStem) ? 'e' : '';
  const pretBase = sg ? sg.pret.split(' ')[0] : coreStem + e + 'te';
  const corePast = pretBase.endsWith('e')
    ? [pretBase, pretBase + 'st', pretBase, pretBase + 'n', pretBase + 't', pretBase + 'n']
    : [pretBase, pretBase + (/[sßztd]$/.test(pretBase) ? 'est' : 'st'), pretBase, pretBase + 'en', pretBase + (/[td]$/.test(pretBase) ? 'et' : 't'), pretBase + 'en'];
  const past = sep ? corePast.map(f => `${f} ${sep}`) : corePast;
  const aux = sg ? sg.aux : 'hat';
  const part = sg ? sg.part : `${/^(be|ge|er|ver|ent|zer|emp)/.test(baseInf) || /ieren$/.test(baseInf) ? '' : 'ge'}${coreStem}${e}t`;
  const famLabel = sg ? (VOWELS[sg.cls] ? `Strong family ${VOWELS[sg.cls].join(' → ')}` : 'Strong (irregular)') : st ? 'Stem-changing verb' : 'Regular (weak) verb';
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  const isUmlautShift = /[äöü]/.test(corePres[2]) && !/[äöü]/.test(coreInf);
  const isEiShift = corePres[2] !== regEr && !isUmlautShift;
  const impDu = cap(isEiShift ? (/ten$/.test(coreInf) ? corePres[2] : corePres[2].replace(/t$/, '')) : coreStem);
  const imperative = sep
    ? `${impDu} ${sep}! / ${corePres[4]} ${sep}! / ${cap(coreInf)} Sie ${sep}!`
    : `${impDu}! / ${corePres[4]}! / ${cap(coreInf)} Sie!`;
  const k2Base = KONJ2[coreInf];
  const konj2 = k2Base ? (sep ? `${k2Base} ${sep}` : k2Base) : `würde ${baseInf}`;
  return {
    inf: baseInf, en, family: famLabel, aux,
    present: pres,
    past,
    perfect: `${aux} ${part}`,
    konj2,
    imperative,
    v2: ['Heute', corePres[0], sep ? `ich … ${sep}.` : 'ich …'],
    bracket: ['Er', aux, 'gestern …', part + '.'],
    sub: ['…, weil', 'er …', (sep ? sep + corePres[2] : corePres[2]) + '.'],
  };
}

/* ---------- Quick Placement Quiz (10 cards, A1 → C1) ---------- */
const PLACEMENT = [
  { level: 'A1', q: '___ Zeitung liegt auf dem Tisch.', en: 'the newspaper (ending in -ung)', opts: ['Der', 'Die', 'Das', 'Den'], a: 'Die' },
  { level: 'A1', q: 'Ich sehe ___ Hund.', en: 'I see the dog. (der Hund)', opts: ['der', 'den', 'dem', 'des'], a: 'den' },
  { level: 'A2', q: 'Ich fahre mit ___ Bus.', en: 'I go by bus. (der Bus)', opts: ['dem', 'den', 'der', 'das'], a: 'dem' },
  { level: 'A2', q: 'Wir bleiben hier, ___ es regnet.', en: 'We stay here because it is raining.', opts: ['weil', 'denn', 'deshalb', 'trotzdem'], a: 'weil' },
  { level: 'B1', q: 'Der Mann, ___ ich helfe, ist nett.', en: 'The man whom I help is nice.', opts: ['der', 'den', 'dem', 'dessen'], a: 'dem' },
  { level: 'B1', q: 'Das Haus ist 1990 gebaut ___.', en: 'The house was built in 1990.', opts: ['worden', 'geworden', 'wurde', 'werden'], a: 'worden' },
  { level: 'B2', q: 'Er tut so, als ob er alles ___.', en: 'He acts as if he knew everything.', opts: ['weiß', 'wusste', 'wüsste', 'wissen'], a: 'wüsste' },
  { level: 'B2', q: 'Die Frau, ___ Hund bellt, wohnt oben.', en: 'The woman whose dog barks lives upstairs.', opts: ['deren', 'dessen', 'die', 'der'], a: 'deren' },
  { level: 'C1', q: '___ des starken Regens fällt das Fest aus.', en: 'Due to the heavy rain the festival is cancelled.', opts: ['Aufgrund', 'Trotzdem', 'Indem', 'Obwohl'], a: 'Aufgrund' },
  { level: 'C1', q: 'Man lernt schnell, ___ man täglich spricht.', en: 'One learns quickly by speaking every day.', opts: ['indem', 'dennoch', 'hingegen', 'infolgedessen'], a: 'indem' },
];
const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1'];
const LEVEL_IDX = { A1: 0, A2: 1, B1: 2, B2: 3, C1: 4 };
const WORD_GATE_RATIO = 0.4;
// Words a level needs before the next level's grammar opens, at most. 40% of A1 alone was 327 words, which kept learners on A1 grammar for months.
const WORD_GATE_CAP = 120;
// The Decoder (English th = German d, and so on) is one idea. After this many sound shifts are cracked, the rest are skipped on the route.
// They stay open under Patterns. Spelling rules and false friends are not sound shifts, so they stay.
const DECODE_ENOUGH = 3, DECODE_KEEP = new Set(['pron', 'false']);
const isShift = p => p?.world === 'decode' && !DECODE_KEEP.has(p.id);
const decoderDone = state => PATTERNS.filter(p => isShift(p) && state.p?.[p.id]?.c).length >= DECODE_ENOUGH;

function scorePlacement(hitsByLevel) {
  const order = LEVEL_ORDER;
  const hits = order.map(lv => hitsByLevel[lv] || 0);
  // A level is cleared with 2/2, or with 1/2 when a higher level was aced (2/2), so one slip doesn't reset a B2/C1 learner to A1.
  let startIdx = 0;
  for (let i = 0; i < order.length - 1; i++) {
    const higherAced = hits.slice(i + 1).some(h => h >= 2);
    if (hits[i] >= 2 || (hits[i] >= 1 && higherAced)) startIdx = i + 1;
    else break;
  }
  const best = order[startIdx];
  const preCrackIds = PATTERNS.filter(p => LEVEL_IDX[p.level] < startIdx).map(p => p.id);
  const preWordIds = WORDS.filter(w => LEVEL_IDX[w.level] < startIdx).map(w => w.id);
  const firstOpen = ROUTE.findIndex(id => !preCrackIds.includes(id));
  return {
    level: best,
    levelIdx: startIdx,
    routeIndex: firstOpen < 0 ? 0 : firstOpen,
    preCrackIds,
    preWordIds,
    summary: best === 'A1'
      ? 'Start right at the beginning — decoder sound shifts & core A1 wins!'
      : `Solid foundations! We fast-forwarded earlier patterns and words so you jump straight into ${best}.`,
  };
}

function applyPlacement(state, res, now = Date.now()) {
  const DAY = 24 * 36e5;
  const targetIdx = LEVEL_IDX[res.level] ?? 0;
  // Spread pre-cracked patterns cleanly across days 5..45 (~2-3/day), closer levels sooner.
  const patsSorted = [...(res.preCrackIds || [])].sort((a, b) => LEVEL_IDX[PAT[b].level] - LEVEL_IDX[PAT[a].level]);
  patsSorted.forEach((id, idx) => {
    const s = state.p[id] ||= { n: 0, ok: 0, h: '', c: 0, t: 0, box: 0, due: 0 };
    if (!s.c) {
      const dist = Math.max(1, targetIdx - LEVEL_IDX[PAT[id].level]);
      const dayOffset = 5 + Math.floor(idx / 2.5) + (dist - 1) * 7;
      const jitter = ((idx * 7) % 18) * 36e5;
      s.c = now;
      s.box = Math.min(5, 1 + dist);
      s.due = now + dayOffset * DAY + jitter;
    }
  });
  // Mark earlier-level words as known and spread check-in reviews thinly (~6/day across weeks 2..26).
  const wordsSorted = [...(res.preWordIds || [])].sort((a, b) => LEVEL_IDX[WORD[b].level] - LEVEL_IDX[WORD[a].level]);
  wordsSorted.forEach((id, idx) => {
    const curW = state.w[id];
    const dist = Math.max(1, targetIdx - LEVEL_IDX[WORD[id].level]);
    const box = Math.min(6, 3 + dist);
    if (!curW || curW[0] < 3) {
      const dayOffset = 10 + Math.floor(idx / 6) + (dist - 1) * 14;
      const jitter = ((idx * 5) % 20) * 36e5;
      state.w[id] = [box, now + dayOffset * DAY + jitter, now];
    }
  });
  state.from = res.routeIndex || 0;
  state.focus = '';
  if (state.set) state.set.onboarded = true;
  return state;
}

/* ---------- Words ---------- */
const THEMES = [], WORDS = [], WORD = {};
for (const block of WORDLIST.trim().split(/\n(?=# )/)) {
  const [head, ...rest] = block.split('\n'), [name, level, flag] = head.slice(2).split('|').map(s => s.trim()), theme = { name, level, casual: flag === 'casual', words: [] };
  for (const raw of rest.join(';').split(';').map(s => s.trim()).filter(Boolean)) {
    const [left, right] = raw.split('=').map(s => s.trim()), [en, note = ''] = right.split(' ~ ').map(s => s.trim()), m = left.match(/^([resp]) (.+)$/), w = { theme: name, level, en, g: m ? m[1] : '', note, casual: theme.casual, framed: THEMES.length < 33 }; // framed: the sentence templates below were written for the first 33 themes
    [w.de, w.pl] = m ? m[2].split(',').map(s => s.trim()) : [left];
    w.id = (w.g ? w.g + ' ' : '') + w.de;
    w.pos = w.g ? 'n' : theme.casual && /[ ?!]/.test(w.de.replace(/^sich /, '')) ? 'p' : /^(to |can,|must,|should$|may,)/.test(en) ? 'v' : name.startsWith('Phrases') ? 'p' : 'o';
    if (WORD[w.id]) continue;
    WORD[w.id] = w; WORDS.push(w); theme.words.push(w);
  }
  THEMES.push(theme);
}
/* Introduce words by level, with the casual ones spread evenly through each level. */
{
  const spot = new Map();
  for (const l of ['A1', 'A2', 'B1', 'B2', 'C1']) for (const casual of [false, true]) {
    const set = WORDS.filter(w => w.level === l && w.casual === casual);
    set.forEach((w, i) => spot.set(w, 'A1A2B1B2C1'.indexOf(l) + (i + .5) / set.length));
  }
  WORDS.sort((a, b) => spot.get(a) - spot.get(b));
}
const CASUAL = WORDS.filter(w => w.casual);
const glosses = w => w.gl ??= w.en.toLowerCase().replace(/\(.*?\)/g, '').split(',').map(s => s.trim());
const clash = (a, b) => a.de === b.de || glosses(a).some(g => glosses(b).includes(g));
/* Text abbreviations (hdl, vllt) are read aloud in full: the long form comes from a note that starts "Short for". */
for (const w of WORDS) w.long = (['Texting', 'Text abbreviations'].includes(w.theme) && w.note.match(/^Short for (.+?)(?:\. |\.?$)/)?.[1]) || '';
const sayOf = w => w.long || withArt(w);
const withArt = w => (ART[w.g] ? ART[w.g] + ' ' : w.g === 'p' ? 'die ' : '') + w.de;

/* ---------- Words in context: written for the word (js/meet.js), then stories, patterns and curated sentences. No sentence beats a stiff one, so a word may have none. ---------- */
const ESC_RE = s => s.replace(/[.*+?^$|()[\]\\{}]/g, '\\$&');
function blankMatch(sentence, match) {
  if (!sentence || !match) return null;
  const re = new RegExp(`(^|[^A-Za-zÄÖÜäöüß])(${ESC_RE(match)})(?=[^A-Za-zÄÖÜäöüß]|$)`, 'i');
  const m = re.exec(sentence);
  if (!m) return null;
  const start = m.index + m[1].length, end = start + m[2].length;
  return {
    q: sentence.slice(0, start) + '___' + sentence.slice(end),
    marked: sentence.slice(0, start) + '*' + m[2] + '*' + sentence.slice(end),
    exact: m[2],
  };
}
/* ---------- Look-alike wrong answers ----------
   Four options used to give the answer away: the right one was often the only one that looked like the question.
   Now the wrong ones look like it too, and have the same shape, so you have to know the word. */
const BY_POS = {}; for (const w of WORDS) (BY_POS[w.pos] ??= []).push(w);
const plainOf = s => s.toLowerCase().replace(/\(.*?\)/g, '').replace(/^\s*(to|sich|the|a|der|die|das) /, '').replace(/[^a-zäöüß ]/g, '').trim();
const alike = (a, b) => { const x = plainOf(a), y = plainOf(b); return x && y ? 1 - levenshtein(x, y) / Math.max(x.length, y.length) : 0; };
const senses = w => w.sn ??= w.en.split(',').map(plainOf).filter(Boolean);
const alikeEn = (de, w) => Math.max(0, ...senses(w).map(x => alike(de, x)));
const looksEnglish = w => w.le ??= alikeEn(w.de, w) >= .7; // Hand, Wasser: the meaning is on the page, so ask for the German instead
const shapeGap = (a, b) => Math.min(2, Math.abs(a.split(',').length - b.split(',').length)) + Math.min(3, Math.abs(a.split(' ').length - b.split(' ').length)) / 2 + (/[?!]/.test(a) !== /[?!]/.test(b) ? 2 : 0) + (/\(/.test(a) !== /\(/.test(b) ? .5 : 0);
function lookalikes(w, side, n = 3) {
  const de = side === 'de', list = BY_POS[w.pos], ans = x => de ? x.de : x.en, right = ans(w), pool = new Set(THEMES.find(t => t.name === w.theme)?.words.filter(x => x.pos === w.pos).slice(0, 60));
  for (let i = 0; i < 170; i++) pool.add(list[rnd(list.length)]);
  const real = de ? senses(w).reduce((m, x) => Math.max(m, alike(x, w.de)), 0) : alikeEn(w.de, w);
  const scored = [...pool].filter(x => x !== w && ans(x) !== right && !clash(x, w)).map(x => {
    const cue = de ? Math.max(0, ...senses(w).map(y => alike(y, x.de))) : alikeEn(w.de, x), twin = alike(right, ans(x));
    return { t: ans(x), cue, s: Math.max(cue, twin * .9) + (x.theme === w.theme ? .14 : 0) - shapeGap(right, ans(x)) * .3 + Math.random() * .1 };
  }).sort((a, b) => b.s - a.s);
  const out = [], add = x => { if (x && !out.includes(x.t)) out.push(x.t); };
  add(scored.slice(0, 40).filter(x => x.cue >= real - .05).sort(() => Math.random() - .5)[0]); // one that looks at least as much like the question as the answer does
  for (const x of scored) { if (out.length >= n) break; add(x); }
  return out;
}

/* ---------- A spare tile: one that nearly fits, so a sentence cannot be built by using up what is left ---------- */
const SPARE = { der: 'den', den: 'dem', dem: 'den', die: 'der', das: 'dem', ein: 'einen', eine: 'einer', einen: 'einem', einem: 'einen', ist: 'sind', sind: 'ist', bin: 'ist', bist: 'ist', hat: 'habe', habe: 'hat', haben: 'hat', nicht: 'kein', kein: 'nicht', keine: 'nicht', keinen: 'nicht', mir: 'mich', mich: 'mir', dir: 'dich', dich: 'dir', ihm: 'ihn', ihn: 'ihm', zum: 'zur', zur: 'zum', im: 'in', in: 'im', am: 'an', mein: 'meine', meine: 'meinen', meinen: 'meinem', dein: 'deine', weil: 'denn', dass: 'das', wenn: 'als', als: 'wenn', kann: 'können', will: 'wollen', muss: 'müssen', ich: 'mich', du: 'dich', wir: 'uns', er: 'ihn', sie: 'ihr' };
function addSpare(c) {
  const have = c.toks.map(t => t.toLowerCase()), opts = uniq(have.filter(t => SPARE[t] && !have.includes(SPARE[t])));
  if (!opts.length) return c;
  const t = any(opts), big = c.toks.some(x => x !== t && x.toLowerCase() === t), extra = big ? SPARE[t][0].toUpperCase() + SPARE[t].slice(1) : SPARE[t];
  c.need = c.toks.length; c.spare = extra; c.toks = shuffle([...c.toks, extra]);
  return c;
}

let _WORD_EXS = null;
function buildWordExamples() {
  const best = Object.create(null);
  const extra = Object.create(null);
  const addExtra = (id, ex) => {
    if (!id || !ex || !ex.de || ex.de.length > 110) return;
    const arr = extra[id] ||= [];
    const k = cleanText(ex.de);
    if (arr.length < 4 && !arr.some(e => cleanText(e.de) === k)) arr.push(ex);
  };
  const put = (id, de, en, match, source = '', fromStory = false) => {
    if (!id || !de || !en || !match) return;
    const bm = blankMatch(de, match);
    if (!bm) return;
    const item = { de, en, match: bm.exact, marked: bm.marked, q: bm.q, source, fromStory };
    addExtra(id, item);
    const prev = best[id];
    if (prev && prev.fromStory && !fromStory) return;
    if (prev && prev.fromStory === fromStory && prev.de.length <= de.length && prev.de.length <= 85) return;
    best[id] = item;
  };

  // 0. Sentences written for exactly this word (js/meet.js) beat everything that turns up by accident
  const mine = typeof MEET !== 'undefined' ? MEET : {};
  // 1. Stories first!
  if (typeof STORIES !== 'undefined') {
    for (const s of STORIES) {
      for (const st of s.sentences) {
        for (const [n, tok] of lineWords(st.de).entries()) {
          const hit = lookupIn(tok, st.de, n, s);
          if (hit?.word && !hit.sep && LEVEL_IDX[s.level] - LEVEL_IDX[hit.word.level] < 2) put(hit.word.id, st.de, st.en, tok, s.title, true);
        }
        for (const w of WORDS) {
          if (w.de.includes(' ') && !w.de.includes('...') && st.de.toLowerCase().includes(w.de.toLowerCase()) && blankMatch(st.de, w.de)) {
            put(w.id, st.de, st.en, w.de, s.title, true);
          }
        }
      }
    }
  }

  // 2. Pattern example sentences
  if (typeof PATTERNS !== 'undefined') {
    for (const p of PATTERNS) {
      for (const x of p.items) {
        let de = '', en = x.en || '';
        if (x.k === 'build') de = x.de.replace(/_/g, ' ');
        else if (x.k === 'gap' && en) {
          const m = x.de.match(/^(.*)\[(.+?)\](.*)$/);
          if (m) de = m[1] + m[2].split('/')[0] + m[3];
        } else if (x.k === 'fix' && en) de = x.right;
        if (!de || !en || de.length < 12) continue;
        for (const [n, tok] of lineWords(de).entries()) {
          const hit = lookupIn(tok, de, n, null);
          if (hit?.word && !hit.sep) {
            if (!best[hit.word.id]) put(hit.word.id, de, en, tok, '', false);
            else {
              const bm = blankMatch(de, tok);
              if (bm) addExtra(hit.word.id, { de, en, match: bm.exact, marked: bm.marked, q: bm.q, source: '', fromStory: false });
            }
          }
        }
      }
    }
  }

  // 3. Sentence practice bank (BENDS, REALS, REPLIES) as extra distinct contexts (never overwrites index 0!)
  const sentLines = [];
  if (typeof BENDS !== 'undefined') for (const b of BENDS) for (const st of b.steps) sentLines.push([st.de, st.en]);
  if (typeof REALS !== 'undefined') for (const r of REALS) sentLines.push([r.real, r.en]);
  if (typeof REPLIES !== 'undefined') for (const r of REPLIES) { sentLines.push([r.hear.de, r.hear.en]); sentLines.push([r.good.de, r.good.en]); }
  for (const [de, en] of sentLines) {
    if (!de || !en || de.length < 10 || de.length > 95) continue;
    for (const [n, tok] of lineWords(de).entries()) {
      const hit = lookupIn(tok, de, n, null);
      if (hit?.word && !hit.sep) {
        const arr = extra[hit.word.id];
        if (!arr || arr.length < 4) {
          const bm = blankMatch(de, tok);
          if (bm) addExtra(hit.word.id, { de, en, match: bm.exact, marked: bm.marked, q: bm.q, source: '', fromStory: false });
        }
      }
    }
  }

  // 4. Curated sentences for phrases, connectors, adverbs, idioms & special words
  const cur = typeof CURATED_EXAMPLES !== 'undefined' ? CURATED_EXAMPLES : {};
  for (const w of WORDS) {
    const hit = cur[w.id] || cur[w.de];
    if (hit) {
      if (!best[w.id]) put(w.id, hit[0], hit[1], hit[2] || w.de, '', false);
      else {
        const bm = blankMatch(hit[0], hit[2] || w.de);
        if (bm) addExtra(w.id, { de: hit[0], en: hit[1], match: bm.exact, marked: bm.marked, q: bm.q, source: '', fromStory: false });
      }
    }
  }

  const map = Object.create(null);
  for (const w of WORDS) {
    const m = mine[w.id];
    const list = [];
    if (m) {
      const [marked, en] = m, at = marked.indexOf('*'), to = marked.indexOf('*', at + 1), de = marked.replace(/\*/g, '');
      if (at >= 0 && to > at) list.push({ de, en, match: marked.slice(at + 1, to), marked, q: marked.slice(0, at) + '___' + marked.slice(to + 1), source: '', fromStory: false, own: true });
    }
    if (best[w.id] && (!list.length || cleanText(best[w.id].de) !== cleanText(list[0].de))) list.push(best[w.id]);
    for (const ex of (extra[w.id] || [])) {
      if (list.length >= 4) break;
      if (!list.some(x => cleanText(x.de) === cleanText(ex.de))) list.push(ex);
    }
    if (list.length) map[w.id] = list;
  }
  return map;
}
function getWordExamples(w) {
  if (!w) return [];
  if (!_WORD_EXS) _WORD_EXS = buildWordExamples();
  return _WORD_EXS[w.id] || [];
}
function getWordExample(w) {
  return getWordExamples(w)[0] || null;
}

/* ---------- Whole-sentence cards, made from each word's example sentence ---------- */
const sentToks = de => de.replace(/[.?!…]+$/, '').trim().split(/\s+/);
const sentEnd = de => (de.match(/[.?!…]+$/) || [''])[0];
let _EX_POOL = null;
const exPool = () => _EX_POOL ??= uniq(WORDS.map(getWordExample).filter(e => e && e.de && e.en)).filter((e, i, a) => a.findIndex(x => x.de === e.de) === i);
// Wrong meanings for a heard sentence: other example sentences that share German words with it, so you have to
// actually hear the difference. Then sentences from the same theme, then any.
const _EX_KEYS = new Map();
const exKeys = e => { let k = _EX_KEYS.get(e); if (!k) _EX_KEYS.set(e, k = new Set(cleanText(e.de).split(' ').filter(t => t.length >= 3))); return k; };
function sentDecoys(w, ex) {
  const ok = e => e && e.de !== ex.de && cleanText(e.en) !== cleanText(ex.en);
  const mine = exKeys(ex), pool = exPool().filter(ok);
  const overlap = shuffle(pool.map(e => [e, [...exKeys(e)].filter(t => mine.has(t)).length]).filter(([, n]) => n > 0)).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([e]) => e);
  const near = shuffle(WORDS.filter(x => x !== w && x.theme === w.theme).map(getWordExample).filter(ok));
  return [...overlap, ...near.slice(0, 2), ...shuffle(pool).slice(0, 3)].map(e => e.en);
}

const chip = s => esc(s).replace(/^(der|die|das)(?= )/, m => `<i class="chip ${{ der: 'r', die: 'e', das: 's' }[m]}">${m}</i>`);
function wordCard(w, box = 0, { type = false, typeMore = false, audio = false, speak = false, tap = false, forceMode = '', exIdx = -1, cold = false } = {}) {
  const exs = getWordExamples(w);
  const ex = !exs.length ? null
    : exIdx >= 0 ? exs[exIdx % exs.length]
    : (cold || box >= 3) && exs.length >= 2 && !forceMode ? exs[1 + rnd(exs.length - 1)]
    : exs[0];
  const phrase = w.pos === 'p';
  const c = { key: 'w:' + w.id, src: { t: 'w', id: w.id }, kind: 'pick', say: sayOf(w), full: withArt(w) + (w.pl && w.pl !== '-' ? `, die ${w.pl}` : ''), en: w.en, g: w.g, sub: '', example: ex };
  c.ev = `${withArt(w)} = ${w.en}`;
  const nWords = w.de.replace(/^sich /, '').split(' ').length, open = w.de.includes('...');
  const canCloze = !!(ex && ex.q && ex.match && ex.match.length >= 2 && !phrase);
  const canTypeWord = type && !open && !w.long && (phrase ? nWords <= 3 && w.de.length <= 24 : nWords < 3);
  const canDictate = audio && canTypeWord;
  const canSpeakWord = speak && !w.long && !open;
  const own = phrase && !open && nWords >= 3 ? { de: w.de, en: w.en, marked: w.de } : null, good = ex && ex.de && ex.en ? ex : null;
  const sent = box <= 1 ? own || good : good || own, nToks = sent ? sentToks(sent.de).length : 0; // a phrase is its own sentence until you know it
  const canBuild = !tap && nToks >= (sent === own ? 3 : 4) && nToks <= 9;
  const canHearSent = audio && !!sent && sent !== own && nToks >= 3;
  const canDictSent = audio && type && nToks >= 3 && nToks <= 8 && sent.de.length <= 60;
  const isNoun = !!ART[w.g], canPl = w.pl && w.pl !== '-';

  let modes;
  if (box <= 0) {
    // First meeting: inside a sentence people say. A word that looks like its English is guessed the other way round, into the gap.
    modes = [canCloze && nToks >= 2 ? looksEnglish(w) ? 'gap' : 'meet' : looksEnglish(w) && !phrase ? 'en' : 'de'];
  } else if (box === 1) {
    // Second meeting, a few cards after the first: pull it out of memory instead of recognising it again.
    modes = [...(canCloze ? ['cloze', 'cloze'] : []), ...(canBuild ? ['sbuild', 'sbuild'] : []), ...(canTypeWord ? ['type', ...(typeMore ? ['type'] : [])] : [])];
    if (!modes.length) modes = ['en', ...(isNoun ? ['art'] : [])];
  } else if (box === 2) {
    modes = [
      ...(canTypeWord ? ['type'] : canBuild ? [] : ['en']),
      ...(canCloze ? ['cloze', 'cloze', 'cloze'] : []),
      ...(canBuild ? ['sbuild', 'sbuild'] : []),
      ...(canHearSent ? ['shear', 'shear'] : canDictate ? ['dictate'] : audio && !canTypeWord ? ['hear'] : []),
      ...(canSpeakWord ? ['speak'] : []),
      ...(isNoun ? ['art'] : []),
      ...(canPl ? ['pl'] : []),
    ];
  } else {
    // Strong words are used in sentences: build, cloze, sentence dictation, speaking and typed plurals
    modes = [
      ...(canCloze ? ['cloze', 'cloze', 'cloze'] : []),
      ...(canBuild ? ['sbuild', 'sbuild', 'sbuild'] : []),
      ...(canDictSent ? ['sdict', 'sdict'] : canHearSent ? ['shear', 'shear'] : canDictate ? ['dictate'] : audio ? ['hear'] : []),
      ...(canTypeWord ? ['type'] : canBuild ? [] : ['en']),
      ...(canSpeakWord ? ['speak'] : []),
      ...(isNoun && !canTypeWord ? ['art'] : []),
      ...(canPl ? ['pl'] : []),
    ];
  }
  if (!modes.length) modes = ['de'];
  const mode = forceMode || any(modes);
  c.mode = mode;
  if (!['art', 'pl'].includes(mode)) {
    c.lit = literalOf(w); // what the parts say, under the answer
    if (w.note && noteBeside(w.note, c.lit)) { c.why = noteBeside(w.note, c.lit); c.note = box < 2; }
    // The first time, the parts come with the question: work the meaning out before you are told it
    if (box <= 0 && c.lit && ['de', 'meet'].includes(mode)) c.guess = true;
  }

  if (mode === 'de') {
    Object.assign(c, { ask: c.guess ? 'Word for word it says this. So what does it mean?' : 'What does it mean?', dir: 'de-en', q: withArt(w), opts: few(w.en, lookalikes(w, 'en')), a: w.en, contextDe: phrase ? '' : ex?.marked || '' });
  }
  if (mode === 'meet') {
    const form = isNoun ? withArt(w) + (canPl ? `, die ${w.pl}` : '') : cleanText(ex.match) !== cleanText(w.de) ? withArt(w) : '';
    Object.assign(c, { ask: 'What does the marked word mean?', dir: 'de-en', q: ex.de, marked: ex.marked, sub: form ? chip(form) : '', opts: few(w.en, lookalikes(w, 'en')), a: w.en, say: ex.de, sent: true });
  }
  if (mode === 'gap') {
    Object.assign(c, { ask: 'Complete the sentence', q: ex.q, sub: esc(ex.en), opts: few(ex.match, lookalikes(w, 'de', 4).filter(d => cleanText(d) !== cleanText(ex.match))), a: ex.match, full: ex.marked, say: ex.de, sent: true });
  }
  if (mode === 'hear') {
    Object.assign(c, { ask: 'Listen. What did you hear?', dir: 'de-en', q: '', hear: true, opts: few(w.en, lookalikes(w, 'en')), a: w.en });
  }
  if (mode === 'en') {
    Object.assign(c, { ask: 'Say it in German', dir: 'en-de', q: w.en, opts: few(w.de, lookalikes(w, 'de')), a: w.de });
  }
  if (mode === 'art') {
    Object.assign(c, { ask: 'der, die or das?', q: w.de, sub: esc(w.en), opts: ['der', 'die', 'das'], a: ART[w.g] });
  }
  if (mode === 'pl') {
    if (type && box >= 4) {
      Object.assign(c, { kind: 'type', ask: 'Type the plural', q: withArt(w), sub: esc(w.en), a: [w.pl] });
    } else {
      Object.assign(c, { ask: 'Make it plural', q: withArt(w), sub: esc(w.en), opts: few(w.pl, pluralDecoys(w.de)), a: w.pl });
    }
  }
  if (mode === 'type') {
    const same = BY_POS[w.pos].filter(x => x !== w && glosses(x).some(g => glosses(w).includes(g)));
    // A noun is typed with its article. A phrase has many translations, so it says how the wanted one starts.
    if (isNoun) Object.assign(c, { kind: 'type', ask: 'Type it in German', dir: 'en-de', q: w.en, needArt: true, sub: 'with der, die or das', a: uniq([withArt(w), ...same.filter(x => ART[x.g]).map(withArt)]) });
    else Object.assign(c, { kind: 'type', ask: 'Type it in German', dir: 'en-de', q: w.en, sub: phrase ? esc(nWords > 1 ? `${nWords} words, starts with “${w.de[0]}”` : `Starts with “${w.de[0]}”`) : '', a: uniq([w.de, ...same.map(x => x.de)]) });
  }
  if (mode === 'dictate') {
    const syms = BY_POS[w.pos].filter(x => x !== w && glosses(x).some(g => glosses(w).includes(g))).map(x => x.de);
    Object.assign(c, { kind: 'type', hear: true, ask: 'Listen and type what you hear', q: '', a: [w.de, ...syms], say: withArt(w) });
  }
  if (mode === 'speak') {
    const recall = box >= 3;
    Object.assign(c, {
      kind: 'speak',
      ask: recall ? 'Say it in German' : 'Read it aloud',
      dir: recall ? 'en-de' : '',
      q: recall ? w.en : withArt(w),
      sub: recall ? (ex ? esc(ex.en) : '') : esc(w.en),
      a: uniq([withArt(w), w.de]),
      say: withArt(w),
    });
  }
  if (mode === 'sbuild') {
    const toks = sentToks(sent.de);
    Object.assign(c, { kind: 'build', ask: 'Build the sentence', dir: 'en-de', q: sent.en, toks: shuffle(toks), end: sentEnd(sent.de), a: [toks.join(' '), ...alsoTurned(sent.de).map(d => { const left = [...toks]; return sentToks(d).map(t => left.splice(left.findIndex(x => cleanText(x) === cleanText(t)), 1)[0]).join(' '); })], full: sent.marked, ev: `${sent.de} = ${sent.en}`, say: sent.de, sub: '', sent: true });
    if (box >= 2) addSpare(c);
  }
  if (mode === 'shear') {
    Object.assign(c, { ask: 'Listen. What does it mean?', dir: 'de-en', q: '', hear: true, opts: few(sent.en, sentDecoys(w, sent)), a: sent.en, full: sent.marked, ev: `${sent.de} = ${sent.en}`, say: sent.de, en: sent.en, sent: true });
  }
  if (mode === 'sdict') {
    Object.assign(c, { kind: 'type', hear: true, ask: 'Listen and type the sentence', q: '', a: [sent.de], full: sent.marked, ev: `${sent.de} = ${sent.en}`, say: sent.de, en: sent.en, sent: true });
  }
  if (mode === 'cloze') {
    if (canCloze) {
      const target = ex.match;
      const inflected = cleanText(target) !== cleanText(w.de);
      const hintParts = [esc(ex.en)];
      if (inflected) hintParts.push(`(${esc(withArt(w))})`);
      const decoys = lookalikes(w, 'de', 4).filter(d => cleanText(d) !== cleanText(target));
      if (type) {
        const syms = BY_POS[w.pos].filter(x => x !== w && glosses(x).some(g => glosses(w).includes(g))).map(x => x.de);
        const accepted = uniq([target, ...(inflected ? [] : [w.de, ...syms])]);
        Object.assign(c, {
          kind: 'type',
          ask: 'Use it in the sentence',
          q: ex.q,
          sub: hintParts.join(' · '),
          a: accepted,
          full: ex.marked,
          say: ex.de,
        });
      } else {
        Object.assign(c, {
          kind: 'pick',
          ask: 'Complete the sentence',
          q: ex.q,
          sub: hintParts.join(' · '),
          opts: few(target, decoys),
          a: target,
          full: ex.marked,
          say: ex.de,
        });
      }
    } else {
      Object.assign(c, { ask: 'Say it in German', dir: 'en-de', q: w.en, opts: few(w.de, lookalikes(w, 'de')), a: w.de });
    }
  }
  return c;
}

/* ---------- Balanced Curriculum: Vocabulary Gating & Multi-Device CRDT Merge ---------- */
function levelWordStats(state, lv) {
  const list = WORDS.filter(w => w.level === lv);
  const knownCount = list.filter(w => (state.w?.[w.id]?.[0] ?? 0) >= 3).length;
  const metCount = list.filter(w => !!state.w?.[w.id]).length;
  const required = Math.max(1, Math.min(WORD_GATE_CAP, Math.ceil(list.length * WORD_GATE_RATIO)));
  return { level: lv, total: list.length, known: knownCount, met: metCount, required, unlocked: knownCount >= required };
}
function maxUnlockedLevelIdx(state) {
  let maxIdx = 0;
  for (let i = 0; i < LEVEL_ORDER.length - 1; i++) {
    if (levelWordStats(state, LEVEL_ORDER[i]).unlocked) maxIdx = i + 1;
    else break;
  }
  return maxIdx;
}
function frontierInfo(state) {
  const maxLvIdx = maxUnlockedLevelIdx(state);
  let blockedCandidate = null;
  const skipShifts = decoderDone(state);
  for (let i = 0; i < ROUTE.length; i++) {
    const id = ROUTE[(state.from + i) % ROUTE.length], s = state.p?.[id];
    if (skipShifts && isShift(PAT[id])) continue;
    if (!s?.c && (s?.n || 0) < 30) {
      const pLvIdx = LEVEL_IDX[PAT[id].level] ?? 0;
      if (pLvIdx <= maxLvIdx) return { id, blockedBy: null };
      if (!blockedCandidate) blockedCandidate = PAT[id];
    }
  }
  if (blockedCandidate) {
    const prevLv = LEVEL_ORDER[Math.max(0, (LEVEL_IDX[blockedCandidate.level] ?? 1) - 1)];
    const st = levelWordStats(state, prevLv);
    return { id: null, blockedBy: { nextLevel: blockedCandidate.level, prevLevel: prevLv, known: st.known, required: st.required, total: st.total } };
  }
  return { id: null, blockedBy: null };
}
function nextUnseenWords(state, limit = 8) {
  const unseen = WORDS.filter(w => !state.w?.[w.id]);
  if (!unseen.length) return [];
  return unseen.slice(0, limit);
}

/* ---------- Per-device G-Counter helpers & Conflict-Free State Merge ---------- */
function ensureDevSlot(state, devId) {
  state.dev ||= {};
  const d = state.dev[devId] ||= { ans: 0, ok: 0, xp: 0, printOk: 0, days: {}, newDays: {}, strands: {}, p: {}, conf: {} };
  d.days ||= {}; d.newDays ||= {}; d.strands ||= {}; d.p ||= {}; d.conf ||= {};
  return d;
}
function hydrateBaseDev(state) {
  state.dev ||= {};
  let sumAns = 0, sumOk = 0, sumXp = 0, sumPrintOk = 0;
  for (const d of Object.values(state.dev)) {
    sumAns += d.ans || 0; sumOk += d.ok || 0; sumXp += d.xp || 0; sumPrintOk += d.printOk || 0;
  }
  const remAns = Math.max(0, (state.ans || 0) - sumAns);
  const remOk = Math.max(0, (state.ok || 0) - sumOk);
  const remXp = Math.max(0, (state.xp || 0) - sumXp);
  const curPrintTotal = (Array.isArray(state.posters) ? state.posters.length : 0) * 20 + (state.fill || 0);
  const remPrint = Math.max(0, curPrintTotal - sumPrintOk);
  if (remAns > 0 || remOk > 0 || remXp > 0 || remPrint > 0) {
    const b = ensureDevSlot(state, '_base');
    b.ans += remAns; b.ok += remOk; b.xp += remXp; b.printOk += remPrint;
  }
  for (const [day, cnt] of Object.entries(state.days || {})) {
    let s = 0; for (const d of Object.values(state.dev)) s += d.days?.[day] || 0;
    if (cnt > s) { const b = ensureDevSlot(state, '_base'); b.days[day] = (b.days[day] || 0) + (cnt - s); }
  }
  for (const [day, cnt] of Object.entries(state.newDays || {})) {
    let s = 0; for (const d of Object.values(state.dev)) s += d.newDays?.[day] || 0;
    if (cnt > s) { const b = ensureDevSlot(state, '_base'); b.newDays[day] = (b.newDays[day] || 0) + (cnt - s); }
  }
  for (const [wk, obj] of Object.entries(state.strands || {})) {
    if (!obj || typeof obj !== 'object') continue;
    for (const ax of ['l', 'i', 'o', 'f']) {
      let s = 0; for (const d of Object.values(state.dev)) s += d.strands?.[wk]?.[ax] || 0;
      const cur = obj[ax] || 0;
      if (cur > s) {
        const b = ensureDevSlot(state, '_base');
        b.strands[wk] ||= { l: 0, i: 0, o: 0, f: 0 };
        b.strands[wk][ax] = Math.round(((b.strands[wk][ax] || 0) + (cur - s)) * 2) / 2;
      }
    }
  }
  for (const [pid, ps] of Object.entries(state.p || {})) {
    let sn = 0, sok = 0;
    for (const d of Object.values(state.dev)) { sn += d.p?.[pid]?.n || 0; sok += d.p?.[pid]?.ok || 0; }
    if ((ps.n || 0) > sn || (ps.ok || 0) > sok) {
      const b = ensureDevSlot(state, '_base');
      b.p[pid] ||= { n: 0, ok: 0 };
      b.p[pid].n += Math.max(0, (ps.n || 0) - sn);
      b.p[pid].ok += Math.max(0, (ps.ok || 0) - sok);
    }
  }
  for (const [tag, cf] of Object.entries(state.conf || {})) {
    let sn = 0, sm = 0;
    for (const d of Object.values(state.dev)) { sn += d.conf?.[tag]?.n || 0; sm += d.conf?.[tag]?.miss || 0; }
    if ((cf.n || 0) > sn || (cf.miss || 0) > sm) {
      const b = ensureDevSlot(state, '_base');
      b.conf[tag] ||= { n: 0, miss: 0 };
      b.conf[tag].n += Math.max(0, (cf.n || 0) - sn);
      b.conf[tag].miss += Math.max(0, (cf.miss || 0) - sm);
    }
  }
  return state;
}
/* Sentences: remembered like words (plus how many steps of a bend you have seen), the ones you wrote yourself, what you have written about,
   and your place in each book as [sentence, when, furthest]. The same function is in api/progress.mjs. */
function mergeSentences(s, a, b) {
  const keys = k => new Set([...Object.keys(a[k] || {}), ...Object.keys(b[k] || {})]);
  s.s = {}; s.own = {}; s.made = {}; s.books = {};
  for (const k of keys('s')) {
    const x = a.s?.[k], y = b.s?.[k], late = !x ? y : !y ? x : (y[2] || 0) > (x[2] || 0) ? y : x, out = [...late];
    if (x && y) { out[3] = Math.max(x[3] || 0, y[3] || 0); const seen = Math.max(x[6] || 0, y[6] || 0); if (seen) out[6] = seen; }
    s.s[k] = out;
  }
  for (const k of keys('own')) { const x = a.own?.[k], y = b.own?.[k]; s.own[k] = { ...(!x ? y : !y ? x : y.gone ? y : x) }; }
  for (const k of keys('made')) s.made[k] = Math.max(a.made?.[k] || 0, b.made?.[k] || 0);
  for (const k of keys('books')) { const x = a.books?.[k] || [0, 0, 0], y = b.books?.[k] || [0, 0, 0], late = (y[1] || 0) > (x[1] || 0) ? y : x; s.books[k] = [late[0] || 0, late[1] || 0, Math.max(x[2] || 0, y[2] || 0)]; }
}
/* State v4 fields: measured Pienemann stage, cold-transfer calibration, checkup history, 4-strand weekly minutes, fluency best.
   Mirrored verbatim in api/progress.mjs. */
function mergeV4(s, a, b, totStrands) {
  const sa = a.stageAt || 0, sb = b.stageAt || 0;
  if (sb > sa) { s.stage = b.stage || 1; s.stageAt = sb; }
  else if (sa > sb) { s.stage = a.stage || 1; s.stageAt = sa; }
  else { s.stage = Math.max(a.stage || 1, b.stage || 1); s.stageAt = sa; }
  const ta = a.transfer || {}, tb = b.transfer || {};
  s.transfer = (tb.at || 0) > (ta.at || 0)
    ? { r: String(tb.r || '').replace(/[^01]/g, '').slice(-36), pred: +tb.pred || 0, gap: +tb.gap || 0, at: tb.at || 0 }
    : { r: String(ta.r || '').replace(/[^01]/g, '').slice(-36), pred: +ta.pred || 0, gap: +ta.gap || 0, at: ta.at || 0 };
  const byAt = new Map();
  for (const c of [...(Array.isArray(a.checkups) ? a.checkups : []), ...(Array.isArray(b.checkups) ? b.checkups : [])]) {
    if (!c || typeof c !== 'object' || !c.at) continue;
    const prev = byAt.get(c.at);
    if (!prev || Object.keys(c).length >= Object.keys(prev).length) byAt.set(c.at, { ...c });
  }
  s.checkups = [...byAt.values()].sort((x, y) => x.at - y.at).slice(-40);
  const wkKeys = Object.keys(totStrands || {}).sort().slice(-16);
  s.strands = {};
  for (const k of wkKeys) s.strands[k] = totStrands[k];
  const fa = a.fluency || {}, fb = b.fluency || {};
  s.fluency = {
    bestWpm: Math.max(fa.bestWpm || 0, fb.bestWpm || 0),
    runs: Math.max(fa.runs || 0, fb.runs || 0),
    lastAt: Math.max(fa.lastAt || 0, fb.lastAt || 0),
  };
}
function mergeStates(aRaw, bRaw) {
  const clone = o => JSON.parse(JSON.stringify(o || {}));
  const a = hydrateBaseDev(clone(aRaw)), b = hydrateBaseDev(clone(bRaw));
  const lead = (a.ans || 0) > (b.ans || 0) || ((a.ans || 0) === (b.ans || 0) && (a.at || 0) >= (b.at || 0)) ? a : b;
  const s = clone(lead);
  s.at = Math.max(a.at || 0, b.at || 0);
  s.best = Math.max(a.best || 0, b.best || 0);
  s.combo = (a.at || 0) >= (b.at || 0) ? (a.combo || 0) : (b.combo || 0);

  s.dev = {};
  const devIds = new Set([...Object.keys(a.dev || {}), ...Object.keys(b.dev || {})]);
  for (const id of devIds) {
    const da = a.dev?.[id] || {}, db = b.dev?.[id] || {};
    const out = {
      ans: Math.max(da.ans || 0, db.ans || 0),
      ok: Math.max(da.ok || 0, db.ok || 0),
      xp: Math.max(da.xp || 0, db.xp || 0),
      printOk: Math.max(da.printOk || 0, db.printOk || 0),
      days: {}, newDays: {}, strands: {}, p: {}, conf: {},
    };
    for (const dk of new Set([...Object.keys(da.days || {}), ...Object.keys(db.days || {})])) {
      out.days[dk] = Math.max(da.days?.[dk] || 0, db.days?.[dk] || 0);
    }
    for (const dk of new Set([...Object.keys(da.newDays || {}), ...Object.keys(db.newDays || {})])) {
      out.newDays[dk] = Math.max(da.newDays?.[dk] || 0, db.newDays?.[dk] || 0);
    }
    for (const wk of new Set([...Object.keys(da.strands || {}), ...Object.keys(db.strands || {})])) {
      const sa = da.strands?.[wk] || {}, sb = db.strands?.[wk] || {};
      out.strands[wk] = { l: Math.max(sa.l || 0, sb.l || 0), i: Math.max(sa.i || 0, sb.i || 0), o: Math.max(sa.o || 0, sb.o || 0), f: Math.max(sa.f || 0, sb.f || 0) };
    }
    for (const pid of new Set([...Object.keys(da.p || {}), ...Object.keys(db.p || {})])) {
      out.p[pid] = { n: Math.max(da.p?.[pid]?.n || 0, db.p?.[pid]?.n || 0), ok: Math.max(da.p?.[pid]?.ok || 0, db.p?.[pid]?.ok || 0) };
    }
    for (const tag of new Set([...Object.keys(da.conf || {}), ...Object.keys(db.conf || {})])) {
      out.conf[tag] = { n: Math.max(da.conf?.[tag]?.n || 0, db.conf?.[tag]?.n || 0), miss: Math.max(da.conf?.[tag]?.miss || 0, db.conf?.[tag]?.miss || 0) };
    }
    s.dev[id] = out;
  }

  let totAns = 0, totOk = 0, totXp = 0, totPrintOk = 0;
  const totDays = {}, totNewDays = {}, totStrands = {}, totP = {}, totConf = {};
  for (const d of Object.values(s.dev)) {
    totAns += d.ans; totOk += d.ok; totXp += d.xp; totPrintOk += d.printOk;
    for (const [k, v] of Object.entries(d.days)) totDays[k] = (totDays[k] || 0) + v;
    for (const [k, v] of Object.entries(d.newDays)) totNewDays[k] = (totNewDays[k] || 0) + v;
    for (const [wk, st] of Object.entries(d.strands || {})) {
      totStrands[wk] ||= { l: 0, i: 0, o: 0, f: 0 };
      for (const ax of ['l', 'i', 'o', 'f']) totStrands[wk][ax] = Math.round((totStrands[wk][ax] + (st?.[ax] || 0)) * 2) / 2;
    }
    for (const [pid, pv] of Object.entries(d.p)) {
      totP[pid] ||= { n: 0, ok: 0 };
      totP[pid].n += pv.n; totP[pid].ok += pv.ok;
    }
    for (const [tag, cv] of Object.entries(d.conf)) {
      totConf[tag] ||= { n: 0, miss: 0 };
      totConf[tag].n += cv.n; totConf[tag].miss += cv.miss;
    }
  }
  s.ans = Math.max(totAns, a.ans || 0, b.ans || 0);
  s.ok = Math.max(totOk, a.ok || 0, b.ok || 0);
  s.xp = Math.max(totXp, a.xp || 0, b.xp || 0);
  s.days = totDays;
  s.newDays = totNewDays;
  s.conf = totConf;

  const finishedPrints = Math.floor(totPrintOk / 20);
  const basePosters = (a.posters?.length || 0) >= (b.posters?.length || 0) ? (a.posters || []) : (b.posters || []);
  const posters = [...basePosters];
  while (posters.length < finishedPrints) posters.push(posters.length % 6 + 1); // one of the six landscapes that are never locked
  s.posters = posters.slice(-400);
  s.seed = Math.max(a.seed || 1, b.seed || 1, posters.length + 1);
  s.fill = totPrintOk % 20;

  s.p = {};
  for (const pid of new Set([...Object.keys(a.p || {}), ...Object.keys(b.p || {})])) {
    const pa = a.p?.[pid], pb = b.p?.[pid];
    const latest = !pa ? pb : !pb ? pa : ((pa.t || 0) >= (pb.t || 0) ? pa : pb);
    const crackedAt = pa?.c && pb?.c ? Math.min(pa.c, pb.c) : (pa?.c || pb?.c || 0);
    s.p[pid] = {
      ...latest,
      n: Math.max(totP[pid]?.n || 0, pa?.n || 0, pb?.n || 0),
      ok: Math.max(totP[pid]?.ok || 0, pa?.ok || 0, pb?.ok || 0),
      c: crackedAt,
    };
  }

  s.w = {};
  for (const wid of new Set([...Object.keys(a.w || {}), ...Object.keys(b.w || {})])) {
    const wa = a.w?.[wid], wb = b.w?.[wid];
    if (!wa) s.w[wid] = [...wb];
    else if (!wb) s.w[wid] = [...wa];
    else {
      const maxMiss = Math.max(wa[3] || 0, wb[3] || 0);
      const base = wb[2] > wa[2] || (wb[2] === wa[2] && wb[0] > wa[0]) ? wb : wa;
      s.w[wid] = [...base]; if (maxMiss > 0) s.w[wid][3] = maxMiss;
    }
  }
  mergeSentences(s, a, b);
  mergeV4(s, a, b, totStrands);

  const late = (a.at || 0) >= (b.at || 0) ? a : b, early = late === a ? b : a;
  for (const k of ['fit', 'rw', 'ink']) if ((late[k] ?? early[k]) !== undefined) s[k] = late[k] ?? early[k];
  for (const k in s.conf) { const r = late.conf?.[k]?.r || early.conf?.[k]?.r; if (r) s.conf[k].r = r; }
  s.v = Math.max(4, a.v || 0, b.v || 0);

  // Merge confusion pairs, bookmarks, personal bests, stories, daily run
  if (a.pairs || b.pairs) {
    s.pairs = {};
    for (const k of new Set([...Object.keys(a.pairs || {}), ...Object.keys(b.pairs || {})])) {
      s.pairs[k] = Math.max(a.pairs?.[k] || 0, b.pairs?.[k] || 0);
    }
  }
  if (a.bm || b.bm) {
    s.bm = { ...(b.bm || {}), ...(a.bm || {}) };
  }
  s.pb = {};
  for (const k of new Set([...Object.keys(a.pb || {}), ...Object.keys(b.pb || {})])) {
    const ba = a.pb?.[k], bb = b.pb?.[k];
    s.pb[k] = !ba ? bb : !bb ? ba : (ba.s >= bb.s ? ba : bb);
  }
  s.stories = {};
  for (const k of new Set([...Object.keys(a.stories || {}), ...Object.keys(b.stories || {})])) {
    const sa = a.stories?.[k], sb = b.stories?.[k];
    if (!sa) s.stories[k] = { ...sb };
    else if (!sb) s.stories[k] = { ...sa };
    else s.stories[k] = { done: !!(sa.done || sb.done), score: Math.max(sa.score || 0, sb.score || 0) };
  }
  if (a.daily || b.daily) {
    const da = a.daily, db = b.daily;
    if (da && db && da.day === db.day) {
      const stageOrder = { review: 0, new: 1, talk: 2, make: 3, story: 4, done: 5 };
      const st = (stageOrder[da.stage] ?? 0) >= (stageOrder[db.stage] ?? 0) ? da.stage : db.stage;
      s.daily = {
        day: da.day,
        stage: st,
        reviewDone: Math.max(da.reviewDone || 0, db.reviewDone || 0),
        reviewTarget: Math.max(da.reviewTarget || 0, db.reviewTarget || 0),
        newDone: Math.max(da.newDone || 0, db.newDone || 0),
        newTarget: Math.max(da.newTarget || 0, db.newTarget || 0),
        ...Object.fromEntries(['talkDone', 'talkTarget', 'makeDone', 'makeTarget', 'coldDone', 'turn'].map(k => [k, Math.max(da[k] || 0, db[k] || 0)])),
        storyId: da.storyId || db.storyId || '',
        storyDone: !!(da.storyDone || db.storyDone),
        storyScore: Math.max(da.storyScore || 0, db.storyScore || 0),
        n: Math.max(da.n || 0, db.n || 0),
        ok: Math.max(da.ok || 0, db.ok || 0),
        xp: Math.max(da.xp || 0, db.xp || 0),
        base: Math.min(da.base ?? db.base ?? 0, db.base ?? da.base ?? 0),
        newWordIds: uniq([...(da.newWordIds || []), ...(db.newWordIds || [])]).slice(0, 60),
        crackedIds: uniq([...(da.crackedIds || []), ...(db.crackedIds || [])]).slice(0, 40),
      };
    } else {
      s.daily = (!da || (db && db.day > da.day)) ? db : da;
    }
  }

  const crackedCount = x => Object.values(x.p || {}).filter(p => p.c).length;
  s.from = crackedCount(a) >= crackedCount(b) ? (a.from || 0) : (b.from || 0);
  s.set = { ...((a.at || 0) >= (b.at || 0) ? a.set : b.set) };
  s.focus = a.focus || '';
  s.mode = a.mode || 'daily';
  return s;
}

/* ---------- Inflected word lookup for Read Studio ---------- */
const FUNC_WORDS = {
  der: ['der', '', 'the (masc. nom / fem. dat/gen)'], die: ['die', '', 'the (fem / plural)'], das: ['das', '', 'the (neuter) / that'],
  den: ['den', '', 'the (masc. acc / plural dat)'], dem: ['dem', '', 'the (masc/neut. dat)'], des: ['des', '', 'of the (masc/neut. gen)'],
  ein: ['ein', '', 'a, an (masc/neut)'], eine: ['eine', '', 'a, an (fem)'], einen: ['einen', '', 'a, an (masc. acc)'], einem: ['einem', '', 'a, an (dat)'], einer: ['einer', '', 'a, an (fem. dat/gen)'], eines: ['eines', '', 'of a (gen)'],
  kein: ['kein', '', 'no, not a'], keine: ['keine', '', 'no, not a (fem/pl)'], keinen: ['keinen', '', 'no, not a (masc. acc)'], keinem: ['keinem', '', 'no (dat)'], keiner: ['keiner', '', 'no (fem. dat/gen)'],
  ich: ['ich', '', 'I'], du: ['du', '', 'you (informal)'], er: ['er', '', 'he'], sie: ['sie / Sie', '', 'she, her / they, them / you (formal)'], es: ['es', '', 'it'], wir: ['wir', '', 'we'], ihr: ['ihr', '', 'you all / her / their'],
  mich: ['mich', '', 'me (acc)'], mir: ['mir', '', 'to me (dat)'], dich: ['dich', '', 'you (acc)'], dir: ['dir', '', 'to you (dat)'], ihn: ['ihn', '', 'him (acc)'], ihm: ['ihm', '', 'to him/it (dat)'], uns: ['uns', '', 'us'], euch: ['euch', '', 'you all'], ihnen: ['ihnen / Ihnen', '', 'to them / to you (formal)'], sich: ['sich', '', 'oneself / himself / herself / themselves'], man: ['man', '', 'one, people in general'],
  mein: ['mein', '', 'my'], meine: ['meine', '', 'my (fem/pl)'], meinen: ['meinen', '', 'my (acc/dat pl)'], meinem: ['meinem', '', 'my (dat)'], meiner: ['meiner', '', 'my (fem. dat/gen)'],
  dein: ['dein', '', 'your'], deine: ['deine', '', 'your'], sein: ['sein', '', 'his / its / to be'], seine: ['seine', '', 'his / its'], seinem: ['seinem', '', 'his / its (dat)'], seinen: ['seinen', '', 'his / its'], seiner: ['seiner', '', 'his / its (fem. dat/gen)'],
  unser: ['unser', '', 'our'], unsere: ['unsere', '', 'our'], unserem: ['unserem', '', 'our (dat)'], ihren: ['ihren', '', 'her / their / your (formal)'], ihrem: ['ihrem', '', 'her / their / your (formal)'], ihrer: ['ihrer', '', 'her / their / your (formal)'],
  dieser: ['dieser', '', 'this'], diese: ['diese', '', 'this / these'], dieses: ['dieses', '', 'this'], diesen: ['diesen', '', 'this (acc/dat pl)'], diesem: ['diesem', '', 'this (dat)'],
  welcher: ['welcher', '', 'which'], welche: ['welche', '', 'which'], welches: ['welches', '', 'which'], alle: ['alle', '', 'all, everyone'], alles: ['alles', '', 'everything'], viele: ['viele', '', 'many'], vielen: ['vielen', '', 'many (dat/acc)'], jeder: ['jeder', '', 'every, each'], jede: ['jede', '', 'every, each'], jedes: ['jedes', '', 'every, each'], jeden: ['jeden', '', 'every (acc)'], jedem: ['jedem', '', 'every (dat)'], selbst: ['selbst', '', 'oneself / even'], sofort: ['sofort', '', 'immediately'], direkt: ['direkt', '', 'directly'], dran: ['dran', '', 'up / at it (colloquial)'], euro: ['der Euro', 'r', 'euro'],
  und: ['und', '', 'and'], oder: ['oder', '', 'or'], aber: ['aber', '', 'but'], sondern: ['sondern', '', 'but rather'], denn: ['denn', '', 'because / (question softener)'],
  weil: ['weil', '', 'because (verb to end)'], dass: ['dass', '', 'that (verb to end)'], wenn: ['wenn', '', 'if, when (verb to end)'], als: ['als', '', 'when (past) / than / as'], ob: ['ob', '', 'whether, if'], obwohl: ['obwohl', '', 'although'], während: ['während', '', 'while, during'], bevor: ['bevor', '', 'before'], nachdem: ['nachdem', '', 'after'], damit: ['damit', '', 'so that'], indem: ['indem', '', 'by (doing)'], sodass: ['sodass', '', 'so that'], sofern: ['sofern', '', 'provided that'],
  deshalb: ['deshalb', '', 'therefore'], trotzdem: ['trotzdem', '', 'nevertheless'], dennoch: ['dennoch', '', 'nonetheless'], allerdings: ['allerdings', '', 'however'], dann: ['dann', '', 'then'], danach: ['danach', '', 'afterwards'], zuerst: ['zuerst', '', 'first'], schließlich: ['schließlich', '', 'finally'],
  in: ['in', '', 'in, into'], im: ['in dem', '', 'in the (masc/neut. dat)'], ins: ['in das', '', 'into the (neut. acc)'], an: ['an', '', 'at, on (vertical)'], am: ['an dem', '', 'at/on the (dat)'], ans: ['an das', '', 'to/onto the (acc)'], auf: ['auf', '', 'on, onto'], aufs: ['auf das', '', 'onto the'],
  aus: ['aus', '', 'out of, from'], bei: ['bei', '', 'at, near, with'], beim: ['bei dem', '', 'at/during the'], mit: ['mit', '', 'with'], nach: ['nach', '', 'after, to (cities/countries)'], seit: ['seit', '', 'since, for'], von: ['von', '', 'from, of, by'], vom: ['von dem', '', 'from/of the'], zu: ['zu', '', 'to, too'], zum: ['zu dem', '', 'to the (masc/neut)'], zur: ['zu der', '', 'to the (fem)'],
  für: ['für', '', 'for'], fürs: ['für das', '', 'for the'], durch: ['durch', '', 'through'], gegen: ['gegen', '', 'against, around'], ohne: ['ohne', '', 'without'], um: ['um', '', 'around, at (clock time)'], bis: ['bis', '', 'until, to'],
  über: ['über', '', 'over, about'], unter: ['unter', '', 'under, among'], vor: ['vor', '', 'in front of, ago'], hinter: ['hinter', '', 'behind'], neben: ['neben', '', 'next to'], zwischen: ['zwischen', '', 'between'],
  wegen: ['wegen', '', 'because of (gen)'], trotz: ['trotz', '', 'despite (gen)'], statt: ['statt', '', 'instead of (gen)'], aufgrund: ['aufgrund', '', 'due to (gen)'],
  nicht: ['nicht', '', 'not'], nichts: ['nichts', '', 'nothing'], nie: ['nie', '', 'never'], nur: ['nur', '', 'only'], auch: ['auch', '', 'also, too'], noch: ['noch', '', 'still, yet'], schon: ['schon', '', 'already'], sehr: ['sehr', '', 'very'], so: ['so', '', 'so, like this'], wie: ['wie', '', 'how, like, as'], wo: ['wo', '', 'where'], wer: ['wer', '', 'who'], was: ['was', '', 'what'], warum: ['warum', '', 'why'], wann: ['wann', '', 'when'],
  ja: ['ja', '', 'yes / (as you know)'], nein: ['nein', '', 'no'], doch: ['doch', '', 'yes! (after negative) / really'], mal: ['mal', '', 'once / (softens requests)'], halt: ['halt', '', 'just (how it is)'], eben: ['eben', '', 'just, simply'], wohl: ['wohl', '', 'probably'],
  hier: ['hier', '', 'here'], dort: ['dort', '', 'there'], da: ['da', '', 'there / since'], heute: ['heute', '', 'today'], gestern: ['gestern', '', 'yesterday'], morgen: ['morgen', '', 'tomorrow'], jetzt: ['jetzt', '', 'now'], immer: ['immer', '', 'always'], oft: ['oft', '', 'often'], manchmal: ['manchmal', '', 'sometimes'], bald: ['bald', '', 'soon'], spät: ['spät', '', 'late'], früh: ['früh', '', 'early'],
  gern: ['gern', '', 'gladly, like to'], gerne: ['gerne', '', 'gladly, like to'], bitte: ['bitte', '', 'please / you’re welcome'], danke: ['danke', '', 'thanks'], dank: ['der Dank', 'r', 'thanks, gratitude'],
  mehr: ['mehr', '', 'more'], weniger: ['weniger', '', 'less'], gut: ['gut', '', 'good, well'], besser: ['besser', '', 'better'], viel: ['viel', '', 'much, a lot'], ganz: ['ganz', '', 'quite, completely'], genau: ['genau', '', 'exactly'], wirklich: ['wirklich', '', 'really'], eigentlich: ['eigentlich', '', 'actually'], vielleicht: ['vielleicht', '', 'maybe'], leider: ['leider', '', 'unfortunately'],
  ab: ['ab', '', 'off, from (separable prefix)'], ein: ['ein', '', 'a / in (separable prefix)'], los: ['los', '', 'off, going (prefix)'], weg: ['weg', '', 'away'], zurück: ['zurück', '', 'back'],
};
/* More small words that turn up in every text: forms > base = meaning */
for (const l of `nun=now, well then|gar=at all, even|erst=only, not until, first|heim=home|bisschen=a little|selber=oneself / himself / herself|deswegen=therefore|weshalb=why|wieso=why, how come
anderen,andere,anderer,anderes,anderem,andern>andere=other, others|beiden,beide,beides>beide=both|einige,einigen,einiges,einiger>einige=some|manche,manchen,mancher,manches>manch=some, many a|solche,solchen,solcher,solches>solche=such|mehrere,mehreren>mehrere=several
irgendein,irgendeine,irgendeinen,irgendeiner,irgendeinem>irgendein=some, any|irgendwann=sometime|irgendwo=somewhere|jemanden,jemandem>jemand=someone|niemanden,niemandem>niemand=nobody|allen,aller,allem>alle=all, everyone
ihre=her / their / your (formal)|ihres=of her / of their|deinen,deinem,deiner,deines>dein=your|unseren,unserer,unseres>unser=our|eure,euren,eurem,eurer>euer=your (all of you)|meines=of my|seines=of his|dessen=whose, of which|deren=whose, of them|denen=whom, to whom|wen=who (acc)|wem=who (dat)|wessen=whose
daran=on it, about it|darauf=on it, for it|daraus=out of it|dafür=for it, in return|darin=in it|darüber=about it, over it|darum=about it, that's why|darunter=under it, among them|davon=of it, from it|davor=in front of it, before that|dazu=to it, in addition|dazwischen=in between
woran=on what, about what|worauf=on what, for what|woraus=out of what|wofür=for what|womit=with what, with which|worin=in what|worüber=about what|wovon=of what, about what|wozu=what for
herein=in (towards me)|hinein=in, into|heraus=out|hinaus=out|herunter=down|hinunter=down|herauf=up|hinauf=up|hervor=out, forth|herüber=over here|hinüber=across, over there|vorbei=past, over|entgegen=towards|nieder=down
erste,ersten,erster,erstes>erste=first|letzte,letzten,letzter,letztes>letzte=last|nächste,nächsten,nächster,nächstes>nächste=next|zweite,zweiten,zweiter,zweites>zweite=second|dritte,dritten,dritter,drittes>dritte=third|vierte,vierten,vierter,viertes>vierte=fourth|steht>stehen=stands, is written|läuft>laufen=runs, walks|beste,besten,bester,bestes>gut=best|meiste,meisten>viel=most|größte,größten>groß=biggest|größer,größere,größeren>groß=bigger
sei,seien>sein=be, is (reported speech)|wären,wärst>sein=would be|hätten,hättest>haben=would have|würden,würdest>werden=would|gib>geben=give!|nimm>nehmen=take!|lies>lesen=read!|sieh>sehen=look!|iss>essen=eat!|hilf>helfen=help!|sprich>sprechen=speak!|vergiss>vergessen=forget!|komm>kommen=come!|geh>gehen=go!|steh>stehen=stand!|bleib>bleiben=stay!|schau>schauen=look!|sag>sagen=say!|hör>hören=listen!|lass>lassen=let, leave!|mach>machen=do, make!|sitz>sitzen=sit!|zeig>zeigen=show!`.split(/[|\n]/)) {
  const [, forms, base, en] = l.match(/^([^>=]+)(?:>([^=]+))?=(.+)$/);
  for (const f of forms.split(',')) FUNC_WORDS[f] ??= [base || f, '', en];
}


const VERB_FORMS = (() => {
  const m = Object.create(null);
  const put = (form, inf, en) => {
    const k = String(form || '').toLowerCase().trim();
    if (!k || k.includes(' ') || k.includes('(') || k === '—' || m[k]) return;
    m[k] = [inf, en];
  };
  const all = uniq([...Object.keys(SPECIAL_VERBS), ...REG.map(v => v[0]), ...STEM.map(v => v[0]), ...STRONG.filter(v => !v.inf.includes(' ')).map(v => v.inf)]);
  for (const inf of all) {
    const v = conjugateFull(inf);
    put(v.inf, v.inf, v.en);
    for (const f of v.present) put(f.split(' ')[0], v.inf, v.en);
    for (const f of v.past) put(f.split(' ')[0], v.inf, v.en);
    const pp = v.perfect.split(' ').slice(1).join(' ');
    if (pp && !pp.includes('(')) put(pp, v.inf, v.en);
    if (v.konj2 && !v.konj2.startsWith('würde ')) put(v.konj2.split(' ')[0], v.inf, v.en);
  }
  put('worden', 'werden', 'been (passive participle)');
  put('möchte', 'mögen', 'would like'); put('möchtest', 'mögen', 'would like'); put('möchten', 'mögen', 'would like');
  return m;
})();

/* What a separable prefix does to its verb. The longest come first, so "hinaus" is not read as "hin" + "aus". */
const PREFIX_EN = { gegenüber: 'opposite', auseinander: 'apart', zusammen: 'together', herunter: 'down', hinunter: 'down', herüber: 'over here', hinüber: 'over there', zurück: 'back', vorüber: 'past', vorwärts: 'forwards', herein: 'in', hinein: 'in', heraus: 'out', hinaus: 'out', herauf: 'up', hinauf: 'up', hervor: 'out, forward', herum: 'around', weiter: 'on, further', vorbei: 'past', entgegen: 'towards', nieder: 'down', empor: 'up', durch: 'through', nach: 'after', fest: 'firmly', fern: 'far', fort: 'away', heran: 'up close', los: 'off', her: 'here', hin: 'there', weg: 'away', mit: 'along, with', vor: 'forward, before', auf: 'up, open', aus: 'out', ein: 'in', ab: 'off, away', an: 'on, to', um: 'around, over', zu: 'to, shut' };
/* Verbs whose prefix changes what they mean: "umbringen" is not "to bring around" */
const SEP_EN = Object.fromEntries(`abbiegen=to turn off|abgeben=to hand in|abhauen=to clear off|abholen=to pick up|ablassen=to let go of, stop|ablehnen=to turn down|abmachen=to agree on, take off|abnehmen=to take off, lose weight|absagen=to cancel|abschließen=to lock, finish|abstellen=to put down, turn off|abwenden=to turn away|anbieten=to offer|anblicken=to look at|andauern=to go on|anfassen=to touch|angehen=to go on, concern|angucken=to look at|anhalten=to stop|anhören=to listen to|anklopfen=to knock|ankommen=to arrive|anlegen=to put on, lay against|anmachen=to turn on|annehmen=to accept, assume|anrühren=to touch|anschalten=to switch on|anschauen=to look at|anschlagen=to strike, ring out|ansehen=to look at|ansprechen=to speak to|anstarren=to stare at|anstoßen=to bump into, clink glasses|antreffen=to find, come across|anziehen=to put on, dress|anzünden=to light
aufatmen=to breathe again|aufblicken=to look up|aufbrechen=to set off, break open|aufessen=to eat up|auffallen=to stand out, be noticed|auffliegen=to fly open|aufgeben=to give up|aufgehen=to open, to rise|aufhalten=to hold open, hold up|aufheben=to pick up, keep|aufklären=to clear up|aufmachen=to open|aufnehmen=to take in, record|aufpassen=to watch out, look after|aufregen=to upset|aufreißen=to tear open|aufrichten=to straighten up|aufrufen=to call up|aufschlagen=to open wide, hit|aufschließen=to unlock|aufschreien=to cry out|aufspringen=to jump up|aufwachen=to wake up|aufwecken=to wake|aufziehen=to pull open, wind up|ausdenken=to think up|ausfallen=to be cancelled|ausgeben=to spend|ausgehen=to go out|aushalten=to bear, stand|auslachen=to laugh at|ausmachen=to turn off, matter|ausreichen=to be enough|ausruhen=to rest|ausschalten=to switch off|ausschlafen=to sleep in|aussprechen=to pronounce, say out loud|aussteigen=to get off|ausstrecken=to stretch out|ausweichen=to dodge|ausziehen=to take off, move out
einatmen=to breathe in|einbrechen=to break in|einfallen=to occur to|eingehen=to go in, shrink|einholen=to catch up with|einladen=to invite|einrichten=to furnish, arrange|einschalten=to switch on|einschließen=to lock in|einsehen=to see, realise|einsperren=to lock up|eintreten=to come in|einziehen=to move in|fortfahren=to carry on|fortgehen=to go away|herkommen=to come from, come here|hinfallen=to fall over|hinlegen=to lie down, put down|hinsetzen=to sit down|hinstellen=to put down|losfahren=to set off|losgehen=to start, set off|loslassen=to let go|mitgehen=to go along|mitkommen=to come along|mitmachen=to join in|mitnehmen=to take along|mitspielen=to play along|mitteilen=to inform|nachdenken=to think about it|nachfragen=to ask, enquire|nachgeben=to give in|nachgehen=to follow, be slow (clock)|nachlassen=to ease off|nachsehen=to check, look
umbringen=to kill|umdrehen=to turn round|umkehren=to turn back|umsehen=to look around|umsteigen=to change trains|umziehen=to move house|vorbeikommen=to drop by|vorbeiziehen=to go past|vorhaben=to have plans|vorkommen=to happen, seem|vorlesen=to read aloud|vorspielen=to play for someone|vorstellen=to introduce, imagine|vortreten=to step forward|wegwerfen=to throw away|zufallen=to fall shut|zugeben=to admit|zugehen=to close, go towards|zuhören=to listen|zukommen=to come towards|zulassen=to allow|zumachen=to close|zunehmen=to increase, put on weight|zurufen=to call to|zusagen=to accept|zuschauen=to watch|zuschlagen=to slam shut, strike|zusehen=to watch|zustimmen=to agree|zuwenden=to turn towards`.split(/[|\n]/).map(l => l.split('=')));
const FAR_PREFIX = /^(?:.{4,}|fort)$/; // zurück, hinein … say plainly what they add, an or auf do not
const PREFIX_RE = new RegExp(`^(${Object.keys(PREFIX_EN).sort((a, b) => b.length - a.length).join('|')})(.{3,})$`);

/* Words in running text, with the é of Café. Every place that cuts a line into words uses this one. */
const WORD_RE = /[A-Za-zÀ-ÖØ-öø-ÿ]+/g, lineWords = line => line.match(WORD_RE) || [];

const wordIndex = keep => {
  const m = Object.create(null);
  for (const w of Object.values(WORD)) {
    if (!keep(w)) continue;
    const k = w.de.toLowerCase();
    if (!m[k]) m[k] = w;
    if (k.startsWith('sich ')) {
      const bareV = k.slice(5);
      if (!m[bareV]) m[bareV] = w;
    }
    if (w.pl && w.pl !== '-' && !m[w.pl.toLowerCase()]) m[w.pl.toLowerCase()] = w;
  }
  return m;
};
const WORD_BY_LC = wordIndex(() => true), NOUN_BY_LC = wordIndex(w => w.pos === 'n'), OTHER_BY_LC = wordIndex(w => w.pos !== 'n');

const NUM_BY_WORD = (() => {
  const m = Object.create(null);
  for (let i = 0; i <= 100; i++) m[numDE(i)] = String(i);
  return m;
})();

function lookupWord(raw, story) {
  const clean = String(raw || '').trim();
  if (!clean) return null;
  const lc = clean.toLowerCase();
  if (story?.cast && Object.entries(story.cast).some(([de, [, en]]) => lineWords(de).at(-1) === clean && lineWords(en).at(-1) === clean)) return { base: clean, g: '', en: 'a name', word: null };
  const findDict = key => WORD_BY_LC[String(key || '').toLowerCase()] || null;

  // 1. Story-specific gloss (exact or case-insensitive)
  if (story?.vocab) {
    const sk = story.vocab[clean] ? clean : Object.keys(story.vocab).find(k => k.toLowerCase() === lc);
    if (sk) {
      const [base, g, en] = story.vocab[sk];
      const dictWord = findDict(clean) || findDict(base.replace(/^(der|die|das) /i, ''));
      return { base, g, en, word: dictWord };
    }
  }
  // 2. Direct WORDS dictionary hit (singular, plural, or reflexive base). German marks its nouns: "waren" is never "Waren",
  //    so a small word only counts as a noun when nothing else fits.
  const small = /^[a-zäöüß]/.test(clean), noun = NOUN_BY_LC[lc], asNoun = noun && { base: withArt(noun), g: noun.g, en: noun.en, word: noun };
  if (FUNC_WORDS[lc] && (small || !noun)) { // the little words have meanings written for reading
    const [base, g, en] = FUNC_WORDS[lc];
    return { base, g, en, word: OTHER_BY_LC[lc] || findDict(base) };
  }
  const exact = small ? OTHER_BY_LC[lc] : noun || findDict(lc);
  if (exact && !(small && /^[A-ZÄÖÜ]/.test(exact.de))) return { base: withArt(exact), g: exact.g, en: exact.en, word: exact };

  // 3. Numbers (0-100)
  if (NUM_BY_WORD[lc]) return { base: clean, g: '', en: NUM_BY_WORD[lc], word: null };

  // 4. Conjugated verb table hit (SPECIAL_VERBS, STRONG, STEM, REG)
  const vf = VERB_FORMS[lc];
  if (vf) {
    const dictWord = OTHER_BY_LC[vf[0]] || null;
    return { base: vf[0], g: '', en: dictWord ? dictWord.en : vf[1], word: dictWord };
  }

  // 5. Noun dative plural (-n) or genitive (-s / -es)
  if (/^[A-ZÄÖÜ]/.test(clean) && lc.length >= 4) {
    for (const cand of [lc.replace(/en$/, ''), lc.replace(/n$/, ''), lc.replace(/es$/, ''), lc.replace(/s$/, '')]) {
      const w = NOUN_BY_LC[cand];
      if (w) return { base: withArt(w), g: w.g, en: w.en, word: w };
    }
  }

  // 6. Inflected adjective (-e, -en, -er, -es, -em), separable verb prefix, or regular verb stem in WORDS
  if (lc.length >= 4) {
    for (const suf of ['en', 'er', 'es', 'em', 'e']) {
      if (lc.endsWith(suf) && lc.length - suf.length >= 3) {
        const w = OTHER_BY_LC[lc.slice(0, -suf.length)];
        if (w && w.pos === 'o') return { base: w.de, g: '', en: w.en, word: w };
      }
    }
    const vStems = [];
    if (lc.startsWith('ge') && lc.endsWith('t') && lc.length >= 6) vStems.push(lc.slice(2, -1) + 'en', lc.slice(2, -2) + 'en');
    for (const suf of ['ten', 'tet', 'test', 'te', 'est', 'et', 'st', 't', 'e']) {
      if (lc.endsWith(suf) && lc.length - suf.length >= 3) vStems.push(lc.slice(0, -suf.length) + 'en', lc.slice(0, -suf.length) + 'n');
    }
    for (const cand of vStems) {
      const w = OTHER_BY_LC[cand];
      if (w && w.pos === 'v') return { base: w.de, g: '', en: w.en, word: w };
    }
    const sepMatch = lc.match(PREFIX_RE);
    if (sepMatch) {
      const pre = sepMatch[1], rest = sepMatch[2].startsWith('zu') && VERB_FORMS[sepMatch[2].slice(2)] ? sepMatch[2].slice(2) : sepMatch[2]; // "aufzumachen" is "aufmachen"
      const baseV = VERB_FORMS[rest]?.[0] || (rest.startsWith('ge') && rest.endsWith('t') ? rest.slice(2, -1) + 'en' : '');
      if (baseV) {
        const fullV = pre + baseV;
        const w = OTHER_BY_LC[fullV], part = OTHER_BY_LC[baseV];
        if (w) return { base: w.de, g: '', en: w.en, word: w };
        if (SEP_EN[fullV]) return { base: fullV, g: '', en: SEP_EN[fullV], word: null };
        if (part || VERB_FORMS[rest]) return { base: fullV, g: '', en: `${part ? part.en : VERB_FORMS[rest][1]} (${pre}- = ${PREFIX_EN[pre]})`, word: part || null };
      }
    }
  }
  return asNoun || null;
}

/* The same with the line around the word, n being its place in it. German spreads a verb over the whole clause ("macht den Schirm auf"
   is aufmachen), and capitals mean something: "Sie" in mid-sentence is only ever the polite you. */
const PRONOUN = new Set('ich du er sie Sie es wir ihr man wer niemand jeder jemand'.split(' '));
const NO_PREFIX = new Set(['sein', 'haben', 'werden', 'können', 'müssen', 'dürfen', 'wollen', 'sollen', 'mögen']);
function lookupIn(raw, line, n, story) {
  const toks = [...line.matchAll(WORD_RE)], lc = raw.toLowerCase();
  if (toks[n]?.[0] !== raw) return lookupWord(raw, story);
  const gap = i => line.slice(toks[i][0].length + toks[i].index, toks[i + 1]?.index), stop = i => i < 0 || i >= toks.length - 1 || /[^\s’'-]/.test(gap(i)); // stop(i): the clause ends after word i
  const first = n === 0 || /[.!?:„“"»«‚]/.test(gap(n - 1)), next = stop(n) ? '' : toks[n + 1][0], prev = n && !stop(n - 1) ? toks[n - 1][0] : '';
  // A prefix alone at the end of its clause belongs to the verb before it
  const split = (v, p) => {
    const pre = toks[p][0], form = toks[v][0], inf = VERB_FORMS[form.toLowerCase()][0], w = OTHER_BY_LC[pre + inf], both = `${form} … ${pre}`;
    if (pre + inf === 'abhängen' && /\b(da|wo)?vo[nm]\b/.test(line)) return { base: 'abhängen von', g: '', en: `to depend on (${both})`, word: null, sep: true };
    if (w || SEP_EN[pre + inf]) return { base: pre + inf, g: '', en: `${w ? w.en : SEP_EN[pre + inf]} (${both})`, word: w || null, sep: true };
    if (!FAR_PREFIX.test(pre) || NO_PREFIX.has(inf)) return null;
    return { base: pre + inf, g: '', en: `${(OTHER_BY_LC[inf]?.en || VERB_FORMS[form.toLowerCase()][1])} (${both}: ${pre}- = ${PREFIX_EN[pre]})`, word: null, sep: true };
  };
  const isVerb = i => { const w = toks[i][0], l = w.toLowerCase(), inf = VERB_FORMS[l]?.[0]; return !!inf && (w === l || i === 0 || /[.!?:„“"»«‚]/.test(gap(i - 1))) && !/^(mein|dein|sein|unser|bitte$)/.test(l) && !(l.startsWith('ge') && !inf.startsWith('ge')) && !/^(be|er|ver|zer|ent|emp|miss)/.test(inf.replace(/^(essen|erben|ernten|beten|bellen|betteln|beißen|bersten)$/, '')); };
  const isPrefix = i => Object.hasOwn(PREFIX_EN, toks[i][0]) && (stop(i) || /^(und|oder|aber|als|wie)$/.test(toks[i + 1][0]) && !Object.hasOwn(PREFIX_EN, toks[i + 2]?.[0] || '')); // "hin und her" belongs to no verb
  if (isPrefix(n)) for (let v = n - 1; v >= 0 && !stop(v); v--) if (isVerb(v)) { const hit = split(v, n); if (hit) return hit; break; }
  if (isVerb(n)) {
    let p = n; while (!stop(p) && !isPrefix(p + 1) && !isVerb(p + 1)) p++;
    if (!stop(p) && isPrefix(p + 1)) { const hit = split(n, p + 1); if (hit) return hit; }
  }
  if (lc === 'weiß' && (PRONOUN.has(prev.toLowerCase()) || PRONOUN.has(next) || next === 'nicht')) return { base: 'wissen', g: '', en: OTHER_BY_LC.wissen.en, word: OTHER_BY_LC.wissen };
  if (first && raw !== lc && (VERB_FORMS[lc] || OTHER_BY_LC[lc]?.pos === 'v') && PRONOUN.has(next)) return lookupWord(lc, story); // "Zahlen Sie" is no noun
  const found = lookupWord(raw, story), polite = / \/ (?:to )?you[r]? \(formal\)/;
  if (found && !first && polite.test(found.en)) return raw === lc ? { ...found, base: lc, en: found.en.replace(polite, '') } : { ...found, base: raw, en: /^to them/.test(found.en) ? 'to you (polite)' : lc === 'sie' ? 'you (polite)' : 'your (polite)' };
  return found;
}

function verbPatternId(inf) {
  if (['können', 'müssen', 'dürfen', 'wollen', 'sollen', 'mögen'].includes(inf)) return 'v4';
  if (['sein', 'haben', 'werden'].includes(inf)) return 'v3';
  const sg = STRONG.find(v => v.inf === inf);
  if (sg) {
    const map = { '1a': 's1', '1b': 's1', 2: 's2', '3a': 's3', '3b': 's3', 4: 's4', 5: 's4', 6: 's5', 7: 's6', x: 't9' };
    return map[sg.cls] || 't9';
  }
  if (STEM.some(v => v[0] === inf)) return 'v2';
  return 'v1';
}
