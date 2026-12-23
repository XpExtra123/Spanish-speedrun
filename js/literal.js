// What Spanish phrases literally say, and why grammar patterns work the way they do.
// LIT_PHRASES: exact phrase from js/words.js | one English gloss per Spanish word (hyphenate multi-word glosses) | short idea behind it (optional).
//   "..." and punctuation-only tokens are skipped when counting words. No *, ~, |, or = inside glosses or explanations.
// PATTERN_WHY: pattern id | concise plain-English reason Spanish works that way (where history is uncertain, say "probably").
// Loaded before js/engine.js in index.html; attaches .why onto PATTERNS (and PAT when already defined).

const LIT_PHRASES = `
muchas gracias|many thanks
por favor|by favor|Originally a polite appeal for someone's kindness.
de nada|of nothing|As in "it is made of nothing", so no debt owed.
con permiso|with permission|You ask permission before stepping past or leaving a table.
lo siento|it I-feel|Literally "I feel it" (your trouble), with neuter lo.
mucho gusto|much pleasure|Short for "it is a great pleasure to meet you".
me llamo ...|myself I-call|No word for "name": you literally call yourself X.
¿cómo te llamas?|how yourself you-call|Literally "how do you call yourself?" (tú).
¿cómo se llama?|how yourself you-call|Uses formal se with third-person llama (usted).
soy de ...|I-am from
no entiendo|not I-understand|Spanish drops the subject pronoun and puts no right before the verb.
¿hablas inglés?|you-speak English|Spanish needs no "do"; just lift your voice at the end.
más despacio, por favor|more slowly by favor|Despacio comes from de + espacio (with space to breathe).
otra vez, por favor|another time by favor|Otro never takes "un" in front of it.
¿qué significa eso?|what means that
¿cómo se dice ...?|how itself says|Impersonal se: "how is it said?" instead of "how do you say?"
está bien|it-is well|Uses estar because being fine is a state or agreement.
tal vez|such time|Short for "on such a chance/occasion".
sin problema|without problem
no importa|not it-matters
con gusto|with pleasure|Warm Latin American reply to thanks: done gladly.
buen provecho|good benefit|Shortened bueno before masculine provecho: may the meal do you good.
buena suerte|good luck
por (matemáticas)|by mathematics|Multiplication frames "times" as "by".
dividido entre|divided among
igual a|equal to
buenos días|good days|Plural to wish well across the whole morning; día is masculine.
buenas tardes|good afternoons|Plural greeting covers the afternoon.
buenas noches|good nights|Plural covers both arrival in the evening and saying goodnight.
¿cómo estás?|how you-are|Uses estar because it asks about your state right now.
¿cómo está?|how you-are|Formal usted uses the third-person verb está.
muy bien|very well
más o menos|more or less
todo bien|all good
¿y tú?|and you
¿y usted?|and you|Usted grew out of "vuestra merced" (your grace).
hasta luego|until later
hasta pronto|until soon
hasta mañana|until tomorrow
nos vemos|each-other we-see|Reciprocal nos plus present tense for a future plan.
que te vaya bien|that to-you it-may-go well|A wish using the subjunctive vaya, with "I hope" left unspoken.
feliz cumpleaños|happy completes-years|Cumplir (to fulfill) + años (years): the day you complete another year.
buen viaje|good trip|Bueno trims to buen before masculine singular viaje.
buen fin de semana|good end of week
un placer|a pleasure
a la orden|at the order|Warm LatAm reply meaning "ready to help whatever you ask".
pase adelante|pass forward|Polite usted command inviting someone inside.
espera un momento|wait a moment
un momento, por favor|one moment by favor
ahora mismo|now same|Mismo sharpens "now" into "right this instant".
pasado mañana|passed tomorrow|The day past tomorrow.
hace poco|it-makes little|Time elapsed uses hacer: "it makes a short while".
dentro de|inside of
a tiempo|to time|Arriving right to the moment.
en punto|in point|Literally "on the dot" of the hour.
toda la vida|all the life
a la derecha|to the right|Short for "to the right hand" (mano), so feminine la.
a la izquierda|to the left|Left side takes feminine la for the implied hand.
República Dominicana|Republic Dominican|Adjectives follow the noun in Spanish names.
Puerto Rico|Port Rich
El Salvador|The Savior
Costa Rica|Coast Rich
Estados Unidos|States United
hacer calor|to-make heat|Weather treats heat as something the sky makes, not is.
hacer frío|to-make cold|Weather makes cold; a person "has" cold.
hacer sol|to-make sun
hacer viento|to-make wind
¿de dónde?|of where|Spanish puts the preposition in front instead of stranding it at the end.
¿por qué?|for what|Two words with a tilde ask the cause; one word (porque) answers it.
¿para qué?|for what|Para asks the forward goal or purpose, not the cause.
¿a qué hora?|at what hour
¿qué hora es?|what hour is|Always singular "¿qué hora es?" even when the answer is plural.
¿cuántos años tienes?|how-many years you-have|Age is something you possess with tener, never something you are.
¿qué tal?|what such|Short for "¿qué tal te va?": how are things going?
¿de quién?|of whom|Spanish has no apostrophe-s, so "whose" is "of whom".
¿en serio?|in serious
¿me puedes ayudar?|to-me you-can to-help
¿dónde está el baño?|where is the bathroom|Locations always use estar.
¿cuánto cuesta?|how-much it-costs
¿tienes tiempo?|you-have time
¿qué pasa?|what passes|Pasar means to pass by and also to happen.
¿estás seguro?|you-are sure|Certainty is a state, so estar (ser seguro means safe/reliable).
¿cómo llego a ...?|how I-arrive to
¿puedo pasar?|I-can to-pass|Literally "may I step through?"
salir de casa|to-exit of house|No article before casa when talking about home.
llegar a casa|to-arrive to home
llamar por teléfono|to-call by phone|Por marks the channel or medium you use.
mandar un mensaje|to-send a message
sacar fotos|to-take-out photos|Sacar means pulling an image out of the moment; LatAm also says tomar fotos.
sacar la basura|to-take-out the trash
hacer compras|to-make purchases
esperar el bus|to-wait-for the bus|Esperar already carries "for" inside it; never add por.
¿me trae un café, por favor?|to-me you-bring a coffee by favor|Polite usted request phrased as a question.
la cuenta, por favor|the count by favor|Cuenta means both count and bill, like English reckoning.
¿aceptan tarjeta?|they-accept card|Plural verb addresses the staff as ustedes.
solo efectivo|only cash|Efectivo is money that is effective and real right in your hand.
para llevar|for to-carry|Purpose takes para + infinitive: food meant to be carried away.
para comer aquí|for to-eat here
¿qué recomienda?|what you-recommend
soy alérgico a ...|I-am allergic to
no como carne|not I-eat meat
sin hielo|without ice
con agua mineral|with water mineral
un vaso de agua|a glass of water
¿tiene mesa libre?|you-have table free|Spanish often drops un/una with tener in simple yes/no questions.
un tinto, por favor|a dyed-one by favor|In Colombia tinto means small black coffee (from dark color); elsewhere vino tinto is red wine.
un café con leche|a coffee with milk
¿algo más?|something more
nada más, gracias|nothing more thanks
estoy perdido|I-am lost
necesito un taxi|I-need a taxi
llame a la policía|call to the police|Personal a tags a specific person or human group as direct object.
necesito un doctor|I-need a doctor
me duele aquí|to-me it-hurts here|The pain hurts "to me", like gustar.
¿hay wifi?|there-is wifi|Hay asks about existence, never location of a specific thing.
¿cuál es la contraseña?|which is the password|Before "is", Spanish picks cuál (not qué) to ask for one specific name or value.
¿me puede repetir?|to-me you-can to-repeat
no hay problema|not there-is problem
un segundo|one second
dame un minuto|give-me one minute|Pronoun glues onto affirmative command da + me.
qué rico|how rich|In Latin America rico means delicious for food, not just wealthy.
está buenísimo|it-is super-good|Estar praises the taste right now; -ísimo means extraordinarily.
todo está bien|all is well
¿todo claro?|all clear
nos toca esperar|to-us it-touches to-wait|Tocar means "to fall to someone's turn": waiting falls to us.
qué lástima|what pity
ciento uno|hundred one|Exact 100 is cien; 101–199 use ciento with no "y".
ciento cincuenta|hundred fifty
dos mil|two thousand|Mil never takes a plural -s in exact numbers.
diez mil|ten thousand
cien mil|hundred thousand|Cien shortens before mil.
tener miedo|to-have fear|You possess fear like an object rather than being afraid.
tener hambre|to-have hunger|Hunger is a feminine noun, so "very hungry" is mucha hambre.
tener sed|to-have thirst
tener sueño|to-have sleepiness|Literally "to have sleep/dream".
tener frío|to-have cold|People "have" cold; rooms and weather "make" cold.
tener calor|to-have heat
tener prisa|to-have hurry
tener razón|to-have reason|Being right is literally having reason on your side.
estar de acuerdo|to-be of agreement
¿qué onda?|what wave|Mexican greeting asking what vibe or wavelength you are on.
¿qué más?|what more|Short for "what else is new?" — everyday Colombian/Andean hello.
¿qué hubo?|what was-there|Often shortened to quiubo in speech: what went down?
¿qué tal todo?|what such all
¿todo bien?|all good
¿cómo andas?|how you-walk|Andar (to walk around) doubles as "to be doing" in casual LatAm.
¡tanto tiempo!|so-much time|Short for "it has been so much time since we met".
¿cómo te ha ido?|how to-you it-has gone|Life goes to you (indirect te), using the past participle of ir.
bien, ahí vamos|well there we-go|Classic gentle shrug meaning hanging in there.
todo tranquilo|all calm
nada nuevo|nothing new
¿y vos?|and you|Voseo pronoun used in Argentina, Uruguay, Central America and parts of Colombia.
¿qué cuentas?|what you-tell|Contar means both to count and to recount news.
nos hablamos|each-other we-speak|Reciprocal present tense doing duty for the future.
ahí te aviso|there to-you I-notify|Ahí softens the promise into "I will let you know around then".
te escribo luego|to-you I-write later
hablamos pronto|we-speak soon
un abrazo|a hug|Standard warm closing in LatAm texts and emails.
cuídate mucho|care-for-yourself much|Affirmative tú command of cuidarse.
pásala bien|pass-it well|La refers vaguely to the time or occasion (Spain says pásalo).
¡qué gusto verte!|what pleasure to-see-you
¡qué milagro!|what miracle|Playful LatAm line for someone you have not seen in ages.
ya llegué|already I-arrived|Ya signals a completed shift: I am here now.
ya me voy|already myself I-go|Irse means to leave; ya adds "alright, heading out now".
ahí nos vidrios|there each-other we-glasses|Playful Mexican pun swapping "vemos" (we see) for "vidrios" (glass panes).
¡nos vemos al rato!|each-other we-see at-the while|Un rato means a little while, not a rat.
¡buen día!|good day|Singular daytime greeting especially common in Argentina and Uruguay.
¿qué hubo pues?|what was-there then|Warm Paisa/Colombian greeting tacking on pues.
¡hola, che!|hello hey|Che is the classic Rioplatense attention-getter, probably of Italian or Guarani/Spanish origin.
¡habla causa!|speak cause|Peruvian friendly greeting; causa comes from classic limeño camaraderie and the potato dish.
ganar dinero|to-win money|Ganar covers both winning and earning wages.
pedir un permiso|to-ask-for a permission
enviar un archivo|to-send a file
meter un gol|to-put-in a goal|Meter means to stick/put inside, like the ball into the net.
perder el vuelo|to-lose the flight|Perder means both to lose and to miss transport.
hacer fila|to-make line|Standing in line is building the row yourself.
cambiar dinero|to-change money
pedir ayuda|to-ask-for help|Pedir asks FOR something (preguntar asks a question).
pedir prestado|to-ask-for lent|Literally "to ask for it lent to you".
deber dinero|to-owe money|Deber means to owe a debt or a moral duty ("should").
sin embargo|without obstacle|Embargo originally meant a blockage; "without hindrance" gives "however".
mientras tanto|while so-much
por consiguiente|by consequent
así que|so that|Literally "in this way that".
por lo tanto|for the so-much|Neuter lo turns tanto into "that which amounts to so much".
por eso|for that|Neuter eso points at the whole previous fact.
en cambio|in exchange|Sets up the flip side of the coin.
en realidad|in reality|The true Spanish way to say "actually" (actualmente means "currently").
en lugar de|in place of
a pesar de|to grief of|Pesar means weight or sorrow: despite the weight of it.
gracias a|thanks to
por culpa de|by fault of|Only for blaming negative outcomes.
alrededor de|to-the-around of|Fused from a + el + rededor (circle around).
detrás de|behind of
delante de|in-front of
encima de|on-top of|From en + cima (summit/peak).
debajo de|underneath of|From de + bajo (low).
al lado de|at-the side of
a través de|to crosswise of|Través comes from crossing diagonally across something.
hasta que|until that
desde que|since that
para que|for that|Always triggers subjunctive because the goal is not yet reality.
con tal de que|with such of that|Sets a condition, so always takes subjunctive.
en cuanto|in how-much|Literally "in as much time as" — as soon as.
incluso si|even if
o sea|or be-it|Literally "or let it be", using the subjunctive of ser to rephrase.
es decir|it-is to-say
en fin|in end
quedarse dormido|to-stay asleep|Literally "to remain fallen-asleep": drifting off past your alarm.
lavarse la cara|to-wash-oneself the face|Reflexive verb drops "my/your" and uses plain "la".
cambiarse de ropa|to-change-oneself of clothes
acordarse de|to-remind-oneself of|Literally "to bring back to heart" (Latin cor).
olvidarse de|to-forget-oneself of|Reflexive version always pairs with de.
fijarse en|to-fix-oneself in|You fix your attention right onto a detail.
darse cuenta de|to-give-oneself account of|Literally "to hand yourself an account of something": to realize.
bajo de estatura|low of stature
bien vestido|well dressed
tender la cama|to-stretch the bed|In much of LatAm you stretch the sheets tight instead of "making" the bed.
doblar la ropa|to-fold the clothes
regar las plantas|to-water the plants
lavar los trastes|to-wash the dishes|Mexican/Central American term for dishes and kitchenware.
pensar en|to-think in|Spanish thoughts sit "in" their topic rather than "about" it.
pensar de|to-think of|Only used to ask an opinion of someone or something.
soñar con|to-dream with|In Spanish you dream WITH what visits your sleep.
contar con|to-count with|You count on someone by having them "with" you.
depender de|to-depend of|Literally "to hang down from" (Latin pendere).
consistir en|to-consist in
insistir en|to-insist in
confiar en|to-trust in
dudar de|to-doubt of
enamorarse de|to-fall-in-love of|Amor sits inside en-amor-arse, linked with de.
casarse con|to-house-oneself with|From casa (house): setting up a house together.
divorciarse de|to-divorce-oneself of
pelearse con|to-fight-oneself with
llevarse bien con|to-carry-oneself well with|How you carry yourself alongside someone.
parecerse a|to-resemble-oneself to
acercarse a|to-near-oneself to|From cerca (near).
alejarse de|to-distance-oneself from|From lejos (far).
entrar en|to-enter in
salir de|to-exit of
volver a|to-return to|Means doing an action again by literally returning to it.
dejar de|to-leave of|Stepping away from doing something means stopping it.
acabar de|to-finish of|Just finished doing it right now.
tratar de|to-try of
aprender a|to-learn to
enseñar a|to-teach to|Literally "to show signs toward".
empezar a|to-begin to
ayudar a|to-help to
negarse a|to-deny-oneself to|Refusing to do something.
atreverse a|to-dare-oneself to
quedarse en|to-stay in
preguntar por|to-ask for|Asks for news about someone, or asks for them at the door.
esperar a|to-wait-for to|Uses personal a when waiting for a specific person.
a menudo|to small|Menudo meant tiny and frequent, like little drops adding up.
de vez en cuando|of time in when
casi nunca|almost never
casi siempre|almost always
a veces|at times
todo el tiempo|all the time
a cada rato|at every while
todos los días|all the days|Plural article replaces English "every".
una vez al mes|one time to-the month|Al distributes frequency: once to the month.
dos veces por semana|two times per week
de repente|of sudden|Repente comes from Latin meaning unexpected/sudden.
poco a poco|little to little
de inmediato|of immediate
al mismo tiempo|at-the same time
de verdad|of truth
en serio|in serious
en voz alta|in voice high|High voice means speaking aloud.
en voz baja|in voice low
en silencio|in silence
sin querer|without wanting|Spanish's cleanest way to say "by accident".
a propósito|to purpose|Also starts phrases meaning "by the way".
con cuidado|with care
por casualidad|by coincidence|False friend trap: casualidad is coincidence, not casualness.
en general|in general
por lo menos|by the least|Neuter lo turns menos into "the least amount".
de hecho|of fact|True Spanish for "actually / in fact".
al final|at-the end
al principio|at-the beginning
de nuevo|of new
¿qué haces?|what you-do
aquí nomás|here no-more|Nomás fuses "no más" into a warm Andean/Mexican softener meaning "just".
al rato|at-the while|In Mexican casual speech this means "later today", not "in a second".
ahí voy|there I-go|Spanish says "there I go" where English says "I am coming".
ya voy|already I-go|Already on the move.
ya estoy aquí|already I-am here
espérame tantito|wait-for-me tiny-bit|Tantito is a warm diminutive of tanto (so much).
ya casi llego|already almost I-arrive|Present tense makes arrival feel imminent.
me avisas|to-me you-notify|Statement tone works as a warm casual request.
me marcas|to-me you-dial|Marcar (to dial numbers) means "call me" in Mexico and Central America.
manda audio|send audio
te marco ahorita|to-you I-dial right-now|Ahorita is wonderfully elastic: could be 1 minute or 30!
qué flojera|what looseness|Flojera is laxness or slackness — pure Mexican/LatAm for "can't be bothered".
no manches|not you-stain|Polite substitute for a stronger Mexican swear (literally "don't stain!").
¡qué padre!|what father|Mexican slang for "awesome"; probably from praising someone as a real boss/dad.
está bueno|it-is good|Colombian/Andean OK meaning sounds good.
listo pues|ready then
suerte con eso|luck with that
te extraño|you I-miss|In LatAm extrañar means to miss someone (literally to feel them as foreign/absent).
dulces sueños|sweet dreams
me dormí|myself I-slept|Reflexive dormirse means "fell asleep" (not just "slept").
perdón por responder tarde|pardon for to-respond late|Prepositions always take infinitive (responder), never -ndo.
t amo|I-love-you (short)|Text shorthand for "te amo".
d nada|of nothing|Text shorthand for "de nada".
hsta luego|until later|Text shorthand dropping the vowel in "hasta".
ntp todo bn|do-not-worry all good|Text shorthand for "no te preocupes, todo bien".
mi amor|my love
mi vida|my life
mi rey|my king
me encantas|to-me you-enchant|You cast a spell on me (subject is you, receiver is me).
me gustas mucho|to-me you-please much|For a person, gustar usually means romantic liking.
pienso en ti|I-think in you|Thoughts rest "in" the person you love.
no puedo dejar de pensar en ti|not I-can to-leave of to-think in you|Dejar de + infinitive means to stop doing something.
tienes una sonrisa preciosa|you-have a smile precious
me haces reír|me you-make to-laugh
eres mi persona favorita|you-are my person favorite
¿salimos este finde?|we-go-out this week-end|Finde clips "fin de semana" into one cozy word.
te invito un café|you I-invite a coffee|Invitar means "my treat, I am buying".
¿cuándo te vuelvo a ver?|when you I-return to to-see|Volver a + infinitive replaces "again".
me muero por verte|myself I-die for to-see-you
me vuelves loco|me you-turn crazy|Volverse marks a drastic transformation.
qué suerte tenerte|what luck to-have-you
te quiero un montón|you I-want a pile|Un montón literally means a huge heap or mound.
un besito|a little-kiss|Diminutive -ito adds affection.
mándame una foto|send-me a photo|Affirmative command glues pronoun on the end and gains a tilde.
eres un encanto|you-are a charm
contigo todo es mejor|with-you all is better|Con + ti always fuses into contigo.
qué bonito coincidir contigo|how pretty to-coincide with-you|Coincidir captures the sweet luck of crossing paths in life.
te ves increíble|yourself you-see incredible|Verse means "to look / appear" from outside.
buena onda|good wave|Riding on a good wavelength means friendly and cool.
mala onda|bad wave
qué pena|what grief|In Colombia, Mexico and Ecuador pena means embarrassment or polite sorry, not sorrow.
¡no puede ser!|not it-can to-be
¡uy, qué susto!|oh what fright
¡qué barbaridad!|what barbarity|Used playfully for anything wild or unbelievable.
ni modo|not-even way|Not even one way left: oh well, nothing to do about it.
al tiro|to-the shot|Chilean favorite meaning instantly, sharp as a starting pistol.
de una|of one|Colombian/Andean green light: in one go, count me in.
de ley|of law|By law, so guaranteed for sure.
re bien|super well|Rioplatense intensifier re- boosts any adjective or adverb.
súper bien|super well
me vale|to-me it-is-worth|Short for "me vale madres / me vale gorro" — it matters nothing to me.
no te pases|not yourself you-pass|Do not step past the line.
estás loco|you-are crazy|Estar loco can be playful surprise; ser loco sounds permanent.
qué pereza|what laziness
qué fiaca|what laziness|Rioplatense word probably from Italian fiacca (slackness, fatigue).
brindar por|to-toast for|From drinking "I bring it to you" (Germanic root via military toast).
pasarse de copas|to-pass-oneself of glasses|Going past your limit of glasses.
ir de fiesta|to-go of party
transmitir en vivo|to-broadcast in live
mudarse de barrio|to-move-oneself of neighborhood|Mudarse is changing homes (moverse is just moving your body).
construir un edificio|to-construct a building
compartir piso|to-share floor|Piso means apartment in Spain (LatAm says depto/apartamento).
cruzar la calle|to-cross the street
arreglar la casa|to-arrange the house
investigar en línea|to-investigate in line
sacar buena nota|to-pull good grade|Sacar covers withdrawing money, taking photos and earning grades.
dar la vuelta|to-give the turn
echar gasolina|to-throw gasoline|Echar is an all-purpose action verb for pouring, tossing or putting in.
alquilar un carro|to-rent a car
ponerse en forma|to-put-oneself in shape
bajar de peso|to-go-down of weight
subir de peso|to-go-up of weight
respirar hondo|to-breathe deep
cuidar la salud|to-care-for the health
salir con alguien|to-go-out with someone
terminar con alguien|to-end with someone
pedir la mano|to-ask-for the hand
llevarse mal|to-carry-oneself badly
apoyar incondicionalmente|to-support unconditionally
bueno pues|well then
a ver|to see|Short for "let us go to see": well, let's check.
la verdad|the truth
la neta|the net|Mexican slang for pure truth; neta means net/pure weight after deductions.
en serio que|in serious that
¿te imaginas?|yourself you-imagine
es que|it-is that|The universal soft excuse opener across Latin America.
resulta que|it-results that
pasa que|it-happens that
o sea que|or be-it that
por cierto|by certain|Interestingly turned into "by the way".
a propósito de|to purpose of
volviendo al tema|returning to-the topic
en pocas palabras|in few words
al fin y al cabo|at-the end and at-the tail|Cabo is the stub end (of a rope or candle): when it all burns down.
ni hablar|not-even to-speak|Not even worth discussing: forget it!
qué va|what it-goes|Dismissive "no way, come on!"
menos mal|less bad|Thank goodness things were less bad than they could have been.
por suerte|by luck
por desgracia|by disgrace|Desgracia means misfortune, not necessarily shame.
claro que sí|clear that yes
claro que no|clear that no
¿sabes qué?|you-know what
¿me entiendes?|me you-understand
hacer un trámite|to-make a formality|Trámite covers every form, stamp and errand of bureaucracy.
firmar un contrato|to-sign a contract
retirar dinero|to-pull-back money
presentar documentos|to-present documents
no tener ni idea|not to-have not-even idea
dar igual|to-give equal|Gives the same result either way.
valer la pena|to-be-worth the pain|Pena here is trouble or effort: worth going through the trouble.
hacer caso|to-make case|Paying mind or obeying by treating someone's words as a serious case.
darse por vencido|to-give-oneself for defeated
meter la pata|to-stick-in the paw|Pata is an animal's leg/paw: blundering clumsily right into a mess.
tomar el pelo|to-take the hair|Playfully tugging someone's hair to tease them.
dar en el clavo|to-hit on the nail|Exact strike right on top of the nail head.
estar en las nubes|to-be in the clouds
costar un ojo de la cara|to-cost an eye of the face|Even steeper than an arm and a leg.
no hay mal que por bien no venga|not there-is bad that for good not may-come|Old proverb: no misfortune arrives without some good hidden inside.
más vale tarde que nunca|more it-is-worth late than never
echar una mano|to-throw a hand
romper el hielo|to-break the ice
cruzar los dedos|to-cross the fingers
perder la cabeza|to-lose the head
quedarse de piedra|to-stay of stone|So shocked you freeze solid like a statue.
ir al grano|to-go to-the grain|Stripping away chaff to get straight to the kernel.
dar la cara|to-give the face|Showing your face instead of hiding when blame comes.
lavarse las manos|to-wash-oneself the hands|Biblical image of disowning responsibility.
tener mala suerte|to-have bad luck
pasarla bien|to-pass-it well|La stands for a vague time or moment (pasarla is the LatAm default).
pasarla mal|to-pass-it badly
estar sin un peso|to-be without a peso
hacerse el loco|to-make-oneself the crazy-one|Pretending to be clueless to dodge trouble.
cambiar de tema|to-change of topic
venir al caso|to-come to-the case|Fits right into the matter at hand.
salir sobrando|to-come-out being-left-over|Ending up superfluous, not needed at all.
hacer falta|to-make lack|Something "makes an absence", so it is missing or needed.
echarle ganas|to-throw-to-it desires|Huge LatAm cheer: throw your whole heart and energy into it.
estar harto|to-be stuffed|Originally "full past eating": totally fed up.
quitarse un peso de encima|to-remove-oneself a weight from on-top
dormir como un tronco|to-sleep like a log
matar dos pájaros de un tiro|to-kill two birds of one shot
negociar el salario|to-negotiate the salary
cumplir metas|to-fulfill goals
despedir a alguien|to-dismiss to someone|Personal a tags a specific human direct object.
más ... que|more than|Uses de (not que) before numbers.
menos ... que|less than
tan ... como|so as|Invariable tan pairs with adjectives and adverbs.
tanto ... como|as-much as|Agrees with nouns (tanta agua, tantos libros).
mejor que|better than
peor que|worse than
mayor que|greater than|Also older in age.
menor que|smaller than|Also younger in age.
igual de|equal of
distinto de|distinct from
parecido a|resembling to
semejante a|similar to
opuesto a|opposite to
mientras que|while that
a diferencia de|to difference of
en comparación con|in comparison with
tanto como|as-much as
ni ... ni|neither nor
ya sea ... o|already be-it or|Subjunctive sea leaves both options open.
por un lado|by one side
por otro lado|by other side
al contrario|to-the contrary
en contraste|in contrast
de igual manera|of equal manner
del mismo modo|of-the same way
más bien|more well|Softens a correction: "rather / more accurately".
sobre todo|above all
en particular|in particular
ponerse nervioso|to-put-oneself nervous|Sudden temporary emotion uses ponerse.
convertirse en|to-convert-oneself in|Deep transformation into a noun.
llegar a ser|to-arrive to to-be|Slow climb of effort ending in becoming something.
acostumbrarse a|to-accustom-oneself to
transformar en|to-transform in
qué onda güey|what wave ox|Mexican classic; güey came from buey (ox), softened into friendly "dude".
qué oso|what bear|Mexican teen slang for "how embarrassing" (origin uncertain, possibly from oso polar/clumsy bear).
al chile|to-the chili|Raw and spicy like a fresh chili pepper: blunt truth.
pasarse de lanza|to-pass-oneself of lance|Mexican slang: going way past fair play (lanza once meant sharp trick or knife).
echar desmadre|to-throw un-mothering|Wild Mexican slang for chaos or crazy partying (literally wrecking order).
andar crudo|to-walk raw|In Mexico, feeling hungover is walking around "raw" and scraped bare.
ni al caso|not-even to-the case|Doesn't even touch the topic.
estar cañón|to-be cannon|Mexican word for tough or intimidating, big as a cannon.
me late|to-me it-beats|Your heart literally beats a yes to the plan!
¿qué tranza?|what scam|Mexican playful street greeting (from transa/tranza, deal or hustle).
de una vez|of one time|Get it over with right now in one go.
qué pena con usted|what grief with you|Peak Colombian politeness when apologizing or excusing yourself.
mamar gallo|to-suck rooster|Colombian idiom for joking around or slacking; probably tied to teasing/cockfighting banter.
¡no sea sapo!|not you-be toad|In Colombia a sapo (toad) is a snitch with a big croaking mouth.
estar tragado|to-be swallowed|Colombian idiom: so smitten you have been swallowed whole by love.
ir de rumba|to-go of rumba|Rumba means partying anywhere in Colombia and Venezuela.
camellarle duro|to-camel-to-it hard|Colombian slang camellar (work hard like a pack camel).
¿cierto que sí?|certain that yes
ágale pues|do-to-it then|Common casual spelling of "¡hágale pues!" — Colombian green light to go ahead.
dar papaya|to-give papaya|Famous Colombian wisdom: leaving a ripe papaya out invites someone to snatch it.
cebar mate|to-prime mate|Cebar originally meant feeding/stoking (like a fire or trap): keeping the mate hot and flowing.
estar al pedo|to-be at-the fart|Earthy Rioplatense slang for loafing with zero to do.
bajar un cambio|to-lower a gear|Car metaphor: downshift so you slow down and chill out.
qué bajón|what big-drop|Augmentative -ón turns bajar (drop) into a heavy bummer.
vos tenés|you have|Voseo keeps stress on -és, so no boot diphthong (tú tienes vs vos tenés).
vos sabés|you know
vení acá|come here|Voseo affirmative command drops -r and stresses the last vowel.
¿qué bolá?|what ball|Cuban greeting asking what's rolling around today.
¿qué lo qué?|what the what|Dominican brisk greeting often compressed to klk.
a todo dar|to all giving|Giving it everything at full throttle: top-notch.
china dulce|China sweet|Caribbean word for sweet orange, brought to the Americas from China long ago.
bájale dos|lower-to-it two|Drop it down two notches on the dial.
estar encendío|to-be lit|Caribbean spoken clipping of encendido (dropping -d- between vowels).
estar asado|to-be roasted|Roasted with rage (in Argentina asado is barbecue; in Chile/Peru estar asado is furious!).
redactar una nota|to-draft a note
evidente a simple vista|evident to simple sight
carecer de|to-lack of
prescindir de|to-do-without of|From Latin cutting away before you need it.
aprovecharse de|to-take-profit-of of
deshacerse de|to-unmake-oneself of|Literally un-do yourself from something.
arrepentirse de|to-repent-oneself of
avergonzarse de|to-ashame-oneself of
enterarse de|to-inform-oneself of|Enterarse originally meant making yourself whole (entero) on the facts.
encargarse de|to-take-charge-of of
abstenerse de|to-hold-back-oneself of
basarse en|to-base-oneself in
tornarse en|to-turn-oneself in
influir en|to-influence in|Spanish puts influence "in" someone, not "on".
tardar en|to-delay in
empeñarse en|to-pledge-oneself in|Empeñar also means to pawn: putting everything on the line stubbornly.
traducirse en|to-translate-oneself in
optar por|to-opt for
preocuparse por|to-pre-occupy-oneself for
interesarse por|to-interest-oneself for
luchar por|to-fight for
velar por|to-keep-vigil for|From vela (candle/watch): staying awake watching over someone.
abogar por|to-advocate for|Shares its root with abogado (lawyer, literally called to one's side).
aspirar a|to-aspire to
dedicarse a|to-dedicate-oneself to
exponerse a|to-expose-oneself to
limitarse a|to-limit-oneself to
oponerse a|to-oppose-oneself to
renunciar a|to-renounce to
acostumbrar a|to-accustom to
resignarse a|to-resign-oneself to
comprometerse a|to-commit-oneself to
coincidir con|to-coincide with
conformarse con|to-conform-oneself with|Not conform to rules — in Spanish it means settling for what you get.
en boca cerrada no entran moscas|in mouth closed not enter flies|A shut mouth keeps both bugs and trouble out.
camarón que se duerme se lo lleva la corriente|shrimp that itself falls-asleep itself it carries the current|Iconic LatAm warning: drift off for a second and the tide sweeps you away.
a caballo regalado no se le mira el diente|to horse gifted not itself to-him looks-at the tooth|Horse teeth reveal age; checking a gift's value is rude.
el que mucho abarca poco aprieta|he who much embraces little squeezes|Try to hug too much at once and you hold nothing tight.
más vale pájaro en mano que ciento volando|more is-worth bird in hand than hundred flying|One guaranteed thing beats a hundred chasing dreams.
no hay peor ciego que el que no quiere ver|not there-is worse blind-person than he who not wants to-see
dime con quién andas y te diré quién eres|tell-me with whom you-walk and to-you I-will-tell who you-are
en casa de herrero, cuchillo de palo|in house of blacksmith knife of wood|The ironsmith has every iron tool except a decent knife at home.
cría fama y échate a dormir|raise fame and throw-yourself to to-sleep|A reputation runs ahead of you long after you stop trying.
del dicho al hecho hay mucho trecho|from-the said to-the done there-is much stretch|Notice the crisp rhyme: dicho, hecho, trecho.
a quien madruga, Dios le ayuda|to whom rises-early God to-him helps|Madrugar means waking before sunrise.
al mal tiempo, buena cara|to-the bad weather good face
ojos que no ven, corazón que no siente|eyes that not see heart that not feels
no es oro todo lo que reluce|not is gold all that which glitters
agua que no has de beber, déjala correr|water that not you-have to to-drink leave-it to-run|Leave what is not meant for you alone to flow past.
a falta de pan, buenas son tortas|to lack of bread good are flatbreads|When fancy bread is gone, humble cakes do just fine.
el hábito no hace al monje|the robe not makes to-the monk|A monk's cloth habit does not make the soul underneath.
dar gato por liebre|to-give cat for hare|Classic market fraud: selling cheap cat meat as prized wild hare.
buscarle tres pies al gato|to-look-for-it three feet to-the cat|Inventing problems where none exist (cats obviously have four feet; older variant says cinco!).
estar entre la espada y la pared|to-be between the sword and the wall|Pinned against stone with a blade at your chest.
tirar la toalla|to-throw the towel|Boxing image of a corner tossing the towel to concede.
irse por las ramas|to-go-oneself through the branches|Wandering through leaves instead of grabbing the trunk.
hacer la vista gorda|to-make the sight fat|Letting your gaze blur thick and clumsy so you pretend not to see.
poner los puntos sobre las íes|to-put the dots over the i's
no tener pelos en la lengua|not to-have hairs on the tongue|Nothing muffles the blunt truth coming out of their mouth.
quedar como anillo al dedo|to-fit like ring to-the finger
salirse con la suya|to-get-out-oneself with the own-one|Walking away holding your own plan (suya implies voluntad or intention).
ser pan comido|to-be bread eaten|So easy it is practically already chewed and swallowed.
dormir en los laureles|to-sleep on the laurels|Resting on old victory wreaths (laurel crowns) instead of moving forward.
tirar la casa por la ventana|to-throw the house through the window|Lavish spending, supposedly from lottery winners tossing old furniture out to buy new.
volver a las andadas|to-return to the walked-steps|Slipping right back onto old worn paths of bad habits.
sacar los trapitos al sol|to-pull-out the little-rags to-the sun|Hanging private laundry outside for the whole street to see.
asistir a|to-attend to|False friend: asistir means to attend an event, not to help (ayudar).
llamar para atrás|to-call for back|Spanglish calque of English "call back"; prefer devolver la llamada.
rentar un carro|to-rent a car|Widely used in Mexico and Puerto Rico; elsewhere alquilar un carro.
estimado señor|esteemed sir
a quien corresponda|to whom it-may-correspond|Uses subjunctive because the reader is unknown.
de mi consideración|of my consideration|Formal salutation offering respect.
le escribo para|to-you I-write for
por medio de la presente|by means of the present|La presente means the present letter or message (carta left implied).
adjunto le envío|attached to-you I-send
quedo a su disposición|I-remain at your disposal
sin más por el momento|without more for the moment
le agradezco de antemano|to-you I-thank of beforehand
reciba un cordial saludo|receive a cordial greeting|Polite usted command closing formal letters.
muy agradecido|very grateful
me dirijo a usted|myself I-direct to you
quisiera solicitar|I-would-like to-request|Old -ra subjunctive used as an extra-polite conditional.
agradecería que me confirmara|I-would-appreciate that to-me you-confirmed|Conditional triggers imperfect subjunctive (confirmara).
en respuesta a su correo|in reply to your mail
lamento informarle|I-lament to-inform-you
me complace comunicarle|to-me it-pleases to-communicate-to-you
espero su pronta respuesta|I-await your prompt reply
acusar recibo|to-acknowledge receipt|Acusar keeps its older formal sense of declaring/confirming.
demostrar empíricamente|to-demonstrate empirically
citar correctamente|to-cite correctly
no comparto esa opinión|not I-share that opinion
discrepo totalmente|I-disagree totally
tengo mis reservas|I-have my reservations
me temo que no|myself I-fear that not
depende del contexto|it-depends of-the context|De + el always contracts to del.
habría que analizar|it-would-have that to-analyze|Impersonal conditional of haber que ("one would need to").
con todo respeto|with all respect
permítame discrepar|allow-me to-disagree|Usted command with attached pronoun keeps its tilde.
eso es debatible|that is debatable
no lo veo así|not it I-see thus
en ese punto coincido|in that point I-agree
tiene un punto válido|you-have a point valid
hasta cierto punto|until certain point
no es del todo cierto|not is of-the all true
eso es una generalización|that is a generalization
estás sacando de contexto|you-are pulling-out of context
sin ánimo de ofender|without spirit of to-offend|Ánimo means spirit, soul or intention.
por esa misma razón|for that same reason
más allá de eso|more yonder of that
si bien es cierto|if well it-is true|Concedes a real fact politely before countering it.
cabe destacar que|it-fits to-highlight that|Caber (to fit/be room for) means "it is fitting to note".
no obstante|not obstructing|From Latin obstāre (standing in the way): nevertheless.
aun así|even thus|No tilde on aun here because it means "even", not "still".
con base en|with basis in
dicho esto|said this|Compact Latin-style absolute clause.
en última instancia|in last instance
echar carrilla|to-throw cheek|Mexican/northern banter verb for roasting friends playfully (carrillo means cheek or jaw).
echar broma|to-throw joke
tomar del pelo|to-take of-the hair|Regional variant of tomar el pelo.
hacer burla|to-make mockery
ironía fina|irony fine|Dry, understated wit with a razor edge.
reírse a carcajadas|to-laugh-oneself to belly-laughs
morirse de la risa|to-die-oneself of the laughter
no me hagas reír|not me you-make to-laugh|Negative tú command uses subjunctive hagas, with pronoun before verb.
te pasaste|yourself you-passed|You stepped way past the mark — often cheering a bold joke.
qué risa|what laughter
qué gracioso|what funny|Gracioso also means witty or charming (gracia means grace).
dar risa|to-give laughter
burlarse de|to-mock-oneself of
contar un chiste malo|to-tell a joke bad
¡qué quemada!|what burn|Being burned or exposed socially in public.
tirar tierra|to-throw dirt|Talking smack or throwing shade.
tirar flores|to-throw flowers|Tossing sweet compliments someone's way.
sacarle el jugo|to-squeeze-to-it the juice|Getting every drop of fun or value out of a moment.
aguantar vara|to-endure rod|Taking teasing or rough luck like taking hits from a stick without flinching.
no aguanta nada|not he-endures nothing|Mandatory Spanish double negative.
¿me regalas un café?|to-me you-gift a coffee|Colombian/Andean courtesy: regalar softens a paid request so it feels warm.
¿cómo le ha ido?|how to-you it-has gone|Respectful usted version using indirect le.
ahí la llevo|there it I-carry|Feminine la stands for life in general.
ahí vamos tirando|there we-go pulling|Hauling along day by day.
¿qué se dice?|what itself says|Friendly Colombian greeting: what's the word around town?
todo sobre ruedas|all over wheels|Rolling along smoothly without friction.
ni modo, así es la vida|not-even way thus is the life
ojalá y sí|may-God-will and yes|Ojalá comes from Andalusi Arabic "law šāʾa llāh" (if God wills); casual LatAm adds y sí.
dios quiera|God may-want|Subjunctive expresses a sincere wish.
primero Dios|first God|Putting God first before stating a hope or plan.
si Dios quiere|if God wants
qué milagro saber de ti|what miracle to-know of you
salúdame a tu mamá|greet-for-me to your mom|Indirect me asks them to pass the hello on your behalf.
mándales saludos|send-to-them greetings
con calma|with calm
no hay apuro|not there-is rush|Apuro means hurry or tight spot in LatAm.
te lo encargo|to-you it I-entrust|Warm way to leave something in someone's care.
ahí te lo encargo|there to-you it I-entrust|Playfully warning someone to handle a mess or task.
déjame pensar|let-me to-think
lo que tú digas|that which you may-say|Subjunctive digas covers whatever unknown thing they might say.
ni idea la verdad|not-even idea the truth
no te creas|not to-yourself you-believe|Gentle teasing softener: don't fall for it, just kidding!
¡qué bárbaro!|what barbarian|Admiring or shocked exclamation, never calling someone uncivilized.
¡ay no puede ser!|oh not it-can to-be
¿y eso?|and that|Crisp way to ask "how come?" or "what happened?"
como que no|as that not|Hedging "kind of feels like not".
medio raro|half weird|Invariable adverb medio means "kinda / somewhat".
re difícil|super hard
bien padre|well father|Mexican intensifier bien + padre (awesome).
súper chévere|super cool|Chévere swept across the Caribbean, Colombia and Venezuela, probably of West African Efik origin.
qué rico verte|how delicious to-see-you|Warm Colombian/Venezuelan way to say how lovely it feels to see someone.
nos cae súper bien|to-us he-falls super well|Caer bien means landing well with you on a personal level (no romance implied).
caer mal|to-fall badly
dejar en visto|to-leave in seen|Leaving a message sitting on the "seen" checkmarks.
dar de baja|to-give of down|Military/official register (removing from active roster) adopted for canceling subscriptions.
hacerse viral|to-make-oneself viral
pasar el chisme|to-pass the gossip|Chisme is juicy gossip passed hand to hand.
enviar un sticker|to-send a sticker
grupo de WhatsApp|group of WhatsApp
silenciar el grupo|to-silence the group
mandar captura|to-send capture
captura de pantalla|capture of screen
subir una historia|to-raise a story
darle me gusta|to-give-to-it to-me it-pleases|Literally turning the "like" button itself into a noun.
dar like|to-give like
dejar de seguir|to-leave of to-follow
estar en línea|to-be in line
última vez|last time
escribir y borrar|to-write and to-erase
audio eterno|audio eternal
poner en 2x|to-put in 2x-speed
modo avión|mode airplane
refutar con rigor|to-refute with rigor
corroborar una hipótesis|to-corroborate a hypothesis
de ahí que|from there that|Always triggers subjunctive because it points to a resulting consequence.
en virtud de|in virtue of
a raíz de|to root of|Literally tracing back to the root cause.
habida cuenta de|had account of|Archaic participle agreeing with cuenta: account having been taken of.
dado que|given that
puesto que|placed that|From putting a premise down first: since.
en tanto que|in so-much that
siempre y cuando|always and when|Triggers subjunctive for a condition that must hold.
a menos que|to less that|Always triggers subjunctive.
aun cuando|even when|No tilde on aun ("even"); takes subjunctive when hypothetical.
con todo|with all|Meaning "even with all that on the table".
antes bien|before well|Rather, leaning instead toward the better phrasing.
mal que bien|badly that well|For better or worse, getting by somehow.
a fin de cuentas|at end of counts|When all tallies are finally summed up.
en resumidas cuentas|in summarized counts
por añadidura|by addition|Añadir (to add) turns into "thrown in on top".
lejos de|far from
sin ir más lejos|without to-go more far|No need to reach far for an example.
a decir verdad|to to-say truth
dicho de otro modo|said of other way
dicho sea de paso|said be-it of passing|Old subjunctive sea tucked inside a polite aside.
en lo tocante a|in the touching to|What touches upon a topic.
respecto de|respect of
a tenor de|to tenor of|Tenor preserves the legal sense of the wording/tone of a text.
por ende|for hence|End-of-sentence formal "therefore" from Latin inde.
con miras a|with sights to|Aiming down the sights toward a goal.
entablar diálogo|to-board dialogue|Literally setting planks/boards out for a table to talk across.
estrechar lazos|to-tighten ties
emitir un comunicado|to-emit a communiqué
replicar un estudio|to-replicate a study
sin perjuicio de|without harm of
en aras de|in altars of|Ara means sacrificial altar: laying something on the altar of a higher cause.
a expensas de|at expenses of
a merced de|at mercy of
al amparo de|at-the shelter of
en detrimento de|in detriment of
a instancias de|at urgings of
en cumplimiento de|in fulfillment of
de conformidad con|of conformity with
a salvo de|to safe of
so pena de|under penalty of|So is an archaic survival of Latin sub (under).
a falta de|to lack of
a raíz de ello|to root of it|Ello is the formal neuter pronoun referring to a whole prior event.
en lo que respecta a|in that which respects to
a propósito de ello|to purpose of it
en este tenor|in this tone|Formal Mexican prose phrase for "along these lines".
a todas luces|to all lights|Seen under every lamp, so totally undeniable.
de buenas a primeras|of good-ones to first-ones|At the very first abrupt move, out of nowhere.
a duras penas|to hard pains|Only pulled off through hard effort and strain.
en tela de juicio|in cloth of judgment|An old court expression: laid out on the cloth where judges inspect it.
dar por sentado|to-give for seated|Treating a claim as already seated and settled.
poner de manifiesto|to-put of evident
hacer hincapié en|to-make foot-stamp in|Hincar (drive down) + pie (foot): planting your heel firmly to stress a point.
llevar a cabo|to-carry to end|Cabo means cape/end/tip: carrying a plan right to the finish.
echar por tierra|to-throw by ground|Knocking an idea flat onto the dirt.
sentar precedente|to-seat precedent
rendir cuentas|to-render counts|Giving back your accounts like a treasurer.
dar lugar a|to-give place to|Opening room for something new to arise.
sembrar la discordia|to-sow the discord
avivar las llamas|to-liven the flames
apagar el incendio|to-extinguish the fire
nadar contra corriente|to-swim against current
arrojar luz sobre|to-toss light over
tender puentes|to-stretch bridges
cerrar filas|to-close ranks
abrir una brecha|to-open a breach
marcar un hito|to-mark a milestone|Hito was a stone boundary post along roads.
dejar huella|to-leave footprint
a río revuelto, ganancia de pescadores|to river stirred-up profit of fishermen|Muddy stirred water hides nets, so sly fishers haul in easy catches.
el que con lobos anda, a aullar se enseña|he who with wolves walks to to-howl himself teaches|Hang around wolves long enough and you learn their howl.
no hay mal que dure cien años|not there-is ill that may-last hundred years|Subjunctive dure leaves open any hypothetical misfortune.
genio y figura hasta la sepultura|temperament and figure until the grave|Your nature and bearing follow you all the way down.
tanto va el cántaro a la fuente que al fin se rompe|so-much goes the jug to the fountain that at-the end itself breaks|Keep pushing a fragile vessel and eventually it shatters.
obra de caridad no empobrece|work of charity not impoverishes
donde hubo fuego, cenizas quedan|where there-was fire ashes remain
al buen entendedor, pocas palabras bastan|to-the good understander few words suffice
entre col y col, lechuga|between cabbage and cabbage lettuce|Old farmer rhythm: slip a bright lettuce between plain cabbages for variety.
a otro perro con ese hueso|to another dog with that bone|Save that weak excuse for a dog gullible enough to bite.
no dar el brazo a torcer|not to-give the arm to to-twist|Refusing to let your arm be twisted into yielding.
sacar de quicio|to-pull out-of hinge|Quicio is a door's socket/hinge: unhinging someone's patience.
poner el grito en el cielo|to-put the shout in the sky|Sending a cry all the way up to heaven.
hilar fino|to-spin fine|Spinning thread ultra-thin to catch every tiny distinction.
dar palos de ciego|to-give sticks of blind-person|Swinging blindly without knowing where the target sits.
hacer leña del árbol caído|to-make firewood of-the tree fallen|Chopping up someone who has already toppled over.
tapar el sol con un dedo|to-cover the sun with a finger|Futile attempt to hide something blazingly obvious.
quedarse en el tintero|to-stay in the inkwell|Words never written down, trapped inside the ink pot.
correr con la misma suerte|to-run with the same luck
cortar por lo sano|to-cut through the healthy|Medical image: amputating cleanly past the rot into healthy flesh.
ir viento en popa|to-go wind in stern|Nautical image: full wind pushing from behind the stern sails.
ponerse la camiseta|to-put-on-oneself the jersey|Pulling on the team jersey in total commitment.
caer en saco roto|to-fall in sack torn|Advice pouring straight out the bottom of a ripped bag.
dar el visto bueno|to-give the seen good|Stamping a file as inspected and approved.
curarse en salud|to-cure-oneself in health|Treating yourself before you even fall sick: taking early precautions.
pasar por alto|to-pass by high|Stepping or glancing right over something without noticing.
echar leña al fuego|to-throw firewood to-the fire
volver a foja cero|to-return to leaf zero|Foja is an old legal word for a numbered folio sheet: page zero.
hacerse bolas|to-make-oneself balls|Mexican image: tangling your thoughts into knotted yarn balls.
hacerse pato|to-make-oneself duck|Mexican idiom for playing dumb and gliding away like water off a duck.
hacerse el sueco|to-make-oneself the Swede|Probably from Latin soccus (clog/wooden shoe) reshaped into "Swede": playing deaf/clueless.
dar largas|to-give long-ones|Handing out endless long delays (largas implies excuses or extensions).
hacerse de la vista gorda|to-make-oneself of the sight fat|Reflexive variant of turning a blind eye.
darle vueltas al asunto|to-give-to-it turns to-the matter|Walking endlessly in circles around the same issue.
irse al grano|to-go-oneself to-the grain
no darle tantas vueltas|not to-give-to-it so-many turns
caer en cuenta|to-fall in account|Andean/Colombian favorite: dropping suddenly into awareness.
caer el veinte|to-fall the twenty|Mexican classic from old payphones that used 20-centavo coins: when it dropped, the call clicked through!
estar en su mero mole|to-be in one's mere mole|Mexican idiom: sitting happily right in your favorite rich sauce (mole).
quedar bien|to-remain well|Leaving a good impression behind after you act.
quedar mal|to-remain badly
sacar la casta|to-pull-out the breed|Bullfighting/horse image: showing the grit in your bloodline under pressure.
ponerse las pilas|to-put-on-oneself the batteries|Iconic pan-LatAm wake-up call: pop fresh batteries in and get moving.
dar lata|to-give tin-can|Rattling an empty tin can until everyone around you goes crazy.
no dar pie con bola|not to-give foot with ball|Probably from juggling or old ball games: missing every single kick.
pasarlo de largo|to-pass-it of long|Sweeping straight past without stopping.
entrarle con todo|to-enter-to-it with all|Mexican phrasing: stepping right into the ring swinging everything.
hacerse agua la boca|to-make-itself water the mouth|Literally "the mouth turns itself into water".
estar pintado|to-be painted|Standing flat like a mural nobody bothers looking at.
tener madera de|to-have wood of|Having the right timber inside to be carved into something great.
agarrar confianza|to-grab confidence|Agarrar means grab/catch across LatAm — warming up with someone.
perder el hilo|to-lose the thread
retomar el hilo|to-retake the thread
quedar en nada|to-remain in nothing
pasar la página|to-pass the page
ir con pies de plomo|to-go with feet of lead|Moving slowly and carefully on heavy lead shoes.
tener colmillo|to-have fang|Having sharp experienced canine teeth from years in the game.
no hay que darle más vueltas|not there-is that to-give-to-it more turns
dirimir un litigio|to-settle a lawsuit|Dirimir preserves a crisp legal verb for pulling a conflict apart.
valga la redundancia|may-be-worth the redundancy|Subjunctive valga excuses stating something obvious.
si se me permite la expresión|if itself to-me permits the expression|Impersonal se plus indirect me softens the intrusion.
huelga decir que|it-is-idle to-say that|Holgar once meant to sit idle or rest (same root as huelga, strike): saying it is unneeded work.
no cabe duda de que|not fits doubt of that|Doubt cannot even squeeze inside; keeps "de" because it is "duda de algo".
dicho con todo rigor|said with all rigor
en rigor|in rigor
por decirlo de algún modo|for to-say-it of some way
a riesgo de equivocarme|to risk of to-mistake-myself
a fuer de sincero|to privilege of sincere|Archaic fuer comes from Latin forum/law: under the code of honesty.
ni mucho menos|not-even much less|Not by a long stretch.
tanto más cuanto que|so-much more how-much that
habida consideración de|had consideration of|Old formal participle agreeing with consideración.
a juzgar por|to to-judge by
en todo caso|in all case
sea como fuere|be-it as it-may-be|Pairs present subjunctive sea with archaic future subjunctive fuere!
pese a quien pese|may-weigh to whom it-may-weigh|From pesar (to weigh down/grieve): let it bother whoever it bothers.
dígase lo que se diga|say-itself that which itself may-say|Reduplicative subjunctive: whatever gets said.
mal que les pese|badly that to-them it-may-weigh
en honor a la verdad|in honor to the truth
lejos de mi intención|far from my intention
sin ánimo de exagerar|without spirit of to-exaggerate
cabría preguntarse|it-would-fit to-ask-oneself|Diplomatic conditional softens a sharp question.
conviene subrayar|it-is-fitting to-underline
resulta cuando menos llamativo|it-turns-out when least eye-catching|Understated C2 way to say "striking, at a minimum".
no deja de resultar paradójico|not it-stops of to-turn-out paradoxical|No dejar de means "never stops being", i.e. remains nonetheless.
fuerza es reconocer|force is to-acknowledge|Old literary inversion meaning "one is forced to admit".
a mi leal saber y entender|to my loyal knowing and understanding|Legal oath formula using infinitives as nouns.
en buena lógica|in good logic
más sabe el diablo por viejo que por diablo|more knows the devil for old than for devil|Even the devil owes more to grey years than to devilry.
no por mucho madrugar amanece más temprano|not for much rising-early it-dawns more early|Getting up before dawn will not speed up the sunrise.
en tierra de ciegos, el tuerto es rey|in land of blind-people the one-eyed-man is king|Tuerto specifically means blind in one eye.
perro que ladra no muerde|dog that barks not bites
cada loco con su tema|each madman with his theme|Everyone gets obsessed with their own pet hobby.
agua pasada no mueve molino|water passed not moves mill|Once water rushes past the wheel, it grinds no more grain.
nadie es profeta en su tierra|nobody is prophet in his land
a río pasado, santo olvidado|to river passed saint forgotten|Pray to the saint during the flood, forget them on dry land.
obras son amores y no buenas razones|deeds are loves and not good reasons|Razones here means smooth speeches or arguments.
la letra con sangre entra|the letter with blood enters|Grim old schoolroom proverb, usually quoted today with irony.
poderoso caballero es don Dinero|powerful gentleman is Sir Money|Famous refrain from Francisco de Quevedo mocking greed.
la vida es sueño|the life is dream|Title line of Calderón de la Barca's Golden Age masterpiece.
andar como alma en pena|to-walk like soul in pain|Picture of a restless ghost drifting without peace.
perder el norte|to-lose the north|Sailor metaphor: losing sight of the North Star.
quedar para vestir santos|to-remain for to-dress saints|Older humorous phrase for staying unmarried and helping adorn church statues.
pedir peras al olmo|to-ask-for pears to-the elm-tree|Elms never bear pears, so asking is hopeless.
dar en el blanco|to-hit on the white|Target rings used to paint the bull's-eye white.
sacar las castañas del fuego|to-pull-out the chestnuts of-the fire|From the fable of a monkey using a cat's paw to grab hot chestnuts.
estar en el ojo del huracán|to-be in the eye of-the hurricane
desvestir un santo para vestir otro|to-undress a saint for to-dress another|Moving church robes from one statue to patch another.
echar margaritas a los cerdos|to-throw daisies to the pigs|Biblical pearl image turned into margaritas (which meant pearls in Latin/Greek!).
nacer con estrella|to-be-born with star|As in born under a lucky guiding star.
buscar la quinta pata al gato|to-look-for the fifth paw to-the cat|Variant of tres pies: hunting for a fifth leg that isn't there.
hacer castillos en el aire|to-make castles in the air
quedarse a la luna de Valencia|to-stay-oneself to the moon of Valencia|Probably from arriving after Valencia's city gates shut or missing a boat, left stranded under the moon.
poner una pica en Flandes|to-put a pike in Flanders|From Spain's grueling 16th-century Flanders campaigns: pulling off an epic feat.
hablar hasta por los codos|to-speak even through the elbows|As if words spill out from your very elbows.
irse a pique|to-go-oneself to peak|Maritime image: tipping straight nose-down (pique) to sink.
tirar una indirecta|to-throw an indirect-one|Tossing a pointed hint with the real target left unsaid.
muy sutil lo tuyo|very subtle the yours|Neuter lo frames "that move of yours" with crisp sarcasm.
¡qué casualidad!|what coincidence
sí, claro, y yo nací ayer|yes clear and I was-born yesterday
¡bravo, genio!|bravo genius
se lució|himself he-showed-off|Lucirse (from luz, light) means shining brilliantly — often inverted for epic blunders.
¡qué maravilla de puntualidad!|what marvel of punctuality
no me digas|not to-me you-tell|Negative tú command turned into dry disbelief.
faltaba más|was-missing more|Literally "more was still missing": either warm "say no more, gladly!" or icy sarcasm.
te pasaste de listo|yourself you-passed of clever|Overplaying your hand by being too smart for your own good.
hacerse el interesante|to-make-oneself the interesting-one
hablar con doble sentido|to-speak with double meaning
cachar al vuelo|to-catch at-the flight|Cachar (from English "catch") is big in Chile, Peru, Ecuador and Colombia.
agarrar la onda|to-grab the wave|Mexican phrasing for catching the vibe or reading the room.
leer entre líneas|to-read between lines
no dar puntada sin hilo|not to-give stitch without thread|Tailor image: every tiny move serves a quiet hidden purpose.
saber dónde le aprieta el zapato|to-know where to-him squeezes the shoe|Pinpointing someone's secret sore spot.
tener cintura política|to-have waist political|Boxing/dance agility: pivoting gracefully when political punches fly.
bailar al son que le toquen|to-dance to-the tune that to-him they-may-play|Subjunctive toquen means whichever beat happens to play.
reírse por no llorar|to-laugh-oneself for not to-cry|Por captures the motive: laughing to keep from crying.
dar la nota|to-give the note|Hitting a jarring wrong note that pulls every eye to you.
hacerse el desentendido|to-make-oneself the un-understood|Playing clueless to dodge awkward talk.
salir por la tangente|to-exit by the tangent|Geometry metaphor: skimming off sideways instead of answering.
no tener remedio|not to-have remedy
¡lo que faltaba!|that which was-missing|Literally "the one thing still missing" — said when chaos hits the cherry on top.
¡cómo no!|how not|Literally "why not?"; warm "of course!" or dripping sarcasm depending on voice.
ser un caso perdido|to-be a case lost
dorar la píldora|to-gild the pill|Old apothecaries coated bitter medicine in gold leaf to make it go down.
hilo conductor|thread guiding|The storyline thread leading you all the way through.
hoja de ruta|sheet of route|Original traveler's route sheet turned into "roadmap".
piedra angular|stone corner|The angled keystone holding a masonry corner together.
punto de inflexión|point of inflection|Math curve metaphor for a sudden turning point.
arma de doble filo|weapon of double edge|Arma is feminine even though it takes singular el (el arma afilada).
punta del iceberg|tip of-the iceberg
tormenta perfecta|storm perfect
círculo vicioso|circle vicious
callejón sin salida|alley without exit|Augmentative -ón makes calle into a tight narrow alley.
talón de Aquiles|heel of Achilles
cortina de humo|curtain of smoke
caja de Pandora|box of Pandora
caballo de Troya|horse of Troy
espina clavada|thorn nailed-in|A splinter lodged deep that keeps aching.
mecha corta|fuse short|Mecha is the wick on a firecracker or candle.
gota que colmó el vaso|drop that brimmed the glass|Colmar means filling past the brim so one drop spills everything.
canto de sirena|song of siren
espejismo colectivo|mirage collective|Shares its root with espejo (mirror): a shared desert illusion.
`;

// Reserved for pattern-level phrases if any (empty by default).
const LIT_ITEMS = ``;
// Reserved for compound word breakdowns if any (empty by default).
const LIT_WORDS = ``;

// Concise, plain-English reason behind ALL 151 canonical grammar patterns.
const PATTERN_WHY = `
sn1|Latin bequeathed Spanish a tidy five-vowel system where syllables are timed cleanly, so vowels keep their pure open shape instead of collapsing into uh.
sn2|Latin initial f slid through a breathy h before disappearing completely from speech, while medieval sibilant sounds drifted back into the throat to form today's j and soft g.
sn3|During the colonization of the Americas, southern Spanish speakers who had already merged c, z and s carried that single crisp s sound across the Atlantic, creating seseo.
sn4|Pronouncing ll with the tongue blade curled back takes extra effort, so almost all of Latin America flattened it into y, and Rioplatense Spanish pushed that same sound into sh.
sn5|Latin doubled consonants stood for genuinely longer sounds; Spanish kept that length contrast alive only in r versus rr, while b and v drifted into one relaxed lip sound centuries ago.
sn6|Spanish inherited Latin's rule that c and g soften before e and i, so spelling borrows a silent u as a shield to protect hard k and g, waking it up only with two dots.
sn7|Instead of sprinkling accent marks everywhere, Spanish picked the two most common natural stress landings and put tildes only on words that break them or pull stress three beats back.
sn8|Tiny function words like articles and possessives sit unstressed beside bigger words in speech; the written tilde flags the twin that stands on its own and carries real weight.
sn9|Strong vowels a, e and o each claim their own syllable beat, while light i and u happily ride alongside them in one breath unless a tilde boosts them into carrying stress.
sn10|All four forms trace back to the same two Latin words meaning "for what", so modern Spanish keeps spacing and tildes strictly to separate question, answer, noun and relative link.
cg1|English borrowed thousands of French-Latin nouns in -tion and -sion, while Spanish inherited those exact same Latin stems directly as feminine -ción and -sión nouns.
cg2|Latin abstract endings in -tas produced both English -ty and Spanish -dad or -tad, carrying their feminine gender down intact across two thousand years.
cg3|Mente comes from Latin mens (mind), a feminine noun; saying claramente literally meant "with a clear mind", which is why the attached adjective still takes the feminine form.
cg4|Latin adjective suffixes traveled into both English and Spanish along parallel tracks, shifting only their outer vowel clothes while keeping the underlying root recognizable.
cg5|Because these noun endings come straight from Latin abstract and action classes, their grammatical gender stays locked: -ancia, -encia and -ura feminine, -miento masculine.
cg6|Greek and Latin scholar suffixes spread through science, art and religion across Europe; Spanish keeps -ía stressed on the í so the ending keeps its original rhythm.
cg7|English built -ate verbs from Latin participles and -ify from facere (to make); Spanish keeps the same Latin roots inside its default -ar verb factory and -ificar.
cg8|When two sister languages share a Latin shell for centuries, everyday life pulls meanings apart: embarazada grew from "impeded or encumbered", while librería stuck to books for sale.
cg9|Formal Latin words often drift subtly as legal, academic and literary habits diverge: sensible stayed close to "capable of sensing", and pretender kept its sense of "aiming for".
gn1|Spanish trimmed Latin's six-case endings down to two main noun patterns: Latin -us became masculine -o and Latin -a stayed feminine -a, sorting most nouns right on sight.
gn2|Every noun built with these productive abstract suffixes inherited feminine gender from Latin or Greek, so gender follows the ending itself rather than the thing's meaning.
gn3|Classical Greek treated words like problema, sistema and planeta as neuter, and when Latin absorbed them they landed in masculine -a territory instead of joining ordinary feminine -a nouns.
gn4|Old derivation endings act like gender stamps passed down from Latin and French (-aje from French -age), with only a tiny handful of rebels like la flor and el avión resisting.
gn5|Everyday words evolve slowest, preserving old quirks: la mano stayed feminine from Latin's fourth declension, el día kept masculine gender, and foto clipped feminine fotografía.
gn6|Saying "la agua" smashes two stressed a sounds together, so speakers smoothed the singular article into el while leaving every adjective and plural firmly feminine.
gn7|Sometimes two different Latin words or figurative senses eroded into one identical spelling, leaving only el or la to tell the captain from the city or the priest from the cure.
gn8|Role suffixes like -ista and -nte describe a doer without baking in gender, so Spanish leaves the spelling untouched and lets the article and adjectives point to who it is.
pl1|Adding a bare s to a consonant creates clunky clusters like ciudads, so Spanish slips in a quick buffer e whenever a noun ends in a consonant or y.
pl2|Spanish protects pronunciation before plural -es by writing z as c, and re-runs the accent check once the extra syllable shifts the word's beat from the end.
ar1|Because Spanish names whole categories rather than just pointers, general statements and days of the week naturally wear el or la where English prefers bare nouns.
ar2|Speaking a el and de el back-to-back stumbles over two vowels, so Latin fused them into al and del, while keeping proper names and stressed él intact so meaning never blurs.
ar3|A bare job or nationality names a category rather than pointing out one specific individual, so Spanish drops un/una until an adjective turns that label into a portrait.
ar4|Neuter lo survives from Latin's neuter demonstratives to point at whole ideas, qualities and unnamed clauses that carry no masculine or feminine noun to agree with.
dim1|Across Latin America, shrinking a noun softens blunt requests and adds warmth rather than just making things tiny — politeness often feels safer tucked inside -ito.
dim2|Spanish kept expressive Latin suffixes alive so speakers can pack size, awe, affection or mild contempt straight into the noun instead of stacking extra adjectives.
ad1|Unlike English, which stripped endings off adjectives centuries ago, Spanish keeps each descriptive word linked to its noun so you can always tell what modifies what even when words move.
ad2|Adjectives descending from Latin third-declension roots never split masculine from feminine, while newer noun-borrowed colors like naranja stayed frozen as labels for the fruit itself.
ad3|Spanish leads with the thing and adds the distinguishing label afterward, letting your ear picture the car before painting it red; putting an adjective first paints mood or poetry instead.
ad4|Placing an adjective first treats it as an inseparable judgment baked into the noun, while placing it after compares it objectively against other examples — splitting one word into two meanings.
ad5|High-frequency words spoken right in front of a stressed masculine noun wear off their trailing -o over centuries, smoothing the rhythm of everyday chunks like buen día and primer piso.
ad6|Spanish mapped demonstratives onto the three corners of a conversation — near me, near you and far from both — plus neuter esto, eso and aquello for pointing at un-named thoughts.
ad7|Short possessives behave like agreeing tags attached to the item owned, not the owner; Latin America kept a single plural "your" (su) because it dropped vosotros altogether.
ad8|Stressed possessives descend from full standalone pronouns able to carry weight after ser or a noun, and de él or de ustedes disambiguates su once one word covers five owners.
ad9|Comparisons split cleanly between quality (invariable tan) and counted quantity (agreeing tanto), while de before numbers separates crossing a numeric threshold from naming a rival.
ad10|Spanish uses de to carve out the biggest member from a whole group, preserves four compact Latin comparatives (mejor, peor, mayor, menor), and leans on -ísimo for instant emphasis.
ad11|Inherited straight from spoken Latin, Spanish treats negation as a light switch for the whole sentence: once no turns the clause negative, every partner word flips negative to agree.
pr1|Latin's -āre verbs became the biggest verb family in Spanish, preserving person endings straight on the verb so speakers can drop yo, tú and nosotros whenever context is clear.
pr2|Latin's -ēre verbs evolved as the exact mirror of -ar, swapping the signature theme vowel from a to e so your ear recognizes both families by one simple shift.
pr3|Spanish's -ir verbs merged closely with -er over time to lighten memory load, holding onto their signature i only in nosotros where the vowel actually carries the word's stress.
pr4|Ser blends Latin esse (essence) and sedēre (sit), while estar comes from stāre (stand, posture): Spanish therefore uses ser for identity and events, and estar for state and physical place.
pr5|Because ser names what something essentially is and estar names how it sits right now, the very same adjective naturally shifts from character trait to temporary reaction or taste.
pr6|Hay fused ha (it has) with old locative y (there, like French il y a), asking whether something exists at all — which is why it never pluralizes and avoids already-specific nouns.
pr7|Early Spanish treated physical drives, feelings and years as forces you hold inside you rather than traits you are, so tener takes over whole clusters where English uses "to be".
pr8|Ir blends three worn-down Latin verbs (īre, vādere, esse), and moving toward a future action naturally grew into ir a + infinitive — the exact same metaphor as English "going to".
pr9|Weather happens outside human control, so Spanish lets the sky "make" heat, cold and wind with hacer, and counts running time as an amount that "makes" years up to now.
pr10|Short Latin e stretched into the double sound ie whenever spoken stress fell on the stem; in nosotros, stress slid onto the ending, leaving the vowel pure and creating the boot shape.
pr11|Short Latin o stretched into ue under the same stem-stress pull (and jugar followed the rhythm by analogy), while unstressed nosotros kept the plain original vowel.
pr12|Only -ir verbs carry a high i sound in nearby syllables that historically tugged stressed e upward into i, producing the e-to-i boot shift while keeping nosotros untouched.
pr13|A tight cluster of Latin stems ended in sounds that attracted a hard g or ig glide in the yo form, leaving a small rebel club that stays mostly regular everywhere else.
pr14|Spanish spelling obeys the ear first: before the back vowel o, plain c turns hard and g turns hard, so verbs slide in z or swap g for j to keep the infinitive's soft sound alive.
pr15|Saber comes from Latin sapere (to taste, then to grasp facts) while conocer comes from cognōscere (to become acquainted with), keeping skills and facts distinct from familiarity.
pr16|Gustar comes from Latin gustāre (to taste) and shifted to "be pleasing to", making the liked object the subject — just like English "it pleases me" — so the verb matches the thing.
pr17|Latin's gerund became an adverbial action form describing what is unfolding right now; Spanish never stretched it into future plans, leaving simple present and ir a to carry tomorrow.
po1|Latin America preserved Latin's clean case split between direct objects (lo/la/los/las) and indirect recipients (le/les), keeping lo for male direct objects across the continent.
po2|Indirect pronouns name the person affected even when that person is spelled out later in the sentence, so Spanish uses le and les as a quick pointer announcing who is on the receiving end.
po3|Saying "le lo" repeatedly feels thick on the tongue, so Old Spanish shifted the first pronoun (historically through gelo) into se, always keeping people before things.
po4|Clitic pronouns lean on the verb for rhythm: before conjugated verbs they act like separate beats, while tacked onto bare infinitives, gerunds and commands they need tildes to hold stress.
po5|Reflexive pronouns let an action bend back onto its own doer, turning general verbs like ir and dormir into personal turning points like leaving or falling asleep — and making "my" redundant on body parts.
po6|Because plural reflexives can mean doing something to each other just as naturally as to oneself, Spanish handles reciprocity with the exact same nos and se, adding clarifiers only when needed.
po7|Spanish builds accidental se from the inside out: the object becomes the subject, and the person only receives the misfortune, lifting blame gracefully off the speaker.
po8|Putting se in front removes the unnamed actor from view; when a plural noun sits beside it with no personal a, speakers let the verb agree directly with that thing as passive subject.
po9|Prepositions require stressed pronouns descended from Latin object forms (mí, ti), while conmigo and contigo fossilized Latin's doubling of cum (mecum → con + migo).
pa1|Latin's completed past (-āvī) streamlined cleanly into crisp endings where the final -é and -ó tildes carry the entire job of separating past events from present speech.
pa2|Over centuries, -er and -ir verbs collapsed into one shared preterite ending set so learners only carry two past tables instead of three.
pa3|Pronunciation always outranks spelling: before the front vowel é of yo preterite, c, g and z shift to qu, gu and c so the verb's consonant sounds identical across every form.
pa4|Unlike the boot of present stress, the preterite high vowel sound in third-person endings tugged weak stem vowels upward (e to i, o to u) and turned colliding i into y only along the bottom row.
pa5|These core verbs kept ancient Latin perfect stems stressed directly on the root instead of the ending, which is why they take short unstressed endings and need zero written accents.
pa6|A second group of ancient Latin perfect roots gave rise to i and j stems; after the thick j sound, Spanish dropped the gliding i in ellos so dijeron and trajeron stay crisp.
pa7|Ser and ir converged on Latin fuī (becoming fui, fue) because Latin's tiny ir past forms were too fragile to survive; dar and ver became one-syllable words that need no tildes.
pa8|Latin's -ābam past stretched cleanly into -aba and -ía to paint ongoing habits and unfinished backdrops — the movie reel running behind completed preterite snapshots.
pa9|Only three core verbs resisted leveling into regular -aba or -ía endings, preserving direct Latin memories: eram (era), ībam (iba) and vidēbam (veía, keeping its original e).
pa10|Spanish divides past time by viewpoint rather than clock distance: imperfect holds the camera open for scenes, habits and age, while preterite snaps the shutter on finished turning points.
pa11|Putting a crisp preterite flash onto a state verb spotlights the exact instant that state began or snapped: knowing starts as meeting or finding out, and wanting resolves as trying or refusing.
pa12|Built by pairing haber (from "to hold/have") with an invariable past participle, this compound keeps the participle frozen because Latin America focuses on the link to now while preferring preterite for finished past events.
pa13|Simply stepping haber backward into imperfect (había) opens a second past layer, anchoring an earlier completed deed firmly behind another past moment on the timeline.
pa14|Spanish turns everyday time relations into compact verb helpers — finishing (acabar de), returning (volver a), carrying duration (llevar) and elapsed time (hacer) — instead of leaning on extra adverbs.
fu1|Saying "I am going toward doing X" maps movement through space directly onto time, which is why Latin America made ir a + infinitive its effortless everyday future.
fu2|The simple future grew directly out of speaking the whole infinitive followed by haber ("hablar he", I have to speak), which is why all three verb types share one single fused ending set.
fu3|When infinitives fused rapidly onto haber endings, twelve frequent stems pinched out an unstressed e or slipped in a d bridge to stay easy to say — reusing that exact stem for the conditional.
fu4|Because guessing about the present ("he must be home") feels like leaving proof ahead of you, Spanish projects the future tense sideways to signal present conjecture and wonder.
fu5|Just as the future fused infinitive + present haber, the conditional fused infinitive + imperfect haber ("hablar había"), creating both "would" and softened polite distance.
fu6|Step probability back one notch from future to conditional and present guesses turn into past guesses — and journalists love it because it reports unverified claims without swearing they are true.
fu7|Pairing future or conditional haber with an invariable participle gives Spanish neat compound milestones for what will already be done, must have happened, or would have occurred.
fu8|English stretched one modal "would" across three unrelated ideas; Spanish keeps them apart by tense — imperfect for habits, conditional for hypotheticals, and no quiso for outright past refusal.
im1|Familiar commands speak plainly with the crisp stem of él/ella present, while eight everyday action verbs wore down over centuries into punchy one-syllable orders.
im2|Because telling someone not to do something steps into wish and prohibition rather than fact, Spanish borrows the present subjunctive vowel-flip and moves pronouns right to the front.
im3|Because usted grew from third-person "your grace" and ustedes covers every plural "you" in Latin America, formal and group orders simply use the third-person subjunctive across the board.
im4|Urging a group that includes yourself is really voicing a collective wish ("may we..."), so Spanish uses nosotros subjunctive and trims the extra s before nos so vámonos stays smooth.
im5|Voseo commands descend from old plural imperatives ending in -d (hablad, comed, venid); dropping that final d left a clean, stressed final vowel with almost zero irregulars.
im6|Affirmative commands throw the action forward and latch pronouns onto their tail, shifting syllable counts back enough to demand tildes; negative commands pull pronouns forward inside the prohibition.
sb1|Subjunctive flips the theme vowel (-ar to -e, -er/-ir to -a) straight off the yo stem so speakers instantly hear the shift from reporting fact to expressing mood, influence or doubt.
sb2|These six ultra-frequent verbs do not end in -o in yo (doy, voy, sé, he, estoy, soy), so the yo-drop-o shortcut has nothing to grab and each keeps its own historic subjunctive root.
sb3|Whenever one person tries to steer what someone else does, the outcome sits outside fact; Spanish marks that gap between wish and reality with que + subjunctive instead of English's infinitive.
sb4|Even when the underlying event is true, Spanish switches to subjunctive whenever your sentence centers on an emotional reaction or value judgment rather than simply reporting the news.
sb5|Belief claims a picture as fact (indicative), whereas doubt, negation and Arabic-descended ojalá ("if God wills") withhold certainty, pulling the clause straight into subjunctive territory.
sb6|Describing a noun that already exists keeps you in fact (indicative); hunting for someone or something unknown, imagined or nonexistent flips the clause into subjunctive.
sb7|Conjunctions like para que, antes de que and a menos que look ahead to events that have not yet happened or are being blocked, so Spanish locks the subjunctive permanently behind them.
sb8|Time clauses split cleanly across the timeline: habits and completed past events are settled facts (indicative), while pending future triggers after cuando stay open and uncertain (subjunctive).
sb9|Spanish's -ra imperfect subjunctive grew out of the Latin pluperfect indicative and rode alongside the preterite stem, which is why dropping -ron from ellos works for every single verb without exception.
sb10|Hypothetical and impossible si clauses step verbs backward away from reality — the same distancing trick as English "if I were" — keeping conditional -ría safely out of the si half.
sb11|Adding subjunctive haber lets mood talk about finished actions: haya + participle handles reactions to something already done, while hubiera + participle frames regrets over what never happened.
sb12|Just like camera lighting shifts every object in a scene together, a past or conditional main verb pulls the dependent subjunctive down one notch into past subjunctive to keep the timeline matched.
sb13|At advanced levels, mood stops obeying blind triggers and starts revealing the speaker's stance — separating a fact you acknowledge from a scenario you concede, imagine or reject.
sb14|Spanish kept Latin's future subjunctive alive inside proverbs and law codes for distant possibilities, while reduplicating verbs (diga lo que diga) turns open uncertainty into crisp defiance.
pp1|Por traces back to Latin's cause, path and exchange (looking behind or through), while para fused por + a to point forward like an arrow at purpose, recipient, destination or deadline.
pp2|Centuries of pairing por and para with core nouns and verbs froze dozens of compact idioms whose flavor still echoes the old split between push from behind and aim ahead.
pp3|Because Spanish lets you move subjects and objects freely around the verb, tagging specific human direct objects with a guarantees your listener always spots who did the acting and who received it.
pp4|These five workhorse prepositions divide basic space and time differently than English — en folds in, on and at together, while a marks movement toward and de traces origin, possession and material.
pp5|Directional and framing prepositions anchor distance, endpoints and viewpoints cleanly, and entre and según hang onto subject pronouns (entre tú y yo) because historically they behaved like clause starters.
pp6|Spanish refuses to blur gentle contrast (pero) with outright replacement (sino): after saying what something is not, sino signals that the next word wipes it out and takes its place.
pp7|Instead of dumping every change into one vague "become", Spanish tracks speed, choice and permanence — mood (ponerse), trait shift (volverse), effort (hacerse), transformation (convertirse), climb (llegar a ser) or aftermath (quedarse).
pp8|Prepositions carry slightly different physical metaphors across languages: Spanish dreams with someone, thinks inside a topic and depends from a hook, so verb and preposition lock together as one unit.
pp9|Pairing a helper verb with a fixed preposition builds slick aspect shortcuts — repeating (volver a), halting (dejar de), ending up (acabar por) and hitting upon (dar con) without wordy adverbs.
pp10|Spanish draws sharper maps of direction and intent where English blurs: traer pulls toward you, llevar pushes away, pedir asks for things while preguntar asks questions, and devolver returns items.
nm1|Counting up past fifteen simply accelerated spoken "ten and six" and "twenty and two" into single words, adding tildes wherever the fused word ends in s and stresses the last beat.
nm2|Above thirty, Spanish slows down to three clear words with y before single digits, trims ciento to cien whenever it stands clean, and preserves Latin's shortened forms quinientos, setecientos and novecientos.
nm3|Mil behaves like an invariant multiplier (never un mil), while millón acts as a true counting noun needing un and de; Spanish also kept the long scale, so un billón equals a million millions.
nm4|Clock hours agree with la hora (singular for la una, plural for las dos onward), and Latin America frames the last half hour as a countdown toward the coming hour.
nm5|Schedules and transit adopt the unambiguous 24-hour clock, reading hour and minutes straight through with feminine agreement (las veintiuna horas) and dropping time-of-day tags.
nm6|Spanish keeps days and months lowercase as everyday ordinary nouns rather than sacred titles, uses cardinal numbers for dates after el primero, and trims primero/tercero before masculine singular nouns.
la1|In southern Spain and the Americas, polite ustedes won out as the only plural "you" — simplifying every single tense while preserving vosotros in Spanish media for passive recognition.
la2|Vos descends directly from Latin plural vōs; because its present stress sits on the final ending (-ás, -és, -ís), the stem stays unstressed and never triggers boot-verb diphthong shifts.
la3|Mexican Spanish blends courtly colonial warmth (¿mande? and soft diminutives) with vibrant Nahuatl words left directly by central Mexico's indigenous languages (popote, jitomate, chocolate).
la4|Andean Colombian history preserved crystal-clear consonants, soft courtesy phrases like qué pena and regalar, and affectionate usted as a sign of warmth even among family and close friends.
la5|Heavy Italian immigration in Argentina and Uruguay blended Italian melody and slang (laburo, pibe) right into voseo grammar and sheísmo's signature sh sound for ll and y.
la6|Fast coastal rhythm across Cuba, Puerto Rico and the Dominican Republic softens final s into breathy h, and keeping pronouns before the verb in questions (¿qué tú quieres?) preserves crystal clarity.
la7|Chile accelerates speech with clipped pues (po) and agile markers like al tiro, while Andean Spanish enriches everyday life with Quechua roots (palta, choclo, guagua) and gentle nomás.
la8|Across twenty countries, shared Spanish grammar stays remarkably unified while regional trade, indigenous roots and European immigration gave everyday fruits, buses and pens distinct local names.
la9|Real conversation buys thinking time and cushions directness with fillers like pues, o sea and es que — turning textbook bluntness into effortless warmth and flow.
av1|Spanish forbids dropping relative pronouns like English does, keeping que as glue, quien for people after prepositions, lo que for whole ideas, and cuyo agreeing forward with the thing owned.
av2|Ser + participle narrates an action happening while estar + participle snapshots the resulting state; everyday Spanish usually dodges heavy passive altogether by shifting to breezy passive se.
av3|Retelling yesterday's quote moves the entire message behind a past lens, sliding every verb one tense backward so the listener never confuses today's time with the moment spoken.
av4|Spanish -ndo remained strictly an adverb answering how or while; treating an action as a noun or placing it after a preposition belongs exclusively to the bare infinitive.
av5|Because verb endings and personal a keep who-did-what crystal clear, Spanish freely reorders sentences to park familiar context at the front and spotlight the punchline at the end.
av6|Beyond mere "that", versatile que acts as an invisible bridge carrying unspoken verbs of wishing, explaining, warning, echoing disbelief and hedging — packing tone into one crisp syllable.
av7|Formal discourse replaces simple pero and porque with layered connectors that separate concession, premise, contrast and result — letting subtle mood shifts like si bien and de ahí que guide the reader.
av8|Legal, journalistic and academic Spanish values impersonal distance, swapping active "I did" verbs for nominalized chunks (llevar a cabo) and se frames (se ruega, cabe señalar) that keep focus on the deed.
av9|Idioms preserve concrete physical snapshots — sticking a paw in, putting batteries in, wearing no hairs on the tongue — so seeing the literal picture makes figurative sense click immediately.
av10|Sister-language cognates tempt learners into copying English prepositions and calques; catching those echoes unlocks genuine Spanish structures like buscar without por and tener sentido.
av11|Rich languages carve subtle splits across everyday verbs — aiming your eyes (mirar) versus perceiving (ver), feeling a noun (sentir) versus a state (sentirse), or discovering formally (hallar).
av12|Mastery at C2 trades blunt certainty for poised diplomacy, using conditional hedges (diría que, cabría pensar), understated litotes (no dejar de) and crisp classical word order.
`;

// Build lookup dictionaries cleanly
const LITERAL = {}; // phrase text (as in js/words.js) -> { bits: [[es, en], ...], why, n }
const LIT_ITEM = {}; // pattern-level phrase -> same
const LIT_EXTRA = {};
const litGap = s => s.replace(/(?<=[^\s-])-(?=[^\s-])/g, ' ');
const litToks = s => s.split(/\s+/).filter(t => /[\p{L}\d]/u.test(t));
const cleanLitTok = t => t.replace(/^[¿¡„“"'«(]+|[,.!?…“"'»):;]+$/g, m => /^[a-zñáéíóúü]\.$/.test(t) ? m : '');

for (const [home, text] of [[LITERAL, LIT_PHRASES], [LIT_ITEM, LIT_ITEMS]]) {
  for (const l of text.trim().split('\n')) {
    if (!l.trim()) continue;
    const [es, en, why = ''] = l.split('|');
    const g = litToks(en);
    home[es] = {
      bits: litToks(es).map((t, i) => [cleanLitTok(t), litGap(g[i] || '')]),
      why,
      n: g.length,
    };
  }
}

for (const l of LIT_WORDS.trim().split('\n')) {
  if (!l.trim()) continue;
  const at = l.indexOf('='), [en, why = ''] = l.slice(at + 1).split('~'), g = en.split('·'), es = l.slice(0, at).split('·');
  LITERAL[es.join('')] = { bits: es.map((t, i) => [t, litGap(g[i] || '')]), why, n: g.length, parts: true };
}

/* The literal meaning of a word/phrase from js/words.js, or null when it would only repeat the English */
function literalOf(w) {
  const l = w && (LITERAL[w.id] || LITERAL[w.es]);
  if (!l) return null;
  const flat = s => s.toLowerCase().replace(/[^a-z]/g, '');
  return !l.why && flat(l.bits.map(b => b[1]).join('')) === flat(w.en) ? null : l;
}

/* What a word means in its line, for tapping inside answer explanations */
function meaningIn(raw, line, n) {
  const lc = String(raw || '').toLowerCase();
  const hit = typeof lookupIn === 'function' ? lookupIn(raw, line, n, null) : null;
  if (hit) return hit;
  if (Object.hasOwn(LIT_EXTRA, lc)) return { base: raw, g: '', en: LIT_EXTRA[lc], word: null };
  return null;
}

const litHtml = l => `<span class="lit${l.parts ? ' parts' : ''}">${l.bits.map(([d, e]) => `<span><b lang="es">${esc(d)}</b><i>${esc(e)}</i></span>`).join('')}</span>`;

/* Returns note if it adds information not already present in lit.why, otherwise '' */
function noteBeside(note, lit) {
  if (!note) return '';
  if (!lit) return note;
  const cleaned = note.replace(/^Literally\s+"[^"]*"\.?\s*/i, '').trim();
  if (!cleaned) return '';
  const norm = s => s.toLowerCase().replace(/[^a-z0-9áéíóúüñ]+/g, ' ').trim();
  if (lit.why && norm(lit.why).includes(norm(cleaned))) return '';
  return cleaned;
}

// Attach .why onto every pattern in PATTERNS (and PAT if already constructed)
const PATTERN_WHY_MAP = {};
for (const l of PATTERN_WHY.trim().split('\n')) {
  if (!l.trim()) continue;
  const at = l.indexOf('|');
  if (at < 0) continue;
  const id = l.slice(0, at).trim(), why = l.slice(at + 1).trim();
  PATTERN_WHY_MAP[id] = why;
  if (typeof PATTERNS !== 'undefined') {
    const p = PATTERNS.find(x => x.id === id);
    if (p) p.why = why;
  }
  try {
    if (typeof PAT !== 'undefined' && PAT && PAT[id]) PAT[id].why = why;
  } catch { /* PAT is initialized after literal.js in engine.js (TDZ when bundled) */ }
}
