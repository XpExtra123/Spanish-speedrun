// The texting simulator: a phone with 8 Latin American contacts who answer whatever you type (api/texting.mjs), with live feedback beside it.
// Chats are kept in this browser only. Everything the model returns is escaped before it reaches the page.
const TEXTERS = [
  { id: 'camila', name: 'Camila', who: 'your partner · CDMX 🇲🇽', sex: 'f', hue: 350, face: { skin: '#e8b996', hair: '#2a1c17', style: 'long', top: '#e86a8a' }, openers: [
    { es: 'Holaaa amor, ¿qué estás haciendo ahorita? 😘', en: 'Heyyy love, what are you doing right now?', ideas: [['nada, descansando un poco, ¿y tú?', 'nothing, resting a bit, and you?'], ['estoy pensando en ti', "I'm thinking about you"], ['trabajando un poquito', 'working a little bit']] },
    { es: '¡Por fin salí del trabajo! ¿Cómo te fue hoy?', en: 'Finally off work! How did your day go?', ideas: [['bien, un poco cansado, ¿y a ti?', 'good, a bit tired, and yours?'], ['súper bien, gracias por preguntar', 'super well, thanks for asking'], ['mejor ahora que me escribes', "better now that you're texting"]] }] },
  { id: 'mateo', name: 'Mateo', who: 'your partner · Buenos Aires 🇦🇷', sex: 'm', hue: 205, face: { skin: '#f0c4a0', hair: '#4a3525', style: 'beard', top: '#3f7fb5' }, openers: [
    { es: 'Che, ¿ya te levantaste? Preparé mate', en: 'Hey, are you up yet? I made mate', ideas: [['ya voy, dame cinco minutos', "coming, give me five minutes"], ['sí, recién me desperté', 'yes, just woke up'], ['qué genio sos, gracias', "you're awesome, thanks"]] },
    { es: 'Hoy cocino yo. ¿Tenés ganas de milanesa o pasta?', en: "I'm cooking tonight. Feel like milanesa or pasta?", ideas: [['¡pasta, dale!', 'pasta, let’s do it!'], ['sorprendeme', 'surprise me'], ['¿querés que lleve algo?', 'want me to bring anything?']] }] },
  { id: 'valentina', name: 'Valentina', who: 'new match · Medellín 🇨🇴', sex: 'f', hue: 290, face: { skin: '#dfa078', hair: '#241818', style: 'bun', top: '#9a6bd1' }, openers: [
    { es: '¡Hola! Pregunta clave antes de seguir: ¿perro o gato? 😏', en: 'Hey! Key question before we continue: dog or cat?', ideas: [['perro, obvio', 'dog, obviously'], ['gato, mil veces', 'cat, a thousand times'], ['los dos, ¿y tú?', 'both, and you?']] },
    { es: 'Qué chévere tu perfil. ¿Qué te gusta hacer el fin de semana?', en: 'Your profile is so cool. What do you like to do on the weekend?', ideas: [['salir a caminar y tomar café', 'go for a walk and grab coffee'], ['nada muy loco, ¿y tú?', 'nothing too crazy, and you?'], ['tal vez salir contigo', 'maybe go out with you']] }] },
  { id: 'diego', name: 'Diego', who: 'best friend · Guadalajara 🇲🇽', sex: 'm', hue: 155, face: { skin: '#c98e64', hair: '#1f1714', style: 'curly', top: '#3a9b6c' }, openers: [
    { es: 'Güey, ¿qué onda? ¿Qué plan traes hoy?', en: "Dude, what's up? What's the plan today?", ideas: [['nada, ¿vamos por tacos?', 'nothing, wanna get tacos?'], ['no sé todavía, ¿y tú?', "don't know yet, and you?"], ['me toca trabajar hoy', 'have to work today']] },
    { es: 'No manches, no vas a creer lo que me pasó ahorita', en: "No way, you won't believe what just happened to me", ideas: [['¿qué pasó? ¡cuenta!', 'what happened? tell me!'], ['ay no, ¿qué hiciste?', 'oh no, what did you do?'], ['mándame audio, pues', 'send me a voice note then']] }] },
  { id: 'sofia', name: 'Sofía', who: 'friend · San Juan 🇵🇷', sex: 'f', hue: 25, face: { skin: '#d89568', hair: '#2c1914', style: 'curly', top: '#e07a42' }, openers: [
    { es: '¡Wepa pana! ¿Qué es la que hay hoy?', en: "Hey friend! What's going on today?", ideas: [['todo brutal, ¿y tú?', 'everything’s great, and you?'], ['estudiando un chin', 'studying a little'], ['¿vamos por un café luego?', 'wanna grab coffee later?']] },
    { es: 'Acabo de salir de clase y necesito un cafecito urgente 😅', en: 'Just got out of class and I urgently need a coffee', ideas: [['te acompaño en diez', "I'll join you in ten"], ['¿dónde te veo?', 'where do I meet you?'], ['yo también estoy igual', "I'm in the same boat"]] }] },
  { id: 'sebastian', name: 'Sebastián', who: 'coworker · Santiago 🇨🇱', sex: 'm', hue: 190, face: { skin: '#e8c1a0', hair: '#3b2c26', style: 'beard', top: '#2b7a8c' }, openers: [
    { es: 'Hola, ¿alcanzaste a revisar el plano nuevo? Quedó bacán, ¿cachai?', en: 'Hey, did you get to check the new plan? It came out awesome, you know?', ideas: [['sí, lo vi recién y quedó genial', 'yes, just saw it and it looks great'], ['todavía no, lo veo al tiro', 'not yet, I will check right away'], ['¿nos juntamos en cinco?', 'shall we meet in five?']] },
    { es: '¿Qué vas a hacer el finde? Un amigo hace carrete el sábado.', en: "What are you doing this weekend? A friend's having a party Saturday.", ideas: [['¡me sumo de una!', "I'm totally in!"], ['te confirmo mañana, gracias', "I'll confirm tomorrow, thanks"], ['esta vez paso, estoy cansado', "I'll pass this time, I'm tired"]] }] },
  { id: 'mama', name: 'Mamá', who: 'your mom · Lima 🇵🇪', sex: 'f', hue: 45, face: { skin: '#e3b08c', hair: '#6b3e2e', style: 'bob', top: '#e0913a' }, openers: [
    { es: 'Hola hijito/a 🥰 ¿Ya almorzaste algo de verdad hoy?', en: 'Hi sweetie. Have you eaten anything proper for lunch today?', ideas: [['sí mamá, ya comí bien', 'yes mom, I already ate well'], ['todavía no, pero en un rato', 'not yet, but in a bit'], ['¿cuenta el pan con queso?', 'does bread and cheese count?']] },
    { es: '¿Vienes el domingo a almorzar? Voy a preparar ceviche 🍋', en: "Are you coming Sunday for lunch? I'm making ceviche.", ideas: [['¡claro que sí! ¿a qué hora?', 'of course! what time?'], ['¡qué rico! llevo postre', 'so delicious! I will bring dessert'], ['esta semana se me complica', 'this week is tricky for me']] }] },
  { id: 'doncarlos', name: 'Don Carlos', who: 'your landlord · Bogotá 🇨🇴', sex: 'm', hue: 250, face: { skin: '#dfb496', hair: '#b8b6c0', style: 'beard', glasses: true, top: '#5b6b8c' }, openers: [
    { es: 'Buenas tardes. Le escribo porque dejaron una bicicleta en el pasillo otra vez.', en: 'Good afternoon. I am writing because a bicycle was left in the hallway again.', ideas: [['Disculpe, don Carlos, ya la guardo.', 'Excuse me, Don Carlos, I will put it away right now.'], ['Perdone, esa no es mi bicicleta.', 'Sorry, that is not my bicycle.'], ['¿Dónde me recomienda dejarla?', 'Where do you recommend I leave it?']] },
    { es: 'Buenos días. El martes vendrá el técnico a revisar el agua caliente. ¿Estará en casa?', en: 'Good morning. On Tuesday the technician will come to check the hot water. Will you be home?', ideas: [['Sí señor, estaré en casa.', 'Yes sir, I will be at home.'], ['¿A qué hora aproximadamente llega?', 'Around what time will he arrive?'], ['Lamentablemente trabajo ese día.', 'Unfortunately I work that day.']] }] },
];

const TX_LEVELS = [['easy', 'Easy'], ['normal', 'Normal'], ['native', 'Native LatAm']];
const TX_KEY = 'ce-texting', TX_KEEP = 80;

function txFace({ skin, hair, style, top, glasses }) {
  const back = {
    long: `<path d="M17 30C15 12 49 12 47 30l3 25H14z" fill="${hair}"/>`,
    bun: `<circle cx="32" cy="10" r="7.5" fill="${hair}"/>`,
    bob: `<path d="M15 33C12 11 52 11 49 33v9q-3 4-7 2H22q-4 2-7-2z" fill="${hair}"/>`,
    curly: `<g fill="${hair}"><circle cx="20" cy="22" r="7"/><circle cx="27" cy="15" r="7.5"/><circle cx="37" cy="15" r="7.5"/><circle cx="44" cy="22" r="7"/></g>`,
    beard: '',
  }[style];
  const fringe = {
    long: 'M19 28C20 14 44 14 45 28 40 22 30 25 27 20 26 25 21 25 19 28z',
    bun: 'M19 27C19 13 45 13 45 27 40 19 24 19 19 27z',
    bob: 'M18 29C18 13 46 13 46 29 42 21 36 24 25 21 23 25 20 25 18 29z',
    curly: 'M20 25C21 15 43 15 44 25 38 19 26 19 20 25z',
    beard: 'M19 26C17 12 47 12 45 26 42 20 38 18 25 20 21 21 20 23 19 26z',
  }[style];
  const mouth = style === 'beard'
    ? `<path d="M19 32q2 4 6 3.5 7-3 14 0 4 .5 6-3.5 0 14-13 14T19 32z" fill="${hair}"/><path d="M28.5 39q3.5 3 7 0z" fill="#fff"/>`
    : '<path d="M27.5 37.5q4.5 4 9 0" fill="none" stroke="#7a3328" stroke-width="1.8" stroke-linecap="round"/>';
  const specs = glasses ? '<g fill="none" stroke="#3b3b4a" stroke-width="1.5"><circle cx="26" cy="30" r="4.8"/><circle cx="38" cy="30" r="4.8"/><path d="M30.8 30h2.4"/></g>' : '';
  return `<svg viewBox="0 0 64 64" aria-hidden="true">${back}<path d="M12 64q0-15 14-16h12q14 1 14 16z" fill="${top}"/><path d="M27 42h10v7q-5 4-10 0z" fill="${skin}"/><path d="M27 43q5 4 10 0v2q-5 4-10 0z" fill="#000" opacity=".12"/><ellipse cx="32" cy="31" rx="13" ry="14" fill="${skin}"/>${mouth}<path d="${fringe}" fill="${hair}"/><g fill="#2a1d1a"><circle cx="26.5" cy="30" r="1.8"/><circle cx="37.5" cy="30" r="1.8"/></g><g fill="#ff6f6f" opacity=".32"><ellipse cx="23" cy="35" rx="3" ry="1.8"/><ellipse cx="41" cy="35" rx="3" ry="1.8"/></g>${specs}</svg>`;
}

const tx = { ui: null, s: null, sel: null, ideas: false, busy: '', timer: 0, shown: 0, shownFor: '' };
function txLoad() {
  let s = null; try { s = JSON.parse(localStorage.getItem(TX_KEY)); } catch { }
  s = s && typeof s === 'object' ? s : {};
  s.level = TX_LEVELS.some(l => l[0] === s.level) ? s.level : 'normal';
  s.chats = s.chats && typeof s.chats === 'object' ? s.chats : {};
  for (const id in s.chats) {
    const c = s.chats[id];
    if (!TEXTERS.some(p => p.id === id) || !Array.isArray(c?.msgs)) { delete s.chats[id]; continue; }
    c.msgs = c.msgs.filter(m => m && typeof m.es === 'string'); c.ideas = Array.isArray(c.ideas) ? c.ideas : [];
    for (const m of c.msgs) if (m.wait) { m.wait = false; m.fail = 'closed'; }
  }
  if (!TEXTERS.some(p => p.id === s.open)) s.open = '';
  return s;
}
const txSave = () => { try { localStorage.setItem(TX_KEY, JSON.stringify(tx.s)); } catch { } };
const txWho = () => TEXTERS.find(p => p.id === tx.s.open);
const txTime = t => new Date(t).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
const txSeen = c => c.msgs.filter(m => m.me || m.at <= Date.now());
function txStart(p) {
  const n = ((tx.s.chats[p.id]?.opener ?? -1) + 1) % p.openers.length, o = p.openers[n];
  return tx.s.chats[p.id] = { opener: n, read: 0, msgs: [{ es: o.es, en: o.en, at: Date.now() }], ideas: o.ideas.map(([es, en]) => ({ es, en })) };
}

function txMarked(said, better) {
  const key = w => w.toLowerCase()
    .replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o').replace(/ú/g, 'u').replace(/ü/g, 'u')
    .replace(/[^\p{L}\p{N}]/gu, '');
  const a = said.split(/\s+/).map(key), words = better.split(/\s+/), b = words.map(key), L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const kept = new Set(); let i = 0, j = 0;
  while (i < a.length && j < b.length) { if (a[i] === b[j]) { kept.add(j); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  return words.map((w, k) => kept.has(k) || !b[k] ? esc(w) : `<mark>${esc(w)}</mark>`).join(' ');
}

const TX_VERDICT = {
  perfect: ['Perfecto', 'Sounds right at home in Latin America.'],
  good: ['Nearly there', 'They understood you. This sounds even more natural:'],
  fix: ['Small fix', 'They got the idea. Here is how it goes:'],
  english: ['In Spanish', 'Here is how to text that:'],
};
const txChip = m => !m.fb ? '' : m.fb.verdict === 'perfect' ? '✓ Perfecto' : m.fb.verdict === 'english' ? 'See it in Spanish' : m.fb.notes.length > 1 ? `${m.fb.notes.length} tips` : '1 tip';
const TX_FAIL = {
  busy: 'Too many texts at once. Wait a minute, then tap to send again.',
  credit: 'Today’s free AI allowance is used up. It refills within a day, then tap to send again.',
  key: 'The AI key (GEMINI_API_KEY) is missing or was not accepted, so nobody can answer.',
  offline: 'You are offline. Tap to send again.',
  closed: 'Not answered. Tap to send again.',
  failed: 'Not delivered. Tap to send again.',
};

function txSpeak(text, p) {
  const { speak, voices, getVoice } = tx.ui;
  speak(text.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, ''), true, null, p && getVoice() ? castVoice(p.sex, voices(), getVoice()) : null);
}

const txIcon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
function txBuild(root) {
  root.innerHTML = `<div class="tx-phone" id="tx-phone"><div class="tx-screen">
    <div class="tx-status" aria-hidden="true"><b id="tx-clock"></b><i class="tx-island"></i><svg viewBox="0 0 44 14" width="44" height="14"><g fill="currentColor"><rect y="9" width="3" height="4" rx="1"/><rect x="4.5" y="6.5" width="3" height="6.5" rx="1"/><rect x="9" y="4" width="3" height="9" rx="1"/><rect x="13.5" y="1.5" width="3" height="11.5" rx="1"/><rect x="24" y="4" width="11" height="7" rx="1.5"/><rect x="41" y="5" width="2" height="5" rx="1"/></g><rect x="22" y="2" width="18" height="11" rx="3.5" fill="none" stroke="currentColor"/></svg></div>
    <div class="tx-list box" id="tx-list"><h2 lang="es">Mensajes</h2><div id="tx-people"></div><div class="tx-level"><span>How they write</span><div id="tx-levels" class="tx-seg"></div></div><p class="tx-note">Replies come from Google’s free Gemini API. Leave out private details.</p></div>
    <div class="tx-chat" id="tx-chat" hidden>
      <div class="tx-top"><button type="button" id="tx-back" class="tx-ico" aria-label="Back to all chats">${txIcon('m15 5-7 7 7 7')}</button><span class="tx-ava" id="tx-ava"></span><div class="tx-name"><b id="tx-name"></b><small id="tx-state"></small></div><button type="button" id="tx-new" class="tx-ico" aria-label="Start this chat over" title="Start over">${txIcon('M19 12a7 7 0 1 1-2.2-5.1M19 4v4h-4')}</button></div>
      <div class="tx-msgs box" id="tx-msgs" role="log" aria-live="polite" tabindex="0" aria-label="Messages"></div>
      <div class="tx-ideas" id="tx-ideas" hidden></div>
      <div class="tx-uml" id="tx-uml">${['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'].map(c => `<button type="button" data-ch="${c}" aria-label="Insert ${c}">${c}</button>`).join('')}</div>
      <form class="tx-form" id="tx-form"><button type="button" id="tx-bulb" class="tx-ico" aria-label="Ideas for what to write" aria-expanded="false" title="Stuck? Get ideas">${txIcon('M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5q-1 .8-1 2h-5q0-1.2-1-2z')}</button><textarea id="tx-in" rows="1" maxlength="400" lang="es" placeholder="Mensaje" aria-label="Your message" autocomplete="off" autocapitalize="sentences" enterkeyhint="send"></textarea><button type="submit" id="tx-send" aria-label="Send">${txIcon('M12 19V6m-6 6 6-6 6 6')}</button></form>
    </div><i class="tx-home" aria-hidden="true"></i></div></div>
  <aside class="tx-side" id="tx-side"><h1>Texting</h1><p class="lead tx-lead">Text friends, a partner, your mom, or your landlord across Latin America.</p><div id="tx-fb" aria-live="polite"></div></aside>`;
  const $ = tx.ui.$, box = $('tx-in');
  $('tx-people').onclick = e => { const b = e.target.closest('[data-p]'); if (b) txOpen(b.dataset.p); };
  $('tx-levels').onclick = e => { const b = e.target.closest('[data-l]'); if (b) { tx.s.level = b.dataset.l; txSave(); txDraw(); $('tx-levels').querySelector('[aria-pressed=true]').focus(); } };
  const leave = () => { tx.s.open = ''; tx.sel = null; txSheet(false); txSave(); txDraw(); };
  $('tx-back').onclick = () => history.state?.chat ? history.back() : leave();
  addEventListener('popstate', () => { if (HOST.view === 'texting' && location.hash === '#texting' && !history.state?.chat && tx.s.open) leave(); });
  $('tx-new').onclick = () => {
    const p = txWho(); if (tx.busy === p.id) return tx.ui.toast(`${p.name} is still typing.`);
    txStart(p); tx.sel = null; tx.ideas = false; txSave(); txDraw(true);
  };
  $('tx-bulb').onclick = () => { tx.ideas = !tx.ideas; txDraw(true); };
  $('tx-ideas').onclick = e => {
    const b = e.target.closest('[data-i]'); if (!b) return;
    box.value = tx.s.chats[tx.s.open].ideas[b.dataset.i].es; tx.ideas = false; txGrow(); txDraw(true); box.focus();
  };
  $('tx-uml').onmousedown = e => e.preventDefault();
  $('tx-uml').onclick = e => { const b = e.target.closest('[data-ch]'); if (b) { box.focus(); box.setRangeText(b.dataset.ch, box.selectionStart, box.selectionEnd, 'end'); txGrow(); } };
  box.oninput = txGrow;
  box.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('tx-form').requestSubmit(); } };
  $('tx-form').onsubmit = e => { e.preventDefault(); const t = box.value.replace(/\s+/g, ' ').trim(); if (!t) return; box.value = ''; txGrow(); txSend(t); box.focus(); };
  $('tx-msgs').onclick = e => {
    const b = e.target.closest('[data-m]'); if (!b || !e.target.closest('button')) return;
    const c = tx.s.chats[tx.s.open], m = c.msgs[b.dataset.m]; if (!m) return;
    if (e.target.closest('.tx-say')) return txSpeak(m.es, txWho());
    if (!m.me) { m.show = !m.show; txSave(); return txDraw(); }
    if (m.fail) { c.msgs.splice(b.dataset.m, 1); return txSend(m.es); }
    if (m.fb) { tx.sel = m; txDraw(); txSheet(true); }
  };
  $('tx-fb').onclick = e => { if (e.target.closest('#tx-close')) txSheet(false); else if (e.target.closest('#tx-hear')) txSpeak(tx.sel.fb.better || tx.sel.es); };
  new ResizeObserver(() => { const l = $('tx-msgs'); if (l.clientHeight) l.scrollTop = l.scrollHeight; }).observe($('tx-msgs'));
}
function txGrow() { const b = tx.ui.$('tx-in'); b.style.height = 'auto'; b.style.height = Math.min(b.scrollHeight, 112) + 'px'; }
function txSheet(on) { tx.ui.$('tx-side').classList.toggle('open', on); }
function txOpen(id) {
  tx.s.open = id; tx.sel = null; tx.ideas = false;
  if (HOST.view === 'texting' && !history.state?.chat) history.pushState({ chat: 1 }, '', '#texting');
  if (!tx.s.chats[id]) txStart(txWho());
  txSave(); txDraw(true); if (matchMedia('(hover:hover)').matches) tx.ui.$('tx-in').focus();
}
function txSend(text) {
  const c = tx.s.chats[tx.s.open];
  c.msgs.push({ me: true, es: text, at: Date.now(), wait: true }); c.msgs = c.msgs.slice(-TX_KEEP); tx.ideas = false;
  txSave(); txDraw(true); txPump();
}
async function txPump() {
  if (tx.busy) return;
  const id = Object.keys(tx.s.chats).find(k => tx.s.chats[k].msgs.some(m => m.wait)); if (!id) return;
  const c = tx.s.chats[id], m = c.msgs.find(x => x.wait); tx.busy = id; txShow();
  let out = null, fail = '';
  try {
    const history = [...c.msgs.filter(x => x !== m && !x.wait && !x.fail), m].slice(-24).map(x => ({ me: !!x.me, text: x.es }));
    const res = await fetch('/api/texting', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ person: id, level: tx.s.level, history }), signal: AbortSignal.timeout(45000) });
    const d = await res.json().catch(() => null);
    if (res.ok && Array.isArray(d?.texts) && d.texts.length && d.feedback) out = d; else fail = TX_FAIL[d?.error] ? d.error : 'failed';
  } catch { fail = navigator.onLine === false ? 'offline' : 'failed'; }
  tx.busy = ''; m.wait = false;
  if (tx.s.chats[id] === c) {
    if (out) {
      m.fb = out.feedback; if (out.reaction && Math.random() < .35) m.react = out.reaction;
      let at = Date.now(); out.texts.forEach((t, i) => { if (i) at += Math.min(2600, 700 + t.es.length * 28); c.msgs.push({ es: t.es, en: t.en, at }); });
      c.ideas = out.ideas || []; if (tx.s.open === id) tx.sel = m;
    } else m.fail = fail;
    txSave();
  }
  txShow(); txPump();
}
const txShow = () => txDraw(true), txOpenNow = () => !document.getElementById('v-texting').hidden;

function txPanel() {
  const $ = tx.ui.$, m = tx.sel, p = txWho(), mine = p ? tx.s.chats[p.id].msgs.filter(x => x.me && x.fb) : [], good = mine.filter(x => x.fb.verdict === 'perfect').length;
  let html;
  if (!m?.fb) {
    html = `<div class="tx-card"><h2>Your Spanish</h2><p>${p ? 'After each text you send, you’ll see what worked, what to fix, and why.' : 'Your feedback appears here while you chat.'}</p><ul><li>Type however you text — regional slang and shortcuts (pq, ntp, tqm) are fine.</li><li>Practice tú, Rioplatense <b>vos</b> (Mateo), or formal <b>usted</b> (Don Carlos).</li><li>Not sure how to say it? Write in English and see it in Spanish.</li><li>Tap any message from them to reveal the English.</li></ul></div>`;
  } else {
    const f = m.fb, [title, line] = TX_VERDICT[f.verdict] || TX_VERDICT.good;
    html = `<div class="tx-card ${esc(f.verdict)}"><button type="button" id="tx-close" class="tx-ico" aria-label="Close feedback">${txIcon('m6 6 12 12M18 6 6 18')}</button>
    <h2>${title}</h2><p>${line}</p>
    ${f.better ? `<p class="tx-better" lang="es">${f.verdict === 'english' ? esc(f.better) : txMarked(m.es, f.better)}</p>` : ''}
    <p class="tx-said">${f.better ? 'You wrote: ' : ''}<span lang="es">${esc(m.es)}</span></p>
    <button type="button" class="plain" id="tx-hear">Hear it</button>
    ${f.notes.length ? `<dl>${f.notes.map(n => `<div><dt lang="es">${n.said ? `<s>${esc(n.said)}</s> ` : ''}<b>${esc(n.better)}</b></dt><dd>${esc(n.why)}</dd></div>`).join('')}</dl>` : ''}</div>
    ${mine.length > 1 ? `<p class="tx-tally">${good} of ${mine.length} with ${esc(p.name)} marked perfecto.</p>` : ''}`;
  }
  $('tx-fb').innerHTML = html;
}
function txDraw(scroll = false) {
  const $ = tx.ui.$, p = txWho(), root = $('tx');
  $('tx-clock').textContent = txTime(Date.now());
  root.classList.toggle('in-chat', !!p);
  $('tx-phone').style.setProperty('--hue', p?.hue ?? 350);
  $('tx-list').hidden = !!p; $('tx-chat').hidden = !p;
  if (!p) {
    $('tx-people').innerHTML = TEXTERS.map(x => {
      const c = tx.s.chats[x.id], seen = c ? txSeen(c) : [], last = seen.at(-1), unread = c ? seen.filter(m => !m.me && m.at > (c.read || 0)).length : 0;
      return `<button type="button" class="tx-row" data-p="${x.id}" style="--hue:${x.hue}"><span class="tx-ava">${txFace(x.face)}</span><span class="tx-row-in"><b>${esc(x.name)} <small>${esc(x.who)}</small></b><span>${tx.busy === x.id ? '<em>typing…</em>' : last ? esc((last.me ? 'You: ' : '') + last.es) : esc(x.openers[0].es)}</span></span><span class="tx-meta">${last ? `<time>${txTime(last.at)}</time>` : ''}${unread ? `<i>${unread}</i>` : ''}</span></button>`;
    }).join('');
    $('tx-levels').innerHTML = TX_LEVELS.map(([k, l]) => `<button type="button" data-l="${k}" aria-pressed="${tx.s.level === k}">${l}</button>`).join('');
    txPanel(); return;
  }
  const c = tx.s.chats[p.id], seen = txSeen(c), wait = c.msgs.filter(m => !m.me && m.at > Date.now());
  if (txOpenNow() && seen.length) { const latest = Math.max(...seen.map(m => m.at)); if (latest > (c.read || 0)) { c.read = latest; txSave(); } }
  const typing = tx.busy === p.id || wait.length > 0;
  $('tx-ava').innerHTML = txFace(p.face); $('tx-name').textContent = p.name; $('tx-state').textContent = typing ? 'typing…' : p.who;
  const shownKey = p.id + ':' + seen.length + ':' + typing;
  const fresh = scroll || shownKey !== tx.shownFor;
  tx.shownFor = shownKey;
  $('tx-msgs').innerHTML = `<div class="tx-day">Today</div>` + seen.map((m, i) => {
    const idx = c.msgs.indexOf(m), last = seen[i + 1]?.me !== m.me;
    const chip = m.me && m.fb ? `<button type="button" class="tx-chip ${esc(m.fb.verdict)}" data-m="${idx}">${txChip(m)}</button>` : '';
    const bad = m.me && m.fail ? `<button type="button" class="bad" data-m="${idx}">${esc(TX_FAIL[m.fail] || TX_FAIL.failed)}</button>` : '';
    const say = !m.me ? `<button type="button" class="tx-say" data-m="${idx}" aria-label="Hear message">${txIcon('M11 5 6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7')}</button>` : '';
    const body = `<div class="tx-line">${m.me ? '' : ''}<button type="button" class="tx-bub" data-m="${idx}"${m.wait ? ' disabled' : ''}>${m.react ? `<em class="tx-react">${esc(m.react)}</em>` : ''}<span lang="es">${esc(m.es)}</span><time>${txTime(m.at)}${m.me ? `<span${m.wait ? '' : ' class="read"'}>${m.wait ? '✓' : '✓✓'}</span>` : ''}</time>${!m.me && m.show && m.en ? `<small>${esc(m.en)}</small>` : ''}</button>${say}</div>`;
    return `<div class="tx-m${m.me ? ' me' : ''}${last ? ' last' : ''}${m === tx.sel ? ' sel' : ''}">${body}${chip}${bad}</div>`;
  }).join('') + (typing ? `<div class="tx-m last"><div class="tx-bub tx-dots" aria-label="Typing"><i></i><i></i><i></i></div></div>` : '');
  const ib = $('tx-ideas');
  ib.hidden = !tx.ideas || !c.ideas.length;
  $('tx-bulb').setAttribute('aria-expanded', String(!ib.hidden));
  if (!ib.hidden) ib.innerHTML = c.ideas.map((x, i) => `<button type="button" data-i="${i}"><b lang="es">${esc(x.es)}</b><small>${esc(x.en)}</small></button>`).join('');
  if (fresh) { const l = $('tx-msgs'); l.scrollTop = l.scrollHeight; }
  clearTimeout(tx.timer);
  if (wait.length) tx.timer = setTimeout(() => txDraw(true), Math.max(80, Math.min(...wait.map(m => m.at)) - Date.now() + 40));
  txPanel();
}
function drawTexting(ui) {
  if (!tx.ui) { tx.ui = ui; tx.s = txLoad(); txBuild(ui.$('tx')); }
  txDraw(true);
}
