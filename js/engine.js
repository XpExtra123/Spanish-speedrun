// Core Spanish engine for Camino Español (Latin American Spanish, A0–C2). DOM-free, runs in Node (test/check.js).
// Card shape: { key, src, kind: 'pick'|'type'|'build'|'fix'|'speak', ask, q, sub, opts, a, full, en, ev, say, g, why, dir }
const ART = { m: 'el', f: 'la', fa: 'el', mf: 'el/la' };
const ART_PL = { m: 'los', f: 'las', fa: 'las', mf: 'los/las' };
const LEVEL_ORDER = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const LEVEL_IDX = Object.fromEntries(LEVEL_ORDER.map((l, i) => [l, i]));
const WORD_GATE_RATIO = 0.35, WORD_GATE_CAP = 110;
const SHIFT_IDS = new Set(['sn1', 'sn2', 'sn3', 'sn4', 'sn5', 'sn6', 'cg1', 'cg2', 'cg3', 'cg4', 'cg5', 'cg6']);
const isShift = p => !!p && SHIFT_IDS.has(p.id);
const decoderDone = state => [...SHIFT_IDS].filter(id => state?.p?.[id]?.c).length >= 4;

const rnd = n => Math.floor(Math.random() * n);
const any = a => a[rnd(a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => [...new Set(a)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const hl = s => esc(s).replace(/~~(.+?)~~/g, '<s>$1</s>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<mark>$1</mark>');
const bare = s => String(s || '').replace(/\*/g, '');
const spoken = s => bare(s).replace(/·/g, '').replace(/\(.*?\)/g, '').trim();
const few = (right, decoys, n = 4) => shuffle([right, ...shuffle(uniq(decoys).filter(d => d && d !== right)).slice(0, n - 1)]);
const ABC = (a, b) => a.localeCompare(b, 'es');

/* ---------- Story & chat voices: prioritize Latin American Spanish voices ---------- */
const VOICE_SEX = {
  f: /\b(paulina|sabina|dalia|paloma|elena|camila|sofía|sofia|mónica|monica|valeria|salomé|salome|lupe|penélope|penelope|lucía|lucia|esperanza|carmen|conchita|mia|laura|female|google español|angelica|jimena|larissa|beatriz|catalina|marisol|renata)/i,
  m: /\b(jorge|diego|carlos|mateo|andrés|andres|gonzalo|alonso|miguel|juan|enrique|pablo|tomás|tomas|raúl|raul|rodrigo|emilio|lorenzo|santiago|male|gerardo|álvaro|alvaro|pedro|ernesto|sebastián|sebastian|tomas)/i,
};
const voiceSex = v => VOICE_SEX.m.test(v.name) ? 'm' : VOICE_SEX.f.test(v.name) ? 'f' : '';
const LATAM_LOCALE = /^es[-_](MX|CO|AR|CL|PE|US|419|PR|VE|EC|UY|GT|CR|PA|DO|BO|PY|SV|HN|NI|CU)/i;
function castVoice(sex, voices, main) {
  if (!main || voiceSex(main) === sex) return { voice: main, pitch: 1 };
  const score = v => (/natural|premium|enhanced|google/i.test(v.name) ? 4 : 0) + (LATAM_LOCALE.test(v.lang) ? 3 : /^es/i.test(v.lang) ? 1 : 0);
  const fit = voices.filter(v => voiceSex(v) === sex).sort((a, b) => score(b) - score(a))[0];
  if (fit) return { voice: fit, pitch: 1 };
  const known = voiceSex(main);
  return { voice: main, pitch: sex === 'm' ? (known ? .72 : .78) : (known ? 1.32 : 1.12) };
}

/* ---------- Typed answer grading (accents, ñ vs n, articles, typos) ---------- */
const cleanText = s => bare(s).toLowerCase().replace(/[¿¡.,!?;:·"“”«»()]/g, ' ').replace(/\s+/g, ' ').trim();
const norm = s => cleanText(s).replace(/^(el|la|los|las|el\/la) (?=.)/, '');
const stripVowels = s => s.replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o').replace(/ú/g, 'u').replace(/ü/g, 'u');
const longRaw = s => cleanText(s);
const longForm = s => norm(s);
const foldRaw = s => stripVowels(cleanText(s));
const fold = s => stripVowels(norm(s));
const foldAll = s => foldRaw(s).replace(/ñ/g, 'n');
const needsArt = accepted => accepted.some(a => /^(el|la|los|las|un|una|unos|unas) /i.test(bare(String(a || '')).trim()));

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i), cur = new Array(n + 1);
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    for (let j = 1; j <= n; j++) cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] : 1 + Math.min(prev[j - 1], prev[j], cur[j - 1]);
    [prev, cur] = [cur, prev];
  }
  return prev[n];
}

function talkForm(s) {
  return longRaw(String(s).replace(/[’`´]/g, "'")).replace(/['"–-]/g, ' ').replace(/\s+/g, ' ').trim();
}
function judgeSent(typed, accepted, card) {
  const t = talkForm(typed), forms = accepted.map(a => talkForm(a));
  if (!t) return 'wrong';
  if (forms.includes(t)) return 'right';
  if (card?.exactAccent) return 'wrong';
  const ft = stripVowels(t);
  if (forms.some(a => stripVowels(a) === ft)) return 'accent';
  if (forms.some(a => a.replace(/ñ/g, 'n') === t.replace(/ñ/g, 'n'))) return 'tilde-n';
  if (forms.some(a => stripVowels(a).replace(/ñ/g, 'n') === ft.replace(/ñ/g, 'n'))) return 'tilde-n';
  const a = ft.split(' ');
  const slip = (x, y) => x === y || (y.length >= 5 && levenshtein(x, y) <= 1);
  return forms.some(f => { const b = stripVowels(f).split(' '); return b.length === a.length && b.every((y, i) => slip(a[i], y)) && b.filter((y, i) => y !== a[i]).length <= Math.max(1, Math.floor(b.length / 5)); }) ? 'typo' : 'wrong';
}

function judge(typed, accepted, card = null) {
  if (card?.src?.t === 's') return judgeSent(typed, accepted, card);
  const keep = needsArt(accepted), lf = keep ? longRaw : longForm, fl = keep ? foldRaw : fold;
  const expectArt = card?.g && ART[card.g] && card.g !== 'mf' ? ART[card.g] : '';
  if (!keep && expectArt) {
    const m = cleanText(typed).match(/^(el|la|los|las)\s+(.+)$/);
    if (m && m[1] !== expectArt) return 'wrong-art';
  }
  const lt = lf(typed);
  if (!lt) return 'wrong';
  if (accepted.some(a => lf(a) === lt)) return 'right';
  if (card?.exactAccent) return 'wrong';
  if (card?.src?.t === 'p' && card.opts?.some(o => lf(String(o)) === lt)) return 'wrong';
  const ft = fl(typed);
  if (accepted.some(a => fl(a) === ft)) return 'accent';
  if (accepted.some(a => fl(a).replace(/ñ/g, 'n') === ft.replace(/ñ/g, 'n'))) return 'tilde-n';
  if (card?.needArt) {
    const [, art = '', noun = ''] = cleanText(typed).match(/^(\S+) (.+)$/) || [];
    const close = a => { const n = foldRaw(a.replace(/^\S+ /, '')); return levenshtein(foldRaw(noun), n) <= (n.length >= 5 ? 1 : 0); };
    if (noun && accepted.some(a => close(a) && cleanText(a).split(' ')[0] !== art) && !accepted.some(a => close(a) && cleanText(a).split(' ')[0] === art)) return 'wrong-art';
  }
  const room = card?.sent ? Math.max(1, Math.floor(lt.length / 15)) : 1;
  const near = lt.length >= 5 && accepted.find(a => { const la = lf(a); return la.length >= 5 && levenshtein(lt, la) <= room; });
  if (near) return (typeof isFormSlip === 'function' && isFormSlip(typed, near, card?.src?.t === 'p')) ? 'wrong' : 'typo';
  return 'wrong';
}

function speechNorm(s) {
  return cleanText(String(s || '')).replace(/\b\d+\b/g, m => { const n = +m; return n >= 0 && n <= 1000 ? numES(n) : m; });
}
function lcsLen(a, b, fuzzy = false) {
  const m = a.length, n = b.length;
  if (!m || !n) return 0;
  let prev = new Array(n + 1).fill(0), cur = new Array(n + 1).fill(0);
  const eqTok = (x, y) => x === y || (fuzzy && y.length >= 5 && levenshtein(x, y) <= 1);
  for (let i = 1; i <= m; i++) {
    cur[0] = 0;
    for (let j = 1; j <= n; j++) cur[j] = eqTok(a[i - 1], b[j - 1]) ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
    [prev, cur] = [cur, prev];
  }
  return prev[n];
}
function judgeSpeech(transcripts, accepted, card = null) {
  const list = (Array.isArray(transcripts) ? transcripts : [transcripts]).filter(Boolean);
  if (!list.length) return { ok: false, best: '' };
  const acc = (Array.isArray(accepted) ? accepted : [accepted]).filter(Boolean);
  for (const raw of list) {
    const t = speechNorm(raw);
    if (!t) continue;
    const j = judge(t, acc, card);
    if (j === 'right' || j === 'accent' || j === 'tilde-n' || j === 'typo') return { ok: true, best: raw.trim() };
    const tToks = foldAll(t).split(' ').filter(Boolean);
    for (const a of acc) {
      const aNorm = speechNorm(a);
      if (foldAll(t) === foldAll(aNorm)) return { ok: true, best: raw.trim() };
      const aToks = foldAll(aNorm).split(' ').filter(Boolean);
      if (aToks.length >= 2) {
        if (tToks.length > Math.ceil(aToks.length * 1.4)) continue;
        const lcs = lcsLen(tToks, aToks, true);
        if (aToks.length <= 3 ? lcs === aToks.length : lcs / aToks.length >= 0.85) return { ok: true, best: raw.trim() };
      } else if (aToks.length === 1 && tToks.includes(aToks[0])) return { ok: true, best: raw.trim() };
    }
  }
  return { ok: false, best: list[0]?.trim() || '' };
}
const articleMissing = (typed, card) => !!card?.needArt && !/^\s*(el|la|los|las|un|una)\s+\S/i.test(typed);
function typingNudge(typed, accepted, card) {
  const j = judge(typed, accepted, card);
  if (j === 'wrong-art') {
    const ft = fold(typed), lt = longForm(typed);
    const wordOk = accepted.some(a => longForm(a) === lt || fold(a) === ft);
    return wordOk ? `Right word, wrong article. It is ${bare(accepted[0])}.` : `Watch the article (${ART[card.g] || 'el/la'}) and spelling.`;
  }
  if (j === 'accent') return 'Right! Mind the written accent (tilde).';
  if (j === 'tilde-n') return 'Close! Watch the ñ (n and ñ are different letters).';
  if (j === 'typo') return 'Close! Watch the spelling.';
  if (j === 'wrong' && card?.exactAccent && foldRaw(typed) === foldRaw(accepted[0] || '')) return 'Check the accent mark — it changes the stress or meaning!';
  if (j === 'right' || card?.src?.t === 's' || card?.sent) return '';
  const lf = needsArt(accepted) ? longRaw : longForm, lt = lf(typed);
  if (lt.length >= 4 && accepted.some(a => { const la = lf(a); let k = 0; while (k < lt.length && k < la.length && lt[k] === la[k]) k++; return k >= 3 && k >= Math.floor(la.length * 0.6); })) return 'Right stem — check the ending!';
  return '';
}

/* ---------- Pattern parsing ---------- */
function parseLine(l, isGenderPat = false) {
  if (l[0] === '!') {
    const [wrong, right, why = '', en = '', decoys = ''] = l.slice(1).trim().split('|');
    return { k: 'fix', wrong: wrong.trim(), right: right.trim(), why: why.trim(), en: en.trim(), decoys: decoys ? decoys.split('/').map(s => s.trim()).filter(Boolean) : [] };
  }
  if (l[0] === '>') {
    const [es, en, ...alt] = l.slice(1).trim().split('|');
    return { k: 'build', es, en, alt };
  }
  if (isGenderPat) {
    const mg = l.match(/^([mfa]) ([^|]+)\|([^|]+)(?:\|(.+))?$/);
    if (mg) return { k: 'gender', g: mg[1], es: mg[2], en: mg[3], why: mg[4] || '' };
  }
  const parts = l.split('|'), es = parts[0], en = parts[1] || '', why = parts[2] || '';
  if (es.includes('[')) return { k: 'gap', es, en, why };
  if (es.includes(' = ')) {
    const [left, right] = es.split(' = '), [a, ...no] = right.split(' / ');
    return { k: 'eq', left, a, no, en, why };
  }
  return { k: 'map', es, en, why };
}
const PAT = {};
for (const p of PATTERNS) { PAT[p.id] = p; p.items = p.lines.map(l => parseLine(l, p.opts === 'gender')); }

/* ---------- Plural decoys ---------- */
function pluralES(w) {
  if (/^[a-záéíóúüñ]+s$/i.test(w) && /(is|es|os)$/i.test(w) && /(lunes|martes|miércoles|jueves|viernes|crisis|tesis|análisis|paraguas|cumpleaños|país)$/i.test(w)) {
    return w.toLowerCase() === 'país' ? 'países' : w;
  }
  if (/z$/i.test(w)) return w.slice(0, -1) + 'ces';
  if (/[aeiouáéó]$/i.test(w)) return w + 's';
  if (/ción$/i.test(w)) return w.slice(0, -4) + 'ciones';
  if (/sión$/i.test(w)) return w.slice(0, -4) + 'siones';
  if (/n$/i.test(w) && /[áéíóú]n$/i.test(w)) return w.replace(/án$/, 'anes').replace(/én$/, 'enes').replace(/ín$/, 'ines').replace(/ón$/, 'ones').replace(/ún$/, 'unes');
  return w + 'es';
}
function pluralDecoys(w) {
  const real = pluralES(w);
  const cands = [w + 's', w + 'es', w.replace(/z$/, 'zes'), w.replace(/z$/, 'ses'), w, w + 'ses', w.replace(/ón$/, 'ónes')];
  return uniq(cands).filter(x => x !== real);
}

/* ---------- Numbers & Time (Latin American Spanish) ---------- */
const ONES_ES = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const TENS_ES = ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
const HUNDS_ES = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
function numES(n) {
  if (n < 30) return ONES_ES[n];
  if (n < 100) { const t = Math.floor(n / 10), o = n % 10; return TENS_ES[t] + (o ? ' y ' + ONES_ES[o] : ''); }
  if (n === 100) return 'cien';
  if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return HUNDS_ES[h] + (r ? ' ' + numES(r) : ''); }
  if (n === 1000) return 'mil';
  if (n < 1000000) { const t = Math.floor(n / 1000), r = n % 1000; return (t === 1 ? 'mil' : numES(t).replace(/uno$/, 'un') + ' mil') + (r ? ' ' + numES(r) : ''); }
  return String(n);
}
function timeES(h, m) {
  const hr = h === 1 ? 'Es la una' : `Son las ${ONES_ES[h]}`;
  const N = h % 12 + 1, nHr = N === 1 ? 'la una' : `las ${ONES_ES[N]}`;
  if (m === 0) return `${hr} en punto`;
  if (m === 15) return `${hr} y cuarto`;
  if (m === 30) return `${hr} y media`;
  if (m === 45) return `Un cuarto para ${nHr}`;
  if (m > 30) return `${numES(60 - m)} para ${nHr}`;
  return `${hr} y ${numES(m)}`;
}
function time24ES(h, m) {
  const H = h === 0 ? 'cero' : h === 1 ? 'una' : numES(h).replace(/uno$/, 'un');
  return `${H} horas${m ? ' ' + numES(m) : ''}`;
}
const clock = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
const clock2 = (h, m) => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;

/* ---------- Spanish Conjugator (Present, Preterite, Imperfect, Future, Conditional, Subjunctive, Commands, Vos!) ---------- */
const PRON_ES = ['yo', 'tú', 'él/ella/ud', 'nosotros', 'ustedes/ellos'];
const REG_AR = `hablar|to speak;trabajar|to work;estudiar|to study;caminar|to walk;comprar|to buy;escuchar|to listen;mirar|to look;cocinar|to cook;bailar|to dance;cantar|to sing;viajar|to travel;tomar|to take, drink;llamar|to call;preguntar|to ask;ayudar|to help;esperar|to wait, hope;descansar|to rest;limpiar|to clean;necesitar|to need;usar|to use;amar|to love;cenar|to have dinner;desayunar|to have breakfast;visitar|to visit;olvidar|to forget`.split(';').map(x => x.split('|'));
const REG_ER = `comer|to eat;beber|to drink;leer|to read;aprender|to learn;vender|to sell;correr|to run;comprender|to understand;responder|to answer;romper|to break;prometer|to promise;creer|to believe;temer|to fear;deber|to owe, should`.split(';').map(x => x.split('|'));
const REG_IR = `vivir|to live;abrir|to open;escribir|to write;recibir|to receive;subir|to go up;decidir|to decide;compartir|to share;describir|to describe;permitir|to allow;asistir|to attend;discutir|to argue;existir|to exist;sufrir|to suffer;cubrir|to cover`.split(';').map(x => x.split('|'));

const SPECIAL_ES = {
  ser: { en: 'to be (essence)', pres: ['soy', 'eres', 'es', 'somos', 'son'], vos: 'sos', pret: ['fui', 'fuiste', 'fue', 'fuimos', 'fueron'], imp: ['era', 'eras', 'era', 'éramos', 'eran'], fut: ['seré', 'serás', 'será', 'seremos', 'serán'], cond: ['sería', 'serías', 'sería', 'seríamos', 'serían'], subj: ['sea', 'seas', 'sea', 'seamos', 'sean'], impSubj: ['fuera', 'fueras', 'fuera', 'fuéramos', 'fueran'], pp: 'sido', ger: 'siendo', impAff: ['sé', 'sé', 'sea', 'seamos', 'sean'] },
  estar: { en: 'to be (state/place)', pres: ['estoy', 'estás', 'está', 'estamos', 'están'], vos: 'estás', pret: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvieron'], imp: ['estaba', 'estabas', 'estaba', 'estábamos', 'estaban'], fut: ['estaré', 'estarás', 'estará', 'estaremos', 'estarán'], cond: ['estaría', 'estarías', 'estaría', 'estaríamos', 'estarían'], subj: ['esté', 'estés', 'esté', 'estemos', 'estén'], impSubj: ['estuviera', 'estuvieras', 'estuviera', 'estuviéramos', 'estuvieran'], pp: 'estado', ger: 'estando', impAff: ['está', 'está', 'esté', 'estemos', 'estén'] },
  ir: { en: 'to go', pres: ['voy', 'vas', 'va', 'vamos', 'van'], vos: 'vas', pret: ['fui', 'fuiste', 'fue', 'fuimos', 'fueron'], imp: ['iba', 'ibas', 'iba', 'íbamos', 'iban'], fut: ['iré', 'irás', 'irá', 'iremos', 'irán'], cond: ['iría', 'irías', 'iría', 'iríamos', 'irían'], subj: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayan'], impSubj: ['fuera', 'fueras', 'fuera', 'fuéramos', 'fueran'], pp: 'ido', ger: 'yendo', impAff: ['ve', 'andá', 'vaya', 'vamos', 'vayan'] },
  haber: { en: 'to have (aux.)', pres: ['he', 'has', 'ha', 'hemos', 'han'], vos: 'has', pret: ['hube', 'hubiste', 'hubo', 'hubimos', 'hubieron'], imp: ['había', 'habías', 'había', 'habíamos', 'habían'], fut: ['habré', 'habrás', 'habrá', 'habremos', 'habrán'], cond: ['habría', 'habrías', 'habría', 'habríamos', 'habrían'], subj: ['haya', 'hayas', 'haya', 'hayamos', 'hayan'], impSubj: ['hubiera', 'hubieras', 'hubiera', 'hubiéramos', 'hubieran'], pp: 'habido', ger: 'habiendo', impAff: ['—', '—', 'haya', 'hayamos', 'hayan'] },
  tener: { en: 'to have', pres: ['tengo', 'tienes', 'tiene', 'tenemos', 'tienen'], vos: 'tenés', pret: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvieron'], imp: ['tenía', 'tenías', 'tenía', 'teníamos', 'tenían'], fut: ['tendré', 'tendrás', 'tendrá', 'tendremos', 'tendrán'], cond: ['tendría', 'tendrías', 'tendría', 'tendríamos', 'tendrían'], subj: ['tenga', 'tengas', 'tenga', 'tengamos', 'tengan'], impSubj: ['tuviera', 'tuvieras', 'tuviera', 'tuviéramos', 'tuvieran'], pp: 'tenido', ger: 'teniendo', impAff: ['ten', 'tené', 'tenga', 'tengamos', 'tengan'] },
  hacer: { en: 'to do, make', pres: ['hago', 'haces', 'hace', 'hacemos', 'hacen'], vos: 'hacés', pret: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicieron'], imp: ['hacía', 'hacías', 'hacía', 'hacíamos', 'hacían'], fut: ['haré', 'harás', 'hará', 'haremos', 'harán'], cond: ['haría', 'harías', 'haría', 'haríamos', 'harían'], subj: ['haga', 'hagas', 'haga', 'hagamos', 'hagan'], impSubj: ['hiciera', 'hicieras', 'hiciera', 'hiciéramos', 'hicieran'], pp: 'hecho', ger: 'haciendo', impAff: ['haz', 'hacé', 'haga', 'hagamos', 'hagan'] },
  poder: { en: 'can, to be able', pres: ['puedo', 'puedes', 'puede', 'podemos', 'pueden'], vos: 'podés', pret: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudieron'], imp: ['podía', 'podías', 'podía', 'podíamos', 'podían'], fut: ['podré', 'podrás', 'podrá', 'podremos', 'podrán'], cond: ['podría', 'podrías', 'podría', 'podríamos', 'podrían'], subj: ['pueda', 'puedas', 'pueda', 'podamos', 'puedan'], impSubj: ['pudiera', 'pudieras', 'pudiera', 'pudiéramos', 'pudieran'], pp: 'podido', ger: 'pudiendo', impAff: ['puede', 'podé', 'pueda', 'podamos', 'puedan'] },
  poner: { en: 'to put, place', pres: ['pongo', 'pones', 'pone', 'ponemos', 'ponen'], vos: 'ponés', pret: ['puse', 'pusiste', 'puso', 'pusimos', 'pusieron'], imp: ['ponía', 'ponías', 'ponía', 'poníamos', 'ponían'], fut: ['pondré', 'pondrás', 'pondrá', 'pondremos', 'pondrán'], cond: ['pondría', 'pondrías', 'pondría', 'pondríamos', 'pondrían'], subj: ['ponga', 'pongas', 'ponga', 'pongamos', 'pongan'], impSubj: ['pusiera', 'pusieras', 'pusiera', 'pusiéramos', 'pusieran'], pp: 'puesto', ger: 'poniendo', impAff: ['pon', 'poné', 'ponga', 'pongamos', 'pongan'] },
  saber: { en: 'to know (fact)', pres: ['sé', 'sabes', 'sabe', 'sabemos', 'saben'], vos: 'sabés', pret: ['supe', 'supiste', 'supo', 'supimos', 'supieron'], imp: ['sabía', 'sabías', 'sabía', 'sabíamos', 'sabían'], fut: ['sabré', 'sabrás', 'sabrá', 'sabremos', 'sabrán'], cond: ['sabría', 'sabrías', 'sabría', 'sabríamos', 'sabrían'], subj: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepan'], impSubj: ['supiera', 'supieras', 'supiera', 'supiéramos', 'supieran'], pp: 'sabido', ger: 'sabiendo', impAff: ['sabe', 'sabé', 'sepa', 'sepamos', 'sepan'] },
  venir: { en: 'to come', pres: ['vengo', 'vienes', 'viene', 'venimos', 'vienen'], vos: 'venís', pret: ['vine', 'viniste', 'vino', 'vinimos', 'vinieron'], imp: ['venía', 'venías', 'venía', 'veníamos', 'venían'], fut: ['vendré', 'vendrás', 'vendrá', 'vendremos', 'vendrán'], cond: ['vendría', 'vendrías', 'vendría', 'vendríamos', 'vendrían'], subj: ['venga', 'vengas', 'venga', 'vengamos', 'vengan'], impSubj: ['viniera', 'vinieras', 'viniera', 'viniéramos', 'vinieran'], pp: 'venido', ger: 'viniendo', impAff: ['ven', 'vení', 'venga', 'vengamos', 'vengan'] },
  querer: { en: 'to want, love', pres: ['quiero', 'quieres', 'quiere', 'queremos', 'quieren'], vos: 'querés', pret: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisieron'], imp: ['quería', 'querías', 'quería', 'queríamos', 'querían'], fut: ['querré', 'querrás', 'querrá', 'querremos', 'querrán'], cond: ['querría', 'querrías', 'querría', 'querríamos', 'querrían'], subj: ['quiera', 'quieras', 'quiera', 'queramos', 'quieran'], impSubj: ['quisiera', 'quisieras', 'quisiera', 'quisiéramos', 'quisieran'], pp: 'querido', ger: 'queriendo', impAff: ['quiere', 'queré', 'quiera', 'queramos', 'quieran'] },
  decir: { en: 'to say, tell', pres: ['digo', 'dices', 'dice', 'decimos', 'dicen'], vos: 'decís', pret: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijeron'], imp: ['decía', 'decías', 'decía', 'decíamos', 'decían'], fut: ['diré', 'dirás', 'dirá', 'diremos', 'dirán'], cond: ['diría', 'dirías', 'diría', 'diríamos', 'dirían'], subj: ['diga', 'digas', 'diga', 'digamos', 'digan'], impSubj: ['dijera', 'dijeras', 'dijera', 'dijéramos', 'dijeran'], pp: 'dicho', ger: 'diciendo', impAff: ['di', 'decí', 'diga', 'digamos', 'digan'] },
  traer: { en: 'to bring', pres: ['traigo', 'traes', 'trae', 'traemos', 'traen'], vos: 'traés', pret: ['traje', 'trajiste', 'trajo', 'trajimos', 'trajeron'], imp: ['traía', 'traías', 'traía', 'traíamos', 'traían'], fut: ['traeré', 'traerás', 'traerá', 'traeremos', 'traerán'], cond: ['traería', 'traerías', 'traería', 'traeríamos', 'traerían'], subj: ['traiga', 'traigas', 'traiga', 'traigamos', 'traigan'], impSubj: ['trajera', 'trajeras', 'trajera', 'trajéramos', 'trajeran'], pp: 'traído', ger: 'trayendo', impAff: ['trae', 'traé', 'traiga', 'traigamos', 'traigan'] },
  dar: { en: 'to give', pres: ['doy', 'das', 'da', 'damos', 'dan'], vos: 'das', pret: ['di', 'diste', 'dio', 'dimos', 'dieron'], imp: ['daba', 'dabas', 'daba', 'dábamos', 'daban'], fut: ['daré', 'darás', 'dará', 'daremos', 'darán'], cond: ['daría', 'darías', 'daría', 'daríamos', 'darían'], subj: ['dé', 'des', 'dé', 'demos', 'den'], impSubj: ['diera', 'dieras', 'diera', 'diéramos', 'dieran'], pp: 'dado', ger: 'dando', impAff: ['da', 'da', 'dé', 'demos', 'den'] },
  ver: { en: 'to see', pres: ['veo', 'ves', 've', 'vemos', 'ven'], vos: 'ves', pret: ['vi', 'viste', 'vio', 'vimos', 'vieron'], imp: ['veía', 'veías', 'veía', 'veíamos', 'veían'], fut: ['veré', 'verás', 'verá', 'veremos', 'verán'], cond: ['vería', 'verías', 'vería', 'veríamos', 'verían'], subj: ['vea', 'veas', 'vea', 'veamos', 'vean'], impSubj: ['viera', 'vieras', 'viera', 'viéramos', 'vieran'], pp: 'visto', ger: 'viendo', impAff: ['ve', 've', 'vea', 'veamos', 'vean'] },
  salir: { en: 'to leave, go out', pres: ['salgo', 'sales', 'sale', 'salimos', 'salen'], vos: 'salís', pret: ['salí', 'saliste', 'salió', 'salimos', 'salieron'], imp: ['salía', 'salías', 'salía', 'salíamos', 'salían'], fut: ['saldré', 'saldrás', 'saldrá', 'saldremos', 'saldrán'], cond: ['saldría', 'saldrías', 'saldría', 'saldríamos', 'saldrían'], subj: ['salga', 'salgas', 'salga', 'salgamos', 'salgan'], impSubj: ['saliera', 'salieras', 'saliera', 'saliéramos', 'salieran'], pp: 'salido', ger: 'saliendo', impAff: ['sal', 'salí', 'salga', 'salgamos', 'salgan'] },
  oír: { en: 'to hear', pres: ['oigo', 'oyes', 'oye', 'oímos', 'oyen'], vos: 'oís', pret: ['oí', 'oíste', 'oyó', 'oímos', 'oyeron'], imp: ['oía', 'oías', 'oía', 'oíamos', 'oían'], fut: ['oiré', 'oirás', 'oirá', 'oiremos', 'oirán'], cond: ['oiría', 'oirías', 'oiría', 'oiríamos', 'oirían'], subj: ['oiga', 'oigas', 'oiga', 'oigamos', 'oigan'], impSubj: ['oyera', 'oyeras', 'oyera', 'oyéramos', 'oyeran'], pp: 'oído', ger: 'oyendo', impAff: ['oye', 'oí', 'oiga', 'oigamos', 'oigan'] },
  dormir: { en: 'to sleep', pres: ['duermo', 'duermes', 'duerme', 'dormimos', 'duermen'], vos: 'dormís', pret: ['dormí', 'dormiste', 'durmió', 'dormimos', 'durmieron'], imp: ['dormía', 'dormías', 'dormía', 'dormíamos', 'dormían'], fut: ['dormiré', 'dormirás', 'dormirá', 'dormiremos', 'dormirán'], cond: ['dormiría', 'dormirías', 'dormiría', 'dormiríamos', 'dormirían'], subj: ['duerma', 'duermas', 'duerma', 'durmamos', 'duerman'], impSubj: ['durmiera', 'durmieras', 'durmiera', 'durmiéramos', 'durmieran'], pp: 'dormido', ger: 'durmiendo', impAff: ['duerme', 'dormí', 'duerma', 'durmamos', 'duerman'] },
  pedir: { en: 'to ask for, order', pres: ['pido', 'pides', 'pide', 'pedimos', 'piden'], vos: 'pedís', pret: ['pedí', 'pediste', 'pidió', 'pedimos', 'pidieron'], imp: ['pedía', 'pedías', 'pedía', 'pedíamos', 'pedían'], fut: ['pediré', 'pedirás', 'pedirá', 'pediremos', 'pedirán'], cond: ['pediría', 'pedirías', 'pediría', 'pediríamos', 'pedirían'], subj: ['pida', 'pidas', 'pida', 'pidamos', 'pidan'], impSubj: ['pidiera', 'pidieras', 'pidiera', 'pidiéramos', 'pidieran'], pp: 'pedido', ger: 'pidiendo', impAff: ['pide', 'pedí', 'pida', 'pidamos', 'pidan'] },
  conocer: { en: 'to know (person/place)', pres: ['conozco', 'conoces', 'conoce', 'conocemos', 'conocen'], vos: 'conocés', pret: ['conocí', 'conociste', 'conoció', 'conocimos', 'conocieron'], imp: ['conocía', 'conocías', 'conocía', 'conocíamos', 'conocían'], fut: ['conoceré', 'conocerás', 'conocerá', 'conoceremos', 'conocerán'], cond: ['conocería', 'conocerías', 'conocería', 'conoceríamos', 'conocerían'], subj: ['conozca', 'conozcas', 'conozca', 'conozcamos', 'conozcan'], impSubj: ['conociera', 'conocieras', 'conociera', 'conociéramos', 'conocieran'], pp: 'conocido', ger: 'conociendo', impAff: ['conoce', 'conocé', 'conozca', 'conozcamos', 'conozcan'] },
  conducir: { en: 'to drive', pres: ['conduzco', 'conduces', 'conduce', 'conducimos', 'conducen'], vos: 'conducís', pret: ['conduje', 'condujiste', 'condujo', 'condujimos', 'condujeron'], imp: ['conducía', 'conducías', 'conducía', 'conducíamos', 'conducían'], fut: ['conduciré', 'conducirás', 'conducirá', 'conduciremos', 'conducirán'], cond: ['conduciría', 'conducirías', 'conduciría', 'conduciríamos', 'conducirían'], subj: ['conduzca', 'conduzcas', 'conduzca', 'conduzcamos', 'conduzcan'], impSubj: ['condujera', 'condujeras', 'condujera', 'condujéramos', 'condujeran'], pp: 'conducido', ger: 'conduciendo', impAff: ['conduce', 'conducí', 'conduzca', 'conduzcamos', 'conduzcan'] },
  escribir: { en: 'to write', pres: ['escribo', 'escribes', 'escribe', 'escribimos', 'escriben'], vos: 'escribís', pret: ['escribí', 'escribiste', 'escribió', 'escribimos', 'escribieron'], imp: ['escribía', 'escribías', 'escribía', 'escribíamos', 'escribían'], fut: ['escribiré', 'escribirás', 'escribirá', 'escribiremos', 'escribirán'], cond: ['escribiría', 'escribirías', 'escribiría', 'escribiríamos', 'escribirían'], subj: ['escriba', 'escribas', 'escriba', 'escribamos', 'escriban'], impSubj: ['escribiera', 'escribieras', 'escribiera', 'escribiéramos', 'escribieran'], pp: 'escrito', ger: 'escribiendo', impAff: ['escribe', 'escribí', 'escriba', 'escribamos', 'escriban'] },
  volver: { en: 'to return', pres: ['vuelvo', 'vuelves', 'vuelve', 'volvemos', 'vuelven'], vos: 'volvés', pret: ['volví', 'volviste', 'volvió', 'volvimos', 'volvieron'], imp: ['volvía', 'volvías', 'volvía', 'volvíamos', 'volvían'], fut: ['volveré', 'volverás', 'volverá', 'volveremos', 'volverán'], cond: ['volvería', 'volverías', 'volvería', 'volveríamos', 'volverían'], subj: ['vuelva', 'vuelvas', 'vuelva', 'volvamos', 'vuelvan'], impSubj: ['volviera', 'volvieras', 'volviera', 'volviéramos', 'volvieran'], pp: 'vuelto', ger: 'volviendo', impAff: ['vuelve', 'volvé', 'vuelva', 'volvamos', 'vuelvan'] },
  abrir: { en: 'to open', pres: ['abro', 'abres', 'abre', 'abrimos', 'abren'], vos: 'abrís', pret: ['abrí', 'abriste', 'abrió', 'abrimos', 'abrieron'], imp: ['abría', 'abrías', 'abría', 'abríamos', 'abrían'], fut: ['abriré', 'abrirás', 'abrirá', 'abriremos', 'abrirán'], cond: ['abriría', 'abrirías', 'abriría', 'abriríamos', 'abrirían'], subj: ['abra', 'abras', 'abra', 'abramos', 'abran'], impSubj: ['abriera', 'abrieras', 'abriera', 'abriéramos', 'abrieran'], pp: 'abierto', ger: 'abriendo', impAff: ['abre', 'abrí', 'abra', 'abramos', 'abran'] },
  leer: { en: 'to read', pres: ['leo', 'lees', 'lee', 'leemos', 'leen'], vos: 'leés', pret: ['leí', 'leíste', 'leyó', 'leímos', 'leyeron'], imp: ['leía', 'leías', 'leía', 'leíamos', 'leían'], fut: ['leeré', 'leerás', 'leerá', 'leeremos', 'leerán'], cond: ['leería', 'leerías', 'leería', 'leeríamos', 'leerían'], subj: ['lea', 'leas', 'lea', 'leamos', 'lean'], impSubj: ['leyera', 'leyeras', 'leyera', 'leyéramos', 'leyeran'], pp: 'leído', ger: 'leyendo', impAff: ['lee', 'leé', 'lea', 'leamos', 'lean'] },
  romper: { en: 'to break', pres: ['rompo', 'rompes', 'rompe', 'rompemos', 'rompen'], vos: 'rompés', pret: ['rompí', 'rompiste', 'rompió', 'rompimos', 'rompieron'], imp: ['rompía', 'rompías', 'rompía', 'rompíamos', 'rompían'], fut: ['romperé', 'romperás', 'romperá', 'romperemos', 'romperán'], cond: ['rompería', 'romperías', 'rompería', 'romperíamos', 'romperían'], subj: ['rompa', 'rompas', 'rompa', 'rompamos', 'rompan'], impSubj: ['rompiera', 'rompieras', 'rompiera', 'rompiéramos', 'rompieran'], pp: 'roto', ger: 'rompiendo', impAff: ['rompe', 'rompé', 'rompa', 'rompamos', 'rompan'] },
  jugar: { en: 'to play', pres: ['juego', 'juegas', 'juega', 'jugamos', 'juegan'], vos: 'jugás', pret: ['jugué', 'jugaste', 'jugó', 'jugamos', 'jugaron'], imp: ['jugaba', 'jugabas', 'jugaba', 'jugábamos', 'jugaban'], fut: ['jugaré', 'jugarás', 'jugará', 'jugaremos', 'jugarán'], cond: ['jugaría', 'jugarías', 'jugaría', 'jugaríamos', 'jugarían'], subj: ['juegue', 'juegues', 'juegue', 'juguemos', 'jueguen'], impSubj: ['jugara', 'jugaras', 'jugara', 'jugáramos', 'jugaran'], pp: 'jugado', ger: 'jugando', impAff: ['juega', 'jugá', 'juegue', 'juguemos', 'jueguen'] },
  andar: { en: 'to walk, go around', pres: ['ando', 'andas', 'anda', 'andamos', 'andan'], vos: 'andás', pret: ['anduve', 'anduviste', 'anduvo', 'anduvimos', 'anduvieron'], imp: ['andaba', 'andabas', 'andaba', 'andábamos', 'andaban'], fut: ['andaré', 'andarás', 'andará', 'andaremos', 'andarán'], cond: ['andaría', 'andarías', 'andaría', 'andaríamos', 'andarían'], subj: ['ande', 'andes', 'ande', 'andemos', 'anden'], impSubj: ['anduviera', 'anduvieras', 'anduviera', 'anduviéramos', 'anduvieran'], pp: 'andado', ger: 'andando', impAff: ['anda', 'andá', 'ande', 'andemos', 'anden'] },
  caer: { en: 'to fall', pres: ['caigo', 'caes', 'cae', 'caemos', 'caen'], vos: 'caés', pret: ['caí', 'caíste', 'cayó', 'caímos', 'cayeron'], imp: ['caía', 'caías', 'caía', 'caíamos', 'caían'], fut: ['caeré', 'caerás', 'caerá', 'caeremos', 'caerán'], cond: ['caería', 'caerías', 'caería', 'caeríamos', 'caerían'], subj: ['caiga', 'caigas', 'caiga', 'caigamos', 'caigan'], impSubj: ['cayera', 'cayeras', 'cayera', 'cayéramos', 'cayeran'], pp: 'caído', ger: 'cayendo', impAff: ['cae', 'caé', 'caiga', 'caigamos', 'caigan'] },
  morir: { en: 'to die', pres: ['muero', 'mueres', 'muere', 'morimos', 'mueren'], vos: 'morís', pret: ['morí', 'moriste', 'murió', 'morimos', 'murieron'], imp: ['moría', 'morías', 'moría', 'moríamos', 'morían'], fut: ['moriré', 'morirás', 'morirá', 'moriremos', 'morirán'], cond: ['moriría', 'morirías', 'moriría', 'moriríamos', 'morirían'], subj: ['muera', 'mueras', 'muera', 'muramos', 'mueran'], impSubj: ['muriera', 'murieras', 'muriera', 'muriéramos', 'murieran'], pp: 'muerto', ger: 'muriendo', impAff: ['muere', 'morí', 'muera', 'muramos', 'mueran'] },
  sentir: { en: 'to feel', pres: ['siento', 'sientes', 'siente', 'sentimos', 'sienten'], vos: 'sentís', pret: ['sentí', 'sentiste', 'sintió', 'sentimos', 'sintieron'], imp: ['sentía', 'sentías', 'sentía', 'sentíamos', 'sentían'], fut: ['sentiré', 'sentirás', 'sentirá', 'sentiremos', 'sentirán'], cond: ['sentiría', 'sentirías', 'sentiría', 'sentiríamos', 'sentirían'], subj: ['sienta', 'sientas', 'sienta', 'sintamos', 'sientan'], impSubj: ['sintiera', 'sintieras', 'sintiera', 'sintiéramos', 'sintieran'], pp: 'sentido', ger: 'sintiendo', impAff: ['siente', 'sentí', 'sienta', 'sintamos', 'sientan'] },
  seguir: { en: 'to follow, continue', pres: ['sigo', 'sigues', 'sigue', 'seguimos', 'siguen'], vos: 'seguís', pret: ['seguí', 'seguiste', 'siguió', 'seguimos', 'siguieron'], imp: ['seguía', 'seguías', 'seguía', 'seguíamos', 'seguían'], fut: ['seguiré', 'seguirás', 'seguirá', 'seguiremos', 'seguirán'], cond: ['seguiría', 'seguirías', 'seguiría', 'seguiríamos', 'seguirían'], subj: ['siga', 'sigas', 'siga', 'sigamos', 'sigan'], impSubj: ['siguiera', 'siguieras', 'siguiera', 'siguiéramos', 'siguieran'], pp: 'seguido', ger: 'siguiendo', impAff: ['sigue', 'seguí', 'siga', 'sigamos', 'sigan'] },
  creer: { en: 'to believe', pres: ['creo', 'crees', 'cree', 'creemos', 'creen'], vos: 'creés', pret: ['creí', 'creíste', 'creyó', 'creímos', 'creyeron'], imp: ['creía', 'creías', 'creía', 'creíamos', 'creían'], fut: ['creeré', 'creerás', 'creerá', 'creeremos', 'creerán'], cond: ['creería', 'creerías', 'creería', 'creeríamos', 'creerían'], subj: ['crea', 'creas', 'crea', 'creamos', 'crean'], impSubj: ['creyera', 'creyeras', 'creyera', 'creyéramos', 'creyeran'], pp: 'creído', ger: 'creyendo', impAff: ['cree', 'creé', 'crea', 'creamos', 'crean'] },
};

function conjugateReg(inf, kind) {
  const st = inf.slice(0, -2);
  const presE = kind === 'ar' ? ['o', 'as', 'a', 'amos', 'an'] : kind === 'er' ? ['o', 'es', 'e', 'emos', 'en'] : ['o', 'es', 'e', 'imos', 'en'];
  const vos = st + (kind === 'ar' ? 'ás' : kind === 'er' ? 'és' : 'ís');
  const pretE = kind === 'ar' ? ['é', 'aste', 'ó', 'amos', 'aron'] : ['í', 'iste', 'ió', 'imos', 'ieron'];
  const impE = kind === 'ar' ? ['aba', 'abas', 'aba', 'ábamos', 'aban'] : ['ía', 'ías', 'ía', 'íamos', 'ían'];
  const fut = ['é', 'ás', 'á', 'emos', 'án'].map(e => inf + e);
  const cond = ['ía', 'ías', 'ía', 'íamos', 'ían'].map(e => inf + e);
  const sStem = kind === 'ar' && /c$/.test(st) ? st.slice(0, -1) + 'qu' : kind === 'ar' && /g$/.test(st) ? st + 'u' : kind === 'ar' && /z$/.test(st) ? st.slice(0, -1) + 'c' : st;
  const subjE = kind === 'ar' ? ['e', 'es', 'e', 'emos', 'en'] : ['a', 'as', 'a', 'amos', 'an'];
  const pretYo = kind === 'ar' ? sStem + 'é' : st + 'í';
  const pret = pretE.map((e, i) => i === 0 ? pretYo : st + e);
  const impSubjStem = kind === 'ar' ? st + 'a' : st + 'ie';
  const impSubj = ['ra', 'ras', 'ra', 'ramos', 'ran'].map((e, i) => i === 3 ? (kind === 'ar' ? st + 'áramos' : st + 'iéramos') : impSubjStem + e);
  const impSubjSe = impSubj.map(f => f.replace(/ra(s|mos|n)?$/, 'se$1'));
  const pp = st + (kind === 'ar' ? 'ado' : 'ido');
  const ger = st + (kind === 'ar' ? 'ando' : 'iendo');
  const subj = subjE.map(e => sStem + e);
  const impAff = [st + (kind === 'ar' ? 'a' : 'e'), st + (kind === 'ar' ? 'á' : kind === 'er' ? 'é' : 'í'), subj[2], subj[3], subj[4]];
  const impNeg = ['no ' + subj[1], 'no ' + subj[2], 'no ' + subj[3], 'no ' + subj[4]];
  return { inf, en: '', kind, present: presE.map(e => st + e), vos, preterite: pret, imperfect: impE.map(e => st + e), future: fut, conditional: cond, subjPres: subj, subjImp: impSubj, subjImpSe: impSubjSe, impAff, impNeg, participle: pp, gerund: ger, perfect: 'he ' + pp };
}

function conjugateFull(inf) {
  if (SPECIAL_ES[inf]) {
    const s = SPECIAL_ES[inf];
    const impSubjSe = s.impSubj.map(f => f.replace(/ra(s|mos|n)?$/, 'se$1'));
    const impNeg = ['no ' + s.subj[1], 'no ' + s.subj[2], 'no ' + s.subj[3], 'no ' + s.subj[4]];
    return { inf, en: s.en, present: s.pres, vos: s.vos, preterite: s.pret, imperfect: s.imp, future: s.fut, conditional: s.cond, subjPres: s.subj, subjImp: s.impSubj, subjImpSe: impSubjSe, impAff: s.impAff, impNeg, participle: s.pp, gerund: s.ger, perfect: 'he ' + s.pp };
  }
  const kind = /ar$/.test(inf) ? 'ar' : /er$/.test(inf) ? 'er' : /ir$/.test(inf) ? 'ir' : '';
  const all = [...REG_AR, ...REG_ER, ...REG_IR].find(x => x[0] === inf);
  const sg = typeof STRONG_ES !== 'undefined' ? STRONG_ES.find(x => x.inf === inf) : null;
  if (kind) {
    const out = conjugateReg(inf, kind);
    if (all) out.en = all[1];
    else if (sg) out.en = sg.en;
    return out;
  }
  return { inf, en: '', present: [inf, inf, inf, inf, inf], vos: inf, preterite: [inf, inf, inf, inf, inf], imperfect: [inf, inf, inf, inf, inf], future: [inf, inf, inf, inf, inf], conditional: [inf, inf, inf, inf, inf], subjPres: [inf, inf, inf, inf, inf], subjImp: [inf, inf, inf, inf, inf], subjImpSe: [inf, inf, inf, inf, inf], impAff: [inf, inf, inf, inf, inf], impNeg: [inf, inf, inf, inf], participle: inf, gerund: inf, perfect: 'he ' + inf };
}

/* ---------- Card Generators ---------- */
const endingMark = (form, stem) => form.startsWith(stem) && form.length > stem.length ? `${stem}*${form.slice(stem.length)}*` : `*${form}*`;
const numberCard = (n, others, allowAudio = false, allowType = false) => {
  const word = numES(n), shown = word.includes(' y ') ? word.replace(' y ', ' *y* ') : `*${word}*`;
  if (allowAudio && Math.random() < .35) {
    if (allowType && Math.random() < .3) return { key: 'nhd' + n, kind: 'type', ask: 'Listen. Type the number', dir: 'es-no', q: '', hear: true, a: [String(n), word], full: `${n} = ${shown}`, ev: `${n} ${word}`, say: word, typed: true };
    return { key: 'nh' + n, ask: 'Listen. Which number?', dir: 'es-no', q: '', hear: true, opts: few(String(n), others.filter(x => x >= 0 && x !== n).map(String)), a: String(n), full: `${n} = ${shown}`, ev: `${n} ${word}`, say: word, typed: false };
  }
  const out = Math.random() < .5;
  return { key: 'n' + n + out, ask: out ? 'Which number?' : 'Say it in Spanish', dir: out ? 'es-no' : 'no-es', q: out ? word : String(n), opts: few(out ? String(n) : word, others.filter(x => x >= 0 && x !== n).map(x => out ? String(x) : numES(x))), a: out ? String(n) : word, full: `${n} = ${shown}`, ev: `${n} ${word}`, say: word, typed: !out };
};
const GEN = {
  arPres() { const [inf, en] = any(REG_AR), v = conjugateReg(inf, 'ar'), i = rnd(5), st = inf.slice(0, -2), pr = PRON_ES[i].split('/')[0]; return { key: inf + i, ask: 'Present tense (-ar)', q: `${PRON_ES[i]} ___`, sub: `${inf}, ${en}`, opts: few(v.present[i], [...v.present, st + 'e', st + 'es', st + 'en']).sort(ABC), a: v.present[i], full: `${pr} ${endingMark(v.present[i], st)}`, say: `${pr} ${v.present[i]}`, typed: 1, why: '-ar present endings: -o, -as, -a, -amos, -an.' }; },
  erPres() { const [inf, en] = any(REG_ER), v = conjugateReg(inf, 'er'), i = rnd(5), st = inf.slice(0, -2), pr = PRON_ES[i].split('/')[0]; return { key: inf + i, ask: 'Present tense (-er)', q: `${PRON_ES[i]} ___`, sub: `${inf}, ${en}`, opts: few(v.present[i], [...v.present, st + 'a', st + 'as', st + 'an', st + 'imos']).sort(ABC), a: v.present[i], full: `${pr} ${endingMark(v.present[i], st)}`, say: `${pr} ${v.present[i]}`, typed: 1, why: '-er present endings: -o, -es, -e, -emos, -en.' }; },
  irPres() { const [inf, en] = any(REG_IR), v = conjugateReg(inf, 'ir'), i = rnd(5), st = inf.slice(0, -2), pr = PRON_ES[i].split('/')[0]; return { key: inf + i, ask: 'Present tense (-ir)', q: `${PRON_ES[i]} ___`, sub: `${inf}, ${en}`, opts: few(v.present[i], [...v.present, st + 'emos', st + 'as', st + 'an', st + 'a']).sort(ABC), a: v.present[i], full: `${pr} ${endingMark(v.present[i], st)}`, say: `${pr} ${v.present[i]}`, typed: 1, why: '-ir matches -er except nosotros: -imos.' }; },
  arPret() { const [inf, en] = any(REG_AR), v = conjugateReg(inf, 'ar'), i = rnd(5), st = inf.slice(0, -2); return { key: 'pt' + inf + i, ask: 'Preterite (-ar)', q: `ayer ${PRON_ES[i]} ___`, sub: `${inf}, ${en}`, opts: few(v.preterite[i], [...v.preterite, st + 'e', st + 'o', st + 'aba']).sort(ABC), a: v.preterite[i], full: `ayer ${PRON_ES[i]} ${endingMark(v.preterite[i], st)}`, say: v.preterite[i], typed: 1, why: '-ar preterite: -é, -aste, -ó, -amos, -aron. Watch the tildes on yo & él!' }; },
  erPret() { const pool = any([REG_ER, REG_IR]), [inf, en] = any(pool), v = conjugateReg(inf, inf.endsWith('er') ? 'er' : 'ir'), i = rnd(5), st = inf.slice(0, -2); return { key: 'pt' + inf + i, ask: 'Preterite (-er / -ir)', q: `ayer ${PRON_ES[i]} ___`, sub: `${inf}, ${en}`, opts: few(v.preterite[i], [...v.preterite, st + 'i', st + 'io', st + 'ía', st + 'ó']).sort(ABC), a: v.preterite[i], full: `ayer ${PRON_ES[i]} ${endingMark(v.preterite[i], st)}`, say: v.preterite[i], typed: 1, why: '-er and -ir share preterite endings: -í, -iste, -ió, -imos, -ieron.' }; },
  impReg() { const pool = any([REG_AR, REG_ER, REG_IR]), [inf, en] = any(pool), kind = inf.slice(-2), v = conjugateReg(inf, kind), i = rnd(5), st = inf.slice(0, -2); return { key: 'im' + inf + i, ask: 'Imperfect tense', q: `antes ${PRON_ES[i]} ___`, sub: `${inf}, ${en}`, opts: few(v.imperfect[i], [...v.imperfect, ...v.preterite]).sort(ABC), a: v.imperfect[i], full: `antes ${PRON_ES[i]} ${endingMark(v.imperfect[i], st)}`, say: v.imperfect[i], typed: 1, why: kind === 'ar' ? '-ar imperfect: -aba, -abas, -aba, -ábamos, -aban.' : '-er/-ir imperfect: -ía, -ías, -ía, -íamos, -ían.' }; },
  futReg() { const [inf, en] = any([...REG_AR, ...REG_ER, ...REG_IR]), v = conjugateFull(inf), i = rnd(5); return { key: 'fu' + inf + i, ask: 'Simple future', q: `mañana ${PRON_ES[i]} ___`, sub: `${inf}, ${en}`, opts: few(v.future[i], [...v.future, ...v.conditional]).sort(ABC), a: v.future[i], full: `mañana ${PRON_ES[i]} ${endingMark(v.future[i], inf)}`, say: v.future[i], typed: 1, why: 'Add -é, -ás, -á, -emos, -án directly to the WHOLE infinitive.' }; },
  condReg() { const [inf, en] = any([...REG_AR, ...REG_ER, ...REG_IR]), v = conjugateFull(inf), i = rnd(5); return { key: 'co' + inf + i, ask: 'Conditional ("would")', q: `${PRON_ES[i]} ___`, sub: `${inf}, ${en}`, opts: few(v.conditional[i], [...v.conditional, ...v.future]).sort(ABC), a: v.conditional[i], full: `${PRON_ES[i]} ${endingMark(v.conditional[i], inf)}`, say: v.conditional[i], typed: 1, why: 'Add -ía, -ías, -ía, -íamos, -ían directly to the WHOLE infinitive.' }; },
  subjPres() { const pool = any([REG_AR, REG_ER, REG_IR]), [inf, en] = any(pool), v = conjugateFull(inf), i = rnd(5), st = inf.slice(0, -2), pr = PRON_ES[i].split('/')[0]; return { key: 'sp' + inf + i, ask: 'Present subjunctive', q: `espero que ${PRON_ES[i]} ___`, sub: `${inf}, ${en}`, opts: few(v.subjPres[i], [...v.present, ...v.subjPres]).sort(ABC), a: v.subjPres[i], full: `espero que ${pr} ${endingMark(v.subjPres[i], st)}`, say: `espero que ${pr} ${v.subjPres[i]}`, typed: 1, why: 'Flip the vowel: -ar takes -e endings, -er/-ir take -a endings!' }; },
  impSubj() { const pool = any([REG_AR, REG_ER, REG_IR, Object.keys(SPECIAL_ES).filter(k => k !== 'haber').map(k => [k, SPECIAL_ES[k].en])]), [inf, en] = any(pool), v = conjugateFull(inf), i = rnd(5), pr = PRON_ES[i].split('/')[0]; return { key: 'is' + inf + i, ask: 'Imperfect subjunctive (-ra)', q: `ojalá ${PRON_ES[i]} ___`, sub: `${inf}, ${en}`, opts: few(v.subjImp[i], [...v.subjImp, ...v.imperfect, ...v.preterite]).sort(ABC), a: v.subjImp[i], full: `ojalá ${pr} *${v.subjImp[i]}*`, say: `ojalá ${pr} ${v.subjImp[i]}`, typed: 1, why: 'Take the ellos preterite, drop -ron, add -ra / -ras / -ra / -ramos / -ran.' }; },
  numA(p, allowAudio, hide, allowType = false) { const n = any([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29]); return numberCard(n, [n + 1, Math.max(0, n - 1), n + 10, (n % 10) + 10, 15, 16, 22, 26], allowAudio, allowType); },
  numB(p, allowAudio, hide, allowType = false) { const n = any([31, 42, 55, 68, 74, 83, 97, 100, 115, 240, 305, 500, 512, 628, 700, 745, 900, 999, 100 + rnd(899)]); return numberCard(n, [n + 10, Math.max(10, n - 10), n + 100 > 999 ? n - 100 : n + 100, Math.max(20, n - 1)], allowAudio, allowType); },
  time(p, allowAudio) {
    const h = 1 + rnd(12), m = any([0, 10, 15, 15, 20, 30, 30, 40, 45, 45, 50, 55]), a = timeES(h, m);
    const near = [[h % 12 + 1, m], [(h + 10) % 12 + 1, m], [h, (60 - m) % 60], [h, (m + 30) % 60]];
    if (allowAudio && Math.random() < .35) return { key: 'th' + h + m, ask: 'Listen. What time is it?', dir: 'es-no', q: '', hear: true, opts: few(clock(h, m), near.map(([x, y]) => clock(x, y))), a: clock(h, m), full: `${clock(h, m)} = *${a}*`, ev: `${clock(h, m)} ${a}`, say: a, why: m === 45 ? 'In Latin America, "un cuarto para las..." is super common for :45!' : h === 1 ? 'Use "Es la una" (singular) for 1:00.' : '' };
    const out = Math.random() < .55;
    return { key: 't' + h + m + out, ask: out ? 'What time is it?' : 'Say it in Spanish', dir: out ? 'es-no' : 'no-es', q: out ? a : clock(h, m), opts: few(out ? clock(h, m) : a, near.map(([x, y]) => out ? clock(x, y) : timeES(x, y))), a: out ? clock(h, m) : a, full: `${clock(h, m)} = *${a}*`, ev: `${clock(h, m)} ${a}`, say: a, why: m === 45 ? 'In Latin America, "un cuarto para las..." means quarter to.' : '' };
  },
  clock24(p, allowAudio) {
    const h = rnd(24), m = any([0, 5, 10, 15, 20, 30, 40, 45, 50]), a = time24ES(h, m);
    const near = [[(h + 12) % 24, m], [(h + 1) % 24, m], [h, (m + 15) % 60], [h, (60 - m) % 60]];
    if (allowAudio && Math.random() < .35) return { key: 'c24h' + h + m, ask: 'Listen. Which schedule time?', dir: 'es-no', q: '', hear: true, opts: few(clock2(h, m), near.map(([x, y]) => clock2(x, y))), a: clock2(h, m), full: `${clock2(h, m)} = *${a}*`, ev: `${clock2(h, m)} ${a}`, say: a, why: '24-hour schedules read left to right: [hour] horas [minutes].' };
    const out = Math.random() < .55;
    return { key: 'c24' + h + m + out, ask: out ? 'Which time is it?' : 'Official 24-hour time', dir: out ? 'es-no' : 'no-es', q: out ? a : clock2(h, m), opts: few(out ? clock2(h, m) : a, near.map(([x, y]) => out ? clock2(x, y) : time24ES(x, y))), a: out ? clock2(h, m) : a, full: `${clock2(h, m)} = *${a}*`, ev: `${clock2(h, m)} ${a}`, say: a, why: '24-hour schedules read left to right.' };
  },
};

/* ---------- Cards from pattern items ---------- */
const DECODE = PATTERNS.filter(p => p.world === 'cognates' && !p.oneway).flatMap(p => p.items);
const samePrefix = (a, b) => { let i = 0; a = a.toLowerCase(); b = b.toLowerCase().replace('to ', ''); while (i < a.length && a[i] === b[i]) i++; return i; };
function patternCard(p, i = -1, allowType = false, allowAudio = false, opts = {}) {
  const { allowSpeak = false } = opts || {};
  if (p.gen && GEN[p.gen] && (i < 0 || !p.items.length || Math.random() < .65)) {
    const c = GEN[p.gen](p, allowAudio, false, allowType);
    if (!c.kind) c.kind = 'pick';
    c.src = { t: 'p', id: p.id }; c.key = p.id + ':' + c.key; c.say ??= bare(c.full); c.ev ??= c.full; c.en ??= '';
    if (allowType && c.hear && c.typed !== false && c.kind === 'pick') { c.kind = 'type'; c.ask = 'Listen and type what you hear'; c.a = [c.a]; }
    else if (allowType && c.typed && c.kind === 'pick' && !c.hear) { c.kind = 'type'; c.a = [c.a]; }
    return c;
  }
  const idx = i >= 0 && i < p.items.length ? i : rnd(p.items.length), x = p.items[idx];
  const base = { key: `${p.id}:${idx}`, src: { t: 'p', id: p.id }, kind: 'pick', exactAccent: !!p.exactAccent, en: x.en || '', why: x.why || '' };

  if (x.k === 'gender') {
    const ans = x.g === 'a' ? 'el*' : x.g === 'f' ? 'la' : 'el';
    const word = bare(x.es);
    return { ...base, ask: 'el, la or el* (fem. taking el)?', q: x.es, sub: esc(x.en), opts: p.id === 'gn6' ? ['el', 'la', 'el*'] : ['el', 'la'], a: ans, g: x.g === 'a' ? 'fa' : x.g, full: `${x.g === 'a' ? 'el' : ans} ${x.es}`, ev: `${x.g === 'a' ? 'el' : ans} ${word}`, say: `${x.g === 'a' ? 'el' : ans} ${word}`, why: x.why || (x.g === 'a' ? 'Feminine noun with stressed initial a-/ha-: takes el in singular, but adjectives stay feminine (el agua fría)!' : '') };
  }
  if (x.k === 'gap') {
    const m = x.es.match(/^(.*?)\[([^\]]+)\](.*)$/);
    const pre = m[1], optsAll = m[2].split('/').map(s => s.trim()), post = m[3], a = optsAll[0], filled = `${pre}*${a}*${post}`;
    if (allowType && !optsAll.includes('') && optsAll.length >= 2 && a.length <= 18 && Math.random() < (p.exactAccent ? .55 : .3)) {
      return { ...base, kind: 'type', ask: 'Fill the gap', q: `${pre}___${post}`, sub: x.en ? esc(x.en) : '', a: [a], full: filled, ev: `${bare(filled)}${x.en ? ' = ' + x.en : ''}`, say: bare(filled) };
    }
    return { ...base, ask: 'Fill the gap', q: `${pre}___${post}`, sub: x.en ? esc(x.en) : '', opts: shuffle(uniq(optsAll)).slice(0, 4), a, full: filled, ev: `${bare(filled)}${x.en ? ' = ' + x.en : ''}`, say: bare(filled) };
  }
  if (x.k === 'build') {
    const cleanEs = x.es.replace(/_/g, ' '), rawToks = x.es.replace(/[.?!…]+$/, '').trim().split(/\s+/).map(t => t.replace(/_/g, ' '));
    const end = sentEnd(cleanEs), a = uniq([rawToks.join(' '), ...x.alt.map(al => al.replace(/[.?!…]+$/, '').trim().split(/\s+/).join(' '))]);
    if (allowSpeak && cleanEs.length < 55 && Math.random() < .15) {
      return { ...base, kind: 'speak', ask: 'Say it in Spanish', dir: 'en-es', q: x.en, a: uniq([cleanEs, ...x.alt]), full: cleanEs, ev: `${cleanEs} = ${x.en}`, say: cleanEs };
    }
    return { ...base, kind: 'build', ask: 'Build the sentence', dir: 'en-es', q: x.en, toks: shuffle(rawToks), end, a, full: cleanEs, ev: `${cleanEs} = ${x.en}`, say: cleanEs };
  }
  if (x.k === 'fix') {
    const decoys = (x.decoys || []).filter(d => d && d !== x.wrong && d !== x.right);
    if (decoys.length < 1) {
      return { ...base, kind: 'type', ask: 'Fix the mistake — type it right', q: x.wrong, sub: x.en ? esc(x.en) : '', a: [x.right], full: x.right, ev: `${x.wrong} → ${x.right}`, say: x.right, why: x.why, sent: true };
    }
    const optsAll = few(x.right, decoys, Math.min(4, 1 + decoys.length));
    return { ...base, kind: 'fix', ask: 'Fix the mistake', q: x.wrong, sub: x.en ? esc(x.en) : '', opts: optsAll, a: x.right, full: x.right, ev: `${x.wrong} → ${x.right}`, say: x.right, why: x.why };
  }
  if (x.k === 'eq') {
    const decoys = x.no.length ? x.no : p.items.filter(y => y !== x && y.k === 'eq').map(y => y.a);
    const full = `${bare(x.left)} = ${x.a}`;
    if (allowType && !x.a.includes(' ') && Math.random() < (p.exactAccent ? .6 : .3)) {
      return { ...base, kind: 'type', ask: p.ask || 'Complete the pair', q: bare(x.left), sub: x.en ? esc(x.en) : '', a: [bare(x.a)], full, ev: full, say: bare(x.a) };
    }
    return { ...base, ask: p.ask || 'Pick the right form', q: bare(x.left), sub: x.en ? esc(x.en) : '', opts: few(bare(x.a), decoys.map(bare)), a: bare(x.a), full, ev: full, say: bare(x.a) };
  }
  // map
  const out = !p.oneway && Math.random() < .38;
  const q = bare(out ? x.en : x.es), a = bare(out ? x.es : x.en);
  const pool = (p.decoys?.length && !out) ? p.decoys : (p.world === 'cognates' && !p.oneway ? DECODE : p.items.filter(y => y.k === 'map')).filter(y => y !== x).map(y => bare(out ? y.es : y.en));
  const near = pool.filter(d => d !== a).sort((u, v) => samePrefix(v, a) - samePrefix(u, a)).slice(0, 12);
  if (allowAudio && !out && p.world === 'sounds' && Math.random() < .25) {
    return { ...base, ask: 'Listen. What did you hear?', dir: 'es-en', q: '', hear: true, opts: few(a, near.length >= 3 ? near : pool), a, full: `${x.es} = ${x.en}`, ev: `${bare(x.es)} = ${bare(x.en)}`, say: bare(x.es) };
  }
  return { ...base, ask: out ? 'Say it in Spanish' : (p.ask || 'What does it mean?'), dir: out ? 'en-es' : 'es-en', q, opts: few(a, near.length >= 3 ? near : pool), a, full: `${x.es} = ${x.en}`, ev: `${bare(x.es)} = ${bare(x.en)}`, say: bare(x.es) };
}

/* ---------- Hints, Misses & Confusion Tracking ---------- */
const GENDER_SUFFIX_RULES = [
  [/([cs]ión|dad|tad|umbre|ie|tud)$/, 'la', 'Ends in -ción/-sión/-dad/-tad/-umbre/-ie/-tud → almost always la.'],
  [/(ma|pa|ta)$/, 'el', 'Many Greek-origin words ending in -ma/-pa/-ta are masculine (el problema, el mapa).'],
  [/(aje|or|án|ambre)$/, 'el', 'Ends in -aje/-or/-án → almost always el.'],
  [/o$/, 'el', 'Ends in -o → usually el (watch exceptions like la mano, la foto, la moto).'],
  [/a$/, 'la', 'Ends in -a → usually la (watch exceptions like el día, el mapa, el agua).'],
];
function explainMiss(card, chosen, pattern) {
  if (card?.why) return card.why;
  if (card?.g && card.ask?.startsWith('el, la')) return GENDER_SUFFIX_RULES.find(([re, g]) => g === ART[card.g] && re.test(bare(card.q || '')))?.[2] || pattern?.trap || pattern?.hook || '';
  return pattern?.trap || pattern?.hook || '';
}
function getHint(card, pattern) {
  if (card?.kind === 'type') {
    const a = bare(Array.isArray(card.a) ? card.a[0] : card.a || '');
    return { text: `Starts with “${a.slice(0, Math.min(2, a.length))}…” (${a.length} chars).${pattern?.formula ? ' ' + pattern.formula : ''}`, rule: pattern?.rule || '' };
  }
  return { text: pattern?.formula || (card?.why ? card.why.slice(0, 90) : 'Look for endings, gender, and context.'), rule: pattern?.rule || '' };
}
const CONF_TOKENS = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'ser', 'estar', 'es', 'está', 'soy', 'estoy', 'son', 'están', 'por', 'para', 'pero', 'sino', 'se', 'le', 'lo', 'te', 'me', 'fue', 'era', 'tuve', 'tenía', 'que', 'qué', 'si', 'sí', 'tú', 'tu', 'él', 'porque', 'porqué']);
function detectConfusion(card, chosen) {
  const right = bare(Array.isArray(card?.a) ? card.a[0] : card?.a || '').toLowerCase().trim();
  const pick = bare(String(chosen || '')).toLowerCase().trim();
  if (!right || !pick || right === pick) return '';
  if (CONF_TOKENS.has(right) && CONF_TOKENS.has(pick)) return [right, pick].sort().join(' ↔ ');
  return '';
}

/* ---------- Interactive Labs: Noun Agreement, Pronoun Stack, Ser/Estar, Por/Para & Regional Atlas ---------- */
const LAB_NOUNS = [
  { es: 'libro', pl: 'libros', g: 'm', en: 'book', enp: 'books' },
  { es: 'casa', pl: 'casas', g: 'f', en: 'house', enp: 'houses' },
  { es: 'agua', pl: 'aguas', g: 'fa', en: 'water', enp: 'waters' },
  { es: 'problema', pl: 'problemas', g: 'm', en: 'problem', enp: 'problems' },
  { es: 'mano', pl: 'manos', g: 'f', en: 'hand', enp: 'hands' },
  { es: 'estudiante', pl: 'estudiantes', g: 'mf', en: 'student', enp: 'students' },
  { es: 'ciudad', pl: 'ciudades', g: 'f', en: 'city', enp: 'cities' },
  { es: 'día', pl: 'días', g: 'm', en: 'day', enp: 'days' },
];
const LAB_ADJS = [
  { m: 'bueno', f: 'buena', pre: 'buen', en: 'good', flip: '' },
  { m: 'grande', f: 'grande', pre: 'gran', en: 'big / great', flip: 'Before noun = great (un gran hombre); after = physically big (un hombre grande).' },
  { m: 'viejo', f: 'vieja', pre: 'viejo', en: 'old / longtime', flip: 'Before noun = longtime friend; after = elderly/old object.' },
  { m: 'nuevo', f: 'nueva', pre: 'nuevo', en: 'new / brand-new', flip: 'Before noun = another/new-to-me; after = brand-new.' },
  { m: 'frío', f: 'fría', pre: 'frío', en: 'cold', flip: '' },
  { m: 'blanco', f: 'blanca', pre: 'blanco', en: 'white', flip: '' },
  { m: 'pobre', f: 'pobre', pre: 'pobre', en: 'poor / unfortunate', flip: 'Before noun = unfortunate; after = without money.' },
];
function buildAgreementPhrase(det, num, adjIdx, nounIdx, place = 'after', sex = 'm') {
  const n = LAB_NOUNS[nounIdx % LAB_NOUNS.length], a = LAB_ADJS[adjIdx % LAB_ADJS.length];
  const fem = n.g === 'f' || n.g === 'fa' || (n.g === 'mf' && sex === 'f');
  const pl = num === 'pl';
  const useElA = !pl && n.g === 'fa' && place === 'after';
  const detMap = {
    def: pl ? (fem ? 'las' : 'los') : (fem && !useElA ? 'la' : 'el'),
    indef: pl ? (fem ? 'unas' : 'unos') : (fem && !useElA ? 'una' : 'un'),
    dem: pl ? (fem ? 'estas' : 'estos') : (fem && !useElA ? 'esta' : 'este'),
    poss: pl ? 'mis' : 'mi',
  };
  let adj = fem ? (a.f + (pl ? 's' : '')) : (a.m + (pl ? 's' : ''));
  if (!pl && place === 'before' && !fem && (a.m === 'bueno' || a.m === 'grande')) adj = a.pre;
  if (!pl && place === 'before' && fem && a.m === 'grande') adj = 'gran';
  const noun = pl ? n.pl : n.es;
  const full = place === 'before' ? `${detMap[det]} ${adj} ${noun}` : `${detMap[det]} ${noun} ${adj}`;
  const why = n.g === 'fa' && !pl && place === 'after' ? 'Stressed initial a-/ha- uses el/un in singular, yet the adjective stays feminine!' : n.g === 'fa' && !pl && place === 'before' ? 'Because the adjective breaks up el + agua, la returns!' : a.flip || (fem ? 'Feminine agreement matches the noun.' : 'Masculine agreement matches the noun.');
  return { full, det: detMap[det], adj, noun, fem, pl, g: n.g, en: `${{ def: 'the', indef: pl ? 'some' : 'a', dem: pl ? 'these' : 'this', poss: 'my' }[det]} ${a.en} ${pl ? n.enp : n.en}`, why };
}

function buildPronounStack(iop, dop, mode, verb = 'dar') {
  const dopMap = { lo: ['lo', 'it (m.)'], la: ['la', 'it (f.)'], los: ['los', 'them (m.)'], las: ['las', 'them (f.)'] };
  const iopMap = { me: ['me', 'to me'], te: ['te', 'to you'], le: ['le', 'to him/her/ud.'], nos: ['nos', 'to us'], les: ['les', 'to them/uds.'] };
  const seFlip = iop === 'le' || iop === 'les';
  const p1 = seFlip ? 'se' : iop, p2 = dop;
  const verbForms = {
    dar: { conj: 'di', inf: 'dar', ger: 'dando', cmd: 'da', cmdNeg: 'des', en: 'give / gave' },
    decir: { conj: 'dije', inf: 'decir', ger: 'diciendo', cmd: 'di', cmdNeg: 'digas', en: 'tell / told' },
    enviar: { conj: 'envié', inf: 'enviar', ger: 'enviando', cmd: 'envía', cmdNeg: 'envíes', en: 'send / sent' },
    explicar: { conj: 'expliqué', inf: 'explicar', ger: 'explicando', cmd: 'explica', cmdNeg: 'expliques', en: 'explain / explained' },
  }[verb] || { conj: 'di', inf: 'dar', ger: 'dando', cmd: 'da', cmdNeg: 'des', en: 'give / gave' };
  const attachAccent = (base, v) => ({
    dar: 'dár', dando: 'dándo', da: 'dá',
    decir: 'decír', diciendo: 'diciéndo', di: 'dí',
    enviar: 'enviár', enviando: 'enviándo', envía: 'envía',
    explicar: 'explicár', explicando: 'explicándo', explica: 'explíca',
  }[base] || base);
  let out = '', note = '';
  if (mode === 'conj') out = `${p1} ${p2} ${verbForms.conj}.`;
  else if (mode === 'inf') out = `Voy a ${verbForms.inf}${p1}${p2}.  /  ${p1} ${p2} voy a ${verbForms.inf}.`;
  else if (mode === 'ger') out = `Estoy ${attachAccent(verbForms.ger)}${p1}${p2}.  /  ${p1} ${p2} estoy ${verbForms.ger}.`;
  else if (mode === 'cmd') out = `¡${attachAccent(verbForms.cmd)}${p1}${p2}!`;
  else out = `¡No ${p1} ${p2} ${verbForms.cmdNeg}!`;
  note = seFlip ? `le/les + ${dop} is forbidden in Spanish → shifts to "se ${dop}"! ` : `Indirect (${iop}) always precedes direct (${dop}). `;
  if (mode === 'cmd' || mode === 'ger') note += 'Attached pronouns add a written tilde to preserve original stress.';
  if (mode === 'neg') note += 'Negative commands pull pronouns BEFORE the verb.';
  return { out, p1, p2, seFlip, note, meaning: `${verbForms.en} ${dopMap[dop][1]} ${iopMap[iop][1]}` };
}

const REGIONAL_ATLAS = [
  { id: 'mx', name: 'Mexico', flag: '🇲🇽', city: 'CDMX · Guadalajara · Oaxaca', you: 'tú / ustedes', sounds: 'Crisp final -s; warm melodic rise; distinctive x (/s/, /h/, /sh/ in place names: México, Oaxaca, Xola).', grammar: 'Heavy diminutives (ahorita, cafecito, corriendito), polite ¿mande?, "le" intensifiers (ándale, pásale, éntrale).', vocab: [['camión', 'bus'], ['alberca', 'pool'], ['popote', 'straw'], ['jitomate', 'red tomato'], ['platicar', 'to chat'], ['chido / padre', 'cool'], ['lana / feria', 'money'], ['chamaco', 'kid']] },
  { id: 'co', name: 'Colombia', flag: '🇨🇴', city: 'Bogotá · Medellín · Cartagena', you: 'usted / tú / vos (Paisa)', sounds: 'Clear, rhythmic Andean consonants; softer coastal Caribbean cadence in Cartagena & Barranquilla.', grammar: 'Warm usted even between close friends & couples! Polite "¿me regala un tinto?" instead of "¿me da?".', vocab: [['tinto', 'black coffee'], ['parce / parcero', 'close friend'], ['chévere / bacano', 'awesome'], ['trancón', 'traffic jam'], ['maleta', 'backpack'], ['plata', 'money'], ['¡hágale!', 'go ahead!'], ['qué pena', 'excuse me / sorry']] },
  { id: 'ar', name: 'Argentina & Uruguay', flag: '🇦🇷🇺🇾', city: 'Buenos Aires · Córdoba · Montevideo', you: 'vos / ustedes', sounds: 'Iconic sheísmo/zheísmo: ll & y sound like "sh" (calle = "cashe", yo = "sho"). Italian-inspired sing-song intonation.', grammar: 'Full voseo in present & affirmative commands: vos hablás, comés, vivís, sos, tenés, vení, decime, contame.', vocab: [['bondi / colectivo', 'city bus'], ['laburo', 'work / job'], ['pibe / piba', 'guy / girl'], ['re-', 'super (intensifier)'], ['dale', 'okay / let’s go'], ['bárbaro', 'great'], ['quilombo', 'chaos / mess'], ['mate', 'herbal infusion']] },
  { id: 'car', name: 'Caribbean', flag: '🇨🇺🇵🇷🇩🇴', city: 'La Habana · San Juan · Santo Domingo', you: 'tú / ustedes', sounds: 'Fast rhythmic flow: final -s softens/aspirates (estás → ehtá), syllable-final r can sound like l (amor → amol), dropped -d- (cansao).', grammar: 'Non-inverted subject in questions! "¿Qué tú haces?", "¿Cómo tú estás?" (signature Caribbean syntax!).', vocab: [['guagua', 'bus'], ['pana', 'close friend'], ['brutal', 'amazing'], ['un chin', 'a tiny bit'], ['janguear', 'to hang out'], ['bregar', 'to deal with'], ['coroto', 'thing / stuff'], ['¡wepa! / qué bolá', 'hey! / what’s up?']] },
  { id: 'cl', name: 'Andes & Chile', flag: '🇨🇱🇵🇪🇪🇨', city: 'Santiago · Lima · Quito · La Paz', you: 'tú / vos (Chilean) / usted', sounds: 'Clear highland Peruvian/Bolivian/Ecuadorian consonants; rapid Chilean cadence with dropped -s and final -po tag.', grammar: 'Chilean poetic tags (po, ¿cachai?) and hybrid voseo (tú cachai / hablái); Andean diminutives & "nomás" softener.', vocab: [['palta', 'avocado'], ['choclo', 'corn'], ['guagua', 'baby (Andes)'], ['bacán', 'awesome'], ['al tiro', 'right away [CL]'], ['fome', 'boring [CL]'], ['pololo / polola', 'bf / gf [CL]'], ['once', 'afternoon tea [CL]']] },
  { id: 'es', name: 'Spain (passive ref.)', flag: '🇪🇸', city: 'Madrid · Barcelona · Sevilla', you: 'tú / vosotros (plural)', sounds: 'Distinción: z and ci/ce sound like English "th" (gracias = "grathias"); strong throaty j; crisp s.', grammar: 'Uses vosotros (habláis, tenéis, os), prefers present perfect ("hoy he comido") for recent past, and leísmo ("le veo" for men).', vocab: [['coche', 'car (LatAm: carro/auto)'], ['ordenador', 'computer (compu)'], ['móvil', 'phone (celular)'], ['zumo', 'juice (jugo)'], ['patata', 'potato (papa)'], ['piso', 'apt (depto/apto)'], ['tío / tía', 'dude / gal'], ['guay', 'cool']] },
];

/* ---------- Words loading ---------- */
const THEMES = [], WORDS = [], WORD = {};
for (const block of WORDLIST.trim().split(/\n(?=# )/)) {
  const [head, ...rest] = block.split('\n');
  const [name, level, flag] = head.slice(2).split('|').map(s => s.trim());
  const theme = { name, level, casual: flag === 'casual', words: [] };
  for (const raw of rest.join(';').split(';').map(s => s.trim()).filter(Boolean)) {
    const eqAt = raw.indexOf('=');
    if (eqAt < 0) continue;
    const left = raw.slice(0, eqAt).trim(), right = raw.slice(eqAt + 1).trim();
    const [en, note = ''] = right.split(' ~ ').map(s => s.trim());
    const m = left.match(/^(fa|mf|m|f|p) (.+)$/);
    const w = { theme: name, level, en, g: m ? m[1] : '', note, casual: theme.casual, framed: THEMES.length < 36 };
    if (m) { const parts = m[2].split(',').map(s => s.trim()); w.es = parts[0]; w.pl = parts[1] || (m[1] === 'p' ? '' : pluralES(parts[0])); }
    else { w.es = left; w.pl = ''; }
    w.id = (w.g ? w.g + ' ' : '') + w.es;
    w.pos = w.g ? 'n' : theme.casual && /[?!]/.test(w.es) ? 'p' : /^(to |can,|must,|should$|may,)/.test(en) ? 'v' : name.toLowerCase().includes('phrases') || w.es.includes(' ') ? 'p' : 'o';
    if (WORD[w.id]) continue;
    WORD[w.id] = w; WORDS.push(w); theme.words.push(w);
  }
  THEMES.push(theme);
}
{
  const spot = new Map();
  for (const l of LEVEL_ORDER) for (const casual of [false, true]) {
    const set = WORDS.filter(w => w.level === l && w.casual === casual);
    set.forEach((w, i) => spot.set(w, LEVEL_IDX[l] + (i + .5) / Math.max(1, set.length)));
  }
  WORDS.sort((a, b) => (spot.get(a) ?? 0) - (spot.get(b) ?? 0));
}
const CASUAL = WORDS.filter(w => w.casual);
const glosses = w => w.gl ??= w.en.toLowerCase().replace(/\(.*?\)/g, '').split(',').map(s => s.trim());
const clash = (a, b) => a.es === b.es || glosses(a).some(g => glosses(b).includes(g));
for (const w of WORDS) w.long = (/text/i.test(w.theme) && w.note.match(/^Short for (.+?)(?:\. |\.?$)/)?.[1]) || '';
const SPOKEN_CLIPS = new Set(['foto', 'cel', 'tel', 'info', 'finde', 'uni', 'profe']);
const sayOf = w => w.long && !SPOKEN_CLIPS.has(w.es) ? w.long : withArt(w);
const withArt = w => (ART[w.g] ? ART[w.g] + ' ' : w.g === 'p' ? 'los/las ' : '') + w.es;

/* ---------- Words in context ---------- */
const ESC_RE = s => s.replace(/[.*+?^$|()[\]\\{}]/g, '\\$&');
const WORD_RE = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g;
const lineWords = line => String(line || '').match(WORD_RE) || [];
function blankMatch(sentence, match) {
  if (!sentence || !match) return null;
  const re = new RegExp(`(^|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])(${ESC_RE(match)})(?=[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]|$)`, 'i');
  const m = re.exec(sentence);
  if (!m) return null;
  const start = m.index + m[1].length, end = start + m[2].length;
  return { q: sentence.slice(0, start) + '___' + sentence.slice(end), marked: sentence.slice(0, start) + '*' + m[2] + '*' + sentence.slice(end), exact: m[2] };
}

const BY_POS = {}; for (const w of WORDS) (BY_POS[w.pos] ??= []).push(w);
const plainOf = s => s.toLowerCase().replace(/\(.*?\)/g, '').replace(/^\s*(to|the|a|an|el|la|los|las) /, '').replace(/[^a-záéíóúüñ ]/g, '').trim();
const alike = (a, b) => { const x = plainOf(a), y = plainOf(b); return x && y ? 1 - levenshtein(x, y) / Math.max(x.length, y.length) : 0; };
const senses = w => w.sn ??= w.en.split(',').map(plainOf).filter(Boolean);
const alikeEn = (es, w) => Math.max(0, ...senses(w).map(x => alike(es, x)));
const looksEnglish = w => w.le ??= alikeEn(w.es, w) >= .75;
const shapeGap = (a, b) => Math.min(2, Math.abs(a.split(',').length - b.split(',').length)) + Math.min(3, Math.abs(a.split(' ').length - b.split(' ').length)) / 2 + (/[?!]/.test(a) !== /[?!]/.test(b) ? 2 : 0);
function lookalikes(w, side, n = 3) {
  const isEs = side === 'es', list = BY_POS[w.pos] || WORDS, ans = x => isEs ? x.es : x.en, right = ans(w);
  const pool = new Set((THEMES.find(t => t.name === w.theme)?.words || []).filter(x => x.pos === w.pos).slice(0, 60));
  for (let i = 0; i < 160; i++) pool.add(list[rnd(list.length)]);
  const scored = [...pool].filter(x => x !== w && ans(x) !== right && !clash(x, w)).map(x => {
    const twin = alike(right, ans(x));
    return { t: ans(x), s: twin + (x.theme === w.theme ? .18 : 0) - shapeGap(right, ans(x)) * .28 + Math.random() * .1 };
  }).sort((a, b) => b.s - a.s);
  const out = []; for (const x of scored) { if (out.length >= n) break; if (!out.includes(x.t)) out.push(x.t); }
  return out;
}

const SPARE = { el: 'la', la: 'el', los: 'las', las: 'los', un: 'una', una: 'un', es: 'está', está: 'es', soy: 'estoy', estoy: 'soy', son: 'están', están: 'son', por: 'para', para: 'por', pero: 'sino', sino: 'pero', lo: 'le', le: 'lo', se: 'me', me: 'te', te: 'me', yo: 'tú', tú: 'tu', mi: 'mí', sí: 'si', si: 'sí', fue: 'era', era: 'fue', muy: 'mucho', mucho: 'muy', bien: 'bueno', bueno: 'bien' };
function addSpare(c) {
  const have = c.toks.map(t => t.toLowerCase()), opts = uniq(have.filter(t => SPARE[t] && !have.includes(SPARE[t])));
  if (!opts.length) return c;
  const t = any(opts), extra = SPARE[t];
  c.need = c.toks.length; c.spare = extra; c.toks = shuffle([...c.toks, extra]);
  return c;
}

let _WORD_EXS = null;
function buildWordExamples() {
  const best = Object.create(null), extra = Object.create(null);
  const addExtra = (id, ex) => {
    if (!id || !ex?.es || ex.es.length > 115) return;
    const arr = extra[id] ||= [], k = cleanText(ex.es);
    if (arr.length < 4 && !arr.some(e => cleanText(e.es) === k)) arr.push(ex);
  };
  const put = (id, es, en, match, source = '', fromStory = false) => {
    if (!id || !es || !en || !match) return;
    const bm = blankMatch(es, match); if (!bm) return;
    const item = { es, en, match: bm.exact, marked: bm.marked, q: bm.q, source, fromStory };
    addExtra(id, item);
    const prev = best[id];
    if (prev && prev.fromStory && !fromStory) return;
    if (prev && prev.fromStory === fromStory && prev.es.length <= es.length && prev.es.length <= 85) return;
    best[id] = item;
  };
  if (typeof STORIES !== 'undefined') for (const s of STORIES) for (const st of s.sentences) {
    for (const [n, tok] of lineWords(st.es).entries()) {
      const hit = lookupIn(tok, st.es, n, s);
      if (hit?.word && (LEVEL_IDX[s.level] - LEVEL_IDX[hit.word.level]) < 2) put(hit.word.id, st.es, st.en, tok, s.title, true);
    }
  }
  if (typeof PATTERNS !== 'undefined') for (const p of PATTERNS) for (const x of p.items) {
    let es = '', en = x.en || '';
    if (x.k === 'build') es = x.es.replace(/_/g, ' ');
    else if (x.k === 'gap' && en) { const m = x.es.match(/^(.*)\[(.+?)\](.*)$/); if (m) es = m[1] + m[2].split('/')[0] + m[3]; }
    else if (x.k === 'fix' && en) es = x.right;
    if (!es || !en || es.length < 12) continue;
    for (const [n, tok] of lineWords(es).entries()) {
      const hit = lookupIn(tok, es, n, null);
      if (hit?.word) { if (!best[hit.word.id]) put(hit.word.id, es, en, tok, '', false); else { const bm = blankMatch(es, tok); if (bm) addExtra(hit.word.id, { es, en, match: bm.exact, marked: bm.marked, q: bm.q, source: '', fromStory: false }); } }
    }
  }
  const sentLines = [];
  if (typeof BENDS !== 'undefined') for (const b of BENDS) for (const st of b.steps) sentLines.push([st.es, st.en]);
  if (typeof REALS !== 'undefined') for (const r of REALS) sentLines.push([r.real, r.en]);
  if (typeof REPLIES !== 'undefined') for (const r of REPLIES) { sentLines.push([r.hear.es, r.hear.en]); sentLines.push([r.good.es, r.good.en]); }
  for (const [es, en] of sentLines) {
    if (!es || !en || es.length < 10 || es.length > 95) continue;
    for (const [n, tok] of lineWords(es).entries()) {
      const hit = lookupIn(tok, es, n, null);
      if (hit?.word && (!extra[hit.word.id] || extra[hit.word.id].length < 4)) {
        const bm = blankMatch(es, tok);
        if (bm) addExtra(hit.word.id, { es, en, match: bm.exact, marked: bm.marked, q: bm.q, source: '', fromStory: false });
      }
    }
  }
  const cur = typeof CURATED_EXAMPLES !== 'undefined' ? CURATED_EXAMPLES : {};
  for (const w of WORDS) {
    const hit = cur[w.id] || cur[w.es];
    if (hit) { if (!best[w.id]) put(w.id, hit[0], hit[1], hit[2] || w.es, '', false); else { const bm = blankMatch(hit[0], hit[2] || w.es); if (bm) addExtra(w.id, { es: hit[0], en: hit[1], match: bm.exact, marked: bm.marked, q: bm.q, source: '', fromStory: false }); } }
  }
  const mine = typeof MEET !== 'undefined' ? MEET : {};
  const map = Object.create(null);
  for (const w of WORDS) {
    const m = mine[w.id] || mine[w.es], list = [];
    if (m) {
      const [marked, en] = m, at = marked.indexOf('*'), to = marked.indexOf('*', at + 1), es = marked.replace(/\*/g, '');
      if (at >= 0 && to > at) list.push({ es, en, match: marked.slice(at + 1, to), marked, q: marked.slice(0, at) + '___' + marked.slice(to + 1), source: '', fromStory: false, own: true });
    }
    if (best[w.id] && (!list.length || cleanText(best[w.id].es) !== cleanText(list[0].es))) list.push(best[w.id]);
    for (const ex of (extra[w.id] || [])) { if (list.length >= 4) break; if (!list.some(x => cleanText(x.es) === cleanText(ex.es))) list.push(ex); }
    if (list.length) map[w.id] = list;
  }
  return map;
}
function getWordExamples(w) { if (!w) return []; if (!_WORD_EXS) _WORD_EXS = buildWordExamples(); return _WORD_EXS[w.id] || []; }
function getWordExample(w) { return getWordExamples(w)[0] || null; }

const sentToks = es => es.replace(/[.?!…]+$/, '').trim().split(/\s+/);
const sentEnd = es => (es.match(/[.?!…]+$/) || [''])[0];
let _EX_POOL = null;
const exPool = () => _EX_POOL ??= uniq(WORDS.map(getWordExample).filter(e => e?.es && e.en)).filter((e, i, a) => a.findIndex(x => x.es === e.es) === i);
const _EX_KEYS = new Map();
const exKeys = e => { let k = _EX_KEYS.get(e); if (!k) _EX_KEYS.set(e, k = new Set(cleanText(e.es).split(' ').filter(t => t.length >= 3))); return k; };
function sentDecoys(w, ex) {
  const ok = e => e && e.es !== ex.es && cleanText(e.en) !== cleanText(ex.en);
  const mine = exKeys(ex), pool = exPool().filter(ok);
  const overlap = shuffle(pool.map(e => [e, [...exKeys(e)].filter(t => mine.has(t)).length]).filter(([, n]) => n > 0)).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([e]) => e);
  const near = shuffle(WORDS.filter(x => x !== w && x.theme === w.theme).map(getWordExample).filter(ok));
  return [...overlap, ...near.slice(0, 2), ...shuffle(pool).slice(0, 3)].map(e => e.en);
}

const chip = s => esc(s).replace(/^(el\/la|el|la|los|las)(?= )/, m => `<i class="chip ${{ el: 'm', la: 'f', los: 'm', las: 'f', 'el/la': 'mf' }[m] || 'm'}">${m}</i>`);
function wordCard(w, box = 0, { type = false, typeMore = false, audio = false, speak = false, tap = false, forceMode = '', exIdx = -1, cold = false } = {}) {
  const exs = getWordExamples(w);
  const ex = !exs.length ? null : exIdx >= 0 ? exs[exIdx % exs.length] : (cold || box >= 3) && exs.length >= 2 && !forceMode ? exs[1 + rnd(exs.length - 1)] : exs[0];
  const phrase = w.pos === 'p';
  const c = { key: 'w:' + w.id, src: { t: 'w', id: w.id }, kind: 'pick', say: sayOf(w), full: withArt(w) + (w.long && !SPOKEN_CLIPS.has(w.es) ? ` (${w.long})` : '') + (w.pl && w.pl !== '-' ? `, ${ART_PL[w.g] || 'los'} ${w.pl}` : ''), en: w.en, g: w.g, sub: '', example: ex };
  c.ev = `${withArt(w)} = ${w.en}`;
  const nWords = w.es.split(' ').length, open = w.es.includes('...');
  const canCloze = !!(ex?.q && ex.match && ex.match.length >= 2 && !phrase);
  const canTypeWord = type && !open && !w.long && (phrase ? nWords <= 3 && w.es.length <= 28 : nWords < 3);
  const canDictate = audio && canTypeWord;
  const canSpeakWord = speak && !w.long && !open;
  const own = phrase && !open && nWords >= 3 ? { es: w.es, en: w.en, marked: w.es } : null, good = ex?.es && ex.en ? ex : null;
  const sent = box <= 1 ? own || good : good || own, nToks = sent ? sentToks(sent.es).length : 0;
  const canBuild = !tap && nToks >= (sent === own ? 3 : 4) && nToks <= 10;
  const canHearSent = audio && !!sent && sent !== own && nToks >= 3;
  const canDictSent = audio && type && nToks >= 3 && nToks <= 8 && sent.es.length <= 65;
  const isNoun = !!ART[w.g] && w.g !== 'mf', canPl = !!w.pl && w.pl !== '-' && w.g !== 'p';

  let modes;
  if (box <= 0) modes = [canCloze && nToks >= 2 ? (looksEnglish(w) ? 'gap' : 'meet') : (looksEnglish(w) && !phrase ? 'en' : 'es')];
  else if (box === 1) modes = [...(canCloze ? ['cloze', 'cloze'] : []), ...(canBuild ? ['sbuild', 'sbuild'] : []), ...(canTypeWord ? ['type', ...(typeMore ? ['type'] : [])] : [])];
  else if (box === 2) modes = [...(canTypeWord ? ['type'] : canBuild ? [] : ['en']), ...(canCloze ? ['cloze', 'cloze', 'cloze'] : []), ...(canBuild ? ['sbuild', 'sbuild'] : []), ...(canHearSent ? ['shear', 'shear'] : canDictate ? ['dictate'] : []), ...(canSpeakWord ? ['speak'] : []), ...(isNoun ? ['art'] : []), ...(canPl ? ['pl'] : [])];
  else modes = [...(canCloze ? ['cloze', 'cloze', 'cloze'] : []), ...(canBuild ? ['sbuild', 'sbuild', 'sbuild'] : []), ...(canDictSent ? ['sdict', 'sdict'] : canHearSent ? ['shear', 'shear'] : []), ...(canTypeWord ? ['type'] : []), ...(canSpeakWord ? ['speak'] : []), ...(canPl ? ['pl'] : [])];
  if (!modes.length) modes = ['es'];
  const mode = forceMode || any(modes);
  c.mode = mode;
  if (!['art', 'pl'].includes(mode)) {
    c.lit = typeof literalOf === 'function' ? literalOf(w) : null;
    if (w.note && (typeof noteBeside !== 'function' || noteBeside(w.note, c.lit))) { c.why = typeof noteBeside === 'function' ? noteBeside(w.note, c.lit) : w.note; c.note = box < 2; }
    if (box <= 0 && c.lit && ['es', 'meet'].includes(mode)) c.guess = true;
  }
  if (mode === 'es') Object.assign(c, { ask: c.guess ? 'Word for word it says this. So what does it mean?' : 'What does it mean?', dir: 'es-en', q: withArt(w), opts: few(w.en, lookalikes(w, 'en')), a: w.en, contextEs: phrase ? '' : ex?.marked || '' });
  if (mode === 'meet') {
    const form = isNoun ? withArt(w) + (canPl ? `, ${ART_PL[w.g]} ${w.pl}` : '') : cleanText(ex.match) !== cleanText(w.es) ? withArt(w) : '';
    Object.assign(c, { ask: 'What does the marked word mean?', dir: 'es-en', q: ex.es, marked: ex.marked, sub: form ? chip(form) : '', opts: few(w.en, lookalikes(w, 'en')), a: w.en, say: ex.es, sent: true });
  }
  if (mode === 'gap') Object.assign(c, { ask: 'Complete the sentence', q: ex.q, sub: esc(ex.en), opts: few(ex.match, lookalikes(w, 'es', 4).filter(d => cleanText(d) !== cleanText(ex.match))), a: ex.match, full: ex.marked, say: ex.es, sent: true });
  if (mode === 'hear') Object.assign(c, { ask: 'Listen. What did you hear?', dir: 'es-en', q: '', hear: true, opts: few(w.en, lookalikes(w, 'en')), a: w.en });
  if (mode === 'en') Object.assign(c, { ask: 'Say it in Spanish', dir: 'en-es', q: w.en, opts: few(w.es, lookalikes(w, 'es')), a: w.es });
  if (mode === 'art') Object.assign(c, { ask: 'el, la or el*?', q: w.es, sub: esc(w.en), opts: w.g === 'fa' ? ['el', 'la', 'el*'] : ['el', 'la'], a: w.g === 'fa' ? 'el*' : ART[w.g] });
  if (mode === 'pl') {
    if (type && box >= 4) Object.assign(c, { kind: 'type', ask: 'Type the plural', q: withArt(w), sub: esc(w.en), a: [w.pl] });
    else Object.assign(c, { ask: 'Make it plural', q: withArt(w), sub: esc(w.en), opts: few(w.pl, pluralDecoys(w.es)), a: w.pl });
  }
  if (mode === 'type') {
    const same = (BY_POS[w.pos] || []).filter(x => x !== w && glosses(x).some(g => glosses(w).includes(g)));
    if (isNoun) Object.assign(c, { kind: 'type', ask: 'Type it in Spanish', dir: 'en-es', q: w.en, needArt: true, sub: 'with el or la', a: uniq([withArt(w), ...same.filter(x => ART[x.g] && x.g !== 'mf').map(withArt)]) });
    else Object.assign(c, { kind: 'type', ask: 'Type it in Spanish', dir: 'en-es', q: w.en, sub: phrase ? esc(nWords > 1 ? `${nWords} words, starts with “${w.es[0]}”` : `Starts with “${w.es[0]}”`) : '', a: uniq([w.es, ...same.map(x => x.es)]) });
  }
  if (mode === 'dictate') {
    const syms = (BY_POS[w.pos] || []).filter(x => x !== w && glosses(x).some(g => glosses(w).includes(g))).map(x => x.es);
    Object.assign(c, { kind: 'type', hear: true, ask: 'Listen and type what you hear', q: '', a: [w.es, ...syms], say: withArt(w) });
  }
  if (mode === 'speak') {
    const recall = box >= 3;
    Object.assign(c, { kind: 'speak', ask: recall ? 'Say it in Spanish' : 'Read it aloud', dir: recall ? 'en-es' : '', q: recall ? w.en : withArt(w), sub: recall ? (ex ? esc(ex.en) : '') : esc(w.en), a: uniq([withArt(w), w.es]), say: withArt(w) });
  }
  if (mode === 'sbuild') {
    const toks = sentToks(sent.es);
    Object.assign(c, { kind: 'build', ask: 'Build the sentence', dir: 'en-es', q: sent.en, toks: shuffle(toks), end: sentEnd(sent.es), a: [toks.join(' ')], full: sent.marked, ev: `${sent.es} = ${sent.en}`, say: sent.es, sub: '', sent: true });
    if (box >= 2) addSpare(c);
  }
  if (mode === 'shear') Object.assign(c, { ask: 'Listen. What does it mean?', dir: 'es-en', q: '', hear: true, opts: few(sent.en, sentDecoys(w, sent)), a: sent.en, full: sent.marked, ev: `${sent.es} = ${sent.en}`, say: sent.es, en: sent.en, sent: true });
  if (mode === 'sdict') Object.assign(c, { kind: 'type', hear: true, ask: 'Listen and type the sentence', q: '', a: [sent.es], full: sent.marked, ev: `${sent.es} = ${sent.en}`, say: sent.es, en: sent.en, sent: true });
  if (mode === 'cloze') {
    if (canCloze) {
      const target = ex.match, inflected = cleanText(target) !== cleanText(w.es), hintParts = [esc(ex.en)];
      if (inflected) hintParts.push(`(${esc(withArt(w))})`);
      const decoys = lookalikes(w, 'es', 4).filter(d => cleanText(d) !== cleanText(target));
      if (type) Object.assign(c, { kind: 'type', ask: 'Use it in the sentence', q: ex.q, sub: hintParts.join(' · '), a: uniq([target, ...(inflected ? [] : [w.es])]), full: ex.marked, say: ex.es });
      else Object.assign(c, { kind: 'pick', ask: 'Complete the sentence', q: ex.q, sub: hintParts.join(' · '), opts: few(target, decoys), a: target, full: ex.marked, say: ex.es });
    } else Object.assign(c, { ask: 'Say it in Spanish', dir: 'en-es', q: w.en, opts: few(w.es, lookalikes(w, 'es')), a: w.es });
  }
  return c;
}

/* ---------- Curriculum Gating & CRDT Merge ---------- */
function levelWordStats(state, lv) {
  const list = WORDS.filter(w => w.level === lv);
  const knownCount = list.filter(w => (state.w?.[w.id]?.[0] ?? 0) >= 3).length;
  const metCount = list.filter(w => !!state.w?.[w.id]).length;
  const required = Math.max(1, Math.min(WORD_GATE_CAP, Math.ceil(list.length * WORD_GATE_RATIO)));
  return { level: lv, total: list.length, known: knownCount, met: metCount, required, unlocked: !list.length || knownCount >= required };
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
  const maxLvIdx = maxUnlockedLevelIdx(state), skipShifts = decoderDone(state);
  let blockedCandidate = null;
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
    const prevLv = LEVEL_ORDER[Math.max(0, (LEVEL_IDX[blockedCandidate.level] ?? 1) - 1)], st = levelWordStats(state, prevLv);
    return { id: null, blockedBy: { nextLevel: blockedCandidate.level, prevLevel: prevLv, known: st.known, required: st.required, total: st.total } };
  }
  return { id: null, blockedBy: null };
}
function nextUnseenWords(state, limit = 8) { return WORDS.filter(w => !state.w?.[w.id]).slice(0, limit); }

function ensureDevSlot(state, devId) {
  state.dev ||= {};
  const d = state.dev[devId] ||= { ans: 0, ok: 0, xp: 0, printOk: 0, days: {}, newDays: {}, strands: {}, p: {}, conf: {} };
  d.days ||= {}; d.newDays ||= {}; d.strands ||= {}; d.p ||= {}; d.conf ||= {};
  return d;
}
function hydrateBaseDev(state) {
  state.dev ||= {};
  let sumAns = 0, sumOk = 0, sumXp = 0, sumPrintOk = 0;
  for (const d of Object.values(state.dev)) { sumAns += d.ans || 0; sumOk += d.ok || 0; sumXp += d.xp || 0; sumPrintOk += d.printOk || 0; }
  const remAns = Math.max(0, (state.ans || 0) - sumAns), remOk = Math.max(0, (state.ok || 0) - sumOk), remXp = Math.max(0, (state.xp || 0) - sumXp);
  const remPrint = Math.max(0, ((Array.isArray(state.posters) ? state.posters.length : 0) * 20 + (state.fill || 0)) - sumPrintOk);
  if (remAns || remOk || remXp || remPrint) { const b = ensureDevSlot(state, '_base'); b.ans += remAns; b.ok += remOk; b.xp += remXp; b.printOk += remPrint; }
  for (const [day, cnt] of Object.entries(state.days || {})) { let s = 0; for (const d of Object.values(state.dev)) s += d.days?.[day] || 0; if (cnt > s) { const b = ensureDevSlot(state, '_base'); b.days[day] = (b.days[day] || 0) + (cnt - s); } }
  for (const [day, cnt] of Object.entries(state.newDays || {})) { let s = 0; for (const d of Object.values(state.dev)) s += d.newDays?.[day] || 0; if (cnt > s) { const b = ensureDevSlot(state, '_base'); b.newDays[day] = (b.newDays[day] || 0) + (cnt - s); } }
  for (const [wk, obj] of Object.entries(state.strands || {})) if (obj && typeof obj === 'object') for (const ax of ['l', 'i', 'o', 'f']) { let s = 0; for (const d of Object.values(state.dev)) s += d.strands?.[wk]?.[ax] || 0; if ((obj[ax] || 0) > s) { const b = ensureDevSlot(state, '_base'); b.strands[wk] ||= { l: 0, i: 0, o: 0, f: 0 }; b.strands[wk][ax] = Math.round(((b.strands[wk][ax] || 0) + (obj[ax] - s)) * 2) / 2; } }
  for (const [pid, ps] of Object.entries(state.p || {})) { let sn = 0, sok = 0; for (const d of Object.values(state.dev)) { sn += d.p?.[pid]?.n || 0; sok += d.p?.[pid]?.ok || 0; } if ((ps.n || 0) > sn || (ps.ok || 0) > sok) { const b = ensureDevSlot(state, '_base'); b.p[pid] ||= { n: 0, ok: 0 }; b.p[pid].n += Math.max(0, (ps.n || 0) - sn); b.p[pid].ok += Math.max(0, (ps.ok || 0) - sok); } }
  for (const [tag, cf] of Object.entries(state.conf || {})) { let sn = 0, sm = 0; for (const d of Object.values(state.dev)) { sn += d.conf?.[tag]?.n || 0; sm += d.conf?.[tag]?.miss || 0; } if ((cf.n || 0) > sn || (cf.miss || 0) > sm) { const b = ensureDevSlot(state, '_base'); b.conf[tag] ||= { n: 0, miss: 0 }; b.conf[tag].n += Math.max(0, (cf.n || 0) - sn); b.conf[tag].miss += Math.max(0, (cf.miss || 0) - sm); } }
  return state;
}
function mergeSentences(s, a, b) {
  const keys = k => new Set([...Object.keys(a[k] || {}), ...Object.keys(b[k] || {})]);
  s.s = {}; s.own = {}; s.made = {}; s.books = {};
  for (const k of keys('s')) { const x = a.s?.[k], y = b.s?.[k], late = !x ? y : !y ? x : (y[2] || 0) > (x[2] || 0) ? y : x, out = [...late]; if (x && y) { out[3] = Math.max(x[3] || 0, y[3] || 0); const seen = Math.max(x[6] || 0, y[6] || 0); if (seen) out[6] = seen; } s.s[k] = out; }
  for (const k of keys('own')) { const x = a.own?.[k], y = b.own?.[k]; s.own[k] = { ...(!x ? y : !y ? x : y.gone ? y : x) }; }
  for (const k of keys('made')) s.made[k] = Math.max(a.made?.[k] || 0, b.made?.[k] || 0);
  for (const k of keys('books')) { const x = a.books?.[k] || [0, 0, 0], y = b.books?.[k] || [0, 0, 0], late = (y[1] || 0) > (x[1] || 0) ? y : x; s.books[k] = [late[0] || 0, late[1] || 0, Math.max(x[2] || 0, y[2] || 0)]; }
}
function mergeStates(aRaw, bRaw) {
  const clone = o => JSON.parse(JSON.stringify(o || {}));
  const a = hydrateBaseDev(clone(aRaw)), b = hydrateBaseDev(clone(bRaw));
  const lead = (a.ans || 0) > (b.ans || 0) || ((a.ans || 0) === (b.ans || 0) && (a.at || 0) >= (b.at || 0)) ? a : b;
  const s = clone(lead);
  s.at = Math.max(a.at || 0, b.at || 0); s.best = Math.max(a.best || 0, b.best || 0); s.combo = (a.at || 0) >= (b.at || 0) ? (a.combo || 0) : (b.combo || 0);
  s.dev = {};
  for (const id of new Set([...Object.keys(a.dev || {}), ...Object.keys(b.dev || {})])) {
    const da = a.dev?.[id] || {}, db = b.dev?.[id] || {};
    const out = { ans: Math.max(da.ans || 0, db.ans || 0), ok: Math.max(da.ok || 0, db.ok || 0), xp: Math.max(da.xp || 0, db.xp || 0), printOk: Math.max(da.printOk || 0, db.printOk || 0), days: {}, newDays: {}, strands: {}, p: {}, conf: {} };
    for (const dk of new Set([...Object.keys(da.days || {}), ...Object.keys(db.days || {})])) out.days[dk] = Math.max(da.days?.[dk] || 0, db.days?.[dk] || 0);
    for (const dk of new Set([...Object.keys(da.newDays || {}), ...Object.keys(db.newDays || {})])) out.newDays[dk] = Math.max(da.newDays?.[dk] || 0, db.newDays?.[dk] || 0);
    for (const wk of new Set([...Object.keys(da.strands || {}), ...Object.keys(db.strands || {})])) { const sa = da.strands?.[wk] || {}, sb = db.strands?.[wk] || {}; out.strands[wk] = { l: Math.max(sa.l || 0, sb.l || 0), i: Math.max(sa.i || 0, sb.i || 0), o: Math.max(sa.o || 0, sb.o || 0), f: Math.max(sa.f || 0, sb.f || 0) }; }
    for (const pid of new Set([...Object.keys(da.p || {}), ...Object.keys(db.p || {})])) out.p[pid] = { n: Math.max(da.p?.[pid]?.n || 0, db.p?.[pid]?.n || 0), ok: Math.max(da.p?.[pid]?.ok || 0, db.p?.[pid]?.ok || 0) };
    for (const tag of new Set([...Object.keys(da.conf || {}), ...Object.keys(db.conf || {})])) out.conf[tag] = { n: Math.max(da.conf?.[tag]?.n || 0, db.conf?.[tag]?.n || 0), miss: Math.max(da.conf?.[tag]?.miss || 0, db.conf?.[tag]?.miss || 0) };
    s.dev[id] = out;
  }
  let totAns = 0, totOk = 0, totXp = 0, totPrintOk = 0;
  const totDays = {}, totNewDays = {}, totStrands = {}, totP = {}, totConf = {};
  for (const d of Object.values(s.dev)) {
    totAns += d.ans; totOk += d.ok; totXp += d.xp; totPrintOk += d.printOk;
    for (const [k, v] of Object.entries(d.days)) totDays[k] = (totDays[k] || 0) + v;
    for (const [k, v] of Object.entries(d.newDays)) totNewDays[k] = (totNewDays[k] || 0) + v;
    for (const [wk, st] of Object.entries(d.strands || {})) { totStrands[wk] ||= { l: 0, i: 0, o: 0, f: 0 }; for (const ax of ['l', 'i', 'o', 'f']) totStrands[wk][ax] = Math.round((totStrands[wk][ax] + (st?.[ax] || 0)) * 2) / 2; }
    for (const [pid, pv] of Object.entries(d.p)) { totP[pid] ||= { n: 0, ok: 0 }; totP[pid].n += pv.n; totP[pid].ok += pv.ok; }
    for (const [tag, cv] of Object.entries(d.conf)) { totConf[tag] ||= { n: 0, miss: 0 }; totConf[tag].n += cv.n; totConf[tag].miss += cv.miss; }
  }
  s.ans = Math.max(totAns, a.ans || 0, b.ans || 0); s.ok = Math.max(totOk, a.ok || 0, b.ok || 0); s.xp = Math.max(totXp, a.xp || 0, b.xp || 0);
  s.days = totDays; s.newDays = totNewDays; s.conf = totConf;
  const finishedPrints = Math.floor(totPrintOk / 20), basePosters = (a.posters?.length || 0) >= (b.posters?.length || 0) ? (a.posters || []) : (b.posters || []), posters = [...basePosters];
  while (posters.length < finishedPrints) posters.push(posters.length % 6 + 1);
  s.posters = posters.slice(-400); s.seed = Math.max(a.seed || 1, b.seed || 1, posters.length + 1); s.fill = totPrintOk % 20;
  s.p = {};
  for (const pid of new Set([...Object.keys(a.p || {}), ...Object.keys(b.p || {})])) {
    const pa = a.p?.[pid], pb = b.p?.[pid], latest = !pa ? pb : !pb ? pa : ((pa.t || 0) >= (pb.t || 0) ? pa : pb);
    s.p[pid] = { ...latest, n: Math.max(totP[pid]?.n || 0, pa?.n || 0, pb?.n || 0), ok: Math.max(totP[pid]?.ok || 0, pa?.ok || 0, pb?.ok || 0), c: pa?.c && pb?.c ? Math.min(pa.c, pb.c) : (pa?.c || pb?.c || 0) };
  }
  s.w = {};
  for (const wid of new Set([...Object.keys(a.w || {}), ...Object.keys(b.w || {})])) {
    const wa = a.w?.[wid], wb = b.w?.[wid];
    if (!wa) s.w[wid] = [...wb]; else if (!wb) s.w[wid] = [...wa];
    else { const base = wb[2] > wa[2] || (wb[2] === wa[2] && wb[0] > wa[0]) ? wb : wa; s.w[wid] = [...base]; const mx = Math.max(wa[3] || 0, wb[3] || 0); if (mx) s.w[wid][3] = mx; }
  }
  mergeSentences(s, a, b);
  s.stage = (b.stageAt || 0) > (a.stageAt || 0) ? (b.stage || 1) : (a.stageAt || 0) > (b.stageAt || 0) ? (a.stage || 1) : Math.max(a.stage || 1, b.stage || 1);
  s.stageAt = Math.max(a.stageAt || 0, b.stageAt || 0);
  s.transfer = (b.transfer?.at || 0) > (a.transfer?.at || 0) ? b.transfer : a.transfer;
  const byAt = new Map(); for (const c of [...(a.checkups || []), ...(b.checkups || [])]) if (c?.at) byAt.set(c.at, c);
  s.checkups = [...byAt.values()].sort((x, y) => x.at - y.at).slice(-40);
  s.strands = {}; for (const k of Object.keys(totStrands).sort().slice(-16)) s.strands[k] = totStrands[k];
  s.fluency = { bestWpm: Math.max(a.fluency?.bestWpm || 0, b.fluency?.bestWpm || 0), runs: Math.max(a.fluency?.runs || 0, b.fluency?.runs || 0), lastAt: Math.max(a.fluency?.lastAt || 0, b.fluency?.lastAt || 0) };
  const late = (a.at || 0) >= (b.at || 0) ? a : b;
  s.fit = late.fit ?? 1; s.rw = late.rw ?? ''; s.ink = late.ink ?? 0; s.v = 5;
  s.pairs = {}; for (const k of new Set([...Object.keys(a.pairs || {}), ...Object.keys(b.pairs || {})])) s.pairs[k] = Math.max(a.pairs?.[k] || 0, b.pairs?.[k] || 0);
  s.pb = {}; for (const k of new Set([...Object.keys(a.pb || {}), ...Object.keys(b.pb || {})])) { const ba = a.pb?.[k], bb = b.pb?.[k]; s.pb[k] = !ba ? bb : !bb ? ba : (ba.s >= bb.s ? ba : bb); }
  s.stories = {}; for (const k of new Set([...Object.keys(a.stories || {}), ...Object.keys(b.stories || {})])) { const sa = a.stories?.[k], sb = b.stories?.[k]; s.stories[k] = !sa ? { ...sb } : !sb ? { ...sa } : { done: !!(sa.done || sb.done), score: Math.max(sa.score || 0, sb.score || 0) }; }
  s.lessons = {}; for (const k of new Set([...Object.keys(a.lessons || {}), ...Object.keys(b.lessons || {})])) { const la = a.lessons?.[k], lb = b.lessons?.[k]; s.lessons[k] = !la ? { ...lb } : !lb ? { ...la } : { done: !!(la.done || lb.done), at: Math.max(la.at || 0, lb.at || 0), ok: Math.max(la.ok || 0, lb.ok || 0) }; }
  s.set = { ...late.set }; s.focus = a.focus || ''; s.mode = a.mode || 'daily';
  return s;
}

/* ---------- Spanish Function Words & Dictionary Lookup ---------- */
const FUNC_WORDS = {
  el: ['el', '', 'the (masc.) / he (él)'], la: ['la', '', 'the (fem.) / her, it (obj.)'], los: ['los', '', 'the (masc. pl.) / them'], las: ['las', '', 'the (fem. pl.) / them'], lo: ['lo', '', 'it (m.) / the (neuter)'],
  un: ['un', '', 'a, an (masc.)'], una: ['una', '', 'a, an (fem.)'], unos: ['unos', '', 'some (masc. pl.)'], unas: ['unas', '', 'some (fem. pl.)'],
  al: ['a + el', '', 'to the (contraction)'], del: ['de + el', '', 'of/from the (contraction)'],
  yo: ['yo', '', 'I'], tú: ['tú', '', 'you (informal)'], vos: ['vos', '', 'you (LatAm voseo)'], usted: ['usted', '', 'you (formal)'], ustedes: ['ustedes', '', 'you all (LatAm)'],
  él: ['él', '', 'he'], ella: ['ella', '', 'she'], nosotros: ['nosotros', '', 'we'], nosotras: ['nosotras', '', 'we (fem.)'], ellos: ['ellos', '', 'they'], ellas: ['ellas', '', 'they (fem.)'],
  me: ['me', '', 'me / myself'], te: ['te', '', 'you / yourself'], se: ['se', '', 'oneself / him, her, them (before lo/la)'], le: ['le', '', 'to him/her/you (ud.)'], les: ['les', '', 'to them/you all'], nos: ['nos', '', 'us / ourselves'],
  mi: ['mi', '', 'my'], mis: ['mis', '', 'my (pl.)'], tu: ['tu', '', 'your'], tus: ['tus', '', 'your (pl.)'], su: ['su', '', 'his/her/your/their'], sus: ['sus', '', 'his/her/your/their (pl.)'], nuestro: ['nuestro', '', 'our'], nuestra: ['nuestra', '', 'our (fem.)'], mí: ['mí', '', 'me (after prep.)'], ti: ['ti', '', 'you (after prep.)'],
  este: ['este', '', 'this (m.)'], esta: ['esta', '', 'this (f.)'], estos: ['estos', '', 'these (m.)'], estas: ['estas', '', 'these (f.)'], esto: ['esto', '', 'this (idea)'], ese: ['ese', '', 'that (m.)'], esa: ['esa', '', 'that (f.)'], esos: ['esos', '', 'those (m.)'], esas: ['esas', '', 'those (f.)'], eso: ['eso', '', 'that (idea)'], aquel: ['aquel', '', 'that over there'],
  y: ['y', '', 'and'], e: ['e', '', 'and (before i-/hi-)'], o: ['o', '', 'or'], u: ['u', '', 'or (before o-/ho-)'], pero: ['pero', '', 'but'], sino: ['sino', '', 'but rather'], ni: ['ni', '', 'neither, nor'], que: ['que', '', 'that, which, than'], qué: ['qué', '', 'what'],
  quien: ['quien', '', 'who (relative)'], quién: ['quién', '', 'who?'], cual: ['cual', '', 'which'], cuál: ['cuál', '', 'which?'], cuyo: ['cuyo', '', 'whose'], como: ['como', '', 'as, like'], cómo: ['cómo', '', 'how?'], cuando: ['cuando', '', 'when'], cuándo: ['cuándo', '', 'when?'], donde: ['donde', '', 'where'], dónde: ['dónde', '', 'where?'], porque: ['porque', '', 'because'], porqué: ['porqué', '', 'reason (noun)'],
  de: ['de', '', 'of, from'], a: ['a', '', 'to, at, personal a'], en: ['en', '', 'in, on, at'], con: ['con', '', 'with'], sin: ['sin', '', 'without'], por: ['por', '', 'by, through, for (cause/exchange)'], para: ['para', '', 'for (purpose/destination/deadline)'],
  sobre: ['sobre', '', 'on, about'], entre: ['entre', '', 'between, among'], hasta: ['hasta', '', 'until, even'], hacia: ['hacia', '', 'towards'], desde: ['desde', '', 'since, from'], según: ['según', '', 'according to'], contra: ['contra', '', 'against'], bajo: ['bajo', '', 'under'], tras: ['tras', '', 'after, behind'], ante: ['ante', '', 'before, facing'], mediante: ['mediante', '', 'by means of'], durante: ['durante', '', 'during'], conmigo: ['conmigo', '', 'with me'], contigo: ['contigo', '', 'with you'],
  no: ['no', '', 'no, not'], sí: ['sí', '', 'yes / oneself (prep.)'], si: ['si', '', 'if, whether'], muy: ['muy', '', 'very'], más: ['más', '', 'more'], menos: ['menos', '', 'less'], tan: ['tan', '', 'so, as'], ya: ['ya', '', 'already, now'], aún: ['aún', '', 'still, yet'], aun: ['aun', '', 'even'], también: ['también', '', 'also, too'], tampoco: ['tampoco', '', 'neither'], siempre: ['siempre', '', 'always'], nunca: ['nunca', '', 'never'], jamás: ['jamás', '', 'never ever'],
  aquí: ['aquí', '', 'here'], acá: ['acá', '', 'over here'], allí: ['allí', '', 'there'], allá: ['allá', '', 'over there'], hoy: ['hoy', '', 'today'], ayer: ['ayer', '', 'yesterday'], mañana: ['mañana', '', 'tomorrow / morning'], ahora: ['ahora', '', 'now'], ahorita: ['ahorita', '', 'right now / soon [LatAm]'], luego: ['luego', '', 'then, later'], después: ['después', '', 'after, later'], antes: ['antes', '', 'before'], mientras: ['mientras', '', 'while'], aunque: ['aunque', '', 'although, even if'], pues: ['pues', '', 'well, then'], entonces: ['entonces', '', 'then, so'], además: ['además', '', 'besides, moreover'], ojalá: ['ojalá', '', 'I hope, hopefully'], quizá: ['quizá', '', 'maybe'], quizás: ['quizás', '', 'maybe'],
  todo: ['todo', '', 'all, everything'], toda: ['toda', '', 'all, every (f.)'], todos: ['todos', '', 'everyone, all'], todas: ['todas', '', 'all (f.)'], nada: ['nada', '', 'nothing'], nadie: ['nadie', '', 'nobody'], algo: ['algo', '', 'something'], alguien: ['alguien', '', 'someone'],
  algún: ['algún', '', 'some, any (masc. sg.)'], alguna: ['alguna', '', 'some, any (fem. sg.)'], algunos: ['algunos', '', 'some (m. pl.)'], algunas: ['algunas', '', 'some (f. pl.)'], ningún: ['ningún', '', 'no, none (masc. sg.)'], ninguna: ['ninguna', '', 'no, none (fem. sg.)'], cualquier: ['cualquier', '', 'any'], cualquiera: ['cualquiera', '', 'anyone, whichever'],
  mucho: ['mucho', '', 'a lot, much'], poco: ['poco', '', 'little, few'], tanto: ['tanto', '', 'so much'], tanta: ['tanta', '', 'so much (f.)'], tantos: ['tantos', '', 'so many'], tantas: ['tantas', '', 'so many (f.)'], otro: ['otro', '', 'other, another'], otra: ['otra', '', 'other, another (f.)'], otros: ['otros', '', 'other (m. pl.)'], otras: ['otras', '', 'other (f. pl.)'], mismo: ['mismo', '', 'same, self'], misma: ['misma', '', 'same, self (f.)'], mismos: ['mismos', '', 'same (m. pl.)'], mismas: ['mismas', '', 'same (f. pl.)'], cada: ['cada', '', 'each, every'], bien: ['bien', '', 'well, good'], mal: ['mal', '', 'badly / bad (before m. sg.)'], buen: ['bueno', '', 'good (before m. sg.)'], gran: ['grande', '', 'great (before sg.)'], primer: ['primero', '', 'first (before m. sg.)'], tercer: ['tercero', '', 'third (before m. sg.)'],
  alrededor: ['alrededor', '', 'around'], detrás: ['detrás', '', 'behind'], encima: ['encima', '', 'on top, above'], adentro: ['adentro', '', 'inside'], afuera: ['afuera', '', 'outside'], atrás: ['atrás', '', 'back, behind'], adelante: ['adelante', '', 'forward, ahead'], adónde: ['adónde', '', 'where to?'], así: ['así', '', 'like this, thus'], recién: ['recién', '', 'just, recently'], mas: ['mas', '', 'but (literary)'], consigo: ['consigo', '', 'with oneself / him / her'], cuya: ['cuyo', '', 'whose (f.)'], cuyos: ['cuyo', '', 'whose (m. pl.)'], cuyas: ['cuyo', '', 'whose (f. pl.)'], quienes: ['quien', '', 'who (pl.)'], cuánto: ['cuánto', '', 'how much?'], cuánta: ['cuánta', '', 'how much? (f.)'], cuántos: ['cuántos', '', 'how many?'], cuántas: ['cuántas', '', 'how many? (f.)'],
  casi: ['casi', '', 'almost'], solo: ['solo', '', 'only / alone'], sólo: ['solo', '', 'only'], medio: ['medio', '', 'half / middle'], media: ['media', '', 'half (f.)'], propio: ['propio', '', 'own'], propia: ['propia', '', 'own (f.)'], junto: ['junto', '', 'together / next to'], junta: ['junta', '', 'together (f.)'], juntos: ['juntos', '', 'together (pl.)'], juntas: ['juntas', '', 'together (f. pl.)'], favor: ['favor', '', 'favor (por favor = please)'], dicho: ['decir', '', 'said / told (participle)'], hay: ['haber', '', 'there is / there are'],
  es: ['ser', '', 'is (essence)'], soy: ['ser', '', 'I am'], eres: ['ser', '', 'you are'], sos: ['ser', '', 'you are (vos)'], somos: ['ser', '', 'we are'], son: ['ser', '', 'are / they are'], fue: ['ser/ir', '', 'was / went'], era: ['ser', '', 'was (ongoing)'], sea: ['ser', '', 'be (subj.)'],
  está: ['estar', '', 'is (state/place)'], estoy: ['estar', '', 'I am'], estás: ['estar', '', 'you are'], están: ['estar', '', 'are / they are'], estamos: ['estar', '', 'we are'],
  va: ['ir', '', 'goes'], voy: ['ir', '', 'I go'], vas: ['ir', '', 'you go'], vamos: ['ir', '', 'we go / let’s go'], van: ['ir', '', 'they go'], iba: ['ir', '', 'used to go'],
  he: ['haber', '', 'I have (aux.)'], has: ['haber', '', 'you have (aux.)'], ha: ['haber', '', 'has (aux.)'], hemos: ['haber', '', 'we have (aux.)'], han: ['haber', '', 'they have (aux.)'], había: ['haber', '', 'had / there was'], hubo: ['haber', '', 'there was (event)'],
  deme: ['dar', '', 'give me (usted)'], dame: ['dar', '', 'give me (tú)'], dime: ['decir', '', 'tell me'], ponle: ['poner', '', 'put on it / add'], órale: ['órale', '', 'alright / come on [MX]'], uy: ['uy', '', 'oh / whoa'], ay: ['ay', '', 'oh / ouch'],
};

const VERB_FORMS = (() => {
  const m = Object.create(null);
  const put = (form, inf, en) => { const k = String(form || '').toLowerCase().trim(); if (!k || k.includes(' ') || k === '—' || m[k]) return; m[k] = [inf, en]; };
  const addStrong = sg => {
    const inf = sg.inf, en = sg.en, kind = inf.slice(-2);
    put(inf, inf, en); put(sg.stem, inf, en); put(sg.pret, inf, en); put(sg.part, inf, en); put(sg.fut, inf, en); put(sg.subj, inf, en);
    const bs = sg.stem.slice(0, -1);
    if (bs.length >= 2) {
      put(bs + 'o', inf, en); put(bs + (kind === 'ar' ? 'as' : 'es'), inf, en); put(bs + (kind === 'ar' ? 'an' : 'en'), inf, en);
      if (kind === 'ar') put(bs + 'a', inf, en); else put(bs + 'e', inf, en);
    }
    const ss = sg.subj.slice(0, -1);
    if (ss.length >= 2) {
      const se = kind === 'ar' ? 'e' : 'a';
      for (const end of [se, se + 's', se + 'n']) put(ss + end, inf, en);
    }
    const v = conjugateFull(inf);
    put(v.vos, inf, en); put(v.gerund, inf, en);
    for (const arr of [v.present, v.preterite, v.imperfect, v.future, v.conditional, v.subjPres, v.subjImp, v.impAff]) for (const f of arr) put(f, inf, en);
  };
  const all = uniq([...Object.keys(SPECIAL_ES), ...REG_AR.map(v => v[0]), ...REG_ER.map(v => v[0]), ...REG_IR.map(v => v[0])]);
  for (const inf of all) {
    const v = conjugateFull(inf);
    put(inf, inf, v.en); put(v.vos, inf, v.en); put(v.participle, inf, v.en); put(v.gerund, inf, v.en);
    for (const arr of [v.present, v.preterite, v.imperfect, v.future, v.conditional, v.subjPres, v.subjImp, v.impAff]) for (const f of arr) put(f, inf, v.en);
  }
  if (typeof STRONG_ES !== 'undefined') for (const sg of STRONG_ES) addStrong(sg);
  if (typeof WORDS !== 'undefined') for (const w of WORDS) {
    const inf = w.es.toLowerCase().trim();
    if (w.pos === 'v' && /^[a-záéíóúüñ]+(ar|er|ir)$/.test(inf)) {
      const v = conjugateReg(inf, inf.slice(-2));
      put(inf, inf, w.en); put(v.vos, inf, w.en); put(v.participle, inf, w.en); put(v.gerund, inf, w.en);
      for (const arr of [v.present, v.preterite, v.imperfect, v.future, v.conditional, v.subjPres, v.subjImp, v.impAff]) for (const f of arr) put(f, inf, w.en);
    }
  }
  return m;
})();

const wordIndex = keep => {
  const m = Object.create(null);
  for (const w of Object.values(WORD)) {
    if (!keep(w)) continue;
    const k = w.es.toLowerCase();
    if (!m[k]) m[k] = w;
    if (w.pl && w.pl !== '-' && !m[w.pl.toLowerCase()]) m[w.pl.toLowerCase()] = w;
  }
  return m;
};
const WORD_BY_LC = wordIndex(() => true), NOUN_BY_LC = wordIndex(w => w.pos === 'n'), OTHER_BY_LC = wordIndex(w => w.pos !== 'n');
const WORD_BY_FOLD = (() => { const m = Object.create(null); for (const [k, w] of Object.entries(WORD_BY_LC)) { const fk = stripVowels(k); if (!m[fk]) m[fk] = w; } return m; })();
const NUM_BY_WORD = (() => { const m = Object.create(null); for (let i = 0; i <= 100; i++) m[numES(i)] = String(i); for (const [w, n] of [['doscientos', '200'], ['trescientos', '300'], ['cuatrocientos', '400'], ['quinientos', '500'], ['seiscientos', '600'], ['setecientos', '700'], ['ochocientos', '800'], ['novecientos', '900'], ['mil', '1000']]) m[w] = n; return m; })();

function lookupWord(raw, story) {
  const clean = String(raw || '').trim(); if (!clean) return null;
  const lc = clean.toLowerCase();
  if (story?.vocab) {
    const sk = story.vocab[clean] ? clean : Object.keys(story.vocab).find(k => k.toLowerCase() === lc);
    if (sk) { const [base, g, en] = story.vocab[sk]; return { base, g: g === 'r' ? 'm' : g === 'e' ? 'f' : g, en, word: WORD_BY_LC[base.replace(/^(el\/la|el|la|los|las) /i, '').toLowerCase()] || null }; }
  }
  if (FUNC_WORDS[lc]) { const [base, g, en] = FUNC_WORDS[lc]; return { base, g, en, word: OTHER_BY_LC[lc] || WORD_BY_LC[base] || null }; }
  const exact = WORD_BY_LC[lc];
  if (exact) return { base: withArt(exact), g: exact.g, en: exact.en, word: exact };
  if (NUM_BY_WORD[lc]) return { base: clean, g: '', en: NUM_BY_WORD[lc], word: null };
  const vf = VERB_FORMS[lc];
  if (vf) { const dw = OTHER_BY_LC[vf[0]] || null; return { base: vf[0], g: '', en: dw ? dw.en : vf[1], word: dw }; }
  if (story?.cast && story.cast[clean]) return { base: clean, g: story.cast[clean][0], en: story.cast[clean][1] || 'character', word: null };
  if (lc.length >= 4) {
    const cands = [
      lc.replace(/ces$/, 'z'), lc.replace(/es$/, ''), lc.replace(/s$/, ''),
      lc.replace(/a$/, 'o'), lc.replace(/as$/, 'o'), lc.replace(/os$/, 'o'),
      stripVowels(lc).replace(/es$/, ''), stripVowels(lc).replace(/s$/, ''),
    ];
    for (const cand of cands) {
      const w = WORD_BY_LC[cand] || WORD_BY_FOLD[cand];
      if (w) return { base: withArt(w), g: w.g, en: w.en, word: w };
    }
    if (lc.endsWith('mente') && lc.length >= 8) {
      const adj = lc.slice(0, -5);
      for (const c of [adj, adj.replace(/a$/, 'o'), stripVowels(adj), stripVowels(adj.replace(/a$/, 'o'))]) {
        const w = WORD_BY_LC[c] || WORD_BY_FOLD[c];
        if (w) return { base: lc, g: '', en: w.en + ' (-ly)', word: w };
      }
    }
    for (const [rx, rep] of [[/ísim[oa]s?$/, 'o'], [/ísim[oa]s?$/, 'e'], [/ísim[oa]s?$/, ''], [/cit[oa]s?$/, ''], [/it[oa]s?$/, 'o'], [/it[oa]s?$/, 'a'], [/it[oa]s?$/, 'e'], [/it[oa]s?$/, '']]) {
      if (rx.test(lc) && lc.length >= 6) {
        const st = lc.replace(rx, rep);
        const w = WORD_BY_LC[st] || WORD_BY_FOLD[stripVowels(st)];
        if (w) return { base: withArt(w), g: w.g, en: (rx.source.includes('ísim') ? 'very ' : 'little / warm ') + w.en, word: w };
      }
    }
    const noClitic = lc.replace(/(melo|mela|telo|tela|selo|sela|selos|selas|me|te|se|le|les|lo|la|los|las|nos)$/, '');
    if (noClitic.length >= 3 && noClitic !== lc) {
      const ncFold = stripVowels(noClitic);
      const hit = VERB_FORMS[noClitic] || VERB_FORMS[ncFold];
      if (hit) return { base: hit[0], g: '', en: hit[1], word: OTHER_BY_LC[hit[0]] || null };
      if (WORD_BY_LC[noClitic] || WORD_BY_FOLD[ncFold]) { const w = WORD_BY_LC[noClitic] || WORD_BY_FOLD[ncFold]; return { base: w.es, g: '', en: w.en, word: w }; }
    }
    for (const suf of ['ando', 'iendo', 'yendo', 'ado', 'ido', 'aba', 'aban', 'ábamos', 'ía', 'ías', 'íamos', 'ían', 'aron', 'ieron', 'aste', 'iste', 'amos', 'emos', 'imos', 'ará', 'erá', 'irá', 'aría', 'ería', 'iría', 'ó', 'é', 'í', 'ió', 'o', 'as', 'a', 'an', 'es', 'e', 'en']) {
      if (lc.endsWith(suf) && lc.length - suf.length >= 2) {
        const stem = lc.slice(0, -suf.length);
        for (const end of ['ar', 'er', 'ir']) {
          const w = OTHER_BY_LC[stem + end]; if (w && w.pos === 'v') return { base: w.es, g: '', en: w.en, word: w };
        }
        for (const [pat, rep] of [['ie', 'e'], ['ue', 'o'], ['i', 'e']]) {
          if (stem.includes(pat)) {
            const st2 = stem.replace(pat, rep);
            for (const end of ['ar', 'er', 'ir']) { const w = OTHER_BY_LC[st2 + end]; if (w && w.pos === 'v') return { base: w.es, g: '', en: w.en, word: w }; }
          }
        }
      }
    }
  }
  return null;
}
function lookupIn(raw, line, n, story) { return lookupWord(raw, story); }
function verbPatternId(inf) {
  if (['ser', 'estar'].includes(inf)) return 'pr4';
  if (inf === 'ir') return 'pr8';
  if (['tener', 'poner', 'salir', 'venir', 'hacer', 'decir', 'oír', 'traer'].includes(inf)) return 'pr13';
  const sg = typeof STRONG_ES !== 'undefined' ? STRONG_ES.find(v => v.inf === inf) : null;
  if (sg?.cls === 'e-ie') return 'pr10';
  if (sg?.cls === 'o-ue' || sg?.cls === 'u-ue') return 'pr11';
  if (sg?.cls === 'e-i') return 'pr12';
  return inf.endsWith('er') ? 'pr2' : inf.endsWith('ir') ? 'pr3' : 'pr1';
}
