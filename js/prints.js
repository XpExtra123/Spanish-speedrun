// Six German landscapes, each cut into 20 blocks of ink. DOM-free, so test/check.js can run it in Node.
// A block you have not earned yet is drawn in the print's own dark ink; a right answer prints it in colour.
// Scenes run from x -420 to 820, so the same drawing works as a tall poster (0..400) and as a wide strip.
const { PRINTS, TOTAL_EDITIONS, getPrintMeta, printById, renderPrintSvg, blockColours, stripBox, printShot } = (() => {
const X0 = -420, X1 = 820;
const rand = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const f1 = n => Math.round(n * 10) / 10;
const path = (d, fill, more = '') => `<path d="${d}" fill="${fill}"${more}/>`;
const line = (d, c, w, more = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
const full = fill => `<rect x="${X0}" y="-40" width="${X1 - X0}" height="580" fill="${fill}"/>`;
const grad = (id, stops, body, y1 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" x2="0" y1="${y1}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>${body(`url(#${id})`)}`;

/* Land: rolling hills and broken ridges, with the height at any x so things can stand on them */
function land(seed, y, amp, step, jag = false) {
  const r = rand(seed), pts = []; for (let x = X0 - step; x <= X1 + step; x += step) pts.push([x + (r() - .5) * step * .5, y - r() * amp]);
  let d = `M${f1(pts[0][0])} 560V${f1(pts[0][1])}`;
  if (jag) pts.slice(1).forEach(p => d += `L${f1(p[0])} ${f1(p[1])}`);
  else for (let i = 1; i < pts.length - 1; i++) d += `Q${f1(pts[i][0])} ${f1(pts[i][1])} ${f1((pts[i][0] + pts[i + 1][0]) / 2)} ${f1((pts[i][1] + pts[i + 1][1]) / 2)}`;
  const at = x => { let i = 1; while (i < pts.length - 1 && pts[i][0] < x) i++; const [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); };
  return { d: d + 'V560z', at };
}
function pine(x, y, h, w = h * .44) {
  const n = h < 26 ? 3 : h < 70 ? 5 : 7, R = [], L = [];
  for (let i = 1; i <= n; i++) { const yy = y - h + h * .93 * i / n, o = w / 2 * (i / n) ** .85; R.push(`L${f1(x + o)} ${f1(yy)}L${f1(x + o * .42)} ${f1(yy - h * .025)}`); L.unshift(`L${f1(x - o * .42)} ${f1(yy - h * .025)}L${f1(x - o)} ${f1(yy)}`); }
  return `M${f1(x)} ${f1(y - h)}${R.join('')}L${f1(x + w * .05)} ${f1(y)}H${f1(x - w * .05)}${L.join('')}z`;
}
function forest(seed, at, step, lo, hi, a = X0, b = X1, skip = null) {
  const r = rand(seed); let d = ''; for (let x = a; x < b; x += step * (.6 + r() * .8)) { const h = lo + r() * (hi - lo); if (!skip || !skip(x)) d += pine(x, at(x) + 4, h); } return d;
}
const puff = (x, y, r) => `M${f1(x - r)} ${f1(y)}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`;
function leafy(seed, at, step, lo, hi, a = X0, b = X1) {
  const r = rand(seed); let d = ''; for (let x = a; x < b; x += step * (.6 + r() * .8)) { const s = lo + r() * (hi - lo), y = at(x); d += puff(x, y - s * .5, f1(s)) + puff(x - s * .7, y, f1(s * .75)) + puff(x + s * .75, y + 1, f1(s * .7)); } return d;
}
/* Clouds and water are cut as long bars, the way a gouge leaves them */
const bar = (x, y, w, h) => `M${x} ${y}h${w}a${h / 2} ${h / 2} 0 0 1 0 ${h}h${-w}a${h / 2} ${h / 2} 0 0 1 0 ${-h}z`;
const cloud = (x, y, s = 1) => bar(f1(x + 22 * s), y, f1(62 * s), f1(9 * s)) + bar(x, f1(y + 9 * s), f1(120 * s), f1(10 * s)) + bar(f1(x + 34 * s), f1(y + 19 * s), f1(70 * s), f1(7 * s));
function ripples(seed, y1, y2, n, lo, hi, a = X0, b = X1) {
  const r = rand(seed); let d = ''; for (let i = 0; i < n; i++) { const x = a + r() * (b - a), k = r(); d += `M${f1(x)} ${f1(y1 + k * (y2 - y1))}h${f1(lo + k * r() * (hi - lo))}`; } return d;
}
const birds = list => list.map(([x, y, s]) => `M${x} ${y}q${5 * s} ${-6 * s} ${9 * s} 0q${4 * s} ${-6 * s} ${9 * s} 0`).join('');
const sky = (...k) => (p, id) => grad(id, k.map(([o, c]) => [o, p[c]]), full, 0, .68);

/* ---------- Die Alpen: the Watzmann and St. Bartholomä ---------- */
const alpen = (() => {
  const back = land(11, 292, 120, 46, true), side = land(5, 322, 96, 62, true), slope = land(8, 336, 20, 90), shore = land(21, 470, 26, 110);
  const gap = x => x > 96 && x < 352;
  return [
    sky([0, 'skyA'], [1, 'skyB']),
    p => `<circle cx="84" cy="142" r="66" fill="${p.sun}" opacity=".28"/><circle cx="84" cy="142" r="44" fill="${p.sun}"/>`,
    p => path(cloud(262, 58, 1.1) + cloud(-250, 92, 1.3) + cloud(520, 84, 1.4) + cloud(-40, 40, .8), p.cloud),
    p => path(back.d, p.far),
    p => path(side.d, p.mid),
    p => path('M12 352 92 232l22 14 24-44 20 16 46-112 14 20 12-8 26 62 14-8 30 64 18-14 86 130z', p.shade),
    p => path('M12 352 92 232l6 34-10 30 18 56zM114 246l24-44 4 40-12 34 22 76h-50zM158 218l46-112 2 46-16 40 22 50-20 48 18 62h-74l-10-70z', p.lit),
    p => path('M204 106l14 20 12-8 26 62-14-12-8 18-12-24-10 22-10-26-12 26-6-12-16 26zM138 202l20 16-8 22-10-14-12 14zM92 232l22 14-6 20-12-12-18 12zM296 236l18-14 26 42-16-8-10 10z', p.snow),
    p => path('M236 190l10 40-14 36 16 44-26-40 8-36zM270 214l14 44-8 40-10-44zM196 214l-12 40 10 40-22-38 8-34z', p.snowS),
    p => path(slope.d, p.wood) + path(forest(3, slope.at, 13, 18, 40, X0, X1, x => x > 214 && x < 332), p.wood),
    (p, id) => grad(id, [[0, p.lakeA], [1, p.lakeB]], u => `<rect x="${X0}" y="344" width="${X1 - X0}" height="200" fill="${u}"/>`),
    p => path([[348, 176, 92], [356, 160, 84], [364, 182, 66], [372, 168, 74], [381, 186, 46], [391, 176, 50], [402, 192, 26]].map(([y, x, w]) => bar(x - 20, y, w, 4)).join(''), p.lit, ' opacity=".75"'),
    p => line(ripples(4, 352, 452, 60, 14, 60), p.glint, 2, ' opacity=".7"'),
    p => path('M206 352q30-16 78-15t92 17q-38 9-88 8t-82-10z', p.meadow) + path(pine(222, 350, 46) + pine(238, 351, 36) + pine(352, 352, 42) + pine(366, 353, 30), p.wood),
    p => path('M262 350v-34h46v34zM248 350v-24a10 10 0 0 1 18 0v24zM304 350v-24a10 10 0 0 1 18 0v24z', p.white) + path('M296 350v-34h12v10a10 10 0 0 1 14 0v24z', p.shade, ' opacity=".28"'),
    p => path('M247 327q0-15 10-18q10 3 10 18zM303 327q0-15 10-18q10 3 10 18zM258 317l8-13h38l8 13zM275 305q-5-10 5-18l3-9 3 9q10 8 5 18z', p.red),
    p => path('M270 327h6v10h-6zM282 327h6v10h-6zM294 327h6v10h-6zM254 334h5v8h-5zM311 334h5v8h-5z', p.night) + line('M230 366h110M248 373h66M262 380h36', p.white, 2.4, ' opacity=".7"'),
    p => path('M118 402q22 10 52 0l-7 12h-38z', p.red) + path('M140 400v-13h7v13z', p.night) + `<circle cx="143.500" cy="383" r="4" fill="${p.night}"/>` + line('M150 392l20 20M106 420h74M116 427h46', p.glint, 2),
    p => path(shore.d, p.wood) + path(forest(17, x => shore.at(x) + 6, 24, 34, 74, X0, X1, gap), p.wood),
    p => path(pine(22, 520, 250, 112) + pine(84, 530, 168, 80) + pine(388, 525, 214, 98) + pine(336, 530, 132, 66) + pine(-70, 525, 200, 92) + pine(470, 525, 180, 88) + pine(-190, 525, 150, 74) + pine(600, 525, 170, 80) + 'M-420 486q300-26 560 8t680-14v80H-420z', p.night),
  ];
})();

/* ---------- Altstadt: gables on the river ---------- */
const altstadt = (() => {
  const r = rand(42), H = []; for (let x = X0; x < X1;) { const w = 50 + r() * 26, h = 78 + r() * 42; H.push({ x, w, h, g: 34 + r() * 18, c: H.length % 4, n: w > 62 ? 3 : 2 }); x += w; }
  const B = 338, top = h => B - h.h, roofs = land(77, 262, 16, 60), hill = land(9, 262, 66, 130);
  const body = c => H.filter(h => h.c === c).map(h => `M${f1(h.x)} ${B}V${f1(top(h))}L${f1(h.x + h.w / 2)} ${f1(top(h) - h.g)}L${f1(h.x + h.w)} ${f1(top(h))}V${B}z`).join('');
  const win = (pick, fn) => H.map((h, i) => { let d = ''; for (let fl = 0; fl * 30 + 34 < h.h; fl++) for (let k = 0; k < h.n; k++) { const q = (i * 7 + fl * 3 + k * 5) % 5; if (pick(q)) d += fn(f1(h.x + h.w * (k + 1) / (h.n + 1) - 5), f1(top(h) + 10 + fl * 30)); } return d; }).join('');
  let far = ''; { const q = rand(6); for (let x = X0; x < X1; x += 26) { const t = 268 - q() * 20; far += `M${x} 340V${f1(t)}l13-${f1(12 + q() * 8)} 13 ${f1(13)}V340z`; } }
  const arch = [-380, -240, -100, 40, 180, 320, 460, 600, 740];
  return [
    sky([0, 'skyA'], [.6, 'skyM'], [1, 'skyB']),
    p => `<circle cx="302" cy="104" r="40" fill="${p.sun}"/>`,
    p => path(cloud(20, 62, 1.2) + cloud(250, 122, 1) + cloud(-300, 110, 1.4) + cloud(540, 70, 1.3), p.cloud),
    p => path(hill.d, p.far) + path('M-250 214h14v-12h6v12h30v-26l9-12 9 12v26h26v-18h5v30h-99zM560 210h12v-14h8v14h40v-30l10-14 10 14v30h20v22H560z', p.far),
    p => path(far, p.mid),
    p => path('M148 340V154l17-92 17 92v34h20v-34l17-92 17 92v186z', p.tower),
    p => path('M165 62l17 92v186h-12V154zM219 62l17 92v186h-12V154z', p.night, ' opacity=".35"') + line('M165 62v-16M160 51h10M219 62v-16M214 51h10', p.night, 2.4) + `<circle cx="192" cy="206" r="9" fill="${p.win}"/>`,
    p => path(body(0), p.h1),
    p => path(body(1), p.h2),
    p => path(body(2), p.h3),
    p => path(body(3), p.h4),
    p => line(H.map(h => `M${f1(h.x + h.w)} ${B}V${f1(top(h))}${h.c % 2 ? '' : `M${f1(h.x + 3)} ${f1(top(h) + 30)}h${f1(h.w - 6)}M${f1(h.x + 3)} ${f1(top(h) + 60)}h${f1(h.w - 6)}M${f1(h.x + 3)} ${f1(top(h))}h${f1(h.w - 6)}M${f1(h.x + h.w * .26)} ${f1(top(h))}L${f1(h.x + h.w / 2)} ${f1(top(h) - h.g + 5)}L${f1(h.x + h.w * .74)} ${f1(top(h))}M${f1(h.x + 4)} ${f1(top(h) + 30)}l9 30M${f1(h.x + h.w - 4)} ${f1(top(h) + 30)}l-9 30`}`).join(''), p.timber, 2.6),
    p => line(H.map(h => `M${f1(h.x - 3)} ${f1(top(h) + 3)}L${f1(h.x + h.w / 2)} ${f1(top(h) - h.g - 2)}L${f1(h.x + h.w + 3)} ${f1(top(h) + 3)}`).join(''), p.roof, 7),
    p => path(win(q => q < 2, (x, y) => `M${x} ${y}h10v14h-10z`), p.timber),
    p => path(win(q => q >= 2, (x, y) => `M${x} ${y}h10v14h-10z`) + H.map(h => `M${f1(h.x + h.w / 2 - 3.5)} ${f1(top(h) - h.g * .5)}h7v9h-7z`).join(''), p.win),
    (p, id) => path(`M${X0} 334H${X1}v22H${X0}z`, p.quay) + grad(id, [[0, p.riverA], [1, p.riverB]], u => `<rect x="${X0}" y="354" width="${X1 - X0}" height="190" fill="${u}"/>`),
    p => path(H.map((h, i) => bar(f1(h.x + 8), 364 + i % 3 * 5, f1(h.w - 22), 3.4) + bar(f1(h.x + 14), 380 + i % 2 * 7, f1(h.w - 32), 3.4)).join(''), p.win, ' opacity=".75"') + line(ripples(12, 360, 400, 30, 10, 34), p.cloud, 2, ' opacity=".5"'),
    p => path(`M${X0} 404H${X1}v86H${X0}z` + arch.map(x => `M${x} 490v-18a52 50 0 0 1 104 0v18z`).join(''), p.stone, ' fill-rule="evenodd"') + path(`M${X0} 396H${X1}v11H${X0}z`, p.roof),
    p => line(arch.map(x => `M${x - 5} 472a57 55 0 0 1 114 0`).join(''), p.quay, 4) + path(arch.map(x => `M${x - 29} 490v-60l11-12 11 12v60z`).join(''), p.quay) + line(ripples(31, 470, 498, 24, 14, 40), p.win, 2.4, ' opacity=".6"'),
    p => path([-260, 30, 330, 640].map(x => `M${x - 3} 398v-74h6v74zM${x - 11} 324l4-20h14l4 20zM${x - 10} 303l10-10 10 10z`).join('') + 'M112 396v-30q0-7 7-7t7 7v30h-4v-14h-6v14zM134 396v-27q0-7 7-7t7 7v27zM113 352a6 6 0 1 1 12 0a6 6 0 1 1-12 0zM136 355a5.500 5.500 0 1 1 11 0a5.500 5.500 0 1 1-11 0z', p.night) + path([-260, 30, 330, 640].map(x => `M${x - 6} 321l2.600-14h6.800l2.600 14z`).join(''), p.win),
  ];
})();

/* ---------- Der Schwarzwald: moon over the farmhouse ---------- */
const schwarzwald = (() => {
  const a = land(3, 232, 46, 120), b = land(14, 262, 40, 100), c = land(25, 296, 34, 110), d = land(36, 330, 26, 130), m = land(47, 372, 10, 160);
  const mist = (y, h) => (p, id) => grad(id, [[0, p.mist + '00'], [.55, p.mist + 'b0'], [1, p.mist + '00']], u => `<rect x="${X0}" y="${y}" width="${X1 - X0}" height="${h}" fill="${u}"/>`);
  return [
    sky([0, 'skyA'], [1, 'skyB']),
    p => `<circle cx="256" cy="132" r="84" fill="${p.sun}" opacity=".22"/><circle cx="256" cy="132" r="58" fill="${p.sun}"/>`,
    p => path(bar(196, 146, 150, 7) + bar(176, 160, 96, 6) + bar(-260, 80, 170, 9) + bar(-210, 94, 90, 7) + bar(500, 96, 180, 9) + bar(560, 110, 80, 7) + bar(20, 66, 84, 7) + bar(44, 78, 40, 5), p.cloud),
    p => path(a.d, p.g1),
    p => path(b.d, p.g2) + path(forest(51, b.at, 9, 10, 20), p.g2),
    mist(226, 90),
    p => path(c.d, p.g3) + path(forest(52, c.at, 12, 18, 36), p.g3),
    mist(268, 90),
    p => path(d.d, p.g4) + path(forest(53, d.at, 17, 34, 64, X0, X1, x => x > 100 && x < 292), p.g4),
    p => path(m.d, p.meadow),
    p => path('M128 372v-44h132v44z', p.wood) + path('M128 350h132v5H128zM140 355v17M152 355v17', p.timber) + path('M160 350v-12h72v12z', p.timber, ' opacity=".5"'),
    p => path('M104 338l38-58q4-6 11-6h84q7 0 11 6l38 58q-92-12-182 0z', p.roof) + line('M126 316q68-9 138 0M138 298q56-7 114 0', p.timber, 2, ' opacity=".45"') + path('M204 276v-20h12v20z', p.timber),
    p => path('M142 358h13v12h-13zM170 358h13v12h-13zM212 358h13v12h-13zM236 358h13v12h-13zM168 338h12v9h-12zM189 338h12v9h-12zM210 338h12v9h-12zM184 308l10-13 10 13z', p.win),
    p => line('M210 250q-12-14 0-28t0-28q-9-12 2-24', p.smoke, 7, ' opacity=".8"'),
    p => path('M196 374q-6 22-44 38t-30 52q4 24-20 60h98q-16-34 0-64t18-46q2-20-12-40z', p.stream) + line('M170 408h22M150 432h34M142 462h30M150 486h34', p.g1, 2.4, ' opacity=".7"'),
    p => path(pine(82, 392, 118, 56) + pine(48, 404, 150, 70) + pine(-30, 400, 130, 60) + pine(-110, 396, 110, 54) + pine(-200, 402, 140, 64) + pine(-300, 398, 120, 56), p.g5),
    p => path(pine(312, 394, 120, 56) + pine(346, 404, 158, 72) + pine(430, 400, 130, 60) + pine(520, 396, 112, 54) + pine(610, 404, 146, 66) + pine(720, 398, 124, 58), p.g5),
    p => path('M248 418c-2-11 4-17 15-17h17c4-1 6-5 6-11l1-9c1-5 7-6 11-3l7 4c2 2 0 5-3 5h-6l-1 12c-1 9-5 14-9 17l1 22h-4l-3-18-18-1-4 19h-4l1-20c-4 0-6 0-7 0z', p.night) + line('M293 378l-7-11-1-12M287 368l-9-5M297 378l3-12 6-10M300 366l10-3', p.night, 2.4),
    p => path('M-420 448q170-26 330 2t300 4 300-12 310 6v112H-420z', p.g5) + line([...Array(60)].map((_, i) => { const x = X0 + i * 21, k = i * 37 % 11; return `M${x} 456q${k - 5} -10 ${(k - 5) * 2} ${-14 - k}M${x} 456q${4 - k} -8 ${(4 - k) * 1.6} ${-10 - k}`; }).join(''), p.g5, 2.4),
    p => path(pine(6, 540, 372, 158) + pine(392, 540, 336, 150) + pine(-130, 540, 260, 120) + pine(500, 540, 280, 126) + pine(-280, 540, 220, 110) + pine(640, 540, 240, 112) + pine(770, 540, 200, 100) + 'M-420 496q310-24 620 4t620-8v80H-420z', p.night),
  ];
})();

/* ---------- Nordsee: the lighthouse behind the dunes ---------- */
const nordsee = (() => {
  const wave = (y, w, h) => { let d = `M${X0} 560V${y}`; for (let x = X0; x < X1; x += w) d += `q${w * .28} ${-h} ${w * .62} ${-h * .1}q${w * .16} ${h * .5} ${w * .38} ${h * .1}`; return d + 'V560z'; };
  const tuft = (x, y, s) => [[-9, -24], [-4, -32], [2, -36], [7, -30], [12, -20]].map(([a, b]) => `M${x} ${y}q${f1(a * .2 * s)} ${f1(b * .6 * s)} ${f1(a * s)} ${f1(b * s)}`).join('');
  return [
    sky([0, 'skyA'], [1, 'skyB']),
    p => `<circle cx="104" cy="176" r="74" fill="${p.sun}" opacity=".3"/><circle cx="104" cy="176" r="48" fill="${p.sun}"/>`,
    p => path(cloud(214, 46, 1.2) + cloud(-280, 70, 1.5) + cloud(520, 96, 1.4) + cloud(18, 96, .8), p.cloud),
    p => `<rect x="${X0}" y="262" width="${X1 - X0}" height="280" fill="${p.s1}"/>`,
    p => path([[268, 60, 88], [277, 72, 66], [286, 54, 98], [296, 78, 54], [306, 64, 78]].map(([y, x, w]) => bar(x, y, w, 4)).join(''), p.sun),
    p => path('M-180 262l2-44 26 44zM-184 262v-36l-18 36zM470 262l2-38 22 38zM466 262v-30l-15 30zM176 262l1-24 14 24zM173 262v-19l-10 19z', p.white) + path('M-206 264h60l-8 8h-44zM448 264h50l-7 7h-36zM160 264h34l-5 5h-24z', p.night),
    p => path(wave(304, 62, 9), p.s2),
    p => line(ripples(9, 312, 336, 34, 16, 44), p.white, 2.4, ' opacity=".75"'),
    p => path(wave(344, 88, 14), p.s3) + line(ripples(19, 356, 400, 30, 20, 60), p.s1, 2.6),
    p => path('M86 366l3-122q50 46 58 116zM79 364l1-104q-34 46-38 104z', p.white) + path('M89 290q34 8 49 34l-49-2zM79 300l-20 22 20-1z', p.red) + path('M34 370h124q-10 24-30 24H58q-16 0-24-24z', p.night),
    p => path('M283 128-420-12v238zM299 128 820 50v156z', p.beam, ' opacity=".34"'),
    p => path('M-420 420q120-30 260-6t260-16 190-50 190-6 340 30v190H-420z', p.sandS),
    p => path('M268 376l8-224h30l8 224z', p.white) + path('M296 152h10l8 224h-12z', p.night, ' opacity=".18"'),
    p => path('M274.500 196h33l1.600 44h-36.200zM271.400 284h39.200l1.600 44h-42.400z', p.red),
    p => path('M270 144h42v9h-42zM276 142l3-26h24l3 26zM273 116q18-28 36 0z', p.night) + path('M282 138l1.600-18h5v18zM292 138v-18h5l1.600 18z', p.sun) + line('M291 98v-10', p.night, 3),
    p => path('M214 376v-24h44v24zM326 376v-24h50v24z', p.white) + path('M208 354l11-18h34l11 18zM320 354l11-18h40l11 18z', p.red) + path('M224 360h7v9h-7zM242 360h7v9h-7zM336 360h7v9h-7zM356 360h7v9h-7z', p.night),
    p => path('M-420 462q150-44 300-18t230-10 170-58 190 6 350 40v140H-420z', p.sand),
    p => path('M110 434q90-10 170-58 26-8 46-4-50 30-76 70t-120 60 80-40-100-28z', p.sandS) + line('M-340 460q70-20 140-12M-280 482q60-12 110-4M430 410q60-4 110 12M470 440q50 0 90 12', p.sandS, 4),
    p => `<g transform="translate(128 10)">` + path('M66 484V424q0-26 26-26h32q26 0 26 26v60z', p.white) + path('M78 398h12v40H78zM102 396h12v42h-12zM126 398h12v40h-12z', p.red) + path('M74 438h68v46H74z', p.night) + path('M78 458h60v9H78z', p.white) + path('M62 480h92v10H62z', p.wood) + '</g>',
    p => line([[8, 500, 1.6], [38, 512, 1.2], [96, 486, 1.5], [132, 506, 1.1], [62, 474, 1], [330, 430, 1], [362, 470, 1.6], [396, 500, 1.9], [316, 506, 1.3], [-90, 492, 1.7], [-200, 480, 1.4], [-320, 500, 1.8], [470, 470, 1.5], [560, 486, 1.8], [700, 480, 1.6]].map(t => tuft(...t)).join(''), p.grass, 3) + line(birds([[176, 118, 1.3], [206, 100, 1], [150, 92, .9], [-120, 150, 1.3], [560, 160, 1.2]]), p.night, 2.8),
  ];
})();

/* ---------- Der Viadukt: steam over an autumn valley ---------- */
const viadukt = (() => {
  const a = land(61, 292, 52, 130), b = land(62, 352, 46, 120), v = land(64, 430, 14, 150), T = 236;
  const arches = []; for (let x = -396; x < 800; x += 56) arches.push(x);
  const field = land(65, 462, 18, 170);
  const cars = [40, 108, 176];
  return [
    sky([0, 'skyA'], [1, 'skyB']),
    p => `<circle cx="290" cy="124" r="78" fill="${p.sun}" opacity=".3"/><circle cx="290" cy="124" r="52" fill="${p.sun}"/>`,
    p => path(cloud(-280, 60, 1.5) + cloud(10, 48, 1) + cloud(560, 70, 1.3), p.cloud),
    p => path(a.d, p.far),
    p => path(b.d, p.mid) + path(leafy(71, b.at, 22, 8, 15), p.mid) + path(land(67, 402, 26, 100).d, p.valley) + path(leafy(72, land(67, 402, 26, 100).at, 30, 7, 12), p.valley),
    p => path(puff(262, 186, 11) + puff(242, 174, 16) + puff(214, 164, 20) + puff(180, 158, 22) + puff(142, 154, 19) + puff(106, 156, 22) + puff(66, 150, 18) + puff(30, 152, 13) + puff(-4, 148, 10), p.steam),
    p => path(`${cars.map(x => `M${x} 226v-24q0-5 5-5h54q5 0 5 5v24z`).join('')}M244 226v-30h22v8h36q10 0 10 12v10zM284 204v-13h9v13zM271 204q0-8 5-8t5 8z`, p.night) + path('M240 190h30v5h-30z', p.red),
    p => path(cars.map(x => [6, 20, 34, 48].map(k => `M${x + k} 204h10v9h-10z`).join('')).join('') + 'M249 202h11v9h-11z', p.win) + path(cars.map(x => puff(x + 14, 228, 5) + puff(x + 50, 228, 5)).join('') + [254, 272, 288, 302].map(x => puff(x, 227, 6)).join(''), p.red),
    p => path(`M${X0} ${T}H${X1}V470H${X0}z` + arches.map(x => `M${x} 470V290a21 24 0 0 1 42 0V470z`).join(''), p.brick, ' fill-rule="evenodd"'),
    p => path(arches.map(x => `M${x + 42} 470V282l7-8 1 196z`).join('') + arches.map(x => `M${x} 290a21 24 0 0 1 42 0h-5a16 19 0 0 0-32 0z`).join(''), p.brickL),
    p => path(`M${X0} ${T - 4}H${X1}v9H${X0}z`, p.brickL) + path(arches.map(x => `M${x - 14} 340h14v6h-14zM${x - 14} 396h14v6h-14z`).join(''), p.brickD) + path(`M${X0} ${T + 5}H${X1}v4H${X0}z`, p.brickD),
    p => path('M-420 560V290q120 10 220 60t250 76q150 18 290-2 60-40 170-74T820 280v280z', p.slope),
    p => path(leafy(81, x => x < 200 ? 352 + (x + 200) * .42 : 372 - (x - 500) * .36, 24, 12, 24, -400, 22) + leafy(82, x => 440 - (x - 340) * .3, 24, 12, 24, 360, 800), p.leafA),
    p => path(leafy(83, x => 372 + (x + 200) * .36, 46, 12, 22, -380, 40) + leafy(84, x => 452 - (x - 340) * .28, 46, 12, 22, 350, 800), p.leafB),
    p => path('M176 426q-22 14 8 26t-22 30-44 78h128q-10-44 12-70t-14-40-26-24z', p.river),
    p => line('M184 434h22M196 446h30M176 462h40M160 478h44M150 496h52', p.cloud, 2.6, ' opacity=".8"'),
    p => path('M256 440v-20h26v20zM290 442v-30h16v30zM316 444v-18h26v18zM112 446v-18h24v18zM84 440v-16h20v16z', p.white) + path('M290 442v-30h5v30z', p.brickD, ' opacity=".35"'),
    p => path('M252 421l17-14 17 14zM288 413l10-36 10 36zM312 427l17-13 17 13zM108 429l16-13 16 13zM80 425l14-11 14 11z', p.red) + path('M265 426h7v7h-7zM325 432h7v6h-7zM120 434h6v6h-6z', p.night),
    p => path(field.d, p.field) + line([...Array(44)].map((_, i) => `M${X0 + i * 29} 560q${8 - i * .4} -50 ${24 - i} ${-92 + i % 3 * 3}`).join(''), p.leafA, 2.4, ' opacity=".55"'),
    p => path(leafy(95, () => 528, 62, 34, 56, X0, 70) + leafy(96, () => 528, 62, 34, 56, 366, X1) + 'M-420 516q300-18 620 6t620-10v60H-420z', p.night) + line(birds([[96, 98, 1.3], [128, 82, 1], [70, 78, .9], [-160, 160, 1.2], [520, 180, 1.2]]), p.night, 2.8),
  ];
})();

/* ---------- Berliner Nacht: the tower, the gate and the last S-Bahn ---------- */
const berlin = (() => {
  const r = rand(90), blocks = (n, lo, hi, w0, w1, s) => { const q = rand(s), o = []; for (let x = X0; x < X1;) { const w = w0 + q() * (w1 - w0), h = lo + q() * (hi - lo); o.push([f1(x), f1(w), f1(h)]); x += w + q() * n; } return o; };
  const far = blocks(2, 34, 92, 22, 46, 4), near = blocks(8, 46, 104, 40, 70, 15).filter(([x, w]) => x + w < 40 || x > 344);
  const lit = (list, base, gx, gy, w, h, s, odds) => { const q = rand(s); let d = ''; for (const [x, bw, bh] of list) for (let a = x + 6; a + w < x + bw - 3; a += gx) for (let b = base - bh + 8; b < base - 14; b += gy) if (q() < odds) d += `M${f1(a)} ${f1(b)}h${w}v${h}h-${w}z`; return d; };
  const stars = [...Array(70)].map(() => [f1(X0 + r() * (X1 - X0)), f1(8 + r() * 170), f1(.8 + r() * 1.5)]);
  const cars = [-392, -262, -132, -2, 128, 258, 388, 518, 648], arch = []; for (let x = -410; x < 800; x += 82) arch.push(x);
  return [
    sky([0, 'skyA'], [.55, 'skyM'], [1, 'skyB']),
    p => path('M92 62a31 31 0 1 0 22 44a27 27 0 1 1-22-44z', p.sun),
    p => path(stars.map(([x, y, s]) => puff(x, y, s)).join(''), p.white),
    p => path(cloud(256, 150, 1.1) + cloud(-260, 170, 1.4) + cloud(20, 186, .9) + cloud(540, 150, 1.4), p.cloud),
    p => path(far.map(([x, w, h]) => `M${x} 330V${330 - h}h${w}V330z`).join(''), p.b1),
    p => path(lit(far, 330, 8, 11, 3, 4.5, 2, .5), p.win),
    p => path('M262 330v-44h12v-22h8v22h6v-12q0-34 34-40v-12h4v12q34 6 34 40v12h6v-22h8v22h12v44z', p.b2) + path('M288 274q0-34 34-40-16 14-16 40z', p.b1),
    p => path('M192 330l5-182h6l5 182zM197.500 96h5V50h-5z', p.b3) + path('M199 50h2V14h-2z', p.white) + path('M199 24h2v8h-2zM199 40h2v8h-2z', p.red),
    p => `<circle cx="200" cy="122" r="27" fill="${p.white}"/>` + path('M200 95a27 27 0 0 1 0 54q14-27 0-54z', p.b2, ' opacity=".45"'),
    p => path('M173.500 118h53v9h-53z', p.red) + path('M178 120.500h4v4h-4zM187 120.500h4v4h-4zM196 120.500h4v4h-4zM205 120.500h4v4h-4zM214 120.500h4v4h-4z', p.win) + path('M190 102q-10 5-12 13h7q2-7 8-11z', p.sun),
    p => path(near.map(([x, w, h]) => `M${x} 336V${336 - h}h${w}V336z`).join(''), p.b3),
    p => path(lit(near, 336, 13, 16, 7, 8, 5, .58), p.win),
    p => path('M62 338v-62h-4v-9h104v9h-4v62zM74 267v-15h72v15z', p.gate) + path('M54 338v-34h10v34zM156 338v-34h10v34z', p.gate),
    p => path('M68 338v-58h11v58zM85 338v-58h11v58zM104 338v-58h12v58zM124 338v-58h11v58zM141 338v-58h11v58z', p.b3) + path('M94 252v-9l6-7 3 5 4-9 3 6 5-5 2 8 5-2v13z', p.teal) + line('M110 232v-12M106 222h8', p.teal, 2.4),
    p => path(`M${X0} 352H${X1}v46H${X0}z` + arch.map(x => `M${x} 398v-10a30 24 0 0 1 60 0v10z`).join(''), p.b2, ' fill-rule="evenodd"') + path(`M${X0} 347H${X1}v7H${X0}z`, p.b1),
    p => path(cars.map(x => `M${x} 345v-27q0-6 6-6h112q6 0 6 6v27z`).join(''), p.sbahn) + path(cars.map(x => `M${x} 336h124v9h-124z`).join(''), p.red),
    p => path(cars.map(x => [8, 40, 72, 98].map((k, i) => `M${x + k} 317h${i === 3 ? 18 : 25}v12h-${i === 3 ? 18 : 25}z`).join('')).join(''), p.night) + path(cars.map(x => [12, 46, 80].map(k => puff(x + k, 325, 3)).join('')).join(''), p.win),
    (p, id) => grad(id, [[0, p.riverA], [1, p.riverB]], u => `<rect x="${X0}" y="397" width="${X1 - X0}" height="150" fill="${u}"/>`),
    p => path([[402, 12], [409, 20], [417, 10], [425, 24], [434, 14], [444, 22], [455, 10], [466, 18]].map(([y, w]) => bar(200 - w, y, w * 2, 3.6)).join(''), p.white, ' opacity=".85"') + path(arch.map((x, i) => bar(x + 6, 406 + i % 3 * 5, 36, 3.4) + bar(x + 16, 424 + i % 2 * 7, 22, 3.4) + bar(x - 6, 446 + i % 4 * 4, 30, 3.4)).join(''), p.win, ' opacity=".8"') + line(ripples(7, 404, 480, 34, 10, 40), p.skyB, 2.4, ' opacity=".7"'),
    p => path('M-420 478H820v80H-420z', p.night) + path([-340, -180, -20, 60, 340, 480, 640].map(x => `M${x - 2} 480v-66h4v66zM${x - 8} 414h16l-3-12h-10z`).join(''), p.night) + path([-340, -180, -20, 60, 340, 480, 640].map(x => puff(x, 407, 5)).join(''), p.win) + path('M252 480v-26q0-8 7-8t7 8v26zM272 480v-24q0-7 6-7t6 7v24zM253.500 439a5.500 5.500 0 1 1 11 0a5.500 5.500 0 1 1-11 0zM273 443a5 5 0 1 1 10 0a5 5 0 1 1-10 0z', p.night),
  ];
})();

const PRINTS = [
  { id: 'alpen', accent: '#ffb497', y: 170,  title: 'Die Alpen', subtitle: 'Königssee, Bayern', layers: alpen, inks: { night: '#1c1a3b', skyA: '#5a68b8', skyB: '#ffc9a8', sun: '#ffe1a6', cloud: '#ffe9dc', far: '#a596cf', mid: '#7a6db5', shade: '#4d4190', lit: '#f5846b', snow: '#fff4ea', snowS: '#b9b0e4', wood: '#2c2a5e', lakeA: '#8f8fd2', lakeB: '#45468f', glint: '#ffd8c0', meadow: '#4f7f72', white: '#fff6ee', red: '#d8402f' } },
  { id: 'altstadt', accent: '#ffd9a0', y: 168,  title: 'Altstadt', subtitle: 'Fachwerk am Fluss', layers: altstadt, inks: { night: '#2a1430', skyA: '#3d5a9c', skyM: '#b77fb0', skyB: '#ffc28c', sun: '#fff0c4', cloud: '#ffd9c2', far: '#a3719f', mid: '#84548a', tower: '#6b3f78', h1: '#f7e3cc', h2: '#df6a4c', h3: '#f2ae4e', h4: '#5d93a6', timber: '#4a2340', roof: '#8c2f3f', win: '#ffd970', quay: '#b98a93', riverA: '#5b6fae', riverB: '#33336f', stone: '#714263' } },
  { id: 'schwarzwald', accent: '#e6ee9c', y: 190,  title: 'Schwarzwald', subtitle: 'Mond und Nebel', layers: schwarzwald, inks: { night: '#0c2623', skyA: '#1f5f63', skyB: '#b9e0c3', sun: '#fff0b8', cloud: '#d9f0d6', g1: '#8cc9b0', g2: '#62ab97', g3: '#3d8a7c', g4: '#266a61', g5: '#154742', mist: '#d4f0dc', meadow: '#7db567', wood: '#8a4a2e', timber: '#3a1d18', roof: '#5f2f28', win: '#ffd45c', smoke: '#e6f5e4', stream: '#c4ebdf' } },
  { id: 'nordsee', accent: '#9fe8e2', y: 128,  title: 'Nordsee', subtitle: 'Leuchtturm hinter den Dünen', layers: nordsee, inks: { night: '#0c2f47', beam: '#ffd35c', skyA: '#58bcc9', skyB: '#fff0cc', sun: '#ffd35c', cloud: '#fffaf0', s1: '#5fb8c2', s2: '#2d8ea6', s3: '#176a8c', white: '#fffaf0', red: '#e2452f', sand: '#f6d28f', sandS: '#dfa962', wood: '#8c5230', grass: '#4d7a3e' } },
  { id: 'viadukt', accent: '#ffc98a', y: 138, tone: '#c4708a',  title: 'Der Viadukt', subtitle: 'Dampf über dem Tal', layers: viadukt, inks: { night: '#35122b', skyA: '#6fb3bd', skyB: '#ffe6b0', sun: '#fff3cf', cloud: '#fff6e2', far: '#c5b98a', mid: '#d9a24c', valley: '#b5652f', steam: '#ffffff', win: '#ffe08a', brick: '#a8452f', brickL: '#e07a4c', brickD: '#6e2430', slope: '#7d8a4a', leafA: '#f0912c', leafB: '#d13f2c', river: '#4f9fb3', white: '#fff3df', red: '#cf3a2b', field: '#d8a23c' } },
  { id: 'berlin', accent: '#cdb8ff', y: 196,  title: 'Berliner Nacht', subtitle: 'Die letzte S-Bahn', layers: berlin, inks: { night: '#15103a', skyA: '#1d1a5c', skyM: '#6a3aa0', skyB: '#ff8fa6', sun: '#ffe9b0', cloud: '#b45fb0', b1: '#8a4fae', b2: '#5d3796', b3: '#37257a', win: '#ffd75e', white: '#fff2f4', red: '#e83f4c', gate: '#f0b27c', teal: '#63c2b0', sbahn: '#ffc233', riverA: '#7a44a4', riverB: '#2b1f6b' } },
];

/* The unprinted state: every ink pulled down to one tone of the print's darkest colour */
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const blend = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
const ghostOf = (inks, tone = inks.skyA) => Object.fromEntries(Object.entries(inks).map(([k, c]) => { const [r, g, b] = rgb(c), l = (r * .3 + g * .59 + b * .11) / 255; return [k, k === 'beam' ? 'none' : k === 'night' ? blend(c, '#000000', .18) : blend(inks.night, blend(tone, '#ffffff', .3), .04 + l * .5)]; }));
for (const x of PRINTS) x.ghost = ghostOf(x.inks, x.tone);

/* Alternate seasonal / time-of-day editions (seeds 7..12 = Edition II, 13..18 = Edition III) */
const EDITIONS = [
  null,
  {
    alpen: { label: 'Winter', accent: '#b8e0ff', inks: { night: '#122238', skyA: '#2f5a87', skyB: '#d8eefc', sun: '#ffffff', cloud: '#edf7ff', far: '#8eb2d1', mid: '#5f87ab', shade: '#315478', lit: '#b5d6f0', snow: '#ffffff', snowS: '#9ab7d4', wood: '#1c334a', lakeA: '#6c9ec4', lakeB: '#284a6e', glint: '#d8f0ff', meadow: '#6e96a3', red: '#c83e32' } },
    altstadt: { label: 'Herbst', accent: '#f4b183', inks: { night: '#2b1812', skyA: '#5f4b66', skyM: '#b86c52', skyB: '#f5c390', sun: '#ffe3a8', cloud: '#f9dcc2', far: '#9c6e60', mid: '#7d4f43', tower: '#5e3830', h1: '#f0dac0', h2: '#c95636', h3: '#dfa03d', h4: '#808f78', timber: '#3d1f18', roof: '#7c2e22', win: '#ffd666', quay: '#a67b6c', riverA: '#6c687c', riverB: '#382a38', stone: '#683f36' } },
    schwarzwald: { label: 'Morgennebel', accent: '#f7d6b5', inks: { night: '#1e2430', skyA: '#6b7fa3', skyB: '#f5d2be', sun: '#fff1db', cloud: '#fcece3', g1: '#d9c7c0', g2: '#a89cb0', g3: '#77768f', g4: '#4f556e', g5: '#2d354a', mist: '#f2e4df', meadow: '#8fa382', wood: '#704436', timber: '#36211e', roof: '#5a322d', win: '#ffcb57', smoke: '#f5ece9', stream: '#cad4e3' } },
    nordsee: { label: 'Sturm', accent: '#ffd3a6', inks: { night: '#16202e', beam: '#ffe27a', skyA: '#3b4f69', skyB: '#d9c2ab', sun: '#ffdfb0', cloud: '#d1d5de', s1: '#59748a', s2: '#375166', s3: '#213647', white: '#eef2f5', red: '#c44233', sand: '#ccb187', sandS: '#a68b65', wood: '#5e3e2c', grass: '#4f664a' } },
    viadukt: { label: 'Goldene Stunde', accent: '#ffd97d', tone: '#c98842', inks: { night: '#2b1b12', skyA: '#4e6f8c', skyB: '#ffd485', sun: '#fff0b3', cloud: '#ffecc7', far: '#bfa06e', mid: '#c98b3c', valley: '#8f5524', brick: '#9c3e26', brickL: '#de8347', brickD: '#591f1b', slope: '#858040', leafA: '#f2a42c', leafB: '#cc4b24', river: '#47849e', field: '#d49d3b' } },
    berlin: { label: 'Morgengrauen', accent: '#ffcfab', inks: { night: '#1b1d36', skyA: '#2e416e', skyM: '#a86b88', skyB: '#ffba99', sun: '#fff0cc', cloud: '#f5b8a4', b1: '#7e6b9c', b2: '#564d7d', b3: '#363259', win: '#ffe082', white: '#fff6f0', red: '#d9483b', gate: '#e8b690', teal: '#6bb0ab', sbahn: '#f5bc36', riverA: '#806994', riverB: '#2d335c' } },
  },
  {
    alpen: { label: 'Abendrot', accent: '#ff9e8a', inks: { night: '#261429', skyA: '#4a2c5e', skyB: '#ff9d80', sun: '#ffd1a6', cloud: '#ffc4b8', far: '#996488', mid: '#78466e', shade: '#4f284c', lit: '#f57662', snow: '#ffe6dc', snowS: '#b57b94', wood: '#301a30', lakeA: '#8a5d8a', lakeB: '#382047', glint: '#ffbeab', meadow: '#524f54', red: '#cf382b' } },
    altstadt: { label: 'Mitternacht', accent: '#9fc5ff', inks: { night: '#0d1629', skyA: '#132445', skyM: '#244173', skyB: '#5173a8', sun: '#e6f0ff', cloud: '#8aa4cc', far: '#36507a', mid: '#253c61', tower: '#1b2d4d', h1: '#c4cdd9', h2: '#7a5256', h3: '#a6875c', h4: '#3b6478', timber: '#152036', roof: '#4d2b38', win: '#ffd65c', quay: '#576885', riverA: '#284575', riverB: '#12203b', stone: '#2b3e5e' } },
    schwarzwald: { label: 'Herbst', accent: '#f2b880', inks: { night: '#241814', skyA: '#4a3d4f', skyB: '#e8b692', sun: '#ffebb8', cloud: '#f2d8c4', g1: '#d99e6c', g2: '#b56e43', g3: '#87482c', g4: '#592e20', g5: '#381e18', mist: '#ebd0bd', meadow: '#9c7c48', wood: '#6e3a23', timber: '#2e1612', roof: '#59231d', win: '#ffcb5c', smoke: '#f2dfd5', stream: '#8ea8bd' } },
    nordsee: { label: 'Sonnenuntergang', accent: '#ffb085', inks: { night: '#1f1933', beam: '#ffe27a', skyA: '#543b70', skyB: '#ffb385', sun: '#ffdb99', cloud: '#ffc8ad', s1: '#7d6394', s2: '#4d4173', s3: '#2a2852', white: '#fff0e6', red: '#d94532', sand: '#e6ae7a', sandS: '#ba8154', wood: '#6b3a26', grass: '#546640' } },
    viadukt: { label: 'Winter', accent: '#cbe4ff', tone: '#7d9ec2', inks: { night: '#182436', skyA: '#4d7094', skyB: '#e1effa', sun: '#ffffff', cloud: '#f2f7fc', far: '#a6bed4', mid: '#84a0ba', valley: '#5f7b94', brick: '#8f473f', brickL: '#c26e63', brickD: '#572826', slope: '#8fa3b0', leafA: '#d9e6f0', leafB: '#b0c4d4', river: '#4e80a3', field: '#c7d8e6' } },
    berlin: { label: 'Smaragd', accent: '#8ef0d0', inks: { night: '#0c2429', skyA: '#133d47', skyM: '#1f6e70', skyB: '#7ad4c2', sun: '#e0fff6', cloud: '#5ab0a6', b1: '#358285', b2: '#235e66', b3: '#153d47', win: '#ffe169', white: '#f0fffc', red: '#e04f58', gate: '#b8e0d2', teal: '#7af0cf', sbahn: '#ffc83d', riverA: '#24757a', riverB: '#10363d' } },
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

/* The colour each block is printed in, for the row of swatches under the picture */
const blockColours = seed => { const { print } = getPrintMeta(seed); return print.swatches ||= print.layers.map((fn, i) => [...fn(print.inks, 's' + i).matchAll(/(?:fill|stroke|stop-color)="(#[0-9a-f]{6})/g)].map(m => m[1]).find(c => c !== print.inks.night) || print.accent); };
const stripBox = (seed, w = 1200, h = 200) => `${200 - w / 2} ${getPrintMeta(seed).print.y} ${w} ${h}`;
/* The same drawing as an image address, so a page can show many of them cheaply */
const shots = new Map();
const printShot = (seed, n, box) => { const k = [(Math.max(1, Math.floor(seed)) - 1) % TOTAL_EDITIONS, n, box].join(); if (!shots.has(k)) shots.set(k, 'data:image/svg+xml,' + encodeURIComponent(renderPrintSvg(seed, n, false, 'i', box))); return shots.get(k); };

/* seed: which print. n: blocks inked. fresh: animate the newest block. box: the part of the scene to show. */
function renderPrintSvg(seed = 1, n = 0, fresh = false, idPrefix = 'pr', box = '0 0 400 500', fit = 'xMidYMid slice') {
  const { print } = getPrintMeta(seed); n = Math.max(0, Math.min(print.layers.length, n));
  const body = print.layers.map((fn, i) => {
    const id = `${idPrefix}-${print.id}-${i}`, ink = () => fn(print.inks, id), dry = () => fn(print.ghost, id + 'g');
    if (i >= n) return dry();
    return fresh && i === n - 1 ? `${dry()}<g class="just-inked">${ink()}</g>` : ink();
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" preserveAspectRatio="${fit}" role="img" aria-label="${print.title}, ${n} of ${print.layers.length} blocks printed">${body}</svg>`;
}
return { PRINTS, TOTAL_EDITIONS, getPrintMeta, printById, renderPrintSvg, blockColours, stripBox, printShot };
})();
