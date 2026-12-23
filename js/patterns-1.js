// Pattern content (part 1 of 3): Sounds & Spelling, Cognate Decoder, Gender/Plurals/Articles, Adjectives & Agreement.
// Each pattern is P(id, world, level, teaser, title, rule, lines, extra).
// extra may include: { formula, hook, trap, tag, ask, opts, oneway, decoys, exactAccent }
// Line formats (detected automatically):
//   m libr*o*|book                          gender     (m = el, f = la, a = feminine taking el) [optional |why]
//   Yo [soy/estoy] de México.|I am...       gap        (first option is right)                 [optional |why]
//   > Mañana voy al_cine.|English|alt       build      (_ glues words into one tile, extra | fields accepted)
//   hablar = hablo / hablas / habla|to...   transform  (first is right, rest are decoys)       [optional |why]
//   ! Wrong|Right|Why|English|d1/d2         fix        (spot-the-mistake card)
//   educa*ción*|educa*tion*                 map        (translate/decode)                       [optional |why]
// *stars* mark the part your eye should catch. The teaser shows until the pattern is cracked.
const WORLDS = [
  ['sounds', 'Sounds & spelling', 'Five pure vowels and ironclad accent rules mean you can read any Spanish word out loud on day one.'],
  ['cognates', 'Cognate decoder', 'Thousands of English Latinate words are already Spanish words in disguise — plus the false friends that trip you up.'],
  ['nouns', 'Gender, plurals & articles', 'el, la, the el agua rule, plurals, neuter lo, and the diminutives Latin America loves.'],
  ['describe', 'Adjectives & agreement', 'Endings match gender and number, placement shifts meaning, and double negatives are completely right.'],
  ['present', 'Present tense', 'Regular -ar/-er/-ir endings, ser vs estar, stem-changers, gustar and everyday core verbs.'],
  ['pronouns', 'Pronouns & se', 'lo/la/le, double pronouns (se lo), reflexives, and accidental se — pure native fluency.'],
  ['past', 'Past tenses', 'Preterite vs imperfect, strong UV/U/I/J roots, sandal verbs, and present/pluperfect.'],
  ['future', 'Future & conditional', 'ir a, simple future, probability (¿qué hora será?), polite conditional and counterfactuals.'],
  ['imperative', 'Commands', 'tú, usted, ustedes, nosotros and vos commands, plus attached pronouns and accent marks.'],
  ['subjunctive', 'Subjunctive', 'WEIRDO, ESCAPA, unknown nouns, imperfect subjunctive, si clauses and C1/C2 nuance.'],
  ['preps', 'Prepositions & connectors', 'por vs para, personal a, verbs of becoming, pero vs sino, and fixed verb prepositions.'],
  ['numbers', 'Numbers & time', 'From 0 to a billion, Latin American clocks (un cuarto para las...), dates and ordinals.'],
  ['latam', 'Latin American Spanish', 'ustedes, voseo, Mexico, Colombia, Argentina/Uruguay, Caribbean, Andes/Chile and daily vocabulary maps.'],
  ['adv', 'Rhetoric & mastery', 'Relative pronouns, passive voice, reported speech, academic discourse, idioms, Spanglish traps and C2 nuance.'],
];
const PATTERNS = [];
const P = (id, world, level, teaser, title, rule, lines = '', extra = {}) =>
  PATTERNS.push({ id, world, level, teaser, title, rule, lines: lines.trim().split('\n').map(s => s.trim()).filter(Boolean), ...extra });

/* ---------- Sounds & spelling ---------- */
P('sn1', 'sounds', 'A0', 'casa, mesa, piso, solo, luna', 'Five pure vowels: a, e, i, o, u',
  'Spanish has exactly five vowel sounds — *a* (ah), *e* (eh), *i* (ee), *o* (oh), *u* (oo). They stay crisp and pure in every syllable, stressed or unstressed, and never turn into a lazy English "uh".', `
c*a*s*a* = KAH-sah / KAY-suh / KAH-suh|house|Both a's sound identically like ah in father — never reduce the final a to uh.
m*e*s*a* = MEH-sah / MEE-suh / MEH-suh|table|Spanish e is a short, crisp eh (as in met), never ee or ay.
p*i*s*o* = PEE-soh / PIH-soh / PYE-soh|floor, apartment|Spanish i is always ee (as in see), even when short.
s*o*l*o* = SOH-loh / SAH-luh / SOH-luh|alone, only|Keep both o's round and tight (oh), without gliding into oo.
l*u*n*a* = LOO-nah / LYOO-nuh / LOO-nuh|moon|Spanish u is always oo (as in moon), never yoo.
b*a*n*a*n*a* = bah-NAH-nah / buh-NA-nuh / buh-NAH-nuh|banana|Notice how English weakens two syllables to uh; Spanish keeps all three a's pure.
*e*l*e*f*a*nt*e* = eh-leh-FAHN-teh / EH-luh-funt / eh-leh-FAHN-tay|elephant|Every e stays eh — no schwa, no silent final e.
t*o*m*a*t*e* = toh-MAH-teh / tuh-MAY-toh / toh-MAH-tay|tomato|All three vowels ring clearly; final -e is always pronounced.
c*o*c*o* = KOH-koh / KOH-kuh / KAH-koh|coconut|Both o's match cleanly from start to finish.
*u*v*a* = OO-bah / YOO-vah / OO-vuh|grape|Starts with a clean oo (no invisible y-sound), and ends with a pure ah.
*a*m*i*g*o* = ah-MEE-goh / uh-MEE-goh / ah-MIH-goh|friend|First syllable is ah, never uh; final o stays pure oh.
m*ú*s*i*c*a* = MOO-see-kah / MYOO-zih-kuh / MOO-zih-kah|music|No y-glide before u, and the i stays ee.
b*o*n*i*t*a* = boh-NEE-tah / buh-NEE-tuh / boh-NIH-tah|pretty|Every unstressed vowel keeps its full pure shape.
d*o*ct*o*r = dohk-TOHR / DAHK-ter / dohk-TER|doctor|Both o's stay oh — never turn -or into er.
*e*sc*u*ch*a*r = ehs-koo-CHAHR / ehs-kyoo-CHAR / ihs-koo-CHER|to listen|Four syllables, four pure vowels: eh, oo, ah.`, {
  formula: 'a = ah  ·  e = eh  ·  i = ee  ·  o = oh  ·  u = oo',
  hook: 'Say the five vowels in one breath: ah-eh-ee-oh-oo. That is 100% of Spanish vowel sounds forever.',
  trap: 'English speakers instinctively drop unstressed vowels to "uh" (banana → buh-NA-nuh) or glide "o" into "oh-w". Keep Spanish vowels short and flat.',
  ask: 'Pick the pure Spanish pronunciation',
  tag: 'sound',
});
P('sn2', 'sounds', 'A0', 'hola, juego, gente, gato', 'Silent h, raspy j, and two-faced g',
  'The letter *h* is always silent. The letter *j* always makes a strong breathy /h/ (raspier in some countries, softer in the Caribbean). The letter *g* sounds like *j* before *e/i* (*gente, girar*), and hard /g/ before *a/o/u* (*gato, gota, gusto*).', `
*h*ola = OH-lah / HOH-lah / OH-la (with h)|hello|H is completely silent in Spanish — hola sounds just like ola (wave).
*h*otel = oh-TEHL / hoh-TEHL / oh-TELL|hotel|Drop the English h sound completely.
*h*ablar = ah-BLAHR / hah-BLAHR / ay-BLAHR|to speak|Always silent h at the start of a word.
a*h*ora = ah-OH-rah / ah-HOH-rah / ah-OR-uh|now|H is silent in the middle of a word too, keeping a and o crisp.
alco*h*ol = ahl-koh-OHL / ahl-kuh-HAWL / ahl-KOH-hohl|alcohol|Silent h separates the two o's smoothly.
*j*uego = HWEH-goh / JWEH-goh / GWEH-goh|game|J is never English j — it is a firm breathy h from the back of the throat.
*j*ugo = HOO-goh / JOO-goh / GOO-goh|juice|Breathy h + pure oo. (LatAm uses jugo for juice!)
rel*oj* = reh-LOH / reh-LAHJ / reh-LOHK|watch, clock|At the end of a word, j is very soft or nearly silent.
*g*ente = HEHN-teh / GEHN-teh / JEHN-teh|people|Before e, g softens into the exact same /h/ sound as j.
*g*imnasio = heem-NAH-syoh / geem-NAH-syoh / jeem-NAH-syoh|gym|Before i, g sounds like j (/h/).
*g*eneral = heh-neh-RAHL / geh-neh-RAHL / jeh-neh-RAHL|general|g + e makes a firm /h/ sound.
*g*ato = GAH-toh / HAH-toh / JAH-toh|cat|Before a, g is hard like go.
*g*usta = GOOS-tah / HOOS-tah / JOOS-tah|pleases (likes)|Before u, g is hard like go.
*g*ordo = GOHR-doh / HOHR-doh / JOHR-doh|thick, chubby|Before o, g is hard like go.
*ch*ocolate = choh-koh-LAH-teh / shoh-koh-LAH-teh / koh-koh-LAH-teh|chocolate|H next to c forms ch (always like English church, never sh).`, {
  formula: 'h = silent  ·  j = strong /h/  ·  ge/gi = /h/  ·  ga/go/gu = hard /g/',
  hook: 'In México and Oaxaca, old spelling keeps x for the exact same /h/ sound as j: MÉ-hee-koh, wah-HAH-kah.',
  trap: 'Never say Spanish j or ge/gi like English "j" in "jump" or "gym". Think "h" in "hat" with a touch of friction in the throat.',
  ask: 'Pick the Spanish pronunciation',
  tag: 'sound',
});
P('sn3', 'sounds', 'A0', 'cielo, zapato, casa, sol', 'Latin American seseo: c, z and s',
  'Across all of Latin America, *s*, *z*, and *c* before *e/i* merge into a single crisp /s/ sound — this is called *seseo*. Before *a/o/u*, *c* is always hard /k/.', `
*c*ielo = SYEH-loh / THYEH-loh / KYEH-loh|sky, heaven|Before e or i, c sounds like /s/ in all of Latin America.
*c*ero = SEH-roh / THEH-roh / KEH-roh|zero|c + e = /s/ (no English th sound in LatAm).
*c*ine = SEE-neh / THEE-neh / KEE-neh|movie theater|c + i = /s/.
*z*apato = sah-PAH-toh / zah-PAH-toh / thah-PAH-toh|shoe|Spanish z is ALWAYS /s/ in LatAm — never a buzzy English z.
*z*ona = SOH-nah / ZOH-nah / THOH-nah|zone, area|Think "SOH-nah", not buzzed ZOH-nah.
arro*z* = ah-ROHS / ah-ROHZ / ah-ROHTH|rice|Final z is crisp /s/ in LatAm.
*c*asa = KAH-sah / SAH-sah / KAH-zah|house|c + a is hard /k/, and single s between vowels stays /s/ (never z!).
*c*osa = KOH-sah / SOH-sah / KOH-zah|thing|c + o = /k/; single s = crisp unvoiced /s/.
*c*ultura = kool-TOO-rah / sool-TOO-rah / kool-TYOO-rah|culture|c + u = hard /k/.
a*c*ento = ah-SEHN-toh / ah-KEHN-toh / ah-THEHN-toh|accent|c + e = /s/.
*c*erve*z*a = sehr-BEH-sah / kehr-BEH-zah / thehr-BEH-thah|beer|Both c (before e) and z sound identical: /s/!
me*s*a = MEH-sah / MEH-zah / MAY-suh|table|Single s between vowels never buzzes like English rose.
*c*o*c*ina = koh-SEE-nah / soh-SEE-nah / koh-KEE-nah|kitchen|First c (before o) is /k/; second c (before i) is /s/.
lápi*z* = LAH-pees / LAH-peez / LAH-peeth|pencil|Notice the z becomes c in the plural lápices — the /s/ sound stays identical.`, {
  formula: 'ce / ci / z / s = /s/  ·  ca / co / cu = /k/',
  hook: 'In Latin America, casa (house) and caza (hunt) sound 100% identical — context always tells them apart.',
  trap: 'Don’t buzz Spanish s or z like English "zoo" or "music" (música is MOO-see-kah, not MOO-zih-kuh). Also, in coastal/Caribbean/Chilean speech, final s often softens to a light breath.',
  ask: 'Pick the LatAm pronunciation',
  tag: 'sound',
});
P('sn4', 'sounds', 'A0', 'calle, llave, lluvia, yo', 'Yeísmo: ll and y sound alike',
  'In almost all of Latin America, *ll* and *y* share the same sound (*yeísmo*) — like English *y* in *yes*, or slightly firmer like *j* in *jet* between vowels/at the start of a word. In Argentina and Uruguay (*sheísmo*), both sound like English *sh*!', `
*ll*ave = YAH-beh / LAH-beh / LYAH-beh|key|Never pronounce ll like English l — it merges with y across LatAm.
ca*ll*e = KAH-yeh / KAH-leh / KAH-lyeh|street|Standard LatAm: KAH-yeh. (In Buenos Aires: KAH-sheh!)
*ll*uvia = YOO-byah / LOO-byah / LYOO-byah|rain|Standard LatAm pronounces lluvia just like yuvia.
po*ll*o = POH-yoh / POH-loh / POH-lyoh|chicken|Double ll sounds like y — POH-yoh.
me *ll*amo = meh YAH-moh / meh LAH-moh / meh LYAH-moh|my name is|One of the first phrases you say: always YAH-moh, never LAH-moh.
*y*o = yoh (or joh) / loh / ee-OH|I|Most of LatAm says yoh or a soft joh; Argentina/Uruguay say shoh.
pla*y*a = PLAH-yah / PLAH-lah / PLAH-ee-ah|beach|Between vowels, y is a smooth y sound.
*y* = ee / ye / yay|and|Standing alone, y sounds exactly like Spanish i (ee).
si*ll*a = SEE-yah / SEE-lah / SIL-ah|chair|ll sounds like y; in Rioplatense Spanish it sounds like SEE-shah.
*ll*egar = yeh-GAHR / leh-GAHR / lyeh-GAHR|to arrive|Smooth y-sound at the start of the word.
ma*y*o = MAH-yoh / MAH-ee-oh / MAH-loh|May|Same y sound as in mayo/mayonesa.
ami*go* *y* amiga = ah-MEE-goh ee ah-MEE-gah / ah-MEE-goh yeh ah-MEE-gah / ah-MEE-goh ay ah-MEE-gah|friend (m) and friend (f)|The standalone conjunction y is pronounced ee.
Buenos Aires *ll*ueve = SHWEH-beh (Rioplatense) / LWEH-beh / PWEH-beh|it rains (Argentina/Uruguay)|In Argentina and Uruguay, ll and y famously become a crisp /sh/ sound (sheísmo).
ca*ll*ar = kah-YAHR / kah-LAHR / kah-LYAHR|to be quiet|Double ll merges with y — distinguish calle (street) vs calla (be quiet).`, {
  formula: 'll = y (standard LatAm)  ·  ll = y = /sh/ (Argentina & Uruguay)  ·  solo y = /ee/',
  hook: 'In Mexico City, Bogotá, and Lima, you hear "me YAH-moh". Step off the plane in Buenos Aires or Montevideo, and it becomes "me SHAH-moh" — instant local vibe!',
  trap: 'Never pronounce tortilla with an English "l" — it is always tor-TEE-yah (and tor-TEE-shah in Argentina/Uruguay).',
  ask: 'Pick the LatAm pronunciation',
  tag: 'sound',
});
P('sn5', 'sounds', 'A0', 'pero/perro, año, vivir', 'Tap r, trill rr, ñ, and merged b/v',
  'Single *r* inside a word is a quick tongue *tap* (like the *tt* in American *butter*). Double *rr* (and *r* at the start of a word) is a rolled *trill*. *ñ* is *ny* like *canyon*. And *b* and *v* sound completely identical in Spanish!', `
pe*r*o = single tongue tap (like tt in butter) / rolled trill / English r in red|but|One r between vowels is always a single quick tap.
pe*rr*o = rolled trill / single tap / English r|dog|Double rr MUST be rolled — pero (but) vs perro (dog) depends on it!
*r*ojo = rolled trill / single tap / English h|red|At the very start of a word, single r rolls like rr.
ca*r*o vs ca*rr*o = tap vs trill / trill vs tap / identical sound|expensive vs car|In LatAm, caro (expensive) has a tap; carro (car) has a rolled trill.
a*l*rededor = rolled r after l / silent r / English r|around|After l, n, or s, single r also trills (Enrique, alrededor, Israel).
a*ñ*o = AH-nyoh / AH-noh / AH-noo|year|Never drop the tilde! ano (without ñ) is a completely different, embarrassing word.
ni*ñ*o = NEE-nyoh / NEE-noh / NEE-njoh|boy, child|ñ sounds like ny in canyon or onion.
ma*ñ*ana = mah-NYAH-nah / mah-NAH-nah / mah-NGYAH-nah|tomorrow, morning|Both a's pure, ñ like ny.
espa*ñ*ol = ehs-pah-NYOHL / ehs-pah-NOHL / ehs-pah-NOY-uhl|Spanish|Keep the final -ol tight and pure.
*v*ivir = bee-BEER (soft b/v) / vee-VEER (hard English v) / fih-FEER|to live|Spanish v has no upper-teeth bite — v and b represent the exact same sound.
*b*ien = byehn (same as v) / hard puff only / v-only|well, good|At the start of a phrase or after m/n, b and v sound like a crisp b.
a*b*uelo = soft lips-barely-touching /b/ / English v / silent b|grandfather|Between vowels, both b and v soften into a light lips-almost-touching sound.
cu*m*plea*ñ*os = koom-pleh-AH-nyohs / koom-pleh-AH-nohs / koom-plee-AH-nyohs|birthday|Keep all vowels crisp + ñ = ny.
*b*otella = boh-TEH-yah / voh-TEH-lah / boh-TEH-lah|bottle|Pure b + pure o + ll = y.
*v*aso = BAH-soh (same as baso) / VAH-zoh / WAH-soh|glass|b/v merge + single s = crisp /s/.`, {
  formula: 'r (middle) = tap  ·  rr / start r / after l,n,s = trill  ·  ñ = ny  ·  b = v',
  hook: 'Already know how to tap r? Say "butter" or "water" fast in American English — that flick on your roof ridge IS the Spanish single r!',
  trap: 'Don’t skip the tilde on ñ (año = year, ano = anus) and don’t bite your lip on Spanish v — vaca (cow) and baca (roof rack) sound identical.',
  ask: 'Pick the Spanish pronunciation',
  tag: 'sound',
});
P('sn6', 'sounds', 'A0', 'queso, guitarra, pingüino', 'qu, gu, and the gü diéresis',
  'To keep hard /k/ and /g/ before *e/i*, Spanish puts a silent *u* in *que/qui* and *gue/gui*. When you actually want to pronounce that *u* (making /gw/), Spanish places two dots (*diéresis*) over it: *güe/güi*!', `
*qu*eso = KEH-soh / KWEH-soh / KSEH-soh|cheese|The u in qu is ALWAYS silent — say KEH-soh, never KWEH-soh.
*qu*iero = KYEH-roh / KWEH-roh / KWEE-eh-roh|I want|qu + i = /k/ + ee (silent u).
par*qu*e = PAHR-keh / PAHR-kweh / PAHR-kwee|park|Silent u keeps the /k/ sound before e.
*gu*itarra = gee-TAH-rrah (hard g) / gwee-TAH-rrah / hee-TAH-rrah|guitar|Silent u blocks g from turning into /h/, leaving a hard g.
*gu*erra = GEH-rrah (hard g) / GWEH-rrah / HEH-rrah|war|Hard g + eh — u is silent!
si*gu*iente = see-GYEHN-teh (hard g) / see-GWYEHN-teh / see-HYEHN-teh|next|Silent u keeps g hard before i.
pin*gü*ino = peen-GWEE-noh / peen-GEE-noh / peen-HEE-noh|penguin|The two dots (diéresis) wake up the silent u so you say gw!
ver*gü*enza = behr-GWEHN-sah / behr-GEHN-sah / behr-HEHN-sah|embarrassment, shame|güe = /gweh/; z in LatAm = /s/.
bilin*gü*e = bee-LEEN-gweh / bee-LEEN-geh / bee-LEEN-gwee|bilingual|Dots on u = pronounce /gw/!
para*gü*ero = pah-rah-GWEH-roh / pah-rah-GEH-roh / pah-rah-HEH-roh|umbrella stand|From paraguas (umbrella) — keeps the /gw/ sound before e.
lin*gü*ística = leen-GWEES-tee-kah / leen-GEES-tee-kah / leen-HEES-tee-kah|linguistics|The diéresis wakes up u, and the tilde on í locks the stress.
desa*gü*e = deh-SAH-gweh / deh-SAH-geh / deh-SAH-hweh|drain|From desaguar — keeps /gw/ alive before e.
*qu*ince = KEEN-seh / KWEEN-seh / KEEN-theh|fifteen|Silent u + c before e = /s/.
anti*gü*edad = ahn-tee-gweh-DAHD / ahn-tee-geh-DAHD / ahn-tee-gweh-DAHT|antiquity, seniority|Dots on ü turn gu into /gw/.
averi*gü*é = ah-beh-ree-GWEH / ah-beh-ree-GEH / ah-beh-ree-GWAY|I found out|From averiguar — spell change gu → gü before é to preserve /gw/.`, {
  formula: 'que/qui = /ke, ki/  ·  gue/gui = /ge, gi/  ·  güe/güi = /gwe, gwi/',
  hook: 'Think of the two dots on ü as tiny eyes waking up a sleeping u: guisante (silent u) vs pingüino (awake u = gw)!',
  trap: 'Don’t confuse Spanish ü (pronounced /w/ in güe/güi) with German umlauts! Spanish never has ü outside güe/güi.',
  ask: 'Pick the Spanish pronunciation',
  tag: 'sound',
});
P('sn7', 'sounds', 'A1', 'café, árbol, música, examen', 'Stress and tilde rules: agudas, graves, esdrújulas',
  'Two natural defaults cover 80% of Spanish words: words ending in a *vowel, n, or s* stress the *second-to-last* syllable (*casa, joven*); words ending in *any other consonant* stress the *last* syllable (*hablar, reloj*). Whenever a word breaks those defaults — or is stressed *3+ syllables from the end* (*música*) — it wears a mandatory tilde.', `
Tomé un [café/cafe] caliente.|I drank a hot coffee.|Aguda ending in a vowel: breaks the default, so it needs a tilde on -fé.
La [música/musica] está muy alta.|The music is very loud.|Esdrújula (third-to-last syllable stressed): ALWAYS wears a tilde.
El [árbol/arbol] da buena sombra.|The tree gives good shade.|Grave ending in -l (not vowel/n/s): breaks the default, so tilde on á.
Tengo un [examen/exámen] mañana.|I have an exam tomorrow.|Grave ending in -n follows the natural default — NO tilde in the singular.
Los [exámenes/examenes] son difíciles.|The exams are hard.|Adding -es shifts stress to 3rd-to-last (e-XÁ-me-nes) → esdrújula needs a tilde!
Mi [teléfono/telefono] no tiene batería.|My phone has no battery.|Esdrújula: te-LÉ-fo-no always takes a tilde.
La [nación/nacion] creció rápido.|The nation grew fast.|Aguda ending in -n: breaks the default, so tilde on ó.
Las [naciones/naciónes] se reunieron.|The nations met.|Adding -es makes it grave ending in -s (na-CIO-nes), so the tilde disappears!
El [lápiz/lapiz] está sobre la mesa.|The pencil is on the table.|Grave ending in -z (not n or s): needs a tilde on á.
Vamos a comer un [sándwich/sandwich] rápido.|Let's eat a quick sandwich.|Grave ending in -ch: needs a tilde on á.
Viven en un [jardín/jardin] enorme.|They live in a huge garden.|Aguda ending in -n: tilde on í.
! Es facil aprender español.|Es fácil aprender español.|Grave ending in -l (not vowel/n/s) needs a tilde on the stressed vowel.|It is easy to learn Spanish.
! Ella hablo con su mama ayer.|Ella habló con su mamá ayer.|Both agudas end in a vowel and stress the last syllable, so both need a tilde.|She spoke with her mom yesterday.
! Los jovenes escuchan musica.|Los jóvenes escuchan música.|Both are esdrújulas (3rd-to-last stressed), so both MUST have tildes.|The young people listen to music.
! Me gusta el azucar y el cafe.|Me gusta el azúcar y el café.|Azúcar (grave ending in -r) and café (aguda ending in vowel) both require tildes.|I like sugar and coffee.
! El ingles es util en el trabajo.|El inglés es útil en el trabajo.|Inglés (aguda ending in -s) and útil (grave ending in -l) both break the default.|English is useful at work.`, {
  formula: 'vowel / n / s → 2nd-last  ·  other consonant → last  ·  breakers & esdrújulas → tilde',
  hook: 'Mnemonic: "Lunes, viernes, solos" end in s, so default stress is 2nd-to-last. Break it → write the tilde. Count 3 from the end → ALWAYS write the tilde (mú-si-ca, rá-pi-do).',
  trap: 'Tildes only go one way (acute ´: á é í ó ú) — never grave (`). And a word gains or loses its tilde when it becomes plural (joven → jóvenes, nación → naciones).',
  exactAccent: true,
  tag: 'sound',
});
P('sn8', 'sounds', 'A1', 'tú/tu, él/el, sí/si, aún/aun', 'Diacritical tildes: twin words with different jobs',
  'A handful of short one-syllable words share the exact same spelling and sound — the *tilde diacrítica* tells apart the *stronger, stressed word* (pronoun, adverb, verb) from the *unstressed twin* (article, possessive, conjunction).', `
¿[Tú/Tu] conoces a tu vecino nuevo?|Do you know your new neighbor?|Subject pronoun tú (you) takes a tilde; possessive tu (your) has none.
[Él/El] llegó antes que el jefe.|He arrived before the boss.|Él (he) wears a tilde; el (the) has none.
[Si/Sí] tengo tiempo, voy contigo.|If I have time, I'm going with you.|Unstressed si means "if" and has NO tilde.
[Sí/Si], claro que quiero café.|Yes, of course I want coffee.|Sí (yes) takes a tilde; si (if) has none.
Este regalo es para [mí/mi].|This gift is for me.|Mí (me, after a preposition) takes a tilde; mi (my) has none.
Prefiero tomar [té/te] verde.|I prefer to drink green tea.|Té (tea, the drink) takes a tilde; te (you, pronoun) has none.
Quiero [más/mas] tiempo para estudiar.|I want more time to study.|Más (more) takes a tilde; literary mas (= pero, but) has none.
Yo [sé/se] la respuesta correcta.|I know the right answer.|Sé (I know / be!) takes a tilde; se (reflexive/object pronoun) has none.
Ojalá me [dé/de] una respuesta hoy.|Hopefully they give me an answer today.|Dé (subjunctive of dar) takes a tilde; de (of/from) has none.
[Aún/Aun] no ha llegado el autobús.|The bus still hasn't arrived.|Aún = todavía (still/yet) takes a tilde; aun = incluso (even) has none.
[Aun/Aún] cansado, terminó el proyecto.|Even tired, he finished the project.|Aun (= incluso, even) has NO tilde.
! Tu siempre olvidas tú celular en casa.|Tú siempre olvidas tu celular en casa.|Subject pronoun tú gets a tilde; possessive tu (your) does not.|You always forget your cell phone at home.
! El dijo que el libro es para mi.|Él dijo que el libro es para mí.|Pronoun él (he) and stressed pronoun mí (me) take tildes; article el (the) does not.|He said the book is for me.
! Si, quiero que me de mas te.|Sí, quiero que me dé más té.|Yes (sí), give (dé), more (más), and tea (té) all require diacritical tildes.|Yes, I want you to give me more tea.
! Yo no se si ella viene solo hoy.|Yo no sé si ella viene solo hoy.|Sé (I know) needs a tilde; si (if/whether) does not. Under modern RAE rules, solo needs no tilde.|I don't know if she is coming only today.
! Quiero saber cual te gusta mas.|Quiero saber cuál te gusta más.|Question/indirect-question words (qué, quién, cuál, dónde, cómo) and más always wear tildes.|I want to know which one you like more.`, {
  formula: 'tú (you) · él (he) · sí (yes) · mí (me) · té (tea) · más (more) · sé (know/be) · dé (give) · aún (still)',
  hook: 'Notice the pattern: the bigger, standalone word (pronoun, noun, verb, yes/more) keeps the crown (´). The tiny helper word (the, your, my, if, of, se, te) goes bare!',
  trap: 'Modern RAE rules dropped the mandatory tilde on solo (only) and este/ese/aquel (this/that pronoun) — write solo without a tilde. Also fix the gap? Remember: sí = yes, si = if!',
  exactAccent: true,
  tag: 'sound',
});
P('sn9', 'sounds', 'A1', 'país, día, ciudad, oído', 'Diphthongs and hiatus: strong vs weak vowels',
  'Spanish splits vowels into *strong* (*a, e, o*) and *weak* (*i, u*). Two strong vowels split into separate syllables (*hiato: a-e-ro-puer-to*). A weak + strong pair fuses into *one* syllable (*diptongo: ciu-dad, tie-ne*) — UNLESS a tilde breaks them apart (*pa-ís, dí-a, o-í-do*)!', `
*pa-ís* = 2 syllables (hiatus) / 1 syllable (diphthong) / 3 syllables|country|The tilde on weak í breaks the diphthong: pa-ÍS!
*dí-a* = 2 syllables (hiatus) / 1 syllable (diphthong) / 3 syllables|day|Tilde on í splits it from a: DÍ-a.
*ciu-dad* = 2 syllables (diphthong) / 3 syllables (hiatus) / 1 syllable|city|Two weak vowels (iu) glide into ONE syllable: syoo-DAHD.
*a-e-ro-puer-to* = 5 syllables (a-e splits, ue fuses) / 4 syllables / 6 syllables|airport|a+e are two strong vowels so they split; u+e fuse into one beat (puer).
*o-í-do* = 3 syllables (hiatus) / 2 syllables (diphthong) / 4 syllables|inner ear, heard|Tilde on í breaks the diphthong: o-Í-do.
*pue-de* = 2 syllables (diphthong) / 3 syllables (hiatus) / 1 syllable|can, may|Weak u + strong e = one syllable (pwe).
*le-er* = 2 syllables (hiatus) / 1 syllable (diphthong) / 3 syllables|to read|Identical strong vowels (ee) always split: le-ER.
*río* = 2 syllables (RÍ-o) / 1 syllable (ryo) / 3 syllables|river|Tilde on í forces a hiatus: RÍ-o (not RYO).
*Ma-rí-a* = 3 syllables (hiatus) / 2 syllables (diphthong) / 4 syllables|María|Tilde on í splits í from a: ma-RÍ-a.
*frí-o* = 2 syllables (FRÍ-o) / 1 syllable (fryo) / 3 syllables|cold|Weak í carries the stress and the tilde.
*bú-ho* = 2 syllables (BÚ-ho) / 1 syllable (bwo) / 3 syllables|owl|Silent h never blocks hiatus — ú breaks from o: BÚ-ho.
*ca-fe-te-rí-a* = 5 syllables (hiatus at -rí-a) / 4 syllables / 3 syllables|coffee shop|Notice why cafetería has a tilde even though it ends in a vowel: hiatus override!
*far-ma-cia* = 3 syllables (diphthong -cia) / 4 syllables / 2 syllables|pharmacy|Weak i + strong a fuse cleanly (no tilde needed).
*a-ve-ri-güé* = 4 syllables (diphthong -güé) / 5 syllables / 3 syllables|I found out|ü acts as a weak vowel gliding into é.
*ba-úl* = 2 syllables (ba-ÚL) / 1 syllable (bawl) / 3 syllables|trunk, chest|Tilde on ú breaks weak u from strong a.`, {
  formula: 'Strong (a, e, o) + Strong → split (hiatus)  ·  Weak (i, u) + Strong → fuse  ·  Tilde on weak í/ú → split!',
  hook: 'Think of a, e, o as bold adults who keep their own room. i and u are kids who share a room — until a tilde (í, ú) gives them their own room!',
  trap: 'Notice the tilde on país, día, río, frío, and baúl ignores the normal aguda/grave rule — hiatus ALWAYS wins!',
  ask: 'How many syllables & which rule?',
  oneway: 1,
  tag: 'sound',
});
P('sn10', 'sounds', 'B1', 'por qué, porque, porqué, por que', 'The four porqués: question, reason, noun, link',
  'All four sound nearly identical, yet each plays a distinct grammatical role: *por qué* (two words + tilde) asks *why*; *porque* (one word) answers *because*; *el porqué* (noun) means *the reason*; *por que* (two words, no tilde) means *for which / that*.', `
¿[Por qué/Porque/Porqué/Por que] llegaste tan tarde?|Why did you arrive so late?|Direct question: two words + tilde (por qué).
No fui [porque/por qué/porqué/por que] estaba lloviendo.|I didn't go because it was raining.|Gives the reason: one word, no tilde (porque).
Nunca entendí el [porqué/por qué/porque/por que] de su silencio.|I never understood the reason for his silence.|Preceded by el (plural los porqués) — it is a noun!
No sé [por qué/porque/porqué/por que] no contestó el mensaje.|I don't know why she didn't answer the message.|Indirect question still takes two words + tilde (por qué).
Esa es la razón [por que/por qué/porque/porqué] me mudé.|That is the reason (for which) I moved.|Short for por la que — relative link, two words, no tilde.
Hice todo lo posible [por que/porque/por qué/porqué] ganaran.|I did everything possible so that they would win.|Preposition por + conjunction que (= para que).
Me alegro de que vinieras, [porque/por qué/porqué/por que] te extrañé.|I'm glad you came, because I missed you.|Casual answer/explanation = one word porque.
¿[Por qué/Porque/Porqué/Por que] no probamos ese restaurante?|Why don't we try that restaurant?|Suggestion phrased as a question: por qué.
Dime [por qué/porque/porqué/por que] renunciaste al trabajo.|Tell me why you quit the job.|Indirect question: por qué (two words + tilde).
Todo tiene un [porqué/por qué/porque/por que] en la vida.|Everything has a reason in life.|After un/el/su = noun porqué (plural: porqués).
Se preocupó [por que/porque/por qué/porqué] todo saliera bien.|She made sure that everything turned out well.|Fixed verb preposition preocuparse por + que.
! No entiendo porque estás enojado conmigo.|No entiendo por qué estás enojado conmigo.|Indirect question ("I don't understand why"): two words with a tilde.|I don't understand why you're angry with me.
! Llegué tarde por qué había mucho tráfico.|Llegué tarde porque había mucho tráfico.|Answering with "because": one word, no tilde.|I arrived late because there was heavy traffic.
! Explícame el por qué de tu decisión.|Explícame el porqué de tu decisión.|Right after el, it is a noun meaning "the reason": one word with tilde on é.|Explain to me the reason for your decision.
! ¿Porque no me llamaste anoche?|¿Por qué no me llamaste anoche?|Direct question asking "why": two words with a tilde.|Why didn't you call me last night?`, {
  formula: 'por qué (why?)  ·  porque (because)  ·  el porqué (the reason)  ·  por que (= por el que / para que)',
  hook: 'Quick swap test: replace it with "why" → por qué; "because" → porque; "the reason" → el porqué; "for which" / "so that" → por que.',
  trap: 'Indirect questions count as questions even WITHOUT question marks! "No sé por qué" ALWAYS takes two words and a tilde.',
  exactAccent: true,
  tag: 'sound',
});

/* ---------- Cognate decoder ---------- */
P('cg1', 'cognates', 'A0', 'educación, nación, decisión', '-ción / -sión is English -tion / -sion',
  'Swap English *-tion* for Spanish *-ción*, and *-sion* for *-sión*. You instantly unlock hundreds of everyday Spanish nouns — and every single one is *feminine (la)*!', `
educa*ción*|educa*tion*
na*ción*|na*tion*
informa*ción*|informa*tion*
situ*ación*|situ*ation*
conversa*ción*|conversa*tion*
comunica*ción*|communica*tion*
revela*ción*|revela*tion*
invita*ción*|invita*tion*
direc*ción*|direc*tion*
op*ción*|op*tion*
aten*ción*|atten*tion*
solu*ción*|solu*tion*
deci*sión*|deci*sion*
televi*sión*|televi*sion*
ver*sión*|ver*sion*
discu*sión*|discus*sion*|Note: also means argument! Check False Friends II.
expre*sión*|expre*ssion*
oca*sión*|occa*sion*`, {
  formula: 'EN -tion → ES -ción  ·  EN -sion → ES -sión  (always la!)',
  hook: 'Spanish never doubles consonants except c, r, l, n (Carolina): attention → atención, communication → comunicación.',
  trap: 'Always drop the tilde in the plural (nación → naciones), and don’t forget dirección doesn’t mean only direction: it also means street address!',
  tag: 'vocab',
});
P('cg2', 'cognates', 'A0', 'ciudad, libertad, verdad', '-dad / -tad is English -ty',
  'English nouns ending in *-ty* turn into Spanish *-dad* (or *-tad* after *l/r/s* or *f*). Just like *-ción*, they are practically 100% *feminine (la)*!', `
ciud*ad*|c*ity*
lib*ertad*|lib*erty*
universid*ad*|univers*ity*
realid*ad*|real*ity*
calid*ad*|qual*ity*
cantid*ad*|quant*ity*
oportunid*ad*|opportun*ity*
posibilid*ad*|possibil*ity*
necesid*ad*|necess*ity*
comunid*ad*|commun*ity*
socied*ad*|soci*ety*
activid*ad*|activ*ity*
segurid*ad*|secur*ity*
habilid*ad*|abil*ity*
dificult*ad*|difficul*ty*
identid*ad*|ident*ity*
capacidad|capac*ity*|Also means capability or venue capacity.
autorid*ad*|author*ity*`, {
  formula: 'EN -ty → ES -dad / -tad  (always la!)',
  hook: 'Remember c/qu swap: quality → calidad, quantity → cantidad! And no accent mark on -dad/-tad because they end in -d.',
  trap: 'Actualidad means "present day / current events", NOT "actuality" — one of the classic false friends.',
  tag: 'vocab',
});
P('cg3', 'cognates', 'A1', 'rápidamente, finalmente, exactamente', '-mente is English -ly',
  'Take the *feminine* form of an adjective (or the single form for adjectives in *-e*/consonant) and glue on *-mente*! That is literally English *-ly*. If the adjective has a tilde, it *keeps* its tilde inside *-mente*.', `
final*mente*|final*ly*
exacta*mente*|exact*ly*
rápida*mente*|rapid*ly*|rápida keeps its tilde inside rápidamente!
especial*mente*|especial*ly*
general*mente*|general*ly*
normal*mente*|normal*ly*
total*mente*|total*ly*
real*mente*|real*ly*
natural*mente*|natural*ly*
completa*mente*|complete*ly*
fácil*mente*|easi*ly*|fácil keeps its tilde inside fácilmente!
directa*mente*|direct*ly*
perfecta*mente*|perfect*ly*
frecuente*mente*|frequent*ly*
absoluta*mente*|absolute*ly*
clara*mente*|clear*ly*
obvia*mente*|obvious*ly*
posible*mente*|possib*ly*`, {
  formula: 'fem. adjective + -mente  →  EN -ly',
  hook: 'Mente literally means "mind" (Latin mens): claramente = "with a clear mind". That is why it uses the feminine form (clara + mente)!',
  trap: 'When chaining two -mente adverbs, only the LAST one gets -mente: "clara y directamente" (clearly and directly). And "actualmente" means "currently", not "actually"!',
  tag: 'vocab',
});
P('cg4', 'cognates', 'A1', 'curioso, activo, público, animal', '-oso, -ivo, -ico, -al match English suffixes',
  'Four adjective endings carry over directly from Latin: *-oso* (*-ous*), *-ivo* (*-ive*), *-ico* (*-ic*), and *-al* (*-al*). Notice *-ico* adjectives always carry a tilde (esdrújulas!).', `
curi*oso*|curi*ous*
famo*so*|fam*ous*
delicio*so*|delici*ous*
peligro*so*|danger*ous*|Root is peligro (danger) — same -oso = -ous pattern!
nervio*so*|nerv*ous*
crea*tivo*|crea*tive*
ac*tivo*|ac*tive*
posi*tivo*|posi*tive*
nega*tivo*|nega*tive*
efec*tivo*|effec*tive*|Also means "cash" as a noun (en efectivo)!
públ*ico*|publ*ic*
bás*ico*|bas*ic*
eléctr*ico*|electr*ic*
clás*ico*|class*ic*
lóg*ico*|log*ic*
nacion*al*|nation*al*
origin*al*|origin*al*
cultur*al*|cultur*al*`, {
  formula: '-oso → -ous  ·  -ivo → -ive  ·  -ico → -ic  ·  -al → -al',
  hook: 'Remember to inflect -oso/-ivo/-ico for gender and number: famosa, activos, públicas — while -al only adds -es for plural (nacionales).',
  trap: 'Spanish -ico adjectives are almost all esdrújulas, so they need a tilde on the vowel right before the ending: músico, mágico, plástico, típico!',
  tag: 'vocab',
});
P('cg5', 'cognates', 'A1', 'distancia, paciencia, momento, cultura', '-ancia, -encia, -miento, -ura',
  'Noun factories again: *-ancia/-encia* match *-ance/-ence* (always *la*), *-miento* matches *-ment* (always *el*), and *-ura* matches *-ure* (always *la*).', `
dist*ancia*|dist*ance*
import*ancia*|import*ance*
toler*ancia*|toler*ance*
experi*encia*|experi*ence*
paci*encia*|pati*ence*
difer*encia*|differ*ence*
intelig*encia*|intellig*ence*
resid*encia*|resid*ence*
confer*encia*|confer*ence*
movi*miento*|move*ment*
departa*mento*|depart*ment*|Also means apartment in Mexico and much of LatAm!
docu*mento*|docu*ment*
tratamiento|treat*ment*
argu*mento*|argu*ment*|Plot/line of reasoning (usually NOT a fight!).
cult*ura*|cult*ure*
literat*ura*|literat*ure*
temperat*ura*|temperat*ure*
estruct*ura*|struct*ure*`, {
  formula: '-ancia/-encia → -ance/-ence (la)  ·  -miento/-mento → -ment (el)  ·  -ura → -ure (la)',
  hook: 'Notice how t before i shifts to c in -encia: patience → paciencia, residence → residencia!',
  trap: 'Watch out for "argumento" (plot/case, not shouting match) and "departamento" (both department AND apartment in Mexico/Argentina/Chile).',
  tag: 'vocab',
});
P('cg6', 'cognates', 'A2', 'turismo, artista, biología, posible', '-ismo, -ista, -ía, -ble',
  'Four high-leverage academic endings: *-ismo* (*-ism*, always *el*), *-ista* (*-ist*, *el/la*), *-ía* (*-y*, always *la* with tilde on *í*), and *-ble* (*-ble*, invariable for gender).', `
tur*ismo*|tour*ism*
optim*ismo*|optim*ism*
real*ismo*|real*ism*
capital*ismo*|capital*ism*
art*ista*|art*ist*
tur*ista*|tour*ist*
dent*ista*|dent*ist*
econom*ista*|econom*ist*
biolog*ía*|biolog*y*
econom*ía*|econom*y*
energ*ía*|energ*y*
tecnolog*ía*|technolog*y*
pos*ible*|poss*ible*
respons*able*|respons*ible*|Spelling trap: -able in Spanish, -ible in English!
flex*ible*|flex*ible*
horr*ible*|horr*ible*
terrib*le*|terrib*le*
increí*ble*|incred*ible*`, {
  formula: '-ismo → -ism (el)  ·  -ista → -ist (el/la)  ·  -ía → -y (la)  ·  -ble → -ble',
  hook: 'Every -ía word (biología, energía, filosofía, cafetería) wears a tilde on í — hiatus forces the stress there!',
  trap: 'Don’t spell Spanish "-ista" words with -e or change them to -isto: it is el artista AND la artista (NEVER el artisto).',
  tag: 'vocab',
});
P('cg7', 'cognates', 'A2', 'crear, celebrar, verificar, identificar', '-ar verbs from English -ate and -ify',
  'Hundreds of English verbs ending in *-ate* become Spanish *-ar* verbs (*celebrate → celebrar*); English *-ify* verbs become Spanish *-ificar* (*verify → verificar*). Instantly conjugate them like regular *-ar* verbs!', `
celebr*ar*|to celebr*ate*
cre*ar*|to cre*ate*
particip*ar*|to particip*ate*
comunic*ar*|to communic*ate*
decor*ar*|to decor*ate*
educ*ar*|to educ*ate*
estim*ar*|to estim*ate*
calcul*ar*|to calcul*ate*
motiv*ar*|to motiv*ate*
oper*ar*|to oper*ate*
ver*ificar*|to ver*ify*
ident*ificar*|to ident*ify*
cert*ificar*|to cert*ify*
clar*ificar*|to clar*ify*
clas*ificar*|to class*ify*
mod*ificar*|to mod*ify*
simpl*ificar*|to simpl*ify*
just*ificar*|to just*ify*`, {
  formula: 'EN -ate → ES -ar  ·  EN -ify → ES -ificar',
  hook: 'One giant hack for B2 vocabulary: take any formal English -ate/-ify verb, drop the tail, add -ar or -ificar, and test it!',
  trap: 'Watch out for spelling changes in preterite/subjunctive on -car verbs: yo verifiqué, yo identifiqué (c → qu before e). And "aplicar" doesn’t mean apply for a job (use solicitar/postularse)!',
  tag: 'vocab',
});
P('cg8', 'cognates', 'A2', 'embarazada, éxito, carpeta, librería', 'False friends I: everyday traps',
  'They look just like English words — and they *will* burn you in conversation! Learn these 17 high-frequency false friends cold so you never call yourself *embarazada* when you just spilled coffee.', `
embaraz*ada*|pregnant|To say embarrassed, use avergonzado/a or me da pena (LatAm)!
actual*mente*|currently, nowadays|To say actually, use en realidad or de hecho.
asist*ir*|to attend (an event)|To help/assist someone, use ayudar.
realiz*ar*|to carry out, achieve|To suddenly realize something, use darse cuenta de.
éxi*to*|success|The exit sign says salida!
carp*eta*|folder, binder|A floor carpet is alfombra (or tapete for a rug).
r*opa*|clothes, clothing|A rope is cuerda or soga.
s*opa*|soup|Soap is jabón.
libre*ría*|bookstore|A library (where you borrow books) is biblioteca!
lar*go*|long (length)|Large/big is grande.
pari*ente*|relative (family member)|Parents are padres (or papás).
contest*ar*|to answer, reply|A contest is concurso.
molest*ar*|to bother, annoy|No offense — "perdón por molestar" simply means "sorry to bother you"!
constip*ado*|having a cold (stuffed up)|In much of LatAm, constipado means a nasal cold; constipated is estreñido!
soport*ar*|to put up with, endure|To support emotionally/financially is apoyar.
avi*so*|notice, warning, ad|Advice is consejo (never aviso!).
record*ar*|to remember, remind|To record audio/video is grabar!`, {
  formula: 'Same Latin shell  ≠  same modern meaning!',
  hook: 'The classic day-one joke: "Estoy embarazado" (a man saying he is pregnant). Always say "me da pena" or "estoy avergonzado".',
  trap: 'In LatAm, "molestar" is totally harmless and polite ("¿Me permites? No te quiero molestar"). Don’t panic when someone says it!',
  ask: 'What does it REALLY mean?',
  oneway: 1,
  decoys: ['embarrassed', 'actually', 'to assist', 'to realize', 'exit', 'carpet', 'rope', 'soap', 'library', 'large', 'parent', 'contest', 'to molest', 'constipated', 'to support', 'advice', 'to record'],
  tag: 'vocab',
});
P('cg9', 'cognates', 'B2', 'eventualmente, sensible, pretender, bizarro', 'False friends II: advanced nuance traps',
  'At B2/C2, subtle false friends sound *almost* right — which makes them even sneakier than *embarazada*. Memorize what these 16 formal words genuinely mean in Spanish.', `
eventual*mente*|possibly, occasionally, over time|To say "eventually" (in the end), say al final or finalmente.
sens*ible*|sensitive|Sensible/reasonable is sensato/a or razonable.
pretend*er*|to intend, aim to, claim|To pretend/make-believe is fingir!
decep*ción*|disappointment|Deception/trickery is engaño.
argu*mento*|plot (film/book), reasoning|A heated argument/fight is discusión or pelea.
discu*sión*|argument, heated debate|A calm discussion is conversación or plática.
introduc*ir*|to insert, bring in, enter data|To introduce two people is presentar!
suce*so*|event, happening|Success is éxito.
comprom*iso*|commitment, engagement, obligation|A mutual compromise is acuerdo or concesión.
casualid*ad*|coincidence|Casualness is informalidad.
biz*arro*|brave, gallant (traditionally)|Note: via English influence, young speakers also use it for weird — RAE now accepts both!
atend*er*|to wait on, serve, deal with|To attend a meeting/class is asistir a.
aplic*ar*|to apply (cream, rule, force)|To apply for a job/university is solicitar or postularse (LatAm)!
remov*er*|to stir, shift, dismiss|To delete/take away is quitar or eliminar (though LatAm sometimes uses remover for remove!).
asum*ir*|to take on (responsibility/role)|To assume/suppose is suponer!
ignor*ar*|to not know, be unaware of|Also means to intentionally ignore, depending on context.`, {
  formula: 'Watch formal Latin roots — meaning drifted separately in EN and ES',
  hook: 'When presenting two friends, never say "te introduzco a mi amigo" (sounds wildly medical!). Always say "te presento a mi amigo".',
  trap: 'In LatAm business emails, "eventualmente" means "maybe / from time to time" — not "ultimately"! Misreading it changes project deadlines.',
  ask: 'What does it REALLY mean?',
  oneway: 1,
  decoys: ['eventually', 'sensible', 'to pretend', 'deception', 'fight/argument', 'calm discussion', 'to introduce people', 'success', 'mutual compromise', 'casualness', 'weird/odd only', 'to attend class', 'to apply for a job', 'to delete', 'to assume/suppose', 'to purposely snub only'],
  tag: 'vocab',
});

/* ---------- Gender, plurals & articles ---------- */
P('gn1', 'nouns', 'A0', 'el libro, la casa, el perro, la mesa', '-o is el, -a is la',
  'Most Spanish nouns ending in *-o* are masculine (*el*). Most nouns ending in *-a* are feminine (*la*). This single rule gets you right roughly 95% of the time!', `
m libr*o*|book
f cas*a*|house
m perr*o*|dog
f mes*a*|table
m carr*o*|car (LatAm)|Also el auto (Argentina/Chile/Andes) — el carro is pan-LatAm!
f sill*a*|chair
m cuadern*o*|notebook
f puert*a*|door
m teléfon*o*|telephone
f ventan*a*|window
m vas*o*|drinking glass
f botell*a*|bottle
m zapat*o*|shoe
f camis*a*|shirt
m bañ*o*|bathroom
f cocin*a*|kitchen
m supermercad*o*|supermarket
f escuel*a*|school`, {
  formula: '-o → el (masculine)  ·  -a → la (feminine)',
  hook: 'Always memorize the article WITH the noun (el libro, la casa) — treat it as one chunk!',
  trap: 'Watch out for famous rebels like la mano (hand) and el día (day) — covered right ahead in the rule-breakers pattern.',
  opts: 'gender',
  tag: 'gender',
});
P('gn2', 'nouns', 'A0', 'la canción, la ciudad, la costumbre, la crisis', '-ción, -sión, -dad, -tad, -umbre, -ie, -sis are la',
  'Learn seven rock-solid feminine endings once and you never guess again: *-ción, -sión, -dad, -tad, -umbre, -ie*, and almost all *-sis* nouns take *la*. Watch out for the tiny *-sis* rebel club (*el análisis, el énfasis, el paréntesis*).', `
f can*ción*|song|-ción is always la.
f educa*ción*|education|-ción is always la.
f deci*sión*|decision|-sión is always la.
f televi*sión*|television|-sión is always la.
f ciud*ad*|city|-dad is always la.
f universid*ad*|university|-dad is always la.
f lib*ertad*|freedom|-tad is always la.
f dificult*ad*|difficulty|-tad is always la.
f cost*umbre*|habit, custom|-umbre is always la.
f incertid*umbre*|uncertainty|-umbre is always la.
f ser*ie*|series|-ie is almost always la (la especie, la superficie).
f superf*icie*|surface|-ie is la.
f cri*sis*|crisis|Most -sis words are la (also plural: las crisis).
f te*sis*|thesis|-sis is la.
m análi*sis*|analysis|Famous masculine exception to -sis! Always el análisis.
m énfa*sis*|emphasis|Masculine exception to -sis: el énfasis.`, {
  formula: '-ción · -sión · -dad · -tad · -umbre · -ie · -sis  →  la',
  hook: 'If an English word ends in -tion, -sion, or -ty, its Spanish twin is automatically la (100% hit rate).',
  trap: 'Three masculine -sis traps: el análisis, el énfasis, el paréntesis (and el apocalipsis).',
  opts: 'gender',
  tag: 'gender',
});
P('gn3', 'nouns', 'A1', 'el problema, el mapa, el planeta, el idioma', 'Greek -ma, -pa, -ta nouns are el',
  'It ends in *-a*, so your instinct screams *la* — STOP! Words borrowed from Greek ending in *-ma*, *-pa*, and *-ta* are *masculine (el)*. Notice how many are English cognates (*problema, sistema, programa, tema, drama, clima, planeta*).', `
m proble*ma*|problem|Greek -ma noun → el!
m siste*ma*|system|Greek -ma noun → el!
m ma*pa*|map|Greek -pa noun → el!
m plane*ta*|planet|Greek -ta noun → el!
m idio*ma*|language|Greek -ma noun → el!
m te*ma*|topic, theme|Greek -ma noun → el!
m progra*ma*|program, show|Greek -ma noun → el!
m cli*ma*|weather, climate|Greek -ma noun → el!
m dra*ma*|drama|Greek -ma noun → el!
m poe*ma*|poem|Greek -ma noun → el!
m esquem*a*|diagram, outline|Greek -ma noun → el!
m diplo*ma*|diploma|Greek -ma noun → el!
m sí*ntom*a|symptom|Greek -ma noun → el síntoma (with tilde on í)!
f ca*ma*|bed|NOT Greek -ma (short everyday Latin word) — la cama!
f pla*ta*|silver, money (LatAm)|Regular -a noun — la plata!
m ma*te*mático|mathematician|Ends in -o, regular masculine noun — el matemático.`, {
  formula: 'Greek -ma / -pa / -ta  →  el (el problema, el mapa, el planeta)',
  hook: 'Remember the phrase: "El problema del planeta es el clima" — all three end in -a, all three are el!',
  trap: 'Ordinary short Spanish -ma words like la cama (bed), la llama (flame/llama), and la forma (shape) are still feminine (la).',
  opts: 'gender',
  tag: 'gender',
});
P('gn4', 'nouns', 'A1', 'el viaje, el calor, el pan / la juventud, la paz', '-aje, -or, -án, -ambre = el · -tud, -ión, -ez = la',
  'Four masculine endings: *-aje* (*el viaje*), *-or* (*el calor*), *-án* (*el plan/volcán*), *-ambre* (*el alambre*). Three feminine endings: *-tud* (*la actitud*), *-ión* (*la reunión*), *-ez* (*la niñez*). Watch *la flor* and *la labor* (feminine *-or* rebels!).', `
m vi*aje*|trip|-aje is always el.
m mens*aje*|message|-aje is always el.
m gar*aje*|garage|-aje is always el.
m cal*or*|heat|-or is usually el.
m am*or*|love|-or is el.
m dol*or*|pain|-or is el.
m volc*án*|volcano|-án is el.
m pan|bread|Core masculine monosyllable: el pan.
m al*ambre*|wire|-ambre is el (note: el hambre is feminine taking el!).
f acti*tud*|attitude|-tud is always la.
f juven*tud*|youth|-tud is always la.
f reuni*ón*|meeting|-ión is always la.
m avi*ón*|airplane|Famous masculine exception to -ión! Always el avión.
f niñ*ez*|childhood|-ez abstract noun is la.
f rapid*ez*|speed|-ez abstract noun is la.
f fl*or*|flower|Famous feminine exception to -or! Always la flor.`, {
  formula: '-aje · -or · -án · -ambre → el  —  -tud · -ión · -ez → la',
  hook: 'Think of the LatAm travel phrase: "El viaje y el mensaje fueron el mejor plan."',
  trap: 'Watch out for el avión (airplane — masculine exception to -ión!), el camión (bus/truck), and la flor (feminine exception to -or!).',
  opts: 'gender',
  tag: 'gender',
});
P('gn5', 'nouns', 'A1', 'la mano, el día, la foto, el sofá, la piel', 'Everyday rule-breakers',
  'A compact club of high-frequency nouns refuses to follow the ending rule. *la foto* and *la moto* are short for *fotografía/motocicleta*; *la mano* and *el día* are famous Latin leftovers. Memorize all 18 once and never slip again!', `
f man*o*|hand|Ends in -o, yet ALWAYS la mano (las manos frías).
m dí*a*|day|Ends in -a, yet ALWAYS el día (buenos días!).
f fot*o*|photo|Short for la fotografía, so it stays la foto.
f mot*o*|motorcycle|Short for la motocicleta, so it stays la moto.
f radi*o*|radio (the medium/device)|In most of LatAm, el radio = the physical device, la radio = the broadcast/station!
f pi*el*|skin|Always la piel.
f s*al*|salt|Always la sal.
f lech*e*|milk|Always la leche.
f carn*e*|meat|Always la carne.
m sof*á*|sofa|Ends in -á, yet el sofá!
m láp*iz*|pencil|Always el lápiz.
f nar*iz*|nose|Always la nariz.
f fl*or*|flower|Always la flor (exception to -or).
m coraz*ón*|heart|Ends in -ón, yet masculine el corazón!
f mi*el*|honey|Always la miel.
f noch*e*|night|Always la noche (buenas noches!).
f call*e*|street|Always la calle.
f llav*e*|key|Always la llave.`, {
  formula: 'No shortcut — drill the top 18 rebels as chunks!',
  hook: 'Group them into mini-stories: "El día con el sofá y el lápiz en el corazón" vs "La mano abre la llave en la calle de noche."',
  trap: 'Never say "buenas días" or "el mano" — Buenos días (masc.) and buenas tardes / buenas noches (fem.) lock this in every single morning!',
  opts: 'gender',
  tag: 'gender',
});
P('gn6', 'nouns', 'A2', 'el agua fría, el alma, el hambre, el águila', 'Feminine nouns that take el (stressed a-/ha-)',
  'A *feminine* noun starting with a *stressed* *a-* or *ha-* (*A-gua, HAM-bre, Á-gui-la*) swaps *la → el* and *una → un* in the *singular* only, just to avoid colliding two *a* sounds (*la agua*!). **Critical:** adjectives and plurals stay **100% feminine**: *el agua fría, las aguas*.', `
a *agu*a|water|el agua fría, un agua mineral, las aguas limpias — ALWAYS feminine!
a *alm*a|soul|el alma gemela, las almas.
a *hambr*e|hunger|el hambre extrema — feminine even with silent h!
a *águil*a|eagle|el águila blanca, las águilas.
a *hach*a|axe|el hacha afilada, las hachas.
a *arm*a|weapon|el arma secreta, las armas.
a *áre*a|area|el área verde, las áreas urbanas.
a *aul*a|classroom|el aula llena, las aulas.
a *had*a|fairy|el hada madrina, las hadas.
a *al*a|wing|el ala rota, las alas.
a *arp*a|harp|el arpa dorada, las arpas.
a *alb*a|dawn|el alba clara.
f a*l*ergia|allergy|Trap! Unstressed initial a- (a-LER-gia) keeps la: la alergia!
f *a*venida|avenue|Trap! Unstressed initial a- (a-ve-NI-da) keeps la: la avenida!
f *ha*maca|hammock|Trap! Unstressed initial ha- (ha-MA-ca) keeps la: la hamaca!
m *ár*bol|tree|Real masculine noun (los árboles altos) — don't confuse with a-rule nouns!`, {
  formula: 'stressed a-/ha- + fem. singular → el / un  (BUT adjectives & plurals stay feminine!)',
  hook: 'Say "la agua" out loud — awkward double-a! Now say "el agua fría" — crisp and effortless. The adjective reveals the true gender!',
  trap: 'Two huge traps: (1) Saying "el agua frío" (WRONG — must be fría!). (2) Saying "el agua" in plural (WRONG — must be las aguas!). Also note "el azúcar" is accepted as either masc. or fem. (el azúcar morena / blanco).',
  opts: 'gender',
  tag: 'gender',
});
P('gn7', 'nouns', 'B2', 'el capital vs la capital, el orden vs la orden', 'Same word, different gender, different meaning',
  'A classic set of Spanish nouns completely flips meaning depending on whether it wears *el* or *la*. These show up constantly in news, work, and everyday Latin American conversation.', `
[el/la] capital|money, investment funds (capital)|el capital = financial capital; la capital = capital city (Bogotá, Lima).
[la/el] capital|capital city|la capital de México es la Ciudad de México.
[el/la] orden|tidiness, order, sequence|el orden = neatness / alphabetical order; la orden = command / restaurant order.
[la/el] orden|command, religious order, meal order|¡A la orden! (common polite reply in Colombia/Venezuela/LatAm!).
[el/la] policía|male police officer|el policía = officer; la policía = police force (or female officer).
[la/el] policía|police department / force|Llamaron a la policía.
[el/la] cura|priest|el cura = Catholic priest; la cura = cure / remedy.
[la/el] cura|cure, remedy|Encontraron la cura para la enfermedad.
[el/la] frente|battlefront, political front|el frente = front line; la frente = forehead.
[la/el] frente|forehead|Tiene fiebre; tócale la frente.
[el/la] cometa|comet (in space)|el cometa = comet; la cometa = kite (in Mexico: el papalote).
[el/la] corte|a cut, haircut, power outage|el corte de pelo; la corte = royal court / supreme court.
[el/la] guía|male tour guide|el guía = tour guide (person); la guía = guidebook / manual.
[la/el] guía|guidebook, directory, manual|Lee la guía antes de viajar.
[el/la] pendiente|earring, uphill slope|el pendiente = earring (Mexico uses el arete); la pendiente = slope (and el/la pendiente = pending task!).
[el/la] parte|official report, medical bulletin|el parte médico; la parte = piece / part of something.
[el/la] margen|margin of a page, profit margin|el margen de ganancia; la margen = riverbank.
[el/la] cólera|cholera (the disease)|el cólera = cholera; la cólera = rage, anger!`, {
  formula: 'el + noun  ≠  la + same noun',
  hook: 'Two more daily LatAm pairs: el editorial (newspaper opinion piece) vs la editorial (publishing house), and el radio (device / radius) vs la radio (broadcast station).',
  trap: 'Don’t confuse el papa (the Pope) with la papa (potato in LatAm — Spain says patata!) — AND without an accent, papá (father)!',
  tag: 'gender',
});
P('gn8', 'nouns', 'A2', 'el/la estudiante, el/la periodista, el/la piloto', 'Common-gender nouns: only the article changes',
  'Nouns ending in *-ista* (*artista, periodista*), *-nte* (*estudiante, cantante*), and a handful of professions/roles (*piloto, testigo, modelo, atleta, joven*) keep ONE spelling for everyone. Just switch the article and adjectives!', `
[La/El] estudiante está muy motivada.|The (female) student is very motivated.|Adjective motivada tells you the noun takes la.
[El/La] periodista argentino llegó hoy.|The Argentine journalist (m) arrived today.|Argentino reveals masculine el.
[La/El] dentista nueva fue muy amable.|The new dentist (f) was very friendly.|Adjective nueva reveals feminine la dentista.
[La/El] artista colombiana expuso su obra.|The Colombian artist (f) showed her work.|Colombiana locks in la!
[El/La] piloto brasileño ganó la carrera.|The Brazilian pilot (m) won the race.|Piloto never becomes pilota — just change the article!
[La/El] testigo clave declaró nerviosa.|The key witness (f) testified nervously.|Nerviosa locks in la testigo.
[El/La] modelo peruano viajó a París.|The Peruvian model (m) traveled to Paris.|Peruano matches el modelo.
[La/El] cantante mexicana llenó el estadio.|The Mexican singer (f) packed the stadium.|Mexicana locks in la cantante.
[El/La] joven colombiano estudia ingeniería.|The young Colombian man studies engineering.|Colombiano pairs with el joven.
[La/El] gerente nueva reorganizó el equipo.|The new manager (f) reorganized the team.|Nueva marks la gerente.
[El/La] atleta chilena rompió el récord.|The Chilean athlete (f) broke the record.|Atleta is invariable — only article/adjective changes.
[El/La] turista estadounidense perdió su pasaporte — él.|The American tourist (m) lost his passport.|Él forces el turista.
! Ella es una buena periodisto.|Ella es una buena periodista.|-ista nouns NEVER change to -isto — keep periodista and change the article/adjective.|She is a good journalist.
! La presidenta y la pilota hablaron.|La presidenta y la piloto hablaron.|Both presidenta and jefe/jefa are accepted, though piloto stays el/la piloto in standard usage.|The president and the pilot spoke.
! Mi hermana es una estudianta brillante.|Mi hermana es una estudiante brillante.|Estudiante stays -e for both genders (only article and adjective change).|My sister is a brilliant student.`, {
  formula: '-ista / -nte / piloto / testigo / modelo  →  el OR la (spelling stays fixed!)',
  hook: 'In modern Latin America, some -nte / -e roles did adopt feminine forms (la presidenta, la jefa, la clienta), while estudiante, cantante, and piloto stay unchanged!',
  trap: 'Watch out for "testigo" and "víctima": víctima is ALWAYS feminine (la víctima, even for a man — Juan fue la víctima!), and persona is always la persona!',
  tag: 'gender',
});
P('pl1', 'nouns', 'A0', 'libro → libros, ciudad → ciudades', 'Plurals: add -s (vowel) or -es (consonant)',
  'If a noun or adjective ends in an unstressed *vowel*, add *-s*. If it ends in a *consonant* (or *y*), add *-es*! Remember the articles flip too: *el → los, la → las, un → unos, una → unas*.', `
el libro = los libros / los libroes / las libros|books|Ends in vowel -o → add -s.
la casa = las casas / las casaes / los casas|houses|Ends in vowel -a → add -s.
la ciudad = las ciudades / las ciudads / los ciudades|cities|Ends in consonant -d → add -es.
el papel = los papeles / los papels / las papeles|papers|Ends in consonant -l → add -es.
el reloj = los relojes / los relojs / las relojes|watches, clocks|Ends in consonant -j → add -es.
la flor = las flores / las flors / los flores|flowers|Ends in consonant -r → add -es.
el mes = los meses / los mes / los mess|months|Ends in consonant -s (stressed) → add -es.
la ley = las leyes / las leys / las leies|laws|Ends in -y → add -es (y acts like a consonant).
el rey = los reyes / los reys / los reies|kings|Ends in -y → add -es.
el café = los cafés / los cafees / las cafés|coffees|Ends in stressed -é → just add -s!
el sofá = los sofás / los sofaes / las sofás|sofas|Ends in stressed -á → just add -s!
el hotel = los hoteles / los hotels / las hoteles|hotels|Ends in -l → add -es.
el celular = los celulares / los celulars / las celulares|cell phones|Ends in -r → add -es (LatAm celular!).
la computadora = las computadoras / las computadoraes / los computadoras|computers|Ends in vowel -a → add -s (LatAm computadora!).
la calle = las calles / las callees / los calles|streets|Ends in vowel -e → add -s.
el país = los países / los país / los paiss|countries|Ends in -s on a stressed syllable → add -es (keeps í tilde!).`, {
  formula: 'vowel → +s  ·  consonant / -y → +es  ·  el→los, la→las',
  hook: 'Stressed -í and -ú words sometimes accept either -s or -es (esquís; rubíes/rubís, menús), though everyday speech loves simple -s for menús and champús!',
  trap: 'Don’t forget articles and adjectives turn plural too: "el libro nuevo" → "los libros nuevos", never "los libro nuevo".',
  ask: 'Make it plural (with article)',
  tag: 'plural',
});
P('pl2', 'nouns', 'A1', 'lápiz → lápices, nación → naciones, examen → exámenes', 'Plurals: -z → -ces, tilde shifts, and unchanged -s',
  'Three smart plural rules: (1) Words ending in *-z* change *z → c* before *-es* (*lápiz → lápices*). (2) Words gain or lose tildes when adding *-es* shifts syllable count (*nación → naciones, examen → exámenes*). (3) Unstressed *-s* endings (*el lunes, la crisis, el paraguas*) stay **identical** — only the article changes!', `
el lápiz = los lápices / los lápizes / los lapices|pencils|-z → -ces, and lápices keeps its tilde (esdrújula!).
la luz = las luces / las luzes / los luces|lights|-z → -ces.
la vez = las veces / las vezes / los veces|times (occurrences)|-z → -ces.
el arroz = los arroces / los arrozes / las arroces|rices|-z → -ces.
la voz = las voces / las vozes / los voces|voices|-z → -ces.
la nación = las naciones / las naciónes / las nacións|nations|Loses tilde: na-CIO-nes is grave ending in -s!
el autobús = los autobuses / los autobúses / los autobús|buses|Loses tilde: au-to-BU-ses is grave ending in -s!
la lección = las lecciones / las lecciónes / las leccións|lessons|Loses tilde when -es is added.
el corazón = los corazones / los corazónes / los corazóns|hearts|Loses tilde in plural.
el examen = los exámenes / los examenes / los exámens|exams|GAINS tilde: e-XÁ-me-nes becomes esdrújula!
el joven = los jóvenes / los jovenes / los jóvens|young people|GAINS tilde: JÓ-ve-nes becomes esdrújula!
el origen = los orígenes / los origenes / los orígens|origins|GAINS tilde: o-RÍ-ge-nes becomes esdrújula!
el lunes = los lunes / los luneses / las lunes|Mondays|Unstressed -es ending stays unchanged — only el → los!
la crisis = las crisis / las crisises / los crisis|crises|Unstressed -is ending stays unchanged — only la → las!
el paraguas = los paraguas / los paraguases / las paraguas|umbrellas|Ends in unstressed -as → unchanged!
el cumpleaños = los cumpleaños / los cumpleañes / los cumpleañoses|birthdays|Always ends in -s: el cumpleaños → los cumpleaños!`, {
  formula: '-z → -ces  ·  -ión/-ús drop tilde  ·  -en (examen/joven) gain tilde  ·  el lunes → los lunes',
  hook: 'Why? Sound it out! The stressed syllable never moves — Spanish just updates the tilde to match the new syllable count.',
  trap: 'Watch out for character / régimen: el carácter → los caracteres (stress shifts!), el régimen → los regímenes.',
  ask: 'Make it plural (with article)',
  tag: 'plural',
});
P('ar1', 'nouns', 'A0', 'el/la/los/las · un/una/unos/unas', 'Definite and indefinite articles',
  'Spanish has four words for *the* (*el, la, los, las*) and four for *a / some* (*un, una, unos, unas*). Unlike English, Spanish uses *el/la/los/las* for **general statements** (*Me gusta el café*) and **days of the week** (*el lunes*).', `
[El/La/Los/Las] café colombiano es excelente.|Colombian coffee is excellent.|General statements about a noun always use el/la/los/las!
Compré [unos/un/una/unas] tacos buenísimos.|I bought some awesome tacos.|unos = some (masculine plural).
[La/El/Las/Los] música latina me encanta.|I love Latin music.|With gustar/encantar, the subject noun ALWAYS takes el/la/los/las.
Nos vemos [el/en el/un/la] lunes por la tarde.|See you Monday afternoon.|Spanish says el lunes (on Monday) — never "en lunes"!
[Los/Las/El/Unos] viernes salimos con amigos.|On Fridays we go out with friends.|Every Friday = los viernes!
Necesito [una/un/la/unas] computadora nueva.|I need a new computer.|una = a (feminine singular); LatAm says computadora.
Tiene [un/una/el/unos] problema muy serio.|He has a very serious problem.|Greek -ma noun → masculine un problema!
[Las/Los/La/Unas] vacaciones en Oaxaca fueron geniales.|The vacation in Oaxaca was great.|Vacaciones is always feminine plural (las vacaciones)!
¿Tienes [unas/unos/una/las] monedas para el autobús?|Do you have some coins for the bus?|unos/unas translates English "some" or "a few".
[El/La/Los/Un] señor Martínez espera afuera.|Mr. Martínez is waiting outside.|Use el/la before titles (el señor, la doctora) when talking ABOUT someone.
Buenos días, [señora/la señora/una señora] García.|Good morning, Mrs. García.|Drop el/la when speaking DIRECTLY to someone!
[El/La] agua fría está en la mesa.|The cold water is on the table.|Feminine stressed a- takes el in singular, while fría stays feminine!
> Me gusta mucho el_café.|I really like coffee.
> Los_lunes trabajo desde casa.|On Mondays I work from home.
> Compramos unas_flores para mamá.|We bought some flowers for mom.`, {
  formula: 'el/la/los/las (the & general truths)  ·  un/una/unos/unas (a / some)',
  hook: 'Two instant Spanish-sounding upgrades: (1) Use el/la/los/las with gustar ("Me gustan los perros"). (2) Replace "on Monday" with "el lunes"!',
  trap: 'Use el/la before titles when talking ABOUT someone ("La doctora Ruiz llegó"), but DROP it when speaking TO them ("Hola, doctora Ruiz").',
  tag: 'gender',
});
P('ar2', 'nouns', 'A1', 'a + el = al · de + el = del', 'Mandatory contractions: al and del',
  'Spanish has exactly *two* mandatory contractions: *a + el* ALWAYS glues into *al*, and *de + el* ALWAYS glues into *del*. Never contract *a la, de la, a los, de los*, or the pronoun *él* (*de él*)!', `
Mañana voy [al/a el/del/a la] cine con mis amigos.|Tomorrow I'm going to the movies with my friends.|a + el MUST contract to al (cine is masc.).
El libro es [del/de el/al/de la] profesor.|The book is the teacher's.|de + el MUST contract to del.
Salimos [de la/del/a la/de el] oficina a las seis.|We leave the office at six.|de + la NEVER contracts!
Vamos [a la/al/de la/a el] playa este fin de semana.|We're going to the beach this weekend.|a + la NEVER contracts!
Esta mochila es [de él/del/de el/al].|This backpack is his.|Pronoun él (with tilde) NEVER contracts with de!
Mi prima llegó [de El Salvador/del Salvador/a El Salvador].|My cousin arrived from El Salvador.|Capitalized El inside a proper name/country does NOT contract!
El perro corre cerca [del/de el/al/de la] parque.|The dog runs near the park.|de + el = del.
¿Vas [al/a el/del/a la] aeropuerto en taxi?|Are you going to the airport by taxi?|a + el = al.
Necesito hablar con el dueño [del/de el/al/de la] restaurante.|I need to talk to the restaurant owner.|de + el = del.
Siempre saludo [al/a el/a la/del] vecino.|I always greet the neighbor.|Personal a + el = al!
! Vamos a el supermercado ahorita.|Vamos al supermercado ahorita.|a + el must ALWAYS contract to al.|We're going to the supermarket right now.
! La llave de el carro está aquí.|La llave del carro está aquí.|de + el must ALWAYS contract to del.|The car key is here.
! Escribió un artículo sobre la historia del Salvador.|Escribió un artículo sobre la historia de El Salvador.|When El is part of a proper name (El Salvador, El País), keep de El separate!|She wrote an article about the history of El Salvador.
! Regresé del escuela muy cansado.|Regresé de la escuela muy cansado.|Escuela is feminine — use de la, never del!|I got back from school very tired.
> Mañana voy al_cine.|Tomorrow I'm going to the movies.|Voy al cine mañana.
> El jugo está cerca del_vaso.|The juice is near the glass.`, {
  formula: 'a + el = al  ·  de + el = del  (ONLY two contractions in all of Spanish!)',
  hook: 'Pronouncing "a el" or "de el" breaks the flow — Spanish literally forbids it in writing and speech.',
  trap: 'Do NOT contract with capitalized proper names ("de El Salvador", "a El Cairo") or with the pronoun él ("la casa de él").',
  tag: 'gender',
});
P('ar3', 'nouns', 'A2', 'Es médica vs Es una médica brillante', 'When Spanish drops the article',
  'Unlike English, Spanish **drops *un/una*** after *ser* for unmodified *professions, nationalities, religions*, and after *tener/haber/sin* for uncounted things. The moment you add an **adjective**, *un/una* pops right back in!', `
Mi hermana es [médica/una médica].|My sister is a doctor.|No adjective → drop una after ser!
Mi hermana es [una médica/médica] brillante.|My sister is a brilliant doctor.|Adjective brillante specifies her → bring una back!
Carlos es [ingeniero/un ingeniero] en Monterrey.|Carlos is an engineer in Monterrey.|Unmodified profession after ser → zero article.
No tengo [carro/un carro] todavía.|I don't have a car yet.|After tener (especially negated), Spanish drops un/una when quantity isn't emphasized.
¿Tomas [café/un café]? — Sí, por favor.|Do you drink coffee? — Yes, please.|Uncounted mass noun takes no article. (Note: "un café" = a cup of coffee.)
Salí de casa sin [paraguas/un paraguas].|I left home without an umbrella.|After sin (without), drop un/una!
Soy [mexicano/un mexicano], nací en Puebla.|I'm Mexican, I was born in Puebla.|Nationality after ser → no article.
Es [un artista/artista] muy original.|He is a very original artist.|Modified by muy original → bring un back!
¿Llevas [licencia/una licencia] de conducir?|Are you carrying a driver's license?|Routine yes/no possession with tener drops una.
No necesito [ayuda/una ayuda], gracias.|I don't need help, thanks.|Mass noun ayuda takes no article.
! Mi tío es un abogado en Lima.|Mi tío es abogado en Lima.|Unmodified professions after ser drop un/una in Spanish.|My uncle is a lawyer in Lima.
! Es profesora increíble de historia.|Es una profesora increíble de historia.|Once you add an adjective (increíble), put una back!|She is an incredible history teacher.
! No tengo un dinero hoy.|No tengo dinero hoy.|Money (dinero) is uncountable and takes no un.|I don't have money today.
! No salgas sin un abrigo.|No salgas sin abrigo.|After sin, Spanish normally drops un/una for generic items.|Don't go out without a coat.
> Mi amiga es arquitecta en Bogotá.|My friend is an architect in Bogotá.`, {
  formula: 'ser + bare job/nationality/religion → NO un/una  ·  + adjective → put un/una back!',
  hook: 'Think: "Es médica" = her category. "Es una médica brillante" = describing ONE standout person!',
  trap: 'Also drop un/una before otro/otra (another): ALWAYS "otra taza" (NEVER "una otra taza"!), and "mil" / "cien" (NEVER "un mil" or "un cien")!',
  tag: 'gender',
});
P('ar4', 'nouns', 'B2', 'lo bueno, lo que pasa, lo rápido que habla', 'Neuter lo: turning ideas into nouns',
  'Spanish has a secret fifth article: *lo*. It never goes before a noun! Use *lo + masc. sing. adjective* to mean *"the [adj] thing/part"*, *lo que* for *"what / the thing that"*, and *lo + adj/adv + que* for *"how [adj]..."*!', `
[Lo/El/La] bueno es que llegamos a tiempo.|The good thing is that we arrived on time.|lo + masc. sing. adjective = abstract idea ("the good part").
No entiendo [lo que/que/el que] me dijiste.|I don't understand what you told me.|lo que = what (the thing which) inside a sentence.
¿Viste [lo rápido que/el rápido que/qué rápido] habló?|Did you see how fast he spoke?|lo + adj/adv + que = "how [fast]..."!
[Lo/El/La] de ayer fue un malentendido.|What happened yesterday was a misunderstanding.|lo de + time/place/person = "the thing about...".
A [lo/el/la] mejor llueve esta tarde.|Maybe it'll rain this afternoon.|a lo mejor = maybe/perhaps (super common LatAm!).
Por [lo/el/la] menos tenemos un plan.|At least we have a plan.|por lo menos = at least (= al menos).
Lo [importante/importantes/importanta] es intentar.|The important thing is to try.|Adjective after lo is ALWAYS masculine singular!
Me sorprendió lo [amables/amable/amabla] que fueron todos.|It surprised me how kind everyone was.|In "lo + adj + que", the adjective STILL agrees with the subject (todos → amables)!
Eso es justo [lo que/lo cual/que] necesitaba.|That is exactly what I needed.|lo que links the whole idea.
No te imaginas lo [cansada/cansado/cansadas] que estoy.|You can't imagine how tired I am (speaker is f).|Agreement with speaker (f): lo cansada que estoy!
! El importante es practicar todos los días.|Lo importante es practicar todos los días.|Abstract "the important thing" uses neuter lo, never el!|The important thing is to practice every day.
! Me contó todo qué pasó en la fiesta.|Me contó todo lo que pasó en la fiesta.|In statements ("what happened"), use lo que — NOT interrogative qué!|She told me everything that happened at the party.
! A el mejor nos vemos mañana.|A lo mejor nos vemos mañana.|Fixed idiom for "maybe": a lo mejor (always neuter lo).|Maybe we'll see each other tomorrow.
! No sabes lo difícil que fueron las pruebas.|No sabes lo difíciles que fueron las pruebas.|With lo + adj + que, the adjective agrees with pruebas (plural: difíciles)!|You don't know how hard the tests were.
> Lo_bueno es que estás aquí.|The good thing is that you're here.`, {
  formula: 'lo + adj (masc. sg.) = the [adj] thing  ·  lo que = what  ·  lo + adj + que = how [adj]...',
  hook: 'In "lo + adj + que", lo frames the whole phrase while the adjective still matches the noun ("lo rica que está la sopa!").',
  trap: 'Never stick lo directly before a regular noun ("lo libro" is impossible — use el!). Lo only attaches to adjectives, adverbs, de, and que.',
  tag: 'gender',
});
P('dim1', 'nouns', 'A2', 'ahorita, cafecito, poquito, cerquita', 'Latin American diminutives: -ito / -cito',
  'In Latin America, *-ito/-ita* (and *-cito/-cita* after *-n, -r, -e*) is NOT just about physical size — it adds **warmth, politeness, softening, and urgency**! *Un cafecito* sounds welcoming; *ahorita* can mean "right now", "in a minute", or "later today" depending on the country!', `
¿Me regala un [cafecito/cafesito/cafeíto]?|Could I have a nice coffee?|Polite, warm café → cafecito (adds -c-!).
Espérame un [momentito/momentoito/momentcito], por favor.|Wait just a moment for me, please.|Softens the request instantly!
Vivo [cerquita/cercita/cerquecita] del parque.|I live super close to the park.|cerca → cerquita (c → qu to keep hard /k/ sound!).
Ponle un [poquito/pocito/poquecito] más de sal.|Put just a tiny bit more salt on it.|poco → poquito (c → qu!).
Habla un poco más [despacito/despacioito/despacitito].|Speak a little more slowly.|despacio → despacito (also huge song lyric!).
Ya llego, salgo [ahorita/ahoraíta/ahoracita].|I'm coming, I'm leaving right now (or soon!).|Classic LatAm: in Mexico ahorita = in a bit / soon; in Colombia/Caribbean often = right this second!
Mi [abuelita/abuelaíta/abuelacita] cocina delicioso.|My grandma cooks deliciously.|Pure affection — abuelita, mamita, hermanito.
Hace [fresquito/frescito/fresquecito] esta mañana.|It's nicely chilly this morning.|Turns weather adjectives cozy.
¿Tiene una [cuchara/cucharita/cucharacita] chiquita?|Do you have a small teaspoon?|chico → chiquito (c → qu!).
¡Qué [perrito/perrocito/perroito] tan lindo!|What a cute little dog!|Simple vowel drop: perro → perrito.
Te veo en un [ratito/ratocito/rateíto].|See you in a little while.|rato → ratito is pure daily LatAm.
Tómate esta sopita [calentita/calientita/calentecita].|Drink this nice warm soup.|caliente → calentita / calientita (both heard in LatAm!).
! Vivo cercita de la estación.|Vivo cerquita de la estación.|To keep the hard /k/ sound before -i, change c → qu (cerca → cerquita, poco → poquito).|I live really close to the station.
! Tengo un amigito en Medellín.|Tengo un amiguito en Medellín.|To keep the hard /g/ sound before -i, change g → gu (amigo → amiguito)!|I have a close friend in Medellín.
> Dame un_poquito más de tiempo.|Give me a little bit more time.`, {
  formula: 'vowel → drop + -ito/-ita  ·  -n/-r/-e → + -cito/-cita  ·  c→qu, g→gu, z→c',
  hook: 'Watch the spelling shield: poco → poquito (c→qu), amigo → amiguito (g→gu), cabeza → cabecita (z→c)!',
  trap: 'In Mexico, "ahorita" rarely means literally "this millisecond" — it can mean "right now", "in 20 minutes", or "maybe later"! Listen to tone and context.',
  tag: 'style',
});
P('dim2', 'nouns', 'B2', 'golazo, abrazote, amigazo, facilísimo', 'Augmentatives and pejoratives: -azo, -ón, -ote, -ucho',
  'Go big (or dramatic/snarky) with expressive suffixes! *-azo* = huge/impressive (or a blow with something); *-ote/-ota* = giant or playful warmth (*un abrazote*); *-ón/-ona* = big or habitual; *-ucho/-ucha* = shabby/contemptuous.', `
¡Qué [golazo/golucho/golcito] metió!|What an incredible goal he scored!|-azo turns gol into a stunner (golazo!).
Te mando un [abrazote/abrazucho/abrazazo] enorme.|Sending you a huge hug!|-ote/-ota softens big things with warmth (un besote, un abrazote).
¡Mi [amigazo/amigucho/amigote] del alma!|My awesome buddy!|LatAm classic (especially Argentina, Uruguay, Colombia, Mexico): amigazo = great friend.
Compraron un [caserón/casita/casucho] colonial.|They bought a grand old mansion.|casa → caserón (stately big house).
Ese perro es un [perrote/perrito/perrucho] tranquilo.|That dog is a giant calm dog.|perro → perrote (big, often lovable!).
Dormimos en un [cuartucho/cuartazo/cuartote] sin ventana.|We slept in a dingy little room with no window.|-ucho is pejorative (cheap, shabby: medicucho, cuartucho, papelucho).
¡Qué [cabezón/cabezucho/cabezazo] eres!|How stubborn/big-headed you are!|-ón can mean oversized or playfully exaggerated (cabezón, llorón, dormilón).
Se dio un [portazo/portón/portucho] al salir.|He slammed the door on the way out.|-azo also names a smack/slam: portazo (door slam), codazo (elbow jab), telefonazo (quick phone call!).
Este ejercicio está [facilísimo/facilón/facilote].|This exercise is ridiculously easy!|-ísimo = extreme degree (superlative booster!).
Me cayó un [telefonazo/telefónote/telefonucho] inesperado.|I got a sudden phone call out of the blue.|un telefonazo = an unexpected/quick call (very LatAm!).
Vimos un [peliculón/peliculucha/peliculita] anoche.|We watched an epic movie last night.|-ón can hype praise too: ¡Qué peliculón! / ¡Qué temazo!
Tuvieron un [sustazo/sustucho/sustito] enorme.|They had a huge scare!|susto → sustazo (big scare).
¡Qué [temazo/temucho/temita] pusieron en la fiesta!|What an awesome song they played at the party!|tema → temazo (huge hit song, super LatAm!).
! Te mando un abrazoite.|Te mando un abrazote.|Augmentative suffix is -ote/-ota, not -oite.|I'm sending you a big hug.
! Sacamos un diez: ¡qué exitucho!|Sacamos un diez: ¡qué exitazo!|-azo expresses praise/huge impact; -ucho is negative/shabby.|We got a ten: what a huge success!`, {
  formula: '-azo (huge/impact) · -ote (big/warm) · -ón (oversized/epic) · -ucho (shabby)',
  hook: 'In Spanish, "me dio un portazo" packs four English words ("he slammed the door on me") into one noun!',
  trap: 'Watch false endings: un camión (bus/truck) and un balón (ball) look like -ón augmentatives, and corazón (heart) is just a regular noun. And un peliculón = awesome movie, while una peliculucha = trash movie!',
  tag: 'style',
});

/* ---------- Adjectives & agreement ---------- */
P('ad1', 'describe', 'A1', 'alto, alta, altos, altas', 'Four-form adjective agreement (-o/-a/-os/-as)',
  'Adjectives ending in *-o* change shape to match the noun in **both gender and number**: *-o* (masc. sg.), *-a* (fem. sg.), *-os* (masc./mixed pl.), *-as* (fem. pl.). A mixed group of even *one* masculine noun + ten feminine nouns takes *-os*!', `
La casa es [blanca/blanco/blancas/blancos].|The house is white.|Casa is feminine singular → blanca.
Los libros son [nuevos/nuevo/nueva/nuevas].|The books are new.|Libros is masculine plural → nuevos.
Mis amigas son muy [simpáticas/simpáticos/simpática/simpático].|My friends (all f) are very nice.|All feminine plural → simpáticas.
Juan y María están [cansados/cansadas/cansado/cansada].|Juan and María are tired.|Mixed group (m + f) → masculine plural cansados!
Compré una camisa [roja/rojo/rojas/rojos].|I bought a red shirt.|Camisa is feminine singular → roja.
Esos tacos están [deliciosos/delicioso/deliciosa/deliciosas].|Those tacos are delicious.|Tacos is masculine plural → deliciosos.
Las playas de Oaxaca son [hermosas/hermosos/hermosa/hermoso].|The beaches of Oaxaca are gorgeous.|Playas is feminine plural → hermosas.
Tengo un problema [serio/seria/serios/serias].|I have a serious problem.|Remember Greek -ma! El problema → serio!
El agua está [fría/frío/frías/fríos].|The water is cold.|Trap! El agua is FEMININE singular → fría!
Necesito unas botas [negras/negros/negra/negro].|I need some black boots.|Botas is feminine plural → negras.
Mi mano derecha está [helada/helado/heladas/helados].|My right hand is freezing.|La mano is feminine → helada!
El día estuvo muy [largo/larga/largos/largas].|The day was very long.|El día is masculine → largo!
! Las sillas son blanco y cómodos.|Las sillas son blancas y cómodas.|Both adjectives must match las sillas (feminine plural: -as).|The chairs are white and comfortable.
! El agua está muy frío hoy.|El agua está muy fría hoy.|Agua is feminine even though it uses el in singular!|The water is very cold today.
! Ana y Sofía llegaron cansados.|Ana y Sofía llegaron cansadas.|An all-female group takes feminine plural (-as).|Ana and Sofía arrived tired.`, {
  formula: '-o (el)  ·  -a (la)  ·  -os (los / mixed)  ·  -as (las)',
  hook: 'Let the sneaky feminine nouns (el agua fría, la mano fría, el día largo) test whether you really know the noun’s true gender!',
  trap: 'Never trust the article "el" blindly on stressed a- nouns: "el agua frío" is one of the deadest giveaways of a learner.',
  tag: 'agree',
});
P('ad2', 'describe', 'A1', 'grande/grandes, feliz/felices, trabajador/a, naranja', 'Two-form and invariable adjectives',
  'Adjectives ending in *-e* or a *consonant* (like *grande, fácil, feliz*) stay the same for masculine and feminine — only adding *-s/-es* in the plural (*z → c*!). Exceptions: *-dor/-ón/-án* adjectives and nationalities ending in a consonant (*español, francés, japonés*) take *-a* too. Noun-colors like *naranja, rosa, violeta* and compound colors (*azul marino*) stay **invariable**!', `
Mi amiga es muy [inteligente/inteligenta/inteligento].|My friend (f) is very smart.|Adjectives in -e never take -a!
Las pruebas fueron [fáciles/fácil/fácils].|The tests were easy.|Consonant ending → add -es (keep the tilde!).
Los niños están [felices/felizes/feliz].|The kids are happy.|z → c before -es!
Mi mamá es muy [trabajadora/trabajador/trabajadore].|My mom is very hardworking.|-dor/-dora takes FOUR forms!
La comida [japonesa/japonés/japoneso] me encanta.|I love Japanese food.|Nationalities ending in a consonant take -a for feminine (japonés → japonesa, drops tilde).
Ellas son [francesas/franceses/francés].|They (f) are French.|Nationalities in consonant take -a/-as! (Drop tilde in plural/fem.)
Tengo una blusa [azul marino/azula marina/azules marinos].|I have a navy-blue blouse.|Compound colors are invariable!
Busco unos pantalones [naranja/naranjas/naranjos].|I'm looking for orange pants.|Note: RAE accepts invariable naranja (and increasingly naranjas in LatAm; rosa/violeta too!).
Ella es una médica [optimista/optimisto/optimiste].|She is an optimistic doctor.|-ista adjectives stay the same for masculine and feminine!
Los ejercicios son [difíciles/difícil/difícils].|The exercises are hard.|Keep the tilde on difícil → difíciles.
Nuestra profesora es [alemana/alemán/alemane].|Our teacher (f) is German.|alemán → alemana (drops tilde!).
Las ciudades grandes son muy [interesantes/interesantas/interesante].|Big cities are very interesting.|Adjectives in -e stay invariable for gender and just add -s for plural!
Estos temas son muy [comunes/comúnes/común].|These topics are very common.|común drops its tilde when adding -es (co-MU-nes)!
! Mi hermana es muy inteligenta.|Mi hermana es muy inteligente.|Adjectives ending in -e never change to -a for feminine.|My sister is very smart.
! Mis primos son muy felizes aquí.|Mis primos son muy felices aquí.|In plurals, z changes to c before -es.|My cousins are very happy here.
! Mi tía es trabajadore y alegre.|Mi tía es trabajadora y alegre.|-dor adjectives add -a for feminine (trabajadora).|My aunt is hardworking and cheerful.
! Compré dos faldas azules marinos.|Compré dos faldas azul marino.|Two-word compound colors (azul marino, verde claro) never change!|I bought two navy-blue skirts.`, {
  formula: '-e / consonant → m = f (+s/+es)  ·  -dor / -ón / nationality-cons. → 4 forms  ·  azul marino → fixed',
  hook: 'Watch tilde drops on nationalities and común/joven: inglés → inglesa / ingleses, francés → francesa, común → comunes!',
  trap: 'In everyday Latin America, speakers often add -s to color nouns (ojos violetas, flores rosas), though formal grammar accepts invariable "flores rosa" and ALWAYS requires invariable compound colors ("ojos azul claro").',
  tag: 'agree',
});
P('ad3', 'describe', 'A1', 'un carro rojo vs la blanca nieve', 'Adjective placement: after by default, before for feel',
  'Spanish puts *descriptive* adjectives **after** the noun (*un carro rojo, una casa grande*) to narrow down *which* one. Numbers, possessives, demonstratives, and *mucho/poco/otro* go **before**. Move a normal adjective *before* the noun only for poetry, emotion, or an inherent quality (*la blanca nieve*).', `
Compré un [carro rojo/rojo carro].|I bought a red car.|Restrictive color/size/fact adjectives go AFTER the noun.
Vivimos en una [ciudad tranquila/tranquila ciudad].|We live in a quiet city.|Fact-based description goes after the noun.
Hay [muchos estudiantes/estudiantes muchos] hoy.|There are many students today.|Quantifiers (mucho, poco, varios, otro) always go BEFORE!
Es el [segundo piso/piso segundo].|It's the second floor.|Ordinal numbers (primer, segundo, tercer) go BEFORE the noun.
Me encanta el [jugo fresco/fresco jugo] de naranja.|I love fresh orange juice.|Distinguishing fresh from bottled → after the noun.
Contemplaron la [blanca nieve/nieve blanca] en los Andes.|They gazed at the white snow in the Andes.|Snow is inherently white — putting blanca before feels poetic/vivid!
No hay [otro camino/camino otro].|There is no other path.|otro/a always comes BEFORE (and never takes un/una!).
Esa es una [excelente idea/idea excelente].|That's an excellent idea.|Opinion/evaluative adjectives (excelente, buena, mala) love going BEFORE the noun!
Me dio una [cálida bienvenida/bienvenida cálida].|She gave me a warm welcome.|Emotional coloring often moves before the noun.
Toma un [café caliente/caliente café] antes de salir.|Have a hot coffee before leaving.|Descriptive state → after the noun.
! Vivo en un verde apartamento.|Vivo en un apartamento verde.|Normal descriptive colors distinguish which apartment, so they go AFTER the noun.|I live in a green apartment.
! Quiero una otra taza de té.|Quiero otra taza de té.|otro/a goes BEFORE the noun and NEVER uses un/una!|I want another cup of tea.
! Vi tres rojos carros en la calle.|Vi tres carros rojos en la calle.|Number (tres) goes BEFORE; descriptive color (rojos) goes AFTER!|I saw three red cars on the street.
> Compré un carro rojo.|I bought a red car.
> Necesito otra camiseta azul.|I need another blue t-shirt.`, {
  formula: 'quantifier/number + NOUN + descriptive adjective (color, size, nationality)',
  hook: 'Think of Spanish like zooming in: first name the THING (carro), then tag the detail (rojo)!',
  trap: 'Two big English traps: never put "un/una" before "otro/a", and never say "rojo carro" in normal conversation — it sounds like a bad poem!',
  tag: 'agree',
});
P('ad4', 'describe', 'B1', 'un gran amigo vs un amigo grande', 'Adjectives that change meaning when moved',
  'Move these core adjectives in front of the noun and you don’t just sound poetic — you **change the dictionary meaning**! *Before* = figurative, subjective, or identifying. *After* = literal, physical, or factual.', `
Es un [gran hombre/hombre grande].|He is a great man.|gran BEFORE = great/impressive (shortens from grande!).
Es un [hombre grande/gran hombre].|He is a big/large man.|grande AFTER = physically large.
Juan es un [viejo amigo/amigo viejo].|Juan is a longtime friend (old friend of mine).|viejo BEFORE = longstanding friendship.
Es un [amigo viejo/viejo amigo] que conocí ayer.|He is an elderly friend whom I met yesterday.|viejo AFTER = old in age!
Compré un [nuevo carro/carro nuevo].|I bought another/different car (new to me).|nuevo BEFORE = another/new to me (can be used!).
Compré un [carro nuevo/nuevo carro].|I bought a brand-new car.|nuevo AFTER = straight from the factory!
¡[Pobre hombre/Hombre pobre], perdió su billetera!|Poor man (unfortunate), he lost his wallet!|pobre BEFORE = deserving pity.
Es una [familia pobre/pobre familia].|It is a poor (low-income) family.|pobre AFTER = lacking money.
No hay ni un [solo día/día solo] sin lluvia.|Not a single day without rain.|solo BEFORE = single/only.
Quiero estar un [día solo/solo día].|I want to spend a day alone.|solo AFTER = lonely/alone.
Tengo un [cierto miedo/miedo cierto].|I have a certain (unspecified) fear.|cierto BEFORE = a certain/some.
Esa es una [noticia cierta/cierta noticia].|That is a true/verified piece of news.|cierto AFTER = sure/true!
El [mismo profesor/profesor mismo] lo dijo.|The same teacher said it.|mismo BEFORE = same.
El [profesor mismo/mismo profesor] vino a verme.|The teacher himself came to see me.|mismo AFTER = himself/itself!
Es mi [propia casa/casa propia].|It is my own house.|propio BEFORE = own; AFTER = proper/typical/fitting!
Es mi [única opción/opción única].|It's my only option.|único BEFORE = only; AFTER = one-of-a-kind/unique!
Comió [medio melón/melón medio].|He ate half a melon.|medio BEFORE = half; AFTER = average/middle!
Es una [simple excusa/excusa simple].|It's a mere/just an excuse.|simple BEFORE = mere; AFTER = uncomplicated/simple!`, {
  formula: 'BEFORE = figurative / subjective  ·  AFTER = literal / physical',
  hook: 'Anchor the pair "un viejo amigo" (friend for 20 years, could be 25!) vs "un amigo viejo" (an elderly friend, could have met yesterday!).',
  trap: 'Watch out for antiguo too: un antiguo jefe = a former boss, while una mesa antigua = an antique/old table! And pura agua = sheer/nothing but water vs agua pura = clean, uncontaminated water.',
  tag: 'agree',
});
P('ad5', 'describe', 'A2', 'buen día, primer piso, ningún problema, cien años', 'Apocopation: dropping the -o before masc. sg. nouns',
  'Before a **masculine singular** noun, nine everyday words trim their ending: *buen, mal, primer, tercer, algún, ningún* drop *-o*; *san* replaces *santo*; *cien* replaces *ciento*; *gran* (either gender!) replaces *grande*; and *cualquier* (either gender!) replaces *cualquiera*.', `
¡Que tengas un [buen/bueno] día!|Have a good day!|bueno → buen before masc. sg. noun día!
Fue un [mal/malo] momento para salir.|It was a bad moment to leave.|malo → mal before masc. sg. momento.
Vivo en el [primer/primero] piso.|I live on the first floor.|primero → primer before masc. sg. piso.
Llegó en [tercer/tercero] lugar.|He arrived in third place.|tercero → tercer before masc. sg. lugar.
¿Tienes [algún/alguno] plan para hoy?|Do you have any plan for today?|alguno → algún (gains tilde!).
No hay [ningún/ninguno] problema.|There is no problem at all.|ninguno → ningún (gains tilde!).
Hoy celebramos [San/Santo] José.|Today we celebrate Saint Joseph.|santo → san before most masc. names (except To-/Do-: Santo Tomás, Santo Domingo!).
Tiene [cien/ciento] dólares en la billetera.|She has a hundred dollars in her wallet.|ciento → cien before ANY noun (masc. or fem.) — ciento uno, ciento veinte!
Es una [gran/grande] oportunidad.|It's a great opportunity.|grande → gran before BOTH masc. and fem. singular nouns!
[Cualquier/Cualquiera] persona puede aprender.|Any person can learn.|cualquiera → cualquier before BOTH masc. and fem. singular nouns!
¿Alguien vio mi libro? — No, [ninguno/ningún].|Did anyone see my book? — No, none.|Standing alone (no noun after it), keep full -o!
Tengo una [buena/buen] idea.|I have a good idea.|Feminine keeps buena — never "buen idea"!
! Es el primero capítulo del libro.|Es el primer capítulo del libro.|Drop -o before masculine singular nouns (primero → primer).|It is the first chapter of the book.
! No tengo ningun tiempo hoy.|No tengo ningún tiempo hoy.|Ninguno trims to ningún and GAINS a tilde (aguda ending in -n)!|I don't have any time today.
! Celebramos ciento años de historia.|Celebramos cien años de historia.|Exact 100 before any noun is cien (not ciento).|We celebrate a hundred years of history.
! ¡Buen suerte en tu examen!|¡Buena suerte en tu examen!|Suerte is feminine (la suerte), so keep buena!|Good luck on your exam!`, {
  formula: 'buen · mal · primer · tercer · algún · ningún (m. sg.)  ·  gran · cualquier (m./f. sg.)  ·  cien',
  hook: 'Think of the endings clipping right off like train cars bumping: "primer piso", "buen día", "ningún problema" — smooth and snappy!',
  trap: 'Two classic mistakes: (1) Saying "buen suerte" (suerte is feminine → buena suerte!). (2) Forgetting the tilde on algún and ningún!',
  tag: 'agree',
});
P('ad6', 'describe', 'A1', 'este, ese, aquel · esto, eso, aquello', 'Demonstratives: three rings of distance',
  'Spanish has *three* distance rings, matching *aquí, ahí, allí*: *este/esta* (right here by me), *ese/esa* (there by you), and *aquel/aquella* (way over there / long ago). Plus three **neuter** pronouns (*esto, eso, aquello*) for unnamed things or whole ideas — with NO tilde under modern RAE rules!', `
[Este/Ese/Aquel] libro aquí en mi mano es buenísimo.|This book here in my hand is awesome.|Close to speaker (aquí) → este.
Pásame [ese/este/aquel] vaso que está a tu lado.|Pass me that glass next to you.|Close to listener (ahí) → ese.
Mira [aquella/esta/esa] montaña allá a lo lejos.|Look at that mountain way over there.|Far from both (allá) → aquel/aquella!
¿Qué es [esto/este/esta]?|What is this (unnamed thing)?|Neuter esto points to an object you haven't named yet!
[Eso/Ese/Esa] no tiene sentido.|That (what you just said) doesn't make sense.|Neuter eso refers to a whole idea or situation.
Recuerdo muy bien [aquello/aquel/aquella] que nos pasó.|I remember very well that thing (long ago) that happened to us.|Neuter aquello = distant idea/event.
[Estos/Esos/Aquellos] zapatos que llevo puestos son cómodos.|These shoes I'm wearing are comfortable.|Plural masculine near speaker → estos.
No me gustan [esas/estas/aquellas] camisas que tienes ahí.|I don't like those shirts you have there.|Plural feminine near listener → esas.
En [aquellos/estos/esos] años no había internet.|In those distant years there was no internet.|Time far in the past uses aquel/aquellos!
[Esta/Este/Esto] computadora está lenta hoy.|This computer (here) is slow today.|Computadora is fem. sg. → esta.
¿Te acuerdas de [aquella/esta/esa] noche en Cartagena?|Do you remember that night (long ago) in Cartagena?|Nostalgic distant memory → aquella!
! ¿Qué es este en la mesa?|¿Qué es esto en la mesa?|When asking "what is this?" before naming the noun, use neuter esto — never este!|What is this on the table?
! No entiendo ese que me dices.|No entiendo eso que me dices.|Referring to a whole statement/idea takes neuter eso, not ese.|I don't understand what you're saying to me.
! ¡Este agua está riquísima!|¡Esta agua está riquísima!|Careful! Demonstratives stay FEMININE before agua/hambre: esta agua, esa hambre (only el/un switch!).|This water is delicious!`, {
  formula: 'este (aquí) · ese (ahí) · aquel (allá)  —  neuter ideas: esto · eso · aquello',
  hook: 'Mnemonic: "This and these keep the Ts" (este, esta, estos, estas = here!). No T = farther away (ese, aquel)!',
  trap: 'HUGE trap: esta agua and esa hambre (NOT "este agua"!). Only el/un/algún/ningún swap to masculine before stressed a-/ha- nouns — demonstratives stay feminine!',
  tag: 'agree',
});
P('ad7', 'describe', 'A1', 'mi, tu, su, nuestro (no vuestro in LatAm!)', 'Short possessive adjectives',
  'Short possessives sit right *before* the noun and agree with the **thing owned**, NOT the owner! Latin America has **no *vuestro*** — *your (all)* always uses *su/sus* (same as his/her/their/formal your).', `
Es [mi/mis] cuaderno favorito.|It's my favorite notebook.|Matches cuaderno (sg.) → mi.
Perdí [mis/mi] llaves en el parque.|I lost my keys in the park.|Matches llaves (pl.) → mis.
¿Cómo está [tu/tú] familia?|How is your family?|No tilde on possessive tu!
Me encantan [tus/tu] zapatos nuevos.|I love your new shoes.|Matches zapatos (pl.) → tus.
[Nuestra/Nuestro/Nuestras] casa es pequeña pero acogedora.|Our house is small but cozy.|nuestro agrees in gender AND number!
[Nuestros/Nuestro/Nuestras] vecinos son colombianos.|Our neighbors are Colombian.|Matches vecinos (m. pl.) → nuestros.
Chicos, ¿dónde está [su/vuestro/sus] profesora?|Guys, where is your teacher?|LatAm uses ustedes → su/sus (NEVER vuestro)!
Ana llamó a [sus/su] papás ayer.|Ana called her parents yesterday.|Matches papás (pl.) → sus (even though Ana is one person!).
[Mi/Mío] hermana vive en Guadalajara.|My sister lives in Guadalajara.|Short possessive mi goes before the noun.
¿Necesitan ayuda con [sus/su] maletas, señores?|Do you all need help with your suitcases?|ustedes → sus (matches maletas, pl.).
Juan y Pedro trajeron [su/sus] carro.|Juan and Pedro brought their car.|Only ONE car → singular su (never sus)!
! Tú carro está mal estacionado.|Tu carro está mal estacionado.|Possessive "your" (tu) has NO tilde — tú with a tilde means "you".|Your car is badly parked.
! ¿Cuál es vuestro país favorito, amigos?|¿Cuál es su país favorito, amigos?|Latin America never uses vuestro — ustedes always takes su/sus!|What is your favorite country, friends?
! María ama a sus mamá.|María ama a su mamá.|Possessives agree with the item owned (mamá = singular → su), not the owner!|María loves her mom.
> Nuestra casa está cerca del_parque.|Our house is near the park.`, {
  formula: 'mi/mis · tu/tus · su/sus · nuestro/a/os/as  (agree with the THING owned!)',
  hook: 'In Spanish, "su" does five jobs cleanly: his, her, its, their, formal your (usted), and plural your (ustedes). Zero vuestro to memorize in LatAm!',
  trap: 'Agreement is with the NOUN after it, NOT the owner: "sus" only when multiple things are owned ("su casa" = their house; "sus casas" = their houses).',
  tag: 'agree',
});
P('ad8', 'describe', 'B1', 'mío, tuyo, suyo, nuestro · la casa de él', 'Stressed possessives and clarifying su',
  'Stressed possessives (*mío, tuyo, suyo, nuestro*) go **after** the noun (meaning *"of mine / of yours"*) or after *ser* (*Es mío*). And because *su* can mean his, her, their, or your, Latin Americans constantly clarify with **de él / de ella / de ustedes / de ellos**!', `
Este cuaderno es [mío/mi/mía].|This notebook is mine.|After ser, use stressed mío (matching cuaderno, m. sg.)!
Un amigo [mío/mi] vive en Santiago.|A friend of mine lives in Santiago.|"a friend of mine" = un amigo mío (AFTER the noun!).
¿Son [tuyas/tus/tuyos] estas gafas de sol?|Are these sunglasses yours?|Matches gafas (f. pl.) → tuyas!
La maleta negra es [suya/su/suyos].|The black suitcase is theirs/hers/yours.|Matches maleta (f. sg.) → suya.
Esta mesa no es [nuestra/nuestro/nuestras].|This table is not ours.|Matches mesa (f. sg.) → nuestra.
Hablé con [el jefe de ella/el su jefe], no con el de él.|I spoke with HER boss, not HIS.|Clarify ambiguous su using de ella / de él after the noun!
Chicos, esa es la culpa [de ustedes/vuestra/su].|Guys, that is YOUR fault.|LatAm clarifies plural "your" with de ustedes (never vuestra!).
Me gusta mucho tu idea, pero prefiero la [mía/mi/mío].|I really like your idea, but I prefer mine.|Definite article + stressed possessive = "mine" (la mía = mi idea)!
¿Es esta la computadora [de ellos/sus]?|Is this their computer?|When context isn't clear, la computadora de ellos beats ambiguous su computadora!
Me prestó unos libros [suyos/sus].|She lent me some books of hers.|"of hers" after noun = suyos (m. pl.).
La casa [tuya/tu] es más luminosa que la mía.|Your house is brighter than mine.|Contrastive emphasis puts tuya after the noun.
! Un mi amigo llegó de Quito ayer.|Un amigo mío llegó de Quito ayer.|Never combine un/una with mi/tu/su — say un amigo mío!|A friend of mine arrived from Quito yesterday.
! Esta chaqueta es mi.|Esta chaqueta es mía.|After ser (standing alone), use stressed mío/mía/míos/mías — never short mi!|This jacket is mine.
! Su casa de él es enorme.|La casa de él es enorme.|In formal standard Spanish, avoid repeating both su and de él (though heard casually in Mexico/LatAm!).|His house is huge.
> Ese libro es mío.|That book is mine.`, {
  formula: 'un NOUN mío/tuyo/suyo/nuestro  ·  Es el mío / la mía  ·  el/la NOUN de él/ella/ustedes/ellos',
  hook: 'In Mexico and Central America you’ll often hear casual doubling like "su casa de usted" for warmth, while clear standard Spanish says "la casa de usted".',
  trap: 'Watch out for "un mi amigo" — English speakers love "one of my...", which is ALWAYS "un amigo mío" or "uno de mis amigos", NEVER "un mi amigo"!',
  tag: 'agree',
});
P('ad9', 'describe', 'A2', 'más... que, tan... como, tanto... como, más de', 'Comparatives: more, less, as... as, and más de',
  'Compare with **más / menos + adj/adv/noun + que** (*more/less ... than*). For equality, use **tan + adj/adv + como** (*as tall as*) and **tanto/a/os/as + noun + como** (*as much/many ... as*). **Key trap:** before a *number*, switch *que → **de*** (*más de veinte*)!', `
Bogotá es [más fría que/más fría de/tan fría que] Cartagena.|Bogotá is colder than Cartagena.|Regular adjective comparison uses más ... que.
Mi hermano es [tan alto como/tanto alto como/más alto como] yo.|My brother is as tall as me.|Before an adjective or adverb, use invariable tan ... como!
Tengo [tantos libros como/tan libros como/tantos libros que] tú.|I have as many books as you.|Before a NOUN, tanto agrees in gender/number (tantos libros)!
Bebemos [tanta agua como/tan agua como/tanto agua como] podemos.|We drink as much water as we can.|Agua is feminine singular → tanta agua!
Hay [más de/más que/tan de] veinte personas en la fila.|There are more than twenty people in the line.|Before a number, ALWAYS switch que → de (más de veinte)!
No tengo [menos de/menos que] cincuenta pesos.|I don't have less than fifty pesos.|Before a number, menos de!
Este examen fue [menos difícil que/menos difícil de] el anterior.|This exam was less difficult than the last one.|Not a number → menos ... que!
Estudié [más de/más que] tres horas anoche.|I studied more than three hours last night.|Positive number threshold → más de tres!
No tengo [más que/más de] dos monedas.|I have only two coins (= no more than two).|No ... más que = "only" (exception to the number rule!).
Ella corre [tan rápido como/tanto rápido como] un atleta.|She runs as fast as an athlete.|Rápido is an adverb → invariable tan ... como!
Trabajas [tanto como/tan como] tu hermana.|You work as much as your sister.|Verb + tanto como (invariable!).
! Mi carro es más rápido de el tuyo.|Mi carro es más rápido que el tuyo.|Use que — NOT de — when comparing two things (save de for numbers!).|My car is faster than yours.
! Él es tanto inteligente como su mamá.|Él es tan inteligente como su mamá.|Before adjectives/adverbs, use tan (never tanto)!|He is as smart as his mom.
! Hay más que cien personas aquí.|Hay más de cien personas aquí.|Before numbers, más que becomes más de!|There are more than a hundred people here.
> Ella es tan alta como su hermana.|She is as tall as her sister.`, {
  formula: 'más/menos ... que  ·  tan + adj/adv + como  ·  tanto/a/os/as + noun + como  ·  más de + #',
  hook: 'Shortcut: tan = tiny (pairs with adjectives/adverbs). tanto/a/os/as = big/agreeing (pairs with nouns — or sits bare after verbs!).',
  trap: 'Subtle B2 gem: "no tengo más de 50 dólares" (50 or fewer) vs "no tengo más que 50 dólares" (ONLY 50 dollars — nothing else!).',
  tag: 'agree',
});
P('ad10', 'describe', 'A2', 'el más grande de, mejor, peor, riquísimo', 'Superlatives and absolute -ísimo',
  'Say *the most / the least* with **el/la/los/las + más/menos + adj + de** (use **de**, NOT *en*, for *"in the world/city"*!). Memorize the four irregular twins (**mejor, peor, mayor, menor**). And to shout *"super / SO..."*, glue **-ísimo/-a** right onto the adjective (*riquísimo, buenísimo, lejísimos*)!', `
El Amazonas es el río más largo [de/en/que] Sudamérica.|The Amazon is the longest river in South America.|Superlatives use de — NOT en — for "in a place/group"!
Este es el restaurante [mejor/más bueno] de la ciudad.|This is the best restaurant in the city.|Never say "más bueno" for quality — use mejor!
Ese fue el [peor/más malo] viaje de mi vida.|That was the worst trip of my life.|Use peor (never más malo!).
Mi hermana [mayor/más vieja] vive en Quito.|My older sister lives in Quito.|For age/family rank, Spanish prefers mayor (older) and menor (younger)!
¡Estos tacos están [riquísimos/ricísimos/muy riquísimos]!|These tacos are beyond delicious!|rico → riquísimo (c → qu before í!).
La película estuvo [buenísima/bonísima/más buenísima].|The movie was super good!|Everyday LatAm loves buenísimo/a!
Su casa queda [lejísimos/lejosísimo] del centro.|Her house is super far from downtown!|-ísimo even works on adverbs: lejos → lejísimos, cerca → cerquísima!
Es una persona [amabilísima/amablísima].|She is an extraordinarily kind person.|-ble adjectives change to -bilísimo (amable → amabilísimo)!
Es la montaña más alta [del/en el] mundo.|It's the highest mountain in the world.|de + el = del mundo (never en el mundo!).
¡Qué [carísimo/muy carísimo] está el alquiler!|Rent is insanely expensive!|Never stack "muy" + "-ísimo" — -ísimo already means extremely!
La fila del banco está [larguísima/largísima/largoísima].|The line at the bank is insanely long!|largo → larguísima (g → gu before í to preserve the hard /g/ sound!).
Estoy [felicísimo/felizísimo/felicisimo] con la noticia.|I'm overjoyed with the news!|feliz → felicísimo (z → c before í, keeping the tilde on í!).
! Es el edificio más alto en el país.|Es el edificio más alto del país.|Superlatives use de (del), NOT en!|It is the tallest building in the country.
! Este café es muy riquísimo.|Este café es riquísimo.|Never combine muy with -ísimo — it is redundant!|This coffee is super delicious.
! Él es mi más bueno amigo.|Él es mi mejor amigo.|Irregular comparative/superlative: bueno → mejor (never más bueno for quality).|He is my best friend.
> El agua aquí está riquísima.|The water here is super delicious.`, {
  formula: 'el/la más + adj + de (never en!)  ·  mejor / peor / mayor / menor  ·  adj + -ísimo/a',
  hook: 'Spelling shields strike again: rico → riquísimo (c→qu), largo → larguísimo (g→gu), feliz → felicísimo (z→c)!',
  trap: 'Watch out for mejor/peor: use más bueno only when talking about moral goodness; for quality, food, movies, or friends, ALWAYS say mejor. And never say "muy buenísimo"!',
  tag: 'agree',
});
P('ad11', 'describe', 'A2', 'No veo a nadie · Nunca digo nada', 'Indefinites and mandatory double negatives',
  'In English, two negatives cancel out. In Spanish, **double (and triple!) negatives are mandatory grammar**! Put *no* before the verb and keep *nada, nadie, nunca, jamás, ningún, tampoco* after it — OR put the negative word *before* the verb and drop *no*.', `
No veo [a nadie/a alguien/nadie] en la calle.|I don't see anyone in the street.|Double negative + personal a before nadie!
Nunca digo [nada/algo/ninguno].|I never say anything.|Negative before verb (nunca) drops no, yet keeps nada after!
Ella no vino [tampoco/también/nada].|She didn't come either.|Negative counterpart of también is tampoco!
[Nadie/Alguien] contestó la puerta.|Nobody answered the door.|Nadie before verb → NO "no" needed!
No quiero café [ni/o/y] té.|I don't want coffee or tea.|ni = neither/nor in negative sentences!
No tengo [ningún/algún/ninguno] problema con eso.|I don't have any problem with that.|ninguno → ningún before masc. sg. problema!
¿Hay [alguien/nadie] en casa?|Is anyone home?|Questions use affirmative alguien/algo.
No comió [nada/algo] en todo el día.|He didn't eat anything all day.|no + verb + nada (mandatory double negative!).
[Jamás/Siempre] olvidaré ese viaje a Perú.|I will never forget that trip to Peru.|jamás = strong nunca!
¿No trajiste [ninguna/alguna/ningún] chaqueta?|Didn't you bring any jacket?|ninguna matches fem. sg. chaqueta.
Ella no sabe [nada/algo] de música.|She doesn't know anything about music.|no + nada.
! No quiero algo para comer.|No quiero nada para comer.|After a negative verb, algo MUST flip to nada (double negative is mandatory!).|I don't want anything to eat.
! A mí no me gusta también.|A mí no me gusta tampoco.|Negative "either/neither" is tampoco, never también!|I don't like it either.
! Nunca no llego tarde.|Nunca llego tarde.|When a negative word (nunca, nadie, nada) sits BEFORE the verb, drop no!|I never arrive late.
! No conozco nadie en Bogotá.|No conozco a nadie en Bogotá.|Nadie is a person (direct object), so it requires the personal a!|I don't know anyone in Bogotá.
> No veo a nadie aquí.|I don't see anyone here.`, {
  formula: 'no + VERB + nada / nadie / nunca / ningún / tampoco  OR  nunca/nadie + VERB (no "no"!)',
  hook: 'Think of Spanish as painting the sentence negative: once "no" turns the lights off, every indefinite word flips dark too (algo→nada, alguien→nadie, siempre→nunca, también→tampoco)!',
  trap: 'Two classic slip-ups: (1) Saying "Nunca no voy" (if nunca goes first, drop no!). (2) Saying "No conozco nadie" (forgot personal a before nadie!).',
  tag: 'agree',
});
