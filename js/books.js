/* Latin American literature & classic folktales in Spanish.
   Each book lives in books/<id>.json:
     es  one line per sentence (or verse stanza line)
     en  matching English translation
     p   paragraph start indices
     ch  chapter/section start indices
   books/words.json supplies glosses for literary/inflected forms outside the main dictionary. */
const BOOKS = [
  { id: 'rosa-blanca', who: 'Martí', by: 'José Martí', year: 1891, lv: 'A2', lines: 8, words: 38, print: 'habana', title: 'Cultivo una rosa blanca', en: 'I Cultivate a White Rose', blurb: 'Cuba’s most famous eight lines on friendship, kindness, and grace.' },
  { id: 'hombre-sincero', who: 'Martí', by: 'José Martí', year: 1891, lv: 'B1', lines: 16, words: 79, print: 'habana', title: 'Yo soy un hombre sincero', en: 'I Am a Sincere Man', blurb: 'The opening verses of Versos sencillos — the poem that inspired Guantanamera.' },
  { id: 'en-paz', who: 'Nervo', by: 'Amado Nervo', year: 1915, lv: 'B2', lines: 16, words: 123, print: 'oaxaca', title: 'En paz', en: 'At Peace', blurb: 'Mexico’s luminous sonnet of gratitude: “Vida, nada me debes; vida, estamos en paz.”' },
  { id: 'lo-fatal', who: 'Darío', by: 'Rubén Darío', year: 1905, lv: 'C1', lines: 13, words: 109, print: 'andes', title: 'Lo fatal', en: 'The Inevitable', blurb: 'Nicaragua’s haunting modernista poem on consciousness, stone, and wonder.' },
  { id: 'conejo-coyote', who: 'Folclore', by: 'Cuento tradicional (Mesoamérica)', year: 0, lv: 'A2', lines: 14, words: 198, print: 'oaxaca', title: 'El conejo en la luna', en: 'The Rabbit on the Moon', blurb: 'Traditional Mesoamerican legend explaining why the shadow of a rabbit glows on the full moon.' },
  { id: 'llorona-leyenda', who: 'Folclore', by: 'Leyenda latinoamericana', year: 0, lv: 'B1', lines: 16, words: 242, print: 'cdmx', title: 'La leyenda del colibrí', en: 'The Legend of the Hummingbird', blurb: 'A Maya-inspired tale of how a tiny emerald bird was born to carry unspoken love.' },
  { id: 'dorado-leyenda', who: 'Folclore', by: 'Leyenda andina', year: 0, lv: 'B1', lines: 18, words: 272, print: 'andes', title: 'El cóndor y el zorro', en: 'The Condor and the Fox', blurb: 'An Andean fable from the highlands about patience, pride, and a race to the mountain peak.' },
  { id: 'cartagena-cuento', who: 'Original', by: 'Camino Español', year: 2026, lv: 'B2', lines: 24, words: 437, print: 'cartagena', title: 'La carta en el balcón', en: 'The Letter on the Balcony', blurb: 'An original short story set behind Cartagena’s colonial walls during a Caribbean rainstorm.' },
  { id: 'patagonia-cuento', who: 'Original', by: 'Camino Español', year: 2026, lv: 'C1', lines: 28, words: 529, print: 'patagonia', title: 'El cuaderno del sur', en: 'The Notebook from the South', blurb: 'A traveler crosses the Patagonian steppe following notes left by a grandmother fifty years earlier.' },
  { id: 'uyuni-ensayo', who: 'Original', by: 'Camino Español', year: 2026, lv: 'C2', lines: 20, words: 424, print: 'uyuni', title: 'Donde el cielo toca la sal', en: 'Where Sky Touches Salt', blurb: 'A lyrical literary essay on silence, horizon, and memory across Bolivia’s Salar de Uyuni.' },
];
const BOOK = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const PAGE_WORDS = 120;

function bookPages(text) {
  const size = i => text.es[i].split(/\s+/).length, para = new Set(text.p), chapter = new Set(text.ch || []), pages = [];
  let from = 0, n = 0;
  for (let i = 0; i < text.es.length; i++) {
    const w = size(i), full = n >= PAGE_WORDS || n + w > PAGE_WORDS * 1.35 || (n >= PAGE_WORDS * .7 && para.has(i));
    if (i > from && (full || chapter.has(i))) { pages.push([from, i]); from = i; n = 0; }
    n += w;
  }
  const last = pages.at(-1);
  if (last && n < PAGE_WORDS / 4 && !chapter.has(from)) last[1] = text.es.length; else pages.push([from, text.es.length]);
  return pages;
}
const pageAt = (pages, line) => Math.max(0, pages.findIndex(([a, b]) => line >= a && line < b));

function bookWord(raw, gloss, line = raw, n = 0) {
  const plain = lookupIn(raw, line, n, null);
  if (!gloss || !Object.hasOwn(gloss, raw)) return plain;
  const [base, g, en] = gloss[raw], known = lookupWord(base, null)?.word;
  return { base, g, en, word: known && known.es === base ? known : null };
}
function pageWords(text, [a, b], gloss) {
  const seen = new Map();
  for (let i = a; i < b; i++) for (const [n, raw] of lineWords(text.es[i]).entries()) {
    const w = FUNC_WORDS[raw.toLowerCase()] ? null : bookWord(raw, gloss, text.es[i], n)?.word;
    if (w && w.pos !== 'p') seen.set(w, (seen.get(w) || 0) + 1);
  }
  return [...seen].sort((x, y) => LEVEL_IDX[x[0].level] - LEVEL_IDX[y[0].level] || y[1] - x[1]).map(x => x[0]);
}
function bookCheck(text, [a, b]) {
  const len = i => text.es[i].split(/\s+/).length, all = [...text.es.keys()], fits = i => len(i) >= 4 && len(i) <= 24;
  const here = all.slice(a, b), good = here.filter(fits), i = (good.length ? good : here)[Math.floor(Math.random() * (good.length || here.length))];
  const near = all.filter(k => k !== i && Math.abs(k - i) <= 40 && text.en[k] !== text.en[i]).sort((x, y) => Math.abs(len(x) - len(i)) - Math.abs(len(y) - len(i))).slice(0, 6);
  return { i, opts: shuffle([i, ...shuffle(near).slice(0, 2)]) };
}
function breaths(line, most = 170) {
  const out = [];
  for (const bit of line.split(/(?<=[,;:–—])\s+/)) {
    if (out.length && (out.at(-1) + ' ' + bit).length <= most) out[out.length - 1] += ' ' + bit; else out.push(bit);
  }
  return out;
}
const bookShare = (S, id) => Math.min(1, (S.books[id]?.[2] || 0) / BOOK[id].lines);
const openBooks = S => BOOKS.filter(b => S.books[b.id] && bookShare(S, b.id) < 1).sort((x, y) => S.books[y.id][1] - S.books[x.id][1]);
const nextBook = (S, not = '') => openBooks(S).find(b => b.id !== not) || BOOKS.find(b => b.who === 'Martí' && b.id !== not && !S.books[b.id]) || BOOKS.find(b => b.id !== not && bookShare(S, b.id) < 1) || BOOKS[0];

const bookFiles = new Map();
function bookFile(name) {
  if (!bookFiles.has(name)) bookFiles.set(name, fetch(`./books/${name}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { bookFiles.delete(name); throw e; }));
  return bookFiles.get(name);
}
const bookWhy = new Map();

async function showBook(host, id, ui) {
  const book = BOOK[id], q = s => host.querySelector(s);
  host.dataset.book = id; host.classList.add('book');
  const top = `${ui.done ? '' : '<button type="button" class="plain bk-back">All stories</button>'}<h1 lang="es">${esc(book.title)}</h1>`;
  const back = () => { ui.stop(); ui.back(); };
  host.innerHTML = `${top}<p class="lead">Opening the text…</p>`;
  if (q('.bk-back')) q('.bk-back').onclick = back;
  let text, gloss;
  try { [text, gloss] = await Promise.all([bookFile(id), bookFile('words')]); }
  catch {
    if (host.dataset.book !== id) return;
    host.innerHTML = `${top}<p class="lead">This text could not be loaded. You may be offline.</p><div class="row"><button type="button" class="btn bk-again">Try again</button>${ui.other ? '<button type="button" class="btn alt bk-other">Read a story</button>' : ''}</div>`;
    if (q('.bk-back')) q('.bk-back').onclick = back;
    if (q('.bk-other')) q('.bk-other').onclick = ui.other;
    q('.bk-again').onclick = () => showBook(host, id, ui);
    return;
  }
  if (host.dataset.book !== id) return;
  const pages = bookPages(text), total = text.es.length;
  let english = false;

  const finished = () => {
    ui.win();
    const nb = nextBook(ui.S(), id);
    host.innerHTML = `${top}<div class="win"><h2>You read it in Spanish.</h2><p><b lang="es">${esc(book.title)}</b> (${esc(book.by)}): ${book.words.toLocaleString('en')} words.</p>
      <div class="row"><button type="button" class="btn bk-new">Next: ${esc(nb.title)}</button><button type="button" class="btn alt bk-first">Read it again</button></div></div>`;
    if (q('.bk-back')) q('.bk-back').onclick = back;
    q('.bk-new').onclick = () => ui.open(nb.id);
    q('.bk-first').onclick = () => draw(0);
  };

  function draw(at) {
    const [a, b] = pages[at], was = ui.S().books[id] || [0, 0, 0], para = new Set(text.p), last = at === pages.length - 1;
    if (was[0] !== a || !was[1]) { ui.S().books[id] = [a, Date.now(), was[2] || 0]; ui.save(); }
    const check = bookCheck(text, [a, b]), words = pageWords(text, [a, b], gloss), met = words.filter(w => ui.S().w[w.id]).length;
    const line = i => `<span class="ln" data-l="${i}">${esc(text.es[i]).replace(WORD_RE, '<span class="sw">$&</span>')}</span> <span class="ln-en" lang="en">${esc(text.en[i])}</span>`;
    let body = '';
    for (let i = a; i < b; i++) body += (i === a || para.has(i) ? `${i === a ? '' : '</p>'}<p>` : ' ') + line(i);
    const chapters = text.ch || [], ch = chapters.filter(c => c <= a).length - 1, roman = ['I', 'II', 'III', 'IV', 'V'];
    host.innerHTML = `${top}
      ${at === 0 ? `<p class="lead">${esc(book.en)}, ${esc(book.by)}${book.year ? `, ${book.year}` : ''}. Tap any word to see what it means.</p>` : ''}
      <div class="row tools"><button type="button" class="btn bk-play">Read it to me</button><button type="button" class="btn alt bk-slow">Slowly</button><button type="button" class="btn alt bk-stop" hidden>Stop</button><button type="button" class="pill bk-en${english ? ' on' : ''}" aria-pressed="${english}">English</button>${chapters.map((c, k) => `<button type="button" class="pill${k === ch ? ' on' : ''}" data-ch="${c}" aria-label="Section ${k + 1}">${roman[k]}</button>`).join('')}${ui.other ? '<button type="button" class="plain bk-other">Read a story instead</button>' : ''}</div>
      <div class="bk-text box" data-len="${english ? 1 : 0}"><div class="bk-prose" lang="es">${body}</p></div>
        <div class="sq bk-check"><b>Quick check: what does this mean?</b><p lang="es">${esc(text.es[check.i])}</p><div class="sq-opts">${check.opts.map(k => `<button type="button" data-k="${k}">${esc(text.en[k])}</button>`).join('')}</div></div>
        ${words.length ? `<div class="bk-words"><p>You have met ${met} of the ${words.length} dictionary words on this page.</p>${met < words.length ? '<button type="button" class="btn alt bk-learn">Learn 5 more of them</button>' : ''}</div>` : ''}
      </div>
      <div class="word-pop bk-pop" hidden></div>
      <div class="bk-nav"><button type="button" class="btn alt bk-prev"${at ? '' : ' disabled'} aria-label="Page before">Back</button><div class="bk-at"><span>Page ${at + 1} of ${pages.length}</span><i><i style="width:${Math.round((at + 1) / pages.length * 100)}%"></i></i></div>${ui.done ? `${last ? '' : '<button type="button" class="btn alt bk-next">Next page</button>'}<button type="button" class="btn bk-done">Done for today</button>` : `<button type="button" class="btn bk-next">${last ? 'Finish' : 'Next page'}</button>`}</div>`;
    const box = q('.bk-text'), pop = q('.bk-pop');
    const mark = i => { host.querySelectorAll('.ln.speaking').forEach(x => x.classList.remove('speaking')); const el = i === null ? null : q(`.ln[data-l="${i}"]`); if (el) { el.classList.add('speaking'); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } if (q('.bk-stop')) q('.bk-stop').hidden = i === null; };
    const play = rate => ui.play(text.es.slice(a, b).map(breaths), rate, k => mark(k === null ? null : a + k));
    const pageRead = () => {
      ui.stop();
      const now = ui.S().books[id] || [a, 0, 0];
      if (now[2] < b) { ui.S().books[id] = [a, Date.now(), b]; ui.gain(10); ui.save(); }
    };
    const go = to => { ui.stop(); draw(to); q('.bk-text').scrollTop = 0; if (!ui.done) host.scrollIntoView({ block: 'start' }); };
    if (q('.bk-back')) q('.bk-back').onclick = back;
    if (q('.bk-other')) q('.bk-other').onclick = () => { ui.stop(); ui.other(); };
    q('.bk-play').onclick = () => play(.92);
    q('.bk-slow').onclick = () => play(.65);
    q('.bk-stop').onclick = () => { ui.stop(); mark(null); };
    q('.bk-en').onclick = () => { english = !english; box.dataset.len = english ? 1 : 0; q('.bk-en').classList.toggle('on', english); q('.bk-en').setAttribute('aria-pressed', english); };
    host.querySelectorAll('[data-ch]').forEach(x => x.onclick = () => go(pageAt(pages, +x.dataset.ch)));
    q('.bk-prev').onclick = () => at && go(at - 1);
    if (q('.bk-next')) q('.bk-next').onclick = () => { pageRead(); if (last) finished(); else go(at + 1); };
    if (q('.bk-done')) q('.bk-done').onclick = () => { pageRead(); ui.done(id); };

    host.querySelectorAll('.bk-check [data-k]').forEach(x => x.onclick = () => {
      const ok = +x.dataset.k === check.i;
      host.querySelectorAll('.bk-check [data-k]').forEach(y => { y.disabled = true; const cls = +y.dataset.k === check.i ? 'yes' : y === x ? 'no' : ''; if (cls) y.classList.add(cls); });
      ui.reward(ok);
    });
    if (q('.bk-learn')) q('.bk-learn').onclick = () => {
      const pick = words.filter(w => !ui.S().w[w.id]).slice(0, 5);
      if (!pick.length) return;
      pick.forEach(w => { ui.S().w[w.id] = [0, 0, Date.now(), 0]; });
      ui.save(); ui.toast(`Added ${pick.length} words to your review queue.`);
      draw(at);
    };

    const clear = () => { pop.hidden = true; host.querySelectorAll('.sw.on,.ln.on').forEach(x => x.classList.remove('on')); };
    q('.bk-prose').onclick = e => {
      const sw = e.target.closest('.sw'); if (!sw) return;
      const ln = sw.closest('.ln'), i = +ln.dataset.l, raw = sw.textContent;
      const n = [...ln.querySelectorAll('.sw')].indexOf(sw);
      const hit = bookWord(raw, gloss, text.es[i], n);
      clear(); sw.classList.add('on'); ln.classList.add('on');
      const gLabel = hit?.g ? `<i class="chip ${hit.g}">${ART[hit.g] || 'el/la'}</i> ` : '';
      const dispBase = hit ? (hit.g ? hit.base.replace(/^(el\/la|el|la|los|las) /i, '') : hit.base) : raw;
      pop.innerHTML = `<div class="pop-word">${gLabel}<b lang="es">${esc(dispBase)}</b><span>${esc(hit ? hit.en : 'Tap “Explain” for context.')}</span></div>
        <div class="pop-acts"><button type="button" class="plain bk-say">Hear word</button><button type="button" class="plain bk-sayl">Hear line</button><button type="button" class="plain bk-exp">Explain line</button><button type="button" class="plain bk-px">Close</button></div><div class="pop-more" hidden></div>`;
      pop.hidden = false;
      pop.querySelector('.bk-say').onclick = () => ui.speak(raw, true, .9);
      pop.querySelector('.bk-sayl').onclick = () => ui.speak(text.es[i], true, .9);
      pop.querySelector('.bk-px').onclick = clear;
      pop.querySelector('.bk-exp').onclick = async () => {
        const more = pop.querySelector('.pop-more'); more.hidden = false;
        const key = id + ':' + i;
        if (!bookWhy.has(key)) {
          more.innerHTML = '<span class="wait">Analyzing sentence…</span>';
          const out = await ui.ask({ job: 'explain', text: text.es[i] });
          if (out) bookWhy.set(key, out);
        }
        const d = bookWhy.get(key);
        more.innerHTML = d ? `<p><b>${esc(d.en)}</b></p><dl class="fixes">${(d.parts || []).map(p => `<div><dt lang="es">${esc(p.es)}</dt><dd>${esc(p.en)}</dd></div>`).join('')}</dl>${d.note ? `<p>${esc(d.note)}</p>` : ''}` : `<p>${esc(text.en[i])}</p>`;
      };
    };
  }
  draw(pageAt(pages, ui.S().books[id]?.[0] || 0));
}
