/* Spanish mistake diagnostic engine for Camino Español. DOM-free, runs after engine.js.
   diagnose(card, said) compares the learner's answer with the closest right answer and derives the exact reason:
   ser vs estar, por vs para, gender/article, personal a, accent/tilde, ñ, subjunctive, verb form,
   double pronouns (se lo), pero vs sino, false friends, or word order. Sets sure: false when unsure. */

const FX = (() => {
  const strip = w => String(w || '').replace(/^[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+$/g, '');
  const cut = s => bare(String(s || '')).split(/\s+/).map(raw => ({ raw, w: strip(raw), lc: strip(raw).toLowerCase() })).filter(t => t.w);
  const b = s => `**${s}**`;
  const flatV = s => stripVowels(s);

  const MIX = Object.fromEntries(`ser estar=**ser** is for identity, origin, time, traits and events. **estar** is for location, mood, temporary states and progressives.
es está=**es** (ser) identifies or defines something. **está** (estar) locates it or describes a temporary state.
soy estoy=**soy** (ser) is who you are. **estoy** (estar) is where you are or how you feel right now.
son están=**son** (ser) is identity/origin/time. **están** (estar) is location or temporary condition.
fue estuvo=**fue** (ser/ir) is an event, identity or went. **estuvo** (estar) is a completed location or temporary state.
era estaba=**era** (ser) describes enduring traits or time. **estaba** (estar) describes ongoing location or feeling.
por para=**por** = cause, exchange, through, duration, means. **para** = purpose, destination, recipient, deadline, opinion.
pero sino=**pero** adds a contrast ("but"). **sino** replaces a negative ("but rather"). Use **sino que** before a conjugated verb.
saber conocer=**saber** = facts, information, how to do something. **conocer** = people, places, familiarity.
pedir preguntar=**pedir** = ask for / order something. **preguntar** = ask a question.
muy mucho=**muy** modifies adjectives/adverbs (muy bien, muy grande). **mucho** modifies verbs/nouns (mucho tiempo, trabajo mucho).
bien bueno=**bien** is an adverb (how something is done or with estar). **bueno** is an adjective describing a noun.
mal malo=**mal** is an adverb. **malo** is an adjective (malo = bad; with estar = sick/spoiled).
tu tú=**tu** (no accent) = your. **tú** (with accent) = you.
el él=**el** (no accent) = the (masc.). **él** (with accent) = he.
si sí=**si** (no accent) = if. **sí** (with accent) = yes / oneself.
mi mí=**mi** (no accent) = my. **mí** (with accent) = me (after a preposition: para mí).
se sé=**se** (no accent) = reflexive / passive / replaces le before lo. **sé** (with accent) = I know (saber) or be! (ser).
te té=**te** (no accent) = you (pronoun). **té** (with accent) = tea.
de dé=**de** (no accent) = of / from. **dé** (with accent) = give (subjunctive of dar).
mas más=**más** (with accent) = more. **mas** (no accent) = literary "but".
que qué=**que** = that/which/than. **qué** (with accent) = what! / what?
como cómo=**como** = like/as/I eat. **cómo** (with accent) = how?
donde dónde=**donde** = where (relative). **dónde** (with accent) = where?
cuando cuándo=**cuando** = when (conjunction). **cuándo** (with accent) = when?
porque porqué=**porque** = because (one word, no accent). **por qué** = why? (two words, accent). **porqué** = the reason (noun).
esta está=**esta** = this (fem.). **está** = is (estar).
esta ésta=Modern RAE writes **esta** without accent for both "this" and "this one".
este esté=**este** = this (masc.). **esté** = be (present subjunctive of estar).
hablo habló=**hablo** = I speak (present). **habló** = he/she/you spoke (preterite). Stress shifts everything!
año ano=The **ñ** is critical: **año** = year, while **ano** means anus.
papa papá=**papa** = potato / pope. **papá** = dad.
fui era=**fui** (preterite) = completed event or went. **era** (imperfect) = ongoing background description.
tuve tenía=**tuve** (preterite) = got/had for a bounded moment. **tenía** (imperfect) = used to have / was having.
supe sabía=**supe** (preterite) = found out. **sabía** (imperfect) = knew.
conocí conocía=**conocí** (preterite) = met for the first time. **conocía** (imperfect) = knew (was familiar with).
le se=Before **lo, la, los, las**, indirect **le/les** ALWAYS turns into **se** (se lo di, never le lo di).
lo le=In Latin American Spanish, **lo** is the standard direct object pronoun ("him/it"), and **le** is indirect ("to him/her").
ustedes vosotros=Latin American Spanish always uses **ustedes** for plural "you" (never Spain's **vosotros**).
hay está=Use **hay** for existence ("there is a bank"). Use **está/están** for the location of a specific thing ("the bank is here").
llevar traer=**llevar** = take/carry away from here. **traer** = bring toward here.
volver regresar=**volver** / **regresar** = to go back (a person). **devolver** = to return an object.
vaya iba=**vaya** = present subjunctive / command of ir. **iba** = imperfect ("was going / used to go").
haya allá=**haya** = subjunctive of haber ("there may be"). **allá** = over there. **halla** = finds.`.split('\n').map(l => { const [k, v] = l.split('='); return [k, v]; }));

  const pairKey = (x, y) => { const k1 = `${x} ${y}`, k2 = `${y} ${x}`; return MIX[k1] || MIX[k2] || ''; };

  const SP_SLIPS = [
    ['el', 'la'], ['los', 'las'], ['un', 'una'], ['unos', 'unas'],
    ['es', 'está'], ['soy', 'estoy'], ['son', 'están'], ['era', 'estaba'], ['fue', 'estuvo'],
    ['por', 'para'], ['pero', 'sino'], ['tu', 'tú'], ['el', 'él'], ['si', 'sí'], ['mi', 'mí'],
    ['se', 'sé'], ['de', 'dé'], ['te', 'té'], ['mas', 'más'], ['esta', 'está'], ['este', 'esté'],
    ['lo', 'la'], ['le', 'lo'], ['le', 'se'], ['les', 'se'], ['a', 'al'], ['de', 'del'],
    ['hablo', 'habló'], ['año', 'ano'], ['papa', 'papá'],
  ];
  function isFormSlip(typed, target, isPattern = false) {
    const a = cleanText(typed), b2 = cleanText(target);
    if (!a || !b2 || a === b2) return false;
    if (SP_SLIPS.some(([x, y]) => (a === x && b2 === y) || (a === y && b2 === x))) return true;
    if (/^(el|la|los|las|un|una)$/.test(a) && /^(el|la|los|las|un|una)$/.test(b2)) return true;
    if (isPattern && a.slice(0, -1) === b2.slice(0, -1) && /[oaes]$/.test(a) && /[oaes]$/.test(b2)) return true;
    return false;
  }

  function diagnose(card, said) {
    const raw = String(said || '').trim();
    const acc = Array.isArray(card?.a) ? card.a : [String(card?.a || '')];
    const want = bare(acc[0] || '');
    if (!raw || !want) return { sure: false, text: '', notes: [] };
    const A = cut(raw), B = cut(want);
    const notes = [];

    // Direct single-word exact mix-ups (ser/estar, por/para, tú/tu, etc.)
    const lcA = cleanText(raw), lcB = cleanText(want);
    const singleMix = pairKey(lcA, lcB);
    if (singleMix) return { sure: true, text: singleMix, notes: [{ said: raw, better: want, why: singleMix }] };

    // Missing accent or ñ in whole answer
    if (flatV(lcA) === flatV(lcB) && lcA !== lcB) {
      return { sure: true, text: `Same letters, missing or misplaced accent (**tilde**): ${b(want)}.`, notes: [{ said: raw, better: want, why: 'Written accents mark stress or distinguish meaning (tú/tu, habló/hablo).' }] };
    }
    if (lcA.replace(/ñ/g, 'n') === lcB.replace(/ñ/g, 'n') && lcA !== lcB) {
      return { sure: true, text: `Watch the **ñ**: ${b(want)} (in Spanish, n and ñ are distinct letters).`, notes: [{ said: raw, better: want, why: 'n and ñ are separate letters in Spanish.' }] };
    }

    // Forbidden "le lo / le la / les lo"
    if (/\b(le|les)\s+(lo|la|los|las)\b/i.test(raw) && /\bse\s+(lo|la|los|las)\b/i.test(want)) {
      return { sure: true, text: `Never say **le lo / les la** — indirect **le/les** changes to **se** before lo/la/los/las.`, notes: [{ said: raw.match(/\b(le|les)\s+(lo|la|los|las)\b/i)[0], better: want.match(/\bse\s+(lo|la|los|las)\b/i)[0], why: 'Mandatory le → se shift.' }] };
    }

    // Personal "a" missing
    if (!/\ba\b/i.test(raw) && /\ba\s+(?:mi|tu|su|la|el|los|las|nadie|alguien|quién|quien|[A-ZÁÉÍÓÚÑ])/.test(want)) {
      const m = want.match(/\ba\s+\S+/);
      notes.push({ said: '(missing a)', better: m ? m[0] : 'a', why: 'Specific people and pets as direct objects take the **personal a**.' });
    }

    // Word-by-word comparison when same length or close
    if (A.length === B.length) {
      for (let i = 0; i < A.length; i++) {
        if (A[i].lc === B[i].lc) continue;
        const m = pairKey(A[i].lc, B[i].lc);
        if (m) { notes.push({ said: A[i].w, better: B[i].w, why: m }); continue; }
        if (flatV(A[i].lc) === flatV(B[i].lc)) { notes.push({ said: A[i].w, better: B[i].w, why: `Watch the accent mark on ${b(B[i].w)}.` }); continue; }
        if (/^(el|la|los|las|un|una|unos|unas)$/.test(A[i].lc) && /^(el|la|los|las|un|una|unos|unas)$/.test(B[i].lc)) {
          notes.push({ said: A[i].w, better: B[i].w, why: `Check gender and number agreement with the noun: ${b(B[i].w)}.` }); continue;
        }
        const va = typeof VERB_FORMS !== 'undefined' && VERB_FORMS[A[i].lc];
        const vb = typeof VERB_FORMS !== 'undefined' && VERB_FORMS[B[i].lc];
        if (va && vb && va[0] === vb[0]) {
          notes.push({ said: A[i].w, better: B[i].w, why: `Right verb (${b(vb[0])}), different person, tense, or mood: ${b(B[i].w)}.` }); continue;
        }
        if (A[i].lc.slice(0, -1) === B[i].lc.slice(0, -1) && /[oa]$/.test(A[i].lc) && /[oa]$/.test(B[i].lc)) {
          notes.push({ said: A[i].w, better: B[i].w, why: `Gender agreement ending: ${b(B[i].w)} instead of ${b(A[i].w)}.` });
        }
      }
    }

    // Same words, wrong order
    if (!notes.length && A.length === B.length && A.map(t => t.lc).sort().join(' ') === B.map(t => t.lc).sort().join(' ')) {
      return { sure: true, text: `All the right words, just in a different order: ${b(want)}.`, notes: [{ said: raw, better: want, why: 'Spanish puts adjectives mostly after nouns and object pronouns before conjugated verbs.' }] };
    }

    // English interference calques
    if (/\b(buscar|esperar|pedir)\s+por\b/i.test(raw)) {
      return { sure: true, text: `Drop **por** — **buscar**, **esperar** and **pedir** already include "for"!`, notes: [{ said: raw.match(/\b(buscar|esperar|pedir)\s+por\b/i)[0], better: raw.match(/\b(buscar|esperar|pedir)/i)[0], why: 'Classic English calque: no preposition needed.' }] };
    }
    if (/\bsoy\s+\d+\s+años\b/i.test(raw) || /\bes\s+(calor|frío|frio|hambre|sed|miedo)\b/i.test(raw)) {
      return { sure: true, text: `Age and feelings use **tener** (tengo 20 años, tengo hambre), and weather uses **hacer** (hace calor).`, notes: [] };
    }

    if (notes.length) return { sure: true, text: notes[0].why, notes: notes.slice(0, 3) };
    return { sure: false, text: '', notes: [] };
  }

  return { diagnose, isFormSlip };
})();

const isFormSlip = (typed, target, isPattern = false) => FX.isFormSlip(typed, target, isPattern);
const diagnose = (card, said) => FX.diagnose(card, said);
