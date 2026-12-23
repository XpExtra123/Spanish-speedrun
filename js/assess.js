/* Empirical offline testing engine for Camino Español (Latin American Spanish, A1–C2):
   - Authentic Spanish C-Test generator & grammar tagger
   - Dual-mode Audio Elicited Imitation (EIT) with 0–4 order-strict scoring across 7 stages
   - 100% deterministic offline Cold Transfer Audit
   - Adaptive Placement (C-Test + EIT) & CEFR Boss Exam state machine (A1–C2) */

const CT_ORDER_WORDS = new Set(['porque', 'aunque', 'mientras', 'cuando', 'antes', 'después', 'hasta', 'apenas', 'como', 'pero', 'sino', 'donde', 'quien', 'cuyo', 'siempre', 'nunca', 'sin', 'embargo', 'obstante', 'además', 'entonces', 'luego', 'pues', 'tampoco', 'ojalá']);
const CT_CASE_WORDS = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'lo', 'al', 'del', 'me', 'te', 'se', 'le', 'les', 'nos', 'mi', 'mis', 'tu', 'tus', 'su', 'sus', 'nuestro', 'nuestra', 'este', 'esta', 'estos', 'estas', 'ese', 'esa', 'esos', 'esas', 'aquel', 'por', 'para', 'con', 'sin', 'sobre', 'entre', 'hacia', 'desde', 'durante', 'según', 'contra', 'mediante', 'ante', 'bajo', 'tras']);
const CT_ABBR = new Set(['sr', 'sra', 'srta', 'dr', 'dra', 'etc', 'pág', 'ej', 'núm', 'prof', 'uds', 'ud']);

function classifyCTestTag(word) {
  const lc = String(word || '').toLowerCase();
  if (CT_ORDER_WORDS.has(lc)) return 'order';
  if (CT_CASE_WORDS.has(lc)) return 'prep';
  if (typeof VERB_FORMS !== 'undefined' && VERB_FORMS[lc]) return 'verb';
  if (/(ar|er|ir|ando|iendo|ado|ido|aba|aban|ía|ían|aron|ieron|aste|iste|emos|amos|imos|ará|irán|aría)$/.test(lc) && lc.length >= 4) {
    const hit = typeof OTHER_BY_LC !== 'undefined' && OTHER_BY_LC[lc];
    if (!hit || hit.pos === 'v') return 'verb';
  }
  return 'vocab';
}

function makeCTest(source, { gaps = 20, skipNames = [] } = {}) {
  const isObj = source && typeof source === 'object';
  const text = String(isObj ? source.text : source || '').replace(/\s+/g, ' ').trim();
  const skipSet = new Set([...(isObj && Array.isArray(source.skip) ? source.skip : []), ...skipNames].map(s => String(s).toLowerCase()));
  const parts = text.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g) || [];
  let sentIdx = 0, wordSeen = 0, eligCount = 0;
  const tokens = [], gapList = [];
  for (let i = 0; i < parts.length; i++) {
    const raw = parts[i];
    const isWord = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+$/.test(raw);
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
    const accent = !exact && !!ft && ft === fw;
    const right = exact || accent;
    if (right) ok++;
    else missedTags[g.tag] = (missedTags[g.tag] || 0) + 1;
    items.push({ idx: g.idx, ok: right, accent, typed, want: g.tail, word: g.word, head: g.head, tag: g.tag });
  }
  const total = test.gaps.length;
  return { ok, total, pct: total ? Math.round(ok / total * 100) : 0, items, missedTags };
}

function pickEIT(state, { form = '', maxStage = 7, minStage = 1, countPerStage = 2, stages = null } = {}) {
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

function eitSyntaxOk(item, rToks) {
  const must = (item.syntax?.mustOrder || []).map(w => foldRaw(talkForm(speechNorm(w), true)));
  if (!must.length) return true;
  return lcsLen(rToks, must, true) >= must.length;
}

function scoreEIT(item, response, { spoken = false } = {}) {
  const raw = String(response || '').trim();
  if (!raw) return { score: 0, syntaxOk: false, morphNote: '', lcsRatio: 0, expected: item.es, got: '' };
  const targetNorm = foldRaw(talkForm(speechNorm(item.es), true));
  const respNorm = foldRaw(talkForm(speechNorm(raw), true));
  const tToks = targetNorm.split(' ').filter(Boolean);
  const rToks = respNorm.split(' ').filter(Boolean);
  const exact = respNorm === targetNorm;
  const lcs = lcsLen(rToks, tToks, true);
  const lcsRatio = tToks.length ? lcs / tToks.length : 0;
  const syntaxOk = eitSyntaxOk(item, rToks);

  let morphNote = '';
  const cliticSet = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'lo', 'le', 'les', 'se', 'me', 'te', 'por', 'para', 'es', 'esta']);
  if (rToks.length === tToks.length) {
    for (let i = 0; i < tToks.length; i++) {
      if (tToks[i] !== rToks[i] && cliticSet.has(tToks[i]) && cliticSet.has(rToks[i])) {
        morphNote = `Check "${tToks[i]}" vs "${rToks[i]}".`;
        break;
      }
    }
  }
  const missingCount = Math.max(0, tToks.length - lcs);
  let score = 0;
  if (exact && syntaxOk) score = 4;
  else if (spoken && lcsRatio >= 0.92 && syntaxOk && missingCount <= 1 && !morphNote) score = 4;
  else if (syntaxOk && lcsRatio >= 0.8 && missingCount <= 2) score = 3;
  else if (lcsRatio >= 0.6) score = 2;
  else if (lcsRatio >= 0.3 || lcs >= 2) score = 1;
  return { score, syntaxOk, morphNote, lcsRatio: Math.round(lcsRatio * 100) / 100, expected: item.es, got: raw };
}

function measureStage(results = []) {
  const byStage = {};
  for (let st = 1; st <= 7; st++) byStage[st] = [];
  for (const r of results) {
    const st = r.stage || r.item?.stage;
    if (st >= 1 && st <= 7) byStage[st].push(r);
  }
  let highest = 1;
  const stageScores = {};
  for (let st = 1; st <= 7; st++) {
    const list = byStage[st];
    if (!list.length) { stageScores[st] = null; continue; }
    const avg = list.reduce((s, x) => s + (x.score || 0), 0) / list.length;
    const allPass = list.every(x => (x.score || 0) >= 3 && x.syntaxOk !== false);
    stageScores[st] = { avg: Math.round(avg * 100) / 100, n: list.length, pass: allPass };
    if (allPass && st === highest) highest = st;
    else if (allPass && st === highest + 1) highest = st;
  }
  const allAvg = results.length ? Math.round(results.reduce((s, x) => s + (x.score || 0), 0) / results.length * 100) / 100 : 0;
  return { stage: highest, avg: allAvg, stageScores };
}

function coldEligibility(state) {
  const now = Date.now(), words = [], patterns = [];
  for (const w of WORDS) {
    const ws = state?.w?.[w.id];
    if (!ws) continue;
    const s = strengthOf(ws), last = ws[2] || 0;
    if (s >= 6 || (ws[0] >= 3 && (now - last) >= 3 * DAY_MS)) words.push(w);
  }
  for (const p of PATTERNS) {
    const ps = state?.p?.[p.id];
    if (!ps?.c || isShift(p)) continue;
    if ((ps.box || 0) >= 2 && (now - (ps.t || 0)) >= 2 * DAY_MS) patterns.push(p);
  }
  return { words, patterns, ready: words.length + patterns.length >= 6 };
}

function sampleColdProbe(state, { count = 12, now = Date.now(), skipKeys = [] } = {}) {
  const skip = new Set(skipKeys), { words, patterns } = coldEligibility(state);
  const wPool = shuffle(words.filter(w => !skip.has('w:' + w.id)));
  const pPool = shuffle(patterns.filter(p => !skip.has('p:' + p.id)));
  const nP = Math.min(pPool.length, Math.max(2, Math.floor(count * 0.4)));
  const nW = Math.min(wPool.length, count - nP);
  const targets = [
    ...pPool.slice(0, nP).map(p => ({ t: 'p', id: p.id, p })),
    ...wPool.slice(0, nW).map(w => ({ t: 'w', id: w.id, w })),
  ];
  const restP = pPool.slice(nP).map(p => ({ t: 'p', id: p.id, p }));
  const restW = wPool.slice(nW).map(w => ({ t: 'w', id: w.id, w }));
  for (const extra of shuffle([...restP, ...restW])) { if (targets.length >= count) break; targets.push(extra); }
  return shuffle(targets).map(item => ({ ...item, pred: predictedRecall(state, item, now) }));
}

function predictedRecall(state, target, now = Date.now()) {
  if (target.t === 'w') {
    const ws = state?.w?.[target.id], s = strengthOf(ws);
    if (!(s > 0)) return 0.85;
    return Math.round(hold(recallChance((now - ws[2]) / DAY_MS, s * (state.fit || 1)), 0.15, 0.99) * 1000) / 1000;
  }
  const ps = state?.p?.[target.id];
  if (!ps?.c) return 0.8;
  const h = String(ps.h || '');
  return Math.round(hold((hits(h) + 3) / (h.length + 4), 0.3, 0.97) * 1000) / 1000;
}

function coldProbeCard(state, target) {
  let c;
  if (target.t === 'w') {
    const w = target.w || WORD[target.id], exs = getWordExamples(w);
    const mode = exs.length >= 2 ? 'cloze' : (w.pos === 'p' ? 'es' : 'type');
    c = wordCard(w, Math.max(3, state?.w?.[w.id]?.[0] || 3), { type: true, audio: false, speak: false, forceMode: mode, exIdx: exs.length >= 2 ? 1 : -1, cold: true });
    c.sub = '';
  } else {
    const p = target.p || PAT[target.id];
    c = patternCard(p, -1, true, false, { hideGender: true, spare: true });
    c.sub = '';
  }
  c.cold = true; c.clues = null; c.pred = target.pred ?? predictedRecall(state, target);
  return c;
}

function pickSilentDailyProbe(state, recentKeys = [], now = Date.now()) {
  const { ready } = coldEligibility(state);
  if (!ready) return null;
  const pick = sampleColdProbe(state, { count: 1, now, skipKeys: recentKeys })[0];
  return pick ? coldProbeCard(state, pick) : null;
}

function scoreAdaptivePlacement(ctResults = [], eitResults = []) {
  const passCT = ctResults.filter(r => r.pct >= 55).map(r => LEVEL_IDX[r.level] ?? 0);
  const ctLvIdx = passCT.length ? Math.max(...passCT) : 0;
  const m = measureStage(eitResults);
  const stageLvMap = { 1: 'A0', 2: 'A1', 3: 'A2', 4: 'B1', 5: 'B1', 6: 'B2', 7: 'C1' };
  const eitLvIdx = LEVEL_IDX[stageLvMap[m.stage]] ?? 1;
  const bestIdx = Math.min(ctResults.length && eitResults.length ? Math.round((ctLvIdx + eitLvIdx) / 2) : (ctResults.length ? ctLvIdx : eitLvIdx), LEVEL_ORDER.length - 2);
  return {
    level: LEVEL_ORDER[Math.max(0, bestIdx)],
    stage: m.stage,
    eitAvg: m.avg,
    ctestPct: ctResults.length ? Math.round(ctResults.reduce((s, r) => s + r.pct, 0) / ctResults.length) : 0,
  };
}

function buildBossExam(state, level) {
  const lv = LEVEL_ORDER.includes(level) && level !== 'A0' ? level : 'A1';
  const passage = CTEST_PASSAGES.find(p => p.level === lv) || CTEST_PASSAGES[0];
  const ctest = makeCTest(passage, { gaps: 20 });
  const stageMap = { A1: [1, 2], A2: [2, 3, 4], B1: [4, 5], B2: [5, 6], C1: [6, 7], C2: [7] };
  const eitItems = pickEIT(state, { stages: stageMap[lv] || [1, 2], countPerStage: lv === 'C2' ? 3 : 2 });
  const probes = sampleColdProbe(state, { count: 8 });
  const prompt = FLUENCY_PROMPTS.find(p => p.level === lv) || FLUENCY_PROMPTS[0];
  return { level: lv, ctest, eitItems, probes, prompt };
}

function scoreBossExam(level, { ctestPct = 0, eitAvg = 0, probePct = 0, missedTags = {}, stage = 1 } = {}) {
  const minCT = { A1: 50, A2: 55, B1: 60, B2: 65, C1: 70, C2: 75 }[level] || 60;
  const minEIT = { A1: 2.0, A2: 2.4, B1: 2.7, B2: 3.0, C1: 3.2, C2: 3.5 }[level] || 2.5;
  const minProbe = 65;
  const passed = ctestPct >= minCT && eitAvg >= minEIT && (probePct >= minProbe || probePct === -1);
  const weak = Object.entries(missedTags).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
  return { level, passed, ctestPct, eitAvg, probePct, stage, minCT, minEIT, minProbe, weak };
}
