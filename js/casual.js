// The Casual page: short Latin American chats (text threads & spoken conversations), then every casual theme from words.js.
// Lines: [speaker, Spanish, English, optional expanded form for texting abbreviations].
// Speaker 1 is "you", on the right. 0 has a woman's voice and 1 a man's.
const CHATS = [
  /* ---------- TEXT THREADS (14) ---------- */
  { id: 't-queonda', kind: 'text', name: '¿Qué onda? (Mexico 🇲🇽)', level: 'A1', lines: [
    [0, 'holaa q haces?', 'heyyy what are you doing?', 'Hola, ¿qué haces?'],
    [1, 'nada, aki en casa todavia. y tu?', 'nothing, still here at home. and you?', 'Nada, aquí en casa todavía. ¿Y tú?'],
    [0, 'en el trabajo, bien aburrido 😅', 'at work, super bored'],
    [1, 'chale. a q hora sales?', 'dang. what time do you get off?', 'Chale. ¿A qué hora sales?'],
    [0, 'a las 6. tienes plan pal finde?', 'at 6. got plans for the weekend?', 'A las seis. ¿Tienes plan para el fin de semana?'],
    [1, 'nel, todavia no. vamos por tacos?', 'nah, not yet. wanna get tacos?', 'No, todavía no. ¿Vamos por tacos?'],
    [0, 'va q va! tqm', 'sounds like a plan! luv u', '¡Va que va! Te quiero mucho.'],
    [1, 'ntp yo paso por ti a las 8', 'no worries I will pick you up at 8', 'No te preocupes, yo paso por ti a las ocho.'],
  ] },
  { id: 't-abrev', kind: 'text', name: 'Abbreviation overload', level: 'B1', lines: [
    [0, 'oye tienes tiempo mñn?', 'hey do you have time tomorrow?', 'Oye, ¿tienes tiempo mañana?'],
    [1, 'la vdd creo q si, xq?', 'honestly I think yes, why?', 'La verdad creo que sí, ¿por qué?'],
    [0, 'ps vamos a comer algo con los demas', 'well let us grab food with the others', 'Pues vamos a comer algo con los demás.'],
    [1, 'me encantaria pero ando sin feria ahorita', 'would love to but I am broke right now'],
    [0, 'ntp yo invito, bn?', 'no worries my treat, okay?', 'No te preocupes, yo invito, ¿bien?'],
    [1, 'neta?? tkm mil gracias', 'for real?? love u thanks a ton', '¿Neta? Te quiero mucho, mil gracias.'],
    [0, 'de nada! te mando msj mas tarde', 'you are welcome! I will text you later', '¡De nada! Te mando mensaje más tarde.'],
    [1, 'sale, bss!', 'deal, kisses!', 'Sale, besos.'],
  ] },
  { id: 't-voseo', kind: 'text', name: 'Mate and plans (Argentina 🇦🇷)', level: 'B1', lines: [
    [1, 'Che, ¿venís a tomar unos mates hoy?', 'Hey, are you coming over for some mate today?'],
    [0, '¡Re sí! ¿Tenés facturas?', 'Totally yes! Do you have pastries?'],
    [1, 'Obvio, compré medialunas recién saliditas', 'Obviously, I bought fresh croissants'],
    [0, 'Sos lo más. Llego en veinte', 'You are the best. I will arrive in twenty'],
    [1, 'Dale, no te apures. Te espero tranqui', 'Cool, do not rush. I will wait calmly'],
    [0, '¿Llevo algo más?', 'Should I bring anything else?'],
    [1, 'Traete ganas de charlar nomás', 'Just bring yourself ready to chat'],
    [0, 'Hecho, ya salgo para el bondi', 'Done, heading to the bus now'],
  ] },
  { id: 't-paisa', kind: 'text', name: 'Un tintico (Colombia 🇨🇴)', level: 'A2', lines: [
    [0, 'Hola parce, ¿cómo vas?', 'Hey buddy, how are you doing?'],
    [1, 'Todo bien, gracias. ¿Y vos qué tal?', 'All good, thanks. And how about you?'],
    [0, 'Acá en un trancón horrible, qué pena llegar tarde', 'Stuck in awful traffic, so sorry for running late'],
    [1, 'Tranquilo, no pasa nada. Yo te pido un tinto', 'Relax, no problem. I will order you a black coffee'],
    [0, '¡Qué bacano! Ya casi llego a la esquina', 'How awesome! Almost at the corner'],
    [1, '¡Hágale pues, acá te espero!', 'Go for it then, waiting for you here!'],
    [0, 'Uy gracias, me salvaste la tarde', 'Oh thanks, you saved my afternoon'],
  ] },
  { id: 't-pr', kind: 'text', name: '¿Qué es la que hay? (Puerto Rico 🇵🇷)', level: 'B1', lines: [
    [0, '¡Wepa pana! ¿Qué es la que hay pa hoy?', 'Hey friend! What is going on today?', '¡Wepa pana! ¿Qué es la que hay para hoy?'],
    [1, 'Aquí bregando con la universidad, bien cansao', 'Here dealing with university, really tired', 'Aquí bregando con la universidad, bien cansado.'],
    [0, 'Uff te entiendo. ¿Vamos a janguear un rato?', 'Oof I feel you. Wanna hang out a bit?'],
    [1, 'Brutal, necesito un chin de aire fresco', 'Awesome, I need a tiny bit of fresh air'],
    [0, 'Dale, cojo la guagua y te aviso', 'Alright, I will catch the bus and let you know'],
    [1, 'Perfecto, nos vemos en la plaza', 'Perfect, see you at the plaza'],
  ] },
  { id: 't-chile', kind: 'text', name: 'Al tiro (Chile 🇨🇱)', level: 'B2', lines: [
    [1, 'Hola, ¿alcanzas a venir hoy? Hay once en mi casa', 'Hi, can you make it today? There is afternoon tea at my place'],
    [0, '¡Qué bacán! ¿Cachai si va a llover?', 'How awesome! Do you know if it is going to rain?'],
    [1, 'No creo po, salió el sol recién', 'I do not think so, the sun just came out'],
    [0, 'Buena, entonces voy al tiro después de la pega', 'Nice, then I am coming right away after work'],
    [1, 'Ya po, trae palta si pasai por la feria', 'Alright then, bring avocado if you pass the market'],
    [0, 'Obvio, cero fome la tarde hoy', 'Obviously, definitely not a boring afternoon today'],
  ] },
  { id: 't-flirt', kind: 'text', name: 'Flirting by text', level: 'A2', lines: [
    [1, 'Oye, me acordé de ti ahorita 😊', 'Hey, I just thought of you right now'],
    [0, '¿Ah sí? ¿Y qué estabas pensando?', 'Oh really? And what were you thinking?'],
    [1, 'Que tu risa me encanta demasiado', 'That I love your laugh way too much'],
    [0, 'Para ya, me vas a hacer sonrojar', 'Stop it already, you are going to make me blush'],
    [1, 'Misión cumplida. ¿Cuándo nos vemos?', 'Mission accomplished. When do we see each other?'],
    [0, 'Depende de qué plan traigas', 'Depends what plan you have in mind'],
    [1, 'Cocino para ti el viernes. ¿Te late?', 'I will cook for you Friday. Sound good?'],
    [0, '¡¿Sabes cocinar?! Ok, ahora sí me convenciste', 'You can cook?! Okay, now you convinced me'],
  ] },
  { id: 't-tarde', kind: 'text', name: 'Running late', level: 'A2', lines: [
    [0, '¿Dónde vienes? Ya estoy en la entrada', 'Where are you? I am already at the entrance'],
    [1, '¡¡Perdón!! Se me fue el autobús', 'Sorry!! I missed the bus'],
    [0, '¿Otra vez? 😅', 'Again?'],
    [1, 'Llego en cinco minutos, te lo juro', 'I will be there in five minutes, I swear'],
    [0, 'O sea en veinte', 'So in twenty then'],
    [1, 'Me conoces muy bien. Ve entrando sin mí', 'You know me too well. Go on in without me'],
    [0, 'Está bien, te guardo un lugar al lado', 'All right, I will save you a seat next to me'],
  ] },
  { id: 't-super', kind: 'text', name: 'From the supermarket', level: 'A2', lines: [
    [1, 'Estoy en el súper. ¿Falta algo en casa?', 'I am at the supermarket. Are we missing anything at home?'],
    [0, 'Leche, pan, huevos y papel', 'Milk, bread, eggs and toilet paper'],
    [1, '¿Qué pan compro?', 'Which bread do I buy?'],
    [0, 'El normal de siempre', 'The usual normal one'],
    [1, 'Amor, aquí hay como veinte tipos de pan', 'Love, there are like twenty kinds of bread here'],
    [0, 'Mándame foto pues', 'Send me a photo then'],
    [1, 'Tarde, ya eché un pastel de tres leches', 'Too late, I already tossed in a tres leches cake'],
    [0, 'Cásate conmigo ya', 'Marry me already'],
  ] },
  { id: 't-visto', kind: 'text', name: 'Left on read', level: 'B1', lines: [
    [0, '¿Viste mi mensaje?', 'Did you see my message?'],
    [0, 'Me dejaste en visto y ni gracias. Qué bonito', 'You left me on read and not even a thanks. Nice'],
    [1, 'Perdón, andaba corriendo en mil cosas hoy', 'Sorry, I was running around doing a thousand things today'],
    [0, 'Ok.', 'Ok.'],
    [1, 'Ay no, ok con punto. ¿Estás enojada conmigo?', 'Oh no, ok with a period. Are you mad at me?'],
    [0, 'Un poquito. Salías en línea todo el rato', 'A little. You showed as online the whole time'],
    [1, 'Tienes razón, debí escribir aunque fuera un segundo', 'You are right, I should have texted even for a second'],
    [0, 'Gracias por entender. Te marco mejor, ¿sí?', 'Thanks for understanding. I will call you instead, okay?'],
  ] },
  { id: 't-cancela', kind: 'text', name: 'Cancelling plans', level: 'A2', lines: [
    [1, 'Oye, qué pena, hoy no voy a poder ir', 'Hey, so sorry, I will not be able to go today'],
    [0, '¿Todo bien? ¿Pasó algo?', 'Everything okay? Did something happen?'],
    [1, 'Solo me duele muchísimo la cabeza', 'I just have a terrible headache'],
    [0, '¡No pasa nada! Descansa y tómate un té calentito', 'No worries! Rest and have a warm tea'],
    [1, 'Gracias por ser tan buena onda. ¿Lo dejamos pal sábado?', 'Thanks for being so cool about it. Shall we move it to Saturday?', 'Gracias por ser tan buena onda. ¿Lo dejamos para el sábado?'],
    [0, 'Claro que sí. Mañana me avisas cómo sigues', 'Of course. Let me know tomorrow how you are feeling'],
  ] },
  { id: 't-audio', kind: 'text', name: 'The endless voice note', level: 'B1', lines: [
    [0, 'Te mandé un audio rápido', 'I sent you a quick voice note'],
    [1, '¿¿Siete minutos?? Eso ya es un pódcast', 'Seven minutes?? That is a whole podcast'],
    [0, '¡Es que pasó demasiado chisme!', 'A lot of drama happened!'],
    [1, 'No puedo escuchar ahorita. Resúmelo en dos líneas', 'Cannot listen right now. Sum it up in two lines'],
    [0, 'Sofía y Tomás volvieron otra vez', 'Sofia and Tomas got back together again'],
    [1, '¿¿QUÉ?? No me digas eso', 'WHAT?? Do not tell me that'],
    [0, 'Júramelo que no le cuentas a nadie', 'Swear you will not tell anyone'],
    [1, 'Espérame que ya busco mis audífonos', 'Hold on I am finding my headphones right now'],
  ] },
  { id: 't-equivocado', kind: 'text', name: 'Wrong chat', level: 'B1', lines: [
    [1, 'Creo que me estoy enamorando de Camila', 'I think I am falling in love with Camila'],
    [0, 'Ehh. Soy Camila', 'Um. I am Camila'],
    [1, 'Tierra trágame. Era otro chat', 'Ground swallow me whole. That was another chat'],
    [0, 'Tarde, ya lo leí todo jaja', 'Too late, already read all of it haha'],
    [1, 'Me mudo a la Patagonia, adiós', 'Moving to Patagonia, bye'],
    [0, 'No te vayas. A mí también me gustas un poquito', 'Do not go. I like you a little bit too'],
    [1, '¿En serio me lo dices?', 'Are you seriously telling me that?'],
    [0, 'En serio. ¿Un café mañana?', 'Seriously. Coffee tomorrow?'],
  ] },
  { id: 't-venta', kind: 'text', name: 'Selling a bike online', level: 'B1', lines: [
    [0, 'Buenas, ¿todavía tiene la bicicleta disponible?', 'Hi, is the bicycle still available?'],
    [1, 'Hola, sí, todavía la tengo en venta.', 'Hi, yes, I still have it for sale.'],
    [0, '¿Cuál es el último precio, con todo respeto?', 'What is the lowest price, with all respect?'],
    [1, 'En cien dólares, como dice el anuncio.', 'A hundred dollars, as the ad says.'],
    [0, 'Le doy ochenta y paso por ella ahorita mismo.', 'I will give you eighty and pick it up right now.'],
    [1, 'En noventa cerramos trato y le regalo el candado.', 'At ninety it is a deal and I will include the lock.'],
    [0, 'Hecho. ¿Le parece bien a las cinco?', 'Deal. Does five o clock work for you?'],
    [1, 'Perfecto, le mando la ubicación por aquí.', 'Perfect, I will send you the location here.'],
  ] },

  /* ---------- SPOKEN CONVERSATIONS (10) ---------- */
  { id: 's-buenosdias', kind: 'talk', name: 'Good morning', level: 'A1', lines: [
    [0, '¡Buenos días, amor! ¿Dormiste bien?', 'Good morning, love! Did you sleep well?'],
    [1, 'Más o menos. Hacía frío sin ti.', 'So-so. It was cold without you.'],
    [0, 'Ay, qué lindo. Ya voy haciendo el café.', 'Aw, how sweet. I am making the coffee now.'],
    [1, 'Eres la mejor. ¿Tienes algo hoy?', 'You are the best. Do you have plans today?'],
    [0, 'Solo trabajo en la mañana. A la tarde estoy libre.', 'Just work in the morning. Free in the afternoon.'],
    [1, 'Buenísimo, vamos a caminar por el parque.', 'Awesome, let us go walk in the park.'],
  ] },
  { id: 's-cita', kind: 'talk', name: 'Asking someone out', level: 'A2', lines: [
    [1, 'Oye, ¿qué planes tienes este sábado?', 'Hey, what plans do you have this Saturday?'],
    [0, 'Ninguno todavía. ¿Por qué?', 'None yet. Why?'],
    [1, '¿Te gustaría salir a tomar algo conmigo?', 'Would you like to go out for a drink with me?'],
    [0, '¡Sí, me encantaría! ¿A dónde vamos?', 'Yes, I would love to! Where shall we go?'],
    [1, 'Abrieron una terraza muy bonita cerca del centro.', 'They opened a lovely rooftop terrace near downtown.'],
    [0, 'Suena perfecto. ¿Nos vemos a las ocho?', 'Sounds perfect. Shall we meet at eight?'],
    [1, 'Listo, paso por ti a esa hora.', 'Done, I will pick you up then.'],
  ] },
  { id: 's-cenar', kind: 'talk', name: 'What are we eating?', level: 'A2', lines: [
    [0, 'Me muero de hambre. ¿Qué cenamos hoy?', 'I am starving. What are we having for dinner today?'],
    [1, 'No sé. ¿Qué se te antoja?', 'I do not know. What are you craving?'],
    [0, 'Lo que sea, decide tú.', 'Whatever, you decide.'],
    [1, '¡Siempre dices eso! ¿Pizza?', 'You always say that! Pizza?'],
    [0, 'Ay no, comimos pizza ayer.', 'Oh no, we had pizza yesterday.'],
    [1, '¿Ves? Sí te importa.', 'See? You do care.'],
    [0, 'Está bien: hacemos arepas. Yo cocino y tú lavas los platos.', 'All right: we will make arepas. I cook and you wash the dishes.'],
    [1, 'Trato hecho.', 'Deal.'],
  ] },
  { id: 's-despues', kind: 'talk', name: 'After the first date', level: 'A2', lines: [
    [0, '¿Llegaste bien a tu casa?', 'Did you get home okay?'],
    [1, 'Sí, acabo de entrar. La pasé increíble contigo.', 'Yes, just got inside. I had an amazing time with you.'],
    [0, 'Yo también. Hacía tiempo que no me reía tanto.', 'Me too. It has been a while since I laughed that much.'],
    [1, 'Es que eres súper divertida. ¿Nos vemos otra vez?', 'You are just super fun. Will we see each other again?'],
    [0, 'Claro que sí. La próxima vez elijo yo el lugar.', 'Of course. Next time I pick the spot.'],
    [1, 'Perfecto. Descansa y sueña bonito.', 'Perfect. Rest up and sweet dreams.'],
  ] },
  { id: 's-pelea', kind: 'talk', name: 'A small disagreement', level: 'B1', lines: [
    [1, '¿Qué pasa? ¿Estás molesta conmigo?', 'What is wrong? Are you upset with me?'],
    [0, 'No. Todo bien.', 'No. All good.'],
    [1, 'Por tu tono no suena así.', 'From your tone it does not sound like it.'],
    [0, 'Dijiste que me llamabas y te esperé toda la noche.', 'You said you would call and I waited for you all night.'],
    [1, 'Tienes toda la razón. Se me pasó por completo y lo siento mucho.', 'You are completely right. It slipped my mind and I am really sorry.'],
    [0, 'Gracias por reconocerlo. Solo quería que me avisaras.', 'Thanks for owning up to it. I just wanted you to let me know.'],
    [1, 'No vuelve a pasar. ¿Me perdonas si te invito un helado?', 'It will not happen again. Do you forgive me if I treat you to ice cream?'],
    [0, 'Dos bolas. Y tú eliges la película.', 'Two scoops. And you pick the movie.'],
  ] },
  { id: 's-maldia', kind: 'talk', name: 'A rough day', level: 'B1', lines: [
    [0, 'Hoy fue un día pesadísimo en la oficina.', 'Today was an exhausting day at the office.'],
    [1, 'Ay, qué mal. ¿Quieres contarme qué pasó?', 'Oh, that sucks. Do you want to tell me what happened?'],
    [0, 'Salió todo al revés y mi jefe no paraba de pedir cambios.', 'Everything went backwards and my boss kept asking for changes.'],
    [1, 'Ven, te doy un abrazo. Ya se acabó el día.', 'Come here, let me give you a hug. The day is over now.'],
    [0, 'Gracias, de verdad necesitaba escuchar eso.', 'Thanks, I really needed to hear that.'],
    [1, 'Voy a preparar algo rico mientras tú descansas.', 'I will make something tasty while you rest.'],
  ] },
  { id: 's-tienda', kind: 'talk', name: 'At a market stall (Andes)', level: 'A2', lines: [
    [1, 'Buenas tardes, ¿me regala medio kilo de aguacates?', 'Good afternoon, could you kindly give me half a kilo of avocados?'],
    [0, '¡Con mucho gusto! ¿Los quiere para hoy o para mañana?', 'With pleasure! Do you want them for today or tomorrow?'],
    [1, 'Para hoy en la noche, por favor.', 'For tonight, please.'],
    [0, 'Estos están buenísimos, bien maduritos. ¿Algo más?', 'These are wonderful, nice and ripe. Anything else?'],
    [1, 'Sí, unos limones y un poquito de cilantro.', 'Yes, a few limes and a little cilantro.'],
    [0, 'Listo, son cuatro dólares con la ñapa incluida.', 'All set, four dollars with a little extra thrown in.'],
  ] },
  { id: 's-taxi', kind: 'talk', name: 'In a taxi', level: 'B1', lines: [
    [0, 'Buenas, ¿me lleva cerca del Parque Central?', 'Hello, can you take me near Central Park?'],
    [1, 'Claro que sí, súbase. ¿Tiene prisa?', 'Of course, hop in. Are you in a hurry?'],
    [0, 'Un poco, porque a esta hora se pone pesado el tráfico.', 'A bit, because traffic gets heavy at this hour.'],
    [1, 'Si gusta tomamos la calle de arriba, por ahí fluye mejor.', 'If you like we can take the upper street, it moves better there.'],
    [0, '¡Excelente! Déjeme en la esquina de la farmacia, por favor.', 'Excellent! Drop me at the corner by the pharmacy, please.'],
    [1, 'Aquí mero llegamos. Que le vaya muy bien.', 'Here we are. Have a great rest of your day.'],
  ] },
  { id: 's-distancia', kind: 'talk', name: 'Long distance', level: 'B1', lines: [
    [0, 'Te extraño muchísimo hoy.', 'I miss you so much today.'],
    [1, 'Yo también, cielo. Solo faltan doce días para vernos.', 'Me too, sweetie. Only twelve days left until we see each other.'],
    [0, 'Se me está haciendo eterno.', 'It is feeling like forever.'],
    [1, 'Piensa en el café que vamos a tomar frente al mar.', 'Think about the coffee we are going to have facing the ocean.'],
    [0, 'Ya quiero que sea viernes.', 'I already want it to be Friday.'],
    [1, '¿Hacemos videollamada en la noche para cenar juntos?', 'Shall we video call tonight to have dinner together?'],
  ] },
  { id: 's-debate', kind: 'talk', name: 'Friendly debate over coffee', level: 'C1', lines: [
    [0, 'Si bien respeto tu postura, dudo que la ciudad mejore sin transporte público serio.', 'While I respect your view, I doubt the city improves without serious public transit.'],
    [1, 'Te entiendo, pero no se trata solo de buses: también influye cómo diseñamos los barrios.', 'I hear you, yet it is not only about buses: how we design neighborhoods matters too.'],
    [0, 'En eso te doy la razón; la distancia al trabajo define media vida.', 'I grant you that; the commute defines half your life.'],
    [1, 'Ojalá algún día logremos equilibrar ambas cosas sin encarecer el alquiler.', 'Hopefully someday we manage to balance both without driving up rent.'],
    [0, 'Cueste lo que cueste, al menos hoy coincidimos en pedir otro café.', 'Whatever it takes, at least today we agree on ordering another coffee.'],
  ] },
];

const CASUAL_GROUPS = [
  ['text', 'Texting', ['Casual texting basics', 'Text abbreviations', 'Texting and internet culture']],
  ['greetings', 'Greetings & glue', ['Casual greetings']],
  ['sweet', 'Sweet talk', ['Flirting and sweet talk']],
  ['slang', 'Pan-LatAm slang', ['Everyday LatAm slang', 'Street and nightlife', 'Humor and banter', 'Colloquial C1 mastery', 'Irony, wit and double meanings']],
  ['mx', 'Mexico 🇲🇽', ['Mexican casual and slang']],
  ['co', 'Colombia 🇨🇴', ['Colombian casual and slang']],
  ['ar', 'Argentina/Uruguay 🇦🇷', ['Argentine and Uruguayan casual']],
  ['car', 'Caribbean 🇨🇺🇵🇷🇩🇴', ['Caribbean casual and slang']],
  ['cl', 'Andes & Chile 🇨🇱🇵🇪', ['Andean and Chilean casual']],
  ['chats', 'Regional chats', ['Everyday regional chats']],
];

const groupWords = id => {
  const g = CASUAL_GROUPS.find(x => x[0] === id);
  return g ? g[2].flatMap(n => THEMES.find(t => t.name === n)?.words || []) : [];
};
const CHAT_KINDS = [['text', 'Text threads'], ['talk', 'Conversations']], kindOf = c => c.kind || 'talk';
const casualView = { chat: 't-queonda', group: 'text', en: true, play: null };
function stopChat() { clearTimeout(casualView.play); casualView.play = null; }

function drawCasual(ui) {
  const { $, speak, voices, getVoice, drill } = ui;
  const openGroups = CASUAL_GROUPS.filter(g => groupWords(g[0]).length);
  if (!openGroups.some(g => g[0] === casualView.group) && openGroups.length) casualView.group = openGroups[0][0];
  const g = openGroups.find(x => x[0] === casualView.group) || openGroups[0];
  const gw = g ? groupWords(g[0]) : [];
  const allChat = CHATS.find(c => c.id === casualView.chat) || CHATS[0];
  const kind = kindOf(allChat);
  const chats = CHATS.filter(c => kindOf(c) === kind);
  const sum = $('casual-sum');
  if (sum) sum.textContent = `${CASUAL.length} everyday lines, slang and regional phrases from across Latin America, plus ${CHATS.length} chats.`;
  $('chat-kinds').innerHTML = CHAT_KINDS.map(([k, label]) => `<button type="button" class="pill${k === kind ? ' on' : ''}" data-ck="${k}">${label}</button>`).join('');
  $('chat-tabs').innerHTML = chats.map(c => `<button type="button" class="pill${c.id === allChat.id ? ' on' : ''}" data-c="${c.id}">${esc(c.name)}</button>`).join('');
  $('chat-en').textContent = casualView.en ? 'Hide English' : 'Show English';
  $('chat-play').textContent = casualView.play ? 'Stop' : 'Play the chat';
  $('chat').innerHTML = allChat.lines.map(([sp, es, en, full], i) => `<button type="button" class="bub${sp ? ' me' : ''}" data-li="${i}" lang="es"><b>${esc(es)}</b>${full ? `<i lang="es">${esc(full)}</i>` : ''}${casualView.en ? `<span lang="en">${esc(en)}</span>` : ''}</button>`).join('');
  $('casual-tabs').innerHTML = openGroups.map(x => `<button type="button" class="pill${x[0] === g[0] ? ' on' : ''}" data-g="${x[0]}">${esc(x[1])} <span class="cnt">${groupWords(x[0]).length}</span></button>`).join('');
  $('casual-list').innerHTML = `<div class="wl">${gw.map(w => { const say = sayOf(w), showExp = w.long && !SPOKEN_CLIPS.has(w.es); return `<div class="w-row"><button type="button" class="w" data-w="${esc(w.id)}"><span><b lang="es">${esc(withArt(w))}</b>${showExp ? `<small class="w-full-hint">(${esc(w.long)})</small>` : ''}${w.note ? `<small class="w-note">${esc(w.note)}</small>` : ''}</span><span class="en">${esc(w.en)}</span></button><button type="button" class="w-say" data-say="${esc(say)}" aria-label="Hear ${esc(say)}">${VOL_ICON_LOW}</button></div>`; }).join('')}</div>`;
  $('chat-kinds').onclick = e => { const b = e.target.closest('[data-ck]'); if (b) { stopChat(); casualView.chat = CHATS.find(c => kindOf(c) === b.dataset.ck).id; drawCasual(ui); } };
  $('chat-tabs').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { stopChat(); casualView.chat = b.dataset.c; drawCasual(ui); } };
  $('chat-en').onclick = () => { casualView.en = !casualView.en; drawCasual(ui); };
  $('chat-play').onclick = () => {
    if (casualView.play) { stopChat(); window.speechSynthesis?.cancel(); $('chat').querySelectorAll('.speaking').forEach(x => x.classList.remove('speaking')); $('chat-play').textContent = 'Play the chat'; return; }
    $('chat-play').textContent = 'Stop';
    const go = i => {
      $('chat').querySelectorAll('.speaking').forEach(x => x.classList.remove('speaking'));
      if (i >= allChat.lines.length) { casualView.play = null; $('chat-play').textContent = 'Play the chat'; return; }
      const [sp, es, , full] = allChat.lines[i], el = $('chat').querySelector(`[data-li="${i}"]`);
      if (el) { el.classList.add('speaking'); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      const txt = (full || es).replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, '');
      speak(txt, true, .95, getVoice() ? castVoice(sp ? 'm' : 'f', voices(), getVoice()) : null);
      casualView.play = setTimeout(() => go(i + 1), Math.min(5500, 1400 + txt.length * 75));
    };
    go(0);
  };
  $('chat').onclick = e => {
    const b = e.target.closest('[data-li]'); if (!b) return;
    const [sp, es, , full] = allChat.lines[+b.dataset.li];
    speak((full || es).replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, ''), true, .95, getVoice() ? castVoice(sp ? 'm' : 'f', voices(), getVoice()) : null);
  };
  $('casual-tabs').onclick = e => { const b = e.target.closest('[data-g]'); if (b) { casualView.group = b.dataset.g; drawCasual(ui); } };
  $('casual-list').onclick = e => {
    const say = e.target.closest('[data-say]'); if (say) return speak(say.dataset.say, true);
    const w = e.target.closest('[data-w]'); if (w && WORD[w.dataset.w]) ui.openWord(WORD[w.dataset.w]);
  };
  $('drill-casual').onclick = () => drill('casual');
  $('drill-group').onclick = () => drill('cg:' + g[0]);
  $('go-texting').onclick = () => { location.hash = 'texting'; };
}
