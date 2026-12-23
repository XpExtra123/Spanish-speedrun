/* Fluency Sprint (4/3/2 oral/written retell) & Nation's 4-Strand weekly balance tracker for Camino Español.
   DOM-free helpers run cleanly in Node (test/check.js); mountFluencySprint() runs in the browser. */

function isoWeekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil((((d - yearStart) / 864e5) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

function addStrandMinutes(state, devId, strand, mins, date = new Date()) {
  if (!state || !['l', 'i', 'o', 'f'].includes(strand) || !(mins > 0)) return;
  const wk = isoWeekKey(date), add = Math.round(mins * 2) / 2;
  state.strands ||= {};
  state.strands[wk] ||= { l: 0, i: 0, o: 0, f: 0 };
  state.strands[wk][strand] = Math.round(((state.strands[wk][strand] || 0) + add) * 2) / 2;
  if (devId && typeof ensureDevSlot === 'function') {
    const slot = ensureDevSlot(state, devId);
    slot.strands ||= {};
    slot.strands[wk] ||= { l: 0, i: 0, o: 0, f: 0 };
    slot.strands[wk][strand] = Math.round(((slot.strands[wk][strand] || 0) + add) * 2) / 2;
    const keys = Object.keys(slot.strands).sort();
    if (keys.length > 16) for (const k of keys.slice(0, keys.length - 16)) delete slot.strands[k];
  }
  const skeys = Object.keys(state.strands).sort();
  if (skeys.length > 16) for (const k of skeys.slice(0, skeys.length - 16)) delete state.strands[k];
}

const STRAND_TIPS = {
  l: 'Language study is lightest this week — run a Daily Run or crack a new grammar pattern.',
  i: 'Input is lightest this week — read a story/book or log 15m of Latin American audio/podcasts.',
  o: 'Output is lightest this week — write a free prompt or send a few texts in #texting.',
  f: 'Fluency is lightest this week — do a Known-Reflex Blitz or a 4/3/2 speaking sprint.',
};

function strandSummary(state, date = new Date()) {
  const wk = isoWeekKey(date);
  const raw = state?.strands?.[wk] || {};
  const totals = { l: raw.l || 0, i: raw.i || 0, o: raw.o || 0, f: raw.f || 0 };
  const totalMins = Math.round((totals.l + totals.i + totals.o + totals.f) * 10) / 10;
  const pct = totalMins > 0
    ? { l: Math.round(totals.l / totalMins * 100), i: Math.round(totals.i / totalMins * 100), o: Math.round(totals.o / totalMins * 100), f: Math.round(totals.f / totalMins * 100) }
    : { l: 0, i: 0, o: 0, f: 0 };
  const lowestStrand = ['f', 'o', 'i', 'l'].sort((a, b) => totals[a] - totals[b])[0];
  return { week: wk, totals, totalMins, pct, lowestStrand, tip: totalMins < 5 ? 'Each strand aims for ~25% of your week.' : STRAND_TIPS[lowestStrand] };
}

const FILLER_RE = /^(eh+|em+|este+|hm+|uh+|um+|mmm+)$/i;
function calcFluencyStats(transcript, durationSec, pauses = 0) {
  const toks = String(transcript || '').trim().split(/\s+/).filter(Boolean);
  let fillers = 0, words = 0;
  for (const t of toks) {
    const clean = t.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, '');
    if (!clean) continue;
    if (FILLER_RE.test(clean)) fillers++;
    else words++;
  }
  const sec = Math.max(1, Number(durationSec) || 1);
  return { words, wpm: Math.round(words / sec * 60), pauses: Math.max(0, pauses | 0), fillers };
}

function mountFluencySprint(host, opts = {}) {
  const {
    title = '4/3/2 Fluency Sprint',
    prompt = 'Talk about your topic non-stop in Spanish.',
    cues = [],
    preset = 'full',
    level = 'A2',
    speechLang = 'es-MX',
    onFinish = () => {},
    onClose = () => {},
    askTutor = null,
    onSaveOwn = null,
  } = opts;
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const durations = preset === 'retell' ? [60, 40] : [90, 60, 45];
  let pass = 0, mode = SpeechRec ? 'speak' : 'type', running = false, tickT = 0, rec = null;
  let committed = '', liveText = '', lastResultAt = 0, pauses = 0, tStart = 0, leftSec = durations[0];
  const results = [];
  let destroyed = false;

  const stopAll = () => {
    running = false;
    clearInterval(tickT); tickT = 0;
    if (rec) { try { rec.onend = null; rec.abort(); } catch {} rec = null; }
  };

  const renderIntro = () => {
    host.innerHTML = `<div class="fluency-box">
      <p class="ask"><span>${preset === 'retell' ? 'Quick Retell' : '4/3/2 Fluency Sprint'}</span><span>${durations.map(d => d + 's').join(' → ')}</span></p>
      <h3>${esc(title)}</h3>
      <p class="lead">${esc(prompt)}</p>
      ${cues.length ? `<div class="exs">${cues.map(c => `<span lang="es">${esc(c)}</span>`).join('')}</div>` : ''}
      <p class="note">Zero new words — repeat the exact same ideas faster each round to build real speaking automaticity.</p>
      <div class="row">
        <button class="btn" id="fl-start" type="button">${mode === 'speak' ? 'Start speaking' : 'Start timed writing'}</button>
        ${SpeechRec ? `<button class="btn alt" id="fl-toggle" type="button">${mode === 'speak' ? 'Type instead' : 'Speak instead'}</button>` : ''}
        <button class="plain" id="fl-close" type="button">Back</button>
      </div>
    </div>`;
    host.querySelector('#fl-start').onclick = startPass;
    const tg = host.querySelector('#fl-toggle');
    if (tg) tg.onclick = () => { mode = mode === 'speak' ? 'type' : 'speak'; renderIntro(); };
    host.querySelector('#fl-close').onclick = () => { stopAll(); onClose(); };
  };

  const finishPass = () => {
    const dur = durations[pass];
    const elapsed = Math.min(dur, Math.max(1, Math.round((performance.now() - tStart) / 1000)));
    const text = mode === 'type' ? (host.querySelector('#fl-in')?.value || '') : (committed + ' ' + liveText).trim();
    stopAll();
    const st = calcFluencyStats(text, elapsed, pauses);
    results.push({ pass: pass + 1, dur, elapsed, text, ...st });
    if (pass + 1 < durations.length) { pass++; renderBetween(results[results.length - 1]); }
    else renderDone();
  };

  const renderBetween = prev => {
    host.innerHTML = `<div class="fluency-box">
      <p class="ask"><span>Round ${prev.pass} done</span><span>Next: ${durations[pass]}s</span></p>
      <h3>${prev.wpm} WPM · ${prev.words} words</h3>
      <p class="lead">${mode === 'speak' && prev.pauses ? `${prev.pauses} pause${prev.pauses > 1 ? 's' : ''} over 2.5s. ` : ''}Now tell the exact same story in <b>${durations[pass]} seconds</b> — smoother and faster.</p>
      <div class="row">
        <button class="btn" id="fl-next" type="button">Start round ${pass + 1} (${durations[pass]}s)</button>
        <button class="plain" id="fl-stop" type="button">Finish early</button>
      </div>
    </div>`;
    host.querySelector('#fl-next').onclick = startPass;
    host.querySelector('#fl-stop').onclick = () => renderDone();
  };

  const startPass = () => {
    if (destroyed) return;
    const dur = durations[pass];
    committed = ''; liveText = ''; pauses = 0; leftSec = dur; running = true;
    tStart = performance.now(); lastResultAt = tStart;
    host.innerHTML = `<div class="fluency-box">
      <p class="ask"><span>Round ${pass + 1} of ${durations.length}</span><b class="fluency-timer" id="fl-left">${dur}s</b></p>
      <h3>${esc(title)}</h3>
      <p class="lead">${esc(prompt)}</p>
      ${cues.length ? `<div class="exs">${cues.map(c => `<span lang="es">${esc(c)}</span>`).join('')}</div>` : ''}
      <div class="eit-bar"><i id="fl-bar" style="width:100%"></i></div>
      ${mode === 'speak'
        ? `<p class="fluency-live" id="fl-live" lang="es">Escuchando… ¡empieza a hablar!</p>`
        : `<textarea class="fluency-in" id="fl-in" rows="4" lang="es" placeholder="Sigue escribiendo sin parar…" autocomplete="off" autocorrect="off" spellcheck="false"></textarea>`}
      <div class="row">
        <button class="btn alt" id="fl-done-now" type="button">Done with round</button>
        <button class="plain" id="fl-cancel" type="button">Cancel</button>
      </div>
    </div>`;
    host.querySelector('#fl-done-now').onclick = finishPass;
    host.querySelector('#fl-cancel').onclick = () => { stopAll(); onClose(); };
    if (mode === 'type') host.querySelector('#fl-in')?.focus({ preventScroll: true });
    else startMic();

    tickT = setInterval(() => {
      if (!running || destroyed) return;
      const elapsed = (performance.now() - tStart) / 1000;
      leftSec = Math.max(0, dur - elapsed);
      const lEl = host.querySelector('#fl-left'), bEl = host.querySelector('#fl-bar');
      if (lEl) lEl.textContent = Math.ceil(leftSec) + 's';
      if (bEl) bEl.style.width = (leftSec / dur * 100) + '%';
      if (leftSec <= 0) finishPass();
    }, 150);
  };

  const startMic = () => {
    if (!SpeechRec || !running) return;
    try {
      rec = new SpeechRec();
      rec.lang = speechLang;
      rec.continuous = true;
      rec.interimResults = true;
      rec.onresult = e => {
        const now = performance.now();
        if (lastResultAt && now - lastResultAt > 2500) pauses++;
        lastResultAt = now;
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const txt = e.results[i][0]?.transcript || '';
          if (e.results[i].isFinal) committed += (committed ? ' ' : '') + txt.trim();
          else interim += txt;
        }
        liveText = interim.trim();
        const liveEl = host.querySelector('#fl-live');
        if (liveEl) liveEl.textContent = (committed + ' ' + liveText).trim() || 'Escuchando… ¡empieza a hablar!';
      };
      rec.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { stopAll(); mode = 'type'; startPass(); } };
      rec.onend = () => { if (running && !destroyed && leftSec > 0.5) setTimeout(startMic, 120); };
      rec.start();
    } catch { mode = 'type'; startPass(); }
  };

  const renderDone = () => {
    const bestWpm = Math.max(0, ...results.map(r => r.wpm));
    const totalSec = results.reduce((s, r) => s + r.elapsed, 0);
    const totalMins = Math.max(0.5, Math.round(totalSec / 60 * 2) / 2);
    const lastText = results[results.length - 1]?.text || '';
    const gain = results.length >= 2 ? results[results.length - 1].wpm - results[0].wpm : 0;
    host.innerHTML = `<div class="fluency-box">
      <p class="ask"><span>Sprint complete</span><span>+${totalMins}m Fluency</span></p>
      <h3>${bestWpm} WPM peak${gain > 0 ? ` (+${gain} faster)` : ''}</h3>
      <div class="sprint-cols">${results.map(r => `<div class="sprint-col"><span>Round ${r.pass} (${r.dur}s)</span><b>${r.wpm}</b><small>${r.words}w${mode === 'speak' ? ` · ${r.pauses}p · ${r.fillers}f` : ''}</small></div>`).join('')}</div>
      <div id="fl-ai-out"></div>
      <div class="row">
        ${askTutor && lastText.split(/\s+/).filter(Boolean).length >= 5 ? `<button class="btn alt" id="fl-check" type="button">Check my Spanish (AI)</button>` : ''}
        <button class="btn" id="fl-finish" type="button">Done</button>
      </div>
    </div>`;
    host.querySelector('#fl-finish').onclick = () => { stopAll(); onFinish({ bestWpm, totalMins, results, mode }); };
    const chk = host.querySelector('#fl-check');
    if (chk && askTutor) {
      chk.onclick = async () => {
        chk.disabled = true; chk.textContent = 'Checking…';
        const out = await askTutor({ job: 'cefr', said: lastText, task: prompt, level });
        const box = host.querySelector('#fl-ai-out');
        if (!box) return;
        if (!out) { box.innerHTML = `<p class="fine">Tutor unavailable offline — your speed stats are saved.</p>`; return; }
        box.innerHTML = `<div class="card-note"><b>Estimated ${esc(out.cefr)} · Fix first:</b> ${esc(out.fixFirst)}${out.bestSentence ? `<p><span lang="es">${esc(out.bestSentence)}</span> — ${esc(out.bestEn)}</p>${onSaveOwn ? `<button class="plain" id="fl-save-own" type="button">Add sentence to daily review</button>` : ''}` : ''}</div>`;
        const sv = box.querySelector('#fl-save-own');
        if (sv && onSaveOwn) sv.onclick = () => { onSaveOwn(out.bestSentence, out.bestEn); sv.disabled = true; sv.textContent = 'Saved to review'; };
      };
    }
  };

  renderIntro();
  return { destroy() { destroyed = true; stopAll(); } };
}
