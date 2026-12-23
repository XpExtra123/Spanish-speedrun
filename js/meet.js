// The sentence you meet a word in. One line per word: id | Spanish, with the word between stars | English.
// Short things people really say in Latin American Spanish. An id is the word's id in js/words.js (m, f, fa, mf, p = el, la, el*, el/la, plural).
const MEET_TEXT = `
hola | *Hola*, ¿cómo te ha ido hoy? | Hi, how has your day been?
chao | Bueno, *chao*, nos hablamos mañana. | Okay, bye, we'll talk tomorrow.
adiós | Le dije *adiós* desde la ventana. | I said goodbye to him from the window.
sí | *Sí*, claro que quiero ir contigo. | Yes, of course I want to go with you.
no | Eso *no* lo sabía para nada. | I didn't know that at all.
gracias | *Gracias* por esperarme afuera tanto rato. | Thanks for waiting for me outside so long.
muchas gracias | *Muchas gracias* por toda tu ayuda. | Thank you very much for all your help.
por favor | Un café con leche, *por favor*. | A coffee with milk, please.
de nada | *De nada*, para eso estamos. | You're welcome, that's what we're here for.
con permiso | *Con permiso*, voy a pasar por aquí. | Excuse me, I'm going to squeeze past here.
perdón | *Perdón*, no escuché bien tu nombre. | Sorry, I didn't catch your name well.
disculpa | *Disculpa*, ¿me prestas un segundo tu lápiz? | Excuse me, can I borrow your pencil a second?
disculpe | *Disculpe*, ¿dónde queda la estación del metro? | Excuse me, where is the subway station?
lo siento | *Lo siento*, hoy llegué un poco tarde. | I'm sorry, I arrived a little late today.
mucho gusto | Soy Mateo, *mucho gusto* en conocerte. | I'm Mateo, nice to meet you.
igualmente | Que tengas un gran día. — *Igualmente*. | Have a great day. — Likewise.
me llamo ... | Hola, *me llamo* Valeria y vivo en Bogotá. | Hi, my name is Valeria and I live in Bogotá.
¿cómo te llamas? | Oye, ¿*cómo te llamas*? No te recuerdo. | Hey, what's your name? I don't remember you.
¿cómo se llama? | Disculpe, señora, ¿*cómo se llama* esta calle? | Excuse me, ma'am, what is this street called?
soy de ... | *Soy de* Guadalajara, pero vivo aquí. | I'm from Guadalajara, but I live here.
no entiendo | *No entiendo* esa parte del mapa. | I don't understand that part of the map.
¿hablas inglés? | Perdón, ¿*hablas inglés* o solo español? | Sorry, do you speak English or only Spanish?
más despacio, por favor | Repite eso *más despacio, por favor*. | Repeat that more slowly, please.
otra vez, por favor | No te oí; *otra vez, por favor*. | I didn't hear you; once more, please.
¿qué significa eso? | ¿*Qué significa eso* en tu país? | What does that mean in your country?
¿cómo se dice ...? | ¿*Cómo se dice* eso en español? | How do you say that in Spanish?
está bien | *Está bien*, salimos a las siete. | Alright, we'll head out at seven.
claro | *Claro*, te guardo un asiento adelante. | Of course, I'll save you a seat up front.
tal vez | *Tal vez* llueva esta tarde en el centro. | Maybe it'll rain downtown this afternoon.
quizá | *Quizá* vayamos a la playa este domingo. | Maybe we'll go to the beach this Sunday.
sin problema | Te llevo al aeropuerto, *sin problema*. | I'll drive you to the airport, no problem.
no importa | *No importa*, compramos otro pan en camino. | It doesn't matter, we'll grab more bread on the way.
con gusto | Te ayudo con esas bolsas *con gusto*. | I'll gladly help you with those bags.
buen provecho | Ya llegó la comida; ¡*buen provecho*! | The food is here; enjoy your meal!
¡salud! | ¡*Salud*! Qué estornudo tan fuerte. | Bless you! What a loud sneeze.
buena suerte | *Buena suerte* en tu entrevista de hoy. | Good luck in your interview today.
bienvenido | ¡*Bienvenido* a la casa de mi familia! | Welcome to my family's house!
cero | Hoy amanecimos a *cero* grados. | We woke up to zero degrees today.
uno | Dame solo *uno* de esos tacos. | Give me just one of those tacos.
dos | Pedimos *dos* jugos de naranja frescos. | We ordered two fresh orange juices.
tres | Faltan *tres* cuadras para el parque. | It's three blocks left to the park.
cuatro | En mi casa somos *cuatro* personas. | There are four of us at home.
cinco | En *cinco* minutos sale el próximo bus. | The next bus leaves in five minutes.
seis | Nos encontramos a las *seis* en la plaza. | We'll meet at six in the square.
siete | Mi alarma suena a las *siete*. | My alarm goes off at seven.
ocho | El concierto empieza a las *ocho* en punto. | The concert starts at eight sharp.
nueve | La tienda cierra a las *nueve* hoy. | The store closes at nine today.
diez | Necesito *diez* dólares para el taxi. | I need ten dollars for the taxi.
once | El vuelo sale a las *once* de la mañana. | The flight leaves at eleven in the morning.
doce | Al mediodía son las *doce* exactas. | At noon it's twelve o'clock sharp.
trece | Mi prima acaba de cumplir *trece* años. | My cousin just turned thirteen years old.
catorce | Hay *catorce* sillas alrededor de la mesa. | There are fourteen chairs around the table.
quince | Mi hermana cumple *quince* este sábado. | My sister turns fifteen this Saturday.
dieciséis | El boleto cuesta *dieciséis* pesos. | The ticket costs sixteen pesos.
diecisiete | Llegaron *diecisiete* amigos a la cena. | Seventeen friends came to dinner.
dieciocho | A los *dieciocho* aprendió a manejar. | At eighteen he learned to drive.
diecinueve | Faltan *diecinueve* días para las vacaciones. | There are nineteen days until vacation.
veinte | La pizza llegó en *veinte* minutos. | The pizza arrived in twenty minutes.
veintiuno | Hoy es el día *veintiuno* del mes. | Today is the twenty-first of the month.
veintidós | Ese edificio tiene *veintidós* pisos. | That building has twenty-two floors.
veintitrés | Somos *veintitrés* alumnos en esta clase. | There are twenty-three students in this class.
veintiséis | Mi hermano mayor tiene *veintiséis* años. | My older brother is twenty-six years old.
treinta | Solo tengo *treinta* minutos para almorzar. | I only have thirty minutes for lunch.
cuarenta | Caminamos *cuarenta* minutos bajo el sol. | We walked forty minutes under the sun.
cincuenta | Esa camisa cuesta *cincuenta* dólares. | That shirt costs fifty dollars.
sesenta | Una hora tiene *sesenta* minutos exactos. | An hour has exactly sixty minutes.
setenta | Mi abuelo cumplió *setenta* en marzo. | My grandpa turned seventy in March.
ochenta | El bus iba a *ochenta* por la avenida. | The bus was going eighty down the avenue.
noventa | Faltan *noventa* metros para la esquina. | It's ninety meters to the corner.
cien | Hay más de *cien* canciones en esta lista. | There are over a hundred songs on this list.
m número | Anota mi *número* en tu celular. | Save my number in your phone.
más | Dos *más* tres son cinco. | Two plus three equals five.
menos | Diez *menos* cuatro son seis. | Ten minus four equals six.
por (matemáticas) | Tres *por* tres siempre da nueve. | Three times three always gives nine.
dividido entre | Ocho *dividido entre* dos da cuatro. | Eight divided by two gives four.
igual a | Cinco más cinco es *igual a* diez. | Five plus five equals ten.
f mitad | Me comí la *mitad* del pastel sola. | I ate half of the cake by myself.
m doble | Pide el *doble* de salsa, por favor. | Ask for double sauce, please.
f cuenta | ¿Nos trae la *cuenta*, por favor? | Could you bring us the bill, please?
contar | Ayúdame a *contar* las monedas del frasco. | Help me count the coins in the jar.
sumar | Falta *sumar* la propina al total. | We still need to add the tip to the total.
restar | Tienes que *restar* el descuento primero. | You have to subtract the discount first.
buenos días | *Buenos días*, ¿qué van a desayunar? | Good morning, what are you having for breakfast?
buenas tardes | *Buenas tardes*, ¿tienen mesa afuera? | Good afternoon, do you have a table outside?
buenas noches | *Buenas noches*, que descansen muy bien. | Good night, sleep really well.
¿cómo estás? | ¡Ey, Sofía! ¿*Cómo estás* esta semana? | Hey, Sofía! How are you this week?
¿cómo está? | Señor Gómez, ¿*cómo está* su familia? | Mr. Gómez, how is your family?
muy bien | Hoy dormí genial y estoy *muy bien*. | I slept great today and I'm doing very well.
más o menos | ¿Entendiste el tema? — *Más o menos*. | Did you understand the topic? — So-so.
todo bien | Gracias por preguntar, por acá *todo bien*. | Thanks for asking, all good over here.
¿y tú? | Yo voy al cine, ¿*y tú*? | I'm going to the movies, and you?
¿y usted? | Yo trabajo en el centro, ¿*y usted*? | I work downtown, and you?
hasta luego | Ya me bajo aquí; *hasta luego*. | I'm getting off here; see you later.
hasta pronto | Fue lindo verte; *hasta pronto*, amiga. | It was lovely seeing you; see you soon, friend.
hasta mañana | Cierra bien la puerta; *hasta mañana*. | Lock the door well; see you tomorrow.
nos vemos | *Nos vemos* el viernes en tu casa. | See you Friday at your house.
cuídate | Maneja despacio y *cuídate* mucho. | Drive slowly and take good care.
cuídese | Gracias por la visita, *cuídese* mucho. | Thanks for visiting, take good care.
que te vaya bien | *Que te vaya bien* en tu nuevo trabajo. | Hope it goes well at your new job.
feliz cumpleaños | ¡*Feliz cumpleaños*! Pásala increíble hoy. | Happy birthday! Have an amazing time today.
felicidades | ¡*Felicidades* por pasar el examen! | Congratulations on passing the exam!
buen viaje | *Buen viaje*, avísame cuando aterrices. | Have a good trip, text me when you land.
buen fin de semana | ¡*Buen fin de semana* para todos! | Have a nice weekend, everyone!
un placer | *Un placer* trabajar contigo esta tarde. | A pleasure working with you this afternoon.
encantado | *Encantado* de conocer por fin a tu hermano. | Delighted to finally meet your brother.
a la orden | Cualquier duda, estamos *a la orden*. | Any questions, we're happy to help.
pase adelante | No se quede afuera, *pase adelante*. | Don't stay outside, come right in.
siéntate | *Siéntate* aquí, ya te sirvo agua. | Sit down here, I'll pour you some water.
siéntese | Por favor, *siéntese* mientras llamo al doctor. | Please sit down while I call the doctor.
espera un momento | *Espera un momento*, ya busco las llaves. | Wait a moment, I'll grab the keys.
un momento, por favor | *Un momento, por favor*, ya le confirmo. | One moment, please, let me check for you.
saludos | Mándale *saludos* a tu mamá de mi parte. | Send my regards to your mom.
m señor | Ese *señor* nos indicó el camino. | That gentleman showed us the way.
f señora | La *señora* de la tienda es súper amable. | The lady at the shop is super kind.
f señorita | Buenas tardes, *señorita*, ¿me vende un boleto? | Good afternoon, miss, can I buy a ticket?
amable | El mesero fue muy *amable* con nosotros. | The waiter was very kind to us.
educado | Tu hijo siempre es tan *educado*. | Your son is always so polite.
yo | *Yo* prefiero el té bien caliente. | I prefer my tea nice and hot.
tú | ¿*Tú* vienes a la cena o te quedas? | Are you coming to dinner or staying home?
vos | ¿*Vos* sabés dónde dejaron el mate? | Do you know where they left the mate?
usted | ¿*Usted* conoce algún buen café cerca? | Do you know a good café nearby?
él | *Él* siempre llega antes que nadie. | He always arrives before anyone else.
ella | *Ella* baila salsa mejor que todos. | She dances salsa better than everyone.
nosotros | *Nosotros* cocinamos hoy y ustedes lavan. | We cook today and you guys wash up.
ustedes | ¿*Ustedes* ya probaron las empanadas de aquí? | Have you all tried the empanadas here?
ellos | *Ellos* juegan fútbol todos los sábados. | They play soccer every Saturday.
ellas | *Ellas* vienen de viaje desde Lima. | They're traveling here from Lima.
mi | *Mi* mochila pesa demasiado hoy. | My backpack is way too heavy today.
tu | Me encantó *tu* foto de las montañas. | I loved your photo of the mountains.
su | Señor, se le olvidó *su* paraguas. | Sir, you forgot your umbrella.
nuestro | *Nuestro* barrio es muy tranquilo de noche. | Our neighborhood is very quiet at night.
este | *Este* bus va directo al aeropuerto. | This bus goes straight to the airport.
ese | Pásame *ese* plato limpio, por favor. | Pass me that clean plate, please.
aquel | *Aquel* árbol tiene flores amarillas. | That tree over there has yellow flowers.
me | *Me* encanta escuchar música mientras cocino. | I love listening to music while cooking.
te | *Te* llamo apenas salga de clase. | I'll call you as soon as I leave class.
se | Él *se* levanta súper temprano cada día. | He gets up super early every day.
y | Compramos pan, queso *y* frutas frescas. | We bought bread, cheese, and fresh fruit.
o | ¿Prefieres agua fría *o* limonada? | Do you prefer cold water or lemonade?
pero | Quiero salir, *pero* está lloviendo fuerte. | I want to go out, but it's raining hard.
porque | Llegué tarde *porque* había mucho tráfico. | I arrived late because there was heavy traffic.
que | El libro *que* me prestaste es increíble. | The book that you lent me is incredible.
en | Mis llaves están *en* la mesa pequeña. | My keys are on the small table.
de | Vengo *de* la casa de mis tíos. | I'm coming from my aunt and uncle's place.
a | Vamos *a* la plaza por un helado. | Let's go to the square for ice cream.
con | Siempre tomo el café *con* poca azúcar. | I always drink coffee with little sugar.
sin | Hoy salí *sin* chaqueta y tengo frío. | Today I left without a jacket and I'm cold.
para | Estas flores son *para* tu cumpleaños. | These flowers are for your birthday.
por | Caminamos *por* el parque después de cenar. | We walked through the park after dinner.
el | *El* perro duerme bajo la mesa. | The dog is sleeping under the table.
la | *La* ventana está abierta por el calor. | The window is open because of the heat.
los | *Los* niños corren por todo el patio. | The kids are running all over the yard.
las | *Las* nubes hoy se ven muy oscuras. | The clouds look very dark today.
un | Necesito *un* minuto para pensar bien. | I need a minute to think carefully.
una | Vimos *una* película vieja anoche. | We watched an old movie last night.
ser | Mi hermana quiere *ser* arquitecta. | My sister wants to be an architect.
estar | Mis padres *están* de viaje en Cusco. | My parents are traveling in Cusco.
tener | Hoy no *tengo* tiempo para conversar. | Today I don't have time to chat.
ir | Mañana *vamos* al mercado bien temprano. | Tomorrow we're going to the market early.
hacer | ¿Qué planes vas a *hacer* este sábado? | What plans are you going to make this Saturday?
haber | *Hay* mucha gente esperando el tren. | There are a lot of people waiting for the train.
querer | *Quiero* aprender a cocinar comida peruana. | I want to learn to cook Peruvian food.
poder | No *puedo* abrir esta puerta vieja. | I can't open this old door.
deber | *Debes* dormir más si estás cansado. | You should sleep more if you're tired.
saber | ¿*Sabes* tocar la guitarra eléctrica? | Do you know how to play electric guitar?
conocer | Todavía no *conozco* la ciudad de Quito. | I haven't been to Quito yet.
dar | Le *di* un abrazo enorme a mi abuela. | I gave my grandma a huge hug.
decir | Nadie me *dijo* que cambiaron la hora. | Nobody told me they changed the time.
ver | Ayer *vi* a tu primo en el supermercado. | Yesterday I saw your cousin at the supermarket.
venir | ¿Puedes *venir* un rato esta noche? | Can you come over for a bit tonight?
salir | Vamos a *salir* antes de que oscurezca. | Let's leave before it gets dark.
poner | *Pon* la leche en el refrigerador. | Put the milk in the fridge.
llegar | El tren va a *llegar* a tiempo hoy. | The train is going to arrive on time today.
pasar | ¿Qué *pasó* con tu teléfono ayer? | What happened with your phone yesterday?
quedar | Mi casa *queda* frente al parque central. | My house is across from the central park.
hablar | *Hablamos* un rato mientras tomamos té. | We chat for a while while having tea.
comer | Me muero de ganas de *comer* ceviche. | I'm dying to eat ceviche.
beber | En verano hay que *beber* mucha agua. | In summer you have to drink plenty of water.
tomar | ¿Quieres *tomar* un café en la esquina? | Want to grab a coffee on the corner?
vivir | Sueño con *vivir* cerca del mar algún día. | I dream of living near the sea someday.
trabajar | Hoy me toca *trabajar* desde casa. | Today it's my turn to work from home.
estudiar | Voy a la biblioteca para *estudiar* mejor. | I go to the library to study better.
aprender | Me encanta *aprender* palabras nuevas cada día. | I love learning new words every day.
gustar | Me *gusta* mucho el olor del pan caliente. | I really like the smell of warm bread.
necesitar | *Necesito* cargar mi celular ahora mismo. | I need to charge my phone right now.
llamar | Te voy a *llamar* cuando llegue allá. | I'm going to call you when I get there.
llamarse | ¿Cómo *se llama* esa canción tan alegre? | What is that super upbeat song called?
f palabra | No me sale esa *palabra* en español. | That word won't come to me in Spanish.
f letra | Escribe tu nombre en *letra* grande. | Write your name in big letters.
f frase | Me encanta esa *frase* de tu abuelo. | I love that saying of your grandpa's.
f pregunta | Qué buena *pregunta* hiciste en clase. | What a good question you asked in class.
f respuesta | Todavía espero la *respuesta* del jefe. | I'm still waiting for the boss's answer.
m ejemplo | Dame un *ejemplo* más fácil, por favor. | Give me an easier example, please.
m libro | Ese *libro* está buenísimo, no paro. | That book is really great, I can't stop.
m cuaderno | Anota la fecha en tu *cuaderno*. | Write the date down in your notebook.
m diccionario | Busqué la palabra en el *diccionario*. | I looked the word up in the dictionary.
f página | Abre el libro en la *página* diez. | Open the book to page ten.
m lápiz | Se rompió la punta de mi *lápiz*. | The tip of my pencil broke.
m bolígrafo | ¿Me prestas un *bolígrafo* azul? | Can you lend me a blue pen?
f goma | Préstame la *goma* para borrar esto. | Lend me the eraser to rub this out.
f regla | Usa la *regla* para hacer la línea. | Use the ruler to draw the line.
m papel | No queda *papel* en la impresora. | There's no paper left in the printer.
f pizarra | El profe escribió todo en la *pizarra*. | The teacher wrote everything on the board.
m marcador | Este *marcador* negro ya no pinta. | This black marker doesn't write anymore.
f mochila | Dejé mis lentes dentro de la *mochila*. | I left my glasses inside the backpack.
m texto | Lee el *texto* primero en voz baja. | Read the text quietly first.
m alfabeto | Ya me sé casi todo el *alfabeto*. | I already know almost the whole alphabet.
f vocal | La palabra agua empieza con *vocal*. | The word water starts with a vowel.
f consonante | Esa *consonante* suena suave en español. | That consonant sounds soft in Spanish.
m acento | Me gusta mucho tu *acento* colombiano. | I really like your Colombian accent.
f tilde | No olvides poner la *tilde* en café. | Don't forget to put the accent mark on café.
leer | Antes de dormir me gusta *leer* un poco. | Before bed I like to read a little.
escribir | Mañana voy a *escribir* la carta. | Tomorrow I'm going to write the letter.
escuchar | Me relaja *escuchar* la lluvia de noche. | It relaxes me to listen to the rain at night.
repetir | ¿Puedes *repetir* tu número más lento? | Can you repeat your number slower?
entender | Ahora ya empiezo a *entender* todo. | Now I'm finally starting to understand everything.
pronunciar | Esa palabra cuesta *pronunciar* rápido. | That word is hard to pronounce fast.
deletrear | ¿Me puedes *deletrear* tu apellido? | Can you spell your last name for me?
practicar | Hay que *practicar* todos los días un rato. | You have to practice a little every day.
repasar | Hoy toca *repasar* antes del examen. | Today it's time to review before the exam.
copiar | Déjame *copiar* la dirección de la tienda. | Let me copy down the shop's address.
subrayar | Voy a *subrayar* las fechas importantes. | I'm going to underline the important dates.
rojo | Me compré un suéter *rojo* bien abrigado. | I bought myself a really warm red sweater.
azul | Hoy el cielo está *azul* sin nubes. | Today the sky is blue without clouds.
verde | Prefiero el té *verde* sin azúcar. | I prefer green tea without sugar.
amarillo | Qué lindo ese taxi *amarillo* antiguo. | How cute that old yellow taxi is.
negro | Mi gato *negro* siempre duerme al sol. | My black cat always sleeps in the sun.
blanco | Pintaron toda la sala de *blanco*. | They painted the whole living room white.
gris | Hoy amaneció el día muy *gris*. | We woke up to a very gray day.
café | Compré una mochila *café* muy cómoda. | I bought a very comfortable brown backpack.
marrón | Encontré una billetera *marrón* en la banca. | I found a brown wallet on the bench.
rosado | Compramos flores de color *rosado*. | We bought pink flowers.
naranja | Mi equipo juega de camiseta *naranja*. | My team plays in an orange jersey.
morado | Ese vestido *morado* te queda genial. | That purple dress looks great on you.
celeste | La bandera tiene franjas de *celeste*. | The flag has light blue stripes.
dorado | Lleva un anillo *dorado* muy sencillo. | She wears a very simple gold ring.
plateado | Ese carro *plateado* se ve nuevecito. | That silver car looks brand new.
oscuro | Ya está muy *oscuro* para caminar solos. | It's too dark to walk alone now.
luminoso | Tu apartamento es súper *luminoso*. | Your apartment is super bright.
colorido | El mercado estaba lleno y *colorido*. | The market was packed and colorful.
m color | ¿Cuál es tu *color* favorito? | What is your favorite color?
f forma | Esa nube tiene *forma* de corazón. | That cloud has the shape of a heart.
m círculo | Hagan un *círculo* con las sillas. | Make a circle with the chairs.
m cuadrado | Corta el queso en un *cuadrado* grande. | Cut the cheese into a big square.
m triángulo | Esa señal tiene forma de *triángulo*. | That sign is shaped like a triangle.
m rectángulo | La bandera es un *rectángulo* largo. | The flag is a long rectangle.
m óvalo | Dibuja un *óvalo* para la cara. | Draw an oval for the face.
f estrella | Mira esa *estrella* tan brillante hoy. | Look at that really bright star tonight.
m corazón | Gracias de *corazón* por venir hoy. | Thanks from the bottom of my heart for coming.
f línea | Espera detrás de la *línea* amarilla. | Wait behind the yellow line.
m punto | Este *punto* del mapa queda cerca. | This dot on the map is close by.
f curva | Baja la velocidad en la *curva*. | Slow down on the curve.
redondo | Busco un espejo *redondo* para el baño. | I'm looking for a round mirror for the bathroom.
plano | En esta zona el terreno es muy *plano*. | The ground is very flat in this area.
recto | Sigue *recto* hasta llegar al semáforo. | Go straight until you hit the traffic light.
m lunes | El *lunes* empiezo clases de baile. | On Monday I start dance classes.
m martes | Los *martes* hay oferta en el cine. | On Tuesdays there's a deal at the theater.
m miércoles | El *miércoles* nos vemos para almorzar. | On Wednesday we'll meet for lunch.
m jueves | Ya casi es viernes, hoy es *jueves*. | It's almost Friday, today's Thursday.
m viernes | El *viernes* salimos con los del trabajo. | On Friday we go out with the coworkers.
m sábado | El *sábado* siempre desayuno bien tarde. | On Saturday I always eat breakfast really late.
m domingo | El *domingo* almorzamos en casa de mamá. | On Sunday we eat lunch at Mom's.
m enero | En *enero* hace calor en Buenos Aires. | In January it's hot in Buenos Aires.
m febrero | Mi papá nació en *febrero*. | My dad was born in February.
m marzo | En *marzo* vuelven las clases de nuevo. | In March classes start up again.
m abril | En *abril* casi siempre llueve aquí. | In April it almost always rains here.
m mayo | En *mayo* celebramos el día de mamá. | In May we celebrate Mother's Day.
m junio | Mi viaje a México es en *junio*. | My trip to Mexico is in June.
m julio | En *julio* vamos a la montaña juntos. | In July we go to the mountains together.
m agosto | El viento de *agosto* vuela los sombreros. | The August wind blows hats away.
m septiembre | En *septiembre* llegan las fiestas patrias. | In September the national holidays arrive.
m octubre | En *octubre* empieza el clima fresco. | In October the cool weather starts.
m noviembre | En *noviembre* celebran Día de Muertos. | In November they celebrate Day of the Dead.
m diciembre | En *diciembre* toda la familia se reúne. | In December the whole family gets together.
f primavera | En *primavera* se llena el parque de flores. | In spring the park fills up with flowers.
m verano | El *verano* pasado fuimos a la costa. | Last summer we went to the coast.
m otoño | En *otoño* me encantan los días frescos. | In autumn I love the cool days.
m invierno | Este *invierno* traje dos abrigos gruesos. | This winter I brought two thick coats.
f estación | ¿Cuál es tu *estación* favorita del año? | What is your favorite season of the year?
m día | Hoy tuve un *día* bastante largo. | Today I had a pretty long day.
f semana | Esta *semana* estoy lleno de reuniones. | This week I'm packed with meetings.
m mes | El próximo *mes* me mudo de apartamento. | Next month I'm moving apartments.
m año | El *año* nuevo lo pasamos en la playa. | We spent New Year's at the beach.
hoy | *Hoy* hace un sol espectacular afuera. | Today it's gorgeously sunny outside.
mañana | *Mañana* madrugo para ir al aeropuerto. | Tomorrow I'm up early for the airport.
ayer | *Ayer* comimos tacos riquísimos en el centro. | Yesterday we ate amazing tacos downtown.
f fecha | ¿Qué *fecha* es tu cumpleaños? | What date is your birthday?
m fin de semana | Qué rápido pasó este *fin de semana*. | How fast this weekend went by.
m calendario | Anota la cita en el *calendario*. | Mark the appointment on the calendar.
m feriado | Mañana es *feriado*, no abren las oficinas. | Tomorrow's a holiday, offices are closed.
también | Yo *también* voy al mercado contigo. | I'm going to the market with you too.
tampoco | No tengo sueño, y él *tampoco*. | I'm not sleepy, and he isn't either.
solo | Traje *solo* un bolso pequeño hoy. | I brought only one small bag today.
muy | Esa película es *muy* divertida. | That movie is very fun.
mucho | Hoy caminé *mucho* por el centro. | Today I walked a lot downtown.
poco | Duermo *poco* cuando tomo café tarde. | I sleep little when I drink coffee late.
demasiado | Le pusiste *demasiado* chile a la salsa. | You put too much chili in the salsa.
bastante | Ya practicamos *bastante* por hoy. | We've already practiced enough for today.
todo | Gracias por *todo*, eres un sol. | Thanks for everything, you're a sweetheart.
nada | No pasa *nada*, lo arreglamos luego. | No big deal, we'll fix it later.
algo | ¿Quieres comer *algo* antes de salir? | Do you want to eat something before leaving?
alguien | *Alguien* tocó la puerta dos veces. | Someone knocked on the door twice.
nadie | A esta hora no hay *nadie* aquí. | At this hour there's nobody here.
nunca | *Nunca* había visto un atardecer así. | I'd never seen a sunset like that.
siempre | Ella *siempre* trae una sonrisa linda. | She always brings a lovely smile.
todavía | ¿*Todavía* estás en la oficina? | Are you still at the office?
ya | *Ya* terminamos, vámonos a cenar. | We're done already, let's go eat dinner.
ahora | *Ahora* no puedo, te llamo después. | I can't right now, I'll call you later.
entonces | ¿*Entonces* nos vemos en la esquina? | So we're meeting on the corner then?
luego | *Luego* te cuento todo con calma. | I'll tell you everything calmly later.
después | *Después* del almuerzo tomamos un café. | After lunch we'll grab a coffee.
antes | Llegué *antes* que todos los demás. | I arrived before everyone else.
primero | *Primero* descansa un poco en la sala. | First rest a bit in the living room.
pronto | Ojalá nos volvamos a ver *pronto*. | Hopefully we'll see each other again soon.
casi | *Casi* pierdo el bus esta mañana. | I almost missed the bus this morning.
aquí | Quédate *aquí*, ya vuelvo en un minuto. | Stay here, I'll be back in a minute.
allá | El café queda *allá*, cruzando el parque. | The café is over there, across the park.
ahí | Dejé tu suéter *ahí* en la silla. | I left your sweater right there on the chair.
cerca | El banco queda muy *cerca* de casa. | The bank is very close to home.
lejos | No queda tan *lejos* si vas en metro. | It's not that far if you take the subway.
¿qué onda? | ¡*Qué onda*, amigo! ¿Cómo te va? | What's up, friend? How's it going?
¿qué más? | *Qué más*, parce, ¿listo para hoy? | What's up, buddy, ready for today?
¿cómo andas? | Hola, Diego, ¿*cómo andas*? | Hi, Diego, how's it going?
¡tanto tiempo! | ¡*Tanto tiempo*! Qué alegría verte aquí. | Long time no see! So glad to see you here.
ahí te aviso | Si salgo temprano, *ahí te aviso*. | If I get out early, I'll let you know.
ya llegué | ¡*Ya llegué*, estoy abriendo la puerta! | I'm here, I'm opening the door!
ya me voy | Bueno, *ya me voy* antes del tráfico. | Alright, I'm heading out before traffic.
pásala bien | *Pásala bien* en el concierto de hoy. | Have a good time at tonight's concert.
buscar | Estoy *buscando* mis llaves por todos lados. | I'm looking for my keys everywhere.
encontrar | No logro *encontrar* un buen lugar aquí. | I can't manage to find a good spot here.
mirar | *Mira* qué linda quedó la mesa. | Look how pretty the table turned out.
oír | No logro *oír* bien con tanto ruido. | I can't hear well with so much noise.
pensar | Déjame *pensar* qué cocinamos hoy. | Let me think about what we're cooking today.
creer | No *creo* que alcancemos a llegar antes. | I don't think we'll make it earlier.
sentir | Hoy me *siento* mucho más tranquilo. | Today I feel much calmer.
amar | *Amo* el olor de la lluvia fresca. | I love the smell of fresh rain.
odiar | *Odio* hacer fila cuando tengo prisa. | I hate waiting in line when I'm in a hurry.
esperar | *Espérame* en la esquina de la plaza. | Wait for me on the corner of the square.
preguntar | Voy a *preguntar* si todavía tienen mesas. | I'm going to ask if they still have tables.
pedir | Voy a *pedir* arroz con pollo y jugo. | I'm going to order chicken and rice with juice.
responder | No alcancé a *responder* tu mensaje ayer. | I didn't get to reply to your text yesterday.
ayudar | ¿Me *ayudas* a bajar estas cajas? | Can you help me bring these boxes down?
usar | Siempre *uso* bicicleta para ir al centro. | I always use a bike to go downtown.
comprar | Necesito *comprar* pan y café molido. | I need to buy bread and ground coffee.
pagar | ¿Cómo quieres *pagar*, efectivo o tarjeta? | How do you want to pay, cash or card?
costar | ¿Cuánto *cuesta* esa gorra azul? | How much does that blue cap cost?
ganar | Ayer *ganó* nuestro equipo al final. | Yesterday our team won at the end.
perder | Siempre *pierdo* el bus por dos minutos. | I always miss the bus by two minutes.
empezar | ¿A qué hora *empieza* la clase hoy? | What time does class start today?
terminar | Apenas *termine* aquí te marco. | As soon as I finish here I'll call you.
abrir | ¿Puedes *abrir* la ventana un poquito? | Can you open the window a little bit?
cerrar | No olvides *cerrar* bien la puerta. | Don't forget to lock the door well.
entrar | *Entra*, ya está listo el almuerzo. | Come on in, lunch is ready.
volver | ¿A qué hora *vuelves* del trabajo hoy? | What time are you coming back from work today?
dormir | Hoy necesito *dormir* por lo menos ocho horas. | Today I need to sleep at least eight hours.
caminar | Prefiero *caminar* si el clima está lindo. | I prefer walking if the weather is nice.
correr | Todas las mañanas salgo a *correr* temprano. | Every morning I go out running early.
manejar | Aprendí a *manejar* en el pueblo de mi tío. | I learned to drive in my uncle's town.
viajar | Me muero por *viajar* a Colombia este año. | I'm dying to travel to Colombia this year.
bailar | Nadie quiere *bailar* primero en la fiesta. | Nobody wants to dance first at the party.
jugar | ¿Vamos a *jugar* cartas en el patio? | Shall we play cards on the patio?
recordar | No puedo *recordar* dónde dejé el boleto. | I can't remember where I left the ticket.
olvidar | Nunca *olvides* llevar agua a la caminata. | Never forget to bring water on the hike.
f familia | El domingo se junta toda mi *familia*. | On Sunday my whole family gets together.
f persona | Es una *persona* súper noble y alegre. | She's a super kind and cheerful person.
f gente | La *gente* aquí siempre saluda al entrar. | People here always say hello coming in.
m hombre | Ese *hombre* vende los mejores tamales. | That man sells the best tamales.
f mujer | La *mujer* de rojo es mi profesora. | The woman in red is my teacher.
m niño | El *niño* ríe con su perro nuevo. | The boy is laughing with his new dog.
f niña | Esa *niña* ya sabe leer muy bien. | That girl already knows how to read well.
m amigo | Mi *amigo* vive a dos cuadras de aquí. | My friend lives two blocks from here.
f amiga | Hoy ceno con mi mejor *amiga*. | Tonight I'm having dinner with my best friend.
f mamá | Mi *mamá* cocina la mejor sopa del mundo. | My mom cooks the best soup in the world.
m papá | Mi *papá* siempre trae pan por la tarde. | My dad always brings bread in the afternoon.
m hermano | Mi *hermano* trabaja lejos de la ciudad. | My brother works far from the city.
f hermana | Mi *hermana* toca el violín muy lindo. | My sister plays the violin so nicely.
m hijo | Su *hijo* acaba de empezar la escuela. | Her son just started school.
f hija | Nuestra *hija* cumple siete años mañana. | Our daughter turns seven tomorrow.
f abuela | Mi *abuela* siempre me guarda galletas. | My grandma always saves cookies for me.
m abuelo | Mi *abuelo* cuenta historias increíbles. | My grandpa tells incredible stories.
m esposo | Su *esposo* prepara un café riquísimo. | Her husband makes delicious coffee.
f novia | Me presentó a su *novia* el viernes. | He introduced me to his girlfriend on Friday.
m vecino | El *vecino* nos prestó una silla extra. | The neighbor lent us an extra chair.
fa agua | ¿Me pasas el *agua* fría de la mesa? | Can you pass me the cold water on the table?
m pan | El *pan* recién hecho huele increíble. | Freshly baked bread smells incredible.
f leche | Se acabó la *leche* para el desayuno. | We ran out of milk for breakfast.
m café | Sin *café* en la mañana no arranco. | Without coffee in the morning I can't start.
m té | ¿Quieres un *té* de manzanilla caliente? | Do you want a hot chamomile tea?
m jugo | Pedí un *jugo* de mango bien frío. | I ordered a nice cold mango juice.
f cerveza | Vamos por una *cerveza* después del trabajo. | Let's go for a beer after work.
m vino | Traje una botella de *vino* tinto. | I brought a bottle of red wine.
m huevo | ¿Cómo quieres el *huevo*, frito o revuelto? | How do you want your egg, fried or scrambled?
m queso | Estas arepas tienen mucho *queso*. | These arepas have lots of cheese.
f carne | Esta *carne* asada quedó en su punto. | This grilled meat turned out just right.
m pollo | Cocinamos *pollo* con arroz y ensalada. | We cooked chicken with rice and salad.
m arroz | Mi abuela hace el *arroz* perfecto. | My grandma makes the perfect rice.
p frijoles | No pueden faltar los *frijoles* en casa. | Beans can never be missing at home.
f tortilla | Pásame una *tortilla* calientita, por favor. | Pass me a warm tortilla, please.
f sopa | Con este frío provoca una *sopa* caliente. | In this cold a hot soup sounds great.
m helado | Vamos por un *helado* de chocolate. | Let's go get a chocolate ice cream.
m desayuno | El *desayuno* ya está servido en el patio. | Breakfast is served on the patio.
m almuerzo | ¿Qué hay hoy para el *almuerzo*? | What's for lunch today?
f cena | Preparé pasta rápida para la *cena*. | I made quick pasta for dinner.
f fruta | Siempre compro *fruta* fresca en la feria. | I always buy fresh fruit at the street market.
f manzana | Llevo una *manzana* roja en la mochila. | I have a red apple in my backpack.
m plátano | Me gusta el *plátano* frito con arroz. | I like fried plantain with rice.
m aguacate | Este *aguacate* está perfecto para comer. | This avocado is perfect to eat.
m tomate | Pica dos *tomates* para la salsa. | Chop two tomatoes for the salsa.
m chile | Cuidado, ese *chile* verde pica muchísimo. | Careful, that green chili is super spicy.
f casa | Nuestra *casa* queda cerca del parque. | Our house is near the park.
m apartamento | Su *apartamento* tiene un balcón enorme. | His apartment has a huge balcony.
m cuarto | Necesito ordenar mi *cuarto* hoy mismo. | I need to tidy up my room right now.
f cocina | Toda la fiesta terminó en la *cocina*. | The whole party ended up in the kitchen.
m baño | Disculpe, ¿dónde queda el *baño*? | Excuse me, where is the bathroom?
f sala | Pon las flores en la *sala*. | Put the flowers in the living room.
m jardín | Mi mamá cuida mucho su *jardín*. | My mom takes great care of her garden.
f puerta | Tocaron la *puerta* hace un segundo. | Someone knocked on the door a second ago.
f ventana | Cierra la *ventana*, entra mucho viento. | Close the window, a lot of wind is coming in.
f llave | No encuentro la *llave* de la entrada. | I can't find the front door key.
f cama | Mi *cama* está demasiado cómoda hoy. | My bed is way too comfortable today.
f mesa | Ayúdame a poner la *mesa*, por favor. | Help me set the table, please.
f silla | Jala una *silla* y únete a la charla. | Pull up a chair and join the chat.
m plato | Tu *plato* se ve increíble hoy. | Your dish looks amazing today.
m vaso | Tráeme un *vaso* de agua con hielo. | Bring me a glass of water with ice.
f taza | Quiero otra *taza* de café, por favor. | I'd like another cup of coffee, please.
m refrigerador | Guarda el pastel en el *refrigerador*. | Put the cake in the fridge.
m alquiler | Ya subió otra vez el *alquiler*. | The rent went up again.
grande | Este apartamento es *grande* y fresco. | This apartment is big and breezy.
pequeño | Es un pueblo *pequeño*, pero encantador. | It's a small town, but charming.
bueno | Qué *bueno* verte tan contento hoy. | How good to see you so happy today.
malo | Hoy hace un clima *malo* para salir. | The weather is bad for going out today.
nuevo | Estrené zapatos *nuevos* esta mañana. | I wore my new shoes for the first time today.
viejo | Ese café *viejo* nunca falla. | That old café never fails.
joven | Mi jefe es bastante *joven* y relajado. | My boss is pretty young and relaxed.
bonito | Qué *bonito* quedó el patio con luces. | How pretty the patio looks with lights.
feo | No seas malo, no está tan *feo*. | Don't be mean, it's not that ugly.
largo | Hoy fue un día súper *largo*. | Today was a super long day.
corto | Vamos por el camino más *corto*. | Let's take the shorter way.
alto | Tu primo se puso muy *alto*. | Your cousin got really tall.
rápido | Qué *rápido* pasó todo este mes. | How fast this whole month went by.
lento | El tráfico está súper *lento* hoy. | Traffic is super slow today.
caliente | Cuidado, la sopa está muy *caliente*. | Careful, the soup is really hot.
frío | Me gusta el jugo bien *frío*. | I like my juice nice and cold.
caro | En el aeropuerto todo es muy *caro*. | Everything at the airport is really expensive.
barato | En esa esquina se come *barato* y rico. | On that corner you eat cheap and well.
fácil | Esta receta es súper *fácil* de hacer. | This recipe is super easy to make.
difícil | Al principio se ve *difícil*, luego no. | At first it looks hard, later it doesn't.
abierto | ¿Todavía está *abierto* el mercado? | Is the market still open?
cerrado | Qué pena, el banco ya está *cerrado*. | What a shame, the bank is already closed.
listo | ¿Ya estás *listo* para salir? | Are you ready to head out yet?
ocupado | Perdón, hoy ando súper *ocupado*. | Sorry, I'm super busy today.
tranquilo | Quédate *tranquilo*, todo va a salir bien. | Stay calm, everything will turn out fine.
m tiempo | No me alcanzó el *tiempo* hoy. | I didn't have enough time today.
f hora | ¿A qué *hora* nos encontramos mañana? | What time are we meeting tomorrow?
m minuto | Dame un *minuto* y salgo enseguida. | Give me a minute and I'll be right out.
f mañana | Nos vemos mañana por la *mañana*. | See you tomorrow morning.
f tarde | En la *tarde* bajamos a la playa. | In the afternoon we'll go down to the beach.
f noche | La *noche* está perfecta para caminar. | Tonight is perfect for a walk.
m reloj | Mi *reloj* se quedó sin batería. | My watch ran out of battery.
temprano | Mañana salimos bien *temprano* hacia allá. | Tomorrow we leave super early to go there.
tarde | Perdón por llegar tan *tarde*. | Sorry for arriving so late.
ahora mismo | Necesito resolver eso *ahora mismo*. | I need to sort that out right now.
próximo | El *próximo* viernes nos toca celebrar. | Next Friday it's our turn to celebrate.
a tiempo | Por suerte llegamos *a tiempo* al vuelo. | Luckily we made the flight on time.
f ciudad | Me encanta caminar por esta *ciudad*. | I love walking around this city.
m pueblo | El *pueblo* de mis abuelos es precioso. | My grandparents' town is gorgeous.
m barrio | En este *barrio* hay cafés riquísimos. | There are delicious cafés in this neighborhood.
f calle | Cruza la *calle* en la esquina. | Cross the street at the corner.
m parque | Los domingos se llena el *parque*. | On Sundays the park fills up.
m carro | Dejé el *carro* cerca de la farmacia. | I left the car near the pharmacy.
m bus | El *bus* tarda veinte minutos en pasar. | The bus takes twenty minutes to come.
m metro | Mejor vamos en *metro*, hay tráfico. | Better take the subway, there's traffic.
m taxi | Pedimos un *taxi* porque está lloviendo. | We called a taxi because it's raining.
m tren | El *tren* cruza toda la montaña. | The train crosses the entire mountain.
m avión | Es la primera vez que viajo en *avión*. | It's my first time traveling by plane.
m aeropuerto | Salimos rumbo al *aeropuerto* a las cinco. | We leave for the airport at five.
m hotel | El *hotel* queda frente a la playa. | The hotel is right across from the beach.
m supermercado | Paso por el *supermercado* al volver. | I'll stop by the supermarket on the way back.
f tienda | Esa *tienda* vende fruta riquísima. | That shop sells amazing fruit.
f farmacia | Voy a la *farmacia* por unas pastillas. | I'm going to the pharmacy for some pills.
m hospital | El *hospital* queda a cinco cuadras. | The hospital is five blocks away.
m cine | ¿Vamos al *cine* este jueves? | Shall we go to the movies this Thursday?
a la derecha | Dobla *a la derecha* en el semáforo. | Turn right at the traffic light.
a la izquierda | La tienda queda *a la izquierda*. | The store is on the left.
f ropa | Tienes que doblar tu *ropa* limpia. | You have to fold your clean clothes.
f camisa | Qué elegante esa *camisa* blanca. | How sharp that white shirt is.
m zapato | Me aprieta un poco este *zapato*. | This shoe pinches me a little.
f chaqueta | Lleva *chaqueta*, en la noche refresca. | Bring a jacket, it gets chilly at night.
m sombrero | Ponte *sombrero*, el sol está fuerte. | Put on a hat, the sun is strong.
f bolsa | ¿Tiene una *bolsa* de papel, por favor? | Do you have a paper bag, please?
m clima | Qué rico está el *clima* hoy. | How nice the weather is today.
m sol | Salió el *sol* después de la tormenta. | The sun came out after the storm.
f lluvia | La *lluvia* no nos dejó salir ayer. | The rain didn't let us go out yesterday.
m viento | Hace mucho *viento* en la costa hoy. | It's really windy on the coast today.
m calor | Qué *calor* hace en este bus. | It's so hot on this bus.
llover | Parece que va a *llover* pronto. | It looks like it's going to rain soon.
hacer frío | En julio *hace frío* por la mañana. | In July it's cold in the morning.
nublado | Aunque esté *nublado*, igual vamos. | Even if it's cloudy, we're still going.
¿qué? | ¿*Qué* dijiste? No alcancé a escuchar. | What did you say? I didn't catch it.
¿quién? | ¿*Quién* dejó este café en la mesa? | Who left this coffee on the table?
¿cuál? | ¿*Cuál* es tu comida favorita de aquí? | Which is your favorite food from here?
¿dónde? | ¿*Dónde* compraste esos tenis tan lindos? | Where did you buy those nice sneakers?
¿cuándo? | ¿*Cuándo* nos volvemos a juntar todos? | When are we all getting together again?
¿por qué? | ¿*Por qué* llegaste tan temprano hoy? | Why did you arrive so early today?
¿cómo? | ¿*Cómo* se llega desde aquí al metro? | How do you get to the subway from here?
¿cuánto? | ¿*Cuánto* cuesta el kilo de aguacates? | How much is a kilo of avocados?
¿en serio? | ¿*En serio*? No te creo ni un poquito. | Seriously? I don't believe you a bit.
¿verdad? | Hoy hace calor, ¿*verdad*? | It's hot today, right?
cocinar | Me relaja *cocinar* con música suave. | Cooking with soft music relaxes me.
limpiar | El sábado nos toca *limpiar* la sala. | On Saturday it's our turn to clean the living room.
descansar | Por fin puedo *descansar* un buen rato. | Finally I can rest for a good while.
levantarse | Me cuesta *levantarme* los lunes temprano. | It's hard for me to get up early on Mondays.
acostarse | Anoche me *acosté* tardísimo viendo series. | Last night I went to bed super late watching shows.
charlar | Qué rico *charlar* así sin apuro. | How nice to chat like this without rushing.
reírse | No puedo parar de *reírme* con esto. | I can't stop laughing at this.
llorar | Esa película me hizo *llorar* un poco. | That movie made me cry a little.
traer | ¿Me puedes *traer* una servilleta? | Can you bring me a napkin?
¿aceptan tarjeta? | Disculpe, ¿*aceptan tarjeta* o solo efectivo? | Excuse me, do you take cards or cash only?
para llevar | Dame dos empanadas *para llevar*, por favor. | Give me two empanadas to go, please.
¿hay wifi? | Perdone, ¿*hay wifi* aquí en el café? | Excuse me, is there Wi-Fi here in the café?
qué rico | ¡*Qué rico* huele tu almuerzo! | Your lunch smells so delicious!
está buenísimo | Prueba este ceviche, ¡*está buenísimo*! | Try this ceviche, it's really good!
m perro | Mi *perro* mueve la cola al verme. | My dog wags his tail when he sees me.
m gato | El *gato* se durmió sobre mi cuaderno. | The cat fell asleep on my notebook.
m pájaro | Un *pájaro* canta cada mañana en mi balcón. | A bird sings every morning on my balcony.
feliz | Estoy súper *feliz* de volver a casa. | I'm super happy to be back home.
triste | Hoy se ve un poco *triste* tu amigo. | Your friend looks a little sad today.
enojado | No estoy *enojado*, solo estoy cansado. | I'm not angry, I'm just tired.
cansado | Llego súper *cansado* después del trabajo. | I get home super tired after work.
nervioso | Estaba muy *nervioso* antes de hablar. | I was very nervous before speaking.
preocupado | No estés *preocupado*, va a llegar bien. | Don't be worried, she'll arrive safely.
tener miedo | No *tengas miedo*, habla tranquilo nomás. | Don't be afraid, just speak calmly.
tener hambre | Ya *tengo hambre*, ¿pedimos algo ya? | I'm hungry already, should we order?
tener sed | *Tengo sed*, tráeme un vaso de agua. | I'm thirsty, bring me a glass of water.
extrañar | Te voy a *extrañar* muchísimo este mes. | I'm going to miss you so much this month.
ahorita | *Ahorita* bajo, solo agarro mi bolsa. | I'll come right down, just grabbing my bag.
ahí voy | Espérame afuera, *ahí voy* en un segundo. | Wait outside, I'm coming in a second.
ya casi llego | No te vayas, *ya casi llego* al bar. | Don't leave, I'm almost at the bar.
me avisas | Cuando llegues a casa *me avisas*. | Let me know when you get home.
no manches | ¡*No manches*, qué suerte tuviste hoy! | No way, how lucky you were today!
¡qué padre! | ¡*Qué padre* quedó tu cuarto nuevo! | How cool your new room turned out!
dale | *Dale*, nos juntamos a las ocho. | Sounds good, let's meet at eight.
doler | Me *duele* un poco la garganta hoy. | My throat hurts a little today.
m viaje | Qué *viaje* tan largo pero increíble. | What a long yet incredible trip.
m vuelo | Nuestro *vuelo* sale con media hora de retraso. | Our flight is leaving half an hour late.
m equipaje | Ya salió tu *equipaje* en la banda. | Your luggage is already out on the belt.
m retraso | El tren viene con un *retraso* grande. | The train is running with a big delay.
m recuerdo | Compré un *recuerdo* para mi hermana. | I bought a souvenir for my sister.
empacar | Todavía no empiezo a *empacar* la maleta. | I haven't started packing my suitcase yet.
reservar | Mejor *reservamos* la mesa desde hoy. | Better reserve the table starting today.
cancelar | Tuvieron que *cancelar* por la lluvia. | They had to cancel because of the rain.
abordar | Ya empezaron a *abordar* nuestro vuelo. | They already started boarding our flight.
hacer fila | Nos tocó *hacer fila* veinte minutos. | We had to stand in line twenty minutes.
m dinero | Me falta *dinero* para el taxi. | I'm short on money for the taxi.
m precio | Pregunta el *precio* antes de subir. | Ask the price before getting in.
f oferta | Encontré una *oferta* buenísima ayer. | I found a really great deal yesterday.
ahorrar | Quiero *ahorrar* para viajar en verano. | I want to save up to travel in summer.
gastar | Intento no *gastar* tanto en café afuera. | I try not to spend so much on takeout coffee.
f alegría | Qué *alegría* verte después de tanto tiempo. | What a joy to see you after so long.
f calma | Respira hondo y tómalo con *calma*. | Take a deep breath and take it easy.
f confianza | Tengo mucha *confianza* en ti, amigo. | I have a lot of trust in you, friend.
f duda | Si tienes alguna *duda*, dime nomás. | If you have any doubt, just tell me.
simpático | Tu compañero nuevo es muy *simpático*. | Your new coworker is really nice.
amigable | Todo el equipo fue súper *amigable*. | The whole team was super friendly.
tímido | Al principio él es bastante *tímido*. | At first he's pretty shy.
valiente | Qué *valiente* fuiste al mudarte solo. | How brave you were to move out alone.
paciente | Gracias por ser tan *paciente* conmigo. | Thanks for being so patient with me.
chévere | Qué *chévere* suena tu plan del sábado. | How cool your Saturday plan sounds.
bacán | Este lugar está súper *bacán*, volvamos. | This place is super cool, let's come back.
genial | ¡*Genial*! Entonces confirmo la mesa. | Awesome! Then I'll confirm the table.
buena onda | Tu primo me cayó súper *buena onda*. | Your cousin gave me great vibes.
qué pena | ¡*Qué pena*, hoy no alcanzo a ir! | What a shame, I can't make it today!
¡no puede ser! | ¡*No puede ser*! Se nos pasó el bus. | No way! We missed the bus.
¡ándale! | ¡*Ándale*, apúrate que ya nos vamos! | Come on, hurry up, we're leaving!
¡órale! | ¡*Órale*, qué rápido arreglaste esto! | Whoa, how fast you fixed that!
ni modo | Ya cerró la panadería; *ni modo*. | The bakery closed; oh well.
al tiro | Te paso la foto *al tiro*. | I'll send you the photo right away.
de una | ¿Vamos por tacos? — ¡*De una*! | Let's go for tacos? — I'm in!
plata | No traje mucha *plata* hoy encima. | I didn't bring much money on me today.
platicar | Qué gusto *platicar* contigo un rato. | So nice chatting with you for a bit.
mande | ¿*Mande*? No te escuché bien desde allá. | Pardon? I didn't hear you from over there.
además | Está rico y, *además*, es barato. | It's tasty and, besides, it's cheap.
sin embargo | Llovió; *sin embargo*, la pasamos genial. | It rained; however, we had a great time.
aunque | Voy igual *aunque* haga un poco de frío. | I'm going anyway even though it's chilly.
mientras | Haz el café *mientras* yo corto el pan. | Make the coffee while I slice the bread.
por eso | Estaba cansado, *por eso* no salí ayer. | I was tired, that's why I didn't go out.
en realidad | *En realidad*, prefiero quedarme hoy aquí. | Actually, I'd rather stay here today.
despertarse | Siempre me *despierto* antes de la alarma. | I always wake up before the alarm.
dormirse | Ayer me *dormí* con la luz prendida. | Yesterday I fell asleep with the light on.
quedarse dormido | Perdón, me *quedé dormido* esta mañana. | Sorry, I overslept this morning.
ducharse | Voy a *ducharme* rápido antes de salir. | I'm going to shower quick before heading out.
ponerse | *Ponte* un suéter que afuera corre viento. | Put on a sweater, it's windy outside.
quitarse | *Quítate* los zapatos al entrar, por favor. | Take off your shoes coming in, please.
apurarse | *Apúrate*, que ya llega el taxi. | Hurry up, the taxi is almost here.
relajarse | Hoy toca *relajarse* y no pensar en nada. | Today it's about relaxing and clearing our minds.
divertirse | Espero que se *diviertan* mucho esta noche. | I hope you all have a lot of fun tonight.
preocuparse | No te *preocupes*, yo llevo la comida. | Don't worry, I'll bring the food.
enojarse | No vale la pena *enojarse* por eso. | It's not worth getting mad about that.
alegrarse | Me *alegro* mucho por tu noticia. | I'm really glad about your news.
calmarse | *Cálmate*, respira y cuéntame qué pasó. | Calm down, breathe, and tell me what happened.
equivocarse | Todos nos *equivocamos* al principio. | We all make mistakes at first.
acordarse de | ¿Te *acuerdas de* ese café del centro? | Do you remember that café downtown?
olvidarse de | No te *olvides de* cerrar la ventana. | Don't forget to close the window.
darse cuenta de | No me *di cuenta de* la hora. | I didn't realize what time it was.
despedirse | Me voy a *despedir* de tus papás. | I'm going to say goodbye to your parents.
mudarse | El mes que viene nos *mudamos* juntos. | Next month we're moving in together.
pensar en | Toda la tarde estuve *pensando en* eso. | All afternoon I was thinking about that.
soñar con | Anoche *soñé con* un viaje a la selva. | Last night I dreamed about a jungle trip.
contar con | Siempre puedes *contar con* mi apoyo. | You can always count on my support.
confiar en | *Confío en* ti con los ojos cerrados. | I trust you with my eyes closed.
llevarse bien con | Me *llevo bien con* mis vecinos. | I get along well with my neighbors.
volver a | Ojalá *vuelva a* salir el sol mañana. | Hopefully the sun comes out again tomorrow.
dejar de | Por fin *dejó de* llover afuera. | It finally stopped raining outside.
acabar de | *Acabo de* llegar a la estación. | I just arrived at the station.
tratar de | Siempre *trato de* dormir ocho horas. | I always try to sleep eight hours.
a menudo | Nos juntamos *a menudo* los domingos. | We get together often on Sundays.
de vez en cuando | Salgo a correr *de vez en cuando*. | I go running once in a while.
casi nunca | *Casi nunca* tomo refresco en casa. | I hardly ever drink soda at home.
a veces | *A veces* trabajo desde un café tranquilo. | Sometimes I work from a quiet café.
de repente | *De repente* empezó un viento fuertísimo. | Suddenly a super strong wind started.
poco a poco | *Poco a poco* vas hablando más suelto. | Little by little you're speaking more smoothly.
de verdad | ¿*De verdad* te vas mañana temprano? | Are you really leaving early tomorrow?
de nuevo | Qué gusto verte *de nuevo* por aquí. | So nice to see you around here again.
f playa | El sábado vamos temprano a la *playa*. | On Saturday we're going early to the beach.
m trabajo | Por suerte me gusta mucho mi *trabajo*. | Luckily I really like my job.
f fiesta | Esta noche hay *fiesta* donde mi primo. | Tonight there's a party at my cousin's.
m regalo | Qué lindo *regalo* me trajiste de viaje. | What a sweet gift you brought me from your trip.
f música | Sube un poco esa *música* alegre. | Turn up that happy music a bit.
m partido | Hoy todos miran el *partido* en casa. | Today everyone's watching the match at home.
f cabeza | Me duele un poco la *cabeza* hoy. | My head hurts a little today.
m ruido | No aguanto el *ruido* de la calle. | I can't stand the street noise.
`;
const MEET = Object.fromEntries(MEET_TEXT.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => {
  const [id, es, en] = l.split(' | ').map(s => s.trim());
  return [id, [es, en]];
}));
