/* Real books, in the original German. The text of each one lives in books/<id>.json and is only loaded when you open it:
     de  one line per sentence (or per part of a very long one), exactly as printed
     en  the same lines in English, written for this app
     p   where each paragraph starts, ch where each chapter starts
   books/words.json explains every word in them that the app's own dictionary does not know, in the form it has in the text.
   The Grimm tales have today's spelling. Kafka is untouched, so daß, Türe and darnach stay as they were printed.
   Everything above the line is free of the page, so test/check.js can load it. */
const BOOKS = [
  { id: 'schluessel', who: 'Grimm', by: 'Brüder Grimm', year: 1857, lv: 'A2', lines: 13, words: 163, print: 'alpen', title: 'Der goldene Schlüssel', en: 'The Golden Key', blurb: 'A boy finds a key in the snow. The last tale in the book, and it never tells you the end.' },
  { id: 'brei', who: 'Grimm', by: 'Brüder Grimm', year: 1857, lv: 'A2', lines: 15, words: 221, print: 'altstadt', title: 'Der süße Brei', en: 'Sweet Porridge', blurb: 'A pot that cooks all by itself, and one word that nobody remembers.' },
  { id: 'grossvater', who: 'Grimm', by: 'Brüder Grimm', year: 1857, lv: 'B1', lines: 16, words: 223, print: 'schwarzwald', title: 'Der alte Großvater und der Enkel', en: 'The Old Grandfather and His Grandson', blurb: 'What a four-year-old builds out of a few boards.' },
  { id: 'sterntaler', who: 'Grimm', by: 'Brüder Grimm', year: 1857, lv: 'B1', lines: 17, words: 296, print: 'nordsee', title: 'Die Sterntaler', en: 'The Star Coins', blurb: 'A girl gives away everything she has, down to her shirt.' },
  { id: 'baeume', who: 'Kafka', by: 'Franz Kafka', year: 1912, lv: 'B1', lines: 4, words: 41, print: 'schwarzwald', title: 'Die Bäume', en: 'The Trees', blurb: 'A whole piece of Kafka in four sentences. A good place to start.' },
  { id: 'fabel', who: 'Kafka', by: 'Franz Kafka', year: 1920, lv: 'B1', lines: 5, words: 76, print: 'berlin', title: 'Kleine Fabel', en: 'A Little Fable', blurb: 'A mouse, a trap and some very good advice.' },
  { id: 'gesetz', who: 'Kafka', by: 'Franz Kafka', year: 1915, lv: 'B1', lines: 34, words: 586, print: 'viadukt', title: 'Vor dem Gesetz', en: 'Before the Law', blurb: 'A man waits his whole life at an open gate. Short, clear sentences: the best way into Kafka.' },
  { id: 'verwandlung', who: 'Kafka', by: 'Franz Kafka', year: 1915, lv: 'B2', lines: 934, words: 19148, print: 'berlin', title: 'Die Verwandlung', en: 'The Metamorphosis', blurb: 'Gregor Samsa wakes up as a monstrous insect, and his first thought is that he has missed his train. The whole book.' },
  { id: 'dorf', who: 'Kafka', by: 'Franz Kafka', year: 1919, lv: 'B2', lines: 4, words: 63, print: 'alpen', title: 'Das nächste Dorf', en: 'The Next Village', blurb: 'Grandfather on why life is too short to ride to the next village.' },
  { id: 'hinausschaun', who: 'Kafka', by: 'Franz Kafka', year: 1912, lv: 'B2', lines: 4, words: 86, print: 'altstadt', title: 'Zerstreutes Hinausschaun', en: 'Looking Out Absent-Mindedly', blurb: 'A window, a spring evening and a girl walking past.' },
  { id: 'odradek', who: 'Kafka', by: 'Franz Kafka', year: 1919, lv: 'C1', lines: 30, words: 472, print: 'nordsee', title: 'Die Sorge des Hausvaters', en: 'The Worry of the Father of the Family', blurb: 'What is Odradek? It looks like a reel of thread, and it laughs.' },
  { id: 'botschaft', who: 'Kafka', by: 'Franz Kafka', year: 1919, lv: 'C1', lines: 22, words: 320, print: 'alpen', title: 'Eine kaiserliche Botschaft', en: 'A Message from the Emperor', blurb: 'The emperor has sent a message to you alone. It will never arrive.' },
  { id: 'galerie', who: 'Kafka', by: 'Franz Kafka', year: 1919, lv: 'C1', lines: 19, words: 287, print: 'altstadt', title: 'Auf der Galerie', en: 'Up in the Gallery', blurb: 'The same circus twice: first as it might be, then as it looks.' },
  { id: 'spaziergang', who: 'Kafka', by: 'Franz Kafka', year: 1912, lv: 'C1', lines: 14, words: 247, print: 'berlin', title: 'Der plötzliche Spaziergang', en: 'The Sudden Walk', blurb: 'You had already put on your house jacket. Then you go out after all.' },
  { id: 'indianer', who: 'Kafka', by: 'Franz Kafka', year: 1912, lv: 'C1', lines: 3, words: 61, print: 'nordsee', title: 'Wunsch, Indianer zu werden', en: 'Wish to Become an Indian', blurb: 'One single sentence that loses its spurs, its reins and at last its horse.' },
];
const BOOK = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const PAGE_WORDS = 120;

/* The same pages on every screen: about 120 words, ending with a paragraph where that is near, and never across a chapter. */
function bookPages(text) {
  const size = i => text.de[i].split(/\s+/).length, para = new Set(text.p), chapter = new Set(text.ch || []), pages = [];
  let from = 0, n = 0;
  for (let i = 0; i < text.de.length; i++) {
    const w = size(i), full = n >= PAGE_WORDS || n + w > PAGE_WORDS * 1.35 || (n >= PAGE_WORDS * .7 && para.has(i));
    if (i > from && (full || chapter.has(i))) { pages.push([from, i]); from = i; n = 0; }
    n += w;
  }
  const last = pages.at(-1);
  if (last && n < PAGE_WORDS / 4 && !chapter.has(from)) last[1] = text.de.length; else pages.push([from, text.de.length]);
  return pages;
}
const pageAt = (pages, line) => Math.max(0, pages.findIndex(([a, b]) => line >= a && line < b));

/* What a word means: the book's own list first, because there a Kasten is a wardrobe, then the dictionary. */
function bookWord(raw, gloss, line = raw, n = 0) {
  const plain = lookupIn(raw, line, n, null) || (raw.includes('ß') ? lookupWord(raw.replace(/ß/g, 'ss'), null) : null);
  if (!gloss || plain?.sep || !Object.hasOwn(gloss, raw)) return plain;
  const [base, g, en] = gloss[raw], known = lookupWord(base, null)?.word;
  return { base, g, en, word: known && known.de.replace(/^sich /, '') === base.replace(/^sich /, '') ? known : null };
}
/* The dictionary words on a page, the ones worth learning first at the front: by level, then by how often they come up here. */
function pageWords(text, [a, b], gloss) {
  const seen = new Map();
  for (let i = a; i < b; i++) for (const [n, raw] of lineWords(text.de[i]).entries()) {
    const w = FUNC_WORDS[raw.toLowerCase()] ? null : bookWord(raw, gloss, text.de[i], n)?.word;
    if (w && w.pos !== 'p') seen.set(w, (seen.get(w) || 0) + 1);
  }
  return [...seen].sort((x, y) => LEVEL_IDX[x[0].level] - LEVEL_IDX[y[0].level] || y[1] - x[1]).map(x => x[0]);
}
/* One question about the page: what does this sentence mean? The wrong answers are other sentences of the book, about as long. */
function bookCheck(text, [a, b]) {
  const len = i => text.de[i].split(/\s+/).length, all = [...text.de.keys()], fits = i => len(i) >= 4 && len(i) <= 24;
  const here = all.slice(a, b), good = here.filter(fits), i = (good.length ? good : here)[Math.floor(Math.random() * (good.length || here.length))];
  const near = all.filter(k => k !== i && Math.abs(k - i) <= 40 && text.en[k] !== text.en[i]).sort((x, y) => Math.abs(len(x) - len(i)) - Math.abs(len(y) - len(i))).slice(0, 6);
  return { i, opts: shuffle([i, ...shuffle(near).slice(0, 2)]) };
}
/* Some voices stop in the middle of a very long sentence, so long ones are read in breaths. */
function breaths(line, most = 170) {
  const out = [];
  for (const bit of line.split(/(?<=[,;:–—])\s+/)) {
    if (out.length && (out.at(-1) + ' ' + bit).length <= most) out[out.length - 1] += ' ' + bit; else out.push(bit);
  }
  return out;
}
/* Your place: [first sentence of your page, when, how many sentences you have read] */
const bookShare = (S, id) => Math.min(1, (S.books[id]?.[2] || 0) / BOOK[id].lines);
const openBooks = S => BOOKS.filter(b => S.books[b.id] && bookShare(S, b.id) < 1).sort((x, y) => S.books[y.id][1] - S.books[x.id][1]);
const nextBook = (S, not = '') => openBooks(S).find(b => b.id !== not) || BOOKS.find(b => b.who === 'Kafka' && b.id !== not && !S.books[b.id]) || BOOKS.find(b => b.id !== not && bookShare(S, b.id) < 1) || BOOKS[0];

/* ---------------------------------------------------------------- the page itself ---------------------------------------------------------------- */
const bookFiles = new Map();
function bookFile(name) {
  if (!bookFiles.has(name)) bookFiles.set(name, fetch(`./books/${name}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { bookFiles.delete(name); throw e; }));
  return bookFiles.get(name);
}
const bookWhy = new Map(); // what the AI has already explained in this visit

/* Draws a book into host. ui: S, save, speak, play, stop, toast, ask, reward, gain, win, back, open and, in the daily run, done. */
async function showBook(host, id, ui) {
  const book = BOOK[id], q = s => host.querySelector(s);
  host.dataset.book = id; host.classList.add('book');
  const top = `${ui.done ? '' : '<button type="button" class="plain bk-back">All stories</button>'}<h1 lang="de">${esc(book.title)}</h1>`;
  const back = () => { ui.stop(); ui.back(); };
  host.innerHTML = `${top}<p class="lead">Opening the book…</p>`;
  if (q('.bk-back')) q('.bk-back').onclick = back;
  let text, gloss;
  try { [text, gloss] = await Promise.all([bookFile(id), bookFile('words')]); }
  catch {
    if (host.dataset.book !== id) return;
    host.innerHTML = `${top}<p class="lead">This book could not be loaded. You may be offline.</p><div class="row"><button type="button" class="btn bk-again">Try again</button>${ui.other ? '<button type="button" class="btn alt bk-other">Read a story</button>' : ''}</div>`;
    if (q('.bk-back')) q('.bk-back').onclick = back;
    if (q('.bk-other')) q('.bk-other').onclick = ui.other;
    q('.bk-again').onclick = () => showBook(host, id, ui);
    return;
  }
  if (host.dataset.book !== id) return;
  const pages = bookPages(text), total = text.de.length;
  let english = false;

  const finished = () => {
    ui.win();
    const nb = nextBook(ui.S(), id);
    host.innerHTML = `${top}<div class="win"><h2>You read it in German.</h2><p><b lang="de">${esc(book.title)}</b> by ${esc(book.by)}: ${book.words.toLocaleString('en')} words.</p>
      <div class="row"><button type="button" class="btn bk-new">Next: ${esc(nb.title)}</button><button type="button" class="btn alt bk-first">Read it again</button></div></div>`;
    if (q('.bk-back')) q('.bk-back').onclick = back;
    q('.bk-new').onclick = () => ui.open(nb.id);
    q('.bk-first').onclick = () => draw(0);
  };

  function draw(at) {
    const [a, b] = pages[at], was = ui.S().books[id] || [0, 0, 0], para = new Set(text.p), last = at === pages.length - 1;
    if (was[0] !== a || !was[1]) { ui.S().books[id] = [a, Date.now(), was[2] || 0]; ui.save(); }
    const check = bookCheck(text, [a, b]), words = pageWords(text, [a, b], gloss), met = words.filter(w => ui.S().w[w.id]).length;
    const line = i => `<span class="ln" data-l="${i}">${esc(text.de[i]).replace(WORD_RE, '<span class="sw">$&</span>')}</span> <span class="ln-en" lang="en">${esc(text.en[i])}</span>`;
    let body = '';
    for (let i = a; i < b; i++) body += (i === a || para.has(i) ? `${i === a ? '' : '</p>'}<p>` : ' ') + line(i);
    const chapters = text.ch || [], ch = chapters.filter(c => c <= a).length - 1, roman = ['I', 'II', 'III', 'IV', 'V'];
    host.innerHTML = `${top}
      ${at === 0 ? `<p class="lead">${esc(book.en)}, ${esc(book.by)}, ${book.year}. ${book.who === 'Kafka' ? 'Printed as it was then, so daß is today’s dass. ' : ''}Tap any word to see what it means.</p>` : ''}
      <div class="row tools"><button type="button" class="btn bk-play">Read it to me</button><button type="button" class="btn alt bk-slow">Slowly</button><button type="button" class="btn alt bk-stop" hidden>Stop</button><button type="button" class="pill bk-en${english ? ' on' : ''}" aria-pressed="${english}">English</button>${chapters.map((c, k) => `<button type="button" class="pill${k === ch ? ' on' : ''}" data-ch="${c}" aria-label="Chapter ${k + 1}">${roman[k]}</button>`).join('')}${ui.other ? '<button type="button" class="plain bk-other">Read a story instead</button>' : ''}</div>
      <div class="bk-text box" data-len="${english ? 1 : 0}"><div class="bk-prose" lang="de">${body}</p></div>
        <div class="sq bk-check"><b>Quick check: what does this mean?</b><p lang="de">${esc(text.de[check.i])}</p><div class="sq-opts">${check.opts.map(k => `<button type="button" data-k="${k}">${esc(text.en[k])}</button>`).join('')}</div></div>
        ${words.length ? `<div class="bk-words"><p>You have met ${met} of the ${words.length} dictionary words on this page.</p>${met < words.length ? '<button type="button" class="btn alt bk-learn">Learn 5 more of them</button>' : ''}</div>` : ''}
      </div>
      <div class="word-pop bk-pop" hidden></div>
      <div class="bk-nav"><button type="button" class="btn alt bk-prev"${at ? '' : ' disabled'} aria-label="Page before">Back</button><div class="bk-at"><span>Page ${at + 1} of ${pages.length}</span><i><i style="width:${Math.round((at + 1) / pages.length * 100)}%"></i></i></div>${ui.done ? `${last ? '' : '<button type="button" class="btn alt bk-next">Next page</button>'}<button type="button" class="btn bk-done">Done for today</button>` : `<button type="button" class="btn bk-next">${last ? 'Finish' : 'Next page'}</button>`}</div>`;
    const box = q('.bk-text'), pop = q('.bk-pop');
    const mark = i => { host.querySelectorAll('.ln.speaking').forEach(x => x.classList.remove('speaking')); const el = i === null ? null : q(`.ln[data-l="${i}"]`); if (el) { el.classList.add('speaking'); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } if (q('.bk-stop')) q('.bk-stop').hidden = i === null; };
    const play = rate => ui.play(text.de.slice(a, b).map(breaths), rate, k => mark(k === null ? null : a + k));
    const pageRead = () => { // the first time you leave a page forwards it counts as read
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
      const add = words.filter(w => !ui.S().w[w.id]).slice(0, 5), t = Date.now();
      for (const w of add) ui.S().w[w.id] = [0, t, t, 0, 0, 0];
      ui.save();
      q('.bk-words').innerHTML = `<p>These come up in your next reviews:</p><div class="exs">${add.map(w => `<button type="button" data-say="${esc(withArt(w))}"><span lang="de">${esc(withArt(w))}</span> = ${esc(w.en)}</button>`).join('')}</div>`;
      q('.bk-words').querySelectorAll('[data-say]').forEach(y => y.onclick = () => ui.speak(y.dataset.say));
    };

    q('.bk-prose').onclick = e => {
      const sw = e.target.closest('.sw'); if (!sw) return;
      ui.stop(); mark(null);
      host.querySelectorAll('.sw.on,.ln.on').forEach(x => x.classList.remove('on'));
      const ln = sw.closest('.ln'), i = +ln.dataset.l, raw = sw.textContent, f = bookWord(raw, gloss, text.de[i], [...ln.querySelectorAll('.sw')].indexOf(sw)), w = f?.word;
      sw.classList.add('on'); ln.classList.add('on');
      const base = f ? (f.g && ART[f.g] ? f.base.replace(/^(der|die|das) /i, '') : f.base) : raw;
      pop.hidden = false;
      pop.innerHTML = `<div class="pop-word">${f?.g && ART[f.g] ? `<i class="chip ${f.g}">${ART[f.g]}</i>` : ''}<b lang="de">${esc(base)}</b><span class="en">${esc(f?.en || '')}</span></div>
        <div class="pop-acts"><button type="button" class="plain" data-do="say">Hear</button><button type="button" class="plain" data-do="line" aria-expanded="false">Whole sentence</button><button type="button" class="plain" data-do="why">Explain</button>${w ? `<button type="button" class="plain" data-do="add">${ui.S().w[w.id] ? 'Review soon' : 'Add to review'}</button>` : ''}<button type="button" class="plain" data-do="x">Close</button></div><div class="pop-more" hidden></div>`;
      const more = pop.querySelector('.pop-more');
      const inView = () => { // the panel grows from below: keep the sentence it is about above it
        const gap = ln.getBoundingClientRect().bottom + 10 - pop.getBoundingClientRect().top; if (gap <= 0) return;
        (getComputedStyle(box).overflowY === 'auto' ? box : window).scrollBy({ top: gap, behavior: 'smooth' });
      };
      const explain = out => `<p>${esc(text.en[i])}</p>${out.parts?.length ? `<dl class="fixes">${out.parts.map(p => `<div><dt lang="de">${esc(p.de)}</dt><dd>${esc(p.en)}</dd></div>`).join('')}</dl>` : ''}${out.note ? `<p>${esc(out.note)}</p>` : ''}`;
      const does = {
        say: () => ui.speak(raw),
        line: () => { more.hidden = false; more.innerHTML = `<p>${esc(text.en[i])}</p>`; inView(); ui.speak(text.de[i]); },
        why: async () => {
          const key = id + i; more.hidden = false;
          if (!bookWhy.has(key)) {
            more.innerHTML = `<p>${esc(text.en[i])}</p><p class="wait">Taking the sentence apart…</p>`;
            const { out, fail } = await ui.ask({ job: 'explain', text: text.de[i] });
            if (out) bookWhy.set(key, out); else { if (more.isConnected) more.innerHTML = `<p>${esc(text.en[i])}</p><p class="wait">${esc(fail)}</p>`; return; }
          }
          if (more.isConnected) { more.innerHTML = explain(bookWhy.get(key)); inView(); }
        },
        add: x => { const t = Date.now(), old = ui.S().w[w.id]; ui.S().w[w.id] = old ? Object.assign([...old], { 1: t }) : [0, t, t, 0, 0, 0]; ui.save(); x.textContent = 'Added'; x.disabled = true; },
        x: () => { pop.hidden = true; host.querySelectorAll('.sw.on,.ln.on').forEach(y => y.classList.remove('on')); },
      };
      pop.querySelectorAll('[data-do]').forEach(x => x.onclick = () => does[x.dataset.do](x));
      ui.speak(raw); inView();
    };
  }
  const at = ui.S().books[id];
  draw(at && at[2] < total ? pageAt(pages, at[0]) : 0);
}
