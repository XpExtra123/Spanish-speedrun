// What things literally say, and why. The app shows this wherever a word or a phrase turns up, so nothing has to be learnt by rote.
// LIT_PHRASES: the phrase as in js/words.js | one meaning for each German word, in the same order | the idea behind it (optional).
//   Words that belong to one meaning are joined with a hyphen: mir = to-me. "..." and punctuation have no meaning of their own.
// LIT_WORDS: Hand·schuh=hand·shoe~the idea behind it (optional). As many parts on the right as on the left.
// PATTERN_WHY: pattern id | why German works that way. Where the history is not certain, say "probably".
const LIT_PHRASES = `
ich liebe dich|I love you
ich hab dich lieb|I have you dear|You "have someone dear". Lieb is the soft word (dear, kind), lieben the big one.
ich dich auch|I you too|The verb is left out: I (love) you too. Dich stays, because you are still the one being loved.
guten Morgen|good morning|Guten, not guter: "I wish you a good morning", so it is an object.
guten Abend|good evening|Short for "I wish you a good evening", which is why it is guten.
du fehlst mir|you are-missing to-me
gute Nacht|good night
auf Wiedersehen|until again-seeing|Wieder (again) + sehen (see): until we see each other again.
ich vermisse dich|I miss you
wie geht's?|how goes-it|It asks how "it", your life, is going. Nobody is "being" anything.
mir geht's gut|to-me goes-it well|Life is going well for me. You are on the receiving end, so mir.
ich denk an dich|I think on you|Your thoughts land on someone, so an + dich.
ich heiße ...|I am-called|Heißen means to be called, all in one verb. No "name" in it.
freut mich|gladdens me|Short for "es freut mich": it makes me glad.
ich bin verrückt nach dir|I am crazy after you|Verrückt is "moved out of place". Nach points at what you are chasing.
keine Ahnung|no inkling|Ahnen is to sense something vaguely. You don't even have a hunch.
kein Problem|no problem
du bist mein Ein und Alles|you are my one and everything
ich will nur dich|I want only you|Will is "want". It never means the future.
ich verstehe nicht|I understand not
sprechen Sie Englisch?|speak you English|German has no "do". The verb simply moves to the front.
du machst mich glücklich|you make me happy
noch einmal, bitte|still one-time please|Noch adds one more to what you already had.
langsamer, bitte|slower please
küss mich|kiss me
was bedeutet das?|what means that|Be- + deuten (to point): what does it point at?
wie sagt man ...?|how says one|Man is "one, people in general". It is not "der Mann".
halt mich fest|hold me firm|Fest is firm, solid. Hold so I can't slip.
bis später|until later
nimm mich in den Arm|take me into the arm
viel Glück|much luck|Glück is luck and happiness in one word.
es tut mir leid|it does to-me sorrow|"It causes me sorrow". You are not the subject. The sorry thing does something to you.
komm her|come hither|Her is towards the speaker, hin is away.
bleib bei mir|stay by me
geh noch nicht|go yet not
ich bin so froh, dass es dich gibt|I am so glad that it you gives|Es gibt (it gives) is German for "there is". So: that there is a you.
ohne dich ist alles doof|without you is everything dumb
du gehörst zu mir|you belong to me|With zu, gehören means being part of someone's life. Without it (gehört mir) it means being owned.
für immer|for always
ich freu mich auf dich|I gladden myself towards you|Auf looks ahead, so this joy is about something still to come.
ich bin gern bei dir|I am gladly by you|Gern (gladly) turns any verb into "like doing".
mit dir ist alles schöner|with you is everything lovelier
du bist das Beste, was mir je passiert ist|you are the best what to-me ever happened is|Passieren uses sein, because it is a change rather than something you do.
ich liebe dich über alles|I love you above everything
hast du mich lieb?|have you me dear
na klar hab ich dich lieb|well clear have I you dear|Klar is "clear": it is clear to everyone.
mein Herz gehört dir|my heart belongs to-you
wir zwei|we two
du und ich|you and I
mein Schatz|my treasure
wie viel|how much
zu viel|too much
mein Engel|my angel
meine Liebe|my dear
mein Lieber|my dear
mein Herz|my heart
mein Freund|my friend
meine Freundin|my female-friend
na, gut geschlafen?|well good slept|Hast du is left out. The participle alone is enough.
hast du gut geschlafen?|have you good slept
aufwachen, Schlafmütze!|up-wake sleep-cap
noch fünf Minuten|still five minutes|Noch: on top of what you have had already.
ich bin noch müde|I am still tired
ich will nicht aufstehen|I want not up-stand|Auf + stehen: stand up, so get up.
willst du Kaffee?|want you coffee
ich mach uns Frühstück|I make for-us early-piece|Uns is dative: made for us, with no word for "for".
komm zurück ins Bett|come back into-the bed|Ins is in + das. You are moving into it, so accusative.
schlaf gut|sleep well
träum süß|dream sweetly
träum was Schönes|dream something lovely|Was is short for etwas. The adjective after it becomes a noun, so a capital and -es.
träum von mir|dream of me
schlaf schön|sleep beautifully|Schön goes far beyond looks. It is "nicely" for almost anything.
gute Nacht, mein Schatz|good night my treasure
ich geh jetzt schlafen|I go now sleep|Gehen + a plain verb: off to do it. No zu needed.
ich bin im Bett|I am in-the bed
bis morgen früh|until tomorrow early|Morgen is tomorrow, früh pins it to the morning.
ich kann nicht schlafen|I can not sleep
hab einen schönen Tag|have a lovely day
schönen Feierabend|lovely celebration-evening|Feier (celebration) + Abend: the working day is over, so the evening is a small holiday.
wie war dein Tag?|how was your day
erzähl mal|tell just|Mal ("once") makes an order friendly.
ich bin wieder da|I am again here|Da is "present, on the spot". Here again means back.
ich bin zu Hause|I am at home|Zu Hause is being there, nach Hause is on the way there.
komm gut heim|come well homeward
melde dich, wenn du da bist|report yourself when you there are|Sich melden is to report in, like a soldier or a raised hand in class.
pass auf dich auf|watch on yourself out|Two aufs: aufpassen (watch out) and auf dich (over yourself).
mach's gut|make-it good|Make a good thing of it, whatever comes next.
na du?|well you
alles gut?|everything good
was geht?|what goes
was geht ab?|what goes off
was machst du so?|what make you so|This so means "in general, roughly". It keeps the question loose.
wie läuft's?|how runs-it|Laufen is used for anything that runs along: a machine, a job, a life.
lange nicht gesehen!|long not seen
ganz gut|quite good|Ganz weakens gut to "fairly", but strengthens most other words.
geht so|goes so|It goes, somehow. A verbal shrug.
passt schon|fits already|It fits as it is, so leave it. Schon reassures.
kann nicht klagen|can not complain
muss ja|must after-all
und selbst?|and self
bei mir auch|by me also|Bei mir: at my place, so in my case.
viel zu tun|much to do
nicht so toll|not so great
bis dann|until then
bis gleich|until immediately|Gleich as a time is "in just a moment", sooner than bald.
bis bald|until soon
bis morgen|until tomorrow
wir sehen uns|we see each-other|The present tense does the job of the future.
man sieht sich|one sees each-other
hau rein|hit in
ich muss los|I must off|The going is left out. Los alone means setting off.
ich bin dann mal weg|I am then just away
schönes Wochenende|lovely week-end
danke, dir auch|thanks to-you too|Dir, because the wish goes to you.
viel Erfolg|much success
komm gut an|come well to|An + kommen is to arrive: come up to the place.
grüß deine Eltern|greet your parents
schöne Grüße|lovely greetings
war schön mit dir|was lovely with you
so 'ne|so a
so was|so what|Was is short for etwas: such a something.
war's das?|was-it that
erst mal|first time|Do this first, the rest can wait.
ein bisschen|a little-bite|Bisschen is a Biss (bite) made small with -chen. English "a bit" is the same bite.
hahaha ja|hahaha yes
oh je|oh dear
noch nicht|still not|Still in the state of not. German says "still not" where English says "not yet".
nicht mehr|not more
gar nicht|at-all not|Gar once meant "completely": completely not.
immer noch|always still
schon wieder|already again|Schon adds "so soon?", so it sounds a little fed up.
ich lach mich tot|I laugh myself dead
ich kann nicht mehr vor Lachen|I can not more before laughing|Vor gives the cause of something you can't control: from laughing.
am liebsten|at-the dearest|The top step of gern, lieber, am liebsten.
zu süß|too sweet
am besten|at-the best|Am …-sten is how German says "the most".
wie lieb von dir|how dear of you
oh nein|oh no
oh doch|oh yes-it-is|Doch is the yes that overturns someone's no. English has no such word.
nicht wahr, oder?|not true or|Oder? at the end is "or am I wrong?".
ich bin gespannt|I am stretched-tight|Spannen is to stretch. You are taut like a bow, waiting.
mega gut|mega good
hey, wie geht's dir?|hey how goes-it to-you
na, alles klar bei dir?|well everything clear by you
halli hallo|hi hello
bist du wach?|are you awake
bist du schon auf?|are you already up
hast du kurz Zeit?|have you briefly time|Kurz is short, so here "for a short moment".
stör ich dich gerade?|disturb I you just-now|Gerade is straight. For time it means right now.
was läuft bei dir?|what runs by you
wie war's?|how was-it
wie war die Arbeit?|how was the work
wie war dein Wochenende?|how was your week-end
und, wie lief's?|and how ran-it
bist du gut angekommen?|are you well arrived|Arriving is a movement, so its past uses sein (are), not haben.
schon zu Hause?|already at home
hab gerade an dich gedacht|have just-now on you thought
ich muss dir was erzählen|I must to-you something tell
rate mal, wen ich getroffen habe|guess just whom I met have|Wen is whom. The person is the object of treffen.
kaputt machen|broken make|Make something kaputt: German builds "to break" out of the result.
fertig machen|finished make
du glaubst nicht, was passiert ist|you believe not what happened is
sauber machen|clean make
Musik hören|music hear
hast du schon gegessen?|have you already eaten
spazieren gehen|stroll go
was gibt's Neues?|what gives-it new|Es gibt is "there is". The new thing becomes a noun: Neues.
schlafen gehen|sleep go
Sport machen|sport make
zu Fuß gehen|on foot go
nichts Besonderes|nothing special
nach Hause gehen|towards home go|Nach is the direction, zu Hause is being there.
nicht viel, und selbst?|not much and self
bin gerade aufgestanden|am just-now up-stood|A change of state, so the past uses sein.
bin gerade heimgekommen|am just-now home-come
lieg noch im Bett|lie still in-the bed
sitz im Zug|sit in-the train|Zug comes from ziehen (to pull): the thing that gets pulled.
bin auf Arbeit|am on work
hab gleich Pause|have in-a-moment break
ich muss jetzt Schluss machen|I must now end make|Schluss comes from schließen (to close).
ich geh jetzt ins Bett|I go now into-the bed
sich treffen mit|each-other meet with
mir fallen die Augen zu|to-me fall the eyes shut|The eyes do it by themselves, and it happens to you (mir).
schreib dir morgen|write to-you tomorrow
wir hören uns|we hear each-other
wir schreiben morgen weiter|we write tomorrow further|Weiter after a verb means "carry on doing it".
bis nachher|until afterwards
bis heute Abend|until today evening
bis Samstag|until Saturday
bis nächste Woche|until next week
dicker Kuss|fat kiss
tausend Küsse|thousand kisses
fühl dich umarmt|feel yourself hugged|Um + Arm: with arms around.
bussi aufs Bauchi|kissy onto-the tummy|Southern Bussi (kiss) and Bauch (belly), both given the cute -i.
liebe Grüße|dear greetings
liebe Grüße an deine Mama|dear greetings to your mum
schönen Abend noch|lovely evening still|Noch: for what is still left of it.
schönen Tag noch|lovely day still
gute Nacht und süße Träume|good night and sweet dreams
Schmetterlinge im Bauch|butterflies in-the belly
Arm in Arm|arm in arm
Lust auf Kuscheln?|desire for cuddling|Lust is any wish or mood. It is far more innocent than in English.
krieg ich einen Kuss?|get I a kiss|Kriegen is the everyday "to get", more casual than bekommen.
gib mir deine Hand|give to-me your hand
rück mal näher|shift just nearer
du bist so schön warm|you are so nicely warm
weh tun|pain do|Do pain. The part that hurts is the one doing it.
du hast kalte Füße!|you have cold feet
massierst du mir den Rücken?|massage you to-me the back|German names the person (mir) and then "the back", not "my back".
lass uns einfach hier liegen|let us simply here lie
noch einen|still one
nicht aufhören|not up-hear|You prick up your ears, so you stop what you were doing. That is how hören got into stopping.
bist du Single?|are you single
hast du einen Freund?|have you a friend
hast du eine Freundin?|have you a female-friend
darf ich dich auf einen Drink einladen?|may I you to a drink in-load|Einladen: you "load someone in". Doing it auf something means you pay.
gibst du mir deine Nummer?|give you to-me your number
hast du Insta?|have you Insta
sehen wir uns wieder?|see we each-other again
ich würde dich gern wiedersehen|I would you gladly again-see
hast du am Wochenende Zeit?|have you at-the week-end time
hast du Lust, was zu machen?|have you desire something to make
du siehst toll aus|you see great out|Aussehen: how you "see out", so how you look from outside.
du hast schöne Augen|you have beautiful eyes
du hast ein schönes Lächeln|you have a lovely smiling
ich steh auf dich|I stand on you
ich find dich süß|I find you sweet|Finden is how you give an opinion of anything.
ich mag dich|I like you
ich mag dich echt gern|I like you really gladly
du gefällst mir|you please to-me|The one who is liked is the subject. You please, and I am on the receiving end.
du bist genau mein Typ|you are exactly my type
wir verstehen uns so gut|we understand each-other so well|To understand each other is to get on.
zusammen sein|together be
schwärmen für|swarm for|Schwärmen is what bees do: buzzing round and round one thing.
jemandem einen Korb geben|to-someone a basket give
Liebe auf den ersten Blick|love onto the first glance
der erste Schritt|the first step
es hat gefunkt|it has sparked
zu mir oder zu dir?|to me or to you
ich bring dich nach Hause|I bring you towards home
was sind wir eigentlich?|what are we actually
ist das was Ernstes?|is that something serious
wir lassen es langsam angehen|we let it slowly approach
ich bin schon vergeben|I am already given-away
kein Interesse, danke|no interest thanks
lass uns Freunde bleiben|let us friends stay
du lächelst so süß|you smile so sweetly
du siehst heute richtig gut aus|you see today properly good out|Aussehen splits: sehen in second place, aus at the very end.
das steht dir|that stands to-you|It "stands" well on you, the way a coat hangs right.
schicke Schuhe!|chic shoes
du riechst gut|you smell good
du bist wunderschön|you are wonder-beautiful
du bist echt lustig|you are really funny
du bringst mich zum Lachen|you bring me to-the laughing|Zum + a verb with a capital: into the doing of it.
ich bin stolz auf dich|I am proud on you
das hast du super gemacht|that have you super made
gut gemacht!|well made
du bist ein Schatz|you are a treasure
du bist die Beste|you are the best
du bist der Beste|you are the best
mit dir kann man über alles reden|with you can one about everything talk
du hast einen guten Geschmack|you have a good taste
deine Haare sehen toll aus|your hairs see great out|Hair is counted in German, so it is plural.
neue Frisur?|new hairstyle
du kochst so gut|you cook so well
ich liebe dein Lachen|I love your laughing
was würde ich ohne dich machen?|what would I without you make
wann sehen wir uns?|when see we each-other
wann kommst du nach Hause?|when come you towards home
ich will zu dir|I want to you|No verb of going needed. The direction says it.
ich wünschte, du wärst hier|I wished you were here|Both verbs step back from reality, just like English "were".
noch drei Tage!|still three days
ich zähl die Tage|I count the days
komm bald wieder|come soon again
es ist so leer ohne dich|it is so empty without you
ruf mich an|call me on|Anrufen: call "at" someone. The an goes last.
können wir videotelefonieren?|can we video-phone
ich bin auf dem Weg zu dir|I am on the way to you
ich hol dich ab|I fetch you off
ich steh vor der Tür|I stand before the door
schick mir ein Foto|send to-me a photo
ich will deine Stimme hören|I want your voice hear
hast du an mich gedacht?|have you on me thought
die ganze Zeit|the whole time
ich kann's kaum erwarten|I can-it hardly await
endlich bist du da|finally are you here
ich lass dich nie wieder los|I let you never again loose
weit weg|far away
sich sehnen nach|oneself long after|Nach follows what is out of reach: long after it, reach after it.
was essen wir heute?|what eat we today
hast du Hunger?|have you hunger|German has hunger, thirst and fear. English is hungry, thirsty and afraid.
sollen wir was bestellen?|shall we something order
worauf hast du Lust?|on-what have you desire|Wo(r) + auf: on what. Lust always goes with auf.
mir egal, entscheid du|to-me equal decide you|Egal is French égal, equal: every option weighs the same to me.
wer kocht heute?|who cooks today
ich koch, du spülst|I cook you rinse
das Essen ist fertig|the food is finished
willst du auch was?|want you also something
darf ich mal probieren?|may I just try
kannst du den Müll rausbringen?|can you the rubbish out-bring
du bist dran mit Putzen|you are at-it with cleaning|Dran is "at it": it is your go.
die Rechnung, bitte|the reckoning please|Rechnen is to calculate. English "reckon" is the same word.
ich hätte gern ...|I would-have gladly|"I would gladly have". Softer than ich will.
wo ist mein Ladekabel?|where is my charge-cable
was kostet das?|what costs that
hast du meine Schlüssel gesehen?|have you my keys seen
wo ist die Toilette?|where is the toilet
einen Tisch für zwei, bitte|a table for two please|Einen, because "I would like" is understood.
mach mal das Licht aus|make just the light out
guten Appetit|good appetite
mach die Tür zu|make the door shut|Zu is shut, auf is open. Machen does the rest.
zum Mitnehmen|to-the with-taking
klapp den Klodeckel runter|flap the loo-lid down
stimmt so|is-right so|The amount is right as it stands, so no change please.
wir brauchen noch Milch|we need still milk
haben Sie ...?|have you
ich bin dran|I am at-it
kannst du einkaufen gehen?|can you shopping go
ich bin gleich da|I am in-a-moment there
bringst du mir was mit?|bring you to-me something along
mach dir keine Sorgen|make to-yourself no worries
das macht nichts|that makes nothing|It does no harm.
was gucken wir?|what watch we
gute Besserung|good improvement
noch eine Folge?|still one episode|Folge comes from folgen: the one that follows.
herzlichen Glückwunsch|hearty luck-wish
gute Reise|good journey
nicht ohne mich weitergucken!|not without me further-watch
viel Spaß|much fun
wie schade|how pity|Schade comes from Schaden, damage: what a loss.
du hast mir die Decke geklaut|you have from-me the blanket pinched|The person robbed is dative too: mir.
Gott sei Dank|to-God be thanks
du schnarchst|you snore
ich habe keine Lust|I have no desire
es ist mir egal|it is to-me equal|All the options are equal to me.
rutsch mal rüber|slide just over
das ist mir peinlich|that is to-me embarrassing|Pein is pain: it is painful to me.
bist du noch wach?|are you still awake
ich komme aus ...|I come out-of
was machst du beruflich?|what make you job-wise|Beruf comes from rufen, to call: your calling.
ich geh duschen|I go shower
lass mich in Ruhe|leave me in peace
brauchst du lange im Bad?|need you long in-the bath
wie bitte?|how please
na und?|well and
mir ist kalt|to-me is cold|The cold comes to you. "Ich bin kalt" would mean you are a cold person.
mal sehen|just see
alles klar|everything clear
eine gemeinsame Wohnung|a common dwelling|Wohnen is to live somewhere.
was hast du?|what have you|As if the trouble were something you have, like a cold.
willst du drüber reden?|want you about-it talk
ich bin da|I am here
alles wird gut|everything becomes good
das wird schon|that becomes already|It is on its way to being fine. Schon is the pat on the back.
wir schaffen das|we manage that|Schaffen is to get something done against resistance.
du schaffst das|you manage that
ich glaub an dich|I believe on you
Kopf hoch!|head high
nicht weinen|not cry|A bare infinitive works as a gentle order.
ich drück dir die Daumen|I press for-you the thumbs
lass dich nicht stressen|let yourself not stress
ruh dich aus|rest yourself out
soll ich dir was bringen?|shall I to-you something bring
brauchst du was?|need you something
kann ich dir helfen?|can I to-you help|You give help to someone, so dir.
lass dir Zeit|leave to-yourself time
nicht so schlimm|not so bad
das kann jedem passieren|that can to-everyone happen
du Arme|you poor-one
du Armer|you poor-one
ich versteh dich|I understand you
das kenn ich|that know I|Kennen, because you have met this feeling yourself.
das tut mir so leid für dich|that does to-me so sorrow for you
mein Beileid|my with-sorrow|Bei (beside) + Leid (sorrow): standing beside someone in it.
weder ... noch|neither nor
sowohl ... als auch|as-well as also
echt jetzt?|genuine now
im Ernst?|in-the earnest
ach so|oh so|Oh, so that is how it is.
ach komm|oh come
nicht schlecht|not bad
ohne Scheiß?|without shit
kein Scheiß|no shit
ich fass es nicht|I grasp it not
das gibt's doch nicht|that gives-it but not|There is no such thing. Doch is the disbelief.
wie geil ist das denn?|how awesome is that then|Denn makes the question lively, not logical.
wie süß!|how sweet
wie peinlich|how embarrassing
wie eklig!|how disgusting
ach du meine Güte|oh you my goodness
oh Mann|oh man
auf jeden Fall|on every case|In every case: whatever happens.
auf keinen Fall|on no case
na klar|well clear
von mir aus|from me out|Coming from my side, nothing stands in the way.
geht klar|goes clear
eben nicht|exactly not
na gut|well good
na toll|well great
schön wär's|lovely were-it|It would be lovely, but it isn't. That is all in wäre.
Glück gehabt|luck had
Pech gehabt|pitch had|Pech is tar. Birds were caught with it, so having it on you is bad luck.
selber schuld|self guilty
keinen Plan|no plan
weiß nicht|know not
findest du?|find you
find ich auch|find I too
seh ich auch so|see I also so
kommt drauf an|comes on-it to|It all "arrives at" one thing, and that thing decides.
ich glaub schon|I believe already|Schon here is "yes, probably".
glaub ich nicht|believe I not
wer weiß|who knows
im Grunde|in-the ground|At the bottom of it all.
ehrlich gesagt|honestly said
weißt du|know you
sag mal|say just
guck mal|look just
hör mal|listen just
warte mal|wait just
Moment mal|moment just
und so|and so
und so weiter|and so further
oder so|or so
genau so|exactly so
was weiß ich|what know I
kurz gesagt|shortly said
auf einmal|on one-time|All in one go.
richtig gut|properly good
voll schön|fully beautiful
der Hammer|the hammer|It hits you like one.
was machen wir heute Abend?|what make we today evening
hast du Bock?|have you billy-goat|Probably never a goat: a Romani word for hunger, bokh, that sounded like one.
ich hab Bock auf Pizza|I have billy-goat on pizza
Null Bock!|zero billy-goat
ich bin dabei|I am there-by
ich bin raus|I am out
ich komm mit|I come with
wer kommt noch?|who comes still
wo treffen wir uns?|where meet we each-other
ich bin in zehn Minuten da|I am in ten minutes there
ich verspäte mich|I be-late myself|Spät is late. Ver- turns it into a verb.
wo bleibst du?|where stay you|You are staying somewhere instead of coming.
ich bin gleich so weit|I am in-a-moment so far
bist du fertig?|are you finished
los geht's|off goes-it
auf geht's|up goes-it
noch ein Bier?|still one beer
ich geb einen aus|I give one out
die Runde geht auf mich|the round goes on me
zusammen oder getrennt?|together or separated
ich bin betrunken|I am drunk
ich fahr heute|I drive today
sollen wir gehen?|shall we go
lass uns abhauen|let us off-hit
mir reicht's|to-me suffices-it|It has reached the limit, for me.
die Party war der Hammer|the party was the hammer
ich hab einen Kater|I have a tomcat
nie wieder Alkohol|never again alcohol
zum Wohl|to-the wellbeing
wo geht's nach Hause?|where goes-it towards home
feiern gehen|celebrate go
tanzen gehen|dance go
hast du heute was vor?|have you today something before|Vorhaben: to have something in front of you, so planned.
wie wär's mit morgen?|how were-it with tomorrow
wann passt es dir?|when fits it to-you
passt dir acht Uhr?|fits to-you eight clock
ich hab schon was vor|I have already something before
heute geht's leider nicht|today goes-it sadly not|Es geht: it works, it is possible.
ein andermal|an other-time
ich sag dir Bescheid|I say to-you notice
sag Bescheid|say notice
ich meld mich|I report myself
ich freu mich drauf|I gladden myself towards-it
ich überleg's mir|I over-lay-it to-myself|You lay it out in front of yourself and look it over.
mal gucken|just look
lass uns spazieren gehen|let us stroll go
lass uns ans Meer fahren|let us to-the sea drive
lass uns was Schönes machen|let us something lovely make
nur wir zwei|only we two
wir bleiben einfach zu Hause|we stay simply at home
ich hab eine Überraschung für dich|I have a surprise for you
zieh dir was Warmes an|pull to-yourself something warm on|Anziehen: pull on. You dress yourself, so dir.
vergiss nicht, dass ...|forget not that
ich lad dich ein|I load you in|Being invited means the other person pays.
das müssen wir feiern|that must we celebrate
bin da|am here
bin unterwegs|am under-way
komm später|come later
hab's vergessen|have-it forgotten
schon gelesen?|already read
schreib mir|write to-me
warum antwortest du nicht?|why answer you not
schreibst du noch mit ihr?|write you still with her
zuletzt online|at-last online
was machst du gerade?|what make you just-now|German has no "-ing" form. Gerade does that job.
bist du da?|are you there
sorry, erst jetzt gesehen|sorry only now seen|Erst is "not until", nur is "just this much".
mein Akku ist leer|my battery is empty|Short for Akkumulator, the thing that stores up.
ich schreib dir später|I write to-you later
ich ruf dich gleich an|I call you in-a-moment on
kannst du reden?|can you talk
schlechtes Netz|bad net
falscher Chat|wrong chat
Wäsche waschen|washing wash
den Tisch decken|the table cover
ich bin total fertig|I am totally finished
ich bin hundemüde|I am dog-tired
ich hab Hunger|I have hunger
ich sterbe vor Hunger|I die from hunger
ich bin satt|I am sated|A single word for "not hungry any more". English has lost its own.
mir ist schlecht|to-me is bad|Something bad is happening to you. "Ich bin schlecht" would mean you are a bad person.
mir ist langweilig|to-me is boring|Lang + Weile: a long while.
mir ist heiß|to-me is hot
ich hab Kopfschmerzen|I have head-pains
ich bin erkältet|I am be-colded|Kalt is in the middle: you caught the cold.
ich hab schlechte Laune|I have bad mood|Laune is from Latin luna: moods were blamed on the moon.
ich hab gute Laune|I have good mood
ich hab die Schnauze voll|I have the snout full
ich hab keinen Kopf dafür|I have no head for-that
ich dreh durch|I turn through|Like a wheel that spins without gripping.
ich bin im Stress|I am in-the stress
ich hab frei|I have free
mir geht's nicht so gut|to-me goes-it not so well
ich muss aufs Klo|I must onto-the loo
ich hab verschlafen|I have wrongly-slept|Ver- is the prefix of things gone wrong.
gut drauf|good on-it
schlecht drauf|bad on-it
fix und fertig|fixed and finished
kein Ding|no thing
keine Sorge|no worry
macht nix|makes nothing
schon gut|already good
vielen lieben Dank|many dear thanks
danke dir|thank to-you|You give thanks to someone, so dir.
frohe Weihnachten|glad Christmas|Weih- is holy: the holy nights.
bitte schön|please nicely
guten Rutsch|good slide
gern geschehen|gladly happened|It happened gladly: I was happy to do it.
nichts zu danken|nothing to thank
kannst du mir einen Gefallen tun?|can you to-me a favour do
was ist passiert?|what is happened
was meinst du?|what mean you|Meinen is to be of the opinion. Meinung is an opinion.
wie meinst du das?|how mean you that
sag schon!|say already|Schon pushes: get on with it.
ach egal|oh equal
ich hab's|I have-it
ich komm gleich|I come in-a-moment
beeil dich|hurry yourself
kommst du?|come you
ich hab keine Zeit|I have no time
ich kann nicht mehr|I can not more|The verb is missing on purpose: can't do anything any more.
das klappt|that claps|Klappen is a lid snapping shut: it clicks into place.
hat geklappt|has clapped
das klappt nicht|that claps not
das reicht|that suffices
das lohnt sich|that rewards itself|Lohn is wages: the thing pays its own.
das macht Spaß|that makes fun|Fun is something the activity makes.
das schmeckt mir|that tastes to-me|Schmecken alone already means "tastes good".
ist hier noch frei?|is here still free
ich bin's|I am-it
wer ist da?|who is there
darf ich?|may I
nach dir|after you
pass auf!|watch out
lass mal sehen|let just see
es gießt in Strömen|it pours in streams
zeig mal|show just
bei schönem Wetter|at lovely weather
gib mal her|give just hither
hier, für dich|here for you
was läuft im Kino?|what runs in-the cinema
hast du Feuer?|have you fire
was für ein Tag|what for a day|Was für ein is "what kind of". This für takes no case of its own.
das war knapp|that was tight
es wird spät|it becomes late
ich hab's eilig|I have-it hurried
ohne Witz|without joke
Hauptsache gesund|main-thing healthy|Haupt is an old word for head: the head thing.
wie immer|as always
geht doch!|goes after-all
jedes Mal|every time
ab und zu|off and to
so oft wie möglich|so often as possible
am Wochenende|at-the week-end
vor kurzem|before short|Vor + a length of time is "ago": a short time ago.
in letzter Zeit|in last time
von Anfang an|from beginning on
den ganzen Tag|the whole day|Den: a stretch of time goes in the accusative.
seit Jahren|since years|German uses the present tense with it, because it is still going on.
eines Tages|of-a day|A leftover genitive, used for "one unspecified day".
zum ersten Mal|to-the first time
im Voraus|in-the before-out
z. B.|to-the example
auf Dauer|on duration
d. h.|that is-called
erzähl mir mehr|tell to-me more
und dann?|and then
echt? Erzähl!|genuine tell
was hat er gesagt?|what has he said
was hat sie geantwortet?|what has she answered
wie meinst du?|how mean you
versteh ich nicht|understand I not|The object "das" is dropped, so the verb comes first.
ach so, jetzt versteh ich|oh so now understand I
warte, was?|wait what
und wie findest du's?|and how find you-it
kommt mir bekannt vor|comes to-me known before|Vorkommen: it "comes before me" as known, so it seems so.
hab ich dir das schon erzählt?|have I to-you that already told
nee, erzähl|nah tell
hab ich mir gedacht|have I to-myself thought
hätte ich nicht gedacht|would-have I not thought
klingt gut|sounds good
klingt lecker|sounds tasty
klingt nach Spaß|sounds after fun|Nach is what something hints at: sounds, smells or tastes of.
klingt stressig|sounds stressful
freut mich für dich|gladdens me for you
da hast du recht|there have you right|You "have" right in German.
seh ich anders|see I differently
ist nicht dein Ernst, oder?|is not your earnest or
das musst du mir erklären|that must you to-me make-clear|Er + klären, with klar inside: to make clear.
schick mal Fotos|send just photos
schick mir den Link|send to-me the link
hast du das Video gesehen?|have you the video seen
das musst du dir angucken|that must you for-yourself at-look
musste an dich denken|had-to on you think
kann ich gut verstehen|can I well understand
ich krieg dich nicht aus dem Kopf|I get you not out-of the head
ich muss die ganze Zeit an dich denken|I must the whole time on you think
ich grins gerade mein Handy an|I grin just-now my mobile at
du machst mich ganz nervös|you make me quite nervous
ich werd rot|I become red
hör auf, so süß zu sein|hear up so sweet to be|Aufhören: you prick up your ears, so you stop what you were doing.
wann darf ich dich wiedersehen?|when may I you again-see
ich hätte dich jetzt gern hier|I would-have you now gladly here
was hast du gerade an?|what have you just-now on
schick mir ein Selfie|send to-me a selfie
du siehst umwerfend aus auf dem Foto|you see over-throwing out on the photo|Umwerfen is to knock over.
ich warte schon auf deine Nachricht|I wait already on your message
jedes Mal, wenn du schreibst, freu ich mich|every time when you write gladden I myself
du bist gefährlich|you are dangerous
was machst du nur mit mir?|what make you only with me|Nur makes it helpless: what on earth.
vermisst du mich schon?|miss you me already
ein bisschen vielleicht|a little-bite maybe
mehr als du denkst|more than you think
beweis es|prove it
das hätte ich nicht sagen sollen|that would-have I not say should|Three verbs stack up. The helper hätte carries the regret.
um die Ecke|around the corner
ich würde dich jetzt gern küssen|I would you now gladly kiss
ich will dich näher kennenlernen|I want you nearer know-learn|Kennen + lernen: learn to know.
in der Nähe|in the nearness
darf ich ehrlich sein?|may I honest be
zu Fuß|on foot
ich glaub, ich mag dich|I believe I like you
ich hab mich in dich verliebt|I have myself into you loved|In dich, accusative: you fell into it, you moved.
bei dir hab ich Herzklopfen|by you have I heart-knocking
du bist anders als die anderen|you are different than the others
träum heute Nacht von mir|dream today night of me
ich kann es kaum erwarten, dich zu sehen|I can it hardly await you to see
wer zuerst einschläft, verliert|who first in-sleeps loses|Ein- is the way into a state: into sleep.
bin in fünf Minuten da|am in five minutes there
bin gleich zu Hause|am in-a-moment at home
soll ich was mitbringen?|shall I something along-bring
brauchen wir noch was?|need we still something
kannst du Brot holen?|can you bread fetch
ich steh gerade im Supermarkt|I stand just-now in-the super-market
welches von beiden?|which of both
nimm das linke|take the left-one
hast du den Schlüssel?|have you the key
hast du die Tür abgeschlossen?|have you the door off-closed
wann hast du Feierabend?|when have you celebration-evening
ich mach heute früher Schluss|I make today earlier end
es wird heute später|it becomes today later
musst nicht warten|must not wait|Muss nicht is "don't have to". "Must not" is darf nicht.
iss ruhig schon ohne mich|eat calmly already without me|Ruhig (calmly) gives permission: don't hold back.
ich lass dir was übrig|I leave to-you something over
Essen steht im Kühlschrank|food stands in-the cool-cupboard
ich hab dir Kaffee gemacht|I have for-you coffee made
ich hol dich vom Bahnhof ab|I fetch you from-the track-yard off
der Zug hat Verspätung|the train has lateness
ich hab Feierabend!|I have celebration-evening
ich freu mich auf die Couch|I gladden myself towards the couch
heute bleiben wir drin|today stay we inside
heute Abend nur du und ich|today evening only you and I
fahr vorsichtig|drive carefully|Vor + Sicht: with sight ahead.
zieh dich warm an|pull yourself warm on
trink genug Wasser|drink enough water
denk an deinen Termin|think on your appointment
du schaffst das heute!|you manage that today
ich denk an dich bei der Prüfung|I think on you at the exam
sorry für die späte Antwort|sorry for the late answer
sich die Zähne putzen|to-oneself the teeth clean
hab deine Nachricht erst jetzt gesehen|have your message only now seen
zu eng|too narrow
hab mein Handy nicht gehört|have my mobile not heard
Handy war auf lautlos|mobile was on soundless
Handy war aus|mobile was off
hatte kein Netz|had no net
bin eingeschlafen|am in-slept|A change of state, so sein: from awake into sleep.
war unter der Dusche|was under the shower
war den ganzen Tag unterwegs|was the whole day under-way
hab vergessen zu antworten|have forgotten to answer
kann gerade nicht schreiben|can just-now not write
bin gerade beschäftigt|am just-now occupied
bin gerade in einer Besprechung|am just-now in a talk-over
ich fahr gerade|I drive just-now
meld mich später|report myself later
antworte dir gleich|answer to-you in-a-moment
kurz warten, bitte|briefly wait please
so, jetzt hab ich Zeit|so now have I time
war viel los heute|was much loose today|Los is loose: things had broken loose.
nicht böse sein|not angry be
bin gleich wieder da|am in-a-moment again here
da bin ich wieder|here am I again
wo waren wir?|where were we
hab nur noch fünf Prozent Akku|have only still five percent battery|Nur noch: only that much still left.
muss kurz laden|must briefly charge
mein Handy spinnt|my mobile spins|Spinnen is spinning yarn, the dreamy work of the mind wandering off.
Autokorrektur, sorry|auto-correction sorry
hab mich vertippt|have myself wrongly-typed
sollte „Liebe“ heißen|should love be-called
war nicht für dich bestimmt|was not for you destined
wo bist du gerade?|where are you just-now
bin schon da|am already here
bin fast da|am almost there
steh am Eingang|stand at-the in-going
seh dich nicht|see you not
dreh dich mal um|turn yourself just around
hab dich!|have you
welcher Ausgang?|which out-going
schick mir deinen Standort|send to-me your standing-place
welche Adresse?|which address
komm einfach hoch|come simply up
ist offen|is open
klingel bei Müller|ring by Müller
zweiter Stock links|second floor left
ich komm runter|I come down
stehe im Stau|stand in-the jam|Stauen is to dam up water: the cars back up like a river.
hab den Bus verpasst|have the bus missed
bin zehn Minuten zu spät|am ten minutes too late
fang ruhig schon an|catch calmly already on|Anfangen: catch hold of it, so begin.
halt mir einen Platz frei|hold for-me a place free
wann und wo?|when and where
um wie viel Uhr?|at how much clock
gegen acht?|towards eight
ist mir zu früh|is to-me too early
lieber später|rather later
bei dir oder bei mir?|by you or by me
ich richte mich nach dir|I direct myself after you
steht das noch heute?|stands that still today
bis gleich am Bahnhof|until in-a-moment at-the track-yard
hast du spontan Zeit?|have you spontaneously time
kommst du mit ins Kino?|come you with into-the cinema
bring gern jemanden mit|bring gladly someone along
wir grillen am Samstag|we grill on-the Saturday
was soll ich mitbringen?|what shall I along-bring
bring gute Laune mit|bring good mood along
ich bin am Start|I am at-the start
bin leider schon verplant|am sadly already planned-away
muss leider absagen|must sadly off-say
mir ist was dazwischengekommen|to-me is something in-between-come
heute wird das nix|today becomes that nothing
können wir verschieben?|can we shift-away
nächste Woche?|next week
holen wir nach|fetch we after
schade, beim nächsten Mal|pity at-the next time
kein Stress|no stress
alles gut, versteh ich|everything good understand I
sag einfach Bescheid|say simply notice
ich geb dir morgen Bescheid|I give to-you tomorrow notice
bin noch unsicher|am still unsure
kann ich dir eine Sprachi schicken?|can I to-you a voicey send|Sprachnachricht cut short, plus the cute -i.
hör's dir später an|hear-it for-yourself later at
kann gerade nicht hören|can just-now not hear
sorry, lange Sprachnachricht|sorry long speech-message
das war ja ein Podcast|that was after-all a podcast
schreib's mir lieber|write-it to-me rather
ruf mich kurz an|call me briefly on
kann ich dich anrufen?|can I you on-call
geh mal ran|go just up-to-it
ich geh nicht ran|I go not up-to-it
du bist stumm|you are mute
hörst du mich?|hear you me
ich hör dich nicht|I hear you not
du hängst|you hang
die Verbindung ist schlecht|the connection is bad|Binden is to tie: a tie between two ends.
leg du zuerst auf|lay you first on|From laying the receiver back on the phone.
nein, du!|no you
ich ruf zurück|I call back
wer hat angerufen?|who has on-called
kenn die Nummer nicht|know the number not
in Teilzeit|in part-time
in Vollzeit|in full-time
lösch das Foto!|extinguish the photo|Löschen is for fires, thirst and files.
das schickst du niemandem|that send you to-nobody
ich seh furchtbar aus|I see fear-some out
mach noch eins|make still one
von der anderen Seite|from the other side
nicht posten!|not post
markier mich|mark me
schönes Profilbild|lovely profile-picture
gutes Foto von dir|good photo of you
rotes Herz|red heart
warum der Smiley?|why the smiley
du und deine Emojis|you and your emojis
alles Gute zum Geburtstag!|everything good to-the birth-day
alles Liebe zum Geburtstag|everything dear to-the birth-day
herzlichen Glückwunsch nachträglich|hearty luck-wish afterwards|Nachtragen: to carry after someone.
lass dich feiern|let yourself celebrate
lass es dir gut gehen|let it to-you well go|The answer to wie geht es dir: let it go well for you.
feier schön|celebrate nicely
alles Gute für das neue Lebensjahr|everything good for the new life-year
auf viele weitere Jahre|on many further years
ich drück dich ganz fest|I press you quite firmly
fühl dich gedrückt|feel yourself pressed
Glückwunsch zum neuen Job!|luck-wish to-the new job
Glückwunsch zur Wohnung!|luck-wish to-the dwelling
auswendig lernen|outside learn|Auswendig is "on the outside": you no longer need to look inside the book.
du hast es geschafft!|you have it managed
ich wusste, dass du das kannst|I knew that you that can|Können on its own is "know how to".
frohes neues Jahr!|glad new year
frohes Fest|glad feast
schöne Feiertage|lovely celebration-days
frohe Ostern|glad Easter
erhol dich gut|recover yourself well
toi, toi, toi|toi toi toi|The sound of spitting three times, to keep envious spirits away.
ich bin ein bisschen nervös|I am a little-bite nervous
meinst du, sie mögen mich?|mean you they like me
sie werden dich lieben|they will you love
was soll ich anziehen?|what shall I on-pull
soll ich Blumen mitbringen?|shall I flowers along-bring
schön, dich endlich kennenzulernen|lovely you finally to-know-learn|Zu slips in between the two parts of the verb.
ich hab schon viel von dir gehört|I have already much of you heard
nur Gutes, hoffe ich|only good hope I
du kannst mich duzen|you can me say-du-to|Duzen is made from du, siezen from Sie.
fühl dich wie zu Hause|feel yourself like at home
setz dich doch|set yourself do|Doch turns the order into a warm invitation.
möchtest du noch ein Stück?|would-like you still a piece
ich bin pappsatt|I am cardboard-sated
es war köstlich|it was delicious
kann ich beim Abräumen helfen?|can I at-the clearing-off help
danke für die Einladung|thanks for the in-loading
kommt gut nach Hause|come well towards home
deine Mutter ist toll|your mother is great|Toll once meant mad, and mad slid into brilliant.
dein Vater redet nicht viel|your father talks not much
sie mögen dich!|they like you
lass uns wegfahren|let us away-drive
ich brauch dringend Urlaub|I need urgently leave|Urlaub is related to erlauben (to allow): leave granted.
wohin sollen wir fahren?|where-to shall we drive
gleich groß|equally big
Berge oder Meer?|mountains or sea
ich hab schon gepackt|I have already packed
hast du an alles gedacht?|have you on everything thought
hast du die Tickets?|have you the tickets
sind wir bald da?|are we soon there
ich muss mal|I must just
können wir kurz anhalten?|can we briefly at-hold
wir haben uns verfahren|we have ourselves wrongly-driven|Ver- + sich: to do it wrong. The same in sich verlaufen, sich versprechen.
du hältst die Karte falsch rum|you hold the map wrong around
die Aussicht ist der Wahnsinn|the out-sight is the madness
mach mal ein Foto von uns|make just a photo of us
lass uns hier bleiben|let us here stay
ich will nicht zurück|I want not back
das machen wir wieder|that make we again
es war so schön mit dir|it was so lovely with you
weißt du noch, in Wien?|know you still in Vienna|Do you still know it: do you remember.
wo geht's als Nächstes hin?|where goes-it as next to|Wohin split in two: wo at the front, hin at the end.
riecht lecker!|smells tasty
was duftet hier so?|what is-fragrant here so
probier mal|try just
fehlt noch Salz|is-missing still salt
zu scharf für mich|too sharp for me
schmeckt wie bei Oma|tastes like by grandma
hast du das selbst gemacht?|have you that self made
du hast es anbrennen lassen|you have it on-burn let
egal, wir bestellen|equal we order
ich nehm das Gleiche wie du|I take the same as you
lass mir was übrig|leave to-me something over
finger weg!|fingers away
nur einen Bissen|only one bite
ich hab Lust auf was Süßes|I have desire on something sweet
haben wir noch Schokolade?|have we still chocolate
du hast die letzte gegessen!|you have the last-one eaten
ich schnippel das Gemüse|I snip the vegetables
du siehst nicht gut aus|you see not good out
hast du Fieber?|have you fever
leg dich hin|lay yourself down
bleib im Bett|stay in-the bed
ich mach dir einen Tee|I make for-you a tea
brauchst du was aus der Apotheke?|need you something out-of the pharmacy
komm mir nicht zu nah|come to-me not too near
ich will dich nicht anstecken|I want you not on-stick|Anstecken is also to light a flame from another: it catches.
mir tut alles weh|to-me does everything pain|Everything is doing pain to me.
ich sterbe|I die
übertreib nicht|over-drive not
ich meld mich krank|I report myself sick
geht's dir schon besser?|goes-it to-you already better
ein bisschen besser|a little-bite better
werd schnell wieder gesund|become quickly again healthy
schönes Wetter heute|lovely weather today
ganz schön kalt, oder?|quite nicely cold or|Schön here is only an amplifier, like "pretty" in "pretty cold".
endlich Freitag!|finally Friday
schon wieder Montag|already again Monday
die Zeit vergeht so schnell|the time goes-away so quickly
und, was machst du beruflich?|and what make you job-wise
wo kommst du ursprünglich her?|where come you originally from|Woher split in two. Ursprung is the first spring, the source.
wohnst du schon lange hier?|live you already long here
was machst du in deiner Freizeit?|what make you in your free-time
kennst du hier viele Leute?|know you here many people
woher kennt ihr euch?|where-from know you-all each-other
wie klein die Welt ist|how small the world is
hast du Geschwister?|have you siblings
hast du Haustiere?|have you house-animals
dein Deutsch ist echt gut|your German is really good
ich lern noch|I learn still
kannst du das wiederholen?|can you that again-fetch
wie heißt das auf Deutsch?|how is-called that in German
sprich ruhig Deutsch mit mir|speak calmly German with me|Ruhig: go ahead, there is no risk.
korrigier mich ruhig|correct me calmly
finde ich super|find I super
finde ich blöd|find I stupid
ist nicht so meins|is not so mine
genau mein Ding|exactly my thing
gefällt mir gut|pleases to-me well
ist mir zu teuer|is to-me too expensive
ist mir zu viel|is to-me too much
ich bin dafür|I am for-it
ich bin dagegen|I am against-it
von mir aus gern|from me out gladly
ganz ehrlich?|quite honest
um ehrlich zu sein|in-order honest to be
wenn du mich fragst|if you me ask
kann sein|can be
kann schon sein|can already be
glaub mir|believe to-me|You give belief to a person: mir.
meinst du?|mean you
auf gar keinen Fall|on at-all no case
nie im Leben|never in-the life
ohne mich|without me
mir doch egal|to-me after-all equal
schmelzen lassen|melt let
da bin ich mir nicht sicher|there am I to-myself not sure
keine schlechte Idee|no bad idea
so seh ich das auch|so see I that too
kann man machen|can one make
muss nicht sein|must not be|It doesn't have to be.
geht gar nicht|goes at-all not
passt nicht|fits not
was spricht dagegen?|what speaks against-it
überleg's dir|over-lay-it to-yourself
wer ist ein braver Hund?|who is a well-behaved dog|Brav is not brave. It is good, as in obedient.
bei Fuß!|by foot
komm, Gassi!|come alley|Gasse is a narrow street: down to the lane.
der will nur spielen|that-one wants only play|Der for he is casual, and points at him.
die Katze hat Hunger|the cat has hunger
Gassi gehen|alley go|Gasse is a narrow street, where the dog gets walked.
was ist los?|what is loose|Something has come loose, so something is the matter.
ist alles okay?|is everything okay
bist du sauer auf mich?|are you sour on me
ich bin nicht sauer|I am not sour
was hab ich gemacht?|what have I made
du hörst mir nie zu|you hear to-me never to|Zuhören: turn your hearing to someone, so mir.
darum geht's nicht|around-that goes-it not|Es geht um: the talk goes round something. This isn't it.
immer das Gleiche mit dir|always the same with you
das ist nicht fair|that is not fair
sag doch was|say do something
lass mich ausreden|let me out-talk|Aus- is "to the end", as in austrinken.
schrei mich nicht an|shout me not at
fass dir mal an die eigene Nase|grab for-yourself just at the own nose
jetzt übertreibst du|now over-drive you
ich brauch kurz meine Ruhe|I need briefly my peace
ich will nicht streiten|I want not argue
das hat mir wehgetan|that has to-me pain-done
das war nicht so gemeint|that was not so meant
ich hab überreagiert|I have over-reacted
du hast recht|you have right
tut mir leid|does to-me sorrow|The es is dropped: it causes me sorrow.
es war mein Fehler|it was my mistake|Fehlen is to be missing: something was lacking.
verzeihst du mir?|forgive you to-me
ich verzeih dir|I forgive to-you
sei mir nicht böse|be to-me not angry
können wir reden?|can we talk
wir müssen reden|we must talk
lass uns nicht im Streit ins Bett gehen|let us not in-the quarrel into-the bed go
alles wieder gut?|everything again good
komm, vertragen wir uns|come bear we each-other|Tragen is to carry: we can bear each other again.
wie lange seid ihr schon zusammen?|how long are you-all already together
wir sind seit zwei Jahren zusammen|we are since two years together
wie habt ihr euch kennengelernt?|how have you-all each-other know-learned
ich will dich meinen Eltern vorstellen|I want you to-my parents before-put|Vorstellen: put someone in front of someone.
willst du mich heiraten?|want you me marry
wir sind verlobt|we are pledged|Loben once meant to vow.
wir erwarten ein Baby|we await a baby
sie haben sich getrennt|they have each-other separated
sich gewöhnen an|oneself accustom to
er hat Schluss gemacht|he has end made
es ist kompliziert|it is complicated
ich vertrau dir|I trust to-you
sich kümmern um|oneself trouble about|Kummer is grief: you make their troubles yours.
du kannst mir alles sagen|you can to-me everything say
sei ehrlich zu mir|be honest to me
ich brauch mehr Zeit für mich|I need more time for me
wir haben uns auseinandergelebt|we have ourselves apart-lived
ich seh eine Zukunft mit dir|I see a future with you|Zu + kommen: what is coming to you.
willst du Kinder?|want you children
lass uns zusammenziehen|let us together-pull|Ziehen is to pull, and also to move house, dragging your things along.
du bist mir wichtig|you are to-me important|Wichtig comes from Gewicht, weight: you weigh something to me.
ich bin für dich da|I am for you here
Schluss machen|end make
sich scheiden lassen|oneself separate let|You have it done by a court, which is what lassen says.
bestehen aus|stand out-of
eine offene Beziehung|an open relationship|Ziehen again: a pull between two people.
meine bessere Hälfte|my better half
ich schwör|I swear
gönn dir|grant to-yourself
entspann dich|un-stretch yourself|Spannen is to stretch tight, ent- undoes it.
läuft bei dir|runs by you
ich fühl's|I feel-it
ich feier das|I celebrate that
das triggert mich|that triggers me
chill mal|chill just
kein Bock|no billy-goat
du Dussel|you dope|Related to Dusel, a dizzy half-sleep.
du spinnst|you spin
hast du sie noch alle?|have you them still all
du Nervensäge|you nerve-saw
du bist unmöglich|you are un-possible
typisch du|typical you
das sagst du nur so|that say you only so
war nur Spaß|was only fun
ich verarsch dich nur|I arse-around you only
willst du mich veräppeln?|want you me make-an-apple-of
denken an|think on|Your thoughts touch the thing: an is contact.
warten auf|wait on|You look towards what is coming. Auf + accusative is for things ahead.
sich freuen auf|oneself gladden towards|Auf + accusative looks forward: it hasn't happened yet.
sich freuen über|oneself gladden over|Über looks at something already there in front of you.
sich interessieren für|oneself interest for
sich erinnern an|oneself remind of|You make it inner again: innern is inside the word.
sprechen über|speak about
was sich liebt, das neckt sich|what each-other loves that teases each-other
träumen von|dream of
abhängen von|off-hang from|You hang from it, so it carries you.
gib's zu|give-it to
achten auf|heed on
antworten auf|answer on|A person takes dative (dir), a question takes auf.
bitten um|ask around|Um circles what you are after. The same in sich bewerben um and kämpfen um.
danken für|thank for
hab ich doch gesagt|have I after-all said
fragen nach|ask after
gehören zu|belong to
du bist so süß, wenn du sauer bist|you are so sweet when you sour are
glauben an|believe on
lachen über|laugh over
träum weiter|dream further
leiden unter|suffer under
nachdenken über|after-think over|Nach- is following it through in your mind.
das hättest du wohl gern|that would-have you probably gladly
suchen nach|seek after
teilnehmen an|part-take on|Teil + nehmen is exactly English "take part".
hör auf zu lachen|hear up to laugh
sich bedanken für|oneself thank for
sich bewerben um|oneself court around|Werben is to woo or advertise. You court the job.
ich krieg dich noch|I get you still
sich konzentrieren auf|oneself concentrate on
sich unterscheiden von|oneself separate from
sich verabschieden von|oneself part from|Abschied (parting) comes from scheiden, to separate.
sich vorbereiten auf|oneself fore-ready towards|Bereit is ready, vor- is beforehand.
nicht dein Ernst|not your earnest
sich wundern über|oneself wonder over
riechen nach|smell after
du Frechdachs|you cheeky-badger
schmecken nach|taste after
anfangen mit|on-catch with
aufhören mit|up-hear with
sich beschäftigen mit|oneself busy with
rechnen mit|reckon with
telefonieren mit|phone with
vergleichen mit|compare with|Gleich (equal) is inside: hold them side by side.
so ein Mist|such a manure
Angst haben vor|fear have before|Vor: you stand in front of the thing you fear.
sich schützen vor|oneself protect before|Vor is the danger in front of you, as in Angst vor.
so ein Scheiß|such a shit
warnen vor|warn before
sich ärgern über|oneself anger over
was zum Teufel?|what to-the devil
das nervt|that nerves
du nervst|you nerve
es reicht!|it suffices
hör auf damit|hear up with-that
lass das|leave that
halt die Klappe|hold the flap
halt den Mund|hold the mouth
verpiss dich|piss-away yourself
hau ab!|hit off
sich etwas leisten|to-oneself something perform
das geht dich nichts an|that goes you nothing on|Angehen: to go up to and touch. It doesn't touch you at all.
sich etwas merken|to-oneself something mark|You put a mark on it in your mind.
was soll das?|what shall that
spinnst du?|spin you
jetzt mach mal halblang|now make just half-long
ich hab's satt|I have-it sated|You have had your fill of it.
das ist mir zu blöd|that is to-me too stupid
so eine Frechheit|such a cheekiness
das kotzt mich an|that pukes me at
keine Chance|no chance
vergiss es|forget it
ist mir wurscht|is to-me sausage
ist doch egal|is after-all equal
ich hab keinen Nerv dafür|I have no nerve for-that
leck mich|lick me
Grüß Gott|greet God|Short for "may God greet you", so God is the one greeting.
pfiat di|guard you|Bavarian for "behüt dich (Gott)": God keep you.
a bisserl|a little-bite|Bavarian -erl does the job of -chen.
ois guad|everything good
eh klar|anyway clear
ich bin so dankbar, dass ich dich habe|I am so thank-able that I you have
mit dir fühl ich mich zu Hause|with you feel I myself at home
du machst jeden Tag ein bisschen besser|you make every day a little-bite better
ich möchte neben dir aufwachen|I would-like next-to you up-wake
ich hab noch nie jemanden wie dich getroffen|I have still never someone like you met
du bist mein Lieblingsmensch|you are my favourite-human
ich bin so glücklich mit dir|I am so happy with you
danke, dass du immer für mich da bist|thanks that you always for me there are
du bist das Erste, woran ich morgens denke|you are the first on-which I in-the-mornings think|Woran is wo(r) + an, because it is denken an.
egal was passiert, ich bin bei dir|equal what happens I am by you
ich könnte dir stundenlang zuhören|I could to-you hours-long to-hear
ich will mit dir alt werden|I want with you old become
du kennst mich besser als ich mich selbst|you know me better than I me self
du gibst mir Kraft|you give to-me strength|Kraft is power. English "craft" went from strength to skill.
ich bin stolz, dein Freund zu sein|I am proud your friend to be
ich bin stolz, deine Freundin zu sein|I am proud your female-friend to be
jeder Tag mit dir ist ein Geschenk|every day with you is a gift|Schenken is to give for free. Gift in German is poison.
ich hab Glück mit dir|I have luck with you
auf die nächsten hundert Jahre|on the next hundred years
alles Gute zum Jahrestag, mein Schatz|everything good to-the year's-day my treasure
hast du meine Nachricht bekommen?|have you my message received
du hast es gelesen, oder?|you have it read or
blaue Haken und keine Antwort|blue hooks and no answer
du ignorierst mich|you ignore me
warum so kurz angebunden?|why so short tied-up|Like an animal on a short rope, quick to snap.
ist was?|is something
hab ich was falsch gemacht?|have I something wrong made
okay mit Punkt?|okay with full-stop
vor allem|before everything
du bist heute so komisch|you are today so odd|Komisch is funny in both senses, mostly the odd one.
schreib mir, wenn du reden willst|write to-me when you talk want
du warst doch gerade online|you were but just-now online
lass uns lieber telefonieren|let us rather phone
das kam falsch rüber|that came wrong across
so war das nicht gemeint|so was that not meant
per Text klingt alles härter|by text sounds everything harder
ich brauch einen Moment|I need a moment
aus Versehen|out-of wrong-seeing|Ver- (wrongly) + sehen: from having looked wrong.
ich will das nicht per Chat klären|I want that not by chat clear-up
ich meld mich, wenn ich ruhiger bin|I report myself when I calmer am
schön, dass du dich meldest|lovely that you yourself report
ich hab mir Sorgen gemacht|I have to-myself worries made
auf gelesen lassen|on read leave
auf Deutsch|on German|A language is a surface you say things on: auf Deutsch, auf Englisch.
mit Absicht|with off-sight|Absicht is what you have your sights on.
im Durchschnitt|in-the through-cut|Cut through the pile and look at the middle.
im Gegenteil|in-the against-part
im Allgemeinen|in-the general
unter anderem|under other
zum Beispiel|to-the example
zum Glück|to-the luck
trocken antworten|dryly answer
wer ist dabei?|who is there-by
wer kann wann?|who can when
stimmt bitte alle ab|vote please all off|Stimme is both voice and vote.
ich mach eine Umfrage|I make an around-asking
kann mich jemand updaten?|can me someone update
zweihundert neue Nachrichten?!|two-hundred new messages
was hab ich verpasst?|what have I missed
fass mal zusammen|grasp just together
falsche Gruppe, sorry|wrong group sorry
nicht hier in der Gruppe|not here in the group
ich füg dich hinzu|I join you to-there
wer hat sie eingeladen?|who has her in-loaded
schreib mir privat|write to-me privately
wer schuldet mir noch Geld?|who owes to-me still money|Schuld is debt and guilt in one word.
Geld ist raus|money is out
hab's dir überwiesen|have-it to-you transferred
alle mal herhören|all just hither-hear
Leute, wichtig!|people important
bin für Samstag|am for Saturday
mir passt beides|to-me fits both
sich lohnen für|itself reward for
die Gruppe verlassen|the group leave
bar bezahlen|bare pay|Bar is bare: the naked money, coins in your hand.
mit Karte zahlen|with card pay
jemanden hinzufügen|someone to-there-join
Steuern zahlen|taxes pay
Geld ausgeben|money out-give
Schulden machen|debts make
persönlich abgeben|personally off-give
Daumen hoch|thumb high
im Büro|in-the office
im Homeoffice|in-the home-office
reagieren auf|react on
offline gehen|offline go
kein WLAN hier|no wifi here
wie ist das WLAN-Passwort?|how is the wifi-password
Gas geben|gas give
hast du ein Ladekabel?|have you a charge-cable
ich bin zu viel am Handy|I am too much at-the mobile
leg mal das Handy weg|lay just the mobile away
hast du das gepostet?|have you that posted
folgst du mir?|follow you to-me
das geht gerade viral|that goes just-now viral
ich bin auf deinem Profil gelandet|I am on your profile landed
nimm meine Anfrage an|take my request on
hallo Frau Schmidt|hello Ms Schmidt
guten Tag Herr Weber|good day Mr Weber
ich wollte kurz fragen, ob ...|I wanted briefly ask whether
hätten Sie morgen Zeit?|would-have you tomorrow time
könnten Sie mich zurückrufen?|could you me back-call
vielen Dank für Ihre Nachricht|many thanks for your message
ich melde mich bei Ihnen|I report myself by you
passt Ihnen Dienstag?|fits to-you Tuesday
ich bin heute leider krank|I am today sadly ill
ich komme etwas später|I come somewhat later
ist die Wohnung noch frei?|is the dwelling still free
ist das noch zu haben?|is that still to have
was ist der letzte Preis?|what is the last price
kann ich es heute abholen?|can I it today off-fetch
vielen Dank im Voraus|many thanks in-the before-out
mit freundlichen Grüßen|with friendly greetings
beste Grüße|best greetings
viele Grüße|many greetings
gern können wir uns duzen|gladly can we each-other say-du-to
hast du schon gehört?|have you already heard
das bleibt unter uns|that stays under us|Unter is also among: among us.
sag's keinem weiter|say-it to-nobody further
ich hab nix gesagt|I have nothing said
hat sie das echt gesagt?|has she that really said
läuft da was?|runs there something
die beiden sind wieder zusammen|the both are again together
er steht voll auf sie|he stands fully on her
sie hat ihn abserviert|she has him cleared-away|Abservieren is a waiter taking away the dirty plates.
ich will alles wissen|I want everything know
das war ja klar|that was after-all clear
das gibt Ärger|that gives anger
erzähl keinen Quatsch|tell no nonsense
er hat eine Neue|he has a new-one
sie hat einen Neuen|she has a new-one
mega lecker|mega tasty
total verrückt|totally crazy
echt nett|really nice
richtig geil|properly awesome
so was von müde|so what of tired
bock haben auf|billy-goat have on
keinen Bock haben|no billy-goat have
Schiss haben|shit have|Scared enough to fill your trousers.
es verkacken|it shit-up
jemanden verarschen|someone arse-around
jemanden anmachen|someone on-make|Anmachen is to switch on: a light, a stove, a person.
jemanden abblitzen lassen|someone off-flash let|Like gunpowder that flashes, but the shot never leaves.
einen draufmachen|one on-top-make
blank sein|bare be
durch sein|through be
auf dem Zahnfleisch gehen|on the tooth-flesh go
am Arsch sein|at-the arse be
den Dreh raushaben|the turn out-have|You have worked out which way it turns.
zeigen auf|point on
zockst du heute?|gamble you today|Zocken was gambling before it was gaming.
bist du online?|are you online
komm in den Voicechat|come into the voice-chat
noch eine Runde|still one round
ich bin tot|I am dead
heil mich!|heal me
hinter dir!|behind you
wir haben gewonnen!|we have won
knapp verloren|tightly lost
ich hab gelaggt|I have lagged
schummel nicht!|cheat not
du bist am Zug|you are at-the pull|Zug from ziehen: you pull your piece across the board.
schlechter Verlierer|bad loser
ich versteh nur Bahnhof|I understand only track-yard|The story goes that tired soldiers only listened for the word that meant home.
das ist nicht mein Bier|that is not my beer
Schwein haben|pig have|A pig was the consolation prize at old shooting matches: undeserved luck.
jetzt geht's um die Wurst|now goes-it around the sausage|A sausage was the prize at village fairs.
sich auseinandersetzen mit|oneself apart-set with|You take the matter apart piece by piece.
alles hat ein Ende, nur die Wurst hat zwei|everything has an end only the sausage has two
Tomaten auf den Augen haben|tomatoes on the eyes have
seinen Senf dazugeben|one's mustard to-it-give
die Kirche im Dorf lassen|the church in-the village leave|Leave things where they belong.
jemandem auf den Keks gehen|to-someone onto the biscuit go
um den heißen Brei herumreden|around the hot porridge around-talk|Like a cat circling food that is still too hot.
auf Wolke sieben schweben|on cloud seven float
ein Auge auf jemanden werfen|an eye onto someone throw
Hals über Kopf|neck over head
jemandem den Kopf verdrehen|to-someone the head twist
unter einer Decke stecken|under one blanket be-stuck
die rosarote Brille|the rose-red glasses
durch dick und dünn gehen|through thick and thin go
Liebe geht durch den Magen|love goes through the stomach
eine Entscheidung treffen|a decision meet|Treffen is also to hit a target: you land on one.
eine Frage stellen|a question put|You stand it up in front of someone.
eine Rolle spielen|a role play
in Frage kommen|into question come|It gets as far as being asked about.
alte Liebe rostet nicht|old love rusts not
in Ordnung bringen|into order bring
Bescheid wissen|notice know
Rücksicht nehmen auf|back-sight take on|You look back to see who is behind you.
Abschied nehmen|parting take
Platz nehmen|place take
Stellung nehmen zu|position take to
Bezug nehmen auf|reference take on
einen Antrag stellen|an application put
eine Rede halten|a speech hold
Kritik üben an|criticism exercise on
in Anspruch nehmen|into claim take
Gegensätze ziehen sich an|opposites pull each-other on
zur Verfügung stehen|to-the disposal stand|It stands there, ready to be used.
zur Verfügung stellen|to-the disposal put|Stellen puts it there, stehen is it being there. The same pair as in "put" and "stand".
zum Ausdruck bringen|to-the out-press bring
zur Sprache bringen|to-the speech bring
unter Druck setzen|under pressure set
Einfluss haben auf|in-flow have on
Verständnis haben für|understanding have for
Wert legen auf|worth lay on
Sport treiben|sport drive
Zeit verschwenden|time waste
jemanden auf den Arm nehmen|someone onto the arm take|As you pick up a small child: you treat them like one.
sich Mühe geben|to-oneself effort give
sich Sorgen machen|to-oneself worries make
Gefahr laufen|danger run
im Stich lassen|in-the stab leave|To leave a comrade to the enemy's blades.
in Verbindung stehen|in connection stand
Fortschritte machen|forth-steps make
Lärm machen|noise make|Lärm is the same word as "alarm".
einen Fehler begehen|a mistake commit
eine Lösung finden|a solution find|Lösen is to loosen: the knot comes undone.
ein Gespräch führen|a conversation lead
den Überblick behalten|the over-view keep
die Daumen drücken|the thumbs press
ums Leben kommen|around-the life come|This um is loss: come out of it without your life.
außer Acht lassen|outside attention leave
in Kraft treten|into force step
Gebrauch machen von|use make of
da steppt der Bär|there tap-dances the bear
nicht alle Tassen im Schrank haben|not all cups in-the cupboard have
den Faden verlieren|the thread lose
ins Fettnäpfchen treten|into-the little-fat-bowl step|Farmhouses are said to have kept a bowl of grease on the floor for boots.
auf dem Schlauch stehen|on the hose stand|You are blocking the flow yourself.
etwas auf die lange Bank schieben|something onto the long bench push
Morgenstund hat Gold im Mund|morning-hour has gold in-the mouth
Übung macht den Meister|practice makes the master
aus einer Mücke einen Elefanten machen|out-of a midge an elephant make
zwei Fliegen mit einer Klappe schlagen|two flies with one swatter hit
die Nase voll haben|the nose full have
das A und O|the A and O|Alpha and omega, the first and last Greek letters.
kalte Füße bekommen|cold feet get
es zieht|it pulls|The air pulls through the room.
Ende gut, alles gut|end good everything good
einmal ist keinmal|one-time is no-time
andere Länder, andere Sitten|other countries other customs
einen Vogel haben|a bird have|Birds were said to be nesting in your head.
als ob|as if
ohne dass|without that
je ... desto|ever the-more
da liegt der Hund begraben|there lies the dog buried
nicht nur ... sondern auch|not only but also
darüber hinaus|over-that out|Beyond it and further out.
wie Gott in Frankreich leben|like God in France live
meiner Meinung nach|to-my opinion after|Nach here is "according to", and it stands after its noun.
das Kind beim Namen nennen|the child by-the name name
im Vergleich zu|in-the comparison to
im Gegensatz zu|in-the opposition to
auf der einen Seite|on the one side
im Hinblick auf|in-the there-look on
in Bezug auf|in reference on
auf diese Weise|on this manner|Weise is "-wise", as in likewise.
unter der Bedingung, dass|under the condition that
im Großen und Ganzen|in-the big and whole
alles in allem|everything in everything
ein Brett vor dem Kopf haben|a board before the head have|Stubborn oxen had a board hung in front of their eyes.
jemandem Honig ums Maul schmieren|to-someone honey around-the mouth smear
den Nagel auf den Kopf treffen|the nail on the head hit
mit dem falschen Fuß aufstehen|with the wrong foot up-stand
auf den Hund kommen|onto the dog come
die Katze im Sack kaufen|the cat in-the sack buy
das Leben ist kein Ponyhof|the life is no pony-farm
wer zuletzt lacht, lacht am besten|who last laughs laughs at-the best
Lügen haben kurze Beine|lies have short legs|They don't get far.
was der Bauer nicht kennt, frisst er nicht|what the farmer not knows eats he not|Fressen is eating like an animal.
hinweisen auf|there-point on
der Apfel fällt nicht weit vom Stamm|the apple falls not far from-the trunk
umgehen mit|around-go with|You go about with it, so you handle it.
aller Anfang ist schwer|all beginning is heavy
Ordnung muss sein|order must be
zurückführen auf|back-lead on
Vertrauen ist gut, Kontrolle ist besser|trust is good checking is better|Kontrolle is checking, not power over someone.
entstehen lassen|arise let
abwarten und Tee trinken|off-wait and tea drink
aus den Augen, aus dem Sinn|out-of the eyes out-of the mind
wo die Liebe hinfällt|where the love down-falls
wie die Faust aufs Auge passen|like the fist onto-the eye fit
jemandem einen Bären aufbinden|to-someone a bear on-tie|A bear too heavy to carry unnoticed, and yet they believe you.
das ist Schnee von gestern|that is snow of yesterday
das ist mir Wurst|that is to-me sausage
die beleidigte Leberwurst spielen|the insulted liver-sausage play
widersprüchlich sein|contradictory be
ich bin der Meinung, dass|I am of-the opinion that|Der is genitive here: of the opinion.
es kommt darauf an, ob|it comes on-that to whether
im Grunde genommen|in-the ground taken
den Teufel an die Wand malen|the devil onto the wall paint|Paint him and he may come: talk of the devil.
meines Erachtens|of-my deeming|A genitive that sets the angle: by my reckoning.
es steht fest, dass|it stands firm that
davon abgesehen|from-that off-seen|Looking away from it.
genau genommen|exactly taken
so gesehen|so seen
im Nachhinein|in-the after-into
ins kalte Wasser springen|into-the cold water jump
sich ins Zeug legen|oneself into-the harness lay|Zeug was a horse's harness: it leans in and pulls.
unter vier Augen|under four eyes
sich eignen für|oneself suit for
sich verlassen auf|oneself leave on|You leave yourself on them: you put your whole weight there.
sich beziehen auf|oneself pull on
sich auswirken auf|oneself out-work on
es geht um|it goes around|The talk goes round this one thing.
es handelt sich um|it deals itself around
etwas in Kauf nehmen|something into purchase take|You buy the good thing, and this comes with it.
auf etwas hinauslaufen|onto something out-run
in Betracht kommen|into consideration come
den Rahmen sprengen|the frame burst
verzichten auf|renounce on
verstoßen gegen|push against
nüchtern betrachtet|soberly looked-at
anknüpfen an|on-knot to
einhergehen mit|along-go with
erachten als|deem as
gelten als|count as
plädieren für|plead for
sich niederschlagen in|itself down-hit in|Niederschlag is rainfall: it comes down and leaves a trace.
trachten nach|strive after
anspielen auf|on-play on
durchblicken lassen|through-glance let|You let a little show through.
etwas zur Kenntnis nehmen|something to-the knowledge take
etwas auf den Punkt bringen|something onto the point bring
zwischen den Zeilen lesen|between the lines read
den Ton angeben|the tone on-give|Like the instrument the orchestra tunes to.
sich etwas verkneifen|to-oneself something pinch-shut
in Worte fassen|into words grasp`;
// The same for phrases that stand in a pattern (idioms, fixed noun and verb pairs, street German), written as they are there
const LIT_ITEMS = `
Ich verstehe nur Bahnhof|I understand only track-yard|The story goes that tired soldiers only listened for the word that meant home.
Das ist mir Wurst|that is to-me sausage
Ich drücke dir die Daumen|I press for-you the thumbs|A thumb held tight in the fist was thought to hold bad luck in.
Da liegt der Hund begraben|there lies the dog buried
Tomaten auf den Augen haben|tomatoes on the eyes have
Schwein haben|pig have|A pig was the consolation prize at old shooting matches: undeserved luck.
Um den heißen Brei reden|around the hot porridge talk|Like a cat circling food that is still too hot.
Jemandem auf den Keks gehen|to-someone onto the biscuit go
Die Nase voll haben|the nose full have
Alles in Butter|everything in butter
Einen Kater haben|a tomcat have
Den Nagel auf den Kopf treffen|the nail on the head hit
Das ist nicht mein Bier|that is not my beer
Zwei Fliegen mit einer Klappe schlagen|two flies with one swatter hit
Jetzt haben wir den Salat|now have we the salad|Salat is a mix of everything: now it is all in a tangle.
Ins Fettnäpfchen treten|into-the little-fat-bowl step|Farmhouses are said to have kept a bowl of grease on the floor for boots.
Auf dem Schlauch stehen|on the hose stand|You are blocking the flow yourself.
Da steppt der Bär|there tap-dances the bear
Null acht fünfzehn|zero eight fifteen|The 08/15 was the army's standard machine gun, the same for everyone.
Ins Gras beißen|into-the grass bite
in Frage stellen|into question put
zur Verfügung stehen|to-the disposal stand|It stands there, ready to be used.
Rücksicht nehmen|back-sight take|You look back to see who is behind you.
Bescheid geben|notice give
in Betracht ziehen|into consideration pull
Einfluss nehmen|in-flow take
Angst haben|fear have
Kritik üben|criticism exercise
Haste kurz Zeit?|have-you briefly time
Ich hab nix gesehen.|I have nothing seen
Hast du Bock auf Pizza?|have you billy-goat on pizza
Das is ja krass!|that is after-all extreme|Ja here says "as we can both see".
Ich geh mal eben einkaufen.|I go just quickly shopping
Lass mal gut sein.|let just good be|Leave it: it is good as it is.
Kein Ding!|no thing`;
const LIT_WORDS = `
viel·leicht=much·easily~"Very easily" slid down to "maybe".
Lieb·ling=dear·one
be·zahlen=fully·count~Zahl is number: you count the coins out.
Hoch·zeit=high·time~Any high feast once, now only the wedding.
Früh·stück=early·piece~The piece of bread you ate early.
Mittag·essen=midday·food
Abend·essen=evening·food
Kühl·schrank=cool·cupboard
Hand·tuch=hand·cloth
Steck·dose=stick·box~The box you stick the plug into.
gleich·falls=equal·case~In the equal case, so the same to you.
ein·fach=one·fold~Exactly like "simple", which is also "one fold".
glück·lich=luck·-y~Happy and lucky are one word in German.
freund·lich=friend·-ly
lang·weilig=long·while-y~Boredom is when a while feels long.
Wochen·ende=week·end
Geburts·tag=birth·day
Früh·ling=early·one~The early part of the year.
Donners·tag=thunder's·day~Donar is Thor: Thor's day, Thursday.
über·morgen=over·tomorrow~Jump over tomorrow.
vor·gestern=before·yesterday
Flug·hafen=flight·harbour~A harbour for planes. "Airport" is the same picture.
Flug·zeug=flight·gear~-zeug is a thing for doing something: Feuerzeug, Werkzeug, Spielzeug.
Fahr·karte=travel·card
irgend·wann=some·when~Irgend- is "some- or any-": irgendwo, irgendwer, irgendwie.
Kranken·haus=sick-people's·house
Halte·stelle=stop·place
Hand·schuh=hand·shoe
Deutsch·land=German·land
Öster·reich=eastern·realm
Frank·reich=Franks'·realm~The Germanic Franks gave France its name.
Griechen·land=Greeks'·land
Russ·land=Russian·land
Mutter·sprache=mother·tongue
Fremd·sprache=foreign·language
Haupt·stadt=head·city~Haupt is an old word for head, now "main".
Aus·land=out·land
Bundes·land=federation's·state~Bund is a bond: states bound together.
auf·machen=open·make
zu·machen=shut·make
an·machen=on·make
aus·schalten=off·switch
ein·schalten=on·switch
mit·nehmen=along·take
zurück·kommen=back·come
weg·gehen=away·go
fern·sehen=far·see~Exactly "tele-vision", in German words.
zu·schauen=towards·look
hin·legen=down·lay
um·ziehen=around·pull~Swap what is pulled on, or drag your things to a new place.
kennen·lernen=know·learn
vor·stellen=in-front·put~Put a person in front of others, or a picture in front of your own mind.
be·grüßen=at·greet~Be- aims the verb at someone.
ver·abreden=fully·talk-over
Wasser·melone=water·melon
Blumen·kohl=flower·cabbage~"Cauliflower" is the same two words in Latin.
um·armen=around·arm
an·lächeln=at·smile
Händchen·halten=little-hand·holding
Herz·klopfen=heart·knocking
Krank·heit=ill·-ness
Gänse·haut=goose·skin
Gesund·heit=healthy·-ness
aus·ruhen=fully·rest
an·himmeln=at·heaven~Himmel is heaven: look at someone as if they were it.
ver·geben=away·given
Anmach·spruch=turn-on·saying
Traum·mann=dream·man
Traum·frau=dream·woman
Ant·wort=back·word~Ant- is "against, back", as in English "answer".
Bei·spiel=beside·story~Once "bispel", a story told alongside. "Spiel" is a later mishearing.
Wissen·schaft=knowledge·-ship~-schaft is English -ship: Freundschaft, friendship.
Bild·schirm=picture·screen
Feier·abend=celebration·evening
arbeits·los=work·-less
Ver·käufer=away·buyer~Ver- turns buying round: kaufen, verkaufen.
Hand·werker=hand·worker
Kranken·schwester=sick-people's·sister~Nuns used to do the nursing.
auf·stehen=up·stand
auf·wachen=up·wake
an·ziehen=on·pull~Pull on clothes. It also means to attract, pulling people to you.
ein·kaufen=in·buy~Buy things into the house.
auf·räumen=up·room~Raum is room, space: you make space again.
an·fangen=on·catch~Catch hold of it.
auf·hören=up·hear~You prick up your ears, so you stop what you were doing.
be·nutzen=at·use
wunder·schön=wonder·beautiful
liebe·voll=love·full
be·suchen=at·seek~You go and seek someone out.
ein·laden=in·summon
an·rufen=on·call
er·zählen=out·count~Tell is the same: a bank teller counts, a storyteller tells.
er·klären=out·clear~Klar is clear. "Explain" is to make plain.
ver·stehen=fully·stand~German stands before a thing, English stands under it.
ver·lieren=away·lose
be·kommen=at·come~It comes to you, so you get it. Never "become".
ver·kaufen=away·buy~Ver- sends it the other way: sell.
aus·geben=out·give
Fern·beziehung=far·relationship
Sehn·sucht=yearning·sickness~Sucht was an illness, and is now addiction.
Wieder·sehen=again·seeing
an·kommen=to·come~Come up to the place.
ab·fahren=off·drive
ein·steigen=in·climb~Steigen is one step up or down: ein, aus, um.
aus·steigen=out·climb
um·steigen=around·climb
über·nachten=over·night
ge·hören=together·hear~From hearing someone's call and obeying it: a servant "hears to" a lord.
zusammen·ziehen=together·pull
aus·ziehen=out·pull
ein·ziehen=in·pull
weg·räumen=away·clear
Neben·kosten=side·costs
Film·abend=film·evening
Einkaufs·zettel=shopping·slip
eifer·süchtig=zeal·addicted
groß·zügig=big·stroked~Zug is a stroke or pull: done in big strokes.
nach·denklich=after·thinking
des·halb=of-that·sake~On that account.
auf·muntern=up·cheer
er·mutigen=to·make-brave~Mut is courage: put courage into someone.
zu·hören=to·hear
unter·stützen=under·prop~Prop someone up from below.
über·haupt=over·head~Counting cattle "over head", as a whole lot, so "at all, in general".
unter·wegs=under·way
Lade·gerät=charge·device
Spiel·zeug=play·gear
Werk·zeug=work·gear
Regen·schirm=rain·screen
Feuer·zeug=fire·gear
Ver·sicherung=make·safe-ing~Sicher is safe and sure in one.
so·zu·sagen=so·to·say
um·tauschen=around·swap
Schneide·brett=cut·board
Wasser·kocher=water·boiler
Back·ofen=bake·oven
Spül·maschine=rinse·machine
auf·wärmen=up·warm
ein·frieren=in·freeze
ab·spülen=off·rinse
ab·wiegen=off·weigh
Mann·schaft=man·-ship
traum·haft=dream·-like~-haft is "having the nature of".
Fahrrad·fahren=bicycle·riding
Fuß·ball=foot·ball
Schlag·zeug=hit·gear
Frei·zeit=free·time
ab·gefahren=off·driven
auf·treten=up·step~Step up onto the stage.
mit·singen=along·sing
über·trieben=over·driven
be·geistern=fill·with-spirit~Geist is spirit. "Inspire" is breathing spirit in.
sport·lich=sport·-y
Sitz·platz=sit·place
Aus·gang=out·going
Ein·gang=in·going
Durch·sage=through·saying
Straßen·bahn=street·track
Auto·bahn=car·track
Tank·stelle=tank·place
Führer·schein=driver's·certificate~Führen is to lead or handle a vehicle. Schein is a piece of paper.
Unter·kunft=under·coming~A roof to come under. -kunft comes from kommen, as in Zukunft and Ankunft.
Jugend·herberge=youth·shelter~"Harbour" is the same word as Herberge.
Feuer·wehr=fire·defence
Kranken·wagen=sick-people's·car
Dieb·stahl=thief·stealing
ver·laufen=wrongly·walk
ver·säumen=away·linger
ver·passen=wrongly·fit
ab·schließen=off·close
aus·gehen=out·go
vor·glühen=before·glow
Speise·karte=food·card
Haupt·gericht=head·dish
Nach·tisch=after·table
Bei·lage=beside·laying~What is laid beside the main thing.
Trink·geld=drink·money~Money to go and have a drink with.
ab·hauen=off·hit
Mineral·wasser=mineral·water
Rot·wein=red·wine
Weiß·wein=white·wine
Bar·geld=bare·money
Stroh·halm=straw·stalk
Eis·würfel=ice·die~A Würfel is what you throw (werfen): dice, then any cube.
Feierabend·bier=after-work·beer
alkohol·frei=alcohol·free
Ab·sacker=down·sinker
ein·schenken=in·pour~Schenken was pouring drinks for guests before it was giving presents.
Brat·wurst=meat·sausage~Not from braten: Brät is the chopped meat inside.
Curry·wurst=curry·sausage
Ein·topf=one·pot
Sauer·kraut=sour·herb
ab·gemacht=off·made
Rind·fleisch=cattle·flesh~German names the animal: Rind, Schwein. English hides it behind French beef and pork.
Schweine·fleisch=pig·flesh
Thun·fisch=tuna·fish
Hack·fleisch=chop·flesh
ab·sagen=off·say
zu·sagen=to·say
ver·schieben=away·push
Gummi·bärchen=rubber·little-bear
Vollkorn·brot=full-grain·bread
Mahl·zeit=meal·time
Lebens·mittel=life·means~The means of staying alive.
Stück·chen=piece·little~-chen shrinks anything and makes it das.
süß·sauer=sweet·sour
lau·warm=tepid·warm
Schlaf·zimmer=sleep·room
Wohn·zimmer=living·room
Bade·zimmer=bath·room
Kinder·zimmer=children's·room
Arbeits·zimmer=work·room
Dach·boden=roof·floor
Bett·wäsche=bed·washing
Schreib·tisch=write·table
Wasser·hahn=water·rooster~Early taps looked like a rooster's comb. English "cock" is the same picture.
Klo·papier=loo·paper
Wasch·maschine=wash·machine
Staub·sauger=dust·sucker
Bügel·eisen=ironing·iron
Brief·kasten=letter·box
Ver·mieter=away·renter~Ver- turns it round: mieten is rent from, vermieten rent to.
Haus·arbeit=house·work
Sprach·nachricht=speech·message
Müll·eimer=rubbish·bucket
Wasch·mittel=wash·means
Wäsche·ständer=washing·stand
weiter·leiten=further·lead
ab·waschen=off·wash
Groß·eltern=big·parents
Groß·mutter=big·mother
Groß·vater=big·father
Schwieger·mutter=in-law·mother
Schwieger·vater=in-law·father
Ehe·mann=marriage·man
Ehe·frau=marriage·woman
Ehe·paar=marriage·pair
Einzel·kind=single·child
Stief·vater=step·father
Stief·mutter=step·mother
Kind·heit=child·-hood~-heit is English -hood and -ness.
auf·wachsen=up·grow
er·ziehen=up·pull~"Educate" is Latin for the same: to draw out.
Muskel·kater=muscle·tomcat~A hangover, but in the muscles.
Freund·schaft=friend·-ship
Heiß·hunger=hot·hunger
Neu·jahr=new·year
Heilig·abend=holy·evening
Weihnachts·baum=Christmas·tree
Weihnachts·markt=Christmas·market
Weihnachts·mann=Christmas·man
Aus·zeit=out·time
Oster·hase=Easter·hare~It is a hare, not a bunny.
Feuer·werk=fire·work
Glüh·wein=glow·wine
Geburtstags·torte=birthday·gateau
Blumen·strauß=flower·bunch~Strauß is also an ostrich. No connection.
an·stoßen=against·bump
aus·packen=out·pack
ein·packen=in·pack
über·raschen=over·rush~Rasch is quick: rush someone before they are ready.
ver·kleiden=away·clothe~Clothe yourself into someone else.
fest·lich=feast·-ly
Jahres·zeit=year's·time
Sonnen·schein=sun·shine
Sonnen·untergang=sun·under-going
Sonnen·aufgang=sun·up-going
Wetter·vorhersage=weather·before-saying
Schnee·mann=snow·man
Sonnen·creme=sun·cream
Sonnen·brille=sun·glasses~Brille comes from Beryll, the clear stone that lenses were ground from.
Sonnen·brand=sun·burn
Jahr·hundert=year·hundred
Jahr·zehnt=year·ten-group
Vor·mittag=before·midday
Nach·mittag=after·midday
Mitter·nacht=middle·night
monat·lich=month·-ly
recht·zeitig=right·timely
gleich·zeitig=equal·timely
sekunden·lang=seconds·long
stunden·lang=hours·long
tage·lang=days·long
Augen·blick=eye's·glance~As long as one glance takes.
Viertel·stunde=quarter·hour
Zeit·punkt=time·point
Meer·schweinchen=sea·little-pig~It squeaked like a pig and came over the sea.
Fleder·maus=flutter·mouse
Haus·tier=house·animal
Innen·stadt=inner·town
Stadt·teil=town·part
Alt·stadt=old·town
Rat·haus=council·house~Rat is advice, then the people who give it. Nothing to do with rats.
Markt·platz=market·place
Spiel·platz=play·place
Bürger·steig=citizens'·path
Zebra·streifen=zebra·stripes
Fußgänger·zone=foot-goer·zone
Park·platz=park·place
Kreis·verkehr=circle·traffic
Einbahn·straße=one-track·street
Buch·handlung=book·trading
Kauf·haus=buy·house
Floh·markt=flea·market
Bus·haltestelle=bus·stopping-place
Stadt·plan=town·plan
Rad·fahrer=wheel·rider
Auto·fahrer=car·driver
ab·biegen=off·bend
über·queren=over·cross
gegen·über=against·over~Over against you.
aus·kennen=out·know~You know it inside out.
Sehens·würdigkeit=seeing·worthiness
Öffnungs·zeit=opening·time
be·sichtigen=at·sight
Unter·hose=under·trousers
Strumpf·hose=stocking·trousers
Schlaf·anzug=sleep·suit
Bade·anzug=bathe·suit
Bade·hose=bathe·trousers
Bade·mantel=bath·coat
Turn·schuh=gymnastics·shoe
Haus·schuh=house·shoe
Reiß·verschluss=rip·fastener
Ohr·ring=ear·ring
Arm·band=arm·band
Hand·tasche=hand·bag
Lippen·stift=lips·stick
Baum·wolle=tree·wool~Wool that grows on a plant.
ein·farbig=one·coloured
an·probieren=on·try
an·haben=on·have
Zahn·bürste=tooth·brush
Augen·braue=eye·brow
Hand·gelenk=hand·joint
Finger·nagel=finger·nail
Sommer·sprosse=summer·sprout~They sprout in summer.
glatt·haarig=smooth·haired
zu·nehmen=to·take~Take on more. Abnehmen takes off.
ab·nehmen=off·take
aus·sehen=out·see
Zahn·arzt=tooth·doctor
Haus·arzt=house·doctor
Unter·suchung=under·seeking
Ver·band=tied·band
Hals·schmerzen=neck·pains~Hals is the neck and the throat.
Kopf·schmerzen=head·pains
Bauch·schmerzen=belly·pains
Durch·fall=through·fall
Neben·wirkung=side·effect
Husten·saft=cough·juice
Kranken·kasse=sick-people's·cash-box
Krank·meldung=ill·report
Warte·zimmer=wait·room
Sprech·stunde=speak·hour
Kranken·pfleger=sick-people's·carer
unter·suchen=under·seek~Seek beneath the surface.
be·handeln=at·handle
er·kälten=become·cold
er·holen=back·fetch~Fetch your strength back.
schmerz·haft=pain·-ful
Arbeit·geber=work·giver
Brief·träger=letter·carrier
Feuerwehr·mann=fire-defence·man
Wissenschaft·ler=science·-ist
Schrift·steller=writing·maker
Schau·spieler=show·player
Buch·halter=book·keeper
Über·setzer=across·setter
Werk·statt=work·place
Bau·stelle=build·place
Arbeits·platz=work·place
Über·stunde=over·hour
ver·dienen=fully·serve~Dienen is to serve: you get what you served for.
ein·stellen=in·put
be·werben=at·court
selbst·ständig=self·standing
berufs·tätig=job·active
frei·beruflich=free·by-profession
zurück·spulen=back·spool
Klassen·zimmer=class·room
weg·drücken=away·press
Grund·schule=ground·school~Grund is ground, base and reason.
Kinder·garten=children's·garden
Haus·aufgabe=house·task~Auf + geben: the task given to you.
Stunden·plan=hours·plan
Kugel·schreiber=ball·writer
Blei·stift=lead·pin
Radier·gummi=erase·rubber
Wörter·buch=words·book
Kack·haufen=poo·heap
Buch·stabe=beech·stave~Probably from staves, the upright strokes that letters were cut in.
Aus·sprache=out·speech
Wort·schatz=word·treasure
unter·richten=under·direct
bei·bringen=near·bring~Bring it over to someone.
über·setzen=across·set~Ferry it over to the other bank. "Translate" is carrying across.
wieder·holen=again·fetch
aus·sprechen=out·speak
be·stehen=firmly·stand~Stand through it.
durch·fallen=through·fall
auf·schreiben=up·write
nach·schlagen=after·hit~Flip the book open to the page.
unter·streichen=under·stroke
an·kreuzen=on·cross
Größen·ordnung=size·order
Durch·schnitt=through·cut
vier·eckig=four·cornered
ab·geben=off·give
ab·stellen=off·put
ab·ziehen=off·pull
an·bieten=on·offer
an·nehmen=on·take~Take a parcel, or take something to be true.
an·fassen=on·grab
an·geben=on·give
an·halten=on·hold
an·klicken=on·click
an·schauen=at·look
auf·essen=up·eat
auf·geben=up·give
auf·heben=up·lift
auf·hängen=up·hang
auf·laden=up·load
auf·legen=on·lay
auf·setzen=on·set
auf·wecken=up·wake
aus·drucken=out·print
aus·leihen=out·lend
aus·suchen=out·seek
aus·tauschen=out·swap
aus·trinken=out·drink~Aus- finishes it: until it is empty.
aus·wählen=out·choose
ein·sammeln=in·gather
ein·schlafen=into·sleep~Ein- is the way into a state.
ein·treten=in·step
ein·werfen=in·throw
fest·halten=firm·hold
hin·fallen=down·fall
hin·setzen=down·set
hin·stellen=down·put
los·lassen=loose·let
mit·machen=along·make
mit·spielen=along·play
nach·fragen=after·ask
nach·sehen=after·see
um·drehen=around·turn
um·sehen=around·see
vorbei·gehen=past·go
vor·haben=before·have~You have it in front of you.
vor·lesen=before·read~Read in front of someone.
vor·kommen=forth·come
weg·werfen=away·throw
weg·laufen=away·run
weiter·gehen=further·go
zu·decken=shut·cover
zurück·gehen=back·go
zurück·rufen=back·call
zusammen·arbeiten=together·work
zusammen·passen=together·fit
ab·warten=off·wait
aus·messen=out·measure
um·kehren=around·turn
um·fallen=over·fall
auf·fallen=up·fall~It falls into your eye.
aus·fallen=out·fall
Post·karte=post·card
Brief·marke=letter·mark
Postleit·zahl=post-guide·number
Frage·zeichen=question·sign
Doppel·punkt=double·point
Leer·taste=empty·key
Groß·buchstabe=big·letter
Recht·schreibung=right·writing~"Orthography" is Greek for the same.
Männer·grippe=men's·flu
Miss·geschick=mis·fate
Haus·mittel=house·remedy
Stich·wort=prick·word~The word that pricks an actor into speaking.
mit·teilen=with·share~Share it with someone.
nach·haken=after·hook
aus·richten=out·direct
miss·verstehen=mis·understand
aus·drücken=out·press~"Express" is Latin for press out.
vor·warnen=before·warn
Kleider·schrank=clothes·cupboard
Kleider·bügel=clothes·bow
Nacht·tisch=night·table
Blumen·vase=flower·vase
Blumen·topf=flower·pot
Fenster·brett=window·board
Dosen·öffner=tins·opener
Kaffee·maschine=coffee·machine
Geschirr·tuch=dishes·cloth
Spül·mittel=rinse·means
Frischhalte·folie=fresh-keeping·foil
Wärm·flasche=warm·bottle
Liege·stuhl=lie·chair
Garten·schlauch=garden·hose
Vogel·haus=bird·house
Grill·kohle=grill·coal
Sonnen·schirm=sun·screen
Apfel·kuchen=apple·cake
Käse·kuchen=cheese·cake
Pfann·kuchen=pan·cake
Puder·zucker=powder·sugar
Zucker·watte=sugar·cotton-wool
Kau·gummi=chew·rubber
Schlag·sahne=beat·cream
Back·form=bake·form
Nudel·holz=pasta·wood
be·streuen=over·strew
ver·zieren=with·adorn
ab·kühlen=off·cool
nasch·haft=nibble·-ish
Alb·traum=elf·dream~An Alb is a night spirit, related to "elf", that sat on your chest.
Schlaf·losigkeit=sleep·-lessness
Mittags·schlaf=midday·sleep
Lang·schläfer=long·sleeper
Früh·aufsteher=early·up-stander
Nacht·eule=night·owl
Schlaf·lied=sleep·song
ein·nicken=into·nod
durch·schlafen=through·sleep
aus·geschlafen=out·slept
ver·schlafen=wrongly·sleep
über·müdet=over·tired
Luft·matratze=air·mattress
Sand·burg=sand·castle
Schwimm·brille=swim·glasses
Sprung·brett=jump·board
Strand·korb=beach·basket
Frau·chen=woman·little
Herr·chen=lord·little
ein·cremen=in·cream
unter·tauchen=under·dive
sonnen·verbrannt=sun·burnt
nass·kalt=wet·cold
stuben·rein=parlour·clean
wolken·los=clouds·-less
Nach·richt=after·direction~Something to direct yourself by.
Gesell·schaft=companion·-ship
Wirt·schaft=host·-ship~A Wirt runs the house or the inn: keeping house, writ large.
Frei·heit=free·-dom
Gerechtig·keit=just·-ness
Möglich·keit=possible·-ness
Ent·scheidung=apart·parting~Scheiden is to separate: you cut the options apart.
Unter·schied=between·parting
Vor·teil=fore·part~The part you got before the others.
Nach·teil=after·part
Ein·fluss=in·flow~"Influence" is Latin for flowing in.
Eifer·sucht=zeal·sickness~The passion that hunts for suffering, as the old pun says.
Miss·verständnis=mis·understanding
Gegen·teil=against·part
ver·tragen=fully·carry~You can carry each other.
ent·scheiden=apart·part~Cut one option off from the rest.
er·reichen=through·reach
ver·bieten=away·bid~Exactly English "forbid".
ver·meiden=away·avoid
ver·hindern=fully·hinder
nach·tragend=after·carrying~You carry the old offence along after someone.
ent·decken=un·cover~Exactly "dis-cover".
er·finden=out·find
ver·gleichen=make·equal~Hold two things side by side.
unter·scheiden=between·part
be·schreiben=about·write
er·wähnen=out·mention
vor·schlagen=before·strike~Put it in front of people.
über·zeugen=over·witness~Zeuge is a witness: win someone over with evidence.
ver·sprechen=forth·speak
be·schweren=make·heavy~Schwer is heavy: you unload it onto someone.
ent·schuldigen=un·guilt~Schuld is guilt: take the guilt off.
ver·lieben=into·love
be·eilen=make·hurry
unter·halten=under·hold~Hold up a conversation, a family or an audience.
be·merken=at·mark
er·kennen=out·know
er·warten=out·wait
ver·trauen=fully·trust
ver·bessern=make·better~Ver- + a comparative is "make it more so": verbessern, vergrößern, verlängern.
ver·schlechtern=make·worse
ver·größern=make·bigger
ver·kürzen=make·shorter
ver·ändern=make·other
er·setzen=back·set
ent·fernen=away·far~Fern is far: put it far away.
hinzu·fügen=to-there·join
ver·schwinden=away·dwindle
auf·tauchen=up·dive~Dive up out of the water.
statt·finden=place·find~Statt is an old word for place, as in "instead".
ver·loben=fully·vow
be·trügen=at·deceive
auf·passen=on·watch
aus·füllen=out·fill
ab·holen=off·fetch
mit·bringen=along·bring
zusammen·halten=together·hold
weiter·machen=further·make
zurück·geben=back·give
nach·denken=after·think
zusammen·fassen=together·grasp
vor·bereiten=before·make-ready
unter·schreiben=under·write
Heirats·antrag=marriage·on-carrying
Jahres·tag=year's·day
Liebes·kummer=love's·grief
gemein·sam=common·-some
Schwieger·eltern=in-law·parents
Seelen·verwandte=soul·related-one
Ehren·frau=honour·woman
Ehren·mann=honour·man
Netz·werk=net·work
Ober·fläche=upper·surface
Web·seite=web·page
Daten·schutz=data·protection
Privat·sphäre=private·sphere
Fehler·code=error·code
Laut·sprecher=loud·speaker
Kopf·hörer=head·hearer
herunter·laden=down·load
ab·hängen=off·hang
ein·fügen=in·join
ver·schlüsseln=into·key~Schlüssel is key: lock the text away.
ver·knüpfen=fully·knot
Welt·raum=world·space
Klug·scheißer=clever·shitter
Sauer·stoff=sour·stuff~"Oxygen" is Greek for the same: acid-maker.
Angst·hase=fear·hare
Faul·pelz=lazy·fur
Dumm·kopf=stupid·head
Quatsch·kopf=nonsense·head
Wasser·fall=water·fall
Erd·beben=earth·quake
Lebens·raum=living·space
Schlaf·mütze=sleep·cap
Dick·kopf=thick·head
be·rechnen=out·reckon
Nerven·säge=nerve·saw
nach·weisen=after·show
ent·stehen=forth·stand
ver·dampfen=away·steam
ge·frieren=together·freeze
ver·schmutzen=make·dirty
ver·äppeln=make·an-apple-of
wissenschaft·lich=science·-ly
ab·trocknen=off·dry
ent·spannen=un·stretch
an·schnallen=on·buckle
an·melden=on·report~Report that you are in.
ab·melden=off·report
be·danken=at·thank
ver·abschieden=away·part
be·ruhigen=make·calm
be·finden=at·find~Where you find yourself.
über·legen=over·lay~Lay it out and look it over.
ver·späten=make·late
einig·en=at-one·make
be·nehmen=at·take
be·deuten=at·point~What a word points at.
be·sitzen=on·sit~What you sit on is yours. "Possess" has sit in it too.
Arsch·loch=arse·hole
er·fahren=through·travel~You travel through it, so you know it.
er·füllen=out·fill
er·halten=back·hold
er·höhen=make·higher
Blöd·sinn=stupid·sense
er·leben=through·live
er·ledigen=make·free~Ledig is free, unmarried: get free of a job.
Schwach·sinn=weak·sense
er·sparen=out·save
Frech·heit=cheeky·-ness
ge·horchen=together·listen~Horchen is to listen hard. English "hark".
her·stellen=here·put
ver·mieten=away·rent
aus·rasten=out·click~A part that jumps out of its catch.
aus·flippen=out·flip
durch·drehen=through·turn
über·leben=over·live~"Sur-vive" is the same: outlive it.
über·nehmen=over·take
über·prüfen=over·test
über·treiben=over·drive
ver·pennen=wrongly·snooze
unter·brechen=between·break~"Inter-rupt" is Latin for the same.
unter·gehen=under·go
ver·sauen=make·a-sow's-mess
ver·binden=together·tie
ver·brauchen=up·use
ver·bringen=away·bring
ver·lassen=away·leave
ver·langen=towards·long
ver·mischen=together·mix
ver·packen=away·pack
ver·raten=away·advise~Advise someone to ruin: betray.
ver·schwenden=away·squander~From making something vanish (verschwinden).
ver·sorgen=fully·care-for
ver·stärken=make·stronger
ver·teilen=apart·share
ver·wenden=away·turn~Turn it to a use.
ver·wechseln=wrongly·change
ver·wöhnen=wrongly·accustom~Get someone used to too much.
vorbei·kommen=past·come
los·gehen=loose·go
mit·kommen=along·come
zer·stören=to-pieces·disturb
zer·brechen=to-pieces·break
mit·kriegen=along·get
Persönlich·keit=personal·-ity
ab·schalten=off·switch
aus·schlafen=out·sleep
Ehrlich·keit=honest·-y
an·quatschen=at·chatter
auf·regen=up·stir
zusammen·reißen=together·tear
ehr·geizig=honour·greedy
ver·quatschen=away·chatter
ge·recht=with·right
herz·lich=heart·-ly
ver·fahren=wrongly·drive
humor·voll=humour·full
leidenschaft·lich=passion·-ate
ver·tun=wrongly·do
an·stellen=on·put
rücksichts·voll=back-sight·full~You look back to see who is behind you.
rücksichts·los=back-sight·-less
selbst·bewusst=self·aware~It means confident. English "self-conscious" is nearly the opposite.
verantwortungs·voll=answering·full~Responsible: ready to answer for it.
temperament·voll=temperament·full
warm·herzig=warm·hearted
zurück·haltend=back·holding
hinter·hältig=behind·lurking
leb·haft=life·-like
pflicht·bewusst=duty·aware
Einsam·keit=lonely·-ness~Einsam is ein + -sam: one-some.
Dankbar·keit=thankful·-ness
Leiden·schaft=suffering·-ship~"Passion" is suffering too, from Latin pati.
Über·zeugung=over·witnessing
Lange·weile=long·while
hoffnungs·los=hope·-less
un·zufrieden=un·satisfied~Zufrieden has Frieden in it: at peace.
Voll·treffer=full·hit
gleich·gültig=equally·valid~Everything counts the same, so nothing matters.
be·wundern=at·wonder
ent·täuschen=un·deceive~The false picture is taken away.
be·neiden=at·envy
er·tragen=through·carry~"Suffer" is Latin for carrying from below.
all·gemein=all·common
einfalls·reich=in-fall·rich~An Einfall is an idea that falls into your head.
end·gültig=end·valid
erfolg·reich=success·rich
ernst·haft=earnest·-ly
alt·modisch=old·fashioned
preis·wert=price·worth
regel·mäßig=rule·measured~-mäßig is "in the measure of".
Brot·zeit=bread·time
voll·ständig=full·standing
wert·voll=worth·full
wunder·bar=wonder·-able
zahl·reich=number·rich
durch·sichtig=through·sighted
dunkel·blau=dark·blue
hell·grün=bright·green
einiger·maßen=some·measure
teil·weise=part·-wise~-weise is English -wise.
über·wiegend=over·weighing
irgend·wohin=some·whereto
seit·wärts=side·-wards
hin·unter=there·down
absicht·lich=intention·-ally
ausnahms·weise=exception·-wise
glücklicher·weise=lucky·-wise
möglicher·weise=possible·-wise
normaler·weise=normal·-wise
selbst·verständlich=self·understandable~It explains itself, so of course.
frei·willig=free·willing
zurück·schreiben=back·write
über·reagieren=over·react
hin·halten=out·hold
Funk·stille=radio·silence
Unter·schrift=under·writing
Aufenthalts·erlaubnis=stay·permission
Staats·angehörigkeit=state·belonging
Geburts·urkunde=birth·document
Nach·weis=after·showing
Warte·nummer=wait·number
Über·weisung=over·directing
Geld·automat=money·machine
Kredit·karte=credit·card
Ein·kommen=in·come
Miet·vertrag=rent·contract
Haftpflicht·versicherung=liability-duty·insurance
Kassen·zettel=till·slip
über·weisen=over·direct
ab·heben=off·lift
ein·zahlen=in·pay
ver·längern=make·longer
Gruppen·chat=group·chat
Klassen·chat=class·chat
Mit·arbeiter=with·worker
Ketten·nachricht=chain·message
Geburtstags·kind=birthday·child~You are the Kind at any age.
mit·lesen=along·read
Profil·bild=profile·picture
Anruf·beantworter=call·answerer
Unter·lage=under·laying~The paper underneath that supports your case.
Kalender·eintrag=calendar·in-carrying
Vorstellungs·gespräch=introduction·talk
Stand·ort=stand·place
Lebens·lauf=life's·run~"Curriculum vitae" is Latin for the same.
An·schreiben=to·writing
Aus·bildung=out·forming~Bilden is to form: form someone fully.
Nutzer·name=user·name
Weiter·bildung=further·forming
Auto·korrektur=auto·correction
Gehalts·erhöhung=salary·heightening
Tipp·fehler=type·mistake
Probe·zeit=trial·time
Urlaubs·antrag=holiday·application
Dienst·reise=service·journey
Mittags·pause=midday·break
Herz·chen=heart·little
Gleit·zeit=glide·time
Zusammen·arbeit=together·work
Daten·volumen=data·volume
Ver·handlung=back-and-forth·dealing
be·sprechen=about·speak
ver·einbaren=make·at-one
er·stellen=up·put
be·arbeiten=on·work
ver·walten=fully·govern~"Wield" is the same word as walten.
Bildschirm·zeit=screen·time
be·fördern=make·further~"Further" and fördern are the same word.
ent·lassen=away·let
aus·bilden=out·form
Such·maschine=search·machine
über·fordert=over·demanded
Nachrichten·flut=messages·flood
ab·schicken=off·send
Koffer·raum=suitcase·space
Sicherheits·gurt=safety·belt
Windschutz·scheibe=wind-protection·pane
ent·folgen=un·follow
Nummern·schild=numbers·sign
Verkehrs·schild=traffic·sign
Geschwindigkeits·begrenzung=speed·bordering~Grenze is a border.
an·heften=on·pin
Buß·geld=penance·money
Fahr·schüler=drive·pupil
ver·tippen=wrongly·type
über·holen=over·haul
ab·schleppen=off·drag
zusammen·stoßen=together·bump
Schrauben·zieher=screw·puller
Klebe·band=stick·tape
Kunst·stoff=art·stuff~Kunst is also "made by skill", so artificial.
be·festigen=make·firm
zer·legen=to-pieces·lay
ab·dichten=off·tighten
Land·schaft=land·-scape
Wander·weg=hike·way
Lager·feuer=camp·fire
Schlaf·sack=sleep·sack
Taschen·lampe=pocket·lamp
Bauern·hof=farmer's·yard
Sonnen·blume=sun·flower
Löwen·zahn=lion's·tooth~"Dandelion" is French for the same: dent de lion.
aus·plaudern=out·chat
Besser·wessi=better·westerner~A pun on Besserwisser, better-knower.
Übungs·einheit=practice·unit
Muskel·aufbau=muscle·up-building
Meister·schaft=master·-ship
sau·kalt=sow·cold~Sau- in front simply means "extremely".
Nieder·lage=down·laying
sau·teuer=sow·expensive
Schieds·richter=parting·judge
stink·langweilig=stink·boring
tod·müde=death·tired
Spiel·feld=play·field
stink·sauer=stink·sour
Elf·meter=eleven·metres~The spot is eleven metres from goal.
Halb·zeit=half·time
arsch·kalt=arse·cold
stein·reich=stone·rich
blitz·schnell=lightning·fast
Ski·fahren=ski·travelling
Eis·laufen=ice·running
Hand·ball=hand·ball
stock·dunkel=stick·dark
pitsch·nass=splash·wet
Leicht·athletik=light·athletics
splitter·nackt=splinter·naked
bild·hübsch=picture·pretty
be·siegen=at·win
ver·teidigen=fully·defend
spott·billig=mockery·cheap~So cheap it mocks the real price.
an·greifen=at·grab
teil·nehmen=part·take
kern·gesund=core·healthy
hell·wach=bright·awake
super·lieb=super·dear
kinder·leicht=children·easy
Böse·wicht=evil·creature
Unter·titel=under·title
Lein·wand=linen·cloth~Films were shown on stretched linen. -wand here is not a wall.
hammer·mäßig=hammer·-like
Kunst·werk=art·work
Schau·spiel=show·play
Künstler·name=artist·name
Dreh·buch=turn·book~Film cameras were turned by hand, so drehen is to shoot a film.
spannungs·geladen=tension·loaded
unterhalt·sam=entertain·-some
lang·atmig=long·breathed
sehens·wert=seeing·worth
ver·öffentlichen=make·public~Offen (open) is inside.
Karten·spiel=cards·game
Brett·spiel=board·game
Kuschel·tier=cuddle·animal
Sand·kasten=sand·box
Versteck·spiel=hiding·game
Kinder·wagen=children's·cart
Spiel·kamerad=play·comrade
Un·geheuer=un·homely~Something you could never be at ease with.
ver·krümeln=away·crumble
an·pumpen=at·pump
er·raten=out·guess
ab·zocken=off·gamble
um·klammern=around·clamp
Saft·laden=juice·shop
Bruch·bude=break·booth
Papier·kram=paper·clutter
um·kippen=over·tip
aus·rutschen=out·slide
Laut·stärke=loud·strength
Spiel·brett=game·board
Spiel·stand=game·standing
End·gegner=end·opponent
Aus·wirkung=out·working
Heraus·forderung=out·demanding~Someone calls you out.
Fähig·keit=able·-ness
Eigen·schaft=own·-ship~What is a thing's own.
Vor·gang=forth·going~"Process" is Latin for going forward.
Nachhaltig·keit=lasting·-ness~Nach + halten: it holds on afterwards.
Klima·wandel=climate·change
Fort·schritt=forth·step~"Progress" is Latin for stepping forward.
Vor·urteil=before·judgement~Exactly "pre-judice".
Wider·spruch=against·speech~Exactly "contra-diction".
Stand·punkt=stand·point
be·einflussen=at·influence
ab·lehnen=off·lean~Lean away from it.
zu·stimmen=to·voice~Stimme is voice and vote.
wider·sprechen=against·speak
be·tonen=put·tone-on
an·deuten=at·point
fest·stellen=firm·put~Put it down as firm fact.
heraus·finden=out·find
heraus·stellen=out·put
voraus·setzen=ahead·set~Set it down in advance: a condition.
um·setzen=over·set
durch·führen=through·lead
ein·schätzen=in·estimate
be·urteilen=at·judge
be·wältigen=get·power-over~Gewalt (force) is the same root.
jeden·falls=every·case
mittler·weile=middle·while~"Meanwhile" is built the same way.
infolge·dessen=in-consequence·of-that
hin·gegen=there·against
dem·nach=that·after~According to that.
offen·sichtlich=open·visible
keines·wegs=no·ways
aus·schließlich=out·closing~Everything else is shut out: ex-clusive.
viel·fältig=many·fold
an·gemessen=on·measured
über·flüssig=over·flowing~"Super-fluous" is Latin for the same.
nachvollzieh·bar=retrace·-able
Schaden·freude=damage·joy
Welt·schmerz=world·pain
Gemütlich·keit=cosy·-ness~Gemüt is the mind as something that feels.
Zeit·geist=time·spirit
Ohr·wurm=ear·worm
Kummer·speck=grief·bacon
Fingerspitzen·gefühl=fingertips·feeling
Besser·wisser=better·knower
Vor·freude=before·joy
Geheim·tipp=secret·tip
Teufels·kreis=devil's·circle
Warm·duscher=warm·showerer
Kopf·kino=head·cinema
verschlimm·bessern=worsen·improve~Verschlimmern and verbessern run into each other.
Mehr·heit=more·-ness
Gleich·berechtigung=equal·entitling
Meinungs·freiheit=opinion·freedom
Haus·halt=house·holding
Presse·freiheit=press·freedom
ab·stimmen=off·vote
ver·handeln=back-and-forth·deal
be·schließen=fully·close~Close the matter with a decision, just like "conclude".
an·klagen=at·complain
auf·klären=up·clear~Die Aufklärung is the Enlightenment: clearing things up.
be·richten=about·report
recht·lich=law·-ly
Fest·nahme=firm·taking
Über·fall=over·fall
Spuren·suche=traces·search
Staats·anwalt=state's·attorney
Sicher·heit=safe·-ty
ver·haften=fully·bind
ge·stehen=fully·stand~You stand by it.
er·pressen=out·press
über·fallen=over·fall
ein·brechen=in·break
ver·urteilen=away·judge
gewalt·tätig=violence·active
tat·verdächtig=deed·suspected
gesetz·lich=law·-ly
Arbeits·losigkeit=work·-lessness
Ein·wanderung=in·wandering
Aus·wanderung=out·wandering
Wohnungs·not=dwelling·need
Kinder·betreuung=children·care
Rück·schritt=back·step
Ziel·gruppe=target·group
aus·wandern=out·wander
ein·wandern=in·wander
be·nachteiligen=put·at-disadvantage
gleich·berechtigt=equally·entitled
gesellschaft·lich=society·-al
wirtschaft·lich=economy·-ic
staat·lich=state·-ly
mehr·sprachig=several·languaged
wohl·habend=well·having
Umwelt·schutz=environment·protection~Umwelt is um + Welt, the world around.
Erd·erwärmung=earth·warming
Über·schwemmung=over·swimming
Wald·brand=forest·fire
Müll·trennung=rubbish·separation
Kraft·werk=power·works
Wind·kraft=wind·power
Solar·anlage=solar·installation
Ver·brauch=up·using
Roh·stoff=raw·stuff
Ver·packung=away·packing
Arten·verlust=species·loss
Wüsten·bildung=desert·forming
Meeres·spiegel=sea's·mirror~The flat, shining surface.
Grund·wasser=ground·water
umwelt·freundlich=environment·friendly
klima·neutral=climate·neutral
aus·sterben=out·die
ver·giften=make·poisoned~Gift is poison. It once meant "something given", a dose.
ver·zichten=away·renounce
ein·sparen=in·save
wieder·verwenden=again·use
ent·sorgen=un·worry~Sorge is worry: the rubbish stops being your worry.
ge·fährden=put·in-danger
be·wahren=keep·safe~Wahren is to look after. English "beware" is related.
er·zeugen=out·produce
Bewusst·sein=aware·being
Unter·bewusstsein=under·consciousness
Aufmerksam·keit=attentive·-ness
Vorstellungs·kraft=imagining·power
Ein·druck=in·press~"Im-pression" is Latin for the same.
Angst·störung=fear·disturbance
Selbst·bewusstsein=self·awareness
Selbst·vertrauen=self·trust
Mit·gefühl=with·feeling~"Com-passion" and "sym-pathy" are the same.
körper·lich=body·-ly~Körper is Latin corpus.
ver·drängen=away·push
ver·arbeiten=fully·work
nach·empfinden=after·feel
ein·bilden=in·form~Form a picture inside your head that isn't out there.
be·greifen=fully·grab~Understanding is grasping, in both languages.
be·absichtigen=have·as-intention
an·erkennen=at·recognise
Unter·nehmen=under·taking~An undertaking. "Entrepreneur" is French for the same.
Unter·nehmer=under·taker~Not the one who buries people. That is a Bestatter.
Nach·frage=after·asking
Her·steller=here·putter
Dienst·leistung=service·performance
Ver·trieb=away·driving
Einzel·handel=single·trade
Jahres·abschluss=year's·closing
ver·markten=onto·market
ab·rechnen=off·reckon
aus·lasten=fully·load
konkurrenz·fähig=competition·able
zahlungs·fähig=payment·able
markt·führend=market·leading
steuer·frei=tax·free
mittel·ständisch=middle·class-ish
wo·hingegen=where·against
den·noch=then·still
statt·dessen=instead·of-that
viel·mehr=much·more
auf·grund=on·ground~On the grounds of.
inner·halb=inner·side
außer·halb=outer·side
mit·hilfe=with·help
eben·falls=even·case
beziehungs·weise=relation·-wise
durch·aus=through·out~All the way through.
gegebenen·falls=given·case
anspruchs·voll=claim·full~It makes claims on you.
bemerkens·wert=noticing·worth
dauer·haft=duration·-having
fehler·haft=mistake·-having
günstigsten·falls=most-favourable·case
hoch·wertig=high·valued
lang·fristig=long·termed
kurz·fristig=short·termed
mangel·haft=lack·-having
mehr·deutig=several·meaninged~Deuten is to point: it points several ways.
über·raschend=over·rushing
über·zeugend=over·witnessing
über·sichtlich=over·seeable~You can see over all of it.
wirkungs·los=effect·-less
zeit·gemäß=time·fitting
ziel·strebig=goal·striving
zufrieden·stellend=content·making
hart·näckig=hard·necked~Exactly "stiff-necked".
an·ordnen=on·order
an·sammeln=on·gather
auf·bauen=up·build
auf·decken=up·cover
auf·fordern=up·demand
auf·führen=up·lead
auf·klappen=open·fold
auf·lösen=open·loosen
auf·nehmen=up·take
auf·teilen=up·divide
aus·gleichen=out·equal
aus·nutzen=out·use
aus·schließen=out·close~"Ex-clude" is Latin for the same.
aus·setzen=out·set
aus·statten=out·fit
aus·werten=out·value
bei·tragen=to·carry~"Con-tribute": carry your share to the pile.
ein·greifen=in·grab
ein·führen=in·lead~"Intro-duce" is Latin for the same.
ein·halten=in·hold
ein·leiten=in·lead
ein·setzen=in·set
ein·stufen=in·step~Stufe is a step or level.
ein·sehen=in·see
fest·legen=firm·lay
heraus·geben=out·give
nach·geben=after·give
nach·holen=after·fetch
nach·lassen=after·let
über·blicken=over·look
über·fordern=over·demand
über·lassen=over·leave
über·mitteln=over·convey
über·tragen=over·carry~"Trans-fer" is Latin for the same.
um·fassen=around·grasp
um·formulieren=over·phrase
um·geben=around·give
unter·liegen=under·lie
unter·stellen=under·put~Slip a motive underneath someone's words.
unter·sagen=under·say
ver·anlassen=be·the-occasion-for
ver·breiten=make·broad
ver·folgen=after·follow
ver·lagern=away·store
ver·merken=down·mark
ver·pflichten=put·under-duty
ver·sichern=make·sure
ver·spüren=fully·sense
ver·treten=for·step~Step in for someone.
ver·wandeln=into·change
voraus·sagen=ahead·say~"Pre-dict" is Latin for the same.
vor·gehen=forth·go
vor·liegen=before·lie
vor·führen=before·lead
zurück·halten=back·hold
zurück·treten=back·step
zusammen·brechen=together·break
zu·treffen=to·hit
ent·gegnen=back·against
ent·larven=un·mask~Larve once meant mask, and then the insect's disguise.
ent·nehmen=out·take
ent·sprechen=back·speak~One thing answers the other: cor-respond.
ent·werfen=out·throw~Throw a first sketch out: pro-ject.
ent·wickeln=un·wrap~"De-velop" is French for the same: unwrap.
ent·ziehen=away·pull
er·fassen=out·grasp
er·fordern=out·demand
er·gänzen=make·whole
er·greifen=out·grab
er·läutern=make·pure~Lauter is pure and clear.
er·möglichen=make·possible
er·öffnen=out·open
er·regen=out·stir
er·schaffen=out·create
er·staunen=out·amaze
er·weitern=make·wider
er·zielen=out·aim~Ziel is goal: get where you aimed.
Auf·wand=up·turning
Aus·druck=out·press
Gegen·stand=against·stand~What stands opposite you: ob-ject.
Gleich·gewicht=equal·weight~"Equi-librium" is Latin for the same.
Öffentlich·keit=public·-ness
Unter·stützung=under·propping
Wahrscheinlich·keit=true-seeming·-ness~Wahr + scheinen: it seems true.
Streit·punkt=argument·point
Gegen·argument=against·argument
Streit·frage=argument·question
be·gründen=give·ground~Grund is ground and reason.
über·reden=over·talk
nachweis·lich=proof·-ably
ein·wenden=in·turn
be·fürworten=at·word-for~Für + Wort: put in a word for it.
zu·geben=to·give
nichts·desto·trotz=nothing·the·defiance
Arbeits·belastung=work·burdening
Feierabend·verkehr=after-work·traffic
Kund·schaft=customer·-ship
Ansprech·partner=speak-to·partner
Ziel·setzung=goal·setting
Zeit·druck=time·pressure
Eltern·zeit=parents'·time
Kündigungs·schutz=notice·protection
ein·arbeiten=in·work
ein·springen=in·jump
ver·tagen=to-another·day
auf·stocken=up·storey~Add a floor to the building.
über·arbeiten=over·work
termin·gerecht=deadline·right
leistungs·fähig=performance·able
ehren·amtlich=honour·official~For the honour, not the money.
fach·kundig=subject·knowing
team·fähig=team·able
Ein·wand=in·turning
Grund·lage=ground·laying
Herangehens·weise=approaching·manner
Rück·gang=back·going
Wechsel·wirkung=exchange·effect
Schwer·punkt=heavy·point~The centre of gravity.
Wirksam·keit=effective·-ness
Glaubwürdig·keit=believe-worthy·-ness
Viel·falt=many·fold
ein·räumen=in·room~Make room for the other's point.
wider·legen=against·lay
ver·anschaulichen=make·viewable
be·legen=on·lay~Lay evidence on it, as you lay cheese on bread.
unter·mauern=under·wall~Build a wall underneath.
hervor·heben=forth·lift
er·örtern=out·place
hinter·fragen=behind·ask~Ask what lies behind it.
ab·leiten=off·lead~"De-rive" leads the stream off too.
gegenüber·stellen=opposite·put
be·werten=give·worth
ein·ordnen=in·order
nach·haltig=after·holding
tief·greifend=deep·grabbing
weit·gehend=far·going
demzu·folge=to-that·following
aus·machen=off·make
hin·kriegen=there·get
nach·vollziehen=after·carry-out~Walk through the thought yourself.
durch·setzen=through·set
ein·schränken=in·barrier~Schranke is a barrier: fence it in.
vor·werfen=before·throw~Throw it at someone's feet. "Ob-ject" is throwing too.
an·sprechen=at·speak
be·wirken=at·effect
gewähr·leisten=guarantee·perform
unter·lassen=under·leave
über·winden=over·struggle
ent·falten=un·fold
ver·einfachen=make·simple
er·schweren=make·heavy
be·schleunigen=make·speedy
ver·langsamen=make·slow
auf·greifen=up·grab
aus·weichen=out·yield
er·geben=out·give~What the sum gives out.
miss·lingen=mis·succeed
aus·lösen=out·loosen
ein·dämmen=in·dam~Build a dam around it.
aufrecht·erhalten=upright·keep
über·sehen=over·see~Your eye passes over it.
unter·schätzen=under·estimate
über·schätzen=over·estimate
ver·schärfen=make·sharp
ent·lasten=un·load~Last is a load. Be- puts it on, ent- takes it off.
be·lasten=on·load
an·regen=on·stir
ver·mitteln=be·the-middle~Mittel is what stands in the middle.
ver·weigern=away·refuse
ein·willigen=in·will
ab·wägen=off·weigh
vor·ziehen=before·pull~Pull one in front of the others.
zu·lassen=to·let
Rechts·streit=law·quarrel
Ein·spruch=in·speech
Voll·macht=full·power
Richt·linie=direct·line
Zuständig·keit=responsible·-ness
an·fechten=at·fight
aus·sagen=out·say
be·glaubigen=make·believable
ein·klagen=in·sue
frei·sprechen=free·speak
er·lassen=out·let
voll·strecken=full·stretch
wider·rufen=against·call~"Re-voke" is Latin for calling back.
zu·stehen=to·stand
rechts·kräftig=law·powerful
rechts·widrig=law·contrary
gericht·lich=court·-ly
facetten·reich=facets·rich
schwer·wiegend=heavy·weighing
un·missverständlich=un·misunderstandable
verhängnis·voll=doom·full~What was hung over you: fate.
weit·reichend=far·reaching
will·kürlich=will·choosing
ab·mildern=off·soften
ab·schwächen=off·weaken
ab·weichen=off·yield
an·prangern=on·pillory~The Pranger was the pillory in the square.
an·streben=at·strive
auf·werfen=up·throw
aus·arten=out·of-kind~Art is kind: it grows out of its kind, de-generates.
aus·blenden=out·dazzle
aus·loten=out·plumb~Lot is the lead weight sailors measured depth with.
be·anspruchen=lay·claim-to
be·herrschen=at·rule~Herr is lord: be lord over it.
be·herzigen=take·to-heart
be·leuchten=at·light
be·mängeln=at·lack~Mangel is a lack: point out what is missing.
be·schönigen=make·beautiful
be·streiten=against·argue
bevor·stehen=before·stand
ein·beziehen=in·include
ein·büßen=in·atone
entgegen·wirken=against·work
ent·kräften=un·strengthen
er·ahnen=out·sense
er·wägen=out·weigh
er·widern=back·against
festig·en=firm·make
herbei·führen=here·lead
her·leiten=from·lead
hervor·rufen=forth·call
miss·achten=mis·heed
an·bahnen=on·track~Bahn is a track: it is getting under way.
be·währen=prove·true~Wahr (true) is close by: shown to hold.
er·übrigen=make·left-over
zu·spitzen=to·point~Spitze is a point: it sharpens towards one.
unter·binden=under·tie~Tie it off, like a vein.
ver·deutlichen=make·clear
ver·fechten=for·fight~Fechten is to fence: fight for a cause.
ver·harmlosen=make·harmless
ver·körpern=give·body~"Em-body" is the same.
ver·nachlässigen=make·lax
ver·schleiern=over·veil
ver·tiefen=make·deep
ver·unsichern=make·unsure
ver·wirklichen=make·real
vor·beugen=before·bend~Bend forward before the blow comes.
vor·enthalten=before·withhold
zer·streuen=to-pieces·strew
zu·schreiben=to·write~"A-scribe" is the same.
zu·sichern=to·assure
Ab·grund=off·ground~Where the ground drops off.
Be·reicherung=make·richer-ing
Beweg·grund=move·reason
Debatten·kultur=debate·culture
Eigen·verantwortung=own·responsibility
Fein·gefühl=fine·feeling
Grat·wanderung=ridge·walk~A drop on either side.
Gedanken·gut=thought·goods
Kehr·seite=turn·side
Leit·bild=guide·picture
Nach·sicht=after·sight
Notwendig·keit=necessary·-ness~Not + wenden: what turns need away.
Ober·grenze=upper·border
Sach·verhalt=matter·standing
Schnitt·stelle=cut·place
Spiel·raum=play·room~The play a loose wheel has.
Stellen·wert=place·value~From maths: what a digit is worth in its place.
Trug·schluss=deceit·conclusion
Überheblich·keit=over-lifting·-ness~You lift yourself above others.
Unabhängig·keit=un-hanging-on·-ness~Abhängen is to hang from something. "In-de-pend" is the same.
Weit·sicht=far·sight
Welt·bild=world·picture
Werde·gang=becoming·going
Zeit·aufwand=time·expense
gleich·wohl=equally·well
mit·unter=with·under
seiner·zeit=its·time
wort·wörtlich=word·wordly
andeutungs·weise=hint·-wise
still·schweigend=quiet·being-silent
scherz·haft=joke·-having
Sprich·wort=speak·word
Umgangs·sprache=dealings·language~Umgang is how you go about with people.
Schlagfertig·keit=strike-ready·-ness~Ready to hit back at once.
Über·treibung=over·driving
Unter·treibung=under·driving
Wort·spiel=word·game
um·schreiben=around·write~Write around the word.`;
const PATTERN_WHY = `
th|English and German are cousins from one tribe's speech. German speakers slid their tongue from th to d over a thousand years ago. English never did, so the gap is always the same.
dt|One chain: German moved th to d, d to t and t to z. Each sound pushed the next one along, which is why the swaps never collide.
pf|In the south of Germany a hard p began to leak air. At the start of a word it became pf, and after a vowel it leaked away completely into ff.
tz|Say t with a sharp puff of air and it turns into ts. That is all German z is: an old t with the air let through.
kch|The same leak hit k. After a vowel the tongue stopped closing fully, so k became the breathy ch.
vb|Between vowels an old soft sound lay halfway between b and v. German closed the lips and got b. English left them open and got v.
ghch|English used to say this sound too. The gh in night is the spelling of a ch that people stopped pronouncing.
yg|Old g softened next to certain vowels in English until it melted into y or w. German kept it hard.
sch|German rounded the s before a consonant into sch, and the spelling followed, except in sp and st, where only the sound changed.
vow|Both languages stretched their old long vowels into glides, but slid in different directions. So the pairs still line up.
pron|German spells what it says: one sign, one sound. Learn these few and you can read any word aloud, even one you have never seen.
lat|Scholars across Europe borrowed the same Latin and Greek words. They came late, so none of the old sound changes touched them.
shift2|An i in the next syllable pulled the vowel forward: the mouth got ready early. The i later vanished, but its pull stayed behind as the two dots.
false|They began as the same word, or just look alike, and then meanings drifted apart. Bekommen is "come to you", so get. Become went from "come to be".
g1|The ending is the real noun, and the rest only describes it. -ung is a feminine noun meaning "act of", so everything built with it is feminine.
g2|-heit was once a noun of its own, die heit, "the manner". Schönheit is "beautiful manner", so the gender comes with it.
g3|-schaft was a feminine noun like English -ship. Latin words mostly kept their Latin gender: -um was neuter, -or masculine.
g4|Borrowed endings brought their gender from Latin and French. -tät is Latin -tas, which was feminine.
g5|A hidden word sets the gender: der Montag because of der Tag, and so every day. Verbs used as nouns have no gender to inherit, so they get das.
g6|Ge- gathers things into one heap: Berge, Gebirge. A heap is a neutral lump, so das. -e was the old standard feminine ending.
g7|The bare stem is one single act, der Gang. Adding -t names the act as a thing, and that old ending was feminine, like -th in English "growth".
g8|The last word is what the thing is. A Haustür is a kind of Tür, so it is grammatically a Tür too.
g9|-in marks the woman, and it was always feminine. It pulls the vowel forward, which is where the umlaut comes from.
g10|The hidden word again: der Mercedes is der Wagen, ships are die as English ships are "she", das Hilton is das Hotel.
g11|Usually two different old words that ended up spelled the same. Each kept its own gender, and now that is all that tells them apart.
p1|Weak feminine nouns once ended in -n nearly everywhere. German turned that leftover into the plural mark.
p2|The -er plural was once a small class of farmyard words such as eggs, calves and lambs. It spread, and it always pulls the vowel forward. English keeps it in "children".
p3|The umlaut alone can carry the plural, just as in English foot, feet and mouse, mice. There an old ending bent the vowel and then dropped off.
p4|These words arrived with their Latin or Greek plural, or had the foreign ending cut off and a German -en put on.
p5|Dative plural is the best-kept old ending. The -n says "to or with them", even when the article is missing: Kindern.
v1|The endings are old marks for the person: -st goes with du as in "thou goest", -t with er as in "he goeth". That is why German can move the subject around and still be clear.
v2|The most used verbs are the most irregular in every language. People say them so often that nobody ever tidies them up. War and was, ist and is are the same words.
v3|The old du and er endings contained an i, which pulled the vowel in front of it. The other forms had no i, so nothing pulled.
v4|These were once past tenses that came to mean now: "I have learned" became "I can". Past forms never had an ending for ich or er, so neither do these.
v5|The prefix is really an adverb, like up in "get up". German puts the thing that completes the verb at the very end, so there it goes.
v6|You are talking straight to du, so neither the pronoun nor its -st is needed. Only the bare verb is left.
v7|Stress shows what is glued. A stressed prefix is still its own word, a real "over" or "around", so it can leave. An unstressed one has melted into the verb.
v8|Werden is becoming. "Ich werde gehen" is "I am becoming a goer". Mostly German doesn't bother: the present plus "morgen" is enough.
v9|One idea sits under all three: you don't act, you leave something as it is or leave the doing to someone else.
v10|From duty to certainty: "it must be so" is a strong guess in English too. Soll is what others say should be true, will is what the person wants you to believe.
v11|"It gives" a thing: an unnamed it hands it to the world. What is given is an object, so accusative.
c1|Case marks the role, so word order is free. Only masculine kept a separate object form. Feminine and neuter lost theirs long ago, so there the word order and the context help out.
c2|English still has these forms too: he, him and who, whom. The m in him is the m in ihm.
c3|Dative is the receiver, the one it happens to or for. Its letters are the "to him, to her, to them" endings: ihm, ihr, ihnen.
c4|These prepositions describe a fixed relation: with, from, at. Nothing is hit or crossed, so they take the calmer case.
c5|These all have a push or a path in them: through, against, around, for a goal. The accusative is the case of what the action reaches.
c6|Accusative is an arrow, dative is a dot. If the action arrives there, it is an arrow. If it takes place there, it is a dot. You can walk in the park all day and still be in the dot.
c7|You help to someone, thank to someone, please to someone. The person receives something instead of being acted on, so dative.
c8|Genitive is ownership, and English kept its -s: the man's = des Mannes. In speech German likes von better, so the genitive now sounds written.
c9|Mein is built like ein: m + ein. So it behaves exactly like ein, down to the last letter.
a1|Once der, die or das has shown the case, the adjective can relax. -e and -en only say "I belong to this noun".
a2|Somebody has to show the gender. Ein doesn't in three places, so there the adjective puts on the ending of der or das.
a3|No article at all means the adjective does the whole job, so it wears the full article ending.
c10|These are mostly people and animals, left over from an old group of nouns that took -n everywhere except as the subject.
c11|English drops the pronoun: "I wash". German wants to know who gets washed, so it says it: ich wasche mich. If something else is washed, you are only the receiver: mir.
c12|The preposition is a faded picture. Warten auf looks towards what is coming, Angst vor stands in front of the danger, denken an touches it.
c13|Mit ihm sounds like a person. For things, German points with da ("there") instead: damit, "there-with". English has thereby and wherefore.
c14|Stellen is "make something stand", legen "make something lie". English does it too: set makes things sit, lay makes them lie. Causing needs an object, being there needs a place.
c15|Old before new. A pronoun is something already known, so it hurries forward. The noun you want to stress waits for the end.
c16|Dieser and jeder take the place of der, so they take over its job as well: showing gender and case.
c17|They grew out of nouns. "Wegen des Regens" was "by ways of the rain". An "of" is hiding inside, so genitive.
c18|A noun has been left out: der deutsche (Mann) becomes der Deutsche. The adjective still behaves as if the noun were there.
c19|A feeling comes to you. You don't do the cold or the pain, you receive it, so mir. The same thinking is behind mir geht's gut.
t1|Ge- once meant "together, completely", so gemacht is "made to the end". The -t is the -d in English "loved".
t2|Ge- needs a stressed syllable right after it. In be-SU-chen and stu-DIE-ren the stress is somewhere else, so there is no room for it.
t3|The prefix is a word of its own, and ge- belongs to the verb. So auf stays outside: auf-ge-standen.
t4|With haben you possess a result: "I have the letter written". With sein you are the result: you are now a gone person. English had it too: "he is risen".
s1|These verbs show time by changing the vowel, the oldest way there is. English does it with the same words: ride, rode, ridden and reiten, ritt, geritten.
s2|One vowel path for a whole family. English freeze, froze, frozen is frieren, fror, gefroren.
s3|You already know this one: sing, sang, sung and drink, drank, drunk are singen, sang, gesungen.
s4|Here English kept the o as well: speak, spoke, spoken beside sprechen, sprach, gesprochen.
s5|The participle goes back to the vowel it started from: geben, gegeben, as in English give, given.
s6|Fahren, fuhr is a swing out and back. These are movement and body verbs, used daily, so they were never made regular.
t5|They change the vowel and still take -te. In most of them it goes back to a sound that has since vanished. English has the same: think, thought.
t6|-te is what is left of "did": lach-te, "laugh-did". The modals lose their umlaut because the past ending had no i to bend the vowel.
t7|Take one step back from a story already told in the past, exactly like English "had gone".
t8|Two infinitives stand where a participle should be, probably because the modal copied the verb beside it. It sounds smoother, and it stuck.
t9|Tun, stehen, gehen and the others are so old and so common that each kept its own way.
t10|-end is English -ing, happening now. Partizip II is finished. German lets both walk in front of a noun like any adjective.
w1|Verb second is the backbone. Put any one thing first, the thing you are talking about, and the verb locks in behind it. English had this: "Never have I seen".
w2|The helper opens the bracket and the real verb closes it. You hold your breath until the end, which is why Germans listen to the end of a sentence.
w3|Verb at the end is the older order. Main clauses pulled the verb forward and side clauses never did, so a late verb tells you "this part depends on something".
w4|The whole side clause fills slot one, as a single word would. So the main verb comes straight after the comma, still in second place.
w5|The question word fills slot one, the verb takes slot two. In a yes/no question slot one is empty, so the verb comes first.
w6|What belongs most tightly to the verb stands closest to its place at the end. "Nach Berlin" completes fahren, "morgen" only frames it.
w7|Kein is n + ein: not one. So it can only replace an ein or a gap. Everything else gets nicht, right before what is being denied.
w8|Zu is English "to". It stands directly before the verb, and the verb stands at the end, so they arrive together.
w9|It is the same der, die, das, pointing back: "the man, that-one I know". Gender comes from the noun behind you, case from its job in the new clause.
w10|Und only sits between two sentences, so it takes no slot. Deshalb is an adverb and fills slot one. Weil makes its clause depend, so the verb goes last.
w11|The first half promises that a second one is coming. German likes to set up that expectation early.
w12|The question has been packed inside another sentence. It is a side clause now, so its verb goes last.
w13|If the doer is the same, naming them again is wasteful, so zu is enough. A new doer has to be named, and that takes a full clause.
w14|The bracket gets heavy. Comparisons and long tails are let out behind it so the listener doesn't have to wait for the verb.
w15|A whole relative clause folded up in front of the noun. It works because the ending on the participle still points at the noun.
b1|German doesn't invent a new word, it describes with old ones. The front part answers "what kind of?", the last part answers "what is it?".
b2|These endings were real words. -los is "loose from", as in English -less. -bar is "bearing": fruchtbar bears fruit. -voll is simply full.
b3|Each has one picture. ver- goes away or too far, zer- falls apart, ent- undoes, er- gets there, be- reaches all over an object.
b4|The prefix is a direction, the verb a movement. Picture the movement and you can guess: umsteigen is to climb across.
b5|One root changes its vowel and grows new words, like sing, song. Spot the consonants, they stay: schl-ss, spr-ch.
b6|The -s- is mostly an old genitive: Geburtstag, "birth's day". Later it was used wherever it sounded right.
b7|A noun packs a whole event into one thing that you can then talk about. That is why official German is full of -ung.
b8|The noun carries the meaning and the verb only the movement. Zur Sprache bringen: bring it to where it gets talked about.
b9|Everything is seen from where the speaker stands. Her comes to me, hin leaves me. English once had it: hither and thither.
n1|-zig and -ty are the same old word for "a group of ten". -zehn is plain ten: vierzehn is four-ten.
n2|You add the ones to the tens: one-and-twenty. English did this until a few hundred years ago, and Arabic still does.
n3|Halb vier is "half of the fourth hour". Germans look at the hour being filled, not the one that has passed.
n4|It is short for "der dritte Tag", the third day. So the number is an adjective and takes adjective endings: am dritten.
n5|Timetables must not be misread, so there is no halb or viertel. You say the digits just as they stand.
n6|-tel is Teil, part, worn down: Viertel is "fourth part". Amounts take no "of", because the number and the thing stand side by side: ein Glas Wasser.
x1|Step back from now and you step back from reality. The past plus umlaut means "not real, only thought", like English "if I were".
x2|Werden is to become: "the house is becoming built". Something happens to it. With sein, it is already done.
x3|Als points to one moment, wenn to any time that fits. A single event in the past was one moment, everything else is a condition.
x4|The same endings as English -er and -est. The umlaut is the old vowel pull, seen in English old, elder.
x5|They don't change the facts, they show the attitude: doch pushes back, ja says "as we both know", mal makes it small, denn shows interest.
x6|The special form is a pair of invisible quotation marks: "that is what was said, I'm not vouching for it".
x7|Dessen and deren are "of that one". They look back at the owner, because the owner is who the clause is about.
x8|Wissen comes from having seen: you have the fact. Kennen is being familiar with something. Können is having the skill, the same word as "can".
x9|Seit draws a line from then until now, and the line is still running, so the present. Vor is a point behind you, für a length you plan.
x10|Each idiom was once a plain picture. Look at the literal words first, and ask who would have done that and why.
x11|German avoids the heavy passive when it can. Man puts an unnamed person in, sich lassen says that the thing allows it.
x12|You are comparing with something that isn't so, which is why the unreal form appears. English does the same: as if he were.
x13|Alles and das are not one definite thing with a gender, so der, die or das has nothing to match. Was stands in.
x14|One idea in four places: becoming. Becoming old, becoming a doer, becoming done, and with an umlaut only imagined.
x15|Many are glued phrases you can take apart: infolge-dessen, "in consequence of that", dem-nach, "according to that".
x16|Spoken German wears down what carries no news: ich habe es becomes ich hab's, eine becomes 'ne. English does it with gonna and it's.
x17|Each of these is English thinking in German words. Ask what the German picture is, and the mistake explains itself.`;
// Words in the example sentences that js/words.js does not have, in the form they have there
const LIT_EXTRA = Object.fromEntries(`s=it (es, clipped)|hause=home|fertig=finished, ready|wien=Vienna|weh=sore, in pain|na=well, so|leid=sorrow, sorry|je=ever, the (more)|desto=the (more), all the|gewöhnt=used to, got used to|bescheid=notice, word (of something)|stock=floor (of a building)|besonderes=something special|berlin=Berlin|oh=oh|köln=Cologne|reden=to talk|job=job|technik=technology|vorsicht=careful, caution|liebsten=dearest (am liebsten: most of all)|gespräch=conversation|gefällt=pleases (from gefallen)|hamburg=Hamburg|bahn=railway, track|redet=talks (from reden)|interessiert=interests, interested|obgleich=although|effizienz=efficiency|sorry=sorry|hauptsache=main thing|wärmer=warmer|doktor=doctor|schirm=umbrella, screen|wär=would be (from sein)|seitdem=since then|beworben=applied (from bewerben)|besserung=improvement|verging=passed (from vergehen)|auswendig=by heart (on the outside)|beamter=civil servant|schild=sign|gespräche=conversations|hybride=hybrid|betrachtet=looked at (from betrachten)|wortbildungsfähigkeit=ability to form words|komposita=compound words|komplexe=complex|präzise=precise|auszudrücken=to express (press out)|anders=different, differently|körnern=grains|kranz=wreath|a=A|müllabfuhr=rubbish collection|eiskalt=ice-cold|pulli=jumper|n=a (ein, clipped)|rad=wheel, bike|unbedingt=absolutely (without condition)|gott=God|welchem=which|spazieren=to stroll|putz=clean (from putzen)|automaten=machines|vierhundertzwölf=412|wirf=throw (from werfen)|frankfurt=Frankfurt|reisender=traveller|dasselbe=the same|meinst=think, mean (from meinen)|weder=neither|sowohl=both, as well|leuchtete=shone (from leuchten)|vierhundertelf=411|zeitungsartikel=newspaper article|redeten=talked (from reden)|übt=practises (from üben)|zwölften=twelfth|alpen=Alps|kälter=colder|plan=plan|intensiv=intensive|schlafende=sleeping|mischung=mixture|problemlos=without problems|fotos=photos|anwohnerinnen=residents (women)|anwohner=residents|experte=expert|erschien=appeared (from erscheinen)|lobte=praised (from loben)|widerspricht=contradicts (from widersprechen)|thema=topic|homeoffice=working from home|geredet=talked (from reden)|korrekte=correct|verwendung=use|fugenelemente=glue letters between words|gewisses=certain|sprachgefühl=feel for language|kennengelernt=got to know (from kennenlernen)|nebenan=next door|ordnung=order|ahnung=idea, inkling|bridge=bridge (the card game)|läden=shops|pst=shh|ne=a (eine, clipped)|gebrauchen=to use|besuch=visit, visitors|lieblingszeit=favourite time|näher=nearer|ach=oh|kontinent=continent|deutsch=German|akzent=accent|polin=Polish woman|baba=dad|video=video|presst=presses (from pressen)|kerne=pips, cores|zuckersüß=sweet as sugar|strauch=bush|englisch=English|würstchen=little sausages|hinterm=behind the (hinter dem)|gestochen=stung (from stechen)|iih=yuck|lösende=dissolving, solving|vorm=in front of the (vor dem)|warteschein=waiting ticket|appetit=appetite|glückwunsch=congratulations (luck wish)|pasta=pasta|beruflich=for work|blick=look, view|abteil=compartment|zentral=central|rom=Rome|anschlusszug=connecting train|jackentasche=jacket pocket|geklingelt=rung (from klingeln)|rum=around|krumm=bent, crooked|heuhaufen=haystack|drunter=underneath|welchen=which|längeres=longer|infolge=as a result of|wirtschaftskrise=economic crisis|einkaufswagen=shopping trolley|dazugeben=to add|ausräumen=to clear out|gebacken=baked (from backen)|mmh=mmm|verlernt=unlearnt (from verlernen)|interessieren=to interest|irgendwoher=from somewhere|geklettert=climbed (from klettern)|u=U (U-Bahn: underground)|wetterbericht=weather report|behalte=keep (from behalten)|bekäme=would get (from bekommen)|hundert=hundred|schokoladenkuchen=chocolate cake|panik=panic|behalten=to keep|dümmste=stupidest|daneben=next to it|ruhen=to rest|sandwich=sandwich|erfunden=invented (from erfinden)|außer=except|kümmert=takes care (from kümmern)|fleck=stain, spot|gesammelt=collected (from sammeln)|diesmal=this time|personen=people|füllen=to fill|tipp=tip|innen=inside|klemmt=is stuck (from klemmen)|e=E|down=down|heilig=holy|gespeichert=saved (from speichern)|auszuloggen=to log out|code=code|satellit=satellite|saturn=Saturn|aktiv=active|möbelhaus=furniture shop|traute=trusted, dared (from trauen)|methode=method|siebziger=seventies|nachbarin=neighbour (woman)|ruhezeit=quiet hours|hundehütte=kennel|schweizer=Swiss|angedeutet=hinted (from andeuten)|vorausgesetzt=provided, presupposed|kontrolle=check, checking|auseinandersetzen=to grapple with (set apart)|kaffeeküche=office kitchen|sonntags=on Sundays|kultur=culture|ton=tone, sound|chaos=chaos|beschleunigung=acceleration|ausgleich=balance|gesperrt=closed, blocked (from sperren)|reaktion=reaction|empfindet=feels (from empfinden)|generation=generation|dauernd=constantly|dreißigsten=thirtieth|schwierige=difficult|diskutiert=discussed (from diskutieren)|schönste=most beautiful|wärme=warmth|kanal=canal|system=system|rede=speech|zuhause=home|dreht=turns (from drehen)|erfährt=learns, finds out (from erfahren)|beschlossen=decided (from beschließen)|fall=case, fall|einig=agreed, at one|häufig=frequent, often|pünktlichkeit=punctuality|reduziert=reduced (from reduzieren)|bausteine=building blocks|erschließt=opens up, works out (from erschließen)|fachbegriff=technical term|mühelos=effortlessly|gewagte=daring|voreiligen=hasty|hohe=high|wahnsinn=madness|alkohol=alcohol|themas=of the topic|schreckt=scares (from schrecken)|tabelle=table, chart|methoden=methods|überein=in agreement|jazz=jazz|klassik=classical music|finanziell=financially|geste=gesture|tabs=tabs|rechner=computer|eignet=is suitable (from eignen)|lernende=learners|freundin=girlfriend, female friend|bezieht=refers (from beziehen)|längeren=longer|kauf=purchase|dieselbe=the same|bewerber=applicant|betracht=consideration|details=details|nennen=to name, call|rahmen=frame|sprengen=to burst|chance=chance|alarm=alarm|kollegin=colleague (woman)|regt=stirs (from regen)|schlimm=bad|gewöhnen=to accustom|erinner=remind (from erinnern)|länger=longer|öfter=more often|essens=of the food|zitternd=trembling|sitzenden=sitting|geschriebene=written|fandst=found (from finden)|umzug=move (house)|abschaffen=to abolish|leiser=quieter|würd=would (from werden)|gemeint=meant (from meinen)|ess=eat (from essen)|lad=load, invite (with ein)|lind=Lind (a name)|werd=become, will (from werden)|heiz=heat (from heizen)|kafka=Kafka, the writer|bombe=bomb|revanche=rematch, revenge|karim=a name|anna=a name|lukas=a name|lena=a name|momo=a name|inge=a name|brandt=a name|berta=a name|jana=a name|mia=a name|clara=a name|julia=a name|paul=a name|jonas=a name|hannah=a name|spül=rinse, wash up (from spülen)|kätzchen=kitten|schönheit=beauty|schwierigkeit=difficulty|büchlein=little book|vöglein=little bird|tischlein=little table|männlein=little man|kindlein=little child|bayern=Bavaria|live=live|drehte=turned (from drehen)|foto=photo|wagens=of the car|schmidt=a name|eva=a name|interessiere=interest (from interessieren)|geister=ghosts, spirits|schwindelig=dizzy|brennen=to burn|brannte=burned (from brennen)|lachenden=laughing|gekochte=boiled|kochenden=boiling|geöffnete=opened|gebrauchtes=used|entschlossen=decided (from entschließen)|pläne=plans|spielenden=playing|gelobter=praised|wachsende=growing|geplante=planned|steigenden=rising|verfügung=disposal|zwanzigsten=twentieth|geboren=born|älter=older|jünger=younger|höher=higher|teurer=more expensive|schnellste=fastest|schnellsten=fastest|läufer=runner|bonn=Bonn|brennt=burns (from brennen)|lesbar=readable|meint=means, thinks (from meinen)|modell=model|zumal=especially as|vollautomatisch=fully automatic|themen=topics|ärgerlich=annoying|nen=a (einen, clipped)|jemals=ever|sushi=sushi|zögere=hesitate (from zögern)|reg=stir (with auf: get worked up)|kenntnisse=knowledge|zuvor=before|faden=thread|lehrerin=teacher (woman)|ärztin=doctor (woman)|schrift=writing, handwriting`.split('|').map(x => x.split('=')));

const LITERAL = {}; // word id (phrases) or the bare German word -> { bits: [[German, English], ...], why }
const litGap = s => s.replace(/(?<=[^\s-])-(?=[^\s-])/g, ' '), litToks = s => s.split(' ').filter(t => /[\p{L}\d]/u.test(t));
const LIT_ITEM = {}; // the phrase as a pattern has it -> the same
for (const [home, text] of [[LITERAL, LIT_PHRASES], [LIT_ITEM, LIT_ITEMS]]) for (const l of text.trim().split('\n')) {
  const [de, en, why = ''] = l.split('|'), g = litToks(en);
  home[de] = { bits: litToks(de).map((t, i) => [t.replace(/^[„“"]+|[,.!?“"]+$/g, m => /^[a-z]\.$/.test(t) ? m : ''), litGap(g[i] || '')]), why, n: g.length };
}
for (const l of LIT_WORDS.trim().split('\n')) {
  const at = l.indexOf('='), [en, why = ''] = l.slice(at + 1).split('~'), g = en.split('·'), de = l.slice(0, at).split('·');
  LITERAL[de.join('')] = { bits: de.map((t, i) => [t, litGap(g[i] || '')]), why, n: g.length, parts: true };
}
/* The literal meaning of a word from js/words.js, or null when it would only repeat the English */
function literalOf(w) {
  const l = w && (LITERAL[w.id] || LITERAL[w.de.replace(/^sich /, '')]);
  if (!l) return null;
  const flat = s => s.toLowerCase().replace(/[^a-z]/g, '');
  return !l.why && flat(l.bits.map(b => b[1]).join('')) === flat(w.en) ? null : l;
}
/* What a word means in its line, for tapping: the dictionary first, then the list above, then clipped spoken forms (ruf, glaub, hol) */
function meaningIn(raw, line, n) {
  const lc = raw.toLowerCase(), hit = lookupIn(raw, line, n, null); if (hit) return hit;
  if (Object.hasOwn(LIT_EXTRA, lc)) return { base: raw, g: '', en: LIT_EXTRA[lc], word: null };
  const verb = [lc + 'en', lc + 'n', lc.slice(0, -1) + 'n'].map(v => OTHER_BY_LC[v]).find(w => w?.pos === 'v');
  if (verb) return { base: verb.de, g: '', en: verb.en, word: verb };
  return null;
}
const litHtml = l => `<span class="lit${l.parts ? ' parts' : ''}">${l.bits.map(([d, e]) => `<span><b lang="de">${esc(d)}</b><i>${esc(e)}</i></span>`).join('')}</span>`;
/* A note that only gives the literal meaning says nothing new next to it */
const noteBeside = (note, l) => l ? note.replace(/^Literally "[^"]*"\.\s*/, '') : note;
for (const l of PATTERN_WHY.trim().split('\n')) { const at = l.indexOf('|'), p = PATTERNS.find(x => x.id === l.slice(0, at)); if (p) p.why = l.slice(at + 1); }
