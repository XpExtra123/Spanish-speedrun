/* Spanish mistake diagnostic engine for Camino Español (Latin American Spanish). DOM-free, runs after engine.js.
   FX.compare(said, accepted) aligns your words with the closest right answer, marks exact changed words with *...*,
   and derives the reason: ser/estar, por/para, pero/sino, saber/conocer, pedir/preguntar, muy/mucho, bien/bueno,
   accents/tildes, ñ, al/del, se lo, personal a, hay/está, stressed-a (el agua fría), Greek -ma/-pa/-ta, -o fem. traps,
   gender/number (-z → -ces), apocopation, verbs & subjunctive cues, gustar, double negatives, calques, or word order.
   Sets sure: false when it cannot genuinely derive a reason so the UI falls back to the card/pattern rule. */

const FX = (() => {
  const CH = 'A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9';
  const LEAD = new RegExp(`^([^${CH}]*)`), TRAIL = new RegExp(`([^${CH}]*)$`);
  const flatV = s => stripVowels(String(s || '').toLowerCase());
  const flatN = s => flatV(s).replace(/ñ/g, 'n');
  const b = s => `**${s}**`, list = s => new Set(s.split(' ')), cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  const cut = s => {
    const out = bare(String(s || '')).trim().split(/\s+/).filter(Boolean).map(raw => {
      const pre = (raw.match(LEAD) || [''])[0], suf = (raw.match(TRAIL) || [''])[0];
      const w = raw.slice(pre.length, raw.length - suf.length);
      return { raw, pre, w, suf, lc: w.toLowerCase(), stop: /[,;:–—.?!…]$/.test(raw), first: false };
    }).filter(t => t.w);
    if (out[0]) out[0].first = true;
    for (let i = 1; i < out.length; i++) if (/[.!?…]$/.test(out[i - 1].raw)) out[i].first = true;
    return out;
  };
  const markTok = t => `${t.pre}*${t.w}*${t.suf}`;
  const noteObj = (said, better, why, k, extra = {}) => ({ said: String(said || ''), better: String(better || ''), why, t: why, k, ...extra });

  /* ---- verb morphology index (built from engine.js tables + WORDS) ---- */
  const FORMS = Object.create(null);
  const TENSE_NAME = { inf: 'infinitive', pres: 'present', pret: 'preterite', imp: 'imperfect', fut: 'future', cond: 'conditional', subj: 'present subjunctive', impSubj: 'imperfect subjunctive', cmd: 'command', pp: 'past participle', ger: 'gerund', vos: 'vos present' };
  const WHO = ['yo', 'tú', 'él/ella/usted', 'nosotros', 'ustedes/ellos'];
  const WHO_I = { yo: 0, tú: 1, tu: 1, vos: 1, él: 2, ella: 2, usted: 2, ud: 2, nosotros: 3, nosotras: 3, ustedes: 4, uds: 4, ellos: 4, ellas: 4 };
  const addF = (form, inf, tense, i) => {
    const k = String(form || '').split(' ')[0].toLowerCase().trim();
    if (!k || k === '—' || /[(—]/.test(k)) return;
    const arr = (FORMS[k] ??= []);
    if (!arr.some(f => f.inf === inf && f.tense === tense && f.i === i)) arr.push({ inf, tense, i });
  };
  const addConj = (inf, v) => {
    addF(inf, inf, 'inf', 0); addF(v.vos, inf, 'vos', 1); addF(v.participle, inf, 'pp', 0); addF(v.gerund, inf, 'ger', 0);
    for (const [k, t] of [['present', 'pres'], ['preterite', 'pret'], ['imperfect', 'imp'], ['future', 'fut'], ['conditional', 'cond'], ['subjPres', 'subj'], ['subjImp', 'impSubj'], ['impAff', 'cmd']]) (v[k] || []).forEach((f, i) => addF(f, inf, t, i));
    (v.subjImpSe || []).forEach((f, i) => addF(f, inf, 'impSubj', i));
  };
  const coreInfs = uniq([...Object.keys(SPECIAL_ES), ...REG_AR.map(x => x[0]), ...REG_ER.map(x => x[0]), ...REG_IR.map(x => x[0]), ...(typeof STRONG_ES !== 'undefined' ? STRONG_ES.map(x => x.inf) : [])]);
  for (const inf of coreInfs) addConj(inf, conjugateFull(inf));
  if (typeof WORDS !== 'undefined') for (const w of WORDS) {
    const inf = w.es.toLowerCase().trim();
    if (w.pos === 'v' && /^[a-záéíóúüñ]+(ar|er|ir)$/.test(inf) && !coreInfs.includes(inf)) addConj(inf, conjugateReg(inf, inf.slice(-2)));
  }
  const forms = t => FORMS[t.lc] || (typeof VERB_FORMS !== 'undefined' && VERB_FORMS[t.lc] ? [{ inf: VERB_FORMS[t.lc][0], tense: t.lc === VERB_FORMS[t.lc][0] ? 'inf' : '', i: -1 }] : []);
  const infsOf = t => uniq(forms(t).map(f => f.inf));
  const isConj = t => forms(t).some(f => !['inf', 'pp', 'ger'].includes(f.tense));
  const sameVerb = (a, c) => forms(a).some(x => forms(c).some(y => x.inf === y.inf));

  /* ---- determiners, pronouns & nouns ---- */
  const DET_INFO = {};
  for (const [fam, entries] of [
    ['def', 'el:m:sg la:f:sg los:m:pl las:f:pl al:m:sg del:m:sg'],
    ['indef', 'un:m:sg una:f:sg unos:m:pl unas:f:pl'],
    ['dem', 'este:m:sg esta:f:sg estos:m:pl estas:f:pl ese:m:sg esa:f:sg esos:m:pl esas:f:pl aquel:m:sg aquella:f:sg aquellos:m:pl aquellas:f:pl'],
    ['poss', 'mi::sg mis::pl tu::sg tus::pl su::sg sus::pl nuestro:m:sg nuestra:f:sg nuestros:m:pl nuestras:f:pl'],
    ['ind', 'algún:m:sg alguna:f:sg algunos:m:pl algunas:f:pl ningún:m:sg ninguna:f:sg ningunos:m:pl ningunas:f:pl'],
    ['q', 'mucho:m:sg mucha:f:sg muchos:m:pl muchas:f:pl poco:m:sg poca:f:sg pocos:m:pl pocas:f:pl otro:m:sg otra:f:sg otros:m:pl otras:f:pl todo:m:sg toda:f:sg todos:m:pl todas:f:pl'],
  ]) for (const x of entries.split(' ')) { const [lc, g, num] = x.split(':'); DET_INFO[lc] = { fam, g, num, lc }; }
  const detOf = lc => DET_INFO[lc] || null;
  const ART_SET = list('el la los las un una unos unas');
  const PREPS = list('a de en con sin por para sobre entre hasta hacia desde según contra bajo tras ante mediante durante');
  const OBJ_PRON = list('me te se le les lo la los las nos');
  const IO_PRON = list('me te le les nos se'), DO_PRON = list('lo la los las');
  const STRESSED_A = list('agua alma área arma aula hacha hambre águila acta ancla ave haba asma');
  const GREEK_MA = list('problema mapa tema idioma día sistema programa clima poema planeta drama sofá telegrama diploma esquema dilema fantasma síntoma pijama yoga');
  const FEM_O = list('mano foto moto radio'), DAYS = list('lunes martes miércoles jueves viernes sábado domingo');
  const Z_PLURALS = Object.fromEntries('lápices:lápiz luces:luz veces:vez paces:paz voces:voz narices:nariz felices:feliz raíces:raíz cruces:cruz peces:pez jueces:juez arroces:arroz maíces:maíz actrices:actriz cicatrices:cicatriz'.split(' ').map(x => x.split(':')));
  const BACK_INF = { gusta: 'gustar', gustan: 'gustar', gustó: 'gustar', gustaba: 'gustar', encanta: 'encantar', encantan: 'encantar', encantó: 'encantar', falta: 'faltar', faltan: 'faltar', importa: 'importar', importan: 'importar', interesa: 'interesar', interesan: 'interesar', duele: 'doler', duelen: 'doler', molesta: 'molestar', molestan: 'molestar', parece: 'parecer', parecen: 'parecer', queda: 'quedar', quedan: 'quedar', fascina: 'fascinar', fascinan: 'fascinar' };
  const NEG_PAIRS = [['algo', 'nada'], ['alguien', 'nadie'], ['también', 'tampoco'], ['siempre', 'nunca'], ['algún', 'ningún'], ['alguno', 'ninguno'], ['alguna', 'ninguna'], ['algunos', 'ningunos'], ['algunas', 'ningunas'], ['o', 'ni']];
  const NEG_LEAD = list('nunca jamás nadie nada tampoco ningún ninguno ninguna');
  const APOC = { bueno: 'buen', malo: 'mal', primero: 'primer', tercero: 'tercer', grande: 'gran', alguno: 'algún', ninguno: 'ningún', cualquiera: 'cualquier', santo: 'san' };
  const VOS_END = /(áis|éis|asteis|isteis|abais|íais|aréis|eréis|iréis|aríais|eríais|iríais)$/;
  const VOS_IRREG = list('vosotros vosotras vuestro vuestra vuestros vuestras os sois vais dais veis tenéis hacéis podéis sabéis queréis decís venís estáis habéis salís oís dormís pedís vivís coméis habláis escribís');
  const SUBJ_SINGLE = list('ojalá quizá quizás');
  const SUBJ_TRIG = /\b(quiero|quieres|quiere|queremos|quieren|espero|esperas|espera|esperamos|esperan|dudo|dudas|duda|dudamos|dudan|no creo|no pienso|no parece|es importante|es necesario|es mejor|es posible|es imposible|es probable|es bueno|es malo|ojalá|para|antes de|después de|sin|hasta|a menos|con tal de|en caso de|aunque|cuando|mientras|como si|me alegro de|tengo miedo de|temo|pido|recomiendo|sugiero|necesito|prefiero)\s+que\b|\bojalá\b/i;

  const EXTRA_NOUNS = Object.create(null);
  for (const [g, words] of Object.entries({
    fa: 'agua/aguas alma/almas área/áreas arma/armas aula/aulas hacha/hachas hambre águila/águilas acta/actas ancla/anclas ave/aves',
    m: 'problema/problemas mapa/mapas tema/temas idioma/idiomas día/días sistema/sistemas programa/programas clima/climas poema/poemas planeta/planetas drama/dramas sofá/sofás libro/libros taco/tacos café/cafés carro/carros gato/gatos perro/perros lápiz/lápices hombre/hombres niño/niños pie/pies tiempo/tiempos cine/cines país/países corazón/corazones avión/aviones',
    f: 'mano/manos foto/fotos moto/motos radio/radios mesa/mesas casa/casas calle/calles noche/noches tarde/tardes leche luz/luces vez/veces voz/voces paz gente mujer/mujeres canción/canciones ciudad/ciudades nación/naciones estación/estaciones clase/clases',
  })) for (const item of words.split(' ')) {
    const [es, pl = ''] = item.split('/');
    if (!EXTRA_NOUNS[es]) EXTRA_NOUNS[es] = { es, g, pl };
    if (pl && !EXTRA_NOUNS[pl]) EXTRA_NOUNS[pl] = { es, g, pl, many: true };
  }
  const nounOf = lc => {
    lc = String(lc || '').toLowerCase();
    const n = (typeof NOUN_BY_LC !== 'undefined' && NOUN_BY_LC[lc]) || null;
    if (n && 'mffap'.includes(n.g || '-')) {
      const many = n.g === 'p' || (n.pl && n.pl !== '-' && n.pl.toLowerCase() === lc && n.pl.toLowerCase() !== n.es.toLowerCase());
      return { n, es: n.es, g: n.g, many, stressedA: n.g === 'fa' || STRESSED_A.has(n.es.toLowerCase()) };
    }
    const ex = EXTRA_NOUNS[lc];
    return ex ? { n: ex, es: ex.es, g: ex.g, many: !!ex.many, stressedA: ex.g === 'fa' || STRESSED_A.has(ex.es) } : null;
  };
  const nounAfter = (W, i) => {
    for (let j = i + 1; j < W.length && j <= i + 2; j++) {
      if (W[j - 1]?.stop) return null;
      const no = nounOf(W[j].lc);
      if (no && !DET_INFO[W[j].lc] && !PREPS.has(W[j].lc)) return { ...no, at: j };
      if (PREPS.has(W[j].lc) || (isConj(W[j]) && !DET_INFO[W[j].lc])) return null;
    }
    return null;
  };
  const nounGenderLabel = no => no.many ? 'plural' : (no.g === 'm' ? 'masculine' : no.stressedA ? 'feminine (stressed initial **a-**, so singular takes **el/un**)' : 'feminine');
  const genderRuleHint = lc => {
    const no = nounOf(lc); if (!no || no.many) return '';
    if (no.stressedA) return ` Feminine noun starting with stressed **a-** takes **el/un** in singular, while adjectives stay feminine (${b('el ' + lc + ' fría')}).`;
    if (GREEK_MA.has(no.es.toLowerCase())) return ` Greek-origin **-ma/-pa/-ta** nouns (and ${b('el día')}) are masculine exceptions.`;
    if (FEM_O.has(no.es.toLowerCase())) return ` Classic **-o** feminine exception (like ${b('la mano, la foto, la moto')}).`;
    const r = typeof GENDER_SUFFIX_RULES !== 'undefined' && GENDER_SUFFIX_RULES.find(([re, g]) => g === (no.g === 'm' ? 'el' : 'la') && re.test(no.es.toLowerCase()));
    return r ? ` ${r[2]}` : '';
  };

  /* ---- pairwise confusions (static + auto-conjugated ser/estar, saber/conocer, pedir/preguntar, pret/imp) ---- */
  const MIX = Object.fromEntries(`ser estar=**ser** is for identity, origin, time, traits and events. **estar** is for location, mood, temporary states and progressives.
por para=**por** = cause, exchange, through, duration, means. **para** = purpose, destination, recipient, deadline, opinion.
pero sino=**pero** adds a contrast ("but"). **sino** replaces a negative ("but rather"). Use **sino que** before a conjugated verb.
saber conocer=**saber** = facts, information, how to do something. **conocer** = people, places, familiarity.
pedir preguntar=**pedir** = ask for / order something. **preguntar** = ask a question.
muy mucho=**muy** modifies adjectives/adverbs (muy bien, muy grande). **mucho** modifies verbs/nouns (mucho tiempo, trabajo mucho).
bien bueno=**bien** is an adverb (how something is done, or with **estar**). **bueno** is an adjective describing a noun.
bien buen=**bien** is an adverb ("well"). **buen** is the short form of **bueno** ("good") before a masculine singular noun.
buen bueno=Before a masculine singular noun, **bueno** shortens to **buen** (un buen día). After the noun or alone, use **bueno**.
mal malo=**mal** is an adverb ("badly"), or short **malo** before a masc. sg. noun. **malo** is an adjective ("bad", or sick/spoiled with **estar**).
mal mala=**mal** is an adverb or short masc. sg. form. Before a feminine noun, always use **mala**.
tu tú=**tu** (no accent) = your. **tú** (with accent) = you.
el él=**el** (no accent) = the (masc.). **él** (with accent) = he.
si sí=**si** (no accent) = if. **sí** (with accent) = yes / oneself.
mi mí=**mi** (no accent) = my. **mí** (with accent) = me (after a preposition: para mí).
se sé=**se** (no accent) = reflexive / passive / replaces le before lo. **sé** (with accent) = I know (**saber**) or be! (**ser**).
te té=**te** (no accent) = you (object pronoun). **té** (with accent) = tea.
de dé=**de** (no accent) = of / from. **dé** (with accent) = give (subjunctive / **usted** command of **dar**).
mas más=**más** (with accent) = more. **mas** (no accent) = literary "but".
que qué=**que** = that / which / than. **qué** (with accent) = what? / what!
como cómo=**como** = like / as / I eat. **cómo** (with accent) = how?
donde dónde=**donde** = where (relative). **dónde** (with accent) = where?
adonde adónde=**adonde** = where to (relative). **adónde** (with accent) = where to?
cuando cuándo=**cuando** = when (conjunction). **cuándo** (with accent) = when?
quien quién=**quien** = who (relative). **quién** (with accent) = who?
cual cuál=**cual** = which (relative). **cuál** (with accent) = which?
cuanto cuánto=**cuanto** = as much/all that. **cuánto** (with accent) = how much?
aun aún=**aun** = even (no accent). **aún** = still / yet (same as **todavía**).
porque porqué=**porque** = because (one word, no accent). **por qué** = why? (two words, accent). **porqué** = the reason (noun).
esta está=**esta** = this (fem.). **está** = is (**estar**).
esta ésta=Modern RAE writes **esta** without an accent for both "this" and "this one".
este esté=**este** = this (masc.). **esté** = be (present subjunctive of **estar**).
este éste=Modern RAE writes **este** without an accent for both "this" and "this one".
hablo habló=**hablo** = I speak (present). **habló** = he/she/usted spoke (preterite). Stress shifts the tense!
hablaba hablé=**hablaba** (imperfect) = used to speak / was speaking. **hablé** (preterite) = spoke (completed).
papa papá=**papa** = potato (or pope). **papá** = dad.
año ano=The **ñ** is critical: **año** = year, while **ano** means anus.
solo sólo=Modern RAE writes **solo** without an accent for both "alone" and "only".
hacia hacía=**hacia** = toward. **hacía** = was doing / used to do (**hacer**).
bebe bebé=**bebe** = drinks (**beber**). **bebé** = baby.
hubo había=**hubo** (preterite) = there was (an event that occurred). **había** (imperfect) = there was / there were (background).
le se=Before **lo, la, los, las**, indirect **le/les** ALWAYS turns into **se** (**se lo di**, never le lo di).
les se=Before **lo, la, los, las**, indirect **le/les** ALWAYS turns into **se** (**se lo di**, never les lo di).
lo le=In Latin American Spanish, **lo** is the standard direct object ("him/it") and **le** is indirect ("to him/her").
ustedes vosotros=Latin American Spanish always uses **ustedes** for plural "you" (not Spain's **vosotros**).
hay está=Use **hay** for existence ("there is a bank"). Use **está/están** for the location of a specific thing ("the bank is here").
hay están=Use **hay** for existence ("there are…"). Use **están** for the location of specific things ("they are…").
hay es=**hay** = there is / there are (existence). **es** = it is (identity/definition).
llevar traer=**llevar** = take/carry away from here. **traer** = bring toward here.
volver devolver=**volver** / **regresar** = to go back (a person). **devolver** = to return an object.
regresar devolver=**regresar** / **volver** = to go back (a person). **devolver** = to return an object.
ir irse=**ir** = to go somewhere. **irse** = to leave / go away from here.
voy me=Use **ir** to go to a place (**voy**), or **irse** (**me voy**) to mean "I'm leaving".
vaya iba=**vaya** = present subjunctive / command of **ir**. **iba** = imperfect ("was going / used to go").
haya allá=**haya** = subjunctive of **haber** ("there may be"). **allá** = over there. **halla** = finds.
hecho echo=**hecho** = made/done (**hacer**) or "fact". **echo** = I throw (**echar**).
ves vez=**ves** = you see (**ver**). **vez** = time / occasion (**una vez**).
has haz=**has** = you have (aux. **haber**). **haz** = do/make! (**tú** command of **hacer**).
cayó calló=**cayó** = fell (**caer**). **calló** = went quiet (**callar**).
acá aquí=Both mean "here". **acá** is warmer/more directional ("over here"), very common across LatAm.
allá allí=Both mean "there". **allá** suggests a farther or less specific spot ("over there").
librería biblioteca=False friend: **librería** = bookstore. **biblioteca** = library.
sopa jabón=False friend: **sopa** = soup. **jabón** = soap.
carpeta alfombra=False friend: **carpeta** = folder (or binder). **alfombra** = carpet / rug.
éxito salida=False friend: **éxito** = success. **salida** = exit.
embarazada avergonzada=False friend: **embarazada** = pregnant. **avergonzada** = embarrassed.
actualmente realmente=False friend: **actualmente** = currently / nowadays. **realmente** = actually / really.
asistir atender=False friend: **asistir a** = to attend. **atender** = to assist / serve / pay attention to.
sensible sensato=False friend: **sensible** = sensitive. **sensato** = sensible / reasonable.
realizar darse=**realizar** = to carry out / achieve. "To realize (notice)" is **darse cuenta (de)**.
soportar apoyar=False friend: **soportar** = to endure / tolerate. **apoyar** = to support.
introducir presentar=**presentar** = to introduce a person. **introducir** = to insert / introduce a topic.
largo grande=False friend: **largo** = long. **grande** = large / big.
ropa cuerda=False friend: **ropa** = clothes. **cuerda** = rope.
escuchar oír=**escuchar** = to listen actively. **oír** = to hear (perceive sound).
mirar ver=**mirar** = to look at / watch. **ver** = to see.
al el=**al** is the mandatory contraction of **a + el** ("to the").
del el=**del** is the mandatory contraction of **de + el** ("of/from the").
algo nada=After **no** (or a negative), Spanish requires **nada** ("nothing"), never **algo**.
alguien nadie=After **no**, Spanish requires **nadie** ("nobody"), never **alguien**.
también tampoco=With negatives, use **tampoco** ("neither / not either"), not **también**.
siempre nunca=With negatives, use **nunca** ("never"), not **siempre**.
algún ningún=After **no**, Spanish uses **ningún** ("not any / no"), not **algún**.
alguno ninguno=After **no**, Spanish uses **ninguno** ("none"), not **alguno**.
alguna ninguna=After **no**, Spanish uses **ninguna** ("not any / no"), not **alguna**.`.split('\n').map(l => { const [k, v] = l.split(/=(.*)/); return [k.split(' ').sort().join(' '), v]; }));
  const regPair = (x, y, msg) => { const k = [x, y].sort().join(' '); if (!MIX[k]) MIX[k] = msg; };
  // Auto-populate conjugated ser/estar, saber/conocer, pedir/preguntar, and preterite/imperfect twins across all persons
  const [cSer, cEst, cSab, cCon, cPed, cPre] = ['ser', 'estar', 'saber', 'conocer', 'pedir', 'preguntar'].map(conjugateFull);
  for (let i = 0; i < 5; i++) {
    for (const key of ['present', 'preterite', 'imperfect', 'subjPres']) regPair(cSer[key][i], cEst[key][i], `**${cSer[key][i]}** (ser) is for identity, origin, traits, time or events. **${cEst[key][i]}** (estar) is for location or temporary states.`);
    for (const key of ['present', 'preterite', 'imperfect']) regPair(cSab[key][i], cCon[key][i], `**${cSab[key][i]}** (saber) = facts or skills. **${cCon[key][i]}** (conocer) = people, places, familiarity.`);
    for (const key of ['present', 'preterite']) regPair(cPed[key][i], cPre[key][i], `**${cPed[key][i]}** (pedir) = ask for / order something. **${cPre[key][i]}** (preguntar) = ask a question.`);
  }
  regPair('sido', 'estado', '**sido** is the participle of **ser** (identity/events). **estado** is of **estar** (location/states).');
  regPair('siendo', 'estando', '**siendo** is from **ser**. **estando** is from **estar** (location/temporary state).');
  for (const [inf, pMean, iMean] of [
    ['ser', 'completed event or "went"', 'ongoing background description'],
    ['tener', 'got/had for a bounded moment', 'used to have / was having'],
    ['saber', 'found out', 'knew (ongoing state)'],
    ['conocer', 'met for the first time', 'knew / was familiar with'],
    ['querer', 'tried (neg: refused)', 'wanted (ongoing wish)'],
    ['poder', 'managed to (succeeded)', 'was able to / could in general'],
    ['estar', 'was there for a bounded stretch', 'ongoing location or state'],
    ['hacer', 'did/made (completed)', 'used to do / was doing'],
    ['decir', 'said (one time)', 'used to say / was saying'],
    ['ver', 'saw (completed)', 'used to see / was watching'],
  ]) {
    const c = conjugateFull(inf);
    for (let i = 0; i < 5; i++) regPair(c.preterite[i], c.imperfect[i], `**${c.preterite[i]}** (preterite) = ${pMean}. **${c.imperfect[i]}** (imperfect) = ${iMean}.`);
  }

  const pairKey = (x, y) => MIX[[x, y].sort().join(' ')] || '';
  const PRET_ACC_TWINS = list('hablo llamo paso tomo camino llevo entro termino espero compro canto bailo cocino limpio estudio trabajo escucho miro pregunto ayudo descanso olvido necesito ceno');
  const mean = t => {
    const x = typeof lookupWord === 'function' ? lookupWord(t.w) || lookupWord(t.lc) : null;
    return x && x.en && x.en !== 'a name' ? x.en.replace(/\s*\([^)]*\)/g, '').split(/[;/,]/)[0].trim() : '';
  };
  const real = t => !!(FORMS[t.lc] || (typeof FUNC_WORDS !== 'undefined' && FUNC_WORDS[t.lc]) || (typeof WORD_BY_LC !== 'undefined' && WORD_BY_LC[t.lc]) || (typeof VERB_FORMS !== 'undefined' && VERB_FORMS[t.lc]) || (typeof NUM_BY_WORD !== 'undefined' && NUM_BY_WORD[t.lc]) || DET_INFO[t.lc] || PREPS.has(t.lc) || OBJ_PRON.has(t.lc) || EXTRA_NOUNS[t.lc] || (t.w[0] !== t.lc[0] && !t.first));

  /* ---- exact spelling slip diffing ---- */
  function spellNote(S, w) {
    const s = S.lc, t = w.lc, full = b(w.w);
    if (!s || !t || s === t) return null;
    if (flatV(s) === flatV(t)) return pairKey(s, t) ? noteObj(S.w, w.w, pairKey(s, t), 'word') : noteObj(S.w, w.w, `Watch the accent mark (**tilde**) on ${full}.`, 'spell');
    if (s.replace(/ñ/g, 'n') === t.replace(/ñ/g, 'n') || flatN(s) === flatN(t)) return pairKey(s, t) ? noteObj(S.w, w.w, pairKey(s, t), 'word') : noteObj(S.w, w.w, `Watch the **ñ**: ${full} (**n** and **ñ** are distinct letters in Spanish).`, 'spell');
    if (s.replace(/[bv]/g, 'b') === t.replace(/[bv]/g, 'b')) {
      const k = [...s].findIndex((c, idx) => c !== t[idx]);
      return noteObj(S.w, w.w, `${full}: Replace **${s[k]}** with **${t[k]}** (**b** and **v** sound identical in Spanish).`, 'spell');
    }
    if (s.replace(/[sz]/g, 's') === t.replace(/[sz]/g, 's')) {
      const k = [...s].findIndex((c, idx) => c !== t[idx]);
      return noteObj(S.w, w.w, `${full}: Replace **${s[k]}** with **${t[k]}** (in LatAm Spanish **s/z/c** share the same sound).`, 'spell');
    }
    const d = levenshtein(flatN(s), flatN(t));
    if (d > Math.max(2, Math.floor(t.length / 2.5)) || d >= t.length) return null;
    let a = 0; while (a < Math.min(s.length, t.length) && s[a] === t[a]) a++;
    let z = 0; while (z < Math.min(s.length, t.length) - a && s.at(-1 - z) === t.at(-1 - z)) z++;
    const x = s.slice(a, s.length - z), y = t.slice(a, t.length - z);
    if (!x && !y) return null;
    if (x.length === 2 && y.length === 2 && x[0] === y[1] && x[1] === y[0]) return noteObj(S.w, w.w, `${full}: You swapped **${x[0]}** and **${x[1]}**.`, 'spell');
    if (!x && y.length === 1) return noteObj(S.w, w.w, `${full}: You left out **${y}**.${t[a - 1] === y || t[a + 1] === y ? ` It has a double **${y}**.` : ''}`, 'spell');
    if (!y && x.length === 1) return noteObj(S.w, w.w, `${full}: Extra **${x}**.${s[a - 1] === x || s[a + 1] === x ? ` It only has one **${x}**.` : ''}`, 'spell');
    if (!x) return noteObj(S.w, w.w, `${full}: You left out **${y}**.`, 'spell');
    if (!y) return noteObj(S.w, w.w, `${full}: Extra **${x}**.`, 'spell');
    const pair = [x, y].sort().join('');
    const tip = pair === 'bv' ? ' (**b** and **v** sound identical in Spanish).' : (pair === 'cs' || pair === 'cz' || pair === 'sz') ? ' (in LatAm Spanish **c/s/z** often sound the same).' : pair === 'gj' ? ' (before **e/i**, **g** and **j** both sound like English h).' : '';
    return noteObj(S.w, w.w, `${full}: Replace **${x}** with **${y}**${tip || '.'}`, 'spell');
  }

  /* ---- grammar word-level analyzers ---- */
  function detNote(S, W, i) {
    const w = W[i], d = detOf(w.lc), e = detOf(S.lc);
    if (!d || !e) return null;
    const no = nounAfter(W, i);
    if (d.fam === 'def' && e.fam === 'indef' && no) return noteObj(S.w, w.w, `${b(w.lc)} is **the** (a specific ${no.es}); ${b(S.lc)} is **a/some**.`, 'word');
    if (d.fam === 'indef' && e.fam === 'def' && no) return noteObj(S.w, w.w, `${b(w.lc)} is **a/some**; ${b(S.lc)} is **the** (a specific ${no.es}).`, 'word');
    if (!no) return null;
    if (no.stressedA && !no.many && d.lc === 'el' && e.lc === 'la') return noteObj(S.w, w.w, `Feminine nouns starting with stressed **a-** take **el** in singular to avoid "la a-": ${b('el ' + no.es)} (plural stays ${b('las ' + (no.n.pl || no.es + 's'))}).`, 'ending');
    if (no.stressedA && !no.many && d.lc === 'un' && e.lc === 'una') return noteObj(S.w, w.w, `Feminine nouns starting with stressed **a-** take **un** in singular: ${b('un ' + no.es)} (adjectives stay feminine!).`, 'ending');
    const ng = no.g === 'fa' ? 'f' : no.g;
    if (no.many && d.num === 'pl' && e.num === 'sg') return noteObj(S.w, w.w, `${b(W[no.at].w)} is plural, so the determiner must be plural too: ${b(w.lc + ' ' + W[no.at].w)}.`, 'ending');
    if (!no.many && d.num === 'sg' && e.num === 'pl') return noteObj(S.w, w.w, `${b(W[no.at].w)} is singular, so use ${b(w.lc)}, not ${b(S.lc)}.`, 'ending');
    if (d.g && e.g && d.g !== e.g && (ng === 'm' || ng === 'f')) return noteObj(S.w, w.w, `${b(W[no.at].w)} is ${nounGenderLabel(no)}, so use ${b(w.lc)}, not ${b(S.lc)}.${genderRuleHint(no.es.toLowerCase())}`, 'ending');
    return noteObj(S.w, w.w, `Match the determiner with ${b(W[no.at].w)}: ${b(w.lc)}, not ${b(S.lc)}.`, 'ending');
  }

  function verbNote(S, W, i) {
    const w = W[i];
    if (BACK_INF[w.lc] && BACK_INF[S.lc]) return noteObj(S.w, w.w, `${b(BACK_INF[w.lc])} agrees with what is pleasing (the thing after it): use ${b(w.w)} with ${w.lc.endsWith('n') ? 'plural' : 'singular'}, ${b(S.w)} with ${S.lc.endsWith('n') ? 'plural' : 'singular'}.`, 'verb');
    const a = forms(w), z = forms(S), clause = W.slice(0, i).map(t => t.lc).join(' ');
    const trig = clause.match(SUBJ_TRIG)?.[0] || (W.some(t => SUBJ_SINGLE.has(t.lc)) ? W.find(t => SUBJ_SINGLE.has(t.lc)).lc : '');
    const hit = a.find(x => z.some(y => y.inf === x.inf))?.inf;
    if (!hit) {
      // Catch stem-changing verbs not indexed in FORMS when a subjunctive trigger flips the ending vowel (e.g. ojalá llueve -> llueva)
      const flip = S.lc.length >= 4 && w.lc.length >= 4 && S.lc.slice(0, -1) === w.lc.slice(0, -1) && /[ae]/.test(S.lc.at(-1)) && /[ae]/.test(w.lc.at(-1)) && S.lc.at(-1) !== w.lc.at(-1);
      const flip2 = S.lc.length >= 5 && w.lc.length >= 5 && S.lc.slice(0, -2) === w.lc.slice(0, -2) && /^(as|es|an|en)$/.test(S.lc.slice(-2)) && /^(as|es|an|en)$/.test(w.lc.slice(-2));
      if (trig && (flip || flip2)) return noteObj(S.w, w.w, `After ${b(trig)}, use the present subjunctive (flip the vowel: **-ar → -e**, **-er/-ir → -a**): ${b(w.w)} instead of ${b(S.w)}.`, 'verb');
      const m = infsOf(S)[0] && infsOf(w)[0] && pairKey(infsOf(S)[0], infsOf(w)[0]);
      return m ? noteObj(S.w, w.w, m, 'word') : null;
    }
    const A = a.filter(f => f.inf === hit), Z = z.filter(f => f.inf === hit);
    if (A.some(f => f.tense === 'subj' || f.tense === 'impSubj') && !Z.some(f => f.tense === 'subj' || f.tense === 'impSubj')) {
      const mood = A.some(f => f.tense === 'subj') ? 'present subjunctive (flip the vowel: **-ar → -e**, **-er/-ir → -a**)' : 'imperfect subjunctive (**-ra/-se**)';
      return noteObj(S.w, w.w, `${trig ? `After ${b(trig)}, ` : ''}use the ${mood}: ${b(w.w)} instead of ${b(S.w)}.`, 'verb');
    }
    if (A.some(f => f.tense === 'pret') && Z.some(f => f.tense === 'imp')) return noteObj(S.w, w.w, `${b(w.w)} is **preterite** (completed action) of ${b(hit)}. ${b(S.w)} is **imperfect** (ongoing/habitual).`, 'verb');
    if (A.some(f => f.tense === 'imp') && Z.some(f => f.tense === 'pret')) return noteObj(S.w, w.w, `${b(w.w)} is **imperfect** (ongoing/habitual) of ${b(hit)}. ${b(S.w)} is **preterite** (completed action).`, 'verb');
    if (A.some(f => f.tense === 'inf') && Z.some(f => f.tense !== 'inf')) return noteObj(S.w, w.w, `${PREPS.has(W[i - 1]?.lc) ? `After ${b(W[i - 1].lc)}, ` : ''}keep ${b(hit)} in the infinitive: ${b(w.w)}, not ${b(S.w)}.`, 'verb');
    if (A.some(f => f.tense === 'ger') && W[i - 1] && infsOf(W[i - 1]).includes('estar')) return noteObj(S.w, w.w, `After ${b(W[i - 1].lc)} (**estar**), use the gerund (**-ando/-iendo**): ${b(w.w)}.`, 'verb');
    if (A.some(f => f.tense === 'pp') && W[i - 1] && infsOf(W[i - 1]).includes('haber')) return noteObj(S.w, w.w, `After ${b(W[i - 1].lc)} (**haber**), use the past participle: ${b(w.w)}.`, 'verb');
    const tA = TENSE_NAME[A[0].tense] || '', tZ = TENSE_NAME[Z[0].tense] || '', whoA = A[0].i >= 0 && !['inf', 'pp', 'ger'].includes(A[0].tense) ? WHO[A[0].i] : '';
    const detail = tA && tZ && tA !== tZ ? ` (${tA} instead of ${tZ})` : whoA ? ` (for ${b(whoA)})` : '';
    return noteObj(S.w, w.w, `Right verb (${b(hit)}), check person, tense, or mood: ${b(w.w)} instead of ${b(S.w)}${detail}.`, 'verb');
  }

  function agreeNote(S, W, i) {
    const w = W[i];
    if (Z_PLURALS[w.lc] && flatV(S.lc) === flatV(Z_PLURALS[w.lc].slice(0, -1) + 'zes')) return noteObj(S.w, w.w, `Spanish plurals change **-z** to **-ces**: ${b(Z_PLURALS[w.lc])} → ${b(w.w)}.`, 'ending');
    if (APOC[S.lc] === w.lc) {
      const no = nounAfter(W, i);
      if (no && !no.many && (no.g === 'm' || no.g === 'mf' || w.lc === 'gran' || w.lc === 'cualquier')) return noteObj(S.w, w.w, `Before a ${w.lc === 'gran' || w.lc === 'cualquier' ? 'singular' : 'masculine singular'} noun, ${b(S.lc)} shortens to ${b(w.lc)}: ${b(w.lc + ' ' + W[no.at].w)}.`, 'ending');
    }
    if (APOC[w.lc] === S.lc) return noteObj(S.w, w.w, `Only shorten ${b(w.lc)} to ${b(S.lc)} directly before a masculine singular noun. Here use ${b(w.w)}.`, 'ending');
    if (S.lc.length > 2 && w.lc.length > 2 && S.lc.slice(0, -1) === w.lc.slice(0, -1) && /[oa]$/.test(S.lc) && /[oa]$/.test(w.lc)) {
      const prev = nounOf(W[i - 1]?.lc) || nounOf(W[i - 2]?.lc);
      return noteObj(S.w, w.w, `Gender agreement ending: use ${b(w.w)} instead of ${b(S.w)}.${prev?.stressedA ? ` Even though ${b('el ' + prev.es)} uses **el**, it is still feminine — so adjectives stay **-a**!` : ''}`, 'ending');
    }
    if ((S.lc + 's' === w.lc || S.lc + 'es' === w.lc || w.lc + 's' === S.lc || w.lc + 'es' === S.lc) && real(S)) return noteObj(S.w, w.w, `Number agreement (singular vs plural): use ${b(w.w)} instead of ${b(S.w)}.`, 'ending');
    if (S.lc.length > 3 && S.lc.slice(0, -2) === w.lc.slice(0, -2) && (/os$/.test(S.lc) && /as$/.test(w.lc) || /as$/.test(S.lc) && /os$/.test(w.lc))) return noteObj(S.w, w.w, `Plural gender agreement: use ${b(w.w)} instead of ${b(S.w)}.`, 'ending');
    return null;
  }

  function wordNote(S, W, i) {
    const w = W[i];
    if (VOS_IRREG.has(S.lc) || (VOS_END.test(S.lc) && !real(S))) return noteObj(S.w, w.w, `Latin American Spanish uses ${b('ustedes')} (not Spain's **vosotros**): ${b(w.w)}.`, 'word');
    if (flatV(S.lc) === flatV(w.lc) && S.lc !== w.lc) {
      const m = pairKey(S.lc, w.lc);
      if (m) return noteObj(S.w, w.w, m, 'word');
      if (PRET_ACC_TWINS.has(S.lc) || PRET_ACC_TWINS.has(w.lc)) return noteObj(S.w, w.w, `Stress shifts the tense! ${b(w.w)} vs ${b(S.w)} (accented **-ó** = he/she preterite).`, 'verb');
      return noteObj(S.w, w.w, `Watch the accent mark (**tilde**) on ${b(w.w)}.`, 'spell');
    }
    if (S.lc.replace(/ñ/g, 'n') === w.lc.replace(/ñ/g, 'n') && S.lc !== w.lc) return noteObj(S.w, w.w, pairKey(S.lc, w.lc) || `Watch the **ñ**: ${b(w.w)} (**n** and **ñ** are distinct letters in Spanish).`, 'spell');
    const m = pairKey(S.lc, w.lc);
    if (m) return noteObj(S.w, w.w, m, 'word');
    const hit = detNote(S, W, i) || verbNote(S, W, i) || agreeNote(S, W, i);
    if (hit) return hit;
    if (!real(S)) { const sp = spellNote(S, w); if (sp) return sp; }
    const x = real(S) ? mean(S) : '', y = mean(w);
    if (x && y && x !== y && !PREPS.has(w.lc) && !OBJ_PRON.has(w.lc) && !DET_INFO[w.lc]) return noteObj(S.w, w.w, `${b(S.w)} means ${x}. Here you need ${b(w.w)}: ${y}.`, 'word');
    return noteObj(S.w, w.w, `Here Spanish uses ${b(w.w)}${y ? ` (${y})` : ''}, not ${b(S.w)}.`, 'word', { vague: true });
  }

  function missNote(W, i) {
    const w = W[i], next = W[i + 1], prev = W[i - 1], y = mean(w);
    if (w.lc === 'a' && next) {
      const isPers = /^(mi|tu|su|nuestro|nuestra|la|el|los|las|nadie|alguien|quién|quien|todos|todas)$/.test(next.lc) || (next.w[0] !== next.lc[0] && !next.first);
      if (isPers && prev && !infsOf(prev).includes('ir')) return noteObj('(missing a)', `a ${next.w}`, `Add the **personal a** (${b('a ' + next.w)}) before a specific person or pet as a direct object.`, 'miss');
      if (prev && infsOf(prev).some(v => ['ir', 'empezar', 'comenzar', 'aprender', 'enseñar', 'ayudar', 'asistir', 'llegar', 'volver'].includes(v))) return noteObj('(missing a)', `a ${next.w}`, `This verb links with ${b('a')}: ${b(prev.lc + ' a ' + next.lc)}.`, 'miss');
    }
    if (w.lc === 'de' && prev && next) return noteObj('(missing de)', `de ${next.w}`, `Spanish requires ${b('de')} here: ${b(prev.lc + ' de ' + next.lc)}.`, 'miss');
    if (w.lc === 'que' && prev && next) return noteObj('(missing que)', `que ${next.w}`, `You left out ${b('que')} ("that" / obligation): ${b(prev.lc + ' que ' + next.lc)}.`, 'miss');
    if (w.lc === 'no') return noteObj('(missing no)', 'no', `You left out ${b('no')}, which reverses the meaning.`, 'miss');
    if (OBJ_PRON.has(w.lc)) return noteObj(`(missing ${w.lc})`, w.w, `You left out the pronoun ${b(w.w)}${y ? ` (${y})` : ''}. Reflexives and **gustar**-type verbs require it.`, 'miss');
    const no = nounAfter(W, i);
    if (detOf(w.lc) && no) return noteObj(`(missing ${w.lc})`, `${w.w} ${W[no.at].w}`, `You left out ${b(w.w)} in front of ${b(W[no.at].w)}.`, 'miss');
    return noteObj(`(missing ${w.lc})`, w.w, `You left out ${b(w.w)}${y ? ` (${y})` : ''}.`, 'miss');
  }

  /* ---- sentence-level phrase & calque detectors ---- */
  function phraseNotes(S, W, consumedS, consumedW, hit) {
    const out = [], sLc = S.map(t => t.lc), wLc = W.map(t => t.lc);
    const takeS = (...idxs) => idxs.forEach(i => consumedS.add(i));
    const takeW = (...idxs) => idxs.forEach(j => { consumedW.add(j); hit.add(j); });
    const sStr = sLc.join(' ');
    for (const [prep, outW] of [['a', 'al'], ['de', 'del']]) for (let i = 0; i < S.length - 1; i++) {
      const j = wLc.indexOf(outW);
      if (sLc[i] === prep && sLc[i + 1] === 'el' && j >= 0 && !consumedW.has(j)) {
        takeS(i, i + 1); takeW(j);
        out.push(noteObj(`${prep} el`, outW, `Mandatory contraction: **${prep} + el** always merges into ${b(outW)} (except **${prep} él** = ${prep === 'a' ? 'to him' : 'of him'}).`, 'word'));
      }
    }
    for (let i = 0; i < S.length - 1; i++) if (/^(le|les)$/.test(sLc[i]) && DO_PRON.has(sLc[i + 1])) {
      const j = W.findIndex((_, k) => k < W.length - 1 && wLc[k] === 'se' && wLc[k + 1] === sLc[i + 1]);
      if (j >= 0) { takeS(i, i + 1); takeW(j, j + 1); out.push(noteObj(`${S[i].w} ${S[i + 1].w}`, `se ${W[j + 1].w}`, `Never say **${sLc[i]} ${sLc[i + 1]}** — indirect **le/les** always turns into ${b('se')} before lo/la/los/las (${b('se ' + W[j + 1].w)}).`, 'word')); }
    }
    const pqS = sLc.indexOf('porque'), pqW = wLc.findIndex((x, k) => x === 'por' && wLc[k + 1] === 'qué');
    if (pqS >= 0 && pqW >= 0) { takeS(pqS); takeW(pqW, pqW + 1); out.push(noteObj('porque', 'por qué', `${b('por qué')} (two words, with accent) asks **"why?"**. ${b('porque')} (one word, no accent) means **"because"**.`, 'word')); }
    const pqs = sLc.findIndex((x, k) => x === 'por' && (sLc[k + 1] === 'qué' || sLc[k + 1] === 'que')), pqw1 = wLc.indexOf('porque');
    if (pqs >= 0 && pqw1 >= 0) { takeS(pqs, pqs + 1); takeW(pqw1); out.push(noteObj(`${S[pqs].w} ${S[pqs + 1].w}`, 'porque', `${b('porque')} (one word, no accent) means **"because"**. ${b('por qué')} (two words, accent) asks **"why?"**.`, 'word')); }
    for (let i = 0; i < S.length; i++) if (sLc[i] === 'sino' && sLc[i + 1] !== 'que') {
      const j = wLc.findIndex((x, k) => x === 'sino' && wLc[k + 1] === 'que');
      if (j >= 0 && !consumedW.has(j)) { takeS(i); takeW(j, j + 1); out.push(noteObj('sino', 'sino que', `Before a conjugated verb, **sino** needs ${b('que')}: ${b('sino que')}.`, 'word')); }
    }
    for (let i = 0; i < S.length - 1; i++) {
      const inf = infsOf(S[i]).find(v => ['buscar', 'esperar', 'pedir'].includes(v));
      if (inf && sLc[i + 1] === 'por' && !wLc.includes('por')) { takeS(i + 1); out.push(noteObj(`${S[i].w} por`, S[i].w, `Drop ${b('por')} — ${b(inf)} already includes **"for"**!`, 'extra')); }
      if (sLc[i] === 'en' && DAYS.has(sLc[i + 1])) {
        const j = wLc.findIndex((x, k) => (x === 'el' || x === 'los') && wLc[k + 1] === sLc[i + 1]);
        if (j >= 0) { takeS(i); takeW(j); out.push(noteObj(`en ${sLc[i + 1]}`, `${wLc[j]} ${sLc[i + 1]}`, `Days of the week take ${b('el')} ("on") or ${b('los')} ("on …s"), never ${b('en')}: ${b(wLc[j] + ' ' + sLc[i + 1])}.`, 'word')); }
      }
      if (/^(un|una)$/.test(sLc[i]) && /^otr[oa]s?$/.test(sLc[i + 1]) && !wLc.some((x, k) => x === sLc[i] && wLc[k + 1] === sLc[i + 1])) {
        takeS(i); out.push(noteObj(`${S[i].w} ${S[i + 1].w}`, S[i + 1].w, `Never put ${b(sLc[i])} before ${b(sLc[i + 1])} — Spanish just says ${b(sLc[i + 1])}.`, 'extra'));
      }
    }
    if (/\b(soy|eres|es|somos|son)\s+\d+\s+años\b/i.test(sStr) && wLc.some(x => infsOf({ lc: x }).includes('tener'))) {
      const si = sLc.findIndex(x => /^(soy|eres|es|somos|son)$/.test(x)), wi = wLc.findIndex(x => infsOf({ lc: x }).includes('tener'));
      if (si >= 0) takeS(si); if (wi >= 0) takeW(wi);
      out.push(noteObj('ser + años', 'tener + años', `Age uses ${b('tener')}, not **ser**: ${b('tengo 20 años')} ("I have 20 years").`, 'verb'));
    }
    const tf = sStr.match(/\b(soy|eres|es|estoy|estás|está)\s+(calor|frío|frio|hambre|sed|miedo|sueño|prisa|razón|razon|suerte)\b/);
    if (tf && wLc.some(x => infsOf({ lc: x }).some(v => v === 'tener' || v === 'hacer'))) {
      const weather = wLc.some(x => infsOf({ lc: x }).includes('hacer'));
      const si = sLc.indexOf(tf[1]), wi = wLc.findIndex(x => infsOf({ lc: x }).some(v => v === (weather ? 'hacer' : 'tener')));
      if (si >= 0) takeS(si); if (wi >= 0) takeW(wi);
      out.push(noteObj(tf[0], weather ? `hace ${tf[2]}` : `tener ${tf[2]}`, weather ? `Weather uses ${b('hacer')} (${b('hace calor / hace frío')}), not ser/estar.` : `Bodily states and feelings use ${b('tener')} (${b('tengo hambre / frío / sed / miedo / razón')}), not ser/estar.`, 'verb'));
    }
    if (/\b(estar|estoy|estás|está|estamos|están|ser|soy|eres|es)\s+correct[oa]\b/.test(sStr) && wLc.includes('razón')) {
      out.push(noteObj('estar correcto', 'tener razón', `Use ${b('tener razón')} ("to be right"), not **estar correcto**.`, 'verb'));
    }
    const gCal = sLc.findIndex((x, k) => WHO_I[x] !== undefined && /^(gusto|gustas|gusta|gustamos|gustan|encanto|encantas|encanta)$/.test(sLc[k + 1] || ''));
    if (gCal >= 0 && W.some(t => BACK_INF[t.lc])) {
      const wi = W.findIndex(t => BACK_INF[t.lc]), pi = W.findIndex((t, k) => k < wi && IO_PRON.has(t.lc));
      takeS(gCal, gCal + 1); if (pi >= 0) takeW(pi); takeW(wi);
      out.push(noteObj(`${S[gCal].w} ${S[gCal + 1].w}`, `${pi >= 0 ? W[pi].w + ' ' : ''}${W[wi].w}`, `${b(BACK_INF[W[wi].lc])} works backwards ("it pleases me"): use ${b((pi >= 0 ? W[pi].w + ' ' : 'me ') + W[wi].w)}, never **${S[gCal].w} ${S[gCal + 1].w}**.`, 'verb'));
    }
    if (NEG_LEAD.has(sLc[0]) && sLc[1] === 'no' && wLc[0] === sLc[0] && wLc[1] !== 'no') {
      takeS(1); out.push(noteObj(`${S[0].w} no`, S[0].w, `Drop ${b('no')} when ${b(S[0].w)} already comes before the verb: ${b(W.slice(0, 2).map(t => t.w).join(' '))}.`, 'extra'));
    }
    for (const [posW, negW] of NEG_PAIRS) if (sLc.includes('no') && sLc.includes(posW) && wLc.includes('no') && wLc.includes(negW)) {
      const si = sLc.indexOf(posW), wi = wLc.indexOf(negW);
      if (!consumedS.has(si) && !consumedW.has(wi)) { takeS(si); takeW(wi); out.push(noteObj(posW, negW, `Spanish requires double negatives: after ${b('no')}, use ${b(negW)}, not ${b(posW)}.`, 'word')); }
    }
    const pa = W.findIndex((t, j) => t.lc === 'a' && j > 0 && W[j + 1] && (/^(mi|tu|su|la|el|los|las|nadie|alguien|quién|quien|mí|ti|él|ella)$/.test(W[j + 1].lc) || W[j + 1].w[0] !== W[j + 1].lc[0]) && !infsOf(W[j - 1]).includes('ir') && !sLc.some((x, k) => x === 'a' && sLc[k + 1] === wLc[j + 1]));
    if (pa >= 0 && !consumedW.has(pa)) { takeW(pa); out.push(noteObj('(missing a)', `a ${W[pa + 1].w}`, `Add the **personal a** (${b('a ' + W[pa + 1].w)}) before a specific person or pet as a direct object.`, 'miss')); }
    return out;
  }

  /* ---- word order diagnostics & flexible order FX.turned(es) ---- */
  function orderNotes(W, pos) {
    const at = idxs => idxs.filter(j => j >= 0 && j < W.length);
    const pr = W.findIndex((t, j) => OBJ_PRON.has(t.lc) && W[j + 1] && isConj(W[j + 1]) && pos[j] > pos[j + 1]);
    if (pr >= 0) return [noteObj(`${W[pr + 1].w} ${W[pr].w}`, `${W[pr].w} ${W[pr + 1].w}`, `Object pronouns like ${b(W[pr].w)} go **before** a conjugated verb: ${b(W[pr].w + ' ' + W[pr + 1].w)}.`, 'order', { at: at([pr, pr + 1]) })];
    const no = W.findIndex((t, j) => t.lc === 'no' && W[j + 1] && (OBJ_PRON.has(W[j + 1].lc) || isConj(W[j + 1])) && pos[j] > pos[j + 1]);
    if (no >= 0) return [noteObj('...', `${W[no].w} ${W[no + 1].w}`, `${b('no')} goes right before the verb (and any object pronouns): ${b(W.slice(no, Math.min(W.length, no + 3)).map(t => t.w).join(' '))}.`, 'order', { at: at([no, no + 1]) })];
    const adj = W.findIndex((t, j) => j > 0 && nounOf(W[j - 1].lc) && !DET_INFO[t.lc] && !PREPS.has(t.lc) && !isConj(t) && pos[j] < pos[j - 1] && typeof WORD_BY_LC !== 'undefined' && WORD_BY_LC[t.lc]?.pos === 'adj');
    if (adj >= 0) return [noteObj(`${W[adj].w} ${W[adj - 1].w}`, `${W[adj - 1].w} ${W[adj].w}`, `Spanish generally puts descriptive adjectives **after** the noun: ${b(W[adj - 1].w + ' ' + W[adj].w)}.`, 'order', { at: at([adj - 1, adj]) })];
    if (/^(qué|quién|quiénes|cuál|cuáles|dónde|adónde|cuándo|cómo|cuánto|cuánta|cuántos|cuántas)$/.test(W[0]?.lc || '') && pos[0] > 0) {
      return [noteObj('...', `${W[0].w} …`, `Start questions with the question word ${b(W[0].w)} followed directly by the verb.`, 'order', { at: [0] })];
    }
    const moved = W.map((_, j) => j).filter(j => W.some((_, k) => (k < j && pos[k] > pos[j]) || (k > j && pos[k] < pos[j])));
    return [noteObj('word order', W.map(t => t.w).join(' '), `All the right words, just in a different order: ${b(W.map(t => t.raw).join(' '))}.`, 'order', { at: at(moved.slice(0, 4)) })];
  }

  const FRONT_ADV = list('mañana ayer hoy ahora ahorita anoche luego después antes siempre nunca jamás pronto tarde temprano aquí acá allí allá quizás quizá ojalá entonces primero además finalmente todavía ya');
  const HOLD = list('de a en por para con sin hasta desde hacia entre sobre y o que pero sino porque muy más menos tan');
  function turned(es) {
    const s = String(es || '').trim();
    if (!s || /[,?!¿¡:;…]|\.\s/.test(s)) return '';
    const end = (s.match(/\.$/) || [''])[0], W = s.replace(/\.$/, '').split(/\s+/), lc = W.map(w => w.toLowerCase()), last = W.length - 1;
    if (W.length < 3) return '';
    if (FRONT_ADV.has(lc[0]) && !lc.slice(1).some(w => FRONT_ADV.has(w)) && !HOLD.has(lc[1])) return [...W.slice(1).map((w, i) => i === 0 ? cap(w) : w), lc[0]].join(' ') + end;
    if (FRONT_ADV.has(lc[last]) && !HOLD.has(lc[last - 1]) && !lc.slice(0, last).some(w => FRONT_ADV.has(w))) return [cap(lc[last]), W[0].toLowerCase(), ...W.slice(1, last)].join(' ') + end;
    const startPP = (lc[0] === 'el' || lc[0] === 'los') && DAYS.has(lc[1]) ? 2 : (lc[0] === 'en' && /^(la|el|mi|tu|su)$/.test(lc[1]) && W.length >= 5) ? 3 : 0;
    if (startPP && W.length > startPP + 1 && !HOLD.has(lc[startPP])) return [cap(W[startPP]), ...W.slice(startPP + 1), [lc[0], ...W.slice(1, startPP)].join(' ')].join(' ') + end;
    if (DAYS.has(lc[last]) && (lc[last - 1] === 'el' || lc[last - 1] === 'los') && W.length >= 4 && !HOLD.has(lc[last - 2])) return [cap(lc[last - 1]), lc[last], W[0].toLowerCase(), ...W.slice(1, last - 1)].join(' ') + end;
    return '';
  }

  /* ---- sentence alignment & FX.compare(said, accepted) ---- */
  function lcs(a, c) {
    const L = Array.from({ length: a.length + 1 }, () => Array(c.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = c.length - 1; j >= 0; j--) L[i][j] = a[i].lc === c[j].lc ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const out = []; let i = 0, j = 0;
    while (i < a.length && j < c.length) { if (a[i].lc === c[j].lc) out.push([i++, j++]); else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
    return out;
  }
  const kin = (x, y) => {
    if (x.lc === y.lc) return 4;
    if (flatN(x.lc) === flatN(y.lc) || pairKey(x.lc, y.lc) || detOf(x.lc) && detOf(y.lc) || sameVerb(x, y) || APOC[x.lc] === y.lc || APOC[y.lc] === x.lc) return 3;
    if (x.lc.length > 2 && y.lc.length > 2 && x.lc.slice(0, -1) === y.lc.slice(0, -1) && /[oa]$/.test(x.lc) && /[oa]$/.test(y.lc)) return 2;
    const n = Math.max(x.lc.length, y.lc.length);
    return n > 2 && levenshtein(flatN(x.lc), flatN(y.lc)) <= Math.max(2, Math.floor(n / 2.5)) ? 2 : 0;
  };
  function align(S, W, skipS, skipW) {
    const si = S.map((_, i) => i).filter(i => !skipS.has(i)), wi = W.map((_, j) => j).filter(j => !skipW.has(j));
    const hold = lcs(si.map(i => S[i]), wi.map(j => W[j])).map(([a, c]) => [si[a], wi[c]]);
    const to = Array(W.length).fill(-1), used = new Set(skipS);
    hold.forEach(([i, j]) => { to[j] = i; used.add(i); });
    const free = () => si.filter(i => !used.has(i)), open = () => wi.filter(j => to[j] < 0), pairs = [];
    for (const j of open()) { const i = free().find(i => S[i].lc === W[j].lc); if (i !== undefined) { to[j] = i; used.add(i); } }
    const gap = (i, j) => { const l = hold.filter(h => h[1] < j).at(-1), r = hold.find(h => h[1] > j); return (!l || i > l[0]) && (!r || i < r[0]); };
    for (const lvl of [3, 2, 1]) for (const near of [true, false]) for (const j of open()) {
      const i = free().find(i => kin(S[i], W[j]) >= lvl && (!near || gap(i, j)));
      if (i !== undefined && (near || lvl > 1)) { to[j] = i; used.add(i); pairs.push([i, j]); }
    }
    for (const j of open()) { const i = free().find(i => gap(i, j)); if (i !== undefined) { to[j] = i; used.add(i); pairs.push([i, j]); } }
    const missing = open(), extra = free(), pos = to.map(x => x);
    [...missing, ...skipW].sort((x, y) => x - y).forEach(j => { pos[j] = j ? pos[j - 1] + 0.01 : -1; });
    const moved = wi.some((j, k) => k > 0 && pos[j] >= 0 && pos[wi[k - 1]] >= 0 && pos[j] < pos[wi[k - 1]]);
    return { pairs: pairs.sort((x, y) => x[1] - y[1]), missing, extra, pos, moved, cost: pairs.length * 2 + missing.length * 2 + extra.length * 2 + (moved ? 1 : 0) };
  }

  function compare(said, accepted) {
    const acc = (Array.isArray(accepted) ? accepted : [accepted]).map(x => bare(String(x || '')).trim()).filter(Boolean);
    const S = cut(said);
    if (!S.length || !acc.length) return { marked: acc[0] || '', notes: [] };
    const expanded = acc.flatMap(a => { const t = turned(a); return t ? [a, t] : [a]; });
    const exactMatch = expanded.find(a => cleanText(a) === cleanText(said));
    if (exactMatch) return { marked: exactMatch, notes: [] };
    let best = null;
    for (const a of acc) {
      const W = cut(a); if (!W.length) continue;
      const skipS = new Set(), skipW = new Set(), hit = new Set(), preNotes = phraseNotes(S, W, skipS, skipW, hit);
      const al = align(S, W, skipS, skipW), totalCost = al.cost + preNotes.length * 1.5;
      if (!best || totalCost < best.totalCost) best = { ...al, W, rawA: a, preNotes, hit, totalCost };
    }
    if (!best) return { marked: acc[0], notes: [] };
    const { W, rawA, preNotes, pairs, missing, extra, pos, moved, hit } = best, notes = [...preNotes];
    for (const [i, j] of pairs) { hit.add(j); notes.push(wordNote(S[i], W, j)); }
    for (const j of missing) { hit.add(j); notes.push(missNote(W, j)); }
    for (const i of extra) { const y = mean(S[i]); notes.push(noteObj(S[i].w, '', S[i].lc === 'en' && DAYS.has(S[i + 1]?.lc) ? `Drop ${b('en')} before days of the week.` : `${b(S[i].w)} is an extra word here${y ? ` (${y})` : ''}.`, 'extra')); }
    if (moved) { const o = orderNotes(W, pos); o.forEach(n => (n.at || []).forEach(j => hit.add(j))); notes.push(...o); }
    const rank = { verb: 0, ending: 1, word: 1, order: 2, miss: 2, extra: 3, spell: 4 };
    notes.sort((x, y) => (x.vague ? 9 : (rank[x.k] ?? 5)) - (y.vague ? 9 : (rank[y.k] ?? 5)));
    return { marked: W.length ? W.map((t, j) => hit.has(j) ? markTok(t) : t.raw).join(' ') : rawA, notes: notes.filter((n, i) => notes.findIndex(m => m.t === n.t) === i) };
  }

  /* ---- form-slip guard (prevents judge() from forgiving real grammar mistakes as typos) ---- */
  const FORM_PAIRS = new Set(['el la', 'los las', 'un una', 'unos unas', 'el los', 'la las', 'un unos', 'una unas', 'es está', 'soy estoy', 'eres estás', 'son están', 'somos estamos', 'era estaba', 'fue estuvo', 'sea esté', 'por para', 'pero sino', 'tu tú', 'el él', 'si sí', 'mi mí', 'se sé', 'de dé', 'te té', 'mas más', 'esta está', 'este esté', 'que qué', 'como cómo', 'donde dónde', 'cuando cuándo', 'quien quién', 'porque porqué', 'lo la', 'le lo', 'le se', 'les se', 'a al', 'de del', 'hablo habló', 'año ano', 'papa papá', 'buen bueno', 'mal malo', 'gran grande', 'hay está', 'fui era', 'tuve tenía']);
  function isFormSlip(typed, target, isPattern = false) {
    const a = cleanText(typed), c = cleanText(target);
    if (!a || !c || a === c) return false;
    if (FORM_PAIRS.has(`${a} ${c}`) || FORM_PAIRS.has(`${c} ${a}`)) return true;
    const S = cut(typed), W = cut(target);
    return S.length === W.length && S.some((s, i) => {
      const w = W[i];
      if (s.lc === w.lc || flatV(s.lc) === flatV(w.lc)) return false;
      return FORM_PAIRS.has(`${s.lc} ${w.lc}`) || FORM_PAIRS.has(`${w.lc} ${s.lc}`) || (ART_SET.has(s.lc) && ART_SET.has(w.lc)) || (DET_INFO[s.lc] && DET_INFO[w.lc]) || sameVerb(s, w) || APOC[s.lc] === w.lc || APOC[w.lc] === s.lc || (s.lc.slice(0, -1) === w.lc.slice(0, -1) && /[oa]$/.test(s.lc) && /[oa]$/.test(w.lc) && (isPattern || real(s))) || (isPattern && s.lc.slice(0, -1) === w.lc.slice(0, -1) && /[oaes]$/.test(s.lc) && /[oaes]$/.test(w.lc));
    });
  }

  /* ---- top-level card diagnostic ---- */
  function diagnose(card, said) {
    const none = { sure: false, text: '', notes: [], marked: '' }, raw = String(said || '').trim();
    const wants = (Array.isArray(card?.a) ? card.a : [card?.a]).map(x => String(x || '')).filter(Boolean);
    if (!raw || !wants.length) return none;
    const q = bare(card.q || ''), gap = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]*_{2,}/;
    const pack = (r, keepMarked = true) => {
      if (!r || !r.notes.length) return none;
      const top = r.notes.slice(0, 3);
      return { sure: !top[0].vague, text: top[0].t, notes: top.map(n => ({ said: n.said, better: n.better, why: n.why, t: n.t })), more: r.notes.length > 3, marked: keepMarked ? r.marked : '', kinds: r.notes.map(n => n.k) };
    };
    if (card.src?.t === 'w' && card.kind === 'pick' && !gap.test(q) && typeof WORDS !== 'undefined') {
      const w = WORDS.find(x => x.en === raw), g = !w && WORDS.find(x => withArt(x) === raw || x.es === raw);
      if (w && w.id !== card.src.id) { const t = `${b(w.en)} would be ${b(withArt(w))}.`; return { sure: true, text: t, notes: [{ said: raw, better: bare(wants[0]), why: t, t }], marked: '' }; }
      if (g && g.id !== card.src.id) { const t = `${b(withArt(g))} means ${g.en}.`; return { sure: true, text: t, notes: [{ said: raw, better: bare(wants[0]), why: t, t }], marked: '' }; }
    }
    if (gap.test(q) && !card.hear && (q.match(/_{2,}/g) || []).length === 1) {
      const fill = x => q.replace(/^[^=]*= (?=.*_{2,})/, '').replace(/\s*\([^)]*\)/g, '').replace(gap, () => x);
      const r = compare(wants.some(a => cut(raw).length > cut(a).length + 2) ? raw : fill(raw), wants.map(fill));
      if (card.src?.t === 'p') r.notes = r.notes.filter(n => !n.vague);
      return pack(r, false);
    }
    const r = compare(raw, wants);
    if (card.src?.t === 'p' && card.kind === 'type') r.notes = r.notes.filter(n => !n.vague);
    if (card.kind === 'speak') r.notes = r.notes.filter(n => n.k !== 'spell');
    return pack(r, !!(card.src?.t === 's' || card.sent || card.kind === 'build'));
  }

  return { compare, turned, diagnose, isFormSlip, nounOf, forms, detOf, kin, cut, mean, real, spellNote };
})();

const alsoTurned = es => { const t = FX.turned(es); return t ? [t] : []; };
const isFormSlip = (typed, target, isPattern = false) => FX.isFormSlip(typed, target, isPattern);
const diagnose = (card, said) => FX.diagnose(card, said);
