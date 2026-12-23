// Graded interactive stories & dialogues for Camino Español (A0 to C2, Latin American Spanish).
// cast: speaker key -> [sex ('f' or 'm'), English display label]; every speaker appears in `sentences`.
// notes roles: 'm' (el), 'f' (la), 'a' (el*/epicene/neuter lo), 'v2' (verb form/tense),
//   'vend' (secondary verb/infinitive/participle/attached pronoun), 'conn' (connector/discourse marker),
//   'subj' (subjunctive mood), 'latam' (Latin American form/idiom), 'pron' (pronoun/reflexive/se), 'prep' (preposition).
const STORIES = [
  /* ---------- A0 (4 stories) ---------- */
  {
    id: 'cafe-cdmx',
    title: 'En el café de la esquina',
    level: 'A0',
    topic: 'Everyday dialogue',
    minutes: 1,
    patterns: ['ar1', 'gn1', 'pr10', 'nm1', 'la3'],
    summary: 'Ordering coffee and warm pan dulce on a sunny morning in Mexico City.',
    cast: { Cliente: ['m', 'Customer'], Mesera: ['f', 'Waitress'] },
    sentences: [
      {
        by: 'Cliente',
        es: 'Buenos días. Quiero un café con leche, por favor.',
        en: 'Good morning. I would like a coffee with milk, please.',
        notes: [
          ['Quiero', 'v2', 'querer stem-changer (e→ie)'],
          ['un café', 'm', 'el café (masculine)'],
          ['leche', 'f', 'la leche (feminine, ends in -e)'],
        ],
      },
      {
        by: 'Mesera',
        es: '¡Claro que sí! ¿Grande o chico? ¿Y le pongo azúcar?',
        en: 'Of course! Large or small? And shall I add sugar?',
        notes: [
          ['Claro que sí', 'conn', 'Warm everyday way to say "of course"'],
          ['chico', 'latam', 'Mexico/LatAm prefers chico over pequeño'],
          ['le', 'pron', 'Polite indirect object pronoun (to you)'],
        ],
      },
      {
        by: 'Cliente',
        es: 'Chico y sin azúcar, gracias. ¿Tienen pan dulce hoy?',
        en: 'Small and without sugar, thanks. Do you have sweet bread today?',
        notes: [
          ['sin', 'prep', 'sin = without'],
          ['Tienen', 'latam', 'ustedes form (speaking to the café staff)'],
          ['pan', 'm', 'el pan (masculine)'],
        ],
      },
      {
        by: 'Mesera',
        es: 'Sí, las conchas están tibias y también hay orejas.',
        en: 'Yes, the conchas are warm and we also have palmiers.',
        notes: [
          ['las conchas', 'f', 'Iconic Mexican pan dulce (feminine plural)'],
          ['están', 'v2', 'estar for temporary state (warm right now)'],
          ['hay', 'v2', 'hay = there is / there are'],
        ],
      },
      {
        by: 'Cliente',
        es: 'Me da una concha de vainilla. ¿Cuánto es por todo?',
        en: 'Could I have a vanilla concha? How much is it for everything?',
        notes: [
          ['Me da', 'pron', 'Polite request with usted (literally "you give me")'],
          ['una concha', 'f', 'la concha (feminine)'],
          ['por', 'prep', 'por = in exchange for'],
        ],
      },
      {
        by: 'Mesera',
        es: 'Son veintiocho pesos. Ahorita se lo llevo a la mesa.',
        en: 'That is twenty-eight pesos. I will bring it to your table right away.',
        notes: [
          ['veintiocho', 'latam', 'Glued twenties (veinte + ocho); Mexican pesos'],
          ['Ahorita', 'latam', 'Classic LatAm softener meaning "in a moment"'],
          ['se lo', 'pron', 'le lo becomes se lo (it to you)'],
          ['la mesa', 'f', 'la mesa (feminine)'],
        ],
      },
    ],
    vocab: {
      café: ['el café', 'm', 'coffee'],
      leche: ['la leche', 'f', 'milk'],
      azúcar: ['el azúcar', 'm', 'sugar (often masc. sg.)'],
      pan: ['el pan', 'm', 'bread'],
      conchas: ['la concha', 'f', 'shell-topped Mexican sweet roll'],
      orejas: ['la oreja', 'f', 'palmier pastry (lit. ear)'],
      vainilla: ['la vainilla', 'f', 'vanilla'],
      pesos: ['el peso', 'm', 'peso (currency)'],
      mesa: ['la mesa', 'f', 'table'],
      ahorita: ['ahorita', '', 'right away / shortly (LatAm)'],
    },
    quiz: [
      {
        q: '¿Qué pide el cliente para beber?',
        opts: ['Un café chico sin azúcar', 'Un café grande con azúcar', 'Un té verde', 'Un vaso de agua'],
        a: 'Un café chico sin azúcar',
        why: 'He orders "un café con leche" and says "Chico y sin azúcar, gracias."',
      },
      {
        q: '¿Qué pan dulce escoge el cliente?',
        opts: ['Una concha de vainilla', 'Dos orejas', 'Un pan de chocolate', 'Un bolillo'],
        a: 'Una concha de vainilla',
        why: 'He says "Me da una concha de vainilla."',
      },
      {
        q: '¿Qué significa "ahorita" en este café?',
        opts: ['En un momento', 'La próxima semana', 'Ayer por la noche', 'Nunca'],
        a: 'En un momento',
        why: 'In Mexican Spanish, "ahorita" politely means "right away / in a moment."',
      },
    ],
  },
  {
    id: 'presentacion-bogota',
    title: 'Mucho gusto desde Bogotá',
    level: 'A0',
    topic: 'Introductions',
    minutes: 1,
    patterns: ['sn3', 'pr4', 'gn1', 'cg2', 'la4'],
    summary: 'Two new neighbors meet in the lobby of a sunny apartment building in Bogotá.',
    cast: { Camila: ['f', 'Camila'], Tomás: ['m', 'Tomás'] },
    sentences: [
      {
        by: 'Camila',
        es: 'Hola, buenos días. Soy Camila, tu vecina del cuatro.',
        en: 'Hi, good morning. I am Camila, your neighbor from apartment four.',
        notes: [
          ['Soy', 'v2', 'ser for name and identity'],
          ['tu vecina', 'f', 'la vecina (feminine neighbor)'],
          ['del', 'prep', 'Contraction of de + el'],
        ],
      },
      {
        by: 'Tomás',
        es: '¡Mucho gusto, Camila! Yo soy Tomás. Soy de Costa Rica.',
        en: 'Nice to meet you, Camila! I am Tomás. I am from Costa Rica.',
        notes: [
          ['Mucho gusto', 'conn', 'Standard polite phrase for "nice to meet you"'],
          ['Soy', 'v2', 'ser + de for origin'],
        ],
      },
      {
        by: 'Camila',
        es: '¡Qué chévere! Bienvenido a la ciudad. ¿Eres estudiante?',
        en: 'How cool! Welcome to the city. Are you a student?',
        notes: [
          ['Qué chévere', 'latam', 'Colombian/LatAm staple meaning "how cool!"'],
          ['la ciudad', 'f', '-dad nouns are always feminine (-ty cognate)'],
          ['Eres', 'v2', 'ser for profession/role (no article un!)'],
        ],
      },
      {
        by: 'Tomás',
        es: 'Sí, estudio diseño en la universidad y trabajo en una librería.',
        en: 'Yes, I study design at the university and work in a bookstore.',
        notes: [
          ['estudio', 'v2', 'Regular -ar verb (yo form)'],
          ['la universidad', 'f', '-dad is always feminine'],
          ['una librería', 'f', 'False friend: librería = bookstore, not library'],
        ],
      },
      {
        by: 'Camila',
        es: 'Yo soy arquitecta. La verdad, este barrio es muy tranquilo.',
        en: 'I am an architect. Honestly, this neighborhood is very calm.',
        notes: [
          ['arquitecta', 'f', 'Feminine profession (no article un/una)'],
          ['La verdad', 'conn', 'Natural filler for "honestly / actually"'],
          ['barrio', 'm', 'el barrio (masculine)'],
        ],
      },
      {
        by: 'Tomás',
        es: 'Me gusta mucho. Cuando quieras, tomamos un tinto aquí abajo.',
        en: 'I really like it. Whenever you want, we can have a black coffee downstairs.',
        notes: [
          ['Me gusta', 'pron', 'gustar literally means "it pleases me"'],
          ['quieras', 'subj', 'Present subjunctive after cuando (open future)'],
          ['un tinto', 'latam', 'In Colombia, un tinto is a small black coffee!'],
        ],
      },
    ],
    vocab: {
      vecina: ['la vecina', 'f', 'neighbor (f.)'],
      ciudad: ['la ciudad', 'f', 'city'],
      estudiante: ['el/la estudiante', 'a', 'student (same form, article changes)'],
      universidad: ['la universidad', 'f', 'university'],
      librería: ['la librería', 'f', 'bookstore'],
      arquitecta: ['la arquitecta', 'f', 'architect (f.)'],
      barrio: ['el barrio', 'm', 'neighborhood'],
      tinto: ['el tinto', 'm', 'small black coffee (Colombia)'],
    },
    quiz: [
      {
        q: '¿De dónde es Tomás?',
        opts: ['De Costa Rica', 'De Colombia', 'De México', 'De Chile'],
        a: 'De Costa Rica',
        why: 'He says "Soy de Costa Rica."',
      },
      {
        q: '¿Qué es "un tinto" en Bogotá?',
        opts: ['Un café negro pequeño', 'Un jugo de mora', 'Una sopa caliente', 'Un vaso de leche'],
        a: 'Un café negro pequeño',
        why: 'In Colombia, "un tinto" means a small black coffee (not red wine).',
      },
      {
        q: '¿Por qué Camila dice "Soy arquitecta" sin "una"?',
        opts: ['Español omite un/una antes de profesiones', 'Arquitecta es masculino', 'Es una pregunta', 'Es plural'],
        a: 'Español omite un/una antes de profesiones',
        why: 'After ser, Spanish drops the indefinite article for bare professions.',
      },
    ],
  },
  {
    id: 'frutas-mercado',
    title: 'Frutas en el mercado',
    level: 'A0',
    topic: 'Shopping & numbers',
    minutes: 1,
    patterns: ['nm1', 'pl1', 'ar1', 'gn1', 'sn1'],
    summary: 'Counting colorful tropical fruit with a smiling vendor at an open-air market.',
    cast: { Elena: ['f', 'Elena'], Vendedor: ['m', 'Vendor'] },
    sentences: [
      {
        by: 'Elena',
        es: 'Hola, buen día. ¿Cómo están los mangos hoy?',
        en: 'Hi, good day. How are the mangoes today?',
        notes: [
          ['están', 'v2', 'estar asks about current condition/ripeness'],
          ['los mangos', 'm', 'Masculine plural (-o → -os)'],
        ],
      },
      {
        by: 'Vendedor',
        es: 'Están dulces y bien maduros. ¿Cuántos lleva?',
        en: 'They are sweet and nice and ripe. How many are you taking?',
        notes: [
          ['bien', 'latam', 'LatAm often uses bien instead of muy before adjectives'],
          ['lleva', 'v2', 'llevar = to take / buy (polite usted)'],
        ],
      },
      {
        by: 'Elena',
        es: 'Deme cuatro mangos y seis limones verdes, por favor.',
        en: 'Give me four mangoes and six limes, please.',
        notes: [
          ['limones', 'm', 'Singular ends in consonant → add -es (el limón → los limones)'],
          ['verdes', 'latam', 'In most of LatAm, limón = green lime'],
        ],
      },
      {
        by: 'Vendedor',
        es: 'Perfecto. ¿También quiere una papaya o unas fresas?',
        en: 'Perfect. Would you also like a papaya or some strawberries?',
        notes: [
          ['una papaya', 'f', 'la papaya (feminine)'],
          ['unas fresas', 'f', 'las fresas (Mexico/LatAm word for strawberries)'],
        ],
      },
      {
        by: 'Elena',
        es: 'Sí, dos kilos de naranjas y doce fresas para el jugo.',
        en: 'Yes, two kilos of oranges and twelve strawberries for juice.',
        notes: [
          ['naranjas', 'f', 'la naranja (feminine)'],
          ['para', 'prep', 'para = purpose (for juice)'],
          ['el jugo', 'latam', 'LatAm uses jugo (not zumo)'],
        ],
      },
      {
        by: 'Vendedor',
        es: 'Listo, señora. Aquí tiene su bolsa y un plátano de regalo.',
        en: 'All set, ma’am. Here is your bag and a banana as a little gift.',
        notes: [
          ['Listo', 'conn', 'Super common wrap-up word: "All set / ready"'],
          ['su bolsa', 'f', 'la bolsa (feminine bag)'],
          ['un plátano', 'm', 'el plátano (masculine)'],
        ],
      },
    ],
    vocab: {
      mangos: ['el mango', 'm', 'mango'],
      limones: ['el limón', 'm', 'lime (green lemon in LatAm)'],
      papaya: ['la papaya', 'f', 'papaya'],
      fresas: ['la fresa', 'f', 'strawberry'],
      naranjas: ['la naranja', 'f', 'orange'],
      jugo: ['el jugo', 'm', 'juice (LatAm)'],
      bolsa: ['la bolsa', 'f', 'bag'],
      plátano: ['el plátano', 'm', 'banana'],
      maduros: ['maduro', '', 'ripe'],
    },
    quiz: [
      {
        q: '¿Cuántos limones pide Elena?',
        opts: ['Seis', 'Cuatro', 'Doce', 'Dos'],
        a: 'Seis',
        why: 'She asks for "seis limones verdes."',
      },
      {
        q: '¿Para qué compra Elena las naranjas y fresas?',
        opts: ['Para el jugo', 'Para una sopa', 'Para un pastel', 'Para una ensalada'],
        a: 'Para el jugo',
        why: 'She says "dos kilos de naranjas y doce fresas para el jugo."',
      },
      {
        q: '¿Qué recibe Elena de regalo?',
        opts: ['Un plátano', 'Una papaya', 'Un mango', 'Una bolsa nueva'],
        a: 'Un plátano',
        why: 'The vendor says "y un plátano de regalo."',
      },
    ],
  },
  {
    id: 'primer-apartamento',
    title: 'Mi primer apartamento',
    level: 'A0',
    topic: 'Home & rooms',
    minutes: 1,
    patterns: ['pr6', 'gn1', 'gn2', 'ad1', 'pl1'],
    summary: 'Lucía records a quick voice note describing her bright first apartment.',
    cast: { Lucía: ['f', 'Lucía'] },
    sentences: [
      {
        by: 'Lucía',
        es: '¡Hola! Hoy estoy muy feliz en mi primer apartamento.',
        en: 'Hi! Today I am very happy in my first apartment.',
        notes: [
          ['estoy', 'v2', 'estar for mood and location'],
          ['primer', 'm', 'primero drops -o before a masculine singular noun'],
          ['apartamento', 'latam', 'LatAm says apartamento (or departamento)'],
        ],
      },
      {
        by: 'Lucía',
        es: 'Es pequeño, pero tiene mucha luz y una ventana grande.',
        en: 'It is small, but it has lots of light and a big window.',
        notes: [
          ['pero', 'conn', 'pero = but'],
          ['luz', 'f', 'la luz (feminine; -z plural → luces)'],
          ['ventana grande', 'f', 'Adjective goes after the noun by default'],
        ],
      },
      {
        by: 'Lucía',
        es: 'En la sala hay un sofá azul y dos sillas cómodas.',
        en: 'In the living room there is a blue sofa and two comfortable chairs.',
        notes: [
          ['la sala', 'f', 'Living room (la sala de estar)'],
          ['hay', 'v2', 'hay introduces what exists in a room'],
          ['sillas cómodas', 'f', 'Feminine plural agreement (-as)'],
        ],
      },
      {
        by: 'Lucía',
        es: 'La cocina es moderna y la estufa es nueva.',
        en: 'The kitchen is modern and the stove is new.',
        notes: [
          ['La cocina', 'f', 'la cocina (feminine)'],
          ['la estufa', 'f', 'LatAm word for stove/range'],
        ],
      },
      {
        by: 'Lucía',
        es: 'En mi cuarto hay una cama suave y tres plantas verdes.',
        en: 'In my bedroom there is a soft bed and three green plants.',
        notes: [
          ['cuarto', 'latam', 'Everyday LatAm word for bedroom/room'],
          ['plantas verdes', 'f', 'verde works for both genders (-es in plural)'],
        ],
      },
      {
        by: 'Lucía',
        es: 'No hay ruido por la noche. Es perfecto para mí.',
        en: 'There is no noise at night. It is perfect for me.',
        notes: [
          ['por la noche', 'prep', 'por = general time of day'],
          ['para mí', 'pron', 'Prepositional pronoun mí carries a tilde'],
        ],
      },
    ],
    vocab: {
      apartamento: ['el apartamento', 'm', 'apartment'],
      luz: ['la luz', 'f', 'light'],
      ventana: ['la ventana', 'f', 'window'],
      sala: ['la sala', 'f', 'living room'],
      sofá: ['el sofá', 'm', 'sofa (masc. despite -a!)'],
      sillas: ['la silla', 'f', 'chair'],
      cocina: ['la cocina', 'f', 'kitchen'],
      estufa: ['la estufa', 'f', 'stove (LatAm)'],
      cuarto: ['el cuarto', 'm', 'room / bedroom'],
      cama: ['la cama', 'f', 'bed'],
      ruido: ['el ruido', 'm', 'noise'],
    },
    quiz: [
      {
        q: '¿Qué muebles hay en la sala?',
        opts: ['Un sofá azul y dos sillas cómodas', 'Una cama y una estufa', 'Cuatro mesas grandes', 'Una lámpara roja'],
        a: 'Un sofá azul y dos sillas cómodas',
        why: 'She says "En la sala hay un sofá azul y dos sillas cómodas."',
      },
      {
        q: '¿Por qué dice "primer apartamento" y no "primero apartamento"?',
        opts: ['primero pierde la -o antes de un sustantivo masculino singular', 'apartamento es femenino', 'Porque es plural', 'Es un error común'],
        a: 'primero pierde la -o antes de un sustantivo masculino singular',
        why: 'Apocopation: primero becomes primer before a masculine singular noun.',
      },
      {
        q: '¿Qué dice Lucía sobre la noche?',
        opts: ['No hay ruido', 'Hay mucha música', 'Hace mucho frío', 'La luz es roja'],
        a: 'No hay ruido',
        why: 'She says "No hay ruido por la noche."',
      },
    ],
  },
  /* ---------- A1 (6 stories) ---------- */
  {
    id: 'un-dia-oaxaca',
    title: 'Un día en Oaxaca',
    level: 'A1',
    topic: 'Travel & daily plans',
    minutes: 2,
    patterns: ['pr1', 'pr4', 'pr8', 'ar2', 'nm4'],
    summary: 'Diego walks a friend through a perfect Saturday morning and afternoon in Oaxaca.',
    cast: { Diego: ['m', 'Diego'], Ana: ['f', 'Ana'] },
    sentences: [
      {
        by: 'Ana',
        es: 'Diego, ¿qué vamos a hacer hoy en Oaxaca?',
        en: 'Diego, what are we going to do today in Oaxaca?',
        notes: [
          ['vamos a hacer', 'vend', 'ir a + infinitive (everyday LatAm future)'],
        ],
      },
      {
        by: 'Diego',
        es: 'Primero vamos al mercado a las nueve de la mañana.',
        en: 'First we are going to the market at nine in the morning.',
        notes: [
          ['al', 'prep', 'Mandatory contraction: a + el = al'],
          ['a las nueve', 'prep', 'a las + hour for "at X o’clock"'],
        ],
      },
      {
        by: 'Ana',
        es: '¡Qué bien! ¿Y qué comemos ahí?',
        en: 'Great! And what do we eat there?',
        notes: [
          ['comemos', 'v2', 'Regular -er verb (nosotros)'],
          ['ahí', 'latam', 'LatAm strongly favors ahí/allá for "there"'],
        ],
      },
      {
        by: 'Diego',
        es: 'Vamos a probar un chocolate caliente y una tlayuda enorme.',
        en: 'We are going to try a hot chocolate and a huge tlayuda.',
        notes: [
          ['probar', 'vend', 'probar = to try/taste'],
          ['una tlayuda', 'f', 'Crisp toasted Oaxacan tortilla topped with beans and cheese'],
        ],
      },
      {
        by: 'Ana',
        es: 'Suena delicioso. ¿El jardín botánico está cerca del centro?',
        en: 'Sounds delicious. Is the botanical garden close to downtown?',
        notes: [
          ['está cerca', 'v2', 'estar is always used for location'],
          ['del', 'prep', 'Mandatory contraction: de + el = del'],
        ],
      },
      {
        by: 'Diego',
        es: 'Sí, está a diez minutos a pie. Caminamos por calles muy coloridas.',
        en: 'Yes, it is ten minutes away on foot. We walk through very colorful streets.',
        notes: [
          ['a pie', 'prep', 'a pie = on foot'],
          ['por', 'prep', 'por = through / along'],
        ],
      },
      {
        by: 'Ana',
        es: '¿Y en la tarde qué hacemos?',
        en: 'And in the afternoon what do we do?',
        notes: [
          ['en la tarde', 'latam', 'LatAm uses "en la tarde" (Spain often uses "por la tarde")'],
        ],
      },
      {
        by: 'Diego',
        es: 'A las cuatro y cuarto visitamos el museo y luego vemos el atardecer.',
        en: 'At four fifteen we visit the museum and then we watch the sunset.',
        notes: [
          ['cuatro y cuarto', 'v2', '4:15 (cuarto = quarter hour)'],
          ['luego', 'conn', 'luego = then / afterwards'],
          ['el atardecer', 'm', 'Infinitive used as masculine noun (sunset)'],
        ],
      },
    ],
    vocab: {
      mercado: ['el mercado', 'm', 'market'],
      probar: ['probar', '', 'to taste / try'],
      tlayuda: ['la tlayuda', 'f', 'large crispy Oaxacan tortilla dish'],
      jardín: ['el jardín', 'm', 'garden'],
      centro: ['el centro', 'm', 'downtown / city center'],
      calles: ['la calle', 'f', 'street'],
      museo: ['el museo', 'm', 'museum'],
      atardecer: ['el atardecer', 'm', 'sunset'],
    },
    quiz: [
      {
        q: '¿A qué hora van al mercado?',
        opts: ['A las nueve de la mañana', 'A las cuatro y cuarto', 'A las diez de la noche', 'Al mediodía'],
        a: 'A las nueve de la mañana',
        why: 'Diego says "vamos al mercado a las nueve de la mañana."',
      },
      {
        q: '¿Cómo llegan al jardín botánico?',
        opts: ['Caminando diez minutos', 'En metro', 'En taxi', 'En autobús'],
        a: 'Caminando diez minutos',
        why: 'Diego says "está a diez minutos a pie."',
      },
      {
        q: '¿Cuál es el plan a las cuatro y cuarto?',
        opts: ['Visitar el museo', 'Comer una tlayuda', 'Ir al aeropuerto', 'Dormir una siesta'],
        a: 'Visitar el museo',
        why: 'He says "A las cuatro y cuarto visitamos el museo."',
      },
    ],
  },
  {
    id: 'boleto-autobus',
    title: 'El boleto de autobús',
    level: 'A1',
    topic: 'Transport & time',
    minutes: 2,
    patterns: ['nm2', 'nm4', 'nm6', 'pr10', 'ar2'],
    summary: 'Buying a bus ticket to Antigua at the counter before the next departure.',
    cast: { Viajero: ['m', 'Traveler'], Taquillera: ['f', 'Ticket agent'] },
    sentences: [
      {
        by: 'Viajero',
        es: 'Buenas tardes. Necesito un boleto para Antigua, por favor.',
        en: 'Good afternoon. I need a ticket to Antigua, please.',
        notes: [
          ['un boleto', 'latam', 'LatAm uses boleto/pasaje/tiquete (not billete)'],
          ['para', 'prep', 'para + destination'],
        ],
      },
      {
        by: 'Taquillera',
        es: '¿Lo quiere sencillo o de ida y vuelta?',
        en: 'Do you want it one-way or round-trip?',
        notes: [
          ['Lo', 'pron', 'Direct object pronoun replacing el boleto'],
          ['sencillo', 'latam', 'One-way ticket (also solo ida in some countries)'],
        ],
      },
      {
        by: 'Viajero',
        es: 'De ida y vuelta. Regreso el próximo domingo, catorce de mayo.',
        en: 'Round-trip. I return next Sunday, May fourteenth.',
        notes: [
          ['domingo, catorce de mayo', 'm', 'Days and months are always lowercase in Spanish!'],
        ],
      },
      {
        by: 'Taquillera',
        es: 'El próximo autobús sale a un cuarto para las tres.',
        en: 'The next bus leaves at a quarter to three.',
        notes: [
          ['sale', 'v2', 'salir = to leave / depart'],
          ['un cuarto para las tres', 'latam', 'LatAm clock phrasing for 2:45'],
        ],
      },
      {
        by: 'Viajero',
        es: '¡Qué bien! ¿Me podría dar un asiento junto a la ventana?',
        en: 'Great! Could you give me a seat by the window?',
        notes: [
          ['Me podría dar', 'v2', 'Polite conditional request (poder → podría) + infinitive'],
          ['un asiento', 'm', 'el asiento (masculine)'],
        ],
      },
      {
        by: 'Taquillera',
        es: 'Tengo el asiento dieciocho. Son ciento cuarenta quetzales.',
        en: 'I have seat eighteen. That is one hundred forty quetzales.',
        notes: [
          ['ciento cuarenta', 'v2', '100 before another number is ciento (not cien)'],
        ],
      },
      {
        by: 'Viajero',
        es: 'Aquí tiene doscientos. ¿De qué andén sale el autobús?',
        en: 'Here is two hundred. From which platform does the bus leave?',
        notes: [
          ['doscientos', 'm', '200 agrees with masculine quetzales'],
          ['andén', 'm', 'el andén (masculine platform)'],
        ],
      },
      {
        by: 'Taquillera',
        es: 'Sale del andén cinco. Su cambio son sesenta quetzales. ¡Buen viaje!',
        en: 'It leaves from platform five. Your change is sixty quetzales. Have a good trip!',
        notes: [
          ['del', 'prep', 'de + el = del'],
          ['cambio', 'latam', 'change (money) — also vuelto in South America'],
        ],
      },
    ],
    vocab: {
      boleto: ['el boleto', 'm', 'ticket (LatAm)'],
      sencillo: ['sencillo', '', 'one-way (ticket)'],
      ida: ['ida y vuelta', '', 'round-trip'],
      asiento: ['el asiento', 'm', 'seat'],
      andén: ['el andén', 'm', 'platform'],
      cambio: ['el cambio', 'm', 'change (money)'],
      quetzales: ['el quetzal', 'm', 'Guatemalan currency'],
      viaje: ['el viaje', 'm', 'trip / journey'],
    },
    quiz: [
      {
        q: '¿A qué hora sale el próximo autobús?',
        opts: ['A las 2:45', 'A las 3:15', 'A las 3:45', 'A las 2:15'],
        a: 'A las 2:45',
        why: '"Un cuarto para las tres" is 2:45 (a quarter before three).',
      },
      {
        q: '¿Cuánto cuesta el boleto de ida y vuelta?',
        opts: ['Ciento cuarenta quetzales', 'Doscientos quetzales', 'Sesenta quetzales', 'Cien quetzales'],
        a: 'Ciento cuarenta quetzales',
        why: 'The agent says "Son ciento cuarenta quetzales" and gives sixty back from two hundred.',
      },
      {
        q: '¿Qué día regresa el viajero?',
        opts: ['El domingo catorce de mayo', 'El lunes cuatro de mayo', 'El sábado catorce de marzo', 'El martes veinte de mayo'],
        a: 'El domingo catorce de mayo',
        why: 'He says "Regreso el próximo domingo, catorce de mayo."',
      },
    ],
  },
  {
    id: 'llaves-perdidas',
    title: '¿Dónde están mis llaves?',
    level: 'A1',
    topic: 'Everyday problem',
    minutes: 2,
    patterns: ['pr4', 'pr6', 'pr7', 'ad6', 'pp4'],
    summary: 'A frantic morning hunt for missing apartment keys right before work.',
    cast: { Mateo: ['m', 'Mateo'], Sofía: ['f', 'Sofía'] },
    sentences: [
      {
        by: 'Mateo',
        es: '¡Sofía, tengo un problema! No encuentro mis llaves.',
        en: 'Sofía, I have a problem! I cannot find my keys.',
        notes: [
          ['un problema', 'm', 'Greek -ma noun: masculine even though it ends in -a!'],
          ['encuentro', 'v2', 'encontrar stem-changer (o→ue)'],
        ],
      },
      {
        by: 'Sofía',
        es: 'Tranquilo, Mateo. ¿Tienes prisa hoy?',
        en: 'Calm down, Mateo. Are you in a hurry today?',
        notes: [
          ['Tienes prisa', 'v2', 'tener idiom: literally "to have hurry"'],
        ],
      },
      {
        by: 'Mateo',
        es: 'Sí, llego tarde al trabajo y además tengo mucha hambre.',
        en: 'Yes, I am running late for work and besides I am very hungry.',
        notes: [
          ['además', 'conn', 'además = besides / moreover'],
          ['tengo mucha hambre', 'a', 'hambre takes mucha (fem.) even though sg. uses el hambre'],
        ],
      },
      {
        by: 'Sofía',
        es: 'Mira en esa silla junto a la puerta. ¿No están ahí?',
        en: 'Look on that chair next to the door. Aren’t they there?',
        notes: [
          ['esa silla', 'f', 'Demonstrative ring 2: esa = that (near you / mid distance)'],
          ['están', 'v2', 'estar for location'],
        ],
      },
      {
        by: 'Mateo',
        es: 'No, ahí solo hay una mochila azul y mi chaqueta.',
        en: 'No, there is only a blue backpack and my jacket there.',
        notes: [
          ['hay', 'v2', 'hay introduces unspecific objects'],
          ['mi chaqueta', 'f', 'la chaqueta — also chamarra (MX) or campera (AR)'],
        ],
      },
      {
        by: 'Sofía',
        es: '¿Y en la cocina? Anoche pusiste el pan encima de la mesa.',
        en: 'And in the kitchen? Last night you put the bread on top of the table.',
        notes: [
          ['pusiste', 'v2', 'poner strong U preterite (pus-)'],
          ['encima de', 'prep', 'Compound location preposition'],
        ],
      },
      {
        by: 'Mateo',
        es: '¡Aquí están! Están dentro de la bolsa del supermercado.',
        en: 'Here they are! They are inside the grocery bag.',
        notes: [
          ['dentro de', 'prep', 'dentro de = inside of'],
          ['del', 'prep', 'de + el = del'],
        ],
      },
      {
        by: 'Sofía',
        es: '¡Qué alivio! Ahora corre, que ya tienes que salir.',
        en: 'What a relief! Now run, because you have to leave already.',
        notes: [
          ['tienes que salir', 'vend', 'tener que + infinitive = to have to'],
        ],
      },
    ],
    vocab: {
      llaves: ['la llave', 'f', 'key'],
      problema: ['el problema', 'm', 'problem'],
      prisa: ['la prisa', 'f', 'hurry / rush'],
      hambre: ['el hambre', 'a', 'hunger (fem. taking el)'],
      mochila: ['la mochila', 'f', 'backpack'],
      chaqueta: ['la chaqueta', 'f', 'jacket'],
      mesa: ['la mesa', 'f', 'table'],
      alivio: ['el alivio', 'm', 'relief'],
    },
    quiz: [
      {
        q: '¿Por qué Mateo usa "tengo mucha hambre" en vez de "soy"?',
        opts: ['El hambre es una expresión con tener', 'Porque es una profesión', 'Porque es plural', 'Porque es ubicación'],
        a: 'El hambre es una expresión con tener',
        why: 'Spanish uses tener (not ser/estar) for hunger, thirst, cold, heat, and hurry.',
      },
      {
        q: '¿Qué encuentra Mateo en la silla junto a la puerta?',
        opts: ['Una mochila azul y su chaqueta', 'Sus llaves', 'El pan del supermercado', 'Un paraguas'],
        a: 'Una mochila azul y su chaqueta',
        why: 'He says "ahí solo hay una mochila azul y mi chaqueta."',
      },
      {
        q: '¿Dónde estaban realmente las llaves?',
        opts: ['Dentro de la bolsa del supermercado', 'Debajo del sofá', 'En el bolsillo', 'Sobre la cama'],
        a: 'Dentro de la bolsa del supermercado',
        why: 'Mateo yells "Están dentro de la bolsa del supermercado."',
      },
    ],
  },
  {
    id: 'familia-lima',
    title: 'Te presento a mi familia en Lima',
    level: 'A1',
    topic: 'Family & people',
    minutes: 2,
    patterns: ['ad7', 'pr1', 'pr3', 'pp3', 'pr16'],
    summary: 'Valeria shows photos of her lively family in the Barranco district of Lima.',
    cast: { Valeria: ['f', 'Valeria'], Sam: ['m', 'Sam'] },
    sentences: [
      {
        by: 'Valeria',
        es: 'Mira esta foto, Sam. Aquí está toda mi familia en Lima.',
        en: 'Look at this photo, Sam. Here is my whole family in Lima.',
        notes: [
          ['esta foto', 'f', 'la foto is feminine (short for fotografía)'],
          ['está', 'v2', 'estar for position'],
        ],
      },
      {
        by: 'Sam',
        es: '¡Qué familia tan grande! ¿Quién es la señora de rojo?',
        en: 'What a big family! Who is the woman in red?',
        notes: [
          ['tan', 'conn', '¡Qué + noun + tan + adj! = What a ...!'],
        ],
      },
      {
        by: 'Valeria',
        es: 'Es mi abuela Rosa. Tiene setenta y ocho años y cocina increíble.',
        en: 'She is my grandma Rosa. She is seventy-eight years old and cooks amazingly.',
        notes: [
          ['Tiene ... años', 'v2', 'tener for age'],
        ],
      },
      {
        by: 'Sam',
        es: '¿Y tus papás viven cerca de ti?',
        en: 'And do your parents live near you?',
        notes: [
          ['tus papás', 'latam', 'LatAm uses tus papás fondly for "your parents" (not just dads)'],
          ['de ti', 'pron', 'Prepositional pronoun ti (no tilde)'],
        ],
      },
      {
        by: 'Valeria',
        es: 'Sí, mis papás viven en Barranco. Todos los domingos visito a mis abuelos allá.',
        en: 'Yes, my parents live in Barranco. Every Sunday I visit my grandparents there.',
        notes: [
          ['visito a mis abuelos', 'prep', 'Personal a before specific human direct object!'],
          ['allá', 'latam', 'allá = over there (very common in LatAm)'],
        ],
      },
      {
        by: 'Sam',
        es: '¿Tienes hermanos también?',
        en: 'Do you have siblings too?',
        notes: [
          ['hermanos', 'm', 'Masculine plural includes brothers and sisters'],
        ],
      },
      {
        by: 'Valeria',
        es: 'Tengo un hermano mayor y una hermana menor. A ellos les encanta la música.',
        en: 'I have an older brother and a younger sister. They love music.',
        notes: [
          ['A ellos les encanta', 'pron', 'encantar works like gustar + emphatic a ellos'],
        ],
      },
      {
        by: 'Sam',
        es: '¡Qué chévere! ¿A tu hermano le gusta el fútbol?',
        en: 'How cool! Does your brother like soccer?',
        notes: [
          ['A tu hermano le gusta', 'pron', 'Redundant le + clarifier a tu hermano'],
        ],
      },
      {
        by: 'Valeria',
        es: 'No mucho, pero mi perro Lucho siempre corre detrás de la pelota.',
        en: 'Not much, but my dog Lucho always runs after the ball.',
        notes: [
          ['detrás de', 'prep', 'detrás de = behind / after'],
          ['la pelota', 'f', 'la pelota (feminine ball)'],
        ],
      },
    ],
    vocab: {
      foto: ['la foto', 'f', 'photo (fem. rule-breaker)'],
      abuela: ['la abuela', 'f', 'grandmother'],
      papás: ['los papás', 'm', 'parents (LatAm everyday word)'],
      hermano: ['el hermano', 'm', 'brother'],
      mayor: ['mayor', '', 'older'],
      menor: ['menor', '', 'younger'],
      música: ['la música', 'f', 'music'],
      pelota: ['la pelota', 'f', 'ball'],
    },
    quiz: [
      {
        q: '¿Por qué Valeria dice "visito a mis abuelos"?',
        opts: ['Usa la "a" personal porque son personas específicas', 'Porque es un verbo en futuro', 'Porque es femenino plural', 'Porque abuelos es un lugar'],
        a: 'Usa la "a" personal porque son personas específicas',
        why: 'Spanish adds the personal "a" before specific human direct objects.',
      },
      {
        q: '¿Dónde viven los papás de Valeria?',
        opts: ['En Barranco', 'En Miraflores', 'En Cusco', 'En Bogotá'],
        a: 'En Barranco',
        why: 'She says "mis papás viven en Barranco."',
      },
      {
        q: '¿A quién le encanta la pelota?',
        opts: ['Al perro Lucho', 'Al hermano mayor', 'A la abuela Rosa', 'A Sam'],
        a: 'Al perro Lucho',
        why: 'Valeria says "mi perro Lucho siempre corre detrás de la pelota."',
      },
    ],
  },
  {
    id: 'tacos-al-pastor',
    title: 'Tacos al pastor en la noche',
    level: 'A1',
    topic: 'Street food',
    minutes: 2,
    patterns: ['pr10', 'po1', 'pr16', 'la1', 'la3'],
    summary: 'Two friends step up to a glowing street taco stand for late-evening tacos.',
    cast: { Taquero: ['m', 'Taco vendor'], Jorge: ['m', 'Jorge'], Maya: ['f', 'Maya'] },
    sentences: [
      {
        by: 'Taquero',
        es: '¡Buenas noches, jóvenes! ¿Qué les sirvo hoy?',
        en: 'Good evening, folks! What can I serve you two today?',
        notes: [
          ['les', 'pron', 'ustedes indirect object (pan-LatAm plural you)'],
          ['sirvo', 'v2', 'servir stem-changer (e→i)'],
        ],
      },
      {
        by: 'Jorge',
        es: 'Para mí, cuatro tacos al pastor con todo, por favor.',
        en: 'For me, four tacos al pastor with everything, please.',
        notes: [
          ['con todo', 'latam', 'Taquería shorthand: onion, cilantro, and pineapple'],
        ],
      },
      {
        by: 'Taquero',
        es: '¿Con piña? A muchos clientes les encanta con piña asada.',
        en: 'With pineapple? Lots of customers love it with grilled pineapple.',
        notes: [
          ['piña', 'f', 'la piña (pineapple)'],
          ['les encanta', 'pron', 'Plural indirect pronoun matching muchos clientes'],
        ],
      },
      {
        by: 'Maya',
        es: '¡Sí, ponle piña! Yo quiero tres tacos de bistec y una quesadilla.',
        en: 'Yes, put pineapple on them! I want three steak tacos and a quesadilla.',
        notes: [
          ['ponle', 'vend', 'Irregular tú command pon + attached le'],
          ['bistec', 'latam', 'Thin-sliced grilled beef (from "beefsteak")'],
        ],
      },
      {
        by: 'Taquero',
        es: 'Aquí tienen las salsas: la verde no pica, pero la roja sí pica fuerte.',
        en: 'Here are the salsas: the green one isn’t spicy, but the red one really kicks.',
        notes: [
          ['tienen', 'latam', 'ustedes form (you all have)'],
          ['la verde', 'f', 'Article + adjective drops repeated noun salsa'],
          ['pica', 'latam', 'picar = to be spicy (food)'],
        ],
      },
      {
        by: 'Jorge',
        es: 'Órale, entonces le pongo poquito de la roja.',
        en: 'Alright then, I’ll put just a little of the red one on.',
        notes: [
          ['Órale', 'latam', 'Quintessential Mexican exclamation ("alright / wow")'],
          ['poquito', 'latam', 'Mexican diminutive for "just a tiny bit"'],
        ],
      },
      {
        by: 'Maya',
        es: '¡Uy, están buenísimos! ¿Me pasas otro limón, por favor?',
        en: 'Oh, these are SO good! Could you pass me another lime, please?',
        notes: [
          ['buenísimos', 'v2', 'Absolute superlative (-ísimo = really/extremely)'],
          ['Me pasas', 'pron', 'Friendly tú request with indirect pronoun me'],
        ],
      },
      {
        by: 'Taquero',
        es: 'Con mucho gusto. ¡Provecho!',
        en: 'With pleasure. Enjoy your meal!',
        notes: [
          ['Con mucho gusto', 'latam', 'Warm LatAm way to say "you’re welcome / gladly"'],
          ['Provecho', 'conn', 'Warm mealtime wish ("enjoy your meal")'],
        ],
      },
    ],
    vocab: {
      pastor: ['el taco al pastor', 'm', 'spit-roasted marinated pork taco'],
      piña: ['la piña', 'f', 'pineapple'],
      bistec: ['el bistec', 'm', 'thin grilled steak'],
      salsas: ['la salsa', 'f', 'sauce / salsa'],
      pica: ['picar', '', 'to be spicy'],
      poquito: ['poquito', '', 'a little bit (diminutive)'],
      limón: ['el limón', 'm', 'lime'],
      provecho: ['provecho', '', 'enjoy your meal'],
    },
    quiz: [
      {
        q: '¿Qué salsa pica fuerte?',
        opts: ['La roja', 'La verde', 'Las dos igual', 'Ninguna'],
        a: 'La roja',
        why: 'The taquero warns "la verde no pica, pero la roja sí pica fuerte."',
      },
      {
        q: '¿Por qué el taquero dice "Qué les sirvo" y "Aquí tienen"?',
        opts: ['Habla a Jorge y Maya con ustedes', 'Habla solo a Jorge con tú', 'Es pasado', 'Es una pregunta formal a una sola persona'],
        a: 'Habla a Jorge y Maya con ustedes',
        why: 'Latin American Spanish always uses ustedes for plural "you."',
      },
      {
        q: '¿Qué significa "buenísimos"?',
        opts: ['Muy buenos', 'Un poco malos', 'Demasiado caros', 'Muy fríos'],
        a: 'Muy buenos',
        why: 'Adding -ísimo creates an absolute superlative meaning "extremely good."',
      },
    ],
  },
  {
    id: 'tarde-lluvia-san-jose',
    title: 'Tarde de lluvia en San José',
    level: 'A1',
    topic: 'Weather & routine',
    minutes: 2,
    patterns: ['pr9', 'pr11', 'pr5', 'po5', 'fu1'],
    summary: 'Watching a classic tropical afternoon downpour from the porch in Costa Rica.',
    cast: { Daniela: ['f', 'Daniela'], Luis: ['m', 'Luis'] },
    sentences: [
      {
        by: 'Luis',
        es: '¡Mira el cielo! Hace mucho viento y ya empieza a llover.',
        en: 'Look at the sky! It is very windy and it is already starting to rain.',
        notes: [
          ['Hace mucho viento', 'v2', 'hacer for weather expressions'],
          ['empieza a llover', 'vend', 'empezar a + infinitive'],
        ],
      },
      {
        by: 'Daniela',
        es: 'En mayo siempre llueve por la tarde aquí en San José.',
        en: 'In May it always rains in the afternoon here in San José.',
        notes: [
          ['llueve', 'v2', 'llover stem-changer (o→ue)'],
        ],
      },
      {
        by: 'Luis',
        es: 'No importa, todavía tengo tiempo. Me siento aquí en el corredor.',
        en: 'No worries, I still have time. I will sit here on the porch.',
        notes: [
          ['Me siento', 'pron', 'Reflexive sentarse (e→ie) = to sit down'],
          ['corredor', 'latam', 'Central American porch/veranda'],
        ],
      },
      {
        by: 'Daniela',
        es: '¡Buena idea! Voy a preparar café chorreado y un poquito de queso.',
        en: 'Good idea! I am going to make pour-over coffee and a little cheese.',
        notes: [
          ['Voy a preparar', 'vend', 'ir a + infinitive for near future'],
          ['chorreado', 'latam', 'Traditional Costa Rican cloth-filtered coffee'],
        ],
      },
      {
        by: 'Luis',
        es: 'Esta lluvia está fuerte, pero el aire está fresco y limpio.',
        en: 'This rain is heavy, yet the air is fresh and clean.',
        notes: [
          ['está fresco', 'v2', 'estar for current weather state'],
        ],
      },
      {
        by: 'Daniela',
        es: 'Sí, la casa se pone bien tranquila cuando cae el aguacero.',
        en: 'Yes, the house gets really quiet when the downpour hits.',
        notes: [
          ['se pone', 'pron', 'ponerse = to become (temporary mood/state)'],
          ['el aguacero', 'm', 'Heavy tropical downpour'],
        ],
      },
      {
        by: 'Luis',
        es: 'Cuando deje de llover, salimos a caminar un rato por el parque.',
        en: 'When it stops raining, we can go walk for a while in the park.',
        notes: [
          ['deje de llover', 'subj', 'Subjunctive after cuando for a future event'],
          ['un rato', 'm', 'a while / a short time'],
        ],
      },
      {
        by: 'Daniela',
        es: 'Y si sigue lloviendo, nos quedamos leyendo libros. ¡Pura vida!',
        en: 'And if it keeps raining, we stay in reading books. Pura vida!',
        notes: [
          ['sigue lloviendo', 'vend', 'seguir + gerundio = to keep doing'],
          ['nos quedamos', 'pron', 'quedarse = to stay (reflexive)'],
          ['Pura vida', 'latam', 'Iconic Costa Rican phrase ("life is good / all good")'],
        ],
      },
      {
        by: 'Luis',
        es: '¡Pura vida! Me encanta este plan.',
        en: 'Pura vida! I love this plan.',
        notes: [
          ['Me encanta', 'pron', 'encantar = to love (things/activities)'],
        ],
      },
    ],
    vocab: {
      cielo: ['el cielo', 'm', 'sky'],
      viento: ['el viento', 'm', 'wind'],
      llover: ['llover', '', 'to rain'],
      corredor: ['el corredor', 'm', 'porch / veranda'],
      queso: ['el queso', 'm', 'cheese'],
      aguacero: ['el aguacero', 'm', 'heavy downpour'],
      rato: ['el rato', 'm', 'while / moment'],
      parque: ['el parque', 'm', 'park'],
    },
    quiz: [
      {
        q: '¿Qué tiempo hace al inicio de la historia?',
        opts: ['Hace mucho viento y empieza a llover', 'Hace mucho calor y sol', 'Está nevando', 'No hay nubes'],
        a: 'Hace mucho viento y empieza a llover',
        why: 'Luis says "Hace mucho viento y ya empieza a llover."',
      },
      {
        q: '¿Qué va a preparar Daniela?',
        opts: ['Café chorreado y queso', 'Sopa de pollo', 'Té frío y galletas', 'Jugo de mango'],
        a: 'Café chorreado y queso',
        why: 'She says "Voy a preparar café chorreado y un poquito de queso."',
      },
      {
        q: '¿Qué hacen si sigue lloviendo?',
        opts: ['Se quedan leyendo libros', 'Van al cine', 'Limpian la cocina', 'Toman un taxi'],
        a: 'Se quedan leyendo libros',
        why: 'She says "nos quedamos leyendo libros."',
      },
    ],
  },
  /* ---------- A2 (7 stories) ---------- */
  {
    id: 'clinica-medellin',
    title: 'En la clínica en Medellín',
    level: 'A2',
    topic: 'Health & doctor visit',
    minutes: 2,
    patterns: ['pa1', 'pr7', 'im3', 'dim1', 'la4'],
    summary: 'A traveler with a sore throat sees a reassuring doctor in El Poblado.',
    cast: { Doctora: ['f', 'Doctor'], Andrés: ['m', 'Andrés'] },
    sentences: [
      {
        by: 'Doctora',
        es: 'Buenos días, Andrés. Tome asiento, pues. ¿Qué le está molestando hoy?',
        en: 'Good morning, Andrés. Have a seat, please. What is bothering you today?',
        notes: [
          ['Tome', 'v2', 'Formal usted command of tomar'],
          ['pues', 'latam', 'Warm Paisa (Medellín) conversational tag'],
          ['está molestando', 'vend', 'estar + gerundio for ongoing discomfort'],
        ],
      },
      {
        by: 'Andrés',
        es: 'Desde ayer tengo dolor de garganta y me siento un poquito cansado.',
        en: 'Since yesterday I have had a sore throat and I feel a little bit tired.',
        notes: [
          ['Desde ayer', 'prep', 'desde = starting point in time'],
          ['tengo dolor de garganta', 'v2', 'tener for physical symptoms'],
          ['poquito', 'latam', 'Diminutive softens the symptom'],
        ],
      },
      {
        by: 'Doctora',
        es: '¿Le dio fiebre anoche o tuvo tos seca?',
        en: 'Did you get a fever last night or have a dry cough?',
        notes: [
          ['dio', 'v2', 'dar preterite (no accent mark)'],
          ['tuvo', 'v2', 'tener strong UV preterite (tuvo)'],
        ],
      },
      {
        by: 'Andrés',
        es: 'Fiebre no, pero casi no dormí porque me dolía al tragar.',
        en: 'No fever, but I barely slept because it hurt when I swallowed.',
        notes: [
          ['dormí', 'v2', 'Regular -ir yo preterite'],
          ['al tragar', 'prep', 'al + infinitive = upon / when swallowing'],
        ],
      },
      {
        by: 'Doctora',
        es: 'A ver, abra la boca un momentico y diga «ah».',
        en: 'Let’s see, open your mouth for a little moment and say "ah."',
        notes: [
          ['abra', 'v2', 'Formal usted command (abrir → abra)'],
          ['momentico', 'latam', 'Colombian -ico diminutive (after -t!)'],
        ],
      },
      {
        by: 'Doctora',
        es: 'Tiene la garganta un poco irritada, pero nada grave. Es una infección leve.',
        en: 'Your throat is a little irritated, but nothing serious. It is a mild infection.',
        notes: [
          ['una infección', 'f', '-ción nouns are always feminine'],
        ],
      },
      {
        by: 'Andrés',
        es: '¡Qué alivio! ¿Necesito antibiótico o solo descanso?',
        en: 'What a relief! Do I need an antibiotic or just rest?',
        notes: [
          ['descanso', 'm', 'el descanso (rest)'],
        ],
      },
      {
        by: 'Doctora',
        es: 'Solo descanso y líquidos tibios. Tome agua con miel y limón cada cuatro horas.',
        en: 'Just rest and warm liquids. Drink water with honey and lime every four hours.',
        notes: [
          ['miel', 'f', 'la miel (feminine honey)'],
          ['cada cuatro horas', 'prep', 'cada = every / each (invariable)'],
        ],
      },
      {
        by: 'Doctora',
        es: 'Le escribo una fórmula para unas pastillitas. Si empeora, regrese mañana.',
        en: 'I am writing you a prescription for some little lozenges. If it gets worse, come back tomorrow.',
        notes: [
          ['fórmula', 'latam', 'In Colombia, fórmula médica = prescription (elsewhere receta)'],
          ['pastillitas', 'f', 'Diminutive of pastilla (pill/lozenge)'],
          ['regrese', 'v2', 'Formal usted command (regresar → regrese)'],
        ],
      },
      {
        by: 'Andrés',
        es: 'Muchas gracias, doctora. Que tenga un excelente día.',
        en: 'Thank you very much, doctor. Have a wonderful day.',
        notes: [
          ['Que tenga', 'subj', 'Wish with que + subjunctive ("May you have...")'],
        ],
      },
    ],
    vocab: {
      garganta: ['la garganta', 'f', 'throat'],
      fiebre: ['la fiebre', 'f', 'fever'],
      tos: ['la tos', 'f', 'cough'],
      tragar: ['tragar', '', 'to swallow'],
      momentico: ['el momentico', 'm', 'quick moment (Colombian dim.)'],
      infección: ['la infección', 'f', 'infection'],
      descanso: ['el descanso', 'm', 'rest'],
      miel: ['la miel', 'f', 'honey'],
      fórmula: ['la fórmula', 'f', 'prescription (Colombia)'],
      pastillitas: ['la pastilla', 'f', 'pill / lozenge'],
    },
    quiz: [
      {
        q: '¿Qué síntomas tiene Andrés?',
        opts: ['Dolor de garganta y cansancio', 'Fiebre alta y dolor de pie', 'Solo tos desde hace un mes', 'Alergia al limón'],
        a: 'Dolor de garganta y cansancio',
        why: 'He says he has "dolor de garganta" and feels "un poquito cansado," with no fever.',
      },
      {
        q: '¿Qué significa "una fórmula" en Medellín?',
        opts: ['Una receta médica', 'Un examen de sangre', 'Una factura de taxi', 'Un boleto de avión'],
        a: 'Una receta médica',
        why: 'In Colombia, "fórmula (médica)" is the everyday word for a prescription.',
      },
      {
        q: '¿Qué forma verbal usa la doctora en "Tome agua" y "regrese mañana"?',
        opts: ['Imperativo formal de usted', 'Pretérito indefinido', 'Imperativo de tú', 'Futuro simple'],
        a: 'Imperativo formal de usted',
        why: 'The doctor politely addresses Andrés with usted commands.',
      },
    ],
  },
  {
    id: 'playa-cartagena',
    title: 'Fin de semana en Cartagena',
    level: 'A2',
    topic: 'Travel & narration',
    minutes: 2,
    patterns: ['pa1', 'pa7', 'pa10', 'ad9', 'pr17'],
    summary: 'Recapping a sunny weekend of walled streets, turquoise water, and coconut rice.',
    cast: { Paula: ['f', 'Paula'], Nico: ['m', 'Nico'] },
    sentences: [
      {
        by: 'Nico',
        es: '¡Paula, qué bronceada estás! ¿Cómo te fue en Cartagena?',
        en: 'Paula, how tan you are! How did your trip to Cartagena go?',
        notes: [
          ['te fue', 'v2', '¿Cómo te fue? uses ir preterite (fue)'],
        ],
      },
      {
        by: 'Paula',
        es: '¡Fue increíble! El viernes llegamos temprano y caminamos por la ciudad amurallada.',
        en: 'It was incredible! On Friday we arrived early and walked around the walled city.',
        notes: [
          ['Fue', 'v2', 'ser preterite for completed overall rating'],
          ['llegamos', 'v2', 'Regular -ar nosotros preterite'],
        ],
      },
      {
        by: 'Nico',
        es: '¿Hacía mucho calor o corría brisa del mar?',
        en: 'Was it very hot or was there a sea breeze?',
        notes: [
          ['Hacía', 'v2', 'Imperfect sets the background weather scene'],
          ['corría', 'v2', 'Imperfect describes ongoing breeze'],
        ],
      },
      {
        by: 'Paula',
        es: 'Al mediodía hacía más calor que en Bogotá, pero en la tarde siempre corría brisa.',
        en: 'At noon it was hotter than in Bogotá, but in the afternoon a breeze always blew.',
        notes: [
          ['más calor que', 'conn', 'Comparative: más + noun + que'],
        ],
      },
      {
        by: 'Nico',
        es: '¿Y fueron a alguna playa el sábado?',
        en: 'And did you all go to a beach on Saturday?',
        notes: [
          ['fueron', 'v2', 'ir preterite (ustedes/ellos)'],
          ['alguna playa', 'f', 'alguna agrees with feminine playa'],
        ],
      },
      {
        by: 'Paula',
        es: 'Sí, tomamos una lancha a una isla. El agua estaba tan clara como un espejo.',
        en: 'Yes, we took a speedboat to an island. The water was as clear as a mirror.',
        notes: [
          ['una lancha', 'f', 'Small motorboat / launch'],
          ['El agua', 'a', 'Feminine noun taking el, but adjective clara stays feminine!'],
          ['tan clara como', 'conn', 'Equality comparison: tan + adj + como'],
        ],
      },
      {
        by: 'Nico',
        es: '¡Qué envidia! ¿Qué comieron de almuerzo?',
        en: 'I’m so jealous! What did you all eat for lunch?',
        notes: [
          ['comieron', 'v2', 'Regular -er preterite (ustedes)'],
        ],
      },
      {
        by: 'Paula',
        es: 'Pescado frito con arroz con coco y patacones. ¡No sabes qué delicia!',
        en: 'Fried fish with coconut rice and twice-fried plantains. You have no idea how delicious!',
        notes: [
          ['patacones', 'latam', 'Colombian/Central Am. fried green plantains (tostones in Caribbean)'],
        ],
      },
      {
        by: 'Nico',
        es: 'Mientras ustedes comían eso, yo estaba trabajando en la oficina.',
        en: 'While you all were eating that, I was working in the office.',
        notes: [
          ['Mientras', 'conn', 'mientras pairs parallel imperfect actions'],
          ['estaba trabajando', 'vend', 'Past progressive: estaba + gerundio'],
        ],
      },
      {
        by: 'Paula',
        es: 'La próxima vez te vienes con nosotros. El viaje salió más barato de lo que pensaba.',
        en: 'Next time you’re coming with us. The trip came out cheaper than I thought.',
        notes: [
          ['más barato de lo que', 'a', 'Clause comparison uses de lo que (neuter lo)!'],
        ],
      },
      {
        by: 'Nico',
        es: 'Trato hecho. Ya estoy buscando tiquetes para el puente de julio.',
        en: 'Deal. I am already looking for tickets for the July long weekend.',
        notes: [
          ['tiquetes', 'latam', 'Colombian/Central Am. word for tickets'],
          ['el puente', 'latam', 'Long holiday weekend (lit. "the bridge")'],
        ],
      },
    ],
    vocab: {
      bronceada: ['bronceado', '', 'tanned'],
      ciudad: ['la ciudad amurallada', 'f', 'walled city'],
      brisa: ['la brisa', 'f', 'breeze'],
      lancha: ['la lancha', 'f', 'small motorboat'],
      espejo: ['el espejo', 'm', 'mirror'],
      patacones: ['el patacón', 'm', 'fried green plantain disk'],
      tiquetes: ['el tiquete', 'm', 'ticket (CO/Central Am.)'],
      puente: ['el puente', 'm', 'long holiday weekend'],
    },
    quiz: [
      {
        q: '¿Por qué Paula dice "El agua estaba tan clara"?',
        opts: ['agua es femenina pero lleva "el" por la a tónica', 'agua es masculina en singular', 'Porque está en pasado', 'Porque es plural'],
        a: 'agua es femenina pero lleva "el" por la a tónica',
        why: 'Feminine singular nouns starting with stressed a- take "el," yet keep feminine adjectives (clara).',
      },
      {
        q: '¿Qué estaba haciendo Nico mientras Paula almorzaba en la isla?',
        opts: ['Estaba trabajando en la oficina', 'Estaba cocinando arroz con coco', 'Estaba comprando tiquetes', 'Estaba durmiendo'],
        a: 'Estaba trabajando en la oficina',
        why: 'Nico says "yo estaba trabajando en la oficina."',
      },
      {
        q: '¿Qué significa "el puente de julio" en este diálogo?',
        opts: ['Un fin de semana largo festivo', 'Un puente sobre el río', 'Un barco turístico', 'Un restaurante de playa'],
        a: 'Un fin de semana largo festivo',
        why: 'In Latin America, "un puente" means a holiday bridge creating a long weekend.',
      },
    ],
  },
  {
    id: 'empanadas-ba',
    title: 'Dos empanadas en Buenos Aires',
    level: 'A2',
    topic: 'Regional dialogue (voseo)',
    minutes: 2,
    patterns: ['la2', 'la5', 'im5', 'nm1', 'po3'],
    summary: 'Your first friendly bite of Rioplatense voseo at a neighborhood bakery in Palermo.',
    cast: { Mozo: ['m', 'Server'], Leo: ['m', 'Leo'] },
    sentences: [
      {
        by: 'Mozo',
        es: '¡Hola, che! ¿Qué vas a llevar hoy? ¿Querés probar las empanadas?',
        en: 'Hi there! What are you taking today? Do you want to try the empanadas?',
        notes: [
          ['che', 'latam', 'Friendly Rioplatense vocative ("hey / buddy")'],
          ['Querés', 'latam', 'voseo present tense: vos querés (no stem change!)'],
        ],
      },
      {
        by: 'Leo',
        es: '¡Sí, claro! ¿Qué gustos tenés recién salidos del horno?',
        en: 'Yes, of course! What flavors do you have fresh out of the oven?',
        notes: [
          ['gustos', 'latam', 'In Argentina, gustos = flavors (empanadas, ice cream)'],
          ['tenés', 'latam', 'voseo present: vos tenés (from tener)'],
        ],
      },
      {
        by: 'Mozo',
        es: 'Fijate: salieron de carne cortada a cuchillo, de jamón y queso, y de humita.',
        en: 'Check it out: hand-cut beef, ham and cheese, and sweet corn just came out.',
        notes: [
          ['Fijate', 'latam', 'vos command (fijá + te, no tilde!)'],
          ['humita', 'f', 'Creamy spiced sweet-corn filling'],
        ],
      },
      {
        by: 'Leo',
        es: '¡Buenísimo! Dame dos de carne y una de humita. ¿Tenés picante?',
        en: 'Awesome! Give me two beef and one sweet corn. Do you have something spicy?',
        notes: [
          ['picante', 'm', 'Argentine empanadas are usually mild unless you ask!'],
        ],
      },
      {
        by: 'Mozo',
        es: 'Sí, te pongo un potecito de salsa criolla aparte. ¿Tomás algo?',
        en: 'Yes, I’ll pack a little tub of salsa criolla on the side. Are you drinking anything?',
        notes: [
          ['potecito', 'latam', 'Small container/cup (diminutive of pote)'],
          ['Tomás', 'latam', 'voseo present of tomar (accent on -ás)'],
        ],
      },
      {
        by: 'Leo',
        es: 'Una gaseosa de pomelo, por favor. ¿Me la podés dar bien fría?',
        en: 'A grapefruit soda, please. Can you give it to me ice cold?',
        notes: [
          ['gaseosa', 'latam', 'Soda/soft drink in AR/CO/PE (refresco in MX)'],
          ['podés', 'latam', 'voseo present of poder (no o→ue shift!)'],
        ],
      },
      {
        by: 'Mozo',
        es: 'Obvio, papá. Ya te la saco de la heladera.',
        en: 'Obviously, friend. I’ll pull it right out of the fridge for you.',
        notes: [
          ['heladera', 'latam', 'Refrigerator in Argentina/Uruguay (refri/nevera elsewhere)'],
        ],
      },
      {
        by: 'Leo',
        es: '¿Las puedo comer acá o en la plaza? Yo pensé sentarme en el parque.',
        en: 'Can I eat them here or in the plaza? I thought about sitting in the park.',
        notes: [
          ['acá', 'latam', 'Rioplatense/LatAm prefers acá over aquí'],
          ['pensé sentarme', 'vend', 'pensar + infinitive = plan/intend to'],
        ],
      },
      {
        by: 'Mozo',
        es: 'Mirá, a dos cuadras está la placita con sombra. Llevate servilletas.',
        en: 'Look, two blocks away is the little shady plaza. Take some napkins with you.',
        notes: [
          ['Mirá', 'latam', 'vos affirmative command of mirar'],
          ['Llevate', 'latam', 'vos command llevá + te (grave, no tilde)'],
        ],
      },
      {
        by: 'Leo',
        es: '¡Genial! ¿Me decís cuánto te debo?',
        en: 'Great! Can you tell me how much I owe you?',
        notes: [
          ['decís', 'latam', 'voseo present of decir (vos decís)'],
        ],
      },
      {
        by: 'Mozo',
        es: 'Acá tenés el vuelto y disfrutalas. ¡Que andes muy bien!',
        en: 'Here is your change and enjoy them. Have a great one!',
        notes: [
          ['el vuelto', 'latam', 'South American word for change (cambio in MX)'],
          ['Que andes', 'subj', 'Warm subjunctive farewell ("Hope things go well")'],
        ],
      },
    ],
    vocab: {
      che: ['che', '', 'hey / friend (Rioplatense)'],
      gustos: ['el gusto', 'm', 'flavor (Argentina)'],
      humita: ['la humita', 'f', 'creamy sweet-corn filling'],
      gaseosa: ['la gaseosa', 'f', 'soda (AR/CO/PE)'],
      pomelo: ['el pomelo', 'm', 'grapefruit'],
      heladera: ['la heladera', 'f', 'fridge (AR/UY)'],
      acá: ['acá', '', 'here (LatAm, esp. Rioplatense)'],
      vuelto: ['el vuelto', 'm', 'change (money, South Am.)'],
    },
    quiz: [
      {
        q: '¿Qué formas verbales corresponden al voseo argentino en el diálogo?',
        opts: ['querés, tenés, podés, mirá', 'queréis, tenéis, podéis, mirad', 'quieres, tienes, puedes, mira', 'quieren, tienen, pueden, miren'],
        a: 'querés, tenés, podés, mirá',
        why: 'Rioplatense voseo stresses the last syllable in present tense and affirmative commands.',
      },
      {
        q: '¿Dónde guarda el mozo la gaseosa de pomelo?',
        opts: ['En la heladera', 'En la cocina', 'En el horno', 'En el sótano'],
        a: 'En la heladera',
        why: 'In Argentina and Uruguay, "heladera" means refrigerator.',
      },
      {
        q: '¿Qué empanadas pide Leo?',
        opts: ['Dos de carne y una de humita', 'Tres de jamón y queso', 'Una de pollo y dos de humita', 'Dos de carne y dos de queso'],
        a: 'Dos de carne y una de humita',
        why: 'He says "Dame dos de carne y una de humita."',
      },
    ],
  },
  {
    id: 'paraguas-equivocado',
    title: 'El paraguas equivocado',
    level: 'A2',
    topic: 'Everyday mix-up',
    minutes: 2,
    patterns: ['pa2', 'pa5', 'po2', 'gn6', 'pp6'],
    summary: 'A rainy-day umbrella swap outside a bookstore sparks an unexpected conversation.',
    cast: { Clara: ['f', 'Clara'], Martín: ['m', 'Martín'] },
    sentences: [
      {
        by: 'Clara',
        es: '¡Perdón! Creo que saliste con mi paraguas hace cinco minutos.',
        en: 'Excuse me! I think you walked out with my umbrella five minutes ago.',
        notes: [
          ['saliste', 'v2', 'Regular -ir preterite (tú)'],
          ['paraguas', 'm', 'Always ends in -s: el paraguas / los paraguas!'],
        ],
      },
      {
        by: 'Martín',
        es: '¿De veras? A ver... ¡Uy, tienes razón! Este no es el mío, sino el tuyo.',
        en: 'Really? Let’s see... Oops, you’re right! This isn’t mine, but yours.',
        notes: [
          ['sino', 'conn', 'sino replaces a negated claim ("not X, rather Y")'],
          ['el tuyo', 'm', 'Stressed possessive pronoun (yours)'],
        ],
      },
      {
        by: 'Clara',
        es: 'No pasa nada. Estaban idénticos junto al estante, pero el mío tiene el mango rojo.',
        en: 'No problem. They were identical by the shelf, but mine has a red handle.',
        notes: [
          ['Estaban', 'v2', 'estar imperfect for past background location'],
          ['el mango', 'm', 'Note: mango = handle (and also the fruit!)'],
        ],
      },
      {
        by: 'Martín',
        es: '¡Qué pena contigo! Con tanta lluvia salí apurado y ni me fijé.',
        en: 'So sorry! With all this rain I left in a rush and didn’t even notice.',
        notes: [
          ['Qué pena contigo', 'latam', 'Classic warm apology in CO/MX/Central Am. ("so sorry")'],
          ['ni me fijé', 'pron', 'fijarse en = to notice / pay attention'],
        ],
      },
      {
        by: 'Clara',
        es: 'El agua cayó de golpe cuando cerraron la librería.',
        en: 'The rain came down all of a sudden when they closed the bookstore.',
        notes: [
          ['El agua', 'a', 'Feminine noun taking el (stressed a-)'],
          ['cayó', 'v2', 'caer sandal preterite (i → y)'],
        ],
      },
      {
        by: 'Martín',
        es: 'Bueno, aquí te entrego el tuyo y recupero el mío.',
        en: 'Well, here I hand you yours back and get mine back.',
        notes: [
          ['te entrego', 'pron', 'Indirect pronoun te before conjugated verb'],
        ],
      },
      {
        by: 'Clara',
        es: 'Muchas gracias. Oye, veo que compraste la misma novela que yo buscaba.',
        en: 'Thank you so much. Hey, I see you bought the same novel I was looking for.',
        notes: [
          ['compraste', 'v2', 'Regular -ar preterite'],
          ['buscaba', 'v2', 'Imperfect for ongoing search'],
        ],
      },
      {
        by: 'Martín',
        es: '¿En serio? Un amigo me la recomendó, así que vine por el último ejemplar.',
        en: 'Seriously? A friend recommended it to me, so I came for the last copy.',
        notes: [
          ['me la recomendó', 'pron', 'Indirect + direct pronoun order: me la'],
          ['vine', 'v2', 'venir strong I preterite (vine)'],
        ],
      },
      {
        by: 'Clara',
        es: '¡Qué suerte la tuya! Cuando la termines, me cuentas qué te pareció.',
        en: 'Lucky you! When you finish it, tell me what you thought of it.',
        notes: [
          ['la termines', 'subj', 'Subjunctive after cuando (future completion)'],
          ['qué te pareció', 'v2', 'parecer preterite = how it struck you'],
        ],
      },
      {
        by: 'Martín',
        es: 'Con gusto. ¿Te invito un café en la esquina mientras baja el aguacero?',
        en: 'Gladly. Can I buy you a coffee on the corner while the downpour eases up?',
        notes: [
          ['Te invito', 'latam', 'invitar = to treat someone / buy for someone'],
          ['mientras', 'conn', 'mientras = while'],
        ],
      },
    ],
    vocab: {
      paraguas: ['el paraguas', 'm', 'umbrella (unchanged in plural)'],
      sino: ['sino', '', 'but rather (after negation)'],
      mango: ['el mango', 'm', 'handle (also mango fruit)'],
      librería: ['la librería', 'f', 'bookstore'],
      novela: ['la novela', 'f', 'novel'],
      ejemplar: ['el ejemplar', 'm', 'copy (of a book)'],
      aguacero: ['el aguacero', 'm', 'downpour'],
    },
    quiz: [
      {
        q: '¿Por qué Martín usa "sino" en "Este no es el mío, sino el tuyo"?',
        opts: ['Reemplaza una idea negada antes', 'Significa "además"', 'Solo se usa con verbos en pasado', 'Es una expresión de sorpresa'],
        a: 'Reemplaza una idea negada antes',
        why: 'After a negative clause ("no es A"), Spanish uses "sino" to replace A with B.',
      },
      {
        q: '¿Cómo distingue Clara su paraguas?',
        opts: ['Tiene el mango rojo', 'Es más pequeño', 'Tiene rayas amarillas', 'Lleva su nombre'],
        a: 'Tiene el mango rojo',
        why: 'She says "el mío tiene el mango rojo."',
      },
      {
        q: '¿Qué coincidencia descubren los dos?',
        opts: ['Querían leer la misma novela', 'Viven en el mismo edificio', 'Toman el mismo autobús', 'Estudian la misma carrera'],
        a: 'Querían leer la misma novela',
        why: 'Clara notices Martín bought the last copy of the novel she was looking for.',
      },
    ],
  },
  {
    id: 'celular-olvidado',
    title: 'El celular olvidado',
    level: 'A2',
    topic: 'Everyday mishap',
    minutes: 2,
    patterns: ['pa6', 'po1', 'po3', 'la8', 'ad11'],
    summary: 'Leaving a phone in the back of a taxi turns into a sprint of honesty and teamwork.',
    cast: { Gabo: ['m', 'Gabo'], Sofía: ['f', 'Sofía'], Chofer: ['m', 'Driver'] },
    sentences: [
      {
        by: 'Gabo',
        es: '¡No puede ser! No tengo mi celular en ningún bolsillo.',
        en: 'No way! I don’t have my cell phone in any pocket.',
        notes: [
          ['celular', 'latam', 'LatAm word for mobile phone (móvil in Spain)'],
          ['No ... ningún', 'conn', 'Double negative is mandatory and correct in Spanish!'],
        ],
      },
      {
        by: 'Sofía',
        es: '¿Dónde lo pusiste? Recuerda que pagaste el taxi hace dos minutos.',
        en: 'Where did you put it? Remember you paid the taxi two minutes ago.',
        notes: [
          ['lo pusiste', 'pron', 'Direct object pronoun lo = el celular'],
          ['hace dos minutos', 'v2', 'hace + time = ago'],
        ],
      },
      {
        by: 'Gabo',
        es: '¡Ay, lo dejé en el asiento de atrás! Nadie va a contestar si llamo.',
        en: 'Oh no, I left it on the back seat! Nobody is going to answer if I call.',
        notes: [
          ['Nadie', 'conn', 'Negative word at start needs no extra "no"'],
        ],
      },
      {
        by: 'Sofía',
        es: 'No pierdas la esperanza. Te marco desde el mío ahora mismo.',
        en: 'Don’t lose hope. I’ll dial it from mine right now.',
        notes: [
          ['pierdas', 'subj', 'Negative tú command uses subjunctive form!'],
          ['marco', 'latam', 'marcar = to dial/call a number in LatAm'],
        ],
      },
      {
        by: 'Chofer',
        es: '¿Bueno? ¿Aló? Oiga, este teléfono empezó a sonar aquí atrás.',
        en: 'Hello? Hey there, this phone started ringing back here.',
        notes: [
          ['Bueno', 'latam', 'Classic Mexican phone greeting (Aló in CO/PE/VE)'],
          ['empezó a sonar', 'vend', 'empezar -zar → empezó in preterite'],
        ],
      },
      {
        by: 'Gabo',
        es: '¡Señor, mil gracias por contestar! Es el mío, lo dejé en su carro.',
        en: 'Sir, a thousand thanks for answering! It’s mine, I left it in your car.',
        notes: [
          ['por contestar', 'prep', 'por + infinitive = reason for thanking'],
          ['carro', 'latam', 'LatAm word for car (also auto in Southern Cone)'],
        ],
      },
      {
        by: 'Chofer',
        es: 'No se preocupe, joven. Di la vuelta en la esquina y se lo llevo ya.',
        en: 'Don’t worry, young man. I made a U-turn at the corner and I’m bringing it right to you.',
        notes: [
          ['Di', 'v2', 'dar preterite (yo di, zero accent)'],
          ['se lo llevo', 'pron', 'Double pronoun: le lo → se lo'],
        ],
      },
      {
        by: 'Gabo',
        es: '¡De verdad que no sé cómo agradecerle! Aquí lo esperamos en la esquina.',
        en: 'Honestly I don’t know how to thank you! We’ll wait for you right here on the corner.',
        notes: [
          ['agradecerle', 'vend', 'Infinitive + attached indirect pronoun le'],
        ],
      },
      {
        by: 'Sofía',
        es: '¿Ves? Nunca hay que dar por perdido nada antes de intentar.',
        en: 'See? You should never write anything off as lost before trying.',
        notes: [
          ['Nunca ... nada', 'conn', 'Two negatives together reinforce the meaning naturally'],
        ],
      },
      {
        by: 'Gabo',
        es: 'Tienes toda la razón. Cuando llegue el chofer, le doy una buena propina.',
        en: 'You are completely right. When the driver arrives, I’ll give him a good tip.',
        notes: [
          ['llegue', 'subj', 'Subjunctive after cuando (future); -gar → -gue!'],
          ['propina', 'f', 'la propina (tip)'],
        ],
      },
    ],
    vocab: {
      celular: ['el celular', 'm', 'cell phone (LatAm)'],
      bolsillo: ['el bolsillo', 'm', 'pocket'],
      esperanza: ['la esperanza', 'f', 'hope'],
      marcar: ['marcar', '', 'to dial (LatAm)'],
      carro: ['el carro', 'm', 'car (LatAm)'],
      vuelta: ['la vuelta', 'f', 'turn / U-turn'],
      propina: ['la propina', 'f', 'tip'],
    },
    quiz: [
      {
        q: '¿Por qué Gabo dice "se lo llevo ya" en el papel del chofer?',
        opts: ['Cuando "le" va antes de "lo", cambia a "se"', 'Porque es plural', 'Porque es reflexivo', 'Es solo regional de México'],
        a: 'Cuando "le" va antes de "lo", cambia a "se"',
        why: 'Spanish forbids "le lo," so the indirect object pronoun becomes "se" before lo/la/los/las.',
      },
      {
        q: '¿Cómo saluda el chofer al contestar el teléfono?',
        opts: ['¿Bueno? ¿Aló?', '¿Qué tal, tío?', '¿Dígame usted?', '¿Adiós?'],
        a: '¿Bueno? ¿Aló?',
        why: 'In Latin America, phone greetings are commonly "¿Bueno?" (Mexico) or "¿Aló?" (South/Central America).',
      },
      {
        q: '¿Qué planea hacer Gabo cuando llegue el chofer?',
        opts: ['Darle una buena propina', 'Llamar a la policía', 'Comprar otro celular', 'Tomar el metro'],
        a: 'Darle una buena propina',
        why: 'He says "Cuando llegue el chofer, le doy una buena propina."',
      },
    ],
  },
  {
    id: 'ceviche-abuela',
    title: 'Ceviche con la abuela',
    level: 'A2',
    topic: 'Cooking & commands',
    minutes: 2,
    patterns: ['im1', 'im2', 'im6', 'pp1', 'pr12'],
    summary: 'Grandma guards the secret to crisp, bright Peruvian ceviche on a Sunday afternoon.',
    cast: { Abuela: ['f', 'Grandma'], Renzo: ['m', 'Renzo'] },
    sentences: [
      {
        by: 'Abuela',
        es: 'Ven, Renzo, lávate las manos. Hoy te enseño el ceviche de verdad.',
        en: 'Come here, Renzo, wash your hands. Today I’ll teach you real ceviche.',
        notes: [
          ['Ven', 'v2', 'Irregular affirmative tú command (venir → ven)'],
          ['lávate', 'vend', 'Command lava + te adds a tilde to keep original stress!'],
        ],
      },
      {
        by: 'Renzo',
        es: '¡Por fin! ¿Qué corto primero, el pescado o la cebolla?',
        en: 'At last! What do I cut first, the fish or the onion?',
        notes: [
          ['Por fin', 'conn', 'At last / finally'],
        ],
      },
      {
        by: 'Abuela',
        es: 'Corta el pescado en cubos firmes y ponlo en un tazón bien frío.',
        en: 'Cut the fish into firm cubes and put it in a really cold bowl.',
        notes: [
          ['ponlo', 'vend', 'Irregular command pon + direct pronoun lo'],
          ['tazón', 'm', 'el tazón (large bowl)'],
        ],
      },
      {
        by: 'Renzo',
        es: 'Listo. ¿Le echo sal ahora o después del limón?',
        en: 'Ready. Should I add salt now or after the lime?',
        notes: [
          ['echo', 'latam', 'echar = everyday cooking verb for "toss in / add"'],
        ],
      },
      {
        by: 'Abuela',
        es: 'Ponle sal primero, ¡pero no lo remojes mucho rato! Mézclalo con cariño.',
        en: 'Salt it first, but don’t soak it too long! Mix it gently with care.',
        notes: [
          ['no lo remojes', 'subj', 'Negative tú command: pronoun goes BEFORE verb!'],
          ['Mézclalo', 'vend', 'mezcla + lo → tilde on Méz- to preserve stress'],
        ],
      },
      {
        by: 'Renzo',
        es: '¿Y cuánto jugo de limón le exprimo?',
        en: 'And how much lime juice do I squeeze into it?',
        notes: [
          ['exprimo', 'v2', 'exprimir = to squeeze'],
        ],
      },
      {
        by: 'Abuela',
        es: 'Lo justo para cubrirlo. Exprime sin apretar demasiado la cáscara, si no se amarga.',
        en: 'Just enough to cover it. Squeeze without pressing the peel too hard, otherwise it turns bitter.',
        notes: [
          ['para cubrirlo', 'prep', 'para = purpose'],
          ['se amarga', 'pron', 'amargarse = to turn bitter'],
        ],
      },
      {
        by: 'Renzo',
        es: '¡Ah, ese truco no lo sabía! Aquí tienes el ají limo y el cilantro.',
        en: 'Ah, I didn’t know that trick! Here is the ají limo chili and cilantro.',
        notes: [
          ['ají', 'latam', 'Andean/South Am. word for chili pepper (chile in MX)'],
        ],
      },
      {
        by: 'Abuela',
        es: 'Sírvelo enseguida con choclo, camote y un poco de cancha salada.',
        en: 'Serve it right away with giant corn, sweet potato, and toasted corn kernels.',
        notes: [
          ['Sírvelo', 'vend', 'servir stem-changer (e→i) + attached lo'],
          ['choclo', 'latam', 'Andean corn on the cob (elote in MX)'],
          ['camote', 'latam', 'Sweet potato (MX/PE/CL; batata in AR/Caribbean)'],
        ],
      },
      {
        by: 'Renzo',
        es: 'A ver... ¡Abuela, está espectacular! El toque del ají lo cambia todo.',
        en: 'Let’s see... Grandma, it’s spectacular! The touch of chili changes everything.',
        notes: [
          ['A ver', 'conn', 'Let’s see / let’s check'],
        ],
      },
      {
        by: 'Abuela',
        es: 'Ahora no se lo cuentes a nadie, que el secreto es el cariño... y la frescura.',
        en: 'Now don’t tell anyone, because the secret is love... and freshness.',
        notes: [
          ['no se lo cuentes', 'pron', 'Negative command: se lo precedes cuentes'],
        ],
      },
    ],
    vocab: {
      tazón: ['el tazón', 'm', 'bowl'],
      remojes: ['remojar', '', 'to soak'],
      cáscara: ['la cáscara', 'f', 'peel / rind'],
      ají: ['el ají', 'm', 'chili pepper (South Am.)'],
      choclo: ['el choclo', 'm', 'corn (Andes)'],
      camote: ['el camote', 'm', 'sweet potato (PE/MX/CL)'],
      cancha: ['la cancha', 'f', 'toasted corn kernels (Peru)'],
      frescura: ['la frescura', 'f', 'freshness'],
    },
    quiz: [
      {
        q: '¿Por qué la abuela advierte "no aprietes demasiado la cáscara"?',
        opts: ['Porque si no el jugo se amarga', 'Porque el pescado se congela', 'Porque la cebolla se quema', 'Porque no hay sal'],
        a: 'Porque si no el jugo se amarga',
        why: 'She warns "si no se amarga" — squeezing the peel hard makes the juice bitter.',
      },
      {
        q: '¿Cómo cambia la posición de "lo" en un mandato negativo?',
        opts: ['Va antes del verbo (no lo remojes)', 'Va al final sin tilde', 'Se elimina', 'Cambia a "le"'],
        a: 'Va antes del verbo (no lo remojes)',
        why: 'Affirmative commands attach pronouns (mézclalo); negative commands place them before (no lo remojes).',
      },
      {
        q: '¿Qué acompañamientos peruanos lleva el ceviche?',
        opts: ['Choclo, camote y cancha', 'Arroz frito y frijoles', 'Pan dulce y queso', 'Tortilla y crema'],
        a: 'Choclo, camote y cancha',
        why: 'Grandma says "Sírvelo enseguida con choclo, camote y un poco de cancha salada."',
      },
    ],
  },
  {
    id: 'fiesta-cumpleanos',
    title: 'La fiesta sorpresa',
    level: 'A2',
    topic: 'Planning & future',
    minutes: 2,
    patterns: ['fu2', 'pa12', 'pr15', 'po6', 'dim1'],
    summary: 'Two friends coordinate a surprise birthday party without spoiling the secret.',
    cast: { Mariana: ['f', 'Mariana'], Hugo: ['m', 'Hugo'] },
    sentences: [
      {
        by: 'Mariana',
        es: 'Hugo, ¿ya has comprado el pastel para el cumpleaños de Isabel?',
        en: 'Hugo, have you already bought the cake for Isabel’s birthday?',
        notes: [
          ['has comprado', 'v2', 'Present perfect (haber + -ado)'],
          ['el pastel', 'latam', 'Cake in MX/CO/CA (torta in South Am., bizcocho in PR)'],
        ],
      },
      {
        by: 'Hugo',
        es: 'Todavía no, pero pasaré por la pastelería hoy a las cinco.',
        en: 'Not yet, but I’ll stop by the bakery today at five.',
        notes: [
          ['pasaré', 'v2', 'Simple future: full infinitive pasar + -é'],
        ],
      },
      {
        by: 'Mariana',
        es: '¡Ojo! Que sea de tres leches, que Isabel sabe reconocer uno bueno.',
        en: 'Watch out! Make sure it’s tres leches, because Isabel knows a good one.',
        notes: [
          ['Ojo', 'conn', 'Heads up / watch out!'],
          ['Que sea', 'subj', 'Independent subjunctive wish (ser → sea)'],
          ['sabe', 'v2', 'saber = knows a skill/fact (vs conocer)'],
        ],
      },
      {
        by: 'Hugo',
        es: 'Tranquila, conozco una pastelería chiquita donde lo hacen increíble.',
        en: 'Relax, I know a tiny bakery where they make it amazingly.',
        notes: [
          ['conozco', 'v2', 'conocer = familiarity with a place (-zco yo form)'],
          ['chiquita', 'latam', 'Diminutive of chica (tiny and cozy)'],
        ],
      },
      {
        by: 'Mariana',
        es: 'Perfecto. Yo ya he escrito las invitaciones y se las mandé a todos en el grupo.',
        en: 'Perfect. I’ve already written the invitations and sent them to everyone in the group.',
        notes: [
          ['he escrito', 'v2', 'Irregular past participle: escribir → escrito'],
          ['se las mandé', 'pron', 'Double pronoun (a todos + las invitaciones)'],
        ],
      },
      {
        by: 'Hugo',
        es: '¿Se escribieron ya con ella hoy? No queremos levantar sospechas.',
        en: 'Have you all texted with her today already? We don’t want to raise suspicions.',
        notes: [
          ['Se escribieron', 'pron', 'Reciprocal se = wrote to each other'],
        ],
      },
      {
        by: 'Mariana',
        es: 'Sí, hablamos hace un rato y se lo cree todo: piensa que solo iremos a cenar.',
        en: 'Yes, we talked a little while ago and she buys it completely: she thinks we’re just going to dinner.',
        notes: [
          ['iremos', 'v2', 'Simple future of ir (full stem + -emos)'],
        ],
      },
      {
        by: 'Hugo',
        es: '¡Buenísimo! Cuando apaguemos la luz, ¿quién pondrá la música?',
        en: 'Awesome! When we turn off the light, who will put on the music?',
        notes: [
          ['apaguemos', 'subj', 'Subjunctive after cuando; -gar → -gu-'],
          ['pondrá', 'v2', 'Irregular future stem of poner: pondr-'],
        ],
      },
      {
        by: 'Mariana',
        es: 'Yo la pongo desde mi bocina y tú llevas las velitas.',
        en: 'I’ll play it from my speaker and you bring the little candles.',
        notes: [
          ['bocina', 'latam', 'Speaker in MX (parlante in South Am.)'],
          ['velitas', 'f', 'Diminutive of velas (candles)'],
        ],
      },
      {
        by: 'Hugo',
        es: 'Hecho. Habrá comida de sobra y seguro nos abrazaremos media hora.',
        en: 'Done. There will be plenty of food and we’ll surely hug for half an hour.',
        notes: [
          ['Habrá', 'v2', 'Irregular future of haber ("there will be")'],
          ['nos abrazaremos', 'pron', 'Reciprocal future: hug each other'],
        ],
      },
      {
        by: 'Mariana',
        es: '¡No puedo esperar a ver su cara!',
        en: 'I can’t wait to see her face!',
        notes: [
          ['a ver', 'vend', 'esperar a + infinitive'],
        ],
      },
    ],
    vocab: {
      pastel: ['el pastel', 'm', 'cake (MX/CO/CA)'],
      sospechas: ['la sospecha', 'f', 'suspicion'],
      bocina: ['la bocina', 'f', 'speaker (MX)'],
      velitas: ['la vela', 'f', 'candle'],
      sobra: ['de sobra', '', 'more than enough / to spare'],
      abrazaremos: ['abrazarse', '', 'to hug each other'],
    },
    quiz: [
      {
        q: '¿Por qué Hugo usa "conozco" en "conozco una pastelería"?',
        opts: ['Habla de familiaridad con un lugar', 'Habla de un hecho memorizado', 'Es un verbo reflexivo', 'Está en pasado'],
        a: 'Habla de familiaridad con un lugar',
        why: 'conocer expresses familiarity with people or places; saber is for facts and skills.',
      },
      {
        q: '¿Qué tipo de pastel quiere Mariana para Isabel?',
        opts: ['De tres leches', 'De zanahoria', 'De fresa con menta', 'De chocolate amargo'],
        a: 'De tres leches',
        why: 'She insists "Que sea de tres leches."',
      },
      {
        q: '¿Qué cree Isabel sobre el plan de la noche?',
        opts: ['Que solo irán a cenar', 'Que habrá una fiesta enorme', 'Que van al cine', 'Que nadie va a llegar'],
        a: 'Que solo irán a cenar',
        why: 'Mariana says "piensa que solo iremos a cenar."',
      },
    ],
  },
  /* ---------- B1 (6 stories) ---------- */
  {
    id: 'se-me-quemo-la-cena',
    title: '¡Se me quemó la cena!',
    level: 'B1',
    topic: 'Accidental se & cooking',
    minutes: 3,
    patterns: ['po7', 'pa4', 'pa14', 'sb3', 'la9'],
    summary: 'A frantic phone call after one distraction leads to a cascade of kitchen disasters.',
    cast: { Fabiola: ['f', 'Fabiola'], Bruno: ['m', 'Bruno'] },
    sentences: [
      {
        by: 'Fabiola',
        es: 'Bruno, no te vas a reír, ¿cierto? Acaba de pasarme una tragedia en la cocina.',
        en: 'Bruno, you’re not going to laugh, right? A tragedy just happened to me in the kitchen.',
        notes: [
          ['¿cierto?', 'latam', 'Natural LatAm tag question (like ¿verdad?)'],
          ['Acaba de pasarme', 'vend', 'acabar de + infinitive = just happened'],
        ],
      },
      {
        by: 'Bruno',
        es: 'Pues depende... ¿qué hiciste ahora?',
        en: 'Well, it depends... what did you do now?',
        notes: [
          ['Pues', 'conn', 'Softening discourse filler ("well...")'],
        ],
      },
      {
        by: 'Fabiola',
        es: 'Yo no hice nada a propósito. Es que me llamaron del trabajo y se me quemó el arroz.',
        en: 'I didn’t do anything on purpose. It’s just they called from work and the rice burned on me.',
        notes: [
          ['Es que', 'conn', 'Classic excuse/explanation opener ("it’s just that...")'],
          ['se me quemó el arroz', 'pron', 'Accidental se: softens blame (verb agrees with el arroz!)'],
        ],
      },
      {
        by: 'Bruno',
        es: 'Uy, o sea que ya olía a humo cuando colgaste.',
        en: 'Oof, meaning it already smelled like smoke when you hung up.',
        notes: [
          ['o sea que', 'latam', 'Everyday filler meaning "so / in other words"'],
          ['olía a', 'v2', 'oler a = to smell like (imperfect)'],
        ],
      },
      {
        by: 'Fabiola',
        es: '¡Peor! Al correr para apagar la estufa, se me cayeron los platos que estaban en el borde.',
        en: 'Worse! While running to turn off the stove, the plates on the edge fell on me.',
        notes: [
          ['se me cayeron los platos', 'pron', 'Plural verb cayeron agrees with los platos (sandal i→y)!'],
        ],
      },
      {
        by: 'Bruno',
        es: '¡No manches! ¿Te lastimaste o solo fue el susto?',
        en: 'No way! Did you hurt yourself or was it just the scare?',
        notes: [
          ['No manches', 'latam', 'Friendly Mexican exclamation ("no way / come on!")'],
        ],
      },
      {
        by: 'Fabiola',
        es: 'Por suerte no me corté, pero se me olvidó cerrar la ventana y se entró una lluvia tremenda.',
        en: 'Luckily I didn’t cut myself, but I forgot to close the window and a huge downpour came in.',
        notes: [
          ['se me olvidó', 'pron', 'Accidental se: "it slipped my mind"'],
        ],
      },
      {
        by: 'Bruno',
        es: 'Llevas media hora luchando contra los cuatro elementos.',
        en: 'You’ve spent half an hour fighting all four elements.',
        notes: [
          ['Llevas media hora luchando', 'vend', 'llevar + time + gerundio = have been doing for X time'],
        ],
      },
      {
        by: 'Fabiola',
        es: 'Y todavía faltan veinte minutos para que lleguen mis papás.',
        en: 'And there are still twenty minutes left before my parents arrive.',
        notes: [
          ['para que lleguen', 'subj', 'para que always triggers subjunctive (-gar → -guen)'],
        ],
      },
      {
        by: 'Bruno',
        es: 'A ver, respira. Quiero que te sientes un segundo y dejes de mirar la olla.',
        en: 'Okay, breathe. I want you to sit down for a second and stop staring at the pot.',
        notes: [
          ['te sientes', 'subj', 'WEIRDO wish (quiero que) + subjunctive (sentarse e→ie)'],
          ['dejes de mirar', 'subj', 'Second subjunctive clause coordinated under quiero que'],
        ],
      },
      {
        by: 'Fabiola',
        es: '¿Y qué les sirvo entonces? ¿Aire quemado?',
        en: 'And what do I serve them then? Burnt air?',
        notes: [
          ['quemado', 'm', 'Past participle used as adjective'],
        ],
      },
      {
        by: 'Bruno',
        es: 'Yo vuelvo a pasar por la esquina, compro pollo asado y nos reímos juntos. ¿Te late?',
        en: 'I’ll swing back by the corner, buy roast chicken, and we’ll laugh together. Sound good?',
        notes: [
          ['vuelvo a pasar', 'vend', 'volver a + infinitive = to do again'],
          ['¿Te late?', 'latam', 'Warm Mexican idiom: "Are you into it / does that sound good?"'],
        ],
      },
      {
        by: 'Fabiola',
        es: '¡Me late mil veces! Eres el mejor amigo del mundo.',
        en: 'Yes, a thousand times over! You are the best friend in the world.',
        notes: [
          ['del', 'prep', 'de + el = del'],
        ],
      },
    ],
    vocab: {
      propósito: ['a propósito', '', 'on purpose'],
      humo: ['el humo', 'm', 'smoke'],
      borde: ['el borde', 'm', 'edge'],
      susto: ['el susto', 'm', 'scare / fright'],
      olla: ['la olla', 'f', 'pot'],
      pollo: ['el pollo asado', 'm', 'roast chicken'],
    },
    quiz: [
      {
        q: '¿Por qué Fabiola dice "se me cayeron los platos" en plural?',
        opts: ['El verbo concuerda con los platos (el sujeto)', 'Porque habla de dos personas', 'Porque es subjuntivo', 'Porque es futuro'],
        a: 'El verbo concuerda con los platos (el sujeto)',
        why: 'In accidental "se" constructions, the thing affected is the grammatical subject, so "cayeron" agrees with "los platos."',
      },
      {
        q: '¿Qué significa "¿Te late?" al final?',
        opts: ['¿Te parece buena idea?', '¿Tienes sueño?', '¿Cuánto cuesta?', '¿Dónde estás?'],
        a: '¿Te parece buena idea?',
        why: 'In Mexican Spanish, "me late / ¿te late?" means "sounds good to me / are you up for it?"',
      },
      {
        q: '¿Cómo resuelve Bruno la cena?',
        opts: ['Va a comprar pollo asado', 'Prepara otro arroz', 'Cancela a los papás', 'Limpia la ventana'],
        a: 'Va a comprar pollo asado',
        why: 'He offers: "compro pollo asado y nos reímos juntos."',
      },
    ],
  },
  {
    id: 'taco-santiago',
    title: 'Atrapados en el taco de Santiago',
    level: 'B1',
    topic: 'Chilean flavor & city life',
    minutes: 3,
    patterns: ['la7', 'po8', 'fu4', 'pr17', 'pp5'],
    summary: 'Two coworkers stuck in evening rush-hour traffic chat with unmistakable Chilean warmth.',
    cast: { Javiera: ['f', 'Javiera'], Seba: ['m', 'Seba'] },
    sentences: [
      {
        by: 'Javiera',
        es: 'No puede ser este taco, Seba. Llevamos veinte minutos sin avanzar una cuadra.',
        en: 'I can’t believe this traffic jam, Seba. We’ve spent twenty minutes without moving a block.',
        notes: [
          ['taco', 'latam', 'In Chile, taco = traffic jam (in PR it’s tapón; in MX tráfico)'],
          ['sin avanzar', 'prep', 'sin + infinitive = without advancing'],
        ],
      },
      {
        by: 'Seba',
        es: 'Sí po, a esta hora se llena toda la avenida. ¿Qué habrá pasado más adelante?',
        en: 'Yeah, at this hour the whole avenue fills up. What could have happened up ahead?',
        notes: [
          ['Sí po', 'latam', 'Chilean tag "po" (short for pues) gives warm emphasis'],
          ['habrá pasado', 'v2', 'Future perfect of probability ("I wonder what happened")'],
        ],
      },
      {
        by: 'Javiera',
        es: 'Seguro se cortó un semáforo o se está arreglando la calle.',
        en: 'A traffic light probably went out or the street is being repaired.',
        notes: [
          ['se está arreglando', 'pron', 'Passive se: the street is being repaired'],
        ],
      },
      {
        by: 'Seba',
        es: 'Mira la cordillera atrás, eso sí. Cuando se despeja después de la lluvia queda preciosa.',
        en: 'Look at the Andes behind us, though. When it clears after rain, it’s gorgeous.',
        notes: [
          ['la cordillera', 'f', 'The Andes looming over Santiago'],
        ],
      },
      {
        by: 'Javiera',
        es: 'Totalmente. Oye, ¿y alcanzaremos a llegar al café antes de que cierren?',
        en: 'Totally. Hey, will we make it to the café before they close?',
        notes: [
          ['alcanzaremos', 'v2', 'alcanzar a + inf. = manage to make it in time'],
          ['antes de que cierren', 'subj', 'antes de que ALWAYS takes subjunctive!'],
        ],
      },
      {
        by: 'Seba',
        es: '¿Qué hora será ya? Como las siete y media.',
        en: 'What time could it be already? Like seven thirty.',
        notes: [
          ['¿Qué hora será', 'v2', 'Future of conjecture ("I wonder what time it is")'],
        ],
      },
      {
        by: 'Javiera',
        es: 'Sí, en la pega me quedé mandando dos correos y por eso salimos tarde.',
        en: 'Yes, at work I stayed sending two emails and that’s why we left late.',
        notes: [
          ['la pega', 'latam', 'Everyday Chilean word for job / work'],
          ['por eso', 'conn', 'por eso = that’s why'],
        ],
      },
      {
        by: 'Seba',
        es: 'No te preocupes, si se dice que ese café cierra a las nueve los viernes.',
        en: 'Don’t worry, rumor has it that café closes at nine on Fridays.',
        notes: [
          ['se dice que', 'pron', 'Impersonal se ("people say / it is said")'],
        ],
      },
      {
        by: 'Javiera',
        es: '¡Ah, qué bacán! Entonces vamos tranquilos, ¿cachai?',
        en: 'Oh, how awesome! Then let’s take it easy, you know?',
        notes: [
          ['qué bacán', 'latam', 'Chilean/Andean staple for "how cool / awesome"'],
          ['cachai', 'latam', 'Iconic Chilean check-in tag ("get it / you know?")'],
        ],
      },
      {
        by: 'Seba',
        es: 'Claro po. Además, bajemos la ventana y pongamos música buena.',
        en: 'Sure thing. Besides, let’s roll down the window and put on some good music.',
        notes: [
          ['bajemos', 'subj', 'nosotros command ("let’s lower")'],
          ['pongamos', 'subj', 'nosotros command (poner → pongamos)'],
        ],
      },
      {
        by: 'Javiera',
        es: '¡Al tiro! Pon esa lista que armaste el otro día.',
        en: 'Right away! Put on that playlist you put together the other day.',
        notes: [
          ['Al tiro', 'latam', 'Classic Chilean idiom meaning "immediately / right away"'],
          ['armaste', 'latam', 'armar = to put together (playlists, plans, teams)'],
        ],
      },
      {
        by: 'Seba',
        es: 'Ya empezó a moverse la fila. En cinco minutos dejamos la micro atrás.',
        en: 'The line started moving already. In five minutes we’ll leave the city bus behind.',
        notes: [
          ['la micro', 'latam', 'Chilean word for city bus'],
        ],
      },
      {
        by: 'Javiera',
        es: 'Eso me alegra el día. A ver si nos toca mesa cerca del ventanal.',
        en: 'That brightens my day. Let’s see if we get a table near the big window.',
        notes: [
          ['nos toca', 'pron', 'tocar = to happen to get / be one’s turn'],
          ['del', 'prep', 'de + el = del'],
        ],
      },
    ],
    vocab: {
      taco: ['el taco', 'm', 'traffic jam (Chile)'],
      cordillera: ['la cordillera', 'f', 'mountain range (the Andes)'],
      pega: ['la pega', 'f', 'job / work (Chile)'],
      bacán: ['bacán', '', 'awesome / cool (CL/PE/CO)'],
      cachai: ['cachai', '', 'you know? / get it? (Chile)'],
      micro: ['la micro', 'f', 'city bus (Chile)'],
      ventanal: ['el ventanal', 'm', 'large picture window'],
    },
    quiz: [
      {
        q: '¿Qué significa "el taco" en Santiago de Chile?',
        opts: ['Un atasco de tráfico', 'Un plato de tortillas', 'Un tipo de zapato', 'Una canción popular'],
        a: 'Un atasco de tráfico',
        why: 'In Chile, "un taco" is a traffic jam (distinct from the Mexican dish!).',
      },
      {
        q: '¿Qué expresa el futuro en "¿Qué hora será ya?"',
        opts: ['Conjetura o probabilidad en el presente', 'Una promesa firme', 'Una acción habitual', 'Un mandato'],
        a: 'Conjetura o probabilidad en el presente',
        why: 'The future of probability expresses wondering or guessing ("What time might it be?").',
      },
      {
        q: '¿Qué quiere decir "¡Al tiro!"?',
        opts: ['Enseguida / ahora mismo', 'Más despacio', 'Mañana por la tarde', 'Qué lástima'],
        a: 'Enseguida / ahora mismo',
        why: '"Al tiro" is one of the most iconic Chilean idioms, meaning "right away."',
      },
    ],
  },
  {
    id: 'cuarto-compartido',
    title: 'Busco un cuarto que tenga luz',
    level: 'B1',
    topic: 'Housing & subjunctive',
    minutes: 3,
    patterns: ['sb1', 'sb2', 'sb3', 'sb6', 'pp8'],
    summary: 'Touring a shared apartment where every wishlist item triggers the subjunctive.',
    cast: { Valentina: ['f', 'Valentina'], Rodrigo: ['m', 'Rodrigo'] },
    sentences: [
      {
        by: 'Valentina',
        es: 'Gracias por mostrarme el departamento. La verdad, busco un cuarto que tenga mucha luz.',
        en: 'Thanks for showing me the apartment. Honestly, I’m looking for a room that has lots of light.',
        notes: [
          ['que tenga', 'subj', 'Unknown/desired noun in adjective clause → subjunctive!'],
        ],
      },
      {
        by: 'Rodrigo',
        es: 'Este tiene dos ventanas al patio y además da a un árbol enorme.',
        en: 'This one has two windows facing the patio and also looks out onto a huge tree.',
        notes: [
          ['tiene', 'v2', 'Specific known room → indicative!'],
          ['da a', 'prep', 'dar a = to face / look out onto'],
        ],
      },
      {
        by: 'Valentina',
        es: '¡Ah, perfecto! Tampoco necesito un lugar que esté en una avenida ruidosa.',
        en: 'Oh, perfect! I also don’t need a place that is on a noisy avenue.',
        notes: [
          ['que esté', 'subj', 'Negated/nonexistent preference → subjunctive (estar → esté)'],
        ],
      },
      {
        by: 'Rodrigo',
        es: 'Por eso no te preocupes. Aquí solo pasan carros de vecinos y casi no hay tráfico.',
        en: 'Don’t worry about that. Only neighbors’ cars pass by here and there’s barely any traffic.',
        notes: [
          ['no te preocupes', 'subj', 'Negative tú command takes subjunctive'],
        ],
      },
      {
        by: 'Valentina',
        es: 'Me gusta que la cocina sea amplia. Suelo cocinar todos los días.',
        en: 'I like that the kitchen is spacious. I usually cook every day.',
        notes: [
          ['que la cocina sea', 'subj', 'Emotion/judgment (me gusta que) + DISHES subjunctive (ser → sea)'],
          ['Suelo cocinar', 'vend', 'soler + infinitive = to usually do'],
        ],
      },
      {
        by: 'Rodrigo',
        es: '¡Buenísimo! Nosotros buscamos a alguien que respete los horarios de descanso y limpie lo suyo.',
        en: 'Awesome! We’re looking for someone who respects quiet hours and cleans up after themselves.',
        notes: [
          ['que respete', 'subj', 'Unspecified ideal roommate → subjunctive'],
          ['lo suyo', 'a', 'Neuter lo + possessive = one’s own stuff/mess'],
        ],
      },
      {
        by: 'Valentina',
        es: 'Cuenta con eso. ¿En qué consiste el acuerdo de los gastos?',
        en: 'Count on that. What does the agreement on utilities consist of?',
        notes: [
          ['consiste', 'prep', 'Fixed verb preposition: consistir en'],
        ],
      },
      {
        by: 'Rodrigo',
        es: 'Dividimos luz, agua e internet entre tres. También insistimos en que cada quien tenga su estante.',
        en: 'We split electricity, water, and internet three ways. We also insist that everyone has their own shelf.',
        notes: [
          ['insistimos en que', 'prep', 'Fixed preposition insistir en + que'],
          ['tenga', 'subj', 'WEIRDO influence triggers subjunctive'],
        ],
      },
      {
        by: 'Valentina',
        es: '¡Qué organizado! ¿Aceptan mascotas o prefieren que no haya animales?',
        en: 'How organized! Do you accept pets or do you prefer there be no animals?',
        notes: [
          ['que no haya', 'subj', 'DISHES subjunctive of haber (hay → haya)'],
        ],
      },
      {
        by: 'Rodrigo',
        es: 'Tengo un gato tranquilo que duerme todo el día, así que nos encantan los animales.',
        en: 'I have a calm cat that sleeps all day, so we love animals.',
        notes: [
          ['que duerme', 'v2', 'Known existing cat → indicative (duerme)!'],
        ],
      },
      {
        by: 'Valentina',
        es: '¡Oye, entonces no hay duda! Ya estoy soñando con vivir aquí.',
        en: 'Hey, then there’s no doubt! I’m already dreaming of living here.',
        notes: [
          ['soñando con', 'prep', 'Fixed preposition: soñar con'],
        ],
      },
      {
        by: 'Rodrigo',
        es: 'Si decides quedarte, mándame un mensaje esta noche antes de que se me olvide avisar a los demás.',
        en: 'If you decide to stay, send me a message tonight before I forget to tell the others.',
        notes: [
          ['antes de que se me olvide', 'subj', 'antes de que + accidental se in subjunctive'],
        ],
      },
      {
        by: 'Valentina',
        es: 'Te confirmo en una hora. Gracias por todo, Rodrigo.',
        en: 'I’ll confirm within an hour. Thanks for everything, Rodrigo.',
        notes: [
          ['en una hora', 'prep', 'en = within (future time frame)'],
        ],
      },
    ],
    vocab: {
      patio: ['el patio', 'm', 'courtyard / patio'],
      ruidosa: ['ruidoso', '', 'noisy'],
      amplia: ['amplio', '', 'spacious / roomy'],
      gastos: ['los gastos', 'm', 'expenses / utilities'],
      estante: ['el estante', 'm', 'shelf'],
      mascotas: ['la mascota', 'f', 'pet'],
    },
    quiz: [
      {
        q: '¿Por qué Valentina dice "un cuarto que tenga luz", pero Rodrigo dice "un gato que duerme"?',
        opts: ['El cuarto aún es hipotético; el gato sí existe y es conocido', 'Porque gato es masculino', 'Porque dormir no tiene subjuntivo', 'Porque es una pregunta'],
        a: 'El cuarto aún es hipotético; el gato sí existe y es conocido',
        why: 'Adjective clauses take subjunctive for unknown/desired nouns and indicative for known existing ones.',
      },
      {
        q: '¿Qué preposición exige el verbo "soñar" en "soñando con vivir aquí"?',
        opts: ['con', 'en', 'por', 'hacia'],
        a: 'con',
        why: 'Spanish says "soñar con" (to dream about/of).',
      },
      {
        q: '¿Cómo dividen los gastos del departamento?',
        opts: ['Luz, agua e internet entre tres', 'Solo pagan el alquiler', 'Uno paga todo un mes y otro el siguiente', 'No tienen internet'],
        a: 'Luz, agua e internet entre tres',
        why: 'Rodrigo says "Dividimos luz, agua e internet entre tres."',
      },
    ],
  },
  {
    id: 'fotos-ninez',
    title: 'Fotos viejas en el desván',
    level: 'B1',
    topic: 'Childhood & past tenses',
    minutes: 3,
    patterns: ['pa8', 'pa9', 'pa10', 'pa11', 'pa13'],
    summary: 'Flipping through a dusty photo box brings back summers, bicycles, and one unforgettable storm.',
    cast: { Gabriel: ['m', 'Gabriel'], Hermana: ['f', 'Carolina'] },
    sentences: [
      {
        by: 'Hermana',
        es: '¡Mira lo que encontré en la caja azul! Es una foto del verano de dos mil tres.',
        en: 'Look what I found in the blue box! It’s a photo from the summer of 2003.',
        notes: [
          ['lo que', 'a', 'Relative neuter pronoun = "that which / what"'],
        ],
      },
      {
        by: 'Gabriel',
        es: '¡Uy, qué chiquitos éramos! Yo tenía el pelo todo despeinado.',
        en: 'Whoa, how little we were! My hair was totally messy.',
        notes: [
          ['éramos', 'v2', 'One of the 3 irregular imperfects (ser → era/éramos)'],
          ['tenía', 'v2', 'Imperfect for ongoing childhood description'],
        ],
      },
      {
        by: 'Hermana',
        es: 'Y siempre íbamos en bicicleta hasta la casa del abuelo todos los domingos.',
        en: 'And we always used to ride our bikes to Grandpa’s house every Sunday.',
        notes: [
          ['íbamos', 'v2', 'Irregular imperfect of ir (always has a tilde!)'],
        ],
      },
      {
        by: 'Gabriel',
        es: 'Claro, y cuando llegábamos, el abuelo ya había preparado limonada helada.',
        en: 'Right, and whenever we arrived, Grandpa had already made ice-cold lemonade.',
        notes: [
          ['había preparado', 'v2', 'Pluperfect: past before the past'],
        ],
      },
      {
        by: 'Hermana',
        es: '¿Te acuerdas del día en que por fin conocimos al perro del vecino?',
        en: 'Do you remember the day we finally met the neighbor’s dog?',
        notes: [
          ['conocimos', 'v2', 'conocer preterite = met for the first time! (imperfect = knew)'],
        ],
      },
      {
        by: 'Gabriel',
        es: '¡Cómo olvidarlo! Antes yo le tenía miedo, pero ese día supe que era buenísimo.',
        en: 'How could I forget! Before, I was scared of him, but that day I found out he was super sweet.',
        notes: [
          ['supe', 'v2', 'saber preterite = found out / realized at that moment!'],
        ],
      },
      {
        by: 'Hermana',
        es: 'Mientras nosotros jugábamos en el patio, se fue la luz por culpa de una tormenta.',
        en: 'While we were playing in the yard, the power went out because of a storm.',
        notes: [
          ['jugábamos', 'v2', 'Imperfect = ongoing background scene'],
          ['se fue la luz', 'v2', 'Preterite = sudden interruption ("camera click")'],
        ],
      },
      {
        by: 'Gabriel',
        es: 'Cierto, y nos tocó encender velas y contar historias de fantasmas.',
        en: 'True, and we had to light candles and tell ghost stories.',
        notes: [
          ['nos tocó', 'pron', 'tocarle a alguien = to have no choice / fall to one'],
        ],
      },
      {
        by: 'Hermana',
        es: 'Yo quería seguir escuchando, pero la abuela no quiso dejarnos despiertos tan tarde.',
        en: 'I wanted to keep listening, but Grandma refused to let us stay up so late.',
        notes: [
          ['quería', 'v2', 'querer imperfect = ongoing desire'],
          ['no quiso', 'v2', 'no querer preterite = flatly refused!'],
        ],
      },
      {
        by: 'Gabriel',
        es: 'Aunque esa noche pude dormir rapidísimo, porque ya había corrido todo el día.',
        en: 'Still, that night I managed to fall asleep super fast, because I had already run around all day.',
        notes: [
          ['pude', 'v2', 'poder preterite = succeeded / managed to!'],
          ['había corrido', 'v2', 'Pluperfect = earlier completed action'],
        ],
      },
      {
        by: 'Hermana',
        es: 'Antes veíamos el mundo mucho más lento, ¿no crees?',
        en: 'Back then we saw the world so much more slowly, don’t you think?',
        notes: [
          ['veíamos', 'v2', 'Third irregular imperfect: ver keeps the -e- (veía)!'],
        ],
      },
      {
        by: 'Gabriel',
        es: 'Sí, los veranos parecían eternos. Ahora pasan en un parpadeo.',
        en: 'Yes, summers felt endless. Now they fly by in the blink of an eye.',
        notes: [
          ['un parpadeo', 'm', 'blink of an eye'],
        ],
      },
      {
        by: 'Hermana',
        es: 'Bueno, hay que enmarcar esta foto antes de que se pierda otra vez.',
        en: 'Well, we should frame this photo before it gets lost again.',
        notes: [
          ['hay que', 'v2', 'Impersonal obligation ("one must / we should")'],
          ['se pierda', 'subj', 'antes de que + subjunctive (perder e→ie)'],
        ],
      },
      {
        by: 'Gabriel',
        es: 'De una. Y el domingo vamos a llevarle una copia a la abuela.',
        en: 'For sure. And on Sunday let’s bring a copy to Grandma.',
        notes: [
          ['De una', 'latam', 'Colombian/LatAm idiom meaning "definitely / right away"'],
        ],
      },
    ],
    vocab: {
      desván: ['el desván', 'm', 'attic'],
      despeinado: ['despeinado', '', 'messy-haired'],
      tormenta: ['la tormenta', 'f', 'storm'],
      velas: ['la vela', 'f', 'candle'],
      fantasmas: ['el fantasma', 'm', 'ghost (masc. despite -a!)'],
      parpadeo: ['el parpadeo', 'm', 'blink of an eye'],
      enmarcar: ['enmarcar', '', 'to frame'],
    },
    quiz: [
      {
        q: '¿Qué diferencia de significado hay entre "quería" y "no quiso" en la historia?',
        opts: ['quería = deseo continuo; no quiso = se negó en ese momento', 'Son exactamente iguales', 'quería es futuro y no quiso es presente', 'no quiso significa "no pudo"'],
        a: 'quería = deseo continuo; no quiso = se negó en ese momento',
        why: 'Imperfect quería describes an ongoing wish; preterite no quiso marks a firm refusal.',
      },
      {
        q: '¿Qué tres verbos irregulares en imperfecto aparecen en la historia?',
        opts: ['ser, ir y ver (éramos, íbamos, veíamos)', 'tener, hacer y estar', 'dar, decir y poner', 'poder, saber y querer'],
        a: 'ser, ir y ver (éramos, íbamos, veíamos)',
        why: 'Spanish has only three irregular imperfect verbs: ser, ir, and ver.',
      },
      {
        q: '¿Qué había hecho el abuelo antes de que llegaran los niños?',
        opts: ['Había preparado limonada helada', 'Había encendido las velas', 'Había enmarcado las fotos', 'Había comprado una bicicleta'],
        a: 'Había preparado limonada helada',
        why: 'Gabriel uses the pluperfect: "el abuelo ya había preparado limonada helada."',
      },
    ],
  },
  {
    id: 'entrevista-panama',
    title: 'Entrevista en Ciudad de Panamá',
    level: 'B1',
    topic: 'Work & polite conditional',
    minutes: 3,
    patterns: ['fu5', 'sb4', 'sb5', 'fu3', 'cg8'],
    summary: 'A poised interview where false friends are avoided and polite conditionals shine.',
    cast: { Entrevistadora: ['f', 'Interviewer'], Felipe: ['m', 'Felipe'] },
    sentences: [
      {
        by: 'Entrevistadora',
        es: 'Buenos días, Felipe. Me alegra que haya podido venir hoy.',
        en: 'Good morning, Felipe. I’m glad you were able to come today.',
        notes: [
          ['Me alegra que haya podido', 'subj', 'Emotion triggers present perfect subjunctive'],
        ],
      },
      {
        by: 'Felipe',
        es: 'Muchas gracias por la oportunidad. Me encantaría formar parte del equipo.',
        en: 'Thank you very much for the opportunity. I would love to be part of the team.',
        notes: [
          ['Me encantaría', 'v2', 'Polite conditional of encantar'],
        ],
      },
      {
        by: 'Entrevistadora',
        es: '¿Qué experiencia tiene con proyectos internacionales? Aquí trabajamos con equipos bilingües.',
        en: 'What experience do you have with international projects? Here we work with bilingual teams.',
        notes: [
          ['bilingües', 'a', 'Diéresis ü keeps the u sound after g before e!'],
        ],
      },
      {
        by: 'Felipe',
        es: 'Actualmente coordino un equipo de diseño y atiendo clientes en tres países.',
        en: 'Currently I coordinate a design team and serve clients in three countries.',
        notes: [
          ['Actualmente', 'conn', 'False friend: actualmente = currently (NOT actually = en realidad!)'],
          ['atiendo', 'v2', 'atender = to serve/assist (NOT attend an event = asistir!)'],
        ],
      },
      {
        by: 'Entrevistadora',
        es: 'Es importante que el candidato sepa resolver problemas bajo presión.',
        en: 'It is important that the candidate know how to solve problems under pressure.',
        notes: [
          ['Es importante que ... sepa', 'subj', 'Impersonal judgment + DISHES subjunctive (saber → sepa)'],
        ],
      },
      {
        by: 'Felipe',
        es: 'Sin duda. El año pasado resolvimos una crisis en menos de cuarenta y ocho horas.',
        en: 'Without a doubt. Last year we solved a crisis in less than forty-eight hours.',
        notes: [
          ['una crisis', 'f', '-sis nouns are always feminine (and unchanged in plural)'],
        ],
      },
      {
        by: 'Entrevistadora',
        es: '¿Y tendría disponibilidad para viajar cada dos meses?',
        en: 'And would you be available to travel every two months?',
        notes: [
          ['tendría', 'v2', 'Irregular conditional stem of tener: tendr-'],
        ],
      },
      {
        by: 'Felipe',
        es: 'Por supuesto. No dudo que el trabajo presencial también aporta muchísimo.',
        en: 'Of course. I don’t doubt that in-person work also adds a great deal.',
        notes: [
          ['No dudo que ... aporta', 'v2', 'Negated doubt ("no dudo") affirms → indicative!'],
        ],
      },
      {
        by: 'Entrevistadora',
        es: 'Dudo que haya muchos candidatos con ese nivel de claridad.',
        en: 'I doubt there are many candidates with that level of clarity.',
        notes: [
          ['Dudo que haya', 'subj', 'Doubt triggers subjunctive (haber → haya)!'],
        ],
      },
      {
        by: 'Felipe',
        es: '¡Muchas gracias! Ojalá podamos colaborar pronto.',
        en: 'Thank you very much! Hopefully we can collaborate soon.',
        notes: [
          ['Ojalá podamos', 'subj', 'ojalá ALWAYS triggers subjunctive (poder → podamos)'],
        ],
      },
      {
        by: 'Entrevistadora',
        es: '¿Cómo podría usted describir su estilo de liderazgo?',
        en: 'How would you describe your leadership style?',
        notes: [
          ['podría', 'v2', 'Irregular conditional stem: podr-'],
        ],
      },
      {
        by: 'Felipe',
        es: 'Diría que escucho primero y luego ayudo a que cada persona haga bien su parte.',
        en: 'I would say I listen first and then help each person do their part well.',
        notes: [
          ['Diría', 'v2', 'Irregular conditional stem of decir: dir-'],
          ['haga', 'subj', 'ayudo a que + subjunctive (hacer → haga)'],
        ],
      },
      {
        by: 'Entrevistadora',
        es: 'Excelente. Le avisaremos el próximo lunes antes del mediodía.',
        en: 'Excellent. We will let you know next Monday before noon.',
        notes: [
          ['avisaremos', 'v2', 'Simple future (we will notify)'],
        ],
      },
    ],
    vocab: {
      bilingües: ['bilingüe', '', 'bilingual'],
      actualmente: ['actualmente', '', 'currently (NOT actually)'],
      atiendo: ['atender', '', 'to assist / handle (clients)'],
      crisis: ['la crisis', 'f', 'crisis (unchanged plural)'],
      liderazgo: ['el liderazgo', 'm', 'leadership'],
      mediodía: ['el mediodía', 'm', 'noon'],
    },
    quiz: [
      {
        q: '¿Qué significa "actualmente" cuando Felipe dice "Actualmente coordino un equipo"?',
        opts: ['En este momento / hoy en día', 'En realidad / de hecho', 'Finalmente', 'Antiguamente'],
        a: 'En este momento / hoy en día',
        why: '"Actualmente" is a classic false friend meaning "currently," not "actually" (which is "en realidad").',
      },
      {
        q: '¿Por qué la entrevistadora dice "Dudo que haya", pero Felipe dice "No dudo que aporta"?',
        opts: ['La duda activa subjuntivo; negar la duda afirma con indicativo', 'Solo depende del sujeto', 'Es una regla exclusiva de Panamá', 'Ambas deben llevar futuro'],
        a: 'La duda activa subjuntivo; negar la duda afirma con indicativo',
        why: 'Certainty/no doubt triggers indicative; doubt triggers subjunctive.',
      },
      {
        q: '¿Qué raíces irregulares de condicional aparecen en la entrevista?',
        opts: ['tendr-, podr- y dir-', 'com-, beb- y viv-', 'habl-, mir- y tom-', 'ir-, ser- y dar-'],
        a: 'tendr-, podr- y dir-',
        why: 'tener→tendría, poder→podría, and decir→diría are among the 12 irregular future/conditional stems.',
      },
    ],
  },
  {
    id: 'por-que-espanol',
    title: 'Por qué me enamoré del español',
    level: 'B1',
    topic: 'Language reflection',
    minutes: 3,
    patterns: ['la1', 'la8', 'sb8', 'fu8', 'sn10'],
    summary: 'Three learners compare the accents, rhythms, and friendships that opened Latin America to them.',
    cast: { Nora: ['f', 'Nora'], David: ['m', 'David'], Sofía: ['f', 'Sofía'] },
    sentences: [
      {
        by: 'Nora',
        es: 'A veces la gente me pregunta por qué sigo estudiando español después de tres años.',
        en: 'Sometimes people ask me why I keep studying Spanish after three years.',
        notes: [
          ['por qué', 'conn', 'Indirect question: two words + tilde (por qué)'],
        ],
      },
      {
        by: 'David',
        es: 'Porque cuando empiezas a hablarlo, ya no puedes parar. ¡Cada país tiene su música!',
        en: 'Because when you start speaking it, you can’t stop anymore. Each country has its own music!',
        notes: [
          ['Porque', 'conn', 'Answer/reason: one word, no tilde (porque)'],
        ],
      },
      {
        by: 'Sofía',
        es: 'Exacto. Yo quiero saber el porqué de cada expresión regional que escucho.',
        en: 'Exactly. I want to know the reason behind every regional expression I hear.',
        notes: [
          ['el porqué', 'm', 'Noun meaning "the reason": one word + tilde!'],
        ],
      },
      {
        by: 'Nora',
        es: 'Antes pensaba que me iba a confundir con tantas palabras para decir lo mismo.',
        en: 'Before, I thought I would get confused by so many words to say the same thing.',
        notes: [
          ['lo mismo', 'a', 'Neuter lo + mismo = "the same thing"'],
        ],
      },
      {
        by: 'David',
        es: 'Al principio sí: que si carro, auto o coche; que si jugo, refresco o gaseosa.',
        en: 'At first yes: whether it’s carro, auto, or coche; whether jugo, refresco, or gaseosa.',
        notes: [
          ['carro, auto o coche', 'latam', 'Regional synonyms across Latin America and Spain'],
        ],
      },
      {
        by: 'Sofía',
        es: 'Pero en cuanto comprendes que ustedes se entiende en todas partes, te relajas.',
        en: 'But as soon as you realize that "ustedes" is understood everywhere, you relax.',
        notes: [
          ['en cuanto comprendes', 'v2', 'General habit/fact after en cuanto → indicative!'],
          ['ustedes', 'latam', 'Universal plural "you" throughout Latin America'],
        ],
      },
      {
        by: 'Nora',
        es: 'De niña siempre soñaba con viajar, y nunca imaginé que las conversaciones cambiarían mi vida.',
        en: 'As a child I always dreamed of traveling, and I never imagined conversations would change my life.',
        notes: [
          ['cambiarían', 'v2', 'Conditional = "would" (future-in-the-past)'],
        ],
      },
      {
        by: 'David',
        es: 'Yo antes les preguntaba a mis amigos cómo se decía algo y solían reírse con cariño.',
        en: 'I used to ask my friends how to say something and they would laugh warmly.',
        notes: [
          ['solían reírse', 'v2', 'Imperfect ("would" = habitual past, NOT conditional!)'],
        ],
      },
      {
        by: 'Sofía',
        es: 'A mí me gustaría visitar Perú en cuanto termine mis exámenes este año.',
        en: 'I would like to visit Peru as soon as I finish my exams this year.',
        notes: [
          ['me gustaría', 'v2', 'Conditional = polite "would like"'],
          ['en cuanto termine', 'subj', 'Future time clause triggers subjunctive!'],
        ],
      },
      {
        by: 'Nora',
        es: 'Y cuando estés allá, recuerda pedir un buen ceviche y probar el choclo.',
        en: 'And when you’re there, remember to order good ceviche and try giant corn.',
        notes: [
          ['cuando estés', 'subj', 'Future event after cuando → subjunctive'],
        ],
      },
      {
        by: 'David',
        es: 'Ojalá algún día nos sentemos los tres en una plaza de Oaxaca o de Montevideo.',
        en: 'Hopefully one day the three of us will sit together in a plaza in Oaxaca or Montevideo.',
        notes: [
          ['nos sentemos', 'subj', 'ojalá + subjunctive (sentarse e→ie → nos sentemos)'],
        ],
      },
      {
        by: 'Sofía',
        es: '¡Sería un sueño! Hablar español nos abre las puertas de todo un continente.',
        en: 'That would be a dream! Speaking Spanish opens the doors of an entire continent for us.',
        notes: [
          ['Sería', 'v2', 'Conditional for imagined dream'],
        ],
      },
      {
        by: 'Nora',
        es: 'Y lo mejor es que cada conversación deja un amigo nuevo en el camino.',
        en: 'And the best part is that every conversation leaves a new friend along the way.',
        notes: [
          ['lo mejor', 'a', 'Neuter lo + adjective = "the best part"'],
        ],
      },
    ],
    vocab: {
      porqué: ['el porqué', 'm', 'the reason / why (noun)'],
      continente: ['el continente', 'm', 'continent'],
      exámenes: ['el examen', 'm', 'exam (los exámenes adds tilde!)'],
      camino: ['el camino', 'm', 'road / path'],
    },
    quiz: [
      {
        q: '¿Qué diferencia hay entre "en cuanto comprendes" y "en cuanto termine"?',
        opts: ['Hábito/hecho general (indicativo) vs. evento futuro (subjuntivo)', 'No hay ninguna diferencia', 'Es solo diferencia de país', 'Termine es pasado'],
        a: 'Hábito/hecho general (indicativo) vs. evento futuro (subjuntivo)',
        why: 'Time conjunctions like en cuanto and cuando take indicative for habits/general truths and subjunctive for future events.',
      },
      {
        q: '¿Cuál de los cuatro "porqués" funciona como sustantivo?',
        opts: ['el porqué', 'por qué', 'porque', 'por que'],
        a: 'el porqué',
        why: '"El porqué" (one word, accented) is a masculine noun meaning "the reason."',
      },
      {
        q: '¿Cuál es el sentido de "solían reírse" en el relato de David?',
        opts: ['Acción habitual en el pasado ("would" = used to)', 'Hipótesis en el presente', 'Cortesía futura', 'Una orden indirecta'],
        a: 'Acción habitual en el pasado ("would" = used to)',
        why: 'English "would" for past habits translates into Spanish imperfect (reían / solían reírse), not conditional.',
      },
    ],
  },
  /* ---------- B2 (5 stories) ---------- */
  {
    id: 'bus-nocturno-andes',
    title: 'El bus nocturno por la cordillera',
    level: 'B2',
    topic: 'Andean journey & si clauses',
    minutes: 3,
    patterns: ['sb9', 'sb10', 'av1', 'pp2', 'la7'],
    summary: 'Two seatmates sip hot coca-leaf tea as their night bus winds through freezing Andean passes.',
    cast: { Cecilia: ['f', 'Cecilia'], Diego: ['m', 'Diego'] },
    sentences: [
      {
        by: 'Cecilia',
        es: 'Si hubiera sabido que bajaría tanto la temperatura, habría traído otra chompa.',
        en: 'If I had known the temperature would drop this much, I would have brought another sweater.',
        notes: [
          ['Si hubiera sabido', 'subj', 'Counterfactual past si-clause (pluperfect subjunctive)'],
          ['habría traído', 'v2', 'Conditional perfect pairs with hubiera + participle'],
          ['chompa', 'latam', 'Andean word for sweater (suéter in MX, buzo in AR)'],
        ],
      },
      {
        by: 'Diego',
        es: 'Toma la manta extra que me prestó el auxiliar; por mí no te preocupes, ya estoy acostumbrado.',
        en: 'Take the extra blanket the attendant lent me; don’t worry about me, I’m already used to it.',
        notes: [
          ['por mí', 'prep', 'por mí = as far as I’m concerned'],
        ],
      },
      {
        by: 'Cecilia',
        es: '¡Dios mío, gracias! Aunque sea una ruta preciosa, las curvas me ponen tensa.',
        en: 'Oh my goodness, thank you! Even if it’s a gorgeous route, the curves make me tense.',
        notes: [
          ['Aunque sea', 'subj', 'Concessive aunque + subjunctive ("even if it is...")'],
        ],
      },
      {
        by: 'Diego',
        es: 'Si estuvieras en el asiento de la ventana al amanecer, verías un mar de nubes debajo.',
        en: 'If you were in the window seat at dawn, you’d see a sea of clouds below.',
        notes: [
          ['Si estuvieras', 'subj', 'Hypothetical si-clause: imperfect subjunctive'],
          ['verías', 'v2', 'Conditional main clause'],
        ],
      },
      {
        by: 'Cecilia',
        es: 'Eso dicen todos los que cruzan este paso. Ojalá no hubiera tanta neblina esta madrugada.',
        en: 'That’s what everyone who crosses this pass says. I wish there weren’t so much fog before dawn.',
        notes: [
          ['los que cruzan', 'pron', 'Relative clause: "those who cross"'],
          ['Ojalá no hubiera', 'subj', 'ojalá + imperfect subjunctive for unlikely present wish'],
        ],
      },
      {
        by: 'Diego',
        es: 'No te apures, por lo general despeja cerca de las cinco.',
        en: 'Don’t fret; it usually clears up around five.',
        notes: [
          ['por lo general', 'prep', 'por idiom meaning "generally / usually"'],
        ],
      },
      {
        by: 'Cecilia',
        es: '¿Viajas por trabajo o por placer?',
        en: 'Are you traveling for work or for pleasure?',
        notes: [
          ['por trabajo o por placer', 'prep', 'Fixed por idiom for reason/motive'],
        ],
      },
      {
        by: 'Diego',
        es: 'Mitad y mitad: voy a entregar unos mapas que el municipio nos encargó hace meses.',
        en: 'Half and half: I’m going to deliver some maps that the municipality commissioned months ago.',
        notes: [
          ['unos mapas', 'm', 'Greek -ma rule-breaker: el mapa / unos mapas (masc.)!'],
        ],
      },
      {
        by: 'Cecilia',
        es: 'Qué fascinante. Yo volvería a estudiar geografía si tuviera veinte años otra vez.',
        en: 'How fascinating. I would study geography again if I were twenty again.',
        notes: [
          ['si tuviera', 'subj', 'Hypothetical imperfect subjunctive (tener → tuvieron → tuviera)'],
        ],
      },
      {
        by: 'Diego',
        es: 'Para alguien tan curiosa como tú, nunca es tarde. ¿Por qué no tomas un diplomado?',
        en: 'For someone as curious as you, it’s never too late. Why not take a certificate course?',
        notes: [
          ['Para alguien', 'prep', 'para = from the standpoint of / for'],
        ],
      },
      {
        by: 'Cecilia',
        es: 'Lo he pensado, pero el trabajo apenas me deja respirar. Por cierto, ¿qué altura alcanzamos ahora?',
        en: 'I’ve thought about it, yet work barely lets me breathe. By the way, what altitude are we hitting now?',
        notes: [
          ['Por cierto', 'conn', 'Discourse pivot: "by the way"'],
        ],
      },
      {
        by: 'Diego',
        es: 'Debemos de andar por los tres mil ochocientos metros. Si te duele la cabeza, pide un mate de coca en la parada.',
        en: 'We must be around 3,800 meters. If your head hurts, ask for coca-leaf tea at the stop.',
        notes: [
          ['Debemos de andar', 'v2', 'deber de + inf. = deduction/probability'],
        ],
      },
      {
        by: 'Cecilia',
        es: 'No sé si sería buena idea tomar nada caliente con tanto movimiento.',
        en: 'I don’t know if it’d be a good idea to drink anything hot with so much swaying.',
        notes: [
          ['nada caliente', 'conn', 'Negative polarity word after no sé si'],
        ],
      },
      {
        by: 'Diego',
        es: 'Nos bajamos diez minutos en el pueblo; ahí el aire huele a eucalipto y leña.',
        en: 'We step off for ten minutes in the town; the air smells like eucalyptus and firewood there.',
        notes: [
          ['leña', 'f', 'la leña (firewood)'],
        ],
      },
      {
        by: 'Cecilia',
        es: 'Entonces ojalá amanezca pronto. Esta conversación hizo mucho más corto el viaje.',
        en: 'Then I hope dawn breaks soon. This conversation made the trip so much shorter.',
        notes: [
          ['amanezca', 'subj', 'ojalá + subjunctive (-ecer → -ezca)'],
        ],
      },
    ],
    vocab: {
      chompa: ['la chompa', 'f', 'sweater (Andes)'],
      manta: ['la manta', 'f', 'blanket'],
      neblina: ['la neblina', 'f', 'fog / mist'],
      madrugada: ['la madrugada', 'f', 'pre-dawn hours'],
      leña: ['la leña', 'f', 'firewood'],
      altura: ['la altura', 'f', 'altitude'],
    },
    quiz: [
      {
        q: '¿Qué combinación verbal forma el pasado contrafactual en "Si hubiera sabido..., habría traído..."?',
        opts: ['Pluscuamperfecto de subjuntivo + condicional compuesto', 'Presente + futuro simple', 'Imperfecto + pretérito', 'Subjuntivo presente + imperativo'],
        a: 'Pluscuamperfecto de subjuntivo + condicional compuesto',
        why: 'Contrary-to-fact past conditions pair si + hubiera + participle with habría + participle.',
      },
      {
        q: '¿Qué significa "chompa" en la región andina?',
        opts: ['Un suéter o abrigo tejido', 'Una maleta grande', 'Una taza de té', 'Un boleto nocturno'],
        a: 'Un suéter o abrigo tejido',
        why: 'In Peru, Ecuador, and Bolivia, "la chompa" is the everyday word for a sweater.',
      },
      {
        q: '¿Por qué "Debemos de andar por los tres mil ochocientos metros" lleva "de"?',
        opts: ['Expresa suposición o cálculo aproximado', 'Indica obligación estricta', 'Es un error ortográfico', 'Marca el pasado'],
        a: 'Expresa suposición o cálculo aproximado',
        why: '"Deber de + infinitive" conveys probability or estimation, while "deber" alone signals obligation.',
      },
    ],
  },
  {
    id: 'rumores-radio',
    title: 'Rumores en la radio de la tarde',
    level: 'B2',
    topic: 'Media & probability',
    minutes: 3,
    patterns: ['fu6', 'fu7', 'av2', 'av3', 'cg9'],
    summary: 'Sorting fact from local radio gossip when a historic theater’s fate hits the news.',
    cast: { Locutora: ['f', 'Radio host'], Óscar: ['m', 'Óscar'], Irene: ['f', 'Irene'] },
    sentences: [
      {
        by: 'Locutora',
        es: 'Según fuentes cercanas al ayuntamiento, el antiguo Teatro Bolívar estaría a punto de cerrar sus puertas.',
        en: 'According to sources close to city hall, the old Bolívar Theater is supposedly about to close its doors.',
        notes: [
          ['estaría', 'v2', 'Journalistic conditional of rumor ("is reportedly...")'],
        ],
      },
      {
        by: 'Locutora',
        es: 'Los propietarios habrían rechazado la oferta de compra, aunque el comunicado oficial aún no ha sido publicado.',
        en: 'The owners reportedly turned down the buyout offer, though the official statement has not yet been released.',
        notes: [
          ['habrían rechazado', 'v2', 'Conditional perfect of unconfirmed past rumor'],
          ['ha sido publicado', 'v2', 'True passive voice: ser + past participle'],
        ],
      },
      {
        by: 'Óscar',
        es: '¿Escuchaste eso, Irene? La semana pasada me dijeron que el teatro ya estaba vendido.',
        en: 'Did you hear that, Irene? Last week they told me the theater had already been sold.',
        notes: [
          ['me dijeron que ... ya estaba', 'v2', 'Reported speech shifts present/perfect back in time'],
          ['estaba vendido', 'v2', 'Resultative passive with estar (resulting state)'],
        ],
      },
      {
        by: 'Irene',
        es: 'Con cuidado, Óscar. En las noticias nunca conviene confundir un rumor con un dato confirmado.',
        en: 'Careful, Óscar. In the news it’s never wise to confuse a rumor with a confirmed fact.',
        notes: [
          ['conviene', 'v2', 'convenir = to be wise / advisable'],
        ],
      },
      {
        by: 'Óscar',
        es: 'Sí, claro, pero la fachada lleva meses cubierta de andamios. Algo sensible debe estar pasando.',
        en: 'Sure, of course, but the façade has been covered in scaffolding for months. Something sensitive must be going on.',
        notes: [
          ['sensible', 'conn', 'False friend: sensible = sensitive! (sensible in EN = sensato)'],
        ],
      },
      {
        by: 'Irene',
        es: 'Más bien habría que ser sensatos y leer el acta municipal antes de sacar conclusiones.',
        en: 'Rather, we ought to be sensible and read the city council minutes before jumping to conclusions.',
        notes: [
          ['sensatos', 'conn', 'sensato = level-headed / sensible'],
          ['el acta', 'a', 'Feminine noun taking el (stressed a-); plural las actas'],
        ],
      },
      {
        by: 'Óscar',
        es: 'El reportero comentó que para el viernes ya habrán terminado las inspecciones.',
        en: 'The reporter mentioned that by Friday the inspections will already have finished.',
        notes: [
          ['habrán terminado', 'v2', 'Future perfect marks completion before a future deadline'],
        ],
      },
      {
        by: 'Irene',
        es: 'Además, si se restaurara en secreto, no sería la primera vez que un edificio así se salva.',
        en: 'Besides, if it were being restored quietly, it wouldn’t be the first time a building like that is saved.',
        notes: [
          ['se restaurara', 'subj', 'Passive se inside an imperfect subjunctive si-clause'],
        ],
      },
      {
        by: 'Locutora',
        es: 'Última hora: la alcaldesa desmintió que el recinto vaya a demolerse.',
        en: 'Breaking news: the mayor denied that the venue is going to be demolished.',
        notes: [
          ['desmintió que ... vaya', 'subj', 'Denial (desmentir) forces subjunctive'],
        ],
      },
      {
        by: 'Locutora',
        es: 'Aseguró que el presupuesto ya fue aprobado y que las obras empezarán en octubre.',
        en: 'She assured that the budget has already been approved and that works will begin in October.',
        notes: [
          ['fue aprobado', 'v2', 'True action passive (ser + aprobado)'],
        ],
      },
      {
        by: 'Óscar',
        es: '¡Menos mal! Casi me trago el rumor entero.',
        en: 'Thank goodness! I almost swallowed the whole rumor.',
        notes: [
          ['Menos mal', 'conn', 'Natural relief phrase: "thank goodness"'],
        ],
      },
      {
        by: 'Irene',
        es: '¿Ves? Para cuando reabran la sala, seguramente hasta habrán recuperado los telones originales.',
        en: 'See? By the time they reopen the hall, they’ll surely even have restored the original curtains.',
        notes: [
          ['Para cuando reabran', 'subj', 'para cuando + subjunctive for future milestone'],
          ['habrán recuperado', 'v2', 'Future perfect of probability/anticipation'],
        ],
      },
      {
        by: 'Óscar',
        es: 'Entonces en octubre compraremos entradas en primera fila. El director prometió que invitaría a una orquesta.',
        en: 'Then in October we’ll buy front-row tickets. The director promised he would invite an orchestra.',
        notes: [
          ['prometió que invitaría', 'v2', 'Reported speech: future invitará shifts to conditional invitaría'],
        ],
      },
      {
        by: 'Irene',
        es: 'Eso sí suena a una noticia digna de celebrar.',
        en: 'Now that does sound like news worth celebrating.',
        notes: [
          ['suena a', 'prep', 'Fixed verb preposition: sonar a'],
        ],
      },
    ],
    vocab: {
      ayuntamiento: ['el ayuntamiento', 'm', 'city hall / municipality'],
      andamios: ['el andamio', 'm', 'scaffolding'],
      sensato: ['sensato', '', 'sensible / level-headed'],
      sensible: ['sensible', '', 'sensitive'],
      acta: ['el acta', 'a', 'official minutes / record (fem. sg. takes el)'],
      recinto: ['el recinto', 'm', 'venue / complex'],
      telones: ['el telón', 'm', 'stage curtain'],
    },
    quiz: [
      {
        q: '¿Por qué la locutora usa el condicional en "estaría a punto de cerrar" y "habrían rechazado"?',
        opts: ['Expresa un rumor o dato aún no confirmado en prensa', 'Habla de cortesía formal', 'Describe un hábito infantil', 'Es un error de concordancia'],
        a: 'Expresa un rumor o dato aún no confirmado en prensa',
        why: 'Spanish journalism uses the conditional and conditional perfect to attribute unconfirmed claims ("reportedly / allegedly").',
      },
      {
        q: '¿Cuál es el falso amigo entre "sensible" y "sensato"?',
        opts: ['sensible = sensitive; sensato = sensible', 'sensible = sensible; sensato = angry', 'Ambos significan "triste"', 'Ambos significan "rápido"'],
        a: 'sensible = sensitive; sensato = sensible',
        why: 'Spanish "sensible" means sensitive; English "sensible" translates as "sensato."',
      },
      {
        q: '¿Qué anuncia la alcaldesa al final del programa?',
        opts: ['Desmiente la demolición y anuncia obras en octubre', 'Confirma el cierre definitivo', 'Vende el edificio a una cadena de hoteles', 'Cancela la orquesta'],
        a: 'Desmiente la demolición y anuncia obras en octubre',
        why: 'She denies demolition, confirms the approved budget, and says renovations start in October.',
      },
    ],
  },
  {
    id: 'debate-montevideo',
    title: 'Debate de sobremesa en Montevideo',
    level: 'B2',
    topic: 'Uruguay, voseo & ESCAPA',
    minutes: 3,
    patterns: ['la2', 'la5', 'sb7', 'sb11', 'pp7'],
    summary: 'Over mate and bizcochos by the Rambla, two friends debate whether slow cities beat big ones.',
    cast: { Luciana: ['f', 'Luciana'], Matías: ['m', 'Matías'] },
    sentences: [
      {
        by: 'Luciana',
        es: 'Che, Matías, cebame otro mate antes de que se enfríe el agua del termo.',
        en: 'Hey Matías, pour me another mate before the water in the thermos cools down.',
        notes: [
          ['cebame', 'latam', 'cebar mate = prepare/pour mate; vos command cebá + me'],
          ['antes de que se enfríe', 'subj', 'ESCAPA conjunction + subjunctive'],
        ],
      },
      {
        by: 'Matías',
        es: '¿Vos pensás que te quedarías viviendo en Montevideo aunque te ofrecieran el doble en el exterior?',
        en: 'Do you think you’d stay living in Montevideo even if they offered you double abroad?',
        notes: [
          ['Vos pensás', 'latam', 'Rioplatense voseo: pensás (no e→ie shift!)'],
          ['aunque te ofrecieran', 'subj', 'Hypothetical concession → imperfect subjunctive'],
        ],
      },
      {
        by: 'Luciana',
        es: 'Mirá, sin que suene romántica, acá la vida todavía tiene un ritmo humano.',
        en: 'Look, without sounding overly romantic, life here still has a human rhythm.',
        notes: [
          ['sin que suene', 'subj', 'ESCAPA: sin que ALWAYS triggers subjunctive!'],
        ],
      },
      {
        by: 'Matías',
        es: 'No te niego que me sorprenda cómo la gente se volvió más impaciente estos últimos años.',
        en: 'I won’t deny it surprises me how people have grown more impatient these past few years.',
        notes: [
          ['se volvió', 'v2', 'volverse = sudden/lasting shift in character or attitude'],
        ],
      },
      {
        by: 'Luciana',
        es: 'Es verdad, pero yo me siento privilegiada con tal de que podamos caminar por la rambla al salir.',
        en: 'True, yet I feel privileged as long as we can walk along the Rambla when we get off work.',
        notes: [
          ['con tal de que podamos', 'subj', 'ESCAPA: con tal de que + subjunctive ("provided that")'],
          ['la rambla', 'f', 'Montevideo’s iconic coastal promenade'],
        ],
      },
      {
        by: 'Matías',
        es: 'A mí me parece rarísimo que no hayas considerado irte siquiera un año.',
        en: 'To me it seems super strange that you haven’t even considered leaving for a year.',
        notes: [
          ['no hayas considerado', 'subj', 'Present perfect subjunctive after value judgment'],
        ],
      },
      {
        by: 'Luciana',
        es: 'Lo consideré, pero me dio vértigo pensar que me iba a hacer indiferente a las pequeñas cosas.',
        en: 'I considered it, yet it made me dizzy thinking I might turn indifferent to the little things.',
        notes: [
          ['me iba a hacer', 'v2', 'hacerse = gradual self/identity change'],
        ],
      },
      {
        by: 'Matías',
        es: 'Capaz que tenés razón. Cuando volví de Madrid el año pasado, me puse muy feliz solo por oler el río.',
        en: 'Maybe you’re right. When I got back from Madrid last year, I got really happy just smelling the river.',
        notes: [
          ['Capaz que', 'latam', 'Signature Rioplatense filler meaning "maybe"'],
          ['me puse muy feliz', 'v2', 'ponerse = quick emotional shift'],
        ],
      },
      {
        by: 'Luciana',
        es: 'En caso de que algún día surja un proyecto que nos entusiasme, lo evaluamos juntos.',
        en: 'In case a project we’re excited about ever comes up, we’ll evaluate it together.',
        notes: [
          ['En caso de que ... surja', 'subj', 'ESCAPA: en caso de que ALWAYS triggers subjunctive'],
        ],
      },
      {
        by: 'Matías',
        es: 'Me gusta cómo lo decís. Sin embargo, para que funcione cualquier plan, conviene no cerrarse a ninguna puerta.',
        en: 'I like how you put it. Still, for any plan to work, it’s best not to close off any door.',
        notes: [
          ['lo decís', 'latam', 'voseo present of decir'],
          ['para que funcione', 'subj', 'ESCAPA: para que + subjunctive'],
        ],
      },
      {
        by: 'Luciana',
        es: 'De acuerdo, siempre y cuando no nos convirtamos en personas que viven mirando el reloj.',
        en: 'Agreed, as long as we don’t turn into people who live staring at the clock.',
        notes: [
          ['siempre y cuando', 'subj', 'Equivalent of con tal de que → subjunctive'],
          ['nos convirtamos', 'v2', 'convertirse en = deep transformation'],
        ],
      },
      {
        by: 'Matías',
        es: 'Te apuesto a que, si hubiéramos nacido en otro continente, igual buscaríamos una esquina tranquila con bizcochos.',
        en: 'I bet that if we had been born on another continent, we’d still look for a quiet corner with pastries.',
        notes: [
          ['si hubiéramos nacido', 'subj', 'Pluperfect subjunctive counterfactual'],
          ['bizcochos', 'latam', 'In Uruguay, bizcochos = flaky pastries (croissants, etc.)!'],
        ],
      },
      {
        by: 'Luciana',
        es: '¡Obvio! Ya me quedé sin palabras... y sin yerba en el mate.',
        en: 'Obviously! Now I’m speechless... and out of yerba in the mate.',
        notes: [
          ['me quedé sin', 'v2', 'quedarse sin = to end up without (verb of becoming/result)'],
        ],
      },
      {
        by: 'Matías',
        es: 'A menos que quieras ir a comprar otro paquete, vamos caminando hacia la puesta del sol.',
        en: 'Unless you want to go buy another pack, let’s walk toward the sunset.',
        notes: [
          ['A menos que quieras', 'subj', 'ESCAPA: a menos que ALWAYS triggers subjunctive!'],
        ],
      },
      {
        by: 'Luciana',
        es: '¡Ta, perfecto! Vamos por esa rambla.',
        en: 'Alright, perfect! Let’s head out along the Rambla.',
        notes: [
          ['Ta', 'latam', 'Classic Uruguayan discourse particle ("okay / got it")!'],
        ],
      },
    ],
    vocab: {
      cebar: ['cebar', '', 'to prepare and pour mate (AR/UY)'],
      rambla: ['la rambla', 'f', 'coastal promenade (Montevideo)'],
      vértigo: ['el vértigo', 'm', 'dizziness / vertigo'],
      bizcochos: ['el bizcocho', 'm', 'flaky pastry (UY) / cake (PR)'],
      yerba: ['la yerba', 'f', 'yerba mate leaves'],
    },
    quiz: [
      {
        q: '¿Qué conjunciones de la familia ESCAPA aparecen con subjuntivo en el debate?',
        opts: ['en caso de que, sin que, antes de que, para que, a menos que', 'porque, ya que, y, pero, aunque siempre', 'cuando, luego, ahora, mañana, ayer', 'donde, como, quien, cuyo, cual'],
        a: 'en caso de que, sin que, antes de que, para que, a menos que',
        why: 'ESCAPA (En caso de que, Sin que, Con tal de que, Antes de que, Para que, A menos que) always require the subjunctive.',
      },
      {
        q: '¿Qué significa la partícula uruguaya "¡Ta!" al final?',
        opts: ['Está bien / perfecto / listo', 'Qué frío hace', 'Es mentira', 'Hasta el próximo año'],
        a: 'Está bien / perfecto / listo',
        why: 'In Uruguay, "¡Ta!" (from "está") is a beloved everyday marker meaning "alright / okay."',
      },
      {
        q: '¿Qué verbo de cambio usa Matías para un cambio emocional rápido?',
        opts: ['me puse muy feliz', 'me convertí en feliz', 'se volvió feliz', 'quedó feliz'],
        a: 'me puse muy feliz',
        why: 'ponerse expresses quick, temporary shifts in mood or state.',
      },
    ],
  },
  {
    id: 'despedida-san-juan',
    title: 'Despedida en el Viejo San Juan',
    level: 'B2',
    topic: 'Caribbean warmth & nostalgia',
    minutes: 3,
    patterns: ['la6', 'sb9', 'sb10', 'dim2', 'av9'],
    summary: 'On the eve of moving away, friends gather on a blue-cobblestone balcony in Puerto Rico.',
    cast: { Marisol: ['f', 'Marisol'], Rafael: ['m', 'Rafael'] },
    sentences: [
      {
        by: 'Marisol',
        es: 'No puedo creer que mañana cojas el avión y dejes este balcón atrás.',
        en: 'I can’t believe tomorrow you’re catching the plane and leaving this balcony behind.',
        notes: [
          ['cojas', 'latam', 'In PR/Caribbean/Colombia, coger is neutral ("catch a plane/bus"); avoid in MX/AR!'],
        ],
      },
      {
        by: 'Rafael',
        es: 'Ay, nena, ni me lo digas. Tengo el corazón partido en dos y apenas he dormido un chin.',
        en: 'Oh, girl, don’t even remind me. My heart is torn in two and I’ve barely slept a tiny bit.',
        notes: [
          ['nena', 'latam', 'Warm Caribbean term of endearment (friend/sweetie)'],
          ['un chin', 'latam', 'Puerto Rican/Dominican idiom for "a tiny bit"'],
        ],
      },
      {
        by: 'Marisol',
        es: 'Ojalá te llevaras el ruido del coquí en la maleta, aunque fuera solo para las noches frías.',
        en: 'I wish you could pack the sound of the coquí frog in your suitcase, even if just for cold nights.',
        notes: [
          ['te llevaras', 'subj', 'ojalá + imperfect subjunctive (wistful wish)'],
          ['coquí', 'm', 'Tiny singing tree frog emblematic of Puerto Rico'],
        ],
      },
      {
        by: 'Rafael',
        es: 'Si pudiera embotellar ese cantito y el olor a salitre, ya habría cerrado el zíper.',
        en: 'If I could bottle that little song and the smell of sea salt, I’d have zipped up already.',
        notes: [
          ['cantito', 'latam', 'Caribbean diminutive of canto (little song)'],
          ['salitre', 'm', 'Sea-salt air/spray'],
        ],
      },
      {
        by: 'Marisol',
        es: 'Todo el corillo te va a extrañar un montón, especialmente los sábados en la guagua rumbo a la playa.',
        en: 'The whole crew is going to miss you tons, especially Saturdays on the bus headed to the beach.',
        notes: [
          ['corillo', 'latam', 'Puerto Rican slang for your close circle of friends'],
          ['la guagua', 'latam', 'Caribbean word for bus (in Andes, guagua means baby!)'],
        ],
      },
      {
        by: 'Rafael',
        es: 'Lo sé. Hasta el tapón de la autopista me da nostalgia hoy, ¡qué ironía!',
        en: 'I know. Even the highway traffic jam makes me nostalgic today — what irony!',
        notes: [
          ['tapón', 'latam', 'Puerto Rican word for traffic jam (taco in Chile)'],
        ],
      },
      {
        by: 'Marisol',
        es: 'Te preparé un bizcochazo de vainilla y empaqué un paquete de café boricua para tus chavos de emergencia.',
        en: 'I baked you a giant vanilla cake and packed Puerto Rican coffee to save your emergency cash.',
        notes: [
          ['bizcochazo', 'latam', 'Augmentative -azo (huge awesome cake); PR bizcocho = cake'],
          ['chavos', 'latam', 'Puerto Rican word for money / bucks'],
        ],
      },
      {
        by: 'Rafael',
        es: '¡Brutal, Marisol! Más vale pájaro en mano que cien volando, así que me lo llevo en la mochila de arriba.',
        en: 'Awesome, Marisol! Better safe than sorry (bird in hand), so I’m carrying it in my personal bag.',
        notes: [
          ['Brutal', 'latam', 'PR/CO/AR slang for "amazing / incredible"'],
          ['Más vale pájaro en mano', 'conn', 'Classic Spanish proverb'],
        ],
      },
      {
        by: 'Marisol',
        es: '¿Cómo tú estás manejando los nervios de empezar de cero allá?',
        en: 'How are you handling the nerves of starting from scratch over there?',
        notes: [
          ['¿Cómo tú estás', 'latam', 'Iconic Caribbean question order: keeps subject pronoun before verb!'],
        ],
      },
      {
        by: 'Rafael',
        es: 'Un día a la vez. Al mal tiempo, buena cara — y tú sabes que yo no pierdo el humor.',
        en: 'One day at a time. Make the best of tough times — and you know I don’t lose my humor.',
        notes: [
          ['Al mal tiempo, buena cara', 'conn', 'Beloved pan-LatAm proverb'],
        ],
      },
      {
        by: 'Marisol',
        es: 'Eso es lo bonito de ti. Aunque estés a miles de kilómetros, aquí siempre tendrás tu casa.',
        en: 'That’s the lovely thing about you. Even though you’ll be thousands of kilometers away, you’ll always have a home here.',
        notes: [
          ['Aunque estés', 'subj', 'Future/hypothetical concession → subjunctive'],
        ],
      },
      {
        by: 'Rafael',
        es: 'Si no fuera por amigas como tú, dar este salto habría sido imposible.',
        en: 'If it weren’t for friends like you, taking this leap would have been impossible.',
        notes: [
          ['Si no fuera por', 'subj', 'High-utility mixed conditional idiom ("If it weren’t for...")'],
        ],
      },
      {
        by: 'Marisol',
        es: 'Ya deja los discursos y tira un abrazo grandote antes de que me ponga a llorar.',
        en: 'Drop the speeches and give me a big hug before I start crying.',
        notes: [
          ['grandote', 'latam', 'Augmentative -ote adds affectionate size'],
          ['me ponga a llorar', 'subj', 'antes de que + ponerse a + inf.'],
        ],
      },
      {
        by: 'Rafael',
        es: 'Prometo volver en diciembre para la parranda... digo, para los pasteles y el lechón.',
        en: 'I promise to come back in December for the feast... I mean, the pasteles and roast pork.',
        notes: [
          ['pasteles', 'latam', 'Traditional Puerto Rican holiday dish wrapped in plantain leaves'],
        ],
      },
      {
        by: 'Marisol',
        es: '¡Ahí nos vemos, pana! Buen viento y buena mar.',
        en: 'See you then, friend! Fair winds and calm seas.',
        notes: [
          ['pana', 'latam', 'Warm PR/VE/EC word for close friend'],
        ],
      },
    ],
    vocab: {
      chin: ['un chin', 'm', 'a tiny bit (PR/DR)'],
      coquí: ['el coquí', 'm', 'Puerto Rican singing tree frog'],
      salitre: ['el salitre', 'm', 'sea salt air'],
      corillo: ['el corillo', 'm', 'tight-knit friend group (PR)'],
      guagua: ['la guagua', 'f', 'bus (Caribbean) / baby (Andes)'],
      tapón: ['el tapón', 'm', 'traffic jam (PR)'],
      chavos: ['los chavos', 'm', 'money / cash (PR)'],
      pana: ['el/la pana', 'a', 'close friend (PR/VE/EC)'],
    },
    quiz: [
      {
        q: '¿Qué rasgo sintáctico caribeño se nota en "¿Cómo tú estás manejando los nervios?"?',
        opts: ['El pronombre sujeto va antes del verbo en la pregunta', 'Usa vosotros en vez de ustedes', 'Omite los artículos definidos', 'Pone el verbo al final'],
        a: 'El pronombre sujeto va antes del verbo en la pregunta',
        why: 'Caribbean Spanish famously keeps the subject pronoun before the verb in questions ("¿Qué tú quieres?", "¿Cómo tú estás?").',
      },
      {
        q: '¿Qué significa "la guagua" en Puerto Rico frente a los Andes?',
        opts: ['Autobús en Puerto Rico; bebé en los Andes', 'Pastel en Puerto Rico; taxi en los Andes', 'Lluvia en ambos sitios', 'Maleta en Puerto Rico; rana en los Andes'],
        a: 'Autobús en Puerto Rico; bebé en los Andes',
        why: '"Guagua" is a famous regional split: bus in the Caribbean/Canaries, baby/toddler in the Andes.',
      },
      {
        q: '¿Qué refrán expresa "poner actitud positiva ante la dificultad"?',
        opts: ['Al mal tiempo, buena cara', 'Más vale pájaro en mano', 'En casa de herrero, cuchillo de palo', 'A caballo regalado'],
        a: 'Al mal tiempo, buena cara',
        why: 'Rafael quotes "Al mal tiempo, buena cara" to mean staying cheerful in hard times.',
      },
    ],
  },
  {
    id: 'libro-antiguo-quito',
    title: 'El libro antiguo en Quito',
    level: 'B2',
    topic: 'Mystery & gender shifts',
    minutes: 3,
    patterns: ['av1', 'gn7', 'ar4', 'pp9', 'la7'],
    summary: 'Inside a quiet bookshop in Quito’s historic center, a faded dedication changes hands.',
    cast: { Librero: ['m', 'Bookseller'], Beatriz: ['f', 'Beatriz'] },
    sentences: [
      {
        by: 'Beatriz',
        es: 'Buenas tardes, don Julio. Busco un volumen cuya encuadernación no sea moderna; es para un regalo.',
        en: 'Good afternoon, Don Julio. I’m looking for a volume whose binding isn’t modern; it’s for a gift.',
        notes: [
          ['cuya encuadernación', 'subj', 'Relative possessive cuyo agrees with the noun following it (+ subjunctive for desired item!)'],
        ],
      },
      {
        by: 'Librero',
        es: 'Qué bueno que pase, hija. Tengo justo lo que usted busca en el estante de atrás.',
        en: 'How nice that you stopped by, dear. I have just what you’re looking for on the back shelf.',
        notes: [
          ['lo que', 'a', 'Neuter relative pronoun = "that which / what"'],
        ],
      },
      {
        by: 'Beatriz',
        es: '¡Oh, qué maravilla! Este ejemplar está en la capital desde hace décadas, ¿verdad?',
        en: 'Oh, how marvelous! This copy has been in the capital city for decades, hasn’t it?',
        notes: [
          ['la capital', 'f', 'la capital = capital city (vs el capital = financial money!)'],
        ],
      },
      {
        by: 'Librero',
        es: 'Así es. Lo trajo un comerciante que había invertido todo el capital de su familia en ediciones raras.',
        en: 'Indeed. It was brought by a merchant who had invested all his family’s capital in rare editions.',
        notes: [
          ['el capital', 'm', 'Same noun, masc. gender → financial assets/money!'],
        ],
      },
      {
        by: 'Beatriz',
        es: 'Mire la dedicatoria escrita al margen: «Para quien no tenga miedo de cruzar la montaña».',
        en: 'Look at the dedication written in the margin: "For whoever isn’t afraid to cross the mountain."',
        notes: [
          ['al margen', 'm', 'el margen = margin of a page (vs la margen = riverbank!)'],
          ['quien no tenga', 'subj', 'Indefinite antecedent quien + subjunctive'],
        ],
      },
      {
        by: 'Librero',
        es: 'Sí, y fíjese en la orden firmada junto a la página diez: parece escrita durante la independencia.',
        en: 'Yes, and look at the order signed beside page ten: it seems written during independence.',
        notes: [
          ['la orden', 'f', 'la orden = command / decree (vs el orden = tidiness / sequence!)'],
        ],
      },
      {
        by: 'Beatriz',
        es: 'Lo increíble no es el precio, sino lo intacto que permanece el papel.',
        en: 'What’s incredible isn’t the price, but how intact the paper remains.',
        notes: [
          ['lo intacto que', 'a', 'Neuter lo + adj + que = "how + adj"'],
        ],
      },
      {
        by: 'Librero',
        es: 'Me acuerdo de haber pensado en restaurarlo, pero me resistí a alterar la pátina.',
        en: 'I remember thinking about restoring it, yet I resisted altering its patina.',
        notes: [
          ['me resistí a alterar', 'prep', 'Fixed verb preposition: resistirse a + inf.'],
        ],
      },
      {
        by: 'Beatriz',
        es: 'Hizo bien. Acabó por convertirse en un testigo silencioso de toda una época.',
        en: 'You did right. It ended up becoming a silent witness to an entire era.',
        notes: [
          ['Acabó por convertirse', 'prep', 'acabar por + inf. = end up doing'],
        ],
      },
      {
        by: 'Librero',
        es: 'Quien me lo vendió insistió en la importancia de mantener el orden de las cartas sueltas adentro.',
        en: 'The one who sold it to me insisted on keeping the order of the loose letters inside.',
        notes: [
          ['el orden', 'm', 'el orden = sequence/arrangement (contrast with la orden!)'],
        ],
      },
      {
        by: 'Beatriz',
        es: '¿Incluye también cartas? Eso aumenta su valor histórico más allá de lo imaginable.',
        en: 'It includes letters too? That raises its historical value beyond anything imaginable.',
        notes: [
          ['lo imaginable', 'a', 'Neuter lo turns adjectives into abstract concepts'],
        ],
      },
      {
        by: 'Librero',
        es: 'Son tres notas cortas en las que dos hermanos se prometían reencontrarse junto a la margen del río.',
        en: 'They are three short notes in which two siblings promised to meet again by the riverbank.',
        notes: [
          ['en las que', 'pron', 'Relative pronoun after preposition agrees with notas (fem. pl.)'],
          ['la margen del río', 'f', 'la margen = riverbank (contrast with el margen!)'],
        ],
      },
      {
        by: 'Beatriz',
        es: 'Se me eriza la piel. No me cabe duda de que voy a cuidarlo como un tesoro.',
        en: 'It gives me goosebumps. I have no doubt I will care for it like a treasure.',
        notes: [
          ['Se me eriza la piel', 'pron', 'Idiom: literally "my skin stands on end"'],
        ],
      },
      {
        by: 'Librero',
        es: 'Me alegro de dejárselo en buenas manos, hija. Que el libro siga haciendo su camino.',
        en: 'I’m glad to leave it in good hands, dear. May the book keep making its way.',
        notes: [
          ['dejárselo', 'vend', 'Infinitive + attached indirect (se) + direct (lo) + tilde!'],
        ],
      },
      {
        by: 'Beatriz',
        es: 'Tarde o temprano descubriré quiénes fueron esos hermanos. Le traeré una foto cuando lo averigüe.',
        en: 'Sooner or later I’ll discover who those siblings were. I’ll bring you a photo when I find out.',
        notes: [
          ['lo averigüe', 'subj', 'averiguar → averigüe (diéresis ü keeps the u before -e!)'],
        ],
      },
    ],
    vocab: {
      encuadernación: ['la encuadernación', 'f', 'binding (of a book)'],
      capital: ['la/el capital', 'a', 'la = capital city; el = financial capital'],
      margen: ['el/la margen', 'a', 'el = page margin; la = riverbank'],
      orden: ['la/el orden', 'a', 'la = command; el = order/sequence'],
      pátina: ['la pátina', 'f', 'aged patina'],
      tesoro: ['el tesoro', 'm', 'treasure'],
    },
    quiz: [
      {
        q: '¿Qué contraste de género aparece con "capital", "margen" y "orden"?',
        opts: ['la capital/el capital; el margen/la margen; la orden/el orden', 'Son todos invariables en significado', 'Son todos masculinos en Ecuador', 'Cambian de sentido solo en plural'],
        a: 'la capital/el capital; el margen/la margen; la orden/el orden',
        why: 'These classic dual-gender nouns switch meaning completely depending on whether they take el or la.',
      },
      {
        q: '¿Por qué lleva diéresis la palabra "averigüe"?',
        opts: ['Para que se pronuncie la "u" entre la "g" y la "e"', 'Porque es una palabra aguda', 'Porque viene del inglés', 'Para marcar el pasado'],
        a: 'Para que se pronuncie la "u" entre la "g" y la "e"',
        why: 'In Spanish, "gue" is pronounced with a silent u unless marked with a diéresis (güe).',
      },
      {
        q: '¿Con qué palabra concuerda "cuya" en "un volumen cuya encuadernación no sea moderna"?',
        opts: ['Con encuadernación (femenino singular)', 'Con volumen (masculino singular)', 'Con regalo', 'Con hija'],
        a: 'Con encuadernación (femenino singular)',
        why: 'The relative possessive cuyo/cuya always agrees with the possessed noun that follows it.',
      },
    ],
  },
  /* ---------- C1 (4 stories) ---------- */
  {
    id: 'remoto-o-plaza',
    title: 'La pantalla o la plaza',
    level: 'C1',
    topic: 'Work & discourse connectors',
    minutes: 4,
    patterns: ['av7', 'av8', 'sb12', 'sb13', 'av4'],
    summary: 'Two colleagues debate remote work versus neighborhood life with razor-sharp connectors.',
    cast: { Mariana: ['f', 'Mariana'], Ernesto: ['m', 'Ernesto'] },
    sentences: [
      {
        by: 'Mariana',
        es: 'A primera vista, trabajar desde casa parece una conquista indiscutible; no obstante, conviene matizar el entusiasmo.',
        en: 'At first glance, working from home seems an indisputable win; nevertheless, it’s worth tempering the enthusiasm.',
        notes: [
          ['no obstante', 'conn', 'Formal C1 adversative connector ("nevertheless")'],
          ['matizar', 'vend', 'matizar = to add nuance / qualify'],
        ],
      },
      {
        by: 'Ernesto',
        es: 'Concuerdo en parte. Ahora bien, el hecho de que podamos evitar dos horas de tráfico no es un detalle menor.',
        en: 'I agree in part. Now then, the fact that we can avoid two hours of traffic is no small detail.',
        notes: [
          ['Ahora bien', 'conn', 'Refining pivot ("now then / that said")'],
          ['el hecho de que podamos', 'subj', 'el hecho de que + subjunctive treats the clause as a topic rather than assertion'],
        ],
      },
      {
        by: 'Mariana',
        es: 'Cierto, y pese a que ahorramos tiempo, temo que la ciudad pierda la fricción cotidiana que la mantiene viva.',
        en: 'True, and despite saving time, I fear the city is losing the everyday friction that keeps it alive.',
        notes: [
          ['pese a que', 'conn', 'Elevated concessive ("despite the fact that") + indicative for known fact'],
          ['pierda', 'subj', 'temo que + subjunctive'],
        ],
      },
      {
        by: 'Ernesto',
        es: 'Por el contrario, muchos conocidos míos sostienen que, al recuperar las mañanas, ahora habitan más su propio barrio.',
        en: 'On the contrary, many acquaintances of mine argue that, by reclaiming their mornings, they now inhabit their own neighborhood more.',
        notes: [
          ['Por el contrario', 'conn', 'Contrast connector ("on the contrary")'],
          ['al recuperar', 'prep', 'al + infinitive (NOT gerundio!) for "upon/by reclaiming"'],
        ],
      },
      {
        by: 'Mariana',
        es: 'No niego que eso ocurra en ciertos sectores; sin embargo, dudo que esa autonomía sea accesible para todos los oficios.',
        en: 'I don’t deny that happens in certain sectors; however, I doubt that autonomy is accessible across all professions.',
        notes: [
          ['No niego que eso ocurra', 'subj', 'Even negated denial keeps subjunctive for nuance!'],
          ['sin embargo', 'conn', 'Core C1 connector ("however")'],
        ],
      },
      {
        by: 'Ernesto',
        es: 'Es decir, la flexibilidad no debería convertirse en una línea divisoria entre quienes eligen dónde estar y quienes no.',
        en: 'In other words, flexibility shouldn’t turn into a dividing line between those who choose where to be and those who don’t.',
        notes: [
          ['Es decir', 'conn', 'Reformulation marker ("in other words")'],
        ],
      },
      {
        by: 'Mariana',
        es: 'Justamente. Si hace cinco años alguien hubiera predicho que la oficina se reduciría a una videollamada, nadie lo habría creído.',
        en: 'Precisely. If five years ago someone had predicted the office would shrink to a video call, nobody would have believed it.',
        notes: [
          ['hubiera predicho', 'subj', 'Sequence of tenses: past counterfactual with predicho'],
        ],
      },
      {
        by: 'Ernesto',
        es: 'Y cabe destacar que la soledad prolongada afecta tanto al rendimiento como a la creatividad colectiva.',
        en: 'And it’s worth noting that prolonged solitude affects both performance and collective creativity.',
        notes: [
          ['cabe destacar que', 'conn', 'Formal nominal/impersonal frame ("it is worth highlighting")'],
        ],
      },
      {
        by: 'Mariana',
        es: 'Hablando en términos prácticos, la solución híbrida resulta preferible a encerrarse en cualquiera de los dos extremos.',
        en: 'Speaking practically, the hybrid solution proves preferable to locking oneself into either extreme.',
        notes: [
          ['encerrarse', 'vend', 'Spanish uses infinitive after preposition a (never gerundio!)'],
        ],
      },
      {
        by: 'Ernesto',
        es: 'Coincido plenamente. Trabajar desde la cafetería de la plaza, lejos de aislarme, me devuelve la noción de comunidad.',
        en: 'I fully agree. Working from the plaza café, far from isolating me, restores my sense of community.',
        notes: [
          ['Trabajar', 'vend', 'English "-ing" subject noun ("Working") = Spanish infinitive!'],
          ['lejos de aislarme', 'prep', 'lejos de + infinitive = "far from isolating me"'],
        ],
      },
      {
        by: 'Mariana',
        es: 'De ahí que el verdadero reto sea diseñar espacios públicos que inviten a encontrarse sin exigir el caos de la hora pico.',
        en: 'Hence the real challenge is designing public spaces that invite people to meet without demanding rush-hour chaos.',
        notes: [
          ['De ahí que ... sea', 'subj', 'De ahí que ("hence/thus") classically triggers subjunctive!'],
          ['hora pico', 'latam', 'LatAm term for rush hour (hora punta in Spain)'],
        ],
      },
      {
        by: 'Ernesto',
        es: 'Ojalá las empresas hubieran entendido antes que la presencia física vale cuando aporta conversación real.',
        en: 'If only companies had understood earlier that physical presence counts when it sparks real conversation.',
        notes: [
          ['hubieran entendido', 'subj', 'Past regret with ojalá + pluperfect subjunctive'],
        ],
      },
      {
        by: 'Mariana',
        es: 'En resumidas cuentas, no se trata de elegir entre pantalla o plaza, sino de poner la tecnología al servicio de la calle.',
        en: 'In short, it’s not about choosing between screen or plaza, but putting technology at the service of the street.',
        notes: [
          ['En resumidas cuentas', 'conn', 'High-register summary connector ("in short / all things considered")'],
        ],
      },
      {
        by: 'Ernesto',
        es: 'A propósito de la calle, ¿vamos por un café ahorita y seguimos afinando la propuesta?',
        en: 'Speaking of the street, shall we grab a coffee right now and keep sharpening the proposal?',
        notes: [
          ['A propósito de', 'conn', 'Transition marker ("speaking of...")'],
        ],
      },
      {
        by: 'Mariana',
        es: '¡Cómo no! Siempre y cuando lo discutamos bajo un árbol y sin una sola pestaña abierta.',
        en: 'Of course! Provided we discuss it under a tree without a single open tab.',
        notes: [
          ['Cómo no', 'latam', 'Warm LatAm equivalent of "certainly / of course!"'],
          ['lo discutamos', 'subj', 'siempre y cuando + subjunctive'],
        ],
      },
    ],
    vocab: {
      matizar: ['matizar', '', 'to qualify / add nuance'],
      fricción: ['la fricción', 'f', 'friction'],
      oficios: ['el oficio', 'm', 'trade / profession'],
      rendimiento: ['el rendimiento', 'm', 'performance / output'],
      hora: ['la hora pico', 'f', 'rush hour (LatAm)'],
      pestaña: ['la pestaña', 'f', 'browser tab / eyelash'],
    },
    quiz: [
      {
        q: '¿Por qué Ernesto usa el infinitivo "Trabajar" al principio de "Trabajar desde la cafetería... me devuelve la noción de comunidad"?',
        opts: ['El sujeto verbal en español es el infinitivo, nunca el gerundio', 'Es un mandato formal', 'Es un anglicismo necesario', 'Porque está en pasado'],
        a: 'El sujeto verbal en español es el infinitivo, nunca el gerundio',
        why: 'Spanish never uses -ndo as a subject noun (unlike English "-ing"); it uses the infinitive ("Trabajar").',
      },
      {
        q: '¿Qué modo verbal exige tradicionalmente "De ahí que" en "De ahí que el verdadero reto sea..."?',
        opts: ['Subjuntivo', 'Imperativo', 'Futuro simple', 'Pretérito perfecto'],
        a: 'Subjuntivo',
        why: '"De ahí que" ("hence / that is why") is a signature C1 connector that triggers the subjunctive.',
      },
      {
        q: '¿Qué propone Mariana como conclusión en "En resumidas cuentas..."?',
        opts: ['Integrar la tecnología para fortalecer la vida pública', 'Prohibir el trabajo remoto', 'Cerrar las cafeterías', 'Trabajar siempre desde casa'],
        a: 'Integrar la tecnología para fortalecer la vida pública',
        why: 'She argues for putting technology at the service of the street rather than choosing one extreme.',
      },
    ],
  },
  {
    id: 'cuatro-acentos-mesa',
    title: 'Cuatro acentos en la misma mesa',
    level: 'C1',
    topic: 'Pan-LatAm dialects & humor',
    minutes: 4,
    patterns: ['la3', 'la4', 'la5', 'la6', 'la8'],
    summary: 'Friends from Mexico, Colombia, Argentina, and Puerto Rico dissolve into laughter comparing everyday words.',
    cast: { Memo: ['m', 'Memo (MX)'], Cata: ['f', 'Cata (CO)'], Facu: ['m', 'Facu (AR)'], Wilma: ['f', 'Wilma (PR)'] },
    sentences: [
      {
        by: 'Memo',
        es: 'A ver, banda, antes de que nos traigan la botana: ¿cómo dicen «straw» en sus países? Yo digo popote.',
        en: 'Okay crew, before they bring us the snacks: how do you say "straw" in your countries? I say popote.',
        notes: [
          ['botana', 'latam', 'Mexican word for snacks/appetizers (picada in AR, pasabocas in CO)'],
          ['popote', 'latam', 'Mexico: popote (from Nahuatl!)'],
        ],
      },
      {
        by: 'Cata',
        es: '¿Popote? ¡Qué ternura! En Colombia es pitillo, y la botana allá la llamamos pasabocas o mecato.',
        en: 'Popote? How cute! In Colombia it’s pitillo, and back home we call snacks pasabocas or mecato.',
        notes: [
          ['pitillo', 'latam', 'Colombia/Venezuela: pitillo'],
          ['mecato', 'latam', 'Beloved Colombian word for snacks/sweets'],
        ],
      },
      {
        by: 'Facu',
        es: 'Pará, pará: en Argentina tomamos con sorbete o bombilla si es mate, y armamos una picada gloriosa.',
        en: 'Hold on, hold on: in Argentina we drink with a sorbete or a metal bombilla for mate, and we put together a glorious picada.',
        notes: [
          ['Pará', 'latam', 'voseo command of parar ("wait up!")'],
          ['sorbete', 'latam', 'Argentina/Uruguay: sorbete (also cañita in Peru)'],
          ['picada', 'latam', 'Argentine cheese, cured meat & olive platter'],
        ],
      },
      {
        by: 'Wilma',
        es: '¡Ay, bendito! En Puerto Rico eso es un sorbeto — con «o» — y a la botana le decimos picadera.',
        en: 'Oh, goodness! In Puerto Rico that’s a sorbeto — with an "o" — and snacks are picadera.',
        notes: [
          ['Ay, bendito', 'latam', 'Quintessential Puerto Rican exclamation of warmth or surprise'],
          ['picadera', 'latam', 'Puerto Rico/Dominican Republic: picadera'],
        ],
      },
      {
        by: 'Memo',
        es: '¡Es increíble! Y si le subimos el nivel: ¿qué hacen cuando se les poncha la llanta del camión?',
        en: 'Unbelievable! And raising the stakes: what do you do when your bus gets a flat tire?',
        notes: [
          ['se les poncha', 'latam', 'MX: poncharse (flat tire); AR: pincharse'],
          ['camión', 'latam', 'In Mexico, camión is a city bus (elsewhere a big truck!)'],
        ],
      },
      {
        by: 'Wilma',
        es: 'Espera un segundo: en Puerto Rico no montas camión para ir al trabajo, ¡te montas en la guagua!',
        en: 'Wait a second: in Puerto Rico you don’t ride a camión to work, you hop on the guagua!',
        notes: [
          ['la guagua', 'latam', 'PR/CU/DR: city bus'],
        ],
      },
      {
        by: 'Cata',
        es: 'Y en el sur de Colombia o en los Andes, si dices que vas cargando una guagua, todo el mundo piensa que traes un bebé en brazos.',
        en: 'And in southern Colombia or the Andes, if you say you’re carrying a guagua, everyone thinks you’re holding a baby in your arms.',
        notes: [
          ['un bebé', 'm', 'Andean Quechua loanword wawa → guagua (baby/toddler)!'],
        ],
      },
      {
        by: 'Facu',
        es: 'Che, si yo escucho «guagua» pienso en cualquier cosa menos en un colectivo. ¡Allá viajamos en bondi!',
        en: 'Hey, if I hear "guagua" I picture anything except a bus. Back home we ride the bondi!',
        notes: [
          ['colectivo', 'latam', 'Standard Argentine word for city bus'],
          ['bondi', 'latam', 'Affectionate Rioplatense slang for bus'],
        ],
      },
      {
        by: 'Memo',
        es: 'Y hablando de enredos, una vez en Madrid pedí un jugo y casi no nos entendemos hasta que dije «zumo».',
        en: 'And speaking of mix-ups, once in Madrid I ordered a jugo and we barely understood each other until I said "zumo."',
        notes: [
          ['enredos', 'm', 'mix-ups / tangles'],
        ],
      },
      {
        by: 'Cata',
        es: '¡Ah, pero espera! Más chistoso es cuando yo digo «¿Me regala un tintico, su merced?» y afuera piensan que lo quiero gratis.',
        en: 'Oh, wait though! Funnier still is when I say "Could you gift me a little black coffee?" and abroad people think I want it free.',
        notes: [
          ['Me regala', 'latam', 'Warm Colombian polite idiom for ordering/buying ("Could I have...?")!'],
          ['su merced', 'latam', 'Affectionate Cundiboyacense/Colombian form of address'],
        ],
      },
      {
        by: 'Wilma',
        es: 'Yo me muero de la risa cada vez que alguien de ustedes se asombra porque llamo «bizcocho» a un pastel de cumpleaños.',
        en: 'I crack up every time one of you gets stunned because I call a birthday cake a bizcocho.',
        notes: [
          ['bizcocho', 'latam', 'PR: birthday cake · MX: sweet bread · UY: flaky pastry!'],
        ],
      },
      {
        by: 'Facu',
        es: 'Igual lo más lindo es que, por más que discutamos las palabras, nunca necesitamos diccionario para reírnos de lo mismo.',
        en: 'Still, the loveliest part is that no matter how much we debate words, we never need a dictionary to laugh at the same things.',
        notes: [
          ['por más que discutamos', 'subj', 'por más que + subjunctive ("no matter how much")'],
        ],
      },
      {
        by: 'Memo',
        es: 'Al chile sí. Es la misma lengua, solo que vestida con cuatro climas distintos.',
        en: 'Honestly yeah. It’s the exact same language, just dressed in four different climates.',
        notes: [
          ['Al chile', 'latam', 'Mexican colloquial marker ("honestly / for real")'],
        ],
      },
      {
        by: 'Cata',
        es: 'Oigan, hagamos un brindis por la diversidad del español — y por que nadie se equivoque pidiendo guagua.',
        en: 'Hey everyone, let’s toast to the diversity of Spanish — and to nobody getting confused asking for a guagua.',
        notes: [
          ['por que nadie se equivoque', 'subj', 'Note: por + que (two words!) + subjunctive ("for... to")'],
        ],
      },
      {
        by: 'Wilma',
        es: '¡Salud, corillo! Aunque aquí lo llamemos distinto, el cariño no cambia de acento.',
        en: 'Cheers, crew! Even though we name things differently, warmth never changes accent.',
        notes: [
          ['Aunque ... lo llamemos', 'subj', 'Concessive aunque + subjunctive'],
        ],
      },
      {
        by: 'Facu',
        es: '¡Salud! Y la próxima cena la armamos con empanadas, arepas, tacos y mofongo.',
        en: 'Cheers! And next dinner we’ll build it with empanadas, arepas, tacos, and mofongo.',
        notes: [
          ['mofongo', 'latam', 'Iconic Puerto Rican mashed green plantain dish'],
        ],
      },
    ],
    vocab: {
      popote: ['el popote', 'm', 'drinking straw (Mexico)'],
      pitillo: ['el pitillo', 'm', 'drinking straw (Colombia/VE)'],
      sorbete: ['el sorbete', 'm', 'drinking straw (AR/UY; sorbeto in PR)'],
      mecato: ['el mecato', 'm', 'snacks / treats (Colombia)'],
      picada: ['la picada', 'f', 'snack board (AR/UY)'],
      bondi: ['el bondi', 'm', 'city bus slang (Argentina)'],
      mofongo: ['el mofongo', 'm', 'mashed plantain dish (PR)'],
    },
    quiz: [
      {
        q: '¿Qué quiere decir "¿Me regala un tintico?" en Colombia?',
        opts: ['¿Me vende/trae un café negro pequeño, por favor?', 'Quiero un regalo gratis', 'No me gusta el café', '¿Dónde está el baño?'],
        a: '¿Me vende/trae un café negro pequeño, por favor?',
        why: 'In Colombia, "regalar" is routinely used as a warm, polite way to request something you are buying.',
      },
      {
        q: '¿Qué palabra usa cada amigo para decir "autobús urbano"?',
        opts: ['camión (MX), guagua (PR), bondi/colectivo (AR)', 'metro en los cuatro países', 'coche en México y barco en PR', 'taco en los cuatro países'],
        a: 'camión (MX), guagua (PR), bondi/colectivo (AR)',
        why: 'Everyday transit words vary richly across Latin America: camión (MX), guagua (PR), bondi/colectivo (AR).',
      },
      {
        q: '¿Por qué Cata escribe "por que nadie se equivoque" en dos palabras?',
        opts: ['Es la preposición "por" seguida de la conjunción "que"', 'Es una pregunta directa', 'Significa "porque" causal', 'Es un sustantivo'],
        a: 'Es la preposición "por" seguida de la conjunción "que"',
        why: 'One of the four porqués: "por que" (two words, no tilde) combines a verb/noun requiring "por" with "que."',
      },
    ],
  },
  {
    id: 'ciudad-sin-pausa',
    title: 'La ciudad que nunca baja el ritmo',
    level: 'C1',
    topic: 'Urban essay & syntax',
    minutes: 4,
    patterns: ['av5', 'av6', 'av7', 'sb12', 'av10'],
    summary: 'An evocative urban monologue exploring noise, cleft emphasis, and native uses of que.',
    cast: { Narradora: ['f', 'Chronicle narrator'] },
    sentences: [
      {
        by: 'Narradora',
        es: 'No es el tamaño de la metrópoli lo que agota, sino la velocidad a la que exige reinventar el propio tiempo.',
        en: 'It is not the size of the metropolis that exhausts you, but the speed at which it demands you reinvent your own time.',
        notes: [
          ['No es ... lo que', 'a', 'Cleft sentence (estructura hendida) spotlights focus!'],
          ['la metrópoli', 'f', 'Feminine noun (ends in -i)'],
        ],
      },
      {
        by: 'Narradora',
        es: 'Al bajar del vagón a las siete, lo que más llama la atención es el rumor constante de vendedores, frenos y saludos.',
        en: 'Upon stepping off the train car at seven, what stands out most is the constant hum of vendors, brakes, and greetings.',
        notes: [
          ['Al bajar', 'prep', 'al + inf. avoids English-interference gerund'],
          ['lo que más llama la atención', 'a', 'Pseudo-cleft fronting the emotional peak'],
        ],
      },
      {
        by: 'Narradora',
        es: 'Que si llueve, todos corren bajo el mismo toldo; que si sale el sol, las banquetas se llenan en un instante.',
        en: 'If it rains, everyone darts under the same awning; if the sun breaks, the sidewalks fill in an instant.',
        notes: [
          ['Que si ..., que si ...', 'conn', 'Native exclamatory/listing use of que beyond "that"!'],
          ['las banquetas', 'latam', 'Sidewalks in MX (veredas in South Am., aceras in CO/PR)'],
        ],
      },
      {
        by: 'Narradora',
        es: 'A la esquina acude una señora mayor que lleva cuarenta años sirviendo café de olla — y vaya que conoce los horarios del barrio.',
        en: 'An older woman comes to the corner who has served spiced clay-pot coffee for forty years — and boy does she know the neighborhood’s rhythms.',
        notes: [
          ['café de olla', 'latam', 'Traditional Mexican coffee brewed with cinnamon and piloncillo'],
          ['vaya que', 'conn', 'Idiomatic intensifying que ("and boy does she!")'],
        ],
      },
      {
        by: 'Narradora',
        es: 'Antes yo me quejaba del ruido; hoy sospecho que, si un día desapareciera, nos resultaría inquietante el silencio.',
        en: 'I used to complain about the noise; today I suspect that if it vanished one day, the silence would unsettle us.',
        notes: [
          ['si un día desapareciera', 'subj', 'Sequence of tenses: hypothetical imperfect subjunctive + conditional'],
        ],
      },
      {
        by: 'Narradora',
        es: 'Conviene evitar el típico calco de decir «aplicar para un trabajo» o «soportar a una familia»: en español uno se postula a un empleo y mantiene a los suyos.',
        en: 'It’s worth avoiding the typical Spanglish calque of saying "aplicar para un trabajo" or "soportar a una familia": in Spanish you apply with postularse and support with mantener.',
        notes: [
          ['calco', 'm', 'Loan translation / interference trap from English'],
        ],
      },
      {
        by: 'Narradora',
        es: 'Es más: quienes llegaron buscando anonimato suelen descubrir que el edificio se convierte pronto en una aldea vertical.',
        en: 'What’s more: those who arrived seeking anonymity tend to discover that the building soon becomes a vertical village.',
        notes: [
          ['Es más', 'conn', 'C1 escalation connector ("what’s more / moreover")'],
        ],
      },
      {
        by: 'Narradora',
        es: 'Que no te engañe la prisa aparente; detrás de cada portón hay patios donde el tiempo camina descalzo.',
        en: 'Don’t let the apparent rush fool you; behind every heavy gate lie courtyards where time walks barefoot.',
        notes: [
          ['Que no te engañe', 'subj', 'Independent hortatory que + subjunctive'],
        ],
      },
      {
        by: 'Narradora',
        es: 'Aquel reloj de la estación atrasa cinco minutos desde siempre, como si se negara a obedecer la urgencia moderna.',
        en: 'That station clock has always run five minutes slow, as if it refused to obey modern urgency.',
        notes: [
          ['como si se negara', 'subj', 'como si ALWAYS takes imperfect or pluperfect subjunctive!'],
        ],
      },
      {
        by: 'Narradora',
        es: 'Y es que, por mucho que las pantallas intenten estandarizar los gestos, el saludo de la panadera sigue siendo irreemplazable.',
        en: 'The thing is, no matter how much screens try to standardize gestures, the baker’s greeting remains irreplaceable.',
        notes: [
          ['Y es que', 'conn', 'Native explanatory que ("the thing is...")'],
          ['por mucho que ... intenten', 'subj', 'por mucho que + subjunctive ("no matter how much")'],
        ],
      },
      {
        by: 'Narradora',
        es: 'Fue precisamente en una tarde de apagón cuando comprendí qué tan frágil es nuestra dependencia de los semáforos.',
        en: 'It was precisely on a blackout afternoon when I realized just how fragile our reliance on traffic lights is.',
        notes: [
          ['Fue ... cuando', 'conn', 'Cleft structure emphasizing time'],
          ['qué tan', 'latam', 'LatAm strongly prefers "qué tan + adj" over Spain’s "cuán + adj"'],
        ],
      },
      {
        by: 'Narradora',
        es: 'Aun así, los vecinos bajaron con linternas y convirtieron la avenida oscura en una tertulia improvisada.',
        en: 'Even so, the neighbors came down with flashlights and turned the dark avenue into an improvised gathering.',
        notes: [
          ['Aun así', 'conn', 'C1 connector ("even so" — NO tilde on aun!)'],
          ['tertulia', 'f', 'Lively conversational gathering'],
        ],
      },
      {
        by: 'Narradora',
        es: 'Ojalá las futuras generaciones encuentren todavía rincones donde nadie les pida justificar una hora sin hacer nada.',
        en: 'Hopefully future generations will still find corners where nobody asks them to justify an hour spent doing nothing.',
        notes: [
          ['encuentren', 'subj', 'ojalá + subjunctive'],
          ['sin hacer nada', 'prep', 'Double negative after sin ("without doing anything")'],
        ],
      },
      {
        by: 'Narradora',
        es: 'A fin de cuentas, una ciudad no se mide por sus rascacielos, sino por la manera en que acoge al cansado.',
        en: 'At the end of the day, a city isn’t measured by its skyscrapers, but by how it welcomes the weary.',
        notes: [
          ['A fin de cuentas', 'conn', 'Classic C1 wrap-up connector ("all things considered")'],
        ],
      },
      {
        by: 'Narradora',
        es: '¡Y qué bonita se pone cuando cae la lluvia tibia y el asfalto brilla como un espejo!',
        en: 'And how lovely it gets when the warm rain falls and the asphalt gleams like a mirror!',
        notes: [
          ['qué bonita', 'conn', 'Exclamatory framing'],
        ],
      },
    ],
    vocab: {
      metrópoli: ['la metrópoli', 'f', 'metropolis'],
      toldo: ['el toldo', 'm', 'awning / canopy'],
      banquetas: ['la banqueta', 'f', 'sidewalk (Mexico)'],
      portón: ['el portón', 'm', 'large heavy gate'],
      apagón: ['el apagón', 'm', 'power outage / blackout'],
      tertulia: ['la tertulia', 'f', 'convivial conversation / gathering'],
      rascacielos: ['el rascacielos', 'm', 'skyscraper (unchanged sg./pl.)'],
    },
    quiz: [
      {
        q: '¿Qué modo verbal exige siempre la expresión "como si" en "como si se negara"?',
        opts: ['Subjuntivo imperfecto o pluscuamperfecto', 'Indicativo presente', 'Futuro simple', 'Imperativo de usted'],
        a: 'Subjuntivo imperfecto o pluscuamperfecto',
        why: '"Como si" ("as if") never takes present subjunctive or indicative — always imperfect or pluperfect subjunctive.',
      },
      {
        q: '¿Cuál es la preferencia latinoamericana en "qué tan frágil es"?',
        opts: ['"qué tan + adjetivo" en lugar de "cuán + adjetivo"', 'Solo usar el plural', 'Omitir el adjetivo', 'Usar gerundio'],
        a: '"qué tan + adjetivo" en lugar de "cuán + adjetivo"',
        why: 'Latin American Spanish overwhelmingly says "qué tan + adj" ("how fragile") rather than literary "cuán + adj."',
      },
      {
        q: '¿Por qué "Aun así" no lleva tilde en "aun"?',
        opts: ['Significa "incluso así" (no "todavía")', 'Porque va al inicio de frase', 'Porque es un verbo', 'Porque termina en -n'],
        a: 'Significa "incluso así" (no "todavía")',
        why: '"Aún" carries a tilde only when it means "still/yet"; "aun" (no tilde) means "even."',
      },
    ],
  },
  {
    id: 'voces-del-mercado',
    title: 'Voces del mercado: crónica al alba',
    level: 'C1',
    topic: 'Literary crónica',
    minutes: 4,
    patterns: ['av8', 'av1', 'sb13', 'pp2', 'la9'],
    summary: 'A rhythmic Latin American crónica captures the first hour of a bustling municipal market.',
    cast: { Cronista: ['f', 'Chronicler'], DoñaRosa: ['f', 'Doña Rosa'], Hernán: ['m', 'Hernán'] },
    sentences: [
      {
        by: 'Cronista',
        es: 'Mucho antes de que la ciudad encienda sus pantallas, el mercado ya respira a fuerza de escobas, cajas de madera y pregones.',
        en: 'Long before the city lights up its screens, the market already breathes on brooms, wooden crates, and vendor calls.',
        notes: [
          ['pregones', 'm', 'Melodic street-vendor cries'],
        ],
      },
      {
        by: 'Cronista',
        es: 'Cabe señalar que aquí el trato no obedece a la prisa algorítmica, sino a una memoria compartida por tres generaciones.',
        en: 'It bears noting that here transactions don’t obey algorithmic haste, but a memory shared across three generations.',
        notes: [
          ['Cabe señalar que', 'conn', 'Formal crónica/essay opener'],
        ],
      },
      {
        by: 'DoñaRosa',
        es: 'Acérquese, reina, que hoy el cilantro amaneció perfumado. Por mí no quede: le encimo unas ramitas de hierbabuena.',
        en: 'Come on over, dear — today the cilantro woke up fragrant. Don’t let it be on my account: I’ll toss in a few sprigs of mint.',
        notes: [
          ['le encimo', 'latam', 'Andean/LatAm: encimar / dar la yapa = toss in a little extra for free!'],
          ['Por mí no quede', 'subj', 'Polite idiom meaning "don’t hesitate on my account"'],
        ],
      },
      {
        by: 'Cronista',
        es: 'La destreza con que doña Rosa despacha a cuatro clientes a la vez revela un dominio que ninguna aplicación sabría imitar.',
        en: 'The skill with which Doña Rosa serves four customers at once reveals a mastery no app could imitate.',
        notes: [
          ['con que', 'pron', 'Relative pronoun after preposition (con + que = "with which")'],
        ],
      },
      {
        by: 'Hernán',
        es: 'Mire, usted dirá lo que quiera, pero la papa recién sacada de la tierra sabe distinto según el piso térmico.',
        en: 'Look, say what you will, but a potato fresh from the soil tastes different depending on the elevation zone.',
        notes: [
          ['usted dirá lo que quiera', 'subj', 'Indefinite concessive pairing future + subjunctive'],
          ['la papa', 'latam', 'Universal LatAm word for potato (patata in Spain)'],
        ],
      },
      {
        by: 'Cronista',
        es: 'No se trata simplemente de vender hortalizas; es la puesta en escena de un país entero condensado en un pasillo.',
        en: 'It isn’t merely a matter of selling vegetables; it’s the staging of an entire country distilled into one aisle.',
        notes: [
          ['puesta en escena', 'f', 'Nominalized expression: staging / mise-en-scène'],
        ],
      },
      {
        by: 'DoñaRosa',
        es: '¿Se acuerda de la pandemia? Muchos pensaron que no volveríamos a oír el bullicio del sábado.',
        en: 'Do you remember the pandemic? Many thought we would never hear Saturday’s bustle again.',
        notes: [
          ['el bullicio', 'm', 'lively noise / hubbub'],
        ],
      },
      {
        by: 'Hernán',
        es: 'Y aunque el hecho de que las ventas hayan cambiado nos obligó a adaptarnos, la confianza cara a cara sigue siendo irremplazable.',
        en: 'And although the fact that sales have shifted forced us to adapt, face-to-face trust remains irreplaceable.',
        notes: [
          ['el hecho de que ... hayan cambiado', 'subj', 'Thematic fact clause with present perfect subjunctive'],
        ],
      },
      {
        by: 'Cronista',
        es: 'Si bien los supermercados ofrecen uniformidad impecable, carecen de esa complicidad espontánea que nace del trueque de noticias.',
        en: 'While supermarkets offer spotless uniformity, they lack that spontaneous kinship born from trading news.',
        notes: [
          ['Si bien', 'conn', 'Formal C1 concessive ("although / while") + indicative'],
        ],
      },
      {
        by: 'DoñaRosa',
        es: 'Aquí uno sabe quién se graduó, quién se mudó y a quién le duele la rodilla cuando amenaza lluvia.',
        en: 'Here you know who graduated, who moved, and whose knee aches when rain threatens.',
        notes: [
          ['a quién', 'pron', 'Accented interrogative/indirect pronoun'],
        ],
      },
      {
        by: 'Cronista',
        es: 'En efecto, la economía afectiva precede a la transacción: primero se pregunta por la madre, después por el precio.',
        en: 'Indeed, the economy of affection precedes the transaction: first one asks about the mother, then about the price.',
        notes: [
          ['En efecto', 'conn', 'Formal corroborative marker ("indeed / in fact")'],
        ],
      },
      {
        by: 'Hernán',
        es: 'Por cierto, si me permite el consejo, llévese los aguacates menos maduros para el jueves.',
        en: 'By the way, if I may offer advice, take the less ripe avocados for Thursday.',
        notes: [
          ['aguacates', 'latam', 'MX/CO/CA/Caribbean: aguacate (vs palta in AR/CL/PE/UY!)'],
        ],
      },
      {
        by: 'Cronista',
        es: 'Con su venia, guardo la libreta en el bolso: hay gestos cuya calidez perdería precisión si intentara reducirlos a cifras.',
        en: 'With your leave, I tuck my notebook into my bag: there are gestures whose warmth would lose precision if I tried to reduce them to figures.',
        notes: [
          ['cuya calidez', 'a', 'Literary possessive relative cuyo/cuya'],
        ],
      },
      {
        by: 'DoñaRosa',
        es: '¡Vuelva pronto, mija! Que le rinda la semana.',
        en: 'Come back soon, dear! May your week go smoothly and stretch far.',
        notes: [
          ['mija', 'latam', 'Warm contraction of mi hija across Latin America'],
          ['Que le rinda', 'subj', 'Beloved LatAm blessing ("May your time/effort bear fruit")'],
        ],
      },
      {
        by: 'Cronista',
        es: 'Al salir hacia el sol de las nueve, el aire huele todavía a tierra húmeda, naranja agria y pertenencia.',
        en: 'Stepping back out into the nine-o’clock sun, the air still smells of damp earth, bitter orange, and belonging.',
        notes: [
          ['pertenencia', 'f', 'sense of belonging'],
        ],
      },
      {
        by: 'Cronista',
        es: 'Y es entonces cuando uno confirma que no solo se compra el almuerzo: se compra, siquiera por un instante, la certeza de pertenecer.',
        en: 'And that is when one confirms you aren’t only buying lunch: you’re buying, if only for a moment, the certainty of belonging.',
        notes: [
          ['certeza', 'f', 'certainty'],
        ],
      },
    ],
    vocab: {
      pregones: ['el pregón', 'm', 'vendor’s sung street call'],
      yapa: ['la yapa', 'f', 'free little extra from a vendor (Andes)'],
      bullicio: ['el bullicio', 'm', 'lively clamor / bustle'],
      hortalizas: ['la hortaliza', 'f', 'vegetable / produce'],
      aguacates: ['el aguacate', 'm', 'avocado (palta in Southern Cone/PE)'],
      pertenencia: ['la pertenencia', 'f', 'belonging'],
    },
    quiz: [
      {
        q: '¿Qué contraste regional existe para "el aguacate" en América Latina?',
        opts: ['aguacate (MX/CO/Caribe) vs. palta (AR/CL/PE/UY)', 'papa vs. patata', 'jugo vs. zumo', 'camión vs. bondi'],
        a: 'aguacate (MX/CO/Caribe) vs. palta (AR/CL/PE/UY)',
        why: 'Mexico, Central America, Colombia, and the Caribbean say aguacate; the Southern Cone and Peru say palta.',
      },
      {
        q: '¿Qué expresa "Que le rinda la semana"?',
        opts: ['Un deseo afectuoso de que el tiempo y esfuerzo le alcancen bien', 'Una queja por el cansancio', 'Una pregunta sobre la hora', 'Una orden estricta'],
        a: 'Un deseo afectuoso de que el tiempo y esfuerzo le alcancen bien',
        why: 'The verb rendir in this warm subjunctive wish means "to stretch well / be productive and rewarding."',
      },
      {
        q: '¿Qué función cumple "Si bien" en "Si bien los supermercados ofrecen uniformidad..., carecen de..."?',
        opts: ['Concesión formal equivalente a "aunque"', 'Condición imposible', 'Secuencia temporal', 'Negación absoluta'],
        a: 'Concesión formal equivalente a "aunque"',
        why: '"Si bien" is an elevated C1 concessive connector followed by the indicative.',
      },
    ],
  },
  /* ---------- C2 (3 stories) ---------- */
  {
    id: 'arte-del-diminutivo',
    title: 'La cortesía secreta del diminutivo',
    level: 'C2',
    topic: 'Pragmatics & C2 nuance',
    minutes: 5,
    patterns: ['dim1', 'dim2', 'av11', 'av12', 'la3'],
    summary: 'An essayistic dialogue unpacking how -ito and -azo quietly regulate intimacy, tact, and power.',
    cast: { Elena: ['f', 'Elena (linguist)'], Marcos: ['m', 'Marcos (editor)'] },
    sentences: [
      {
        by: 'Elena',
        es: 'Quien aprende español suele creer que el diminutivo se limita a reducir el tamaño físico de los objetos; nada más lejos de la realidad.',
        en: 'Whoever learns Spanish usually assumes the diminutive merely shrinks the physical size of objects; nothing could be further from the truth.',
        notes: [
          ['Quien aprende', 'pron', 'Generic relative pronoun'],
        ],
      },
      {
        by: 'Marcos',
        es: 'En efecto. Cuando alguien te pide «un cafecito», «un favorcito» o «un momentico», en realidad está modulando la distancia social.',
        en: 'Indeed. When someone asks you for "a little coffee," "a tiny favor," or "just a sec," they are really modulating social distance.',
        notes: [
          ['momentico', 'latam', '-ico after stems ending in -t (CO, CR, CU, VE)'],
        ],
      },
      {
        by: 'Elena',
        es: 'Exactamente: funciona como un amortiguador pragmático. Atenuar una petición mediante «-ito» disipa cualquier atisbo de imposición.',
        en: 'Exactly: it acts as a pragmatic shock absorber. Softening a request through "-ito" dissolves any hint of imposition.',
        notes: [
          ['Atenuar', 'vend', 'C2 register verb: to attenuate / soften (cf. suavizar)'],
          ['atisbo', 'm', 'subtle trace / hint'],
        ],
      },
      {
        by: 'Marcos',
        es: 'Diríase que, en buena parte de América Latina, la franqueza desnuda corre el riesgo de percibirse como aspereza.',
        en: 'One might say that, across much of Latin America, unvarnished bluntness runs the risk of being perceived as harshness.',
        notes: [
          ['Diríase que', 'v2', 'High-literary enclitic se on conditional ("one might say")'],
          ['aspereza', 'f', 'roughness / abrasiveness'],
        ],
      },
      {
        by: 'Elena',
        es: 'No obstante, convendría distinguir entre la ternura genuina y la ironía velada que también alberga ese sufijo.',
        en: 'Nevertheless, one ought to distinguish between genuine tenderness and the veiled irony that the very same suffix can harbor.',
        notes: [
          ['convendría', 'v2', 'Hedged conditional recommendation (C2 diplomacy)'],
          ['alberga', 'v2', 'albergar = literary "to harbor / house"'],
        ],
      },
      {
        by: 'Marcos',
        es: 'Ah, claro: no es lo mismo decir «es un problemón» que susurrar «tenemos un problemita», cuando en verdad arde la casa.',
        en: 'Ah, right: saying "it’s a huge problem" isn’t the same as whispering "we have a little problem" when the house is actually on fire.',
        notes: [
          ['problemón', 'm', 'Augmentative -ón magnifies alarm'],
          ['problemita', 'm', 'Understated diminutive carries ironic tension!'],
        ],
      },
      {
        by: 'Elena',
        es: 'Y en el extremo opuesto, «ahorita» merece capítulo aparte: su elasticidad temporal desconcierta hasta a hablantes de otras latitudes.',
        en: 'And at the opposite end, "ahorita" deserves its own chapter: its temporal elasticity baffles even speakers from other regions.',
        notes: [
          ['ahorita', 'latam', 'Can mean "right now," "in an hour," "later today," or "never"!'],
        ],
      },
      {
        by: 'Marcos',
        es: 'Dime si no: puede significar «en este segundo», «más tarde» o, en ciertos contextos delicados, una negativa diplomática.',
        en: 'Tell me about it: it can mean "this very second," "later on," or, in certain delicate contexts, a diplomatic refusal.',
        notes: [
          ['negativa', 'f', 'Noun: refusal / decline'],
        ],
      },
      {
        by: 'Elena',
        es: 'Por su parte, los aumentativos y despectivos — «golazo», «peliculón», «tienducha» — despliegan un abanico afectivo igual de fértil.',
        en: 'For their part, augmentatives and pejoratives — "golazo," "peliculón," "tienducha" — unfold an equally fertile affective spectrum.',
        notes: [
          ['tienducha', 'f', 'Pejorative -ucho implies shabby/run-down'],
          ['abanico', 'm', 'figurative spectrum / range (lit. hand fan)'],
        ],
      },
      {
        by: 'Marcos',
        es: 'Llama la atención, además, que las traducciones literales al inglés («little» o «tiny») suelen traicionar el matiz original.',
        en: 'It is also striking that literal English translations ("little" or "tiny") tend to betray the original nuance.',
        notes: [
          ['matiz', 'm', 'el matiz (masculine nuance — plural los matices!)'],
        ],
      },
      {
        by: 'Elena',
        es: 'Así es. No se trata de pequeñez, sino de calidez, cortesía o resguardo emocional; traducirlo exige oír el subtexto.',
        en: 'Quite so. It isn’t a matter of smallness, but of warmth, tact, or emotional shelter; translating it requires hearing the subtext.',
        notes: [
          ['resguardo', 'm', 'shelter / safeguard'],
        ],
      },
      {
        by: 'Marcos',
        es: 'Dicho de otro modo, donde la sintaxis aparenta simetría, la morfología cotidiana introduce una diplomacia invisible.',
        en: 'Put another way, where syntax appears symmetrical, everyday morphology introduces an invisible diplomacy.',
        notes: [
          ['Dicho de otro modo', 'conn', 'C2 hedging/reformulation marker'],
        ],
      },
      {
        by: 'Elena',
        es: 'Tal vez sea esa precisión afectiva lo que convierte al español hablado en una escuela perpetua de escucha.',
        en: 'Perhaps it is that emotional precision that turns spoken Spanish into a perpetual school of listening.',
        notes: [
          ['Tal vez sea', 'subj', 'tal vez + subjunctive softens an interpretive claim'],
        ],
      },
      {
        by: 'Marcos',
        es: 'Bueno, Elena, ya que invocamos esa diplomacia: ¿nos servimos un último tintico antes de retomar la edición?',
        en: 'Well, Elena, since we’ve invoked that diplomacy: shall we pour ourselves one last little black coffee before resuming the edit?',
        notes: [
          ['tintico', 'latam', 'Playful callback to the Colombian pragmatic diminutive!'],
        ],
      },
      {
        by: 'Elena',
        es: '¡Cómo no! Un descansito de cinco minuticos — y que conste que hoy lo digo sin ironía.',
        en: 'Of course! A quick five-minute little break — and for the record, today I mean it without irony.',
        notes: [
          ['que conste que', 'subj', 'C2 fixed phrase ("let it be on the record that...")'],
        ],
      },
    ],
    vocab: {
      amortiguador: ['el amortiguador', 'm', 'shock absorber / buffer'],
      atisbo: ['el atisbo', 'm', 'faint trace / hint'],
      aspereza: ['la aspereza', 'f', 'harshness / abrasiveness'],
      matiz: ['el matiz', 'm', 'nuance / shade of meaning'],
      resguardo: ['el resguardo', 'm', 'shelter / protection'],
      subtexto: ['el subtexto', 'm', 'subtext'],
    },
    quiz: [
      {
        q: '¿Qué función pragmática principal atribuye Elena al diminutivo "-ito"?',
        opts: ['Atenuar la imposición y modular la cercanía social', 'Indicar siempre medidas en centímetros', 'Sustituir al verbo principal', 'Expresar únicamente desprecio'],
        a: 'Atenuar la imposición y modular la cercanía social',
        why: 'She calls it "un amortiguador pragmático" that softens requests and expresses warmth or irony.',
      },
      {
        q: '¿Qué matiz aporta el sufijo "-ucha" en "tienducha"?',
        opts: ['Despectivo (aspecto pobre o descuidado)', 'Afectivo infantil', 'Aumentativo elogioso', 'Diminutivo formal'],
        a: 'Despectivo (aspecto pobre o descuidado)',
        why: '-ucho/-ucha is a pejorative suffix suggesting shabby or inferior quality.',
      },
      {
        q: '¿Qué significa la construcción literaria "Diríase que..."?',
        opts: ['Se podría decir que / cabría afirmar que', 'Dilo tú mismo ahora', 'Se dijo ayer', 'No digas nada'],
        a: 'Se podría decir que / cabría afirmar que',
        why: 'Enclitic "se" on the conditional ("Diríase") is an elevated literary hedge meaning "one might say."',
      },
    ],
  },
  {
    id: 'traducir-la-memoria',
    title: 'Sobre traducir la memoria',
    level: 'C2',
    topic: 'Literary prose & rare mood',
    minutes: 5,
    patterns: ['sb14', 'av11', 'av12', 'ar4', 'av5'],
    summary: 'A luminous meditation on why languages preserve different angles of the same childhood.',
    cast: { Ensayista: ['m', 'Essayist'] },
    sentences: [
      {
        by: 'Ensayista',
        es: 'Toda lengua guarda, bajo la superficie de su léxico, una manera irrepetible de recortar el recuerdo.',
        en: 'Every language keeps, beneath the surface of its lexicon, an unrepeatable way of framing memory.',
        notes: [
          ['irrepetible', 'm', 'Literary adjective: unrepeatable'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'No es idéntico «extrañar» — palabra cargada de intemperie — a «echar de menos», ni tampoco equivale del todo a «añorar».',
        en: '"Extrañar" — a word freighted with exposure — is not identical to "echar de menos," nor does it wholly equal "añorar."',
        notes: [
          ['extrañar ... añorar', 'latam', 'C2 synonym shades: extrañar (pan-LatAm daily warmth) vs añorar (wistful longing)'],
          ['intemperie', 'f', 'Open weather / exposure to the elements'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'A donde fueres, haz lo que vieres, reza el refrán antiguo que todavía conserva el fósil del futuro de subjuntivo.',
        en: 'Wherever you may go, do what you may see, goes the old proverb that still preserves the fossil of the future subjunctive.',
        notes: [
          ['fueres ... vieres', 'subj', 'Rare C2 future subjunctive (survives in proverbs and legal Spanish!)'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'Si bien en la conversación contemporánea lo sustituye el presente, reconocerlo nos devuelve el espesor histórico del idioma.',
        en: 'While contemporary speech replaces it with the present, recognizing it restores the historical depth of the language.',
        notes: [
          ['el espesor', 'm', 'thickness / depth (figurative)'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'Lo inquietante de traducir una carta familiar no radica en el vocabulario técnico, sino en los silencios que el original da por sentados.',
        en: 'What is unsettling about translating a family letter lies not in technical vocabulary, but in the silences the original takes for granted.',
        notes: [
          ['Lo inquietante', 'a', 'Neuter lo turns adjective into abstract literary subject'],
          ['da por sentados', 'v2', 'dar por sentado = to take for granted'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'Salga lo que saliere en la primera versión, el traductor sabe que ningún diccionario alcanza a pesar el temblor de una vocal.',
        en: 'Come what may in the first draft, the translator knows no dictionary can weigh the tremor of a vowel.',
        notes: [
          ['Salga lo que saliere', 'subj', 'Subjunctive reduplication + archaic future subjunctive!'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'Digamos que, al verter un poema de una orilla a otra, algo se extravía inexorablemente y algo insospechado nace.',
        en: 'Let us say that, upon pouring a poem from one shore to another, something is inexorably lost and something unexpected is born.',
        notes: [
          ['verter', 'vend', 'verter = to pour / render (literary verb for translate)'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'Se diría que recordar en dos idiomas equivale a habitar una casa cuyas ventanas dan a estaciones opuestas.',
        en: 'One would say that remembering in two languages equals inhabiting a house whose windows open onto opposite seasons.',
        notes: [
          ['Se diría que', 'v2', 'Impersonal hedged observation'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'Fue precisamente la cadencia del imperfecto — esa luz dilatada que no acaba de extinguirse — lo que me hizo amar la prosa hispanoamericana.',
        en: 'It was precisely the cadence of the imperfect — that lingering light that never quite goes out — that made me love Spanish-American prose.',
        notes: [
          ['Fue ... lo que', 'a', 'Cleft sentence showcasing the rhythmic nucleus'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'Donde el pretérito traza una frontera nítida, el imperfecto suspende el instante y lo vuelve morada.',
        en: 'Where the preterite draws a crisp border, the imperfect suspends the instant and turns it into a dwelling.',
        notes: [
          ['morada', 'f', 'Literary register: dwelling / abode'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'Sea como fuere, quien escribe entre lenguas aprende a desconfiar de las equivalencias apresuradas.',
        en: 'Be that as it may, whoever writes between languages learns to distrust hasty equivalences.',
        notes: [
          ['Sea como fuere', 'subj', 'Classic C2 fixed idiom preserving future subjunctive fuere!'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'No pretendo sostener que lo intraducible resulte inaccesible; antes bien, invito a leerlo como una invitación a la demora.',
        en: 'I do not claim that the untranslatable proves inaccessible; rather, I invite reading it as an invitation to linger.',
        notes: [
          ['antes bien', 'conn', 'Elevated literary corrective ("rather / on the contrary")'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'Pase lo que pase, cada palabra ajena nos obliga a afinar el oído para advertir lo que en la propia dábamos por obvio.',
        en: 'No matter what happens, every foreign word forces us to sharpen our ear to notice what we took for obvious in our own.',
        notes: [
          ['Pase lo que pase', 'subj', 'Subjunctive reduplication ("come what may / whatever happens")'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'Acaso traducir no consista en sustituir un signo por otro, sino en tender un puente frágil sin borrar la distancia del agua.',
        en: 'Perhaps translating consists not in substituting one sign for another, but in stringing a fragile bridge without erasing the width of the water.',
        notes: [
          ['Acaso ... consista', 'subj', 'Literary acaso ("perhaps") + subjunctive'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'Haya o no certeza plena, nos basta la música residual que persiste una vez cerrada la página.',
        en: 'Whether or not full certainty exists, the residual music that lingers once the page is closed suffices us.',
        notes: [
          ['Haya o no', 'subj', 'Paired subjunctive ("whether there be... or not")'],
        ],
      },
      {
        by: 'Ensayista',
        es: 'Allí, en esa penumbra compartida entre dos voces, la memoria descubre finalmente su acento más fiel.',
        en: 'There, in that shared twilight between two voices, memory finally discovers its truest accent.',
        notes: [
          ['penumbra', 'f', 'soft half-light / twilight'],
        ],
      },
    ],
    vocab: {
      intemperie: ['la intemperie', 'f', 'open air / exposure to elements'],
      espesor: ['el espesor', 'm', 'density / historical depth'],
      verter: ['verter', '', 'to pour / render into another language'],
      morada: ['la morada', 'f', 'dwelling / abode (literary)'],
      demora: ['la demora', 'f', 'delay / lingering'],
      penumbra: ['la penumbra', 'f', 'half-light / soft shadow'],
    },
    quiz: [
      {
        q: '¿Qué tiempo verbal fósil aparece en "A donde fueres, haz lo que vieres" y "Sea como fuere"?',
        opts: ['El futuro de subjuntivo', 'El pretérito anterior', 'El condicional simple', 'El imperativo negativo'],
        a: 'El futuro de subjuntivo',
        why: 'The future subjunctive (fueres, vieres, fuere, saliere) has vanished from daily speech but survives in proverbs, law, and C2 prose.',
      },
      {
        q: '¿Qué matiz aporta el conector literario "antes bien"?',
        opts: ['Corrección elegante ("más bien / por el contrario")', 'Conclusión rápida ("en fin")', 'Duda casual ("a lo mejor")', 'Secuencia cronológica ("después")'],
        a: 'Corrección elegante ("más bien / por el contrario")',
        why: '"Antes bien" is a high-register literary replacement connector meaning "rather / on the contrary."',
      },
      {
        q: '¿Cómo describe el ensayista el efecto del imperfecto frente al pretérito?',
        opts: ['El pretérito traza frontera; el imperfecto suspende el instante', 'Ambos expresan órdenes', 'El imperfecto es solo para el futuro', 'El pretérito es más suave que el imperfecto'],
        a: 'El pretérito traza frontera; el imperfecto suspende el instante',
        why: 'He writes: "Donde el pretérito traza una frontera nítida, el imperfecto suspende el instante y lo vuelve morada."',
      },
    ],
  },
  {
    id: 'dos-maneras-del-rio',
    title: 'Dos maneras de recordar un río',
    level: 'C2',
    topic: 'High-register dialogue',
    minutes: 5,
    patterns: ['sb14', 'sb12', 'av8', 'av11', 'av12'],
    summary: 'Two siblings revisit a drought-altered river in northern Argentina and debate memory vs truth.',
    cast: { Clara: ['f', 'Clara'], Agustín: ['m', 'Agustín'] },
    sentences: [
      {
        by: 'Clara',
        es: 'Quien no haya visto este cauce en enero difícilmente concebirá que alguna vez nos llegara el agua hasta la cintura.',
        en: 'Whoever has not seen this riverbed in January will hardly conceive that the water once reached our waists.',
        notes: [
          ['Quien no haya visto', 'subj', 'Indefinite relative clause + present perfect subjunctive'],
          ['nos llegara', 'subj', 'Imperfect subjunctive following negated possibility concebirá'],
        ],
      },
      {
        by: 'Agustín',
        es: 'Y sin embargo, me temo que la memoria nos esté jugando una mala pasada: tal vez el río nunca fuera tan ancho como lo evocamos.',
        en: 'And yet I fear memory is playing a trick on us: perhaps the river was never as wide as we recall it.',
        notes: [
          ['tal vez ... fuera', 'subj', 'Literary imperfect subjunctive expresses distant past uncertainty'],
        ],
      },
      {
        by: 'Clara',
        es: 'Discrepo, Agustín. Consta en las fotografías del abuelo que en verano la crecida cubría hasta el puente viejo.',
        en: 'I differ, Agustín. It is recorded in Grandpa’s photographs that in summer the surge covered even the old bridge.',
        notes: [
          ['Consta en', 'v2', 'constar en = to be documented/on record in'],
          ['crecida', 'f', 'river flood / surge'],
        ],
      },
      {
        by: 'Agustín',
        es: 'Aun admitiendo esa evidencia, no deja de sorprenderme cuán selectiva resulta la nostalgia al depurar el paisaje.',
        en: 'Even granting that evidence, it never ceases to surprise me how selective nostalgia proves when refining a landscape.',
        notes: [
          ['Aun admitiendo', 'vend', 'Concessive gerund ("even granting...") — valid adverbial use!'],
        ],
      },
      {
        by: 'Clara',
        es: 'Tú lo llamas nostalgia; yo preferiría nombrarlo lealtad hacia un lugar que hoy pide a gritos ser escuchado.',
        en: 'You call it nostalgia; I would prefer to name it loyalty toward a place crying out to be heard today.',
        notes: [
          ['preferiría', 'v2', 'C2 diplomatic hedge via conditional'],
        ],
      },
      {
        by: 'Agustín',
        es: 'Me corrijo entonces: lejos de menospreciar tu recuerdo, procuro que la idealización no nos impida medir la sequía real.',
        en: 'I stand corrected then: far from dismissing your memory, I try to keep idealization from blocking us from measuring the real drought.',
        notes: [
          ['Me corrijo', 'pron', 'Diplomatic self-revision'],
          ['no nos impida', 'subj', 'impedir que + subjunctive'],
        ],
      },
      {
        by: 'Clara',
        es: 'Si las autoridades hubieran tomado medidas cuando los primeros informes advirtieron el descenso, hoy no hablaríamos de piedra seca.',
        en: 'If authorities had acted when the first reports warned of the drop, today we wouldn’t be speaking of dry stone.',
        notes: [
          ['hubieran tomado ... no hablaríamos', 'subj', 'Mixed counterfactual: past cause (hubieran tomado) → present result (hablaríamos)!'],
        ],
      },
      {
        by: 'Agustín',
        es: 'Desde luego. Conviene reconocer que la indolencia rara vez procede de una sola voluntad; suele ser una suma de postergaciones.',
        en: 'Certainly. It’s worth recognizing that indifference rarely stems from a single will; it tends to be a sum of postponements.',
        notes: [
          ['postergaciones', 'f', 'postponements (LatAm prefers postergar over aplazar)'],
        ],
      },
      {
        by: 'Clara',
        es: 'Ojalá las lluvias de marzo sean benevolentes. Fuera cual fuere el pronóstico, la gente del valle no piensa resignarse.',
        en: 'May the March rains be generous. Whatever the forecast may be, the valley’s people have no intention of giving up.',
        notes: [
          ['Fuera cual fuere', 'subj', 'Elevated C2 reduplication fusing imperfect & future subjunctive!'],
        ],
      },
      {
        by: 'Agustín',
        es: 'Mira el sauce de la orilla: se diría derrotado y, no obstante, ya despunta un brote verde junto a la corteza.',
        en: 'Look at the willow on the bank: one would call it defeated, and yet a green shoot already breaks beside the bark.',
        notes: [
          ['sauce', 'm', 'el sauce (willow tree)'],
          ['despunta', 'v2', 'despuntar = literary "to emerge / sprout at the tip"'],
        ],
      },
      {
        by: 'Clara',
        es: 'Quizá las dos maneras de recordar se necesiten mutuamente: la que exige cifras exactas y la que custodia el asombro.',
        en: 'Perhaps both ways of remembering need each other: the one demanding exact figures and the one guarding wonder.',
        notes: [
          ['se necesiten', 'subj', 'quizá + subjunctive (reciprocal se)'],
          ['custodia', 'v2', 'custodiar = to safeguard / watch over'],
        ],
      },
      {
        by: 'Agustín',
        es: 'Qué bien expresado. Sin la primera, nos extraviamos en el mito; sin la segunda, olvidamos por qué valía la pena salvar el río.',
        en: 'Well put. Without the first, we lose our way in myth; without the second, we forget why the river was worth saving.',
        notes: [
          ['valía la pena', 'v2', 'Imperfect captures enduring past worth'],
        ],
      },
      {
        by: 'Clara',
        es: '¿Sabes? Por un instante creí que discutíamos sin ponernos de acuerdo, cuando en el fondo estábamos remando hacia el mismo lado.',
        en: 'You know? For a moment I thought we were arguing without agreeing, when underneath we were rowing the same way.',
        notes: [
          ['en el fondo', 'conn', 'idiomatic nuance marker ("deep down / underneath")'],
        ],
      },
      {
        by: 'Agustín',
        es: 'Hagamos una promesa sencilla: volvamos dentro de un año, traigamos libreta y cámara, y dejemos que el agua — o la sed — hable por sí misma.',
        en: 'Let’s make a simple promise: let’s return in a year, bring notebook and camera, and let the water — or the thirst — speak for itself.',
        notes: [
          ['volvamos', 'subj', 'nosotros command ("let’s return")'],
          ['por sí misma', 'pron', 'Reflexive prepositional sí + misma = "for itself"'],
        ],
      },
      {
        by: 'Clara',
        es: 'Hecho. Venga lo que viniere, este cauce seguirá teniendo quienes lo nombren.',
        en: 'Done. Come what may, this riverbed will keep having those who name it.',
        notes: [
          ['Venga lo que viniere', 'subj', 'Rare C2 future subjunctive reduplication ("come what may")'],
        ],
      },
      {
        by: 'Agustín',
        es: 'Y mientras haya voz que lo nombre, no habrá desaparecido del todo.',
        en: 'And as long as there is a voice to name it, it will not have vanished altogether.',
        notes: [
          ['mientras haya', 'subj', 'Subjunctive after mientras for open/contingent duration'],
          ['habrá desaparecido', 'v2', 'Future perfect projecting into future memory'],
        ],
      },
    ],
    vocab: {
      cauce: ['el cauce', 'm', 'riverbed / channel'],
      crecida: ['la crecida', 'f', 'river flood / surge'],
      sequía: ['la sequía', 'f', 'drought'],
      indolencia: ['la indolencia', 'f', 'apathy / inertia'],
      postergaciones: ['la postergación', 'f', 'postponement (LatAm)'],
      sauce: ['el sauce', 'm', 'willow tree'],
      corteza: ['la corteza', 'f', 'bark'],
    },
    quiz: [
      {
        q: '¿Qué estructura temporal aparece en "Si las autoridades hubieran tomado medidas..., hoy no hablaríamos"?',
        opts: ['Condicional mixto (causa pasada → efecto presente)', 'Condicional real de futuro', 'Acción habitual del pasado', 'Oración temporal simple'],
        a: 'Condicional mixto (causa pasada → efecto presente)',
        why: 'Mixed counterfactuals combine pluperfect subjunctive (past action) with simple conditional (present consequence).',
      },
      {
        q: '¿Qué expresan las fórmulas "Fuera cual fuere" y "Venga lo que viniere"?',
        opts: ['Concesión universal en registro muy elevado (C2)', 'Una duda sobre el clima de ayer', 'Un mandato coloquial de tú', 'Una comparación de tamaño'],
        a: 'Concesión universal en registro muy elevado (C2)',
        why: 'These literary reduplications preserve the archaic future subjunctive to mean "whatever it may be / come what may."',
      },
      {
        q: '¿En qué coinciden Clara y Agustín al final del diálogo?',
        opts: ['Hacen falta tanto los datos exactos como el cariño que custodia el recuerdo', 'Los ríos no cambian nunca', 'La nostalgia siempre engaña y debe evitarse', 'No volverán al valle'],
        a: 'Hacen falta tanto los datos exactos como el cariño que custodia el recuerdo',
        why: 'They conclude both exact evidence and emotional wonder are needed to protect the river.',
      },
    ],
  },
];
