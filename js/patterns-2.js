// Pattern content (part 2 of 3): Cases, Past Tense, and Word Order.
// Line formats are explained at the top of patterns-1.js.

/* ---------- Cases ---------- */
P('c1', 'cases', 'A1', 'der Hund, den Hund', 'Object case: only der changes, to den',
  'When the noun is the thing being acted on, *der* becomes *den* and *ein* becomes *einen*. die, das and the plural do not change.', '', {
  gen: 'acc',
  formula: 'der → den  |  ein → einen  |  die, das, plural stay the same',
  hook: 'Only masculine changes in the accusative. Remember: *n* for object (de*n*, eine*n*).',
  trap: 'After *sein* (Das ist … / Wo ist …), ALWAYS use nominative (der/ein), never den/einen!',
  tag: 'case',
});
P('c2', 'cases', 'A1', 'ich, mich, mir', 'Pronouns: -ch for objects, -r for "to me"',
  'mi*ch*, di*ch* are direct objects; mi*r*, di*r* mean to me, to you. ih*n* and ih*m* carry the same n and m as de*n* and de*m*.', `
Er liebt [mich/mir/ich].|He loves me.
Ich sehe [dich/dir/du].|I see you.
Kennst du [ihn/ihm/er]?|Do you know him?
Ich höre [sie/ihr/ihnen].|I hear her.
Er besucht [uns/wir/unser].|He is visiting us.
Ich rufe [euch/ihr/ihnen] an.|I will call you (all).
Das Buch? Ich lese [es/ihm/ihn].|The book? I am reading it.
Der Kuchen? Ich esse [ihn/es/ihm].|The cake? I am eating it.
Hilf [mir/mich/ich] bitte!|Please help me!
Ich danke [dir/dich/du].|I thank you.
Wir helfen [ihm/ihn/er].|We are helping him.
Ich gebe [ihr/sie/ihn] das Buch.|I give her the book.
Das Auto gehört [uns/wir/unser].|The car belongs to us.
Ich glaube [euch/ihr/euer].|I believe you (all).
Er antwortet [ihnen/sie/ihn].|He answers them.
Kann ich [Ihnen/Sie/Ihr] helfen?|Can I help you? (formal)
Wie geht es [dir/dich/du]?|How are you?
Für [mich/mir/ich] einen Kaffee, bitte.|A coffee for me, please.
Kommst du mit [mir/mich/ich]?|Are you coming with me?`, {
  formula: 'Acc: mich, dich, ihn, sie, es  |  Dat: mir, dir, ihm, ihr, ihm, ihnen',
  hook: 'Pronouns mirror the articles: de*n* → ih*n*, de*m* → ih*m*, de*r* (fem dat) → ih*r*, de*n* (pl dat) → ih*nen*.',
  trap: 'After *helfen, danken, gehören, gefallen* always jump to the dative row (*mir, dir, ihm, ihr*).',
  tag: 'case',
});
P('c3', 'cases', 'A2', 'dem Mann, der Frau, den Kindern', 'Dative: m, r, m, n',
  'Masculine and neuter de*m*, feminine de*r*, plural de*n* and the noun adds *-n*. The same m, r, m, n shows up on ein-, mein-, kein- and dies-.', '', {
  gen: 'dat',
  formula: 'der → dem  |  die → der  |  das → dem  |  pl → den (+n)',
  hook: 'Four-letter chant for dative: **M - R - M - N** (de*m*, de*r*, de*m*, de*n*+n).',
  trap: 'Feminine *der* in dative looks identical to masculine nominative — context tells you who is doing what.',
  tag: 'case',
});
P('c4', 'cases', 'A2', 'mit, von, zu', 'aus, bei, mit, nach, seit, von, zu always take dative',
  'These seven never take anything else: *aus, bei, mit, nach, seit, von, zu*. So the next word ends in m, r or n. Short forms: zum, zur, vom, beim.', `
Ich fahre mit [dem/den/der] Bus.|I go by bus.
Sie kommt aus [der/die/dem] Schweiz.|She comes from Switzerland.
Er wohnt bei [seinen/seine/seiner] Eltern.|He lives with his parents.
Nach [dem/den/das] Essen gehen wir.|After the meal we will go.
Seit [einem/einen/einer] Jahr lerne ich Deutsch.|I have been learning German for a year.
Das ist ein Geschenk von [meiner/meine/meinem] Oma.|That is a present from my grandma.
Ich gehe [zum/zur/zu den] Arzt.|I am going to the doctor.
Wir gehen [zur/zum/zu die] Schule.|We go to school.
Sie spielt mit [dem/das/der] Kind.|She is playing with the child.
Er kommt [vom/von der/von den] Bahnhof.|He is coming from the station.
Ich wohne bei [einer/eine/einem] Freundin.|I am staying with a (female) friend.
Er trinkt aus [der/die/dem] Flasche.|He drinks from the bottle.
Ich rede mit [den/dem/die] Kindern.|I am talking to the children.
Ich bin [beim/bei der/bei den] Bäcker.|I am at the baker's.`, {
  formula: 'aus, bei, mit, nach, seit, von, zu  +  DATIVE (m, r, m, n)',
  hook: 'Always glue short forms: zu+dem = zum, zu+der = zur, von+dem = vom, bei+dem = beim.',
  trap: 'Even *nach* and *zu* (which feel like movement) ALWAYS take dative — never accusative!',
  tag: 'prep',
});
P('c5', 'cases', 'A2', 'für, ohne, durch', 'durch, für, gegen, ohne, um always take accusative',
  '*Durch, für, gegen, ohne, um* take the object case, so only der changes, to den.', `
Das ist für [den/dem/der] Lehrer.|That is for the teacher.
Wir gehen durch [den/dem/der] Park.|We walk through the park.
Ohne [meinen/meinem/meiner] Kaffee geht nichts.|Nothing works without my coffee.
Er fährt gegen [einen/einem/einer] Baum.|He drives into a tree.
Wir sitzen um [den/dem/der] Tisch.|We sit around the table.
Ich kaufe Blumen für [meine/meiner/meinem] Mutter.|I am buying flowers for my mother.
Sie geht ohne [ihren/ihrem/ihrer] Mann.|She is going without her husband.
Das ist für [das/dem/den] Kind.|That is for the child.
Er läuft durch [die/der/dem] Stadt.|He runs through the city.
Wir spielen gegen [die/den/der] Nachbarn.|We are playing against the neighbours.
Ohne [dich/dir/du] gehe ich nicht.|I am not going without you.
Ich habe etwas gegen [den/dem/der] Plan.|I object to the plan.`, {
  formula: 'durch, für, gegen, ohne, um, bis  +  ACCUSATIVE (der → den)',
  hook: 'Acronym **D-O-G-F-U**: Durch, Ohne, Gegen, Für, Um — always accusative!',
  trap: 'Never say *für mir or *ohne dir — always *für mich*, *ohne dich*.',
  tag: 'prep',
});
P('c6', 'cases', 'A2', 'in die Küche, in der Küche', 'Two-way prepositions: moving to = accusative, being at = dative',
  '*an, auf, hinter, in, neben, über, unter, vor, zwischen*. Going somewhere (wohin?) takes accusative. Already there (wo?) takes dative.', `
Ich gehe in [die/der/dem] Küche.|I am going into the kitchen.
Ich bin in [der/die/den] Küche.|I am in the kitchen.
Er legt das Buch auf [den/dem/der] Tisch.|He puts the book on the table.
Das Buch liegt auf [dem/den/der] Tisch.|The book is lying on the table.
Sie stellt die Lampe neben [das/dem/den] Bett.|She puts the lamp next to the bed.
Die Lampe steht neben [dem/das/den] Bett.|The lamp stands next to the bed.
Wir fahren [ans/am/an der] Meer.|We are driving to the sea.
Wir sind [am/ans/an das] Meer.|We are at the sea.
Er hängt das Bild an [die/der/dem] Wand.|He hangs the picture on the wall.
Das Bild hängt an [der/die/den] Wand.|The picture is hanging on the wall.
Die Katze springt auf [den/dem/der] Stuhl.|The cat jumps onto the chair.
Die Katze schläft unter [dem/den/die] Stuhl.|The cat is sleeping under the chair.
Wir gehen [ins/im/in dem] Kino.|We are going to the cinema.
Wir sitzen [im/ins/in das] Kino.|We are sitting in the cinema.
Das Auto steht vor [der/die/den] Tür.|The car is outside the door.
Ich stelle das Rad hinter [das/dem/der] Haus.|I put the bike behind the house.`, {
  formula: 'Wohin? (crossing a border) → Acc   |   Wo? (staying put) → Dat',
  hook: 'Shortcut: *ins/ans* = going into/to; *im/am* = already inside/at.',
  trap: 'Walking *around inside* the park stays dative (*im Park*) because you aren’t entering a new place!',
  tag: 'prep',
});
P('c7', 'cases', 'A2', 'helfen, danken, gehören', 'Verbs that take dative',
  'helfen, danken, gefallen, gehören, glauben, antworten, folgen, passen, schmecken, fehlen. Read them as doing something *to* someone.', `
Ich helfe [dem/den/der] Mann.|I am helping the man.
Das Kleid gefällt [der/die/dem] Frau.|The woman likes the dress.
Das Auto gehört [meinem/meinen/mein] Vater.|The car belongs to my father.
Der Hund folgt [dem/das/den] Kind.|The dog follows the child.
Die Suppe schmeckt [mir/mich/ich].|I like the soup.
Ich danke [Ihnen/Sie/Ihr] sehr.|Thank you very much. (formal)
Du fehlst [mir/mich/ich].|I miss you.
Die Schuhe passen [ihm/ihn/er] nicht.|The shoes do not fit him.
Antworte [der/die/den] Lehrerin!|Answer the teacher!
Glaubst du [mir/mich/ich] nicht?|Don't you believe me?
Das Buch gefällt [den/die/der] Kindern.|The children like the book.
Es tut [mir/mich/ich] leid.|I am sorry.
Was ist [dir/dich/du] passiert?|What happened to you?`, {
  formula: 'helfen, danken, gefallen, gehören, passen, schmecken, fehlen  +  DAT',
  hook: 'With *gefallen / schmecken / fehlen*, the THING is the subject and the PERSON is dative!',
  trap: 'Don’t translate "I like it" word-for-word — say *Es gefällt mir* ("It pleases to me").',
  tag: 'case',
});
P('c8', 'cases', 'B1', 'des Mannes, der Frau', 'Genitive: des + -s, and der',
  'Possession. Masculine and neuter *des* plus *-s* or *-es* on the noun; feminine and plural *der* with nothing added. Also after wegen, trotz, während, statt.', '', {
  gen: 'genv',
  formula: 'der/das → des + Noun-(e)s   |   die/pl → der + Noun',
  hook: 'Short 1-syllable der/das nouns take *-es* (des Mannes, des Kindes); longer ones take *-s* (des Lehrers).',
  trap: 'Don’t forget the trailing -s on the noun itself (*des Mannes, NOT *des Mann).',
  tag: 'case',
});
P('c9', 'cases', 'A2', 'mein, meine, meinen', 'Possessives take the same endings as ein',
  'mein, dein, sein, ihr, unser, euer all copy *ein/eine/einen/einem/einer*. Pick the owner first, then the ending from the noun that follows.', `
Das ist [mein/meine/meinen] Bruder.|That is my brother.
Das ist [meine/mein/meiner] Schwester.|That is my sister.
Ich suche [meinen/mein/meinem] Schlüssel.|I am looking for my key.
Er liebt [seine/seiner/sein] Frau.|He loves his wife.
Sie liebt [ihren/seinen/ihr] Mann.|She loves her husband.
Sie hilft [ihrem/ihren/ihr] Bruder.|She is helping her brother.
Wir verkaufen [unser/unsere/unseren] Haus.|We are selling our house.
Wo sind [deine/dein/deinen] Schuhe?|Where are your shoes?
Ist das [dein/deine/deinen] Auto?|Is that your car?
Ich fahre mit [meiner/meine/meinem] Freundin.|I am travelling with my girlfriend.
Er sucht [seinen/ihren/sein] eigenen Hund.|He is looking for his own dog.
Wo ist [euer/eure/euren] Lehrer?|Where is your (all) teacher?
Das sind [unsere/unser/unseren] Kinder.|Those are our children.
Das ist das Zimmer [meiner/meine/mein] Schwester.|That is my sister's room.`, {
  formula: 'Owner (mein/dein/sein/ihr/unser/euer) + ein-ending from the NOUN',
  hook: 'Two-step pick: WHO owns it? → base word. WHAT gender/case is the owned thing? → ending.',
  trap: '*euer* drops its inner e whenever an ending is added: *eure*, *euren*, *eurem*.',
  tag: 'case',
});
P('a1', 'cases', 'B1', 'der große Hund, dem großen Hund', 'Adjectives after der/die/das: only -e and -en',
  'The article already shows the case, so the adjective relaxes. *-e* in five basic spots (der, die, das as subject; die, das as object). *-en* everywhere else.', '', {
  gen: 'weak',
  formula: 'der/die/das + Adj + (-e in 5 basic spots, -en everywhere else)',
  hook: 'Picture a **L-shaped pan** in the table: Nom (der, die, das) + Acc (die, das) = **-e**. Everything else = **-en**.',
  trap: 'Plural after *die* is ALWAYS **-en**: die groß*en* Hunde (never -e)!',
  tag: 'adj',
});
P('a2', 'cases', 'B1', 'ein großer Hund, ein neues Auto', 'Adjectives after ein: the missing ending moves over',
  '*ein* hides the gender in three spots, so the adjective shows it: ein groß*er* Hund, ein neu*es* Auto. Everywhere else it behaves like after der/die/das.', '', {
  gen: 'mixed',
  formula: 'ein (no ending) → Adj shows -er/-es  |  otherwise like der/die/das',
  hook: 'German always wants the case/gender signal shown ONCE: ein groß*er* Mann, ein neu*es* Haus.',
  trap: 'Watch out for *mein/kein/dein* in dative & genitive — always **-en**!',
  tag: 'adj',
});
P('a3', 'cases', 'B1', 'kalter Kaffee, frisches Brot', 'Adjectives with no article wear the article\'s ending',
  'No article at all, so the adjective takes the ending der/die/das would have: de*r* Kaffee, kalt*er* Kaffee; mit de*m* Wasser, mit kalt*em* Wasser.', '', {
  gen: 'strongadj',
  formula: 'no article  →  Adj steals the ending of der/die/das',
  hook: 'Say the article in your head: mit (de*m*) kalt*em* Wasser, kalt*er* (de*r*) Kaffee.',
  trap: 'Even *dative plural* steals *-n*: mit klein*en* Kindern.',
  tag: 'adj',
});
P('c10', 'cases', 'B1', 'den Studenten, dem Jungen', 'Some der-nouns add -(e)n outside the subject',
  'Males in -e, and people in -ent, -ant, -ist, add *-n* or *-en* in every form except the subject: der Junge, den Junge*n*.', `
Ich kenne den [Studenten/Student/Studente].|I know the student.
Der [Student/Studenten/Studentes] schläft.|The student is asleep.
Ich helfe dem [Jungen/Junge/Jungem].|I am helping the boy.
Der [Junge/Jungen/Junger] spielt Fußball.|The boy is playing football.
Wir fragen den [Polizisten/Polizist/Polizistes].|We ask the police officer.
Sie spricht mit dem [Kollegen/Kollege/Kolleges].|She is talking to the colleague.
Das ist das Haus des [Nachbarn/Nachbar/Nachbarem].|That is the neighbour's house.
Kennen Sie [Herrn/Herr/Herren] Schmidt?|Do you know Mr Schmidt?
Ich sehe einen [Elefanten/Elefant/Elefante].|I see an elephant.
Der Arzt hilft dem [Patienten/Patient/Patiente].|The doctor helps the patient.
Der [Löwe/Löwen/Löwer] ist müde.|The lion is tired.
Er hat keinen [Namen/Name/Namens].|He has no name.`, {
  formula: 'N-declension (male -e, -ent, -ant, -ist): add -(e)n in Acc/Dat/Gen',
  hook: 'Only the nominative singular stays bare: *der* Student → den/dem/des Student*en*.',
  trap: 'Notice *der Herr* takes only *-n* in singular (*Herrn* Schmidt), *-en* in plural (*die Herren*).',
  tag: 'case',
});
P('c11', 'cases', 'A2', 'ich wasche mich', 'Reflexives: sich for er, sie, es and plural sie',
  'Same as the object pronouns, except third person is always *sich*. If there is another object, yours goes dative: Ich wasche *mir* die Hände.', `
Ich wasche [mich/mir/sich].|I wash myself.
Er freut [sich/ihn/ihm].|He is happy.
Wir treffen [uns/sich/wir] um acht.|We are meeting at eight.
Setz [dich/dir/sich] bitte!|Please sit down!
Sie interessieren [sich/uns/ihnen] für Musik.|They are interested in music.
Erinnerst du [dich/dir/sich] an ihn?|Do you remember him?
Ich wasche [mir/mich/sich] die Hände.|I wash my hands.
Putz [dir/dich/sich] die Zähne!|Brush your teeth!
Ihr müsst [euch/sich/ihr] beeilen.|You (all) have to hurry.
Ich ziehe [mir/mich/sich] eine Jacke an.|I am putting on a jacket.
Er zieht [sich/mich/ihm] an.|He is getting dressed.
Ich kann [mir/mich/sich] das nicht vorstellen.|I can't imagine that.`, {
  formula: 'mich / dich / sich / uns / euch / sich   (dative: mir / dir when there is an object)',
  hook: 'Check if there is a body part or clothing item: if yes, use *mir/dir* (*Ich putze mir die Zähne*).',
  trap: 'Don’t use *sich* for *wir* or *ihr* — it is *wir treffen uns* and *ihr beeilt euch*!',
  tag: 'case',
});
P('c12', 'cases', 'B1', 'warten auf, denken an', 'Verb + fixed preposition',
  'The preposition belongs to the verb. Learn the pair: warten *auf*, denken *an*, Angst *vor*, träumen *von*, sich freuen *auf* (coming up) or *über* (already here).', `
Ich warte [auf/für/an] den Bus.|I am waiting for the bus.
Sie denkt [an/für/zu] ihren Freund.|She is thinking of her boyfriend.
Er hat Angst [vor/von/für] Spinnen.|He is afraid of spiders.
Ich interessiere mich [für/in/an] Kunst.|I am interested in art.
Ich freue mich [auf/für/an] morgen.|I am looking forward to tomorrow.
Wir sprechen [über/an/für] das Wetter.|We are talking about the weather.
Das hängt [von/an/auf] dir ab.|That depends on you.
Er fragt [nach/für/um] dem Weg.|He asks the way.
Sie bittet [um/für/nach] Hilfe.|She asks for help.
Ich träume [von/über/an] einem Haus am Meer.|I dream of a house by the sea.
Pass [auf/an/über] dich auf!|Take care of yourself!
Ich bin stolz [auf/von/an] dich.|I am proud of you.
Es riecht [nach/von/wie] Kaffee.|It smells of coffee.
Glaubst du [an/in/auf] Geister?|Do you believe in ghosts?
Er nimmt [an/in/auf] einem Kurs teil.|He is taking part in a course.
Sie kümmert sich [um/für/über] die Kinder.|She looks after the children.`, {
  formula: 'Verb + fixed prep (+ fixed case)',
  hook: 'Compare: *sich freuen auf* (future excitement) vs *sich freuen über* (happy right now).',
  trap: 'Don’t translate English prepositions literally (~~warten für~~ is wrong — always *warten auf*!).',
  tag: 'prep',
});
P('c13', 'cases', 'B1', 'damit, darauf, womit', 'da- and wo- replace "it" and "what"',
  'For things, not people, glue *da-* (it, that) or *wo-* (what) to the preposition. Add an r before a vowel: da*r*auf, wo*r*an.', `
Der Stift? Ich schreibe [damit/mit ihn/darauf].|The pen? I am writing with it.
[Worauf/Wofür/Auf wen] wartest du? Auf den Bus.|What are you waiting for? The bus.
[Auf wen/Worauf/Auf wem] wartest du? Auf Anna.|Who are you waiting for? Anna.
Das Spiel? Ich freue mich [darauf/auf es/dafür].|The match? I am looking forward to it.
[Woran/Wovon/An wen] denkst du? An die Arbeit.|What are you thinking about? Work.
Dort ist ein Tisch. [Darunter/Unter ihn/Darin] liegt die Katze.|There is a table. The cat is lying under it.
[Womit/Mit wem/Wofür] fährst du? Mit dem Zug.|How are you getting there? By train.
[Mit wem/Womit/Mit wen] fährst du? Mit Paul.|Who are you going with? Paul.
Ich habe nichts [dagegen/gegen es/dafür].|I have nothing against it.
[Worüber/Worum/Über wen] lacht ihr? Über den Film.|What are you laughing about? The film.
[Wovon/Von wem/Woran] träumst du? Vom Urlaub.|What are you dreaming of? The holidays.
Hier ist eine Kiste. Was ist [darin/in sie/daran]?|Here is a box. What is in it?`, {
  formula: 'Things: da(r)- / wo(r)- + prep   |   People: prep + wen/wem/ihn/sie',
  hook: 'Insert the extra **r** whenever the preposition starts with a vowel: da*r*auf, wo*r*über, da*r*an.',
  trap: 'Never use *damit* or *worauf* for a person — ask *Auf wen wartest du?* for Anna!',
  tag: 'prep',
});
P('c14', 'cases', 'A2', 'stellen / stehen, legen / liegen', 'Action vs position verb pairs',
  'Movement verbs (*stellen, legen, setzen, hängen* = put) take **accusative**. Position verbs (*stehen, liegen, sitzen, hängen* = be) take **dative**.', '', {
  gen: 'twoWay',
  formula: 'stellen/legen/setzen + ACC (wohin?)   |   stehen/liegen/sitzen + DAT (wo?)',
  hook: 'Action verbs are weak/regular (stellte/gestellt). Position verbs are strong/staying (stand/gestanden)!',
  trap: 'Only *hängen* uses the same spelling for both — check if the sentence is moving it or just describing where it hangs.',
  tag: 'prep',
});
P('c15', 'cases', 'B1', 'Ich gebe dem Kind das Buch / Ich gebe es ihm', 'Object order: Dative before Accusative for nouns; Acc first for pronouns',
  'With two **nouns**, put **Dative before Accusative** (person first, thing second). When **both are pronouns**, flip it: **Accusative before Dative** (*es ihm*). If one is a pronoun, the pronoun goes first.', `
> Ich gebe dem_Kind das_Buch.|I give the child the book.
> Er kauft seiner_Frau einen_Ring.|He buys his wife a ring.
> Ich gebe es ihm.|I give it to him.
> Kannst du es mir geben?|Can you give it to me?
> Sie zeigt ihn uns.|She shows it (masc) to us.
> Wir schicken sie dir morgen.|We will send it (fem/pl) to you tomorrow.
Ich gebe [es ihm/ihm es/es ihn].|I give it to him.|two pronouns: Accusative comes BEFORE Dative
Ich erkläre [dem Schüler die Regel/die Regel dem Schüler/den Schüler der Regel].|I explain the rule to the pupil.|two nouns: Dative comes BEFORE Accusative
Er zeigt [mir das Foto/das Foto mir/mich das Foto].|He shows me the photo.|one pronoun + one noun: pronoun comes first
Kannst du [sie mir/mir sie/ihr sie] leihen?|Can you lend it (fem) to me?|two pronouns: Accusative before Dative`, {
  formula: '2 nouns: Dat → Acc   |   2 pronouns: Acc → Dat   |   mixed: pronoun first',
  hook: 'Easy mantra: **"I give it to him"** matches German **"Ich gebe es ihm"** word-for-word!',
  trap: 'Never say ~~Ich gebe ihm es~~ — when both are pronouns, *es* must jump in front.',
  tag: 'order',
});
P('c16', 'cases', 'A2', 'dieser, jeder, welcher, mancher', 'der-words copy the exact endings of der/die/das',
  'Words like *dieser* (this), *jeder* (every), *welcher* (which), *mancher* (many a) and *alle* (all) wear the exact same endings as der, die, das, den, dem, des.', `
[Dieser/Diesen/Diesem] Tisch ist neu.|This table is new.
Ich kaufe [diesen/dieser/diesem] Mantel.|I am buying this coat.
Wir fahren mit [diesem/diesen/dieser] Bus.|We are taking this bus.
[Jede/Jeder/Jedes] Woche lerne ich etwas Neues.|Every week I learn something new.
Ich trinke [jeden/jeder/jedem] Morgen Kaffee.|I drink coffee every morning.
[Welches/Welcher/Welche] Buch liest du gerade?|Which book are you reading right now?
In [welcher/welche/welchem] Stadt wohnst du?|In which city do you live?
[Alle/Aller/Allen] Kinder spielen im Garten.|All the children are playing in the garden.
Er spricht mit [allen/alle/aller] Kollegen.|He speaks with all the colleagues.
[Manche/Mancher/Manches] Leute schlafen lange.|Some people sleep late.`, {
  formula: 'dies-/jed-/welch-/manch-  +  r / e / s / n / m / s',
  hook: 'Look at the last letter of *der/die/das/den/dem* and snap it onto *dies-*, *jed-*, *welch-*.',
  trap: '*jeden Morgen* is accusative (time expression without a preposition)!',
  tag: 'case',
});
P('c17', 'cases', 'C1', 'aufgrund, anhand, infolge, innerhalb', 'Formal genitive prepositions',
  'Academic, legal, and news German uses genitive prepositions constantly: *aufgrund* (due to), *anhand* (using/based on), *infolge* (as a result of), *innerhalb* (within), *außerhalb* (outside), *mithilfe* (with the help of), *zugunsten* (in favour of).', `
[Aufgrund/Wegen/Mit] des starken Regens fällt das Fest aus.|Due to the heavy rain the festival is cancelled.
[Anhand/Innerhalb/Trotz] eines Beispiels wird die Regel klar.|By means of an example the rule becomes clear.
[Infolge/Außerhalb/Statt] der Wirtschaftskrise stiegen die Preise.|As a result of the economic crisis prices rose.
Bitte antworten Sie [innerhalb/außerhalb/aufgrund] einer Woche.|Please reply within one week.
Die Wohnung liegt [außerhalb/innerhalb/mithilfe] des Zentrums.|The flat lies outside the city centre.
[Mithilfe/Infolge/Zugunsten] moderner Technik arbeiten wir schneller.|With the help of modern technology we work faster.
Die Entscheidung fiel [zugunsten/aufgrund/anhand] der Kinder.|The decision fell in favour of the children.
Er handelte [trotz/wegen/während] des großen Risikos mutig.|He acted bravely despite the great risk.`, {
  formula: 'aufgrund · anhand · infolge · innerhalb · außerhalb · mithilfe · zugunsten  +  GEN',
  hook: 'Spot the noun ending: *des …-(e)s* (masc/neut) or *der …* (fem/pl).',
  trap: 'With plural nouns lacking an article (e.g. *innerhalb drei Tagen*), German switches to dative so the case stays visible.',
  tag: 'prep',
});
P('c18', 'cases', 'B1', 'etwas Gutes, nichts Neues, der Deutsche', 'Adjectival nouns keep their adjective endings',
  'After *etwas, nichts, viel, wenig, alles*, adjectives become capitalized neuter nouns ending in *-es* (or *-en* in dative). People-adjectives like *der Deutsche, der Bekannte* change endings just like adjectives!', `
Ich wünsche dir alles [Gute/Gutes/Guten]!|I wish you all the best!
Gibt es etwas [Neues/Neue/Neuen]?|Is there anything new?
Ich habe nichts [Interessantes/Interessante/Interessanten] gehört.|I heard nothing interesting.
Wir haben viel [Schönes/Schöne/Schönen] gesehen.|We saw many lovely things.
Er ist [Deutscher/Deutsche/Deutschen].|He is German.
[Der Deutsche/Der Deutscher/Den Deutsche] spricht schnell.|The German man speaks fast.
Ich kenne einen [Bekannten/Bekannte/Bekannter] in Wien.|I know an acquaintance in Vienna.
Das ist das Buch einer [Bekannten/Bekannte/Bekannter].|That is the book of a (female) acquaintance.`, {
  formula: 'etwas/nichts/viel + Adj-es (capital!)   |   der/ein + Bekannt-e/-er/-en',
  hook: 'Capital letter because it acts as a noun — but the ending behaves 100% like an adjective!',
  trap: 'Notice: *alles Gute* (weak -e after *alles*), vs *etwas Gutes / nichts Neues* (strong -es).',
  tag: 'adj',
});
P('c19', 'cases', 'A2', 'Mir ist kalt, Mir tut der Kopf weh', 'Dative of sensation and body parts',
  'To say how you feel physically or what hurts, German puts the **person in dative** (*mir, dir, ihm, ihr*), NOT nominative! *Mir ist kalt* = "To me it is cold".', `
[Mir/Ich/Mich] ist kalt.|I am cold.|Mir ist kalt = I feel cold (Ich bin kalt = I am an unfriendly person!)
[Ist dir/Bist du/Ist dich] warm genug?|Are you warm enough?
[Ihm/Er/Ihn] ist plötzlich schwindelig.|He suddenly feels dizzy.
[Mir/Ich/Mich] tut der Rücken weh.|My back hurts.|weh tun puts the owner in dative
[Ihr/Sie/Ihnen] tut der Kopf weh.|Her head hurts.
[Mir/Mich/Ich] ist schlecht.|I feel sick (nauseous).
Tut [dir/dich/du] das Knie weh?|Does your knee hurt?
! Ich bin kalt.|Mir ist kalt.|Never say "Ich bin kalt" unless you mean you are emotionally cold!|I am cold.|Mich ist kalt./Ich habe kalt.`, {
  formula: 'Mir/Dir/Ihm/Ihr + ist + kalt/warm/schlecht/schwindelig',
  hook: 'Keep a body part owner in dative too: *Mir tut der Zahn weh* (never *Mein Zahn tut mir mich*).',
  trap: 'Saying *Ich bin heiß/kalt* sounds funny in German — it describes your personality!',
  tag: 'case',
});

/* ---------- Past ---------- */
P('t1', 'past', 'A1', 'gemacht, gekauft, gearbeitet', 'Regular: ge- + stem + -t',
  'Wrap the stem: *ge*mach*t*. Stems ending in t or d get *-et*: gearbeit*et*.', '', {
  gen: 'weakpart',
  formula: 'haben + … + ge-STEM-(e)t',
  hook: 'Think of *ge- … -t* as a sandwich around the verb stem.',
  trap: 'Stems ending in *-t, -d, -fn, -gn* need the cushion *-e-*: ge*arbeit*et*, ge*öffn*et*.',
  tag: 'past',
});
P('t2', 'past', 'A2', 'verkauft, studiert, bezahlt', 'No ge- if the verb starts be-, ver-, er-, ent-, zer- or ends -ieren',
  'Unstressed prefixes *be-, ge-, er-, ver-, ent-, zer-* and all *-ieren* verbs skip the ge-.', `
verkaufen = verkauft / geverkauft / vergekauft / verkaufen|to sell
machen = gemacht / macht / gemachen / gemachet|to make
studieren = studiert / gestudiert / studieren / gestudieren|to study
bezahlen = bezahlt / gebezahlt / begezahlt / bezahlen|to pay
besuchen = besucht / gebesucht / begesucht / besuchen|to visit
erklären = erklärt / geerklärt / ergeklärt / erklären|to explain
erzählen = erzählt / geerzählt / ergezählt / erzählen|to tell
entschuldigen = entschuldigt / geentschuldigt / entgeschuldigt / entschuldigen|to excuse
telefonieren = telefoniert / getelefoniert / telefonieren / getelefonieren|to phone
reparieren = repariert / gerepariert / reparieren / gereparieren|to repair
passieren = passiert / gepassiert / passieren / gepassieren|to happen
lernen = gelernt / lernt / gelernen / gelernet|to learn
kochen = gekocht / kocht / gekochen / gekochet|to cook
verstehen = verstanden / geverstanden / vergestanden / versteht|to understand
bekommen = bekommen / gebekommen / begekommen / bekommt|to get
vergessen = vergessen / gevergessen / vergegessen / vergesst|to forget
zerstören = zerstört / gezerstört / zergestört / zerstören|to destroy`, {
  ask: 'Past participle',
  formula: 'be-/ge-/er-/ver-/ent-/zer-/emp-  OR  -ieren  →  NO ge-!',
  hook: 'Chant the banned prefixes: **be-ge-er-ver-ent-zer-emp** and **-ieren**!',
  trap: 'Forgetting and saying *gebezahlt or *gestudiert is one of the easiest habits to fix.',
  tag: 'past',
});
P('t3', 'past', 'A2', 'aufgemacht, angerufen', 'Separable verbs trap the ge- in the middle',
  'prefix + *ge* + rest: auf*ge*macht, an*ge*rufen.', `
aufmachen = auf*ge*macht / geaufmacht / aufmacht / aufgemachen|to open
anrufen = an*ge*rufen / geanrufen / angeruft / anrufen|to call
einkaufen = ein*ge*kauft / geeinkauft / einkauft / eingekaufen|to shop
aufstehen = auf*ge*standen / geaufstanden / aufgesteht / aufstanden|to get up
ankommen = an*ge*kommen / geankommen / angekommt / ankommen|to arrive
mitnehmen = mit*ge*nommen / gemitnommen / mitgenehmt / mitnommen|to take along
fernsehen = fern*ge*sehen / gefernsehen / ferngeseht / fernsehen|to watch TV
zumachen = zu*ge*macht / gezumacht / zumacht / zugemachen|to close
ausgehen = aus*ge*gangen / geausgangen / ausgegeht / ausgangen|to go out
abholen = ab*ge*holt / geabholt / abholt / abgeholen|to pick up
anfangen = an*ge*fangen / geanfangen / angefangt / anfangen|to begin
zurückkommen = zurück*ge*kommen / gezurückkommen / zurückgekommt / zurückkommen|to come back`, {
  ask: 'Past participle',
  formula: 'PREFIX + ge + STEM + -t/-en',
  hook: 'The *ge-* simply hops right into the crack where the prefix snaps off.',
  trap: 'If the main verb is strong, keep its strong participle inside: an*gerufen*, auf*gestanden*.',
  tag: 'past',
});
P('t4', 'past', 'A2', 'ist gefahren, hat gegessen', 'sein for moving or changing, haben for the rest',
  'Going from A to B (gehen, fahren, fliegen) or changing state (aufwachen, sterben, werden) uses *sein*. So do sein, bleiben and passieren. Everything else uses *haben*.', `
Ich [bin/habe] nach Hause gegangen.|I went home.
Er [hat/ist] einen Apfel gegessen.|He ate an apple.
Wir [sind/haben] nach Italien gefahren.|We drove to Italy.
Sie [hat/ist] viel gearbeitet.|She worked a lot.
Das Flugzeug [ist/hat] gelandet.|The plane has landed.
Ich [habe/bin] gut geschlafen.|I slept well.
Ich [bin/habe] eingeschlafen.|I fell asleep.
Was [ist/hat] passiert?|What happened?
Wir [sind/haben] zu Hause geblieben.|We stayed at home.
Er [ist/hat] Arzt geworden.|He became a doctor.
Ich [habe/bin] einen Film gesehen.|I watched a film.
Du [bist/hast] spät aufgestanden.|You got up late.
Der Mann [ist/hat] gestorben.|The man died.
Sie [hat/ist] ein Buch gelesen.|She read a book.
Wir [haben/sind] viel gelacht.|We laughed a lot.
Ich [bin/habe] nie in Wien gewesen.|I have never been to Vienna.
Die Kinder [sind/haben] schnell gelaufen.|The children ran fast.
Er [hat/ist] seinen Schlüssel verloren.|He lost his key.`, {
  formula: 'sein: movement A→B, state change, sein/bleiben/passieren  |  haben: the rest',
  hook: 'Notice the subtle pair: *Ich habe geschlafen* (sleeping) vs *Ich bin eingeschlafen* (fell asleep = state change!).',
  trap: 'Don’t forget *bleiben* (stay) uses *sein* even though you aren’t moving!',
  tag: 'past',
});
const family = (id, teaser, title, rule, cls, formula, hook) => P(id, 'past', 'A2', teaser, title, rule, '', {
  gen: 'ablaut', cls, formula, hook, trap: 'Don’t add regular -te/-t endings to strong family verbs!', tag: 'past',
});
family('s1', 'schreiben, schrieb, geschrieben', 'Family ei, ie, ie (and ei, i, i)', 'An *ei* verb moves to *ie, ie* or short *i, i*: schreiben, schr*ie*b, geschr*ie*ben; beißen, b*i*ss, geb*i*ssen. A hard sound after the vowel (f, t, ss) usually gives the short version.', ['1a', '1b'], 'ei → ie → ie   |   ei → i → i', 'Soft ending (b, g, n, h): long ie. Hard ending (f, t, ss, ch): short i.');
family('s2', 'fliegen, flog, geflogen', 'Family ie, o, o', '*ie* turns to *o* and stays there: fliegen, fl*o*g, gefl*o*gen. lügen and betrügen join in.', ['2'], 'ie / ü → o → o', 'Once it flips to o in the past, it stays o in the participle!');
family('s3', 'singen, sang, gesungen', 'Family i, a, u (and i, a, o)', 'Exactly sing, sang, sung. Before n + another consonant it is *i, a, u*. Before a double nn or mm it ends in *o*: beginnen, beg*a*nn, beg*o*nnen.', ['3a', '3b'], 'i → a → u  (or i → a → o before nn/mm)', 'English has the exact same family: sing/sang/sung, drink/drank/drunk, swim/swam/swum!');
family('s4', 'sprechen, sprach, gesprochen', 'Family e, a, o', 'speak, spoke, spoken: *e, a, o*. l, m, r or ch next to the vowel is the hint. These also change e to i in the present: er spr*i*cht.', ['4'], 'e → a → o  (present er: i)', 'Notice English break/broke/broken, steal/stole/stolen.');
family('s5', 'geben, gab, gegeben', 'Family e, a, e', '*a* in the simple past, then back to the original *e*: geben, g*a*b, geg*e*ben.', ['5'], 'e → a → e', 'Participle bounces right back to the infinitive e: *gegeben, gesehen, gelesen*.');
family('s6', 'fahren, fuhr, gefahren', 'Families a, u, a and a, ie, a', 'The participle goes back to the infinitive vowel. The middle is *u* (fahren, f*u*hr) or *ie* (schlafen, schl*ie*f).', ['6', '7'], 'a → u → a   |   a → ie → a', 'In present er/du these take an umlaut: fährt, schläft, läuft!');
P('t5', 'past', 'B1', 'brachte, dachte, kannte', 'Mixed verbs: vowel change plus -te',
  'A vowel change like a strong verb and *-te / -t* like a regular one. bring, brought and think, thought do the same thing in English.', `
bringen (ich …) = br*a*ch*te* / brang / bringte / brach|I brought
denken (ich …) = d*a*ch*te* / denkte / dank / dach|I thought
kennen (ich …) = k*a*nn*te* / kennte / kann / konnte|I knew (someone)
nennen (ich …) = n*a*nn*te* / nennte / nann / nonnte|I named
brennen (es …) = br*a*nn*te* / brennte / brann / bronnte|it burned
rennen (ich …) = r*a*nn*te* / rennte / rann / ronnte|I ran
wissen (ich …) = w*u*ss*te* / wisste / wasste / wies|I knew (a fact)
bringen (ich habe …) = gebr*a*ch*t* / gebrungen / gebringt / gebrachen|I have brought
denken (ich habe …) = ged*a*ch*t* / gedenkt / gedanken / gedachen|I have thought
kennen (ich habe …) = gek*a*nn*t* / gekennt / gekannen / gekonnt|I have known (someone)
wissen (ich habe …) = gew*u*ss*t* / gewisst / gewissen / gewussen|I have known (a fact)
rennen (ich bin …) = ger*a*nn*t* / gerennt / gerannen / geronnen|I have run`, {
  ask: 'Past form',
  formula: 'Strong vowel change + weak -te / ge-…-t',
  hook: 'Direct English cousins: bring/brought = bringen/brachte, think/thought = denken/dachte!',
  trap: 'Don’t confuse *ich kannte* (knew a person) with *ich konnte* (could / was able to).',
  tag: 'past',
});
P('t6', 'past', 'A2', 'war, hatte, konnte', 'Simple past: -te, and modals lose the umlaut',
  'Regular verbs and modals add *-te*. Modals drop the umlaut: können, k*o*nnte. ich and er are always identical. In speech you mainly need war, hatte and the modals.', `
Ich [war/wart/ware/bin] gestern krank.|I was ill yesterday.
Wir [waren/war/wart/warst] im Kino.|We were at the cinema.
Er [hatte/habte/hattet/hat] gestern keine Zeit.|He had no time yesterday.
Ich [konnte/könnte/kannte/konntet] gestern nicht kommen.|I couldn't come yesterday.
Er [musste/müsste/musst/mussten] gestern arbeiten.|He had to work yesterday.
Sie [wollte/will/wolltet/wolltest] gestern anrufen, aber sie hatte keine Zeit.|She wanted to call yesterday but had no time.
Als Kind [durfte/dürfte/darf/durftet] ich nicht fernsehen.|As a child I wasn't allowed to watch TV.
Du [warst/war/wart/warest] gestern nicht da.|You weren't there yesterday.
Er [machte/mache/machtet/gemacht] die Tür zu und ging.|He closed the door and left.
Ich [wusste/wisste/weiß/wusstet] es damals nicht.|I didn't know it then.
Es [gab/gebte/gibt/gabt] früher hier ein Café.|There used to be a café here.
Ich [fragte/fragtet/gefragt/fragtest] ihn gestern.|I asked him yesterday.`, {
  formula: 'ich = er  |  modals drop the umlaut (konnte, musste, durfte)',
  hook: 'In conversation, use *Perfekt* for almost everything — except *war, hatte, gab, modals*, which stay simple past!',
  trap: 'An umlaut turns past into "would": *konnte* (could) vs *könnte* (might/could politely).',
  tag: 'past',
});
P('t7', 'past', 'B1', 'Nachdem ich gegessen hatte, ging ich', 'Pluperfect: the past before the past',
  'Use *hatte* or *war* + participle for the earlier event in the past — especially after *nachdem* (after).', `
Nachdem ich gegessen [hatte/habe/war], ging ich spazieren.|After I had eaten, I went for a walk.
Als ich ankam, [war/ist/hatte] der Zug schon abgefahren.|When I arrived, the train had already departed.
Er sagte, er [hatte/hat/war] den Schlüssel verloren.|He said he had lost the key.
Sie [war/hatte/ist] schon eingeschlafen, als ich anrief.|She had already fallen asleep when I called.
Nachdem wir den Film gesehen [hatten/haben/waren], gingen wir essen.|After we had seen the film, we went to eat.
Ich wusste nicht, dass er schon gegangen [war/hatte/ist].|I didn't know that he had already left.
> Nachdem er die_Hausaufgaben gemacht hatte, spielte er Fußball.|After he had done his homework, he played football.`, {
  formula: 'hatte / war (slot 2) + … + participle (END)',
  hook: 'Same helper rules as Perfekt (movement/change = *war*, rest = *hatte*), just shifted back one tense.',
  trap: 'After *nachdem*, always step back one tense from the main clause!',
  tag: 'past',
});
P('t8', 'past', 'B2', 'Ich habe nicht kommen können', 'Past modals & double infinitive at the end',
  'With a modal + another verb in Perfekt or Konjunktiv II, both verbs sit as infinitives at the end (*… kommen können*). In a *weil/dass* clause, *hat/hätte* jumps BEFORE the double infinitive!', `
Ich habe gestern nicht kommen [können/gekonnt/könnt].|I couldn't come yesterday.
Er hat lange warten [müssen/gemusst/müsst].|He had to wait a long time.
Wir haben das Auto nicht reparieren [lassen/gelassen/lasst].|We couldn't have the car repaired.
Er hätte das wissen [müssen/gemusst/wusste].|He should have known that.
Sie sagte, dass sie nicht [hat kommen können/kommen können hat/gekonnt hat kommen].|She said that she wasn't able to come.|In a sub-clause, hat jumps in front of the double infinitive!
Ich glaube, dass er es [hätte schaffen können/schaffen können hätte/gekonnt hätte].|I think he could have managed it.`, {
  formula: 'hat/hätte + … + Infinitiv + Modal-Infinitiv (no ge-!)',
  hook: 'In conversation, simple past (*Ich konnte nicht kommen*) is shorter and more natural — you mainly hear the double infinitive in *hätte … müssen/können*!',
  trap: 'Never use *gekonnt/gemusst* when another infinitive is sitting next to it!',
  tag: 'past',
});
P('t9', 'past', 'A2', 'ging, stand, kam, tat', 'Lone-wolf strong verbs (everyday essentials)',
  'A small VIP group doesn’t fit the standard vowel families, yet you use them every hour: *gehen, stehen, kommen, tun, liegen, sitzen, rufen, heißen*.', '', {
  gen: 'strongX',
  formula: 'gehen → ging → gegangen  |  stehen → stand → gestanden  |  kommen → kam → gekommen',
  hook: 'Learn these in a 3-beat rhythm: *tun–tat–getan, liegen–lag–gelegen, sitzen–saß–gesessen*.',
  trap: 'Don’t mix up *legen* (lay, weak: gelegt) and *liegen* (lie, strong: gelegen)!',
  tag: 'past',
});
P('t10', 'past', 'B2', 'das schlafende Kind, der geschriebene Brief', 'Participles as adjectives: -end (active) vs Partizip II (done)',
  'Add *-d* to an infinitive (*schlafend*) for something **happening right now** (active). Use the past participle (*geschrieben*) for something **already completed** (passive). Then add normal adjective endings!', `
Das [schlafende/geschlafene/schlafen] Kind ist süß.|The sleeping child is cute.|Partizip I (-end) = active, happening now
Der [geschriebene/schreibende/schreiben] Brief liegt dort.|The written letter is lying there.|Partizip II = completed / passive
Die [lachenden/gelachten/lachen] Schüler laufen heraus.|The laughing pupils run out.
Das [gekochte/kochende/kochen] Wasser ist kalt geworden.|The boiled water has gone cold.
Vorsicht vor dem [kochenden/gekochten/kochen] Wasser!|Careful with the boiling water!
Die [geöffnete/öffnende/öffnen] Tür zeigt den Garten.|The opened door shows the garden.
Er hat ein [gebrauchtes/brauchendes/brauchen] Auto gekauft.|He bought a used car.`, {
  formula: 'infinitive + -d + adj-ending (active)   |   Partizip II + adj-ending (done)',
  hook: '*kochendes* Wasser = boiling right now; *gekochtes* Wasser = boiled earlier.',
  trap: 'Remember to glue the normal adjective ending right after -d: das schlafend*e* Kind.',
  tag: 'adj',
});

/* ---------- Word Order ---------- */
P('w1', 'order', 'A1', 'Heute gehe ich', 'The verb is always the second element',
  'Anything can go first, but the *verb sits second*. If you start with a time or place, the subject hops behind the verb.', `
> Heute gehe ich ins_Kino.|Today I am going to the cinema.
> Morgen kommt mein_Bruder.|My brother is coming tomorrow.
> Am_Montag arbeitet sie nicht.|She isn't working on Monday.
> In_Berlin wohnen viele_Menschen.|Many people live in Berlin.
> Jetzt trinke ich einen_Kaffee.|Now I am drinking a coffee.
> Manchmal kocht er für_uns.|Sometimes he cooks for us.
> Nächste_Woche fahren wir nach_Hamburg.|Next week we are going to Hamburg.
> Das_Buch lese ich morgen.|I will read the book tomorrow.
> Um_acht_Uhr beginnt der_Film.|The film starts at eight.
> Hier kann man gut essen.|You can eat well here.
> Vielleicht hat er recht.|Maybe he is right.
> Im_Sommer schwimmen wir im_See.|In summer we swim in the lake.`, {
  formula: '[ANY 1 ELEMENT]  +  [VERB]  +  [SUBJECT if moved]  +  …',
  hook: 'Count **ideas (slots)**, NOT words: *Nächste Woche* is 2 words, but only 1 time slot!',
  trap: 'Don’t carry over English *Heute ich gehe* — the verb NEVER slips to slot 3.',
  tag: 'order',
});
P('w2', 'order', 'A1', 'Ich muss … arbeiten', 'Two verbs make a bracket: one second, one last',
  'The conjugated verb stays second. The infinitive or participle goes to the *very end*, and everything else sits between them.', `
> Ich muss heute lange arbeiten.|I have to work late today.
> Wir wollen am_Samstag tanzen.|We want to dance on Saturday.
> Kannst du mir bitte helfen?|Can you please help me?|Kannst du bitte mir helfen?
> Ich habe gestern Pizza gegessen.|I ate pizza yesterday.
> Er ist nach_Hause gegangen.|He went home.
> Wir haben den_Film schon gesehen.|We have already seen the film.|Wir haben schon den_Film gesehen.
> Sie möchte ein_neues_Auto kaufen.|She would like to buy a new car.
> Hast du gut geschlafen?|Did you sleep well?
> Man darf hier nicht rauchen.|You may not smoke here.
> Ich werde dich morgen anrufen.|I will call you tomorrow.
> Er hat seine_Schlüssel verloren.|He has lost his keys.
> Gestern konnte ich nicht schlafen.|I couldn't sleep yesterday.`, {
  formula: '[Slot 1]  [VERB 1]  +  [… middle …]  +  [VERB 2 (END)].',
  hook: 'Imagine bookends holding the whole sentence tight: *Ich [habe] gestern viel Pizza [gegessen].*',
  trap: 'Don’t follow English *Ich habe gegessen Pizza* — kick the participle all the way to the period!',
  tag: 'order',
});
P('w3', 'order', 'A2', 'weil ich müde bin', 'weil, dass, wenn, ob, obwohl send the verb to the end',
  'After *weil, dass, wenn, ob, obwohl, damit, bevor, als* the conjugated verb goes last.', `
> Ich bleibe zu_Hause, weil ich müde bin.|I am staying home because I am tired.
> Er sagt, dass er keine_Zeit hat.|He says that he has no time.
> Ich weiß nicht, ob sie kommt.|I don't know whether she is coming.
> Ich komme, wenn ich fertig bin.|I'll come when I am finished.
> Sie lernt Deutsch, weil sie in_Berlin wohnt.|She is learning German because she lives in Berlin.
> Ich glaube, dass du recht hast.|I think that you are right.
> Er arbeitet, obwohl er krank ist.|He is working although he is ill.
> Weißt du, wo der_Bahnhof ist?|Do you know where the station is?
> Ich hoffe, dass du kommen kannst.|I hope that you can come.
> Ruf mich an, bevor du gehst.|Call me before you go.`, {
  formula: '…, weil / dass / wenn / ob / obwohl  +  Subject … [VERB-END].',
  hook: 'A comma + subordinator kicks the conjugated verb straight to the period.',
  trap: 'With two verbs, the conjugated one goes VERY last: …, dass du kommen *kannst*.',
  tag: 'order',
});
P('w4', 'order', 'B1', 'Wenn es regnet, bleibe ich', 'A clause in front counts as the first element: verb, comma, verb',
  'The whole first clause fills slot one, so the main verb comes straight after the comma: … *regnet, bleibe* ich.', `
> Wenn es regnet, bleibe ich zu_Hause.|If it rains, I stay at home.
> Weil er krank ist, kommt er nicht.|Because he is ill, he isn't coming.
> Als ich klein war, wohnten wir in_Köln.|When I was little, we lived in Cologne.
> Wenn du willst, können wir gehen.|If you want, we can go.
> Obwohl es kalt ist, trägt er keine_Jacke.|Although it is cold, he isn't wearing a jacket.
> Bevor ich schlafe, lese ich ein_Buch.|Before I sleep, I read a book.
> Dass du hier bist, freut mich.|I am glad that you are here.
> Wenn ich Zeit habe, rufe ich dich an.|If I have time, I will call you.
> Während sie kocht, hört sie Musik.|While she cooks, she listens to music.
> Nachdem wir gegessen hatten, gingen wir spazieren.|After we had eaten, we went for a walk.`, {
  formula: '[Clause 1 … VERB 1],  [VERB 2]  [Subject]  …',
  hook: 'The legendary German **Verb-Comma-Verb** kiss: *regnet, bleibe*!',
  trap: 'Never say ~~Wenn es regnet, ich bleibe~~ — the main verb MUST touch the comma.',
  tag: 'order',
});
P('w5', 'order', 'A1', 'Wo wohnst du?', 'Question word, verb, subject',
  'With a question word: *W-word, verb, subject*. Yes/no questions start with the verb.', `
> Wo wohnst du?|Where do you live?
> Was machst du heute?|What are you doing today?
> Kommst du morgen mit?|Are you coming along tomorrow?
> Wie heißt deine_Schwester?|What is your sister called?
> Wann fährt der_Zug ab?|When does the train leave?
> Warum lernst du Deutsch?|Why are you learning German?
> Haben Sie ein_Zimmer frei?|Do you have a room free?
> Woher kommen Sie?|Where do you come from?
[Wo/Wohin/Woher] wohnst du?|Where do you live?
[Wohin/Wo/Woher] gehst du?|Where are you going (to)?
[Woher/Wo/Wohin] kommst du? Aus Wien.|Where do you come from? Vienna.
[Wer/Wen/Wem] ist das?|Who is that?
[Wen/Wer/Wem] liebst du?|Who do you love?
[Wem/Wen/Wer] hilfst du?|Who are you helping?
[Wie viel/Wie viele/Wie lange] kostet das?|How much is that?
[Wie viele/Wie viel/Wie oft] Kinder haben Sie?|How many children do you have?
[Welches/Welche/Welcher] Buch liest du?|Which book are you reading?`, {
  formula: 'W-word + VERB + Subject?   |   Yes/No: VERB + Subject?',
  hook: 'Notice **wo / wohin / woher**: where (at) / where to / where from!',
  trap: 'German has no "do you" helper — just put the verb directly first (*Kommst du?*).',
  tag: 'order',
});
P('w6', 'order', 'A2', 'morgen mit dem Bus nach Köln', 'Time, manner, place',
  'English goes place then time. German goes *when, how, where*: morgen, mit dem Bus, nach Köln.', `
> Ich fahre morgen mit_dem_Bus nach_Köln.|I am going to Cologne by bus tomorrow.
> Wir gehen heute zusammen ins_Kino.|We are going to the cinema together today.
> Er fährt jeden_Tag mit_dem_Rad zur_Arbeit.|He cycles to work every day.
> Sie fliegt im_Juli allein nach_Spanien.|She is flying to Spain alone in July.
> Ich bin gestern schnell nach_Hause gelaufen.|I ran home quickly yesterday.
> Wir waren letztes_Jahr mit_Freunden in_Wien.|We were in Vienna with friends last year.
> Er geht am_Abend gern in_den_Park.|He likes going to the park in the evening.
> Ich treffe dich um_acht vor_dem_Kino.|I will meet you outside the cinema at eight.`, {
  formula: 'Te-Ka-Mo-Lo:  Time (when)  →  Cause (why)  →  Manner (how)  →  Place (where)',
  hook: 'Opposite of English! Put the clock/day FIRST and the destination LAST.',
  trap: 'Don’t forget *nach Hause* goes near the very end before any final verb.',
  tag: 'order',
});
P('w7', 'order', 'A2', 'nicht, kein', 'kein for nouns without the, nicht for everything else',
  '*kein* replaces ein or nothing. *nicht* handles the rest: it goes before the adjective, place or manner it denies, and at the end when it denies the whole sentence.', `
Ich habe [kein/nicht/keinen] Auto.|I don't have a car.
Ich habe [keinen/nicht/kein] Hunger.|I'm not hungry.
Das ist [nicht/kein/keine] gut.|That is not good.
Ich kenne den Mann [nicht/kein/keinen].|I don't know the man.
Wir haben [keine/nicht/kein] Zeit.|We have no time.
Er kommt heute [nicht/kein/nein].|He isn't coming today.
Ich trinke [keinen/nicht/keine] Kaffee.|I don't drink coffee.
Das ist [nicht/kein/keines] mein Auto.|That is not my car.
> Ich komme heute nicht.|I am not coming today.
> Das_Wetter ist nicht schön.|The weather is not nice.
> Er wohnt nicht in_Berlin.|He doesn't live in Berlin.
> Ich verstehe dich nicht.|I don't understand you.
> Sie hat mich nicht gesehen.|She didn't see me.
> Wir können leider nicht kommen.|Unfortunately we can't come.`, {
  formula: 'ein / Ø + Noun → kein   |   der / mein / adj / verb → nicht',
  hook: 'Say "no [noun]"? Use **kein**! Say "not [something]"? Use **nicht**!',
  trap: 'Never say ~~Ich habe nicht ein Auto~~ — always collapse it into *Ich habe kein Auto*.',
  tag: 'order',
});
P('w8', 'order', 'B1', 'um zu lernen', 'zu + infinitive at the end; um … zu = in order to',
  '*zu* stands right before the last verb. Separable verbs swallow it: auf*zu*stehen. *um … zu* is in order to, *ohne … zu* is without doing.', `
> Ich lerne, um in_Berlin zu arbeiten.|I am studying in order to work in Berlin.
> Es ist schön, dich zu sehen.|It is nice to see you.
> Ich habe keine_Lust, heute zu kochen.|I don't feel like cooking today.
> Er ging, ohne etwas zu sagen.|He left without saying anything.
> Vergiss nicht, die_Tür zuzumachen.|Don't forget to close the door.
> Ich versuche, früher aufzustehen.|I am trying to get up earlier.
> Sie hat angefangen, Klavier zu spielen.|She has started playing the piano.
Es ist wichtig, genug [zu schlafen/schlafen/schlafen zu].|It is important to sleep enough.
Ich muss jetzt [gehen/zu gehen/gehen zu].|I have to go now.
Er spart, [um/für/zu] ein Auto zu kaufen.|He is saving in order to buy a car.
Ich versuche, dich [anzurufen/zu anrufen/anrufen zu].|I'll try to call you.
Hör auf [zu reden/reden/redend]!|Stop talking!`, {
  formula: '…, um / ohne / anstatt + … + zu + INFINITIVE',
  hook: 'Separable verbs sandwich *zu* right inside: *an*zu*rufen*, *auf*zu*stehen*, *zu*zu*machen*!',
  trap: 'Modals (*können, müssen, wollen*) and *gehen/sehen/hören* NEVER take *zu*!',
  tag: 'order',
});
P('w9', 'order', 'B1', 'der Mann, der dort steht', 'Relative clauses: der/die/das again, verb last',
  'The relative word is just *der/die/das* in the case its own clause needs: der (subject), den (object), dem (after mit, helfen). The verb goes last.', `
Der Mann, [der/den/dem] dort steht, ist mein Vater.|The man who is standing there is my father.
Der Mann, [den/der/dem] ich sehe, ist mein Vater.|The man I see is my father.
Der Mann, [dem/den/der] ich helfe, ist nett.|The man I am helping is nice.
Die Frau, [die/der/den] hier wohnt, ist Ärztin.|The woman who lives here is a doctor.
Die Frau, mit [der/die/dem] ich arbeite, heißt Eva.|The woman I work with is called Eva.
Das Buch, [das/den/dem] ich lese, ist gut.|The book I am reading is good.
Die Leute, [die/denen/der] hier arbeiten, sind nett.|The people who work here are nice.
Die Freunde, mit [denen/den/die] ich reise, sind lustig.|The friends I travel with are funny.
Das Haus, in [dem/das/den] wir wohnen, ist alt.|The house we live in is old.
Der Film, [den/der/dem] wir gesehen haben, war lang.|The film we saw was long.
> Das ist der_Mann, der mir geholfen hat.|That is the man who helped me.
> Ich suche ein_Café, das heute offen ist.|I am looking for a café that is open today.`, {
  formula: 'Gender from the noun BEFORE  |  Case from the clause AFTER  |  Verb LAST',
  hook: 'Only **dative plural** changes from the normal article: *den → denen* (*mit denen ich reise*).',
  trap: 'German NEVER drops the relative pronoun ("the book I read" MUST be *das Buch, **das** ich lese*).',
  tag: 'order',
});
P('w10', 'order', 'A2', 'denn, deshalb, weil', 'Three kinds of connector, three verb positions',
  '*und, aber, oder, denn, sondern* change nothing. *deshalb, trotzdem, dann* fill slot one, so the verb comes next. *weil, obwohl, wenn* push the verb to the end.', `
Ich bin müde, [aber/obwohl/trotzdem] ich gehe tanzen.|I'm tired but I'm going dancing.
Ich bin müde, [trotzdem/aber/obwohl] gehe ich tanzen.|I'm tired; I'm going dancing anyway.
Ich gehe tanzen, [obwohl/trotzdem/aber] ich müde bin.|I'm going dancing although I'm tired.
Es regnet, [deshalb/weil/denn] bleibe ich hier.|It's raining, so I'm staying here.
Ich bleibe hier, [weil/denn/deshalb] es regnet.|I'm staying here because it is raining.
Ich bleibe hier, [denn/weil/deshalb] es ist kalt.|I'm staying here, as it is cold.
Das ist nicht rot, [sondern/denn/oder] blau.|That isn't red but blue.
Erst esse ich, [dann/weil/wenn] gehe ich.|First I'll eat, then I'll go.
Ich weiß nicht, [ob/dass/denn] er kommt.|I don't know whether he is coming.
Ich spreche langsam, [damit/um/deshalb] du mich verstehst.|I speak slowly so that you understand me.
> Es ist spät, deshalb gehe ich.|It is late, so I am going.
> Er ist reich, aber er ist nicht glücklich.|He is rich, but he is not happy.
> Es war teuer, trotzdem habe ich es gekauft.|It was expensive; I bought it anyway.`, {
  formula: 'Pos 0 (ADUSO): normal  |  Pos 1 (deshalb/trotzdem): Verb next  |  Sub (weil/obwohl): Verb LAST',
  hook: 'Acronym **ADUSO** = *Aber, Denn, Und, Sondern, Oder* — zero effect on word order!',
  trap: 'In spoken German people sometimes put verb-second after *weil*, but in writing ALWAYS kick the verb to the end.',
  tag: 'order',
});
P('w11', 'order', 'B1', 'entweder … oder, je … desto', 'Two-part connectors',
  'Balanced pairs join thoughts cleanly: *entweder … oder* (either/or), *weder … noch* (neither/nor), *sowohl … als auch* (both/and), *nicht nur … sondern auch* (not only/but also), *zwar … aber* (admittedly/but), *je … desto* (the more/the more).', `
Wir fahren [entweder/weder/sowohl] nach Rom oder nach Wien.|We are going either to Rome or to Vienna.
Ich trinke [weder/entweder/nicht nur] Kaffee noch Tee.|I drink neither coffee nor tea.
Er spricht [sowohl/entweder/weder] Deutsch als auch Englisch.|He speaks both German and English.
Das Hotel ist nicht nur teuer, [sondern auch/als auch/aber] laut.|The hotel is not only expensive but also loud.
Der Film war [zwar/weder/je] lang, aber sehr spannend.|Admittedly the film was long, but very exciting.
Je mehr ich lerne, [desto/als/sondern] leichter wird es.|The more I learn, the easier it gets.
> Je früher wir losfahren, desto besser.|The earlier we leave, the better.
> Sie kann sowohl singen als auch tanzen.|She can both sing and dance.`, {
  formula: 'je + Comp + … + VERB,  desto + Comp + VERB + Subj',
  hook: 'Spot the word order in *je … desto*: *je* kicks the verb to the end; *desto* pulls the verb right behind the comparative!',
  trap: 'Never say *entweder … noch* — pair *entweder* with *oder*, and *weder* with *noch*!',
  tag: 'order',
});
P('w12', 'order', 'A2', 'Weißt du, wann er kommt?', 'Indirect questions send the verb to the end',
  'Embed a question inside another sentence (*Weißt du, …?*, *Ich frage mich, …*) and the question word acts like *weil*: **verb goes last**. For yes/no questions, use *ob* (whether).', `
Weißt du, [wann der Zug kommt/wann kommt der Zug/ob kommt der Zug]?|Do you know when the train arrives?
Können Sie mir sagen, [wo der Bahnhof ist/wo ist der Bahnhof/dass der Bahnhof ist]?|Can you tell me where the station is?
Ich weiß nicht, [ob/wann/dass] er morgen Zeit hat.|I don't know whether he has time tomorrow.
Ich frage mich, [warum sie so spät kommt/warum kommt sie so spät/ob sie so spät].|I wonder why she is arriving so late.
> Weißt du, wie spät es ist?|Do you know what time it is?
> Ich weiß nicht, ob es heute regnet.|I don't know whether it is raining today.
> Sag mir bitte, was passiert ist.|Please tell me what happened.`, {
  formula: 'Main clause,  [W-word / ob]  +  Subject … [VERB-END]',
  hook: 'Polite upgrade: instead of asking *Wo ist der Bahnhof?* directly, soften it with *Können Sie mir sagen, wo der Bahnhof ist?*',
  trap: 'Never use *wenn* for "whether" — ALWAYS use *ob*!',
  tag: 'order',
});
P('w13', 'order', 'B2', 'um … zu vs damit; ohne … zu vs ohne dass', 'Same subject takes zu; different subject takes dass/damit',
  'Use *um … zu / ohne … zu / anstatt … zu* when **both clauses share the same subject**. When the **subject changes**, switch to *damit / ohne dass / anstatt dass* (verb last).', `
Ich lerne Deutsch, [um/damit/dass] in Berlin zu studieren.|I study German in order to study in Berlin.|same subject (I → I)
Ich erkläre es langsam, [damit/um/ohne] du es verstehst.|I explain it slowly so that you understand it.|different subjects (I → you)
Er ging weg, [ohne/ohne dass/damit] sich zu verabschieden.|He left without saying goodbye.|same subject (he → he)
Er ging weg, [ohne dass/ohne/anstatt] wir es merkten.|He left without us noticing.|different subjects (he → we)
[Anstatt/Anstatt dass/Ohne dass] zu arbeiten, spielt er den ganzen Tag.|Instead of working, he plays all day.|same subject
Sie half mir, [anstatt dass/anstatt/um] ich allein suchen musste.|She helped me instead of me having to search alone.|different subjects`, {
  formula: 'SAME subject → um/ohne/anstatt … zu + inf  |  DIFFERENT → damit/ohne dass/anstatt dass + verb-end',
  hook: 'Ask: "WHO does the second action?" Same person = short *zu*. New person = *damit / dass*.',
  trap: 'Never say *um du es zu verstehen* — use *damit* whenever there is a new subject!',
  tag: 'order',
});
P('w14', 'order', 'B2', 'Nachfeld: long comparisons and phrases after the bracket', 'Nachfeld: what is allowed after the final verb',
  'The verb bracket normally closes the sentence — EXCEPT for *als/wie* comparisons, *zu*-clauses, and long heavy prepositional phrases that flow better right after the final verb.', `
> Ich habe gestern mehr gearbeitet als du.|I worked more yesterday than you.
> Er hat das schneller erledigt als erwartet.|He finished that faster than expected.
> Sie hat sich entschlossen, morgen zu fahren.|She decided to leave tomorrow.
> Wir haben den ganzen Abend gesprochen über unsere Pläne.|We spoke all evening about our plans.
Er hat heute viel besser gespielt [als gestern/gestern als/wie gestern].|He played much better today than yesterday.
Das war komplizierter [als ich dachte/ich dachte als/wie ich dachte].|That was more complicated than I thought.`, {
  formula: '[… Verb-END]  +  als/wie …  OR  heavy extra phrase',
  hook: 'In spoken German, speakers often let *als du* or a long *über …* tail sit comfortably outside the bracket.',
  trap: 'Short core objects (*den Brief*, *ihm*) must stay INSIDE the bracket — never push them outside!',
  tag: 'order',
});
P('w15', 'order', 'C1', 'das gestern veröffentlichte Buch', 'Extended participial attributes (Linksattribut)',
  'Formal German packs an entire relative clause BETWEEN the article and the noun: *der Mann, der laut lacht* → *der laut lachende Mann*. Always read backwards from the **noun**!', `
das [gestern veröffentlichte/veröffentlichte gestern/veröffentlich] Buch|the book published yesterday|read right-to-left: Buch ← veröffentlichte ← gestern
die [im Garten spielenden/spielenden im Garten/gespielten im Garten] Kinder|the children playing in the garden
ein [von allen gelobter/gelobter von allen/lobender von allen] Film|a film praised by everyone
die [schnell wachsende/schnell gewachsene/wachsende schnell] Stadt|the rapidly growing city
der [seit Jahren geplante/planende seit Jahren/seit Jahren planende] Bau|the building planned for years
eine [kaum zu lösende/kaum lösende/gelöste kaum] Aufgabe|a task that is hardly solvable|zu + Partizip I = "that can/must be …"`, {
  formula: '[Article]  +  [extra details … Participle + ending]  +  [NOUN]',
  hook: 'Decoder trick: jump from the *article* straight to the *capitalized NOUN*, then read the middle backward!',
  trap: 'With *zu + -end*, it means "to be done / can be done": *eine kaum zu lösende Aufgabe*.',
  tag: 'order',
});
