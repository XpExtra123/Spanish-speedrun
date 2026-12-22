// The texting simulator: a phone with people who answer whatever you type (api/texting.mjs), and feedback on your German beside it.
// Chats are kept in this browser only. Everything the model returns is escaped before it reaches the page.
const TEXTERS = [
  { id: 'lena', name: 'Lena', who: 'your girlfriend', sex: 'f', hue: 350, face: { skin: '#f6cfb5', hair: '#8a4a2b', style: 'long', top: '#e86a8a' }, openers: [
    { de: 'Naaa Schatz, was machst du gerade? 😘', en: 'Heyyy darling, what are you doing right now?', ideas: [['lieg noch im Bett, und du?', 'still lying in bed, and you?'], ['ich denk an dich', "I'm thinking of you"], ['bin gerade auf Arbeit', "I'm at work right now"]] },
    { de: 'Ich hab endlich Feierabend! Wie war dein Tag?', en: "I'm finally off work! How was your day?", ideas: [['war ganz okay, und deiner?', 'it was all right, and yours?'], ['stressig, ich bin müde', "stressful, I'm tired"], ['jetzt besser, weil du schreibst', "better now that you're texting"]] }] },
  { id: 'jonas', name: 'Jonas', who: 'your boyfriend', sex: 'm', hue: 205, face: { skin: '#f3c9a5', hair: '#d9a441', style: 'beard', top: '#3f7fb5' }, openers: [
    { de: 'Moin. Schon wach?', en: 'Morning. Awake yet?', ideas: [['ja, gerade aufgestanden', 'yes, just got up'], ['nee, noch fünf Minuten', 'nah, five more minutes'], ['Moin! Hast du gut geschlafen?', 'Morning! Did you sleep well?']] },
    { de: 'Ich koch heute Abend. Worauf hast du Hunger?', en: "I'm cooking tonight. What are you hungry for?", ideas: [['auf Pasta!', 'pasta!'], ['überrasch mich', 'surprise me'], ['soll ich was mitbringen?', 'should I bring anything?']] }] },
  { id: 'mia', name: 'Mia', who: 'your new match', sex: 'f', hue: 290, face: { skin: '#e2a982', hair: '#2b2233', style: 'bun', top: '#9a6bd1' }, openers: [
    { de: 'Hey! Okay, wichtige Frage zuerst: Hund oder Katze? 😏', en: 'Hey! OK, important question first: dog or cat?', ideas: [['Katze, ganz klar', 'cat, obviously'], ['Hund! Ist das ein Problem?', 'dog! Is that a problem?'], ['beides. und du?', 'both. and you?']] },
    { de: 'Na du, dein Profil hat mich neugierig gemacht. Was machst du so am Wochenende?', en: 'Hey you, your profile made me curious. What do you get up to at the weekend?', ideas: [['nicht viel, und du?', 'not much, and you?'], ['ich geh gern wandern', 'I like going hiking'], ['vllt einen Kaffee mit dir trinken?', 'maybe have a coffee with you?']] }] },
  { id: 'ben', name: 'Ben', who: 'your best friend', sex: 'm', hue: 155, face: { skin: '#b97850', hair: '#241a17', style: 'curly', top: '#3a9b6c' }, openers: [
    { de: 'Digga wmds heute Abend?', en: 'Dude, what are you doing tonight?', ideas: [['nix, hast du Bock auf Kneipe?', 'nothing, up for the pub?'], ['kp, was geht bei dir?', "no idea, what's up with you?"], ['muss leider arbeiten', 'have to work, sadly']] },
    { de: 'Alter, du glaubst nicht, was mir gerade passiert ist', en: "Dude, you won't believe what just happened to me", ideas: [['was denn? erzähl!', 'what? tell me!'], ['oh nein, was hast du gemacht?', 'oh no, what did you do?'], ['schick eine Sprachi', 'send a voice note']] }] },
  { id: 'mama', name: 'Mama', who: 'your German mum', sex: 'f', hue: 45, face: { skin: '#f4cdb2', hair: '#b5533c', style: 'bob', top: '#e0913a' }, openers: [
    { de: 'Hallo mein Liebling 🥰 Hast du heute schon etwas Richtiges gegessen?', en: 'Hello my darling. Have you eaten anything proper today?', ideas: [['ja Mama, Nudeln', 'yes Mum, pasta'], ['noch nicht, aber gleich', 'not yet, but soon'], ['zählt Schokolade?', 'does chocolate count?']] },
    { de: 'Kommst du am Sonntag zum Essen? Es gibt Kuchen 🍰 Mama', en: 'Are you coming for lunch on Sunday? There will be cake. Mum', ideas: [['ja gern! um wie viel Uhr?', 'yes, gladly! at what time?'], ['was für ein Kuchen?', 'what kind of cake?'], ['ich kann leider nicht', "I can't, sadly"]] }] },
  { id: 'krueger', name: 'Frau Krüger', who: 'your landlady', sex: 'f', hue: 250, face: { skin: '#f2d3c0', hair: '#c9c7cf', style: 'bob', glasses: true, top: '#5b6b8c' }, openers: [
    { de: 'Guten Tag. Ihr Fahrrad steht leider schon wieder im Flur.', en: 'Good afternoon. Unfortunately your bicycle is in the hallway again.', ideas: [['Entschuldigung, ich hole es gleich.', "Sorry, I'll fetch it in a minute."], ['Das ist nicht mein Fahrrad.', "That isn't my bicycle."], ['Wo darf ich es hinstellen?', 'Where may I put it?']] },
    { de: 'Guten Morgen. Am Dienstag kommt der Handwerker wegen der Heizung. Sind Sie zu Hause?', en: 'Good morning. The repairman is coming about the heating on Tuesday. Will you be at home?', ideas: [['Ja, ich bin zu Hause.', "Yes, I'll be at home."], ['Um wie viel Uhr kommt er?', 'What time is he coming?'], ['Leider muss ich arbeiten.', 'Unfortunately I have to work.']] }] },
];
const TX_LEVELS = [['easy', 'Easy'], ['normal', 'Normal'], ['native', 'Like a German']];
const TX_KEY = 'gsr-texting', TX_KEEP = 80;

/* A small drawn face, so nobody here looks like a real person */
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
    c.msgs = c.msgs.filter(m => m && typeof m.de === 'string'); c.ideas = Array.isArray(c.ideas) ? c.ideas : [];
    for (const m of c.msgs) if (m.wait) { m.wait = false; m.fail = 'closed'; } // the page was closed before an answer came
  }
  if (!TEXTERS.some(p => p.id === s.open)) s.open = '';
  return s;
}
const txSave = () => { try { localStorage.setItem(TX_KEY, JSON.stringify(tx.s)); } catch { } };
const txWho = () => TEXTERS.find(p => p.id === tx.s.open);
const txTime = t => new Date(t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
const txSeen = c => c.msgs.filter(m => m.me || m.at <= Date.now());
function txStart(p) {
  const n = ((tx.s.chats[p.id]?.opener ?? -1) + 1) % p.openers.length, o = p.openers[n];
  return tx.s.chats[p.id] = { opener: n, read: 0, msgs: [{ de: o.de, en: o.en, at: Date.now() }], ideas: o.ideas.map(([de, en]) => ({ de, en })) };
}

/* Mark the words in the better version that the user did not write that way */
function txMarked(said, better) {
  const key = w => w.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^\p{L}\p{N}]/gu, '');
  const a = said.split(/\s+/).map(key), words = better.split(/\s+/), b = words.map(key), L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const kept = new Set(); let i = 0, j = 0;
  while (i < a.length && j < b.length) { if (a[i] === b[j]) { kept.add(j); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  return words.map((w, k) => kept.has(k) || !b[k] ? esc(w) : `<mark>${esc(w)}</mark>`).join(' ');
}
const TX_VERDICT = {
  perfect: ['Perfect', 'A German could text exactly that.'],
  good: ['Nearly there', 'They understood you. This sounds more natural:'],
  fix: ['Small fix', 'They got the idea. This is how it goes:'],
  english: ['In German', 'Here is how to text that:'],
};
const txChip = m => !m.fb ? '' : m.fb.verdict === 'perfect' ? '✓ Perfect' : m.fb.verdict === 'english' ? 'See it in German' : m.fb.notes.length > 1 ? `${m.fb.notes.length} tips` : '1 tip';
const TX_FAIL = {
  busy: 'Too many texts at once. Wait a minute, then tap to send again.',
  credit: 'Today’s free AI allowance is used up. It fills up again within a day, then tap to send again.',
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
    <div class="tx-list box" id="tx-list"><h2 lang="de">Nachrichten</h2><div id="tx-people"></div><div class="tx-level"><span>How they write</span><div id="tx-levels" class="tx-seg"></div></div><p class="tx-note">The answers come from Google’s free Gemini. Google may read what you write, so leave out private details.</p></div>
    <div class="tx-chat" id="tx-chat" hidden>
      <div class="tx-top"><button type="button" id="tx-back" class="tx-ico" aria-label="Back to all chats">${txIcon('m15 5-7 7 7 7')}</button><span class="tx-ava" id="tx-ava"></span><div class="tx-name"><b id="tx-name"></b><small id="tx-state"></small></div><button type="button" id="tx-new" class="tx-ico" aria-label="Start this chat over" title="Start over">${txIcon('M19 12a7 7 0 1 1-2.2-5.1M19 4v4h-4')}</button></div>
      <div class="tx-msgs box" id="tx-msgs" role="log" aria-live="polite" tabindex="0" aria-label="Messages"></div>
      <div class="tx-ideas" id="tx-ideas" hidden></div>
      <div class="tx-uml" id="tx-uml">${['ä', 'ö', 'ü', 'ß'].map(c => `<button type="button" data-ch="${c}" aria-label="Insert ${c}">${c}</button>`).join('')}</div>
      <form class="tx-form" id="tx-form"><button type="button" id="tx-bulb" class="tx-ico" aria-label="Ideas for what to write" aria-expanded="false" title="Stuck? Get ideas">${txIcon('M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5q-1 .8-1 2h-5q0-1.2-1-2z')}</button><textarea id="tx-in" rows="1" maxlength="400" lang="de" placeholder="Nachricht" aria-label="Your message" autocomplete="off" autocapitalize="sentences" enterkeyhint="send"></textarea><button type="submit" id="tx-send" aria-label="Send">${txIcon('M12 19V6m-6 6 6-6 6 6')}</button></form>
    </div><i class="tx-home" aria-hidden="true"></i></div></div>
  <aside class="tx-side" id="tx-side"><h1>Texting</h1><p class="lead tx-lead">Pick someone and text them. They answer whatever you write.</p><div id="tx-fb" aria-live="polite"></div></aside>`;
  const $ = tx.ui.$, box = $('tx-in');
  $('tx-people').onclick = e => { const b = e.target.closest('[data-p]'); if (b) txOpen(b.dataset.p); };
  $('tx-levels').onclick = e => { const b = e.target.closest('[data-l]'); if (b) { tx.s.level = b.dataset.l; txSave(); txDraw(); $('tx-levels').querySelector('[aria-pressed=true]').focus(); } };
  const leave = () => { tx.s.open = ''; tx.sel = null; txSheet(false); txSave(); txDraw(); };
  $('tx-back').onclick = () => history.state?.chat ? history.back() : leave();
  // Back closes the chat before it leaves the page
  addEventListener('popstate', () => { if (HOST.view === 'texting' && location.hash === '#texting' && !history.state?.chat && tx.s.open) leave(); });
  $('tx-new').onclick = () => {
    const p = txWho(); if (tx.busy === p.id) return tx.ui.toast(`${p.name} is still typing.`);
    txStart(p); tx.sel = null; tx.ideas = false; txSave(); txDraw(true);
  };
  $('tx-bulb').onclick = () => { tx.ideas = !tx.ideas; txDraw(true); };
  $('tx-ideas').onclick = e => {
    const b = e.target.closest('[data-i]'); if (!b) return;
    box.value = tx.s.chats[tx.s.open].ideas[b.dataset.i].de; tx.ideas = false; txGrow(); txDraw(true); box.focus();
  };
  $('tx-uml').onmousedown = e => e.preventDefault();
  $('tx-uml').onclick = e => { const b = e.target.closest('[data-ch]'); if (b) { box.focus(); box.setRangeText(b.dataset.ch, box.selectionStart, box.selectionEnd, 'end'); txGrow(); } };
  box.oninput = txGrow;
  box.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('tx-form').requestSubmit(); } };
  $('tx-form').onsubmit = e => { e.preventDefault(); const t = box.value.replace(/\s+/g, ' ').trim(); if (!t) return; box.value = ''; txGrow(); txSend(t); box.focus(); };
  $('tx-msgs').onclick = e => {
    const b = e.target.closest('[data-m]'); if (!b || !e.target.closest('button')) return;
    const c = tx.s.chats[tx.s.open], m = c.msgs[b.dataset.m]; if (!m) return;
    if (e.target.closest('.tx-say')) return txSpeak(m.de, txWho());
    if (!m.me) { m.show = !m.show; txSave(); return txDraw(); }
    if (m.fail) { c.msgs.splice(b.dataset.m, 1); return txSend(m.de); }
    if (m.fb) { tx.sel = m; txDraw(); txSheet(true); }
  };
  $('tx-fb').onclick = e => { if (e.target.closest('#tx-close')) txSheet(false); else if (e.target.closest('#tx-hear')) txSpeak(tx.sel.fb.better || tx.sel.de); };
  // Coming back to this pane, or opening the keyboard, keeps the newest message in view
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
  c.msgs.push({ me: true, de: text, at: Date.now(), wait: true }); c.msgs = c.msgs.slice(-TX_KEEP); tx.ideas = false;
  txSave(); txDraw(true); txPump();
}
/* Answer one text at a time, so quick texts in a row each get their own feedback */
async function txPump() {
  if (tx.busy) return;
  const id = Object.keys(tx.s.chats).find(k => tx.s.chats[k].msgs.some(m => m.wait)); if (!id) return;
  const c = tx.s.chats[id], m = c.msgs.find(x => x.wait); tx.busy = id; txShow();
  let out = null, fail = '';
  try {
    const history = [...c.msgs.filter(x => x !== m && !x.wait && !x.fail), m].slice(-24).map(x => ({ me: !!x.me, text: x.de }));
    const res = await fetch('/api/texting', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ person: id, level: tx.s.level, history }), signal: AbortSignal.timeout(45000) });
    const d = await res.json().catch(() => null);
    if (res.ok && Array.isArray(d?.texts) && d.texts.length && d.feedback) out = d; else fail = TX_FAIL[d?.error] ? d.error : 'failed';
  } catch { fail = navigator.onLine === false ? 'offline' : 'failed'; }
  tx.busy = ''; m.wait = false;
  if (tx.s.chats[id] === c) {
    if (out) {
      m.fb = out.feedback; if (out.reaction && Math.random() < .35) m.react = out.reaction;
      let at = Date.now(); out.texts.forEach((t, i) => { if (i) at += Math.min(2600, 700 + t.de.length * 28); c.msgs.push({ de: t.de, en: t.en, at }); });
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
    html = `<div class="tx-card"><h2>Your German</h2><p>${p ? 'After each text you send, you’ll see here what was right, what to fix and why.' : 'Your feedback will appear here while you chat.'}</p><ul><li>Type however you text. Lowercase and abbreviations are fine.</li><li>Don’t know how to say it? Write it in English and you’ll get the German.</li><li>Tap one of their messages to see what it means.</li></ul></div>`;
  } else {
    const f = m.fb, [title, line] = TX_VERDICT[f.verdict] || TX_VERDICT.good;
    html = `<div class="tx-card ${esc(f.verdict)}"><button type="button" id="tx-close" class="tx-ico" aria-label="Close feedback">${txIcon('m6 6 12 12M18 6 6 18')}</button>
    <h2>${title}</h2><p>${line}</p>
    ${f.better ? `<p class="tx-better" lang="de">${f.verdict === 'english' ? esc(f.better) : txMarked(m.de, f.better)}</p>` : ''}
    <p class="tx-said">${f.better ? 'You wrote: ' : ''}<span lang="de">${esc(m.de)}</span></p>
    <button type="button" class="plain" id="tx-hear">Hear it</button>
    ${f.notes.length ? `<dl>${f.notes.map(n => `<div><dt lang="de">${n.said ? `<s>${esc(n.said)}</s> ` : ''}<b>${esc(n.better)}</b></dt><dd>${esc(n.why)}</dd></div>`).join('')}</dl>` : ''}</div>
    ${mine.length > 1 ? `<p class="tx-tally">${good} of your ${mine.length} texts to ${esc(p.name)} were perfect.</p>` : ''}`;
  }
  if (tx.panel !== html) { tx.panel = html; $('tx-fb').innerHTML = html; }
}

function txDraw(toEnd = false) {
  const $ = tx.ui.$, p = txWho(), now = Date.now(); clearTimeout(tx.timer);
  $('tx-clock').textContent = txTime(now);
  $('tx-list').hidden = !!p; $('tx-chat').hidden = !p; $('tx').classList.toggle('in-chat', !!p);
  if (!p) {
    $('tx-people').innerHTML = TEXTERS.map(t => {
      const c = tx.s.chats[t.id], l = c && txSeen(c).at(-1), unread = c ? txSeen(c).filter(m => !m.me && m.at > (c.read || 0)).length : 1;
      return `<button type="button" class="tx-row" data-p="${t.id}" style="--hue:${t.hue}"><span class="tx-ava">${txFace(t.face)}</span><span class="tx-row-in"><b>${esc(t.name)} <small>${esc(t.who)}</small></b><span lang="de">${tx.busy === t.id ? '<em>schreibt …</em>' : esc(l ? (l.me ? 'Du: ' : '') + l.de : t.openers[0].de)}</span></span><span class="tx-meta"><time>${l ? txTime(l.at) : ''}</time>${unread ? `<i aria-label="${unread} new">${unread}</i>` : ''}</span></button>`;
    }).join('');
    $('tx-levels').innerHTML = TX_LEVELS.map(([id, n]) => `<button type="button" data-l="${id}" aria-pressed="${id === tx.s.level}">${n}</button>`).join('');
    const next = Math.min(...Object.values(tx.s.chats).flatMap(c => c.msgs.filter(m => m.at > now).map(m => m.at)));
    if (next < Infinity) tx.timer = setTimeout(txDraw, next - now + 20);
    return txPanel();
  }
  const c = tx.s.chats[p.id] || txStart(p), list = $('tx-msgs'), seen = txSeen(c), later = c.msgs.filter(m => !m.me && m.at > now), typing = tx.busy === p.id || later.length > 0;
  const stick = toEnd || list.scrollHeight - list.scrollTop - list.clientHeight < 90;
  $('tx-phone').style.setProperty('--hue', p.hue); $('tx-ava').innerHTML = txFace(p.face); $('tx-name').textContent = p.name;
  $('tx-state').textContent = typing ? 'schreibt …' : 'online';
  list.innerHTML = '<p class="tx-day" lang="de">Heute</p>' + seen.map((m, n) => {
    const i = c.msgs.indexOf(m), last = !seen[n + 1] || !!seen[n + 1].me !== !!m.me;
    if (m.me) return `<div class="tx-m me ${last ? 'last' : ''} ${m === tx.sel ? 'sel' : ''}" data-m="${i}"><button type="button" class="tx-bub" ${m.fb || m.fail ? '' : 'disabled'}><span lang="de">${esc(m.de)}</span><time>${txTime(m.at)}<span class="${m.fb ? 'read' : ''}">${m.fail ? '!' : m.wait ? '✓' : '✓✓'}</span></time>${m.react ? `<i class="tx-react">${esc(m.react)}</i>` : ''}</button>${m.fail ? `<small class="bad">${TX_FAIL[m.fail] || TX_FAIL.failed}</small>` : m.fb ? `<button type="button" class="tx-chip ${esc(m.fb.verdict)}">${txChip(m)}</button>` : ''}</div>`;
    return `<div class="tx-m ${last && !typing ? 'last' : ''}" data-m="${i}"><div class="tx-line"><button type="button" class="tx-bub" aria-expanded="${!!m.show}" title="Show the English"><span lang="de">${esc(m.de)}</span>${m.show ? `<small>${esc(m.en)}</small>` : ''}<time>${txTime(m.at)}</time></button><button type="button" class="tx-say" aria-label="Hear this message">${txIcon('M5 9.5v5h3l4 3.5v-12L8 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11')}</button></div></div>`;
  }).join('') + (typing ? '<div class="tx-m last"><div class="tx-bub tx-dots" role="status" aria-label="Typing"><i></i><i></i><i></i></div></div>' : '');
  const got = seen.filter(m => !m.me).length; if (tx.shownFor === p.id && got > tx.shown && txOpenNow()) tx.ui.ping();
  tx.shown = got; tx.shownFor = p.id; c.read = now;
  $('tx-ideas').hidden = !tx.ideas; $('tx-bulb').setAttribute('aria-expanded', String(tx.ideas));
  $('tx-ideas').innerHTML = c.ideas.length ? c.ideas.map((x, i) => `<button type="button" data-i="${i}"><b lang="de">${esc(x.de)}</b><small>${esc(x.en)}</small></button>`).join('') : '<p>No ideas for this one. Just write something.</p>';
  if (stick) list.scrollTop = list.scrollHeight;
  if (later.length) tx.timer = setTimeout(() => { txDraw(); txSave(); }, later[0].at - now + 20);
  txPanel();
}

/* ui: the handful of app.js helpers this page needs */
function drawTexting(ui) {
  tx.ui = ui; tx.s ??= txLoad();
  const root = ui.$('tx'); if (!root.children.length) txBuild(root);
  txDraw(true);
}
