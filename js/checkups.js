/* Data bank for empirical offline testing & fluency training — Camino Español (Latin American Spanish, A1–C2):
   - CTEST_PASSAGES: 18 unseen Latin American Spanish passages (3 per CEFR A1–C2) for authentic C-Tests (20 gaps each).
   - EIT_BANK: 42 unseen Spanish sentences across 7 Pienemann/SLA Spanish acquisition stages (3 Form A + 3 Form B per stage).
   - BEND_STAGE: maps every BENDS family in js/sentences.js to stage 1–7.
   - FLUENCY_PROMPTS: 18 everyday 4/3/2 speaking/writing prompts (3 per CEFR A1–C2).
   - NATIVE_AUDIO_LINKS: curated Latin American Spanish listening & reading resources by level. */

const CTEST_PASSAGES = [
  /* ---------- A1 (3 passages) ---------- */
  {
    id: 'ct_a1_1', level: 'A1', title: 'Sábado en la mañana', topic: 'Weekend routine',
    skip: ['sábado', 'café', 'Sofía', 'parque', 'Ciudad'],
    text: 'Los sábados duermo un poco más y preparo un café muy rico en mi cocina. Después camino hasta la panadería de la esquina y compro pan fresco y frutas para el desayuno. Mi amiga llega a las diez de la mañana y trae jugo de naranja para todos. Nos sentamos juntos en la mesa pequeña, comemos despacio y platicamos sobre toda la semana. Luego salimos a caminar por el parque tranquilo que está cerca de nuestra casa. Allí brilla mucho el sol y muchos niños juegan alegres con sus perros.',
  },
  {
    id: 'ct_a1_2', level: 'A1', title: 'En el mercado', topic: 'Shopping',
    skip: ['mercado', 'pesos', 'Marta', 'caja'],
    text: 'Esta tarde necesito comprar verduras frescas, arroz y huevos para preparar la cena en casa. Tomo mi bolsa grande y camino rápido dos cuadras hacia el mercado del barrio. Busco primero tomates rojos, papas, cebollas y un aguacate maduro para hacer una salsa. Después encuentro queso blanco y una botella de agua fría al final del pasillo. La fila para pagar está un poco larga hoy, pero la señora trabaja muy rápido y siempre sonríe. Al llegar preparo una sopa caliente con tortillas para toda mi familia.',
  },
  {
    id: 'ct_a1_3', level: 'A1', title: 'Mi apartamento nuevo', topic: 'Home',
    skip: ['Bogotá', 'sofá', 'balcón', 'Diego'],
    text: 'Desde hace un mes vivo en un apartamento luminoso en el cuarto piso del edificio. Tiene una sala amplia, una cocina limpia y un dormitorio cómodo con una ventana grande. Junto a la ventana está mi escritorio de madera y encima siempre tengo mi computadora y un libro. Por las noches prendo la lámpara pequeña y escucho música tranquila mientras leo un rato. Mis vecinos son muy amables y me saludan siempre cuando me encuentran en el ascensor. Por eso me siento feliz y muy cómodo en mi nuevo hogar.',
  },

  /* ---------- A2 (3 passages) ---------- */
  {
    id: 'ct_a2_1', level: 'A2', title: 'Perdí el autobús', topic: 'Travel',
    skip: ['Guadalajara', 'lunes', 'chofer', 'boleto'],
    text: 'Ayer tenía que salir temprano para llegar puntual a mi cita en el centro de la ciudad. Como mi alarma no sonó a tiempo, salí de casa corriendo casi veinte minutos tarde. En la esquina tuve que esperar mucho en el semáforo rojo y vi pasar el autobús lleno de gente. Cuando finalmente llegué a la estación, el siguiente tren acababa de cerrar sus puertas. Por suerte había otro servicio media hora después y no tuve que cancelar la reunión importante. Mientras esperaba aproveché para tomar un café caliente y leer las noticias en el celular.',
  },
  {
    id: 'ct_a2_2', level: 'A2', title: 'En la clínica', topic: 'Health',
    skip: ['doctor', 'martes', 'farmacia', 'Carlos'],
    text: 'El martes por la mañana me desperté con dolor de cabeza y un poco de fiebre. Por eso llamé de inmediato al consultorio y conseguí una cita para las once del día. En la sala de espera solo aguardé quince minutos hasta que la enfermera dijo mi nombre. El médico me revisó con mucha calma y me explicó que tenía un resfriado común. Me recetó unas pastillas suaves y me recomendó descansar bien y tomar bastante agua tibia con limón. Después de tres días en casa me sentí mucho mejor y volví al trabajo.',
  },
  {
    id: 'ct_a2_3', level: 'A2', title: 'Cumpleaños en el patio', topic: 'Celebration',
    skip: ['julio', 'abuela', 'Andrés', 'música'],
    text: 'El fin de semana pasado celebramos el cumpleaños de mi hermana menor en el patio de mis padres. Desde temprano todos los amigos ayudaron a mover las mesas y colgar luces de colores entre los árboles. Mi papá preparó carne asada con verduras mientras mi mamá hacía una ensalada fresca de aguacate y limón. Al atardecer empezó a llover un poco, así que nos refugiamos todos juntos debajo del techo. Allí seguimos riéndonos durante horas, recordando viajes antiguos y bailando canciones viejas hasta muy tarde. Nadie quería irse antes de probar un pedazo grande de pastel.',
  },

  /* ---------- B1 (3 passages) ---------- */
  {
    id: 'ct_b1_1', level: 'B1', title: 'Trabajar desde casa', topic: 'Work',
    skip: ['oficina', 'equipo', 'correo', 'internet'],
    text: 'Cada vez más personas en América Latina trabajan algunos días de la semana desde sus propios hogares. De esa manera ahorran mucho tiempo en el tráfico diario y pueden organizar sus tareas con mayor libertad. Sin embargo, muchos empleados extrañan conversar en persona con sus compañeros durante la pausa del almuerzo. Cuando surge un problema urgente, una charla breve cara a cara suele resolverlo más rápido que veinte correos seguidos. Por eso varias empresas prefieren ahora un horario híbrido que combina las ventajas de ambos mundos. Así se mantiene el buen ambiente del grupo y la gente trabaja más contenta.',
  },
  {
    id: 'ct_b1_2', level: 'B1', title: 'Aprender hablando', topic: 'Learning',
    skip: ['español', 'podcast', 'cuaderno', 'reglas'],
    text: 'Quien quiere dominar un idioma extranjero de verdad necesita practicarlo siempre en situaciones reales de la vida diaria. Al principio muchos estudiantes dedican horas enteras a memorizar listas largas, pero les da pena cometer errores al hablar. Sin embargo, la experiencia demuestra que hablar en voz alta y escribir frases propias fija las palabras mucho mejor en la memoria. Apenas veinte minutos diarios de lectura atenta o conversación con un amigo rinden más que estudiar solo el domingo. Lo esencial es avanzar con constancia, disfrutar el proceso y no tener miedo de equivocarse.',
  },
  {
    id: 'ct_b1_3', level: 'B1', title: 'Ciudades en bicicleta', topic: 'Environment',
    skip: ['ciclovía', 'Medellín', 'Santiago', 'parques'],
    text: 'En varias capitales latinoamericanas crece el interés por mejorar el aire y crear calles más seguras para los ciclistas. En lugar de ampliar siempre las avenidas para los carros, los urbanistas convierten antiguos estacionamientos en parques verdes y ciclovías protegidas. Al comienzo algunos comerciantes temían perder clientes si disminuían los lugares para estacionar frente a sus tiendas. Pero pocos meses después descubrieron que las calles tranquilas sin tanto ruido atraen a muchas más familias y peatones. Cuando además el transporte público funciona con puntualidad, miles de ciudadanos prefieren dejar el auto guardado.',
  },

  /* ---------- B2 (3 passages) ---------- */
  {
    id: 'ct_b2_1', level: 'B2', title: 'La atención fragmentada', topic: 'Society',
    skip: ['celular', 'estudios', 'pantalla', 'redes'],
    text: 'La disponibilidad constante que ofrecen los teléfonos inteligentes está transformando profundamente nuestra capacidad de concentración sostenida. Apenas alguien logra sumergirse en una lectura exigente, una simple notificación interrumpe el hilo del pensamiento y obliga a empezar de nuevo. Incluso cuando no miramos la pantalla de inmediato, saber que esperan mensajes consume una parte valiosa de nuestra energía mental. Diversos psicólogos señalan que alejar el dispositivo durante las horas de estudio mejora de forma notable el rendimiento intelectual. Quienes establecen horarios claros para las redes sociales no solo ganan productividad, sino también una serenidad cada vez más escasa.',
  },
  {
    id: 'ct_b2_2', level: 'B2', title: 'Viajar sin prisa', topic: 'Mobility',
    skip: ['avión', 'Cordillera', 'turismo', 'hotel'],
    text: 'Aunque volar sigue siendo la opción más rápida para cruzar grandes distancias en nuestro continente, muchos viajeros redescubren el encanto del recorrido lento. Al desplazarse por carretera o tren regional se perciben cambios sutiles en el paisaje, el acento local y las costumbres de cada pueblo. Frente al turismo masivo que reduce las ciudades a simples fotografías rápidas, la permanencia prolongada permite entablar vínculos auténticos con quienes habitan el lugar. Sin embargo, los gobiernos locales enfrentan retos considerables para equilibrar los ingresos económicos con la protección del entorno natural y cultural. Sin planificación responsable, incluso los destinos más valiosos pueden perder su esencia en pocas décadas.',
  },
  {
    id: 'ct_b2_3', level: 'B2', title: 'Solidaridad en el barrio', topic: 'Community',
    skip: ['barrio', 'vecinos', 'biblioteca', 'cultura'],
    text: 'En innumerables comunidades urbanas y rurales, la vida cotidiana se sostiene gracias al trabajo voluntario de vecinos organizados. Sin esa colaboración desinteresada no funcionarían ni las bibliotecas comunitarias ni los talleres culturales que reúnen a jóvenes y mayores cada semana. No obstante, muchas asociaciones advierten que cada vez cuesta más sumar voluntarios dispuestos a asumir responsabilidades a largo plazo. Aunque las campañas puntuales despiertan gran entusiasmo, los trámites burocráticos y la falta de tiempo suelen frenar la continuidad del compromiso. Para revertir esa tendencia hacen falta estructuras más flexibles y un mayor reconocimiento social de la labor colectiva.',
  },

  /* ---------- C1 (3 passages) ---------- */
  {
    id: 'ct_c1_1', level: 'C1', title: 'El español en movimiento', topic: 'Linguistics',
    skip: ['RAE', 'México', 'Argentina', 'lengua'],
    text: 'Pocos fenómenos culturales suscitan debates tan apasionados como el supuesto deterioro de una lengua frente a los cambios del habla cotidiana. Cada vez que irrumpen neologismos juveniles, giros regionales o préstamos del inglés, ciertos críticos vaticinan una pérdida irremediable de precisión y elegancia. Una mirada lingüística serena demuestra, en cambio, que todos los idiomas vivos se han transformado incesantemente desde sus orígenes más remotos. Lo que una generación juzga descuidado acaba integrándose con naturalidad en la norma culta de la siguiente cuando resulta expresivo y útil. La verdadera maestría lingüística no consiste en congelar el pasado, sino en dominar el registro adecuado según cada interlocutor y circunstancia.',
  },
  {
    id: 'ct_c1_2', level: 'C1', title: 'El papel del asombro en la ciencia', topic: 'Science',
    skip: ['laboratorio', 'teoría', 'hipótesis', 'Nobel'],
    text: 'En el imaginario colectivo, el avance científico suele representarse como una sucesión lineal de hallazgos brillantes y experimentos impecablemente planificados. En la práctica, sin embargo, numerosos descubrimientos decisivos surgieron de una observación anómala que contradecía frontalmente las expectativas previas del investigador. Lo determinante no radica en el mero azar, sino en la apertura intelectual suficiente para tomar en serio una discrepancia aparente. Quien se aferra rígidamente a su hipótesis inicial corre el riesgo de descartar precisamente aquel indicio capaz de renovar toda una disciplina. Las grandes transformaciones del conocimiento nacen así en el cruce fértil entre rigor metodológico y atención genuina ante lo imprevisto.',
  },
  {
    id: 'ct_c1_3', level: 'C1', title: 'Límites de la eficiencia', topic: 'Philosophy',
    skip: ['economía', 'tiempo', 'trabajo', 'sociedad'],
    text: 'La cultura laboral contemporánea erige la eficiencia en criterio supremo y persigue la eliminación metódica de cualquier pausa aparentemente improductiva. Resulta innegable que los procesos optimizados han aliviado tareas arduas y han permitido aprovechar recursos que antaño se malgastaban con facilidad. Con todo, la obsesión por comprimir cada minuto conlleva el peligro de asfixiar los espacios informales donde germinan la confianza mutua y la creatividad. Una conversación espontánea sin agenda definida puede parecer un derroche bajo la lógica contable, pero suele sostener los proyectos más duraderos. Confundir velocidad con profundidad empobrece, a la larga, precisamente aquello que se pretendía fortalecer.',
  },

  /* ---------- C2 (3 passages) ---------- */
  {
    id: 'ct_c2_1', level: 'C2', title: 'La memoria como relato', topic: 'Literature',
    skip: ['literatura', 'crónica', 'América', 'historia'],
    text: 'Lejos de constituir un archivo fiel e inalterable de lo acontecido, la memoria colectiva opera mediante constantes reescrituras dictadas por las urgencias del presente. Cada época rescata episodios otrora relegados al margen mientras silencia matices incómodos que amenazan la coherencia de su identidad heredada. En ese vaivén entre olvido y conmemoración, la literatura latinoamericana ha desempeñado una función insustituible al restituir voces omitidas por los discursos oficiales. Quien lee una crónica con oído atento advierte no solo lo que se narra, sino también los silencios que laten entre una frase y otra. Comprender una cultura exige, por ende, interrogar tanto sus monumentos como aquello que prefirió dejar fuera del encuadre.',
  },
  {
    id: 'ct_c2_2', level: 'C2', title: 'Paradojas de la hiperconexión', topic: 'Culture',
    skip: ['mundo', 'silencio', 'ciudad', 'época'],
    text: 'Nunca había dispuesto la humanidad de tantos canales simultáneos para hacerse oír ni había resultado tan arduo sostener una escucha verdaderamente demorada. La inmediatez premia el dictamen tajante y relega el matiz, esa zona incierta donde suelen habitar las verdades más complejas de la convivencia. Frente al estrépito de opiniones que se relevan antes de madurar, cultivar la duda metódica adquiere un insospechado valor cívico. No se trata de evadir el compromiso ni de refugiarse en una equidistancia estéril, sino de resistir la tentación de la simplificación precipitada. Acaso el gesto más lúcido de nuestra época consista en devolverle al pensamiento la lentitud que merece.',
  },
  {
    id: 'ct_c2_3', level: 'C2', title: 'La ironía y el matiz', topic: 'Rhetoric',
    skip: ['ironía', 'lector', 'autor', 'palabra'],
    text: 'Quien aspire a manejar el idioma con solvencia plena descubre pronto que el sentido literal apenas constituye la superficie del enunciado. La entonación, el diminutivo afectivo o una cortesía apenas exagerada bastan para invertir el propósito de una frase aparentemente inocua. De ahí que la ironía exija una complicidad tácita entre hablante y oyente, pues se desvanece en cuanto debe explicarse mediante rodeos innecesarios. En el ámbito hispanoamericano, esa ductilidad expresiva permite suavizar un desacuerdo o sugerir un reproche sin fracturar la armonía del vínculo. Dominar tales resortes equivale, en definitiva, a percibir la música subterránea que anima toda conversación humana.',
  },
];

/* 42 unseen Latin American Spanish sentences across 7 acquisition stages (3 Form A + 3 Form B per stage). */
const EIT_BANK = [
  /* Stage 1 — SVO + ser/estar formula (A1, 6–8 syllables) */
  { id: 'eit_1a1', stage: 1, level: 'A1', form: 'A', syl: 7, es: 'Hoy compro pan en la esquina.', en: 'Today I buy bread on the corner.', syntax: { kind: 'svo', mustOrder: ['compro', 'pan', 'esquina'] } },
  { id: 'eit_1a2', stage: 1, level: 'A1', form: 'A', syl: 8, es: 'Nosotros tomamos café caliente.', en: 'We drink hot coffee.', syntax: { kind: 'svo', mustOrder: ['tomamos', 'cafe', 'caliente'] } },
  { id: 'eit_1a3', stage: 1, level: 'A1', form: 'A', syl: 8, es: 'Mi hermano vive en México.', en: 'My brother lives in Mexico.', syntax: { kind: 'svo', mustOrder: ['hermano', 'vive', 'mexico'] } },
  { id: 'eit_1b1', stage: 1, level: 'A1', form: 'B', syl: 8, es: 'Ella lee un libro nuevo.', en: 'She reads a new book.', syntax: { kind: 'svo', mustOrder: ['lee', 'libro', 'nuevo'] } },
  { id: 'eit_1b2', stage: 1, level: 'A1', form: 'B', syl: 8, es: 'Busco mi teléfono azul.', en: 'I am looking for my blue phone.', syntax: { kind: 'svo', mustOrder: ['busco', 'telefono', 'azul'] } },
  { id: 'eit_1b3', stage: 1, level: 'A1', form: 'B', syl: 8, es: 'Los niños juegan en el parque.', en: 'The children play in the park.', syntax: { kind: 'svo', mustOrder: ['ninos', 'juegan', 'parque'] } },

  /* Stage 2 — Agreement, negation & ser/estar contrast (A1, 9–11 syllables) */
  { id: 'eit_2a1', stage: 2, level: 'A1', form: 'A', syl: 10, es: 'No tengo tiempo hoy por la tarde.', en: 'I do not have time this afternoon.', syntax: { kind: 'neg', mustOrder: ['no', 'tengo', 'tiempo'] } },
  { id: 'eit_2a2', stage: 2, level: 'A1', form: 'A', syl: 10, es: 'La sopa está fría y muy salada.', en: 'The soup is cold and very salty.', syntax: { kind: 'serestar', mustOrder: ['sopa', 'esta', 'fria'] } },
  { id: 'eit_2a3', stage: 2, level: 'A1', form: 'A', syl: 10, es: 'Esas casas blancas son antiguas.', en: 'Those white houses are old.', syntax: { kind: 'agree', mustOrder: ['casas', 'blancas', 'son'] } },
  { id: 'eit_2b1', stage: 2, level: 'A1', form: 'B', syl: 9, es: 'Nunca tomo leche por la noche.', en: 'I never drink milk at night.', syntax: { kind: 'neg', mustOrder: ['nunca', 'tomo', 'leche'] } },
  { id: 'eit_2b2', stage: 2, level: 'A1', form: 'B', syl: 10, es: 'El baño está al fondo a la derecha.', en: 'The bathroom is at the back on the right.', syntax: { kind: 'serestar', mustOrder: ['baño', 'esta', 'derecha'] } },
  { id: 'eit_2b3', stage: 2, level: 'A1', form: 'B', syl: 10, es: 'Mis amigas viven cerca del centro.', en: 'My friends live near downtown.', syntax: { kind: 'agree', mustOrder: ['amigas', 'viven', 'centro'] } },

  /* Stage 3 — gustar, ir a & personal a (A2, 10–12 syllables) */
  { id: 'eit_3a1', stage: 3, level: 'A2', form: 'A', syl: 11, es: 'A mi mamá le encanta la música salsa.', en: 'My mom loves salsa music.', syntax: { kind: 'gustar', mustOrder: ['mama', 'le', 'encanta', 'salsa'] } },
  { id: 'eit_3a2', stage: 3, level: 'A2', form: 'A', syl: 11, es: 'Mañana voy a visitar a mi abuela.', en: 'Tomorrow I am going to visit my grandma.', syntax: { kind: 'ir_a', mustOrder: ['voy', 'a', 'visitar', 'a', 'abuela'] } },
  { id: 'eit_3a3', stage: 3, level: 'A2', form: 'A', syl: 11, es: 'No conozco a nadie en este edificio.', en: 'I do not know anyone in this building.', syntax: { kind: 'pers_a', mustOrder: ['conozco', 'a', 'nadie'] } },
  { id: 'eit_3b1', stage: 3, level: 'A2', form: 'B', syl: 11, es: 'Me duelen las piernas después de correr.', en: 'My legs hurt after running.', syntax: { kind: 'gustar', mustOrder: ['me', 'duelen', 'piernas'] } },
  { id: 'eit_3b2', stage: 3, level: 'A2', form: 'B', syl: 11, es: 'Vamos a cenar juntos el viernes.', en: 'We are going to have dinner together Friday.', syntax: { kind: 'ir_a', mustOrder: ['vamos', 'a', 'cenar', 'viernes'] } },
  { id: 'eit_3b3', stage: 3, level: 'A2', form: 'B', syl: 11, es: 'Ayer vimos a Carlos en el mercado.', en: 'Yesterday we saw Carlos at the market.', syntax: { kind: 'pers_a', mustOrder: ['vimos', 'a', 'carlos'] } },

  /* Stage 4 — Preterite vs Imperfect narrative control (A2–B1, 12–14 syllables) */
  { id: 'eit_4a1', stage: 4, level: 'A2', form: 'A', syl: 13, es: 'Cuando era niño vivíamos cerca de la playa.', en: 'When I was a child we lived near the beach.', syntax: { kind: 'past', mustOrder: ['cuando', 'era', 'viviamos', 'playa'] } },
  { id: 'eit_4a2', stage: 4, level: 'A2', form: 'A', syl: 13, es: 'Mientras cocinaba, sonó el teléfono dos veces.', en: 'While I was cooking, the phone rang twice.', syntax: { kind: 'past', mustOrder: ['mientras', 'cocinaba', 'sono', 'telefono'] } },
  { id: 'eit_4a3', stage: 4, level: 'B1', form: 'A', syl: 13, es: 'Ayer no pude ir porque tenía mucha fiebre.', en: 'Yesterday I could not go because I had a high fever.', syntax: { kind: 'past', mustOrder: ['pude', 'porque', 'tenia', 'fiebre'] } },
  { id: 'eit_4b1', stage: 4, level: 'A2', form: 'B', syl: 13, es: 'Antes iba al gimnasio todos los martes por la noche.', en: 'Before, I used to go to the gym every Tuesday night.', syntax: { kind: 'past', mustOrder: ['antes', 'iba', 'gimnasio', 'martes'] } },
  { id: 'eit_4b2', stage: 4, level: 'A2', form: 'B', syl: 13, es: 'Llovía muy fuerte cuando salimos del cine.', en: 'It was raining very hard when we left the cinema.', syntax: { kind: 'past', mustOrder: ['llovia', 'cuando', 'salimos', 'cine'] } },
  { id: 'eit_4b3', stage: 4, level: 'B1', form: 'B', syl: 13, es: 'Esa tarde supe la verdad sobre el viaje.', en: 'That afternoon I found out the truth about the trip.', syntax: { kind: 'past', mustOrder: ['supe', 'verdad', 'viaje'] } },

  /* Stage 5 — Double pronouns (se lo), accidental se & por/para (B1, 13–15 syllables) */
  { id: 'eit_5a1', stage: 5, level: 'B1', form: 'A', syl: 14, es: 'Ayer se me olvidaron las llaves encima de la mesa.', en: 'Yesterday I accidentally forgot my keys on the table.', syntax: { kind: 'se', mustOrder: ['se', 'me', 'olvidaron', 'llaves'] } },
  { id: 'eit_5a2', stage: 5, level: 'B1', form: 'A', syl: 14, es: 'Si me prestas el libro, te lo devuelvo el lunes.', en: 'If you lend me the book, I will return it to you Monday.', syntax: { kind: 'clitic', mustOrder: ['te', 'lo', 'devuelvo'] } },
  { id: 'eit_5a3', stage: 5, level: 'B1', form: 'A', syl: 14, es: 'Compré este regalo para mi hermana por su cumpleaños.', en: 'I bought this gift for my sister for her birthday.', syntax: { kind: 'porpara', mustOrder: ['para', 'hermana', 'por', 'cumpleanos'] } },
  { id: 'eit_5b1', stage: 5, level: 'B1', form: 'B', syl: 14, es: 'No te preocupes, ya se lo expliqué a la profesora.', en: 'Do not worry, I already explained it to the teacher.', syntax: { kind: 'clitic', mustOrder: ['se', 'lo', 'explique'] } },
  { id: 'eit_5b2', stage: 5, level: 'B1', form: 'B', syl: 14, es: 'Se le rompió el celular cuando bajaba del autobús.', en: 'Their phone accidentally broke while getting off the bus.', syntax: { kind: 'se', mustOrder: ['se', 'le', 'rompio', 'celular'] } },
  { id: 'eit_5b3', stage: 5, level: 'B1', form: 'B', syl: 14, es: 'El informe tiene que estar listo para mañana sin falta.', en: 'The report has to be ready by tomorrow without fail.', syntax: { kind: 'porpara', mustOrder: ['listo', 'para', 'manana'] } },

  /* Stage 6 — Present subjunctive in noun, adjective & adverb clauses (B1–B2, 15–17 syllables) */
  { id: 'eit_6a1', stage: 6, level: 'B1', form: 'A', syl: 15, es: 'Espero que llegues bien y me avises en cuanto puedas.', en: 'I hope you arrive safely and let me know as soon as you can.', syntax: { kind: 'subj', mustOrder: ['espero', 'que', 'llegues', 'puedas'] } },
  { id: 'eit_6a2', stage: 6, level: 'B2', form: 'A', syl: 16, es: 'Busco un departamento que tenga mucha luz y esté tranquilo.', en: 'I am looking for an apartment that has lots of light and is quiet.', syntax: { kind: 'subj', mustOrder: ['busco', 'que', 'tenga', 'este'] } },
  { id: 'eit_6a3', stage: 6, level: 'B2', form: 'A', syl: 16, es: 'Te dejo la llave para que no esperes afuera si llueve.', en: 'I am leaving you the key so you do not wait outside if it rains.', syntax: { kind: 'subj', mustOrder: ['para', 'que', 'no', 'esperes'] } },
  { id: 'eit_6b1', stage: 6, level: 'B1', form: 'B', syl: 15, es: 'No creo que podamos terminar todo antes de las cinco.', en: 'I do not think we can finish everything before five.', syntax: { kind: 'subj', mustOrder: ['no', 'creo', 'que', 'podamos'] } },
  { id: 'eit_6b2', stage: 6, level: 'B2', form: 'B', syl: 16, es: 'Llámame apenas salgas de la reunión para coordinar.', en: 'Call me as soon as you leave the meeting to coordinate.', syntax: { kind: 'subj', mustOrder: ['apenas', 'salgas', 'coordinar'] } },
  { id: 'eit_6b3', stage: 6, level: 'B2', form: 'B', syl: 16, es: 'No conozco a nadie que hable cuatro idiomas con fluidez.', en: 'I do not know anyone who speaks four languages fluently.', syntax: { kind: 'subj', mustOrder: ['nadie', 'que', 'hable', 'idiomas'] } },

  /* Stage 7 — Imperfect subjunctive, counterfactual si & C1/C2 frames (B2–C2, 16–20 syllables) */
  { id: 'eit_7a1', stage: 7, level: 'B2', form: 'A', syl: 17, es: 'Si tuviera más tiempo libre, aprendería a tocar la guitarra.', en: 'If I had more free time, I would learn to play the guitar.', syntax: { kind: 'complex', mustOrder: ['si', 'tuviera', 'aprenderia', 'guitarra'] } },
  { id: 'eit_7a2', stage: 7, level: 'C1', form: 'A', syl: 19, es: 'Si hubiera sabido la verdad antes, no habría aceptado el trato.', en: 'If I had known the truth earlier, I would not have accepted the deal.', syntax: { kind: 'complex', mustOrder: ['hubiera', 'sabido', 'habria', 'aceptado'] } },
  { id: 'eit_7a3', stage: 7, level: 'C2', form: 'A', syl: 19, es: 'Me habló con tanta calma como si no hubiera pasado absolutamente nada.', en: 'They spoke to me so calmly as if absolutely nothing had happened.', syntax: { kind: 'complex', mustOrder: ['como', 'si', 'hubiera', 'pasado'] } },
  { id: 'eit_7b1', stage: 7, level: 'B2', form: 'B', syl: 17, es: 'Dudo mucho que ella hubiera dicho eso sin tener pruebas.', en: 'I seriously doubt she would have said that without having proof.', syntax: { kind: 'complex', mustOrder: ['dudo', 'que', 'hubiera', 'dicho'] } },
  { id: 'eit_7b2', stage: 7, level: 'C1', form: 'B', syl: 18, es: 'Por más difícil que parezca, vale la pena intentarlo otra vez.', en: 'No matter how difficult it seems, it is worth trying again.', syntax: { kind: 'complex', mustOrder: ['por', 'mas', 'parezca', 'intentarlo'] } },
  { id: 'eit_7b3', stage: 7, level: 'C2', form: 'B', syl: 19, es: 'Cueste lo que cueste, pienso terminar este proyecto antes del verano.', en: 'Whatever it takes, I plan to finish this project before summer.', syntax: { kind: 'complex', mustOrder: ['cueste', 'lo', 'que', 'cueste'] } },
];

/* Maps every BENDS family in js/sentences.js to its Spanish SLA stage (1–7). */
const BEND_STAGE = {
  // Stage 1: Core SVO, ser/estar basics, introductions
  hola: 1, tiempo: 1, cafe: 1, casa: 1, vivir: 1, origen: 1, hambre: 1, donde: 1, precio: 1, querer: 1,
  // Stage 2: Agreement, negation, questions, tener idioms
  tener: 2, serestar: 2, hayestar: 2, nunca: 2, ropa: 2, clima: 2, saber: 2, mejor: 2,
  // Stage 3: gustar, ir a, modals, personal a
  gustar: 3, doler: 3, poder: 3, deber: 3, futuro_ir: 3, personal_a: 3, pedir: 3, falta: 3,
  // Stage 4: Preterite, imperfect & aspect
  ayer: 4, fui: 4, antes: 4, mientras: 4, supe: 4, hecho: 4, llevo: 4, acabo: 4,
  // Stage 5: Clitics, double pronouns, accidental se, por/para
  directo: 5, selo: 5, olvide: 5, porpara: 5, devenir: 5, voseo: 5,
  // Stage 6: Present subjunctive & commands
  imperativo: 6, espero: 6, ojala: 6, busco: 6, cuando: 6, paraque: 6,
  // Stage 7: Imperfect subjunctive, si clauses, C1/C2 discourse
  sitengo: 7, sitener: 7, sihubiera: 7, comosi: 7, aunque: 7, pormas: 7,
};

const FLUENCY_PROMPTS = [
  /* A1 */
  { id: 'fl_a1_1', level: 'A1', title: 'Mi día típico', prompt: 'Describe what you do from morning to night in simple sentences.', cues: ['me levanto', 'desayuno', 'trabajo / estudio', 'por la noche'] },
  { id: 'fl_a1_2', level: 'A1', title: 'Mi comida favorita', prompt: 'Talk about a dish you love, what ingredients it has, and when you eat it.', cues: ['me encanta', 'tiene', 'es muy rico', 'con mi familia'] },
  { id: 'fl_a1_3', level: 'A1', title: 'Mi casa o barrio', prompt: 'Give a quick tour of where you live and what is nearby.', cues: ['vivo en', 'hay', 'está cerca de', 'me gusta'] },
  /* A2 */
  { id: 'fl_a2_1', level: 'A2', title: 'El fin de semana pasado', prompt: 'Tell what you did last Saturday and Sunday using the past tense.', cues: ['el sábado fui', 'comimos', 'fue divertido', 'después'] },
  { id: 'fl_a2_2', level: 'A2', title: 'Un viaje inolvidable', prompt: 'Describe a trip you took: where you went, what you saw, and what happened.', cues: ['viajé a', 'hacía calor', 'me gustó mucho', 'saqué fotos'] },
  { id: 'fl_a2_3', level: 'A2', title: 'Mis planes para el próximo mes', prompt: 'Explain three plans you have for the coming weeks.', cues: ['voy a', 'quiero', 'ojalá', 'con mis amigos'] },
  /* B1 */
  { id: 'fl_b1_1', level: 'B1', title: 'Cómo era mi infancia', prompt: 'Compare your childhood routine with your life today.', cues: ['antes solía', 'cuando era niño', 'en cambio ahora', 'recuerdo que'] },
  { id: 'fl_b1_2', level: 'B1', title: 'Un pequeño problema que resolví', prompt: 'Tell a short story about something that went wrong (use se me...).', cues: ['se me olvidó', 'tuve que', 'por suerte', 'al final'] },
  { id: 'fl_b1_3', level: 'B1', title: 'Cómo aprendo español', prompt: 'Explain what works best for you when learning a language and why.', cues: ['llevo estudiando', 'lo que más me ayuda', 'espero que', 'sin embargo'] },
  /* B2 */
  { id: 'fl_b2_1', level: 'B2', title: '¿Vivir en la ciudad o en el campo?', prompt: 'Weigh the pros and cons of urban vs rural life and pick one.', cues: ['por un lado', 'por otro lado', 'si pudiera elegir', 'a pesar de que'] },
  { id: 'fl_b2_2', level: 'B2', title: 'Las redes sociales y el tiempo', prompt: 'Discuss how social media affects attention and relationships today.', cues: ['dudo que', 'en lugar de', 'siempre y cuando', 'en definitiva'] },
  { id: 'fl_b2_3', level: 'B2', title: 'Un consejo para mi yo del pasado', prompt: 'Imagine speaking to yourself five years ago and give advice.', cues: ['si hubiera sabido', 'te diría que', 'no te preocupes', 'vale la pena'] },
  /* C1 */
  { id: 'fl_c1_1', level: 'C1', title: 'La riqueza de los acentos', prompt: 'Argue why regional variety strengthens Spanish rather than weakening it.', cues: ['si bien', 'no obstante', 'dado que', 'cabe destacar'] },
  { id: 'fl_c1_2', level: 'C1', title: '¿Eficiencia o descanso?', prompt: 'Critique modern productivity culture with a nuanced counterpoint.', cues: ['por más que', 'en última instancia', 'a decir verdad', 'lejos de'] },
  { id: 'fl_c1_3', level: 'C1', title: 'La inteligencia artificial y el idioma', prompt: 'Evaluate whether translation tools diminish or enrich learning languages.', cues: ['aun cuando', 'resulta innegable', 'dudo mucho que', 'en aras de'] },
  /* C2 */
  { id: 'fl_c2_1', level: 'C2', title: 'Memoria, literatura y territorio', prompt: 'Reflect on how literature preserves voices left out of official history.', cues: ['cueste lo que cueste', 'como si', 'no deja de', 'por ende'] },
  { id: 'fl_c2_2', level: 'C2', title: 'El arte del matiz y la cortesía', prompt: 'Analyze how diminutives, humor, and indirection shape LatAm politeness.', cues: ['huelga decir', 'diría que', 'bien podría ser', 'sea como sea'] },
  { id: 'fl_c2_3', level: 'C2', title: 'Un desacuerdo diplomático', prompt: 'Deliver a calm, persuasive rebuttal without alienating your listener.', cues: ['comprendo que', 'no es que... sino que', 'cabría pensar', 'con todo'] },
];

const NATIVE_AUDIO_LINKS = [
  { level: 'A0–A2', name: 'Dreaming Spanish (Superbeginner → Intermediate)', url: 'https://www.dreamingspanish.com/', note: 'Comprehensible Latin American & Spanish video input graded by hours.' },
  { level: 'A2–B1', name: 'Español con Juan / Why Not Spanish?', url: 'https://www.youtube.com/@WhyNotSpanish', note: 'Clear, lively Colombian Spanish conversation and cultural stories.' },
  { level: 'B1–B2', name: 'Duolingo Spanish Podcast', url: 'https://podcast.duolingo.com/spanish', note: 'True stories from across Latin America at natural, clear speed.' },
  { level: 'B2–C1', name: 'Radio Ambulante (NPR)', url: 'https://radioambulante.org/', note: 'Award-winning narrative journalism in accents from every LatAm country.' },
  { level: 'B2–C2', name: 'El Hilo', url: 'https://elhilo.audio/', note: 'Weekly Latin American news deep-dives with rich C1–C2 vocabulary.' },
  { level: 'C1–C2', name: 'Cheleando con Mextalki / Cracks Podcast', url: 'https://www.mextalki.com/', note: 'Unfiltered natural Mexican Spanish, idioms, humor, and debate.' },
];
