/* The phone app shell. On a small screen the page itself never scrolls: each view is a pane the size of the screen,
   long lists scroll inside their own .box, and you swipe between panes. On a wide screen none of this is active.
   Loaded before app.js, which fills HOST, calls slideTo() from route() and setSeg() after it redraws a view with sub-tabs. */
const HOST = { view: '', running: () => false, draw: () => { }, route: () => { } };
const app = matchMedia('(max-width:820px),(max-height:500px) and (max-width:1000px)');
const still = matchMedia('(prefers-reduced-motion:reduce)');
// The menu has five places. Most hold two or three pages, which sit side by side at the top.
const GROUPS = [['course', 'play', 'blitz'], ['patterns', 'tables'], ['read', 'texting'], ['words', 'casual'], ['progress', 'checkup']];
const TABS = GROUPS.flat();
const pane = v => document.getElementById('v-' + v);
const stage = document.querySelector('main');

/* ---------- Views drawn ahead, so the next pane is already there when a swipe starts ---------- */
const drawn = new Set();
let prepT = 0;
function drawAhead(v) {
  if (v === 'play' || drawn.has(v)) return; // Play keeps its own card
  HOST.draw(v); drawn.add(v);
}
function prepNeighbours() {
  clearTimeout(prepT);
  if (!app.matches) return;
  prepT = setTimeout(() => {
    if (drag?.on || slide || HOST.running()) return prepNeighbours();
    const i = TABS.indexOf(HOST.view);
    for (const v of [TABS[i + 1], TABS[i - 1]]) if (v) drawAhead(v);
  }, 500);
}
function staleViews() { drawn.clear(); prepNeighbours(); }

/* ---------- Sliding from one pane to the next ---------- */
let slide = null, drag = null, dragX = 0;
const shift = (v, x) => { if (v) pane(v).style.transform = x === null ? '' : `translateX(${x}px)`; };
function settle() { for (const v of TABS) { pane(v).hidden = v !== HOST.view; shift(v, null); } }
function glide(moves, ms) {
  const anims = moves.map(([v, a, b]) => pane(v).animate([{ transform: `translateX(${a}px)` }, { transform: `translateX(${b}px)` }], { duration: ms, easing: 'cubic-bezier(.22,.8,.3,1)', fill: 'both' }));
  const mine = slide = { end() { if (slide !== mine) return; slide = null; clearTimeout(mine.t); settle(); anims.forEach(n => n.cancel()); } };
  mine.t = setTimeout(mine.end, ms);
}
function slideTo(from, v) {
  const x = dragX; dragX = 0;
  slide?.end();
  if (!from || !app.matches || still.matches || document.hidden) return settle();
  const dir = TABS.indexOf(v) > TABS.indexOf(from) ? 1 : -1, W = stage.clientWidth;
  pane(from).hidden = pane(v).hidden = false;
  glide([[from, x, -dir * W], [v, x + dir * W, 0]], 140 + 130 * (1 - Math.abs(x) / W));
}

/* ---------- Swiping ---------- */
const sideScroller = el => { for (; el && el !== stage; el = el.parentElement) if (el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true; return false; };
stage.addEventListener('pointerdown', e => {
  if (drag) return;
  if (!app.matches || e.pointerType === 'mouse' || !e.isPrimary || HOST.running()) return;
  if (e.clientX < 16 || e.clientX > innerWidth - 16) return; // the phone's own back gesture starts here
  if (e.target.closest('input,select,textarea') || sideScroller(e.target)) return;
  drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, on: false, x: 0, v: 0, t: e.timeStamp, to: '' };
});
stage.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.on) {
    const dx = Math.abs(e.clientX - drag.x0), dy = Math.abs(e.clientY - drag.y0);
    if (Math.max(dx, dy) < 9) return;
    if (dy * 1.2 > dx) { drag = null; return; }
    slide?.end();
    drag.on = true; drag.x0 = e.clientX; drag.t = e.timeStamp;
    try { stage.setPointerCapture(e.pointerId); } catch { }
  }
  const raw = e.clientX - drag.x0, to = TABS[TABS.indexOf(HOST.view) + (raw < 0 ? 1 : -1)] || '', W = stage.clientWidth;
  if (to !== drag.to) {
    if (drag.to) { pane(drag.to).hidden = true; shift(drag.to, null); }
    if (to) { drawAhead(to); pane(to).hidden = false; }
    drag.to = to;
  }
  const x = to ? raw : raw * .22, dt = e.timeStamp - drag.t; // past the last tab it only gives a little
  if (dt > 0) { drag.v = .6 * (x - drag.x) / dt + .4 * drag.v; drag.t = e.timeStamp; }
  drag.x = x;
  shift(HOST.view, x); if (to) shift(to, x + (raw < 0 ? W : -W));
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag, W = stage.clientWidth; drag = null;
  if (!d.on) return;
  addEventListener('click', stopClick, true); setTimeout(() => removeEventListener('click', stopClick, true), 60);
  const flick = Math.abs(d.v) > .35 && e.timeStamp - d.t < 90, same = Math.sign(d.v) === Math.sign(d.x);
  if (e.type === 'pointerup' && d.to && d.x && (flick ? same : Math.abs(d.x) > W * .34)) {
    dragX = d.x; history.pushState(null, '', '#' + d.to); HOST.route(); return;
  }
  if (still.matches || !d.x) return settle();
  glide([[HOST.view, d.x, 0], ...(d.to ? [[d.to, d.x + (d.x < 0 ? W : -W), d.x < 0 ? W : -W]] : [])], 180);
}
// Once a swipe is ours, keep the browser from also reading it as a fling: Chrome then drops the next tap.
stage.addEventListener('touchmove', e => { if (drag?.on && e.cancelable) e.preventDefault(); }, { passive: false });
const stopClick = e => { e.preventDefault(); e.stopPropagation(); };
stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', endDrag);

/* ---------- Sub-tabs: parts of a long view that take turns on a phone and all show on a wide screen ----------
   A host has data-at="id". Buttons carry data-go="id", parts carry data-seg="id" (or several ids). */
function setSeg(host, id = host.dataset.at) {
  host.dataset.at = id;
  host.querySelectorAll('[data-seg]').forEach(x => x.classList.toggle('seg-off', !x.dataset.seg.split(' ').includes(id)));
  host.querySelectorAll('.segs [data-go]').forEach(b => { const on = b.dataset.go === id; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
}
const toTop = root => root.querySelectorAll('.box').forEach(b => { b.scrollTop = 0; });
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-go]'), host = b?.closest('[data-at]');
  if (host) { setSeg(host, b.dataset.go); toTop(host); }
});

// Picking another filter or chat starts its list from the top
document.addEventListener('click', e => { if (app.matches && e.target.closest?.('.pill')?.closest('#pat-levels,#pat-status,#read-levels,#word-levels,#word-pos,#word-status,#chat-kinds,#chat-tabs,#casual-tabs')) toTop(pane(HOST.view)); });

/* ---------- Bottom bar: tapping the tab you are on goes back to its start ---------- */
document.getElementById('bnav').addEventListener('click', e => {
  if (e.target.closest('a[aria-current]')?.hash !== '#' + HOST.view) return;
  const back = HOST.view === 'read' && !document.getElementById('read-view').hidden && document.getElementById('rd-back');
  if (back) back.click(); else pane(HOST.view).querySelectorAll('.box').forEach(b => b.scrollTo({ top: 0, behavior: 'smooth' }));
});

/* ---------- On-screen keyboard: fit the app into what is left above it ---------- */
const vv = window.visualViewport, tallest = {};
function fitKeyboard() {
  const root = document.documentElement, h = Math.round(vv.height), key = innerWidth;
  if (!app.matches || vv.scale > 1.05) { root.classList.remove('kb'); root.style.removeProperty('--app-h'); return; }
  tallest[key] = Math.max(tallest[key] || 0, h);
  const field = document.activeElement?.matches?.('input:not([type=range]),textarea');
  const kb = !!field && h < tallest[key] - 120;
  root.classList.toggle('kb', kb);
  if (kb) root.style.setProperty('--app-h', h + 'px'); else root.style.removeProperty('--app-h');
  if (scrollY || vv.offsetTop) scrollTo(0, 0); // iOS pushes the page up to show the field; it already fits
}
if (vv) { vv.addEventListener('resize', fitKeyboard); vv.addEventListener('scroll', fitKeyboard); }
document.addEventListener('focusout', () => vv && setTimeout(fitKeyboard, 60));
app.addEventListener('change', () => { slide?.end(); drag = null; settle(); staleViews(); if (vv) fitKeyboard(); });

/* ---------- Sheets: drag the top edge down to close ---------- */
{
  const d = document.getElementById('sheet'), top = document.getElementById('sheet-top');
  let y0 = null, y = 0, t0 = 0;
  top.addEventListener('pointerdown', e => { if (!app.matches || !e.isPrimary) return; y0 = e.clientY; y = 0; t0 = e.timeStamp; top.setPointerCapture(e.pointerId); });
  top.addEventListener('pointermove', e => { if (y0 === null) return; y = Math.max(0, e.clientY - y0); d.style.transform = `translateY(${y}px)`; });
  const end = e => {
    if (y0 === null) return; y0 = null;
    const close = e.type === 'pointerup' && (y > 110 || (y > 24 && y / (e.timeStamp - t0) > .5)), h = d.offsetHeight, from = y;
    d.style.transform = '';
    if (still.matches) { if (close) d.close(); return; }
    const a = d.animate([{ transform: `translateY(${from}px)` }, { transform: `translateY(${close ? h : 0}px)` }], { duration: 170, easing: 'ease-out', fill: 'both' });
    setTimeout(() => { if (close) d.close(); a.cancel(); }, 170);
  };
  top.addEventListener('pointerup', end); top.addEventListener('pointercancel', end);
}
