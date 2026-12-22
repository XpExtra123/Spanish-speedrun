/* Empirical offline testing engine:
   - Authentic German C-Test generator & inflection-aware tagger
   - Dual-mode Audio Elicited Imitation (EIT) with Ortega 0–4 order-strict scoring
   - 100% deterministic offline Cold Transfer Audit (multi-context + naked + blinded)
   - Adaptive Placement (C-Test + EIT) & CEFR Boss Exam state machine
   DOM-free, so test/check.js can verify every invariant in Node. Loaded after checkups.js. */

/* ---------- 1. Authentic German C-Test ---------- */
const CT_ORDER_WORDS = new Set(['weil', 'dass', 'obwohl', 'aber', 'denn', 'deshalb', 'deswegen', 'trotzdem', 'dennoch', 'wenn', 'als', 'ob', 'während', 'bevor', 'nachdem', 'damit', 'indem', 'sodass', 'sofern', 'sondern', 'je', 'desto', 'sobald']);
const CT_CASE_WORDS = new Set(['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'eines', 'kein', 'keine', 'keinen', 'keinem', 'keiner', 'keines', 'mein', 'meine', 'meinen', 'meinem', 'meiner', 'dein', 'deine', 'deinen', 'deinem', 'deiner', 'sein', 'seine', 'seinen', 'seinem', 'seiner', 'ihr', 'ihre', 'ihren', 'ihrem', 'ihrer', 'unser', 'unsere', 'unseren', 'unserem', 'unserer', 'dieser', 'diese', 'dieses', 'diesen', 'diesem', 'jeder', 'jede', 'jedes', 'jeden', 'jedem', 'mich', 'mir', 'dich', 'dir', 'ihn', 'ihm', 'ihnen', 'uns', 'euch', 'mit', 'bei', 'aus', 'von', 'nach', 'seit', 'über', 'unter', 'vor', 'hinter', 'neben', 'zwischen', 'für', 'durch', 'gegen', 'ohne', 'wegen', 'trotz', 'statt', 'aufgrund', 'auf', 'zum', 'zur', 'ins', 'ans', 'aufs', 'beim', 'vom']);
const CT_ABBR = new Set(['z', 'b', 'd', 'h', 'u', 'a', 'nr', 'usw', 'ca', 'dr', 'prof']);

function classifyCTestTag(word) {
  const lc = String(word || '').toLowerCase();
  if (CT_ORDER_WORDS.has(lc)) return 'order';
  if (CT_CASE_WORDS.has(lc)) return 'case';
  if (typeof VERB_FORMS !== 'undefined' && VERB_FORMS[lc]) return 'verb';
  if (/(en|te|ten|tet|st)$/.test(lc) && /^[a-zäöüß]/.test(word) && lc.length >= 4) {
    const hit = typeof OTHER_BY_LC !== 'undefined' && OTHER_BY_LC[lc];
    if (!hit || hit.pos === 'v') return 'verb';
  }
  return 'vocab';
}

/* Split text into token list preserving exact whitespace and punctuation, marking sentence-1 boundary. */
function makeCTest(source, { gaps = 20, skipNames = [] } = {}) {
  const isObj = source && typeof source === 'object';
  const text = String(isObj ? source.text : source || '').replace(/\s+/g, ' ').trim();
  const skipSet = new Set([...(isObj && Array.isArray(source.skip) ? source.skip : []), ...skipNames].map(s => String(s).toLowerCase()));
  const parts = text.match(/[A-Za-zÄÖÜäöüß]+|[^A-Za-zÄÖÜäöüß]+/g) || [];
  let sentIdx = 0, wordSeen = 0, eligCount = 0;
  const tokens = [], gapList = [];
  for (let i = 0; i < parts.length; i++) {
    const raw = parts[i];
    const isWord = /^[A-Za-zÄÖÜäöüß]+$/.test(raw);
    if (!isWord) {
      tokens.push({ t: raw });
      if (/[.!?]+(?:\s|$)/.test(raw)) sentIdx++;
      continue;
    }
    wordSeen++;
    const lc = raw.toLowerCase();
    const afterAnchor = sentIdx >= 1 || (gaps <= 6 && wordSeen > 3);
    const eligible = afterAnchor
      && gapList.length < gaps
      && raw.length >= 3
      && !skipSet.has(lc)
      && !CT_ABBR.has(lc)
      && !(parts[i + 1] && parts[i + 1].startsWith('-'))
      && !(parts[i - 1] && parts[i - 1].endsWith('-'))
      && !/^[IVXLCDM]+$/.test(raw);
    if (eligible) {
      eligCount++;
      if (eligCount % 2 === 1) {
        const keep = Math.floor(raw.length / 2);
        const head = raw.slice(0, keep), tail = raw.slice(keep);
        const g = { idx: gapList.length, word: raw, head, tail, tag: classifyCTestTag(raw) };
        gapList.push(g);
        tokens.push({ t: raw, gap: g });
        continue;
      }
    }
    tokens.push({ t: raw });
  }
  return {
    id: isObj ? source.id : 'micro',
    level: isObj ? source.level : '',
    title: isObj ? source.title : '',
    tokens,
    gaps: gapList,
  };
}

function gradeCTest(test, inputs = []) {
  let ok = 0;
  const missedTags = {}, items = [];
  for (const g of test.gaps) {
    const typed = String(inputs[g.idx] ?? '').trim();
    const lt = longRaw(typed), lw = longRaw(g.tail);
    const ft = foldRaw(typed), fw = foldRaw(g.tail);
    const exact = !!lt && lt === lw;
    const umlaut = !exact && !!ft && ft === fw;
    const right = exact || umlaut;
    if (right) ok++;
    else missedTags[g.tag] = (missedTags[g.tag] || 0) + 1;
    items.push({ idx: g.idx, ok: right, umlaut, typed, want: g.tail, word: g.word, head: g.head, tag: g.tag });
  }
  const total = test.gaps.length;
  return { ok, total, pct: total ? Math.round(ok / total * 100) : 0, items, missedTags };
}

/* ---------- 2. Audio Elicited Imitation (EIT) ---------- */
function pickEIT(state, { form = '', maxStage = 6, minStage = 1, countPerStage = 2, stages = null } = {}) {
  const prevEits = (state?.checkups || []).filter(c => c.kind === 'eit');
  const useForm = form || (prevEits.length % 2 === 0 ? 'A' : 'B');
  const wantStages = Array.isArray(stages) ? stages : [];
  const chosen = [];
  if (wantStages.length) {
    for (const st of wantStages) {
      const pool = EIT_BANK.filter(x => x.stage === st && x.form === useForm);
      const rest = EIT_BANK.filter(x => x.stage === st && x.form !== useForm);
      chosen.push(...[...pool, ...rest].slice(0, countPerStage));
    }
  } else {
    for (let st = minStage; st <= maxStage; st++) {
      const pool = EIT_BANK.filter(x => x.stage === st && x.form === useForm);
      const rest = EIT_BANK.filter(x => x.stage === st && x.form !== useForm);
      chosen.push(...[...pool, ...rest].slice(0, countPerStage));
    }
  }
  return chosen;
}

/* Checks whether required German syntax tokens appear in exact relative order,
   and for subordinate clauses verifies the verb lands at the end of its clause. */
function eitSyntaxOk(item, rToks) {
  const must = (item.syntax?.mustOrder || []).map(w => talkForm(speechNorm(w), true));
  if (!must.length) return true;
  if (lcsLen(rToks, must, true) < must.length) return false;
  if (item.syntax.kind === 'sub') {
    const conj = must[0], verb = must[must.length - 1];
    const ci = rToks.indexOf(conj);
    if (ci < 0) return false;
    // Find clause end: either a later main verb marker or end of utterance
    const clause = rToks.slice(ci + 1);
    const vi = clause.lastIndexOf(verb);
    if (vi < 0) return false;
    // Subordinate finite verb must NOT immediately follow the conjunction and should sit near the end of its clause
    if (vi === 0) return false;
    const afterVerb = clause.slice(vi + 1);
    // Allow trailing clause (second main clause after comma) if at least 2 words separated conj and verb,
    // otherwise reject misplaced verb right after subject (e.g. "weil es regnet seit dem Morgen")
    if (item.de.includes(',') && item.de.indexOf(item.syntax.mustOrder[0]) < item.de.indexOf(',') && afterVerb.length >= 2) {
      // Initial subordinate clause (e.g. "Obwohl er müde war, hat er ..."): verb sits right before the 2nd clause
      return vi >= 1;
    }
    if (item.de.indexOf(item.syntax.mustOrder[0]) > 0 && afterVerb.length >= 2) return false;
  }
  return true;
}

function scoreEIT(item, response, { spoken = false } = {}) {
  const raw = String(response || '').trim();
  if (!raw) return { score: 0, syntaxOk: false, morphNote: '', lcsRatio: 0, expected: item.de, got: '' };
  const targetNorm = talkForm(speechNorm(item.de), true);
  const respNorm = talkForm(speechNorm(raw), true);
  const tToks = targetNorm.split(' ').filter(Boolean);
  const rToks = respNorm.split(' ').filter(Boolean);
  const flat = s => s.replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u');
  const flatSame = flat(respNorm) === flat(targetNorm);
  const lcs = lcsLen(rToks, tToks, true);
  const lcsRatio = tToks.length ? lcs / tToks.length : 0;
  const syntaxOk = eitSyntaxOk(item, rToks);

  // Soft morphology note for spoken ASR noise on case articles (der/die/das/den/dem/des)
  let morphNote = '';
  const caseSet = new Set(['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'mein', 'meinen', 'meinem', 'ihr', 'ihrem', 'ihren']);
  if (rToks.length === tToks.length) {
    for (let i = 0; i < tToks.length; i++) {
      if (tToks[i] !== rToks[i] && caseSet.has(tToks[i]) && caseSet.has(rToks[i])) {
        morphNote = `Check ending: ${tToks[i]} (heard ${rToks[i]})`;
        break;
      }
    }
  }

  let score = 0;
  if (respNorm === targetNorm || flatSame) {
    score = 4;
  } else if (spoken && syntaxOk && lcsRatio >= 0.9 && morphNote) {
    score = 4;
  } else if (syntaxOk && lcsRatio >= 0.8) {
    score = 3;
  } else if (lcsRatio >= 0.55) {
    score = 2;
  } else if (lcsRatio >= 0.25) {
    score = 1;
  }
  return {
    score,
    syntaxOk,
    morphNote,
    lcsRatio: Math.round(lcsRatio * 100) / 100,
    expected: item.de,
    got: raw,
  };
}

function measureStage(results = []) {
  const byStage = {};
  for (const r of results) {
    const st = r.stage ?? r.item?.stage;
    if (!st) continue;
    (byStage[st] ??= []).push(r.score);
  }
  const stages = Object.keys(byStage).map(Number).sort((a, b) => a - b);
  let best = 1;
  for (const st of stages) {
    const arr = byStage[st], avg = arr.reduce((a, b) => a + b, 0) / arr.length;
    if (avg >= 3.0) best = st;
    else if (avg < 2.0) {
      // Allow 1 slip only if a higher tested stage scored >= 3.5
      const higherStrong = stages.some(h => h > st && (byStage[h].reduce((a, b) => a + b, 0) / byStage[h].length) >= 3.5);
      if (!higherStrong) break;
    }
  }
  return hold(best, 1, 6);
}

/* ---------- 3. 100% Offline Cold Transfer Audit ---------- */
function coldEligibility(state) {
  const words = Object.entries(state?.w || {}).filter(([id, ws]) => WORD[id] && (ws[0] >= 2 || strengthOf(ws) >= 3)).length;
  const pats = Object.keys(state?.p || {}).filter(id => state.p[id]?.c && PAT[id] && !isShift(PAT[id])).length;
  const count = words + pats;
  return { ready: count >= 10, count, need: 10, words, pats };
}

function sampleColdProbe(state, { count = 12, now = Date.now(), skipKeys = [] } = {}) {
  const skip = new Set(skipKeys);
  const wMature = [], wFallback = [];
  for (const [id, ws] of Object.entries(state?.w || {})) {
    const w = WORD[id]; if (!w || skip.has('w:' + id)) continue;
    const s = strengthOf(ws);
    if (ws[0] >= 3 || s >= 7) wMature.push([id, ws, s]);
    else if (ws[0] >= 2 || s >= 3) wFallback.push([id, ws, s]);
  }
  const wPool = shuffle([...wMature]).concat(shuffle([...wFallback]));
  const pPool = shuffle(Object.keys(state?.p || {}).filter(id => state.p[id]?.c && PAT[id] && !isShift(PAT[id]) && !skip.has('p:' + id)));
  const sPool = shuffle(Object.keys(state?.s || {}).filter(k => sentItem(state, k) && strengthOf(state.s[k]) >= 7 && !skip.has(k)));

  const wantWords = Math.min(wPool.length, Math.round(count * 0.67));
  const targets = [];
  for (const [id, ws, s] of wPool.slice(0, wantWords)) {
    const pred = s > 0 ? recallChance((now - ws[2]) / DAY_MS, s * (state.fit || 1)) : 0.85;
    targets.push({ src: { t: 'w', id }, pred: Math.round(pred * 1000) / 1000 });
  }
  const remP = Math.min(pPool.length, count - targets.length - Math.min(2, sPool.length));
  for (const id of pPool.slice(0, Math.max(0, remP))) {
    targets.push({ src: { t: 'p', id }, pred: 0.85 });
  }
  for (const id of sPool.slice(0, Math.max(0, count - targets.length))) {
    const ws = state.s[id], s = strengthOf(ws);
    targets.push({ src: { t: 's', id }, pred: Math.round(recallChance((now - ws[2]) / DAY_MS, s * (state.fit || 1)) * 1000) / 1000 });
  }
  // Fill any remaining slots from extra patterns or words
  if (targets.length < count) {
    for (const id of pPool.slice(Math.max(0, remP))) { if (targets.length >= count) break; targets.push({ src: { t: 'p', id }, pred: 0.85 }); }
    for (const [id, ws, s] of wPool.slice(wantWords)) { if (targets.length >= count) break; targets.push({ src: { t: 'w', id }, pred: Math.round(recallChance((now - ws[2]) / DAY_MS, s * (state.fit || 1)) * 1000) / 1000 }); }
  }
  return shuffle(targets);
}

function coldProbeCard(state, target) {
  let c = null;
  if (target.src.t === 'w') {
    const w = WORD[target.src.id];
    if (!w) return null;
    const exs = typeof getWordExamples === 'function' ? getWordExamples(w) : [getWordExample(w)].filter(Boolean);
    const isNoun = !!ART[w.g];
    const open = w.de.includes('...');
    const phrase = w.pos === 'p';
    const nWords = w.de.replace(/^sich /, '').split(' ').length;
    if (exs.length >= 2 && !phrase) {
      // Never reuse exs[0] (the sentence where the word was first met)
      const ex = exs[1 + rnd(exs.length - 1)];
      const inflected = cleanText(ex.match) !== cleanText(w.de);
      const syms = (BY_POS[w.pos] || []).filter(x => x !== w && glosses(x).some(g => glosses(w).includes(g))).map(x => x.de);
      c = {
        key: 'cold:w:' + w.id, src: target.src, kind: 'type', mode: 'cloze',
        ask: 'Use it in the sentence', q: ex.q,
        sub: esc(ex.en) + (inflected ? ` · (${esc(withArt(w))})` : ''),
        a: uniq([ex.match, ...(inflected ? [] : [w.de, ...syms])]),
        full: ex.marked, ev: `${withArt(w)} = ${w.en}`, say: ex.de, en: w.en, g: w.g, sent: true,
      };
    } else if (isNoun && !open) {
      const same = (BY_POS[w.pos] || []).filter(x => x !== w && ART[x.g] && glosses(x).some(g => glosses(w).includes(g)));
      c = {
        key: 'cold:w:' + w.id, src: target.src, kind: 'type', mode: 'type',
        ask: 'Type it in German', dir: 'en-de', q: w.en, needArt: true,
        sub: 'with der, die or das',
        a: uniq([withArt(w), ...same.map(withArt)]),
        full: withArt(w) + (w.pl && w.pl !== '-' ? `, die ${w.pl}` : ''),
        ev: `${withArt(w)} = ${w.en}`, say: sayOf(w), en: w.en, g: w.g,
      };
    } else if (w.pos === 'v' && !open && !w.de.includes(' ') && (SPECIAL_VERBS[w.de] || REG.some(v => v[0] === w.de) || STEM.some(v => v[0] === w.de) || STRONG.some(v => v.inf === w.de))) {
      const cf = conjugateFull(w.de), idx = rnd(3) === 0 ? 1 : 2, pron = PRON[idx];
      c = {
        key: 'cold:w:' + w.id, src: target.src, kind: 'type', mode: 'type',
        ask: 'Fill the gap', q: `${pron} ___`, sub: `${esc(w.de)}, ${esc(w.en)}`,
        a: [cf.present[idx]], full: `${pron} *${cf.present[idx]}*`,
        ev: `${w.de}: ${pron} ${cf.present[idx]}`, say: `${pron} ${cf.present[idx]}`, en: w.en, g: '',
      };
    } else if (!open && !w.long && nWords <= 3 && w.de.length <= 28) {
      const same = (BY_POS[w.pos] || []).filter(x => x !== w && glosses(x).some(g => glosses(w).includes(g))).map(x => x.de);
      c = {
        key: 'cold:w:' + w.id, src: target.src, kind: 'type', mode: 'type',
        ask: 'Type it in German', dir: 'en-de', q: w.en,
        sub: phrase ? esc(`${nWords > 1 ? nWords + ' words, ' : ''}starts with “${w.de[0]}”`) : '',
        a: uniq([w.de, ...same]),
        full: w.de, ev: `${w.de} = ${w.en}`, say: sayOf(w), en: w.en, g: '',
      };
    } else {
      c = wordCard(w, 4, { type: true, typeMore: true, audio: false, speak: false, forceMode: exs[0] && !phrase ? 'cloze' : 'en' });
      c.key = 'cold:w:' + w.id;
    }
  } else if (target.src.t === 'p') {
    const p = PAT[target.src.id];
    if (!p) return null;
    c = patternCard(p, -1, true, false, { hideGender: true, allowSpeak: false, spare: true });
    c.sub = ''; // strip any extra hint
    c.key = 'cold:' + c.key;
  } else if (target.src.t === 's') {
    c = sentCard(state, target.src.id, { type: true, typeMore: true, audio: false, speak: false });
    if (!c) return null;
    c.from = null; // no ancestor sentence to lean on
    c.key = 'cold:' + c.key;
  }
  if (!c) return null;
  c.cold = true;
  c.blind = true;
  c.pred = target.pred ?? 0.85;
  return c;
}

function pickSilentDailyProbe(state, recentKeys = [], now = Date.now()) {
  const targets = sampleColdProbe(state, { count: 4, now, skipKeys: recentKeys });
  for (const t of targets) {
    const c = coldProbeCard(state, t);
    if (c && !recentKeys.includes(c.key)) return c;
  }
  return null;
}

/* ---------- 4. Adaptive Placement & CEFR Boss Exams ---------- */
function scoreAdaptivePlacement(ctResults = [], eitResults = []) {
  const byLv = {};
  for (const r of ctResults) {
    const lv = r.level || 'A2';
    byLv[lv] ??= { ok: 0, n: 0 };
    byLv[lv].ok += r.ok; byLv[lv].n += r.total;
  }
  const pct = lv => byLv[lv]?.n ? byLv[lv].ok / byLv[lv].n : 0;
  const stage = eitResults.length ? measureStage(eitResults) : 1;
  // Combine C-Test comprehension level with EIT active production stage
  let lvIdx = 0;
  for (let i = 0; i < LEVEL_ORDER.length; i++) {
    const lv = LEVEL_ORDER[i];
    if (byLv[lv] && pct(lv) >= 0.7) lvIdx = Math.max(lvIdx, Math.min(LEVEL_ORDER.length - 1, i + 1));
    else if (byLv[lv] && pct(lv) >= 0.45) lvIdx = Math.max(lvIdx, i);
  }
  const stageMaxLv = stage >= 6 ? 4 : stage >= 5 ? 3 : stage >= 4 ? 2 : stage >= 3 ? 1 : 0;
  // Don't drop below stageMaxLv if EIT was solid, nor jump more than 1 level above active syntax stage
  lvIdx = hold(Math.min(lvIdx, stageMaxLv + 1), 0, LEVEL_ORDER.length - 1);
  if (eitResults.length && stage >= 4 && lvIdx < 2) lvIdx = 2;

  const best = LEVEL_ORDER[lvIdx];
  const preCrackIds = PATTERNS.filter(p => LEVEL_IDX[p.level] < lvIdx).map(p => p.id);
  const preWordIds = WORDS.filter(w => LEVEL_IDX[w.level] < lvIdx).map(w => w.id);
  const firstOpen = ROUTE.findIndex(id => !preCrackIds.includes(id));
  return {
    level: best,
    levelIdx: lvIdx,
    stage,
    routeIndex: firstOpen < 0 ? 0 : firstOpen,
    preCrackIds,
    preWordIds,
    summary: best === 'A1'
      ? `Starting at A1 (syntax stage S${stage}). You’ll build fast wins on core words and verb placement.`
      : `Placed at ${best} (syntax stage S${stage}). Earlier levels are fast-forwarded with light check-in reviews.`,
  };
}

function buildBossExam(state, level) {
  const lv = LEVEL_ORDER.includes(level) ? level : 'A1';
  const passagePool = CTEST_PASSAGES.filter(p => p.level === lv);
  const passage = any(passagePool.length ? passagePool : CTEST_PASSAGES);
  const ctest = makeCTest(passage, { gaps: 20 });

  const stageMap = { A1: [1, 2], A2: [2, 3, 4], B1: [4, 5], B2: [5, 6], C1: [6] };
  const stages = stageMap[lv] || [1, 2];
  const eit = pickEIT(state, { stages, countPerStage: lv === 'C1' ? 6 : lv === 'A2' ? 2 : 3 }).slice(0, 6);

  // 6 blinded production items drawn specifically from target level's patterns & words
  const lvPats = shuffle(PATTERNS.filter(p => p.level === lv && !isShift(p))).slice(0, 3);
  const lvWords = shuffle(WORDS.filter(w => w.level === lv && !w.casual)).slice(0, 3);
  const probes = [
    ...lvPats.map(p => coldProbeCard(state, { src: { t: 'p', id: p.id }, pred: 0.8 })),
    ...lvWords.map(w => coldProbeCard(state, { src: { t: 'w', id: w.id }, pred: 0.8 })),
  ].filter(Boolean);

  return { level: lv, ctest, eit, probes, writeTask: `Write 4–6 sentences in German at ${lv} level about your week, a plan, or an opinion.` };
}

function scoreBossExam(level, { ctestPct = 0, eitAvg = 0, probePct = 0, missedTags = {}, stage = 1 } = {}) {
  const eitPct = Math.round(hold(eitAvg / 4, 0, 1) * 100);
  const weighted = Math.round(ctestPct * 0.4 + eitPct * 0.35 + probePct * 0.25);
  const floorOk = ctestPct >= 55 && eitPct >= 55 && probePct >= 55;
  const passed = weighted >= 75 && floorOk;
  const nextIdx = Math.min(LEVEL_ORDER.length - 1, (LEVEL_IDX[level] ?? 0) + (passed ? 1 : 0));
  return {
    level,
    nextLevel: LEVEL_ORDER[nextIdx],
    passed,
    weighted,
    sections: { ctestPct, eitPct, probePct },
    stage,
    missedTags,
    reason: passed
      ? `Passed ${level} (${weighted}%)! Next tier (${LEVEL_ORDER[nextIdx]}) is unlocked.`
      : !floorOk
        ? `Scored ${weighted}%, but one section fell below 55% — strengthen your weak tag and retry.`
        : `Scored ${weighted}% (need 75% to pass). Keep drilling and try again soon.`,
  };
}
