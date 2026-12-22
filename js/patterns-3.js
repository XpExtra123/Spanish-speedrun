// Pattern content (part 3 of 3): Word Building, Numbers & Time, Advanced, ROUTE, and STRONG verbs.
// Line formats are explained at the top of patterns-1.js.

/* ---------- Word building ---------- */
P('b1', 'build', 'A1', 'Handschuh, Staubsauger', 'Compounds: read the parts, the last one is the thing',
  'The *last* word says what it is, the ones before say what kind. A hand-shoe is a glove.', `
Hand·schuh|glove
Staub·sauger|vacuum cleaner
Kranken·haus|hospital
Kühl·schrank|fridge
Flug·zeug|aeroplane
Schild·kröte|tortoise
Regen·schirm|umbrella
Zahn·arzt|dentist
Kinder·garten|nursery school
Schlag·zeug|drum kit
Fern·seher|television
Wasch·maschine|washing machine
Glüh·birne|light bulb
Stink·tier|skunk
Nackt·schnecke|slug
Faul·tier|sloth
Nas·horn|rhinoceros
Feuer·zeug|lighter
Wörter·buch|dictionary
Durch·fall|diarrhoea
Haupt·stadt|capital city
Fahr·rad|bicycle
Tier·arzt|vet
Geld·beutel|wallet
Schnür·senkel|shoelace
Kranken·wagen|ambulance
Wasser·kocher|kettle
Sonnen·untergang|sunset`, {
  oneway: 1, ask: 'Read the parts. What is it?',
  formula: '[Modifier] + [CORE NOUN (gives gender + meaning)]',
  hook: 'German compounds are literal poetry: *Schildkröte* = shield-toad, *Faultier* = lazy-animal!',
  trap: 'Read right-to-left: *der Kinder·garten* is a garden for kids; *das Garten·kind* would be a kid in a garden.',
  tag: 'vocab',
});
P('b2', 'build', 'A2', 'essbar, arbeitslos, unhöflich', '-bar = -able, -los = -less, un- = un-',
  '*-bar* is -able, *-los* is -less, *-voll* is -ful, *-ig* and *-lich* are -y and -ly, *un-* is un-.', `
ess*bar*|edible
mach*bar*|doable
wasch*bar*|washable
trink*bar*|drinkable
unsicht*bar*|invisible
arbeits*los*|unemployed
kosten*los*|free of charge
sinn*los*|pointless
schlaf*los*|sleepless
hoffnungs*los*|hopeless
hoffnungs*voll*|hopeful
wert*voll*|valuable
*un*glücklich|unhappy
*un*höflich|impolite
*un*möglich|impossible
*un*gesund|unhealthy
freund*lich*|friendly
täg*lich*|daily
wind*ig*|windy
sonn*ig*|sunny
durst*ig*|thirsty
kind*isch*|childish`, {
  formula: '-bar (-able) · -los (-less) · -voll (-ful) · -ig (-y) · -lich (-ly) · un- (un-)',
  hook: 'Multiply your vocabulary ×4: learn *Wert* and you instantly have *wertvoll, wertlos, unwert*.',
  trap: 'Notice *-isch* often feels negative (*kindisch* = childish), whereas *-lich* is neutral/positive (*kindlich* = childlike).',
  tag: 'vocab',
});
P('b3', 'build', 'B1', 'verlaufen, zerreißen, entdecken', 'ver- goes wrong or away, zer- to pieces, ent- removes, be- aims at',
  '*ver-* often means wrongly or away (sich verlaufen, get lost). *zer-* means into pieces. *ent-* means un- or away. *er-* means reaching a result. *be-* aims the verb at an object.', `
*zer*brechen|to break to pieces
*zer*reißen|to tear up
*zer*schneiden|to cut up
sich *ver*laufen|to get lost (on foot)
sich *ver*sprechen|to misspeak
sich *ver*fahren|to take a wrong turn
*ver*schlafen|to oversleep
*ver*schwinden|to disappear
*ver*lernen|to unlearn
*ent*decken|to discover
*ent*kommen|to escape
*ent*laden|to unload
*ent*fernen|to remove
*er*reichen|to reach
*er*finden|to invent
*er*trinken|to drown
*er*wachen|to wake up
*be*antworten|to answer (a question)
*be*treten|to enter
*be*grüßen|to greet`, {
  formula: 'ver- (wrong/away) · zer- (pieces) · ent- (un-/off) · er- (result) · be- (direct object)',
  hook: 'All five are **inseparable** — they never jump off AND never take *ge-* in the past!',
  trap: 'Compare *antworten* (with *auf* or dative) vs *beantworten* (direct accusative: *die Frage beantworten*).',
  tag: 'vocab',
});
P('b4', 'build', 'A2', 'einsteigen, aussteigen, umsteigen', 'One verb, many prefixes',
  '*ein-* in, *aus-* out, *um-* change over, *auf-* open or up, *zu-* closed, *an-* on or towards, *ab-* off, *mit-* along, *weg-* away, *zurück-* back, *weiter-* carry on.', `
*ein*steigen|to get on
*aus*steigen|to get off
*um*steigen|to change (trains)
*auf*machen|to open
*zu*machen|to close
*an*machen|to turn on
*aus*machen|to turn off
*mit*kommen|to come along
*zurück*kommen|to come back
*an*kommen|to arrive
*weg*gehen|to go away
*weiter*gehen|to go on
*aus*gehen|to go out
*mit*nehmen|to take along
*weg*werfen|to throw away
*ab*fahren|to depart
*um*ziehen|to move house
*an*ziehen|to put on (clothes)
*aus*ziehen|to take off (clothes)
*vor*lesen|to read aloud
*zu*hören|to listen
*auf*hören|to stop (doing)
*auf*wachen|to wake up
*ein*schlafen|to fall asleep`, {
  formula: 'ein- (in) · aus- (out) · um- (change) · auf- (open/up) · zu- (closed) · ab- (off)',
  hook: 'Take ONE base verb like *steigen* and watch 3 travel essentials snap into place!',
  trap: 'These are all stressed and separable: *Ich steige am Bahnhof **um**.*',
  tag: 'vocab',
});
P('b5', 'build', 'B1', 'fahren, Fahrer, Fahrt', 'Word families: one root, many words',
  'Verb + *-er* is the doer, *-ung* or *-t* the act, *Ge-* the result or the group, adjective + *-heit/-keit* the quality. Spot the root and you can guess the rest.', `
fahren (drive): der Fahr*er*|the driver
fahren (drive): die Fahr*t*|the journey
wohnen (live): die Wohn*ung*|the flat
wohnen (live): der *Be*wohn*er*|the resident
sprechen (speak): die Sprache|the language
sprechen (speak): das *Ge*spräch|the conversation
schenken (give): das *Ge*schenk|the present
schreiben (write): die Schrif*t*|the handwriting
lehren (teach): der Lehr*ling*|the apprentice
krank (ill): die Krank*heit*|the illness
krank (ill): das Kranken*haus*|the hospital
fliegen (fly): der Flug|the flight
fliegen (fly): der Flüg*el*|the wing
backen (bake): die Bäck*erei*|the bakery
denken (think): der *Ge*danke|the thought
trinken (drink): das *Ge*tränk|the beverage
schließen (close): der Schlüss*el*|the key
frei (free): die Frei*zeit*|the leisure time
arbeiten (work): der Arbeit*geber*|the employer
arbeiten (work): der Arbeit*nehmer*|the employee`, {
  oneway: 1,
  formula: 'root + -er (doer) · -ung/-t (act) · Ge- (result) · -heit/-keit (quality)',
  hook: 'Once you see the root *schließ-* (close), *der Schlüssel* (key) makes instant sense!',
  trap: 'Notice the pair *Arbeit·geber* (employer, gives work) vs *Arbeit·nehmer* (employee, takes work).',
  tag: 'vocab',
});
P('b6', 'build', 'B1', 'Geburtstag, Sonnenbrille, Arbeitsplatz', 'Compound glue letters (Fugenelemente)',
  'German often inserts a glue letter between compound parts to make them roll off the tongue: **-s-** (after *-ung, -heit, -keit, -schaft, -t*), **-(e)n-** (after many *-e* nouns), **-er-**, or **-e-**.', `
der Geburtstag = Geburt + [s/n/e] + Tag|birthday
die Sonnenbrille = Sonne + [n/s/er] + Brille|sunglasses
der Arbeitsplatz = Arbeit + [s/n/e] + Platz|workplace
das Wörterbuch = Wort + [er/s/n] + Buch|dictionary
der Lieblingsfilm = Liebling + [s/n/e] + Film|favourite film
der Zeitungsartikel = Zeitung + [s/n/e] + Artikel|newspaper article
das Krankenhaus = Krank + [en/s/er] + Haus|hospital
die Hundehütte = Hund + [e/s/en] + Hütte|doghouse`, {
  formula: '-ung/-heit/-keit/-schaft + -s-   |   many -e nouns + -n-',
  hook: 'Say it fast out loud — the glue letter is only there to make two consonants slide smoothly!',
  trap: 'It isn’t always a plural: *der Geburtstag* means ONE birth’s day, just bridged with *-s-*.',
  tag: 'vocab',
});
P('b7', 'build', 'C1', 'weil es stark regnet → wegen des starken Regens', 'Nominalisierung: turning clauses into crisp noun phrases',
  'Formal German loves packing verbs and adjectives into tight **preposition + noun** phrases: *weil → wegen*, *obwohl → trotz*, *während → während*, *bevor → vor*, *nachdem → nach*.', `
weil es stark regnet = [wegen des starken Regens/trotz des starken Regens/vor dem starken Regen]|because of the heavy rain
obwohl es kalt ist = [trotz der Kälte/wegen der Kälte/nach der Kälte]|despite the cold
bevor wir abfahren = [vor unserer Abfahrt/nach unserer Abfahrt/während unserer Abfahrt]|before our departure
nachdem das Spiel endet = [nach Ende des Spiels/vor Ende des Spiels/während des Spiels]|after the end of the game
während er studiert = [während seines Studiums/wegen seines Studiums/trotz seines Studiums]|during his studies
weil die Preise steigen = [aufgrund der steigenden Preise/trotz der steigenden Preise/vor den steigenden Preisen]|due to the rising prices`, {
  formula: 'weil→wegen · obwohl→trotz · bevor→vor · nachdem→nach  +  NOUN',
  hook: 'This is the #1 secret to writing C1 German: collapse a whole *weil*-clause into 3 crisp words!',
  trap: 'Watch the case shift: *wegen/trotz/während/aufgrund* take **genitive**, *vor/nach* take **dative**.',
  tag: 'vocab',
});
P('b8', 'build', 'C1', 'eine Entscheidung treffen, in Frage stellen', 'Funktionsverbgefüge: idiomatic noun + verb chunks',
  'In news, business and academic German, a **noun + light verb** pair replaces a simple verb: *eine Entscheidung treffen* (= entscheiden), *Kritik üben* (= kritisieren).', `
eine Entscheidung [treffen/machen/nehmen]|to make a decision
Kritik [üben/tun/geben]|to criticise
in Frage [stellen/machen/setzen]|to call into question
zur Verfügung [stehen/liegen/geben]|to be available
Rücksicht [nehmen/machen/halten]|to show consideration
Bescheid [geben/machen/tun]|to let someone know
in Betracht [ziehen/nehmen/machen]|to take into consideration
eine Rolle [spielen/machen/haben]|to play a role
Einfluss [nehmen/machen/legen]|to exert influence
Angst [haben/machen/nehmen]|to be afraid`, {
  formula: '[Noun (+ prep)] + fixed light verb (treffen, stellen, nehmen, üben)',
  hook: 'Never say *eine Entscheidung machen* — Germans always **meet** (treffen) a decision!',
  trap: 'You can’t swap the verbs freely: learn the exact pair like one vocabulary word.',
  tag: 'vocab',
});
P('b9', 'build', 'B1', 'hineingehen / hereinkommen (rein, raus, rüber)', 'Directional hin- (away) vs her- (toward speaker)',
  '*hin-* points **away** from where you are (*Geh hin!*). *her-* points **toward** you (*Komm her!*). In spoken German both shrink to **r-**: *rein* (in), *raus* (out), *rauf* (up), *runter* (down), *rüber* (over).', `
Komm bitte [herein/hinein/hinunter] — ich bin drinnen!|Please come in — I'm inside!|toward the speaker = her-
Geh bitte [hinein/herein/heraus] und frag sie.|Please go inside and ask her.|away from the speaker = hin-
Er schaut [aus dem Fenster hinaus/aus dem Fenster herein].|He looks out of the window.|away from speaker inside the room
Hol bitte das Paket von draußen [herein/hinein].|Please bring the parcel in from outside.|toward speaker inside
[Woher/Wohin/Wo] kommst du? Aus Köln.|Where are you coming from? Cologne.|her = from / toward me
[Wohin/Woher/Wo] fährst du? Nach Köln.|Where are you going to? Cologne.|hin = away / destination
Komm schnell [rüber/hinüber/runter]!|Come over here quickly! (spoken)|spoken shorthand for herüber`, {
  formula: 'hin- (away from me)   |   her- (toward me)   |   spoken: rein/raus/rauf/runter/rüber',
  hook: 'Remember **Woher?** (where from = toward me) vs **Wohin?** (where to = away from me).',
  trap: 'Native speakers almost always use *rein/raus/runter* for BOTH directions in casual speech.',
  tag: 'vocab',
});

/* ---------- Numbers & Time ---------- */
P('n1', 'num', 'A1', 'vier, vierzehn, vierzig', '-zehn is -teen, -zig is -ty',
  '*-zehn* is -teen and *-zig* is -ty. sechs and sieben lose their tails: *sech*zehn, *sieb*zehn, *sech*zig, *sieb*zig. Only dreißig has ß.', '', {
  gen: 'numA',
  formula: '-zehn (-teen)   |   -zig (-ty)   |   dreißig (ß!)',
  hook: 'Watch the 2 trimmings: *sech*zehn (drop -s), *sieb*zehn (drop -en)!',
  trap: 'Only **30** uses **ß** (*dreißig*); 20, 40, 50, 60, 70, 80, 90 all use **z**.',
  tag: 'vocab',
});
P('n2', 'num', 'A1', 'einundzwanzig', 'The last digit comes first',
  '21 is ein*und*zwanzig, one-and-twenty, like four and twenty blackbirds. Hundreds go in front as normal.', '', {
  gen: 'numB',
  formula: '[ones] + und + [tens]   (e.g. 42 = zweiundvierzig)',
  hook: 'Think of the rhyme "four and twenty blackbirds" — German simply never dropped that habit!',
  trap: 'Drop the *-s* of *eins* inside compounds: **ein**undzwanzig (NOT ~~einsundzwanzig~~).',
  tag: 'vocab',
});
P('n3', 'num', 'A2', 'halb vier', 'halb points at the next hour',
  '*halb vier* is half of the way to four: 3:30. Viertel *nach* is quarter past, Viertel *vor* quarter to. fünf vor halb vier is 3:25.', '', {
  gen: 'time',
  formula: 'halb X = (X − 1):30   |   Viertel nach = :15   |   Viertel vor = :45',
  hook: 'Think of a full glass: **halb vier** means halfway to filling the 4th hour = **3:30**!',
  trap: 'English speakers instinctively read *halb vier* as 4:30. Always subtract one hour!',
  tag: 'vocab',
});
P('n4', 'num', 'A2', 'der erste, am dritten', 'Dates: -te up to 19, -ste from 20',
  'Add *-te* up to 19 and *-ste* from 20. Irregular: erste, dritte, siebte, achte. After am it becomes *-ten* or *-sten*.', `
1. Mai = der erste Mai / der einte Mai / der einste Mai / der eins Mai|the 1st of May
2. Mai = der zweite Mai / der zweiste Mai / der zweie Mai / der zwei Mai|the 2nd of May
3. Mai = der dritte Mai / der dreite Mai / der dreiste Mai / der drei Mai|the 3rd of May
7. Mai = der siebte Mai / der siebenste Mai / der siebste Mai / der sieben Mai|the 7th of May
8. Mai = der achte Mai / der achtte Mai / der achtste Mai / der acht Mai|the 8th of May
12. Mai = der zwölfte Mai / der zwölfste Mai / der zwölfe Mai / der zwölf Mai|the 12th of May
20. Mai = der zwanzigste Mai / der zwanzigte Mai / der zwanzige Mai / der zwanzig Mai|the 20th of May
31. Mai = der einunddreißigste Mai / der einunddreißigte Mai / der dreißigeinste Mai / der einsunddreißigste Mai|the 31st of May
Ich habe am [dritten/dritte/dreiten] Juni Geburtstag.|My birthday is on the 3rd of June.
Heute ist der [erste/ersten/erster] April.|Today is the 1st of April.
Wir treffen uns am [zwanzigsten/zwanzigste/zwanzigten] Juli.|We are meeting on the 20th of July.
Wir kommen [im/am/um] August.|We are coming in August.
Wir kommen [am/im/um] Montag.|We are coming on Monday.
Wir kommen [um/am/im] sieben Uhr.|We are coming at seven.
Ich bin [im/am/um] Winter geboren.|I was born in winter.`, {
  ask: 'Say the date',
  formula: '1–19: -te  |  20+: -ste  |  am (day/date) · im (month/season) · um (clock)',
  hook: 'Time zoom ladder: **im** (big: year/month/season) → **am** (medium: day/date) → **um** (exact clock time).',
  trap: 'In writing, German dates just add a dot: *am 3. Juni* = am drit*ten* Juni.',
  tag: 'vocab',
});
P('n5', 'num', 'A1', '14:30 = vierzehn Uhr dreißig', '24-hour official clock & timetables',
  'Train stations, TV, and official schedules use the 24-hour clock: **[hour] Uhr [minutes]** — no *halb*, no *vor/nach*!', '', {
  gen: 'clock24',
  formula: 'HH:MM  →  [Hour] Uhr [Minutes]   (14:30 = vierzehn Uhr dreißig)',
  hook: 'Way easier than the informal clock! Read left-to-right with *Uhr* in the middle.',
  trap: 'Say *ein Uhr* (NOT *eins Uhr*) for 01:00 and *dreizehn Uhr fünf* for 13:05.',
  tag: 'vocab',
});
P('n6', 'num', 'B1', 'ein Drittel, 1989, ein Glas Wasser', 'Fractions, years, prices & quantities (no "of"!)',
  'Quantities take NO "of" (*ein Glas Wasser*). Years below 2000 say hundreds (*neunzehnhundert…*). Fractions add *-tel* (up to 19) or *-stel* (20+).', `
ein Glas [Wasser/von Wasser/des Wassers]|a glass of water|no "of" after quantities!
zwei Tassen [Kaffee/von Kaffee/des Kaffees]|two cups of coffee
1989 = [neunzehnhundertneunundachtzig/eintausendneunhundertneunundachtzig/neunzehnachtundneunzig]|the year 1989
2024 = [zweitausendvierundzwanzig/zwanzigvierundzwanzig/zweitausendzweiundvierzig]|the year 2024
1/3 = [ein Drittel/ein Dreitel/eine Drei]|one third
1/4 = [ein Viertel/ein Vier/eine Vierte]|one quarter
1 1/2 = [anderthalb/eineinhalbsten/halbeins]|one and a half (also: eineinhalb)
3,20 € = [drei Euro zwanzig/drei Komma zwanzig Euro/drei und zwanzig]|€3.20`, {
  formula: 'quantity + NOUN (no "of")   |   1989 = 19-hundert-89   |   1/3 = Drittel',
  hook: 'For 1990s/1980s years, never say *eintausendneunhundert* — just say *neunzehnhundert…*!',
  trap: 'German swaps comma and dot in numbers: **3,20 €** (comma = decimals), **1.000** (dot = thousands).',
  tag: 'vocab',
});

/* ---------- Advanced ---------- */
P('x1', 'adv', 'B1', 'hätte, wäre, würde', 'Would: würde + infinitive, or umlaut + past',
  'For most verbs use *würde* + infinitive. For sein, haben and modals, put an umlaut on the past: war, w*ä*re; hatte, h*ä*tte; konnte, k*ö*nnte.', `
Ich [hätte/hatte/habe] gern einen Kaffee, bitte.|I would like a coffee, please.
Wenn ich reich [wäre/war/bin], würde ich reisen.|If I were rich, I would travel.
Ich [würde/wurde/werde] das nicht machen, wenn ich du wäre.|I wouldn't do that if I were you.
[Könnten/Konnten/Kannten] Sie mir bitte helfen?|Could you please help me?
An deiner Stelle [würde/wurde/wäre] ich warten.|In your place I would wait.
Wenn ich Zeit [hätte/hatte/habe], würde ich kommen.|If I had time, I would come.
Das [wäre/war/sei] schön, wenn es ginge.|That would be nice if it worked.
Du [solltest/sollst/solltet] mehr schlafen.|You should sleep more. (friendly advice)
Was [würdest/wurdest/wirst] du tun, wenn du ich wärst?|What would you do if you were me?
Wenn ich das gewusst [hätte/hatte/wäre], wäre ich gekommen.|If I had known that, I would have come.
Wenn er früher gegangen [wäre/hätte/war], hätte er den Zug bekommen.|If he had left earlier, he would have caught the train.`, {
  formula: 'sein→wäre · haben→hätte · können→könnte · müssen→müsste · rest→würde + inf',
  hook: 'Take the simple past and add an umlaut: *hatte → hätte, konnte → könnte, war → wäre*.',
  trap: 'Don’t confuse *wurde* (was/became, passive) with *würde* (would)!',
  tag: 'mood',
});
P('x2', 'adv', 'B1', 'wird gebaut, wurde gebaut', 'Passive: werden + participle',
  '*wird* gebaut, *wurde* gebaut, ist gebaut *worden*. werden is the action happening; sein + participle is the finished state. By whom: *von* + dative.', `
Das Haus [wird/ist/hat] gerade gebaut.|The house is being built right now.
Das Haus [wurde/wird/würde] 1990 gebaut.|The house was built in 1990.
Das Haus ist 1990 gebaut [worden/geworden/wurde].|The house was built in 1990.
Das Buch wurde [von/bei/aus] Kafka geschrieben.|The book was written by Kafka.
Hier [wird/werden/hat] Deutsch gesprochen.|German is spoken here.
Die Fenster [werden/wird/haben] jeden Monat geputzt.|The windows are cleaned every month.
Das Auto muss repariert [werden/worden/geworden].|The car has to be repaired.
Der Brief [wurde/wird/würde] gestern geschickt.|The letter was sent yesterday.
Die Tür ist seit gestern [geschlossen/schließen/geschließt].|The door has been closed since yesterday.
Wann [wurdest/würdest/wirst] du geboren?|When were you born?
> Das_Problem wird heute gelöst.|The problem is being solved today.
> Die_Rechnung muss bezahlt werden.|The bill must be paid.`, {
  formula: 'wird + PP (now)  |  wurde + PP (past)  |  ist + PP + worden (Perfekt)',
  hook: 'In passive Perfekt, *geworden* drops its *ge-* and becomes **worden**!',
  trap: 'Use *von* (+ dat) for the person who did it, NOT *bei* (*wurde von Kafka geschrieben*).',
  tag: 'mood',
});
P('x3', 'adv', 'B1', 'als, wenn, wann', 'als once in the past, wenn every time or if, wann for questions',
  '*als*: one time in the past. *wenn*: whenever, or if. *wann*: an actual question about time.', `
[Als/Wenn/Wann] ich klein war, hatte ich einen Hund.|When I was little, I had a dog.
[Wenn/Als/Wann] ich nach Hause komme, koche ich immer.|When I get home, I always cook.
[Wann/Wenn/Als] kommst du?|When are you coming?
Ich weiß nicht, [wann/denn/als] der Zug kommt.|I don't know when the train is coming.
[Wenn/Wann/Als] es morgen regnet, bleiben wir hier.|If it rains tomorrow, we'll stay here.
[Als/Wenn/Wann] ich gestern ankam, schlief er.|When I arrived yesterday, he was asleep.
Jedes Mal, [wenn/als/wann] er anrief, war ich weg.|Every time he called, I was out.
Er ist größer [als/wie/wenn] ich.|He is taller than me.
Er ist so groß [wie/als/wenn] ich.|He is as tall as me.
Frag sie, [wann/denn/als] sie Zeit hat.|Ask her when she has time.`, {
  formula: 'als (1× past)  |  wenn (if / whenever)  |  wann (question time)',
  hook: 'In comparisons: *größer **als*** (different), *so groß **wie*** (same).',
  trap: 'Never use *wann* to translate "When I arrived..." — that is ALWAYS *als*!',
  tag: 'order',
});
P('x4', 'adv', 'A2', 'schneller, am schnellsten', 'Compare: -er and am -sten, short words add an umlaut',
  '*-er* for more, *am -sten* for most. Short a, o, u usually get an umlaut: alt, *ä*lter. Irregular: gut, besser, am besten; viel, mehr; gern, lieber; hoch, höher.', `
schnell = schnell*er* / mehr schnell / schnellst / schnellerer|faster
klein = klein*er* / mehr klein / kleinst / kleinerer|smaller
alt = *ä*lt*er* / alter / mehr alt / ältest|older
groß = gr*ö*ß*er* / großer / mehr groß / größt|bigger
jung = j*ü*ng*er* / junger / mehr jung / jüngst|younger
kalt = k*ä*lt*er* / kalter / mehr kalt / kältest|colder
warm = w*ä*rm*er* / warmer / mehr warm / wärmst|warmer
gut = besser / guter / güter / mehr gut|better
viel = mehr / vieler / mehrer / vieller|more
gern = lieber / gerner / mehr gern / gernst|preferably, rather
hoch = h*öh*er / hocher / höcher / mehr hoch|higher
teuer = teurer / teuer / mehr teuer / teurerer|more expensive
Er ist der [schnellste/schnellsten/schneller] Läufer.|He is the fastest runner.
Dieses Auto ist am [schnellsten/schnellste/schneller].|This car is the fastest.
Das schmeckt mir am [besten/gutsten/beste].|I like that best.
Je mehr, [desto/so/als] besser.|The more, the better.
Berlin ist [größer als/größer wie/so groß als] Bonn.|Berlin is bigger than Bonn.`, {
  ask: 'Make it more',
  formula: 'Adj + -er (+ als)   |   am Adj-(e)sten   |   gut → besser → am besten',
  hook: 'Never say *mehr schnell* — German almost always glues *-er* straight onto the adjective!',
  trap: '*hoch* drops its *c* in *höher*, and *teuer* drops its *e* in *teurer*.',
  tag: 'adj',
});
P('x5', 'adv', 'B2', 'doch, mal, ja, halt', 'Flavouring particles',
  '*mal* softens a request. *doch* contradicts, or urges. *ja* says we both know this. *halt* and *eben* shrug. *denn* warms up a question. *wohl* guesses.', `
Komm [mal/denn/wohl] her!|Come here a sec!
Kommst du nicht mit? – [Doch/Ja/Nein], natürlich!|Aren't you coming? Yes I am, of course!
Was machst du [denn/ja/halt] hier?|So what are you doing here?
Das ist [halt/denn/mal] so. Da kann man nichts machen.|That's just how it is. Nothing to be done.
Er ist [wohl/denn/mal] krank. Ich bin nicht sicher.|He's probably ill. I'm not sure.
Du weißt [ja/denn/mal], dass ich keinen Fisch esse.|As you know, I don't eat fish.
Setz dich [doch/denn/wohl]!|Do sit down!
Das stimmt nicht! – Das stimmt [doch/denn/mal]!|That's not true! It is so!
Kannst du mir [mal/ja/doch] helfen?|Could you give me a quick hand?`, {
  formula: 'mal (soft) · doch (yes!/do!) · ja (we know) · halt (shrug) · denn (friendly ?) · wohl (guess)',
  hook: 'These tiny unstressed words are what make textbook German suddenly sound human and warm!',
  trap: 'Answer a *negative* question positively with **Doch!**, never plain *Ja*!',
  tag: 'mood',
});
P('x6', 'adv', 'B2', 'er sagt, er sei krank', 'Reported speech with Konjunktiv I',
  'News style reports with the infinitive stem + *-e*: er hab*e*, sie komm*e*, and er *sei*. If that looks the same as the normal present, switch to hätten, kämen or würden.', `
Er sagt, er [sei/seien/sein] krank.|He says he is ill. (news style)
Sie sagt, sie [habe/habt/haben] keine Zeit.|She says she has no time. (news style)
Der Minister erklärte, er [wisse/wissen/wisst] nichts davon.|The minister said he knew nothing about it.
Sie behauptet, sie [könne/können/könnt] fliegen.|She claims she can fly. (news style)
Es heißt, er [komme/kommen/kommst] morgen.|They say he is coming tomorrow.
Die Polizei sagt, der Mann [sei/seien/sein] geflohen.|The police say the man has fled.
Die Nachbarn sagen, sie [hätten/habe/hatte] nichts gesehen.|The neighbours say they saw nothing.
Er fragte, ob sie Hunger [habe/habt/habest].|He asked whether she was hungry.`, {
  formula: 'infinitive stem + -e  (er sei, er habe, er komme)  →  fallback Konj. II (hätten, kämen)',
  hook: 'Think of German news anchors: "The spokesperson said he *knew* nothing" = er *wisse* nichts.',
  trap: 'You mainly need *er/sie/es* forms in Konj. I — when plural matches present (*sie haben*), swap to *hätten*.',
  tag: 'mood',
});
P('x7', 'adv', 'B2', 'dessen Auto, deren Haus', 'Whose: dessen for der and das, deren for die and plural',
  '*dessen* points back to der or das, *deren* to die or a plural. The thing owned has no effect on it.', `
Der Mann, [dessen/deren/den] Auto rot ist, heißt Paul.|The man whose car is red is called Paul.
Die Frau, [deren/dessen/die] Hund bellt, wohnt oben.|The woman whose dog barks lives upstairs.
Das Kind, [dessen/deren/das] Mutter krank ist, weint.|The child whose mother is ill is crying.
Die Leute, [deren/dessen/denen] Haus brennt, stehen draußen.|The people whose house is on fire are outside.
Der Autor, [dessen/deren/dem] Buch ich lese, ist Schweizer.|The author whose book I am reading is Swiss.
Die Firma, [deren/dessen/der] Chef ich kenne, ist pleite.|The company whose boss I know is bankrupt.
Das Land, [dessen/deren/dem] Sprache ich lerne, ist schön.|The country whose language I'm learning is beautiful.`, {
  formula: 'der / das → dessen   |   die / plural → deren',
  hook: 'Ignore the owned thing completely — only look back at the **owner**!',
  trap: 'The owned noun drops its article: *dessen Auto* (NEVER ~~dessen das Auto~~).',
  tag: 'case',
});
P('x8', 'adv', 'A2', 'kennen, wissen, können', 'Three words for "know"',
  '*kennen*: people, places, things. *wissen*: facts, usually with dass, ob, wo. *können*: skills and languages.', `
Ich [kenne/weiß/kann] deinen Bruder.|I know your brother.
Ich [weiß/kenne/kann] nicht, wo er ist.|I don't know where he is.
Ich [kann/weiß/kenne] Deutsch.|I know German.
[Kennst/Weißt/Kannst] du Berlin?|Do you know Berlin?
[Weißt/Kennst/Kannst] du, wie spät es ist?|Do you know what time it is?
Sie [kennt/weiß/kann] ein gutes Restaurant.|She knows a good restaurant.
Er [weiß/kennt/kann] alles besser.|He knows everything better.
Wir [kennen/wissen/können] uns seit zehn Jahren.|We have known each other for ten years.`, {
  formula: 'kennen (person/place)  |  wissen (fact/clause)  |  können (skill/language)',
  hook: 'Quick test: if you can put "a", "the", or a name right after it → *kennen*. If it’s a fact/clause → *wissen*.',
  trap: 'Don’t say *Ich weiß Berlin* or *Ich kenne, wo er ist*.',
  tag: 'vocab',
});
P('x9', 'adv', 'B1', 'seit, vor, für', 'seit still going, vor ago, für planned length',
  '*seit* + present tense: still true now. *vor* + dative: ago. *für* a planned stretch. *ab* from now on. *bis* until.', `
Ich wohne [seit/vor/für] zwei Jahren hier.|I have lived here for two years.
Ich bin [vor/seit/für] zwei Jahren umgezogen.|I moved two years ago.
Ich fahre [für/seit/vor] eine Woche nach Rom.|I am going to Rome for a week.
[Seit/Vor/Ab] gestern ist sie krank.|She has been ill since yesterday.
[Vor/Seit/Für] einem Monat war ich in Wien.|A month ago I was in Vienna.
[Ab/Seit/Vor] morgen trinke ich keinen Kaffee mehr.|From tomorrow I won't drink coffee any more.
Ich lerne [seit/für/vor] einem Jahr Deutsch.|I've been learning German for a year.
Ich warte [bis/seit/vor] morgen.|I will wait until tomorrow.`, {
  formula: 'seit + PRESENT (still true!)  |  vor + DAT (ago)  |  für (planned duration)',
  hook: 'If you are still doing it today, German uses **present tense + seit**, NOT perfect!',
  trap: 'Never say *Ich habe seit zwei Jahren hier gewohnt* if you still live here — say *Ich wohne seit zwei Jahren hier*.',
  tag: 'prep',
});
P('x10', 'adv', 'B2', 'Ich verstehe nur Bahnhof', 'Idioms',
  'Read the picture, then store the meaning. These are ones you will really hear.', `
Ich verstehe nur Bahnhof|it's all Greek to me
Das ist mir Wurst|I don't care
Ich drücke dir die Daumen|fingers crossed for you
Da liegt der Hund begraben|that's the heart of the matter
Tomaten auf den Augen haben|to miss the obvious
Schwein haben|to be lucky
Um den heißen Brei reden|to beat around the bush
Jemandem auf den Keks gehen|to get on someone's nerves
Die Nase voll haben|to be fed up
Alles in Butter|everything's fine
Einen Kater haben|to be hungover
Den Nagel auf den Kopf treffen|to hit the nail on the head
Das ist nicht mein Bier|that's not my problem
Zwei Fliegen mit einer Klappe schlagen|to kill two birds with one stone
Jetzt haben wir den Salat|now we're in a mess
Ins Fettnäpfchen treten|to put your foot in it
Auf dem Schlauch stehen|to be slow to get it
Da steppt der Bär|that's where the party is
Null acht fünfzehn|run of the mill
Ins Gras beißen|to kick the bucket`, {
  oneway: 1, ask: 'What does it really mean?',
  formula: 'Vivid everyday image → real idiomatic meaning',
  hook: 'Germans literally press their thumbs (*Daumen drücken*) instead of crossing fingers!',
  trap: 'Translating idioms word-for-word usually sounds absurd — learn them as colorful chunks.',
  tag: 'vocab',
});
P('x11', 'adv', 'B2', 'Das lässt sich lösen, Das ist zu machen', 'Passive alternatives: man, sich lassen, -bar, sein + zu',
  'German avoids heavy passive verbs with four slick shortcuts: *man*, *sich lassen + inf*, *-bar* adjectives, and *sein + zu + inf* ("can/must be done").', `
Das [lässt sich/wird sich/ist sich] einfach erklären.|That can be explained easily.|sich lassen + inf = can be done
Diese Aufgabe ist kaum [zu lösen/gelöst/lösen].|This task can hardly be solved.|sein + zu + inf = can/must be done
Hier [kann man/lässt man/ist man] gut essen.|One can eat well here.
Die Schrift ist gut [lesbar/lesen/gelesen].|The handwriting is easy to read.|-bar = -able
Das Problem lässt sich nicht [vermeiden/vermieden/vermeid].|The problem cannot be avoided.
Die Rechnung ist sofort [zu bezahlen/bezahlt/bezahlen].|The bill must be paid immediately.`, {
  formula: 'sich lassen + inf  |  sein + zu + inf  |  -bar  |  man',
  hook: 'C1 style secret: *Das lässt sich machen* sounds way smoother than *Das kann gemacht werden*!',
  trap: 'After *sich lassen*, use the plain infinitive with NO *zu* (*lässt sich lösen*).',
  tag: 'mood',
});
P('x12', 'adv', 'B2', 'als ob er alles wüsste, Wenn ich doch…', 'Unreal wishes and "as if" with als ob',
  'After *als ob* ("as if"), switch to Konjunktiv II and send the verb to the end. For regrets/wishes, add *doch* or *nur*: *Wenn ich doch mehr Zeit gehabt hätte!*', `
Er tut so, als ob er alles [wüsste/weiß/wusste].|He acts as if he knew everything.
Sie sieht aus, als ob sie müde [wäre/ist/war].|She looks as if she were tired.
Wenn ich [doch/denn/aber] mehr Zeit gehabt hätte!|If only I had had more time!
Er redet, als ob er der Chef [wäre/ist/wird].|He talks as if he were the boss.
Wenn es [nur/ja/denn] nicht regnen würde!|If only it wouldn't rain!
Sie lachte, als ob nichts passiert [wäre/ist/hatte].|She laughed as if nothing had happened.`, {
  formula: 'als ob + … + Konj. II (END)   |   Wenn + Subject + doch/nur + Konj. II!',
  hook: 'Shortcut: drop *ob* and flip verb right after *als*: *als wäre er der Chef*!',
  trap: 'Use *hätte/wäre + participle* when wishing something in the PAST had been different.',
  tag: 'mood',
});
P('x13', 'adv', 'B1', 'alles, was; die Stadt, wo', 'Relative pronouns was and wo',
  'Use **was** (not *das*) after vague pronouns (*alles, etwas, nichts, viel*) and superlatives (*das Beste*). Use **wo** for places/cities instead of *in der/in dem*.', `
Alles, [was/das/die] du sagst, stimmt.|Everything (that) you say is true.
Das ist das Beste, [was/das/den] mir je passiert ist.|That is the best thing that ever happened to me.
Es gibt nichts, [was/das/dem] ich mehr mag.|There is nothing I like more.
Kennst du etwas, [was/das/die] hilft?|Do you know anything that helps?
Das ist die Stadt, [wo/die/was] ich aufgewachsen bin.|That is the city where I grew up.
Verstehst du das, [was/das/der] er meint?|Do you understand what he means?`, {
  formula: 'alles/etwas/nichts/das Beste → was   |   place/city → wo',
  hook: 'In English we say "everything *that*" — German uses **alles, *was***!',
  trap: 'Use *was* even after whole previous sentences: *Er kam zu spät, **was** mich ärgerte.*',
  tag: 'order',
});
P('x14', 'adv', 'B1', 'The 4 faces of werden', 'werden: become, future, passive, or would (würde)',
  'One verb wears four completely different hats. Check what sits at the END of the sentence to decode *werden* instantly!', `
Es wird dunkel.|It is getting dark. (NO second verb → become)
Er wird morgen kommen.|He will come tomorrow. (infinitive at end → future)
Das Haus wird gebaut.|The house is being built. (participle at end → passive)
Ich würde gern bleiben.|I would like to stay. (würde + inf → conditional)
Sie wird nächste Woche Ärztin.|She becomes a doctor next week. (noun only → become)
Der Brief wurde gestern geschickt.|The letter was sent yesterday. (wurde + PP → past passive)
Wir werden das schaffen!|We will manage it! (infinitive at end → future)
Würdest du mir helfen?|Would you help me? (würde + inf → polite conditional)`, {
  oneway: 1, ask: 'What is "werden" doing here?',
  formula: 'alone = become  |  +inf = future  |  +PP = passive  |  würde+inf = would',
  hook: 'Always peek at the END of the sentence — that single word unlocks which *werden* you are reading.',
  trap: 'Never mix up *wurde* (past passive / became) and *würde* (would)!',
  tag: 'verb',
});
P('x15', 'adv', 'C1', 'dennoch, zumal, obgleich, indem', 'High-register & academic connectors',
  'Upgrade everyday connectors for essays and serious discussions: *dennoch* (nevertheless, Pos 1), *hingegen* (by contrast, Pos 1), *zumal* (especially since, Verb-end), *obgleich/wenngleich* (although, Verb-end), *sofern* (provided that, Verb-end), *indem* (by doing, Verb-end).', `
Die Methode ist teuer; [dennoch/obgleich/indem] ist sie sehr wirksam.|The method is expensive; nevertheless it is very effective.|dennoch = Pos 1 (verb next)
Wir fahren morgen, [sofern/dennoch/hingegen] das Wetter mitspielt.|We'll go tomorrow, provided that the weather plays along.|sofern = Verb-end
Man lernt schnell, [indem/dennoch/zumal] man täglich spricht.|One learns quickly by speaking every day.|indem = by doing (Verb-end)
Er blieb ruhig, [obgleich/dennoch/infolgedessen] er wütend war.|He stayed calm, although he was furious.|obgleich = formal obwohl
Das Modell spart Zeit, [zumal/hingegen/sofern] es vollautomatisch läuft.|The model saves time, especially since it runs fully automatically.|zumal = especially since
Norden ist kalt; im Süden [hingegen/indem/zumal] scheint die Sonne.|The north is cold; in the south, by contrast, the sun shines.|hingegen = by contrast`, {
  formula: 'Pos 1: dennoch, infolgedessen, hingegen  |  Verb-end: sofern, zumal, obgleich, indem',
  hook: 'Test the slot: if the verb immediately follows, it is Pos 1 (*dennoch ist es…*); if at the end, it is a subordinator (*indem man… spricht*).',
  trap: '*indem* means "by [verbing]" — don’t confuse it with English "in that" or German *in dem* (in the)!',
  tag: 'order',
});
P('x16', 'adv', 'B2', "'ne, haste, nix, Bock haben", 'Real spoken German you hear on the street',
  'Everyday German trims endings and blends words: *eine → ’ne*, *einen → ’n*, *hast du → haste*, *nicht → nich*, *nichts → nix*, *auf dem → auf’m*, *mal eben* (real quick), *Bock haben* (feel like).', `
’ne gute Idee|a good idea (eine gute Idee)
Haste kurz Zeit?|Do you have a quick sec? (Hast du kurz Zeit?)
Ich hab nix gesehen.|I didn't see anything. (Ich habe nichts gesehen.)
Hast du Bock auf Pizza?|Do you feel like pizza?
Na klar!|Of course!
Echt jetzt?|Seriously? / Really?
Das is ja krass!|Whoa, that's intense/cool!
Ich geh mal eben einkaufen.|I'm just popping out to shop real quick.
Lass mal gut sein.|Never mind, leave it be.
Kein Ding!|No biggie / No problem!`, {
  oneway: 1, ask: 'What does it mean in plain English?',
  formula: 'eine → ’ne  ·  hast du → haste  ·  nichts → nix  ·  mal eben (real quick)',
  hook: 'You don’t have to talk this way yet — just recognize it so Berliners don’t throw you off!',
  trap: 'Keep these out of formal emails and exams — save them for friends and cafés.',
  tag: 'vocab',
});
P('x17', 'adv', 'B1', 'Spot the English-Speaker Trap', 'Fix the #1 mistakes English speakers make',
  'Stop translating English word-for-word! Spot the classic error and swap it for natural German.', `
! Ich bin kalt.|Mir ist kalt.|Physical feelings use dative: Mir ist kalt (Ich bin kalt = emotionally cold).|I am cold.|Mich ist kalt./Ich habe kalt.
! Ich bekomme einen Arzt.|Ich werde Arzt.|bekommen = to receive! Use werden = to become.|I am becoming a doctor.|Ich bin ein Arzt werden./Ich kriege Arzt.
! Ich lerne Deutsch für zwei Jahre.|Ich lerne seit zwei Jahren Deutsch.|Still happening now? Always use seit + present tense.|I have been learning German for two years.|Ich lerne seit zwei Jahre Deutsch./Ich habe Deutsch seit zwei Jahren gelernt.
! Wenn ich klein war, lebte ich in Wien.|Als ich klein war, lebte ich in Wien.|One finished event in the past always takes als, not wenn.|When I was little, I lived in Vienna.|Als ich klein war, wohnte ich auf Wien./Ob ich klein war, lebte ich in Wien.
! Ich muss zu gehen.|Ich muss gehen.|Modal verbs (können, müssen, wollen, dürfen) NEVER take zu.|I have to go.|Ich muss gegangen./Ich zu gehen muss.
! Ich bleibe hier, weil ich bin müde.|Ich bleibe hier, weil ich müde bin.|In written German, weil sends the conjugated verb to the end.|I am staying here because I am tired.|Ich bleibe hier, weil müde ich bin./Ich bleibe hier, dass ich müde bin.
! Ich warte für den Bus.|Ich warte auf den Bus.|Fixed preposition: warten ALWAYS pairs with auf (+ accusative).|I am waiting for the bus.|Ich warte an den Bus./Ich warte auf dem Bus.
! Ich habe nach Hause gegangen.|Ich bin nach Hause gegangen.|Movement from A to B uses sein (bin gegangen), not haben.|I went home.|Ich habe nach Hause gegeht./Ich bin nach Haus gehen.
! Sie denkt über ihren Urlaub.|Sie denkt an ihren Urlaub.|denken an (+ acc) = thinking OF someone/something.|She is thinking of her holiday.|Sie denkt auf ihren Urlaub./Sie denkt an ihrem Urlaub.
! Das ist nicht ein Auto.|Das ist kein Auto.|Always collapse "nicht ein" into kein!|That is not a car.|Das ist keinen Auto./Das ist keine Auto.`, {
  formula: 'Stop translating English word-for-word — catch the reflex!',
  hook: 'Master these 10 traps and you immediately sound a full CEFR level sharper.',
  trap: 'Every single one of these feels right to an English ear — pause and check the German rule!',
  tag: 'order',
});

// The route through the game: worlds interleaved, easy wins first, A1 → A2 → B1 → B2 → C1.
const ROUTE = `th g1 dt v1 tz v2 pf w1 kch p1 g6 c1 vb w2 pron n1 ghch v3 yg g2 n2 lat sch v4 vow w5 b1 g9 v11 n5 p2 v5 t1 c2 w7
g5 c3 t4 b4 c4 g3 t2 s1 c5 n3 s2 w3 c9 c16 s3 c6 b2 t3 false shift2 s4 g8 g10 w10 c7 s5 p3 t6 s6 g4 w6 x4 c11 c14 c19 x8 v6 v8 t9 w12 n4 p5
a1 w4 b3 b9 t5 a2 w8 w11 x1 c12 c8 w9 a3 x3 b5 b6 x9 c10 c15 c18 x2 c13 g7 t7 v7 v9 p4 n6 x13 x14 x17
x5 x10 x6 x7 x11 x12 t8 t10 g11 v10 w13 w14 x16
c17 w15 b7 b8 x15`.split(/\s+/);

/* ---------- Strong verbs: family|infinitive|er form|simple past|participle|s = uses sein|meaning ---------- */
const STRONG = `
1a|bleiben|bleibt|blieb|geblieben|s|to stay
1a|schreiben|schreibt|schrieb|geschrieben||to write
1a|steigen|steigt|stieg|gestiegen|s|to climb
1a|scheinen|scheint|schien|geschienen||to shine, seem
1a|treiben|treibt|trieb|getrieben||to drive, drift
1a|leihen|leiht|lieh|geliehen||to lend
1a|schweigen|schweigt|schwieg|geschwiegen||to be silent
1a|entscheiden|entscheidet|entschied|entschieden||to decide
1a|vermeiden|vermeidet|vermied|vermieden||to avoid
1a|beweisen|beweist|bewies|bewiesen||to prove
1a|verzeihen|verzeiht|verzieh|verziehen||to forgive
1a|umsteigen|steigt um|stieg um|umgestiegen|s|to change trains
1b|greifen|greift|griff|gegriffen||to grab
1b|reiten|reitet|ritt|geritten|s|to ride (a horse)
1b|schneiden|schneidet|schnitt|geschnitten||to cut
1b|leiden|leidet|litt|gelitten||to suffer
1b|pfeifen|pfeift|pfiff|gepfiffen||to whistle
1b|streiten|streitet|stritt|gestritten||to argue
1b|beißen|beißt|biss|gebissen||to bite
1b|reißen|reißt|riss|gerissen||to tear
1b|vergleichen|vergleicht|verglich|verglichen||to compare
1b|streichen|streicht|strich|gestrichen||to paint, cancel
2|fliegen|fliegt|flog|geflogen|s|to fly
2|ziehen|zieht|zog|gezogen||to pull
2|schließen|schließt|schloss|geschlossen||to close
2|verlieren|verliert|verlor|verloren||to lose
2|frieren|friert|fror|gefroren||to freeze
2|bieten|bietet|bot|geboten||to offer
2|verbieten|verbietet|verbot|verboten||to forbid
2|biegen|biegt|bog|gebogen||to bend
2|fließen|fließt|floss|geflossen|s|to flow
2|schießen|schießt|schoss|geschossen||to shoot
2|genießen|genießt|genoss|genossen||to enjoy
2|riechen|riecht|roch|gerochen||to smell
2|kriechen|kriecht|kroch|gekrochen|s|to crawl
2|gießen|gießt|goss|gegossen||to pour
2|fliehen|flieht|floh|geflohen|s|to flee
2|schieben|schiebt|schob|geschoben||to push
2|lügen|lügt|log|gelogen||to lie (untruth)
2|betrügen|betrügt|betrog|betrogen||to cheat
2|wiegen|wiegt|wog|gewogen||to weigh
2|ausziehen|zieht aus|zog aus|ausgezogen||to move out, undress
2|einziehen|zieht ein|zog ein|eingezogen|s|to move in
3a|finden|findet|fand|gefunden||to find
3a|singen|singt|sang|gesungen||to sing
3a|trinken|trinkt|trank|getrunken||to drink
3a|springen|springt|sprang|gesprungen|s|to jump
3a|sinken|sinkt|sank|gesunken|s|to sink
3a|klingen|klingt|klang|geklungen||to sound
3a|binden|bindet|band|gebunden||to tie
3a|zwingen|zwingt|zwang|gezwungen||to force
3a|gelingen|gelingt|gelang|gelungen|s|to succeed
3a|verschwinden|verschwindet|verschwand|verschwunden|s|to disappear
3a|stinken|stinkt|stank|gestunken||to stink
3b|beginnen|beginnt|begann|begonnen||to begin
3b|schwimmen|schwimmt|schwamm|geschwommen|s|to swim
3b|gewinnen|gewinnt|gewann|gewonnen||to win
4|sprechen|spricht|sprach|gesprochen||to speak
4|helfen|hilft|half|geholfen||to help
4|nehmen|nimmt|nahm|genommen||to take
4|brechen|bricht|brach|gebrochen||to break
4|sterben|stirbt|starb|gestorben|s|to die
4|werfen|wirft|warf|geworfen||to throw
4|treffen|trifft|traf|getroffen||to meet
4|stehlen|stiehlt|stahl|gestohlen||to steal
4|empfehlen|empfiehlt|empfahl|empfohlen||to recommend
4|versprechen|verspricht|versprach|versprochen||to promise
4|befehlen|befiehlt|befahl|befohlen||to command
4|erschrecken|erschrickt|erschrak|erschrocken|s|to be startled
4|schmelzen|schmilzt|schmolz|geschmolzen|s|to melt
4|unterbrechen|unterbricht|unterbrach|unterbrochen||to interrupt
4|übernehmen|übernimmt|übernahm|übernommen||to take over
4|mitnehmen|nimmt mit|nahm mit|mitgenommen||to take along
5|geben|gibt|gab|gegeben||to give
5|lesen|liest|las|gelesen||to read
5|sehen|sieht|sah|gesehen||to see
5|essen|isst|aß|gegessen||to eat
5|vergessen|vergisst|vergaß|vergessen||to forget
5|treten|tritt|trat|getreten||to step, kick
5|messen|misst|maß|gemessen||to measure
5|fressen|frisst|fraß|gefressen||to eat (animals)
5|geschehen|geschieht|geschah|geschehen|s|to happen
5|fernsehen|sieht fern|sah fern|ferngesehen||to watch TV
6|fahren|fährt|fuhr|gefahren|s|to drive, go
6|tragen|trägt|trug|getragen||to carry, wear
6|schlagen|schlägt|schlug|geschlagen||to hit
6|waschen|wäscht|wusch|gewaschen||to wash
6|wachsen|wächst|wuchs|gewachsen|s|to grow
6|laden|lädt|lud|geladen||to load
6|abfahren|fährt ab|fuhr ab|abgefahren|s|to depart
6|vorschlagen|schlägt vor|schlug vor|vorgeschlagen||to suggest
7|schlafen|schläft|schlief|geschlafen||to sleep
7|fallen|fällt|fiel|gefallen|s|to fall
7|lassen|lässt|ließ|gelassen||to let, leave
7|halten|hält|hielt|gehalten||to hold, stop
7|raten|rät|riet|geraten||to advise, guess
7|laufen|läuft|lief|gelaufen|s|to run, walk
7|anfangen|fängt an|fing an|angefangen||to begin
7|verlassen|verlässt|verließ|verlassen||to leave
7|empfangen|empfängt|empfing|empfangen||to receive
x|fangen|fängt|fing|gefangen||to catch
x|kommen|kommt|kam|gekommen|s|to come
x|gehen|geht|ging|gegangen|s|to go
x|stehen|steht|stand|gestanden||to stand
x|verstehen|versteht|verstand|verstanden||to understand
x|aufstehen|steht auf|stand auf|aufgestanden|s|to get up
x|zurückkommen|kommt zurück|kam zurück|zurückgekommen|s|to come back
x|tun|tut|tat|getan||to do
x|bitten|bittet|bat|gebeten||to ask for
x|liegen|liegt|lag|gelegen||to lie (be flat)
x|sitzen|sitzt|saß|gesessen||to sit
x|einladen|lädt ein|lud ein|eingeladen||to invite
x|rufen|ruft|rief|gerufen||to call
x|heißen|heißt|hieß|geheißen||to be called
x|hängen|hängt|hing|gehangen||to hang
x|sein|ist|war|gewesen|s|to be
x|haben|hat|hatte|gehabt||to have
x|werden|wird|wurde|geworden|s|to become
x|bringen|bringt|brachte|gebracht||to bring
x|denken|denkt|dachte|gedacht||to think
x|kennen|kennt|kannte|gekannt||to know (someone)
x|wissen|weiß|wusste|gewusst||to know (a fact)
x|rennen|rennt|rannte|gerannt|s|to run
x|können|kann|konnte|gekonnt||can
x|müssen|muss|musste|gemusst||must
x|dürfen|darf|durfte|gedurft||may
x|wollen|will|wollte|gewollt||to want
x|sollen|soll|sollte|gesollt||should
x|mögen|mag|mochte|gemocht||to like`.trim().split('\n').map(l => {
  const [cls, inf, er, pret, part, aux, en] = l.split('|');
  return { cls, inf, er, pret, part, aux: aux ? 'ist' : 'hat', en };
});
