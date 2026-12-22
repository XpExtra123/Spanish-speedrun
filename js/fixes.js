/* Says what exactly is wrong with an answer, and why. Loaded after engine.js, no DOM, so test/check.js can run it.
   diagnose(card, said) lines your words up with the closest right answer, names each difference (ending, gender, case, verb form,
   word order, a missing word, another word) and gives the reason for it. It only gives a reason it can derive: when it can't, it says
   what has to change and sets sure to false, and the tutor can be asked. */

const FX = (() => {
  const strip = w => w.replace(/^[^A-Za-zÀ-ÿ0-9]+|[^A-Za-zÀ-ÿ0-9]+$/g, '');
  const cut = s => bare(String(s)).replace(/([a-zäöüß])[’'`]s\b/g, '$1 es').split(/\s+/).map(raw => ({ raw, w: strip(raw), lc: strip(raw).toLowerCase(), stop: /[,;:–.?!…]$/.test(raw) })).filter(t => t.w);
  const b = s => `**${s}**`, list = s => new Set(s.split(' '));

  /* ---- verbs ---- */
  const FORMS = Object.create(null);
  const add = (form, inf, tense, i) => { const k = String(form || '').split(' ')[0].toLowerCase(); if (k && !/[(—]/.test(k)) (FORMS[k] ??= []).push({ inf, tense, i }); };
  const SPLIT = new RegExp(`^(${Object.keys(PREFIX_EN).join('|')})`);
  const known = new Set(Object.values(VERB_FORMS).map(v => v[0]));
  for (const inf of known) {
    const v = conjugateFull(inf); if (v.present[0].includes(' ')) continue; // the plain verb is in the list too
    add(inf, inf, 'inf', 0); v.present.forEach((f, i) => add(f, inf, 'now', i)); v.past.forEach((f, i) => add(f, inf, 'past', i));
    add(v.perfect.split(' ')[1], inf, 'pp', 0);
    if (v.konj2 && !v.konj2.startsWith('würde ') && v.konj2 !== v.past[0]) { const k = v.konj2; [k, k + 'st', k, k + 'n', k + 't', k + 'n'].forEach((f, i) => add(f, inf, 'would', i)); }
  }
  ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'].forEach((f, i) => add(f, 'möchten', 'now', i));
  for (const w of WORDS.map(w => ({ pos: w.pos, de: w.de.replace(/^sich /, '') }))) if (w.pos === 'v' && /^[a-zäöüß]+n$/.test(w.de) && !known.has(w.de)) { // the rest: only the forms that can't go wrong
    add(w.de, w.de, 'inf', 0); const pre = (w.de.match(PREFIX_RE) || [])[1], core = pre && w.de.slice(pre.length), v = known.has(core) ? conjugateFull(core) : null;
    if (v && !v.present[0].includes(' ')) { v.present.forEach((f, i) => add(pre + f, w.de, 'now', i)); v.past.forEach((f, i) => add(pre + f, w.de, 'past', i)); add(pre + v.perfect.split(' ')[1], w.de, 'pp', 0); }
    else if (/en$/.test(w.de)) conjugateFull(w.de).present.forEach((f, i) => add(f, w.de, 'now', i));
  }
  const forms = t => FORMS[t.lc] || (FORMS[t.lc + 'e'] || []).filter(f => f.tense === 'now' && f.i === 0); // hab, geh, mach
  const finite = t => /^[a-zäöüß]/.test(t.w) || t.first ? forms(t).filter(f => ['now', 'past', 'would'].includes(f.tense)) : [];
  const AN_ZU = new RegExp(`^(${Object.keys(PREFIX_EN).join('|')})zu\\w{2,}n$`);
  const ends = t => forms(t).some(f => f.tense === 'inf') || AN_ZU.test(t.lc) ? 'inf' : forms(t).some(f => f.tense === 'pp') || /^(ge\w{3,}(t|en)|\w{2,5}ge\w{3,}(t|en)|(be|er|ver|ent|zer)\w{3,}(t|en)|\w{3,}iert)$/.test(t.lc) && t.lc === t.w ? 'pp' : '';
  const WHO = ['ich', 'du', 'er, sie or es', 'wir', 'ihr', 'sie'], WHO_I = { ich: 0, du: 1, er: 2, es: 2, man: 2, wir: 3, ihr: 4 };

  /* ---- little words ---- */
  const D = { der: 'er', die: 'e', das: 'es', den: 'en', dem: 'em', des: 's' };
  function detOf(lc = '') {
    if (D[lc]) return { fam: 'der', stem: 'd', end: D[lc], name: 'der, die, das' };
    let m = lc.match(/^(irgendein|kein|mein|dein|sein|ein|ihr|unser|euer|eur)(e|en|em|er|es)?$/);
    if (m) return { fam: 'ein', stem: m[1] === 'eur' ? 'euer' : m[1], end: m[2] || '' };
    m = lc.match(/^(dies|jed|jen|welch|manch|solch)(e|en|em|er|es)$/);
    return m ? { fam: 'der', stem: m[1], end: m[2] } : null;
  }
  const MELT = { im: ['in', 'dem'], am: ['an', 'dem'], zum: ['zu', 'dem'], vom: ['von', 'dem'], beim: ['bei', 'dem'], zur: ['zu', 'der'], ins: ['in', 'das'], ans: ['an', 'das'], aufs: ['auf', 'das'] };
  const P_DAT = list('mit nach aus zu von bei seit gegenüber außer ab'), P_ACC = list('für durch gegen ohne um'), P_TWO = list('in an auf über unter vor hinter neben zwischen'), P_GEN = list('wegen trotz während statt aufgrund');
  const isPrep = lc => P_DAT.has(lc) || P_ACC.has(lc) || P_TWO.has(lc) || P_GEN.has(lc) || !!MELT[lc];
  const T_NOUN = list('Tag Tage Tagen Woche Wochen Monat Monate Monaten Jahr Jahre Jahren Stunde Stunden Minute Minuten Moment Abend Morgen Nachmittag Vormittag Mittag Nacht Wochenende Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag Sommer Winter Frühling Herbst Zeit Mal Januar Februar März April Mai Juni Juli August September Oktober November Dezember');
  const T_ADV = list('heute morgen gestern jetzt abends morgens nachts bald später manchmal oft immer nie sofort gleich übermorgen vorgestern gerade früher');
  const CASES = { ich: ['ich', 'mich', 'mir'], du: ['du', 'dich', 'dir'], er: ['er', 'ihn', 'ihm'], es: ['es', 'es', 'ihm'], sie: ['sie', 'sie', 'ihr'], wir: ['wir', 'uns', 'uns'], ihr: ['ihr', 'euch', 'euch'], they: ['sie', 'sie', 'ihnen'], wer: ['wer', 'wen', 'wem'] };
  const PRON_OBJ = list('mich dich ihn es sich uns euch mir dir ihm ihnen'), PRON_DAT = list('mir dir ihm ihr ihnen uns euch');
  const DAT_VERB = { helfen: 'you give help **to** someone', danken: 'you give thanks **to** someone', gefallen: 'something is pleasing **to** someone', gehören: 'something belongs **to** someone', schmecken: 'something tastes good **to** someone', passen: 'something fits or suits, **to** someone', fehlen: 'something is missing **to** someone', folgen: 'you go behind someone', antworten: 'you give an answer **to** someone', vertrauen: 'you give trust **to** someone', begegnen: 'you come up **to** someone', gratulieren: 'you give good wishes **to** someone', zuhören: 'you lend your ear **to** someone', geschehen: 'it happens **to** someone', passieren: 'it happens **to** someone', leidtun: 'it does sorrow **to** someone' };
  const GIVE = list('geben schenken zeigen sagen erzählen bringen kaufen schicken erklären leihen empfehlen wünschen schreiben mitbringen anbieten verkaufen');
  const PAIR = { auf: list('warten freuen hoffen achten aufpassen passen antworten reagieren verlassen ankommen kommen vorbereiten'), an: list('denken glauben erinnern gewöhnen'), in: list('verlieben') };
  const BE = list('sein werden bleiben heißen');
  const verbsIn = W => W.flatMap(t => /^[A-ZÄÖÜ]/.test(t.w) && !t.first ? [] : detOf(t.lc) && t.lc !== 'sein' ? [] : forms(t).map(f => f.inf));

  /* ---- nouns ---- */
  /* nouns that turn up in sentences but are not in the word list, with their gender. /x: the plural */
  const MORE = Object.create(null);
  for (const [g, l] of Object.entries({ r: 'Euro Doktor Stock Job/Jobs Plan/Pläne Schirm Lehrling Liebling Lauf Fall Besuch Kauf Flug Pulli Kranz Gott Beginn Tanz Ruf Bau Bewohner Blick Fleck Tipp Ton Rechner Rahmen Kanal Ausgleich Alarm Alkohol Akzent Laden/Läden Wagen Appetit Dank Glückwunsch Schlag Sprung Brei Code Strauch', e: 'Technik Freundin/Freundinnen Fahrt Ärztin/Ärztinnen Effizienz Schrift Lehrerin/Lehrerinnen Besserung Kultur Kollegin Nachbarin Methode/Methoden Bahn Mischung Verwendung Natur Politik Realität Information Situation Diskussion Abfahrt Ankunft Chance/Chancen Panik Rede Suche Geste Tabelle Wärme Ahnung Pasta Studentin Köchin Reparatur Person/Personen Reaktion Pünktlichkeit', s: 'Essen Gespräch/Gespräche Schild Rad/Räder Thema/Themen Foto/Fotos Versprechen Treffen System Video Sandwich Chaos Detail/Details Dokument Experiment Material Stadium Modell Lamm Kalb', p: 'Alpen Kosten' })) for (const x of l.split(' ')) { const [de, pl = ''] = x.split('/'); MORE[de.toLowerCase()] = [{ de, g, pl }, false]; if (pl) MORE[pl.toLowerCase()] = [{ de, g, pl }, true]; }
  const known1 = new Map();
  function nounOf(w) {
    if (known1.has(w)) return known1.get(w);
    const at = (x, plural) => { const k = x.toLowerCase(), n = NOUN_BY_LC[k] || MORE[k]?.[0]; return n && (plural === undefined || plural === (n.pl !== n.de && n.pl?.toLowerCase() === x.toLowerCase())) ? n : null; };
    let n = null, part = '';
    if (/^[A-ZÄÖÜ]/.test(w)) {
      n = at(w) || (/n$/.test(w) && at(w.slice(0, -1), true)) || (/s$/.test(w) && at(w.slice(0, -1), false)) || (/es$/.test(w) && at(w.slice(0, -2), false));
      for (let i = 2; !n && i <= w.length - 4; i++) { n = at(w.slice(i)); if (n) part = w.slice(i); } // a compound has the gender of its last part
    }
    let out = /^(Deutsch|Englisch|Spanisch|Französisch|Italienisch|Türkisch|Russisch)$/.test(w) ? { n: { de: w, g: 's' }, g: 's', many: false, both: false, weak: false, txt: w, tail: '' } : null;
    if (n && 'resp'.includes(n.g || '-')) {
      const lc = (part || w).toLowerCase(), pl = (n.pl || '').toLowerCase(), many = n.g === 'p' || pl && pl !== '-' && pl !== n.de.toLowerCase() && (lc === pl || lc === pl + 'n');
      out = { n, g: n.g, many, both: pl === n.de.toLowerCase(), weak: many && n.g === 'r' && (pl === n.de.toLowerCase() + 'n' || pl === n.de.toLowerCase() + 'en') && (!/(or|el|er)$/.test(n.de) || n.de === 'Bauer') && !/^(Staat|Schmerz|See|Strahl|Typ|Zeh|Fleck)$/.test(n.de), txt: w, tail: part && part[0].toUpperCase() + part.slice(1) };
    }
    known1.set(w, out); return out;
  }
  function nounAfter(W, i) { if (i < 0 || !W[i] || W[i].stop) return null; for (let j = i + 1; j < W.length && j <= i + 4; j++) { if (W[j].w === W[j].lc && (detOf(W[j].lc) || PRON_OBJ.has(W[j].lc) || WHO_I[W[j].lc] !== undefined)) return null; if (/^[A-ZÄÖÜ]/.test(W[j].w) && nounOf(W[j].w)) return { ...nounOf(W[j].w), at: j }; if (/^[A-ZÄÖÜ]/.test(W[j].w) || W[j].stop || finite(W[j]).length && !OTHER_BY_LC[W[j].lc.replace(/(e|en|er|es)$/, '')] || isPrep(W[j].lc)) return null; } return null; }
  const TABLE = { ein: { r: { '': 'nom', en: 'acc', em: 'dat', es: 'gen' }, e: { e: 'na', er: 'dat' }, s: { '': 'na', em: 'dat', es: 'gen' }, p: { e: 'na', en: 'dat', er: 'gen' } }, der: { r: { er: 'nom', en: 'acc', em: 'dat', s: 'gen', es: 'gen' }, e: { e: 'na', er: 'dat' }, s: { es: 'na', em: 'dat', s: 'gen' }, p: { e: 'na', en: 'dat', er: 'gen' } } };
  function readCase(det, no, W, i) { // which gender and case fit the right answer
    const one = !no.many && no.g !== 'p' ? [no.g] : no.weak ? ['r', 'p'] : ['p'], l = no.both ? [...one, 'p'] : one;
    if (no.weak && det.end === 'en' && P_DAT.has(W[i - 1]?.lc)) l.reverse();
    if (no.weak && det.end === '') return null;
    if (no.weak && det.end === 'er') l.reverse();
    for (const g of l) { const c = TABLE[det.fam][g]?.[det.end]; if (c) { if (g === 'e' && c === 'dat' && (P_GEN.has(W[i - 1]?.lc) || i && !W[i - 1].stop && /^[A-ZÄÖÜ]/.test(W[i - 1].w) && nounOf(W[i - 1].w) && !verbsIn(W).some(x => DAT_VERB[x] || GIVE.has(x)))) return { g, c: 'gen' }; return { g, c }; } }
    return null;
  }
  const isA = (no, g) => g === 'p' ? `${b(no.txt)} is plural` : `${b(no.txt)} is a **${ART[g]}**-word${no.tail && no.tail !== no.txt ? `, like ${ART[g]} ${no.tail}` : ''}`;
  const genderWhy = no => { const w = no.tail || no.n.de, r = !no.many && GENDER_SUFFIX_RULES.find(([re, g]) => g === ART[no.g] && re.test(w)); return r ? ' ' + r[2][0].toUpperCase() + r[2].slice(1) : ''; };

  /* why this case: the word before it, or the verb. '' when it can't be told */
  function caseWhy(c, W, i, no) {
    const prev = W[i - 1]?.lc, prep = MELT[W[i].lc]?.[0] || prev, inf = verbsIn(W), time = no && T_NOUN.has(no.txt);
    if (P_GEN.has(prep)) return c === 'gen' ? `${b(prep)} takes genitive` : '';
    if (c === 'dat' && P_DAT.has(prep)) return `${b(prep)} always takes dative`;
    if ((c === 'acc' || c === 'na') && P_ACC.has(prep)) return `${b(prep)} always takes accusative`;
    if (P_TWO.has(prep)) {
      if (c === 'dat') return time ? `with a time, ${b(prep)} takes dative` : `after ${b(prep)}, dative tells you **where** something is, accusative **where to**. Here it is where`;
      if (c === 'acc' || c === 'na') return prep === 'über' ? `${b('über')} meaning about, or across, takes accusative` : (inf.some(x => PAIR[prep]?.has(x)) ? `${b(inf.find(x => PAIR[prep].has(x)) + ' ' + prep)} always takes accusative` : no?.txt === 'Fall' ? `${b('auf jeden Fall')} is a fixed phrase in accusative` : `after ${b(prep)}, accusative tells you **where to**, dative **where**. Here it is where to`);
      return '';
    }
    if (c === 'dat' && W.some(t => t.lc === 'tut') && W.some(t => /^(leid|weh|gut)$/.test(t.lc))) return `with ${b('leid, weh, gut tun')} the thing does something **to** the person, so dative`;
    if (c === 'acc' && inf.includes('geben') && W.some(t => t.lc === 'es')) return `${b('es gibt')} always takes accusative`;
    if (c === 'gen') return 'this is the **of** form, genitive';
    if (c === 'dat') {
      const v = inf.find(x => DAT_VERB[x]); if (v) return `${b(v)} takes dative, because ${DAT_VERB[v]}`;
      return inf.some(x => GIVE.has(x)) ? 'it is the one who receives something, so dative' : '';
    }
    if (c === 'acc') {
      if (time) return 'a time without a preposition stands in accusative';
      return inf.length && !inf.every(x => BE.has(x)) ? 'here it is the object, the thing the verb is done to' : '';
    }
    if (c === 'nom') return inf.length ? inf.some(x => BE.has(x)) ? `after ${b('sein')} or as the subject, it keeps its basic form` : 'here it is the subject, the one doing it' : '';
    return '';
  }
  const FORMS_FOR = { ein: { '': 'der- and das-words', e: 'die-words and plurals', en: 'der-words as the object', em: 'der- and das-words in dative', er: 'die-words in dative', es: 'genitive' }, der: { er: 'der-words as the subject, or die-words in dative', e: 'die-words and plurals', es: 'das-words', en: 'der-words as the object, or plurals in dative', em: 'der- and das-words in dative', s: 'genitive' } };
  const sentence = s => s ? s[0].toUpperCase() + s.slice(1) : s;

  function detNote(S, W, i) {
    const want = W[i], d = detOf(want.lc), e = detOf(S.lc); if (!d || !e || d.stem !== e.stem) return null;
    const no = nounAfter(W, i); if (!no) return null;
    const r = readCase(d, no, W, i); if (!r) return null;
    const { g, c } = r, why = caseWhy(c, W, i, no), stem = d.stem === 'd' ? '' : d.fam === 'ein' ? d.stem : d.stem + '-';
    const other = ` ${b(S.lc)} is for ${FORMS_FOR[d.fam][e.end]}.`, w = b(want.lc);
    if (W.length === 2 && TABLE[d.fam][g][e.end]) return { t: `${isA(no, g)}: ${b(want.lc + ' ' + no.txt)}. ${b(S.lc)} only comes up in other cases.${genderWhy(no)}`, k: 'ending' };
    let s; const right = TABLE[d.fam][g]?.[e.end]; // the gender was right, the case was not
    if (c === 'na' && right) s = why ? `${sentence(why)}. ${isA(no, g)}, and it keeps its basic form there: ${w}. ${b(S.lc)} is its ${right === 'gen' ? 'genitive' : 'dative'}.` : `${isA(no, g)}, and here it is not dative, so it keeps its basic form: ${w}.`;
    else if (c === 'na') s = d.fam === 'ein'
      ? g === 's' ? `${isA(no, g)}, so ${b(stem)} stays bare, with no ending.${other}` : `${isA(no, g)}, so ${b(stem)} gets an **-e**: ${w}.${other}`
      : `${isA(no, g)}, so it is ${w}.${TABLE[d.fam][g][e.end] ? '' : other}`;
    else if (c === 'nom') s = `${isA(no, g)}${why ? `, and ${why}` : ''}: ${w}.${other}`;
    else if (c === 'acc') s = `${isA(no, g)}, and ${why || 'here it is in accusative'}: ${d.fam === 'der' && d.stem === 'd' ? '**der** turns into **den**' : `the ending is **-en**, ${w}`}. ${e.end === '' || e.end === 'er' ? 'Only der-words change like this.' : other.trim()}`;
    else if (c === 'dat') s = `${why ? sentence(why) + '. ' : 'This is dative. '}${isA(no, g)}: ${{ r: 'der-words take **-em**', s: 'das-words take **-em**', e: 'die-words take **-er**', p: 'plurals take **-en**' }[g]} there, so ${w}.`;
    else s = `${why ? sentence(why) + '. ' : ''}${isA(no, g)}, so ${w}.`;
    return { t: s + (TABLE[d.fam][g]?.[e.end] ? '' : genderWhy(no)), k: 'ending' };
  }

  /* der, die, das without a noun: they stand for one, or point back to one before the comma */
  function aloneNote(S, W, i) {
    const w = W[i], d = detOf(w.lc), e = detOf(S.lc); if (!d || !e || d.stem !== e.stem || nounAfter(W, i)) return null;
    if (w.lc === 'ein' && /^(bisschen|paar)$/i.test(W[i + 1]?.lc)) return { t: `${b('ein ' + W[i + 1].w)} is a fixed expression. **ein** never changes in it.`, k: 'ending' };
    if (d.stem !== 'd') return null;
    const back = W[i - 1]?.stop ? W[i - 1] : isPrep(W[i - 1]?.lc) && W[i - 2]?.stop ? W[i - 2] : null, no = back && (/^(jemand|niemand)/.test(back.lc) ? { g: 'r', txt: back.w, n: { de: back.w }, tail: '' } : nounOf(back.w)), [, z] = clauseOf(W, i);
    if (no && finite(W[z]).length) {
      const g = no.many || no.g === 'p' ? 'p' : no.g, c = TABLE.der[g][d.end]; if (!c) return null;
      const prep = isPrep(W[i - 1].lc), v = finite(W[z])[0].inf, role = prep ? sentence(caseWhy(c, W, i, null)) || 'The preposition decides the case' : c === 'nom' || c === 'na' && W.slice(i + 1, z).every(t => WHO_I[t.lc] === undefined) ? 'In its own part it is the subject' : c === 'dat' ? DAT_VERB[v] ? `In its own part ${b(v)} asks for dative` : 'In its own part it is the one receiving, dative' : c === 'gen' ? 'It means whose' : 'In its own part it is the object';
      return { t: `${b(w.lc)} points back to ${isA(no, g).replace(' is', ',').replace(', plural', ', a plural').replace('is plural', 'a plural')}. ${role}, so ${b(w.lc)}.`, k: 'ending' };
    }
    if (w.lc === 'das') return { t: `Alone, for a thing or a whole idea, that is always ${b('das')}, as subject and as object.`, k: 'ending' };
    return null;
  }

  const ADJ = /(e|en|em|er|es)$/;
  function adjNote(S, W, i) {
    const want = W[i]; if (want.w !== want.lc && !want.first || detOf(want.lc) || isPrep(want.lc)) return null;
    const stems = x => [x, x.replace(ADJ, ''), ADJ.test(x) && x.replace(/(.)(e|en|em|er|es)$/, '$1')].filter(y => y && y.length > 2);
    const st = stems(want.lc).find(x => stems(S.lc).includes(x) && (x !== want.lc || want.lc !== S.lc)); if (!st) return null;
    const we = want.lc.slice(st.length), se = S.lc.slice(st.length), ok = x => ['', 'e', 'en', 'em', 'er', 'es'].includes(x);
    if (!ok(we) || !ok(se) || forms(want).length && !OTHER_BY_LC[st] || FUNC_WORDS[want.lc] && !OTHER_BY_LC[st]) return null;
    const no = nounAfter(W, i);
    if (we === 'er' && !no && OTHER_BY_LC[st]) return { t: `${b(want.lc)} compares: ${b(st)} plus **-er** means more ${mean({ w: st, lc: st }) || st}.`, k: 'ending' };
    if (!we) return no || !(OTHER_BY_LC[st]) || nounAfter(W, i - 1)?.at === i + 1 ? null : { t: `An adjective only gets an ending in front of a noun. Here it stands on its own, so plain ${b(want.lc)}.`, k: 'ending' };
    if (!no) return null;
    let j = i - 1; while (j >= 0 && !detOf(W[j].lc) && !MELT[W[j].lc] && ADJ.test(W[j].lc) && !finite(W[j]).length && !W[j].stop && !isPrep(W[j].lc)) j--;
    const melt = W[j] && MELT[W[j].lc], det = j >= 0 && !W[j].stop ? melt ? detOf(melt[1]) : detOf(W[j].lc) : null, dw = W[j]?.lc, bareIt = !se ? 'In front of a noun an adjective always has an ending. ' : '';
    if (!det) {
      const r = readCase({ fam: 'der', end: we }, no, W, i); if (!r) return null;
      const base = { nom: ART[r.g], na: r.g === 'p' ? 'die' : ART[r.g], acc: 'den', dat: { r: 'dem', s: 'dem', e: 'der', p: 'den' }[r.g] }[r.c]; if (!base) return null;
      const why = r.c === 'na' || r.c === 'nom' ? '' : caseWhy(r.c, W, i, no);
      if (r.c === 'acc' && T_NOUN.has(no.txt) && st === 'gut') return { t: `${b(no.txt)} is a **der**-word, and ${b(want.lc + ' ' + no.txt)} is short for **I wish you** a good one. That makes it the object: den, so ${b(want.lc)}.`, k: 'ending' };
      return { t: `${bareIt}There is no article, so the adjective does its job and takes its ending. ${isA(no, r.g)}${why ? `, and ${why}` : ''}: ${b(base)}, so ${b(want.lc)}.`, k: 'ending' };
    }
    const r = readCase(det, no, W, j); if (!r) return null;
    if (det.fam === 'ein' && !det.end) return { t: `${bareIt}${b(dw)} doesn’t show whether it is der or das, so the adjective has to: ${b(ART[r.g] + ' ' + (no.tail || no.n.de))}, so ${b('-' + we)}.`, k: 'ending' };
    if (we === 'e') return { t: `${bareIt}${b(dw)} already shows the gender, so the adjective only needs a light ${b('-e')}.`, k: 'ending' };
    if (we === 'en') return { t: `${bareIt}${r.g === 'p' ? `${b(no.txt)} is plural, and after ${b(dw)} the adjective takes **-en**` : r.c === 'acc' ? `${b(dw)} is the object form of a der-word, and the adjective behind it takes **-en** too` : `${b(dw)} is a ${r.c === 'gen' ? 'genitive' : 'dative'} form, and the adjective behind it always takes **-en**`}.`, k: 'ending' };
    return null;
  }

  function pronNote(S, W, i) {
    const w = W[i], p = Object.values(CASES).find(c => c.includes(w.lc) && c.includes(S.lc) && w.lc !== S.lc);
    if (S.lc === 'sich' && ['mich', 'dich', 'mir', 'dir', 'uns', 'euch'].includes(w.lc)) return { t: `${b('sich')} only goes with er, sie, es and Sie. For ${b(p?.[0] || Object.values(CASES).find(c => c.includes(w.lc))[0])} it is ${b(w.lc)}.`, k: 'ending' };
    if (w.lc === 'sich' && PRON_OBJ.has(S.lc)) return { t: `Here the person does it to themselves, so it is ${b('sich')}, not ${b(S.lc)}.`, k: 'ending' };
    if (!p) return null;
    if (nounAfter(W, i)?.at === i + 1 && detOf(w.lc)) return null;
    if (p[0] === p[1] && w.lc === p[0]) return { t: `${b(w.lc)} is the same as subject and as object. ${b(S.lc)} is dative, the **to or for** form, and nothing here asks for that.`, k: 'ending' };
    const ME = { ich: 'me', du: 'you', er: 'him', es: 'it', sie: w.lc === 'ihnen' ? 'them' : 'her', wir: 'us', ihr: 'you all', wer: 'whom' }[p[0]], kind = c => c === p[0] ? 'nom' : c === p[1] ? 'acc' : 'dat', c = kind(w.lc), refl = W.some(t => t.lc === p[0]) && c !== 'nom';
    if (c === 'nom') return { t: `${b(w.lc)} is the subject here, the one the verb is about. ${b(S.lc)} is the form for someone something is done to.`, k: 'ending' };
    const why = caseWhy(c, W, i, null), feel = c === 'dat' && W.some(t => t.lc === 'ist' || t.lc === 'war') && W.some(t => /^(kalt|warm|heiß|schlecht|übel|langweilig|egal|schwindelig|schwindlig|peinlich|wichtig|klar|recht|neu)$/.test(t.lc));
    if (c === 'dat') return { t: feel ? `In German the feeling comes **to** the person: ${b(w.lc)}, to ${ME}. That is dative.` : why ? `${sentence(why)}: ${b(w.lc)}, not ${b(S.lc)}.` : refl && W.some((t, j) => j > i && nounOf(t.w)) ? `There is already another object in the sentence, so the person is the one it is done **for**: dative, ${b(w.lc)}.` : `${b(w.lc)} is dative, the **to or for** form. ${b(S.lc)} is ${kind(S.lc) === 'nom' ? 'only for the subject' : 'accusative, for the one it is done to'}.`, k: 'ending' };
    return { t: P_ACC.has(W[i - 1]?.lc) || P_TWO.has(W[i - 1]?.lc) ? `${sentence(caseWhy('acc', W, i, null))}: ${b(w.lc)}, not ${b(S.lc)}.` : `${b(w.lc)} is accusative: the one the verb is done to. ${b(S.lc)} is ${kind(S.lc) === 'nom' ? 'only for the subject' : 'dative, the **to or for** form'}.`, k: 'ending' };
  }

  function clauseOf(W, i) { let a = i, z = i; while (a > 0 && !W[a - 1].stop) a--; while (z < W.length - 1 && !W[z].stop) z++; return [a, z]; }
  function subjectOf(W, i, idx) {
    const [a, z] = clauseOf(W, i), l = []; for (let j = a; j <= z; j++) { const lc = W[j].lc; if (WHO_I[lc] !== undefined && idx.includes(WHO_I[lc]) && !(lc === 'ihr' && nounAfter(W, j)?.at === j + 1)) l.push([Math.abs(j - i), W[j].w === 'Sie' ? 'Sie' : lc]); else if (lc === 'sie') { if (idx.includes(5)) l.push([Math.abs(j - i), W[j].w === 'Sie' && !W[j].first ? 'Sie' : 'sie (they)']); else if (idx.includes(2)) l.push([Math.abs(j - i), 'sie (she)']); } }
    const hit = l.sort((x, y) => x[0] - y[0])[0]; if (!hit) return '';
    if (/^(es|sie)/.test(hit[1]) && W[i - 1]?.lc !== hit[1].slice(0, 3).trim() && W.slice(a, i).some(t => /^(jemand|niemand|wer|das|alles|was)$/.test(t.lc) || /^[A-ZÄÖÜ]/.test(t.w) && nounOf(t.w))) return ''; // that es or sie is the object
    return hit[1];
  }
  const modal = list('können müssen dürfen wollen sollen mögen möchten werden');
  function verbNote(S, W, i) {
    const w = W[i], a = forms(w), z = forms(S); let hit = null;
    for (const x of a) for (const y of z) if (x.inf === y.inf && !hit) hit = x.inf;
    if (w.lc === w.w && (a.some(f => f.tense === 'pp') || !a.length && ends(w) === 'pp')) {
      const core = x => x.replace(/^ge/, ''), no = /^(be|er|ver|ent|zer|emp|miss)|iert$/.test(w.lc), pre = (w.lc.match(new RegExp(`^(${Object.keys(PREFIX_EN).join('|')})ge`)) || [])[1];
      if (no && S.lc.includes('ge') && S.lc.replace('ge', '') === w.lc) return { t: `${/iert$/.test(w.lc) ? 'Verbs in **-ieren**' : `Verbs that start with ${b(w.lc.match(/^(be|er|ver|ent|zer|emp|miss)/)[0] + '-')}`} take no **ge-**: ${b(w.lc)}.`, k: 'verb' };
      if (pre && S.lc.startsWith(pre) && !S.lc.startsWith(pre + 'ge') && core(w.lc.slice(pre.length)).slice(0, 3) === S.lc.slice(pre.length, pre.length + 3)) return { t: `With a split verb, **ge** goes in between: ${b(pre + '·ge·' + w.lc.slice(pre.length + 2))}.`, k: 'verb' };
      if (/t$/.test(w.lc) && S.lc.slice(0, 5) === w.lc.slice(0, 5) && S.lc.replace(/en$/, '') === w.lc.replace(/e?t$/, '')) return { t: `A regular verb: its past form ends in **-t**, ${b(w.lc)}.`, k: 'verb' };
      if (/en$/.test(w.lc) && S.lc.slice(0, 4) === w.lc.slice(0, 4) && /t$/.test(S.lc) && /ge/.test(S.lc) && !z.length) return { t: `One of the strong verbs: its past form ends in **-en**, ${b(w.lc)}.`, k: 'verb' };
    }
    if (hit && modal.has(hit) && a.some(f => f.tense === 'inf') && z.some(f => f.tense === 'pp') && W[i - 1] && ends(W[i - 1]) === 'inf') return { t: `After another basic form, verbs like ${b(hit)} keep theirs too: ${b(W[i - 1].lc + ' ' + w.lc)}, not ${b(S.lc)}.`, k: 'verb' };
    if (hit && W.length === 1) return a.some(f => f.tense === 'pp') && !z.some(f => f.tense === 'pp') ? { t: `The form for the past is ${b(w.lc)}: with haben or sein in front of it.`, k: 'verb' } : a.some(f => f.tense === 'inf') && z.length ? { t: `${b(w.lc)} is the basic form, the one in the dictionary.${z[0].tense === 'now' ? ` ${b(S.lc)} goes with ${uniq(z.filter(f => f.tense === 'now').map(f => WHO[f.i])).join(' or ')}.` : ''}`, k: 'verb' } : null;
    if (!hit) {
      const two = [a, z].map(l => l.find(f => ['haben', 'sein'].includes(f.inf) && f.tense !== 'inf')?.inf);
      const pp = W.slice().reverse().find(t => t !== w && ends(t) === 'pp' && forms(t).some(f => f.tense === 'pp')), v = pp && forms(pp).find(f => f.tense === 'pp').inf;
      if (two[0] && two[1] && v && known.has(v) && !W.some(t => t.lc === 'worden')) { const aux = conjugateFull(v).aux; if (aux === (two[0] === 'sein' ? 'ist' : 'hat')) return { t: two[0] === 'sein' ? `${b(v)} makes its past with ${b('sein')}${/^(sein|bleiben)$/.test(v) ? ', one of the two that do so without any movement' : ': it is about moving somewhere or changing state'}. So ${b(w.lc)}, not ${b(S.lc)}.` : `${b(v)} makes its past with ${b('haben')}, like most verbs. Only moving somewhere or changing state takes sein. So ${b(w.lc)}.`, k: 'verb' }; }
      return null;
    }
    const A = a.filter(f => f.inf === hit), Z = z.filter(f => f.inf === hit), fin = l => l.filter(f => !['inf', 'pp'].includes(f.tense)), [ca, cz] = clauseOf(W, i), rest = W.slice(ca, cz + 1).filter(t => t !== w);
    const atEnd = i === cz || W[i + 1]?.lc === 'als', help = rest.flatMap(t => detOf(t.lc) ? [] : finite(t)), zu = W[i - 1]?.lc === 'zu';
    if (A.some(f => f.tense === 'inf') && (zu || atEnd && help.some(f => modal.has(f.inf)))) { const m = rest.find(t => !detOf(t.lc) && finite(t).some(f => modal.has(f.inf))); return { t: zu ? `After ${b('zu')} the verb keeps its basic form: ${b(w.lc)}.` : `${b(m.lc)} already carries the ending, so the second verb keeps its basic form: ${b(w.lc)}.`, k: 'verb' }; }
    if (A.some(f => f.tense === 'pp') && !Z.some(f => f.tense === 'pp') && (help.some(f => ['haben', 'sein', 'werden'].includes(f.inf)) || !fin(A).length)) return { t: `With ${b(rest.find(t => !detOf(t.lc) && finite(t).some(f => ['haben', 'sein', 'werden'].includes(f.inf)))?.lc || 'haben')} the second verb goes into its past form: ${b(hit)} becomes ${b(w.lc)}.`, k: 'verb' };
    const F = fin(A), G = fin(Z), at = W.some(t => T_ADV.has(t.lc) || /^(letzt|vor)/.test(t.lc)); if (!F.length) return null;
    const idx = uniq(F.map(f => f.i)), sub = subjectOf(W, i, idx), n = sub ? sub.startsWith('sie (she') ? 2 : /^(sie|Sie)/.test(sub) ? 5 : WHO_I[sub] : idx.length === 1 ? idx[0] : -1, T = F.find(f => f.i === n) || F[0];
    if (G.length && !G.some(g => g.tense === T.tense)) { const N = { now: 'the present', past: 'the past', would: 'the **would** form' }; return { t: `${b(w.lc)} is ${N[T.tense]} of ${b(hit)}. ${b(S.lc)} is ${N[G[0].tense]}.`, k: 'verb' }; }
    const g = uniq(G.filter(f => f.tense === T.tense).map(f => WHO[f.i])), who = sub || (n >= 0 ? idx.includes(2) && idx.length < 3 ? 'one person or thing' : WHO[n] : '');
    const third = !sub && idx.includes(2) ? 'The subject is one person or thing, like er, sie or es' : !sub && idx.includes(5) ? 'The subject is more than one, like sie (they)' : '';
    const v = conjugateFull(hit === 'möchten' ? 'mögen' : hit), shift = T.tense === 'now' && (n === 1 || n === 2) && !w.lc.startsWith(hit.replace(/e?n$/, '')) && !modal.has(hit) && !['haben', 'sein', 'wissen', 'tun'].includes(hit);
    const reg = T.tense === 'now' && n >= 0 && !modal.has(hit) && !['haben', 'sein', 'wissen', 'tun'].includes(hit) ? ['-e', '-st', '-t', '-en', '-t', '-en'][n] : '';
    if (!who && !third) return null;
    return { t: `${third || `The subject is ${b(sub || who)}`}: ${w.lc === hit ? `the form is the same as the basic one, ${b(hit)}` : `${b(hit === 'möchten' ? 'mögen' : hit)} becomes ${b(w.lc)}${FORMS[w.lc] || !FORMS[w.lc + 'e'] ? '' : `, short for ${w.lc}e`}`}${reg && w.lc !== hit ? `, with ${reg}` : ''}.${shift ? ' With du and er its vowel changes too.' : ''}${g.length ? ` ${b(S.lc)} goes with ${g.join(' or ')}.` : Z.some(f => f.tense === 'inf') ? ` ${b(S.lc)} is the basic form.` : ''}`, k: 'verb' };
  }

  function nounNote(S, W, i) {
    const n = nounOf(W[i].w), up = S.w ? S.w[0].toUpperCase() + S.w.slice(1) : '', m = nounOf(up); if (!n || !m || n.n !== m.n || n.tail !== m.tail || up === W[i].w) return null;
    const N = n.n, whole = n.tail ? W[i].w : withArt(N);
    if (n.many && !m.many && !n.weak) return { t: `You need more than one here: ${b(W[i].w)} is the plural of ${b(whole === W[i].w ? N.de : whole)}.`, k: 'ending' };
    if (n.weak && !m.many) return { t: `${b(withArt(N))} is one of the few nouns that take **-n** or **-en** everywhere except as a single subject: ${b(W[i].w)}.`, k: 'ending' };
    if (n.many && m.many && W[i].w === up + 'n') return { t: `Plurals add an extra **-n** in dative: ${b(W[i].w)}.`, k: 'ending' };
    if (!n.many && m.many) return { t: `Only one is meant here: ${b(W[i].w)}. ${b(up)} is the plural${m.weak ? ', or the form for the object' : ''}.`, k: 'ending' };
    if (/s$/.test(W[i].w) && !/s$/.test(up)) return { t: `In genitive, der- and das-words add **-s** or **-es** themselves: ${b(W[i].w)}.`, k: 'ending' };
    return null;
  }

  /* pairs that are easy to mix up, whichever way round */
  const MIX = Object.fromEntries(`nicht kein=**kein** cancels a noun (kein Geld, keine Zeit). **nicht** cancels everything else, and nouns with der, die, das or mein.
als wenn=**als** is for one time in the past. **wenn** is for whenever, if, and anything still to come.
wann wenn=**wann** asks for a time: at what time? **wenn** is if or whenever.
als wann=**als** tells about one time in the past. **wann** asks for a time.
als wie=**als** compares things that differ (größer als). **wie** compares things that are the same (so groß wie).
weil denn=Both mean because. **weil** sends the verb to the end, **denn** leaves it in second place.
das dass=**dass** opens a new part of the sentence (that …) and sends the verb to the end. **das** is the, this or which.
nach zu=**nach** is for cities, countries and nach Hause. **zu** is for people, places you head for, and zu Hause.
in nach=**nach** is for cities and countries without an article. **in** is for going inside, and for countries with an article.
in zu=**in** means into the place itself. **zu** means as far as the place or person.
seit vor=**seit** is for something still going on (for, since). **vor** is for something over (ago).
seit für=**seit** counts from the past up to now. **für** is a planned length of time.
wo wohin=**wo** asks where something is. **wohin** asks where it is going.
wo woher=**wo** asks where something is. **woher** asks where it comes from.
woher wohin=**-her** is towards you, **-hin** is away from you.
aber sondern=**sondern** is but after a not: not this but that. **aber** is every other but.
kennen wissen=**kennen** is knowing people, places and things. **wissen** is knowing a fact.
kennen können=**kennen** is to know, **können** is to be able to.
wen wem=**wen** is accusative (whom?), **wem** is dative (to whom?).
wer wo=False friends: **wer** is who and **wo** is where.
viel sehr=**viel** is a lot of something. **sehr** makes an adjective or a feeling stronger.
viel viele=**viele** is for things you can count, **viel** for an amount.
gern mögen=**gern** goes with a verb: I like doing it. **mögen** goes with a thing or person.
schon noch=**schon** is already, **noch** is still.
erst nur=**erst** is only so far, with more to come. **nur** is only, and that is all.
auch noch=**auch** is also, **noch** is still or one more.
nichts nicht=**nichts** is nothing. **nicht** is not.
etwas nichts=**etwas** is something, **nichts** is nothing.
aus von=**aus** is out of: a country, a city, a room. **von** is from a person or a point.
bei mit=**bei** is at someone’s place or near. **mit** is together with.
in im=**im** is in + dem, so the article is already inside.
um damit=**um … zu** is for one and the same person doing both. **damit** is for when the subject changes.
ihnen ihr=**ihr** is to her, **ihnen** is to them.
an am=**am** is an + dem, so the article is already inside.
zu zum=**zum** is zu + dem, so the article is already inside.
zu zur=**zur** is zu + der, so the article is already inside.
um am=**um** is for the clock (um acht). **am** is for days and parts of the day (am Montag).
um im=**um** is for the clock (um acht). **im** is for months and seasons (im Mai).
am im=**am** is for days (am Montag). **im** is for months, seasons and inside a place.
schon schön=**schon** is already. With the dots, **schön** is beautiful.
man mann=**man** is one, people in general. **der Mann** is the man.
ob wenn=**ob** is if in the sense of whether. **wenn** is if in the sense of in case.
dann denn=**dann** is then. **denn** is because, or a softener in questions.
einen einem=**einen** is accusative, the thing the verb is done to. **einem** is dative, the one who receives.
werden bekommen=**bekommen** is to get. **werden** is to become or will.`.split('\n').map(l => { const [k, t] = l.split(/=(.*)/); return [k.split(' ').sort().join(' '), t]; }));
  const HELP = list('haben sein werden lassen'), UNSURE = list('sein weiß sie ihr es das'), CLEAR = list('obwohl aber weil deshalb trotzdem dennoch dass ob und oder bevor nachdem während sondern denn heute morgen gestern immer nie oft hier dort jetzt nein ja ich du er wir mein dein mit ohne trotz wegen');
  /* does it help to say what the two words mean? Not for prepositions, helpers and particles: their meaning depends on the verb next to them */
  const clear = t => !UNSURE.has(t.lc) && !forms(t).some(f => HELP.has(f.inf)) && (!FUNC_WORDS[t.lc] || CLEAR.has(t.lc) || !!detOf(t.lc) || forms(t).length > 0);
  const baseOf = t => detOf(t.lc)?.stem === 'kein' ? 'kein' : t.lc;
  const mean = t => { const x = lookupWord(t.w) || lookupWord(t.lc) || lookupWord(t.w[0].toUpperCase() + t.w.slice(1)); return x && x.en && x.en !== 'a name' && !/^the \(/.test(x.en) ? x.en.replace(/\s*\([^)]*\)/g, '').split(/[;/]/)[0].trim() : ''; };
  const real = t => !!(FORMS[t.lc] || FUNC_WORDS[t.lc] || WORD_BY_LC[t.lc] || OTHER_BY_LC[t.lc.replace(/(e|en|em|er|es)$/, '')] && !FORMS[t.lc.replace(/(e|en|em|er|es)$/, '')] || nounOf(t.w[0].toUpperCase() + t.w.slice(1))?.tail === '');

  function spellNote(S, w) {
    const s = S.lc, t = w.lc, d = levenshtein(foldRaw(s), foldRaw(t)); if (d > Math.max(1, Math.floor(t.length / 4)) || d >= t.length - 1) return null;
    let a = 0; while (a < Math.min(s.length, t.length) && s[a] === t[a]) a++; let z = 0; while (z < Math.min(s.length, t.length) - a && s.at(-1 - z) === t.at(-1 - z)) z++;
    const x = s.slice(a, s.length - z), y = t.slice(a, t.length - z), full = b(w.w);
    if (!x && !y) return null;
    if (/ie/.test(t) && s === t.replace('ie', 'ei') || /ei/.test(t) && s === t.replace('ei', 'ie')) return { t: `${full}: **ie** sounds like ee, **ei** sounds like eye. You swapped them.`, k: 'spell' };
    if (!x && y.length === 1 && (t[a - 1] === y || t[a + 1] === y)) return { t: `${full} has a double **${y}**${/[aeiouäöü]/.test(y) ? '' : ', which keeps the vowel before it short'}.`, k: 'spell' };
    if (!y && x.length === 1 && (s[a - 1] === x || s[a + 1] === x)) return { t: `${full} has only one **${x}**.`, k: 'spell' };
    return { t: !x ? `Spelling: ${full}. You left out **${y}**.` : !y ? `Spelling: ${full}, without **${x}**.` : `Spelling: ${full}, with **${y}**, not **${x}**.`, k: 'spell' };
  }

  function wordNote(S, W, i) {
    const w = W[i];
    if (MELT[w.lc] && MELT[S.lc]) {
      const [p, a] = MELT[w.lc], [q, c] = MELT[S.lc], no = nounAfter(W, i);
      if (p === q && no) return a === 'das' || c === 'das' ? { t: `After ${b(p)}, ${b('im, am')} tell you **where** something is and ${b('ins, ans')} **where to**. Here it is ${a === 'das' ? 'where to' : 'where'}: ${b(w.lc)}.`, k: 'ending' } : { t: `${isA(no, no.many ? 'p' : no.g)}, and ${b(p)} takes dative: ${p} + ${a} becomes ${b(w.lc)}.${genderWhy(no)}`, k: 'ending' };
    }
    const vb = t => forms(t).find(f => f.inf)?.inf || t.lc, mix = MIX[[vb(S), vb(w)].sort().join(' ')] || MIX[[baseOf(S), baseOf(w)].sort().join(' ')] || MIX[[S.lc, w.lc].sort().join(' ')];
    const body = w.lc.match(/^(jemand|niemand)(en|em)?$/), hit = body && S.lc.startsWith(body[1]) ? { t: `${b(body[1])} takes the endings of a der-word: **-en** as the object, **-em** in dative. Here it is ${b(w.lc)}.`, k: 'ending' } : detNote(S, W, i) || aloneNote(S, W, i) || pronNote(S, W, i) || (mix && { t: mix, k: 'word' }) || verbNote(S, W, i) || adjNote(S, W, i) || nounNote(S, W, i);
    if (hit) return hit;
    if (!real(S)) { const sp = spellNote(S, w); if (sp) return sp; }
    const d = detOf(w.lc), e = detOf(S.lc);
    if (d && e && d.stem === e.stem) return { t: `The ending has to match what it belongs to: here ${b(w.lc)}, not ${b(S.lc)}.`, k: 'ending', vague: true };
    if (d?.stem === 'd' && e?.stem === 'ein') return { t: `${b(w.lc)} is **the**, something both of you know about. ${b(S.lc)} is **a**.`, k: 'word' };
    if (e?.stem === 'd' && d?.stem === 'ein') return { t: `${b(w.lc)} is **a**, one of many. ${b(S.lc)} is **the**.`, k: 'word' };
    const x = real(S) ? mean(S) : '', y = mean(w);
    if (x && y && x !== y && !(clear(S) && clear(w))) return { t: `German uses ${b(w.w)} here, not ${b(S.w)}.`, k: 'word', vague: true };
    if (x && y && x !== y) return { t: `${b(S.w)} means ${x}. Here you need ${b(w.w)}: ${y}.`, k: 'word' };
    if (levenshtein(S.lc, w.lc) <= 2 && w.lc.length > 3) { const sp = spellNote(S, w); if (sp && !real(S)) return sp; }
    return { t: `Here it is ${b(w.w)}${y ? ` (${y})` : ''}, not ${b(S.w)}.`, k: 'word', vague: true };
  }

  function missNote(W, i) {
    const w = W[i], y = mean(w), no = nounAfter(W, i), [a, z] = clauseOf(W, i);
    if (i === z && PREFIX_EN[w.lc] !== undefined) { const v = W.slice(a, z).find(t => !detOf(t.lc) && finite(t).length); if (v) { const inf = w.lc + finite(v)[0].inf, en = inf === 'ankommen' && W.some(t => /^da?rauf$/.test(t.lc)) ? 'with drauf: to depend on it' : SEP_EN[inf] || OTHER_BY_LC[inf]?.en; if (en) return { t: `The verb is ${b(inf)}, ${en}. It splits, and ${b(w.lc)} belongs at the very end. You left it out.`, k: 'miss' }; } }
    if (w.lc === 'zu' && W[i + 1] && forms(W[i + 1]).some(f => f.tense === 'inf')) return { t: `The second verb needs a ${b('zu')} in front of it here: ${b('zu ' + W[i + 1].lc)}.`, k: 'miss' };
    if (w.lc === 'sich' || PRON_OBJ.has(w.lc) && w.lc !== 'es' && Object.values(CASES).some(c => c.includes(w.lc) && W.some(t => t.lc === c[0] && t !== w))) return { t: `You left out ${b(w.lc)}. German says you do this to yourself.`, k: 'miss' };
    if (W.length > 2 && !detOf(w.lc) && finite(w).length) { const inf = finite(w)[0].inf, en = OTHER_BY_LC[inf === 'möchten' ? 'mögen' : inf]?.en; return { t: `The verb is missing: ${b(w.lc)}${en ? `, from ${inf === 'möchten' ? 'mögen' : inf} (${en})` : ''}.`, k: 'miss' }; }
    if (detOf(w.lc) && no) return { t: `You left out ${b(w.lc)} in front of ${b(no.txt)}.${detOf(w.lc).stem === 'kein' ? ' Without it, the sentence says the opposite.' : ''}`, k: 'miss' };
    return { t: `You left out ${b(w.w)}${y ? ` (${y})` : ''}.`, k: 'miss' };
  }

  /* ---- word order ---- */
  const SUBC = list('weil dass wenn ob obwohl als während bevor nachdem damit sobald solange falls seit bis indem sodass da'), ASK = /^(wer|wen|wem|was|wo|wohin|woher|wann|warum|wieso|weshalb|wie|welche[rsmn]?|wie\w*|wo\w+)$/;
  function clauses(W) { const l = []; let a = 0; W.forEach((t, i) => { const next = W[i + 1]; if (t.stop || !next || /^(aber|denn|sondern)$/.test(next.lc) && i > a + 1 && finite(W[i + 2] || next).length + finite(W[i + 3] || next).length) { l.push([a, i]); a = i + 1; } }); return l; }
  function orderNotes(W, pos) {
    const out = [], say = (t, k = 'order', at = []) => out.push({ t, k, at }), before = (x, y) => pos[x] < pos[y], cl = clauses(W);
    let fixed = new Set();
    cl.forEach(([a0, z], ci) => {
      let a = a0; if (/^(und|oder|aber|denn|sondern)$/.test(W[a].lc) && a < z) a++;
      const span = []; for (let j = a; j <= z; j++) span.push(j);
      const isF = j => finite(W[j]).length && !detOf(W[j].lc) && W[j - 1]?.lc !== 'zu';
      let f = -1, sub = SUBC.has(W[a].lc) && isF(z) || ci > 0 && z > a + 1 && isF(z) && !isF(a) && !isF(a + 1) && (ASK.test(W[a].lc) || D[W[a].lc] || isPrep(W[a].lc));
      if (sub && isF(a + 1) && (W[a].lc === 'da' || W[a].lc === 'als' && finite(W[a + 1]).some(x => x.tense === 'would'))) sub = false; // als wäre, als hätte
      f = sub ? z : span.find(j => j > a ? isF(j) : isF(j)) ?? -1;
      const afterSub = ci > 0 && !sub && f === a && cl[ci - 1][1] - cl[ci - 1][0] > 1 && W[a - 1].raw.endsWith(',') && !/\?$/.test(W[z].raw), asIf = !sub && W[a].lc === 'als' && f === a + 1;
      const bad = f >= 0 && span.some(j => j !== f && before(j, f) !== j < f);
      const e = z, tail = !sub && f >= 0 && e > f ? PREFIX_EN[W[e].lc] !== undefined ? 'pre' : ends(W[e]) : '';
      if (bad) {
        fixed.add(f);
        if (sub) say(SUBC.has(W[a].lc) ? `${b(W[a].lc)} sends its verb to the very end: ${b('… ' + W[f].lc)}.` : `A ${ASK.test(W[a].lc) ? 'question inside a sentence' : 'part that describes something'} works like weil: its verb goes to the very end, ${b('… ' + W[f].lc)}.`, 'order', [f]);
        else if (asIf) say(`${b('als')} meaning **as if** keeps the verb right behind it: ${b('als ' + W[f].lc + ' ' + (W[f + 1]?.w || ''))}.`, 'order', [f]);
        else if (afterSub) say(`The whole first part, up to the comma, counts as first place. So the verb comes right after the comma: ${b(W[f].lc + ' ' + (W[f + 1]?.w || ''))}.`, 'order', [f]);
        else if (f === a) say(W.at(-1) && /\?$/.test(W.at(-1).raw) || W.ask ? `A yes-or-no question starts with the verb: ${b(sentence(W[f].lc) + ' ' + W[f + 1]?.w + ' …?')}` : `A request starts with the verb: ${b(sentence(W[f].lc) + ' …')}`, 'order', [f]);
        else if (ASK.test(W[a].lc)) say(`The question word comes first and the verb right behind it: ${b(sentence(W[a].w) + (f > a + 1 ? ' … ' : ' ') + W[f].lc + ' ' + (W[f + 1]?.w || '') + ' …')}`, 'order', [f]);
        else {
          const front = W.slice(a, f).map(t => t.w).join(' '), inFront = span.filter(j => j > f && before(j, f)), late = span.filter(j => j < f && !before(j, f));
          if (late.length && !inFront.length) say(`A statement can’t start with the verb, that would make it a question. Something has to stand in front of it: ${b(sentence(front) + ' ' + W[f].lc)}.`, 'order', [f]);
          else if (late.length) {
            const first = span.reduce((x, y) => before(y, x) ? y : x), second = span.filter(j => j !== first).reduce((x, y) => before(y, x) ? y : x), fine = second === f && (WHO_I[W[first].lc] !== undefined || W[first].lc === 'sie');
            for (let j = a; j < f; j++) fixed.add(j); fixed.add(first);
            say(`${fine ? 'Starting with the subject is possible too. ' : ''}Here ${b(sentence(front))} takes first place, and the verb ${b(W[f].lc)} comes right behind it${fine ? `, with ${b(W[first].lc)} after that` : ''}.`, 'order', [f]);
          }
          else { const subj = WHO_I[W[f + 1]?.lc] !== undefined || W[f + 1]?.lc === 'sie'; say(WHO_I[W[a].lc] !== undefined || W[a].lc === 'sie' ? `The verb is always in second place, right after ${b(sentence(front))}: ${b(sentence(front) + ' ' + W[f].lc + ' …')}` : `The verb is always in second place. ${b(sentence(front))} already fills the first one, so ${b(W[f].lc)} comes next${subj ? `, and ${b(W[f + 1].w)} moves behind it` : ''}.`, 'order', [f]); }
        }
      }
      if (tail && span.some(j => j !== f && j < e && before(e, j))) {
        fixed.add(e); const v = W[f].lc, inf = finite(W[f])[0].inf;
        say(tail === 'pre' && !SEP_EN[W[e].lc + inf] && !OTHER_BY_LC[W[e].lc + inf] ? `${b(W[e].lc)} belongs to the verb and goes to the very end.` : tail === 'pre' ? `${b(W[e].lc + inf)} splits up: ${b(v)} stays near the front and ${b(W[e].lc)} goes to the very end.` : tail === 'pp' ? `${b(v)} and ${b(W[e].lc)} wrap around the rest: the second verb waits until the very end.` : W[e - 1]?.lc === 'zu' ? `${b('zu ' + W[e].lc)} goes to the very end.` : AN_ZU.test(W[e].lc) ? `${b(W[e].lc)} goes to the very end.` : `The first verb ${b(v)} stays near the front, the second one, ${b(W[e].lc)}, goes to the very end.`, 'order', [e]);
      } else if (!sub && f < 0 && z > a && AN_ZU.test(W[z].lc) && span.some(j => j < z && before(z, j))) { fixed.add(z); say(`${b(W[z].lc)} is the verb of its part and goes to the end of it.`, 'order', [z]); }
      else if (!sub && f < 0 && z > a && W[z - 1].lc === 'zu' && ends(W[z]) === 'inf' && span.some(j => j < z - 1 && before(z, j))) { fixed.add(z).add(z - 1); say(`${b('zu ' + W[z].lc)} goes to the very end of its part.`, 'order', [z]); }
      if (sub && z - 1 > a && ends(W[z - 1]) && span.some(j => j < z - 1 && before(z - 1, j))) { fixed.add(z - 1); say(`The other verb, ${b(W[z - 1].lc)}, goes to the end as well, right before ${b(W[z].lc)}.`, 'order', [z - 1]); }
    });
    /* what is left once the verbs are in place */
    const left = W.map((_, i) => i).filter(i => !fixed.has(i)), seen = [...left].sort((x, y) => pos[x] - pos[y]);
    if (seen.some((x, i) => x !== left[i])) {
      const only = x => { const p = left.filter(y => y !== x), q = seen.filter(y => y !== x); return p.every((y, i) => y === q[i]); }, after = (l, x) => l[l.indexOf(x) + 1], next = x => after(left, x), nextS = x => after(seen, x);
      const np = left.find(i => { const no = nounAfter(W, i); return no && (detOf(W[i].lc) || isPrep(W[i].lc) && !MELT[W[i].lc] || MELT[W[i].lc] || ADJ.test(W[i].lc) && OTHER_BY_LC[W[i].lc.replace(ADJ, '')] && !finite(W[i]).length) && next(i) !== undefined && next(i) <= no.at && nextS(i) !== next(i); });
      const cand = left.filter(only), pick = f => cand.find(i => f(W[i], i));
      const open = cl.slice(1).map(c => c[0]).find(a => left.includes(a) && (SUBC.has(W[a].lc) || ASK.test(W[a].lc) || detOf(W[a].lc)?.stem === 'd' && !nounAfter(W, a) || /^(aber|und|oder|sondern|denn|um|ohne|statt|desto|trotzdem|andererseits)$/.test(W[a].lc)) && left.some(j => j < a && before(a, j) || j > a && before(j, a))) ?? -1;
      const pp = left.find(i => isPrep(W[i].lc) && !W[i].stop && next(i) === i + 1 && nextS(i) !== i + 1 && (PRON_OBJ.has(W[i + 1].lc) || /^(ihr|sie|wem|wen)$/.test(W[i + 1].lc) || /^[A-ZÄÖÜ]/.test(W[i + 1].w) && !nounAfter(W, i)));
      const zu = left.find(i => W[i].lc === 'zu' && next(i) === i + 1 && nextS(i) !== i + 1 && ends(W[i + 1]) === 'inf' && W[i + 1].w === W[i + 1].lc);
      let x; const vs = W.findIndex((t, i) => i && finite(W[i - 1]).length && !detOf(W[i - 1].lc) && (WHO_I[t.lc] !== undefined || t.lc === 'sie') && !(/^(es|sie|ihr)$/.test(t.lc) && W.slice(clauseOf(W, i)[0], i - 1).some(x => WHO_I[x.lc] !== undefined || x.lc === 'sie' || /^(das|jemand|niemand|wer)$/.test(x.lc) || /^[A-ZÄÖÜ]/.test(x.w) && nounOf(x.w))) && !(t.lc === 'ihr' && nounAfter(W, i)?.at === i + 1));
      if (vs > 0 && left.some(j => j > vs && before(j, vs))) say(`The subject, ${b(W[vs].w)}, comes straight after the verb here: ${b(W[vs - 1].lc + ' ' + W[vs].w)}.`, 'order', [vs]);
      else if (open >= 0) say(`${b(W[open].lc)} opens the ${cl.findIndex(c => c[0] === open) > 1 ? 'next' : 'second'} part of the sentence, right after the comma: ${b(W[open].lc + ' ' + (W[open + 1]?.w || '') + ' …')}`, 'order', [open]);
      else if (pp !== undefined) say(`${b(W[pp].lc)} stands right in front of what it belongs to: ${b(W[pp].lc + ' ' + W[pp + 1].w)}.`, 'order', [pp]);
      else if (zu !== undefined) say(`${b('zu')} stands right in front of its verb: ${b('zu ' + W[zu + 1].lc)}.`, 'order', [zu]);
      else if (np !== undefined) { const n = next(np), no = nounAfter(W, np); say(`${b(W[np].lc)} belongs to ${b(no.txt)}, so it stands right in front of it: ${b(W.slice(np, no.at + 1).map((t, i) => i ? t.w : t.lc).join(' '))}.`, 'order', [np]); void n; }
      else if ((x = pick(t => t.lc === 'nicht')) !== undefined) { const [, z] = clauseOf(W, x), n = W[x + 1]; say(x === z ? `When ${b('nicht')} cancels the whole sentence, it goes to the end.` : x + 1 === z && (ends(n) || PREFIX_EN[n.lc] !== undefined || finite(n).length) ? `${b('nicht')} cancels the whole thing here, so it goes as far back as it can: just before ${b(n.lc)}.` : `${b('nicht')} stands right before the part it cancels: ${b('nicht ' + W.slice(x + 1, Math.min(z + 1, x + 3)).map(t => t.w).join(' '))}.`, 'order', [x]); }
      else {
        const acc = left.find(i => /^(es|ihn|sie)$/.test(W[i].lc) && PRON_DAT.has(W[i + 1]?.lc) && !before(i, i + 1) && nounAfter(W, i + 1)?.at !== i + 2);
        const datN = left.find(i => { const d = detOf(W[i].lc), no = d && nounAfter(W, i), e = no && detOf(W[no.at + 1]?.lc), n2 = e && nounAfter(W, no.at + 1); return n2 && readCase(d, no, W, i)?.c === 'dat' && !isPrep(W[i - 1]?.lc) && ['acc', 'na'].includes(readCase(e, n2, W, no.at + 1)?.c) && before(n2.at, no.at); });
        const tAt = left.find(i => T_ADV.has(W[i].lc) || (isPrep(W[i].lc) && nounAfter(W, i) && T_NOUN.has(nounAfter(W, i).txt)) || W[i].lc === 'um'), pl = left.find(i => tAt !== undefined && i > tAt && (/^(hier|dort|da|zu|nach|in|im|ins|am|an|auf|bei|beim|zum|zur|aus|draußen|drinnen)$/.test(W[i].lc)) && !(nounAfter(W, i) && T_NOUN.has(nounAfter(W, i).txt)) && before(i, tAt));
        const pro = left.find(i => PRON_OBJ.has(W[i].lc) && left.some(j => j > i && before(j, i)) && WHO_I[W[i].lc] === undefined || W[i].lc === 'sich' && left.some(j => j > i && before(j, i)));
        if (acc !== undefined) say(`Two pronouns: the accusative one comes first, so ${b(W[acc].lc + ' ' + W[acc + 1].lc)}. With nouns it is the other way round.`, 'order', [acc]);
        else if (datN !== undefined) say(`The one who receives comes first, then the thing: ${b(W.slice(datN, nounAfter(W, datN).at + 1).map(t => t.w).join(' '))}, then the rest.`, 'order', [datN]);
        else if (pro !== undefined) say(`Short pronouns like ${b(W[pro].lc)} come early, before the other words: ${b(W.slice(pro, pro + 2).map(t => t.w).join(' ') + (pro + 2 < W.length ? ' …' : ''))}`, 'order', [pro]);
        else if (pl !== undefined) say(`Time comes before place: first **when** (${W.slice(tAt, (isPrep(W[tAt].lc) && nounAfter(W, tAt)?.at || tAt) + 1).map((t, i) => i ? t.w : t.lc).join(' ')}), then **where** (${W.slice(pl, (nounAfter(W, pl)?.at ?? pl) + 1).map(t => t.w).join(' ')}).`, 'order', [tAt]);
        else {
          const deg = left.find(i => /^(sehr|so|zu|ganz|ziemlich|viel|echt|wirklich|nur|auch|schon|noch|immer|erst)$/.test(W[i].lc) && next(i) === i + 1 && nextS(i) !== i + 1);
          const m = deg ?? cand[0] ?? left.find((y, i) => seen[i] !== y), n = W[m + 1], p = W[m - 1];
          if (deg === undefined && T_ADV.has(W[m].lc) && m > 1) say(`Time words like ${b(W[m].lc)} like to stand early, soon after the verb: ${b('… ' + W.slice(m - 1, m + 2).map(t => t.w).join(' ') + (m + 2 < W.length ? ' …' : ''))}`, 'order', [m]);
          else if (deg !== undefined) say(`${b(W[m].lc)} stands right before the part it is about: ${b(W.slice(m, (isPrep(n.lc) && nounAfter(W, m + 1)?.at || m + 1) + 1).map((t, i) => i ? t.w : t.lc).join(' '))}.`, 'order', [m]);
          else out.push({ t: m === 0 ? `${b(W[m].w)} comes first here: ${b(W.slice(0, 3).map(t => t.w).join(' ') + ' …')}` : `${b(W[m].w)} goes right behind ${b(p.w)}: ${b((m > 1 ? '… ' : '') + W.slice(m - 1, m + 2).map(t => t.w).join(' ') + (m + 2 < W.length ? ' …' : ''))}`, k: 'order', vague: true, at: [m] });
        }
      }
    }
    return out;
  }

  /* ---- lining up two sentences ---- */
  const key = t => TALK_WORDS[t.lc] || t.lc;
  const eq = (x, y) => key(x) === key(y) || longRaw(x.lc) === longRaw(y.lc) || (x.lc + 'e' === y.lc || y.lc + 'e' === x.lc) && forms(x).some(f => f.tense === 'now' && f.i === 0 && forms(y).some(g => g.inf === f.inf && g.tense === 'now' && g.i === 0)) && !detOf(x.lc);
  function lcs(a, c, same) {
    const L = Array.from({ length: a.length + 1 }, () => Array(c.length + 1).fill(0)); for (let i = a.length - 1; i >= 0; i--) for (let j = c.length - 1; j >= 0; j--) L[i][j] = same(a[i], c[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const out = []; let i = 0, j = 0; while (i < a.length && j < c.length) { if (same(a[i], c[j])) out.push([i++, j++]); else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; } return out;
  }
  const kin = (x, y) => { // the same word in another form, or nearly the same letters
    const d = detOf(x.lc), e = detOf(y.lc); if (d && e && d.stem === e.stem) return 3;
    if (forms(x).some(f => forms(y).some(g => g.inf === f.inf))) return 3;
    if (Object.values(CASES).some(c => c.includes(x.lc) && c.includes(y.lc))) return 3;
    const n = Math.max(x.lc.length, y.lc.length), l = levenshtein(foldRaw(x.lc), foldRaw(y.lc)); if (n > 3 && l <= Math.ceil(n / 3)) return 2;
    return d && e || MIX[[baseOf(x), baseOf(y)].sort().join(' ')] || MELT[x.lc] && MELT[y.lc] ? 1 : 0;
  };
  function line(S, W) {
    const hold = lcs(S, W, eq), to = Array(W.length).fill(-1), used = new Set(); hold.forEach(([i, j]) => { to[j] = i; used.add(i); });
    const loose = [], free = () => S.map((_, i) => i).filter(i => !used.has(i)), open = () => W.map((_, j) => j).filter(j => to[j] < 0), pairs = [];
    for (const j of open()) { const i = free().find(i => eq(S[i], W[j])); if (i !== undefined) { to[j] = i; used.add(i); } } // the same word somewhere else
    const gap = (i, j) => { const l = hold.filter(h => h[1] < j).at(-1), r = hold.find(h => h[1] > j); return (!l || i > l[0]) && (!r || i < r[0]); };
    for (const lvl of [3, 2, 1]) for (const near of [true, false]) for (const j of open()) { const i = free().find(i => kin(S[i], W[j]) >= lvl && (!near || gap(i, j))); if (i !== undefined && (near || lvl > 1)) { to[j] = i; used.add(i); pairs.push([i, j]); } }
    for (const j of open()) { const i = free().find(i => gap(i, j)); if (i !== undefined) { to[j] = i; used.add(i); pairs.push([i, j]); } }
    for (const j of open()) if (detOf(W[j].lc)?.stem === 'kein') { const i = free().find(i => S[i].lc === 'nicht'); if (i !== undefined) { to[j] = i; used.add(i); pairs.push([i, j]); loose.push(j); } } // nicht for kein
    const missing = open(), extra = free(); // where each word of the answer stood in yours; a missing word is no order mistake
    let pos = to.map(x => x); [...missing, ...loose].sort((x, y) => x - y).forEach(j => { pos[j] = j ? pos[j - 1] + .01 : -1; });
    const moved = W.some((_, j) => j && pos[j] < pos[j - 1]);
    return { pairs: pairs.sort((x, y) => x[1] - y[1]), missing, extra, pos, moved, cost: pairs.length * 2 + missing.length * 2 + extra.length * 2 + (moved ? 1 + (W.length - missing.length - pairs.length - hold.length) * .5 : 0) + (eq(S[0], W[0]) ? 0 : .4) }; // of two right answers, the one that starts like yours
  }

  function compare(said, wants, ask = false) {
    const mk = s => { const l = cut(s); if (l[0]) l[0].first = true; l.forEach((t, i) => { if (i && /[.!?]$/.test(l[i - 1].raw)) t.first = true; }); return l; };
    const S = mk(said); if (!S.length) return null;
    let best = null; for (const a of wants) { const W = mk(a); if (!W.length) continue; W.ask = ask || /\?/.test(a); const l = line(S, W); if (!best || l.cost < best.cost) best = { ...l, W }; }
    if (!best) return null;
    const { W, pairs, missing, extra, pos, moved } = best, notes = [], hit = new Set();
    if (pairs.length + missing.length + extra.length > Math.max(3, W.length * .7)) return { notes: [], far: true, W, S };
    const melted = new Set();
    for (const j of W.keys()) { const m = W[j].lc.match(AN_ZU), inf = m && W[j].lc.replace(m[1] + 'zu', m[1]); if (m && S.some(t => t.lc === 'zu') && S.some(t => t.lc === inf)) { melted.add(j); hit.add(j); S.forEach((t, i) => { if (t.lc === 'zu' || t.lc === inf) melted.add('s' + i); }); notes.push({ t: `With a split verb, **zu** goes in between: ${b(m[1] + '·zu·' + W[j].lc.slice(m[1].length + 2))}.`, k: 'verb' }); } }
    for (const j of W.keys()) { const m = MELT[W[j].lc]; if (m) { const i = S.findIndex((t, i) => t.lc === m[0] && S[i + 1]?.lc === m[1]); if (i >= 0 && pairs.some(p => p[1] === j && p[0] - i in [0, 0])) { melted.add(j).add('s' + i).add('s' + (i + 1)); notes.push({ t: `${b(m.join(' '))} melts into one word: ${b(W[j].lc)}.`, k: 'word' }); hit.add(j); } } }
    for (const [i, j] of pairs) { const m = missing.find(m => S[i].lc === W[m].lc + W[j].lc && PREFIX_EN[W[m].lc] !== undefined && finite(W[j]).length); if (m !== undefined) { melted.add(j).add(m); hit.add(j).add(m); notes.push({ t: `${b(W[m].lc + finite(W[j])[0].inf)} splits up in a sentence: ${b(W[j].lc)} takes the verb’s place and ${b(W[m].lc)} goes to the very end.`, k: 'verb' }); } }
    for (const [i, j] of pairs) if (!melted.has(j)) { hit.add(j); notes.push(wordNote(S[i], W, j)); }
    for (const j of missing) if (!melted.has(j)) { hit.add(j); notes.push(missNote(W, j)); }
    for (const i of extra) if (!melted.has('s' + i)) { const d = detOf(S[i].lc), y = mean(S[i]); notes.push({ t: d?.stem === 'ein' && S[i + 1] && nounOf(S[i + 1].w) ? `No ${b(S[i].lc)} here: German leaves the article out in front of ${b(S[i + 1].w)}.` : `${b(S[i].w)} is one word too many${y ? ` (${y})` : ''}.`, k: 'extra' }); }
    if (moved) { const o = orderNotes(W, pos); o.forEach(n => n.at.forEach(j => hit.add(j))); notes.push(...o); }
    const rank = { order: 0, verb: 1, ending: 1, word: 2, miss: 2, extra: 3, spell: 4 };
    notes.sort((x, y) => (x.vague ? 9 : rank[x.k]) - (y.vague ? 9 : rank[y.k]));
    return { notes: notes.filter((n, i) => notes.findIndex(m => m.t === n.t) === i), W, S, hit, marked: W.map((t, j) => hit.has(j) ? t.raw.replace(t.w, `*${t.w}*`) : t.raw).join(' ') };
  }

  /* The same statement with the time word in the other place: "Heute hab ich …" is as right as "Ich hab heute …" */
  const FRONT = list('heute morgen gestern jetzt abends morgens nachts bald später manchmal übermorgen vorgestern vielleicht leider'), HOLD = list('bis von ab seit für noch erst schon nur auch nicht immer so sehr zu gleich und oder wie als');
  function turned(de) {
    if (/[,?!:;„“…]|\.\s/.test(de)) return ''; const end = (de.match(/\.$/) || [''])[0], W = de.replace(/\.$/, '').split(/\s+/), lc = W.map(w => w.toLowerCase());
    const subj = i => WHO_I[lc[i]] !== undefined || lc[i] === 'sie', small = (w, i) => w === 'Sie' && i && !/^sie$/.test(w) ? w : w.toLowerCase(), cap = sentence;
    const fin = i => W[i] && finite({ w: lc[i], lc: lc[i] }).length > 0;
    if (W.length < 4 || !fin(1)) return '';
    if (subj(0)) {
      const k = lc.findIndex((w, i) => i > 1 && FRONT.has(w)); if (k < 0 || W[k] !== lc[k] || lc.filter(w => FRONT.has(w)).length > 1 || HOLD.has(lc[k - 1]) || /^(früh|noch|nicht|und|oder|wieder)$/.test(lc[k + 1]) || /^[A-ZÄÖÜ]/.test(W[k + 1] || '') && T_NOUN.has(W[k + 1])) return '';
      if (W[0] === 'Sie' && fin(1) && finite({ w: lc[1], lc: lc[1] }).some(f => f.i === 5)) return ''; // they or you: can't tell the capital
      return [cap(lc[k]), W[1], small(W[0], 0), ...W.slice(2).filter((_, i) => i + 2 !== k)].join(' ') + end;
    }
    if (FRONT.has(lc[0]) && subj(2) && !lc.slice(1).some(w => FRONT.has(w))) { let k = 3; while (PRON_OBJ.has(lc[k])) k++; if (/^(immer|nie|oft|noch|schon|auch|mal|nicht|erst|nur)$/.test(lc[k]) || k >= W.length) return ''; return [cap(W[2]), W[1], ...W.slice(3, k), lc[0], ...W.slice(k)].join(' ') + end; }
    return '';
  }
  return { compare, turned, nounOf, forms, detOf, kin, cut, mean, real, ADJ };
})();
const alsoTurned = de => { const t = FX.turned(de); return t ? [t] : []; };

/* An ending is not a spelling slip: kein for keine, gutes for guten. word: a card for one word, where a small slip may pass */
function isFormSlip(typed, want, strict) {
  const S = FX.cut(typed), W = FX.cut(want); if (S.length !== W.length) return false;
  return S.some((s, i) => { const w = W[i]; if (s.lc === w.lc || foldRaw(s.lc) === foldRaw(w.lc)) return false;
    const d = FX.detOf(s.lc), e = FX.detOf(w.lc); if (d && e) return true;
    if (!strict && W.length < 2) return false;
    if (FX.forms(s).some(f => FX.forms(w).some(g => g.inf === f.inf))) return true;
    const a = FX.nounOf(s.w[0].toUpperCase() + s.w.slice(1)), n = FX.nounOf(w.w); if (a && n && a.n === n.n && a.tail === n.tail) return true;
    const st = x => x.replace(FX.ADJ, ''); return w.lc === w.w && st(s.lc).length > 2 && (st(s.lc) === st(w.lc) || st(s.lc) === w.lc || s.lc === st(w.lc)) && !!OTHER_BY_LC[st(w.lc)]; });
}

/* What went wrong on this card. {notes: up to three reasons with marks for hl(), sure, marked: the answer with the changed words marked} */
function diagnose(card, said) {
  const none = { notes: [], sure: false, marked: '' }; said = String(said || '').trim(); if (!said || !card) return none;
  const wants = Array.isArray(card.a) ? card.a : [card.a], gap = /[A-Za-zÄÖÜäöüß]*_{2,}/, q = bare(card.q || ''), out = r => {
    if (!r || !r.notes.length) return none;
    return { notes: r.notes.slice(0, 3).map(n => n.t), more: r.notes.length > 3, sure: !r.notes[0].vague, marked: r.marked, kinds: r.notes.map(n => n.k) };
  };
  if (card.src?.t === 'w' && card.kind === 'pick' && !gap.test(q)) { // the wrong word was picked: say what that one is
    const w = WORDS.find(x => x.en === said), g = !w && WORDS.find(x => withArt(x) === said || x.de === said);
    return w && w.id !== card.src.id ? { notes: [`**${w.en}** would be **${withArt(w)}**.`], sure: true, marked: '' } : g && g.id !== card.src.id ? { notes: [`**${withArt(g)}** means ${g.en}.`], sure: true, marked: '' } : none;
  }
  if (gap.test(q) && !card.hear) {
    const fill = x => q.replace(/^[^=]*= (?=.*_{2,})/, '').replace(/\s*\([^)]*\)/g, '').replace(gap, () => x), piece = /[A-Za-zÄÖÜäöüß]_{2,}/.test(q);
    if ((q.match(/_{2,}/g) || []).length > 1) return none;
    if (piece && wants[0].length < 3) return none;
    const whole = wants.some(a => FX.cut(said).length > FX.cut(a).length + 2) ? said : fill(said);
    const r = FX.compare(whole, wants.map(fill)), talk = /^(b8|b9|c12|c13|v7|v8|v10|x5)$/.test(card.src?.t === 'p' ? card.src.id : ''); // these cards are about which word goes with which, so a dictionary meaning would mislead
    if (r?.notes && card.src?.t === 'p') r.notes = r.notes.filter(n => !n.vague && !(talk && ['word', 'miss', 'extra'].includes(n.k))); // the rule of the pattern says more
    return { ...out(r), marked: '' };
  }
  if (!['type', 'build', 'speak'].includes(card.kind) || card.src?.t === 'p' && card.kind !== 'build' && card.dir !== 'en-de' && FX.cut(wants[0]).length < 2) {
    if (card.kind !== 'type') return none;
  }
  const ask = /\?/.test(card.end || '') || /\?$/.test(card.full || ''), got = FX.compare(said, wants, ask);
  if (got && card.src?.t === 'p' && card.kind === 'type') got.notes = got.notes.filter(n => !n.vague);
  const r = out(got);
  if (card.kind === 'speak') { const k = r.kinds?.map(x => x !== 'spell') || []; return { ...r, notes: r.notes.filter((_, i) => k[i]), marked: '' }; } // the microphone wrote it, so spelling is not yours
  return card.src?.t === 's' || card.sent || card.kind === 'build' ? r : { ...r, marked: '' };
}
