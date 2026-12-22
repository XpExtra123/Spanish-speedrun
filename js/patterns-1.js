// Pattern content (part 1 of 3): Decoder, Gender, Plurals, Present & Modal Verbs.
// Each pattern is P(id, world, level, teaser, title, rule, lines, extra).
// extra may include: { formula, hook, trap, tag, gen, cls, ask, opts, oneway, decoys }
// Line formats (detected automatically):
//   r Lehr*er*|teacher                       gender     (r = der, e = die, s = das) [optional |why]
//   Ich sehe [den/der/dem] Mann.|I see ...   gap        (first option is right)      [optional |why]
//   > Heute gehe ich ins_Kino.|English|alt   build      (_ glues words into one tile, extra fields are also accepted)
//   gehen = gegangen / gegeht|to go          transform  (first is right, the rest are decoys) [optional |why]
//   ! Wrong|Right|Why|English                fix        (spot-the-mistake card)
//   *D*ing|*th*ing                           translate
// *stars* mark the part your eye should catch. The teaser shows until the pattern is cracked.
const WORLDS = [
  ['decode', 'Decoder', 'English and German grew out of one language. Hundreds of words are still the same word underneath, with the sounds shifted.'],
  ['gender', 'Gender', 'der, die or das is mostly written on the end of the word.'],
  ['plural', 'Plurals', 'Five endings, and the shape of the word picks one.'],
  ['verbs', 'Present tense', 'One set of endings, reused by every verb.'],
  ['cases', 'Cases', 'A handful of letters (r, e, s, n, m) carry the whole system.'],
  ['past', 'Past', 'Irregular verbs come in families. Learn the family, not the verb.'],
  ['order', 'Word order', 'Verbs have fixed parking spots.'],
  ['build', 'Word building', 'Long words are short words in a row.'],
  ['num', 'Numbers and time', 'Read the last digit first.'],
  ['adv', 'Advanced', 'Moods, passive, traps, and what makes it sound native.'],
];
const PATTERNS = [];
const P = (id, world, level, teaser, title, rule, lines = '', extra = {}) =>
  PATTERNS.push({ id, world, level, teaser, title, rule, lines: lines.trim().split('\n').map(s => s.trim()).filter(Boolean), ...extra });

/* ---------- Decoder ---------- */
P('th', 'decode', 'A1', 'Ding, Bad, Bruder', 'English th is German d',
  'Each pair is one old word that two languages kept saying for 1,500 years. English held on to *th*, German turned it into *d*. Other letters drifted too, so use the *d* as a clue and guess the word that fits.', `
*D*ing|*th*ing
*D*orn|*th*orn
Ba*d*|ba*th*
Bru*d*er|bro*th*er
Fe*d*er|fea*th*er
*d*ick|*th*ick
*d*ünn|*th*in
*d*rei|*th*ree
Le*d*er|lea*th*er
*d*enken|to *th*ink
*d*anken|to *th*ank
Er*d*e|ear*th*
*D*urst|*th*irst
*D*onner|*th*under
*D*aumen|*th*umb
Pfa*d*|pa*th*
*D*istel|*th*istle
Nor*d*en|nor*th*
bei*d*e|bo*th*`, {
  formula: 'EN th  →  DE d',
  hook: 'Same old word, two accents. Thumb and Daumen both started as something like "thumo": German made th into d and u into au, English added a silent b.',
  trap: 'Three everyday words have t instead: mother = Mutter, father = Vater, weather = Wetter.',
  tag: 'vocab',
});
P('dt', 'decode', 'A1', 'Tag, Tür, trinken', 'English d is German t',
  'English *d* turns up as German *t*. It runs alongside th to d: Tochter, Blut, Wort.', `
*T*ag|*d*ay
*T*ür|*d*oor
*t*rinken|to *d*rink
*T*och*t*er|*d*aughter
Be*tt*|be*d*
Gar*t*en|gar*d*en
kal*t*|col*d*
al*t*|ol*d*
Wor*t*|wor*d*
*t*ief|*d*eep
*T*raum|*d*ream
*T*anz|*d*ance
Blu*t*|bloo*d*
gu*t*|goo*d*
har*t*|har*d*
ro*t*|re*d*
Bro*t*|brea*d*
*T*ropfen|*d*rop
*t*un|to *d*o
un*t*er|un*d*er
lau*t*|lou*d*
brei*t*|broa*d*
rei*t*en|to ri*d*e`, {
  formula: 'EN d  →  DE t / tt',
  hook: 'Imagine saying English words with a crisp tap: day → Tag, cold → kalt, red → rot.',
  trap: 'Don’t confuse German "hart" (hard) with English "heart" (das Herz).',
  tag: 'vocab',
});
P('pf', 'decode', 'A1', 'Apfel, Schiff, offen', 'English p is German pf or f',
  'At the start of a word or after a consonant, *p* becomes *pf*. After a vowel it becomes *f* or *ff*.', `
A*pf*el|a*pp*le
*Pf*e*ff*er|*p*e*pp*er
*Pf*anne|*p*an
*Pf*ei*f*e|*p*i*p*e
*Pf*lanze|*p*lant
Schi*ff*|shi*p*
A*ff*e|a*p*e
o*ff*en|o*p*en
hel*f*en|to hel*p*
schla*f*en|to slee*p*
*Pf*und|*p*ound
ho*ff*en|to ho*p*e
rei*f*|ri*p*e
schar*f*|shar*p*
*Pf*osten|*p*ost
Ku*pf*er|co*pp*er
Sei*f*e|soa*p*
Har*f*e|har*p*
*Pf*lug|*p*lough`, {
  formula: 'EN p  →  DE pf (start) / f, ff (after vowel)',
  hook: 'Pepper = Pfeffer shows both shifts in one word!',
  trap: 'In German, always pronounce the "p" in pf — it is one quick pop into f.',
  tag: 'vocab',
});
P('tz', 'decode', 'A1', 'zehn, Wasser, Katze', 'English t is German z, tz or ss',
  'At the start, *t* becomes *z*. After a vowel it becomes *ss*, *ß* or *tz*.', `
*z*ehn|*t*en
*z*wei|*t*wo
*Z*unge|*t*ongue
Wa*ss*er|wa*t*er
e*ss*en|to ea*t*
be*ss*er|be*tt*er
Fu*ß*|foo*t*
Stra*ß*e|s*t*ree*t*
hei*ß*|ho*t*
Sal*z*|sal*t*
Her*z*|hear*t*
*z*ahm|*t*ame
*Z*inn|*t*in
ha*ss*en|to ha*t*e
verge*ss*en|to forge*t*
wei*ß*|whi*t*e
Ka*tz*e|ca*t*
Ne*tz*|ne*t*
si*tz*en|to si*t*
*z*wölf|*t*welve
schie*ß*en|to shoo*t*
Nu*ss*|nu*t*
la*ss*en|to le*t*
*z*u|*t*o`, {
  formula: 'EN t  →  DE z (start) / ss, ß, tz (middle/end)',
  hook: 'Remember German z always sounds like "ts" in "cats": zwei = tsvai.',
  trap: 'Use ß after long vowels (Straße, Fuß) and ss after short vowels (Wasser, essen).',
  tag: 'vocab',
});
P('kch', 'decode', 'A1', 'Milch, Buch, machen', 'English k is German ch',
  'After a vowel or l/r, English *k* becomes German *ch*.', `
ma*ch*en|to ma*k*e
Bu*ch*|boo*k*
Mil*ch*|mil*k*
bre*ch*en|to brea*k*
Wo*ch*e|wee*k*
su*ch*en|to see*k*
Ko*ch*|coo*k*
spre*ch*en|to spea*k*
Stor*ch*|stor*k*
wa*ch*|awa*k*e
Ku*ch*en|ca*k*e
Ei*ch*e|oa*k*
Ler*ch*e|lar*k*
Jo*ch*|yo*k*e
Be*ch*er|bea*k*er
Zei*ch*en|to*k*en`, {
  formula: 'EN k  →  DE ch (after vowel, l, r)',
  hook: 'Book → Buch, milk → Milch, make → machen: just soften the k into a breathy ch.',
  trap: 'Keep ch soft after i/e/l/r (ich, Milch) and throaty after a/o/u (Buch, machen).',
  tag: 'vocab',
});
P('vb', 'decode', 'A1', 'sieben, geben, halb', 'English v or f is German b',
  'A *v* or *f* in the middle or at the end of an English word is often *b* in German.', `
ha*b*en|to ha*v*e
sie*b*en|se*v*en
ge*b*en|to gi*v*e
le*b*en|to li*v*e
Sil*b*er|sil*v*er
ü*b*er|o*v*er
Fie*b*er|fe*v*er
hal*b*|hal*f*
Gra*b*|gra*v*e
Ra*b*e|ra*v*en
Tau*b*e|do*v*e
A*b*end|e*v*ening
Die*b*|thie*f*
Kal*b*|cal*f*
trei*b*en|to dri*v*e
we*b*en|to wea*v*e
Le*b*er|li*v*er
sel*b*st|sel*f*
lie*b*en|to lo*v*e
tau*b*|dea*f*`, {
  formula: 'EN v / f (mid or end)  →  DE b',
  hook: 'Have → haben, seven → sieben, silver → Silber.',
  trap: 'German b at the very end of a word is pronounced like a crisp p: halb sounds like "halp".',
  tag: 'vocab',
});
P('ghch', 'decode', 'A1', 'Nacht, Licht, acht', 'English gh is German ch',
  'The silent *gh* in English is still pronounced in German, as *ch*.', `
Na*ch*t|ni*gh*t
Li*ch*t|li*gh*t
a*ch*t|ei*gh*t
Ma*ch*t|mi*gh*t
re*ch*t|ri*gh*t
la*ch*en|to lau*gh*
ho*ch*|hi*gh*
dur*ch*|throu*gh*
Flu*ch*t|fli*gh*t (escape)
Si*ch*t|si*gh*t
Na*ch*bar|nei*gh*bour
bra*ch*te|brou*gh*t
da*ch*te|thou*gh*t
Fra*ch*t|frei*gh*t
To*ch*ter|dau*gh*ter`, {
  formula: 'EN silent gh  →  DE pronounced ch',
  hook: 'Whenever English has a weird silent "gh", German still says it!',
  trap: 'Don’t confuse "Flucht" (escape) with "Flug" (airplane flight), though they share a root.',
  tag: 'vocab',
});
P('yg', 'decode', 'A1', 'Weg, gelb, Regen', 'English y or w is German g',
  'Where English wore the sound down to *y*, *w* or *i*, German kept a hard *g*.', `
We*g*|wa*y*
*g*elb|*y*ellow
*G*arn|*y*arn
*g*estern|*y*esterday
sa*g*en|to sa*y*
le*g*en|to la*y*
Au*g*e|e*y*e
Re*g*en|ra*i*n
Na*g*el|na*i*l
Se*g*el|sa*i*l
flie*g*en|to fl*y*
Honi*g*|hone*y*
fol*g*en|to follo*w*
Bo*g*en|bo*w*
bor*g*en|to borro*w*
mor*g*en|tomorro*w*
ei*g*en|o*w*n
hun*g*ri*g*|hungr*y*`, {
  formula: 'EN y / w / i  →  DE g',
  hook: 'Way → Weg, say → sagen, honey → Honig, follow → folgen.',
  trap: 'Notice "morgen" means both "tomorrow" and "morning" (der Morgen).',
  tag: 'vocab',
});
P('sch', 'decode', 'A1', 'Schnee, Schwan, Schwert', 'English s + consonant is German sch',
  'English *sn, sw, sm, sl* become *schn, schw, schm, schl*.', `
*Sch*wan|*s*wan
*Sch*nee|*s*now
*Sch*wein|*s*wine
*sch*wimmen|to *s*wim
*Sch*mied|*s*mith
*Sch*necke|*s*nail
*Sch*leim|*s*lime
*Sch*wester|*s*ister
*sch*melzen|to *s*melt
*sch*wören|to *s*wear
*sch*narchen|to *s*nore
*Sch*litten|*s*led
*Sch*wert|*s*word
*sch*mieren|to *s*mear
*sch*wellen|to *s*well
*Sch*lummer|*s*lumber`, {
  formula: 'EN sn/sw/sm/sl  →  DE schn/schw/schm/schl',
  hook: 'Even "sp" and "st" at the start of a word are pronounced "schp/scht"!',
  trap: 'Never spell "Schport" or "Schtadt" — the extra sch sound is spoken only, written sp/st.',
  tag: 'vocab',
});
P('vow', 'decode', 'A1', 'Haus, Stein, braun', 'au is ou/ow, ei is o/i',
  '*au* matches English ou or ow. *ei* matches o or i, and always sounds like English "eye".', `
H*au*s|h*ou*se
M*au*s|m*ou*se
br*au*n|br*ow*n
s*au*er|s*ou*r
L*au*s|l*ou*se
f*au*l|f*ou*l, lazy
S*au*|s*ow* (pig)
St*ei*n|st*o*ne
all*ei*n|al*o*ne
h*ei*m|h*o*me
G*ei*st|gh*o*st
*Ei*s|*i*ce
m*ei*n|m*i*ne, my
W*ei*n|w*i*ne
*ei*ns|*o*ne
w*ei*t|w*i*de
Schw*ei*ß|sw*ea*t`, {
  formula: 'EN ou/ow → DE au   |   EN o/i → DE ei',
  hook: 'Say the SECOND vowel of "ei" and "ie": ei = "eye", ie = "ee".',
  trap: 'Don’t mix up Wein (wine, "vine") and Wien (Vienna, "veen").',
  tag: 'vocab',
});
P('pron', 'decode', 'A1', 'Wein / Wien, Straße, Spaß', 'Spelling & sound rules: ei, ie, w, v, z, eu, sp/st',
  'German spelling is almost 100% predictable: *ei* = "eye", *ie* = "ee", *w* = "v", *v* = "f", *z* = "ts", *eu/äu* = "oy", and starting *sp/st* = "shp/sht".', `
W*ei*n|sounds like "vine" (wine)
W*ie*n|sounds like "veen" (Vienna)
*W*asser|sounds like "VASS-er" (water)
*V*ater|sounds like "FAH-ter" (father)
*Z*eit|sounds like "tsite" (time)
*Eu*ro|sounds like "OY-roh" (euro)
H*äu*ser|sounds like "HOY-zer" (houses)
*Sp*ort|sounds like "shport" (sport)
*St*adt|sounds like "shtat" (city)
*Sch*ule|sounds like "SHOO-luh" (school)
*J*ahr|sounds like "yahr" (year)
*qu*ellen|kw- sound (to swell)
*ch*emie|soft "sh"-like ch (chemistry)
M*ä*dchen|long open "eh" sound (girl)`, {
  formula: 'ei="eye"  ie="ee"  eu/äu="oy"  w="v"  v="f"  z="ts"',
  hook: 'Remember the golden rule for ei vs ie: say the LAST letter in English ("i" vs "e").',
  trap: 'English speakers instinctively read "w" as English w and "z" as buzzing z. Flip both!',
  tag: 'vocab',
  oneway: 1,
  ask: 'How is it pronounced?',
});
P('lat', 'decode', 'A1', 'Information, Universität, telefonieren', 'International cognates you already know',
  'German borrowed thousands of Latin/French words with predictable endings: *-tion*, *-tät* (-ty), *-ieren* (verbs), *-isch* (-ic/-ish), *-al*, *-ismus* (-ism).', `
Informa*tion*|information
Natio*n*|nation
Universi*tät*|university
Quali*tät*|quality
Reali*tät*|reality
Aktivi*tät*|activity
telefon*ieren*|to phone
diskut*ieren*|to discuss
organiz*ieren*|to organise
kontroll*ieren*|to control
interess*ieren*|to interest
histor*isch*|historical
log*isch*|logical
prakt*isch*|practical
musikal*isch*|musical
sozi*al*|social
glob*al*|global
Optim*ismus*|optimism
Tour*ismus*|tourism
Kapital*ismus*|capitalism`, {
  formula: '-tion (die) · -tät (die) · -ieren (verb) · -isch/-al (adj)',
  hook: 'You instantly unlock 1,000+ German words — and -ieren verbs never take ge- in the past!',
  trap: 'Stress falls on the ending itself: Univer-si-TÄT, telefo-NIE-ren, Infor-ma-TION.',
  tag: 'vocab',
});
P('shift2', 'decode', 'A2', 'hören, grün, König, Brücke', 'Umlaut & vowel-shift cognates',
  'English *ea/ee/i* often corresponds to German *ö/ü*, especially near *r, l, n*. Spotting the consonant skeleton unlocks the meaning.', `
h*ö*ren|to h*ea*r
gr*ü*n|gr*ee*n
K*ö*nig|k*i*ng
Br*ü*cke|br*i*dge
*ö*ffnen|to *o*pen
sch*ö*n|beautiful (cf. *sh*een)
K*ü*che|k*i*tchen
f*ü*llen|to f*i*ll
k*ü*ssen|to k*i*ss
d*ü*nn|th*i*n
gl*ü*cklich|lucky, happy
St*ü*ck|piece (cf. *st*ick)
W*ü*rde|dignity (cf. *w*orth)
M*ü*hle|m*i*ll
f*ü*hlen|to f*ee*l
t*ö*ten|to kill (cf. death)
*Ü*ber|ov*e*r (above)`, {
  formula: 'EN i / ee / ea / o  ↔  DE ü / ö',
  hook: 'Lip-round the English vowel: say "ee" with rounded lips and you get "ü" (grün, fühlen)!',
  trap: 'Umlauts are not decorative — "schon" (already) and "schön" (beautiful) are totally different words.',
  tag: 'vocab',
});
P('false', 'decode', 'A2', 'Gift, bald, Chef', 'False friends',
  'These look English and are not. They are the exceptions to the decoder, so learn them as a set.', `
Gift|poison
bekommen|to get, receive
Handy|mobile phone
Rat|advice
also|so, therefore
bald|soon
fast|almost
Chef|boss
Gymnasium|academic secondary school
sensibel|sensitive
aktuell|current
eventuell|possibly
Mist|manure
Rock|skirt
Art|kind, type
Wand|wall
hell|bright
Brief|letter
brav|well-behaved
spenden|to donate
winken|to wave
Rente|pension
Fabrik|factory
Roman|novel
Note|mark, grade
See|lake
Taste|key, button
wer|who
wo|where
Billion|trillion
Menü|set meal
Kaution|deposit
konsequent|consistent
Dom|cathedral`, {
  formula: 'Looks English ≠ Means English',
  hook: 'Never say "I want to become a coffee" — bekommen means TO GET; werden means to become!',
  trap: 'Mix-ups with "bekommen", "Gift", "sensibel", and "aktuell" are the top false-friend blunders.',
  tag: 'vocab',
  decoys: ['present', 'to become', 'handy', 'rat', 'bold', 'quick', 'cook', 'gym', 'sensible', 'actual', 'eventually', 'fog', 'stone', 'art', 'wand', 'hell', 'short', 'brave', 'to spend', 'to wink', 'rent', 'fabric', 'Roman', 'note', 'sea', 'taste', 'billion', 'menu', 'caution', 'consequence', 'dome'],
});

/* ---------- Gender ---------- */
P('g1', 'gender', 'A1', 'Zeitung, Mädchen, Lehrer', '-ung die, -chen das, -er der',
  '*-ung* is always die. *-chen* is always das, even Mädchen. *-er* for a person or machine that does something is der.', `
e Zeit*ung*|newspaper
s Mäd*chen*|girl
r Lehr*er*|teacher|lehren (to teach) → der Lehrer. Whoever or whatever does the job ends in -er and is der.
e Wohn*ung*|flat
e Üb*ung*|exercise
e Rechn*ung*|bill
e Mein*ung*|opinion
e Hoffn*ung*|hope
e Lös*ung*|solution
s Bröt*chen*|bread roll
s Mär*chen*|fairy tale
s Kanin*chen*|rabbit
s Hähn*chen*|chicken
s Kätz*chen*|kitten
r Fahr*er*|driver|fahren (to drive) → der Fahrer. Whoever or whatever does the job ends in -er and is der.
r Bäck*er*|baker|backen (to bake) → der Bäcker. Whoever or whatever does the job ends in -er and is der.
r Spiel*er*|player|spielen (to play) → der Spieler. Whoever or whatever does the job ends in -er and is der.
r Verkäuf*er*|salesperson|verkaufen (to sell) → der Verkäufer. Whoever or whatever does the job ends in -er and is der.
r Comput*er*|computer|Machines ending in -er are der too, even ones borrowed from English.
r Kelln*er*|waiter|People named by their job with -er are der, like der Lehrer and der Bäcker.
r Druck*er*|printer|drucken (to print) → der Drucker. Whoever or whatever does the job ends in -er and is der.`, {
  formula: '-ung → die  |  -chen → das  |  -er (doer) → der',
  hook: 'Grammar ALWAYS beats biology: -chen makes anything das, so das Mädchen!',
  trap: 'Not every -er is der (e.g. die Mutter, das Fenster) — mainly doers and machines.',
  tag: 'gender',
});
P('g2', 'gender', 'A1', 'Freiheit, Frühling, Vöglein', '-heit and -keit die, -ling der, -lein das',
  '*-heit* and *-keit* turn adjectives into die-nouns (free, freedom). *-ling* is der. *-lein* makes things small, so das, like -chen.', `
e Frei*heit*|freedom
e Gesund*heit*|health
e Krank*heit*|illness
e Schön*heit*|beauty
e Möglich*keit*|possibility
e Einsam*keit*|loneliness
e Geschwindig*keit*|speed
e Schwierig*keit*|difficulty
s Büch*lein*|little book
s Vög*lein*|little bird
s Tisch*lein*|little table
s Männ*lein*|little man
s Kind*lein*|little child
r Früh*ling*|spring
r Schmetter*ling*|butterfly
r Lehr*ling*|apprentice
r Zwil*ling*|twin
r Lieb*ling*|darling
r Flücht*ling*|refugee`, {
  formula: '-heit / -keit → die  |  -ling → der  |  -lein → das',
  hook: '100% reliable suffixes — zero exceptions for -heit, -keit, -ling, or -lein!',
  trap: 'Don’t guess based on meaning ("kingly", "spring"); trust the suffix first.',
  tag: 'gender',
});
P('g3', 'gender', 'A2', 'Nation, Museum, Motor', '-schaft and -ion die, -ment and -um das, -ismus and -or der',
  'Imported words keep a fixed gender: *-ion* die, *-ment* and *-um* das, *-ismus* and *-or* der. Native *-schaft* (English -ship) is die.', `
e Freund*schaft*|friendship
e Mann*schaft*|team
e Gesell*schaft*|society
e Wirt*schaft*|economy
e Nat*ion*|nation
e Informat*ion*|information
e Situat*ion*|situation
e Diskuss*ion*|discussion
s Instru*ment*|instrument
s Doku*ment*|document
s Experi*ment*|experiment
s Parla*ment*|parliament
s Muse*um*|museum
s Zentr*um*|centre
s Dat*um*|date
s Studi*um*|degree course
r Tour*ismus*|tourism
r Optim*ismus*|optimism
r Journal*ismus*|journalism
r Mot*or*|engine
r Dokt*or*|doctor
r Direkt*or*|director
r Aut*or*|author`, {
  formula: '-schaft / -ion → die  |  -ment / -um → das  |  -ismus / -or → der',
  hook: 'Think of Latin neuter -um (das Museum) and masculine -or (der Motor).',
  trap: 'Watch out for "der Moment" (a point in time) vs "das Moment" (physical torque/aspect).',
  tag: 'gender',
});
P('g4', 'gender', 'A2', 'Musik, König, Student', '-tät, -ik, -ur die; -ig, -ent, -ant, -ist der; -nis mostly das',
  '*-tät*, *-ik* and *-ur* are die. People in *-ent*, *-ant*, *-ist* and things in *-ig* are der. *-nis* is usually das (but die Erlaubnis, die Kenntnis).', `
e Universi*tät*|university
e Quali*tät*|quality
e Reali*tät*|reality
e Mus*ik*|music
e Polit*ik*|politics
e Fabr*ik*|factory
e Krit*ik*|criticism
e Nat*ur*|nature|Words ending in -ur are die, like die Natur and die Kultur.
e Kult*ur*|culture|Words ending in -ur are die, like die Natur and die Kultur.
e Temperat*ur*|temperature|Words ending in -ur are die, like die Natur and die Kultur.
e Reparat*ur*|repair|Words ending in -ur are die, like die Natur and die Kultur.
r Hon*ig*|honey
r Kön*ig*|king
r Käf*ig*|cage
r Ess*ig*|vinegar
r Stud*ent*|student
r Präsid*ent*|president
r Pati*ent*|patient
r Elef*ant*|elephant|Words ending in -ant are nearly all der, people or not.
r Diam*ant*|diamond|Words ending in -ant are nearly all der, people or not.
r Poliz*ist*|police officer
r Tour*ist*|tourist
s Ergeb*nis*|result|-nis is usually das. Two common exceptions: die Erlaubnis and die Kenntnis.
s Geheim*nis*|secret|-nis is usually das. Two common exceptions: die Erlaubnis and die Kenntnis.
s Verständ*nis*|understanding|-nis is usually das. Two common exceptions: die Erlaubnis and die Kenntnis.
s Gefäng*nis*|prison|-nis is usually das. Two common exceptions: die Erlaubnis and die Kenntnis.`, {
  formula: '-tät/-ik/-ur → die  |  -ig/-ent/-ant/-ist → der  |  -nis → das*',
  hook: 'Key exception to -nis: die Erlaubnis (permission) and die Kenntnis (knowledge).',
  trap: 'Most -ent/-ant/-ist nouns are also N-declension: den Studenten, dem Polizisten.',
  tag: 'gender',
});
P('g5', 'gender', 'A2', 'Montag, Regen, Schwimmen', 'Days, months, weather der; verb-nouns, metals, colours das; trees, flowers die',
  'Meaning decides here. Time and weather are der. A verb used as a noun is always das. Metals and colours are das. Trees and flowers are nearly all die.', `
r Montag|Monday|All the days of the week are der.
r Freitag|Friday|All the days of the week are der.
r Januar|January|All the months are der.
r August|August|All the months are der.
r Sommer|summer|All four seasons are der.
r Winter|winter|All four seasons are der.
r Regen|rain|Most weather is der: der Regen, der Schnee, der Wind, der Nebel.
r Schnee|snow|Most weather is der: der Regen, der Schnee, der Wind, der Nebel.
r Wind|wind|Most weather is der: der Regen, der Schnee, der Wind, der Nebel.
r Nebel|fog|Most weather is der: der Regen, der Schnee, der Wind, der Nebel.
r Norden|north|All four compass directions are der.
r Süden|south|All four compass directions are der.
s Essen|food, eating|This is the verb essen used as a noun. Verbs used as nouns are always das.
s Leben|life, living|This is the verb leben used as a noun. Verbs used as nouns are always das.
s Schwimmen|swimming|This is the verb schwimmen used as a noun. Verbs used as nouns are always das.
s Lesen|reading|This is the verb lesen used as a noun. Verbs used as nouns are always das.
s Rauchen|smoking|This is the verb rauchen used as a noun. Verbs used as nouns are always das.
s Blau|the colour blue|Colours used as nouns are das.
s Rot|the colour red|Colours used as nouns are das.
s Gold|gold|Most metals are das: das Gold, das Silber, das Eisen.
s Silber|silver|Most metals are das: das Gold, das Silber, das Eisen.
s Eisen|iron|Most metals are das: das Gold, das Silber, das Eisen.
e Rose|rose|Flowers are nearly all die.
e Tulpe|tulip|Flowers are nearly all die.
e Eiche|oak|Trees are nearly all die.
e Tanne|fir tree|Trees are nearly all die.
e Birke|birch|Trees are nearly all die.`, {
  formula: 'time/weather → der  |  verb-nouns/colours/metals → das  |  trees/flowers → die',
  hook: 'Any infinitive with a capital letter is automatically das: das Laufen, das Leben, das Lesen.',
  trap: 'Exception: die Nacht and die Woche are feminine, and das Wetter itself is neuter.',
  tag: 'gender',
});
P('g6', 'gender', 'A1', 'Lampe, Junge, Gemüse', '-e is die, males in -e are der, Ge- is das',
  'A final *-e* means die about nine times in ten. Males ending in -e are der. *Ge-* words are mostly das, even with a final -e. Learn der Käse, der Name, das Auge, das Ende and die Geschichte separately.', `
e Lamp*e*|lamp
r Jung*e*|boy|It ends in -e, but it is a male person, so der.
s *Ge*schenk|present
e Blum*e*|flower
e Straß*e*|street
e Sonn*e*|sun
e Katz*e*|cat
e Schul*e*|school
e Tasch*e*|bag
e Küch*e*|kitchen
e Farb*e*|colour
e Brill*e*|glasses
r Kolleg*e*|colleague|It ends in -e, but it is a male person, so der.
r Löw*e*|lion|It ends in -e, but some animals are der anyway: der Löwe, der Affe, der Hase.
r Aff*e*|ape|It ends in -e, but some animals are der anyway: der Löwe, der Affe, der Hase.
r Neff*e*|nephew|It ends in -e, but it is a male person, so der.
r Nam*e*|name|An exception to learn by heart. Most -e words are die, but it is der Name and der Käse.
r Käs*e*|cheese|An exception to learn by heart. Most -e words are die, but it is der Name and der Käse.
s Aug*e*|eye|An exception to learn by heart. Most -e words are die, but it is das Auge and das Ende.
s End*e*|end|An exception to learn by heart. Most -e words are die, but it is das Auge and das Ende.
s *Ge*bäude|building
s *Ge*tränk|drink
s *Ge*müse|vegetables
s *Ge*spräch|conversation
s *Ge*sicht|face
s *Ge*birge|mountain range
s *Ge*päck|luggage
s *Ge*fühl|feeling
s *Ge*setz|law`, {
  formula: '-e → die (90%)  |  male -e → der  |  Ge- → das',
  hook: 'Notice Ge- beats -e: das Gebäude, das Gemüse, das Gebirge are all das!',
  trap: 'Exceptions to memorize: der Käse, der Name, das Auge, das Ende, die Geschichte.',
  tag: 'gender',
});
P('g7', 'gender', 'B1', 'Lauf, Fahrt, Sprung', 'Bare verb stem der, verb stem + t die',
  'Cut a verb down to its stem and you get a der-noun: laufen, der Lauf. Add a *-t* and it flips to die: fahren, die Fahrt. Main exception: das Spiel.', `
r Lauf|run (laufen)|laufen → der Lauf. A verb cut down to its stem is der.
r Gang|walk, corridor (gehen)|gehen → der Gang. A verb cut down to its stem is der.
r Schlaf|sleep (schlafen)|schlafen → der Schlaf. A verb cut down to its stem is der.
r Fall|fall, case (fallen)|fallen → der Fall. A verb cut down to its stem is der.
r Anfang|beginning (anfangen)|anfangen → der Anfang. A verb cut down to its stem is der.
r Beginn|start (beginnen)|beginnen → der Beginn. A verb cut down to its stem is der.
r Besuch|visit (besuchen)|besuchen → der Besuch. A verb cut down to its stem is der.
r Kauf|purchase (kaufen)|kaufen → der Kauf. A verb cut down to its stem is der.
r Schlag|blow (schlagen)|schlagen → der Schlag. A verb cut down to its stem is der.
r Sprung|jump (springen)|springen → der Sprung. A verb cut down to its stem is der.
r Tanz|dance (tanzen)|tanzen → der Tanz. A verb cut down to its stem is der.
r Flug|flight (fliegen)|fliegen → der Flug. A verb cut down to its stem is der.
r Ruf|call (rufen)|rufen → der Ruf. A verb cut down to its stem is der.
e Fahr*t*|journey (fahren)|fahren → die Fahrt. A verb stem with -t added is die.
e Schrif*t*|writing (schreiben)|schreiben → die Schrift. A verb stem with -t added is die.
e Sich*t*|view (sehen)|sehen → die Sicht. A verb stem with -t added is die.
e Fluch*t*|escape (fliehen)|fliehen → die Flucht. A verb stem with -t added is die.
e Ta*t*|deed (tun)|tun → die Tat. A verb stem with -t added is die.
e Ankunf*t*|arrival (ankommen)|ankommen → die Ankunft. A verb stem with -t added is die.
e Schlach*t*|battle (schlagen)|schlagen → die Schlacht. A verb stem with -t added is die.
e Las*t*|load (laden)|laden → die Last. A verb stem with -t added is die.
e Nah*t*|seam (nähen)|nähen → die Naht. A verb stem with -t added is die.`, {
  formula: 'bare verb stem → der  |  verb stem + -t → die',
  hook: 'Pair them up: gehen → der Gang, fahren → die Fahrt, fliegen → der Flug.',
  trap: 'Watch out for "das Spiel" (game) and "das Lied" (song) — they stay das.',
  tag: 'gender',
});
P('g8', 'gender', 'A2', 'Handschuh, Krankenhaus, Haustür', 'A compound takes the gender of its last word',
  'Only the *last* part counts. das Haus + die Tür = die Haustür.', `
s Kranken*haus*|hospital|The last part decides. das Haus, so das Krankenhaus.
r Hand*schuh*|glove|The last part decides. der Schuh, so der Handschuh.
e Sonnen*brille*|sunglasses|The last part decides. die Brille, so die Sonnenbrille.
s Wörter*buch*|dictionary|The last part decides. das Buch, so das Wörterbuch.
r Kühl*schrank*|fridge|The last part decides. der Schrank, so der Kühlschrank.
e Haus*tür*|front door|The last part decides. die Tür, so die Haustür.
r Regen*schirm*|umbrella|The last part decides. der Schirm, so der Regenschirm.
e Tages*zeitung*|daily paper|The last part decides. die Zeitung, so die Tageszeitung.
s Fahr*rad*|bicycle|The last part decides. das Rad, so das Fahrrad.
r Fuß*ball*|football|The last part decides. der Ball, so der Fußball.
e Zahn*bürste*|toothbrush|The last part decides. die Bürste, so die Zahnbürste.
s Schlaf*zimmer*|bedroom|The last part decides. das Zimmer, so das Schlafzimmer.
r Apfel*saft*|apple juice|The last part decides. der Saft, so der Apfelsaft.
e Straßen*bahn*|tram|The last part decides. die Bahn, so die Straßenbahn.
r Bahn*hof*|station|The last part decides. der Hof, so der Bahnhof.
e Post*karte*|postcard|The last part decides. die Karte, so die Postkarte.
s Haus*tier*|pet|The last part decides. das Tier, so das Haustier.
r Geburts*tag*|birthday|The last part decides. der Tag, so der Geburtstag.`, {
  formula: 'A + B  →  gender of B (ALWAYS the last word)',
  hook: 'No matter how long a German word is, jump straight to the right end to find der/die/das!',
  trap: 'Don’t let the first word distract you: die Haus*tür* is die even though das Haus is das.',
  tag: 'gender',
});
P('g9', 'gender', 'A1', 'Ärztin, Köchin, Kollegin', 'Female professions add -in (and often an umlaut)',
  'To make a person/profession noun feminine, add *-in* (plural *-innen*). Short words with a/o/u often gain an umlaut: der Arzt → die *Ä*rzt*in*.', `
e Ärzt*in*|female doctor
e Köch*in*|female cook
e Lehrer*in*|female teacher
e Bäcker*in*|female baker
e Fahr*erin*|female driver
e Student*in*|female student
e Polizist*in*|female police officer
e Anwält*in*|female lawyer
e Kolleg*in*|female colleague
e Nachbar*in*|female neighbour
e Freund*in*|female friend, girlfriend
e Kund*in*|female customer
e Bäuer*in*|female farmer
e Verkäufer*in*|female salesperson
e Sänger*in*|female singer
e Kellner*in*|female waiter`, {
  formula: 'der X  →  die X-in  (plural: die X-innen)',
  hook: 'Words ending in -e drop it first: der Kollege → die Kollegin.',
  trap: 'Plural always doubles the n: die Ärztinnen (NOT Ärztinen)!',
  tag: 'gender',
});
P('g10', 'gender', 'A2', 'BMW, Rhein, Titanic, Café', 'Semantic groups II: drinks, cars, mountains der; ships, numbers die; cafés, young animals das',
  'Alcoholic drinks (except das Bier), car brands, mountains and rivers in Europe are mostly *der*. Ships, motorbikes and numbers as nouns are *die*. Hotels, cafés, letters and baby animals are *das*.', `
r Wein|wine|Alcoholic drinks are der, except das Bier.
r Sekt|sparkling wine|Alcoholic drinks are der, except das Bier.
r Gin|gin|Alcoholic drinks are der, except das Bier.
r Mercedes|Mercedes car|Car brands are der.
r Audi|Audi car|Car brands are der.
r Rhein|Rhine river|Some big rivers are der, like der Rhein and der Main. Others are die, like die Elbe and die Donau.
r Brocken|Brocken mountain|Mountains are mostly der.
r Mount Everest|Mount Everest|Mountains are mostly der.
e Titanic|Titanic ship|Ships are die.
e Ducati|Ducati motorbike|Motorbike brands are die.
e Eins|the number one|Numbers used as nouns are die.
e Null|the number zero|Numbers used as nouns are die.
e Million|million|Numbers used as nouns are die.
s Café|café|Cafés, cinemas and hotels are das.
s Kino|cinema|Cafés, cinemas and hotels are das.
s Hotel|hotel|Cafés, cinemas and hotels are das.
s A|the letter A|Letters of the alphabet are das.
s Lamm|lamb|Baby animals are das.
s Kalb|calf|Baby animals are das.
s Fohlen|foal|Baby animals are das.
s Bier|beer (exception!)|The exception. Other alcoholic drinks are der, but beer is das.`, {
  formula: 'drinks/cars → der  |  ships/numbers → die  |  cafés/young → das',
  hook: 'Famous exception: *das* Bier, while almost every other drink (der Wein, der Kaffee, der Tee, der Saft) is der!',
  trap: 'European rivers vary slightly (die Elbe, die Donau), though most major ones like der Rhein and der Main are der.',
  tag: 'gender',
});
P('g11', 'gender', 'B2', 'der See / die See, der Schild / das Schild', 'Gender twins: one spelling, two meanings',
  'A handful of German nouns change meaning completely when you change der, die or das. Always learn the article glued to the meaning.', `
[Der/Die/Das] See in Bayern ist tief.|The lake in Bavaria is deep.|der See = lake; die See = open sea
[Die/Der/Das] See ist heute sehr ruhig.|The sea is very calm today.|die See = open sea; der See = lake
[Der/Das/Die] Schild schützt den Ritter.|The shield protects the knight.|der Schild = shield; das Schild = sign
Bitte lesen Sie [das/der/die] Schild an der Tür!|Please read the sign on the door!|das Schild = sign; der Schild = shield
[Der/Das/Die] Leiter der Firma kommt gleich.|The manager of the company is coming right away.|der Leiter = leader/manager; die Leiter = ladder
Hol bitte [die/der/das] Leiter aus dem Keller!|Please fetch the ladder from the cellar!|die Leiter = ladder; der Leiter = manager
[Der/Das/Die] Band hat 500 Seiten.|The volume (book) has 500 pages.|der Band = volume; das Band = ribbon; die Band = music band
[Das/Der/Die] Band um das Geschenk ist rot.|The ribbon around the present is red.|das Band = ribbon/tape
[Die/Der/Das] Band spielt am Freitag live.|The music band is playing live on Friday.|die Band = music band
[Der/Das/Die] Tor stand allein vor dem Haus.|The fool stood alone in front of the house.|der Tor = fool; das Tor = gate/goal
Der Spieler schießt [das/der/die] Tor.|The player scores the goal.|das Tor = gate/goal; der Tor = fool
[Das/Der/Die] Gehalt ist sehr gut.|The salary is very good.|das Gehalt = salary; der Gehalt = content/percentage
[Die/Das/Der] Steuer ist dieses Jahr gestiegen.|The tax rose this year.|die Steuer = tax; das Steuer = steering wheel
Er drehte [das/der/die] Steuer nach links.|He turned the steering wheel to the left.|das Steuer = steering wheel
[Das/Der/Die] Messer liegt auf dem Tisch.|The knife is lying on the table.|das Messer = knife; der Messer = gauge/meter`, {
  formula: 'der/die/das + SAME word  =  different meaning',
  hook: 'Top three to know first: der See (lake) vs die See (sea), der Leiter (boss) vs die Leiter (ladder), das Steuer (wheel) vs die Steuer (tax).',
  trap: 'Don’t guess — context in the sentence always reveals which twin it is!',
  tag: 'gender',
});

/* ---------- Plurals ---------- */
P('p1', 'plural', 'A1', 'Lampen, Lehrer, Autos', 'die-words add -(e)n; -er, -el, -chen stay put; foreign words add -s',
  'Feminine nouns almost always take *-n* or *-en*. Nouns ending in -er, -el, -en, -chen often do not change. Words ending in a full vowel (a, i, o, u, y) take *-s*.', `
die Lampe = Lampe*n*|lamp
der Lehrer = Lehrer|teacher
das Auto = Auto*s*|car
die Blume = Blume*n*|flower
die Zeitung = Zeitung*en*|newspaper
die Frau = Frau*en*|woman
die Katze = Katze*n*|cat
die Wohnung = Wohnung*en*|flat
die Uhr = Uhr*en*|clock
die Schule = Schule*n*|school
die Tür = Tür*en*|door
der Computer = Computer|computer
das Mädchen = Mädchen|girl
das Zimmer = Zimmer|room
das Fenster = Fenster|window
der Löffel = Löffel|spoon
der Kuchen = Kuchen|cake
das Foto = Foto*s*|photo
das Hotel = Hotel*s*|hotel
die Kamera = Kamera*s*|camera
das Baby = Baby*s*|baby
das Sofa = Sofa*s*|sofa`, {
  ask: 'Make it plural', opts: 'plural',
  formula: 'die → -(e)n  |  -er/-el/-en/-chen → Ø  |  -a/-i/-o/-u/-y → -s',
  hook: 'The article always becomes *die* in the plural — even for der/das words!',
  trap: 'Don’t add English -s to native German words (NOT *der Hunds, *das Buchs).',
  tag: 'plural',
});
P('p2', 'plural', 'A1', 'Hunde, Bäume, Häuser', 'Short der-words add -e, short das-words add umlaut + -er',
  'One-syllable der-words take *-e*, often with an umlaut. Many one-syllable das-words take *-er*, with an umlaut if the vowel can carry one.', `
der Hund = Hund*e*|dog
das Haus = H*ä*us*er*|house
der Tag = Tag*e*|day
der Tisch = Tisch*e*|table
der Freund = Freund*e*|friend
der Berg = Berg*e*|mountain
der Baum = B*ä*um*e*|tree
der Stuhl = St*ü*hl*e*|chair
der Zug = Z*ü*g*e*|train
der Schrank = Schr*ä*nk*e*|cupboard
der Kopf = K*ö*pf*e*|head
der Ball = B*ä*ll*e*|ball
das Buch = B*ü*ch*er*|book
das Kind = Kind*er*|child
das Glas = Gl*ä*s*er*|glass
das Dorf = D*ö*rf*er*|village
das Land = L*ä*nd*er*|country
das Bild = Bild*er*|picture
das Ei = Ei*er*|egg
das Dach = D*ä*ch*er*|roof`, {
  ask: 'Make it plural', opts: 'plural',
  formula: '1-syllable der → (¨)-e  |  1-syllable das → (¨)-er',
  hook: 'Picture: die *Bäume* (der), die *Häuser* (das).',
  trap: 'Watch out for "der Mann → die Männer" — one of the few der-words taking ¨-er.',
  tag: 'plural',
});
P('p3', 'plural', 'A2', 'Mütter, Ärztinnen, Museen', 'Umlaut only; -in doubles to -innen; -um swaps to -en',
  'Some -er, -el, -en nouns change only the vowel. Female *-in* becomes *-innen*, *-nis* becomes *-nisse*, *-um* is replaced by *-en*.', `
die Mutter = M*ü*tter|mother
der Vater = V*ä*ter|father
der Bruder = Br*ü*der|brother
der Apfel = *Ä*pfel|apple
der Garten = G*ä*rten|garden
der Vogel = V*ö*gel|bird
der Mantel = M*ä*ntel|coat
die Tochter = T*ö*chter|daughter
die Ärztin = Ärztin*nen* / Ärztins / Ärztinen / Ärztin|female doctor
die Lehrerin = Lehrerin*nen* / Lehrerins / Lehrerinen / Lehrerine|female teacher
die Freundin = Freundin*nen* / Freundins / Freundinen / Freundine|female friend
das Ergebnis = Ergebnis*se* / Ergebnisen / Ergebnise / Ergebnis|result
das Geheimnis = Geheimnis*se* / Geheimnisen / Geheimnise / Geheimnis|secret
das Museum = Muse*en* / Museums / Museume / Musea|museum
das Zentrum = Zentr*en* / Zentrums / Zentrume / Zentra|centre
das Studium = Studi*en* / Studiums / Studiume / Studia|degree course
die Firma = Firm*en* / Firmas / Firma / Firmae|company`, {
  ask: 'Make it plural', opts: 'plural',
  formula: '-in → -innen  |  -nis → -nisse  |  -um/-a → -en',
  hook: 'Double the consonant before -e/-en to keep the short vowel sound: Ärztin*nen*, Ergebnis*se*.',
  trap: 'Never say ~~das Museums~~ as a plural — replace -um cleanly: die Museen.',
  tag: 'plural',
});
P('p4', 'plural', 'B1', 'Themen, Konten, Praktika, Prinzipien', 'Irregular Latin & Greek plurals',
  'Academic and borrowed words keep special plural endings: *-a → -en* (Thema), *-o → -en* (Konto), *-um → -a* (Praktikum), *-ip/-ial → -ien* (Prinzip), *-us → -us / -en*.', `
das Thema = Them*en* / Themas / Theme / Themä|topic
das Konto = Kont*en* / Kontos / Konte / Konto|bank account
das Praktikum = Praktik*a* / Praktikums / Praktikume / Praktike|internship
das Visum = Vis*a* / Visums / Visume / Visen|visa
das Prinzip = Prinzip*ien* / Prinzips / Prinzipe / Prinzipen|principle
das Material = Material*ien* / Materials / Materiale / Materialen|material
der Atlas = Atlant*en* / Atlasse / Atlas / Atlasse|atlas
der Status = Status / Statusse / Statuten / Stati|status
das Risiko = Risik*en* / Risikos / Risike / Risiko|risk
das Schema = Schem*ata* / Schemas / Scheme / Schemten|scheme, diagram
der Rhythmus = Rhythm*en* / Rhythmuse / Rhythmus / Rhythmüsse|rhythm
das Kriterium = Kriteri*en* / Kriteriums / Kriteriume / Kriterien|criterion
das Stadium = Stadi*en* / Stadiums / Stadiume / Stadia|stage, phase`, {
  ask: 'Make it plural', opts: 'plural',
  formula: '-ma/-o → -en  |  -um → -a/-en  |  -ip/-ial → -ien',
  hook: 'Think of English: criterion → criteria = das Kriterium → die Kriterien.',
  trap: 'In spoken German you may hear "Praktikums", but in formal German it is always die Praktika.',
  tag: 'plural',
});
P('p5', 'plural', 'A2', 'mit den Kindern, zu den Hotels', 'Dative plural adds -n to the noun (unless it ends in -n or -s)',
  'In the dative plural, the article becomes *den* AND the noun adds *-n* — unless the plural already ends in *-n* (die Frauen → den Frauen) or *-s* (die Autos → den Autos).', '', {
  gen: 'dativePl',
  formula: 'dat. pl.  =  den + Noun-n  (skip -n if already -n / -s)',
  hook: 'Picture: *mit den Kinder**n***, *bei den Freunde**n***, but *mit den Autos*.',
  trap: 'Forgetting the trailing -n in dative plural (saying ~~mit den Kinder~~) is a classic slip!',
  tag: 'plural',
});

/* ---------- Present & Modal Verbs ---------- */
P('v1', 'verbs', 'A1', 'ich mache, du machst', 'Regular endings: -e, -st, -t, -en, -t, -en',
  'ich *-e*, du *-st*, er/sie/es *-t*, wir *-en*, ihr *-t*, sie/Sie *-en*. Stems ending in t or d slip in an extra e: du arbeit*est*.', '', {
  gen: 'regular',
  formula: 'ich -e · du -st · er -t · wir -en · ihr -t · sie -en',
  hook: 'E-ST-T-EN-T-EN: just memorize the four letters e, st, t, en.',
  trap: 'Stems ending in -s/-ß/-z drop the s in du: du tanzt, du heißt (NOT ~~heißst~~).',
  tag: 'verb',
});
P('v2', 'verbs', 'A1', 'ich bin, du hast', 'sein, haben, werden',
  'The three helpers. haben and werden lose their b or d with du and er (du ha*st*, er wir*d*). sein you simply learn: bin, bist, ist, sind, seid, sind.', `
Ich [bin/bist/ist/sind] müde.|I am tired.
Du [bist/bin/ist/seid] nett.|You are nice.
Er [ist/bist/sind/bin] Arzt.|He is a doctor.
Wir [sind/seid/ist/bin] zu Hause.|We are at home.
Ihr [seid/sind/ist/bist] spät.|You (all) are late.
Die Kinder [sind/ist/seid/bist] im Garten.|The children are in the garden.
Ich [habe/hat/hast/haben] Hunger.|I am hungry.
Du [hast/habe/hat/habt] recht.|You are right.
Sie [hat/hast/habe/habt] einen Hund.|She has a dog.
Wir [haben/habt/hat/habe] Zeit.|We have time.
Ihr [habt/haben/hat/hast] Glück.|You (all) are lucky.
Ich [werde/wird/wirst/werdet] krank.|I am getting ill.
Du [wirst/wird/werde/werden] groß.|You are getting tall.
Es [wird/wirst/werde/werdet] dunkel.|It is getting dark.
Ihr [werdet/werden/wird/wirst] alt.|You (all) are getting old.`, {
  formula: 'sein: bin/bist/ist/sind/seid/sind  |  haben: hast/hat  |  werden: wirst/wird',
  hook: 'These three verbs appear in nearly half of all German sentences — instant high leverage.',
  trap: 'Notice "ihr seid" ends in -d, while "wir/sie sind" ends in -d too — never mix up "seid" (are) and "seit" (since).',
  tag: 'verb',
});
P('v3', 'verbs', 'A1', 'er schläft, du sprichst', 'du and er change the vowel: a to ä, e to i or ie',
  'Only du and er/sie/es change. *a* becomes *ä*, short *e* becomes *i*, long *e* becomes *ie*. wir, ihr and sie stay normal.', '', {
  gen: 'stem',
  formula: 'du/er only:  a → ä   |   e → i / ie   (ihr stays regular!)',
  hook: 'The "boot" pattern: ich is normal, du & er change, wir/ihr/sie stay completely normal.',
  trap: 'Never change the vowel for *ihr*: it is *ihr sprecht* and *ihr fahrt*, NOT *spricht/*fährt.',
  tag: 'verb',
});
P('v4', 'verbs', 'A1', 'ich kann, er muss', 'Modal verbs: ich and er are identical, with no ending',
  'For modals the ich and er forms match and have no -e or -t: ich *kann*, er *kann*. The plural goes back to the infinitive vowel: wir *können*.', `
Ich [kann/könne/können/kannst] schwimmen.|I can swim.
Er [kann/kannt/können/kannst] gut kochen.|He can cook well.
Wir [können/kannen/kann/könnt] heute kommen.|We can come today.
Du [musst/muss/müsst/müssen] jetzt gehen.|You have to go now.
Sie [muss/musst/müsst/müsse] viel arbeiten.|She has to work a lot.
Ihr [müsst/musst/müssen/muss] leise sein.|You (all) must be quiet.
Ich [will/wolle/willst/wollen] schlafen.|I want to sleep.
Er [will/willt/willst/wollen] nach Berlin.|He wants to go to Berlin.
Wir [wollen/willen/will/wollt] tanzen.|We want to dance.
Hier [darf/darft/dürfen/darfst] man nicht rauchen.|You may not smoke here.
Du [darfst/darf/dürft/dürfen] mitkommen.|You are allowed to come along.
Was [soll/sollt/solle/sollen] ich machen?|What should I do?
Ihr [sollt/soll/sollen/sollst] warten.|You (all) are supposed to wait.
Ich [möchte/möchtet/möchtest/möchten] einen Kaffee.|I would like a coffee.
Er [möchte/möchtet/möchtest/möchten] zahlen.|He would like to pay.
Ich [mag/möge/mögt/mögen] Pizza.|I like pizza.
Du [weißt/weiß/wisst/wissen] es.|You know it.
Er [weiß/weißt/wisst/wissen] alles.|He knows everything.`, {
  formula: 'ich = er (no -e, no -t)   |   wir/ihr/sie keep the umlaut',
  hook: 'wissen joins the same club: ich weiß, er weiß, wir wissen!',
  trap: 'Never say "muss nicht" to mean "must not" — "nicht müssen" means "don’t have to"; use "nicht dürfen" for forbidden.',
  tag: 'verb',
});
P('v5', 'verbs', 'A1', 'Ich stehe auf', 'Separable prefixes jump to the end',
  'The stressed prefix snaps off and goes to the very end: *aufstehen*, Ich stehe um sieben *auf*.', `
Ich stehe um sieben Uhr [auf/zu/aus/ein].|I get up at seven.
Der Zug kommt um acht [an/auf/aus/zu].|The train arrives at eight.
Kommst du heute Abend [mit/auf/zu/ab]?|Are you coming along tonight?
Mach bitte die Tür [zu/mit/vor/ab].|Please close the door.
Er ruft seine Mutter [an/zu/auf/mit].|He calls his mother.
Wir kaufen im Supermarkt [ein/auf/zu/ab].|We shop at the supermarket.
Der Film fängt gleich [an/auf/aus/ein].|The film is about to start.
Sie sieht jeden Abend [fern/weit/zu/auf].|She watches TV every evening.
Mach das Licht [aus/mit/vor/an]! Ich will schlafen.|Turn off the light! I want to sleep.
Wann kommst du [zurück/hinter/rück/nach]?|When are you coming back?
> Ich stehe um_sieben_Uhr auf.|I get up at seven.
> Er ruft seine_Mutter an.|He calls his mother.
> Wir kaufen heute im_Supermarkt ein.|We are shopping at the supermarket today.
> Der_Zug fährt um_neun ab.|The train leaves at nine.
> Ich nehme meinen_Bruder mit.|I am taking my brother along.
> Sie macht das_Fenster auf.|She opens the window.`, {
  formula: 'Subject + [Verb stem] + … + [PREFIX].',
  hook: 'Think of the prefix as a Velcro tag — when the verb is conjugated, the prefix jumps to the end.',
  trap: 'In a *weil/dass* clause, the prefix glues RIGHT BACK on: ..., weil ich um sieben *aufstehe*.',
  tag: 'verb',
});
P('v6', 'verbs', 'A2', 'Komm! Iss! Seid leise!', 'Commands: du drops -st, ihr keeps -t',
  'Take the du form and cut *-st*: du kommst, *Komm!* The e to i change stays (*Iss!*), but ä goes back to a (*Fahr!*). Formal adds Sie: Kommen Sie!', `
du kommst = Komm! / Kommst! / Kommt! / Kömm!|Come!
du gehst = Geh! / Gehst! / Geht! / Gehest!|Go!
du isst = Iss! / Ess! / Isst! / Esse!|Eat!
du nimmst = Nimm! / Nehm! / Nimmst! / Nehme!|Take!
du sprichst = Sprich! / Sprech! / Sprichst! / Spreche!|Speak!
du gibst = Gib! / Geb! / Gibst! / Gebe!|Give!
du liest = Lies! / Les! / Liest! / Lese!|Read!
du fährst = Fahr! / Fähr! / Fährst! / Fährt!|Drive!
du schläfst = Schlaf! / Schläf! / Schläfst! / Schläft!|Sleep!
du läufst = Lauf! / Läuf! / Läufst! / Läuft!|Run!
du bist = Sei! / Bist! / Bin! / Seid!|Be!
ihr kommt = Kommt! / Komm! / Kommst! / Kömmt!|Come! (you all)
ihr lest = Lest! / Lies! / Liest! / Les!|Read! (you all)
ihr seid = Seid! / Sei! / Sind! / Bist!|Be! (you all)
Sie warten = Warten Sie! / Warte Sie! / Wartet Sie! / Sie warten!|Wait! (formal)
Sie sind = Seien Sie! / Sind Sie! / Sein Sie! / Seid Sie!|Be! (formal)`, {
  ask: 'Turn it into a command',
  formula: 'du: drop -st (and drop ¨)  |  ihr: keep -t  |  Sie: Verb + Sie',
  hook: 'Three weird commands to keep: Sei! (be, du), Seid! (be, ihr), Seien Sie! (be, formal).',
  trap: 'e → i stays in commands (Sprich! Nimm! Gib!), while a → ä disappears (Fahr! Schlaf!).',
  tag: 'verb',
});
P('v7', 'verbs', 'B1', 'übersetzen vs über·setzen', 'Dual prefixes: separable (literal) vs inseparable (figurative)',
  'A few prefixes (*durch-, über-, um-, unter-, wieder-*) split when stressed (literal action) and stay glued when unstressed (abstract/figurative meaning).', `
Er [übersetzt/setzt über] das Buch ins Deutsche.|He is translating the book into German.|unstressed = figurative (translate)
Die Fähre [setzt/übersetzt] uns über den Fluss [über/].|The ferry takes us across the river.|stressed = literal (cross over)
Der Mann [fährt/umfährt] den Stau.|The man drives around the traffic jam.|inseparable umfahren = go around
Pass auf! Er [fährt/umfährt] fast das Schild [um/].|Watch out! He almost knocks the sign over.|separable um·fahren = run over
Wir [wiederholen/holen wieder] die Übung.|We are repeating the exercise.|inseparable = repeat
Hol den Ball bitte [wieder/wiederholt]!|Please fetch the ball back!|separable = fetch back
Er [umarmt/armt um] seine Mutter.|He hugs his mother.|inseparable umarmen = hug
Sie [zieht/umzieht] nächste Woche [um/].|She is moving house next week.|separable um·ziehen = move house
Das Auto [durchfährt/fährt durch] den Tunnel.|The car drives through the tunnel.|inseparable = drive through
Wir [fahren/durchfahren] die ganze Nacht [durch/].|We drive straight through the night.|separable = continue without stopping`, {
  formula: 'stressed prefix = splits (literal)   |   unstressed = glued (abstract)',
  hook: 'Compare *UM*·fahren (knock over, literal) vs um*FAH*ren (drive around a jam).',
  trap: 'Meaning completely flips! Always listen to which syllable carries the stress.',
  tag: 'verb',
});
P('v8', 'verbs', 'A2', 'Ich werde kommen', 'Future: werden + infinitive at the end',
  'For the future, put *werden* in slot 2 and the infinitive at the very end. In everyday speech, present tense + a time word (*Morgen fahre ich*) is even more common.', `
Ich [werde/will/bin] morgen nach Berlin fahren.|I will go to Berlin tomorrow.
Wir [werden/wollen/sind] das Problem lösen.|We will solve the problem.
Es [wird/ist/hat] heute Abend regnen.|It will rain this evening.
Du [wirst/wirrst/bist] es bald verstehen.|You will understand it soon.
Wann [werden/sind/haben] sie ankommen?|When will they arrive?
Ihr [werdet/seid/habt] viel Spaß haben.|You (all) will have a lot of fun.
> Ich werde dich morgen anrufen.|I will call you tomorrow.
> Er wird nächste_Woche in_Wien arbeiten.|He will work in Vienna next week.
> Es wird bald schneien.|It will snow soon.
> Wir werden das später machen.|We will do that later.`, {
  formula: 'werden (slot 2) + … + infinitive (END)',
  hook: 'werden + infinitive can also mean a present guess: "Er wird krank sein" = He is probably ill.',
  trap: 'Never say ~~Ich will fahren~~ to mean "I will go" — *wollen* means *want to*, not future!',
  tag: 'verb',
});
P('v9', 'verbs', 'B1', 'Ich lasse mein Auto reparieren', 'lassen: let, leave behind, or have something done',
  '*lassen* + infinitive means either *let someone do something* OR *have something done by someone else*. Alone, it means *leave behind*.', `
Ich [lasse/mache/gebe] mein Auto reparieren.|I am having my car repaired.
Sie [lässt/lasst/lasse] ihre Haare schneiden.|She is getting her hair cut.
[Lass/Lässt/Lasse] mich in Ruhe!|Leave me alone!
Er [lässt/lasst/liegt] die Tür offen.|He leaves the door open.
Wir [lassen/haben/sind] das Fahrrad hier stehen.|We leave the bike standing here.
Der Lehrer [lässt/läst/macht] uns früher gehen.|The teacher lets us leave early.
Ich habe mein Handy zu Hause [gelassen/gelesen/ge lassen].|I left my phone at home.
Das [lässt/macht/wird] sich leicht lösen.|That can easily be solved.`, {
  formula: 'lassen (slot 2) + [obj] + infinitive (END)',
  hook: 'Two super handy idioms: *sich lassen* (= can be done) and *Lass mal!* (= never mind / leave it).',
  trap: 'In *er lässt*, the vowel shifts a → ä (just like fahren → fährt)!',
  tag: 'verb',
});
P('v10', 'verbs', 'B2', 'Er muss krank sein, Er soll reich sein', 'Subjective modals: probability, guesswork and rumour',
  'Modals do double duty for certainty and hearsay: *muss* (must be), *dürfte* (is probably), *kann nicht* (can’t be), *soll* (is said to), *will* (claims to).', `
Er ist nicht da. Er [muss/soll/darf] krank sein.|He isn't here. He must be ill.|almost 100% logical deduction
Sie [dürfte/muss/will] jetzt schon zu Hause sein.|She is probably already at home by now.|~80% polite guess
Das [kann/darf/soll] nicht wahr sein!|That can't be true!|0% disbelief
Er [soll/will/muss] früher Pilot gewesen sein.|They say he used to be a pilot.|rumour / what others say
Sie [will/soll/dürfte] den Dieb gesehen haben.|She claims she saw the thief.|claim made by the subject
Das [könnte/musste/sollte] eine gute Idee sein.|That could be a good idea.|~50% possibility
Der Zug [müsste/darf/will] jeden Moment ankommen.|The train should arrive any moment.|strong expectation`, {
  formula: 'muss (~95%) · dürfte (~80%) · könnte (~50%) · soll (rumour) · will (claims)',
  hook: 'soll = "people say he...", will = "he claims he...".',
  trap: 'Use the past infinitive (*gesehen haben*) to guess about the past: Er muss es vergessen *haben*.',
  tag: 'mood',
});
P('v11', 'verbs', 'A1', 'Es gibt einen Park', 'es gibt takes accusative; man means "one / people"',
  '*es gibt* means "there is / there are" and always takes the *accusative* (only der → den). *man* means "one / you / people in general" and always takes the *er/sie/es* verb form.', `
In Berlin [gibt es/sind es/ist es] viele Museen.|There are many museums in Berlin.
Hier gibt es [einen/ein/einem] großen Park.|There is a big park here.|es gibt ALWAYS takes accusative!
Gibt es hier [eine/ein/einer] Bank?|Is there a bank here?
Hier [darf/dürfen/darfst] man nicht parken.|You are not allowed to park here.|man uses the er/sie/es verb form
In Deutschland [trinkt/trinken/trinkst] man viel Kaffee.|People drink a lot of coffee in Germany.
Das hilft [einem/einen/man] sehr.|That helps one a lot.|dative of man is einem
Das macht [einen/einem/man] müde.|That makes you tired.|accusative of man is einen`, {
  formula: 'es gibt + Akk (den/einen)   |   man + er/sie/es verb',
  hook: 'Never switch *es gibt* to plural — it stays singular even for *viele Museen*!',
  trap: 'Don’t confuse *man* (one/people, lowercase) with *der Mann* (the man, capital).',
  tag: 'verb',
});
