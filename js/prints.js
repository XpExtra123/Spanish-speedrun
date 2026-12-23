// Eight Latin American landscapes, each cut into 20 blocks of ink. DOM-free, so test/check.js can run it in Node.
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
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const blend = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
const circle = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${more}/>`;
const box = (x, y, w, h) => `M${f1(x)} ${f1(y)}h${f1(w)}v${f1(h)}h${f1(-w)}z`;
const puff = (x, y, r) => `M${f1(x - r)} ${f1(y)}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`;
const bar = (x, y, w, h) => `M${f1(x)} ${f1(y)}h${f1(w)}a${f1(h / 2)} ${f1(h / 2)} 0 0 1 0 ${f1(h)}h${f1(-w)}a${f1(h / 2)} ${f1(h / 2)} 0 0 1 0 ${f1(-h)}z`;
const cloud = (x, y, s = 1) => bar(x + 22 * s, y, 62 * s, 9 * s) + bar(x, y + 9 * s, 120 * s, 10 * s) + bar(x + 34 * s, y + 19 * s, 70 * s, 7 * s);
const clouds = (list, c, under) => path(list.map(a => cloud(...a)).join(''), c) + path(list.map(([x, y, k = 1]) => bar(x + 34 * k, y + 19 * k, 70 * k, 7 * k) + bar(x + 62 * k, y + 13.5 * k, 44 * k, 3.6 * k)).join(''), under);
const sky = (...k) => (p, id) => grad(id, k.map(([o, c]) => [o, p[c]]), full, 0, .72);
const birds = list => list.map(([x, y, s]) => `M${f1(x)} ${f1(y)}q${f1(5 * s)} ${f1(-6 * s)} ${f1(10 * s)} 0q${f1(5 * s)} ${f1(-6 * s)} ${f1(10 * s)} 0`).join('');
const star = (x, y, r) => 'M' + [...Array(10)].map((_, i) => { const t = Math.PI * (i / 5 - .5), q = i % 2 ? r * .42 : r; return `${f1(x + q * Math.cos(t))} ${f1(y + q * Math.sin(t))}`; }).join('L') + 'z';

function land(seed, y, amp, step, jag = false) {
  const r = rand(seed), pts = [];
  for (let x = X0 - step; x <= X1 + step; x += step) pts.push([x + (r() - .5) * step * .45, y - r() * amp]);
  let d = `M${f1(pts[0][0])} 560V${f1(pts[0][1])}`;
  if (jag) pts.slice(1).forEach(p => { d += `L${f1(p[0])} ${f1(p[1])}`; });
  else for (let i = 1; i < pts.length - 1; i++) d += `Q${f1(pts[i][0])} ${f1(pts[i][1])} ${f1((pts[i][0] + pts[i + 1][0]) / 2)} ${f1((pts[i][1] + pts[i + 1][1]) / 2)}`;
  const at = x => { let i = 1; while (i < pts.length - 1 && pts[i][0] < x) i++; const [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); };
  return { d: d + 'V560z', at, pts };
}
const flanks = (l, side = -1, deep = 48) => l.pts.map((p, i) => { const a = l.pts[i + side]; return a && a[1] > p[1] + 8 ? `M${f1(p[0])} ${f1(p[1])}L${f1(a[0])} ${f1(a[1])}L${f1(a[0] - side * 12)} ${f1(a[1] + deep * .7)}L${f1(p[0] - side * 10)} ${f1(p[1] + deep)}z` : ''; }).join('');
function ripples(seed, y1, y2, n, lo, hi, a = X0, b = X1) {
  const r = rand(seed); let d = '';
  for (let i = 0; i < n; i++) { const x = a + r() * (b - a), k = r(); d += `M${f1(x)} ${f1(y1 + k * (y2 - y1))}h${f1(lo + k * r() * (hi - lo))}`; }
  return d;
}
function palm(x, y, h, lean = 14) {
  const tx = x + lean, ty = y - h, r = h * .28;
  const trunk = `M${f1(x - 3)} ${f1(y)}Q${f1(x + lean * .45)} ${f1(y - h * .5)} ${f1(tx - 1.5)} ${f1(ty)}L${f1(tx + 2)} ${f1(ty)}Q${f1(x + lean * .45 + 4)} ${f1(y - h * .5)} ${f1(x + 4)} ${f1(y)}z`;
  const fronds = [[-1.05, -.38], [-1.25, .15], [-.72, -.85], [.08, -.92], [.72, -.72], [1.18, -.16], [1.05, .36]]
    .map(([dx, dy]) => `M${f1(tx)} ${f1(ty)}Q${f1(tx + dx * r * .7)} ${f1(ty + dy * r - 8)} ${f1(tx + dx * r)} ${f1(ty + dy * r + 14)}Q${f1(tx + dx * r * .62)} ${f1(ty + dy * r + 2)} ${f1(tx)} ${f1(ty + 3)}z`).join('');
  return { trunk, fronds, tx, ty };
}
function agave(x, y, s = 1) {
  const blades = [[-30, -14], [-24, -30], [-14, -44], [-5, -52], [4, -52], [13, -44], [24, -30], [30, -14]];
  return blades.map(([dx, dy]) => `M${f1(x - 3 * s)} ${f1(y)}Q${f1(x + dx * .5 * s)} ${f1(y + dy * .7 * s)} ${f1(x + dx * s)} ${f1(y + dy * s)}Q${f1(x + dx * .4 * s + 3 * s)} ${f1(y + dy * .5 * s)} ${f1(x + 3 * s)} ${f1(y)}z`).join('');
}
function leafy(seed, at, step, lo, hi, a = X0, b = X1) {
  const r = rand(seed); let d = '';
  for (let x = a; x < b; x += step * (.6 + r() * .8)) {
    const s = lo + r() * (hi - lo), y = at(x);
    d += puff(x, y - s * .5, f1(s)) + puff(x - s * .7, y, f1(s * .75)) + puff(x + s * .75, y + 1, f1(s * .7));
  }
  return d;
}
function dome(x, y, w, h) {
  return `M${f1(x)} ${f1(y)}C${f1(x)} ${f1(y - h * .95)} ${f1(x + w)} ${f1(y - h * .95)} ${f1(x + w)} ${f1(y)}z`;
}
function condor(x, y, s = 1) {
  return `M${f1(x)} ${f1(y)}q${f1(-16 * s)} ${f1(-9 * s)} ${f1(-30 * s)} ${f1(-1 * s)}l${f1(-5 * s)} ${f1(-3 * s)}q${f1(12 * s)} ${f1(8 * s)} ${f1(28 * s)} ${f1(5 * s)}l${f1(7 * s)} ${f1(4 * s)} ${f1(7 * s)} ${f1(-4 * s)}q${f1(16 * s)} ${f1(3 * s)} ${f1(28 * s)} ${f1(-5 * s)}l${f1(-5 * s)} ${f1(3 * s)}q${f1(-14 * s)} ${f1(-8 * s)} ${f1(-30 * s)} ${f1(1 * s)}z`;
}

/* ---------- 1. Machu Picchu (Valle Sagrado, Perú) ---------- */
const andes = (() => {
  const far = land(101, 270, 120, 56, true), mid = land(103, 302, 102, 48, true), leftSlope = land(109, 340, 28, 70);
  const terraced = 'M-420 520V370q220-26 420 12t440-18t380 8V520z';
  return [
    sky([0, 'skyA'], [.58, 'skyM'], [1, 'skyB']),
    p => circle(92, 138, 86, p.sun, ' opacity=".14"') + circle(92, 138, 62, p.sun, ' opacity=".32"') + circle(92, 138, 42, p.sun),
    p => clouds([[260, 58, 1.05], [-210, 86, 1.25], [520, 74, 1.3], [-25, 40, .75], [690, 44, .8]], p.cloud, blend(p.cloud, p.skyA, .26)),
    p => path(far.d, p.far) + path(flanks(far, -1, 44), blend(p.far, p.cloud, .3)),
    p => path(mid.d, p.mid) + path(flanks(mid, -1, 48), blend(p.mid, p.lit, .42)),
    p => path('M144 338L182 178L204 128L232 108L258 142L272 204L312 338z', p.shade) + line('M216 176l28 10M218 214l36 12M206 254l44 10M242 292l48 12', blend(p.shade, p.lit, .3), 2),
    p => path('M144 338L182 178L204 128L232 108L226 178L204 238L216 338z', p.lit) + line('M186 218l20 6M178 260l26 8M166 298l32 8', blend(p.lit, p.sun, .45), 1.8),
    p => path(leftSlope.d, p.greenD) + path('M-420 356q190-54 360 12v180h-360z', p.greenD),
    p => path('M-180 398Q90 296 340 318Q520 332 820 368V540H-180z', p.greenA),
    p => path('M90 362q130-56 260-38t290 26V540H90z', p.greenB),
    // Misty valley band wrapping behind the peak
    p => path(bar(44, 248, 178, 16) + bar(146, 266, 210, 14) + bar(-140, 268, 220, 16) + bar(410, 256, 240, 16), p.mist, ' opacity=".7"'),
    // Terrace walls carved into the ridge
    p => [0, 1, 2, 3, 4, 5].map(i => path(`M${f1(110 - i * 18)} ${f1(348 + i * 24)}q140-18 280 2t260-4v14q-120 4-260-2t-280 12z`, p.stoneD)).join(''),
    p => [0, 1, 2, 3, 4, 5].map(i => path(`M${f1(110 - i * 18)} ${f1(344 + i * 24)}q140-18 280 2t260-4v6q-120 4-260-2t-280 12z`, p.greenC)).join(''),
    // Stone citadel walls and pitched gabled roofs (sunlit left)
    p => path(box(122, 316, 48, 28) + box(178, 304, 42, 40) + box(232, 312, 54, 32) + box(294, 324, 40, 22) + 'M118 316l28-20 28 20zM174 304l25-22 25 22zM228 312l31-18 31 18zM290 324l24-15 24 15z', p.stone),
    p => path(box(148, 316, 22, 28) + box(200, 304, 20, 40) + box(260, 312, 26, 32) + box(316, 324, 18, 22) + 'M146 296l28 20h-22zM199 282l25 22h-20zM259 294l31 18h-26z', p.stoneD),
    p => path(box(130, 324, 6, 11) + box(142, 324, 6, 11) + box(186, 314, 7, 13) + box(198, 314, 7, 13) + box(242, 322, 7, 12) + box(256, 322, 7, 12) + box(302, 330, 6, 9), p.night),
    // Watchtower on the upper terrace
    p => path(box(48, 294, 44, 50) + 'M42 294l28-26 28 26z', p.stone) + path(box(72, 294, 20, 50) + 'M70 268l28 26h-22z', p.stoneD) + path(box(58, 304, 8, 15) + box(64, 324, 10, 20), p.night),
    // Winding stone river glint far below
    p => path('M-180 492q160-36 320-4t360-26t320 20v16q-160-24-320 2t-360 12t-320 24z', blend(p.skyA, p.cloud, .25), ' opacity=".45"'),
    // Soaring Andean condor
    p => path(condor(320, 128, 1.05), p.night) + path(condor(276, 152, .52), p.night, ' opacity=".75"'),
    // Foreground terraced ridge & stone steps
    p => path(terraced, p.night) + [0, 1, 2, 3].map(i => path(box(38 + i * 28, 430 + i * 16, 46, 8), blend(p.stone, p.night, .55))).join('') + path(agave(-80, 468, 1.15) + agave(470, 456, 1.05) + agave(390, 492, .85), blend(p.greenD, p.night, .42)),
  ];
})();

/* ---------- 2. Oaxaca (Sierra Madre y agaves, México) ---------- */
const oaxaca = (() => {
  const sierra = land(201, 266, 98, 56, true), mesa = land(209, 304, 52, 74);
  const rows = [
    [-340, 396, .85], [-210, 404, .9], [-90, 394, .85], [40, 408, .92], [170, 398, .88], [320, 406, .9], [460, 396, .85], [610, 406, .9], [740, 398, .85],
  ];
  const frontAgaves = [[-260, 476, 1.35], [-120, 466, 1.25], [26, 480, 1.45], [190, 470, 1.25], [358, 478, 1.5], [530, 468, 1.3], [690, 478, 1.35]];
  return [
    sky([0, 'skyA'], [.55, 'skyM'], [1, 'skyB']),
    p => circle(312, 128, 84, p.sun, ' opacity=".16"') + circle(312, 128, 56, p.sun, ' opacity=".38"') + circle(312, 128, 38, p.sun),
    p => clouds([[-240, 74, 1.25], [20, 52, 1.0], [450, 86, 1.15], [680, 48, .8]], p.cloud, blend(p.cloud, p.skyM, .28)),
    p => path(sierra.d, p.far) + path(flanks(sierra, 1, 46), blend(p.far, p.sun, .26)),
    // Monte Albán stepped plateau
    p => path(mesa.d, p.mid) + path('M108 262h132l12 22H96zM136 244h76l10 18h-96z', blend(p.mid, p.adobe, .35)),
    p => path(`M${X0} 320Q180 286 460 318T${X1} 302V540H${X0}z`, p.earthA),
    p => path(`M${X0} 352Q120 326 360 348T${X1} 336V540H${X0}z`, p.earthB),
    // Colonial church & dome silhouette on ridge
    p => path(box(170, 260, 124, 88) + box(156, 224, 28, 124) + box(280, 224, 28, 124), p.adobe),
    p => path(box(208, 260, 86, 88) + box(170, 224, 14, 124) + box(294, 224, 14, 124), blend(p.adobe, p.terra, .38)),
    p => path(dome(196, 262, 72, 46) + dome(158, 225, 24, 16) + dome(282, 225, 24, 16), p.terra) + line('M232 216v-16M226 206h12M170 209v-12M166 201h8M294 209v-12M290 201h8', p.gold, 2.2),
    p => path('M196 262h72v4h-72zM208 242h48v3h-48zM218 228h28v3h-28z', p.gold, ' opacity=".75"') + path('M220 318v-24q12-16 24 0v24zM166 238h8v14h-8zM290 238h8v14h-8z', p.night),
    // Adobe village buildings along the hill
    p => path(box(38, 304, 108, 44) + box(308, 300, 96, 48) + box(-110, 312, 118, 42) + box(440, 308, 124, 44), p.wall) + path(box(38, 300, 108, 7) + box(308, 296, 96, 7) + box(-110, 308, 118, 7) + box(440, 304, 124, 7), p.terra),
    p => path(box(58, 320, 12, 18) + box(96, 320, 12, 18) + box(326, 318, 12, 18) + box(364, 318, 12, 18) + box(-80, 326, 12, 16) + box(476, 322, 14, 18), p.win),
    // Rolling agave field furrow lines
    p => path(`M${X0} 388Q200 364 ${X1} 392V540H${X0}z`, p.soil),
    p => [406, 426, 448, 472].map((y, i) => path(`M${X0} ${y}Q${200 + i * 24} ${y - 16} ${X1} ${y + 6}v4Q${200 + i * 24} ${y - 12} ${X0} ${y + 4}z`, blend(p.soil, p.earthB, .35))).join(''),
    // Back row of blue-green maguey agaves
    p => path(rows.map(([x, y, s]) => agave(x, y, s)).join(''), p.agaveA),
    // Tall organ-pipe cacti accenting horizon
    p => path('M34 396v-64a5 5 0 0 1 10 0v64zM20 356v-24a4 4 0 0 1 8 0v20h8v8H20zM384 392v-78a5 5 0 0 1 10 0v78zM394 348h10v-22a4 4 0 0 1 8 0v30h-18zM-180 398v-56a4 4 0 0 1 8 0v56z', p.cactus),
    // Distant birds in warm breeze
    p => line(birds([[96, 126, .9], [128, 114, .65], [156, 134, .75]]), p.night, 2),
    // Front row agaves with sunlit blade highlights
    p => path(frontAgaves.map(([x, y, s]) => agave(x, y, s)).join(''), p.agaveB) + line(frontAgaves.map(([x, y, s]) => `M${f1(x)} ${f1(y - 2)}l${f1(4 * s)} ${f1(-42 * s)}M${f1(x)} ${f1(y - 2)}l${f1(-16 * s)} ${f1(-28 * s)}`).join(''), blend(p.agaveB, p.sun, .35), 1.6),
    // Deep foreground terrace earth
    p => path(`M${X0} 488q260-20 560 8t680-12v60H${X0}z`, p.night),
  ];
})();

/* ---------- 3. Cartagena (Muralla y mar Caribe, Colombia) ---------- */
const cartagena = (() => {
  const houses = [
    { x: -320, w: 72, h: 122, c: 'h2' }, { x: -248, w: 66, h: 108, c: 'h3' }, { x: -182, w: 78, h: 132, c: 'h1' },
    { x: -104, w: 70, h: 112, c: 'h4' }, { x: -34, w: 66, h: 126, c: 'h2' }, { x: 32, w: 80, h: 138, c: 'h3' },
    { x: 112, w: 74, h: 118, c: 'h1' }, { x: 186, w: 68, h: 136, c: 'h4' }, { x: 254, w: 78, h: 114, c: 'h2' },
    { x: 332, w: 72, h: 132, c: 'h3' }, { x: 404, w: 80, h: 120, c: 'h1' }, { x: 484, w: 74, h: 128, c: 'h4' },
    { x: 558, w: 82, h: 112, c: 'h2' }, { x: 640, w: 86, h: 130, c: 'h3' },
  ];
  const B = 316, p1 = palm(-34, 446, 178, -28), p2 = palm(376, 466, 204, -36), p3 = palm(442, 460, 146, 26);
  return [
    sky([0, 'skyA'], [.6, 'skyM'], [1, 'skyB']),
    p => circle(328, 108, 72, p.sun, ' opacity=".18"') + circle(328, 108, 46, p.sun, ' opacity=".42"') + circle(328, 108, 30, p.sun),
    p => clouds([[-210, 62, 1.3], [40, 44, 1.05], [460, 66, 1.15], [-30, 118, .65]], p.cloud, blend(p.cloud, p.skyA, .22)),
    // Distant Caribbean horizon line & island silhouette
    p => path(`M${X0} 290Q-80 268 180 284T${X1} 274V360H${X0}z`, blend(p.seaA, p.skyA, .55)),
    // Colonial house blocks (four vibrant Caribe hues)
    p => path(houses.filter(h => h.c === 'h1').map(h => box(h.x, B - h.h, h.w, h.h)).join(''), p.h1),
    p => path(houses.filter(h => h.c === 'h2').map(h => box(h.x, B - h.h, h.w, h.h)).join(''), p.h2),
    p => path(houses.filter(h => h.c === 'h3').map(h => box(h.x, B - h.h, h.w, h.h)).join(''), p.h3),
    p => path(houses.filter(h => h.c === 'h4').map(h => box(h.x, B - h.h, h.w, h.h)).join(''), p.h4),
    // Clay tile roofs & colonial church tower
    p => path(houses.map(h => `M${f1(h.x - 4)} ${f1(B - h.h)}L${f1(h.x + h.w / 2)} ${f1(B - h.h - 20)}L${f1(h.x + h.w + 4)} ${f1(B - h.h)}z`).join(''), p.roof) + path(box(196, 146, 36, 170) + dome(198, 146, 32, 24), p.h3),
    // Wooden balconies & warm lit shutters
    p => path(houses.map(h => box(h.x + 8, B - h.h + 44, h.w - 16, 6) + box(h.x + 14, B - h.h + 18, 14, 24) + box(h.x + h.w - 28, B - h.h + 18, 14, 24)).join(''), p.timber),
    p => path(houses.map(h => box(h.x + 16, B - h.h + 20, 10, 20) + box(h.x + h.w - 26, B - h.h + 20, 10, 20)).join(''), p.win) + path(box(208, 160, 12, 20), p.win),
    // Historic stone fortress wall (La Muralla) & garita turret
    p => path(`M${X0} 302H${X1}V362H${X0}z`, p.stone) + path(box(66, 280, 32, 54) + dome(64, 280, 36, 20), p.stone) + path(box(86, 280, 12, 54) + `M${X0} 342H${X1}V362H${X0}z`, p.stoneD),
    p => path([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => box(-380 + i * 116, 316, 44, 18)).join(''), blend(p.stone, p.sun, .22), ' opacity=".45"') + path(box(78, 286, 6, 12), p.night),
    // Turquoise Caribbean sea gradient
    (p, id) => grad(id, [[0, p.seaA], [.55, p.seaB], [1, p.seaC]], u => `<rect x="${X0}" y="356" width="${X1 - X0}" height="190" fill="${u}"/>`),
    // Sun shimmer track on the waves
    p => path([[368, 286, 66], [378, 274, 88], [390, 294, 62], [404, 280, 82], [420, 304, 54], [438, 298, 42]].map(([y, x, w]) => bar(x, y, w, 4)).join(''), p.sun, ' opacity=".78"'),
    // Sea ripple lines
    p => line(ripples(307, 364, 488, 72, 16, 64), p.foam, 2, ' opacity=".62"'),
    // Distant white sailboat drifting past the wall
    p => path('M146 392h48l-8 10h-32z', p.timber) + path('M169 390v-44l24 44zM167 390v-34l-16 34z', p.cloud),
    // Gently rocking birds
    p => line(birds([[40, 118, .9], [84, 106, .75], [148, 96, .8]]), p.night, 2),
    // Swaying coastal palms
    p => path(p1.trunk + p2.trunk + p3.trunk, p.timber) + path(p1.fronds + p2.fronds + p3.fronds, p.palm),
    // Foreground stone promenade & railing
    p => path(`M${X0} 472q260-14 580 8t660-10v70H${X0}z`, p.night) + line(`M${X0} 464Q200 452 ${X1} 466`, blend(p.stone, p.night, .4), 3),
  ];
})();

/* ---------- 4. Torres del Paine (Glaciar y pampa, Chile / Argentina) ---------- */
const patagonia = (() => {
  const steppes = land(401, 314, 38, 96), back = land(409, 280, 74, 64, true);
  const towers = 'M-64 330L12 246L54 272L92 146L116 106L138 148L152 198L178 134L198 78L216 122L236 186L262 128L280 96L304 166L334 242L388 228L462 330z';
  const towersLit = 'M12 246L54 272L92 146L116 106L110 198L72 288L24 330H-14zM152 198L178 134L198 78L196 178L172 252L152 292zM236 186L262 128L280 96L278 188L252 262L236 312z';
  const snowCaps = 'M116 106L96 146L110 162L126 146L138 148zM198 78L180 132L194 148L208 130L216 122zM280 96L262 134L278 150L296 132L304 166zM12 246L-12 272L10 282L28 272L54 272z';
  return [
    sky([0, 'skyA'], [.62, 'skyM'], [1, 'skyB']),
    p => circle(108, 128, 72, p.sun, ' opacity=".18"') + circle(108, 128, 42, p.sun, ' opacity=".4"') + circle(108, 128, 28, p.sun),
    // Iconic Patagonian lenticular clouds
    p => path(bar(186, 56, 184, 14) + bar(222, 46, 112, 10) + bar(-160, 82, 170, 14) + bar(500, 74, 190, 14) + bar(40, 176, 120, 10), p.cloud) + path(bar(204, 66, 148, 5) + bar(-140, 91, 130, 5) + bar(520, 83, 150, 5), blend(p.cloud, p.skyA, .24)),
    p => path(back.d, p.far) + path(flanks(back, -1, 36), blend(p.far, p.cloud, .34)),
    // Granite spires body
    p => path(towers, p.rockD) + line('M118 172l12 72M206 142l14 96M286 154l16 88M68 258l22 44', blend(p.rockD, p.ice, .28), 2),
    // Sunlit granite rock faces
    p => path(towersLit, p.rockL) + line('M94 186l8 58M182 146l8 68M264 146l10 62', blend(p.rockL, p.snow, .45), 1.8),
    // Snow caps & crevices
    p => path(snowCaps, p.snow) + path('M116 106l12 24 10 18-14-4zM198 78l10 28 8 16-12-4zM280 96l12 24 12 46-18-28z', blend(p.snow, p.far, .36)),
    // Glacier sweeping down the valley
    p => path(`M${X0} 336Q-160 284 44 304T330 296T${X1} 316V366H${X0}z`, p.ice) + path('M-220 318h200v12h-200zM40 310h160v14H40zM260 312h180v10H260z', p.snow, ' opacity=".7"'),
    // Turquoise glacial lake (Lago Pehoé)
    (p, id) => grad(id, [[0, p.lakeA], [.5, p.lakeB], [1, p.lakeC]], u => `<rect x="${X0}" y="330" width="${X1 - X0}" height="210" fill="${u}"/>`),
    // Soft mirrored spires in the lake
    p => path('M92 330L116 426L138 330zM178 330L198 448L216 330zM262 330L280 434L304 330z', p.rockL, ' opacity=".24"') + path('M102 330L116 392L126 330zM186 330L198 412L208 330z', p.snow, ' opacity=".22"'),
    // Floating blue glacial icebergs
    p => path('M12 372l18-12 22 6 8 10H6zM266 392l26-18 32 8 10 14h-76zM-180 384l32-16 28 18z', p.snow) + path('M18 376l42 0-4 6H20zM276 396l58 0-8 10h-46z', p.ice),
    // Crisp lake ripple bars
    p => line(ripples(411, 342, 466, 68, 16, 68), blend(p.lakeA, p.snow, .55), 1.8, ' opacity=".6"'),
    // Golden Patagonian steppe rolling banks
    p => path(steppes.d.replace(/314/g, '442'), p.steppe),
    p => path(`M${X0} 446Q-180 412 -10 448T420 438T${X1} 426V550H${X0}z`, p.steppe),
    // Wind-sculpted lenga shrubs & grass highlights
    p => path(leafy(423, x => 448 + Math.sin(x * .01) * 10, 44, 14, 24, -420, 62) + leafy(429, x => 444 + Math.sin(x * .01) * 10, 42, 14, 26, 290, 820), p.wood),
    p => line([...Array(48)].map((_, i) => { const x = -380 + i * 25; return `M${x} 466l${f1(6 + i % 3 * 2)} -16M${x + 8} 470l5 -12`; }).join(''), blend(p.steppe, p.sun, .45), 1.8),
    // Wooden boardwalk / trail curve
    p => path('M176 488q-12-26 6-50t-4-28h12q14 14-2 36t2 42z', blend(p.wood, p.steppe, .3)),
    // Condor / geese wedge over towers
    p => line(birds([[344, 168, .8], [362, 178, .65], [380, 186, .55]]), p.night, 2),
    // Deep foreground steppe & windswept rock
    p => path(`M${X0} 476q280-20 560 12t680-16v74H${X0}z`, p.night),
    p => path('M-88 476l26-24 38 4 22 22zM412 480l34-26 30 6 24 22z', blend(p.night, p.rockD, .35)),
  ];
})();

/* ---------- 5. Salar de Uyuni (Espejo del cielo, Bolivia) ---------- */
const uyuni = (() => {
  // Hexagonal salt ridge pattern helper in perspective
  let hexes = '';
  for (let row = 0; row < 5; row++) {
    const y = 336 + row * row * 12 + row * 14, s = 24 + row * 24, n = Math.ceil((X1 - X0) / s) + 2;
    for (let i = 0; i < n; i++) {
      const cx = X0 + i * s + (row % 2 ? s / 2 : 0), ry = s * .24;
      hexes += `M${f1(cx)} ${f1(y - ry)}L${f1(cx + s * .5)} ${f1(y)}L${f1(cx + s * .5)} ${f1(y + ry)}L${f1(cx)} ${f1(y + ry * 2)}`;
    }
  }
  const volcano = 'M-80 288L68 258L128 214L172 198L216 206L264 236L348 268L480 288z';
  const volcanoRef = 'M-80 288L68 318L128 362L172 378L216 370L264 340L348 308L480 288z';
  return [
    sky([0, 'skyA'], [.52, 'skyM'], [1, 'skyB']),
    p => circle(200, 232, 92, p.sun, ' opacity=".18"') + circle(200, 232, 62, p.sun, ' opacity=".38"') + circle(200, 232, 40, p.sun),
    // Sweeping altiplano sunset clouds
    p => clouds([[-180, 70, 1.35], [140, 52, 1.15], [460, 82, 1.25], [-40, 146, .9], [280, 142, .85]], p.cloud, blend(p.cloud, p.skyA, .26)),
    // Starlight glints in upper sky
    p => path([[84, 34, 3.2], [296, 28, 3], [362, 56, 2.6], [-48, 42, 3.4], [540, 38, 3], [68, 76, 2]].map(([x, y, r]) => star(x, y, r)).join(''), p.salt, ' opacity=".7"'),
    // Distant Andean rim
    p => path(`M${X0} 288L-260 270L-120 280L460 274L640 264L${X1} 288z`, p.far),
    // Volcano Tunupa body & sunlit flank
    p => path(volcano, p.volc) + path('M128 214L172 198L192 246L116 288H68z', blend(p.volc, p.skyB, .32)),
    p => path('M172 198L152 216L176 226L196 218L216 206z', p.salt, ' opacity=".85"'),
    // Perfect horizon mirror gradient (flipped sky!)
    (p, id) => grad(id, [[0, p.skyB], [.48, p.skyM], [1, p.skyA]], u => `<rect x="${X0}" y="288" width="${X1 - X0}" height="252" fill="${u}"/>`),
    // Reflected sun glow spreading over water film
    p => circle(200, 344, 92, p.sun, ' opacity=".18"') + circle(200, 344, 62, p.sun, ' opacity=".32"') + circle(200, 344, 38, p.sun, ' opacity=".72"'),
    // Reflected altiplano clouds
    p => path(bar(-140, 412, 120, 10) + bar(160, 434, 140, 9) + bar(480, 406, 118, 10) + bar(-20, 384, 96, 8) + bar(300, 376, 110, 8), p.cloud, ' opacity=".36"'),
    // Reflected Tunupa silhouette
    p => path(volcanoRef, p.volc, ' opacity=".32"'),
    // Crisp horizon beam
    p => path(`M${X0} 287H${X1}v2.5H${X0}z`, p.salt, ' opacity=".85"'),
    // Vast shimmering hexagonal salt crust polygons
    p => line(hexes, p.salt, 1.7, ' opacity=".52"'),
    p => line(hexes, blend(p.salt, p.skyB, .45), .9, ' opacity=".35"'),
    // Gentle flamingo flock flying low across sun
    p => line(birds([[42, 206, .7], [68, 198, .65], [96, 204, .6], [122, 196, .58]]), p.night, 1.9),
    // Solitary cactus island (Isla Incahuasi) on far right horizon
    p => path('M500 288l24-30 34-8 38 14 26 24z', p.volc) + path('M500 288l24 22 34 6 38-10 26-18z', p.volc, ' opacity=".28"') + path('M544 252v-24h4v24zM562 256v-18h4v18z', p.night),
    // Distant traveler / llama silhouette walking on the mirror
    p => path('M226 306v-16l6-6 3-10 4 2-1 9h10l4-10 4 2-2 12v17h-3v-10h-22v10z', p.night) + path('M226 306v14l22 0v-14z', p.night, ' opacity=".26"'),
    // Foreground subtle water ripples
    p => line(ripples(509, 326, 488, 36, 20, 74), p.salt, 1.4, ' opacity=".42"'),
    // Deep reflection edge shimmer
    p => path(`M${X0} 484Q200 472 ${X1} 486V540H${X0}z`, p.night, ' opacity=".55"'),
    p => path(`M${X0} 500H${X1}V540H${X0}z`, p.night),
  ];
})();

/* ---------- 6. Cataratas del Iguazú (Selva misionera, Argentina / Brasil) ---------- */
const iguazu = (() => {
  const falls = [[42, 232, 34, 162], [86, 224, 52, 174], [150, 218, 28, 180], [190, 226, 62, 174], [268, 222, 38, 176], [318, 230, 44, 168], [-80, 240, 48, 156], [420, 236, 56, 160]];
  const pL = palm(18, 492, 216, 48), pR = palm(392, 498, 228, -52);
  return [
    sky([0, 'skyA'], [.62, 'skyM'], [1, 'skyB']),
    p => circle(204, 102, 76, p.sun, ' opacity=".18"') + circle(204, 102, 48, p.sun, ' opacity=".4"') + circle(204, 102, 30, p.sun),
    p => clouds([[-190, 48, 1.35], [220, 42, 1.15], [520, 62, 1.2]], p.cloud, blend(p.cloud, p.skyA, .22)),
    // Misty distant jungle ridges
    p => path(`M${X0} 230Q-120 162 120 198T520 184T${X1} 214V340H${X0}z`, p.far),
    // Upper canopy ridge above the falls
    p => path(`M${X0} 248H${X1}V224Q520 206 200 220T${X0} 232z`, p.g2) + path(leafy(601, () => 222, 28, 12, 20), p.g2),
    // Dark basalt horseshoe cliff wall
    p => path(`M${X0} 226H${X1}V402H${X0}z`, p.rock) + line([-320, -140, -10, 144, 256, 376, 520, 680].map(x => `M${x} 232v150`).join(''), blend(p.rock, p.night, .35), 3),
    // Deep emerald water falling back layer
    p => path(falls.map(([x, y, w, h]) => box(x, y, w, h)).join(''), p.water),
    // Plunging frothy white cascade sheets
    p => path(falls.map(([x, y, w, h]) => box(x + 4, y + 8, w * .45, h - 8) + box(x + w * .6, y + 20, w * .28, h - 20)).join(''), p.foam) + line(falls.map(([x, y, w, h]) => `M${f1(x + w * .28)} ${y}v${h}M${f1(x + w * .72)} ${y + 10}v${h - 10}`).join(''), p.foam, 2.2),
    // Upper foaming lip over basalt rock
    p => path(falls.map(([x, y, w]) => bar(x - 2, y - 4, w + 4, 11)).join(''), p.foam),
    // Plunge pool turquoise river
    (p, id) => grad(id, [[0, p.poolA], [1, p.poolB]], u => `<rect x="${X0}" y="392" width="${X1 - X0}" height="150" fill="${u}"/>`),
    // Billowing mist clouds rising at base of falls
    p => path(puff(62, 396, 34) + puff(124, 386, 44) + puff(196, 392, 48) + puff(262, 384, 38) + puff(326, 396, 36) + puff(440, 398, 42) + puff(-62, 398, 38), p.mist, ' opacity=".88"'),
    // Soft triple-band rainbow curving through spray
    p => line('M74 398q126-146 254-8', p.coral, 5, ' opacity=".48"') + line('M84 402q116-132 234-6', p.gold, 5, ' opacity=".5"') + line('M94 406q106-118 214-4', p.poolA, 5, ' opacity=".52"'),
    // Gentle foreground river ripples
    p => line(ripples(607, 418, 494, 48, 18, 68), p.foam, 2, ' opacity=".5"'),
    // Mid jungle riverbank foliage left & right
    p => path(leafy(613, x => 360 + Math.abs(x - 200) * -.12, 32, 22, 38, -420, 44) + leafy(617, x => 362 + Math.abs(x - 200) * -.12, 32, 22, 38, 358, 820), p.g1),
    // Soaring jungle swifts (vencejos) across spray
    p => line(birds([[126, 290, .8], [164, 272, .7], [228, 286, .85], [274, 266, .65]]), p.night, 2.2),
    // Warm golden light shafts
    p => path('M186 112l-136 286h58L206 112zM218 112l62 286h46L234 112z', p.sun, ' opacity=".1"'),
    // Framing jungle palms on left and right
    p => path(pL.trunk + pR.trunk, p.rock) + path(pL.fronds + pR.fronds, p.g3),
    // Foreground dark tropical leaves & canopy silhouette
    p => path(`M${X0} 492q160-48 290-10t330 22t380-28t340 26V550H${X0}z`, p.night),
    p => path(leafy(623, () => 494, 38, 18, 34, -420, 120) + leafy(629, () => 492, 38, 18, 34, 282, 820), p.night),
    // Little hibiscus/ceibo blossoms dotted in the foliage
    p => path([[-22, 464], [14, 478], [46, 486], [358, 476], [388, 484], [430, 472]].map(([x, y]) => puff(x, y, 4.2)).join(''), p.coral),
  ];
})();

/* ---------- 7. El Malecón (La Habana, Cuba) — unlocked at 8 patterns ---------- */
const habana = (() => {
  const bldgs = [
    { x: -320, w: 72, h: 120, c: 'h1' }, { x: -248, w: 68, h: 142, c: 'h2' }, { x: -180, w: 74, h: 112, c: 'h3' },
    { x: -106, w: 72, h: 150, c: 'h1' }, { x: -34, w: 66, h: 128, c: 'h2' }, { x: 32, w: 72, h: 156, c: 'h3' },
    { x: 104, w: 70, h: 124, c: 'h1' }, { x: 174, w: 68, h: 144, c: 'h2' },
  ];
  const B = 326;
  return [
    sky([0, 'skyA'], [.52, 'skyM'], [1, 'skyB']),
    p => circle(328, 188, 92, p.sun, ' opacity=".18"') + circle(328, 188, 60, p.sun, ' opacity=".38"') + circle(328, 188, 38, p.sun),
    p => clouds([[20, 68, 1.3], [360, 82, 1.2], [-220, 94, 1.1], [620, 56, .95]], p.cloud, blend(p.cloud, p.skyA, .25)),
    // Far fortress headland across the bay (El Morro)
    p => path(`M240 278L310 258L416 254L492 268L572 280V326H240z`, p.far),
    // Historic El Morro lighthouse & glowing beacon beam
    p => path('M388 256l6-64h16l6 64z', p.white) + path(box(390, 184, 20, 8) + dome(390, 184, 20, 12), p.red) + path(box(394, 185, 12, 7), p.gold) + (p.beam !== 'none' ? path('M392 188L140 128v44zM408 188L680 128v44z', p.beam, ' opacity=".22"') : ''),
    // Straits of Florida sunset sea
    (p, id) => grad(id, [[0, p.seaA], [.55, p.seaB], [1, p.seaC]], u => `<rect x="${X0}" y="276" width="${X1 - X0}" height="150" fill="${u}"/>`),
    // Shimmering sun reflection across water
    p => path([[288, 286, 86], [298, 274, 112], [312, 294, 80], [328, 280, 96], [344, 302, 62]].map(([y, x, w]) => bar(x, y, w, 4.5)).join(''), p.sun, ' opacity=".8"'),
    p => line(ripples(709, 288, 366, 56, 14, 56), p.foam, 1.8, ' opacity=".52"'),
    // Iconic pastel Havana seafront buildings
    p => path(bldgs.filter(h => h.c === 'h1').map(h => box(h.x, B - h.h, h.w, h.h)).join(''), p.h1),
    p => path(bldgs.filter(h => h.c === 'h2').map(h => box(h.x, B - h.h, h.w, h.h)).join(''), p.h2),
    p => path(bldgs.filter(h => h.c === 'h3').map(h => box(h.x, B - h.h, h.w, h.h)).join(''), p.h3),
    // Ground-floor colonial arches & Art Deco parapets
    p => path(bldgs.map(h => box(h.x - 2, B - h.h - 6, h.w + 4, 8) + `M${f1(h.x + 14)} ${B}v-26q${f1(h.w / 2 - 14)} -16 ${f1(h.w - 28)} 0v26z`).join(''), blend(p.stone, p.night, .25)),
    // Warm lit window shutters
    p => path(bldgs.flatMap(h => [0, 1].flatMap(r => [16, h.w - 28].map(dx => box(h.x + dx, B - h.h + 24 + r * 36, 11, 20)))).join(''), p.win),
    // Curving Malecón stone seawall
    p => path(`M${X0} 326H256Q396 326 488 378T${X1} 418V540H${X0}z`, p.stone),
    p => path(`M${X0} 326H256Q396 326 488 378T${X1} 418v14Q620 420 484 392T252 340H${X0}z`, p.stoneL),
    // Dramatic white sea spray bursting over the seawall!
    p => path(puff(348, 326, 22) + puff(366, 308, 16) + puff(388, 328, 24) + puff(422, 342, 18) + puff(314, 332, 12) + puff(342, 294, 8), p.foam, ' opacity=".9"'),
    // Warm vintage streetlamps curving along the Malecón
    p => [[-140, 326], [-18, 326], [108, 326], [234, 328], [338, 340], [428, 366]].map(([x, y]) => line(`M${x} ${y + 38}v-62`, p.night, 3) + circle(x, y - 26, 14, p.gold, ' opacity=".25"') + circle(x, y - 26, 5.5, p.gold)).join(''),
    // Classic 1950s Havana convertible cruising the promenade
    p => path('M102 426h136l-10-18h-30l-12-16h-48l-14 16H110z', p.red) + path('M124 408l12-13h44l10 13z', p.skyB) + circle(132, 428, 12, p.night) + circle(132, 428, 5, p.white) + circle(208, 428, 12, p.night) + circle(208, 428, 5, p.white) + path(box(234, 412, 6, 8), p.gold),
    // Distant birds
    p => line(birds([[120, 128, .8], [164, 114, .7], [220, 134, .65]]), p.night, 2),
    // Deep asphalt foreground promenade
    p => path(`M${X0} 446q260-18 560 12t680-10v94H${X0}z`, p.night),
  ];
})();

/* ---------- 8. Ciudad de México (Volcanes y jacarandas) — unlocked at 14 patterns ---------- */
const cdmx = (() => {
  const bBack = [[-360, 74, 108], [-276, 62, 134], [-186, 78, 116], [-108, 60, 152], [-42, 54, 132], [28, 68, 126], [108, 52, 160], [222, 58, 144], [308, 66, 178], [388, 60, 128], [468, 76, 154], [568, 68, 138], [664, 72, 148]];
  const bFront = [[-320, 58, 86], [-210, 54, 98], [-82, 48, 108], [64, 52, 112], [250, 54, 106], [358, 62, 100], [500, 60, 96], [620, 70, 92]];
  const r = rand(809);
  const wins = bBack.flatMap(([x, w, h]) => {
    const out = [];
    for (let ry = 358 - h + 12; ry < 350; ry += 14) for (let rx = x + 8; rx < x + w - 10; rx += 12) if (r() > .34) out.push(box(rx, ry, 6, 8));
    return out;
  }).join('');
  return [
    sky([0, 'skyA'], [.52, 'skyM'], [1, 'skyB']),
    p => circle(280, 148, 88, p.sun, ' opacity=".18"') + circle(280, 148, 56, p.sun, ' opacity=".4"') + circle(280, 148, 34, p.sun),
    p => clouds([[-200, 54, 1.35], [160, 46, 1.15], [490, 70, 1.2]], p.cloud, blend(p.cloud, p.skyA, .26)),
    // Starlight in twilight sky
    p => path([[68, 28, 3], [148, 52, 2.4], [382, 34, 3.2], [-96, 40, 2.8], [520, 38, 2.6], [28, 86, 2]].map(([x, y, s]) => star(x, y, s)).join(''), p.white, ' opacity=".75"'),
    // Twin volcanoes: Popocatépetl (left cone with smoke wisp!) & Iztaccíhuatl
    p => path('M-110 278L52 198L128 112L148 112L218 194L330 278z', p.volc) + path('M138 110Q154 78 214 66Q264 56 308 72Q252 68 206 86Q166 102 146 112z', p.cloud, ' opacity=".65"'),
    p => path('M128 112L148 112L186 156L164 152L150 172L134 150L114 166L98 148z', p.snow),
    p => path(`M260 278L356 216L412 186L474 198L524 188L582 222L668 278z`, blend(p.volc, p.far, .42)),
    p => path('M412 186L458 196L524 188L546 212L494 218L442 214L394 212z', p.snow, ' opacity=".85"'),
    // Back skyline silhouette layer
    p => path(bBack.map(([x, w, h]) => box(x, 360 - h, w, h)).join(''), p.b1),
    // Iconic Torre Latinoamericana spire rising in center-left
    p => path(box(12, 166, 40, 194) + box(20, 134, 24, 34) + box(28, 102, 8, 34) + 'M31 72h2v32h-2z', p.b1) + path(box(16, 174, 32, 4) + box(16, 190, 32, 4) + box(16, 206, 32, 4) + box(24, 142, 16, 3), p.gold, ' opacity=".85"'),
    // Golden city window matrix
    p => path(wins, p.win, ' opacity=".88"'),
    // Closer skyline silhouette layer
    p => path(bFront.map(([x, w, h]) => box(x, 378 - h, w, h)).join(''), p.b2),
    // Ángel de la Independencia golden victory monument centered along Reforma
    p => path(box(186, 308, 28, 70) + box(194, 212, 12, 96), p.white) + path(box(196, 190, 8, 22) + 'M192 184l8-10 14 14-8 6-6-6-10 6z', p.gold),
    // Paseo de la Reforma glowing avenue stretching into perspective
    p => path('M176 378h48l168 162H8z', p.b3) + path('M196 378h8l16 162h-40z', blend(p.b3, p.jac, .25)),
    // Flowing traffic headlight/taillight ribbons
    p => line('M186 388l-56 144M178 388l-98 144', p.gold, 3, ' opacity=".8"') + line('M214 388l56 144M222 388l98 144', p.red, 3, ' opacity=".8"'),
    // Lush purple jacaranda tree canopies flanking Reforma!
    p => path(leafy(811, x => 378 + (x + 200) * .04, 34, 26, 44, -420, 126) + leafy(817, x => 378 + (400 - x) * .04, 34, 26, 44, 276, 820), p.jac),
    p => path(leafy(821, () => 390, 38, 18, 30, -420, 118) + leafy(823, () => 390, 38, 18, 30, 284, 820), p.jacL),
    // Falling jacaranda petals drifting across the street
    p => path([[140, 412], [164, 442], [238, 424], [262, 464], [116, 468], [296, 488], [190, 496], [220, 472]].map(([x, y]) => puff(x, y, 2.8)).join(''), p.jacL),
    // Dark silhouetted tree trunks
    p => path([[-280, 492], [-140, 496], [42, 490], [358, 492], [510, 496], [640, 490]].map(([x, y]) => `M${x - 6} ${y}l4-86h6l4 86z`).join(''), p.night),
    // Foreground boulevard silhouette
    p => path(`M${X0} 488q260-16 560 8t680-12v58H${X0}z`, p.night),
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
