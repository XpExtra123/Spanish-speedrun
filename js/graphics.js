// Camino Español — DOM-free custom inline SVG learning graphics library.
// Uses CSS custom properties (--ink, --bg, --sun, --night, --der, --die, --das, --ok, --no, --soft, --press, --block, --d, --s)
// so every graphic adapts cleanly to light/dark mode and the active Latin American woodblock print theme.
const GFX = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
  const f1 = n => Math.round(n * 10) / 10;

  const svg = (cls, w, h, label, body, extra = '') =>
    `<svg xmlns="http://www.w3.org/2000/svg" class="gfx ${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" preserveAspectRatio="xMidYMid meet"${extra}>${body}</svg>`;

  const txt = (x, y, content, o = {}) => {
    const attrs = [
      `x="${f1(x)}"`,
      `y="${f1(y)}"`,
      `font-family="${o.f === 'd' ? 'var(--d)' : 'var(--s)'}"`,
      `font-size="${o.size ?? 13}"`,
      o.w ? `font-weight="${o.w}"` : '',
      `fill="${o.fill || 'var(--ink)'}"`,
      o.anchor ? `text-anchor="${o.anchor}"` : '',
      o.base ? `dominant-baseline="${o.base}"` : '',
      o.ls ? `letter-spacing="${o.ls}"` : '',
      o.italic ? `font-style="italic"` : '',
      o.op !== undefined ? `fill-opacity="${o.op}"` : '',
      o.cls ? `class="${o.cls}"` : '',
    ].filter(Boolean).join(' ');
    return `<text ${attrs}>${o.raw ? content : esc(content)}</text>`;
  };

  // Hand-cut woodblock corner registration marks (subtle, no heavy wireframe box)
  const corners = (x, y, w, h, s = 8, op = 0.22) =>
    `<path d="M${f1(x)} ${f1(y + s)}V${f1(y)}H${f1(x + s)}M${f1(x + w - s)} ${f1(y)}H${f1(x + w)}V${f1(y + s)}M${f1(x)} ${f1(y + h - s)}V${f1(y + h)}H${f1(x + s)}M${f1(x + w - s)} ${f1(y + h)}H${f1(x + w)}V${f1(y + h - s)}" fill="none" stroke="var(--ink)" stroke-opacity="${op}" stroke-width="1.3" stroke-linecap="round"/>`;

  const card = (x, y, w, h, rx = 10, fill = 'var(--block)', strokeOp = 0.14) =>
    `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${fill}" stroke="var(--ink)" stroke-opacity="${strokeOp}" stroke-width="1.1"/>`;

  const pill = (x, y, w, h, bg, fg, label, o = {}) => {
    const r = o.r ?? f1(h / 2);
    const stroke = o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw ?? 1.2}" stroke-opacity="${o.sop ?? 0.35}"` : '';
    const op = o.bgOp !== undefined ? ` fill-opacity="${o.bgOp}"` : '';
    return `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${bg}"${op}${stroke}/>` +
      txt(x + w / 2, y + h / 2 + 0.5, label, {
        f: o.f || 's',
        size: o.size ?? 11.5,
        w: o.w ?? 700,
        fill: fg,
        anchor: 'middle',
        base: 'middle',
        ls: o.ls || '',
        raw: o.raw,
      });
  };

  // Filled directional triangle arrowhead (avoids <defs> marker ID collisions across repeated renders)
  const arrow = (x, y, deg = 0, sz = 7, fill = 'var(--ink)', op = 1) =>
    `<polygon points="${f1(sz)},0 ${f1(-sz * 0.72)},${f1(-sz * 0.62)} ${f1(-sz * 0.42)},0 ${f1(-sz * 0.72)},${f1(sz * 0.62)}" fill="${fill}" fill-opacity="${op}" transform="translate(${f1(x)} ${f1(y)}) rotate(${deg})"/>`;

  /* =========================================================================
     1. GFX.vowels() — 5 Spanish Vowel Mouth & Tongue Diagrams
     ========================================================================= */
  function vowels() {
    const data = [
      {
        ch: 'a', ipa: '/a/', word: 'casa', pre: 'c', hl: 'a', post: 'sa',
        tag: 'LOW · OPEN', hint: 'Drop jaw wide',
        // Head facing left inside local box (0..150, 0..112)
        face: 'M122 14 C104 8 68 8 54 22 C46 30 46 42 44 48 L32 61 Q31 64 38 66 L44 68 L41 75 Q37 78 44 80 L43 85 L44 96 Q44 103 52 104 L78 106 L82 114',
        cavity: 'M44 72 C56 68 86 62 108 72 L114 98 C90 104 58 100 44 94 Z',
        palate: 'M47 71 C58 58 84 54 105 64',
        uTooth: 'M48 70 L53 70 L53 76 L48 75 Z',
        lTooth: 'M47 93 L52 93 L52 88 L47 89 Z',
        tongue: 'M51 94 Q68 87 86 88 Q103 89 111 98 L108 102 Q76 104 50 98 Z',
        peak: [78, 88],
        lipFront: '<ellipse cx="141" cy="24" rx="7" ry="10.5" fill="var(--die)" fill-opacity="0.32" stroke="var(--ink)" stroke-width="1.4"/>',
        lipNote: 'open',
      },
      {
        ch: 'e', ipa: '/e/', word: 'mesa', pre: 'm', hl: 'e', post: 'sa',
        tag: 'MID · FRONT', hint: 'Relaxed half-smile',
        face: 'M122 14 C104 8 68 8 54 22 C46 30 46 42 44 48 L32 61 Q31 64 38 66 L44 68 L41 74 Q39 76 45 78 L42 82 L44 90 Q44 98 52 99 L78 102 L82 114',
        cavity: 'M44 73 C56 64 88 58 108 69 L114 94 C90 100 58 96 44 88 Z',
        palate: 'M47 72 C58 59 84 55 105 65',
        uTooth: 'M48 71 L53 71 L53 76 L48 75 Z',
        lTooth: 'M48 88 L52 88 L52 84 L48 85 Z',
        tongue: 'M52 88 Q62 72 78 74 Q96 76 111 93 L106 98 Q78 99 51 92 Z',
        peak: [69, 75],
        lipFront: '<ellipse cx="141" cy="24" rx="9" ry="5.5" fill="var(--die)" fill-opacity="0.32" stroke="var(--ink)" stroke-width="1.4"/>',
        lipNote: 'neutral',
      },
      {
        ch: 'i', ipa: '/i/', word: 'piso', pre: 'p', hl: 'i', post: 'so',
        tag: 'HIGH · WIDE', hint: 'Smile tight & high',
        face: 'M122 14 C104 8 68 8 54 22 C46 30 46 42 44 48 L32 61 Q31 64 38 66 L45 68 L42 73 Q40 75 46 76 L43 79 L46 86 Q47 93 55 95 L79 99 L82 114',
        cavity: 'M44 72 C57 62 88 57 108 68 L113 92 C90 97 58 92 45 83 Z',
        palate: 'M47 71 C58 58 84 54 105 64',
        uTooth: 'M48 70 L53 70 L53 74.5 L48 74 Z',
        lTooth: 'M48 83 L52 83 L52 79.5 L48 80 Z',
        tongue: 'M52 83 Q60 63 76 66 Q94 70 110 91 L105 95 Q76 96 51 87 Z',
        peak: [67, 67],
        lipFront: '<ellipse cx="141" cy="24" rx="11" ry="3.2" fill="var(--die)" fill-opacity="0.32" stroke="var(--ink)" stroke-width="1.4"/>',
        lipNote: 'wide',
      },
      {
        ch: 'o', ipa: '/o/', word: 'lobo', pre: 'l', hl: 'o', post: 'bo',
        tag: 'MID · ROUND', hint: 'Round lips forward',
        face: 'M122 14 C104 8 68 8 54 22 C46 30 46 42 44 48 L32 61 Q31 64 38 66 L44 68 L36 73 Q33 76 41 78 L37 83 Q34 86 43 88 L46 94 Q49 100 57 100 L79 103 L82 114',
        cavity: 'M43 74 C56 64 88 58 108 70 L114 96 C90 102 58 98 44 90 Z',
        palate: 'M47 72 C58 59 84 55 105 65',
        uTooth: 'M48 71 L53 71 L53 76 L48 75 Z',
        lTooth: 'M48 89 L52 89 L52 85 L48 86 Z',
        tongue: 'M51 92 Q69 84 86 73 Q101 69 111 94 L106 99 Q78 100 51 95 Z',
        peak: [90, 74],
        lipFront: '<circle cx="141" cy="24" r="6.8" fill="var(--die)" fill-opacity="0.32" stroke="var(--ink)" stroke-width="1.4"/>',
        lipNote: 'round',
      },
      {
        ch: 'u', ipa: '/u/', word: 'tú', pre: 't', hl: 'ú', post: '',
        tag: 'HIGH · ROUND', hint: 'Tight puckered lips',
        face: 'M122 14 C104 8 68 8 54 22 C46 30 46 42 44 48 L32 61 Q31 64 38 66 L44 68 L34 73 Q31 75 40 77 L34 81 Q31 84 42 86 L46 91 Q50 96 58 97 L79 101 L82 114',
        cavity: 'M43 74 C56 63 88 58 108 69 L114 94 C90 100 58 95 45 86 Z',
        palate: 'M47 72 C58 59 84 55 105 65',
        uTooth: 'M48 71 L53 71 L53 75 L48 74.5 Z',
        lTooth: 'M48 85 L52 85 L52 81.5 L48 82 Z',
        tongue: 'M52 88 Q68 80 86 64 Q100 61 111 91 L106 96 Q78 97 52 91 Z',
        peak: [90, 64],
        lipFront: '<circle cx="141" cy="24" r="4.2" fill="var(--die)" fill-opacity="0.45" stroke="var(--ink)" stroke-width="1.4"/>',
        lipNote: 'pursed',
      },
    ];

    const W = 920, H = 286;
    const cw = 172, gap = 11, x0 = 8, cy = 48, ch = 224;

    const header =
      txt(12, 24, 'The 5 Pure Spanish Vowels', { f: 'd', size: 20, w: 900 }) +
      txt(12, 39, 'Crisp, short, never gliding into a second sound — identical in every word.', { size: 11.5, fill: 'var(--soft)' }) +
      pill(748, 12, 160, 24, 'var(--sun)', 'var(--night)', '1 letter = 1 sound', { size: 11, w: 700 });

    const cards = data.map((v, i) => {
      const x = x0 + i * (cw + gap);
      const mouthX = x + 6;
      const mouthY = cy + 6;
      const wordMarkup = `${esc(v.pre)}<tspan fill="var(--der)" font-weight="900" text-decoration="underline">${esc(v.hl)}</tspan>${esc(v.post)}`;
      return `<g transform="translate(0 0)">` +
        card(x, cy, cw, ch, 12) +
        corners(x + 5, cy + 5, cw - 10, ch - 10, 6, 0.14) +
        // Side-profile vocal tract
        `<g transform="translate(${mouthX} ${mouthY})">` +
          `<rect x="4" y="4" width="152" height="114" rx="8" fill="var(--bg)" fill-opacity="0.65" stroke="var(--ink)" stroke-opacity="0.09"/>` +
          // Front lip view micro-badge
          `<text x="141" y="44" font-family="var(--s)" font-size="8.2" font-weight="600" fill="var(--soft)" text-anchor="middle">${esc(v.lipNote)}</text>` +
          v.lipFront +
          // Head silhouette
          `<path d="${v.face}" fill="var(--press)" fill-opacity="0.65" stroke="var(--ink)" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"/>` +
          // Soft eye dot for unmistakable profile
          `<circle cx="58" cy="40" r="1.8" fill="var(--ink)" fill-opacity="0.72"/>` +
          // Air wave lines exiting mouth
          `<path d="M27 77 Q22 79 27 82 M21 73 Q14 79 21 86" fill="none" stroke="var(--der)" stroke-opacity="0.75" stroke-width="1.4" stroke-linecap="round"/>` +
          // Oral cavity cutout
          `<path d="${v.cavity}" fill="var(--bg)" fill-opacity="0.9"/>` +
          // Tongue body
          `<path d="${v.tongue}" fill="var(--die)" fill-opacity="0.78" stroke="var(--ink)" stroke-width="1.25" stroke-linejoin="round"/>` +
          // Hard palate roof
          `<path d="${v.palate}" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/>` +
          // Upper & lower teeth
          `<path d="${v.uTooth}" fill="var(--bg)" stroke="var(--ink)" stroke-width="0.9"/>` +
          `<path d="${v.lTooth}" fill="var(--bg)" stroke="var(--ink)" stroke-width="0.9"/>` +
          // Glowing tongue arch peak indicator
          `<circle cx="${v.peak[0]}" cy="${v.peak[1]}" r="5.2" fill="var(--sun)" stroke="var(--night)" stroke-width="1.3"/>` +
          `<circle cx="${v.peak[0]}" cy="${v.peak[1]}" r="1.8" fill="var(--night)"/>` +
        `</g>` +
        // Vowel letter + IPA pill
        txt(x + 28, cy + 151, v.ch, { f: 'd', size: 32, w: 900, anchor: 'middle' }) +
        pill(x + 58, cy + 132, 48, 22, 'var(--press)', 'var(--ink)', v.ipa, { size: 11.5, w: 700 }) +
        pill(x + 112, cy + 132, 50, 22, 'var(--block)', 'var(--soft)', i < 3 ? (i === 0 ? 'center' : 'front') : 'back', { size: 9.5, w: 600, stroke: 'var(--ink)', sop: 0.16, sw: 0.9 }) +
        // Divider hairline
        `<line x1="${x + 14}" y1="${cy + 164}" x2="${x + cw - 14}" y2="${cy + 164}" stroke="var(--ink)" stroke-opacity="0.13"/>` +
        // Anchor word
        txt(x + cw / 2, cy + 186, wordMarkup, { f: 'd', size: 22, w: 700, anchor: 'middle', raw: true }) +
        // Position tag & quick coaching tip
        txt(x + cw / 2, cy + 203, v.tag, { size: 9.5, w: 700, fill: 'var(--der)', anchor: 'middle', ls: '0.07em' }) +
        txt(x + cw / 2, cy + 216, v.hint, { size: 10.5, fill: 'var(--soft)', anchor: 'middle' }) +
      `</g>`;
    }).join('');

    return svg('gfx-vowels', W, H, 'Five Spanish pure vowels mouth and tongue diagrams: a casa, e mesa, i piso, o lobo, u tu', header + cards);
  }

  /* =========================================================================
     2. GFX.consonants() — 4-Panel Tricky LatAm Consonants Visual Guide
     ========================================================================= */
  function consonants() {
    const W = 880, H = 418;
    const header =
      txt(14, 25, 'Tricky Latin American Consonants', { f: 'd', size: 20, w: 900 }) +
      txt(14, 41, 'Four sound rules that unlock authentic LatAm pronunciation right away.', { size: 11.5, fill: 'var(--soft)' });

    const pw = 420, ph = 166;

    // Panel A: Seseo (c/z/s -> /s/)
    const pa = `<g transform="translate(14 58)">` +
      card(0, 0, pw, ph, 12) +
      pill(14, 12, 26, 22, 'var(--der)', '#fff', 'A', { size: 11.5, w: 800, r: 6 }) +
      txt(48, 27, 'Seseo: Three Letters, One Sound', { f: 'd', size: 15.5, w: 900 }) +
      // Left 3 letter tiles
      pill(20, 52, 68, 26, 'var(--press)', 'var(--ink)', 'ce · ci', { f: 'd', size: 13.5, w: 700, r: 6 }) +
      pill(20, 84, 68, 26, 'var(--press)', 'var(--ink)', 'z', { f: 'd', size: 15, w: 900, r: 6 }) +
      pill(20, 116, 68, 26, 'var(--press)', 'var(--ink)', 's', { f: 'd', size: 15, w: 900, r: 6 }) +
      // Converging curves
      `<path d="M90 65 C124 65 130 97 166 97 M90 97 L166 97 M90 129 C124 129 130 97 166 97" fill="none" stroke="var(--der)" stroke-width="2.2" stroke-linecap="round"/>` +
      arrow(169, 97, 0, 7, 'var(--der)') +
      // Sound sun medallion
      `<circle cx="206" cy="97" r="28" fill="var(--sun)" stroke="var(--night)" stroke-width="1.6"/>` +
      txt(206, 98, '/s/', { f: 'd', size: 22, w: 900, fill: 'var(--night)', anchor: 'middle', base: 'middle' }) +
      // Examples & note
      txt(252, 70, 'cien · zapato · sol', { f: 'd', size: 16, w: 700 }) +
      txt(252, 88, 'All start with a clean /s/.', { size: 11.5, fill: 'var(--soft)' }) +
      txt(252, 104, 'No Spain lisp (/θ/) in LatAm.', { size: 11, fill: 'var(--ok)', w: 600 }) +
      pill(252, 116, 152, 24, 'var(--bg)', 'var(--ink)', 'ca · co · cu → /k/ (casa)', { size: 10.5, w: 600, stroke: 'var(--ink)', sop: 0.22, bgOp: 0.65 }) +
    `</g>`;

    // Panel B: Yeismo vs Rioplatense sheismo
    const pb = `<g transform="translate(446 58)">` +
      card(0, 0, pw, ph, 12) +
      pill(14, 12, 26, 22, 'var(--die)', '#3a0d22', 'B', { size: 11.5, w: 800, r: 6 }) +
      txt(48, 27, 'Yeísmo vs. AR/UY Sheísmo', { f: 'd', size: 15.5, w: 900 }) +
      pill(20, 62, 58, 30, 'var(--press)', 'var(--ink)', 'll', { f: 'd', size: 17, w: 900, r: 7 }) +
      pill(20, 100, 58, 30, 'var(--press)', 'var(--ink)', 'y', { f: 'd', size: 17, w: 900, r: 7 }) +
      // Branching paths
      `<path d="M80 77 C112 77 112 96 128 96 M80 115 C112 115 112 96 128 96" fill="none" stroke="var(--ink)" stroke-opacity="0.55" stroke-width="2"/>` +
      `<path d="M128 96 C148 96 146 69 172 69" fill="none" stroke="var(--der)" stroke-width="2.2" stroke-linecap="round"/>` +
      `<path d="M128 96 C148 96 146 122 172 122" fill="none" stroke="var(--das)" stroke-width="2.2" stroke-linecap="round"/>` +
      arrow(175, 69, 0, 6, 'var(--der)') +
      arrow(175, 122, 0, 6, 'var(--das)') +
      // Upper track: Most LatAm
      card(182, 46, 222, 48, 8, 'var(--bg)', 0.16) +
      pill(190, 56, 86, 26, 'var(--der)', '#fff', 'Most LatAm', { size: 10.5, w: 700, r: 5 }) +
      txt(285, 66, 'y / ʝ', { f: 'd', size: 15.5, w: 900 }) +
      txt(285, 83, 'lluvia → YOO-bya', { size: 10.5, fill: 'var(--soft)' }) +
      // Lower track: Argentina / Uruguay
      card(182, 102, 222, 48, 8, 'var(--bg)', 0.16) +
      pill(190, 112, 86, 26, 'var(--sun)', 'var(--night)', 'AR · UY', { size: 10.5, w: 700, r: 5 }) +
      txt(285, 122, 'sh / ʃ', { f: 'd', size: 15.5, w: 900 }) +
      txt(285, 139, 'lluvia → SHOO-bya', { size: 10.5, fill: 'var(--soft)' }) +
    `</g>`;

    // Panel C: Tap r vs Trill rr (tongue bounce arcs on alveolar ridge)
    const pc = `<g transform="translate(14 238)">` +
      card(0, 0, pw, ph, 12) +
      pill(14, 12, 26, 22, 'var(--das)', '#332000', 'C', { size: 11.5, w: 800, r: 6 }) +
      txt(48, 27, 'Tap r vs. Trill rr (Tongue Bounce)', { f: 'd', size: 15.5, w: 900 }) +
      // Left subcard: single tap r
      card(16, 44, 186, 108, 8, 'var(--bg)', 0.14) +
      txt(109, 60, '1 QUICK TAP', { size: 9.5, w: 700, fill: 'var(--der)', anchor: 'middle', ls: '0.07em' }) +
      // Alveolar ridge roof line
      `<path d="M36 82 Q52 71 76 74 L172 78" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>` +
      `<path d="M40 82 L44 90 L38 90 Z" fill="var(--bg)" stroke="var(--ink)" stroke-width="1"/>` +
      // Single bounce arc + impact star
      `<path d="M126 112 Q94 74 68 78" fill="none" stroke="var(--der)" stroke-width="2.2" stroke-dasharray="4 3" stroke-linecap="round"/>` +
      `<circle cx="68" cy="77" r="4.5" fill="var(--sun)" stroke="var(--night)" stroke-width="1.2"/>` +
      `<path d="M58 116 Q102 108 168 118" fill="none" stroke="var(--die)" stroke-width="3.2" stroke-linecap="round"/>` +
      txt(109, 134, 'pero (but)', { f: 'd', size: 15.5, w: 700, anchor: 'middle' }) +
      txt(109, 146, 'Like English "tt" in butter', { size: 9.5, fill: 'var(--soft)', anchor: 'middle' }) +
      // Right subcard: multi-bounce trill rr / initial r-
      card(218, 44, 186, 108, 8, 'var(--bg)', 0.14) +
      txt(311, 60, 'ROLL (3–4 TAPS)', { size: 9.5, w: 700, fill: 'var(--no)', anchor: 'middle', ls: '0.07em' }) +
      `<path d="M238 82 Q254 71 278 74 L374 78" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>` +
      `<path d="M242 82 L246 90 L240 90 Z" fill="var(--bg)" stroke="var(--ink)" stroke-width="1"/>` +
      // Multiple bounce arcs fluttering against the ridge
      `<path d="M332 112 Q314 78 298 76 Q292 94 282 75 Q275 94 268 77 Q263 94 257 80" fill="none" stroke="var(--no)" stroke-width="2" stroke-linecap="round"/>` +
      `<circle cx="298" cy="75" r="3.2" fill="var(--sun)" stroke="var(--night)" stroke-width="1"/>` +
      `<circle cx="282" cy="74" r="3.5" fill="var(--sun)" stroke="var(--night)" stroke-width="1"/>` +
      `<circle cx="268" cy="76" r="3.2" fill="var(--sun)" stroke="var(--night)" stroke-width="1"/>` +
      `<path d="M260 116 Q304 108 370 118" fill="none" stroke="var(--die)" stroke-width="3.2" stroke-linecap="round"/>` +
      txt(311, 134, 'perro · rojo', { f: 'd', size: 15.5, w: 700, anchor: 'middle' }) +
      txt(311, 146, 'rr anywhere, or single r- first', { size: 9.5, fill: 'var(--soft)', anchor: 'middle' }) +
    `</g>`;

    // Panel D: Silent h, raspy j/g & qu/gu/gü
    const pd = `<g transform="translate(446 238)">` +
      card(0, 0, pw, ph, 12) +
      pill(14, 12, 26, 22, 'var(--ok)', '#fff', 'D', { size: 11.5, w: 800, r: 6 }) +
      txt(48, 27, 'Silent h · Raspy j/g · qu / gu / gü', { f: 'd', size: 15.5, w: 900 }) +
      // Row 1: Silent h
      card(16, 44, 388, 32, 7, 'var(--bg)', 0.13) +
      pill(22, 49, 44, 22, 'var(--press)', 'var(--soft)', 'h', { f: 'd', size: 14, w: 900, r: 5 }) +
      `<line x1="33" y1="68" x2="55" y2="52" stroke="var(--no)" stroke-width="2" stroke-linecap="round"/>` +
      txt(76, 64, 'Ø ALWAYS SILENT', { size: 10.5, w: 700, fill: 'var(--no)', ls: '0.04em' }) +
      txt(394, 64, 'hola · ahora · alcohol', { f: 'd', size: 14, w: 700, anchor: 'end' }) +
      // Row 2: Raspy j/ge/gi
      card(16, 82, 388, 32, 7, 'var(--bg)', 0.13) +
      pill(22, 87, 74, 22, 'var(--die)', '#3a0d22', 'j · ge · gi', { f: 'd', size: 12, w: 800, r: 5 }) +
      `<path d="M104 97 Q108 92 112 97 T120 97" fill="none" stroke="var(--die)" stroke-width="2" stroke-linecap="round"/>` +
      txt(126, 102, 'Soft /h/ breath', { size: 11, w: 600, fill: 'var(--ink)' }) +
      txt(394, 102, 'jefe · gente · girar', { f: 'd', size: 14, w: 700, anchor: 'end' }) +
      // Row 3: qu / gu / gü
      card(16, 120, 388, 34, 7, 'var(--bg)', 0.13) +
      pill(22, 125, 118, 24, 'var(--der)', '#fff', 'que/qui → /k/', { size: 10.5, w: 700, r: 5 }) +
      pill(146, 125, 118, 24, 'var(--press)', 'var(--ink)', 'gue/gui → /g/', { size: 10.5, w: 700, r: 5 }) +
      pill(270, 125, 126, 24, 'var(--sun)', 'var(--night)', 'güe/güi → /gw/', { size: 10.5, w: 700, r: 5 }) +
    `</g>`;

    return svg('gfx-consonants', W, H, 'Latin American consonants visual guide: seseo, yeismo versus sheismo, tap r versus trill rr, silent h, raspy j and g, and qu gu gue with dieresis', header + pa + pb + pc + pd);
  }

  /* =========================================================================
     3. GFX.stressFlow() — 3-Rule Spanish Stress & Tilde Decision Flowchart
     ========================================================================= */
  function stressFlow() {
    const W = 860, H = 396;
    const header =
      txt(16, 25, 'The 3-Rule Stress & Tilde Flowchart', { f: 'd', size: 20, w: 900 }) +
      txt(16, 41, 'Follow two quick questions to pronounce ANY Spanish word with perfect rhythm.', { size: 11.5, fill: 'var(--soft)' });

    // Start pill
    const start =
      pill(326, 56, 208, 34, 'var(--ink)', 'var(--bg)', 'Any Spanish word', { f: 'd', size: 15, w: 900, r: 17 }) +
      `<line x1="430" y1="90" x2="430" y2="108" stroke="var(--ink)" stroke-width="2"/>` +
      arrow(430, 110, 90, 6.5, 'var(--ink)');

    // Decision 1 (hexagonal/diamond-like banner so text stays huge and crisp)
    const d1 =
      `<path d="M294 139 L318 113 H542 L566 139 L542 165 H318 Z" fill="var(--block)" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/>` +
      txt(430, 134, 'Rule 1: Does it have a tilde?', { f: 'd', size: 15.5, w: 900, anchor: 'middle' }) +
      txt(430, 152, 'Written accent mark:  á  é  í  ó  ú', { size: 11, fill: 'var(--soft)', anchor: 'middle' });

    // YES branch left -> Result 1
    const leftYes =
      `<path d="M294 139 H158 V186" fill="none" stroke="var(--ok)" stroke-width="2.4" stroke-linejoin="round"/>` +
      arrow(158, 190, 90, 6.5, 'var(--ok)') +
      pill(184, 126, 56, 22, 'var(--ok)', '#fff', 'YES', { size: 11, w: 800, r: 11 }) +
      card(22, 194, 272, 134, 12, 'var(--block)', 0.2) +
      `<rect x="22" y="194" width="272" height="32" rx="12" fill="var(--sun)"/>` +
      `<rect x="22" y="214" width="272" height="12" fill="var(--sun)"/>` +
      txt(158, 211, 'STRESS RIGHT HERE!', { size: 12.5, w: 800, fill: 'var(--night)', anchor: 'middle', base: 'middle', ls: '0.06em' }) +
      txt(158, 246, 'The accent mark overrides every rule.', { size: 11.2, fill: 'var(--soft)', anchor: 'middle' }) +
      // Beat blocks for ca-FÉ
      pill(56, 263, 44, 22, 'var(--press)', 'var(--soft)', 'ca', { f: 'd', size: 14, w: 700, r: 5 }) +
      pill(104, 256, 48, 30, 'var(--sun)', 'var(--night)', 'FÉ', { f: 'd', size: 16, w: 900, r: 6, stroke: 'var(--night)', sop: 0.45 }) +
      txt(162, 274, '·', { size: 16, fill: 'var(--soft)', anchor: 'middle' }) +
      pill(172, 256, 48, 30, 'var(--sun)', 'var(--night)', 'LÁ', { f: 'd', size: 16, w: 900, r: 6, stroke: 'var(--night)', sop: 0.45 }) +
      pill(224, 263, 44, 22, 'var(--press)', 'var(--soft)', 'piz', { f: 'd', size: 14, w: 700, r: 5 }) +
      txt(158, 311, 'te-LÉ-fo-no · mú-si-ca · ratón', { f: 'd', size: 13.5, w: 700, anchor: 'middle' });

    // NO branch right -> Decision 2
    const rightNo =
      `<path d="M566 139 H612 V176" fill="none" stroke="var(--ink)" stroke-opacity="0.55" stroke-width="2.2" stroke-linejoin="round"/>` +
      arrow(612, 180, 90, 6.5, 'var(--ink)', 0.7) +
      pill(572, 113, 46, 22, 'var(--press)', 'var(--ink)', 'NO', { size: 11, w: 800, r: 11, stroke: 'var(--ink)', sop: 0.25 }) +
      // Decision 2 box
      `<path d="M476 208 L498 184 H726 L748 208 L726 232 H498 Z" fill="var(--block)" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/>` +
      txt(612, 203, 'Ends in vowel, N, or S?', { f: 'd', size: 15, w: 900, anchor: 'middle' }) +
      txt(612, 220, 'a · e · i · o · u · n · s', { size: 11, fill: 'var(--soft)', anchor: 'middle', w: 600 });

    // D2 YES -> 2nd-to-last (Rule 2)
    const r2 =
      `<path d="M498 208 H446 V240" fill="none" stroke="var(--der)" stroke-width="2.2" stroke-linejoin="round"/>` +
      arrow(446, 244, 90, 6.5, 'var(--der)') +
      pill(451, 184, 42, 20, 'var(--der)', '#fff', 'YES', { size: 10, w: 800, r: 10 }) +
      card(322, 248, 248, 80, 12, 'var(--block)', 0.2) +
      pill(334, 258, 56, 20, 'var(--der)', '#fff', 'RULE 2', { size: 9.5, w: 800, r: 5 }) +
      txt(398, 272, '2nd-to-LAST', { f: 'd', size: 15, w: 900 }) +
      pill(336, 286, 48, 28, 'var(--der)', '#fff', 'CA', { f: 'd', size: 15, w: 900, r: 6 }) +
      pill(388, 291, 44, 21, 'var(--press)', 'var(--soft)', 'sa', { f: 'd', size: 13.5, w: 700, r: 5 }) +
      txt(442, 303, '·', { size: 15, fill: 'var(--soft)', anchor: 'middle' }) +
      pill(452, 286, 48, 28, 'var(--der)', '#fff', 'HA', { f: 'd', size: 15, w: 900, r: 6 }) +
      pill(504, 291, 44, 21, 'var(--press)', 'var(--soft)', 'blo', { f: 'd', size: 13.5, w: 700, r: 5 });

    // D2 NO -> LAST (Rule 3)
    const r3 =
      `<path d="M748 208 H768 V240" fill="none" stroke="var(--die)" stroke-width="2.2" stroke-linejoin="round"/>` +
      arrow(768, 244, 90, 6.5, 'var(--die)') +
      pill(736, 184, 42, 20, 'var(--die)', '#3a0d22', 'NO', { size: 10, w: 800, r: 10 }) +
      card(590, 248, 248, 80, 12, 'var(--block)', 0.2) +
      pill(602, 258, 56, 20, 'var(--die)', '#3a0d22', 'RULE 3', { size: 9.5, w: 800, r: 5 }) +
      txt(666, 272, 'LAST Syllable', { f: 'd', size: 15, w: 900 }) +
      pill(604, 291, 42, 21, 'var(--press)', 'var(--soft)', 'ha', { f: 'd', size: 13.5, w: 700, r: 5 }) +
      pill(650, 286, 62, 28, 'var(--die)', '#3a0d22', 'BLAR', { f: 'd', size: 14.5, w: 900, r: 6 }) +
      txt(721, 303, '·', { size: 15, fill: 'var(--soft)', anchor: 'middle' }) +
      pill(730, 291, 42, 21, 'var(--press)', 'var(--soft)', 'ciu', { f: 'd', size: 13.5, w: 700, r: 5 }) +
      pill(776, 286, 52, 28, 'var(--die)', '#3a0d22', 'DAD', { f: 'd', size: 14.5, w: 900, r: 6 });

    // Bottom cheat tip strip
    const tip =
      card(22, 344, 816, 38, 9, 'var(--block)', 0.14) +
      txt(40, 367, 'Memory hook:', { size: 11.5, w: 800, fill: 'var(--der)' }) +
      txt(126, 367, 'No tilde?  Vowel / N / S → 2nd-to-last (CA-sa)  ·  Other letter → last (ha-BLAR, a-ZUL).', { size: 11.5, fill: 'var(--ink)' }) +
      txt(822, 367, 'ñ ≠ stress mark', { size: 10.5, w: 600, fill: 'var(--soft)', anchor: 'end' });

    return svg('gfx-stress-flow', W, H, 'Three-rule Spanish stress and tilde decision flowchart', header + start + d1 + leftYes + rightNo + r2 + r3 + tip);
  }

  /* =========================================================================
     4. GFX.bootVerb(inf, forms) — Visual Stem-Changing Boot Verb SVG
     ========================================================================= */
  function detectStemDiff(forms) {
    if (!Array.isArray(forms) || forms.length < 5) return null;
    const stripEnd = (w, ends) => {
      for (const e of ends) if (w.endsWith(e)) return w.slice(0, -e.length);
      return w;
    };
    const bs = stripEnd(String(forms[3] || ''), ['amos', 'emos', 'imos']);
    const ys = stripEnd(String(forms[0] || ''), ['o']);
    if (!bs || !ys || bs === ys) return null;
    for (const [from, to] of [['e', 'ie'], ['o', 'ue'], ['u', 'ue'], ['i', 'ie'], ['e', 'i']]) {
      const i = bs.lastIndexOf(from);
      if (i !== -1 && bs.slice(0, i) + to + bs.slice(i + from.length) === ys) {
        return { from, to, prefix: bs.slice(0, i), suffix: bs.slice(i + from.length), label: `${from} → ${to}` };
      }
    }
    return null;
  }

  function highlightForm(word, diff) {
    const str = String(word || '');
    if (!diff || !diff.to) return esc(str);
    const stem = diff.prefix + diff.to + diff.suffix;
    if (!str.startsWith(stem)) return esc(str);
    const start = diff.prefix.length;
    const end = start + diff.to.length;
    return `${esc(str.slice(0, start))}<tspan fill="var(--no)" font-weight="900" text-decoration="underline">${esc(str.slice(start, end))}</tspan>${esc(str.slice(end))}`;
  }

  function bootVerb(inf = 'querer', forms = ['quiero', 'quieres', 'quiere', 'queremos', 'quieren']) {
    const fallback = ['quiero', 'quieres', 'quiere', 'queremos', 'quieren'];
    const f = [0, 1, 2, 3, 4].map(i => (Array.isArray(forms) && forms[i] != null ? String(forms[i]) : fallback[i]));
    const verb = String(inf || 'querer');
    const diff = detectStemDiff(f);

    const W = 640, H = 368;
    const header =
      txt(22, 28, verb, { f: 'd', size: 28, w: 900 }) +
      pill(22 + Math.max(88, verb.length * 14.5 + 16), 11, diff ? 92 : 96, 22, 'var(--sun)', 'var(--night)', diff ? diff.label : 'boot verb', { size: 11.5, w: 800, r: 11 }) +
      txt(618, 26, 'STEM-CHANGING BOOT PATTERN', { size: 10.5, w: 700, fill: 'var(--soft)', anchor: 'end', ls: '0.07em' });

    // Classic stylized leather boot silhouette enclosing yo (TL), tú (ML), él/ella/ud. (BL), and ellos/uds. (BR)
    // while leaving nosotros (TR) clearly outside!
    const bootPath =
      'M84 74 C84 62 94 56 108 56 H284 C298 56 308 62 308 74 ' +
      'V192 C308 206 318 214 334 214 H486 C546 214 584 242 584 282 ' +
      'C584 300 572 308 552 308 H222 L206 296 H178 L168 308 H108 ' +
      'C92 308 82 298 82 282 Z';

    const bootInner =
      'M94 78 C94 69 101 66 112 66 H280 C291 66 298 69 298 78 ' +
      'V194 C298 212 313 224 334 224 H484 C537 224 572 248 572 281 ' +
      'C572 292 564 297 550 297 H226 L211 286 H174 L164 297 H112 ' +
      'C100 297 92 290 92 278 Z';

    const bootArt =
      // Soft ambient sun glow under boot
      `<ellipse cx="332" cy="312" rx="236" ry="12" fill="var(--ink)" fill-opacity="0.08"/>` +
      // Outer boot leather body
      `<path d="${bootPath}" fill="var(--sun)" fill-opacity="0.34" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/>` +
      // Collar cuff band at top of boot shaft
      `<path d="M84 74 C84 62 94 56 108 56 H284 C298 56 308 62 308 74 V82 H84 Z" fill="var(--sun)" fill-opacity="0.65" stroke="var(--ink)" stroke-width="1.6"/>` +
      // Hand-stitched inner dashed seam
      `<path d="${bootInner}" fill="none" stroke="var(--night)" stroke-opacity="0.38" stroke-width="1.2" stroke-dasharray="5 4"/>` +
      // Sole strip accent
      `<path d="M84 290 H169 L179 282 H210 L226 290 H578" fill="none" stroke="var(--ink)" stroke-opacity="0.32" stroke-width="2.4" stroke-linecap="round"/>` +
      // Heel badge notch
      `<rect x="94" y="294" width="66" height="10" rx="3" fill="var(--ink)" fill-opacity="0.22"/>`;

    // Inside-boot slot renderer
    const slot = (x, y, w, h, pron, word, isChanged = true) =>
      card(x, y, w, h, 8, isChanged ? 'var(--bg)' : 'var(--block)', isChanged ? 0.24 : 0.2) +
      txt(x + 12, y + 20, pron, { size: 10.5, w: 700, fill: 'var(--soft)' }) +
      txt(x + w - 12, y + 36, isChanged ? highlightForm(word, diff) : esc(word), { f: 'd', size: 22, w: 900, anchor: 'end', raw: true });

    const insideSlots =
      slot(108, 92, 178, 52, 'yo', f[0], true) +
      slot(108, 156, 178, 52, 'tú  (vos differs!)', f[1], true) +
      slot(108, 222, 178, 52, 'él · ella · ud.', f[2], true) +
      slot(332, 228, 214, 52, 'ellos · ellas · uds.', f[4], true);

    // OUTSIDE-boot nosotros card (clearly floating above the vamp, dashed border!)
    const nosBox =
      `<rect x="344" y="74" width="224" height="102" rx="12" fill="var(--block)" stroke="var(--ok)" stroke-width="2" stroke-dasharray="6 4"/>` +
      pill(358, 86, 134, 21, 'var(--ok)', '#fff', 'OUTSIDE THE BOOT', { size: 9.5, w: 800, r: 10, ls: '0.05em' }) +
      txt(556, 100, 'no change', { size: 9.5, w: 700, fill: 'var(--ok)', anchor: 'end' }) +
      txt(358, 127, 'nosotros / nosotras', { size: 11, w: 600, fill: 'var(--soft)' }) +
      txt(358, 157, esc(f[3]), { f: 'd', size: 25, w: 900, fill: 'var(--ok)', raw: true }) +
      // Curved indicator arrow pointing down away from boot
      `<path d="M510 176 Q510 198 480 202" fill="none" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="3 3"/>`;

    const legend =
      card(22, 326, 596, 30, 8, 'var(--block)', 0.14) +
      `<rect x="36" y="335" width="16" height="12" rx="3" fill="var(--sun)" fill-opacity="0.72" stroke="var(--ink)" stroke-width="1"/>` +
      txt(58, 345, 'Inside boot = stem changes', { size: 11, w: 700 }) +
      `<rect x="242" y="335" width="16" height="12" rx="3" fill="var(--block)" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="3 2"/>` +
      txt(264, 345, 'Outside = regular stem (nosotros + AR/UY vos)', { size: 11, fill: 'var(--soft)' });

    return svg('gfx-boot-verb', W, H, `Boot verb diagram for ${verb}: ${f[0]}, ${f[1]}, ${f[2]}, ${f[4]} inside boot, ${f[3]} outside boot`, header + bootArt + insideSlots + nosBox + legend);
  }

  /* =========================================================================
     5. GFX.serEstar() — Split Two-Island SER vs ESTAR Architectural Matrix
     ========================================================================= */
  function serEstar() {
    const W = 880, H = 434;
    const header =
      txt(16, 25, 'SER vs. ESTAR — Two Islands of "To Be"', { f: 'd', size: 20, w: 900 }) +
      txt(16, 41, 'One describes essence & events; the other describes state, location & action right now.', { size: 11.5, fill: 'var(--soft)' });

    // Water channel shimmer down the center
    const channel =
      `<path d="M424 102 Q434 96 444 102 T458 102 M424 156 Q434 150 444 156 T458 156 M424 214 Q434 208 444 214 T458 214 M424 272 Q434 266 444 272 T458 272" fill="none" stroke="var(--der)" stroke-opacity="0.32" stroke-width="1.6" stroke-linecap="round"/>`;

    // Left Island: SER = DOCTOR (marble pediment / pillars)
    const serRows = [
      ['D', 'Date & Time', 'Son las tres.'],
      ['O', 'Origin', 'Soy de Perú.'],
      ['C', 'Characteristic', 'Es muy alta.'],
      ['T', 'Time / Event', 'La fiesta es aquí.'],
      ['O', 'Occupation', 'Es doctora.'],
      ['R', 'Relationship', 'Es mi hermano.'],
    ];
    const leftIsland =
      `<g transform="translate(18 58)">` +
        // Island base curve
        `<path d="M6 254 Q198 270 390 254 L396 268 Q198 286 0 268 Z" fill="var(--der)" fill-opacity="0.22"/>` +
        card(0, 0, 396, 258, 14, 'var(--block)', 0.22) +
        // Temple header band
        `<rect x="0" y="0" width="396" height="54" rx="14" fill="var(--der)"/>` +
        `<rect x="0" y="34" width="396" height="20" fill="var(--der)"/>` +
        // Classical marble pediment micro-icon
        `<path d="M18 32 L34 16 L50 32 Z M21 34 H47 M24 34 V44 M34 34 V44 M44 34 V44 M18 45 H50" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>` +
        txt(64, 29, 'SER', { f: 'd', size: 25, w: 900, fill: '#fff' }) +
        txt(122, 29, 'Essence & Identity', { size: 12.5, fill: '#fff', op: 0.9, w: 600 }) +
        pill(296, 15, 86, 24, '#fff', 'var(--der)', 'DOCTOR', { size: 11, w: 800, r: 12, ls: '0.08em' }) +
        serRows.map(([k, title, ex], i) => {
          const ry = 64 + i * 31;
          return `<rect x="12" y="${ry}" width="372" height="26" rx="6" fill="var(--bg)" fill-opacity="0.66"/>` +
            pill(17, ry + 3, 24, 20, 'var(--der)', '#fff', k, { size: 11.5, w: 800, r: 5 }) +
            txt(50, ry + 17, title, { size: 12.5, w: 700 }) +
            txt(374, ry + 17, ex, { f: 'd', size: 13.5, w: 700, fill: 'var(--der)', anchor: 'end' });
        }).join('') +
      `</g>`;

    // Right Island: ESTAR = PLACE (location pin & motion wave)
    const estarRows = [
      ['P', 'Position', 'Está sentado.'],
      ['L', 'Location (pin)', 'Lima está en Perú.'],
      ['A', 'Action (-ndo)', 'Estoy estudiando.'],
      ['C', 'Condition', 'El café está frío.'],
      ['E', 'Emotion', 'Estoy contento.'],
    ];
    const rightIsland =
      `<g transform="translate(466 58)">` +
        `<path d="M6 254 Q198 270 390 254 L396 268 Q198 286 0 268 Z" fill="var(--das)" fill-opacity="0.28"/>` +
        card(0, 0, 396, 258, 14, 'var(--block)', 0.22) +
        `<rect x="0" y="0" width="396" height="54" rx="14" fill="var(--sun)"/>` +
        `<rect x="0" y="34" width="396" height="20" fill="var(--sun)"/>` +
        // Location pin micro-icon
        `<path d="M34 14 C26 14 21 20 21 27 C21 36 34 46 34 46 C34 46 47 36 47 27 C47 20 42 14 34 14 Z" fill="none" stroke="var(--night)" stroke-width="2" stroke-linejoin="round"/>` +
        `<circle cx="34" cy="26" r="4" fill="var(--night)"/>` +
        txt(60, 29, 'ESTAR', { f: 'd', size: 25, w: 900, fill: 'var(--night)' }) +
        txt(148, 29, 'State, Spot & Action', { size: 12.5, fill: 'var(--night)', op: 0.85, w: 600 }) +
        pill(302, 15, 80, 24, 'var(--night)', 'var(--sun)', 'PLACE', { size: 11, w: 800, r: 12, ls: '0.08em' }) +
        estarRows.map(([k, title, ex], i) => {
          const ry = 64 + i * 31;
          return `<rect x="12" y="${ry}" width="372" height="26" rx="6" fill="var(--bg)" fill-opacity="0.66"/>` +
            pill(17, ry + 3, 24, 20, 'var(--das)', '#332000', k, { size: 11.5, w: 800, r: 5 }) +
            txt(50, ry + 17, title, { size: 12.5, w: 700 }) +
            txt(374, ry + 17, ex, { f: 'd', size: 13.5, w: 700, fill: 'var(--ink)', anchor: 'end' });
        }).join('') +
        // Crucial Event-vs-Place contrast pill filling row 6 cleanly
        pill(12, 221, 372, 25, 'var(--press)', 'var(--ink)', 'Trap: Events use SER (La boda es aquí) · Buildings use ESTAR', { size: 10.7, w: 700, r: 6, stroke: 'var(--no)', sop: 0.45 }) +
      `</g>`;

    // Center "vs" medallion
    const vs =
      `<circle cx="440" cy="186" r="19" fill="var(--ink)" stroke="var(--bg)" stroke-width="2.5"/>` +
      txt(440, 187, 'VS', { size: 11, w: 800, fill: 'var(--bg)', anchor: 'middle', base: 'middle', ls: '0.06em' });

    // Bottom Adjective-Flip Bridge Strip
    const flips = [
      ['listo', 'es listo = clever', 'está listo = ready'],
      ['rico', 'es rico = wealthy', 'está rico = delicious'],
      ['aburrido', 'es aburrido = boring', 'está aburrido = bored'],
    ];
    const flipStrip =
      `<g transform="translate(18 336)">` +
        card(0, 0, 844, 84, 12, 'var(--block)', 0.16) +
        txt(16, 20, 'ADJECTIVE-FLIP BRIDGE — Same word, two meanings', { size: 10.5, w: 800, fill: 'var(--soft)', ls: '0.07em' }) +
        flips.map(([adj, sM, eM], i) => {
          const bx = 14 + i * 276;
          return card(bx, 28, 264, 46, 8, 'var(--bg)', 0.14) +
            pill(bx + 8, 39, 68, 24, 'var(--ink)', 'var(--bg)', adj, { f: 'd', size: 13.5, w: 700, r: 6 }) +
            txt(bx + 84, 46, sM, { size: 11.2, w: 700, fill: 'var(--der)' }) +
            txt(bx + 84, 63, eM, { size: 11.2, w: 700, fill: 'var(--ink)' });
        }).join('') +
      `</g>`;

    return svg('gfx-ser-estar', W, H, 'SER versus ESTAR two-island matrix: DOCTOR mnemonic versus PLACE mnemonic, plus adjective flip strip for listo, rico, and aburrido', header + channel + leftIsland + rightIsland + vs + flipStrip);
  }

  /* =========================================================================
     6. GFX.porPara() — POR vs PARA Vector Diagram
     ========================================================================= */
  function porPara() {
    const W = 880, H = 414;
    const header =
      txt(16, 25, 'POR vs. PARA — Path vs. Destination', { f: 'd', size: 20, w: 900 }) +
      txt(16, 41, 'Picture yourself on a timeline: POR explains the journey & cause; PARA aims at the target.', { size: 11.5, fill: 'var(--soft)' });

    // Top Hero Timeline Metaphor
    const hero =
      `<g transform="translate(18 54)">` +
        card(0, 0, 844, 64, 12, 'var(--block)', 0.16) +
        // Left POR wavy/back-through flow
        `<path d="M26 36 C78 16 128 54 182 32 C236 12 292 50 364 34" fill="none" stroke="var(--das)" stroke-width="4" stroke-linecap="round"/>` +
        arrow(368, 34, -10, 7, 'var(--das)') +
        pill(104, 10, 152, 20, 'var(--das)', '#332000', 'POR: cause · through', { size: 10, w: 800, r: 10 }) +
        // NOW milestone dot
        `<circle cx="422" cy="34" r="18" fill="var(--ink)" stroke="var(--bg)" stroke-width="2.5"/>` +
        txt(422, 35, 'NOW', { size: 8.8, w: 800, fill: 'var(--bg)', anchor: 'middle', base: 'middle', ls: '0.06em' }) +
        // Right PARA crisp straight arrow into bullseye target
        `<line x1="446" y1="34" x2="778" y2="34" stroke="var(--der)" stroke-width="4.2" stroke-linecap="round"/>` +
        arrow(784, 34, 0, 8, 'var(--der)') +
        pill(534, 10, 166, 20, 'var(--der)', '#fff', 'PARA: goal · deadline', { size: 10, w: 800, r: 10 }) +
        // Bullseye target icon
        `<circle cx="808" cy="34" r="16" fill="none" stroke="var(--der)" stroke-width="2.5"/>` +
        `<circle cx="808" cy="34" r="9" fill="var(--sun)" stroke="var(--der)" stroke-width="1.8"/>` +
        `<circle cx="808" cy="34" r="3.2" fill="var(--der)"/>` +
      `</g>`;

    const iconWrap = (x, y, inner) =>
      `<rect x="${x}" y="${y}" width="32" height="32" rx="7" fill="var(--press)" fill-opacity="0.72"/>` +
      `<g transform="translate(${x} ${y})">${inner}</g>`;

    const porItems = [
      ['Cause / Reason', 'por la lluvia', 'because of',
        `<path d="M18 6 L11 17 H17 L14 26 L23 14 H17 Z" fill="var(--das)" stroke="#332000" stroke-width="1" stroke-linejoin="round"/>`],
      ['Duration', 'por dos horas', 'for 2 hours',
        `<path d="M6 10 V22 M26 10 V22 M6 16 H26" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/><circle cx="16" cy="16" r="2.8" fill="var(--das)"/>`],
      ['Through / Along', 'por el parque', 'through',
        `<path d="M7 25 V14 A9 9 0 0 1 25 14 V25" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M4 21 Q16 14 27 21" fill="none" stroke="var(--das)" stroke-width="2.4" stroke-linecap="round"/>`],
      ['Exchange ⇄', '$5 por el café', 'in return for',
        `<path d="M7 12 H24 L20 8 M25 20 H8 L12 24" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`],
      ['Means / Via', 'por WhatsApp', 'by / via',
        `<path d="M7 21 A10 10 0 0 1 17 11 M7 25 A14 14 0 0 1 21 11" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/><circle cx="8" cy="24" r="2.4" fill="var(--das)"/>`],
    ];

    const paraItems = [
      ['Destination', 'salgo para México', 'headed to',
        `<path d="M5 17 H19 M15 12 L20 17 L15 22" fill="none" stroke="var(--der)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="17" r="3.5" fill="var(--der)"/>`],
      ['Deadline', 'para el lunes', 'due by',
        `<path d="M9 26 V7 M9 8 H24 L20 13 L24 18 H9" fill="var(--der)" stroke="var(--der)" stroke-width="1.5" stroke-linejoin="round"/>`],
      ['Recipient', 'es para ti', 'intended for',
        `<rect x="8" y="14" width="16" height="12" rx="2" fill="none" stroke="var(--der)" stroke-width="1.9"/><path d="M16 14 V26 M7 14 H25 M16 14 C12 9 9 11 11 14 M16 14 C20 9 23 11 21 14" fill="none" stroke="var(--der)" stroke-width="1.7"/>`],
      ['Purpose / Goal', 'para aprender', 'in order to',
        `<circle cx="16" cy="16" r="10" fill="none" stroke="var(--der)" stroke-width="2"/><circle cx="16" cy="16" r="5.5" fill="none" stroke="var(--der)" stroke-width="1.7"/><circle cx="16" cy="16" r="2.2" fill="var(--der)"/>`],
      ['Opinion', 'para mí, sí', 'in my view',
        `<path d="M6 10 H26 V21 H14 L9 26 V21 H6 Z" fill="none" stroke="var(--der)" stroke-width="1.9" stroke-linejoin="round"/>`],
    ];

    const renderCol = (x, badgeBg, badgeFg, title, sub, items, accentText) =>
      `<g transform="translate(${x} 130)">` +
        card(0, 0, 412, 232, 12, 'var(--block)', 0.18) +
        `<rect x="0" y="0" width="412" height="40" rx="12" fill="${badgeBg}"/>` +
        `<rect x="0" y="24" width="412" height="16" fill="${badgeBg}"/>` +
        txt(16, 26, title, { f: 'd', size: 20, w: 900, fill: badgeFg }) +
        txt(396, 25, sub, { size: 11.5, w: 700, fill: badgeFg, anchor: 'end', op: 0.9 }) +
        items.map(([lbl, ex, gloss, ico], i) => {
          const ry = 48 + i * 36;
          return iconWrap(12, ry, ico) +
            txt(54, ry + 13, lbl, { size: 12.2, w: 700 }) +
            txt(54, ry + 27, gloss, { size: 10.5, fill: 'var(--soft)' }) +
            txt(398, ry + 20, ex, { f: 'd', size: 14.5, w: 700, fill: accentText, anchor: 'end' }) +
            (i < 4 ? `<line x1="54" y1="${ry + 33}" x2="398" y2="${ry + 33}" stroke="var(--ink)" stroke-opacity="0.09"/>` : '');
        }).join('') +
      `</g>`;

    const leftCol = renderCol(18, 'var(--das)', '#332000', 'POR', 'Cause · Means · Exchange', porItems, 'var(--ink)');
    const rightCol = renderCol(450, 'var(--der)', '#fff', 'PARA', 'Target · Recipient · End', paraItems, 'var(--der)');

    const footer =
      card(18, 372, 844, 30, 8, 'var(--block)', 0.14) +
      txt(440, 391, 'Quick contrast:  Trabajo por ti (in your place / for your sake)   ⇄   Trabajo para ti (you are my boss).', { size: 11.5, w: 600, anchor: 'middle' });

    return svg('gfx-por-para', W, H, 'POR versus PARA vector diagram comparing cause, duration, path through, exchange, and means against destination, deadline, recipient, purpose, and opinion', header + hero + leftCol + rightCol + footer);
  }

  /* =========================================================================
     7. GFX.pastTimeline() — Preterite vs Imperfect Camera-vs-Movie Infographic
     ========================================================================= */
  function pastTimeline() {
    const W = 880, H = 374;
    const header =
      txt(16, 25, 'Preterite vs. Imperfect — Snapshot vs. Movie', { f: 'd', size: 20, w: 900 }) +
      txt(16, 41, 'The imperfect rolls continuously as background scenery; the preterite drops a sharp pin in time.', { size: 11.5, fill: 'var(--soft)' });

    // Rolling wavy film strip (Imperfect background)
    const filmUpper = 'M72 152 Q164 114 256 152 T440 152 T624 152 T808 152';
    const filmLower = 'M72 224 Q164 186 256 224 T440 224 T624 224 T808 224';
    const filmFill = 'M72 152 Q164 114 256 152 T440 152 T624 152 T808 152 V224 Q716 186 624 224 T440 224 T256 224 T72 224 Z';

    // Film sprocket dots along top & bottom of the wave
    const sprockets = [];
    for (let i = 0; i < 24; i++) {
      const t = i / 23;
      const sx = 86 + t * 708;
      const wave = -Math.sin(t * Math.PI * 4) * 19;
      sprockets.push(
        `<rect x="${f1(sx - 5)}" y="${f1(157 + wave)}" width="10" height="6" rx="1.5" fill="var(--bg)" fill-opacity="0.72"/>`,
        `<rect x="${f1(sx - 5)}" y="${f1(213 + wave)}" width="10" height="6" rx="1.5" fill="var(--bg)" fill-opacity="0.72"/>`
      );
    }

    const filmStrip =
      `<g>` +
        // Left movie badge
        pill(18, 168, 52, 40, 'var(--der)', '#fff', 'MOVIE', { size: 8.5, w: 800, r: 8, ls: '0.05em' }) +
        `<path d="${filmFill}" fill="var(--der)" fill-opacity="0.22"/>` +
        `<path d="${filmUpper}" fill="none" stroke="var(--der)" stroke-width="2.6" stroke-linecap="round"/>` +
        `<path d="${filmLower}" fill="none" stroke="var(--der)" stroke-width="2.6" stroke-linecap="round"/>` +
        sprockets.join('') +
        // Rolling arrow exiting right
        arrow(816, 188, 0, 7.5, 'var(--der)') +
        txt(826, 192, 'time', { size: 10.5, w: 700, fill: 'var(--der)' }) +
        // Background scene captions inside film waves
        txt(164, 173, 'llovía', { f: 'd', size: 16, w: 900, fill: 'var(--ink)', anchor: 'middle' }) +
        txt(164, 188, 'it was raining', { size: 10, fill: 'var(--soft)', anchor: 'middle' }) +
        txt(440, 200, 'tenía 10 años', { f: 'd', size: 16, w: 900, fill: 'var(--ink)', anchor: 'middle' }) +
        txt(440, 215, 'I was 10 (age)', { size: 10, fill: 'var(--soft)', anchor: 'middle' }) +
        txt(716, 173, 'dormía', { f: 'd', size: 16, w: 900, fill: 'var(--ink)', anchor: 'middle' }) +
        txt(716, 188, 'I was sleeping', { size: 10, fill: 'var(--soft)', anchor: 'middle' }) +
      `</g>`;

    // 3 Preterite lightning / snapshot pins piercing the film strip
    const pins = [
      { x: 266, word: 'llegó', en: 'she arrived', glyph: '<path d="M268 78 L260 92 H267 L264 104 L274 88 H267 Z" fill="var(--night)"/>' },
      { x: 528, word: 'sonó', en: 'the phone rang', glyph: '<rect x="518" y="83" width="20" height="14" rx="3" fill="none" stroke="var(--night)" stroke-width="1.8"/><circle cx="528" cy="90" r="4" fill="var(--night)"/>' },
      { x: 650, word: 'se rompió', en: 'it broke', glyph: '<path d="M650 80 L653 87 L660 88 L654 93 L656 100 L650 96 L644 100 L646 93 L640 88 L647 87 Z" fill="var(--night)"/>' },
    ];

    const pinMarkup = pins.map(p =>
      `<g>` +
        // Sharp vertical slice line plunging through the film wave
        `<line x1="${p.x}" y1="112" x2="${p.x}" y2="232" stroke="var(--no)" stroke-width="2.6" stroke-dasharray="4 2"/>` +
        // Pin point circle piercing the center axis
        `<circle cx="${p.x}" cy="188" r="7" fill="var(--no)" stroke="var(--bg)" stroke-width="2.2"/>` +
        // Top snapshot medallion
        `<circle cx="${p.x}" cy="90" r="20" fill="var(--sun)" stroke="var(--no)" stroke-width="2.2"/>` +
        p.glyph +
        // Label chip cleanly above the pin
        pill(p.x - 52, 50, 104, 22, 'var(--no)', '#fff', p.word, { f: 'd', size: 12.5, w: 900, r: 11 }) +
        txt(p.x, 248, p.en, { size: 10.2, w: 700, fill: 'var(--no)', anchor: 'middle' }) +
      `</g>`
    ).join('');

    // Legend / contrast cards
    const bottom =
      `<g transform="translate(18 264)">` +
        card(0, 0, 412, 66, 10, 'var(--block)', 0.16) +
        pill(12, 10, 106, 22, 'var(--der)', '#fff', 'IMPERFECT', { size: 10, w: 800, r: 6, ls: '0.06em' }) +
        txt(128, 25, 'Background · Habit · Age · Weather', { size: 11.5, w: 700 }) +
        txt(12, 50, 'Clues: siempre · todos los días · mientras · -aba / -ía', { size: 11, fill: 'var(--soft)' }) +

        card(432, 0, 412, 66, 10, 'var(--block)', 0.16) +
        pill(444, 10, 106, 22, 'var(--no)', '#fff', 'PRETERITE', { size: 10, w: 800, r: 6, ls: '0.06em' }) +
        txt(560, 25, 'Single event · Start / Stop · Completed', { size: 11.5, w: 700 }) +
        txt(444, 50, 'Clues: ayer · anoche · de repente · una vez', { size: 11, fill: 'var(--soft)' }) +
      `</g>` +
      // Combined sentence strip
      card(18, 338, 844, 28, 8, 'var(--sun)', 0.25) +
      txt(440, 356, 'Mientras dormía  (ongoing movie),   sonó el teléfono  (sudden snapshot pin).', { f: 'd', size: 13.5, w: 700, fill: 'var(--night)', anchor: 'middle' });

    return svg('gfx-past-timeline', W, H, 'Preterite versus imperfect camera-vs-movie timeline: wavy film strip llovia, tenia 10 anos, dormia interrupted by snapshot pins llego, sono, se rompio', header + filmStrip + pinMarkup + bottom);
  }

  /* =========================================================================
     8. GFX.pronounBridge() — Double Object Pronoun (le lo -> se lo) Pipeline
     ========================================================================= */
  function pronounBridge() {
    const W = 880, H = 368;
    const header =
      txt(16, 25, 'Double Object Pronouns: the "le lo → se lo" Pipeline', { f: 'd', size: 20, w: 900 }) +
      txt(16, 41, 'Person first, thing second — and if two L-pronouns collide, flip the first one to SE.', { size: 11.5, fill: 'var(--soft)' });

    // Top pipeline frame
    const pipe =
      `<g transform="translate(18 56)">` +
        card(0, 0, 844, 174, 14, 'var(--block)', 0.16) +
        // Track spine
        `<line x1="60" y1="90" x2="774" y2="90" stroke="var(--ink)" stroke-opacity="0.22" stroke-width="3" stroke-dasharray="6 5"/>` +

        // Stage 1: Indirect (Person)
        card(20, 42, 162, 92, 10, 'var(--bg)', 0.2) +
        pill(30, 50, 142, 20, 'var(--die)', '#3a0d22', '1 · INDIRECT (who?)', { size: 9.5, w: 800, r: 5, ls: '0.04em' }) +
        txt(101, 90, 'me · te · nos', { f: 'd', size: 16, w: 700, anchor: 'middle' }) +
        pill(52, 100, 98, 25, 'var(--die)', '#3a0d22', 'le · les', { f: 'd', size: 16, w: 900, r: 6 }) +

        // Arrow to collision gate
        `<line x1="184" y1="90" x2="216" y2="90" stroke="var(--ink)" stroke-width="2.4"/>` +
        arrow(219, 90, 0, 6.5, 'var(--ink)') +

        // Stage 2: Collision gate (✕ le lo) -> morphs UP into glowing SE
        `<path d="M276 58 L328 92 L276 126 L224 92 Z" fill="var(--no)" stroke="var(--bg)" stroke-width="2"/>` +
        txt(276, 87, '✕', { size: 14, w: 900, fill: '#fff', anchor: 'middle', base: 'middle' }) +
        txt(276, 103, 'le lo', { f: 'd', size: 14, w: 900, fill: '#fff', anchor: 'middle', base: 'middle' }) +
        txt(276, 146, 'NEVER double L!', { size: 10, w: 800, fill: 'var(--no)', anchor: 'middle' }) +

        // Morph arc soaring to glowing SE badge
        `<path d="M276 56 C276 16 378 16 382 46" fill="none" stroke="var(--no)" stroke-width="2" stroke-dasharray="4 3"/>` +
        arrow(382, 52, 90, 6, 'var(--ok)') +
        pill(346, 56, 74, 62, 'var(--sun)', 'var(--night)', 'se', { f: 'd', size: 30, w: 900, r: 12, stroke: 'var(--night)', sop: 0.55, sw: 1.8 }) +
        txt(383, 136, 'le / les → se', { size: 10.5, w: 700, fill: 'var(--ink)', anchor: 'middle' }) +

        // Flow arrow to Direct
        `<line x1="422" y1="90" x2="450" y2="90" stroke="var(--ink)" stroke-width="2.4"/>` +
        arrow(453, 90, 0, 6.5, 'var(--ink)') +

        // Stage 3: Direct (Thing)
        card(458, 42, 160, 92, 10, 'var(--bg)', 0.2) +
        pill(468, 50, 140, 20, 'var(--der)', '#fff', '2 · DIRECT (what?)', { size: 9.5, w: 800, r: 5, ls: '0.04em' }) +
        txt(538, 92, 'lo · la', { f: 'd', size: 19, w: 900, fill: 'var(--der)', anchor: 'middle' }) +
        txt(538, 117, 'los · las', { f: 'd', size: 19, w: 900, fill: 'var(--der)', anchor: 'middle' }) +

        // Flow arrow to Verb
        `<line x1="620" y1="90" x2="648" y2="90" stroke="var(--ink)" stroke-width="2.4"/>` +
        arrow(651, 90, 0, 6.5, 'var(--ink)') +

        // Stage 4: Conjugated Verb result
        card(656, 42, 168, 92, 10, 'var(--ink)', 0) +
        pill(668, 52, 144, 20, 'var(--sun)', 'var(--night)', '3 · VERB', { size: 9.5, w: 800, r: 5, ls: '0.05em' }) +
        txt(740, 94, 'se lo doy', { f: 'd', size: 22, w: 900, fill: 'var(--bg)', anchor: 'middle' }) +
        txt(740, 118, 'I give it to her.', { size: 11.2, fill: 'var(--bg)', op: 0.84, anchor: 'middle' }) +
        txt(422, 162, 'Order is ALWAYS:  [Indirect / se]  +  [Direct]  +  [Conjugated verb]   —   “te lo digo”, “nos la trajeron”, “se las mando”.', { size: 11, fill: 'var(--soft)', anchor: 'middle' }) +
      `</g>`;

    // Bottom panel: Attached-Pronoun Tilde Bridge
    const bridge =
      `<g transform="translate(18 244)">` +
        card(0, 0, 844, 108, 14, 'var(--block)', 0.16) +
        txt(20, 23, 'ATTACHED-PRONOUN TILDE BRIDGE', { size: 10.5, w: 800, fill: 'var(--der)', ls: '0.07em' }) +
        txt(20, 39, 'Affirmative commands, infinitives & -ndo glue pronouns onto the end — add a tilde to save the original stress!', { size: 11.2, fill: 'var(--soft)' }) +
        // Formula blocks
        pill(24, 54, 62, 36, 'var(--press)', 'var(--ink)', '¡da', { f: 'd', size: 20, w: 900, r: 8 }) +
        txt(96, 73, '+', { size: 17, w: 800, fill: 'var(--soft)', anchor: 'middle', base: 'middle' }) +
        pill(106, 54, 58, 36, 'var(--die)', '#3a0d22', 'me', { f: 'd', size: 19, w: 900, r: 8 }) +
        txt(174, 73, '+', { size: 17, w: 800, fill: 'var(--soft)', anchor: 'middle', base: 'middle' }) +
        pill(184, 54, 58, 36, 'var(--der)', '#fff', 'lo!', { f: 'd', size: 19, w: 900, r: 8 }) +
        // Arrow to merged word with leaping stress arc
        `<line x1="250" y1="72" x2="294" y2="72" stroke="var(--ink)" stroke-width="2.2"/>` +
        arrow(298, 72, 0, 6.5, 'var(--ink)') +
        card(310, 49, 174, 46, 10, 'var(--sun)', 0.35) +
        txt(397, 79, '¡dá-me-lo!', { f: 'd', size: 24, w: 900, fill: 'var(--night)', anchor: 'middle' }) +
        // Leaping stress arc onto the accented a
        `<path d="M446 53 C424 31 368 31 352 50" fill="none" stroke="var(--no)" stroke-width="2" stroke-linecap="round"/>` +
        arrow(351, 52, 128, 5, 'var(--no)') +
        // Mini side examples
        txt(508, 66, 'dímelo  ·  explícaselo', { f: 'd', size: 14.5, w: 700 }) +
        txt(508, 86, 'voy a dárselo  ·  diciéndotelo', { size: 10.8, fill: 'var(--soft)' }) +
        pill(700, 56, 128, 34, 'var(--bg)', 'var(--no)', 'NO → no se lo des', { size: 11, w: 800, r: 8, stroke: 'var(--no)', sop: 0.45 }) +
      `</g>`;

    return svg('gfx-pronoun-bridge', W, H, 'Double object pronoun pipeline showing indirect le or les hitting a red X gate with lo and morphing into se lo before the verb, plus attached pronoun tilde bridge damelo', header + pipe + bridge);
  }

  /* =========================================================================
     9. GFX.subjunctiveBridge() — Indicative vs Subjunctive Mood Bridge
     ========================================================================= */
  function subjunctiveBridge() {
    const W = 880, H = 390;
    const header =
      txt(16, 25, 'Indicative vs. Subjunctive — The Mood Bridge', { f: 'd', size: 20, w: 900 }) +
      txt(16, 41, 'The subjunctive is a MOOD, not a tense: step across a WEIRDO / ESCAPA trigger into wish, doubt, or emotion.', { size: 11.5, fill: 'var(--soft)' });

    // Subtle canyon mist behind bridge
    const mist =
      `<path d="M292 268 Q340 250 388 268 T484 268 T580 268 V318 H292 Z" fill="var(--die)" fill-opacity="0.1"/>` +
      `<path d="M312 288 Q364 274 416 288 T520 288 T590 288" fill="none" stroke="var(--ink)" stroke-opacity="0.1" stroke-width="2" stroke-linecap="round"/>`;

    // Left solid land: Certainty Land (Indicative)
    const leftLand =
      `<g transform="translate(16 62)">` +
        // Mountain/cliff silhouette foundation
        `<path d="M0 194 L42 162 L92 178 L152 150 L224 176 L276 170 L288 242 H0 Z" fill="var(--der)" fill-opacity="0.18"/>` +
        card(0, 0, 276, 184, 14, 'var(--block)', 0.22) +
        `<rect x="0" y="0" width="276" height="44" rx="14" fill="var(--der)"/>` +
        `<rect x="0" y="28" width="276" height="16" fill="var(--der)"/>` +
        txt(16, 28, 'CERTAINTY LAND', { size: 11.5, w: 800, fill: '#fff', ls: '0.07em' }) +
        pill(176, 11, 88, 22, '#fff', 'var(--der)', 'INDICATIVE', { size: 9.8, w: 800, r: 11 }) +
        txt(16, 65, 'Facts · Reality · What you know', { size: 11.5, fill: 'var(--soft)' }) +
        pill(16, 78, 76, 25, 'var(--press)', 'var(--ink)', 'sé que', { f: 'd', size: 13.5, w: 700, r: 6 }) +
        pill(98, 78, 80, 25, 'var(--press)', 'var(--ink)', 'creo que', { f: 'd', size: 13.5, w: 700, r: 6 }) +
        pill(184, 78, 76, 25, 'var(--press)', 'var(--ink)', 'es obvio', { f: 'd', size: 13, w: 700, r: 6 }) +
        pill(16, 108, 114, 25, 'var(--press)', 'var(--ink)', 'es verdad que', { f: 'd', size: 12.5, w: 700, r: 6 }) +
        pill(136, 108, 124, 25, 'var(--press)', 'var(--ink)', 'está claro que', { f: 'd', size: 12.5, w: 700, r: 6 }) +
        card(16, 142, 244, 30, 7, 'var(--bg)', 0.16) +
        txt(138, 161, 'Sé que viene.  (fact)', { f: 'd', size: 14, w: 900, fill: 'var(--der)', anchor: 'middle' }) +
      `</g>`;

    // Center Arched Stone Bridge: WEIRDO / ESCAPA
    const bridge =
      `<g>` +
        // Stone bridge arch & keystone piers
        `<path d="M286 244 L286 196 Q440 128 594 196 V244 H552 V218 Q440 168 328 218 V244 Z" fill="var(--sun)" fill-opacity="0.88" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>` +
        // Vertical deck seams (woodblock masonry)
        `<path d="M352 178 V206 M402 164 V188 M478 164 V188 M528 178 V206" fill="none" stroke="var(--night)" stroke-opacity="0.28" stroke-width="1.3"/>` +
        // Bridge deck road ribbon crossing into cloud
        `<path d="M294 176 Q440 112 586 176" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>` +
        arrow(585, 176, 20, 7, 'var(--ink)') +
        // Top keystone badge: WEIRDO
        card(314, 72, 252, 62, 10, 'var(--ink)', 0) +
        txt(440, 94, 'WEIRDO BRIDGE', { size: 11.5, w: 800, fill: 'var(--sun)', anchor: 'middle', ls: '0.09em' }) +
        txt(440, 112, 'Wishes · Emotion · Impersonal', { size: 10.5, fill: 'var(--bg)', op: 0.9, anchor: 'middle' }) +
        txt(440, 126, 'Rec. · Doubt/Denial · Ojalá', { size: 10.5, fill: 'var(--bg)', op: 0.9, anchor: 'middle' }) +
        // Vowel flip pill right on the keystone
        pill(348, 176, 184, 24, 'var(--bg)', 'var(--ink)', '-ar → -e  ·  -er/-ir → -a', { size: 11, w: 800, r: 12, stroke: 'var(--ink)', sop: 0.3 }) +
        // ESCAPA pill under arch
        card(322, 224, 236, 78, 10, 'var(--block)', 0.2) +
        pill(340, 233, 200, 20, 'var(--das)', '#332000', 'ESCAPA = ALWAYS subjunctive', { size: 9.8, w: 800, r: 6 }) +
        txt(440, 267, 'En caso de · Sin · Con tal de', { size: 11, w: 600, anchor: 'middle' }) +
        txt(440, 283, 'Antes de · Para · A menos que', { size: 11, w: 600, anchor: 'middle' }) +
        txt(440, 297, '(all followed by que)', { size: 9.5, fill: 'var(--soft)', anchor: 'middle' }) +
      `</g>`;

    // Right Floating Cloud Realm: Subjunctive
    const cloudRealm =
      `<g transform="translate(588 62)">` +
        // Dreamy scalloped cloud silhouette underneath
        `<path d="M22 212 C4 212 0 192 18 184 C14 166 40 160 56 170 C74 152 118 152 136 168 C164 154 206 158 220 176 C248 168 274 186 260 206 C272 222 246 238 220 230 C192 246 138 244 114 232 C84 246 34 238 22 212 Z" fill="var(--die)" fill-opacity="0.22"/>` +
        card(0, 0, 276, 184, 14, 'var(--block)', 0.22) +
        `<rect x="0" y="0" width="276" height="44" rx="14" fill="var(--die)"/>` +
        `<rect x="0" y="28" width="276" height="16" fill="var(--die)"/>` +
        txt(16, 28, 'WISH & DOUBT', { size: 11.5, w: 800, fill: '#3a0d22', ls: '0.07em' }) +
        pill(168, 11, 96, 22, '#3a0d22', '#fff', 'SUBJUNCTIVE', { size: 9.4, w: 800, r: 11 }) +
        txt(16, 65, 'Desire · Doubt · Emotion · Unknown', { size: 11.5, fill: 'var(--soft)' }) +
        pill(16, 78, 92, 25, 'var(--die)', '#3a0d22', 'espero que', { f: 'd', size: 13.5, w: 700, r: 6, bgOp: 0.35 }) +
        pill(114, 78, 84, 25, 'var(--die)', '#3a0d22', 'dudo que', { f: 'd', size: 13.5, w: 700, r: 6, bgOp: 0.35 }) +
        pill(204, 78, 56, 25, 'var(--sun)', 'var(--night)', 'ojalá', { f: 'd', size: 13.5, w: 900, r: 6 }) +
        pill(16, 108, 84, 25, 'var(--die)', '#3a0d22', 'para que', { f: 'd', size: 13, w: 700, r: 6, bgOp: 0.35 }) +
        pill(106, 108, 154, 25, 'var(--die)', '#3a0d22', 'no creo que · sin que', { f: 'd', size: 12.2, w: 700, r: 6, bgOp: 0.35 }) +
        card(16, 142, 244, 30, 7, 'var(--bg)', 0.16) +
        txt(138, 161, 'Espero que venga.  (wish)', { f: 'd', size: 14, w: 900, fill: 'var(--ink)', anchor: 'middle' }) +
      `</g>`;

    const footer =
      card(16, 326, 848, 48, 10, 'var(--block)', 0.15) +
      txt(440, 346, 'Negation flips the bridge:   Creo que ES cierto (indicative certainty)   →   No creo que SEA cierto (subjunctive doubt).', { size: 12, w: 700, anchor: 'middle' }) +
      txt(440, 364, '2 different subjects + que = classic subjunctive trigger. Same subject? Just use the infinitive: Espero ir.', { size: 10.8, fill: 'var(--soft)', anchor: 'middle' });

    return svg('gfx-subjunctive-bridge', W, H, 'Indicative certainty land connected via WEIRDO and ESCAPA bridge to Subjunctive desire, doubt, and hypothetical cloud', header + mist + leftLand + bridge + cloudRealm + footer);
  }

  /* =========================================================================
     10. GFX.latamMap(activeId) — Stylized Pan-Latin American Dialect Map SVG
     ========================================================================= */
  function latamMap(activeId = '') {
    const active = String(activeId || '').toLowerCase();
    const W = 820, H = 560;

    const regStyle = id => {
      const on = active === id;
      const baseFill = {
        mx: 'var(--der)',
        car: 'var(--die)',
        co: 'var(--ok)',
        cl: 'var(--no)',
        ar: 'var(--das)',
      }[id] || 'var(--press)';
      return {
        on,
        fill: on ? 'var(--sun)' : baseFill,
        op: on ? '0.94' : '0.32',
        stroke: on ? 'var(--ink)' : 'var(--ink)',
        sop: on ? '0.95' : '0.52',
        sw: on ? '2.4' : '1.25',
      };
    };

    // Header
    const header =
      txt(18, 28, 'Latin American Dialect Atlas', { f: 'd', size: 22, w: 900 }) +
      txt(18, 46, 'Tap any region to explore pronunciation, pronouns & everyday slang.', { size: 12, fill: 'var(--soft)' });

    // Subtle latitude graticules & Equator reference
    const grid =
      `<g opacity="0.22" stroke="var(--ink)" stroke-width="0.9">` +
        `<line x1="18" y1="108" x2="802" y2="108" stroke-dasharray="3 6"/>` +
        `<line x1="18" y1="286" x2="802" y2="286" stroke-dasharray="6 4"/>` +
        `<line x1="18" y1="416" x2="802" y2="416" stroke-dasharray="3 6"/>` +
      `</g>` +
      txt(796, 282, 'Equator', { size: 9.5, fill: 'var(--soft)', anchor: 'end', op: 0.72, italic: true });

    // Neutral geographical context (Southern US stub, Central America, Brazil, Guianas, Paraguay)
    const context =
      `<g fill="var(--press)" fill-opacity="0.48" stroke="var(--ink)" stroke-opacity="0.25" stroke-width="1">` +
        // Southern US edge above Mexico
        `<path d="M126 56 H286 L282 72 L248 80 L232 90 L204 82 L152 68 L128 66 Z"/>` +
        // Central America Isthmus linking Mexico to Colombia
        `<path d="M282 184 L306 178 L314 190 L330 198 L342 212 L364 228 L378 238 L370 248 L350 238 L330 222 L308 206 L284 196 Z"/>` +
        // Guianas
        `<path d="M514 232 L548 242 L560 264 L540 272 L512 258 Z"/>` +
        // Brazil (iconic eastern bulge for unmistakable continent silhouette)
        `<path d="M500 256 L542 270 L566 266 L596 280 L644 306 L650 328 L630 356 L608 386 L584 404 L554 426 L532 426 L516 400 L506 382 L494 366 L468 352 L446 336 L444 316 L464 294 L478 268 Z"/>` +
        // Paraguay
        `<path d="M478 394 L512 400 L518 424 L488 430 L472 414 Z"/>` +
      `</g>` +
      txt(566, 338, 'BR', { size: 12, w: 700, fill: 'var(--soft)', anchor: 'middle', op: 0.52, ls: '0.12em' });

    // Helper for clickable region callout card + leader line + glowing pin
    const callout = (id, bx, by, bw, title, pron, note, lx1, ly1, lx2, ly2) => {
      const st = regStyle(id);
      const pinFill = st.on ? 'var(--sun)' : 'var(--ink)';
      const pinStroke = st.on ? 'var(--night)' : 'var(--bg)';
      return `<line x1="${lx1}" y1="${ly1}" x2="${lx2}" y2="${ly2}" stroke="var(--ink)" stroke-opacity="${st.on ? 0.88 : 0.4}" stroke-width="${st.on ? 2 : 1.2}" stroke-dasharray="${st.on ? '' : '3 3'}"/>` +
        `<circle cx="${lx2}" cy="${ly2}" r="${st.on ? 6.5 : 4.5}" fill="${pinFill}" stroke="${pinStroke}" stroke-width="1.8"/>` +
        (st.on ? `<circle cx="${lx2}" cy="${ly2}" r="11" fill="none" stroke="var(--sun)" stroke-width="2" stroke-opacity="0.75"/>` : '') +
        `<rect x="${bx}" y="${by}" width="${bw}" height="58" rx="9" fill="${st.on ? 'var(--sun)' : 'var(--block)'}" fill-opacity="${st.on ? 0.96 : 0.9}" stroke="var(--ink)" stroke-opacity="${st.on ? 0.85 : 0.25}" stroke-width="${st.on ? 2 : 1.1}"/>` +
        txt(bx + 11, by + 18, title, { f: 'd', size: 14, w: 900, fill: st.on ? 'var(--night)' : 'var(--ink)' }) +
        pill(bx + 10, by + 26, bw - 20, 17, st.on ? 'var(--night)' : 'var(--press)', st.on ? 'var(--sun)' : 'var(--ink)', pron, { size: 9.2, w: 700, r: 8 }) +
        txt(bx + 11, by + 52, note, { size: 9.5, fill: st.on ? 'var(--night)' : 'var(--soft)', op: st.on ? 0.86 : 1 });
    };

    // 1. Mexico (mx)
    const mxS = regStyle('mx');
    const mx = `<g class="map-reg${mxS.on ? ' is-on' : ''}" data-reg="mx" tabindex="0" role="button" aria-label="Mexico dialect region" style="cursor:pointer">` +
      `<path d="M128 66 L152 68 L178 78 L206 82 L244 82 L242 106 L236 130 L248 152 L272 152 L286 136 L306 134 L310 154 L298 172 L282 184 L268 188 L236 174 L206 164 L182 146 L168 122 L152 96 L138 78 Z M126 70 L138 76 L154 108 L166 136 L160 140 L146 112 L128 84 Z" fill="${mxS.fill}" fill-opacity="${mxS.op}" stroke="${mxS.stroke}" stroke-opacity="${mxS.sop}" stroke-width="${mxS.sw}" stroke-linejoin="round"/>` +
      callout('mx', 18, 162, 164, 'Mexico (MX)', 'tú / usted / ustedes', '¿Qué onda? · ahorita', 182, 174, 218, 146) +
    `</g>`;

    // 2. Caribbean (car) — Cuba, Jamaica, Hispaniola (DR), Puerto Rico
    const carS = regStyle('car');
    const car = `<g class="map-reg${carS.on ? ' is-on' : ''}" data-reg="car" tabindex="0" role="button" aria-label="Caribbean dialect region: Cuba, Dominican Republic, Puerto Rico" style="cursor:pointer">` +
      `<path d="M334 134 Q362 122 396 132 Q420 142 430 152 Q404 156 378 148 Q352 144 334 142 Z" fill="${carS.fill}" fill-opacity="${carS.op}" stroke="${carS.stroke}" stroke-opacity="${carS.sop}" stroke-width="${carS.sw}" stroke-linejoin="round"/>` +
      `<ellipse cx="378" cy="166" rx="10" ry="4.5" fill="${carS.fill}" fill-opacity="${carS.op}" stroke="${carS.stroke}" stroke-opacity="${carS.sop}" stroke-width="${carS.sw}"/>` +
      `<path d="M434 155 Q454 148 474 160 Q466 172 442 169 Q430 164 434 155 Z" fill="${carS.fill}" fill-opacity="${carS.op}" stroke="${carS.stroke}" stroke-opacity="${carS.sop}" stroke-width="${carS.sw}" stroke-linejoin="round"/>` +
      `<rect x="484" y="159" width="22" height="9" rx="4.5" fill="${carS.fill}" fill-opacity="${carS.op}" stroke="${carS.stroke}" stroke-opacity="${carS.sop}" stroke-width="${carS.sw}"/>` +
      callout('car', 554, 92, 224, 'Caribbean (CU · PR · DR)', 'tú / usted / ustedes', 'soft final -s · ¿qué lo qué?', 554, 130, 462, 160) +
    `</g>`;

    // 3. Colombia & Andes (co) — CO, VE, EC, PE, BO
    const coS = regStyle('co');
    const co = `<g class="map-reg${coS.on ? ' is-on' : ''}" data-reg="co" tabindex="0" role="button" aria-label="Colombia and Andean dialect region: Colombia, Venezuela, Ecuador, Peru, Bolivia" style="cursor:pointer">` +
      // Colombia + Venezuela + Ecuador + Peru + Bolivia silhouette
      `<path d="M376 232 L404 218 L428 228 L434 268 L452 284 L444 304 L416 306 L390 294 L374 286 L364 262 Z" fill="${coS.fill}" fill-opacity="${coS.op}" stroke="${coS.stroke}" stroke-opacity="${coS.sop}" stroke-width="${coS.sw}" stroke-linejoin="round"/>` +
      `<path d="M428 228 L466 218 L508 232 L514 256 L496 264 L478 268 L464 288 L452 284 L434 268 Z" fill="${coS.fill}" fill-opacity="${coS.op}" stroke="${coS.stroke}" stroke-opacity="${coS.sop}" stroke-width="${coS.sw}" stroke-linejoin="round"/>` +
      `<path d="M362 286 L390 294 L394 316 L368 322 L356 306 Z" fill="${coS.fill}" fill-opacity="${coS.op}" stroke="${coS.stroke}" stroke-opacity="${coS.sop}" stroke-width="${coS.sw}" stroke-linejoin="round"/>` +
      `<path d="M368 322 L394 316 L416 306 L444 316 L446 336 L444 366 L422 390 L402 374 L382 346 Z" fill="${coS.fill}" fill-opacity="${coS.op}" stroke="${coS.stroke}" stroke-opacity="${coS.sop}" stroke-width="${coS.sw}" stroke-linejoin="round"/>` +
      `<path d="M444 336 L468 352 L494 366 L506 382 L496 402 L472 414 L444 404 L436 376 L444 366 Z" fill="${coS.fill}" fill-opacity="${coS.op}" stroke="${coS.stroke}" stroke-opacity="${coS.sop}" stroke-width="${coS.sw}" stroke-linejoin="round"/>` +
      callout('co', 132, 286, 200, 'Colombia & Andes', 'usted / tú / vos*', 'CO · VE · EC · PE · BO · chévere', 332, 316, 404, 294) +
    `</g>`;

    // 4. Chile (cl)
    const clS = regStyle('cl');
    const cl = `<g class="map-reg${clS.on ? ' is-on' : ''}" data-reg="cl" tabindex="0" role="button" aria-label="Chile dialect region" style="cursor:pointer">` +
      `<path d="M422 388 L436 392 L442 422 L442 464 L446 504 L440 526 L428 524 L426 488 L424 446 L418 410 Z" fill="${clS.fill}" fill-opacity="${clS.op}" stroke="${clS.stroke}" stroke-opacity="${clS.sop}" stroke-width="${clS.sw}" stroke-linejoin="round"/>` +
      callout('cl', 184, 426, 188, 'Chile (CL)', 'tú / voseo -ái', 'cachai · po · al tiro', 372, 456, 426, 456) +
    `</g>`;

    // 5. Argentina & Uruguay (ar)
    const arS = regStyle('ar');
    const ar = `<g class="map-reg${arS.on ? ' is-on' : ''}" data-reg="ar" tabindex="0" role="button" aria-label="Argentina and Uruguay dialect region" style="cursor:pointer">` +
      `<path d="M444 404 L472 414 L488 430 L516 424 L526 442 L512 458 L496 472 L478 492 L462 526 L444 522 L446 504 L442 464 L442 422 Z" fill="${arS.fill}" fill-opacity="${arS.op}" stroke="${arS.stroke}" stroke-opacity="${arS.sop}" stroke-width="${arS.sw}" stroke-linejoin="round"/>` +
      `<path d="M520 426 L546 426 L552 442 L532 450 L520 442 Z" fill="${arS.fill}" fill-opacity="${arS.op}" stroke="${arS.stroke}" stroke-opacity="${arS.sop}" stroke-width="${arS.sw}" stroke-linejoin="round"/>` +
      callout('ar', 586, 426, 214, 'Argentina & Uruguay', 'vos / usted / ustedes', 'che · ll/y → sh (sheísmo)', 586, 456, 514, 454) +
    `</g>`;

    // Stylized compass rose in Pacific SW corner
    const compass =
      `<g transform="translate(68 486)">` +
        `<circle cx="0" cy="0" r="24" fill="var(--block)" fill-opacity="0.7" stroke="var(--ink)" stroke-opacity="0.28" stroke-width="1.1"/>` +
        `<polygon points="0,-18 4,-4 18,0 4,4 0,18 -4,4 -18,0 -4,-4" fill="none" stroke="var(--ink)" stroke-opacity="0.45" stroke-width="1.1"/>` +
        `<polygon points="0,-18 4,-4 0,0 -4,-4" fill="var(--sun)" stroke="var(--night)" stroke-width="0.8"/>` +
        txt(0, -28, 'N', { size: 9.5, w: 800, fill: 'var(--soft)', anchor: 'middle' }) +
      `</g>`;

    // Bottom LatAm pronoun strip (ends at x=398, well clear of Chile's southern tip)
    const legend =
      `<g transform="translate(18 518)">` +
        pill(0, 0, 96, 26, 'var(--block)', 'var(--soft)', 'Pronouns:', { size: 10.5, w: 700, r: 7, stroke: 'var(--ink)', sop: 0.14 }) +
        pill(104, 0, 52, 26, 'var(--der)', '#fff', 'tú', { f: 'd', size: 13.5, w: 700, r: 13 }) +
        pill(162, 0, 58, 26, 'var(--sun)', 'var(--night)', 'vos', { f: 'd', size: 13.5, w: 900, r: 13 }) +
        pill(226, 0, 68, 26, 'var(--ok)', '#fff', 'usted', { f: 'd', size: 13, w: 700, r: 13 }) +
        pill(300, 0, 80, 26, 'var(--press)', 'var(--ink)', 'ustedes', { f: 'd', size: 13, w: 700, r: 13, stroke: 'var(--ink)', sop: 0.25 }) +
      `</g>`;

    return svg('gfx-latam-map', W, H, 'Interactive stylized Latin American dialect map covering Mexico, Caribbean, Colombia and Andes, Chile, and Argentina and Uruguay', header + grid + context + mx + car + co + cl + ar + compass + legend);
  }

  /* =========================================================================
     11. GFX.unitBadge(unitId) — 10 Distinct 48x48 Woodblock Medallions (u0–u9)
     ========================================================================= */
  function unitBadge(unitId) {
    const id = String(unitId || 'u0').toLowerCase();
    const icons = {
      // u0: Sound wave sun
      u0: {
        label: 'Unit 0 badge: sound wave sun',
        bg: 'var(--sun)', fg: 'var(--night)',
        art: `<circle cx="24" cy="27" r="9" fill="var(--night)"/>` +
             `<path d="M9 28 H39" stroke="var(--night)" stroke-width="2" stroke-linecap="round"/>` +
             `<path d="M13 21 A12 12 0 0 1 35 21 M9 17 A17 17 0 0 1 39 17" fill="none" stroke="var(--night)" stroke-width="2" stroke-linecap="round"/>` +
             `<path d="M17 33 H31 M20 37 H28" stroke="var(--night)" stroke-width="1.8" stroke-linecap="round" stroke-opacity="0.72"/>`,
      },
      // u1: Building blocks (el / la / el*)
      u1: {
        label: 'Unit 1 badge: building blocks',
        bg: 'var(--block)', fg: 'var(--ink)',
        art: `<rect x="10" y="25" width="13" height="12" rx="2.5" fill="var(--der)" stroke="var(--ink)" stroke-width="1.2"/>` +
             `<rect x="25" y="25" width="13" height="12" rx="2.5" fill="var(--die)" stroke="var(--ink)" stroke-width="1.2"/>` +
             `<rect x="17" y="11" width="14" height="12" rx="2.5" fill="var(--das)" stroke="var(--ink)" stroke-width="1.2"/>`,
      },
      // u2: Dual heart / compass (ser & estar core verbs)
      u2: {
        label: 'Unit 2 badge: dual heart compass',
        bg: 'var(--block)', fg: 'var(--ink)',
        art: `<path d="M24 38 C14 31 9 25 9 18 A7 7 0 0 1 24 14 Z" fill="var(--der)" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round"/>` +
             `<path d="M24 38 C34 31 39 25 39 18 A7 7 0 0 0 24 14 Z" fill="var(--sun)" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round"/>` +
             `<polygon points="24,18 28,24 24,30 20,24" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.1"/>` +
             `<circle cx="24" cy="24" r="1.6" fill="var(--ink)"/>`,
      },
      // u3: Speech ribbons (gustar & pronouns)
      u3: {
        label: 'Unit 3 badge: speech ribbons',
        bg: 'var(--block)', fg: 'var(--ink)',
        art: `<path d="M10 13 H29 A4 4 0 0 1 33 17 V23 A4 4 0 0 1 29 27 H17 L12 31 V27 H10 A4 4 0 0 1 6 23 V17 A4 4 0 0 1 10 13 Z" fill="var(--der)" fill-opacity="0.88" transform="translate(2 -1)"/>` +
             `<path d="M19 21 H36 A3.5 3.5 0 0 1 39.5 24.5 V30 A3.5 3.5 0 0 1 36 33.5 H34 V37 L29 33.5 H19 A3.5 3.5 0 0 1 15.5 30 V24.5 A3.5 3.5 0 0 1 19 21 Z" fill="var(--die)" stroke="var(--ink)" stroke-width="1.2"/>` +
             `<circle cx="23" cy="27.2" r="1.5" fill="#3a0d22"/><circle cx="27.5" cy="27.2" r="1.5" fill="#3a0d22"/><circle cx="32" cy="27.2" r="1.5" fill="#3a0d22"/>`,
      },
      // u4: Film reel & camera (past stories)
      u4: {
        label: 'Unit 4 badge: film reel and camera',
        bg: 'var(--block)', fg: 'var(--ink)',
        art: `<rect x="9" y="14" width="30" height="22" rx="4" fill="var(--das)" stroke="var(--ink)" stroke-width="1.5"/>` +
             `<path d="M18 14 L20 10 H28 L30 14 Z" fill="var(--ink)"/>` +
             `<circle cx="24" cy="25" r="6.8" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/>` +
             `<circle cx="24" cy="25" r="2.7" fill="var(--ink)"/>` +
             `<circle cx="33.5" cy="19" r="1.6" fill="var(--no)"/>`,
      },
      // u5: Twin arrows (por / para, future, commands)
      u5: {
        label: 'Unit 5 badge: twin arrows',
        bg: 'var(--block)', fg: 'var(--ink)',
        art: `<path d="M10 19 Q21 10 34 17" fill="none" stroke="var(--das)" stroke-width="3" stroke-linecap="round"/>` +
             `<polygon points="39,19 31,13 33,21" fill="var(--das)"/>` +
             `<line x1="10" y1="30" x2="33" y2="30" stroke="var(--der)" stroke-width="3" stroke-linecap="round"/>` +
             `<polygon points="39,30 31,25 31,35" fill="var(--der)"/>`,
      },
      // u6: Cloud bridge (subjunctive mood)
      u6: {
        label: 'Unit 6 badge: cloud bridge',
        bg: 'var(--block)', fg: 'var(--ink)',
        art: `<path d="M15 21 C12 21 11 17 15 16 C16 12 22 11 25 14 C28 11 35 12 35 17 C38 18 37 22 33 22 Z" fill="var(--die)" fill-opacity="0.78" stroke="var(--ink)" stroke-width="1.1"/>` +
             `<path d="M8 34 V28 Q24 19 40 28 V34 H33 V30 Q24 25 15 30 V34 Z" fill="var(--sun)" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/>`,
      },
      // u7: Compass rose (5 LatAm dialects)
      u7: {
        label: 'Unit 7 badge: compass rose',
        bg: 'var(--block)', fg: 'var(--ink)',
        art: `<circle cx="24" cy="24" r="14" fill="none" stroke="var(--ink)" stroke-opacity="0.32" stroke-width="1.3"/>` +
             `<polygon points="24,8 28,20 40,24 28,28 24,40 20,28 8,24 20,20" fill="var(--der)" stroke="var(--ink)" stroke-width="1.1" stroke-linejoin="round"/>` +
             `<polygon points="24,8 28,20 24,24 20,20" fill="var(--sun)" stroke="var(--ink)" stroke-width="1"/>` +
             `<circle cx="24" cy="24" r="2.2" fill="var(--bg)"/>`,
      },
      // u8: Woven tapestry (Andean diamond weave)
      u8: {
        label: 'Unit 8 badge: woven tapestry',
        bg: 'var(--block)', fg: 'var(--ink)',
        art: `<rect x="11" y="10" width="26" height="28" rx="3" fill="var(--ink)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="1.4"/>` +
             `<polygon points="24,12 34,24 24,36 14,24" fill="var(--der)" stroke="var(--ink)" stroke-width="1.1"/>` +
             `<polygon points="24,17 30,24 24,31 18,24" fill="var(--das)"/>` +
             `<polygon points="24,21 27,24 24,27 21,24" fill="var(--die)"/>` +
             `<path d="M11 15 H37 M11 33 H37" stroke="var(--ink)" stroke-opacity="0.45" stroke-width="1.1"/>`,
      },
      // u9: Golden feather & book (near-native mastery & literature)
      u9: {
        label: 'Unit 9 badge: golden feather and book',
        bg: 'var(--block)', fg: 'var(--ink)',
        art: `<path d="M9 28 Q16 25 24 29 Q32 25 39 28 V37 Q32 34 24 38 Q16 34 9 37 Z" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/>` +
             `<line x1="24" y1="29" x2="24" y2="38" stroke="var(--ink)" stroke-width="1.3"/>` +
             `<path d="M18 30 C22 18 28 11 37 8 C35 16 30 23 21 27 Z" fill="var(--das)" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/>` +
             `<line x1="17" y1="31" x2="33" y2="12" stroke="var(--ink)" stroke-width="1.1" stroke-linecap="round"/>`,
      },
    };
    const item = icons[id] || icons.u0;
    const body =
      `<circle cx="24" cy="24" r="21.5" fill="${item.bg}" stroke="var(--ink)" stroke-opacity="0.28" stroke-width="1.4"/>` +
      `<circle cx="24" cy="24" r="18.2" fill="none" stroke="var(--ink)" stroke-opacity="0.14" stroke-width="0.9" stroke-dasharray="2.5 2"/>` +
      item.art;
    return svg(`gfx-unit-badge gfx-unit-${esc(id)}`, 48, 48, item.label, body, ' width="48" height="48"');
  }

  /* =========================================================================
     12. GFX.strandDonut(pct) — Nation's 4-Strand Weekly Balance Ring SVG
     ========================================================================= */
  function strandDonut(pct) {
    const src = pct && typeof pct === 'object' ? pct : {};
    const safe = v => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : 0; };
    const raw = {
      l: safe(src.l),
      i: safe(src.i),
      o: safe(src.o),
      f: safe(src.f),
    };
    const sum = raw.l + raw.i + raw.o + raw.f;
    const strands = [
      { key: 'l', label: 'Language', color: 'var(--der)', val: raw.l },
      { key: 'i', label: 'Input', color: 'var(--ok)', val: raw.i },
      { key: 'o', label: 'Output', color: 'var(--die)', val: raw.o },
      { key: 'f', label: 'Fluency', color: 'var(--das)', val: raw.f },
    ];

    const W = 280, H = 282, cx = 140, cy = 116, r = 80, sw = 24;
    const circ = 2 * Math.PI * r;

    // Background unfilled ring track
    let rings = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--press)" stroke-width="${sw}"/>`;

    const shown = {};
    if (sum > 0) {
      let acc = 0;
      const gap = sum > 0 && strands.filter(s => s.val > 0).length > 1 ? 2.4 : 0;
      for (const s of strands) {
        const frac = s.val / sum;
        shown[s.key] = Math.round(frac * 100);
        if (s.val <= 0) continue;
        const len = Math.max(0, frac * circ - gap);
        const startDeg = -90 + acc * 360;
        rings += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${sw}" ` +
          `stroke-dasharray="${f1(len)} ${f1(circ)}" stroke-dashoffset="0" transform="rotate(${f1(startDeg)} ${cx} ${cy})"/>`;
        acc += frac;
      }
    } else {
      for (const s of strands) shown[s.key] = 0;
    }

    // Ideal 25% tick marks at 12, 3, 6, 9 o'clock
    const ticks = [0, 90, 180, 270].map(deg => {
      const rad = (deg - 90) * Math.PI / 180;
      const x1 = cx + (r - sw / 2 - 4) * Math.cos(rad);
      const y1 = cy + (r - sw / 2 - 4) * Math.sin(rad);
      const x2 = cx + (r + sw / 2 + 5) * Math.cos(rad);
      const y2 = cy + (r + sw / 2 + 5) * Math.sin(rad);
      return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="var(--ink)" stroke-opacity="0.58" stroke-width="1.8" stroke-linecap="round"/>`;
    }).join('') + txt(cx, cy - r - sw / 2 - 10, '25% ideal ticks', { size: 9.2, w: 600, fill: 'var(--soft)', anchor: 'middle' });

    // Center readout
    let center;
    if (sum <= 0) {
      center =
        txt(cx, cy - 6, '4 Strands', { f: 'd', size: 22, w: 900, anchor: 'middle' }) +
        txt(cx, cy + 14, 'target 25% each', { size: 11, fill: 'var(--soft)', anchor: 'middle' });
    } else {
      const dev = strands.reduce((a, s) => a + Math.abs((s.val / sum) * 100 - 25), 0);
      const bal = Math.max(0, Math.min(100, Math.round(100 - dev / 1.5)));
      center =
        txt(cx, cy + 1, `${bal}%`, { f: 'd', size: 32, w: 900, anchor: 'middle', base: 'middle' }) +
        txt(cx, cy + 25, bal >= 82 ? 'Balanced' : 'Balance', { size: 11, w: 700, fill: bal >= 82 ? 'var(--ok)' : 'var(--soft)', anchor: 'middle' });
    }

    // Compact 2x2 legend inside bottom of SVG
    const legend = strands.map((s, i) => {
      const lx = 26 + (i % 2) * 124;
      const ly = 232 + Math.floor(i / 2) * 24;
      return `<circle cx="${lx}" cy="${ly}" r="5.5" fill="${s.color}"/>` +
        txt(lx + 11, ly + 4, s.label, { size: 11.5, w: 600 }) +
        txt(lx + 102, ly + 4, `${shown[s.key]}%`, { size: 11.5, w: 700, fill: 'var(--soft)', anchor: 'end' });
    }).join('');

    const desc = `Weekly four-strand balance donut: Language ${shown.l}%, Input ${shown.i}%, Output ${shown.o}%, Fluency ${shown.f}% versus 25% ideal ticks`;
    return svg('gfx-strand-donut', W, H, desc, rings + ticks + center + legend);
  }

  return {
    vowels,
    consonants,
    stressFlow,
    bootVerb,
    serEstar,
    porPara,
    pastTimeline,
    pronounBridge,
    subjunctiveBridge,
    latamMap,
    unitBadge,
    strandDonut,
  };
})();
