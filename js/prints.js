// Eight Latin American landscapes, each cut into 20 blocks of ink. DOM-free, so test/check.js can run it in Node.
// A block you have not earned yet is drawn in the print's own dark ink; a right answer prints it in colour.
// Scenes run from x -420 to 820, so the same drawing works as a tall poster (0..400) and as a wide strip.
const { PRINTS, TOTAL_EDITIONS, getPrintMeta, printById, renderPrintSvg, blockColours, stripBox, printShot } = (() => {
const X0 = -420, X1 = 820;
const rand = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const f1 = n => Math.round(n * 10) / 10;
const path = (d, fill, more = '') => d ? `<path d="${d}" fill="${fill}"${more}/>` : '';
const line = (d, c, w, more = '') => d ? `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${more}/>` : '';
const full = fill => `<rect x="${X0}" y="-40" width="${X1 - X0}" height="580" fill="${fill}"/>`;
const grad = (id, stops, body, y1 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" x2="0" y1="${y1}" y2="${y2}">${stops.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op !== undefined && op < 1 ? ` stop-opacity="${op}"` : ''}/>`).join('')}</linearGradient>${body(`url(#${id})`)}`;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const blend = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
const circle = (x, y, r, fill, more = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${fill}"${more}/>`;
const ellipse = (x, y, rx, ry, fill, more = '') => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${fill}"${more}/>`;
const box = (x, y, w, h) => `M${f1(x)} ${f1(y)}h${f1(w)}v${f1(h)}h${f1(-w)}z`;
const puff = (x, y, r) => `M${f1(x - r)} ${f1(y)}a${f1(r)} ${f1(r)} 0 1 1 ${f1(2 * r)} 0a${f1(r)} ${f1(r)} 0 1 1 ${f1(-2 * r)} 0z`;
const bar = (x, y, w, h) => `M${f1(x)} ${f1(y)}h${f1(w)}a${f1(h / 2)} ${f1(h / 2)} 0 0 1 0 ${f1(h)}h${f1(-w)}a${f1(h / 2)} ${f1(h / 2)} 0 0 1 0 ${f1(-h)}z`;
const cloud = (x, y, s = 1) => bar(x + 22 * s, y, 62 * s, 9 * s) + bar(x, y + 9 * s, 120 * s, 10 * s) + bar(x + 34 * s, y + 19 * s, 70 * s, 7 * s) + bar(x + 42 * s, y - 4 * s, 32 * s, 5 * s);
const clouds = (list, c, under, hi = null) => path(list.map(a => cloud(...a)).join(''), c)
  + path(list.map(([x, y, k = 1]) => bar(x + 34 * k, y + 19 * k, 70 * k, 7 * k) + bar(x + 62 * k, y + 13.5 * k, 44 * k, 3.6 * k) + bar(x + 8 * k, y + 14 * k, 18 * k, 3 * k)).join(''), under)
  + (hi ? path(list.map(([x, y, k = 1]) => bar(x + 44 * k, y - 3.6 * k, 28 * k, 2.4 * k) + bar(x + 26 * k, y + .6 * k, 48 * k, 2.2 * k)).join(''), hi, ' opacity=".55"') : '');
const halo = (x, y, r, c, o1 = .12, o2 = .26) => circle(x, y, r * 1.9, c, ` opacity="${o1}"`) + circle(x, y, r * 1.4, c, ` opacity="${o2}"`) + circle(x, y, r, c);
const sky = (...k) => (p, id) => grad(id, k.map(([o, c]) => [o, p[c]]), full, 0, .72);
const mistBand = (y, h, bars = [], op = .68, key = 'mist') => (p, id) => grad(id, [[0, p[key], 0], [.52, p[key], op], [1, p[key], 0]], u => `<rect x="${X0}" y="${y}" width="${X1 - X0}" height="${h}" fill="${u}"/>`) + (bars.length ? path(bars.map(t => bar(...t)).join(''), p[key], ' opacity=".42"') : '');
const birds = list => list.map(([x, y, s = 1]) => `M${f1(x)} ${f1(y)}q${f1(5 * s)} ${f1(-6 * s)} ${f1(10 * s)} 0q${f1(5 * s)} ${f1(-6 * s)} ${f1(10 * s)} 0`).join('');
const star = (x, y, r) => 'M' + [...Array(10)].map((_, i) => { const t = Math.PI * (i / 5 - .5), q = i % 2 ? r * .38 : r; return `${f1(x + q * Math.cos(t))} ${f1(y + q * Math.sin(t))}`; }).join('L') + 'z';
const spark = (x, y, r) => `M${f1(x)} ${f1(y - r)}L${f1(x + r * .24)} ${f1(y - r * .24)}L${f1(x + r)} ${f1(y)}L${f1(x + r * .24)} ${f1(y + r * .24)}L${f1(x)} ${f1(y + r)}L${f1(x - r * .24)} ${f1(y + r * .24)}L${f1(x - r)} ${f1(y)}L${f1(x - r * .24)} ${f1(y - r * .24)}z`;
const cross = (x, y, s = 1) => `M${f1(x)} ${f1(y)}v${f1(-10 * s)}M${f1(x - 3.2 * s)} ${f1(y - 6.5 * s)}h${f1(6.4 * s)}`;
const arch = (x, y, w, h) => `M${f1(x)} ${f1(y)}v${f1(-h + w / 2)}a${f1(w / 2)} ${f1(w / 2)} 0 0 1 ${f1(w)} 0v${f1(h - w / 2)}z`;
const dome = (x, y, w, h) => `M${f1(x)} ${f1(y)}C${f1(x)} ${f1(y - h * .98)} ${f1(x + w)} ${f1(y - h * .98)} ${f1(x + w)} ${f1(y)}z`;
const trap = (x, y, wTop, wBot, h) => `M${f1(x - wTop / 2)} ${f1(y)}h${f1(wTop)}L${f1(x + wBot / 2)} ${f1(y + h)}h${f1(-wBot)}z`;
const shafts = (list, c, op = .12) => path(list.map(([x, y, dx, wTop, wBot]) => `M${f1(x - wTop / 2)} ${f1(y)}h${f1(wTop)}L${f1(x + dx + wBot / 2)} ${f1(y + 420)}h${f1(-wBot)}z`).join(''), c, ` opacity="${op}"`);

function land(seed, y, amp, step, jag = false) {
  const r = rand(seed), pts = [];
  for (let x = X0 - step; x <= X1 + step; x += step) pts.push([x + (r() - .5) * step * .48, y - r() * amp]);
  let d = `M${f1(pts[0][0])} 560V${f1(pts[0][1])}`;
  if (jag) pts.slice(1).forEach(p => { d += `L${f1(p[0])} ${f1(p[1])}`; });
  else for (let i = 1; i < pts.length - 1; i++) d += `Q${f1(pts[i][0])} ${f1(pts[i][1])} ${f1((pts[i][0] + pts[i + 1][0]) / 2)} ${f1((pts[i][1] + pts[i + 1][1]) / 2)}`;
  const at = x => { let i = 1; while (i < pts.length - 1 && pts[i][0] < x) i++; const [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); };
  return { d: d + 'V560z', at, pts };
}
const flanks = (l, side = -1, deep = 48) => l.pts.map((p, i) => {
  const a = l.pts[i + side];
  return a && a[1] > p[1] + 7 ? `M${f1(p[0])} ${f1(p[1])}L${f1(a[0])} ${f1(a[1])}L${f1(a[0] - side * 12)} ${f1(a[1] + deep * .72)}L${f1(p[0] - side * 10)} ${f1(p[1] + deep)}L${f1(p[0] - side * 2)} ${f1(p[1] + deep * .48)}z` : '';
}).join('');
const ridgeHatch = (l, side = -1, step = 10) => l.pts.map((p, i) => {
  const a = l.pts[i + side];
  if (!a || a[1] < p[1] + 10) return '';
  let d = '';
  for (let k = 1; k <= 3; k++) { const y = p[1] + k * step, x = p[0] - side * (k * 3 + 2); d += `M${f1(x)} ${f1(y)}l${f1(side * (9 + k * 2))} ${f1(4 + k)}`; }
  return d;
}).join('');
const caps = (l, part = .36) => l.pts.map((p, i) => {
  const a = l.pts[i - 1], b = l.pts[i + 1];
  if (!a || !b || a[1] < p[1] + 11 || b[1] < p[1] + 11) return '';
  const at = (q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const L = at(a, part), R = at(b, part), w = R[0] - L[0], h = Math.max(L[1], R[1]) - p[1];
  return `M${f1(p[0])} ${f1(p[1])}L${f1(R[0])} ${f1(R[1])}L${f1(R[0] - w * .15)} ${f1(R[1] - h * .18)}L${f1(R[0] - w * .34)} ${f1(p[1] + h * 1.16)}L${f1(R[0] - w * .52)} ${f1(p[1] + h * .64)}L${f1(L[0] + w * .28)} ${f1(p[1] + h * 1.08)}L${f1(L[0] + w * .14)} ${f1(L[1] - h * .16)}L${f1(L[0])} ${f1(L[1])}z`;
}).join('');
function ripples(seed, y1, y2, n, lo, hi, a = X0, b = X1) {
  const r = rand(seed); let d = '';
  for (let i = 0; i < n; i++) { const x = a + r() * (b - a), k = r(); d += `M${f1(x)} ${f1(y1 + k * (y2 - y1))}h${f1(lo + k * r() * (hi - lo))}`; }
  return d;
}
function masonry(x, y, w, h, seed, n = 18) {
  const r = rand(seed); let d = '';
  for (let i = 0; i < n; i++) {
    const bx = x + r() * Math.max(2, w - 12), by = y + 3 + r() * Math.max(2, h - 6);
    d += `M${f1(bx)} ${f1(by)}h${f1(5 + r() * 7)}`;
  }
  return d;
}
const arc = (x, y, r, side = 1) => `M${f1(x + side * r * .1)} ${f1(y - r * .72)}q${f1(side * r * .52)} ${f1(r * .06)} ${f1(side * r * .64)} ${f1(r * .6)}`;
function leafy(seed, at, step, lo, hi, a = X0, b = X1) {
  const r = rand(seed); let d = '';
  for (let x = a; x < b; x += step * (.6 + r() * .8)) {
    const s = lo + r() * (hi - lo), y = at(x);
    d += puff(x, y - s * .5, s) + puff(x - s * .7, y, s * .75) + puff(x + s * .74, y + 1, s * .7) + puff(x + s * .25, y - s * .95, s * .55);
  }
  return d;
}
function leafyLit(seed, at, step, lo, hi, a = X0, b = X1, side = 1) {
  const r = rand(seed); let d = '';
  for (let x = a; x < b; x += step * (.6 + r() * .8)) {
    const s = lo + r() * (hi - lo), y = at(x);
    d += arc(x, y - s * .5, s, side) + arc(x + side * s * .72, y, s * .72, side);
  }
  return d;
}
function palm(x, y, h, lean = 16) {
  const tx = x + lean, ty = y - h, r = h * .29, cx = x + lean * .42, cy = y - h * .52;
  const trunk = `M${f1(x - 4.2)} ${f1(y)}Q${f1(cx - 2.6)} ${f1(cy)} ${f1(tx - 1.9)} ${f1(ty)}L${f1(tx + 2.1)} ${f1(ty)}Q${f1(cx + 3.8)} ${f1(cy)} ${f1(x + 4.4)} ${f1(y)}z`;
  let rings = '';
  for (let i = 1; i <= 11; i++) {
    const t = i / 12, u = 1 - t, px = u * u * x + 2 * u * t * cx + t * t * tx, py = u * u * y + 2 * u * t * cy + t * t * ty, hw = 4.2 - t * 2.2;
    rings += `M${f1(px - hw)} ${f1(py)}q${f1(hw)} ${f1(1.8)} ${f1(hw * 2)} 0`;
  }
  const dirs = [[-1.12, -.34, 15], [-1.32, .16, 17], [-.78, -.82, 12], [-.18, -.98, 9], [.32, -.92, 10], [.82, -.68, 13], [1.22, -.16, 16], [1.08, .38, 18]];
  let fronds = '', ribs = '';
  for (const [dx, dy, droop] of dirs) {
    const mx = tx + dx * r * .62, my = ty + dy * r - 7, ex = tx + dx * r, ey = ty + dy * r + droop;
    fronds += `M${f1(tx)} ${f1(ty)}Q${f1(mx)} ${f1(my)} ${f1(ex)} ${f1(ey)}Q${f1(tx + dx * r * .78)} ${f1(ty + dy * r * .5 + droop * .28)} ${f1(tx + dx * r * .6)} ${f1(ty + dy * r * .3 + 5)}Q${f1(tx + dx * r * .46)} ${f1(ty + dy * r * .2 + 7)} ${f1(tx + dx * r * .34)} ${f1(ty + dy * r * .12 + 3)}Q${f1(tx + dx * r * .18)} ${f1(ty + 4)} ${f1(tx)} ${f1(ty + 3.5)}z`;
    ribs += `M${f1(tx)} ${f1(ty + .5)}Q${f1(mx)} ${f1(my + 1.5)} ${f1(ex * .92 + tx * .08)} ${f1(ey * .92 + ty * .08)}`;
  }
  const nuts = puff(tx - 2.6, ty + 3.5, 2.3) + puff(tx + 2.4, ty + 3.8, 2.3) + puff(tx, ty + 5.2, 2.1);
  return { trunk, rings, fronds, ribs, nuts, tx, ty };
}
function fern(x, y, len, ang, flip = 1, n = 10) {
  const rad = ang * Math.PI / 180, ca = Math.cos(rad), sa = Math.sin(rad);
  let d = `M${f1(x)} ${f1(y)}`;
  const ex = x + ca * len * flip, ey = y + sa * len;
  d += `Q${f1((x + ex) / 2)} ${f1((y + ey) / 2 - 14)} ${f1(ex)} ${f1(ey)}`;
  let leaves = '';
  for (let i = 1; i < n; i++) {
    const t = i / n, u = 1 - t, px = u * u * x + 2 * u * t * ((x + ex) / 2) + t * t * ex, py = u * u * y + 2 * u * t * ((y + ey) / 2 - 14) + t * t * ey;
    const sz = len * .22 * Math.sin(t * Math.PI * .92);
    const nx = -sa * flip, ny = ca * flip;
    leaves += `M${f1(px)} ${f1(py)}Q${f1(px + (nx + ca * .45) * sz * .6)} ${f1(py + (ny + sa * .45) * sz * .6)} ${f1(px + (nx + ca * .35) * sz)} ${f1(py + (ny + sa * .35) * sz)}Q${f1(px + nx * sz * .3)} ${f1(py + ny * sz * .3)} ${f1(px)} ${f1(py)}z`;
    leaves += `M${f1(px)} ${f1(py)}Q${f1(px + (-nx + ca * .45) * sz * .55)} ${f1(py + (-ny + sa * .45) * sz * .55)} ${f1(px + (-nx + ca * .35) * sz * .9)} ${f1(py + (-ny + sa * .35) * sz * .9)}Q${f1(px - nx * sz * .28)} ${f1(py - ny * sz * .28)} ${f1(px)} ${f1(py)}z`;
  }
  return { stem: d, leaves };
}
function agave(x, y, s = 1, spike = false) {
  const blades = [[-36, -9, -18, -14], [-32, -24, -18, -26], [-23, -38, -14, -34], [-13, -49, -8, -38], [-3, -55, -2, -40], [5, -54, 4, -38], [15, -47, 10, -34], [24, -36, 14, -28], [32, -22, 18, -20], [36, -8, 19, -12]];
  let d = blades.map(([dx, dy, cx, cy]) => `M${f1(x - 3.6 * s)} ${f1(y)}Q${f1(x + cx * s)} ${f1(y + cy * s)} ${f1(x + dx * s)} ${f1(y + dy * s)}Q${f1(x + cx * .78 * s + 4 * s)} ${f1(y + cy * .66 * s + 3 * s)} ${f1(x + 3.6 * s)} ${f1(y)}z`).join('');
  if (spike) d += `M${f1(x - 2 * s)} ${f1(y)}L${f1(x - .8 * s)} ${f1(y - 98 * s)}h${f1(1.6 * s)}L${f1(x + 2 * s)} ${f1(y)}z` + [-82, -72, -62].map((yy, k) => `M${f1(x)} ${f1(y + yy * s)}h${f1((k % 2 ? 12 : -12) * s)}v${f1(2.2 * s)}h${f1((k % 2 ? -12 : 12) * s)}z`).join('');
  return d;
}
function agaveLit(x, y, s = 1, side = 1) {
  const set = side > 0 ? [[3, -46], [12, -39], [21, -29], [28, -17], [31, -6]] : [[-3, -46], [-12, -39], [-21, -29], [-28, -17], [-31, -6]];
  return set.map(([dx, dy]) => `M${f1(x + side * 1.5 * s)} ${f1(y - 2 * s)}Q${f1(x + dx * .52 * s)} ${f1(y + dy * .72 * s)} ${f1(x + dx * s)} ${f1(y + dy * s)}`).join('');
}
function nopal(x, y, s = 1) {
  const pad = (px, py, rx, ry, tilt = 0) => `M${f1(px)} ${f1(py + ry)}C${f1(px - rx * 1.1 + tilt)} ${f1(py + ry * .4)} ${f1(px - rx * 1.05 + tilt)} ${f1(py - ry * .8)} ${f1(px + tilt * .6)} ${f1(py - ry)}C${f1(px + rx * 1.05 + tilt)} ${f1(py - ry * .8)} ${f1(px + rx * 1.1 + tilt)} ${f1(py + ry * .4)} ${f1(px)} ${f1(py + ry)}z`;
  return {
    pads: pad(x, y - 9 * s, 7 * s, 10 * s) + pad(x - 10 * s, y - 22 * s, 6.2 * s, 9 * s, -4 * s) + pad(x + 9 * s, y - 23 * s, 6 * s, 8.8 * s, 4 * s) + pad(x - 15 * s, y - 35 * s, 5 * s, 7.2 * s, -3 * s) + pad(x + 1 * s, y - 34 * s, 5.2 * s, 7.6 * s, 1 * s) + pad(x + 15 * s, y - 36 * s, 4.6 * s, 6.8 * s, 3 * s),
    tunas: puff(x - 16 * s, y - 43 * s, 2.2 * s) + puff(x + 1 * s, y - 42 * s, 2.2 * s) + puff(x + 16 * s, y - 43 * s, 2.1 * s) + puff(x - 11 * s, y - 31 * s, 1.9 * s),
  };
}
function organCactus(x, y, h, arms = 2) {
  const w = Math.max(4, h * .09);
  let d = `M${f1(x - w / 2)} ${f1(y)}V${f1(y - h + w / 2)}a${f1(w / 2)} ${f1(w / 2)} 0 0 1 ${f1(w)} 0V${f1(y)}z`;
  if (arms >= 1) d += `M${f1(x - w * .3)} ${f1(y - h * .46)}h${f1(-w * 1.4)}q${f1(-w * .8)} 0 ${f1(-w * .8)} ${f1(-w * .9)}V${f1(y - h * .76)}a${f1(w * .38)} ${f1(w * .38)} 0 0 1 ${f1(w * .76)} 0V${f1(y - h * .54)}h${f1(w * 1.1)}z`;
  if (arms >= 2) d += `M${f1(x + w * .3)} ${f1(y - h * .34)}h${f1(w * 1.3)}q${f1(w * .8)} 0 ${f1(w * .8)} ${f1(-w * .9)}V${f1(y - h * .66)}a${f1(w * .38)} ${f1(w * .38)} 0 0 0 ${f1(-w * .76)} 0V${f1(y - h * .42)}h${f1(-w * 1.0)}z`;
  return d;
}
function condor(x, y, s = 1, tilt = 0) {
  const ty = Math.sin(tilt) * 8 * s;
  return {
    body: `M${f1(x)} ${f1(y)}q${f1(-16 * s)} ${f1(-10 * s - ty * .3)} ${f1(-32 * s)} ${f1(-1 * s - ty)}l${f1(-7 * s)} ${f1(-4 * s)}l${f1(3 * s)} ${f1(3 * s)}l${f1(-8 * s)} ${f1(-2 * s)}l${f1(4 * s)} ${f1(3.5 * s)}l${f1(-6 * s)} ${f1(.5 * s)}l${f1(6 * s)} ${f1(2.5 * s)}q${f1(14 * s)} ${f1(5 * s)} ${f1(30 * s)} ${f1(1.5 * s)}l${f1(10 * s)} ${f1(6 * s)}l${f1(10 * s)} ${f1(-6 * s)}q${f1(16 * s)} ${f1(3.5 * s)} ${f1(30 * s)} ${f1(-1.5 * s)}l${f1(6 * s)} ${f1(-2.5 * s)}l${f1(-6 * s)} ${f1(-.5 * s)}l${f1(4 * s)} ${f1(-3.5 * s)}l${f1(-8 * s)} ${f1(2 * s)}l${f1(3 * s)} ${f1(-3 * s)}l${f1(-7 * s)} ${f1(4 * s)}q${f1(-16 * s)} ${f1(-9 * s + ty * .3)} ${f1(-32 * s)} ${f1(1 * s + ty)}l${f1(-4 * s)} ${f1(-3 * s)}z`,
    ruff: `M${f1(x - 16 * s)} ${f1(y - 1.5 * s)}q${f1(7 * s)} ${f1(-3.5 * s)} ${f1(14 * s)} ${f1(-.5 * s)}M${f1(x + 2 * s)} ${f1(y - .5 * s)}q${f1(7 * s)} ${f1(-3.5 * s)} ${f1(14 * s)} ${f1(-.5 * s)}`,
  };
}
function flamingo(x, y, s = 1, flip = 1, feed = false) {
  const f = flip;
  const body = `M${f1(x - 8 * f * s)} ${f1(y - 22 * s)}q${f1(8 * f * s)} ${f1(-7 * s)} ${f1(16 * f * s)} ${f1(-1 * s)}q${f1(-3 * f * s)} ${f1(8 * s)} ${f1(-14 * f * s)} ${f1(6 * s)}z`;
  const neck = feed
    ? `M${f1(x + 6 * f * s)} ${f1(y - 21 * s)}C${f1(x + 14 * f * s)} ${f1(y - 15 * s)} ${f1(x + 16 * f * s)} ${f1(y - 6 * s)} ${f1(x + 11 * f * s)} ${f1(y - 1 * s)}`
    : `M${f1(x + 5 * f * s)} ${f1(y - 23 * s)}C${f1(x + 10 * f * s)} ${f1(y - 31 * s)} ${f1(x + 4 * f * s)} ${f1(y - 37 * s)} ${f1(x + 9 * f * s)} ${f1(y - 40 * s)}`;
  const bill = feed
    ? `M${f1(x + 11 * f * s)} ${f1(y - 1 * s)}l${f1(-2.5 * f * s)} ${f1(2.2 * s)}l${f1(3.8 * f * s)} ${f1(.6 * s)}z`
    : `M${f1(x + 9 * f * s)} ${f1(y - 40.5 * s)}l${f1(4.2 * f * s)} ${f1(2.2 * s)}l${f1(-1.4 * f * s)} ${f1(2 * s)}l${f1(-3.2 * f * s)} ${f1(-1.6 * s)}z`;
  const legs = `M${f1(x - 1 * f * s)} ${f1(y - 17 * s)}L${f1(x - 3 * f * s)} ${f1(y - 8 * s)}L${f1(x - 1 * f * s)} ${f1(y)}M${f1(x + 2 * f * s)} ${f1(y - 17 * s)}L${f1(x + 5 * f * s)} ${f1(y - 9 * s)}L${f1(x + .5 * f * s)} ${f1(y - 6 * s)}`;
  return { body, neck, bill, legs };
}
function llama(x, y, s = 1, flip = 1) {
  const f = flip;
  return `M${f1(x - 7 * f * s)} ${f1(y)}v${f1(-9 * s)}l${f1(-2 * f * s)} ${f1(-5 * s)}q${f1(4 * f * s)} ${f1(-2 * s)} ${f1(9 * f * s)} ${f1(-1 * s)}l${f1(2 * f * s)} ${f1(-11 * s)}l${f1(-1 * f * s)} ${f1(-4 * s)}l${f1(1.5 * f * s)} ${f1(1 * s)}l${f1(1.2 * f * s)} ${f1(-2.5 * s)}l${f1(1 * f * s)} ${f1(3 * s)}l${f1(2.8 * f * s)} ${f1(1.2 * s)}l${f1(-1 * f * s)} ${f1(2 * s)}l${f1(-2.4 * f * s)} ${f1(.6 * s)}l${f1(-.8 * f * s)} ${f1(10 * s)}v${f1(12.5 * s)}h${f1(-2 * f * s)}v${f1(-9 * s)}h${f1(-6 * f * s)}v${f1(9 * s)}z`;
}
function sailboat(x, y, s = 1, flip = 1) {
  const f = flip;
  return {
    hull: `M${f1(x - 26 * f * s)} ${f1(y)}h${f1(52 * f * s)}l${f1(-8 * f * s)} ${f1(9 * s)}h${f1(-36 * f * s)}z`,
    stripe: `M${f1(x - 23 * f * s)} ${f1(y + 3.4 * s)}h${f1(46 * f * s)}`,
    sailA: `M${f1(x + 2 * f * s)} ${f1(y - 2 * s)}V${f1(y - 46 * s)}Q${f1(x + 19 * f * s)} ${f1(y - 26 * s)} ${f1(x + 26 * f * s)} ${f1(y - 2 * s)}z`,
    sailB: `M${f1(x - 2 * f * s)} ${f1(y - 2 * s)}V${f1(y - 36 * s)}Q${f1(x - 15 * f * s)} ${f1(y - 18 * s)} ${f1(x - 20 * f * s)} ${f1(y - 2 * s)}z`,
    rig: `M${f1(x)} ${f1(y)}V${f1(y - 49 * s)}M${f1(x - 18 * f * s)} ${f1(y - 2 * s)}h${f1(44 * f * s)}`,
    flag: `M${f1(x)} ${f1(y - 49 * s)}l${f1(-10 * f * s)} ${f1(2.5 * s)}l${f1(10 * f * s)} ${f1(2.5 * s)}z`,
    wake: `M${f1(x - 30 * f * s)} ${f1(y + 10 * s)}h${f1(60 * f * s)}M${f1(x - 18 * f * s)} ${f1(y + 14 * s)}h${f1(34 * f * s)}`,
  };
}
function car50s(x, y, s = 1, flip = 1) {
  const f = flip;
  return {
    body: `M${f1(x)} ${f1(y)}h${f1(118 * f * s)}q${f1(4 * f * s)} ${f1(-11 * s)} ${f1(-8 * f * s)} ${f1(-15 * s)}h${f1(-24 * f * s)}l${f1(-10 * f * s)} ${f1(-12 * s)}h${f1(-36 * f * s)}l${f1(-12 * f * s)} ${f1(12 * s)}h${f1(-24 * f * s)}l${f1(-10 * f * s)} ${f1(-7 * s)}l${f1(-2 * f * s)} ${f1(10 * s)}q${f1(-2 * f * s)} ${f1(8 * s)} ${f1(8 * f * s)} ${f1(12 * s)}z`,
    trim: `M${f1(x + 2 * f * s)} ${f1(y - 7 * s)}h${f1(110 * f * s)}`,
    glass: `M${f1(x + 28 * f * s)} ${f1(y - 15 * s)}l${f1(10 * f * s)} ${f1(-10 * s)}h${f1(32 * f * s)}l${f1(9 * f * s)} ${f1(10 * s)}z`,
    wheels: [x + 24 * f * s, x + 94 * f * s],
    head: box(x + (f > 0 ? 114 * s : -120 * s), y - 11 * s, 6 * s, 6.5 * s),
    tail: box(x + (f > 0 ? -4 * s : -2 * s), y - 12 * s, 5 * s, 6 * s),
  };
}
function lampPost(x, y, h = 58) {
  return {
    post: `M${f1(x - 1.8)} ${f1(y)}v${f1(-h)}h3.6v${f1(h)}zM${f1(x - 5)} ${f1(y)}l2-10h6l2 10zM${f1(x - 7)} ${f1(y - h)}h14l1.5-3h-17zM${f1(x - 9)} ${f1(y - h - 16)}l9-8 9 8zM${f1(x - 1.1)} ${f1(y - h - 27)}h2.2v4h-2.2z`,
    glass: `M${f1(x - 5.2)} ${f1(y - h - 3)}l-1.8-12.5h14l-1.8 12.5z`,
    bars: `M${f1(x)} ${f1(y - h - 15.5)}v12.5M${f1(x - 3)} ${f1(y - h - 15.5)}l.8 12.5M${f1(x + 3)} ${f1(y - h - 15.5)}l-.8 12.5`,
    gx: x, gy: y - h - 9,
  };
}

/* ---------- 1. Machu Picchu (Valle Sagrado, Perú) — sun from upper left ---------- */
const andes = (() => {
  const far = land(101, 258, 128, 50, true), mid = land(103, 294, 108, 44, true), leftSlope = land(109, 344, 34, 72);
  const terraced = 'M-420 530V394q140-26 260 4t260-14 260-6 260 12 220-16V530z';
  const terrWall = i => `M${f1(106 - i * 19)} ${f1(342 + i * 20)}q135-18 278 2t264-6 180 6v14q-120-2-264 6t-278-2q-120-4-180 8z`;
  const terrTop = i => `M${f1(106 - i * 19)} ${f1(338 + i * 20)}q135-18 278 2t264-6 180 6v5.5q-120-2-264 6t-278-2q-120-4-180 8z`;
  const wingTerr = i => `M${f1(-420)} ${f1(378 + i * 18)}q170-26 320 6t190 8v11q-90-4-190-8t-320-4z`;
  const wingTop = i => `M${f1(-420)} ${f1(375 + i * 18)}q170-26 320 6t190 8v4q-90-4-190-8t-320-4z`;
  const huts = [
    [118, 314, 44, 24, 18], [168, 300, 42, 38, 22], [218, 308, 52, 30, 19],
    [278, 318, 40, 22, 16], [326, 324, 38, 20, 15], [8, 336, 34, 20, 14],
    [-88, 346, 40, 22, 16], [-196, 356, 36, 18, 13], [430, 328, 46, 26, 18],
    [514, 336, 40, 22, 16], [620, 346, 44, 22, 16], [712, 350, 36, 20, 14],
  ];
  const c1 = condor(318, 118, 1.05, -.14), c2 = condor(264, 150, .54, .12), c3 = condor(510, 132, .72, -.08), c4 = condor(-142, 146, .66, .1);
  return [
    // 0: Dawn sky gradient
    sky([0, 'skyA'], [.52, 'skyM'], [1, 'skyB']),
    // 1: 3-ring halo sun + sweeping golden sun shafts across the Sacred Valley
    p => halo(86, 134, 42, p.sun, .13, .28) + shafts([[86, 134, 170, 22, 130], [86, 134, 310, 14, 96], [86, 134, -130, 16, 110], [86, 134, 46, 18, 84]], p.sun, .09),
    // 2: Layered panoramic dawn clouds with shaded undersides & sunlit crown highlights
    p => clouds([[262, 54, 1.05], [-230, 82, 1.32], [516, 68, 1.34], [-38, 36, .74], [692, 42, .82], [118, 96, .52], [-370, 48, .78]], p.cloud, blend(p.cloud, p.skyA, .28), p.sun),
    // 3: Far jagged Cordillera Vilcabamba with sunlit flanks & snow caps
    p => path(far.d, p.far) + path(flanks(far, -1, 46), blend(p.far, p.cloud, .34)) + line(ridgeHatch(far, -1, 11), blend(p.far, p.shade, .32), 1.4, ' opacity=".5"') + path(caps(far, .34), blend(p.mist, p.sun, .18), ' opacity=".85"'),
    // 4: Mid valley peaks with faceted sunlit flanks & gouged rock hatching
    p => path(mid.d, p.mid) + path(flanks(mid, -1, 50), blend(p.mid, p.lit, .4)) + line(ridgeHatch(mid, -1, 10), blend(p.mid, p.shade, .45), 1.6, ' opacity=".55"'),
    // 5: Huayna Picchu dramatic jagged spire (shadow east mass + couloir gouge lines)
    p => path('M138 338L164 252L180 176L198 134L214 114L232 104L248 122L264 148L278 206L298 264L322 338z', p.shade)
      + path('M232 104L248 122L264 148L278 206L242 238L236 176z', blend(p.shade, p.night, .24))
      + line('M222 142l26 9M228 172l30 11M220 202l42 12M216 236l48 14M208 268l56 14M240 296l52 12M192 224l18 6M258 176l16 7M248 258l28 8', blend(p.shade, p.lit, .32), 1.9)
      + line('M234 118v24M248 148l12 36M262 214l14 44M274 268l16 42', blend(p.shade, p.night, .35), 1.4, ' opacity=".6"'),
    // 6: Huayna Picchu sunlit west planes + stepped peak temple ledges
    p => path('M138 338L164 252L180 176L198 134L214 114L232 104L224 166L202 226L214 276L218 338z', p.lit)
      + path('M180 176L198 134L204 168L188 212L172 256L164 252zM204 242L218 228L212 292L194 338H182z', blend(p.lit, p.sun, .26))
      + line('M188 168l22 7M182 204l24 8M174 242l28 8M166 278l34 9M158 310l38 8M204 138l14 4', blend(p.lit, p.sun, .52), 1.8)
      + line('M192 184l14 5M182 224l16 5M172 260l18 5M162 296l22 6', blend(p.lit, p.shade, .48), 1.5)
      + path(box(208, 108, 12, 7) + box(220, 102, 10, 6) + box(196, 124, 14, 5), blend(p.stone, p.lit, .35)),
    // 7: Soft mist ribbons weaving through the Sacred Valley chasm behind the peak
    mistBand(228, 72, [[-360, 256, 220, 12], [-96, 268, 190, 11], [54, 246, 168, 12], [290, 252, 220, 12], [540, 264, 210, 11], [154, 274, 180, 9]], .66),
    // 8: Deep panoramic Sacred Valley flanks (Urubamba canyon walls left & right)
    p => path(leftSlope.d, p.greenD)
      + path('M-420 354q160-66 310-8t148 34v180h-458z', p.greenD)
      + path('M310 340q150-54 310-22t200-18v240H310z', blend(p.greenD, p.mid, .22))
      + path('M-340 318q80-20 140 12t80 48H-340zM540 318q110-28 210 14v48H540z', blend(p.greenD, p.shade, .32), ' opacity=".65"'),
    // 9: Sunlit emerald saddle ridge cradling the citadel
    p => path('M-220 404Q40 296 290 312Q490 326 820 364V540H-220z', p.greenA)
      + line('M-160 366q90-26 190-14M180 316q80-6 150 6M420 330q110 4 210 20', blend(p.greenA, p.sun, .26), 2, ' opacity=".55"'),
    // 10: Mid forest terrace slopes + lush cloud-forest canopy puffs with sunlit arcs
    p => path('M60 356q140-54 282-36t320 26t160-6V540H60z', p.greenB)
      + path(leafy(113, x => 366 + Math.sin(x * .014) * 14, 30, 12, 21, -420, 62) + leafy(117, x => 368 + Math.cos(x * .013) * 14, 30, 12, 21, 356, 820), p.greenB)
      + line(leafyLit(113, x => 366 + Math.sin(x * .014) * 14, 30, 12, 21, -420, 62, -1) + leafyLit(117, x => 368 + Math.cos(x * .013) * 14, 30, 12, 21, 356, 820, -1), blend(p.greenB, p.sun, .32), 1.8),
    // 11: 7 stepped Inca agricultural terrace walls + ashlar stone masonry + central stairway
    p => [0, 1, 2, 3, 4, 5, 6].map(i => path(terrWall(i), p.stoneD) + line(masonry(108 - i * 18, 344 + i * 20, 480, 10, 130 + i, 26), blend(p.stoneD, p.night, .34), 1.2)).join('')
      + [0, 1, 2, 3, 4].map(i => path(wingTerr(i), blend(p.stoneD, p.greenD, .24)) + line(masonry(-410, 380 + i * 18, 420, 8, 150 + i, 18), blend(p.stoneD, p.night, .3), 1.1)).join('')
      + path('M226 338l22 140h-16l-20-140z', blend(p.stone, p.stoneD, .45))
      + line([...Array(16)].map((_, k) => `M${f1(212 + k * 1.4)} ${f1(344 + k * 8.2)}h15`).join(''), blend(p.stoneD, p.night, .45), 1.4),
    // 12: Lush mossy terrace grass caps + sunlit lips + terraced quinoa/flower flecks
    p => [0, 1, 2, 3, 4, 5, 6].map(i => path(terrTop(i), p.greenC) + line(`M${f1(108 - i * 19)} ${f1(339 + i * 20)}q135-18 278 2t264-6`, blend(p.greenC, p.sun, .34), 1.5, ' opacity=".7"')).join('')
      + [0, 1, 2, 3, 4].map(i => path(wingTop(i), blend(p.greenC, p.greenB, .28))).join('')
      + path([[142, 340], [166, 338], [262, 358], [296, 360], [344, 378], [120, 378], [88, 398], [312, 398], [-120, 378], [-240, 394], [468, 362], [534, 382]].map(([x, y]) => puff(x, y, 2)).join(''), blend(p.sun, p.lit, .35), ' opacity=".8"'),
    // 13: Winding Urubamba river glinting deep in the panoramic valley canyon
    p => path('M-420 476q150-38 290-8t310-6 330-26 310 22v18q-140-26-310-4t-330 22-310 8-290 18z', blend(p.skyA, p.cloud, .3), ' opacity=".42"')
      + line('M-340 478h48M-180 468h36M-60 472h54M340 462h62M480 456h44M660 460h58', blend(p.cloud, p.sun, .45), 1.8, ' opacity=".55"'),
    // 14: Inca stone citadel structures (sunlit walls & pitched stone/thatched gables)
    p => path(huts.map(([x, y, w, h, g]) => box(x, y, w, h) + `M${f1(x - 4)} ${f1(y)}L${f1(x + w / 2)} ${f1(y - g)}L${f1(x + w + 4)} ${f1(y)}z`).join(''), p.stone)
      + line(huts.map(([x, y, w, h]) => masonry(x + 2, y + 3, w - 4, h - 5, Math.round(x + 500), 6)).join(''), blend(p.stone, p.stoneD, .5), 1.1),
    // 15: Citadel cast shadows, roof ridge courses, recessed trapezoidal Inca doors & windows
    p => path(huts.map(([x, y, w, h, g]) => box(x + w * .56, y, w * .44, h) + `M${f1(x + w / 2)} ${f1(y - g)}L${f1(x + w + 4)} ${f1(y)}h${f1(-w * .44 - 4)}z`).join(''), p.stoneD)
      + line(huts.map(([x, y, w, , g]) => `M${f1(x - 4)} ${f1(y)}L${f1(x + w / 2)} ${f1(y - g)}`).join(''), blend(p.stone, p.sun, .45), 1.6)
      + path(huts.map(([x, y, w, h]) => trap(x + w * .28, y + h * .34, 5.4, 7.6, 10) + (w > 40 ? trap(x + w * .52, y + h * .34, 5.4, 7.6, 10) : '') + trap(x + w * .76, y + h * .44, 5, 7, h * .54)).join(''), p.night)
      + path('M178 326h14v12h-14z', blend(p.night, p.stoneD, .2)),
    // 16: Hero circular Torreón watchtower, guardhouse & carved Intihuatana hitching-post monolith
    p => path(box(44, 290, 44, 54) + 'M38 290l28-28 28 28z' + box(136, 286, 14, 18) + box(130, 298, 26, 6), p.stone)
      + path(box(68, 290, 20, 54) + 'M66 262l28 28H68z' + box(143, 286, 7, 18), p.stoneD)
      + line(masonry(46, 294, 22, 46, 177, 10) + 'M42 296q24 4 48 0M42 312q24 4 48 0M42 328q24 4 48 0', blend(p.stoneD, p.night, .35), 1.2)
      + path(trap(57, 301, 6.2, 8.6, 13) + trap(77, 301, 5.4, 7.4, 12) + trap(62, 322, 7.2, 9.6, 22), p.night)
      + line('M38 290l28-28', blend(p.stone, p.sun, .45), 1.8),
    // 17: Soaring Andean condors (hero foreground condor + distant companions)
    p => path(c1.body + c2.body + c3.body + c4.body, p.night)
      + line(c1.ruff + c2.ruff + c3.ruff + c4.ruff, blend(p.mist, p.stone, .3), 2.1, ' opacity=".9"')
      + line(birds([[158, 122, .65], [178, 114, .52], [430, 118, .62], [-72, 132, .56]]), p.night, 1.8, ' opacity=".7"'),
    // 18: Pair of Andean llamas standing calmly on the sunlit upper terrace
    p => path(llama(282, 344, .82, -1) + llama(304, 346, .66, 1) + llama(-164, 376, .74, 1) + llama(484, 356, .76, -1), p.night)
      + line('M272 344h18M296 346h14M-172 376h16M474 356h18', blend(p.greenC, p.night, .4), 1.6, ' opacity=".6"'),
    // 19: Foreground dark terraced ridge, carved megalithic stairs, agaves, ichhu grass & wildflowers
    p => path(terraced, p.night)
      + [0, 1, 2, 3, 4].map(i => path(box(34 + i * 24, 424 + i * 16, 46, 9), blend(p.stone, p.night, .52)) + path(box(34 + i * 24, 424 + i * 16, 46, 3), blend(p.stone, p.night, .32))).join('')
      + path(agave(-86, 472, 1.22, true) + agave(472, 462, 1.12) + agave(386, 496, .88) + agave(-266, 480, 1.05) + agave(668, 472, 1.18, true), blend(p.greenD, p.night, .46))
      + line(agaveLit(-86, 472, 1.22, 1) + agaveLit(472, 462, 1.12, -1) + agaveLit(386, 496, .88, -1), blend(p.greenC, p.sun, .3), 1.6)
      + line([...Array(56)].map((_, i) => { const x = -400 + i * 22; return `M${x} 494q-3-10 ${i % 2 ? 5 : -6}-18M${x + 4} 496q1-9 6-15`; }).join(''), blend(p.greenD, p.night, .28), 1.9)
      + path([[42, 482], [68, 492], [186, 488], [218, 496], [344, 484], [-146, 484], [546, 486]].map(([x, y]) => puff(x, y, 2.3)).join(''), blend(p.lit, p.sun, .45)),
  ];
})();

/* ---------- 2. Oaxaca (Sierra Madre y agaves, México) — sun from upper right ---------- */
const oaxaca = (() => {
  const sierra = land(201, 258, 108, 52, true), mesa = land(209, 298, 48, 70);
  const farHouses = [
    [-380, 314, 72, 36], [-298, 308, 66, 42], [-218, 316, 78, 34], [-128, 306, 92, 44],
    [-26, 310, 62, 38], [44, 304, 104, 46], [312, 300, 96, 48], [418, 306, 84, 44],
    [514, 310, 94, 40], [622, 304, 80, 44], [716, 312, 86, 38],
  ];
  const backRows = [[-380, 388, .72], [-270, 392, .76], [-160, 386, .74], [-40, 394, .78], [76, 388, .74], [190, 392, .76], [310, 386, .75], [430, 394, .78], [550, 388, .74], [666, 392, .76], [770, 388, .72]];
  const midRows = [[-330, 428, 1.02], [-200, 434, 1.06], [-68, 426, 1.0], [62, 436, 1.08], [196, 430, 1.02], [332, 436, 1.06], [468, 428, 1.0], [604, 434, 1.06], [736, 428, 1.02]];
  const frontAgaves = [[-280, 480, 1.38, true], [-134, 470, 1.28], [18, 484, 1.48], [178, 474, 1.3, true], [354, 482, 1.54], [526, 472, 1.34], [688, 482, 1.42, true]];
  const nopales = [[-224, 412, .95], [38, 416, .82], [382, 410, .92], [590, 416, .88], [-398, 442, 1.05], [786, 438, 1.0]];
  const lamps = [76, 146, 326, 456, -78, 566].map(x => lampPost(x, 348, 36));
  return [
    // 0: Sierra Madre sky gradient
    sky([0, 'skyA'], [.54, 'skyM'], [1, 'skyB']),
    // 1: 3-ring halo sun + diagonal golden valley sun rays
    p => halo(318, 122, 38, p.sun, .15, .34) + shafts([[318, 122, -160, 18, 118], [318, 122, -290, 14, 92], [318, 122, 72, 18, 108], [318, 122, -52, 12, 72]], p.sun, .09),
    // 2: Wide layered valley clouds with shaded undersides & warm crown bars
    p => clouds([[-260, 70, 1.3], [14, 48, 1.05], [442, 82, 1.2], [686, 44, .82], [-80, 128, .66], [234, 118, .54]], p.cloud, blend(p.cloud, p.skyM, .3), p.sun),
    // 3: Far jagged Sierra Madre del Sur ridges with sunlit eastern flanks & gouge hatching
    p => path(sierra.d, p.far) + path(flanks(sierra, 1, 48), blend(p.far, p.sun, .28)) + line(ridgeHatch(sierra, 1, 10), blend(p.far, p.night, .24), 1.4, ' opacity=".45"'),
    // 4: Monte Albán flat-topped archaeological plateau & stepped Zapotec pyramids
    p => path(mesa.d, p.mid)
      + path('M-180 282h96l8 16h-112zM-160 266h56l8 16h-72zM38 262h128l12 22H26zM64 244h76l10 18H54zM84 228h36l6 16H78zM472 272h88l10 18H462zM494 256h44l6 16h-56z', blend(p.mid, p.adobe, .34))
      + path('M102 228h16l14 56H88zM-136 266h12l8 32h-28zM510 256h12l10 34h-32z', blend(p.mid, p.earthB, .48))
      + line('M64 248h76M38 266h128M94 234h16M92 246h20M90 258h24M88 270h28', blend(p.mid, p.sun, .4), 1.2, ' opacity=".7"'),
    // 5: Rolling upper valley foothills with warm gully shadows & patchwork fields
    p => path(`M${X0} 322Q120 278 440 318T${X1} 298V540H${X0}z`, p.earthA)
      + path('M-320 316q90-18 180 6v24h-180zM360 326q120-26 240 2v26H360z', blend(p.earthA, p.earthB, .45), ' opacity=".65"')
      + line('M-220 312q140-10 240 16M390 322q120-12 230 14', blend(p.earthA, p.sun, .35), 2, ' opacity=".55"'),
    // 6: Deeper terracotta midground hill + curving dusty valley lane
    p => path(`M${X0} 354Q130 322 368 348T${X1} 334V540H${X0}z`, p.earthB)
      + path('M216 346q22 18-16 34t-38 24h28q20-14 44-28t2-30z', blend(p.earthA, p.adobe, .32), ' opacity=".7"'),
    // 7: Ornate Santo Domingo church body, Baroque pediment, twin bell towers & wing chapel
    p => path(box(170, 256, 124, 94) + box(154, 212, 30, 138) + box(280, 212, 30, 138) + box(202, 232, 60, 26) + box(158, 198, 22, 16) + box(284, 198, 22, 16) + box(-230, 286, 18, 60) + box(568, 284, 20, 62), p.adobe)
      + path(box(150, 250, 38, 6) + box(276, 250, 38, 6) + box(152, 210, 34, 5) + box(278, 210, 34, 5) + 'M198 232l34-18 34 18z', blend(p.adobe, p.wall, .45)),
    // 8: Church cast-shadow flanks, pilasters, cornices & stone carving courses
    p => path(box(208, 256, 86, 94) + box(172, 212, 12, 138) + box(296, 212, 14, 138) + box(234, 232, 28, 26) + box(171, 198, 9, 16) + box(296, 198, 10, 16), blend(p.adobe, p.terra, .38))
      + line('M186 256v92M206 256v92M258 256v92M278 256v92M154 276h156M154 316h156' + masonry(172, 260, 118, 80, 212, 14), blend(p.terra, p.night, .3), 1.3),
    // 9: Tiled church dome, ribbed cupolas & gilded crosses
    p => path(dome(194, 258, 76, 48) + dome(158, 199, 22, 17) + dome(284, 199, 22, 17) + dome(-230, 287, 18, 12) + dome(568, 285, 20, 13), p.terra)
      + line('M210 258q10-28 22-46M232 258v-48M254 258q-10-28-22-46M200 242h64M212 226h40', blend(p.terra, p.gold, .48), 1.4, ' opacity=".8"')
      + path(box(226, 200, 12, 12) + dome(226, 201, 12, 8), p.gold)
      + line(cross(232, 193, 1.3) + cross(169, 182, 1) + cross(295, 182, 1) + cross(-221, 275, .7) + cross(578, 272, .75), p.gold, 2.2),
    // 10: Hanging bronze bells inside arched belfries, arched portal, rose window & gilded bands
    p => path('M194 258h76v4h-76zM206 238h52v3h-52zM216 223h32v3h-32z', p.gold, ' opacity=".82"')
      + path(arch(216, 350, 32, 42) + arch(163, 240, 12, 20) + arch(289, 240, 12, 20) + arch(164, 274, 10, 16) + arch(290, 274, 10, 16), p.night)
      + circle(232, 276, 8.5, p.night) + circle(232, 276, 6.2, p.win)
      + line('M232 270v12M226 276h12M228 272l8 8M236 272l-8 8', p.night, 1.1)
      + path('M166 233q3-7 6 0l1 4h-8zM292 233q3-7 6 0l1 4h-8z', p.gold)
      + path(box(164, 294, 9, 14) + box(290, 294, 9, 14) + arch(223, 350, 18, 28), p.win, ' opacity=".75"'),
    // 11: Colonial ochre & cream village blocks stretching across -420..820 with barrel-tile roofs
    p => path(farHouses.map(([x, y, w, h]) => box(x, y, w, h)).join(''), p.wall)
      + path(farHouses.map(([x, y, w, h]) => box(x + w * .74, y, w * .26, h)).join(''), blend(p.wall, p.adobe, .42))
      + path(farHouses.map(([x, y, w]) => `M${f1(x - 3)} ${f1(y)}h${f1(w + 6)}l-4-9h${f1(-w + 2)}z`).join(''), p.terra)
      + line(farHouses.map(([x, y, w]) => [...Array(Math.max(3, Math.floor(w / 9)))].map((_, k) => `M${f1(x + k * 9)} ${f1(y - 8)}v8`).join('')).join(''), blend(p.terra, p.night, .3), 1.1),
    // 12: Village arched doors, glowing shuttered windows, wrought iron grilles & bougainvillea flecks
    p => path(farHouses.map(([x, y, w, h]) => box(x + 12, y + 12, 10, 15) + box(x + w - 24, y + 12, 10, 15) + arch(x + w * .44, y + h, 12, 20)).join(''), p.win)
      + line(farHouses.map(([x, y, w]) => `M${f1(x + 17)} ${f1(y + 12)}v15M${f1(x + 12)} ${f1(y + 18)}h10M${f1(x + w - 19)} ${f1(y + 12)}v15M${f1(x + w - 24)} ${f1(y + 18)}h10`).join(''), p.night, 1.1)
      + path(farHouses.map(([x, y, w], i) => i % 2 ? puff(x + 6, y + 2, 3.8) + puff(x + 12, y + 4, 3.2) + puff(x + w - 8, y + 2, 3.5) : '').join(''), blend(p.terra, p.skyM, .35)),
    // 13: Rolling agave valley soil + perspective furrowed plowing rows
    p => path(`M${X0} 382Q200 356 ${X1} 386V540H${X0}z`, p.soil)
      + [398, 412, 428, 446, 466, 486].map((y, i) => path(`M${X0} ${y}Q${180 + i * 26} ${y - 16 - i * 1.4} ${X1} ${y + 8}v${f1(3.2 + i * .5)}Q${180 + i * 26} ${y - 12 - i * 1.4} ${X0} ${y + 3.5}z`, blend(p.soil, p.earthB, .32 + i * .03))).join(''),
    // 14: Far receding row of blue-green maguey agaves
    p => path(backRows.map(([x, y, s]) => agave(x, y, s)).join(''), p.agaveA)
      + line(backRows.map(([x, y, s]) => agaveLit(x, y, s, 1)).join(''), blend(p.agaveA, p.sun, .32), 1.1),
    // 15: Tall fluted organ-pipe cacti & prickly-pear nopales with red tunas
    p => path(organCactus(34, 396, 68, 2) + organCactus(390, 392, 84, 2) + organCactus(-178, 398, 60, 1) + organCactus(542, 396, 72, 2) + organCactus(-332, 394, 54, 1) + organCactus(726, 398, 64, 2), p.cactus)
      + line('M34 334v58M390 314v74M-178 344v50M542 330v62', blend(p.cactus, p.sun, .26), 1.4)
      + path(nopales.map(a => nopal(...a).pads).join(''), p.cactus)
      + path(nopales.map(a => nopal(...a).tunas).join(''), blend(p.terra, p.gold, .25)),
    // 16: Distant birds & glowing colonial street lanterns lining the church terrace
    p => line(birds([[94, 124, .9], [126, 112, .68], [156, 132, .75], [472, 116, .82], [-108, 126, .74]]), p.night, 2)
      + lamps.map(l => halo(l.gx, l.gy, 4.5, p.gold, .16, .34)).join('')
      + path(lamps.map(l => l.post).join(''), p.night)
      + path(lamps.map(l => l.glass).join(''), p.win),
    // 17: Midground row of lush spiked maguey agaves
    p => path(midRows.map(([x, y, s]) => agave(x, y, s)).join(''), blend(p.agaveA, p.agaveB, .48))
      + line(midRows.map(([x, y, s]) => agaveLit(x, y, s, 1)).join(''), blend(p.agaveA, p.sun, .38), 1.4),
    // 18: Hero foreground maguey agaves with dramatic serrated blades, dark cores & sunlit ribs
    p => path(frontAgaves.map(([x, y, s, sp]) => agave(x, y, s, sp)).join(''), p.agaveB)
      + path(frontAgaves.map(([x, y, s]) => agave(x, y + 3, s * .62)).join(''), blend(p.agaveB, p.night, .35))
      + line(frontAgaves.map(([x, y, s]) => agaveLit(x, y, s, 1)).join(''), blend(p.agaveB, p.sun, .44), 1.8),
    // 19: Deep foreground stone terrace, nopal edge silhouettes & warm scattered wildflower dots
    p => path(`M${X0} 490q240-22 520 8t720-14v60H${X0}z`, p.night)
      + path(nopal(-36, 502, .9).pads + nopal(434, 498, .95).pads, p.night)
      + path([[-196, 488], [-64, 492], [116, 488], [268, 494], [492, 488], [628, 492]].map(([x, y]) => puff(x, y, 2.3)).join(''), blend(p.gold, p.terra, .35)),
  ];
})();

/* ---------- 3. Cartagena de Indias (Muralla y Caribe, Colombia) — sun from upper right ---------- */
const cartagena = (() => {
  const houses = [
    { x: -392, w: 72, h: 118, c: 'h4' }, { x: -320, w: 72, h: 128, c: 'h2' }, { x: -248, w: 66, h: 110, c: 'h3' },
    { x: -182, w: 78, h: 136, c: 'h1' }, { x: -104, w: 70, h: 114, c: 'h4' }, { x: -34, w: 66, h: 130, c: 'h2' },
    { x: 32, w: 80, h: 142, c: 'h3' }, { x: 112, w: 74, h: 120, c: 'h1' }, { x: 186, w: 68, h: 138, c: 'h4' },
    { x: 254, w: 78, h: 116, c: 'h2' }, { x: 332, w: 72, h: 134, c: 'h3' }, { x: 404, w: 80, h: 122, c: 'h1' },
    { x: 484, w: 74, h: 130, c: 'h4' }, { x: 558, w: 82, h: 114, c: 'h2' }, { x: 640, w: 86, h: 132, c: 'h3' },
    { x: 726, w: 94, h: 120, c: 'h1' },
  ];
  const B = 314;
  const palms = [
    palm(-26, 444, 178, -26), palm(376, 464, 208, -38), palm(442, 458, 148, 28),
    palm(-210, 452, 166, 26), palm(-330, 460, 192, -18), palm(598, 454, 184, -28), palm(714, 460, 158, 24),
  ];
  const sb1 = sailboat(154, 392, 1.0, 1), sb2 = sailboat(-112, 376, .62, -1), sb3 = sailboat(508, 382, .72, 1);
  const wallLamps = [-284, -148, -16, 134, 272, 412, 558, 692].map(x => lampPost(x, 304, 28));
  const houseBlock = hue => p => {
    const sub = houses.filter(h => h.c === hue);
    return path(sub.map(h => box(h.x, B - h.h, h.w, h.h)).join(''), p[hue])
      + path(sub.map(h => box(h.x, B - h.h, 8, h.h)).join(''), blend(p[hue], p.timber, .2))
      + path(sub.map(h => box(h.x - 1, B - h.h - 2, h.w + 2, 5) + box(h.x, B - h.h + 52, h.w, 3.5)).join(''), blend(p[hue], p.cloud, .36));
  };
  return [
    // 0: Vibrant Caribbean sky gradient
    sky([0, 'skyA'], [.58, 'skyM'], [1, 'skyB']),
    // 1: 3-ring halo Caribbean sun + gentle coastal sun shafts
    p => halo(330, 104, 32, p.sun, .17, .38) + shafts([[330, 104, -140, 16, 108], [330, 104, -260, 12, 82], [330, 104, 62, 16, 98]], p.sun, .08),
    // 2: Trade-wind layered puffy clouds with shaded undersides & warm highlights
    p => clouds([[-220, 62, 1.32], [36, 42, 1.06], [460, 64, 1.18], [-34, 118, .66], [692, 48, .82], [-370, 92, .78], [218, 86, .52]], p.cloud, blend(p.cloud, p.skyA, .24), p.sun),
    // 3: Distant misty Caribbean headland & horizon island silhouette
    p => path(`M${X0} 288Q-110 256 160 280T540 264T${X1} 276V356H${X0}z`, blend(p.seaA, p.skyA, .52))
      + line('M-260 270q80-8 160 2M460 270q90-10 180 4', blend(p.cloud, p.skyA, .28), 1.6, ' opacity=".5"'),
    // 4: Colonial stepped street facades — coral h1
    houseBlock('h1'),
    // 5: Colonial stepped street facades — marigold h2
    houseBlock('h2'),
    // 6: Colonial cream h3 + grand Cartagena golden-domed Cathedral bell tower & cupola
    p => houseBlock('h3')(p)
      + path(box(196, 152, 40, 162) + box(200, 134, 32, 20) + box(192, 184, 48, 5) + box(194, 150, 44, 5), p.h3)
      + path(box(196, 152, 9, 162) + box(200, 134, 7, 20), blend(p.h3, p.timber, .18))
      + path(dome(198, 135, 36, 26), p.h2)
      + line('M207 135q4-15 9-25M216 135v-26M225 135q-4-15-9-25M200 123h32', blend(p.h2, p.sun, .45), 1.3)
      + line(cross(216, 108, 1.15), p.sun, 2)
      + path(arch(210, 174, 12, 18) + 'M213 167q3-6 6 0l1 4h-8z', p.timber),
    // 7: Colonial cerulean h4 facades
    houseBlock('h4'),
    // 8: Terracotta barrel-tile roofs with shadow slopes, ridge courses & chimneys
    p => path(houses.map(h => `M${f1(h.x - 4)} ${f1(B - h.h)}L${f1(h.x + h.w * .45)} ${f1(B - h.h - 21)}L${f1(h.x + h.w + 4)} ${f1(B - h.h)}z`).join(''), p.roof)
      + path(houses.map(h => `M${f1(h.x - 4)} ${f1(B - h.h)}L${f1(h.x + h.w * .45)} ${f1(B - h.h - 21)}L${f1(h.x + h.w * .36)} ${f1(B - h.h)}z`).join(''), blend(p.roof, p.timber, .28))
      + line(houses.map(h => [...Array(Math.max(4, Math.floor(h.w / 10)))].map((_, k) => `M${f1(h.x + k * 10)} ${f1(B - h.h - 1)}l${f1(h.w * .45 - k * 10) * .36} -8`).join('')).join(''), blend(p.roof, p.h2, .35), 1.2, ' opacity=".7"')
      + path(houses.filter((_, i) => i % 3 === 1).map(h => box(h.x + h.w * .74, B - h.h - 24, 9, 16) + box(h.x + h.w * .74 - 1.5, B - h.h - 26, 12, 3)).join(''), p.h3),
    // 9: Carved wooden colonial balconies, turned balusters, bracket corbels & trailing bougainvillea!
    p => path(houses.map(h => box(h.x + 6, B - h.h + 44, h.w - 12, 5.5) + box(h.x + 10, B - h.h + 49, 4, 6) + box(h.x + h.w - 14, B - h.h + 49, 4, 6)).join(''), p.timber)
      + line(houses.map(h => `M${f1(h.x + 7)} ${f1(B - h.h + 33)}h${f1(h.w - 14)}` + [...Array(Math.floor((h.w - 14) / 6))].map((_, k) => `M${f1(h.x + 9 + k * 6)} ${f1(B - h.h + 33)}v11`).join('')).join(''), p.timber, 1.4)
      + path(houses.map((h, i) => i % 2 === 0 ? puff(h.x + 10, B - h.h + 41, 4.4) + puff(h.x + 17, B - h.h + 44, 3.8) + puff(h.x + 14, B - h.h + 50, 3.2) + puff(h.x + h.w - 12, B - h.h + 42, 4.1) + puff(h.x + h.w - 8, B - h.h + 49, 3.2) : puff(h.x + h.w * .5, B - h.h + 42, 3.6)).join(''), p.h1)
      + path(houses.filter((_, i) => i % 2 === 0).map(h => puff(h.x + 12, B - h.h + 43, 1.8) + puff(h.x + h.w - 10, B - h.h + 43, 1.7)).join(''), p.cloud, ' opacity=".7"'),
    // 10: Louvered wooden shutters, paneled arched doorways & glowing warm windows
    p => path(houses.map(h => box(h.x + 12, B - h.h + 15, 16, 26) + box(h.x + h.w - 28, B - h.h + 15, 16, 26) + arch(h.x + h.w * .4, B - 12, 16, 30)).join(''), p.timber)
      + path(houses.map(h => box(h.x + 15, B - h.h + 17, 10, 22) + box(h.x + h.w - 25, B - h.h + 17, 10, 22) + box(h.x + h.w * .4 + 3, B - 36, 10, 14)).join(''), p.win)
      + line(houses.map(h => `M${f1(h.x + 20)} ${f1(B - h.h + 17)}v22M${f1(h.x + h.w - 20)} ${f1(B - h.h + 17)}v22M${f1(h.x + 15)} ${f1(B - h.h + 25)}h10M${f1(h.x + h.w - 25)} ${f1(B - h.h + 25)}h10`).join(''), p.timber, 1.1)
      + path(box(209, 200, 14, 24) + box(209, 242, 14, 24), p.win),
    // 11: La Muralla / San Felipe stone fortress ramparts & iconic garita watch sentry box
    p => path(`M${X0} 302H${X1}V362H${X0}z`, p.stone)
      + path([-360, -240, -120, 0, 140, 260, 380, 500, 620, 740].map(x => box(x, 294, 46, 10)).join(''), p.stone)
      + path(box(64, 272, 34, 62) + 'M58 334h46l-6 10H64z' + dome(62, 273, 38, 21) + box(490, 276, 30, 58) + dome(488, 277, 34, 18), p.stone)
      + path(box(86, 272, 12, 62) + box(508, 276, 12, 58) + `M${X0} 342H${X1}V362H${X0}z`, p.stoneD)
      + path(box(78, 282, 6, 14) + box(501, 286, 5, 12) + box(-56, 300, 18, 6) + box(210, 300, 18, 6), p.night),
    // 12: Fortress ashlar masonry coursing, sunlit coping, mossy drips & warm wall lanterns
    p => line(masonry(-410, 308, 1220, 34, 319, 84), blend(p.stone, p.stoneD, .48), 1.4)
      + path(`M${X0} 301H${X1}v3.5H${X0}z`, blend(p.stone, p.sun, .34))
      + path([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => box(-380 + i * 116, 316, 42, 18)).join(''), blend(p.stone, p.sun, .22), ' opacity=".42"')
      + wallLamps.map(l => halo(l.gx, l.gy, 4, p.win, .18, .38)).join('')
      + path(wallLamps.map(l => l.post).join(''), p.timber)
      + path(wallLamps.map(l => l.glass).join(''), p.win),
    // 13: Turquoise Caribbean sea gradient + bank shadow band
    (p, id) => grad(id, [[0, p.seaA], [.52, p.seaB], [1, p.seaC]], u => `<rect x="${X0}" y="358" width="${X1 - X0}" height="186" fill="${u}"/>`)
      + path(`M${X0} 358H${X1}v5H${X0}z`, blend(p.seaC, p.night, .42)),
    // 14: Shimmering golden sun reflection track across Caribbean swells
    p => path([[368, 286, 68], [376, 272, 96], [386, 290, 74], [398, 276, 92], [412, 296, 68], [426, 288, 56], [442, 304, 42], [456, 310, 28]].map(([y, x, w]) => bar(x, y, w, 4)).join(''), p.sun, ' opacity=".8"')
      + path([[372, 256, 16], [382, 382, 18], [404, 386, 14], [418, 268, 12]].map(([y, x, w]) => bar(x, y, w, 2.6)).join(''), p.foam, ' opacity=".65"'),
    // 15: Rolling wave crests & horizontal sea ripple lines
    p => line(ripples(307, 366, 488, 86, 14, 68), p.foam, 1.9, ' opacity=".58"')
      + line(ripples(311, 372, 474, 48, 18, 54), blend(p.seaA, p.seaC, .5), 1.8, ' opacity=".55"'),
    // 16: Hero white sailboat & two distant Caribbean sailboats with wake lines
    p => [sb1, sb2, sb3].map(s => path(s.hull, p.timber) + line(s.stripe, p.h1, 2.2) + path(s.sailA + s.sailB, p.cloud) + path(s.flag, p.h1) + line(s.rig, p.timber, 2) + line(s.wake, p.foam, 1.8, ' opacity=".75"')).join(''),
    // 17: Soaring Caribbean pelicans & gulls wheeling in the trade wind
    p => line(birds([[38, 118, .92], [82, 104, .78], [146, 94, .82], [282, 142, .65], [-92, 134, .85], [472, 112, .76], [568, 126, .68]]), p.night, 2.1),
    // 18: Graceful swaying coastal palms with curved ringed trunks, coconuts & feathered fronds
    p => path(palms.map(m => m.trunk).join(''), p.timber)
      + line(palms.map(m => m.rings).join(''), blend(p.timber, p.stone, .38), 1.2)
      + path(palms.map(m => m.fronds).join(''), p.palm)
      + path(palms.map(m => m.nuts).join(''), blend(p.timber, p.stoneD, .25))
      + line(palms.map(m => m.ribs).join(''), blend(p.palm, p.sun, .3), 1.3),
    // 19: Foreground dark cobblestone promenade, iron balustrade posts & tropical coastal foliage
    p => path(`M${X0} 472q260-14 580 8t660-10v72H${X0}z`, p.night)
      + line(`M${X0} 462Q200 450 ${X1} 464`, blend(p.stone, p.night, .35), 2.8)
      + line([...Array(54)].map((_, i) => `M${-410 + i * 23} ${f1(463 + Math.sin(i * .22) * 3)}v11`).join(''), blend(p.stone, p.night, .42), 2)
      + line([...Array(48)].map((_, i) => `M${-395 + i * 25} ${f1(486 + i % 3 * 5)}q8-3 16 0`).join(''), blend(p.stone, p.night, .62), 1.6, ' opacity=".75"')
      + path([[22, 482], [54, 488], [344, 484], [362, 488], [-152, 482], [526, 484]].map(([x, y]) => puff(x, y, 2.8)).join(''), p.h1, ' opacity=".85"'),
  ];
})();

/* ---------- 4. Torres del Paine (Glaciar y pampa, Chile y Argentina) — sun from upper left ---------- */
const patagonia = (() => {
  const back = land(409, 276, 82, 58, true), fjord = land(413, 298, 52, 68, true), steppes = land(401, 444, 34, 92);
  const towers = 'M-160 330L-96 276L-44 294L12 246L54 272L92 146L116 106L138 148L152 198L178 134L198 76L216 122L236 186L262 128L280 94L304 166L334 242L388 228L442 268L504 244L568 330z';
  const towersLit = 'M-96 276L-44 294L-62 330H-118zM12 246L54 272L92 146L116 106L110 198L72 288L24 330H-14zM152 198L178 134L198 76L196 178L172 252L152 292zM236 186L262 128L280 94L278 188L252 262L236 312zM442 268L504 244L492 330H432z';
  const snowCaps = 'M116 106L94 148L108 164L124 148L138 148zM198 76L178 134L194 152L208 132L216 122zM280 94L262 134L278 152L296 132L304 166zM12 246L-12 272L10 282L28 272L54 272zM504 244L482 268L498 276L516 266L534 276z';
  const lenga = (x, y, s = 1) => ({
    trunk: `M${f1(x)} ${f1(y)}Q${f1(x + 6 * s)} ${f1(y - 18 * s)} ${f1(x + 22 * s)} ${f1(y - 28 * s)}L${f1(x + 26 * s)} ${f1(y - 26 * s)}Q${f1(x + 12 * s)} ${f1(y - 16 * s)} ${f1(x + 5 * s)} ${f1(y)}z`,
    crown: puff(x + 18 * s, y - 28 * s, 11 * s) + puff(x + 31 * s, y - 26 * s, 10 * s) + puff(x + 42 * s, y - 22 * s, 8 * s) + puff(x + 28 * s, y - 35 * s, 8 * s),
    lit: arc(x + 18 * s, y - 28 * s, 11 * s, -1) + arc(x + 28 * s, y - 35 * s, 8 * s, -1),
  });
  const lupine = (x, y, h = 16) => `M${f1(x)} ${f1(y)}v${f1(-h)}` + [0, 1, 2, 3].map(k => puff(x + (k % 2 ? 1.8 : -1.8), y - h + k * 3.4, 2.5 - k * .2)).join('');
  const lt1 = lenga(-22, 456, 1.05), lt2 = lenga(338, 452, 1.25), lt3 = lenga(-228, 452, 1.15), lt4 = lenga(528, 454, 1.18), lt5 = lenga(670, 448, .92);
  const lupPts = [[-320, 480], [-256, 486], [-186, 482], [-108, 488], [-44, 480], [22, 486], [56, 492], [316, 490], [348, 482], [392, 488], [462, 480], [546, 488], [628, 482], [724, 486]];
  const c1 = condor(322, 134, .68, -.16);
  return [
    // 0: Sub-antarctic crisp sky gradient
    sky([0, 'skyA'], [.6, 'skyM'], [1, 'skyB']),
    // 1: 3-ring halo sun + glacial sun shafts raking behind the granite spires
    p => halo(102, 124, 30, p.sun, .18, .4) + shafts([[102, 124, 190, 16, 124], [102, 124, 320, 12, 88], [102, 124, -120, 14, 98]], p.sun, .09),
    // 2: Iconic Patagonian lenticular wave clouds with shaded undersides & windswept wisps
    p => path(bar(182, 54, 192, 13) + bar(218, 43, 120, 10) + bar(244, 35, 68, 7) + bar(-170, 78, 178, 13) + bar(-132, 68, 102, 9) + bar(492, 70, 196, 13) + bar(536, 60, 108, 9) + bar(34, 174, 126, 9) + bar(-350, 118, 140, 10) + bar(694, 112, 120, 9), p.cloud)
      + path(bar(198, 63, 158, 5) + bar(-152, 87, 142, 5) + bar(510, 79, 160, 5) + bar(48, 180, 96, 3.6), blend(p.cloud, p.skyA, .26))
      + line('M162 46h42M374 62h38M-196 74h34M464 66h40', p.snow, 1.4, ' opacity=".6"'),
    // 3: Layered receding Andean fjords & snow-capped distant ranges
    p => path(back.d, p.far) + path(flanks(back, -1, 38), blend(p.far, p.cloud, .34)) + path(caps(back, .34), p.snow, ' opacity=".82"')
      + path(fjord.d, blend(p.far, p.rockD, .32)) + path(flanks(fjord, -1, 28), blend(p.far, p.ice, .32)),
    // 4: Granite horns of Torres del Paine (deep blue-slate shadow rock + fracture hatching)
    p => path(towers, p.rockD)
      + path('M198 76L216 122L236 186L208 264L196 178zM280 94L304 166L334 242L292 292L278 188z', blend(p.rockD, p.night, .28))
      + line('M118 172l14 78M206 142l16 102M286 154l18 96M68 258l22 44M224 196l12 68M306 206l14 62', blend(p.rockD, p.ice, .32), 1.9)
      + line('M124 156l6 24M212 126l8 30M294 142l8 28', blend(p.rockD, p.night, .4), 1.4),
    // 5: Sunlit rose-granite rock faces catching crisp alpenglow
    p => path(towersLit, p.rockL)
      + line('M94 186l8 58M182 146l8 70M264 146l10 64M24 268l10 42', blend(p.rockL, p.snow, .48), 1.8)
      + line('M88 212l12 46M174 176l12 52M256 172l12 48', blend(p.rockL, p.rockD, .45), 1.4),
    // 6: Streaked snowfields, couloir chutes & glacial cirque caps
    p => path(snowCaps, p.snow)
      + path('M116 106l12 24 10 18-14-4zM198 76l10 28 8 16-12-4zM280 94l12 24 12 46-18-28zM190 156l8 46-14 34 6-42zM272 162l8 44-12 36 4-40zM108 168l6 38-10 34 4-36z', blend(p.snow, p.far, .34)),
    // 7: Sweeping valley glacier tongue with stepped blue crevasse ridges
    p => path(`M${X0} 336Q-160 282 44 302T330 294T${X1} 314V352H${X0}z`, p.ice)
      + path('M-220 314h200v12h-200zM40 306h168v14H40zM260 308h188v10H260zM520 314h190v10H520z', p.snow, ' opacity=".72"')
      + line('M-160 322h64M92 320h52M312 318h48M168 328h40M568 324h56', blend(p.ice, p.rockD, .42), 1.6),
    // 8: Turquoise glacial lake (Lago Pehoé) gradient + bank shadow line
    (p, id) => grad(id, [[0, p.lakeA], [.48, p.lakeB], [1, p.lakeC]], u => `<rect x="${X0}" y="330" width="${X1 - X0}" height="212" fill="${u}"/>`)
      + path(`M${X0} 330H${X1}v5H${X0}z`, blend(p.lakeC, p.night, .42)),
    // 9: Crisp mirrored mountain & cloud reflection in Lago Pehoé with sliced ripple gaps
    p => path('M92 330L116 426L138 330zM178 330L198 448L216 330zM262 330L280 434L304 330zM442 330L504 398L546 330zM12 330L-12 374L54 330z', p.rockL, ' opacity=".28"')
      + path('M102 330L116 394L126 330zM186 330L198 416L208 330zM270 330L280 400L292 330z', p.snow, ' opacity=".26"')
      + path(bar(186, 408, 134, 6) + bar(-140, 398, 118, 6) + bar(480, 412, 126, 6), p.cloud, ' opacity=".2"'),
    // 10: Floating sculpted blue-white glacial icebergs & brash ice flecks
    p => path('M10 374l20-14 24 7 9 11H4zM264 392l28-20 34 9 11 15h-80zM-184 384l34-18 30 20zM526 382l26-16 28 8 10 12h-70z', p.snow)
      + path('M16 378h44l-4 7H18zM274 396h60l-8 11h-48zM-176 386h52l-6 7h-42zM534 386h52l-6 7h-42z', p.ice),
    // 11: Sun glint bars & crisp wind-streaked lake ripples
    p => path([[342, 74, 58], [352, 60, 82], [364, 78, 52], [378, 64, 72], [394, 82, 46]].map(([y, x, w]) => bar(x, y, w, 3.2)).join(''), p.sun, ' opacity=".6"')
      + line(ripples(411, 340, 466, 78, 14, 72), blend(p.lakeA, p.snow, .58), 1.7, ' opacity=".6"'),
    // 12: Rolling golden Patagonian steppe banks across full panorama
    p => path(steppes.d, p.steppe)
      + line('M-340 434q120-14 240 4M320 436q140-16 280 4', blend(p.steppe, p.sun, .38), 2.2, ' opacity=".65"'),
    // 13: Closer rocky shore bank & glacial erratic boulders
    p => path(`M${X0} 446Q-180 412 -10 448T420 438T${X1} 426V550H${X0}z`, p.steppe)
      + path('M-88 456l20-18 28 4 14 16zM386 452l24-18 26 6 16 14z', blend(p.rockD, p.steppe, .28))
      + path('M-88 456l20-18 8 18zM386 452l24-18 4 18z', blend(p.rockL, p.snow, .3)),
    // 14: Iconic wind-bent Patagonian lenga trees sculpted by fierce westerly winds
    p => path([lt1, lt2, lt3, lt4, lt5].map(t => t.trunk).join(''), p.night)
      + path([lt1, lt2, lt3, lt4, lt5].map(t => t.crown).join(''), p.wood)
      + line([lt1, lt2, lt3, lt4, lt5].map(t => t.lit).join(''), blend(p.wood, p.sun, .36), 1.8),
    // 15: Winding wooden boardwalk trail crossing the golden steppe
    p => path('M174 494q-12-28 8-50t-4-28h12q14 14-2 36t4 42z', blend(p.wood, p.steppe, .32))
      + line([...Array(12)].map((_, k) => `M${f1(176 + Math.sin(k * .7) * 5)} ${f1(486 - k * 6)}h12`).join(''), blend(p.wood, p.night, .35), 1.3),
    // 16: Wind-combed golden coirón steppe tussock grass tufts
    p => line([...Array(56)].map((_, i) => { const x = -400 + i * 22; return `M${x} ${f1(460 + i % 3 * 5)}q${f1(4 + i % 3 * 2)} -10 ${f1(9 + i % 2 * 4)} -16M${x + 6} ${f1(464 + i % 3 * 5)}q4 -8 9 -12`; }).join(''), blend(p.steppe, p.sun, .46), 1.8),
    // 17: Soaring condor & V-wedge of Patagonian cauquenes geese
    p => path(c1.body, p.night) + line(c1.ruff, blend(p.snow, p.cloud, .3), 1.8)
      + line(birds([[342, 168, .82], [362, 178, .66], [382, 186, .56], [-86, 154, .74], [-62, 164, .6]]), p.night, 2),
    // 18: Wild violet-blue & rose lupine flower spires along both flanks
    p => line(lupPts.map(([x, y], i) => lupine(x, y, 16 + i % 3 * 4)).join(''), p.wood, 1.3)
      + path(lupPts.filter((_, i) => i % 2 === 0).map(([x, y], i) => lupine(x, y, 16 + i % 2 * 5).split('M').slice(2).map(s => 'M' + s).join('')).join(''), blend(p.far, p.rockL, .42))
      + path(lupPts.filter((_, i) => i % 2 === 1).map(([x, y], i) => lupine(x, y, 15 + i % 3 * 4).split('M').slice(2).map(s => 'M' + s).join('')).join(''), blend(p.lakeA, p.snow, .36)),
    // 19: Deep foreground windswept ridge, dark jagged rocks & bold grass blades
    p => path(`M${X0} 478q280-22 560 12t680-16v74H${X0}z`, p.night)
      + path('M-94 480l28-26 38 4 24 24zM410 482l34-28 32 6 24 24z', blend(p.night, p.rockD, .35))
      + line([...Array(34)].map((_, i) => { const x = -380 + i * 36; return `M${x} 494q6-12 14-18M${x + 10} 496q5-10 11-15`; }).join(''), p.night, 2.2),
  ];
})();

/* ---------- 5. Salar de Uyuni (Espejo del cielo, Bolivia) — sun low center ---------- */
const uyuni = (() => {
  // True 1-point perspective hexagonal salt polygon grid receding to horizon y=288
  let hexes = '', hexShadow = '';
  for (let row = 0; row < 6; row++) {
    const t = Math.pow((row + .6) / 6, 1.9);
    const y = 294 + t * 198, s = 22 + t * 110, ry = s * .22, n = Math.ceil((X1 - X0) / s) + 3;
    for (let i = -1; i < n; i++) {
      const cx = X0 + i * s + (row % 2 ? s / 2 : 0);
      hexes += `M${f1(cx)} ${f1(y - ry)}L${f1(cx + s * .5)} ${f1(y)}L${f1(cx + s * .5)} ${f1(y + ry)}L${f1(cx)} ${f1(y + ry * 2)}L${f1(cx - s * .5)} ${f1(y + ry)}L${f1(cx - s * .5)} ${f1(y)}z`;
      hexShadow += `M${f1(cx - s * .46)} ${f1(y + ry + 1.5)}L${f1(cx)} ${f1(y + ry * 2 + 1.5)}L${f1(cx + s * .46)} ${f1(y + ry + 1.5)}`;
    }
  }
  const volcano = 'M-84 288L58 258L124 210L168 192L192 197L218 195L268 232L348 268L492 288z';
  const volcanoRef = 'M-84 288L58 318L124 366L168 384L192 379L218 381L268 344L348 308L492 288z';
  const stars = [[-360, 28, 3.2], [-242, 62, 2.5], [-146, 22, 3.0], [-48, 42, 3.4], [28, 72, 2.2], [84, 30, 3.4], [148, 56, 2.4], [268, 44, 2.5], [306, 24, 3.2], [362, 56, 2.8], [468, 32, 3.0], [548, 48, 2.8], [676, 26, 3.2], [752, 64, 2.4]];
  const flWading = [
    [118, 412, .94, 1, false], [156, 426, .82, -1, true], [238, 416, .92, -1, false],
    [274, 434, .76, 1, true], [-58, 422, .88, 1, false], [476, 426, .9, -1, true],
  ].map(([x, y, s, fl, fd]) => ({ x, y, s, fl, fd, f: flamingo(x, y, s, fl, fd) }));
  const flFlying = [
    [42, 206, .72], [70, 196, .66], [98, 202, .62], [126, 194, .56], [282, 186, .58], [312, 194, .64],
  ];
  return [
    // 0: High-altitude twilight sky gradient
    sky([0, 'skyA'], [.5, 'skyM'], [1, 'skyB']),
    // 1: 3-ring halo low sun + delicate radiating horizon alpenglow
    p => halo(200, 228, 42, p.sun, .17, .38) + shafts([[200, 228, -220, 20, 140], [200, 228, 220, 20, 140], [200, 228, 0, 26, 160]], p.sun, .07),
    // 2: Sweeping perspective altiplano dusk clouds fanning toward the horizon
    p => clouds([[-210, 66, 1.38], [134, 48, 1.18], [462, 78, 1.28], [-44, 142, .92], [286, 138, .86], [-370, 128, 1.05], [696, 114, .95]], p.cloud, blend(p.cloud, p.skyA, .28), p.sun),
    // 3: Subtle crisp twilight stars & Venus glint in upper sky
    p => path(stars.map(([x, y, r]) => spark(x, y, r)).join(''), p.salt, ' opacity=".78"')
      + path(stars.filter((_, i) => i % 2 === 0).map(([x, y]) => puff(x + 28, y + 18, 1.2)).join(''), p.salt, ' opacity=".6"')
      + path('M-164 42a16 16 0 1 0 12 24a14 14 0 1 1-12-24z', p.salt, ' opacity=".8"'),
    // 4: Distant razor-flat Andean rim & volcanic foothills
    p => path(`M${X0} 288L-320 272L-210 264L-110 278L460 272L620 262L740 274L${X1} 288z`, p.far)
      + path('M-210 264l-42 24h28zM620 262l-38 26h26z', blend(p.far, p.skyB, .28)),
    // 5: Majestic Tunupa volcano cone with ribbed lava gullies, crater notch & sunlit flank
    p => path(volcano, p.volc)
      + path('M124 210L168 192L192 197L186 248L108 288H58z', blend(p.volc, p.skyB, .32))
      + line('M168 202l-26 68M188 208l-14 68M212 206l28 66M236 220l54 58', blend(p.volc, p.salt, .26), 1.4, ' opacity=".5"')
      + path('M168 192L152 214L174 224L194 214L218 195L192 197z', p.salt, ' opacity=".86"'),
    // 6: Vast mirror sky gradient (exact inverted sky reflection!)
    (p, id) => grad(id, [[0, p.skyB], [.5, p.skyM], [1, p.skyA]], u => `<rect x="${X0}" y="288" width="${X1 - X0}" height="252" fill="${u}"/>`),
    // 7: Inverted sun reflection halo & shimmering horizon reflection path
    p => halo(200, 348, 38, p.sun, .14, .28)
      + path([[298, 162, 76], [308, 150, 100], [320, 166, 68], [334, 154, 92], [350, 170, 60], [368, 176, 48]].map(([y, x, w]) => bar(x, y, w, 3.6)).join(''), p.sun, ' opacity=".58"'),
    // 8: Inverted altiplano clouds & inverted twinkling stars across the mirror floor
    p => path(bar(-150, 422, 134, 10) + bar(158, 442, 144, 9) + bar(482, 412, 128, 10) + bar(-28, 388, 104, 8) + bar(300, 380, 114, 8) + bar(-340, 396, 118, 9) + bar(680, 398, 110, 9), p.cloud, ' opacity=".34"')
      + path(stars.slice(0, 10).map(([x, y, r]) => spark(x, 576 - y - 50, r * .8)).join(''), p.salt, ' opacity=".32"'),
    // 9: Inverted Tunupa volcano reflection & rim reflection sliced by water gaps
    p => path(volcanoRef, p.volc, ' opacity=".32"')
      + path('M168 384L152 362L174 352L194 362L218 381L192 379z', p.salt, ' opacity=".22"')
      + path(`M${X0} 288L-320 304L-210 312L-110 298L460 304L620 314L740 302L${X1} 288z`, p.far, ' opacity=".26"'),
    // 10: Razor-sharp glowing horizon line & delicate mist shimmer
    p => path(`M${X0} 286.8H${X1}v2.4H${X0}z`, p.salt, ' opacity=".88"')
      + path(`M${X0} 289.2H${X1}v4H${X0}z`, p.sun, ' opacity=".18"'),
    // 11: Crisp hexagonal salt-flat crust lines in true 1-point perspective
    p => line(hexes, p.salt, 1.55, ' opacity=".56"'),
    // 12: Subtle darker raised salt-ridge shadow bevels giving 3D woodblock texture
    p => line(hexShadow, blend(p.volc, p.skyM, .45), 1.35, ' opacity=".38"'),
    // 13: Lone cactus-studded Isla Incahuasi (panoramic wings) + hero mid-right rocky outcrop with cardón cacti!
    p => path('M492 288l28-34 38-10 42 16 28 28zM-288 288l22-24 32-8 30 12 20 20zM322 288l16-18 24-6 24 10 14 14z', p.volc)
      + path('M492 288l28 22 38 7 42-11 28-18zM-288 288l22 16 32 5 30-8 20-13zM322 288l16 12 24 4 24-7 14-9z', p.volc, ' opacity=".28"')
      + path(organCactus(544, 248, 30, 2) + organCactus(566, 250, 24, 1) + organCactus(586, 256, 22, 2) + organCactus(352, 266, 26, 2) + organCactus(370, 270, 18, 1) + organCactus(-234, 260, 22, 2), p.night),
    // 14: Inverted cactus & rock reflections subtly mirrored beneath the islands
    p => path(organCactus(544, 248, 24, 2), p.night, ' opacity=".2" transform="translate(0 576) scale(1 -1)"')
      + path(organCactus(352, 266, 20, 2), p.night, ' opacity=".2" transform="translate(0 576) scale(1 -1)"')
      + path(organCactus(-234, 260, 18, 2), p.night, ' opacity=".2" transform="translate(0 576) scale(1 -1)"'),
    // 15: Solitary llama silhouette & traveler crossing the endless mirror
    p => path(llama(228, 304, .78, 1) + 'M252 304v-11h4v11z' + puff(254, 291, 2.4), p.night)
      + path(llama(228, 304, .68, 1), p.night, ' opacity=".24" transform="translate(0 608) scale(1 -1)"'),
    // 16: Delicate flock of rosy Andean flamingos flying across the sunset disk
    p => line(flFlying.map(([x, y, s]) => `M${f1(x - 10 * s)} ${f1(y)}h${f1(22 * s)}M${f1(x)} ${f1(y)}q${f1(3 * s)} ${f1(-9 * s)} ${f1(9 * s)} ${f1(-4 * s)}`).join(''), blend(p.skyM, p.salt, .45), 1.9, ' opacity=".85"')
      + line(flFlying.map(([x, y, s]) => `M${f1(x - 14 * s)} ${f1(y + 1)}h${f1(8 * s)}`).join(''), blend(p.volc, p.night, .2), 1.4, ' opacity=".65"'),
    // 17: Hero flock of rosy Andean flamingos wading in the shallow mirror with inverted reflections!
    p => flWading.map(({ x, y, s, f }) => line(f.legs, blend(p.skyM, p.volc, .4), 1.3 * s)
      + line(f.neck, blend(p.skyM, p.sun, .35), 2.5 * s)
      + path(f.body, blend(p.skyM, p.sun, .4))
      + path(f.bill, p.night)
      + ellipse(x, y + 1, 12 * s, 2.2 * s, 'none', ` stroke="${p.salt}" stroke-width="1" opacity=".55"`)
      + path(f.body, blend(p.skyM, p.volc, .3), ` opacity=".22" transform="translate(0 ${f1(y * 2)}) scale(1 -1)"`)).join(''),
    // 18: Crisp horizontal water ripples & wind gleams slicing across mirror reflections
    p => line(ripples(509, 326, 488, 44, 18, 76), p.salt, 1.4, ' opacity=".44"')
      + line(ripples(517, 360, 486, 26, 12, 44), blend(p.skyM, p.sun, .3), 1.2, ' opacity=".35"'),
    // 19: Subtle twilight mirror vignette & dark raised foreground salt ridge
    p => path(`M${X0} 484Q200 472 ${X1} 486V540H${X0}z`, p.night, ' opacity=".52"')
      + path(`M${X0} 500H${X1}V540H${X0}z`, p.night),
  ];
})();

/* ---------- 6. Cataratas del Iguazú (Selva misionera, Argentina y Brasil) — sun overhead ---------- */
const iguazu = (() => {
  const falls = [
    [-340, 240, 50, 154], [-256, 236, 42, 158], [-172, 238, 48, 156], [-84, 238, 48, 156],
    [22, 232, 32, 162], [66, 224, 52, 174], [134, 218, 28, 180], [176, 224, 62, 176],
    [252, 220, 38, 178], [304, 226, 46, 172], [364, 232, 38, 166], [428, 236, 54, 162],
    [522, 234, 48, 164], [614, 238, 52, 160], [708, 240, 44, 158],
  ];
  const pL = palm(18, 492, 218, 50), pR = palm(392, 498, 230, -54);
  const pW1 = palm(-146, 494, 198, 34), pW2 = palm(-296, 498, 212, 28), pW3 = palm(554, 494, 206, -34), pW4 = palm(698, 498, 220, -28);
  const fL1 = fern(-18, 498, 128, -28, 1, 11), fL2 = fern(-6, 462, 92, -52, 1, 9);
  const fR1 = fern(418, 498, 132, -26, -1, 11), fR2 = fern(406, 458, 96, -54, -1, 9);
  const fW1 = fern(-398, 496, 146, -24, 1, 12), fW2 = fern(798, 496, 148, -26, -1, 12);
  const toucan = (x, y, s = 1) => ({
    body: `M${f1(x)} ${f1(y)}q${f1(10 * s)} ${f1(-6 * s)} ${f1(22 * s)} ${f1(2 * s)}l${f1(10 * s)} ${f1(6 * s)}l${f1(-12 * s)} ${f1(1 * s)}q${f1(-12 * s)} ${f1(8 * s)} ${f1(-24 * s)} ${f1(1 * s)}q${f1(-4 * s)} ${f1(-6 * s)} ${f1(4 * s)} ${f1(-10 * s)}z`,
    wing: `M${f1(x + 2 * s)} ${f1(y - 1 * s)}q${f1(10 * s)} ${f1(-16 * s)} ${f1(20 * s)} ${f1(-6 * s)}q${f1(-8 * s)} ${f1(4 * s)} ${f1(-14 * s)} ${f1(8 * s)}z`,
    bill: `M${f1(x - 1 * s)} ${f1(y - 3 * s)}q${f1(-10 * s)} ${f1(-1 * s)} ${f1(-14 * s)} ${f1(5 * s)}q${f1(6 * s)} ${f1(1 * s)} ${f1(12 * s)} ${f1(-1 * s)}z`,
  });
  const t1 = toucan(294, 248, .85), t2 = toucan(98, 266, .68);
  return [
    // 0: Subtropical humid sky gradient
    sky([0, 'skyA'], [.6, 'skyM'], [1, 'skyB']),
    // 1: 3-ring halo sun + golden misty light shafts plunging down into the gorge
    p => halo(204, 98, 32, p.sun, .18, .4) + shafts([[204, 102, -110, 22, 128], [204, 102, 106, 22, 128], [204, 102, -26, 18, 86], [204, 102, 34, 16, 74]], p.sun, .1),
    // 2: Billowing sunlit subtropical clouds with shaded undersides
    p => clouds([[-210, 44, 1.38], [220, 40, 1.18], [520, 58, 1.24], [-40, 106, .74], [386, 118, .66], [704, 46, .88]], p.cloud, blend(p.cloud, p.skyA, .24), p.sun),
    // 3: Two misty receding distant jungle ridges
    p => path(`M${X0} 226Q-140 148 110 192T520 176T${X1} 206V340H${X0}z`, p.far)
      + path(`M${X0} 238Q-80 182 190 214T600 194T${X1} 224V340H${X0}z`, blend(p.far, p.g2, .4)),
    // 4: Sweeping horseshoe canyon of tiered dark basalt cliffs & vertical columnar fractures
    p => path(`M${X0} 224H${X1}V404H${X0}z`, p.rock)
      + path(`M${X0} 224Q-120 214 60 226T360 224T${X1} 236v18H${X0}z`, blend(p.rock, p.night, .28))
      + line([-370, -290, -206, -124, -22, 58, 126, 244, 296, 356, 418, 498, 594, 678, 766].map(x => `M${x} 230v156`).join(''), blend(p.rock, p.night, .38), 2.8)
      + line([-350, -140, 12, 166, 244, 344, 490, 646].map(x => `M${x - 16} 296h34M${x - 12} 338h28`).join(''), blend(p.rock, p.night, .42), 1.8),
    // 5: Dense upper tropical canopy crowning the entire horseshoe cliff
    p => path(`M${X0} 248H${X1}V220Q520 202 200 218T${X0} 230z`, p.g2)
      + path(leafy(601, () => 220, 26, 13, 23), p.g2)
      + line(leafyLit(601, () => 220, 26, 13, 23, X0, X1, -1), blend(p.g2, p.sun, .28), 1.7),
    // 6: Mossy cliff buttresses & mid-ledge jungle tufts separating the cascades
    p => path([54, 118, 162, 238, 290, 350, 402, 484, -36, -126, -214, 572, 668].map((x, i) => box(x, 224 + i % 3 * 6, 14, 168)).join(''), blend(p.rock, p.g3, .36))
      + path([54, 118, 162, 238, 290, 350, 402, 484, -36, -126].map((x, i) => puff(x + 7, 232 + i % 3 * 8, 9) + puff(x + 4, 286 + i % 2 * 24, 7)).join(''), p.g1),
    // 7: Thundering multi-curtain cascading waterfalls (shaded cyan water chutes)
    p => path(falls.map(([x, y, w, h]) => box(x, y, w, h)).join(''), p.water)
      + path(falls.map(([x, y, w, h]) => box(x + w * .68, y + 8, w * .32, h - 8)).join(''), blend(p.water, p.poolB, .26)),
    // 8: Frothy white cascade sheets & high-speed vertical plunging foam ribbons
    p => path(falls.map(([x, y, w, h]) => box(x + 4, y + 6, w * .44, h - 6) + box(x + w * .56, y + 18, w * .28, h - 18)).join(''), p.foam)
      + line(falls.map(([x, y, w, h]) => `M${f1(x + w * .26)} ${y}v${h}M${f1(x + w * .52)} ${y + 12}v${h - 12}M${f1(x + w * .76)} ${y + 6}v${h - 6}`).join(''), p.foam, 2.2)
      + line(falls.map(([x, y, w, h]) => `M${f1(x + w * .18)} ${f1(y + h * .45)}v28M${f1(x + w * .68)} ${f1(y + h * .6)}v22`).join(''), blend(p.foam, p.water, .55), 2.1),
    // 9: Upper foaming river crest & churning rocky ledges above Devil's Throat
    p => path(falls.map(([x, y, w]) => bar(x - 3, y - 5, w + 6, 12)).join(''), p.foam)
      + line(falls.map(([x, y, w]) => `M${f1(x + 2)} ${f1(y + 4)}h${f1(w - 4)}`).join(''), blend(p.foam, p.water, .4), 2),
    // 10: Deep turquoise plunge-pool river gradient with canyon wall shadows
    (p, id) => grad(id, [[0, p.poolA], [.58, p.poolB], [1, blend(p.poolB, p.night, .42)]], u => `<rect x="${X0}" y="392" width="${X1 - X0}" height="150" fill="${u}"/>`),
    // 11: Dramatic billowing multi-tier mist plumes rising halfway up the falls
    p => path(puff(-318, 396, 40) + puff(-236, 388, 42) + puff(-148, 396, 38) + puff(-62, 394, 42) + puff(56, 394, 36) + puff(122, 382, 48) + puff(198, 388, 54) + puff(266, 380, 42) + puff(332, 392, 40) + puff(446, 396, 46) + puff(546, 392, 42) + puff(644, 398, 44), blend(p.mist, p.poolA, .22), ' opacity=".82"')
      + path(puff(-310, 388, 30) + puff(-228, 380, 30) + puff(-54, 384, 32) + puff(116, 372, 34) + puff(196, 376, 38) + puff(262, 370, 32) + puff(328, 382, 28) + puff(442, 386, 32) + puff(542, 382, 30), p.mist, ' opacity=".9"'),
    // 12: Luminous 5-band arc rainbow curving gracefully across the mist
    p => line('M62 396q140-164 280-10', p.coral, 5.2, ' opacity=".5"')
      + line('M70 400q132-152 264-8', blend(p.coral, p.gold, .5), 4.6, ' opacity=".52"')
      + line('M78 403q124-140 248-7', p.gold, 4.8, ' opacity=".54"')
      + line('M86 406q116-128 232-5', p.poolA, 4.8, ' opacity=".52"')
      + line('M94 409q108-116 216-4', p.far, 4.2, ' opacity=".46"'),
    // 13: Dark river rapids, submerged basalt boulders with white foam collars & wake ripples
    p => path('M112 436l16-12 22 4 10 10h-52zM246 446l18-13 24 5 8 10h-54zM-108 442l22-12 26 12zM486 438l20-12 24 12z', blend(p.rock, p.night, .35))
      + line('M106 437h56M240 447h58M-114 443h58M480 439h56', p.foam, 2.6, ' opacity=".78"')
      + line(ripples(607, 416, 496, 58, 16, 72), p.foam, 2, ' opacity=".52"'),
    // 14: Midground dense jungle riverbank foliage left & right
    p => path(leafy(613, x => 360 + Math.abs(x - 200) * -.12, 30, 22, 38, -420, 48) + leafy(617, x => 362 + Math.abs(x - 200) * -.12, 30, 22, 38, 356, 820), p.g1)
      + line(leafyLit(613, x => 360 + Math.abs(x - 200) * -.12, 30, 22, 38, -420, 48, 1) + leafyLit(617, x => 362 + Math.abs(x - 200) * -.12, 30, 22, 38, 356, 820, -1), blend(p.g1, p.sun, .3), 1.8),
    // 15: Deep jungle canopy wings framing the gorge
    p => path(leafy(621, x => 440 + Math.abs(x - 200) * -.08, 36, 20, 36, -420, 82) + leafy(625, x => 438 + Math.abs(x - 200) * -.08, 36, 20, 36, 322, 820), p.g3),
    // 16: Colorful soaring toucans & darting dusky swifts (vencejos) across the spray
    p => path(t1.body + t1.wing + t2.body + t2.wing, p.night)
      + path(t1.bill + t2.bill, p.gold)
      + line(t1.bill, p.coral, 1.2)
      + line(birds([[126, 288, .82], [164, 270, .7], [228, 284, .86], [274, 264, .65], [-74, 256, .72], [472, 248, .76]]), p.night, 2.2),
    // 17: Framing tall tropical palms with ringed curved trunks & feathered fronds
    p => path([pL, pR, pW1, pW2, pW3, pW4].map(m => m.trunk).join(''), blend(p.rock, p.night, .3))
      + line([pL, pR, pW1, pW2, pW3, pW4].map(m => m.rings).join(''), blend(p.rock, p.g1, .35), 1.2)
      + path([pL, pR, pW1, pW2, pW3, pW4].map(m => m.fronds).join(''), p.g3)
      + line([pL, pR, pW1, pW2, pW3, pW4].map(m => m.ribs).join(''), blend(p.g3, p.g1, .45), 1.4),
    // 18: Dark silhouetted arching fern fronds framing both left & right corners
    p => line([fL1, fL2, fR1, fR2, fW1, fW2].map(f => f.stem).join(''), p.night, 2.8)
      + path([fL1, fL2, fR1, fR2, fW1, fW2].map(f => f.leaves).join(''), p.night),
    // 19: Foreground dark jungle edge, canopy silhouettes & vibrant hibiscus/ceibo blossoms
    p => path(`M${X0} 492q160-48 290-10t330 22t380-28t340 26V550H${X0}z`, p.night)
      + path(leafy(623, () => 494, 38, 18, 34, -420, 120) + leafy(629, () => 492, 38, 18, 34, 282, 820), p.night)
      + path([[-24, 464], [14, 478], [46, 486], [358, 476], [388, 484], [430, 472], [-186, 476], [568, 478]].map(([x, y]) => puff(x, y, 4.4)).join(''), p.coral)
      + path([[-24, 464], [14, 478], [46, 486], [358, 476], [388, 484], [430, 472]].map(([x, y]) => puff(x, y, 1.6)).join(''), p.gold),
  ];
})();

/* ---------- 7. El Malecón (La Habana, Cuba) — sun low right ---------- */
const habana = (() => {
  const bldgs = [
    { x: -392, w: 72, h: 128, c: 'h3' }, { x: -320, w: 72, h: 122, c: 'h1' }, { x: -248, w: 68, h: 146, c: 'h2' },
    { x: -180, w: 74, h: 114, c: 'h3' }, { x: -106, w: 72, h: 152, c: 'h1' }, { x: -34, w: 66, h: 132, c: 'h2' },
    { x: 32, w: 72, h: 160, c: 'h3' }, { x: 104, w: 70, h: 126, c: 'h1' }, { x: 174, w: 68, h: 148, c: 'h2' },
  ];
  const B = 326;
  const lamps = [[-330, 326, 56], [-210, 326, 56], [-116, 326, 56], [-16, 326, 56], [108, 326, 56], [234, 328, 56], [338, 340, 58], [428, 366, 62], [534, 392, 66], [662, 412, 68]].map(([x, y, h]) => lampPost(x, y + 36, h));
  const palms = [palm(-356, 364, 134, -22), palm(-68, 368, 128, 18), palm(236, 356, 118, -16), palm(592, 408, 146, -24)];
  const c1 = car50s(92, 428, 1.0, 1), c2 = car50s(-162, 426, .92, -1), c3 = car50s(466, 444, 1.04, 1);
  const block = hue => p => {
    const sub = bldgs.filter(h => h.c === hue);
    return path(sub.map(h => box(h.x, B - h.h, h.w, h.h)).join(''), p[hue])
      + path(sub.map(h => box(h.x, B - h.h, 8, h.h)).join(''), blend(p[hue], p.night, .24))
      + path(sub.map(h => box(h.x - 1, B - h.h + 36, h.w + 2, 3.5) + box(h.x - 1, B - h.h + 72, h.w + 2, 3.5)).join(''), blend(p[hue], p.white, .32));
  };
  return [
    // 0: Sultry Caribbean dusk sky gradient
    sky([0, 'skyA'], [.5, 'skyM'], [1, 'skyB']),
    // 1: 3-ring halo setting sun + glowing evening sky bands
    p => halo(328, 186, 38, p.sun, .18, .4)
      + path(bar(188, 198, 280, 10) + bar(222, 218, 212, 8) + bar(166, 240, 320, 12), p.skyB, ' opacity=".22"'),
    // 2: Sweeping pink-gold dusk clouds with shaded undersides & evening stars on upper left
    p => clouds([[16, 64, 1.32], [358, 78, 1.22], [-228, 90, 1.15], [616, 52, .98], [-380, 44, .88]], p.cloud, blend(p.cloud, p.skyA, .28), p.sun)
      + path([[-184, 34, 2.8], [-62, 24, 3.2], [58, 30, 2.4], [142, 46, 2.2]].map(([x, y, r]) => spark(x, y, r)).join(''), p.white, ' opacity=".72"'),
    // 3: Far headland across the harbor — Castillo de los Tres Reyes del Morro ramparts
    p => path(`M238 278L306 256L416 252L492 266L586 278L716 266L${X1} 276V326H238z`, p.far)
      + path('M286 262h132v14H286zM438 258h68v16h-68z', blend(p.far, p.stoneL, .32))
      + path(box(294, 256, 14, 6) + box(320, 256, 14, 6) + box(346, 256, 14, 6) + box(450, 252, 16, 6) + box(478, 252, 16, 6), blend(p.far, p.white, .2)),
    // 4: Iconic El Morro lighthouse & sweeping dusk light beam (guarded against ghost 'none')
    p => (p.beam !== 'none' ? path('M392 188L84 114v56zM408 188L736 112v58z', p.beam, ' opacity=".24"') : '')
      + path('M386 256l7-66h16l7 66z', p.white)
      + path('M403 190h6l7 66h-10z', blend(p.white, p.far, .28))
      + path(box(389, 182, 22, 8) + dome(389, 183, 22, 13) + box(391, 212, 18, 6) + box(390, 232, 20, 6), p.red)
      + path(box(394, 183, 12, 7), p.gold)
      + line('M386 191h28M400 170v-8', p.night, 1.8),
    // 5: Straits of Florida sunset sea gradient + far horizon band + distant freighter silhouette
    (p, id) => grad(id, [[0, p.seaA], [.52, p.seaB], [1, p.seaC]], u => `<rect x="${X0}" y="276" width="${X1 - X0}" height="154" fill="${u}"/>`)
      + path(`M${X0} 276H${X1}v4H${X0}z`, blend(p.seaC, p.night, .4))
      + path('M518 286h56l-6 6h-44zM534 286v-12h16v12zM542 274v-8h4v8z', blend(p.far, p.night, .35)),
    // 6: Shimmering golden sunset reflection track across the bay + reflected lamp streaks
    p => path([[286, 286, 88], [296, 272, 118], [308, 290, 86], [322, 276, 102], [338, 296, 70], [352, 304, 48]].map(([y, x, w]) => bar(x, y, w, 4.4)).join(''), p.sun, ' opacity=".8"')
      + path(lamps.slice(6).map(l => bar(l.gx - 8, 294, 16, 3) + bar(l.gx - 12, 306, 24, 2.8) + bar(l.gx - 6, 320, 12, 2.4)).join(''), p.gold, ' opacity=".52"'),
    // 7: Rolling Atlantic swells & crisp foaming sea ripple lines
    p => line(ripples(709, 286, 372, 68, 14, 60), p.foam, 1.8, ' opacity=".54"')
      + line('M278 308q44-8 92 2M416 322q56-10 110 4M558 342q66-10 132 4', blend(p.foam, p.seaA, .45), 2.1, ' opacity=".65"'),
    // 8: Pastel Havana seafront buildings — seafoam h1
    block('h1'),
    // 9: Pastel Havana seafront buildings — coral h2
    block('h2'),
    // 10: Pastel Havana seafront buildings — ochre h3 + grand neoclassical cupola dome
    p => block('h3')(p)
      + path(dome(50, 166, 36, 26) + box(60, 134, 16, 10), p.h3)
      + line('M59 166q4-16 9-25M68 166v-26M77 166q-4-16-9-25', blend(p.h3, p.gold, .45), 1.3)
      + line('M68 134v-8', p.gold, 1.8),
    // 11: Ground-floor colonial arched colonnades (portales), Art Deco parapets & iron balconies
    p => path(bldgs.map(h => box(h.x - 2, B - h.h - 6, h.w + 4, 8) + arch(h.x + 12, B, h.w - 24, 34)).join(''), blend(p.stone, p.night, .28))
      + path(bldgs.map(h => box(h.x + 8, B - h.h + 44, h.w - 16, 4.5) + box(h.x + 8, B - h.h + 80, h.w - 16, 4.5)).join(''), p.night, ' opacity=".75"')
      + line(bldgs.map(h => `M${f1(h.x + 9)} ${f1(B - h.h + 36)}h${f1(h.w - 18)}M${f1(h.x + 9)} ${f1(B - h.h + 72)}h${f1(h.w - 18)}`).join(''), p.night, 1.3),
    // 12: Louvered wooden shutters, French doors & warm illuminated evening windows
    p => path(bldgs.flatMap(h => [0, 1].flatMap(r => [15, h.w - 28].map(dx => box(h.x + dx, B - h.h + 18 + r * 36, 12, 22)))).join(''), p.win)
      + line(bldgs.flatMap(h => [0, 1].flatMap(r => [15, h.w - 28].map(dx => `M${f1(h.x + dx + 6)} ${f1(B - h.h + 18 + r * 36)}v22M${f1(h.x + dx)} ${f1(B - h.h + 26 + r * 36)}h12M${f1(h.x + dx)} ${f1(B - h.h + 32 + r * 36)}h12`))).join(''), p.night, 1.05),
    // 13: Sweeping curving Malecón stone seawall spanning full panorama
    p => path(`M${X0} 326H256Q396 326 488 378T${X1} 418V540H${X0}z`, p.stone),
    // 14: Weathered parapet coping, ashlar masonry courses, wet shadow drips & cracks
    p => path(`M${X0} 326H256Q396 326 488 378T${X1} 418v14Q620 420 484 392T252 340H${X0}z`, p.stoneL)
      + line(masonry(-410, 344, 680, 48, 723, 52) + masonry(270, 354, 480, 62, 727, 40), blend(p.stone, p.night, .36), 1.35)
      + line('M-240 342v26M120 342v28M344 352v32M452 386v26', blend(p.stone, p.night, .42), 1.8, ' opacity=".5"'),
    // 15: Dramatic splashing Atlantic wave spray bursts soaring over the seawall!
    p => path(puff(348, 326, 24) + puff(368, 306, 18) + puff(392, 328, 26) + puff(428, 344, 20) + puff(314, 332, 14) + puff(344, 290, 9) + puff(388, 286, 7) + puff(418, 312, 8) + puff(516, 376, 18) + puff(542, 362, 12), blend(p.foam, p.skyM, .2), ' opacity=".85"')
      + path(puff(344, 320, 17) + puff(366, 300, 12) + puff(390, 322, 18) + puff(426, 338, 14) + puff(514, 370, 12), p.foam, ' opacity=".94"')
      + path(puff(332, 278, 3.6) + puff(358, 272, 3.2) + puff(382, 274, 2.8) + puff(406, 292, 3.4) + puff(446, 318, 3.2), p.foam),
    // 16: Swaying coastal palms arching along the Havana boulevard
    p => path(palms.map(m => m.trunk).join(''), p.night)
      + line(palms.map(m => m.rings).join(''), blend(p.stoneL, p.night, .4), 1.2)
      + path(palms.map(m => m.fronds).join(''), blend(p.h1, p.night, .52))
      + line(palms.map(m => m.ribs).join(''), blend(p.h1, p.sun, .3), 1.3),
    // 17: Ornate vintage colonial lamp posts curving along the Malecón with glowing halos
    p => lamps.map(l => halo(l.gx, l.gy, 6.2, p.gold, .16, .34)).join('')
      + path(lamps.map(l => l.post).join(''), p.night)
      + path(lamps.map(l => l.glass).join(''), p.gold)
      + line(lamps.map(l => l.bars).join(''), p.night, 1.1),
    // 18: Classic 1950s Havana convertibles cruising the avenue with headlights & whitewalls
    p => path('M210 418l92-8v24l-92-6zM-162 418l-80-6v20l80-5zM588 434l88-8v22l-88-5z', p.gold, ' opacity=".18"')
      + [[c1, p.red, p.skyB], [c2, p.h1, p.cloud], [c3, p.h3, p.skyB]].map(([c, col, gl]) =>
        path(c.body, col) + path(c.glass, gl) + line(c.trim, p.white, 2.2)
        + path(c.head, p.gold) + path(c.tail, p.red)
        + c.wheels.map(wx => circle(wx, c === c3 ? 445 : c === c2 ? 427 : 429, c === c2 ? 9.8 : 10.5, p.night) + circle(wx, c === c3 ? 445 : c === c2 ? 427 : 429, c === c2 ? 4.4 : 4.8, p.white) + circle(wx, c === c3 ? 445 : c === c2 ? 427 : 429, 2.1, p.night)).join('')
      ).join(''),
    // 19: Evening gulls gliding over the spray & deep asphalt foreground promenade
    p => line(birds([[116, 126, .86], [164, 112, .74], [224, 134, .68], [286, 148, .58], [-82, 118, .76], [488, 128, .72]]), p.night, 2.1)
      + path(`M${X0} 446q260-18 560 12t680-10v94H${X0}z`, p.night)
      + line(`M${X0} 446q260-18 560 12t680-10`, blend(p.stoneL, p.night, .45), 2.4),
  ];
})();

/* ---------- 8. Ciudad de México (Bellas Artes, Popocatépetl y jacarandas) — sun low right ---------- */
const cdmx = (() => {
  const bBack = [
    [-404, 62, 118], [-334, 64, 136], [-264, 60, 112], [-194, 72, 148], [-116, 58, 132],
    [-48, 52, 144], [58, 54, 128], [268, 58, 146], [336, 68, 178], [412, 60, 134],
    [480, 74, 158], [566, 66, 142], [648, 72, 156], [732, 76, 128],
  ];
  const bMid = [
    [-380, 66, 86], [-286, 62, 98], [-198, 66, 90], [-108, 60, 108], [-38, 48, 96],
    [296, 64, 104], [388, 62, 98], [484, 70, 94], [588, 66, 102], [692, 68, 92],
  ];
  const r = rand(809);
  const wins = bBack.flatMap(([x, w, h]) => {
    const out = [];
    for (let ry = 356 - h + 12; ry < 346; ry += 13) for (let rx = x + 7; rx < x + w - 9; rx += 11) if (r() > .34) out.push(box(rx, ry, 5.5, 7.5));
    return out;
  }).join('');
  const midWins = bMid.flatMap(([x, w, h]) => {
    const out = [];
    for (let ry = 374 - h + 12; ry < 362; ry += 15) for (let rx = x + 8; rx < x + w - 10; rx += 13) if (r() > .4) out.push(box(rx, ry, 6.5, 8.5));
    return out;
  }).join('');
  const lamps = [-320, -184, -64, 84, 154, 246, 316, 464, 594, 720].map(x => lampPost(x, 386, 42));
  const stars = [[-368, 28, 3.0], [-242, 46, 2.6], [-112, 34, 3.1], [-18, 56, 2.4], [68, 26, 3.2], [148, 50, 2.5], [224, 24, 2.4], [386, 32, 3.2], [516, 36, 2.8], [662, 28, 3.0], [748, 54, 2.5]];
  return [
    // 0: Dramatic Valley of Mexico twilight sky gradient
    sky([0, 'skyA'], [.5, 'skyM'], [1, 'skyB']),
    // 1: 3-ring halo setting sun + warm diagonal shafts behind the twin volcanoes
    p => halo(282, 146, 34, p.sun, .18, .4) + shafts([[282, 146, -150, 20, 128], [282, 146, -280, 14, 96], [282, 146, 98, 18, 118]], p.sun, .08),
    // 2: Layered violet-rose dusk clouds with shaded undersides & bright crown edges
    p => clouds([[-218, 52, 1.36], [156, 42, 1.18], [488, 66, 1.24], [-42, 108, .78], [692, 46, .88], [-374, 88, .92]], p.cloud, blend(p.cloud, p.skyA, .32), p.sun),
    // 3: Twinkling twilight stars & delicate crescent moon in upper indigo sky
    p => path(stars.map(([x, y, s]) => spark(x, y, s)).join(''), p.white, ' opacity=".78"')
      + path(stars.filter((_, i) => i % 2 === 0).map(([x, y]) => puff(x + 22, y + 16, 1.2)).join(''), p.white, ' opacity=".55"')
      + path('M94 46a18 18 0 1 0 13 26a15 15 0 1 1-13-26z', p.white, ' opacity=".85"'),
    // 4: Majestic Popocatépetl volcano cone + curling white fumarole steam plume!
    p => path('M-118 282L48 196L124 108L148 108L222 192L338 282z', p.volc)
      + path('M148 108L222 192L338 282H196L144 166z', blend(p.volc, p.night, .24))
      + path('M124 108L148 108L144 166L68 282H-118L48 196z', blend(p.volc, p.skyM, .24))
      + line('M126 122l-36 72M148 122l28 74M166 138l54 78', blend(p.volc, p.snow, .25), 1.4, ' opacity=".45"')
      + path('M136 106Q152 72 212 60Q268 48 318 66Q260 62 210 82Q166 98 148 108z', p.cloud, ' opacity=".72"')
      + path(puff(142, 96, 8) + puff(158, 86, 10) + puff(178, 76, 12) + puff(204, 70, 11) + puff(232, 64, 9), p.white, ' opacity=".35"'),
    // 5: Snow-capped Popocatépetl & reclining Iztaccíhuatl ("Sleeping Woman") twin volcano!
    p => path('M124 108L148 108L188 156L164 152L150 174L134 150L112 168L96 148z', p.snow)
      + path('M258 282L356 214L412 184L474 196L528 186L586 220L676 282z', blend(p.volc, p.far, .4))
      + path('M412 184L458 194L528 186L550 212L496 218L442 214L392 212z', p.snow, ' opacity=".88"')
      + line('M148 108l24 38M474 196l14 16', blend(p.snow, p.skyB, .4), 1.6),
    // 6: Back modernist Mexico City high-rise skyline spanning -420..820
    p => path(bBack.map(([x, w, h]) => box(x, 358 - h, w, h)).join(''), p.b1)
      + path(bBack.map(([x, w, h]) => box(x + w * .76, 358 - h, w * .24, h)).join(''), blend(p.b1, p.b2, .45))
      + path(bBack.filter((_, i) => i % 3 === 1).map(([x, w, h]) => box(x + w * .34, 358 - h - 10, w * .32, 10) + box(x + w * .5, 358 - h - 24, 1.8, 14)).join(''), p.b1),
    // 7: Sleek Torre Latinoamericana skyscraper rising crisply on left-mid skyline
    p => path(box(10, 164, 42, 196) + box(18, 130, 26, 36) + box(27, 98, 8, 34) + 'M30 62h2v38h-2z', p.b1)
      + path(box(40, 164, 12, 196) + box(36, 130, 8, 36), blend(p.b1, p.b3, .45))
      + path(box(14, 172, 34, 3.5) + box(14, 186, 34, 3.5) + box(14, 200, 34, 3.5) + box(14, 214, 34, 3.5) + box(22, 138, 18, 3) + box(22, 148, 18, 3), p.gold, ' opacity=".88"')
      + circle(31, 61, 4.5, p.red, ' opacity=".35"') + circle(31, 61, 1.8, p.red),
    // 8: Warm golden city window matrix across the skyline towers
    p => path(wins, p.win, ' opacity=".86"'),
    // 9: Midground skyline blocks flanking Alameda Central on panoramic wings
    p => path(bMid.map(([x, w, h]) => box(x, 376 - h, w, h)).join(''), p.b2)
      + path(midWins, p.win, ' opacity=".65"')
      + path(bMid.map(([x, w, h]) => box(x - 1, 376 - h - 2, w + 2, 4)).join(''), blend(p.b2, p.white, .22)),
    // 10: Iconic Palacio de Bellas Artes — grand marble Beaux-Arts facade & fluted portico columns!
    p => path(box(108, 304, 184, 74) + box(132, 276, 136, 30) + box(96, 314, 24, 64) + box(280, 314, 24, 64) + 'M130 276l70-18 70 18z', p.white)
      + path(box(254, 304, 38, 74) + box(288, 314, 16, 64), blend(p.white, p.b1, .28))
      + line([144, 158, 172, 186, 200, 214, 228, 242, 256].map(x => `M${x} 308v64`).join('') + 'M106 306h188M130 278h140', blend(p.white, p.b2, .42), 2.1),
    // 11: Palacio de Bellas Artes — signature golden-orange tiled Art Nouveau dome & flanking cupolas!
    p => path(dome(166, 268, 68, 44) + dome(114, 308, 30, 20) + dome(256, 308, 30, 20), blend(p.gold, p.red, .32))
      + path(dome(174, 268, 52, 42), p.gold)
      + line('M182 268q6-24 18-40M200 268v-42M218 268q-6-24-18-40M170 252h60M180 236h40', blend(p.gold, p.white, .48), 1.4)
      + path(box(193, 216, 14, 10) + dome(193, 217, 14, 9) + 'M198 206l2-7 2 7z', p.gold),
    // 12: Warm illuminated Bellas Artes arched windows, portico interior glow & sculptural trim
    p => path(arch(148, 368, 12, 26) + arch(166, 368, 12, 26) + arch(191, 368, 18, 30) + arch(222, 368, 12, 26) + arch(240, 368, 12, 26) + box(116, 326, 8, 14) + box(276, 326, 8, 14), p.win, ' opacity=".88"')
      + path('M140 274l60-14 60 14z', blend(p.gold, p.white, .45), ' opacity=".45"'),
    // 13: Paseo de la Reforma & Alameda plaza marble esplanade stretching into perspective
    p => path('M170 378h60l192 162H-22z', p.b3)
      + path(`M${X0} 376H170L-22 540H${X0}zM230 376H${X1}V540H422z`, blend(p.b3, p.night, .28))
      + path('M195 378h10l18 162h-46z', blend(p.b3, p.jac, .26))
      + line('M170 378L-22 540M230 378L422 540', blend(p.white, p.b2, .5), 2),
    // 14: Flowing twilight traffic headlight/taillight ribbons receding toward Bellas Artes
    p => line('M186 386l-66 148M178 386l-112 148', p.gold, 3.2, ' opacity=".82"')
      + line('M214 386l66 148M222 386l112 148', p.red, 3.2, ' opacity=".82"')
      + path(bar(188, 412, 24, 3) + bar(180, 424, 40, 3), p.gold, ' opacity=".35"'),
    // 15: Lush purple jacaranda tree canopies framing Paseo de la Reforma & Alameda
    p => path(leafy(811, x => 378 + (x + 200) * .04, 32, 26, 44, -420, 128) + leafy(817, x => 378 + (400 - x) * .04, 32, 26, 44, 272, 820), p.jac)
      + line(leafyLit(811, x => 378 + (x + 200) * .04, 32, 26, 44, -420, 128, 1) + leafyLit(817, x => 378 + (400 - x) * .04, 32, 26, 44, 272, 820, -1), blend(p.jacL, p.white, .25), 1.8),
    // 16: Secondary jacaranda blooms, dark gnarled trunks & drifting falling purple petals
    p => path(leafy(821, () => 390, 36, 18, 30, -420, 120) + leafy(823, () => 390, 36, 18, 30, 280, 820), p.jacL)
      + path([[-310, 492], [-172, 496], [-48, 492], [46, 490], [354, 492], [486, 496], [612, 490], [728, 494]].map(([x, y]) => `M${x - 6} ${y}l4-88h6l4 88z`).join(''), p.night)
      + path([[136, 408], [162, 438], [240, 422], [264, 462], [114, 468], [298, 486], [190, 494], [220, 470], [-42, 448], [442, 452]].map(([x, y]) => puff(x, y, 2.8)).join(''), p.jacL),
    // 17: Ornate Belle Époque glowing streetlamps lining Paseo de la Reforma
    p => lamps.map(l => halo(l.gx, l.gy, 5.2, p.gold, .16, .34)).join('')
      + path(lamps.map(l => l.post).join(''), p.night)
      + path(lamps.map(l => l.glass).join(''), p.win),
    // 18: Foreground Alameda circular marble fountain & carved stone park balustrade
    p => path('M146 474a54 10 0 0 1 108 0v8a54 12 0 0 1-108 0z', blend(p.white, p.b2, .35))
      + ellipse(200, 474, 48, 7.2, blend(p.skyM, p.gold, .25))
      + path('M196 472v-22h8v22zM186 452h28l-6 6h-16z', blend(p.white, p.b1, .28))
      + line('M200 450q-10-14-18 8M200 450q10-14 18 8M200 450q-5-18-9 10M200 450q5-18 9 10', p.white, 1.4, ' opacity=".7"')
      + path(box(-420, 472, 540, 6) + box(280, 472, 540, 6), blend(p.white, p.b2, .52))
      + line([...Array(34)].map((_, i) => `M${-408 + i * 16} 478v16`).join('') + [...Array(34)].map((_, i) => `M${288 + i * 16} 478v16`).join(''), blend(p.white, p.b2, .56), 2.6),
    // 19: Fluttering twilight birds past the golden dome & foreground dark park curb with petals
    p => line(birds([[126, 178, .72], [156, 168, .58], [268, 174, .68], [296, 164, .54], [-72, 164, .7]]), p.night, 2)
      + path(`M${X0} 488q260-14 560 8t680-12v58H${X0}z`, p.night)
      + path([[24, 492], [72, 490], [116, 492], [284, 492], [332, 490], [376, 494], [-112, 490], [508, 492]].map(([x, y]) => puff(x, y, 3.1)).join(''), p.jacL, ' opacity=".85"'),
  ];
})();

const PRINTS = [
  { id: 'andes', accent: '#ffb899', y: 158, title: 'Machu Picchu', subtitle: 'Valle Sagrado, Perú', layers: andes, inks: { night: '#1b1c36', skyA: '#4e63a8', skyM: '#a8789c', skyB: '#ffc9a0', sun: '#ffe4a8', cloud: '#ffede0', far: '#9187bf', mid: '#6d69a6', shade: '#414678', lit: '#d98f6c', mist: '#fff4ec', greenA: '#4c7c66', greenB: '#386854', greenC: '#6c9c6b', greenD: '#244a42', stone: '#e8d7be', stoneD: '#8c7e6f' } },
  { id: 'oaxaca', accent: '#ffc488', y: 146, title: 'Oaxaca', subtitle: 'Sierra Madre y agaves, México', layers: oaxaca, inks: { night: '#26141d', skyA: '#3d748f', skyM: '#d69074', skyB: '#ffdca6', sun: '#fff1b8', cloud: '#fff2de', far: '#9c788a', mid: '#a86b58', earthA: '#c97e54', earthB: '#a65d3d', soil: '#6e3a2d', adobe: '#f0cfa6', wall: '#f6e4c8', terra: '#b84632', gold: '#ffcb57', win: '#ffe484', agaveA: '#3d7a78', agaveB: '#26595b', cactus: '#1e423d' } },
  { id: 'cartagena', accent: '#9ff0e8', y: 128, title: 'Cartagena', subtitle: 'Muralla y Caribe, Colombia', layers: cartagena, inks: { night: '#0f2538', skyA: '#3d9fb8', skyM: '#89d4cf', skyB: '#fff0c8', sun: '#ffd966', cloud: '#fffaf0', h1: '#f06e5d', h2: '#f7c24a', h3: '#faf0dc', h4: '#5c9ec4', roof: '#9e3b2e', timber: '#4a291e', win: '#ffe182', stone: '#c7aa82', stoneD: '#8c6d4f', seaA: '#329eb0', seaB: '#1c7896', seaC: '#114d6e', foam: '#eefcfa', palm: '#2b6b4d' } },
  { id: 'patagonia', accent: '#b8e8ff', y: 118, title: 'Torres del Paine', subtitle: 'Glaciar y pampa, Chile y Argentina', layers: patagonia, inks: { night: '#111e33', skyA: '#386399', skyM: '#8ea8d4', skyB: '#ffd9c2', sun: '#fff0cf', cloud: '#fff8f2', far: '#7f9ac4', rockD: '#3b4e73', rockL: '#cf917c', snow: '#ffffff', ice: '#a6d8f2', lakeA: '#4ba3b8', lakeB: '#267896', lakeC: '#144c6e', steppe: '#b89452', wood: '#2f453d' } },
  { id: 'uyuni', accent: '#ffd0b8', y: 118, title: 'Salar de Uyuni', subtitle: 'Espejo del cielo, Bolivia', layers: uyuni, inks: { night: '#1d1430', skyA: '#3e3d80', skyM: '#c97899', skyB: '#ffcca8', sun: '#fff0bd', cloud: '#ffe8e0', far: '#786299', volc: '#4a366b', salt: '#fff5f0' } },
  { id: 'iguazu', accent: '#a8f0c8', y: 150, title: 'Iguazú', subtitle: 'Selva misionera, Argentina y Brasil', layers: iguazu, inks: { night: '#0c241d', skyA: '#4d9eb5', skyM: '#a8d9cc', skyB: '#fff0cc', sun: '#ffe699', cloud: '#f5fff8', far: '#4d8a7c', g1: '#438f60', g2: '#2c704c', g3: '#184a36', rock: '#403436', water: '#7ec9d4', foam: '#f5ffff', mist: '#e3faf5', poolA: '#3ba3a3', poolB: '#16616e', coral: '#f06856', gold: '#ffd257' } },
  { id: 'habana', need: 8, accent: '#ffcb88', y: 156, title: 'El Malecón', subtitle: 'La Habana, Cuba', layers: habana, inks: { night: '#1a1230', beam: '#ffe88a', skyA: '#3d3f85', skyM: '#c46f8e', skyB: '#ffbe8a', sun: '#fff0b3', cloud: '#ffd4c4', far: '#6b4f78', white: '#fff6ee', red: '#e04248', gold: '#ffd052', seaA: '#5f5b99', seaB: '#353875', seaC: '#1c2052', foam: '#fff0eb', h1: '#6bc2b4', h2: '#f29e74', h3: '#f5d47a', stone: '#7a6678', stoneL: '#b89ca8', win: '#ffe17a' } },
  { id: 'cdmx', need: 14, accent: '#dfc4ff', y: 146, title: 'Ciudad de México', subtitle: 'Volcanes y jacarandas', layers: cdmx, inks: { night: '#140f2e', skyA: '#231d59', skyM: '#7a4999', skyB: '#ff9eb0', sun: '#ffe8b8', cloud: '#d48ac4', far: '#6e5a99', volc: '#423675', snow: '#fff2f7', b1: '#593d8c', b2: '#352563', b3: '#211845', white: '#fff6fa', win: '#ffd966', gold: '#ffcb47', red: '#eb4256', jac: '#7c5cd6', jacL: '#b894ff' } },
];

const ghostOf = (inks, tone = inks.skyA) => Object.fromEntries(Object.entries(inks).map(([k, c]) => { const [r, g, b] = rgb(c), l = (r * .3 + g * .59 + b * .11) / 255; return [k, k === 'beam' ? 'none' : k === 'night' ? blend(c, '#000000', .18) : blend(inks.night, blend(tone, '#ffffff', .3), .04 + l * .5)]; }));
for (const x of PRINTS) x.ghost = ghostOf(x.inks, x.tone);

/* Alternate seasonal / time-of-day editions (seeds 9..16 = Edition II, 17..24 = Edition III) */
const EDITIONS = [
  null,
  {
    andes: { label: 'Neblina', accent: '#c9e6dc', inks: { night: '#152429', skyA: '#4a7078', skyM: '#89a8a6', skyB: '#dcebe6', sun: '#f5fff8', cloud: '#eef7f4', far: '#729496', mid: '#527375', shade: '#314f52', lit: '#9eb8b4', mist: '#f2faf7', greenA: '#3f6e62', greenB: '#2d574c', greenC: '#618f7e', greenD: '#1b3b34', stone: '#dce3db', stoneD: '#6c7a76' } },
    oaxaca: { label: 'Lluvia', accent: '#a8dce8', inks: { night: '#142029', skyA: '#2e5166', skyM: '#5f7f91', skyB: '#c2d8e0', sun: '#eef7fa', cloud: '#dce8ed', far: '#5c7280', mid: '#54636b', earthA: '#6b7d6e', earthB: '#526356', soil: '#363d3b', adobe: '#d4ccc2', wall: '#e0dad1', terra: '#8c4a40', gold: '#f0ca78', win: '#ffe082', agaveA: '#336669', agaveB: '#1f474a', cactus: '#183636' } },
    cartagena: { label: 'Dorado', accent: '#ffd98a', inks: { night: '#261816', skyA: '#475c82', skyM: '#c98068', skyB: '#ffda96', sun: '#fff0b8', cloud: '#ffe8c8', h1: '#d95c48', h2: '#e8a83e', h3: '#f5e1bf', h4: '#528099', roof: '#853126', timber: '#3d1f18', win: '#ffdc70', stone: '#c49b6c', stoneD: '#805c3e', seaA: '#4f7f96', seaB: '#2d5975', seaC: '#1a354d', foam: '#fff0db', palm: '#2b543a' } },
    patagonia: { label: 'Invierno', accent: '#d6ebff', inks: { night: '#0f1c2e', skyA: '#2c4f7a', skyM: '#7596bf', skyB: '#dbeaf7', sun: '#ffffff', cloud: '#f2f7fc', far: '#8ea8c7', rockD: '#384b66', rockL: '#9ab3d1', snow: '#ffffff', ice: '#c2e0f7', lakeA: '#5f94b8', lakeB: '#36658a', lakeC: '#1c3e5c', steppe: '#8c99a6', wood: '#263647' } },
    uyuni: { label: 'Rosa', accent: '#ffc2dc', inks: { night: '#24142b', skyA: '#5c7fa6', skyM: '#e899b8', skyB: '#ffe0ea', sun: '#fff7f0', cloud: '#fff0f5', far: '#9982ab', volc: '#5e4370', salt: '#ffffff' } },
    iguazu: { label: 'Bruma', accent: '#c4f2e8', inks: { night: '#122426', skyA: '#4d7c8a', skyM: '#91b8bd', skyB: '#e3f2f2', sun: '#f7ffff', cloud: '#edf7f7', far: '#588285', g1: '#498276', g2: '#31635a', g3: '#1b423c', rock: '#333b42', water: '#94ced6', foam: '#ffffff', mist: '#f0fafa', poolA: '#4c9ca1', poolB: '#205763', coral: '#d97e73', gold: '#f2db88' } },
    habana: { label: 'Brisa', accent: '#a6f0e4', inks: { night: '#102536', beam: '#fff2a6', skyA: '#3d92b5', skyM: '#89ccd4', skyB: '#fff0cf', sun: '#fff8cf', cloud: '#fffaf0', far: '#628a99', white: '#ffffff', red: '#e04f4f', gold: '#ffd65c', seaA: '#3296ad', seaB: '#1d718f', seaC: '#124963', foam: '#f5ffff', h1: '#78ccc0', h2: '#f0a682', h3: '#f7de8d', stone: '#a69c94', stoneL: '#d4c9be', win: '#ffea8a' } },
    cdmx: { label: 'Noche', accent: '#ffd080', inks: { night: '#0d0c21', skyA: '#0e1438', skyM: '#282c69', skyB: '#7a4b85', sun: '#fff0c4', cloud: '#4a4e8c', far: '#363b70', volc: '#21244d', snow: '#d9e4ff', b1: '#2d285c', b2: '#1b1840', b3: '#110e2e', white: '#f5f0ff', win: '#ffd65e', gold: '#ffc93c', red: '#ff4f5e', jac: '#52409e', jacL: '#8a6fe0' } },
  },
  {
    andes: { label: 'Atardecer', accent: '#ffa388', inks: { night: '#261326', skyA: '#4a2c5e', skyM: '#bf5e78', skyB: '#ffb880', sun: '#ffdca0', cloud: '#ffc9b8', far: '#8c547a', mid: '#6b3e63', shade: '#40264a', lit: '#e8785a', mist: '#ffe6dc', greenA: '#4a544a', greenB: '#33403c', greenC: '#787354', greenD: '#242e30', stone: '#f0c9ad', stoneD: '#7d5b56' } },
    oaxaca: { label: 'Ocaso', accent: '#ffaa78', inks: { night: '#241122', skyA: '#452652', skyM: '#c2524c', skyB: '#ffba75', sun: '#ffe8a8', cloud: '#ffc8a8', far: '#8c4c63', mid: '#803d42', earthA: '#a64d3b', earthB: '#7d342c', soil: '#4d2224', adobe: '#e8b08a', wall: '#f2c9a6', terra: '#8f2c2a', gold: '#ffd052', win: '#ffe47a', agaveA: '#3b5759', agaveB: '#263d42', cactus: '#1d2d33' } },
    cartagena: { label: 'Medianoche', accent: '#9cc4ff', inks: { night: '#0b1429', skyA: '#102042', skyM: '#223b6e', skyB: '#4f73a8', sun: '#e8f0ff', cloud: '#7d9ac4', h1: '#995252', h2: '#b89448', h3: '#c7c2b8', h4: '#3b6482', roof: '#592930', timber: '#1a1a2e', win: '#ffd65c', stone: '#6e6a78', stoneD: '#403e52', seaA: '#1e3c6b', seaB: '#12264d', seaC: '#091530', foam: '#adc8eb', palm: '#162d38' } },
    patagonia: { label: 'Alba', accent: '#ffbaaa', inks: { night: '#21132b', skyA: '#3d2f66', skyM: '#a8648c', skyB: '#ffbfa0', sun: '#ffe6bd', cloud: '#ffd4c8', far: '#826494', rockD: '#382a54', rockL: '#f08978', snow: '#fff0eb', ice: '#c2b0db', lakeA: '#6b6ca3', lakeB: '#3e3d73', lakeC: '#23204d', steppe: '#9e6f56', wood: '#30243d' } },
    uyuni: { label: 'Noche Estrellada', accent: '#9ed9ff', inks: { night: '#0a1026', skyA: '#0b1636', skyM: '#1c3366', skyB: '#44689c', sun: '#e6f5ff', cloud: '#5e7da6', far: '#2a416e', volc: '#152445', salt: '#d4ecff' } },
    iguazu: { label: 'Ocaso', accent: '#ffb87d', inks: { night: '#211314', skyA: '#4d3252', skyM: '#bf6558', skyB: '#ffc985', sun: '#fff0ad', cloud: '#ffd8b0', far: '#6e4d5c', g1: '#4d5c40', g2: '#334532', g3: '#1e2e24', rock: '#3b2429', water: '#c48f82', foam: '#fff0e0', mist: '#f2d9c9', poolA: '#6e646e', poolB: '#2b2c40', coral: '#f06246', gold: '#ffd657' } },
    habana: { label: 'Noche', accent: '#ffd988', inks: { night: '#0c1126', beam: '#fff099', skyA: '#111a42', skyM: '#2b346e', skyB: '#5c528c', sun: '#f5f0cc', cloud: '#626399', far: '#2d325e', white: '#e8ecf7', red: '#c43b48', gold: '#ffd257', seaA: '#222d5c', seaB: '#141c42', seaC: '#0a0f29', foam: '#a8b8db', h1: '#43737a', h2: '#a66858', h3: '#ad9458', stone: '#44465c', stoneL: '#71738c', win: '#ffd966' } },
    cdmx: { label: 'Amanecer', accent: '#ffcca8', inks: { night: '#1f162e', skyA: '#476ba3', skyM: '#d48da1', skyB: '#ffd8b5', sun: '#fff3c4', cloud: '#ffe5d9', far: '#8c7da8', volc: '#5b4b80', snow: '#fff8f5', b1: '#6e5c8f', b2: '#483b6b', b3: '#2e244a', white: '#fffaf5', win: '#ffe07a', gold: '#ffd052', red: '#eb5460', jac: '#946cd4', jacL: '#cfb0ff' } },
  },
];

const TOTAL_EDITIONS = PRINTS.length * EDITIONS.length;
const editionCache = new Map();
const getPrintMeta = (seed = 1) => {
  const idx = (Math.max(1, Math.floor(seed)) - 1) % TOTAL_EDITIONS;
  if (editionCache.has(idx)) return editionCache.get(idx);
  const base = PRINTS[idx % PRINTS.length];
  const edIdx = Math.floor(idx / PRINTS.length);
  const ed = EDITIONS[edIdx]?.[base.id];
  const print = ed ? (() => {
    const inks = { ...base.inks, ...ed.inks };
    const tone = ed.tone ?? base.tone;
    return {
      id: `${base.id}-${edIdx}`,
      title: base.title,
      subtitle: `${base.subtitle} · ${ed.label}`,
      accent: ed.accent ?? base.accent,
      y: base.y,
      tone,
      layers: base.layers,
      inks,
      ghost: ghostOf(inks, tone),
    };
  })() : base;
  const meta = { print, palette: print.inks, editionIndex: edIdx, baseId: base.id };
  editionCache.set(idx, meta);
  return meta;
};
const printById = id => PRINTS.findIndex(x => x.id === id) + 1;

const blockColours = seed => { const { print } = getPrintMeta(seed); return print.swatches ||= print.layers.map((fn, i) => [...fn(print.inks, 's' + i).matchAll(/(?:fill|stroke|stop-color)="(#[0-9a-f]{6})/g)].map(m => m[1]).find(c => c !== print.inks.night) || print.accent); };
const stripBox = (seed, w = 1200, h = 200) => `${200 - w / 2} ${getPrintMeta(seed).print.y} ${w} ${h}`;
const shots = new Map();
const printShot = (seed, n, box) => { const k = [(Math.max(1, Math.floor(seed)) - 1) % TOTAL_EDITIONS, n, box].join(); if (!shots.has(k)) shots.set(k, 'data:image/svg+xml,' + encodeURIComponent(renderPrintSvg(seed, n, false, 'i', box))); return shots.get(k); };

function renderPrintSvg(seed = 1, n = 0, fresh = 0, idPrefix = 'pr', box = '0 0 400 500', fit = 'xMidYMid slice') {
  const { print } = getPrintMeta(seed); n = Math.max(0, Math.min(print.layers.length, n));
  const body = print.layers.map((fn, i) => {
    const id = `${idPrefix}-${print.id}-${i}`, ink = () => fn(print.inks, id), dry = () => fn(print.ghost, id + 'g');
    if (i >= n) return dry();
    return i >= n - fresh ? `${dry()}<g class="just-inked">${ink()}</g>` : ink();
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" preserveAspectRatio="${fit}" role="img" aria-label="${print.title}, ${n} of ${print.layers.length} blocks printed">${body}</svg>`;
}
return { PRINTS, TOTAL_EDITIONS, getPrintMeta, printById, renderPrintSvg, blockColours, stripBox, printShot };
})();
