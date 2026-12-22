/* Data bank for empirical offline testing & fluency training:
   - CTEST_PASSAGES: 15 unseen German passages (3 per CEFR A1–C1) for authentic C-Tests (20 gaps each).
   - EIT_BANK: 36 unseen German sentences (6 Pienemann stages × 6 items: 3 Form A + 3 Form B).
   - BEND_STAGE: maps every BENDS family in js/sentences.js to Pienemann stage 1–6.
   - FLUENCY_PROMPTS: 15 everyday 4/3/2 speaking/writing prompts (3 per CEFR A1–C1).
   - NATIVE_AUDIO_LINKS: curated external native German listening resources by level.
   DOM-free, so test/check.js can verify every passage, sentence, and stage mapping in Node. */

const CTEST_PASSAGES = [
  /* ---------- A1 (3 passages) ---------- */
  {
    id: 'ct_a1_1', level: 'A1', title: 'Am Samstagmorgen', topic: 'Weekend routine',
    skip: ['Bäcker', 'Sonntag', 'Samstag', 'Thomas', 'Küche'],
    text: 'Am Samstag schlafe ich immer lange und trinke zuerst Kaffee. Danach gehe ich zu Fuß in die kleine Stadt und kaufe frisches Brot bei dem freundlichen Mann im Laden. Mein Freund kommt um elf Uhr vorbei und bringt warme Brötchen für uns beide mit. Wir sitzen zusammen am Tisch, essen Käse und Obst und reden über die ganze Woche. Nach dem Essen räumen wir schnell alles auf und machen einen langen Spaziergang durch den ruhigen Park hinter dem Bahnhof. Dort scheint die Sonne sehr warm und viele Kinder spielen laut auf der grünen Wiese.',
  },
  {
    id: 'ct_a1_2', level: 'A1', title: 'Im Supermarkt', topic: 'Shopping',
    skip: ['Supermarkt', 'Euro', 'Kasse', 'Anna'],
    text: 'Heute Nachmittag brauche ich noch Milch, Eier und frisches Gemüse für das Abendessen. Ich nehme meine große Tasche aus dem Flur und laufe schnell zur nächsten Straße. Im Geschäft suche ich zuerst Tomaten, Kartoffeln und einen kleinen Salat aus dem Regal. Dann finde ich guten Käse und eine Flasche Wasser ohne Gas ganz hinten links. Leider ist die Schlange vor dem Bezahlen heute ziemlich lang, aber die junge Frau arbeitet sehr schnell und freundlich. Zu Hause koche ich sofort eine heiße Suppe mit Brot für meine müde Familie.',
  },
  {
    id: 'ct_a1_3', level: 'A1', title: 'Meine neue Wohnung', topic: 'Home',
    skip: ['Berlin', 'Sofa', 'Balkon', 'Lisa'],
    text: 'Seit einem Monat wohne ich in einer hellen Wohnung im zweiten Stock. Sie hat ein großes Zimmer, eine moderne Küche und ein kleines Bad mit Dusche. Neben dem Fenster steht mein neuer Schreibtisch aus Holz und darauf liegt immer ein blaues Buch. Am Abend mache ich eine kleine Lampe an und höre leise Musik oder schreibe meinen Eltern eine kurze Nachricht. Meine Nachbarn sind sehr nett und helfen mir oft mit den schweren Paketen aus der Post. Deshalb fühle ich mich hier schon nach wenigen Wochen richtig wohl.',
  },

  /* ---------- A2 (3 passages) ---------- */
  {
    id: 'ct_a2_1', level: 'A2', title: 'Ein verpasster Zug', topic: 'Travel',
    skip: ['München', 'Frankfurt', 'Bahnhof', 'Uhr', 'Gleis'],
    text: 'Gestern wollte ich pünktlich mit dem frühen Zug nach München fahren. Weil mein Wecker leider nicht geklingelt hatte, bin ich zwanzig Minuten zu spät aus dem Haus gerannt. Auf dem Weg zur Haltestelle musste ich noch an einer roten Ampel warten und habe den Bus knapp verpasst. Als ich endlich auf dem Bahnsteig ankam, fuhr der Zug gerade langsam aus dem Bahnhof hinaus. Zum Glück gab es eine Stunde später eine zweite Verbindung ohne Umsteigen nach Süden. In der Zwischenzeit habe ich mir einen heißen Tee gekauft und ruhig gelesen.',
  },
  {
    id: 'ct_a2_2', level: 'A2', title: 'Beim Arzt', topic: 'Health',
    skip: ['Doktor', 'Montag', 'Apotheke', 'Tee'],
    text: 'Am Montagmorgen hatte ich starke Kopfschmerzen und ein leichtes Fieber beim Aufstehen. Deshalb habe ich sofort bei meinem Hausarzt angerufen und einen Termin für den Vormittag bekommen. Im Wartezimmer musste ich nur eine Viertelstunde warten, bis mich die freundliche Helferin aufgerufen hat. Der Arzt hat mich genau untersucht und mir gesagt, dass ich eine kleine Erkältung habe. Er hat mir ein Rezept für gute Tabletten gegeben und viel Ruhe und warmen Tee empfohlen. Nach drei Tagen im Bett ging es mir wieder deutlich besser.',
  },
  {
    id: 'ct_a2_3', level: 'A2', title: 'Geburtstag im Garten', topic: 'Celebration',
    skip: ['Juli', 'Stefan', 'Garten', 'Salat'],
    text: 'Letztes Wochenende haben wir den dreißigsten Geburtstag meiner älteren Schwester im Garten gefeiert. Schon am frühen Nachmittag haben alle Freunde geholfen, die langen Tische zu decken und bunte Lichter zwischen den Bäumen aufzuhängen. Mein Vater hat Gemüse und Würstchen gegrillt, während meine Mutter einen leckeren Kartoffelsalat vorbereitet hat. Gegen Abend fing es kurz an zu regnen, aber wir sind schnell zusammen unter das große Dach gerückt. Dort haben wir noch stundenlang gelacht, alte Geschichten erzählt und zusammen viel Musik gehört. Erst nach Mitternacht sind die letzten Gäste nach Hause gegangen.',
  },

  /* ---------- B1 (3 passages) ---------- */
  {
    id: 'ct_b1_1', level: 'B1', title: 'Homeoffice oder Büro?', topic: 'Work',
    skip: ['Homeoffice', 'Corona', 'Büro', 'Team'],
    text: 'Immer mehr Menschen in Deutschland arbeiten zumindest an einigen Tagen der Woche von zu Hause aus. Dadurch sparen sie nicht nur viel Zeit im täglichen Verkehr, sondern können ihre Arbeit oft auch flexibler planen. Andererseits fehlt manchen Angestellten der persönliche Austausch mit ihren Kollegen bei einer gemeinsamen Pause in der Kantine. Wenn schwierige Fragen schnell geklärt werden müssen, ist ein kurzes Gespräch vor Ort meistens viel einfacher als eine lange E-Mail. Deshalb entscheiden sich viele Firmen inzwischen für ein gemischtes Modell, das die Vorteile beider Seiten miteinander verbindet. So bleibt der Kontakt im Team erhalten und die Zufriedenheit steigt.',
  },
  {
    id: 'ct_b1_2', level: 'B1', title: 'Sprachen im Alltag lernen', topic: 'Learning',
    skip: ['Alltag', 'Vokabeln', 'Podcast', 'Deutsch'],
    text: 'Wer eine fremde Sprache wirklich sicher sprechen möchte, muss sie regelmäßig in echten Situationen anwenden. Viele Lernende verbringen anfangs Stunden mit Tabellen und Regeln, trauen sich aber kaum, Fehler vor anderen Menschen zu machen. Dabei zeigt die Erfahrung, dass gerade das aktive Sprechen und Schreiben neue Wörter am festesten im Gedächtnis verankert. Schon zwanzig Minuten lautes Lesen oder ein kurzes Gespräch mit einem Freund bewirken mehr als ein ganzes Wochenende voller Auswendiglernen. Wichtig ist außerdem, sich nicht zu überfordern, sondern jeden Tag mit Interesse dranzubleiben.',
  },
  {
    id: 'ct_b1_3', level: 'B1', title: 'Fahrradstadt der Zukunft', topic: 'Environment',
    skip: ['Europa', 'Kopenhagen', 'Münster', 'Fahrrad'],
    text: 'In vielen europäischen Städten wächst der Wunsch nach sauberer Luft und sicheren Wegen für Radfahrer. Statt immer breitere Straßen für den Autoverkehr zu bauen, verwandeln kluge Planer alte Parkplätze in grüne Flächen und geschützte Radspuren. Anfangs beschweren sich manche Autofahrer und Geschäftsleute über den Verlust der direkten Parkmöglichkeiten vor der Tür. Doch nach einigen Monaten merken fast alle, dass belebte Straßen ohne Lärm deutlich mehr Kunden und Familien anziehen. Wenn außerdem Busse und Bahnen zuverlässig fahren, lassen viele Bürger ihr eigenes Fahrzeug gerne in der Garage stehen.',
  },

  /* ---------- B2 (3 passages) ---------- */
  {
    id: 'ct_b2_1', level: 'B2', title: 'Aufmerksamkeit im digitalen Zeitalter', topic: 'Society',
    skip: ['Smartphone', 'Studien', 'Alltag', 'Forschung'],
    text: 'Die ständige Erreichbarkeit durch mobile Geräte verändert unsere Fähigkeit zur tiefen Konzentration spürbar. Kaum hat man sich in einen anspruchsvollen Text vertieft, unterbricht ein kurzes Signal auf dem Bildschirm den gesamten Gedankengang. Selbst wenn man nicht sofort nachsieht, verbraucht das bloße Wissen um neue Nachrichten wertvolle geistige Energie. Psychologen weisen darauf hin, dass bereits eine kleine räumliche Distanz zum Telefon die Arbeitsleistung erheblich verbessern kann. Wer sich feste Zeiten für E-Mails und soziale Medien einrichtet, gewinnt nicht nur Produktivität, sondern auch spürbare innere Ruhe zurück.',
  },
  {
    id: 'ct_b2_2', level: 'B2', title: 'Die Rückkehr der Nachtzüge', topic: 'Mobility',
    skip: ['Wien', 'Paris', 'Europa', 'Zürich', 'Nachtzüge'],
    text: 'Nachdem Nachtzüge jahrelang als unrentabel galten und zahlreiche Strecken eingestellt wurden, erleben sie derzeit eine überraschende Wiedergeburt. Reisende schätzen zunehmend die Möglichkeit, abends bequem einzusteigen und am nächsten Morgen ausgeruht mitten im Zentrum einer fremden Metropole anzukommen. Im Vergleich zum Kurzstreckenflug verursacht die Fahrt über Schienen nur einen Bruchteil der klimaschädlichen Emissionen. Dennoch stehen die Bahngesellschaften vor erheblichen technischen Hürden, weil unterschiedliche Stromsysteme und veraltete Wagen den grenzüberschreitenden Betrieb verteuern. Ohne langfristige politische Unterstützung dürfte der Ausbau dieses Netzes daher nur schleppend vorankommen.',
  },
  {
    id: 'ct_b2_3', level: 'B2', title: 'Ehrenamt und Zusammenhalt', topic: 'Community',
    skip: ['Deutschland', 'Vereine', 'Feuerwehr', 'Sportverein'],
    text: 'Millionen Menschen engagieren sich hierzulande unbezahlt in Vereinen, sozialen Initiativen oder lokalen Kulturprojekten. Ohne diese freiwillige Arbeit würden weder unzählige Jugendmannschaften trainieren können noch kleine Bibliotheken und Nachbarschaftszentren dauerhaft geöffnet bleiben. Gleichzeitig klagen viele Organisationen darüber, dass es immer schwieriger wird, jüngere Mitglieder für langfristige Ämter mit fester Verantwortung zu gewinnen. Während kurzfristige Projekte auf große Resonanz stoßen, schrecken bürokratische Hürden und hohe zeitliche Verpflichtungen viele Interessierte ab. Um diesen Trend umzukehren, sind flexiblere Strukturen und eine stärkere öffentliche Anerkennung dringend erforderlich.',
  },

  /* ---------- C1 (3 passages) ---------- */
  {
    id: 'ct_c1_1', level: 'C1', title: 'Sprachwandel und Gelassenheit', topic: 'Linguistics',
    skip: ['Duden', 'Sprachpflege', 'Latein', 'Goethe'],
    text: 'Kaum ein kulturelles Thema vermag so leidenschaftliche Debatten auszulösen wie der vermeintliche Verfall der eigenen Muttersprache. Immer wenn neue Wendungen aus der Jugendsprache oder dem Englischen in den allgemeinen Gebrauch eindringen, fürchten Kritiker um Präzision und Eleganz des Ausdrucks. Eine nüchterne sprachwissenschaftliche Betrachtung zeigt hingegen, dass lebendige Sprachen sich seit jeher im ständigen Umbruch befunden haben. Was einer Generation als nachlässige Modeerscheinung gilt, wird von der nächsten häufig als unverzichtbarer Bestandteil des gehobenen Stils empfunden. Entscheidend für gelungene Verständigung bleibt weniger die starre Bewahrung vergangener Normen als die Fähigkeit, das Register angemessen auf den jeweiligen Kontext abzustimmen.',
  },
  {
    id: 'ct_c1_2', level: 'C1', title: 'Zufall und Erkenntnis in der Wissenschaft', topic: 'Science',
    skip: ['Nobelpreis', 'Labor', 'Theorie', 'Hypothese'],
    text: 'In der öffentlichen Wahrnehmung erscheint wissenschaftlicher Fortschritt meist als geradlinige Abfolge genialer Einfälle und streng geplanter Experimente. Tatsächlich verdanken sich bemerkenswert viele Durchbrüche einer unerwarteten Beobachtung, die den ursprünglichen Erwartungen der Forschenden geradezu widersprach. Entscheidend ist dabei keineswegs bloßes Glück, sondern die geistige Offenheit, eine scheinbare Störung als Hinweis auf einen bislang übersehenen Zusammenhang ernst zu nehmen. Wer zu starr an seiner Ausgangsthese festhält, übersieht womöglich genau jene Abweichung, die ein ganzes Forschungsfeld nachhaltig umzuwälzen vermag. Große Entdeckungen entstehen somit meist an der produktiven Schnittstelle zwischen methodischer Disziplin und geduldiger Aufmerksamkeit für das Unvorhergesehene.',
  },
  {
    id: 'ct_c1_3', level: 'C1', title: 'Grenzen der Effizienz', topic: 'Philosophy',
    skip: ['Optimierung', 'Ökonomie', 'Technik', 'Gesellschaft'],
    text: 'Die moderne Arbeitswelt erhebt Effizienz häufig zum obersten Maßstab sämtlichen Handelns und strebt nach der restlosen Beseitigung jeglicher Reibungsverluste. Zweifellos haben kluge Verfahren den Alltag erleichtert und Ressourcen geschont, die früher unnötig verschwendet worden wären. Dennoch birgt die kompromisslose Verdichtung von Zeit und Leistung die Gefahr, dass gerade jene Spielräume verschwinden, in denen Kreativität und menschliches Vertrauen gedeihen. Ein beiläufiges Gespräch ohne festes Ziel wirkt in der reinen Kostenrechnung wie verlorene Zeit, bildet aber nicht selten die Grundlage tragfähiger Zusammenarbeit. Wer jedes Zögern als Mangel tilgt, verwechselt womöglich Geschwindigkeit mit Qualität und verarmt langfristig genau das, was er eigentlich stärken wollte.',
  },
];

/* 36 unseen German sentences across Pienemann's 6 Processability Stages (3 Form A + 3 Form B per stage).
   Syntax mustOrder tokens are written in talkForm/speechNorm lowercase so scoreEIT checks true German word order. */
const EIT_BANK = [
  /* Stage 1 — SVO canonical (A1, 6–8 syllables) */
  { id: 'eit_1a1', stage: 1, level: 'A1', form: 'A', syl: 7, de: 'Ich kaufe heute frisches Brot.', en: 'I am buying fresh bread today.', syntax: { kind: 'svo', mustOrder: ['ich', 'kaufe', 'brot'] } },
  { id: 'eit_1a2', stage: 1, level: 'A1', form: 'A', syl: 7, de: 'Wir trinken morgens heißen Tee.', en: 'We drink hot tea in the morning.', syntax: { kind: 'svo', mustOrder: ['wir', 'trinken', 'tee'] } },
  { id: 'eit_1a3', stage: 1, level: 'A1', form: 'A', syl: 8, de: 'Mein Bruder wohnt in einer Stadt.', en: 'My brother lives in a city.', syntax: { kind: 'svo', mustOrder: ['bruder', 'wohnt', 'stadt'] } },
  { id: 'eit_1b1', stage: 1, level: 'A1', form: 'B', syl: 7, de: 'Sie liest gern eine Zeitung.', en: 'She likes reading a newspaper.', syntax: { kind: 'svo', mustOrder: ['sie', 'liest', 'zeitung'] } },
  { id: 'eit_1b2', stage: 1, level: 'A1', form: 'B', syl: 7, de: 'Ich suche meinen blauen Stift.', en: 'I am looking for my blue pen.', syntax: { kind: 'svo', mustOrder: ['ich', 'suche', 'stift'] } },
  { id: 'eit_1b3', stage: 1, level: 'A1', form: 'B', syl: 8, de: 'Die Kinder spielen auf der Wiese.', en: 'The children are playing on the lawn.', syntax: { kind: 'svo', mustOrder: ['kinder', 'spielen', 'wiese'] } },

  /* Stage 2 — Fronted adverb + V2 inversion (A1, 8–10 syllables) */
  { id: 'eit_2a1', stage: 2, level: 'A1', form: 'A', syl: 10, de: 'Morgen fahre ich mit dem Zug nach Köln.', en: 'Tomorrow I am going to Cologne by train.', syntax: { kind: 'v2', mustOrder: ['morgen', 'fahre', 'ich'] } },
  { id: 'eit_2a2', stage: 2, level: 'A1', form: 'A', syl: 9, de: 'Heute Abend kochen wir zusammen.', en: 'This evening we are cooking together.', syntax: { kind: 'v2', mustOrder: ['abend', 'kochen', 'wir'] } },
  { id: 'eit_2a3', stage: 2, level: 'A1', form: 'A', syl: 9, de: 'Dort drüben steht ein altes Haus.', en: 'Over there stands an old house.', syntax: { kind: 'v2', mustOrder: ['drueben', 'steht', 'haus'] } },
  { id: 'eit_2b1', stage: 2, level: 'A1', form: 'B', syl: 9, de: 'Gestern war ich sehr lange müde.', en: 'Yesterday I was tired for a very long time.', syntax: { kind: 'v2', mustOrder: ['gestern', 'war', 'ich'] } },
  { id: 'eit_2b2', stage: 2, level: 'A1', form: 'B', syl: 10, de: 'Am Sonntag besucht er seine Oma.', en: 'On Sunday he visits his grandma.', syntax: { kind: 'v2', mustOrder: ['sonntag', 'besucht', 'er'] } },
  { id: 'eit_2b3', stage: 2, level: 'A1', form: 'B', syl: 9, de: 'Leider habe ich jetzt keine Zeit.', en: 'Unfortunately I have no time right now.', syntax: { kind: 'v2', mustOrder: ['leider', 'hab', 'ich'] } },

  /* Stage 3 — Verb bracket: modal / separable prefix / Perfekt (A2, 10–12 syllables) */
  { id: 'eit_3a1', stage: 3, level: 'A2', form: 'A', syl: 11, de: 'Ich muss heute Abend noch das Fenster zumachen.', en: 'I still have to close the window tonight.', syntax: { kind: 'bracket', mustOrder: ['muss', 'fenster', 'zumachen'] } },
  { id: 'eit_3a2', stage: 3, level: 'A2', form: 'A', syl: 11, de: 'Er ruft seine Schwester nach der Arbeit an.', en: 'He calls his sister after work.', syntax: { kind: 'bracket', mustOrder: ['ruft', 'schwester', 'an'] } },
  { id: 'eit_3a3', stage: 3, level: 'A2', form: 'A', syl: 10, de: 'Wir haben einen langen Film gesehen.', en: 'We watched a long film.', syntax: { kind: 'bracket', mustOrder: ['haben', 'film', 'gesehen'] } },
  { id: 'eit_3b1', stage: 3, level: 'A2', form: 'B', syl: 11, de: 'Sie will morgen früh mit dem Fahrrad losfahren.', en: 'She wants to set off by bike early tomorrow.', syntax: { kind: 'bracket', mustOrder: ['will', 'fahrrad', 'losfahren'] } },
  { id: 'eit_3b2', stage: 3, level: 'A2', form: 'B', syl: 11, de: 'Ich kaufe am Freitag für die Party ein.', en: 'I am shopping for the party on Friday.', syntax: { kind: 'bracket', mustOrder: ['kauf', 'party', 'ein'] } },
  { id: 'eit_3b3', stage: 3, level: 'A2', form: 'B', syl: 11, de: 'Er ist schon vor einer Stunde angekommen.', en: 'He already arrived an hour ago.', syntax: { kind: 'bracket', mustOrder: ['ist', 'stunde', 'angekommen'] } },

  /* Stage 4 — V2 inversion + dative/accusative case under load (A2, 12–14 syllables) */
  { id: 'eit_4a1', stage: 4, level: 'A2', form: 'A', syl: 13, de: 'Gestern hat mein Bruder dem alten Nachbarn geholfen.', en: 'Yesterday my brother helped the old neighbour.', syntax: { kind: 'v2case', mustOrder: ['gestern', 'hat', 'dem', 'geholfen'] } },
  { id: 'eit_4a2', stage: 4, level: 'A2', form: 'A', syl: 13, de: 'Morgen bringt sie ihrem besten Freund das Buch zurück.', en: 'Tomorrow she brings the book back to her best friend.', syntax: { kind: 'v2case', mustOrder: ['morgen', 'bringt', 'sie', 'zurueck'] } },
  { id: 'eit_4a3', stage: 4, level: 'A2', form: 'A', syl: 12, de: 'Nach dem Essen erklärt er mir die neue Regel.', en: 'After dinner he explains the new rule to me.', syntax: { kind: 'v2case', mustOrder: ['essen', 'erklaert', 'er', 'mir'] } },
  { id: 'eit_4b1', stage: 4, level: 'A2', form: 'B', syl: 13, de: 'Heute zeigt die Lehrerin den Schülern einen Film.', en: 'Today the teacher shows the pupils a film.', syntax: { kind: 'v2case', mustOrder: ['heute', 'zeigt', 'den', 'einen'] } },
  { id: 'eit_4b2', stage: 4, level: 'A2', form: 'B', syl: 13, de: 'Letzte Woche hat er mir seine Jacke geliehen.', en: 'Last week he lent me his jacket.', syntax: { kind: 'v2case', mustOrder: ['woche', 'hat', 'er', 'mir', 'geliehen'] } },
  { id: 'eit_4b3', stage: 4, level: 'A2', form: 'B', syl: 12, de: 'Aus diesem Grund danken wir Ihnen ganz herzlich.', en: 'For this reason we thank you very warmly.', syntax: { kind: 'v2case', mustOrder: ['grund', 'danken', 'wir', 'ihnen'] } },

  /* Stage 5 — Subordinate verb-final clauses (B1, 13–16 syllables) */
  { id: 'eit_5a1', stage: 5, level: 'B1', form: 'A', syl: 15, de: 'Wir bleiben heute zu Hause, weil es seit dem Morgen regnet.', en: 'We are staying home today because it has been raining since morning.', syntax: { kind: 'sub', mustOrder: ['weil', 'morgen', 'regnet'] } },
  { id: 'eit_5a2', stage: 5, level: 'B1', form: 'A', syl: 15, de: 'Ich hoffe sehr, dass du den frühen Zug noch erreichen kannst.', en: 'I really hope that you can still catch the early train.', syntax: { kind: 'sub', mustOrder: ['dass', 'zug', 'kannst'] } },
  { id: 'eit_5a3', stage: 5, level: 'B1', form: 'A', syl: 14, de: 'Obwohl er müde war, hat er die Arbeit fertig gemacht.', en: 'Although he was tired, he finished the work.', syntax: { kind: 'sub', mustOrder: ['obwohl', 'muede', 'war'] } },
  { id: 'eit_5b1', stage: 5, level: 'B1', form: 'B', syl: 14, de: 'Weißt du schon, ob unsere Freunde heute Abend kommen?', en: 'Do you already know whether our friends are coming tonight?', syntax: { kind: 'sub', mustOrder: ['ob', 'freunde', 'kommen'] } },
  { id: 'eit_5b2', stage: 5, level: 'B1', form: 'B', syl: 15, de: 'Sie ruft mich an, sobald sie sicher am Bahnhof ankommt.', en: 'She will call me as soon as she arrives safely at the station.', syntax: { kind: 'sub', mustOrder: ['sobald', 'bahnhof', 'ankommt'] } },
  { id: 'eit_5b3', stage: 5, level: 'B1', form: 'B', syl: 15, de: 'Wenn ich mehr Zeit hätte, würde ich jeden Tag kochen.', en: 'If I had more time, I would cook every day.', syntax: { kind: 'sub', mustOrder: ['wenn', 'zeit', 'haette'] } },

  /* Stage 6 — Relative clauses, passive, Konjunktiv II & complex frames (B2–C1, 16–20 syllables) */
  { id: 'eit_6a1', stage: 6, level: 'B2', form: 'A', syl: 17, de: 'Der Mann, dem ich das Buch geliehen habe, hätte mich fast vergessen.', en: 'The man to whom I lent the book almost forgot me.', syntax: { kind: 'complex', mustOrder: ['dem', 'geliehen', 'habe', 'haette', 'vergessen'] } },
  { id: 'eit_6a2', stage: 6, level: 'B2', form: 'A', syl: 17, de: 'Die neue Brücke konnte erst eröffnet werden, nachdem alle Tests bestanden waren.', en: 'The new bridge could only be opened after all tests had been passed.', syntax: { kind: 'complex', mustOrder: ['konnte', 'werden', 'nachdem', 'waren'] } },
  { id: 'eit_6a3', stage: 6, level: 'C1', form: 'A', syl: 18, de: 'Er tut so, als ob er von dem ganzen Plan überhaupt nichts gewusst hätte.', en: 'He acts as if he had known nothing at all about the whole plan.', syntax: { kind: 'complex', mustOrder: ['als', 'ob', 'gewusst', 'haette'] } },
  { id: 'eit_6b1', stage: 6, level: 'B2', form: 'B', syl: 17, de: 'Das Haus, das vor fünf Jahren gebaut worden ist, gehört meiner Tante.', en: 'The house that was built five years ago belongs to my aunt.', syntax: { kind: 'complex', mustOrder: ['das', 'gebaut', 'worden', 'ist', 'gehoert'] } },
  { id: 'eit_6b2', stage: 6, level: 'B2', form: 'B', syl: 16, de: 'Trotz des starken Regens sind alle Gäste pünktlich zur Feier erschienen.', en: 'Despite the heavy rain all guests arrived punctually at the party.', syntax: { kind: 'complex', mustOrder: ['trotz', 'des', 'regens', 'sind', 'erschienen'] } },
  { id: 'eit_6b3', stage: 6, level: 'C1', form: 'B', syl: 19, de: 'Je genauer man das Problem betrachtet, desto klarer wird die beste Lösung.', en: 'The more closely one examines the problem, the clearer the best solution becomes.', syntax: { kind: 'complex', mustOrder: ['je', 'betrachtet', 'desto', 'wird'] } },
];

/* Maps every BENDS family in js/sentences.js to its Pienemann acquisition stage (1–6). */
const BEND_STAGE = {
  // Stage 1: SVO & basic questions
  zeit: 1, kaffee: 1, hause: 1, wohnen: 1, woher: 1, hunger: 1, moegen: 1,
  kosten: 1, brauchen: 1, wo: 1, gehts: 1, gibt: 1, lust: 1, finden: 1,
  // Stage 2: Fronted adverb / V2 inversion
  gern: 2, kalt: 2, gefallen: 2, fahren: 2, mehr: 2, besser: 2,
  leid: 2, kennen: 2, wissen: 2, wollte: 2,
  // Stage 3: Verb brackets (modals, separable prefixes, Perfekt)
  koennen: 3, muessen: 3, wollen: 3, duerfen: 3, sollen: 3,
  aufstehen: 3, anrufen: 3, mitbringen: 3, gegessen: 3, gemacht: 3,
  verstehen: 3, vergessen: 3, passiert: 3, nie: 3,
  // Stage 4: V2 + case / prepositional objects under load
  bruder: 4, schreiben: 4, warten: 4, freuen: 4, legen: 4, jemand: 4,
  reden: 4, erinnern: 4, gewoehnen: 4, bescheid: 4, hoeflich: 4, kommt: 4,
  // Stage 5: Subordinate verb-final clauses
  weil: 5, wenn: 5, dass: 5, ob: 5, als: 5, obwohl: 5, nachdem: 5, umzu: 5, ohnedass: 5,
  // Stage 6: Relative clauses, passive, Konjunktiv & complex frames
  der_typ: 6, wuerde: 6, haette: 6, werden: 6, lassen: 6, scheinen: 6,
  jedesto: 6, erzaehlen: 6, sei: 6, alsob: 6, kaum: 6, genitiv: 6, paare: 6, partizip: 6,
};

/* Everyday prompts for the 4/3/2 (90s -> 60s -> 45s) & Quick Retell fluency sprints. */
const FLUENCY_PROMPTS = [
  { id: 'fp_a1_1', level: 'A1', title: 'My morning', prompt: 'Describe your morning from waking up until lunch.', cues: ['zuerst', 'dann', 'danach'] },
  { id: 'fp_a1_2', level: 'A1', title: 'My favourite room', prompt: 'Describe the room you are in or your favourite room at home.', cues: ['es gibt', 'auf dem Tisch', 'ich mag'] },
  { id: 'fp_a1_3', level: 'A1', title: 'Food I love', prompt: 'Talk about what you like to eat and cook on a normal day.', cues: ['ich esse gern', 'zum Frühstück', 'lecker'] },
  { id: 'fp_a2_1', level: 'A2', title: 'Last weekend', prompt: 'Tell someone what you did last weekend, step by step.', cues: ['am Samstag', 'mit einem Freund', 'danach'] },
  { id: 'fp_a2_2', level: 'A2', title: 'A place I want to visit', prompt: 'Describe a city or country you want to visit and why.', cues: ['ich möchte', 'weil', 'dort gibt es'] },
  { id: 'fp_a2_3', level: 'A2', title: 'My favourite hobby', prompt: 'Explain what you do in your free time and how you started.', cues: ['in meiner Freizeit', 'seit', 'deshalb'] },
  { id: 'fp_b1_1', level: 'B1', title: 'A small problem solved', prompt: 'Tell a story about a small problem this week and how you solved it.', cues: ['plötzlich', 'obwohl', 'zum Glück'] },
  { id: 'fp_b1_2', level: 'B1', title: 'Home office vs. office', prompt: 'Give your opinion on working from home versus in an office.', cues: ['einerseits', 'andererseits', 'ich finde'] },
  { id: 'fp_b1_3', level: 'B1', title: 'How I learn German', prompt: 'Explain what helps you most when learning a new language.', cues: ['um … zu', 'regelmäßig', 'wichtig ist'] },
  { id: 'fp_b2_1', level: 'B2', title: 'A habit I changed', prompt: 'Describe a habit you changed and how it affected your daily life.', cues: ['früher', 'inzwischen', 'dadurch'] },
  { id: 'fp_b2_2', level: 'B2', title: 'Technology and focus', prompt: 'Discuss whether smartphones help or hurt concentration.', cues: ['trotz', 'allerdings', 'meiner Meinung nach'] },
  { id: 'fp_b2_3', level: 'B2', title: 'Ideal city transport', prompt: 'Imagine how your city should improve public transport and cycling.', cues: ['man müsste', 'statt', 'langfristig'] },
  { id: 'fp_c1_1', level: 'C1', title: 'A book or film idea', prompt: 'Summarise a film or book that changed how you see something.', cues: ['indem', 'bemerkenswert', 'letztlich'] },
  { id: 'fp_c1_2', level: 'C1', title: 'Speed vs. quality', prompt: 'Argue when working slowly produces better results than efficiency.', cues: ['je … desto', 'hingegen', 'vorausgesetzt'] },
  { id: 'fp_c1_3', level: 'C1', title: 'Language and culture', prompt: 'Reflect on a German phrase or concept that cannot be translated directly.', cues: ['während', 'gewissermaßen', 'abgesehen davon'] },
];

/* Curated external native-audio listening links for the Progress 4-Strand Input logger. */
const NATIVE_AUDIO_LINKS = [
  { level: 'A1', name: 'DW Nicos Weg (A1)', note: 'Real German story video course with slow, clear dialogue.', url: 'https://learngerman.dw.com/de/nicos-weg/c-36519687' },
  { level: 'A2', name: 'Slow German (Annika Rubens)', note: 'Short cultural episodes at clear, natural speed.', url: 'https://slowgerman.com/' },
  { level: 'A2', name: 'Easy German (YouTube & Podcast)', note: 'Street interviews & real talk — use German subtitles only.', url: 'https://www.easygerman.org/podcast' },
  { level: 'B1', name: 'Tagesschau in Einfacher Sprache', note: 'Daily German news spoken clearly with simple sentences.', url: 'https://www.tagesschau.de/inland/einfache-sprache' },
  { level: 'B2', name: 'Deutschlandfunk Kultur', note: 'Full-speed native radio reports, essays, and interviews.', url: 'https://www.deutschlandfunkkultur.de/' },
];
