// The sentence you meet a word in. One line per word: id | German, with the word between stars | English.
// Short things people really say, a little ahead of your level but never far. An id is the word's id in js/words.js (r, e, s, p = der, die, das, plural).
const MEET_TEXT = `
nicht | Das weiß ich *nicht*. | I don't know that.
auch | Ich will *auch* mit! | I want to come too!
nur | Ich hab *nur* fünf Minuten. | I only have five minutes.
gestern | Wo warst du *gestern*? | Where were you yesterday?
oft | Wir gehen *oft* ins Kino. | We often go to the cinema.
schon | Bist du *schon* da? | Are you there already?
mehr | Ich kann nicht *mehr*. | I can't go on any more.
viel | Wir haben heute *viel* gelacht. | We laughed a lot today.
alles | Ist *alles* okay? | Is everything okay?
nichts | Ich hab *nichts* gehört. | I didn't hear anything.
alle | *Alle* sind schon weg. | Everyone has already left.
warum | *Warum* lachst du? | Why are you laughing?
fast | Ich bin *fast* fertig. | I'm almost done.
gleich | Ich komm *gleich*! | I'm coming in a second!
bald | Bis *bald*! | See you soon!
zuerst | *Zuerst* brauch ich einen Kaffee. | First I need a coffee.
Schatzi | Gute Nacht, *Schatzi*! | Good night, sweetheart!
Liebling | *Liebling*, wo ist mein Handy? | Darling, where is my phone?
Süße | Na, *Süße*, wie war dein Tag? | Hey sweetie, how was your day?
Süßer | Komm her, *Süßer*! | Come here, sweetie!
Hase | Schlaf gut, mein *Hase*. | Sleep well, bunny.
Maus | Hast du Hunger, *Maus*? | Are you hungry, sweetie?
Bärchen | Mein *Bärchen* schläft noch. | My little bear is still asleep.
Spatz | Alles gut, mein *Spatz*? | Everything okay, sweetie?
Schnucki | Ich hab dich lieb, *Schnucki*. | I love you, cutie.
Baby | *Baby*, ich vermisse dich. | Babe, I miss you.
Kleine | Wie geht's dir, *Kleine*? | How are you, little one?
Großer | Gut gemacht, *Großer*! | Well done, big guy!
Dickerchen | Mein Kater heißt *Dickerchen*. | My tomcat is called Chubby.
werden | Ich will Arzt *werden*. | I want to become a doctor.
machen | Was wollen wir heute *machen*? | What shall we do today?
sagen | Kannst du mir das noch mal *sagen*? | Can you tell me that again?
sehen | Ich kann von hier nichts *sehen*. | I can't see anything from here.
wissen | Das musst du nicht *wissen*. | You don't have to know that.
kennen | Woher *kennen* wir uns? | Where do we know each other from?
müssen | Wir *müssen* los! | We have to go!
wollen | *Wollen* wir was essen? | Shall we get something to eat?
sollen | Wann *sollen* wir kommen? | When should we come?
geben | Kannst du mir das Salz *geben*? | Can you give me the salt?
finden | Ich kann meine Brille nicht *finden*. | I can't find my glasses.
denken | Ich muss oft an dich *denken*. | I often think of you.
essen | Was wollen wir heute Abend *essen*? | What do we want to eat tonight?
trinken | Willst du was *trinken*? | Do you want something to drink?
schlafen | Ich kann nicht *schlafen*. | I can't sleep.
arbeiten | Ich muss morgen *arbeiten*. | I have to work tomorrow.
lernen | Ich will richtig gut Deutsch *lernen*. | I want to learn German really well.
schreiben | Ich wollte dir gerade *schreiben*. | I was just about to text you.
sprechen | Können wir kurz *sprechen*? | Can we talk for a moment?
hören | Kannst du mich *hören*? | Can you hear me?
fragen | Darf ich dich was *fragen*? | Can I ask you something?
antworten | Warum willst du nicht *antworten*? | Why don't you want to answer?
spielen | Die Kinder *spielen* im Garten. | The children are playing in the garden.
bezahlen | Kann ich mit Karte *bezahlen*? | Can I pay by card?
leben | Hier kann man gut *leben*. | You can live well here.
heißen | Wie *heißen* deine Kinder? | What are your children called?
helfen | Kann ich dir *helfen*? | Can I help you?
brauchen | Wir *brauchen* noch Brot. | We still need bread.
suchen | Was *suchen* Sie? | What are you looking for?
warten | Kannst du kurz *warten*? | Can you wait a second?
bleiben | Willst du zum Essen *bleiben*? | Do you want to stay for dinner?
laufen | Komm, wir *laufen* ein Stück. | Come on, let's walk a bit.
liegen | Lass das einfach hier *liegen*. | Just leave that lying here.
öffnen | Kannst du mir die Flasche *öffnen*? | Can you open the bottle for me?
schließen | Wann *schließen* die Geschäfte? | When do the shops close?
r Mann | Wer ist der *Mann* da vorne? | Who is the man over there?
e Frau | Die *Frau* am Fenster kenne ich. | I know the woman by the window.
s Kind | Das *Kind* ist müde. | The child is tired.
r Junge | Der *Junge* sucht seinen Hund. | The boy is looking for his dog.
s Mädchen | Das *Mädchen* lacht den ganzen Tag. | The girl laughs all day long.
e Mutter | Meine *Mutter* ruft jeden Sonntag an. | My mother calls every Sunday.
r Vater | Mein *Vater* kocht besser als ich. | My father cooks better than I do.
p Eltern | Meine *Eltern* wohnen auf dem Land. | My parents live in the country.
r Bruder | Mein *Bruder* hat Humor. | My brother has a sense of humour.
e Schwester | Ist das deine *Schwester*? | Is that your sister?
p Geschwister | Hast du *Geschwister*? | Do you have any brothers or sisters?
r Sohn | Unser *Sohn* geht schon zur Schule. | Our son already goes to school.
e Tochter | Ihre *Tochter* spielt Klavier. | Her daughter plays the piano.
e Oma | Meine *Oma* macht den besten Kuchen. | My gran makes the best cake.
r Opa | Mein *Opa* schläft im Sessel. | My grandpa is sleeping in the armchair.
r Onkel | Mein *Onkel* erzählt immer die gleichen Witze. | My uncle always tells the same jokes.
e Tante | Am Sonntag kommt *Tante* Inge. | Aunt Inge is coming on Sunday.
e Familie | Wie groß ist deine *Familie*? | How big is your family?
s Baby | Pst, das *Baby* schläft! | Shh, the baby is asleep!
r Mensch | Kein *Mensch* war auf der Straße. | There wasn't a soul on the street.
p Leute | Hier sind so viele *Leute*! | There are so many people here!
r Nachbar | Unser *Nachbar* ist echt nett. | Our neighbour is really nice.
r Name | Wie war noch mal dein *Name*? | What was your name again?
r Herr | Der *Herr* da möchte zahlen. | The gentleman over there would like to pay.
r Gast | Du bist heute mein *Gast*. | You are my guest today.
e Hochzeit | Kommst du auch zur *Hochzeit*? | Are you coming to the wedding too?
r Cousin | Mein *Cousin* lebt in Kanada. | My cousin lives in Canada.
s Paar | Die zwei sind ein schönes *Paar*. | Those two make a lovely couple.
r Enkel | Sein *Enkel* besucht ihn jede Woche. | His grandson visits him every week.
s Wasser | Ein stilles *Wasser*, bitte. | A still water, please.
s Brot | Das *Brot* ist noch warm. | The bread is still warm.
r Tee | Der *Tee* ist noch zu heiß. | The tea is still too hot.
s Bier | Noch ein *Bier*? | Another beer?
r Wein | Der *Wein* kommt aus Italien. | The wine comes from Italy.
r Saft | Ist noch *Saft* da? | Is there any juice left?
s Ei | Möchtest du ein *Ei* zum Frühstück? | Would you like an egg for breakfast?
r Käse | Nudeln mit viel *Käse*, bitte! | Pasta with lots of cheese, please!
s Fleisch | Ich esse kein *Fleisch*. | I don't eat meat.
r Fisch | Freitags gibt es *Fisch*. | On Fridays we have fish.
s Obst | Iss mehr *Obst*! | Eat more fruit!
s Gemüse | Das *Gemüse* ist aus unserem Garten. | The vegetables are from our garden.
r Apfel | Der *Apfel* ist ganz sauer. | The apple is really sour.
e Banane | Die *Banane* ist schon braun. | The banana is already brown.
e Kartoffel | Ohne *Kartoffeln* geht hier nichts. | Nothing works here without potatoes.
e Tomate | Schneid bitte die *Tomaten*. | Please cut the tomatoes.
e Zwiebel | Bei *Zwiebeln* muss ich immer weinen. | Onions always make me cry.
r Reis | Der *Reis* braucht noch zehn Minuten. | The rice needs another ten minutes.
e Nudel | Heute gibt es *Nudeln*. | We're having pasta today.
e Suppe | Die *Suppe* ist kalt. | The soup is cold.
r Salat | Ich nehme nur einen *Salat*. | I'll just have a salad.
r Kuchen | Wer will noch *Kuchen*? | Who wants more cake?
s Salz | Da fehlt *Salz*. | It needs salt.
e Butter | Die *Butter* ist im Kühlschrank. | The butter is in the fridge.
e Wurst | Es geht um die *Wurst*! | It's all or nothing now!
s Eis | Komm, wir holen uns ein *Eis*. | Come on, let's get an ice cream.
e Schokolade | Wer hat meine *Schokolade* gegessen? | Who ate my chocolate?
s Frühstück | Ohne *Frühstück* geh ich nicht aus dem Haus. | I don't leave the house without breakfast.
s Mittagessen | Zum *Mittagessen* bin ich wieder da. | I'll be back for lunch.
s Abendessen | Das *Abendessen* ist fertig! | Dinner is ready!
r Hunger | Ich hab solchen *Hunger*! | I'm so hungry!
r Durst | Hast du auch *Durst*? | Are you thirsty too?
e Erdbeere | Im Juni gibt es frische *Erdbeeren*. | In June there are fresh strawberries.
e Zitrone | Tee mit *Zitrone* oder mit Milch? | Tea with lemon or with milk?
e Gurke | Der Salat ist nur *Gurke*. | The salad is nothing but cucumber.
r Knoblauch | Ich liebe *Knoblauch*, sorry. | I love garlic, sorry.
s Hähnchen | Ein halbes *Hähnchen* mit Pommes, bitte. | Half a chicken with chips, please.
hi | *Hi*, ich bin's! | Hi, it's me!
hey | *Hey*, alles klar? | Hey, all good?
läuft | Und bei dir? *Läuft*! | And you? Going well!
ciao | Okay, *ciao*, bis später! | Okay, bye, see you later!
tschau | *Tschau*, mach's gut! | See ya, take care!
tschüssi | Ich muss los, *tschüssi*! | I've got to go, bye-bye!
gleichfalls | Schönes Wochenende! Danke, *gleichfalls*! | Have a good weekend! Thanks, you too!
s Haus | Das *Haus* steht seit Jahren leer. | The house has been empty for years.
s Zimmer | Mein *Zimmer* ist klein, aber hell. | My room is small but bright.
s Bad | Das *Bad* ist besetzt! | The bathroom is occupied!
s Bett | Ich geh jetzt ins *Bett*. | I'm going to bed now.
r Stuhl | Nimm dir einen *Stuhl*. | Grab a chair.
e Tür | Mach bitte die *Tür* zu! | Close the door, please!
r Schlüssel | Wo ist der *Schlüssel*? | Where is the key?
r Schrank | Die Gläser sind im *Schrank*. | The glasses are in the cupboard.
r Garten | Wir sitzen im *Garten*. | We're sitting in the garden.
e Treppe | Pass auf, die *Treppe* ist nass! | Careful, the stairs are wet!
r Boden | Der *Boden* ist eiskalt. | The floor is freezing.
e Wand | Häng das Bild an die *Wand*. | Hang the picture on the wall.
s Dach | Auf dem *Dach* sitzt eine Katze. | There's a cat sitting on the roof.
r Keller | Die Kisten sind im *Keller*. | The boxes are in the cellar.
s Licht | Mach mal das *Licht* an! | Turn the light on!
r Spiegel | Schau mal in den *Spiegel*! | Look in the mirror!
r Teppich | Der Hund liegt auf dem *Teppich*. | The dog is lying on the carpet.
r Kühlschrank | Der *Kühlschrank* ist leer. | The fridge is empty.
r Herd | Hast du den *Herd* ausgemacht? | Did you turn off the cooker?
s Messer | Vorsicht, das *Messer* ist scharf. | Careful, the knife is sharp.
e Gabel | Mir fehlt eine *Gabel*. | I'm missing a fork.
r Löffel | Ein *Löffel* Zucker, bitte. | One spoon of sugar, please.
r Teller | Dein *Teller* ist ja noch voll! | Your plate is still full!
e Tasse | Das ist meine *Tasse*. | That's my cup.
s Glas | Ein *Glas* Wasser, bitte. | A glass of water, please.
e Flasche | Eine *Flasche* Wein für uns zwei? | A bottle of wine for the two of us?
s Handtuch | Hast du ein *Handtuch* für mich? | Do you have a towel for me?
e Seife | Hier ist keine *Seife*. | There's no soap here.
r Müll | Bringst du den *Müll* raus? | Will you take out the rubbish?
e Miete | Die *Miete* ist viel zu hoch. | The rent is far too high.
e Decke | Mir ist kalt, gib mir die *Decke*. | I'm cold, give me the blanket.
s Kissen | Ich brauche ein weiches *Kissen*. | I need a soft pillow.
e Dusche | Die *Dusche* wird nicht warm. | The shower isn't getting warm.
e Steckdose | Gibt es hier eine *Steckdose*? | Is there a socket here?
schlecht | Mir ist *schlecht*. | I feel sick.
neu | Ist die Jacke *neu*? | Is that jacket new?
alt | Wie *alt* bist du? | How old are you?
jung | Dafür bist du noch zu *jung*. | You're still too young for that.
schön | Schau mal, wie *schön*! | Look, how beautiful!
hässlich | Der Pulli ist echt *hässlich*. | That jumper is really ugly.
lang | Wie *lang* dauert der Film? | How long is the film?
kurz | Hast du *kurz* Zeit? | Do you have a moment?
hoch | Der Berg ist ganz schön *hoch*. | The mountain is pretty high.
tief | Ist das Wasser hier *tief*? | Is the water deep here?
schnell | Komm *schnell*! | Come quickly!
langsam | Bitte nicht so schnell, sprich *langsam*. | Not so fast, please speak slowly.
heiß | Vorsicht, das ist *heiß*! | Careful, that's hot!
warm | Zieh dich *warm* an! | Dress warmly!
kalt | Mein Kaffee ist *kalt*. | My coffee is cold.
teuer | Das ist mir zu *teuer*. | That's too expensive for me.
billig | Hier ist das Essen richtig *billig*. | Food is really cheap here.
schwer | Der Koffer ist total *schwer*. | The suitcase is really heavy.
leicht | Das ist nicht so *leicht*. | That's not so easy.
stark | Der Kaffee ist mir zu *stark*. | The coffee is too strong for me.
schwach | Ich fühl mich noch ganz *schwach*. | I still feel quite weak.
müde | Ich bin so *müde*. | I'm so tired.
krank | Bist du *krank*? | Are you ill?
gesund | Hauptsache, du bist *gesund*. | The main thing is that you're healthy.
traurig | Warum bist du *traurig*? | Why are you sad?
richtig | Ja, das ist *richtig*. | Yes, that's right.
falsch | Sorry, ich hab was *Falsches* gesagt. | Sorry, I said something wrong.
wichtig | Ist das *wichtig*? | Is that important?
leer | Mein Akku ist *leer*. | My battery is empty.
voll | Der Bus war total *voll*. | The bus was completely full.
sauber | Sind die Gläser *sauber*? | Are the glasses clean?
schmutzig | Deine Hände sind *schmutzig*. | Your hands are dirty.
leise | Sei bitte *leise*! | Please be quiet!
hell | Es ist schon *hell* draußen. | It's already light outside.
dunkel | Im Winter ist es früh *dunkel*. | In winter it gets dark early.
offen | Das Fenster ist *offen*. | The window is open.
geschlossen | Der Laden ist heute *geschlossen*. | The shop is closed today.
frei | Ist hier noch *frei*? | Is this seat free?
besetzt | Nein, hier ist *besetzt*. | No, this seat is taken.
nett | Du bist echt *nett*. | You're really nice.
freundlich | Die Leute hier sind sehr *freundlich*. | The people here are very friendly.
lustig | Das ist nicht *lustig*! | That's not funny!
langweilig | Mir ist *langweilig*. | I'm bored.
interessant | Oh, das ist *interessant*. | Oh, that's interesting.
rot | Bei *Rot* musst du stehen bleiben. | You have to stop when it's red.
blau | Der Himmel ist ganz *blau*. | The sky is completely blue.
grün | Endlich ist es *grün*, fahr! | It's finally green, go!
gelb | Im Herbst werden die Blätter *gelb*. | In autumn the leaves turn yellow.
schwarz | Ich trink meinen Kaffee *schwarz*. | I drink my coffee black.
weiß | Morgen ist alles *weiß* draußen. | Tomorrow everything will be white outside.
grau | Mein Opa hat *graue* Haare. | My grandpa has grey hair.
braun | Du bist aber *braun* geworden! | You've got a real tan!
rosa | Das Baby trägt *Rosa*. | The baby is wearing pink.
bunt | Ihre Wohnung ist richtig *bunt*. | Her flat is really colourful.
nix | Macht *nix*! | Doesn't matter!
nee | *Nee*, lass mal. | Nah, leave it.
jo | *Jo*, passt. | Yep, that works.
nö | Hast du Hunger? *Nö*. | Are you hungry? Nah.
klaro | Kommst du mit? *Klaro*! | Are you coming? Sure thing!
hab | Ich *hab* dich lieb. | I love you.
'ne | Ich hab *'ne* Frage. | I have a question.
'n | Hast du mal *'n* Stift? | Do you have a pen?
is | Was *is* los? | What's up?
gibt's | Was *gibt's* zu essen? | What's for dinner?
haste | *Haste* mal Feuer? | Got a light?
kannste | *Kannste* mal kommen? | Can you come here a sec?
willste | *Willste* was trinken? | Want something to drink?
biste | Wo *biste* denn? | Where are you?
weißte | Das ist halt so, *weißte*. | That's just how it is, you know.
isses | So *isses*! | That's how it is!
aufm | Ich bin noch *aufm* Weg. | I'm still on my way.
mal | Komm *mal* her! | Come here a sec!
rein | Komm *rein*, es ist offen! | Come in, it's open!
raus | Ich muss hier *raus*! | I have to get out of here!
runter | Komm da *runter*! | Get down from there!
rauf | Wir müssen noch zwei Treppen *rauf*. | We have two more flights of stairs to go up.
rüber | Kommst du nachher zu mir *rüber*? | Are you coming over to my place later?
drauf | Mein Name steht *drauf*. | My name is on it.
drin | Da ist Milch *drin*. | There's milk in it.
dran | Du bist *dran*! | It's your turn!
grad | Ich kann *grad* nicht. | I can't right now.
nochmal | Kannst du das *nochmal* sagen? | Can you say that again?
irgendwie | Das klappt *irgendwie* nicht. | Somehow it isn't working.
irgendwas | Hast du *irgendwas* gesagt? | Did you say something?
irgendwann | *Irgendwann* zieh ich ans Meer. | Some day I'll move to the sea.
irgendwer | Hat *irgendwer* angerufen? | Did anyone call?
drum | Ich war müde, *drum* bin ich gegangen. | I was tired, that's why I left.
wozu | *Wozu* brauchst du das? | What do you need that for?
ran | Komm näher *ran*! | Come closer!
e Zeit | Lass dir *Zeit*. | Take your time.
r Tag | Heute war ein guter *Tag*. | Today was a good day.
e Nacht | Ich hab die ganze *Nacht* nicht geschlafen. | I didn't sleep all night.
r Morgen | Am *Morgen* bin ich zu nichts zu gebrauchen. | I'm useless in the morning.
e Woche | Nächste *Woche* hab ich frei. | I'm off next week.
r Monat | Noch einen *Monat*, dann ist Sommer. | One more month and it's summer.
s Jahr | Letztes *Jahr* war ich in Wien. | Last year I was in Vienna.
e Stunde | Ich warte seit einer *Stunde*. | I've been waiting for an hour.
e Minute | Gib mir eine *Minute*. | Give me a minute.
s Wochenende | Endlich *Wochenende*! | The weekend at last!
r Geburtstag | Alles Gute zum *Geburtstag*! | Happy birthday!
r Frühling | Im *Frühling* blüht hier alles. | In spring everything is in bloom here.
r Sommer | Im *Sommer* sind wir jeden Tag am See. | In summer we're at the lake every day.
r Herbst | Der *Herbst* ist meine Lieblingszeit. | Autumn is my favourite time of year.
r Winter | Dieser *Winter* hört nie auf. | This winter never ends.
r Montag | Ich hasse *Montage*. | I hate Mondays.
r Dienstag | Am *Dienstag* geh ich zum Arzt. | On Tuesday I'm going to the doctor.
r Mittwoch | Passt dir *Mittwoch*? | Does Wednesday suit you?
r Donnerstag | *Donnerstag* hab ich keine Zeit. | I don't have time on Thursday.
r Freitag | Zum Glück ist *Freitag*. | Thank God it's Friday.
r Samstag | Am *Samstag* schlaf ich aus. | On Saturday I sleep in.
r Sonntag | Am *Sonntag* ist alles zu. | Everything is closed on Sunday.
früh | Morgen muss ich *früh* raus. | I have to get up early tomorrow.
spät | Es ist schon *spät*. | It's late already.
täglich | Ich übe *täglich* zehn Minuten. | I practise ten minutes every day.
vorgestern | *Vorgestern* war es noch warm. | The day before yesterday it was still warm.
r Feiertag | Morgen ist *Feiertag*, alles ist zu. | Tomorrow is a public holiday, everything is closed.
s Dorf | Im *Dorf* kennt jeder jeden. | In the village everyone knows everyone.
s Land | Wir wohnen auf dem *Land*. | We live in the country.
e Straße | Die Kinder spielen auf der *Straße*. | The children are playing in the street.
r Platz | Ist da noch *Platz* für mich? | Is there room for me there?
r Weg | Ich bin schon auf dem *Weg*. | I'm already on my way.
e Brücke | Geh über die *Brücke* und dann links. | Go over the bridge and then left.
r Bahnhof | Holst du mich vom *Bahnhof* ab? | Will you pick me up from the station?
r Flughafen | Wie komm ich zum *Flughafen*? | How do I get to the airport?
r Zug | Mein *Zug* hat Verspätung. | My train is delayed.
s Auto | Das *Auto* springt nicht an. | The car won't start.
s Fahrrad | Ich komme mit dem *Fahrrad*. | I'm coming by bike.
s Flugzeug | Im *Flugzeug* kann ich nicht schlafen. | I can't sleep on a plane.
s Schiff | Das *Schiff* fährt um acht. | The ship leaves at eight.
r Koffer | Mein *Koffer* ist noch nicht gepackt. | My suitcase isn't packed yet.
r Pass | Ohne *Pass* kommst du nicht rein. | You won't get in without a passport.
e Reise | Gute *Reise*! | Have a good trip!
r Urlaub | Ich brauche dringend *Urlaub*. | I badly need a holiday.
s Hotel | Das *Hotel* liegt direkt am Strand. | The hotel is right on the beach.
r Strand | Wir liegen den ganzen Tag am *Strand*. | We lie on the beach all day.
s Meer | Ich will endlich ans *Meer*. | I want to go to the sea at last.
r Berg | Vom *Berg* sieht man die ganze Stadt. | You can see the whole town from the mountain.
e Karte | Zahlen Sie mit *Karte*? | Are you paying by card?
s Geschäft | Das *Geschäft* macht um neun auf. | The shop opens at nine.
e Bäckerei | Ich hol schnell Brötchen von der *Bäckerei*. | I'll quickly get some rolls from the bakery.
e Apotheke | Hat die *Apotheke* noch offen? | Is the pharmacy still open?
s Krankenhaus | Er liegt seit Montag im *Krankenhaus*. | He's been in hospital since Monday.
e Kirche | Neben der *Kirche* ist ein Café. | There's a café next to the church.
e Schule | Die *Schule* fängt um acht an. | School starts at eight.
s Kino | Gehen wir heute ins *Kino*? | Shall we go to the cinema today?
e Post | Ich muss noch zur *Post*. | I still have to go to the post office.
e Haltestelle | Wo ist die nächste *Haltestelle*? | Where is the nearest stop?
e Ampel | An der *Ampel* rechts. | Right at the traffic light.
e Kreuzung | An der *Kreuzung* geradeaus. | Straight on at the crossroads.
haha | *Haha*, der war gut! | Haha, good one!
hihi | *Hihi*, das sag ich nicht. | Hee hee, I'm not telling.
jaaa | *Jaaa*, endlich Ferien! | Yesss, holidays at last!
neeein | *Neeein*, mein Handy! | Noooo, my phone!
ohh | *Ohh*, das tut mir leid. | Ohh, I'm sorry.
awww | *Awww*, ist der süß! | Aww, he's so cute!
uff | *Uff*, war das ein Tag. | Oof, what a day.
puh | *Puh*, geschafft! | Phew, done!
boah | *Boah*, ist das heiß! | Wow, that's hot!
ups | *Ups*, falscher Chat. | Oops, wrong chat.
yay | *Yay*, ich freu mich! | Yay, I'm so happy!
juhu | *Juhu*, es schneit! | Woohoo, it's snowing!
mhm | *Mhm*, ich hör dir zu. | Mm-hm, I'm listening.
aha | *Aha*, so geht das! | I see, that's how it works!
pff | *Pff*, ist mir doch egal. | Pfft, I don't care.
igitt | *Igitt*, eine Spinne! | Yuck, a spider!
bäh | *Bäh*, die Milch ist sauer. | Ew, the milk has gone off.
autsch | *Autsch*, das tut weh! | Ouch, that hurts!
psst | *Psst*, nicht so laut! | Shh, not so loud!
hmm | *Hmm*, ich weiß nicht. | Hmm, I don't know.
jaja | *Jaja*, ich mach's ja gleich. | Yeah yeah, I'll do it in a minute.
gähn | *Gähn*, ich geh ins Bett. | Yawn, I'm going to bed.
seufz | *Seufz*, schon wieder Montag. | Sigh, Monday again.
grins | Ich hab alles aufgegessen, *grins*. | I ate it all up, grin.
freu | Du kommst? *Freu*! | You're coming? Yay!
knuddel | Schlaf gut, *knuddel*! | Sleep well, hugs!
s Hemd | Das *Hemd* muss ich noch bügeln. | I still have to iron the shirt.
e Hose | Die *Hose* ist mir zu eng. | The trousers are too tight for me.
s Kleid | Das *Kleid* steht dir total gut! | The dress really suits you!
r Rock | Hast du den *Rock* auch in Schwarz? | Do you have the skirt in black too?
r Mantel | Nimm deinen *Mantel* mit, es ist kalt. | Take your coat, it's cold.
r Schuh | Zieh bitte die *Schuhe* aus. | Please take off your shoes.
e Socke | Mir fehlt schon wieder eine *Socke*. | I'm missing a sock again.
r Hut | Der alte Mann trägt immer einen *Hut*. | The old man always wears a hat.
e Mütze | Setz deine *Mütze* auf! | Put your hat on!
r Pullover | Der *Pullover* ist schön warm. | The jumper is nice and warm.
r Handschuh | Ich hab nur noch einen *Handschuh*. | I only have one glove left.
r Schal | Vergiss deinen *Schal* nicht. | Don't forget your scarf.
e Brille | Ohne *Brille* seh ich nichts. | I can't see anything without glasses.
r Gürtel | Ohne *Gürtel* rutscht die Hose. | The trousers slip without a belt.
e Tasche | Es ist in meiner *Tasche*. | It's in my bag.
r Ring | Sie trägt den *Ring* jeden Tag. | She wears the ring every day.
r Anzug | Im *Anzug* siehst du richtig schick aus. | You look really smart in a suit.
r Stiefel | Bei dem Wetter brauchst du *Stiefel*. | You need boots in this weather.
e Größe | Haben Sie das in meiner *Größe*? | Do you have this in my size?
du | Und *du*? | And you?
ihr | Kommt *ihr* auch? | Are you guys coming too?
Sie | Können *Sie* mir helfen? | Can you help me?
man | Das macht *man* nicht. | You just don't do that.
mein | Das ist *mein* Platz! | That's my seat!
dein | Ist das *dein* Ernst? | Are you serious?
unser | Das ist *unser* Lied! | That's our song!
euer | Ist das *euer* Hund? | Is that your dog?
kein | Das ist *kein* Problem. | That's not a problem.
dieser | *Dieser* Platz ist frei. | This seat is free.
jeder | Das kann *jeder*. | Anyone can do that.
viele | Hier wohnen *viele* Studenten. | Many students live here.
einige | *Einige* Leute sind schon da. | Some people are already here.
beide | Wir *beide* gegen den Rest der Welt. | The two of us against the rest of the world.
dahin | Wie komm ich *dahin*? | How do I get there?
daher | Ach, *daher* kenn ich dich! | Oh, that's where I know you from!
hierher | Komm bitte *hierher*. | Come here, please.
hin | Wo willst du denn *hin*? | Where are you off to?
her | Komm mal *her*! | Come here!
weg | Mein Geld ist *weg*! | My money is gone!
zurück | Ich bin gleich *zurück*. | I'll be right back.
weiter | Mach einfach *weiter*! | Just keep going!
vorbei | Der Sommer ist *vorbei*. | Summer is over.
einmal | Noch *einmal*, bitte! | One more time, please!
zweimal | Ich hab dich *zweimal* angerufen. | I called you twice.
dreimal | Das hab ich dir schon *dreimal* gesagt. | I've already told you that three times.
noch nicht | Ich bin *noch nicht* fertig. | I'm not done yet.
nicht mehr | Ich hab *nicht mehr* viel Zeit. | I don't have much time left.
gar nicht | Das stimmt *gar nicht*! | That's not true at all!
immer noch | Bist du *immer noch* wach? | Are you still awake?
schon wieder | Es regnet *schon wieder*. | It's raining again.
sofort | Komm *sofort* nach Hause! | Come home right now!
gerade | Was machst du *gerade*? | What are you doing right now?
zu | Das ist mir *zu* laut hier. | It's too loud for me here.
denn | Ich bleib hier, *denn* ich bin müde. | I'm staying here because I'm tired.
sondern | Nicht heute, *sondern* morgen. | Not today but tomorrow.
lieber | Ich bleib *lieber* zu Hause. | I'd rather stay at home.
am liebsten | *Am liebsten* esse ich Pizza. | I like pizza best of all.
besser | Heute geht's mir schon *besser*. | I already feel better today.
am besten | *Am besten* fragst du sie selbst. | It's best if you ask her yourself.
Deutschland | Wie lange bist du schon in *Deutschland*? | How long have you been in Germany?
Österreich | In *Österreich* sagt man Servus. | In Austria people say Servus.
e Schweiz | In der *Schweiz* ist alles teuer. | Everything is expensive in Switzerland.
England | In *England* fährt man links. | In England you drive on the left.
Frankreich | Der Käse ist aus *Frankreich*. | The cheese is from France.
Italien | Im Sommer fahren wir nach *Italien*. | We're going to Italy in summer.
Spanien | In *Spanien* isst man spät zu Abend. | In Spain people have dinner late.
Polen | Ihre Familie kommt aus *Polen*. | Her family is from Poland.
e Türkei | Er war noch nie in der *Türkei*. | He has never been to Turkey.
p Niederlande | Mit dem Rad in die *Niederlande*? | To the Netherlands by bike?
Griechenland | In *Griechenland* scheint immer die Sonne. | The sun always shines in Greece.
Russland | *Russland* ist riesig. | Russia is huge.
China | Mein Handy kommt aus *China*. | My phone comes from China.
Japan | Ich will unbedingt mal nach *Japan*. | I really want to go to Japan some day.
Indien | Sie hat ein Jahr in *Indien* gelebt. | She lived in India for a year.
p USA | Er studiert in den *USA*. | He's studying in the USA.
Kanada | Meine Tante lebt in *Kanada*. | My aunt lives in Canada.
Europa | Wir reisen mit dem Zug durch *Europa*. | We're travelling through Europe by train.
Afrika | *Afrika* ist kein Land, sondern ein Kontinent. | Africa isn't a country but a continent.
Asien | Welche Länder in *Asien* kennst du? | Which countries in Asia do you know?
Deutsch | Dein *Deutsch* ist richtig gut! | Your German is really good!
Englisch | Kann hier jemand *Englisch*? | Does anyone here speak English?
Französisch | Mein *Französisch* ist schrecklich. | My French is terrible.
Spanisch | Ich lerne *Spanisch* mit einer App. | I'm learning Spanish with an app.
Italienisch | *Italienisch* klingt wie Musik. | Italian sounds like music.
Türkisch | Wie sagt man das auf *Türkisch*? | How do you say that in Turkish?
Arabisch | *Arabisch* schreibt man von rechts nach links. | Arabic is written from right to left.
Polnisch | Meine Oma hat nur *Polnisch* gesprochen. | My gran only spoke Polish.
e Muttersprache | Was ist deine *Muttersprache*? | What's your mother tongue?
e Fremdsprache | Deutsch ist meine erste *Fremdsprache*. | German is my first foreign language.
deutsch | Das ist typisch *deutsch*. | That's typically German.
englisch | Ich lese gern *englische* Bücher. | I like reading English books.
amerikanisch | Er hat einen *amerikanischen* Akzent. | He has an American accent.
europäisch | Das ist eine *europäische* Firma. | That's a European company.
ausländisch | Sie arbeitet für eine *ausländische* Firma. | She works for a foreign company.
r Ausländer | Als *Ausländer* ist das nicht leicht. | It isn't easy as a foreigner.
r Deutsche | Er ist *Deutscher*, sie ist Polin. | He's German, she's Polish.
r Engländer | Unser neuer Kollege ist *Engländer*. | Our new colleague is English.
r Amerikaner | Der *Amerikaner* spricht perfekt Deutsch. | The American speaks perfect German.
r Österreicher | Ein *Österreicher* sagt nicht Tschüss, sondern Baba. | An Austrian doesn't say Tschüss but Baba.
e Hauptstadt | Wien ist die *Hauptstadt* von Österreich. | Vienna is the capital of Austria.
e Heimat | Hier fühl ich mich wie in meiner *Heimat*. | I feel at home here.
s Ausland | Ich will ein Jahr ins *Ausland*. | I want to go abroad for a year.
r Norden | Im *Norden* ist es flach und windig. | In the north it's flat and windy.
r Süden | Im *Süden* sagt man Grüß Gott. | In the south people say Grüß Gott.
r Osten | Sie ist im *Osten* aufgewachsen. | She grew up in the east.
r Westen | Köln liegt im *Westen*. | Cologne is in the west.
s Bundesland | In welchem *Bundesland* wohnst du? | Which federal state do you live in?
e Flagge | Die *Flagge* ist schwarz, rot, gold. | The flag is black, red and gold.
huhu | *Huhu*, ist jemand da? | Yoo-hoo, is anyone there?
hallöchen | *Hallöchen*, da bin ich wieder! | Hiya, I'm back!
aufmachen | Kannst du mal das Fenster *aufmachen*? | Can you open the window?
zumachen | Kannst du die Tür *zumachen*? | Can you shut the door?
anmachen | Soll ich das Licht *anmachen*? | Shall I turn on the light?
ausschalten | Bitte das Handy *ausschalten*. | Please switch off your phone.
einschalten | Du musst es erst *einschalten*. | You have to switch it on first.
mitnehmen | Kann ich das *mitnehmen*? | Can I take this with me?
zurückkommen | Wann willst du *zurückkommen*? | When do you want to come back?
weggehen | Du kannst doch jetzt nicht *weggehen*! | You can't leave now!
reinkommen | Darf ich *reinkommen*? | Can I come in?
rausgehen | Lass uns *rausgehen*, die Sonne scheint. | Let's go outside, the sun is shining.
kaputt machen | Pass auf, sonst wirst du es *kaputt machen*. | Watch out or you'll break it.
fertig machen | Ich muss das heute noch *fertig machen*. | I still have to finish this today.
sauber machen | Wir müssen die Küche *sauber machen*. | We have to clean the kitchen.
Musik hören | Beim Kochen will ich *Musik hören*. | I want to listen to music while cooking.
fernsehen | Heute will ich nur *fernsehen*. | Today I just want to watch TV.
spazieren gehen | Wollen wir ein bisschen *spazieren gehen*? | Shall we go for a little walk?
schlafen gehen | Ich glaub, ich muss *schlafen gehen*. | I think I have to go to bed.
Sport machen | Ich sollte mehr *Sport machen*. | I should do more sport.
zu Fuß gehen | Wir können *zu Fuß gehen*, es ist nicht weit. | We can walk, it's not far.
nach Hause gehen | Ich will *nach Hause gehen*. | I want to go home.
beginnen | Der Film wird gleich *beginnen*. | The film is about to start.
enden | Wie soll das *enden*? | How is this going to end?
stoppen | Kannst du kurz das Video *stoppen*? | Can you stop the video for a second?
klingeln | Hörst du das Handy *klingeln*? | Can you hear the phone ringing?
klopfen | Bitte *klopfen*! | Please knock!
winken | Die Kinder *winken* uns zu. | The children are waving at us.
nicken | Du musst nur *nicken*. | You only have to nod.
schauen | Lass mal *schauen*. | Let me have a look.
zuschauen | Darf ich *zuschauen*? | Can I watch?
tun | Ich hab heute viel zu *tun*. | I have a lot to do today.
lassen | Kann ich mein Auto hier stehen *lassen*? | Can I leave my car here?
halten | Kannst du das mal kurz *halten*? | Can you hold this for a second?
stecken | Lass den Schlüssel nicht *stecken*! | Don't leave the key in the door!
hängen | Du kannst deine Jacke hier *hängen* lassen. | You can leave your jacket hanging here.
baden | Im See darf man *baden*. | You're allowed to swim in the lake.
sich waschen | Er will sich nicht *waschen*. | He doesn't want to wash.
sich setzen | Möchten Sie *sich setzen*? | Would you like to sit down?
sich hinlegen | Sie will sich kurz *hinlegen*. | She wants to lie down for a bit.
sich umziehen | Er muss sich noch *umziehen*. | He still has to change.
sich treffen mit | Sie will sich mit ihm *treffen*. | She wants to meet him.
kennenlernen | Ich will dich besser *kennenlernen*. | I want to get to know you better.
vorstellen | Darf ich dir meine Eltern *vorstellen*? | May I introduce my parents to you?
begrüßen | Komm, wir gehen die Gäste *begrüßen*. | Come on, let's go and greet the guests.
verabreden | Wollen wir uns für Freitag *verabreden*? | Shall we arrange something for Friday?
schenken | Was soll ich ihr nur *schenken*? | What on earth should I give her?
gratulieren | Ich wollte dir noch *gratulieren*! | I still wanted to congratulate you!
grüßen | Ich soll dich von Jana *grüßen*. | Jana says hi.
rufen | Soll ich einen Arzt *rufen*? | Shall I call a doctor?
schweigen | Warum *schweigen* denn alle? | Why is everyone silent?
e Birne | Die *Birne* ist noch hart. | The pear is still hard.
e Orange | Jeden Morgen presst sie eine *Orange* aus. | She squeezes an orange every morning.
e Kirsche | Vorsicht, in den *Kirschen* sind Kerne. | Careful, the cherries have stones in them.
e Traube | Die *Trauben* sind zuckersüß. | The grapes are as sweet as sugar.
r Pfirsich | Der *Pfirsich* ist richtig saftig. | The peach is really juicy.
e Pflaume | Aus *Pflaumen* macht Oma Kuchen. | Gran makes cake out of plums.
e Himbeere | *Himbeeren* ess ich direkt vom Strauch. | I eat raspberries straight from the bush.
e Heidelbeere | Von *Heidelbeeren* wird die Zunge blau. | Blueberries turn your tongue blue.
e Wassermelone | Im Sommer leb ich von *Wassermelone*. | In summer I live on watermelon.
e Ananas | *Ananas* auf Pizza, ja oder nein? | Pineapple on pizza, yes or no?
e Karotte | Der Hund liebt *Karotten*. | The dog loves carrots.
e Paprika | Rot, gelb oder grün, welche *Paprika* willst du? | Red, yellow or green, which pepper do you want?
r Pilz | Im Herbst suchen wir *Pilze* im Wald. | In autumn we look for mushrooms in the forest.
r Brokkoli | Mein Sohn isst sogar *Brokkoli*. | My son even eats broccoli.
r Blumenkohl | Der *Blumenkohl* muss nur kurz kochen. | The cauliflower only needs to boil briefly.
r Kohl | Es riecht nach *Kohl*. | It smells of cabbage.
r Spinat | Nudeln mit *Spinat*, das geht schnell. | Pasta with spinach, that's quick.
e Erbse | Er schiebt die *Erbsen* an den Rand. | He pushes the peas to the side.
e Bohne | Zum Frühstück *Bohnen*? Typisch englisch! | Beans for breakfast? Typically English!
r Mais | Ich mag keinen *Mais* auf der Pizza. | I don't like sweetcorn on pizza.
r Kürbis | Im Oktober gibt es überall *Kürbis*. | There's pumpkin everywhere in October.
e Zucchini | Unser Garten ist voller *Zucchini*. | Our garden is full of courgettes.
e Aubergine | Was macht man eigentlich mit einer *Aubergine*? | What do you actually do with an aubergine?
r Spargel | Im Mai essen alle nur noch *Spargel*. | In May everyone eats nothing but asparagus.
s Radieschen | Die *Radieschen* sind ganz schön scharf. | The radishes are pretty hot.
r Lauch | In die Suppe kommt noch *Lauch*. | There's leek going into the soup too.
r Sellerie | *Sellerie* ist nichts für mich. | Celery is not for me.
e Linse | Es gibt *Linsen* mit Würstchen. | We're having lentils with sausages.
e Nuss | Ist da *Nuss* drin? Ich bin allergisch. | Are there nuts in this? I'm allergic.
e Mandel | Der Kuchen ist mit *Mandeln*. | The cake has almonds in it.
s Gesicht | Wasch dir mal das *Gesicht*. | Go and wash your face.
s Auge | Mach die *Augen* zu. | Close your eyes.
s Ohr | Ich hab noch Wasser im *Ohr*. | I still have water in my ear.
e Nase | Meine *Nase* läuft. | My nose is running.
e Schulter | Er klopft mir auf die *Schulter*. | He pats me on the shoulder.
r Arm | Sie hat sich den *Arm* gebrochen. | She broke her arm.
r Finger | Ich hab mir in den *Finger* geschnitten. | I cut my finger.
r Bauch | Mir tut der *Bauch* weh. | My stomach hurts.
s Bein | Meine *Beine* sind so schwer. | My legs are so heavy.
r Fuß | Du stehst auf meinem *Fuß*. | You're standing on my foot.
e Haut | Im Winter ist meine *Haut* ganz trocken. | In winter my skin is really dry.
s Herz | Mein *Herz* klopft wie verrückt. | My heart is beating like crazy.
s Blut | Ich kann kein *Blut* sehen. | I can't stand the sight of blood.
r Knochen | Der Hund hat einen *Knochen* gefunden. | The dog has found a bone.
s Gehirn | Mein *Gehirn* schläft noch. | My brain is still asleep.
e Krankheit | Das ist eine seltene *Krankheit*. | It's a rare illness.
r Husten | Der *Husten* geht einfach nicht weg. | This cough just won't go away.
s Medikament | Hast du deine *Medikamente* genommen? | Have you taken your medicine?
e Tablette | Nimm doch eine *Tablette*. | Why don't you take a tablet?
r Unfall | Auf der A8 gab es einen *Unfall*. | There was an accident on the A8.
r Termin | Ich hab um drei einen *Termin*. | I have an appointment at three.
e Wunde | Die *Wunde* ist schon fast zu. | The wound has almost closed already.
e Gesundheit | Hauptsache *Gesundheit*. | Health is what matters most.
schwanger | Meine Schwester ist *schwanger*. | My sister is pregnant.
verletzt | Zum Glück ist niemand *verletzt*. | Luckily nobody is injured.
husten | Musst du immer so laut *husten*? | Do you always have to cough so loudly?
sich ausruhen | Ich muss mich kurz *ausruhen*. | I need to rest for a moment.
r Vogel | Hörst du die *Vögel*? | Can you hear the birds?
s Pferd | Sie kann mit *Pferden* reden. | She can talk to horses.
e Kuh | Auf der Straße steht eine *Kuh*. | There's a cow standing in the road.
s Schwein | *Schweine* sind ziemlich schlau. | Pigs are pretty clever.
s Schaf | Hinterm Haus sind ganz viele *Schafe*. | There are loads of sheep behind the house.
e Maus | Wir haben eine *Maus* in der Küche. | We have a mouse in the kitchen.
r Bär | Im Wald gibt es keine *Bären*, oder? | There are no bears in the forest, right?
r Wolf | Nachts hört man die *Wölfe*. | At night you can hear the wolves.
r Fuchs | Der *Fuchs* war wieder im Garten. | The fox was in the garden again.
r Hase | Guck mal, da sitzt ein *Hase*. | Look, there's a hare sitting there.
e Ente | Man soll *Enten* kein Brot geben. | You're not supposed to give ducks bread.
e Biene | Eine *Biene* hat mich gestochen. | A bee stung me.
r Frosch | Ich hab einen *Frosch* im Hals. | I have a frog in my throat.
e Schlange | Vor dem Club ist eine lange *Schlange*. | There's a long queue outside the club.
s Tier | Magst du *Tiere*? | Do you like animals?
r Wald | Am Sonntag gehen wir in den *Wald*. | On Sunday we're going to the forest.
e Insel | Ich wär jetzt gern auf einer *Insel*. | I'd love to be on an island right now.
r Himmel | Der *Himmel* ist total blau. | The sky is completely blue.
r Mond | Heute ist der *Mond* riesig. | The moon is huge today.
r Stern | Hier sieht man richtig viele *Sterne*. | You can see loads of stars here.
e Erde | Die *Erde* ist noch ganz nass. | The soil is still really wet.
e Luft | Ich geh kurz an die frische *Luft*. | I'm popping out for some fresh air.
s Feuer | Hast du mal *Feuer*? | Have you got a light?
r Stein | Ich hab einen *Stein* im Schuh. | I have a stone in my shoe.
r Sand | Überall ist *Sand*! | There's sand everywhere!
s Blatt | Hast du ein *Blatt* Papier für mich? | Do you have a sheet of paper for me?
r Schnee | Es liegt *Schnee*! | There's snow on the ground!
r Wind | Der *Wind* ist heute eiskalt. | The wind is freezing today.
e Wolke | Da kommt eine dicke *Wolke*. | There's a big cloud coming.
s Gewitter | Gleich gibt's ein *Gewitter*. | There's about to be a thunderstorm.
r Nebel | Bei dem *Nebel* sieht man gar nichts. | You can't see a thing in this fog.
r Blitz | Hast du den *Blitz* gesehen? | Did you see the lightning?
e Wüste | Hier ist es trocken wie in der *Wüste*. | It's as dry as the desert here.
s Feld | Die Kinder laufen über das *Feld*. | The children run across the field.
e Welt | Das ist doch nicht das Ende der *Welt*. | It's not the end of the world.
e Umwelt | Das ist schlecht für die *Umwelt*. | That's bad for the environment.
r Käfer | Iih, da ist ein *Käfer* im Salat! | Eww, there's a beetle in the salad!
r Schmetterling | Ich hab *Schmetterlinge* im Bauch. | I have butterflies in my stomach.
s Eichhörnchen | Da oben im Baum ist ein *Eichhörnchen*. | There's a squirrel up there in the tree.
r Beruf | Was machst du von *Beruf*? | What do you do for a living?
s Büro | Ich bin noch im *Büro*. | I'm still at the office.
s Geld | Ich hab kein *Geld* mehr. | I don't have any money left.
s Heft | Schreib das bitte in dein *Heft*. | Please write that in your exercise book.
s Papier | Der Drucker hat kein *Papier* mehr. | The printer has run out of paper.
e Antwort | Ich warte immer noch auf eine *Antwort*. | I'm still waiting for an answer.
e Prüfung | Morgen hab ich *Prüfung*. | I have an exam tomorrow.
r Fehler | Mein *Fehler*, tut mir leid. | My mistake, sorry.
r Satz | Ich versteh den *Satz* nicht. | I don't understand the sentence.
r Unterricht | Der *Unterricht* fällt heute aus. | Lessons are cancelled today.
e Universität | Die *Universität* ist gleich um die Ecke. | The university is just round the corner.
e Wissenschaft | Kochen ist keine *Wissenschaft*. | Cooking isn't rocket science.
r Computer | Mein *Computer* ist schon wieder abgestürzt. | My computer has crashed again.
r Bildschirm | Ich sitz den ganzen Tag vorm *Bildschirm*. | I sit in front of a screen all day.
e Datei | Kannst du mir die *Datei* noch mal schicken? | Can you send me the file again?
s Passwort | Ich hab mein *Passwort* vergessen. | I forgot my password.
e Besprechung | Er ist gerade in einer *Besprechung*. | He's in a meeting right now.
r Vertrag | Lies den *Vertrag* gut durch. | Read the contract through carefully.
e Bewerbung | Ich schreib gerade eine *Bewerbung*. | I'm writing a job application.
e Pause | Lass uns kurz *Pause* machen. | Let's take a quick break.
r Feierabend | Wann hast du *Feierabend*? | When do you finish work?
e Erfahrung | Ich hab damit keine *Erfahrung*. | I have no experience with that.
s Ziel | Mein *Ziel* ist ganz einfach. | My goal is quite simple.
r Erfolg | Viel *Erfolg* morgen! | Good luck tomorrow!
arbeitslos | Er ist seit drei Monaten *arbeitslos*. | He's been unemployed for three months.
r Koch | Mein Bruder ist *Koch*. | My brother is a cook.
r Verkäufer | Frag doch mal den *Verkäufer*. | Why don't you ask the shop assistant?
r Bauer | Die Eier sind direkt vom *Bauern*. | The eggs are straight from the farmer.
r Handwerker | Morgen kommen die *Handwerker*. | The workmen are coming tomorrow.
r Künstler | Hier wohnen viele *Künstler*. | Lots of artists live here.
r Anwalt | Ich glaub, du brauchst einen *Anwalt*. | I think you need a lawyer.
r Ingenieur | Sie sucht einen *Ingenieur* für das Projekt. | She's looking for an engineer for the project.
e Krankenschwester | Meine Mutter ist *Krankenschwester*. | My mother is a nurse.
r Kellner | Wo bleibt denn der *Kellner*? | Where on earth is the waiter?
aufwachen | Ich will nicht *aufwachen*. | I don't want to wake up.
duschen | Ich geh schnell *duschen*. | I'm going to have a quick shower.
frühstücken | Hast du schon *gefrühstückt*? | Have you had breakfast yet?
einkaufen | Wir müssen noch *einkaufen*. | We still have to go shopping.
aufräumen | Du musst echt mal *aufräumen*. | You really need to tidy up.
aufhören | Kannst du bitte *aufhören*? | Can you please stop?
versuchen | Ich *versuch* es noch mal. | I'll try again.
benutzen | Darf ich mal dein Bad *benutzen*? | Can I use your bathroom?
bringen | *Bringst* du mir was mit? | Will you bring me something?
drücken | Du musst hier *drücken*. | You have to press here.
werfen | *Wirf* mir mal den Schlüssel runter! | Throw the key down to me!
fangen | Unsere Katze *fängt* nie eine Maus. | Our cat never catches a mouse.
lächeln | Warum *lächelst* du so? | Why are you smiling like that?
einladen | Ich will dich zum Essen *einladen*. | I want to take you out for a meal.
erzählen | *Erzähl* mal! | Go on, tell me!
vergessen | Das hab ich total *vergessen*. | I totally forgot that.
fühlen | Wie *fühlst* du dich heute? | How are you feeling today?
hassen | Ich *hasse* Montage. | I hate Mondays.
vermissen | Ich *vermisse* dich jetzt schon. | I miss you already.
gewinnen | Wir haben *gewonnen*! | We won!
ausgeben | Ich hab schon wieder zu viel *ausgegeben*. | I've spent too much again.
ändern | Das kann man leider nicht *ändern*. | Unfortunately that can't be changed.
wechseln | Können Sie zwanzig Euro *wechseln*? | Can you change twenty euros?
reisen | Am liebsten *reise* ich allein. | I like travelling alone best.
packen | Hast du schon *gepackt*? | Have you packed yet?
buchen | Ich hab uns ein Zimmer *gebucht*. | I've booked us a room.
einsteigen | Schnell, *einsteigen*! | Quick, get on!
umsteigen | In Köln müssen wir *umsteigen*. | We have to change in Cologne.
übernachten | Du kannst bei uns *übernachten*. | You can stay the night at ours.
brechen | Er hat sein Versprechen *gebrochen*. | He broke his promise.
malen | Meine Tochter *malt* den ganzen Tag. | My daughter paints all day long.
zeichnen | Du kannst ja richtig gut *zeichnen*! | Wow, you can draw really well!
nähen | Kannst du mir den Knopf wieder an die Jacke *nähen*? | Can you sew the button back on my jacket?
bestellen | Wollen wir Pizza *bestellen*? | Shall we order pizza?
empfehlen | Was können Sie *empfehlen*? | What can you recommend?
probieren | Willst du mal *probieren*? | Do you want to try some?
danken | Ich *danke* dir. | Thank you.
gefallen | Dein neuer Pulli *gefällt* mir. | I like your new jumper.
gehören | Wem *gehört* das hier? | Who does this belong to?
e Liebe | Es war *Liebe* auf den ersten Blick. | It was love at first sight.
e Freude | Du machst mir echt eine *Freude*. | You're really making me happy.
e Wut | Er war rot vor *Wut*. | He was red with rage.
e Hoffnung | Gib die *Hoffnung* nicht auf. | Don't give up hope.
s Gefühl | Ich hab ein ganz schlechtes *Gefühl*. | I have a really bad feeling.
e Sorge | Mach dir keine *Sorgen*. | Don't worry.
nervös | Warum bist du so *nervös*? | Why are you so nervous?
eifersüchtig | Bist du etwa *eifersüchtig*? | You're not jealous, are you?
überrascht | Ich bin echt *überrascht*. | I'm really surprised.
enttäuscht | Ich bin ein bisschen *enttäuscht* von dir. | I'm a bit disappointed in you.
zufrieden | Bist du *zufrieden* mit dem neuen Job? | Are you happy with the new job?
aufgeregt | Ich bin so *aufgeregt*! | I'm so excited!
einsam | Manchmal fühl ich mich *einsam*. | Sometimes I feel lonely.
verliebt | Er ist total *verliebt* in sie. | He's completely in love with her.
klug | Das war ganz schön *klug* von dir. | That was pretty clever of you.
dumm | Stell dich nicht so *dumm*! | Don't play dumb!
faul | Heute bin ich richtig *faul*. | I'm being really lazy today.
fleißig | Ihr wart ja *fleißig* heute! | You've been busy today!
höflich | Sei bitte *höflich* zu ihr. | Please be polite to her.
frech | Werd nicht *frech*! | Don't get cheeky!
ehrlich | Sei mal *ehrlich*. | Be honest.
schüchtern | Am Anfang war er sehr *schüchtern*. | At first he was very shy.
geduldig | Du musst *geduldig* sein. | You have to be patient.
neugierig | Jetzt bin ich aber *neugierig*. | Now I'm curious.
ernst | Meinst du das *ernst*? | Are you serious?
verrückt | Bist du *verrückt*? | Are you crazy?
seltsam | Das ist aber *seltsam*. | That's strange.
zuverlässig | Auf Lena kann man zählen, sie ist sehr *zuverlässig*. | You can count on Lena, she's very reliable.
großzügig | Das ist wirklich *großzügig* von dir. | That's really generous of you.
geizig | Sei nicht so *geizig*! | Don't be so stingy!
vorsichtig | Fahr bitte *vorsichtig*. | Please drive carefully.
nachdenklich | Du bist heute so *nachdenklich*. | You're so thoughtful today.
s Ladegerät | Hast du zufällig ein *Ladegerät* dabei? | Do you happen to have a charger with you?
s Spielzeug | Überall liegt *Spielzeug* rum. | There are toys lying around everywhere.
s Werkzeug | Ohne *Werkzeug* wird das nichts. | That's not going to work without tools.
r Hammer | Gib mir mal den *Hammer*. | Pass me the hammer.
r Nagel | Der *Nagel* ist krumm. | The nail is bent.
e Schraube | Da fehlt eine *Schraube*. | There's a screw missing.
s Seil | Halt das *Seil* gut fest! | Hold on tight to the rope!
e Schere | Wo ist denn die *Schere* schon wieder? | Where have the scissors gone this time?
e Nadel | Das ist wie die *Nadel* im Heuhaufen. | It's like the needle in the haystack.
r Eimer | Stell mal schnell einen *Eimer* drunter. | Quick, put a bucket under it.
r Besen | Ich hol schnell den *Besen*. | I'll just get the broom.
r Korb | Er hat einen *Korb* bekommen. | He got turned down.
r Regenschirm | Nimm lieber einen *Regenschirm* mit. | You'd better take an umbrella.
s Feuerzeug | Hat jemand ein *Feuerzeug*? | Does anyone have a lighter?
e Kerze | Mach doch ein paar *Kerzen* an. | Why don't you light a few candles?
r Knopf | Welchen *Knopf* muss ich drücken? | Which button do I have to press?
e Maschine | Die *Maschine* ist schon wieder kaputt. | The machine is broken again.
s Gerät | Wie geht dieses *Gerät* an? | How do you turn this device on?
e Batterie | Die *Batterie* ist leer. | The battery is dead.
s Kabel | Ich brauch ein längeres *Kabel*. | I need a longer cable.
s Angebot | Nudeln sind heute im *Angebot*. | Pasta is on offer today.
e Kasse | An der *Kasse* war so eine lange Schlange. | There was such a long queue at the checkout.
r Kunde | Der *Kunde* ist König. | The customer is always right.
s Konto | Auf meinem *Konto* ist nichts mehr. | There's nothing left in my account.
e Münze | Hast du eine *Münze* für den Einkaufswagen? | Do you have a coin for the trolley?
r Schein | Ich hab nur einen großen *Schein*. | I only have a large note.
e Quittung | Brauchen Sie eine *Quittung*? | Do you need a receipt?
p Schulden | Ich will keine *Schulden* machen. | I don't want to get into debt.
e Versicherung | Das zahlt die *Versicherung*. | The insurance will pay for that.
s Pfund | Ein *Pfund* Tomaten, bitte. | A pound of tomatoes, please.
kostenlos | Ist das wirklich *kostenlos*? | Is that really free?
günstig | Das Hotel war echt *günstig*. | The hotel was really good value.
ausverkauft | Das Konzert ist leider *ausverkauft*. | Unfortunately the concert is sold out.
umtauschen | Kann ich das *umtauschen*? | Can I exchange this?
zählen | Ich *zähl* bis drei. | I'll count to three.
e Pfanne | Die *Pfanne* ist noch heiß! | The pan is still hot!
r Topf | Da ist noch Suppe im *Topf*. | There's still soup in the pot.
r Ofen | Die Pizza ist noch im *Ofen*. | The pizza is still in the oven.
r Deckel | Mach den *Deckel* drauf. | Put the lid on.
s Schneidebrett | Gibst du mir mal das *Schneidebrett*? | Can you pass me the chopping board?
e Schüssel | Hast du eine größere *Schüssel*? | Do you have a bigger bowl?
s Sieb | Gieß die Nudeln in das *Sieb*. | Pour the pasta into the strainer.
r Wasserkocher | Mach mal den *Wasserkocher* an. | Put the kettle on.
r Mixer | Wirf alles in den *Mixer*. | Throw everything into the blender.
e Zutat | Mir fehlt noch eine *Zutat*. | I'm still missing one ingredient.
r Geschmack | Über *Geschmack* lässt sich nicht streiten. | There's no accounting for taste.
r Geruch | Was ist das für ein komischer *Geruch*? | What's that strange smell?
r Pfeffer | Da fehlt noch ein bisschen *Pfeffer*. | It still needs a bit of pepper.
s Mehl | Wir haben kein *Mehl* mehr. | We're out of flour.
s Öl | Ist das *Öl* schon heiß? | Is the oil hot yet?
r Essig | Da ist mir zu viel *Essig* dran. | There's too much vinegar on it for me.
e Soße | Die *Soße* ist der Hammer. | The sauce is amazing.
e Sahne | Mit *Sahne* oder ohne? | With cream or without?
r Honig | Ich nehm *Honig* statt Zucker. | I take honey instead of sugar.
r Senf | Musst du immer deinen *Senf* dazugeben? | Do you always have to put your two cents in?
r Teig | Der *Teig* muss noch eine Stunde stehen. | The dough has to stand for another hour.
s Gewürz | Welches *Gewürz* ist da drin? | Which spice is in this?
e Petersilie | Kommt da *Petersilie* drauf? | Does parsley go on top?
r Backofen | Heiz schon mal den *Backofen* vor. | Go ahead and preheat the oven.
e Mikrowelle | Stell es kurz in die *Mikrowelle*. | Put it in the microwave for a moment.
e Spülmaschine | Kannst du die *Spülmaschine* ausräumen? | Can you empty the dishwasher?
s Geschirr | Das *Geschirr* von gestern steht immer noch da. | Yesterday's dishes are still sitting there.
e Serviette | Hast du mal eine *Serviette* für mich? | Do you have a napkin for me?
braten | Ich *brat* uns zwei Eier. | I'll fry us two eggs.
backen | Oma hat einen Kuchen *gebacken*. | Grandma baked a cake.
rühren | Du musst die ganze Zeit *rühren*. | You have to stir the whole time.
würzen | Hast du das schon *gewürzt*? | Have you seasoned this yet?
schälen | Kannst du die Kartoffeln *schälen*? | Can you peel the potatoes?
mischen | *Misch* alles gut durch. | Mix everything well.
aufwärmen | Soll ich dir was *aufwärmen*? | Shall I heat something up for you?
einfrieren | Den Rest kann man *einfrieren*. | You can freeze the rest.
servieren | Und dann warm *servieren*. | And then serve it warm.
abspülen | Du kochst, ich *spül* ab. | You cook, I'll wash up.
abwiegen | Muss ich das Mehl *abwiegen*? | Do I have to weigh out the flour?
köstlich | Mmh, das ist ja *köstlich*! | Mmm, that's delicious!
würzig | Der Käse ist schön *würzig*. | The cheese has a nice strong flavour.
mild | Die Soße ist *mild*, keine Angst. | The sauce is mild, don't worry.
knusprig | So *knusprig* müssen Pommes sein. | That's how crispy chips have to be.
fettig | Das ist mir zu *fettig*. | That's too greasy for me.
r Sport | Ich mach zu wenig *Sport*. | I don't do enough sport.
e Mannschaft | Unsere *Mannschaft* hat wieder verloren. | Our team lost again.
s Training | Heute Abend hab ich *Training*. | I have training tonight.
r Wettbewerb | Sie hat den *Wettbewerb* gewonnen. | She won the competition.
r Trainer | Der *Trainer* ist richtig sauer. | The coach is really angry.
s Stadion | Wir waren zusammen im *Stadion*. | We were at the stadium together.
s Schwimmbad | Kommst du mit ins *Schwimmbad*? | Are you coming to the swimming pool?
s Fahrradfahren | *Fahrradfahren* verlernt man nicht. | You never forget how to ride a bike.
s Tennis | Spielst du *Tennis*? | Do you play tennis?
r Basketball | Nach der Schule spielen wir *Basketball*. | After school we play basketball.
s Lied | Das *Lied* geht mir nicht aus dem Kopf. | I can't get that song out of my head.
r Text | Ich kenn den *Text* nicht. | I don't know the lyrics.
s Konzert | Wie war das *Konzert*? | How was the concert?
e Bühne | Gleich muss ich auf die *Bühne*. | I have to go on stage in a minute.
s Orchester | Sie spielt im *Orchester*. | She plays in the orchestra.
e Gitarre | Spiel was auf der *Gitarre*! | Play something on the guitar!
e Geige | Der Nachbar übt wieder *Geige*. | The neighbour is practising the violin again.
s Schlagzeug | Mein Bruder spielt *Schlagzeug*, leider. | My brother plays the drums, unfortunately.
r Sänger | Der *Sänger* hat so eine tolle Stimme. | The singer has such a great voice.
e Stimme | Ich mag deine *Stimme*. | I like your voice.
e Melodie | Die *Melodie* kenn ich irgendwoher. | I know that tune from somewhere.
r Takt | Du bist nicht im *Takt*. | You're out of time.
e Freizeit | Was machst du in deiner *Freizeit*? | What do you do in your free time?
s Hobby | Hast du ein *Hobby*? | Do you have a hobby?
r Verein | Ich spiel Fußball im *Verein*. | I play football for a club.
e Wanderung | Die *Wanderung* war anstrengend, aber schön. | The hike was tiring but lovely.
s Zelt | Wir schlafen heute im *Zelt*. | We're sleeping in the tent tonight.
e Ausstellung | Die *Ausstellung* läuft noch bis Sonntag. | The exhibition is on until Sunday.
s Theater | Mach nicht so ein *Theater*! | Don't make such a fuss!
s Schach | Beim *Schach* verlier ich immer. | I always lose at chess.
trainieren | Sie *trainiert* jeden Tag. | She trains every day.
wandern | Am Wochenende gehen wir *wandern*. | We're going hiking at the weekend.
üben | Du musst einfach mehr *üben*. | You just have to practise more.
klettern | Die Katze ist aufs Dach *geklettert*. | The cat has climbed onto the roof.
joggen | Ich geh vor der Arbeit *joggen*. | I go jogging before work.
fotografieren | Darf man hier *fotografieren*? | Are you allowed to take photos here?
basteln | Die Kinder *basteln* was für Oma. | The children are making something for Grandma.
auftreten | Meine Band darf heute Abend *auftreten*. | My band gets to perform tonight.
mitsingen | Alle haben laut *mitgesungen*. | Everyone sang along loudly.
begeistern | Der Film hat mich nicht *begeistert*. | The film didn't wow me.
sportlich | Du bist ja richtig *sportlich*! | You're really sporty!
musikalisch | Meine Familie ist gar nicht *musikalisch*. | My family isn't musical at all.
r Anschluss | Wir haben unseren *Anschluss* verpasst. | We missed our connection.
r Sitzplatz | Ist hier noch ein *Sitzplatz* frei? | Is there still a free seat here?
e Reservierung | Haben Sie eine *Reservierung*? | Do you have a reservation?
e Auskunft | Frag mal an der *Auskunft*. | Ask at the information desk.
r Ausgang | Wo ist der *Ausgang*? | Where is the exit?
r Fahrplan | Laut *Fahrplan* kommt er um acht. | According to the timetable it comes at eight.
e Durchsage | Hast du die *Durchsage* verstanden? | Did you understand the announcement?
e Straßenbahn | Nimm die *Straßenbahn*, das geht schneller. | Take the tram, it's quicker.
e U-Bahn | Ich sitz schon in der *U-Bahn*. | I'm already on the underground.
e S-Bahn | Die *S-Bahn* kommt heute nicht. | The suburban train isn't coming today.
r Schaffner | Der *Schaffner* kommt! | The ticket inspector is coming!
e Rückfahrt | Auf der *Rückfahrt* hab ich nur geschlafen. | On the way back I just slept.
e Hinfahrt | Die *Hinfahrt* war total entspannt. | The journey there was really relaxed.
e Richtung | Ich glaub, das ist die falsche *Richtung*. | I think this is the wrong direction.
e Autobahn | Wir stehen auf der *Autobahn* im Stau. | We're stuck in traffic on the motorway.
e Tankstelle | Die *Tankstelle* hat die ganze Nacht auf. | The petrol station is open all night.
r Führerschein | Hast du einen *Führerschein*? | Do you have a driving licence?
r Hafen | Vom *Hafen* sieht man die Schiffe. | From the harbour you can see the ships.
s Gepäck | Wo ist denn dein *Gepäck*? | So where is your luggage?
r Rucksack | Mein *Rucksack* ist viel zu schwer. | My backpack is far too heavy.
e Unterkunft | Wir suchen noch eine *Unterkunft*. | We're still looking for somewhere to stay.
e Jugendherberge | Wir schlafen in der *Jugendherberge*. | We're sleeping at the youth hostel.
e Rezeption | Den Schlüssel gibt's an der *Rezeption*. | You get the key at reception.
r Notfall | Ruf mich nur im *Notfall* an. | Only call me in an emergency.
e Feuerwehr | Schnell, ruf die *Feuerwehr*! | Quick, call the fire brigade!
r Krankenwagen | Der *Krankenwagen* ist gleich da. | The ambulance will be here in a moment.
e Notaufnahme | Wir saßen vier Stunden in der *Notaufnahme*. | We sat in A&E for four hours.
r Diebstahl | Ich möchte einen *Diebstahl* melden. | I'd like to report a theft.
pünktlich | Sei bitte *pünktlich*! | Please be on time!
verspätet | Der Zug kommt leicht *verspätet* an. | The train is arriving slightly late.
versäumen | Du hast nichts *versäumt*. | You haven't missed anything.
verpassen | Ich hab den Bus *verpasst*. | I missed the bus.
melden | Ich *meld* mich morgen bei dir. | I'll get in touch with you tomorrow.
warnen | Ich hab dich *gewarnt*! | I warned you!
abschließen | Vergiss nicht *abzuschließen*. | Don't forget to lock up.
einchecken | Wir können erst ab drei *einchecken*. | We can't check in until three.
starten | Das Flugzeug *startet* in zehn Minuten. | The plane takes off in ten minutes.
biegen | Der Bus *biegt* gerade um die Ecke. | The bus is just turning the corner.
e Nachricht | Hast du meine *Nachricht* bekommen? | Did you get my message?
e Sendung | Die *Sendung* fängt gleich an. | The programme is about to start.
e Geschichte | Die *Geschichte* glaubt dir keiner. | Nobody's going to believe that story.
e Werbung | Bei der *Werbung* hol ich mir was zu trinken. | I'll get myself a drink during the adverts.
e Meinung | Was ist deine *Meinung* dazu? | What's your opinion on that?
s Gesetz | Das ist gegen das *Gesetz*. | That's against the law.
e Regierung | Alle schimpfen über die *Regierung*. | Everyone's complaining about the government.
e Wahl | Ich hab leider keine *Wahl*. | Unfortunately I don't have a choice.
r Bürger | Viele *Bürger* sind dagegen. | Many citizens are against it.
e Gesellschaft | In so einer *Gesellschaft* will ich nicht leben. | I don't want to live in a society like that.
e Wirtschaft | Der *Wirtschaft* geht es gerade nicht gut. | The economy isn't doing well right now.
r Krieg | Mein Opa redet nie über den *Krieg*. | My grandpa never talks about the war.
r Frieden | Lass mich in *Frieden*! | Leave me in peace!
e Freiheit | Ich brauch meine *Freiheit*. | I need my freedom.
s Gericht | Welches *Gericht* empfehlen Sie? | Which dish do you recommend?
e Gewalt | *Gewalt* ist keine Lösung. | Violence is not a solution.
r Staat | Dafür zahlt der *Staat*. | The state pays for that.
e Grenze | Kurz vor der *Grenze* gab es Stau. | There was a traffic jam just before the border.
r Flüchtling | Sie hilft *Flüchtlingen* bei den Papieren. | She helps refugees with their paperwork.
e Partei | Welche *Partei* wählst du? | Which party do you vote for?
e Armut | *Armut* gibt es auch in reichen Ländern. | There is poverty in rich countries too.
r Reichtum | *Reichtum* allein macht nicht glücklich. | Wealth alone doesn't make you happy.
e Gerechtigkeit | Wo bleibt da die *Gerechtigkeit*? | Where's the justice in that?
e Verantwortung | Du musst dafür die *Verantwortung* übernehmen. | You have to take responsibility for that.
e Bevölkerung | Die Hälfte der *Bevölkerung* lebt in der Stadt. | Half of the population lives in the city.
e Behörde | Die *Behörden* antworten einfach nicht. | The authorities just don't reply.
r Grund | Es gibt keinen *Grund* zur Panik. | There's no reason to panic.
e Ursache | Die *Ursache* kennt noch keiner. | Nobody knows the cause yet.
e Folge | Nur noch eine *Folge*, dann schlaf ich. | Just one more episode, then I'll sleep.
s Ergebnis | Morgen krieg ich das *Ergebnis*. | I'll get the result tomorrow.
e Lösung | Wir finden schon eine *Lösung*. | We'll find a solution.
e Möglichkeit | Gibt es noch eine andere *Möglichkeit*? | Is there any other possibility?
e Gelegenheit | So eine *Gelegenheit* kommt nie wieder. | An opportunity like that will never come again.
r Unterschied | Wo ist denn da der *Unterschied*? | So what's the difference?
r Vorteil | Der *Vorteil* ist, dass es nichts kostet. | The advantage is that it costs nothing.
r Nachteil | Das hat auch *Nachteile*. | That has its disadvantages too.
e Wahrheit | Sag mir bitte die *Wahrheit*. | Please tell me the truth.
e Lüge | Das ist eine *Lüge*! | That's a lie!
s Geheimnis | Kannst du ein *Geheimnis* für dich behalten? | Can you keep a secret?
r Gedanke | Der *Gedanke* ist mir auch schon gekommen. | That thought has crossed my mind too.
r Zweifel | Ich hab da so meine *Zweifel*. | I have my doubts about that.
e Absicht | Das war keine *Absicht*! | I didn't mean to!
e Bedeutung | Das Wort hat mehrere *Bedeutungen*. | The word has several meanings.
e Wirkung | Die Tablette zeigt noch keine *Wirkung*. | The tablet isn't having any effect yet.
e Entwicklung | Das ist eine gute *Entwicklung*. | That's a good development.
e Verbindung | Die *Verbindung* ist total schlecht. | The connection is really bad.
e Beziehung | Bist du in einer *Beziehung*? | Are you in a relationship?
s Verhalten | Dein *Verhalten* gestern war echt daneben. | Your behaviour yesterday was really out of line.
e Gewohnheit | Das mach ich aus *Gewohnheit*. | I do that out of habit.
e Zukunft | In *Zukunft* ruf ich vorher an. | In future I'll call first.
e Vergangenheit | Lass die *Vergangenheit* ruhen. | Let the past be.
e Ausnahme | Heute mach ich eine *Ausnahme*. | I'll make an exception today.
e Reihe | Du bist an der *Reihe*. | It's your turn.
e Art | Das ist halt seine *Art*. | That's just the way he is.
s Gegenteil | Nein, ganz im *Gegenteil*. | No, quite the opposite.
e Hälfte | Willst du die *Hälfte* von meinem Sandwich? | Do you want half of my sandwich?
e Mitte | Wir treffen uns einfach in der *Mitte*. | Let's just meet in the middle.
r Rest | Den *Rest* machen wir morgen. | We'll do the rest tomorrow.
erreichen | Ich kann ihn nicht *erreichen*. | I can't reach him.
erlauben | Meine Eltern *erlauben* mir das nie. | My parents will never let me do that.
verbieten | Das kannst du mir nicht *verbieten*. | You can't forbid me to do that.
verhindern | Ich konnte es nicht *verhindern*. | I couldn't prevent it.
entdecken | Ich hab ein neues Café *entdeckt*. | I've discovered a new café.
erfinden | Das hast du doch gerade *erfunden*! | You just made that up!
beweisen | *Beweis* es! | Prove it!
vergleichen | Das kann man doch nicht *vergleichen*. | You can't compare those things.
unterscheiden | Ich kann die Zwillinge nicht *unterscheiden*. | I can't tell the twins apart.
beschreiben | Kannst du ihn *beschreiben*? | Can you describe him?
erwähnen | Das hat er gar nicht *erwähnt*. | He didn't mention that at all.
vorschlagen | Darf ich was *vorschlagen*? | Can I suggest something?
überzeugen | Okay, du hast mich *überzeugt*. | Okay, you've convinced me.
streiten | Müsst ihr euch immer *streiten*? | Do you two always have to argue?
lügen | Warum hast du *gelogen*? | Why did you lie?
versprechen | Du hast es mir *versprochen*! | You promised me!
sich entscheiden | Ich kann mich nicht *entscheiden*. | I can't decide.
sich beschweren | Der Nachbar hat sich schon wieder *beschwert*. | The neighbour has complained again.
sich entschuldigen | Du könntest dich wenigstens *entschuldigen*. | You could at least apologise.
sich verlieben | Ich glaub, ich hab mich *verliebt*. | I think I've fallen in love.
sich langweilen | Ich *langweile* mich zu Tode. | I'm bored to death.
sich unterhalten | Wir haben uns lange *unterhalten*. | We chatted for a long time.
sich ärgern | *Ärger* dich nicht, das bringt nichts. | Don't be annoyed, there's no point.
bemerken | Hast du den Fehler *bemerkt*? | Did you notice the mistake?
beobachten | Ich glaub, wir werden *beobachtet*. | I think we're being watched.
vermuten | Das hab ich schon *vermutet*. | I suspected as much.
genießen | *Genieß* den Tag! | Enjoy the day!
leiden | Ich kann ihn nicht *leiden*. | I can't stand him.
fürchten | Ich *fürchte*, das geht nicht. | I'm afraid that's not possible.
vertrauen | *Vertrau* mir einfach. | Just trust me.
verbessern | Ich will mein Deutsch *verbessern*. | I want to improve my German.
verschlechtern | Das Wetter soll sich am Abend *verschlechtern*. | The weather is supposed to get worse in the evening.
vergrößern | Kannst du das Bild *vergrößern*? | Can you make the picture bigger?
verkürzen | Musik *verkürzt* die Fahrt. | Music makes the journey shorter.
verändern | Du hast dich gar nicht *verändert*. | You haven't changed at all.
ersetzen | Niemand kann dich *ersetzen*. | Nobody can replace you.
entfernen | Kann man den Fleck *entfernen*? | Can this stain be removed?
hinzufügen | Möchte noch jemand was *hinzufügen*? | Would anyone like to add anything?
sammeln | Als Kind hab ich Steine *gesammelt*. | I collected stones as a child.
aufpassen | Kannst du kurz auf meine Tasche *aufpassen*? | Can you watch my bag for a moment?
ausfüllen | Bitte *füllen* Sie das Formular aus. | Please fill in the form.
abholen | Soll ich dich *abholen*? | Shall I pick you up?
mitbringen | Soll ich was *mitbringen*? | Should I bring anything?
weitermachen | Ich kann so nicht *weitermachen*. | I can't go on like this.
zurückgeben | Du musst mir das Buch noch *zurückgeben*. | You still have to give me the book back.
nachdenken | Ich muss darüber *nachdenken*. | I need to think about it.
zusammenfassen | Kannst du das kurz *zusammenfassen*? | Can you summarise that briefly?
unterschreiben | Hier unten bitte *unterschreiben*. | Please sign down here.
retten | Du hast mir das Leben *gerettet*! | You saved my life!
stehlen | Jemand hat mein Rad *gestohlen*. | Someone stole my bike.
schreien | Du musst nicht so *schreien*. | You don't have to shout like that.
flüstern | Warum *flüsterst* du denn? | Why are you whispering?
zittern | Ihre Hände *zittern*. | Her hands are trembling.
schwitzen | Ich *schwitz* wie verrückt. | I'm sweating like crazy.
gähnen | Hör auf zu *gähnen*, das steckt an. | Stop yawning, it's catching.
möglich | Komm so schnell wie *möglich*. | Come as quickly as possible.
unmöglich | Nichts ist *unmöglich*. | Nothing is impossible.
nötig | Das ist wirklich nicht *nötig*. | That's really not necessary.
nützlich | Der Tipp war echt *nützlich*. | That tip was really useful.
nutzlos | Ohne Akku ist das Ding *nutzlos*. | Without a battery the thing is useless.
gefährlich | Ist das nicht *gefährlich*? | Isn't that dangerous?
berühmt | Irgendwann werd ich *berühmt*. | One day I'll be famous.
bekannt | Kommt dir das *bekannt* vor? | Does that seem familiar to you?
beliebt | Der Name ist gerade total *beliebt*. | The name is really popular at the moment.
verschieden | Wir sind einfach zu *verschieden*. | We're just too different.
ähnlich | Du siehst deiner Mutter echt *ähnlich*. | You really look like your mother.
gemeinsam | Wir haben viel *gemeinsam*. | We have a lot in common.
fremd | Ich bin *fremd* hier. | I'm a stranger here.
einzeln | Zahlen Sie zusammen oder *einzeln*? | Are you paying together or separately?
halb | Wir treffen uns um *halb* acht. | We're meeting at half past seven.
doppelt | Jetzt hab ich das Buch *doppelt*. | Now I have two copies of the book.
einzig | Du bist der *Einzige*, der mich versteht. | You're the only one who understands me.
weich | Das Bett ist mir zu *weich*. | The bed is too soft for me.
hart | Das war ein *harter* Tag. | That was a hard day.
glatt | Pass auf, es ist *glatt* draußen! | Careful, it's slippery outside!
rau | Deine Hände sind ganz *rau*. | Your hands are really rough.
scharf | Ist das *scharf*? | Is that spicy?
nass | Ich bin total *nass* geworden. | I got completely soaked.
trocken | Die Wäsche ist noch nicht *trocken*. | The laundry isn't dry yet.
dick | Zieh dir eine *dicke* Jacke an. | Put on a thick jacket.
dünn | Das Eis ist noch zu *dünn*. | The ice is still too thin.
breit | Das Sofa ist zu *breit* für die Tür. | The sofa is too wide for the door.
eng | Die Hose ist mir zu *eng*. | The trousers are too tight for me.
flach | Hier im Norden ist alles *flach*. | Everything is flat here in the north.
rund | Der Tisch ist *rund*. | The table is round.
spitz | Vorsicht, das Messer ist ganz *spitz*. | Careful, the knife is really pointed.
schief | Das Bild hängt *schief*. | The picture is hanging crooked.
kaputt | Mein Handy ist *kaputt*. | My phone is broken.
heil | Hauptsache, du bist *heil* angekommen. | The main thing is you got there in one piece.
roh | Das Fleisch ist innen noch *roh*. | The meat is still raw inside.
bitter | Ohne Zucker ist mir der Kaffee zu *bitter*. | Without sugar the coffee is too bitter for me.
sauer | Bist du noch *sauer* auf mich? | Are you still mad at me?
salzig | Die Suppe ist viel zu *salzig*. | The soup is far too salty.
lecker | Das war so *lecker*! | That was so delicious!
satt | Nein danke, ich bin *satt*. | No thanks, I'm full.
betrunken | Er war gestern ganz schön *betrunken*. | He was pretty drunk yesterday.
nüchtern | Bist du überhaupt noch *nüchtern*? | Are you even still sober?
wach | Bist du schon *wach*? | Are you awake yet?
blind | Auf dem Auge ist sie *blind*. | She is blind in that eye.
taub | Bist du *taub*? | Are you deaf?
deutlich | Das war jetzt aber *deutlich*. | Well, that was clear.
unklar | Mir ist noch einiges *unklar*. | A few things are still unclear to me.
s Netzwerk | Wie heißt euer *Netzwerk*? | What's your network called?
r Speicher | Mein *Speicher* ist voll. | My storage is full.
e Tastatur | Auf der *Tastatur* klemmt das E. | The E on the keyboard is stuck.
e Anwendung | Die *Anwendung* reagiert nicht mehr. | The application has stopped responding.
e App | Dafür gibt's doch bestimmt eine *App*. | There must be an app for that.
e Oberfläche | Die neue *Oberfläche* ist total unpraktisch. | The new interface is really impractical.
r Browser | Mach mal den *Browser* zu und wieder auf. | Close the browser and open it again.
e Webseite | Auf der *Webseite* steht was anderes. | It says something else on the website.
r Link | Schick mir mal den *Link*. | Send me the link.
r Server | Der *Server* ist schon wieder down. | The server is down again.
e Cloud | Die Fotos sind alle in der *Cloud*. | The photos are all in the cloud.
r Datenschutz | In Deutschland ist *Datenschutz* heilig. | In Germany data protection is sacred.
e Privatsphäre | Ein bisschen *Privatsphäre* wär nett. | A little privacy would be nice.
r Nutzer | Viele *Nutzer* finden das nervig. | Many users find that annoying.
e Anmeldung | Bei der *Anmeldung* ging was schief. | Something went wrong when registering.
r Zugang | Ich hab keinen *Zugang* mehr. | I don't have access any more.
r Fehlercode | Welcher *Fehlercode* steht da? | Which error code does it say?
s Update | Seit dem *Update* geht nichts mehr. | Nothing has worked since the update.
s Backup | Hast du ein *Backup* gemacht? | Did you make a backup?
r Akku | Mein *Akku* ist gleich leer. | My battery is about to die.
r Lautsprecher | Mach mal den *Lautsprecher* an. | Put it on speaker.
s Mikrofon | Dein *Mikrofon* ist aus! | Your microphone is off!
e Kamera | Ich lass die *Kamera* heute aus. | I'm leaving my camera off today.
r Kopfhörer | Ich hör dich nicht, ich hab *Kopfhörer* auf. | I can't hear you, I've got headphones on.
r Kommentar | Kein *Kommentar*. | No comment.
s Profil | Sein *Profil* ist total leer. | His profile is completely empty.
r Algorithmus | Der *Algorithmus* zeigt mir nur noch Katzen. | The algorithm only shows me cats now.
herunterladen | Du musst erst die App *herunterladen*. | You have to download the app first.
hochladen | Ich *lad* die Fotos morgen hoch. | I'll upload the photos tomorrow.
speichern | Hast du das auch *gespeichert*? | Did you save that too?
löschen | *Lösch* das bitte sofort! | Please delete that right away!
installieren | Ich muss das erst *installieren*. | I have to install it first.
aktualisieren | Du musst die Seite *aktualisieren*. | You have to refresh the page.
einloggen | Ich kann mich nicht *einloggen*. | I can't log in.
ausloggen | Vergiss nicht, dich *auszuloggen*. | Don't forget to log out.
kopieren | *Kopier* das einfach. | Just copy it.
einfügen | Hier kannst du den Link *einfügen*. | You can paste the link here.
drucken | Kann ich bei dir was *drucken*? | Can I print something at yours?
scannen | *Scannen* Sie einfach den Code. | Just scan the code.
verschlüsseln | Die Nachrichten sind *verschlüsselt*. | The messages are encrypted.
verknüpfen | Ich hab die beiden Konten *verknüpft*. | I've linked the two accounts.
streamen | Wo kann man den Film *streamen*? | Where can you stream the film?
digital | Bei uns ist jetzt alles *digital*. | Everything's digital here now.
drahtlos | Der Drucker geht auch *drahtlos*. | The printer works wirelessly too.
öffentlich | Ist die Party *öffentlich*? | Is the party public?
privat | Das ist mir zu *privat*. | That's too private for me.
e Zelle | Der Körper hat unglaublich viele *Zellen*. | The body has an incredible number of cells.
e Kraft | Ich hab keine *Kraft* mehr. | I have no strength left.
e Energie | Woher nimmst du die ganze *Energie*? | Where do you get all that energy from?
r Strom | Bei uns ist der *Strom* ausgefallen. | The power's gone out here.
e Spannung | Ich halt die *Spannung* nicht mehr aus. | I can't stand the suspense any longer.
e Welle | Die *Wellen* sind heute riesig. | The waves are huge today.
r Stoff | Der *Stoff* ist total weich. | The fabric is really soft.
s Element | Beim Kochen ist er in seinem *Element*. | He's in his element when he's cooking.
e Masse | Da war eine *Masse* Leute. | There were masses of people there.
e Geschwindigkeit | Bei der *Geschwindigkeit* wird mir schlecht. | At that speed I feel sick.
r Planet | Von welchem *Planeten* kommst du denn? | What planet are you from?
r Weltraum | Sie will unbedingt in den *Weltraum*. | She's desperate to go into space.
s Weltall | Im *Weltall* hört dich keiner. | Nobody can hear you in space.
e Galaxie | Wie viele *Galaxien* gibt es eigentlich? | How many galaxies are there, actually?
e Umlaufbahn | Der Satellit ist jetzt in der *Umlaufbahn*. | The satellite is in orbit now.
s Teleskop | Mit dem *Teleskop* sieht man sogar Saturn. | With the telescope you can even see Saturn.
e Atmosphäre | Die *Atmosphäre* in der Bar war super. | The atmosphere in the bar was great.
s Klima | Das *Klima* verändert sich. | The climate is changing.
r Sauerstoff | Hier drin fehlt *Sauerstoff*, mach mal auf. | There's no oxygen in here, open a window.
e Pflanze | Kannst du meine *Pflanzen* gießen? | Can you water my plants?
e Wurzel | Pass auf die *Wurzeln* auf! | Watch out for the roots!
r Stamm | Der *Stamm* ist über einen Meter dick. | The trunk is over a metre thick.
r Zweig | Der Vogel sitzt auf dem *Zweig* da. | The bird is sitting on that branch.
e Rinde | Die *Rinde* vom Brot mag ich am liebsten. | I like the crust of the bread best.
s Moor | Bleib auf dem Weg, da ist *Moor*. | Stay on the path, there's a bog there.
r Gletscher | Der *Gletscher* wird jedes Jahr kleiner. | The glacier gets smaller every year.
r Wasserfall | Sie redet wie ein *Wasserfall*. | She never stops talking.
r Vulkan | Der *Vulkan* ist noch aktiv. | The volcano is still active.
s Erdbeben | Hast du das *Erdbeben* gespürt? | Did you feel the earthquake?
r Lebensraum | Der Wald ist *Lebensraum* für viele Tiere. | The forest is a habitat for many animals.
r Artenschutz | Wegen *Artenschutz* darf man hier nicht bauen. | You can't build here because of species conservation.
e Erneuerung | Die Brücke braucht dringend eine *Erneuerung*. | The bridge urgently needs renewal.
erneuerbar | Unser Strom kommt aus *erneuerbaren* Quellen. | Our electricity comes from renewable sources.
messen | Hast du schon Fieber *gemessen*? | Have you taken your temperature yet?
berechnen | Das kann man genau *berechnen*. | That can be calculated exactly.
forschen | Sie *forscht* an einem neuen Medikament. | She's doing research on a new drug.
nachweisen | Das kann man ihm nicht *nachweisen*. | They can't prove he did it.
verschmutzen | Der Fluss ist total *verschmutzt*. | The river is completely polluted.
recyceln | Kann man das *recyceln*? | Can this be recycled?
wissenschaftlich | Das ist *wissenschaftlich* bewiesen. | That's scientifically proven.
künstlich | Das schmeckt total *künstlich*. | That tastes really artificial.
e Voraussetzung | Gute Laune ist die einzige *Voraussetzung*. | A good mood is the only requirement.
e Auswirkung | Das hat *Auswirkungen* auf uns alle. | That has an impact on all of us.
e Herausforderung | Der neue Job ist echt eine *Herausforderung*. | The new job is a real challenge.
e Fähigkeit | Das liegt an deinen *Fähigkeiten*, nicht am Glück. | That's down to your abilities, not luck.
e Eigenschaft | Geduld ist nicht meine beste *Eigenschaft*. | Patience isn't my best quality.
r Zusammenhang | Ich seh da keinen *Zusammenhang*. | I don't see any connection there.
r Zustand | Das Auto ist in einem guten *Zustand*. | The car is in good condition.
r Vorgang | Der ganze *Vorgang* dauert zehn Minuten. | The whole process takes ten minutes.
r Umgang | Sie ist gut im *Umgang* mit Kindern. | She's good with children.
e Nachhaltigkeit | Alle reden über *Nachhaltigkeit*, keiner macht was. | Everyone talks about sustainability, nobody does anything.
r Klimawandel | Der *Klimawandel* macht mir Angst. | Climate change scares me.
e Forschung | Die *Forschung* ist da schon weiter. | Research is already further along there.
r Fortschritt | Du machst echt *Fortschritte*! | You're really making progress!
e Auseinandersetzung | Es kam zu einer heftigen *Auseinandersetzung*. | There was a heated argument.
s Vorurteil | Das ist doch nur ein *Vorurteil*. | That's just a prejudice.
r Widerspruch | Das ist ein *Widerspruch* in sich. | That's a contradiction in terms.
r Vorwurf | Das sollte kein *Vorwurf* sein. | That wasn't meant as an accusation.
e Aussage | Die *Aussage* ist so nicht ganz richtig. | That statement isn't quite right as it stands.
r Standpunkt | Ich versteh deinen *Standpunkt*, aber trotzdem nein. | I understand your point of view, but still no.
berücksichtigen | Das haben wir nicht *berücksichtigt*. | We didn't take that into account.
beeinflussen | Lass dich davon nicht *beeinflussen*. | Don't let that influence you.
verursachen | Der Sturm hat viel Schaden *verursacht*. | The storm caused a lot of damage.
fördern | Die Stadt *fördert* junge Künstler. | The city supports young artists.
fordern | Sie *fordern* mehr Geld. | They're demanding more money.
ablehnen | Das Angebot konnte ich nicht *ablehnen*. | I couldn't turn the offer down.
zustimmen | Da muss ich dir *zustimmen*. | I have to agree with you there.
widersprechen | Sie *widerspricht* mir immer. | She always contradicts me.
betonen | Das Wort wird vorne *betont*. | The word is stressed at the beginning.
andeuten | Er hat so was *angedeutet*. | He hinted at something like that.
feststellen | Ich musste *feststellen*, dass alle weg waren. | I realised that everyone had gone.
herausfinden | Wie hast du das *herausgefunden*? | How did you find that out?
voraussetzen | Das hab ich einfach *vorausgesetzt*. | I just took that for granted.
durchführen | Die Kontrolle wird heute *durchgeführt*. | The inspection is being carried out today.
einschätzen | Ich kann ihn schwer *einschätzen*. | I find him hard to read.
beurteilen | Das kann ich nicht *beurteilen*. | I can't judge that.
bewältigen | Das *bewältigen* wir schon irgendwie. | We'll cope with it somehow.
erheblich | Das hat *erhebliche* Folgen. | That has considerable consequences.
umstritten | Das Thema ist ziemlich *umstritten*. | The topic is pretty controversial.
umfassend | Er hat uns *umfassend* informiert. | He informed us comprehensively.
vielfältig | Das Angebot ist wirklich *vielfältig*. | The range is really diverse.
angemessen | Findest du den Ton *angemessen*? | Do you think that tone is appropriate?
überflüssig | Der Kommentar war total *überflüssig*. | That comment was completely unnecessary.
unvermeidlich | Ein bisschen Chaos ist *unvermeidlich*. | A bit of chaos is inevitable.
oberflächlich | Unsere Gespräche bleiben immer *oberflächlich*. | Our conversations always stay superficial.
gründlich | Putz das bitte *gründlich*. | Please clean it thoroughly.
abhängig | Das ist *abhängig* vom Wetter. | That depends on the weather.
unabhängig | Ich will *unabhängig* sein. | I want to be independent.
nachvollziehbar | Deine Reaktion ist total *nachvollziehbar*. | Your reaction is completely understandable.
e Verfassung | In dieser *Verfassung* fährst du nicht Auto. | You're not driving in this state.
s Urteil | Das *Urteil* kommt erst nächste Woche. | The verdict won't come until next week.
e Abstimmung | Bei der *Abstimmung* waren alle dafür. | Everyone was in favour in the vote.
e Debatte | Die *Debatte* dreht sich im Kreis. | The debate is going round in circles.
e Schlagzeile | Morgen steht das in allen *Schlagzeilen*. | It'll be in all the headlines tomorrow.
e Quelle | Hast du dafür eine *Quelle*? | Do you have a source for that?
r Bericht | Der *Bericht* muss heute noch fertig werden. | The report has to be finished today.
e Reform | Die *Reform* kommt viel zu spät. | The reform is coming far too late.
s Bündnis | Die drei Länder haben ein *Bündnis* geschlossen. | The three countries have formed an alliance.
e Diplomatie | Hier hilft nur noch *Diplomatie*. | Only diplomacy will help here now.
r Bundestag | Wer sitzt eigentlich alles im *Bundestag*? | Who actually sits in the Bundestag?
r Bundesrat | Der *Bundesrat* muss auch noch zustimmen. | The Bundesrat has to agree as well.
r Kanzler | Der *Kanzler* hat gestern im Fernsehen geredet. | The chancellor spoke on TV yesterday.
e Opposition | Die *Opposition* ist natürlich dagegen. | The opposition is against it, of course.
e Koalition | Die *Koalition* streitet schon wieder. | The coalition is arguing again.
e Mehrheit | Die *Mehrheit* will Pizza. | The majority wants pizza.
e Minderheit | Wir sind hier in der *Minderheit*. | We're in the minority here.
r Abgeordnete | Der *Abgeordnete* wollte nichts dazu sagen. | The member of parliament didn't want to comment.
e Gleichberechtigung | Für *Gleichberechtigung* muss man immer noch kämpfen. | You still have to fight for equal rights.
e Meinungsfreiheit | *Meinungsfreiheit* heißt nicht, dass keiner widerspricht. | Freedom of speech doesn't mean nobody disagrees.
r Streik | Wegen *Streik* fährt heute kein Zug. | No trains are running today because of a strike.
e Gewerkschaft | Bist du in der *Gewerkschaft*? | Are you in the union?
e Demonstration | Am Samstag ist eine große *Demonstration*. | There's a big protest on Saturday.
r Haushalt | Wer macht bei euch den *Haushalt*? | Who does the housework at yours?
e Subvention | Ohne *Subventionen* geht der Hof pleite. | Without subsidies the farm will go bust.
r Richter | Der *Richter* hat ihm nicht geglaubt. | The judge didn't believe him.
r Zeuge | Gibt es dafür *Zeugen*? | Are there witnesses to that?
r Verdacht | Ich hab da so einen *Verdacht*. | I have a suspicion.
e Strafe | Das gibt eine saftige *Strafe*. | That'll get you a hefty fine.
e Redaktion | In der *Redaktion* ist abends noch Licht. | There's still a light on in the newsroom in the evening.
e Pressefreiheit | Ohne *Pressefreiheit* erfährt man so was nie. | Without press freedom you'd never find out things like that.
s Interview | Er gibt so gut wie nie *Interviews*. | He hardly ever gives interviews.
e Stellungnahme | Die Firma hat noch keine *Stellungnahme* abgegeben. | The company hasn't made a statement yet.
abstimmen | Lasst uns einfach *abstimmen*. | Let's just vote.
verhandeln | Über den Preis kann man *verhandeln*. | The price is negotiable.
beschließen | Wir haben *beschlossen* zu heiraten. | We've decided to get married.
anklagen | Er wurde wegen Betrugs *angeklagt*. | He was charged with fraud.
aufklären | Der Fall wurde nie *aufgeklärt*. | The case was never solved.
berichten | Alle Zeitungen *berichten* darüber. | All the papers are reporting on it.
recherchieren | Ich hab ein bisschen *recherchiert*. | I did a bit of research.
kritisieren | Du *kritisierst* mich die ganze Zeit. | You criticise me all the time.
rechtlich | Ist das *rechtlich* überhaupt erlaubt? | Is that even legally allowed?
politisch | Wir sind uns *politisch* selten einig. | We rarely agree politically.
demokratisch | Wir entscheiden das ganz *demokratisch*. | We'll decide this democratically.
verbindlich | Kannst du mir *verbindlich* zusagen? | Can you give me a firm yes?
umsetzbar | Die Idee ist gut, aber kaum *umsetzbar*. | The idea is good but hardly feasible.
e These | Das ist eine gewagte *These*. | That's a bold claim.
r Beleg | Gibt es dafür irgendeinen *Beleg*? | Is there any evidence for that?
e Schlussfolgerung | Zieh keine voreiligen *Schlussfolgerungen*. | Don't jump to conclusions.
s Argument | Okay, das ist ein gutes *Argument*. | Okay, that's a good argument.
r Einwand | Hat jemand *Einwände*? | Does anyone have any objections?
e Perspektive | Sieh es mal aus meiner *Perspektive*. | Look at it from my perspective.
r Blickwinkel | Das kommt auf den *Blickwinkel* an. | That depends on your point of view.
s Ausmaß | Das *Ausmaß* war uns nicht klar. | We weren't aware of the extent of it.
r Maßstab | Du legst an dich viel zu hohe *Maßstäbe* an. | You set far too high standards for yourself.
e Grundlage | Vertrauen ist die *Grundlage* von allem. | Trust is the basis of everything.
r Ansatz | Der *Ansatz* gefällt mir. | I like the approach.
e Herangehensweise | Wir brauchen eine andere *Herangehensweise*. | We need a different approach.
e Erkenntnis | Das war eine bittere *Erkenntnis*. | That was a bitter realisation.
e Tendenz | Die *Tendenz* geht klar nach oben. | The trend is clearly upwards.
r Wandel | Unsere Stadt ist im *Wandel*. | Our city is changing.
r Rückgang | Es gab einen deutlichen *Rückgang*. | There was a clear decline.
r Anstieg | Der *Anstieg* der Mieten ist Wahnsinn. | The rise in rents is insane.
e Wechselwirkung | Bei den Tabletten gibt es *Wechselwirkungen* mit Alkohol. | Those tablets interact with alcohol.
r Schwerpunkt | Mein *Schwerpunkt* im Studium war Geschichte. | The focus of my degree was history.
r Kontext | Ohne *Kontext* klingt das ganz anders. | Without context that sounds quite different.
e Bedingung | Okay, aber unter einer *Bedingung*. | Okay, but on one condition.
e Einschränkung | Mit kleinen *Einschränkungen* geht das. | That works, with a few small limitations.
r Bedarf | Nein danke, kein *Bedarf*. | No thanks, no need.
e Wirksamkeit | Die *Wirksamkeit* ist nicht bewiesen. | Its effectiveness hasn't been proven.
e Glaubwürdigkeit | Damit verliert er seine *Glaubwürdigkeit*. | He'll lose his credibility that way.
e Transparenz | Ich wünsch mir mehr *Transparenz*. | I'd like more transparency.
e Vielfalt | Ich lieb die *Vielfalt* in diesem Viertel. | I love the diversity in this neighbourhood.
e Komplexität | Die *Komplexität* des Themas schreckt viele ab. | The complexity of the topic puts many people off.
einräumen | Er musste *einräumen*, dass er falsch lag. | He had to admit that he was wrong.
widerlegen | Das wurde längst *widerlegt*. | That was refuted long ago.
veranschaulichen | Ein Beispiel *veranschaulicht* das am besten. | An example illustrates it best.
belegen | Kannst du das *belegen*? | Can you back that up?
untermauern | Neue Zahlen *untermauern* den Verdacht. | New figures back up the suspicion.
hervorheben | Eine Sache möchte ich *hervorheben*. | There's one thing I'd like to highlight.
erörtern | Das müssen wir in Ruhe *erörtern*. | We need to discuss that calmly and in depth.
hinterfragen | Man sollte nicht alles *hinterfragen*. | You shouldn't question everything.
ableiten | Daraus kann man keine Regel *ableiten*. | You can't derive a rule from that.
gegenüberstellen | In der Tabelle werden beide Preise *gegenübergestellt*. | The table contrasts the two prices.
schlussfolgern | Was *schlussfolgerst* du daraus? | What do you conclude from that?
bewerten | Bitte *bewerten* Sie Ihren Aufenthalt. | Please rate your stay.
einordnen | Ich kann das noch nicht richtig *einordnen*. | I can't quite place that yet.
plausibel | Das klingt eigentlich *plausibel*. | That actually sounds plausible.
differenziert | Man muss das *differenziert* sehen. | You have to take a nuanced view of it.
schlüssig | Ich bin mir noch nicht ganz *schlüssig*. | I haven't quite made up my mind yet.
tiefgreifend | Das hat unser Leben *tiefgreifend* verändert. | That changed our lives profoundly.
entscheidend | Das ist der *entscheidende* Punkt. | That's the crucial point.
wesentlich | So geht es *wesentlich* schneller. | It's considerably faster this way.
zutreffend | Bitte *Zutreffendes* ankreuzen. | Please tick where applicable.
fragwürdig | Seine Methoden sind ziemlich *fragwürdig*. | His methods are pretty questionable.
widersprüchlich | Seine Aussagen sind total *widersprüchlich*. | His statements are completely contradictory.
ausmachen | *Macht* es dir was aus, wenn ich rauche? | Do you mind if I smoke?
hinkriegen | Das *kriegen* wir schon hin. | We'll manage it.
nachvollziehen | Das kann ich gut *nachvollziehen*. | I can really relate to that.
durchsetzen | Du musst deine Idee auch *durchsetzen*. | You have to push your idea through, too.
einschränken | Ich muss mich finanziell gerade etwas *einschränken*. | I have to cut back a bit financially at the moment.
vorwerfen | Du kannst mir nichts *vorwerfen*. | You can't accuse me of anything.
ansprechen | Darf ich mal was *ansprechen*? | Can I bring something up?
bewirken | Eine kleine Geste kann viel *bewirken*. | A small gesture can achieve a lot.
gewährleisten | Wir können das leider nicht *gewährleisten*. | Unfortunately we can't guarantee that.
unterlassen | Bitte *unterlassen* Sie das. | Please refrain from doing that.
überwinden | Du musst nur deine Angst *überwinden*. | You just have to overcome your fear.
entfalten | Hier kann sie sich richtig *entfalten*. | She can really blossom here.
vereinfachen | Das würde vieles *vereinfachen*. | That would simplify a lot of things.
erschweren | Der Regen *erschwert* die Suche. | The rain is making the search harder.
beschleunigen | Kann man das irgendwie *beschleunigen*? | Can we speed that up somehow?
verlangsamen | Zu viele Tabs *verlangsamen* den Rechner. | Too many tabs slow the computer down.
aufgreifen | Ich würde deinen Punkt gern noch mal *aufgreifen*. | I'd like to come back to your point.
ausweichen | Du *weichst* meiner Frage aus. | You're dodging my question.
sich durchsetzen | Am Ende hat sie sich *durchgesetzt*. | In the end she got her way.
auslösen | Wer hat den Alarm *ausgelöst*? | Who set off the alarm?
eindämmen | Das Feuer konnte schnell *eingedämmt* werden. | The fire was quickly contained.
aufrechterhalten | Wir haben den Kontakt immer *aufrechterhalten*. | We've always kept in touch.
übersehen | Sorry, deine Nachricht hab ich *übersehen*. | Sorry, I missed your message.
unterschätzen | Ich hab dich *unterschätzt*. | I underestimated you.
überschätzen | Der Film wird total *überschätzt*. | That film is totally overrated.
verschärfen | Die Regeln wurden noch mal *verschärft*. | The rules were tightened again.
entlasten | Die neue Kollegin *entlastet* mich sehr. | The new colleague takes a lot off my plate.
belasten | Was *belastet* dich denn so? | What's weighing on you so much?
anregen | Das Buch *regt* zum Nachdenken an. | The book makes you think.
vermitteln | Ich versuch, zwischen den beiden zu *vermitteln*. | I'm trying to mediate between the two of them.
verweigern | Er hat die Antwort *verweigert*. | He refused to answer.
einwilligen | Sie hat sofort *eingewilligt*. | She consented right away.
abwägen | Das muss man gut *abwägen*. | You have to weigh that up carefully.
vorziehen | Ich *ziehe* Tee vor. | I prefer tea.
zulassen | Das kann ich nicht *zulassen*. | I can't allow that.
r Traum | Ich hatte heute Nacht einen komischen *Traum*. | I had a strange dream last night.
e Gefahr | Keine Angst, es besteht keine *Gefahr*. | Don't worry, there's no danger.
s Recht | Du hast das *Recht*, Nein zu sagen. | You have the right to say no.
e Macht | Geld ist *Macht*, sagt mein Onkel immer. | Money is power, my uncle always says.
r Versuch | Der erste *Versuch* hat leider nicht geklappt. | Unfortunately the first attempt didn't work.
`;
const MEET = Object.fromEntries(MEET_TEXT.trim().split('\n').map(l => l.split('|').map(s => s.trim())).map(([id, de, en]) => [id, [de, en]]));
