// Pattern content (part 2 of 3): Present, Pronouns, Past, Future, and Imperative.
// Line formats are explained at the top of patterns-1.js.
// Latin American Spanish standard throughout: ustedes (no vosotros).

/* ---------- Present Tense ---------- */
P('pr1', 'present', 'A1', 'hablo, hablas, habla', 'Regular -ar verbs in the present',
  'Drop *-ar* and add *-o, -as, -a, -amos, -an*. Notice Latin American Spanish uses *ustedes* for all plural "you" groups, sharing *-an* with *ellos/ellas*.', `
hablar (yo) = hablo / hablas / habla|I speak
hablar (tú) = hablas / hablo / habla|you speak
hablar (ella) = habla / hablas / hablan|she speaks
hablar (nosotros) = hablamos / hablan / hablo|we speak
hablar (ustedes) = hablan / hablamos / habla|you all speak
Yo [trabajo/trabajas/trabaja] en una oficina.|I work in an office.
Tú [caminas/camino/camina] muy rápido.|You walk very fast.
María [compra/compras/compran] pan fresco.|María buys fresh bread.
Nosotros [estudiamos/estudian/estudio] español.|We study Spanish.
Ustedes [cantan/cantamos/canta] muy bien.|You all sing very well.
Ellos [bailan/bailamos/baila] salsa los viernes.|They dance salsa on Fridays.
¿Usted [necesita/necesitas/necesitan] ayuda?|Do you need help? (formal)
> Nosotros escuchamos música cada_día.|We listen to music every day.|Escuchamos música cada día.
! Yo hablar español todos los días.|Yo hablo español todos los días.|Drop -ar and add -o for yo.|I speak Spanish every day.|Yo hablas español todos los días./Yo habla español todos los días.`, {
  gen: 'arPres',
  formula: '-ar  →  -o, -as, -a, -amos, -an (yo, tú, él/ella/usted, nosotros, ellos/ellas/ustedes)',
  hook: 'Every -ar ending except yo carries the vowel a: -as, -a, -amos, -an.',
  trap: 'Usted (formal singular) uses the él/ella ending (-a), and ustedes (all plural you) uses the ellos ending (-an). Never use vosotros endings in Latin America.',
  tag: 'verb',
});
P('pr2', 'present', 'A1', 'como, comes, come', 'Regular -er verbs in the present',
  'Drop *-er* and add *-o, -es, -e, -emos, -en*. It is the exact mirror of *-ar*, just swapping every *a* for *e*.', `
comer (yo) = como / comes / come|I eat
comer (tú) = comes / como / comas|you eat
comer (él) = come / coma / comes|he eats
comer (nosotros) = comemos / comimos / comen|we eat
comer (ustedes) = comen / comemos / come|you all eat
Yo [bebo/bebes/bebe] café sin azúcar.|I drink coffee without sugar.
Tú [lees/lee/leas] el periódico cada mañana.|You read the newspaper every morning.
Él [corre/corres/corra] por el parque.|He runs through the park.
Nosotros [aprendemos/aprendamos/aprenden] rápido.|We learn fast.
Ustedes [comprenden/comprendemos/comprende] la idea.|You all understand the idea.
Ellas [venden/vendemos/vende] flores en el mercado.|They sell flowers at the market.
Usted [responde/respondes/responden] muy rápido.|You answer very quickly. (formal)
> Ellos comen tacos en la_esquina.|They eat tacos on the corner.
! Nosotros comamos en casa hoy.|Nosotros comemos en casa hoy.|Regular present of -er uses -emos, not -amos.|We eat at home today.|Nosotros comamos ayer en casa./Nosotros comen en casa hoy.`, {
  gen: 'erPres',
  formula: '-er  →  -o, -es, -e, -emos, -en',
  hook: 'One vowel swap unlocks every -er verb: take the -ar endings and trade every a for e.',
  trap: 'Spanish present tense covers both "I eat" and "I am eating" — you do not need estar unless emphasizing right this second.',
  tag: 'verb',
});
P('pr3', 'present', 'A1', 'vivo, vives, vive', 'Regular -ir verbs in the present',
  'Drop *-ir* and add *-o, -es, -e, -imos, -en*. They match *-er* verbs everywhere *except nosotros*, which keeps the *i* (*-imos*).', `
vivir (yo) = vivo / vives / vive|I live
vivir (tú) = vives / vivas / vivo|you live
vivir (usted) = vive / viva / viven|you live (formal)
vivir (nosotros) = vivimos / vivemos / viven|we live
vivir (ustedes) = viven / vivimos / vive|you all live
Yo [escribo/escribes/escribe] un mensaje.|I am writing a message.
Tú [abres/abras/abre] la ventana.|You open the window.
Ella [recibe/recibas/reciben] muchas cartas.|She receives many letters.
Nosotros [vivimos/vivemos/viven] en Lima.|We live in Lima.
Ustedes [comparten/compartimos/comparte] la mesa.|You all share the table.
Ellos [deciden/decidimos/decide] mañana.|They decide tomorrow.
¿Tú [subes/subas/sube] por las escaleras?|Are you going up the stairs?
> Nosotros abrimos la_tienda a_las_ocho.|We open the store at eight.|Abrimos la tienda a las ocho.
! Nosotros vivemos en Bogotá.|Nosotros vivimos en Bogotá.|Regular -ir verbs use -imos for nosotros, not -emos.|We live in Bogotá.|Nosotros viven en Bogotá./Nosotros vivamos en Bogotá.`, {
  gen: 'irPres',
  formula: '-ir  →  -o, -es, -e, -imos, -en',
  hook: 'Remember the sole difference from -er: WE keep the I (vivimos, abrimos, escribimos).',
  trap: 'In the present tense, nosotros -imos looks identical to preterite nosotros -imos — time words like hoy vs ayer tell them apart.',
  tag: 'verb',
});
P('pr4', 'present', 'A1', 'soy de México, estoy en casa', 'ser vs estar: identity vs state and location',
  'Use *ser* for what defines someone or something (DOCTOR: Description, Occupation, Characteristic, Time, Origin, Relationship) and *for where events take place*. Use *estar* for states, moods, and physical location (PLACE: Position, Location, Action, Condition, Emotion).', `
Yo [soy/estoy] de Colombia.|I am from Colombia.|Origin uses ser.
Nosotros [estamos/somos] en el aeropuerto.|We are at the airport.|Physical location uses estar.
La reunión [es/está] en la sala dos.|The meeting is in room two.|Events take place with ser.
Mi hermana [es/está] ingeniera.|My sister is an engineer.|Occupations use ser.
Hoy [estoy/soy] un poco cansado.|Today I am a bit tired.|Temporary condition uses estar.
[Son/Están] las tres de la tarde.|It is three in the afternoon.|Clock time uses ser.
Este reloj [es/está] de oro.|This watch is made of gold.|Material uses ser.
El café [está/es] frío.|The coffee is cold.|Current temperature condition uses estar.
La boda [es/está] el sábado en Oaxaca.|The wedding is Saturday in Oaxaca.|Events use ser for time and place.
¿Dónde [está/es] el baño?|Where is the bathroom?|Location of objects and places uses estar.
Ellos [son/están] mis primos.|They are my cousins.|Relationships use ser.
La puerta [está/es] abierta.|The door is open.|Resulting state or position uses estar.
¿Cómo [estás/eres] hoy?|How are you today?|Well-being and mood use estar.
! El concierto está en el estadio.|El concierto es en el estadio.|Use ser for the location of an event, estar for objects and people.|The concert is at the stadium.|El concierto está en el estadio hoy./El concierto son en el estadio.
! Soy en la oficina ahora.|Estoy en la oficina ahora.|Physical location of a person always uses estar.|I am at the office right now.|Es en la oficina ahora./Soy a la oficina ahora.`, {
  formula: 'ser = DOCTOR + event locations  ·  estar = PLACE (position, location, action, condition, emotion)',
  hook: 'Think: ser says WHAT or WHO it is (and WHERE an event happens); estar says HOW or WHERE a thing sits right now.',
  trap: 'Saying está for an event (la fiesta está en mi casa) is a classic slip — events ALWAYS take ser (la fiesta es en mi casa). Also note muerto takes estar (está muerto), not ser.',
  tag: 'serestar',
});
P('pr5', 'present', 'A2', 'es listo vs está listo', 'ser vs estar: adjectives that change meaning',
  'Some adjectives completely flip meaning between *ser* (inherent trait) and *estar* (current state or reaction). Learn the pair together rather than memorizing one translation.', `
Él [es/está] listo; resuelve todo rápido.|He is smart; he solves everything quickly.|ser listo means clever or smart.
¿Ya [estás/eres] listo para salir?|Are you ready to leave yet?|estar listo means ready.
La clase [es/está] muy aburrida.|The class is very boring.|ser aburrido describes what causes boredom.
Los niños [están/son] aburridos en casa.|The kids are bored at home.|estar aburrido describes how someone feels.
Esa familia [es/está] muy rica.|That family is very wealthy.|ser rico means rich.
¡Este ceviche [está/es] riquísimo!|This ceviche is delicious!|estar rico means tasty.
Este barrio [es/está] muy seguro.|This neighborhood is very safe.|ser seguro means safe or reliable.
¿[Estás/Eres] seguro de la dirección?|Are you sure about the address?|estar seguro means certain.
Los plátanos todavía [están/son] verdes.|The bananas are still unripe.|estar verde means unripe.
El gato [es/está] vivo; aprende trucos rápido.|The cat is sharp; it learns tricks fast.|ser vivo means clever or street-smart.
El paciente [está/es] grave en el hospital.|The patient is in critical condition at the hospital.|estar grave means critically ill.
Esta caminata [es/está] muy cansada.|This hike is very tiring.|ser cansado means tiring; estar cansado means tired.
La comida [está/es] mala; huele raro.|The food is spoiled; it smells strange.|estar malo means spoiled or sick; ser malo means bad or evil.
Mi mesero [es/está] muy atento con todos.|My waiter is very polite and attentive with everyone.|ser atento means courteous; estar atento means paying attention.
! Él es orgulloso de su hija.|Él está orgulloso de su hija.|Being proud of someone uses estar orgulloso de; ser orgulloso means arrogant.|He is proud of his daughter.|Él está orgullosa de su hija./Él son orgulloso de su hija.
La sopa [está/es] buena hoy.|The soup tastes good today.|estar bueno means tasty or attractive; ser bueno means kind or good quality.
Las llantas [están/son] negras de lodo.|The tires are filthy with mud.|estar negro means filthy or furious; ser negro means black in color.`, {
  formula: 'ser + adj = inherent trait  ·  estar + adj = current state, taste, or feeling',
  hook: 'Four daily lifesavers: listo (smart vs ready), aburrido (boring vs bored), rico (wealthy vs tasty), bueno (kind vs delicious).',
  trap: 'Watch out for ser orgulloso (arrogant) vs estar orgulloso de (proud of), and ser verde (green color) vs estar verde (unripe or inexperienced).',
  tag: 'serestar',
});
P('pr6', 'present', 'A1', 'hay un banco, el banco está', 'hay (there is) vs está / están (it is located)',
  'Use *hay* to introduce *existence* — paired with *un/una, unos, mucho, pocos, números*, or *no*. Once something is specific (*el/la, mi, tu, este*, or a name), switch to *está* or *están*.', `
[Hay/Está] una farmacia cerca de aquí.|There is a pharmacy near here.|Indefinite noun (una farmacia) uses hay.
La farmacia [está/hay] en la esquina.|The pharmacy is on the corner.|Specific noun (la farmacia) uses está.
No [hay/están] sillas suficientes.|There are not enough chairs.|No / unspecific plural takes hay.
Mis llaves [están/hay] sobre la mesa.|My keys are on the table.|Possessive (mis llaves) uses están.
¿[Hay/Está] mucho tráfico hoy?|Is there a lot of traffic today?|Quantity (mucho tráfico) uses hay.
¿Dónde [está/hay] Mateo?|Where is Mateo?|Proper names use está.
En esta ciudad [hay/están] tres museos.|In this city there are three museums.|Numbers take hay, which never becomes plural.
Los museos [están/hay] en el centro.|The museums are downtown.|Definite plural (los museos) takes están.
[Hay/Están] pocos boletos para el sábado.|There are few tickets left for Saturday.|pocos introduces existence: hay.
Tu pasaporte [está/hay] en el bolsillo.|Your passport is in the pocket.|Specific object takes está.
No [hay/está] agua caliente.|There is no hot water.|Unmodified mass noun takes hay.
¿[Están/Hay] listos los tacos?|Are the tacos ready?|Specific tacos + adjective takes están.
> Hay un café bueno aquí_cerca.|There is a good café near here.|Aquí cerca hay un café bueno.
! Hay el banco enfrente del parque.|El banco está enfrente del parque.|Never pair hay with el/la/los/las — use está or están.|The bank is across from the park.|Hay un banco está enfrente./El banco hay enfrente del parque.`, {
  formula: 'hay + un/una/números/mucho/no (never plural!)  ·  el/la/mi/nombre + está/están',
  hook: 'Hay never has a plural form — one taco or fifty tacos, it is always hay. Think of it as asking "does it exist?" while está asks "where is it?"',
  trap: 'Never say hay el libro or hay mi amigo. The moment you use el, la, mi, tu, or a name, switch straight to está or están.',
  tag: 'serestar',
});
P('pr7', 'present', 'A1', 'tengo hambre, tengo frío', 'tener idioms (to be hungry, cold, right...)',
  'Where English says "I am" with an adjective, Spanish says *tengo* ("I have") with a *noun*: hunger, thirst, cold, heat, sleepiness, fear, reason, rush, care, luck, success, years, jealousy, shame.', `
Yo [tengo/soy/estoy] hambre.|I am hungry.|Literally I have hunger.
¿Tú [tienes/estás] sed?|Are you thirsty?|Literally do you have thirst?
Aquí [tenemos/estamos] mucho frío.|We are very cold here.|Use mucho (not muy) because frío is a noun here.
En julio [hace calor y tengo/estoy] calor.|In July it is hot and I feel hot.|People tener calor; weather hace calor.
El niño [tiene/está] sueño.|The boy is sleepy.|tener sueño is to be sleepy.
No [tengas/seas] miedo.|Do not be afraid.|tener miedo is to be scared.
Usted [tiene/es] toda la razón.|You are completely right.|tener razón means to be right.
Vamos, [tengo/estoy] prisa.|Come on, I am in a hurry.|tener prisa means to be in a rush.
[Ten/Sé] cuidado al cruzar la calle.|Be careful when crossing the street.|tener cuidado means to be careful.
Siempre [tienes/estás] mucha suerte.|You are always very lucky.|tener suerte uses mucho, not muy.
Ella [tiene/es] éxito en su negocio.|She is successful in her business.|tener éxito means to succeed.
[Tengo/Estoy] ganas de viajar a Perú.|I feel like traveling to Peru.|tener ganas de + infinitive.
Mi abuela [tiene/es] ochenta años.|My grandmother is eighty years old.|Age always uses tener.
Él [tiene/está] celos de su hermano.|He is jealous of his brother.|tener celos de means to be jealous of.
Me da pena, [tengo/soy] vergüenza de hablar.|I feel embarrassed, I am shy about speaking.|tener vergüenza means to be embarrassed.
! Estoy muy hambre ahora.|Tengo mucha hambre ahora.|Hambre is a feminine noun: use tener + mucha, never estar + muy.|I am very hungry right now.|Tengo muy hambre ahora./Soy mucha hambre ahora.`, {
  formula: 'tener + (mucho/mucha) + noun  ·  tener ganas de + infinitive',
  hook: 'Because these are nouns, intensify them with mucho/mucha (NOT muy): tengo mucha hambre, tengo mucho sueño, tengo mucha prisa.',
  trap: 'Hambre is feminine (mucha hambre), and age is NEVER ser: say tengo veinte años, never soy veinte años.',
  tag: 'verb',
});
P('pr8', 'present', 'A1', 'voy al cine, voy a estudiar', 'ir and ir a + infinitivo (going and near future)',
  '*ir* (to go) is irregular: *voy, vas, va, vamos, van*. Remember *a + el* always glues into *al*. Follow *ir a* with any infinitive to express everyday near-future plans.', `
ir (yo) = voy / vo / iré|I go
ir (tú) = vas / va / vais|you go
ir (ella) = va / vas / van|she goes
ir (nosotros) = vamos / iremos / van|we go
ir (ustedes) = van / vamos / va|you all go
Mañana yo [voy al/voy a el/estoy] mercado.|Tomorrow I am going to the market.|a + el contracts to al.
¿Adónde [vas/eres/estás] tan rápido?|Where are you going so fast?|¿Adónde? asks "to where?"
Nosotros [vamos a/vamos/somos a] cocinar pasta.|We are going to cook pasta.|Keep the a between ir and the infinitive.
Ellos [van a/van/vayan a] llegar tarde.|They are going to arrive late.|ir a + infinitive for future plans.
Ella [va a la/va al/va en la] playa el domingo.|She is going to the beach on Sunday.|a + la stays two words.
¿Ustedes [van a/van/irán a] estudiar hoy?|Are you all going to study today?|Everyday LatAm future uses ir a.
> Mañana voy a llamar a_mi_mamá.|Tomorrow I am going to call my mom.|Voy a llamar a mi mamá mañana.
> Nosotros vamos al_cine esta_noche.|We are going to the cinema tonight.|Esta noche vamos al cine.
! Voy estudiar español mañana.|Voy a estudiar español mañana.|Never drop the a between voy and the infinitive.|I am going to study Spanish tomorrow.|Voy de estudiar español mañana./Voy en estudiar español mañana.
! Ellos van a el parque.|Ellos van al parque.|Always contract a + el into al.|They are going to the park.|Ellos van el parque./Ellos van al la parque.`, {
  formula: 'voy, vas, va, vamos, van  +  a + place / infinitive  (a + el = al)',
  hook: 'Two rules lock this in forever: never drop the a before the next verb (voy a comer), and glue a + el into al (al parque).',
  trap: 'In Latin America, ir a + infinitive replaces the simple future in normal conversation — saying voy a ir ("I am going to go") is completely natural!',
  tag: 'verb',
});
P('pr9', 'present', 'A1', 'hace calor, hace viento', 'hacer: weather expressions and time elapsed',
  'Spanish builds most weather phrases with *hace* ("it makes") plus a noun, and uses *hace + time + que* to say how long an action has been going on.', `
Hoy [hace/está/es] mucho calor.|Today it is very hot.|Weather uses hacer + noun.
En invierno [hace/está] frío en Santiago.|In winter it is cold in Santiago.|Use hace frío for weather.
[Hace/Hay/Está] viento fuerte en la costa.|It is very windy on the coast.|hace viento means it is windy.
¡Qué bueno, [hace/está] sol hoy!|How nice, it is sunny today!|hace sol means it is sunny.
[Hace/Es] buen tiempo para caminar.|It is nice weather for walking.|buen/mal tiempo takes hacer.
En otoño [hace/está] mal tiempo aquí.|In autumn the weather is bad here.|mal tiempo pairs with hacer.
[Hace/Está] fresco esta noche.|It is cool and crisp tonight.|hace fresco describes mild cool air.
[Hace/Es] dos años que vivo en Quito.|I have lived in Quito for two years.|hace + time + que + present = still happening.
¿Cuánto tiempo [hace/está] que estudias español?|How long have you been studying Spanish?|Standard duration question.
[Hace/Está] una semana que no llueve.|It has not rained for a week.|Note llover (to rain) stands alone: no hace lluvia.
Ayer [hizo/fue] mucho calor.|Yesterday it was very hot.|Past weather uses hizo (preterite) or hacía (imperfect).
Mañana [va a hacer/va a ser] sol.|Tomorrow it will be sunny.|Future weather uses va a hacer or hará.
! Está muy calor hoy.|Hace mucho calor hoy.|Weather takes hacer + mucho/mucha, never estar + muy.|It is very hot today.|Es muy calor hoy./Hace muy calor hoy.
> Hace tres meses que trabajo_aquí.|I have worked here for three months.|Trabajo aquí desde hace tres meses.`, {
  formula: 'hace + (mucho) calor / frío / viento / sol / buen tiempo  ·  hace + time + que + present',
  hook: 'Use hacer for temperature and wind conditions (hace calor, hace frío, hace sol), estar for cloudy/humid (está nublado), and standalone verbs for rain/snow (llueve, nieva).',
  trap: 'Do not say hace lluvia — rain and snow are verbs (llueve, nieva). And with hace + tiempo + que + present, the action is STILL happening now!',
  tag: 'verb',
});
P('pr10', 'present', 'A1', 'quiero, quieres, queremos', 'Stem-changers e → ie (boot verbs)',
  'In "boot verbs", the stressed *e* splits into *ie* everywhere *inside the boot* (*yo, tú, él/ella/usted, ustedes/ellos*). *Nosotros* stays outside the boot and never changes.', `
querer (yo) = quiero / quero / quere|I want
pensar (tú) = piensas / pensas / pienso|you think
empezar (él) = empieza / empeza / empiezas|he starts
entender (ustedes) = entienden / entendemos / entenden|you all understand
cerrar (nosotros) = cerramos / cierramos / cerran|we close
Yo [quiero/quero] un café con leche.|I want a coffee with milk.
Nosotros [queremos/quieremos] viajar pronto.|We want to travel soon.|Nosotros stays outside the boot: no stem change.
¿Qué [piensas/pensas] tú de la película?|What do you think of the movie?
La clase [empieza/empeza] a las nueve.|The class starts at nine.
Ellos [entienden/entenden] todo muy bien.|They understand everything very well.
Siempre [pierdes/perdes] tus llaves.|You always lose your keys.
¿A qué hora [cierra/cerra] el banco?|What time does the bank close?
Yo [siento/sento] mucho el retraso.|I am very sorry for the delay.
¿[Prefieres/Preferes] té o café?|Do you prefer tea or coffee?
Él nunca [miente/mente] a sus amigos.|He never lies to his friends.
Me [despierto/desperto] a las seis.|I wake up at six.
En julio [nieva/neva] en Bariloche.|In July it snows in Bariloche.|Weather verb nevar also changes e → ie.
! Nosotros quieremos comer temprano.|Nosotros queremos comer temprano.|Nosotros never takes a stem change in the present tense.|We want to eat early.|Nosotros quieremos comer ayer./Nosotros queremos comemos temprano.`, {
  formula: 'e → ie in yo, tú, él/ella/usted, ellos/ustedes  ·  nosotros keeps e',
  hook: 'Draw a circle around yo, tú, él, ellos on a standard conjugation chart — it forms a boot! Only nosotros stays outside, unshifted.',
  trap: 'With three-syllable verbs like preferir or empezar, always shift the LAST e before the ending: prefiero (never priefiero), empiezo.',
  tag: 'verb',
});
P('pr11', 'present', 'A1', 'puedo, duermo, juego', 'Stem-changers o → ue and u → ue (boot verbs)',
  'The stressed *o* splits into *ue* inside the boot (*yo, tú, él/ella/usted, ellos/ustedes*). One superstar verb, *jugar*, shifts *u → ue* by the exact same rule. *Nosotros* never changes.', `
poder (yo) = puedo / podo / pueda|I can
dormir (tú) = duermes / dormes / durmes|you sleep
volver (nosotros) = volvemos / vuelvemos / volven|we return
costar (eso) = cuesta / costa / cuestan|it costs
Yo no [puedo/podo] ir hoy.|I cannot go today.
Nosotros [podemos/puedemos] ayudarte mañana.|We can help you tomorrow.|Nosotros stays outside the boot.
Mi perro [duerme/dorme] todo el día.|My dog sleeps all day.
¿A qué hora [vuelves/volves] a casa?|What time do you get back home?
Nunca [encuentro/encontro] mis lentes.|I never find my glasses.
¿Cuánto [cuesta/costa] este sombrero?|How much does this hat cost?
Nosotros [almorzamos/almuerzamos] a la una.|We eat lunch at one.|Keep the o in nosotros.
¿[Recuerdas/Recordas] su nombre?|Do you remember her name?
Mi abuelo [cuenta/conta] buenas historias.|My grandpa tells great stories.
Muchas plantas [mueren/moren] sin agua.|Many plants die without water.
Los niños [juegan/jugan] fútbol en el parque.|The kids play soccer in the park.|jugar is the only u → ue verb.
Tú [pruebas/probas] comida nueva siempre.|You always try new food.
Hoy [llueve/llove] toda la tarde.|Today it rains all afternoon.|llover shifts o → ue.
! Nosotros puedemos dormir tarde.|Nosotros podemos dormir tarde.|Nosotros never changes stem in the present tense.|We can sleep in late.|Nosotros puedimos dormir tarde./Nosotros puedo dormir tarde.`, {
  formula: 'o → ue (and jugar: u → ue) inside the boot  ·  nosotros stays o / u',
  hook: 'Two famous store questions use o → ue every day: ¿Cuánto cuesta? (How much is it?) and ¿Puedo pagar con tarjeta? (Can I pay by card?)',
  trap: 'Watch out for jugar — it changes u → ue (juego, juegas, juega, jugamos, juegan), so never say jugo ("juice") when you mean "I play"!',
  tag: 'verb',
});
P('pr12', 'present', 'A2', 'pido, sirvo, sigo', 'Stem-changers e → i (only -ir verbs)',
  'Only *-ir* verbs ever shift *e → i* inside the boot. Several also adjust spelling to keep their sound in *yo* (*sigo, digo, elijo, corrijo*). *Nosotros* stays unchanged.', `
pedir (yo) = pido / pedo / piedo|I ask for / order
servir (él) = sirve / serve / sierve|he serves
repetir (ustedes) = repiten / repeten / repetimos|you all repeat
seguir (yo) = sigo / siguo / sego|I follow / continue
conseguir (ella) = consigue / consegue / consiga|she gets / finds
Yo [pido/pedo/piedo] tacos al pastor.|I order tacos al pastor.
El mesero [sirve/serve] el café caliente.|The waiter serves the hot coffee.
¿[Repite/Repete] la pregunta, por favor?|Could you repeat the question, please?
Nosotros [seguimos/siguimos] caminando.|We keep walking.|Nosotros stays e.
Tú siempre [dices/deces] la verdad.|You always tell the truth.
¿Dónde [consigues/consegues] ese pan?|Where do you get that bread?
Me [visto/vesto] rápido por la mañana.|I get dressed quickly in the morning.
La mesa [mide/mede] dos metros.|The table measures two meters.
Ella siempre [sonríe/sonre] en las fotos.|She always smiles in photos.|Keep the tilde on sonríe.
La profesora [corrige/correge] los exámenes.|The teacher corrects the exams.
Ellos [compiten/competen] en la final.|They compete in the final.
Yo [elijo/eligo/elejo] el sabor de mango.|I choose the mango flavor.|g changes to j before o.
! Nosotros pidimos la cuenta.|Nosotros pedimos la cuenta.|Nosotros keeps the e in the present tense: pedimos.|We ask for the check.|Nosotros pedemos la cuenta./Nosotros piden la cuenta.`, {
  formula: '-ir verbs only: e → i inside the boot  ·  nosotros keeps e',
  hook: 'Memorize the restaurant trio: pedir (pido la cuenta), servir (sirve la comida), repetir (repito el plato).',
  trap: 'Do not confuse e → i with e → ie: say pido and sigo, never piedo or siego. Also watch elegir → elijo and corregir → corrijo (g → j before o).',
  tag: 'verb',
});
P('pr13', 'present', 'A1', 'tengo, pongo, salgo, hago', '-go yo verbs (irregular only in yo)',
  'Ten core high-frequency verbs snap a *-go* onto the *yo* form and stay mostly normal for everyone else. Only *tener, venir, decir*, and *oír* also shift inside the rest of the boot.', `
tener (yo) = tengo / teno / tienego|I have
poner (yo) = pongo / pono / poneo|I put / set
salir (yo) = salgo / salo / salio|I leave / go out
venir (yo) = vengo / veno / viengo|I come
hacer (yo) = hago / haco / haigo|I do / make
decir (yo) = digo / deco / dizo|I say / tell
oír (yo) = oigo / oo / oyo|I hear
traer (yo) = traigo / trao / trago|I bring
caer (yo) = caigo / cao / cago|I fall
valer (yo) = valgo / valo / vale|I am worth
Siempre [hago/haco] la cama temprano.|I always make the bed early.
Yo [traigo/trago] el postre a la cena.|I am bringing dessert to dinner.|Never write trago (which means swallow).
No [oigo/oo] bien; habla más fuerte.|I cannot hear well; speak louder.
¿Dónde [pongo/pono] estas cajas?|Where do I put these boxes?
Yo [vengo/viengo] con ustedes hoy.|I am coming with you all today.
Si corro aquí, me [caigo/cao].|If I run here, I will fall.
> Yo tengo un_amigo en Guatemala.|I have a friend in Guatemala.|Tengo un amigo en Guatemala.
! Yo haco mi tarea por la noche.|Yo hago mi tarea por la noche.|Hacer becomes hago in yo (and hace for él/ella).|I do my homework at night.|Yo hago mi tarea ayer./Yo hace mi tarea por la noche.`, {
  formula: 'yo → -go / -igo: tengo, pongo, salgo, vengo, hago, digo, oigo, traigo, caigo, valgo',
  hook: 'Watch the twin pairs: traer → traigo and caer → caigo both slide in an extra i before -go!',
  trap: 'Do not drag the g into other forms: yo salgo but tú sales, yo pongo but ella pone, yo hago but él hace, yo digo but tú dices.',
  tag: 'verb',
});
P('pr14', 'present', 'A2', 'conozco, escojo, construyo', '-zco, -jo, -go, and -uyo spelling shifts in yo',
  'Many verbs tweak the *yo* form (or the whole boot for *-uir*) strictly to *preserve their sound* before *-o*. Notice the pattern: *-cer/-cir → -zco*, *-ger/-gir → -jo*, *-guir → -go*, and *-uir → -uyo*.', `
conocer (yo) = conozco / conoco / conezo|I know (person/place)
conducir (yo) = conduzco / conduco / condueco|I drive
traducir (yo) = traduzco / traduco / tradujo|I translate
ofrecer (yo) = ofrezco / ofreco / ofrecio|I offer
parecer (yo) = parezco / pareco / parego|I seem / look like
producir (yo) = produzco / produco / produgo|I produce
escoger (yo) = escojo / escogo / escozco|I choose
recoger (yo) = recojo / recogo / recozco|I pick up
proteger (yo) = protejo / protego / protezco|I protect
seguir (yo) = sigo / siguo / sico|I follow
distinguir (yo) = distingo / distinguo / distinjo|I distinguish
construir (yo) = construyo / construo / construgo|I build
huir (yo) = huyo / huo / hugo|I flee
Yo [traduzco/traduco] documentos al español.|I translate documents into Spanish.
Siempre [escojo/escogo] la mesa junto a la ventana.|I always pick the table by the window.
Ellos [construyen/construen] una escuela nueva.|They are building a new school.|In -uir verbs, y appears in the whole boot: construyo, construyes, construye, construyen.
Nosotros [huimos/huyimos] del ruido de la ciudad.|We flee from the city noise.|Nosotros keeps the normal -imos ending.
! Yo conoco a tu hermana.|Yo conozco a tu hermana.|Verbs ending in vowel + cer/cir add z before c in yo.|I know your sister.|Yo conozco tu hermana./Yo conoces a tu hermana.`, {
  formula: 'vowel+cer/cir → -zco  ·  -ger/-gir → -jo  ·  -guir → -go  ·  -uir → -uy- (boot)',
  hook: 'Spanish spelling protects the soft sound: before o, c would turn hard like k and g would turn hard like go — so c adds z (conozco) and g turns into j (protejo).',
  trap: 'In -uir verbs like construir and huir, the y spreads across the WHOLE boot (construyo, construyes, construye, construyen) — only nosotros stays construimos.',
  tag: 'verb',
});
P('pr15', 'present', 'A2', 'sé nadar, conozco a Ana', 'saber vs conocer (facts/skills vs familiarity)',
  'Both mean "to know", never swap them. *Saber* covers *facts, information, and skills* (saber + infinitive). *Conocer* covers *people (with personal a), places, and things* you are familiar with. Preview: in the preterite, *supe* = found out, *conocí* = met for the first time.', `
Yo [sé/conozco] dónde vive Lucas.|I know where Lucas lives.|Facts and clauses take saber.
¿Tú [sabes/conoces] tocar la guitarra?|Do you know how to play the guitar?|Skills (+ infinitive) take saber.
Nosotros [conocemos/sabemos] muy bien Cartagena.|We know Cartagena very well.|Familiarity with a place takes conocer.
Yo [conozco a/sé a/conozco] tu jefe.|I know your boss.|Knowing a person takes conocer + personal a.
Ella no [sabe/conoce] la respuesta.|She does not know the answer.|Information takes saber.
¿[Conoces/Sabes] un buen restaurante aquí?|Do you know a good restaurant here?|Being familiar with a place takes conocer.
Ellos [saben/conocen] que llegamos hoy.|They know that we arrive today.|saber que + clause.
Yo [conozco/sé] esta canción.|I am familiar with this song.|Recognizing a song or work takes conocer.
¿[Sabes/Conoces] cuánto cuesta el boleto?|Do you know how much the ticket costs?|Indirect questions take saber.
No [sé/conozco] nadar todavía.|I do not know how to swim yet.|Do NOT add cómo before the infinitive (sé nadar, not sé cómo nadar).
Ayer [conocí/conocía] a Sofía en la fiesta.|Yesterday I met Sofía at the party.|Preterite of conocer means met for the first time.
Anoche [supe/sabía] la noticia.|Last night I found out the news.|Preterite of saber means found out.
! Conozco cómo hablar español.|Sé hablar español.|Skills take saber + bare infinitive (no cómo).|I know how to speak Spanish.|Sé cómo a hablar español./Conozco hablar español.
! Yo sabo la verdad.|Yo sé la verdad.|The yo form of saber is irregular: sé (with tilde!).|I know the truth.|Yo se la verdad./Yo conozco la verdad.`, {
  formula: 'saber = facts, que…, infinitive (skills)  ·  conocer = people (+ a), places, familiarity',
  hook: 'Yo sé = I know a fact (never sabo!). Yo conozco = I know a person or place (add personal a before people: conozco a Ana).',
  trap: 'Do not translate "know how to" as saber cómo + verb — drop cómo and say sé manejar, sé cocinar, sé nadar.',
  tag: 'verb',
});
P('pr16', 'present', 'A1', 'me gusta el café, me duele la cabeza', 'gustar and reverse-construction verbs',
  'With *gustar* and its cousins, the *thing* is the grammatical subject, so the verb agrees with it (*gusta* singular or infinitive, *gustan* plural). The person experiencing it goes in front as an indirect pronoun (*me, te, le, nos, les*).', `
A mí me [gusta/gustan/gusto] el café.|I like coffee.|Subject is el café (singular).
Me [gustan/gusta/gusto] los tacos de pollo.|I like chicken tacos.|Subject is los tacos (plural).
Nos [encanta/encantan] bailar salsa.|We love to dance salsa.|Infinitive actions always take singular.
Me [duele/duelen] la cabeza hoy.|My head hurts today.|Literally: the head hurts to me.
A él le [duelen/duele] las piernas.|His legs hurt.|Subject is las piernas (plural).
Nos [faltan/falta] cinco dólares.|We are short five dollars (five dollars are missing).|Plural subject (cinco dólares) takes faltan.
Me [sobra/sobran] tiempo esta tarde.|I have spare time this afternoon.|sobrar = to be left over / extra.
No me [importa/importan] la lluvia.|I do not mind the rain.|importar = to matter to.
¿Te [interesa/interesan] la historia?|Are you interested in history?|interesar = to interest.
Me [parece/parecen] una excelente idea.|It seems like an excellent idea to me.|parecer = to seem.
Esos zapatos te [quedan/queda] muy bien.|Those shoes fit you very well.|quedar = to fit or suit.
Me [molesta/molestan] el ruido de la calle.|The street noise bothers me.|molestar = to bother.
Tu primo me [cae/caigo] muy bien.|I really like your cousin (as a person).|caer bien/mal = to make a good/bad impression.
Me [da/dan] igual adónde vamos.|It is all the same to me where we go.|dar igual = to not care either way.
Me [dan/da] miedo las arañas.|Spiders scare me.|Plural subject las arañas takes dan.
Hace [falta/faltan] más sal en la sopa.|More salt is needed in the soup.|hacer falta = to be needed / missing.
! Yo gusto la música latina.|Me gusta la música latina.|Never conjugate gustar for the person: la música is the subject.|I like Latin music.|Yo me gusta la música latina./Me gusto la música latina.`, {
  formula: '(A + person) + me/te/le/nos/les + gusta (sg/inf) / gustan (pl) + subject',
  hook: 'Flip the English in your head: "The tacos please me" → Me gustan los tacos. Plural thing = -n on the verb.',
  trap: 'With people you like as friends, use caer bien (tu hermana me cae bien), NOT gustar (gustar for a person usually means romantic attraction!).',
  tag: 'verb',
});
P('pr17', 'present', 'A2', 'estoy comiendo, sigo esperando', 'estar + gerundio and continuous aspect helpers',
  'Form the gerundio with *-ando* (*-ar*) and *-iendo* (*-er/-ir*; *-yendo* after a vowel like *leyendo, oyendo*). Spanish also pairs it with *andar, llevar, seguir, ir,* and *venir* for rich ongoing nuances — and *never* uses it for future plans.', `
hablar → gerundio = hablando / habliendo / hablo|speaking
comer → gerundio = comiendo / comando / comido|eating
leer → gerundio = leyendo / leiendo / leido|reading
dormir → gerundio = durmiendo / dormiendo / dormido|sleeping
pedir → gerundio = pidiendo / pediendo / pedido|ordering / asking
Ahora mismo [estoy comiendo/como a futuro/estoy comer] pozole.|Right now I am eating pozole.|Happening right this second.
[Ando buscando/Estoy buscar] un apartamento nuevo.|I have been going around looking for a new apartment.|andar + gerundio = going about doing (very LatAm!).
[Llevo estudiando/Estoy estudiando] español dos años.|I have been studying Spanish for two years.|llevar + time + gerundio = duration up to now.
Todavía [sigo esperando/estoy seguir] el autobús.|I am still waiting for the bus.|seguir + gerundio = keep on doing.
Poco a poco [voy aprendiendo/estoy aprender] más.|Little by little I am learning more.|ir + gerundio = gradual progress.
Te [vengo diciendo/voy diciendo] eso hace días.|I have been telling you that for days.|venir + gerundio = ongoing up to the present.
Mañana [voy a volar/estoy volando] a Panamá.|Tomorrow I am flying to Panama.|Future plans NEVER use estar + gerundio!
¿Qué [estás haciendo/estás hacer]?|What are you doing?|Use regular -iendo: haciendo.
Los chicos [están jugando/están juguendo] afuera.|The kids are playing outside.|jugar has no stem change in gerundio.
El bebé [está durmiendo/está dormiendo] ahora.|The baby is sleeping right now.|o → u in -ir stem-changing gerundios (durmiendo, muriendo).
! Mañana estoy saliendo para Lima.|Mañana salgo para Lima.|Spanish never uses estar + gerundio for future plans — use present or ir a.|Tomorrow I am leaving for Lima.|Mañana estoy salir para Lima./Mañana saliendo para Lima.
! Estoy leiendo un libro muy bueno.|Estoy leyendo un libro muy bueno.|After a vowel, -iendo turns into -yendo (leyendo, oyendo, trayendo, cayendo).|I am reading a very good book.|Estoy leido un libro muy bueno./Estoy leyendo ayer.`, {
  formula: '-ar → -ando  ·  -er/-ir → -iendo  ·  vowel + -iendo → -yendo  (estar / andar / llevar / seguir / ir / venir)',
  hook: 'In Latin America, andar + gerundio sounds effortlessly natural: ¿Qué andas haciendo? (What have you been up to?) Ando trabajando mucho.',
  trap: 'Never say Estoy viniendo mañana ("I am coming tomorrow"). Reserve estar + gerundio strictly for actions happening RIGHT NOW, and use simple present or ir a for the future.',
  tag: 'verb',
});

/* ---------- Pronouns ---------- */
P('po1', 'pronouns', 'A1', 'lo veo, la compro, los tengo', 'Direct object pronouns (Latin American standard)',
  'Replace the noun that *directly* receives the action with *me, te, lo, la, nos, los, las*. Latin America keeps the etymological split cleanly: *lo/los* for masculine (people AND things), *la/las* for feminine.', `
¿Ves el carro? Sí, [lo/la/le] veo.|Do you see the car? Yes, I see it.|el carro = masculine singular (lo).
¿Tienes la llave? Sí, [la/lo/le] tengo.|Do you have the key? Yes, I have it.|la llave = feminine singular (la).
¿Invitas a Juan? Sí, [lo/le/la] invito.|Are you inviting Juan? Yes, I am inviting him.|LatAm uses lo for male direct objects (avoid Spain leísmo).
¿Conoces a Sofía? Sí, [la/lo/le] conozco.|Do you know Sofía? Yes, I know her.|Direct object Sofía = la.
¿Compras los boletos? Sí, [los/las/les] compro.|Are you buying the tickets? Yes, I am buying them.|Masculine plural = los.
¿Hiciste las tareas? Sí, [las/los/les] hice.|Did you do the homework? Yes, I did it.|Feminine plural = las.
Mi mamá [me/yo/mí] llama cada domingo.|My mom calls me every Sunday.|Direct object "me" = me.
¿[Te/Tú/Ti] ayudo con las maletas?|Should I help you with the bags?|Direct object "you" = te.
El profesor [nos/nosotros] escucha con atención.|The teacher listens to us closely.|Direct object "us" = nos.
> ¿El libro? Yo lo_compré ayer.|The book? I bought it yesterday.|Lo compré ayer.
> A tus primos los_vimos en el_centro.|We saw your cousins downtown.|Vimos a tus primos en el centro.
! ¿Dónde está mi mochila? No lo encuentro.|¿Dónde está mi mochila? No la encuentro.|Mochila is feminine, so its pronoun must be la.|Where is my backpack? I cannot find it.|No le encuentro./No los encuentro.
! A Carlos le veo en el parque.|A Carlos lo veo en el parque.|Standard Latin American Spanish uses lo (not le) for male direct objects.|I see Carlos in the park.|A Carlos la veo en el parque./A Carlos los veo en el parque.
No [los/les] entiendo cuando hablan muy rápido.|I do not understand them when they speak fast.|In LatAm, masculine plural direct object is los.`, {
  formula: 'me, te, lo, la, nos, los, las  (placed BEFORE the conjugated verb)',
  hook: 'Direct object pronouns match their articles: el → lo, la → la, los → los, las → las.',
  trap: 'Unlike central Spain (leísmo: le veo a Juan), standard Latin American Spanish uses lo/los for male direct objects: lo veo, los llamo.',
  tag: 'pronoun',
});
P('po2', 'pronouns', 'A2', 'le di el libro a Ana', 'Indirect object pronouns and redundant le/les',
  'Indirect pronouns (*me, te, le, nos, les*) answer "to whom" or "for whom". Notice two rules: *le/les* ignores gender, and Spanish *requires* a redundant *le/les* even when you already name the recipient (*Le di el libro a Ana*).', `
[Le/Lo] di el libro a Ana.|I gave the book to Ana.|Mandatory redundant le even with a Ana!
[Les/Los] escribí un correo a mis padres.|I wrote an email to my parents.|Plural recipient a mis padres requires les.
¿[Me/Yo] pasas la sal, por favor?|Could you pass me the salt, please?|to me = me.
[Te/Tu] traje un regalo de Oaxaca.|I brought you a gift from Oaxaca.|for you = te.
La médica [nos/nosotros] explicó el plan.|The doctor explained the plan to us.|to us = nos.
Nunca [le/la] digo mentiras a mi mamá.|I never tell lies to my mom.|le has NO gender difference (him, her, usted).
[Les/Los] pregunté la hora a unos señores.|I asked some gentlemen the time.|Plural indirect = les.
¿Qué [le/lo] regalaste a tu papá?|What did you gift your dad?|to him = le.
Ella [me/a mí] mandó una foto.|She sent me a photo.|Use me before the verb.
> Le mandé flores a_mi_abuela.|I sent flowers to my grandma.|A mi abuela le mandé flores.
> Les compramos dulces a_los_niños.|We bought candy for the kids.|A los niños les compramos dulces.
! Di el libro a Ana.|Le di el libro a Ana.|Spanish requires the redundant le whenever there is an indirect recipient.|I gave the book to Ana.|Lo di el libro a Ana./Di le el libro a Ana.
! Lo presté mi carro a Carlos.|Le presté mi carro a Carlos.|Carlos receives the car indirectly, so use le (never lo).|I lent my car to Carlos.|La presté mi carro a Carlos./Les presté mi carro a Carlos.
A usted [le/lo] queda muy bien ese saco.|That jacket looks really good on you (formal).|usted takes le as indirect object.`, {
  formula: 'me, te, le, nos, les  +  conjugated verb  (+ a + recipient)',
  hook: 'Indirect le/les is gender-blind — to him, to her, and to usted are ALL le. And whenever "a + person" appears, double it with le or les!',
  trap: 'Leaving out le in Le di el libro a Ana sounds noticeably incomplete in Spanish — always keep the redundant le/les.',
  tag: 'pronoun',
});
P('po3', 'pronouns', 'A2', 'se lo di, se la mandé', 'Double object pronouns: why le lo becomes se lo',
  'Always put the *indirect* pronoun first (*who*) and the *direct* pronoun second (*what*): **I-D**. Whenever *le* or *les* bumps into *lo, la, los,* or *las*, it morphs into *se* so you never trip over "le lo".', `
I give it (el libro) to her = se lo doy / le lo doy / lo se doy|I give it to her
She sends them (las fotos) to him = se las manda / le las manda / la se manda|She sends them to him
I tell it (la verdad) to them = se la digo / les la digo / se lo digo|I tell it to them
We bring it (el café) to you = te lo traemos / lo te traemos / se lo traemos|We bring it to you
He buys them (los boletos) for me = me los compra / los me compra / se los compra|He buys them for me
¿Me prestas tu pluma? Sí, [te la/la te/se la] presto.|Will you lend me your pen? Yes, I lend it to you.
¿Le dijiste la noticia a Luis? Sí, [se la/le la/se lo] dije.|Did you tell Luis the news? Yes, I told it to him.
¿Les enviaste los archivos? Sí, [se los/les los/se las] envié.|Did you send them the files? Yes, I sent them to them.
¿Me traes el pan? Sí, [te lo/me lo/se lo] traigo ahora.|Are you bringing me the bread? Yes, I am bringing it to you right now.|Only le/les change to se — me, te, and nos stay the same.
A Marta, [se lo/le lo] explico mañana.|To Marta, I will explain it to her tomorrow.|Clarify ambiguous se with a Marta / a ellos / a usted.
No [se los/les los] prestes a nadie.|Do not lend them to anyone.|le/les → se even inside negative commands.
> Mañana se_lo devuelvo a_tu_hermano.|Tomorrow I will return it to your brother.|Se lo devuelvo a tu hermano mañana.
! Le lo compré para su cumpleaños.|Se lo compré para su cumpleaños.|le/les before lo/la/los/las is forbidden — change le to se.|I bought it for him/her for his/her birthday.|Les lo compré para su cumpleaños./Lo le compré para su cumpleaños.
! Lo me diste ayer.|Me lo diste ayer.|Indirect (person: me) ALWAYS comes before direct (thing: lo).|You gave it to me yesterday.|Me le diste ayer./Se lo diste ayer.`, {
  formula: 'ID order: (me / te / se / nos)  +  (lo / la / los / las)  ·  le/les → se',
  hook: 'Two rules: People first, Things second (me lo, te la, nos los). And whenever two L-words collide (le lo, les la), turn the first L into S: se lo, se la!',
  trap: 'Since se can mean to him, to her, to usted, or to them, add a ella / a ellos / a usted at the end whenever context leaves it ambiguous.',
  tag: 'pronoun',
});
P('po4', 'pronouns', 'A2', 'lo voy a ver / voy a verlo', 'Pronoun placement and written accent marks',
  'Put object pronouns *before* a conjugated verb, *OR* glue them to the end of an *infinitive, gerundio,* or *affirmative command*. Negative commands *always* keep pronouns in front. When attaching adds syllables, add a tilde to protect the original stress!', `
¿Vas a comprar el pan? Sí, [lo voy a comprar/voy a lo comprar].|Yes, I am going to buy it.|Or attached: voy a comprarlo.
Voy a [verlo/lo ver] mañana.|I am going to see him tomorrow.|Attached to infinitive is valid and natural.
Estoy [buscándolo/buscandolo] por toda la casa.|I am looking for it all over the house.|Original stress bus-CAN-do needs a tilde when -lo is added!
No [me digas/digasme/dime no] eso.|Do not tell me that.|Negative commands MUST place pronouns before the verb.
¡[Dímelo/Dimelo/Me lo di]!|Tell it to me!|Affirmative command + 2 pronouns = mandatory tilde on DÍ-me-lo.
Quiero [decírtelo/decirtelo] en persona.|I want to tell it to you in person.|Infinitive + 2 pronouns needs tilde on -cír-.
Ella está [leyéndolas/leyendolas] ahora.|She is reading them right now.|Original stress le-YEN-do keeps its tilde: leyéndolas.
No [lo compres/cómpralo no] todavía.|Do not buy it yet.|Negative command: before the verb.
¡[Explícamelo/Explicamelo], por favor!|Explain it to me, please!|Stress stays on plí → tilde required.
Te [estoy llamando/estoy te llamando] ahora.|I am calling you right now.|Never wedge a pronoun BETWEEN estar and the gerundio!
> Quiero darte un_abrazo hoy.|I want to give you a hug today.|Te quiero dar un abrazo hoy.
! No compra lo ahora.|No lo compres ahora.|Negative commands place the pronoun in front and use subjunctive.|Do not buy it right now.|No cómpralo ahora./Cómpralo no ahora.
! Voy a lo hacer mañana.|Voy a hacerlo mañana.|Never put a pronoun directly before an infinitive.|I am going to do it tomorrow.|Voy a hacer lo mañana./Voy hacerlo mañana.
! ¡Mandamelo hoy!|¡Mándamelo hoy!|Attaching two pronouns creates an esdrújula (stress on 3rd-from-last) which always takes a tilde.|Send it to me today!|¡Mandameló hoy!/¡Me lo manda hoy!`, {
  formula: 'BEFORE conjugated verb & negative commands  ·  ATTACHED to infinitive, gerundio, affirmative command',
  hook: 'Pronouns love the two ends of a verb sandwich (lo voy a comprar OR voy a comprarlo) — never squeeze them into the middle!',
  trap: 'Adding pronouns shifts the syllable count from the end, so mark the original stressed vowel with a tilde: buscando → buscándolo, dime → dímelo, explicar → explicármelo.',
  tag: 'pronoun',
});
P('po5', 'pronouns', 'A1', 'me llamo, me levanto, me voy', 'Reflexive verbs (daily routines and meaning shifts)',
  'Reflexive verbs carry *-se* on the infinitive and match the subject with *me, te, se, nos, se*. Many describe daily routines (*ducharse, levantarse*), while others *change meaning* when reflexive (*ir* = go vs *irse* = leave; *dormir* = sleep vs *dormirse* = fall asleep).', `
Yo [me llamo/llamo me/te llamo] Sofía.|My name is Sofía.|Literally: I call myself Sofía.
¿A qué hora [te levantas/levantas te] los lunes?|What time do you get up on Mondays?|levantarse = get oneself up.
Ella [se ducha/ducha se] con agua fría.|She showers with cold water.|ducharse = take a shower.
Los niños [se acuestan/acuestan se] a las nueve.|The kids go to bed at nine.|acostarse also shifts o → ue.
Nosotros [nos despertamos/se despertamos] temprano.|We wake up early.|despertarse also shifts e → ie.
Ya es tarde, [me voy/voy me] a casa.|It is late, I am heading off (leaving) to home.|irse = to leave / take off.
[Ponte/Pon te] el suéter; hace frío.|Put on your sweater; it is cold.|Do NOT say mi suéter with reflexives — use el/la!
Me [quito/quitar] los zapatos al entrar.|I take off my shoes when entering.|Use los zapatos, not mis zapatos.
Siempre [me duermo/duermo] en el avión.|I always fall asleep on the plane.|dormirse = fall asleep (vs dormir = sleep).
¿[Te diste cuenta/Diste cuenta] del error?|Did you notice the mistake?|darse cuenta de = realize / notice.
Él siempre [se queja/queja] del tráfico.|He always complains about traffic.|quejarse de = complain about.
Necesito [ducharme/me duchar] antes de salir.|I need to shower before going out.|Pronoun matches yo: -me!
! Me lavo mis manos antes de comer.|Me lavo las manos antes de comer.|With body parts and clothes, reflexives use el/la/los/las instead of mi/tu/su.|I wash my hands before eating.|Lavo mis manos antes de comer./Me lavo sus manos antes de comer.
> Nosotros nos_vemos mañana temprano.|We will see each other early tomorrow.|Mañana temprano nos vemos.`, {
  formula: 'yo me · tú te · él/ella/usted se · nosotros nos · ellos/ustedes se',
  hook: 'Spot the meaning boost: ir = go to vs irse = leave; dormir = sleep vs dormirse = fall asleep; poner = put vs ponerse = put on clothes or become.',
  trap: 'Never double up with possessives on body parts or clothing: say me cepillo los dientes and se pone la chaqueta, NOT mis dientes or su chaqueta.',
  tag: 'pronoun',
});
P('po6', 'pronouns', 'A2', 'nos vemos, se abrazaron', 'Reciprocal se and nos (each other)',
  'When two or more people do something *to each other*, Spanish simply uses the plural reflexive pronouns *nos* or *se*. Add *el uno al otro*, *entre sí*, or *mutuamente* whenever you need to distinguish "each other" from "themselves".', `
¡[Nos vemos/Se vemos] el lunes!|See you on Monday!|Literally: we see each other Monday.
Ellos [se quieren/los quieren] muchísimo.|They love each other very much.|Reciprocal se = each other.
¿Cuándo [se conocieron/conocieron] ustedes?|When did you two meet (each other)?|conocer + se = meet each other.
Al llegar, [se abrazaron/abrazaron se] fuerte.|Upon arriving, they hugged each other tightly.|Reciprocal action in the preterite.
Nosotros [nos entendemos/nos entiende] sin hablar.|We understand each other without speaking.|Mutual understanding uses nos.
Mis vecinos nunca [se saludan/saludan].|My neighbors never greet each other.|Plural subject + se.
Nos [escribimos/escriben] todas las semanas.|We write to each other every week.|Reciprocal indirect action.
Ustedes [se parecen/se parece] mucho.|You two look a lot alike (resemble each other).|parecerse = resemble each other.
Los perros [se miran/se mira] en el espejo.|The dogs look at themselves in the mirror.|Context shows reflexive vs reciprocal; add mutuamente if unclear.
Ellos [se ayudan/ayudan] mutuamente en el proyecto.|They help each other on the project.|mutuamente removes all doubt.
> Mis papás se_conocieron en Medellín.|My parents met in Medellín.|En Medellín se conocieron mis papás.
> Nosotros nos_llamamos todos los_días.|We call each other every day.|Todos los días nos llamamos.
! Ellos miran a ellos cuando hablan.|Ellos se miran cuando hablan.|Use reciprocal se to say "each other".|They look at each other when they speak.|Ellos se mira cuando hablan./Ellos les miran cuando hablan.
¿Todavía [se hablan/hablan] después de la pelea?|Do they still talk to each other after the fight?|hablarse = speak to each other.`, {
  formula: 'nos + verb (we… each other)  ·  se + verb (they / you all… each other)',
  hook: 'You already know a reciprocal verb from day one: ¡Nos vemos! literally says "We see each other!"',
  trap: 'In ambiguous cases like se miran ("they look at themselves" vs "each other"), tack on mutuamente or el uno al otro to clarify.',
  tag: 'pronoun',
});
P('po7', 'pronouns', 'B1', 'se me olvidó, se le perdió', 'Accidental / unintentional se',
  'To shift blame away and say something happened *by accident*, use *se + indirect pronoun (me/te/le/nos/les) + 3rd-person verb*. The *thing* is the subject, so the verb turns *plural* if the object is plural!', `
¡[Se me olvidó/Me olvidé] el paraguas!|I accidentally forgot my umbrella!|Literally: the umbrella forgot itself on me.
Se me [olvidaron/olvidó] las llaves en casa.|I accidentally left my keys at home.|las llaves (plural) → olvidaron!
¿Se [te cayó/caíste] el celular?|Did you accidentally drop your phone?|caerse = drop / fall unintentionally.
A Pedro se [le perdió/perdió] la cartera.|Pedro lost his wallet.|Add a Pedro to clarify le.
Se [nos rompió/rompimos] un vaso en la cocina.|We accidentally broke a glass in the kitchen.|Sounds blameless and native!
Se [me acabó/acabé] la batería.|My battery ran out on me.|acabarse = run out of.
Se [me quedó/quedé] la chaqueta en tu carro.|I accidentally left my jacket in your car.|Super common everyday LatAm phrasing!
A Luisa se [le quemó/quemó] el arroz.|Luisa accidentally burned the rice.|quemarse = get burned.
Se [te cayeron/cayó] los papeles.|You dropped the papers.|Plural subject → cayeron.
Se [nos acabaron/acabó] los huevos.|We ran out of eggs.|Plural subject → acabaron.
Se [le rompieron/rompió] los lentes.|His/her glasses broke on him/her.|los lentes → rompieron.
> Se me_olvidó comprar leche hoy.|I forgot to buy milk today.|Hoy se me olvidó comprar leche.
! Se me olvidó las llaves.|Se me olvidaron las llaves.|Las llaves is plural, so the verb must be plural (olvidaron).|I forgot the keys.|Se me olvidó la llave plural./Me se olvidaron las llaves.
! Me se cayó el café.|Se me cayó el café.|se ALWAYS comes first before me, te, le, nos, or les.|I accidentally spilled/dropped the coffee.|Se cayó me el café./Le se cayó el café.`, {
  formula: 'se + me / te / le / nos / les + 3rd-person verb (sg or pl!) + object',
  hook: 'Magic order: SE ALWAYS leads! Think of it as "It broke itself on me" — the best built-in polite excuse in Spanish.',
  trap: 'Watch agreement! If you drop ONE plate: se me cayó el plato. If you drop TWO plates: se me cayeron los platos. Never say me se.',
  tag: 'pronoun',
});
P('po8', 'pronouns', 'B1', 'se habla español, se venden casas', 'Impersonal and passive se',
  'When nobody in particular does the action ("one speaks", "they say", "houses are sold"), use *se*. Keep it *singular* with verbs, clauses, or singular nouns (*se habla español*). Make it *plural* before a plural noun (*se venden casas*).', `
En esta tienda [se habla/hablan] español.|Spanish is spoken in this store.|Singular uncountable noun → habla.
Aquí [se venden/vende] casas y terrenos.|Houses and lots are sold here.|Plural noun (casas) → venden!
[Se dice/Se dicen] que va a llover hoy.|They say / It is said that it will rain today.|se + singular verb + que clause.
¿Cómo [se dice/dice] "receipt" en español?|How do you say "receipt" in Spanish?|Classic impersonal se question.
No [se puede/pueden] fumar aquí.|One cannot / You may not smoke here.|se + singular verb + infinitive.
[Se necesitan/necesita] meseros con experiencia.|Waiters with experience needed.|Plural noun (meseros) → necesitan!
En Colombia [se come/comen] arepa todos los días.|People eat arepa every day in Colombia.|General custom uses impersonal se.
Aquí [se vive/viven] muy tranquilo.|Life is very peaceful here.|No noun subject → singular se vive.
[Se busca/buscan] a dos ingenieros.|Looking for two engineers.|With personal a before people, verb stays singular!
¿Dónde [se compran/compra] los boletos?|Where are tickets bought?|Plural noun (los boletos) → compran.
> Se alquila cuarto cerca del_parque.|Room for rent near the park.|Cerca del parque se alquila cuarto.
! Aquí se vende tacos.|Aquí se venden tacos.|Plural noun tacos forces the plural verb venden.|Tacos are sold here.|Aquí se vendes tacos./Aquí se vendió tacos.
! Se hablan español aquí.|Se habla español aquí.|Español is singular, so the verb stays habla.|Spanish is spoken here.|Se hablas español aquí./Hablan se español aquí.
[Se prohíbe/prohíben] tomar fotos en el museo.|Taking photos is prohibited in the museum.|Infinitive subject = singular verb.`, {
  formula: 'se + sg verb (uncountable / inf / que / personal a)  ·  se + pl verb + plural noun',
  hook: 'Read street signs across Latin America as instant flashcards: Se vende casa, Se venden carros, Se renta departamento, Se buscan meseros.',
  trap: 'With plural people preceded by personal a (se busca a los culpables), grammar flips back to impersonal singular (busca). Without a, match the plural noun (se buscan meseros).',
  tag: 'pronoun',
});
P('po9', 'pronouns', 'A2', 'para mí, contigo, entre tú y yo', 'Prepositional pronouns (mí, ti, conmigo, contigo)',
  'After prepositions (*para, de, sin, por, a, hacia, con*), *yo* becomes *mí* (with tilde!) and *tú* becomes *ti* (NO tilde!). With *con*, glue them into *conmigo, contigo,* and *consigo*. Six words like *entre, según,* and *hasta* are exceptions and keep *tú/yo*.', `
Este regalo es para [mí/yo/mi].|This gift is for me.|mí takes a tilde to separate it from mi (my).
No puedo vivir sin [ti/tú/tí].|I cannot live without you.|ti NEVER takes a tilde!
¿Quieres venir [conmigo/con mí/con yo]?|Do you want to come with me?|con + mí ALWAYS becomes conmigo.
Voy a hablar [contigo/con ti/con tú] después.|I will talk with you later.|con + ti ALWAYS becomes contigo.
Él siempre lleva un libro [consigo/con sí].|He always carries a book with himself.|Reflexive con + sí = consigo.
Para [ella/la] el proyecto es fácil.|For her the project is easy.|Third person keeps él, ella, usted, nosotros, ellos.
Esto queda entre [tú y yo/ti y mí].|This stays between you and me.|Exception: entre keeps subject forms!
Según [tú/ti], todo está listo.|According to you, everything is ready.|Exception: según keeps tú/yo.
Hasta [tú/ti] sabes la respuesta.|Even you know the answer.|Exception: hasta ("even") keeps tú/yo.
Todos fueron excepto [yo/mí].|Everyone went except me.|Exception: excepto, menos, salvo keep yo/tú.
Eso es muy importante para [nosotros/nos].|That is very important for us.|After prepositions never use me/te/nos.
¿Por qué estás enojado con [él/lo]?|Why are you mad at him?|With con + él stays two words.
! Compré un café para ti y mi.|Compré un café para ti y mí.|Put a tilde on mí (pronoun), never on ti.|I bought a coffee for you and me.|Compré un café para tí y mi./Compré un café para tú y yo.
! Quiero ir con tú al mercado.|Quiero ir contigo al mercado.|con + ti fuses into contigo.|I want to go with you to the market.|Quiero ir con ti al mercado./Quiero ir comigo al mercado.`, {
  formula: 'prep + mí (tilde!), ti (no tilde!), él/ella/usted  ·  conmigo, contigo, consigo  ·  entre/según/hasta + tú y yo',
  hook: 'Chant: mí has a hat, ti is bare; con + mí = conmigo, con + ti = contigo. Remember: entre tú y yo!',
  trap: 'Writing tí with an accent mark is one of the most frequent spelling errors even among native speakers — ti never needs a tilde because there is no other word spelled ti.',
  tag: 'pronoun',
});

/* ---------- Past Tense ---------- */
P('pa1', 'past', 'A1', 'hablé, hablaste, habló', 'Regular -ar preterite (completed past)',
  'For a finished, one-time action in the past, drop *-ar* and add *-é, -aste, -ó, -amos, -aron*. Notice the *mandatory tildes* on *yo (-é)* and *él/ella/usted (-ó)* — without them, *hablo* means "I speak" instead of "she spoke"!', `
hablar (yo) = hablé / hablo / hablaste|I spoke
hablar (tú) = hablaste / hablastes / habló|you spoke
hablar (él) = habló / hablo / hablaron|he spoke
hablar (nosotros) = hablamos / hablámos / hablaron|we spoke
hablar (ustedes) = hablaron / hablamos / habló|you all spoke
Ayer yo [trabajé/trabajo/trabajó] diez horas.|Yesterday I worked ten hours.|yo preterite ends in -é with tilde.
¿Tú [compraste/comprastes/compré] las frutas?|Did you buy the fruit?|NEVER add an extra -s (comprastes is non-standard).
El mesero [limpió/limpio/limpié] la mesa.|The waiter cleaned the table.|él/ella ends in -ó with tilde!
El verano pasado [viajamos/viajaremos] a Chile.|Last summer we traveled to Chile.|Context tells us hablamos/viajamos is past.
Ustedes [cantaron/cantamos/cantó] increíble anoche.|You all sang amazingly last night.|ustedes/ellos ends in -aron.
Ella [llamó/llamo] hace cinco minutos.|She called five minutes ago.|Watch the tilde: llamo = I call, llamó = she called.
> Anoche cenamos en un restaurante_nuevo.|Last night we had dinner at a new restaurant.|Cenamos en un restaurante nuevo anoche.
! Tú hablastes muy rápido ayer.|Tú hablaste muy rápido ayer.|Standard Spanish tú preterite ends in -aste, NEVER -astes.|You spoke very fast yesterday.|Tú hablaste muy rápido mañana./Tú habló muy rápido ayer.
! Ayer él compro un boleto.|Ayer él compró un boleto.|Without the tilde, compro means "I buy" — compró means "he bought"!|Yesterday he bought a ticket.|Ayer él compré un boleto./Ayer yo compró un boleto.`, {
  gen: 'arPret',
  formula: '-ar preterite  →  -é, -aste, -ó, -amos, -aron',
  hook: 'Two little accent marks carry the whole timeline: hablo (I speak) vs habló (he spoke); hable (command) vs hablé (I spoke).',
  trap: 'Do NOT add -s to the tú preterite! It is hablaste, compraste, llegaste — never hablastes.',
  tag: 'past',
});
P('pa2', 'past', 'A1', 'comí, comiste, comió', 'Regular -er and -ir preterite',
  'Great news: *-er* and *-ir* share *one single set* of preterite endings: *-í, -iste, -ió, -imos, -ieron*. Put tildes on *yo (-í)* and *él/ella/usted (-ió)*.', `
comer (yo) = comí / comi / como|I ate
comer (tú) = comiste / comistes / comió|you ate
comer (ella) = comió / comio / comieron|she ate
comer (nosotros) = comimos / comemos / comieron|we ate
comer (ustedes) = comieron / comimos / comió|you all ate
vivir (yo) = viví / vivo / viviste|I lived
vivir (él) = vivió / vive / vivieron|he lived
Ayer yo [comí/comó/como] en casa.|Yesterday I ate at home.|yo preterite ends in -í.
¿[Escribiste/Escribistes/Escribió] el informe?|Did you write the report?|No trailing -s on tú preterite.
Mi familia [vivió/vive/viví] en Cusco en 2015.|My family lived in Cusco in 2015.|Completed period takes preterite.
Nosotros [aprendimos/aprendemos] mucho en el curso.|We learned a lot in the course.|Context marks -imos as past.
Ellos [salieron/salió/salimos] temprano.|They left early.|ustedes/ellos ends in -ieron.
Usted [abrió/abri/abriste] la puerta.|You opened the door. (formal)|usted takes -ió.
! Nosotros salemos ayer a las ocho.|Nosotros salimos ayer a las ocho.|Preterite of -er/-ir for nosotros is always -imos.|We left yesterday at eight.|Nosotros salieron ayer a las ocho./Nosotros salí ayer a las ocho.`, {
  gen: 'erPret',
  formula: '-er / -ir preterite  →  -í, -iste, -ió, -imos, -ieron',
  hook: 'One table covers BOTH -er and -ir in the past! Just remember the two tildes: -í and -ió.',
  trap: 'Watch out for nosotros: for -ir verbs, vivimos means both "we live" and "we lived" — time markers like ayer or el año pasado resolve it.',
  tag: 'past',
});
P('pa3', 'past', 'A2', 'busqué, llegué, empecé', '-car, -gar, -zar spelling shifts in yo preterite',
  'Only in the *yo* preterite form, verbs ending in *-car, -gar,* and *-zar* shift spelling right before *-é* to preserve the original consonant sound: *c → qu*, *g → gu*, *z → c*. Every other person is 100% regular!', `
buscar (yo) = busqué / buscé / busco|I looked for
practicar (yo) = practiqué / practicé / practico|I practiced
llegar (yo) = llegué / llegé / llego|I arrived
pagar (yo) = pagué / pagé / pago|I paid
jugar (yo) = jugué / jugé / juego|I played
empezar (yo) = empecé / empezé / empiezo|I started
almorzar (yo) = almorcé / almorzé / almuerzo|I ate lunch
comenzar (yo) = comencé / comenzé / comienzo|I began
Ayer [busqué/buscé] mis gafas por horas.|Yesterday I looked for my glasses for hours.
Él [buscó/busquó] sus llaves.|He looked for his keys.|Only yo shifts spelling!
Yo [llegué/llegé] tarde a la cita.|I arrived late to the appointment.
Ya [pagué/pagé] la cuenta con tarjeta.|I already paid the bill by card.
Anoche [empecé/empezé] un libro nuevo.|Last night I started a new book.
Nosotros [almorzamos/almorcamos] juntos.|We ate lunch together.|No shift outside yo.
! Ayer yo pagé el almuerzo.|Ayer yo pagué el almuerzo.|Before é, g needs a silent u (pagué) to stay hard.|Yesterday I paid for lunch.|Ayer yo pago el almuerzo./Ayer él pagué el almuerzo.
! Yo empezé a estudiar en enero.|Yo empecé a estudiar en enero.|Spanish never writes ze/zi — z changes to c before é.|I started studying in January.|Yo empiezo en enero./Yo empezó en enero.`, {
  formula: 'yo preterite only: -car → -qué  ·  -gar → -gué  ·  -zar → -cé',
  hook: 'Pronunciation is boss: c before e sounds like s (so add qu), g before e sounds like h (so add gu), and Spanish never writes ze (so swap z for c).',
  trap: 'Never apply these shifts outside yo! Say yo jugué, but él jugó; yo empecé, but ellos empezaron.',
  tag: 'past',
});
P('pa4', 'past', 'A2', 'pidió, durmió, leyó, construyó', 'Sandal verbs in preterite (e→i, o→u, i→y)',
  'In the preterite, change happens *only on the bottom row* (él/ella/usted and ellos/ustedes — the "sandal"): *-ir* stem-changers shift *e → i* or *o → u*, while vowel-stem *-er/-ir* verbs turn *i → y* (*leyó, oyó, cayó, construyó*).', `
leer (él) = leyó / leió / leo|he read
oír (ustedes) = oyeron / oieron / oyerón|you all heard
caer (ella) = cayó / caió / caí|she fell
creer (ellos) = creyeron / creieron / creyó|they believed
construir (él) = construyó / construió / construí|he built
destruir (ellos) = destruyeron / destruieron / destruió|they destroyed
pedir (ella) = pidió / pedió / pedí|she ordered
dormir (él) = durmió / dormió / durmí|he slept
morir (él) = murió / morió / murí|he died
sentir (ellos) = sintieron / sentieron / sintió|they felt
preferir (ella) = prefirió / preferió / prefirí|she preferred
servir (ustedes) = sirvieron / servieron / sirvió|you all served
repetir (él) = repitió / repetió / repití|he repeated
Ayer él [leyó/leió] todo el capítulo.|Yesterday he read the whole chapter.|i → y between vowels prevents three vowels in a row.
Yo [dormí/durmí] ocho horas anoche.|I slept eight hours last night.|yo stays outside the sandal!
La tormenta [destruyó/destruió] el puente.|The storm destroyed the bridge.|-uir verbs shift i → y in the sandal (no extra tildes in tú/nosotros).
Mi mamá [pidió/pedió] sopa de tortilla.|My mom ordered tortilla soup.|e → i in 3rd person.
! Él dormió en el sofá ayer.|Él durmió en el sofá ayer.|In preterite 3rd person, dormir and morir shift o → u.|He slept on the sofa yesterday.|Él durmi en el sofá./Yo durmió en el sofá.`, {
  formula: '3rd person (sg & pl) only: -ir e → i, o → u  ·  vowel-stem i → y',
  hook: 'Present tense = BOOT (yo, tú, él, ellos). Preterite = SANDAL (bottom row only: él/ella/usted and ellos/ustedes)!',
  trap: 'In -er/-ir vowel stems (leer, oír, creer, caer), keep tildes on í in yo, tú, and nosotros (leí, leíste, leímos) — whereas -uir verbs like construir skip the tilde in construiste and construimos.',
  tag: 'past',
});
P('pa5', 'past', 'A2', 'tuve, estuve, pude, puse, supe', 'Strong UV and U preterites (zero accents!)',
  'A core family of verbs switches to a *UV* or *U* stem and uses *special accent-free endings*: *-e, -iste, -o, -imos, -ieron*. Memorize the stems once and you unlock all six persons instantly.', `
tener (yo) = tuve / tuvé / tení|I had
estar (él) = estuvo / estuvó / estó|he was
andar (yo) = anduve / andé / anduvé|I walked / went around
poder (nosotros) = pudimos / podimos / podemos|we were able to
poner (ustedes) = pusieron / ponieron / puseron|you all put
saber (yo) = supe / supé / sabí|I found out
haber (eso) = hubo / hubó / hay|there was / were
caber (eso) = cupo / cupó / cabió|it fit
Ayer [tuve/tuvé] que trabajar hasta tarde.|Yesterday I had to work late.|No accent on tuve!
Ella [estuvo/estuvó] en Bogotá toda la semana.|She was in Bogotá all week.|No accent on estuvo!
Anoche [anduve/andé] caminando por el centro.|Last night I walked around downtown.|andar becomes anduv-!
No [pude/pudé] abrir la puerta.|I could not open the door.|pude has no tilde.
¿Dónde [pusiste/poniste] las tijeras?|Where did you put the scissors?|poner → pus-.
Ayer [supe/supé] la verdad.|Yesterday I found out the truth.|saber → sup-.
[Hubo/Había] un accidente en la avenida.|There was an accident on the avenue.|Event occurrence uses hubo.
Todo el equipaje [cupo/cabió] en la cajuela.|All the luggage fit in the trunk.|caber → cup-.
! Yo tuvó un día muy largo.|Yo tuve un día muy largo.|Yo takes -e (no tilde) in strong preterites: tuve.|I had a very long day.|Yo tuvé un día largo./Yo tenía ayer un día.`, {
  formula: 'tuve, estuve, anduve, pude, puse, supe, hube, cupe  +  -e, -iste, -o, -imos, -ieron (NO tildes!)',
  hook: 'Strong preterites NEVER take a written accent mark — stress hits the stem (TU-ve, PU-so, ES-tu-vo), not the ending!',
  trap: 'Watch caber (cupo, "it fit") and andar (anduve, "I walked") — never say cabió or andé in standard Spanish.',
  tag: 'past',
});
P('pa6', 'past', 'A2', 'vine, hice/hizo, dije/dijeron', 'Strong I and J preterites (-eron, no i!)',
  'The second half of the strong preterite family uses *I* (*vine, hice, quise*) or *J* (*dije, traje, conduje, traduje, produje*) stems with the same accent-free endings *-e, -iste, -o, -imos*. Crucial twist: *J-verbs drop the i* in *ustedes/ellos* (*-eron*, never *-ieron*)!', `
venir (yo) = vine / vengo / vení|I came
hacer (él) = hizo / hico / hicé|he did / made
hacer (yo) = hice / hize / hací|I did / made
querer (yo) = quise / querí / quisé|I tried / wanted
decir (ellos) = dijeron / dijieron / decieron|they said
traer (ustedes) = trajeron / trajieron / traeron|you all brought
conducir (yo) = conduje / conducí / condugé|I drove
traducir (ella) = tradujo / tradució / tradujó|she translated
producir (ellos) = produjeron / produjieron / producieron|they produced
¿A qué hora [viniste/veniste] ayer?|What time did you come yesterday?|venir → vin-.
Ella [hizo/hico] una cena deliciosa.|She made a delicious dinner.|c → z before o so it keeps the s-sound!
No [quise/querí] molestarte.|I did not mean / want to bother you.|querer → quis-.
Me [dijeron/dijieron] que estás de viaje.|They told me that you are traveling.|Drop the i after j: dijeron.
¿Quiénes [trajeron/trajieron] el hielo?|Who brought the ice?|Drop the i after j: trajeron.
> Ayer él hizo la_comida y yo traje_postre.|Yesterday he made the food and I brought dessert.|Ayer él hizo la comida y traje postre.
! Ellos trajieron los vasos.|Ellos trajeron los vasos.|After j in the preterite, use -eron without i.|They brought the glasses.|Ellos traeron los vasos./Ellos trajo los vasos.
! Él hico su tarea temprano.|Él hizo su tarea temprano.|Before o, hacer changes c to z (hizo) to preserve its soft sound.|He did his homework early.|Él hicé su tarea./Él hizo su tarea mañana.`, {
  formula: 'vine, hice (hizo!), quise  ·  dije, traje, conduje, traduje, produje  +  -eron (NO i!)',
  hook: 'All verbs ending in -ducir march together in the J-club: conducir → conduje, traducir → traduje, producir → produje → -jeron!',
  trap: 'Two classic traps: spelling hizo with z (not hico), and NEVER adding i after j (dijeron, trajeron — never dijieron or trajieron).',
  tag: 'past',
});
P('pa7', 'past', 'A1', 'fui, fue, di, dio, vi, vio', 'ser, ir, dar, and ver in the preterite',
  'Four tiny superstars have *zero accent marks*. *Ser* and *ir* share the exact same forms (*fui, fuiste, fue, fuimos, fueron*) — context tells them apart! *Dar* and *ver* mirror each other (*di/vi, dio/vio*).', `
ser / ir (yo) = fui / fuí / fue|I was / I went
ser / ir (tú) = fuiste / fuistes / fue|you were / you went
ser / ir (él) = fue / fué / fui|he was / he went
ser / ir (ustedes) = fueron / fuimos / fue|you all were / you all went
dar (yo) = di / dí / dé|I gave
dar (ella) = dio / dió / da|she gave
ver (yo) = vi / ví / veo|I saw
ver (ustedes) = vieron / veron / vió|you all saw
Ayer [fui/fuí] al mercado con mi tía.|Yesterday I went to the market with my aunt.|Followed by a/al → ir!
La película [fue/fué] muy buena.|The movie was very good.|Followed by adjective/noun → ser!
¿Qué le [diste/daste] a tu mamá?|What did you give your mom?|dar takes -er/-ir endings in preterite!
Él me [dio/dió] su número.|He gave me his number.|One syllable = NO tilde.
Anoche [vimos/vieron] las estrellas.|Last night we saw the stars.|ver = vi, viste, vio, vimos, vieron.
> El fin_de_semana fuimos a_la_playa.|On the weekend we went to the beach.|Fuimos a la playa el fin de semana.
! Ayer yo vió a Marcos en el tren.|Ayer yo vi a Marcos en el tren.|Yo is vi (no tilde), and él/ella is vio (no tilde).|Yesterday I saw Marcos on the train.|Ayer yo ví a Marcos./Ayer él vi a Marcos.
! El examen fué difícil.|El examen fue difícil.|Fue, fui, dio, and vio are single-syllable words: NEVER write a tilde on them.|The exam was difficult.|El examen estuvo difícil ayer./El examen fuimos difícil.`, {
  formula: 'ser & ir: fui, fuiste, fue, fuimos, fueron  ·  dar: di, diste, dio…  ·  ver: vi, viste, vio… (ZERO tildes!)',
  hook: 'Spot ir vs ser in half a second: fui + a = "I went to"; fui + noun/adjective = "I was". And remember: no single-syllable word here ever takes a tilde!',
  trap: 'Do NOT write fué, fuí, dió, or vió — modern Spanish orthography forbids tildes on all four words.',
  tag: 'past',
});
P('pa8', 'past', 'A2', 'hablaba, comía, vivía', 'Regular imperfect (-aba and -ía)',
  'The imperfect paints *ongoing, repeated, or background* scenes in the past ("used to", "was doing"). *-ar* verbs take *-aba* (tilde ONLY on *nosotros: -ábamos*). *-er* and *-ir* share *-ía* (tilde on EVERY form!).', `
hablar (yo) = hablaba / hablo / hablé|I used to speak / was speaking
hablar (nosotros) = hablábamos / hablabamos / hablamos|we used to speak
hablar (ustedes) = hablaban / hablábamos / hablaba|you all used to speak
comer (yo) = comía / comia / comí|I used to eat / was eating
comer (él) = comía / comió / come|he was eating
vivir (tú) = vivías / vivias / viviste|you used to live
vivir (ellos) = vivían / vivimos / vivieron|they used to live
Cuando era niño, [jugaba/jugué] en la calle.|When I was a kid, I used to play in the street.
Todos los veranos [nadábamos/nadamos] en el río.|Every summer we used to swim in the river.|Repeated past habit takes imperfect.
Nosotros siempre [estudiábamos/estudiabamos] en la biblioteca.|We always studied in the library.|Tilde keeps stress on the á!
Ella [leía/leyó] mientras llovía.|She was reading while it was raining.|Background simultaneous actions take imperfect.
De pequeños [comíamos/comimos] arepas cada domingo.|As kids we used to eat arepas every Sunday.
Yo [vivía/viví] cerca del mar antes.|I used to live near the sea before.
! Nosotros trabajabamos juntos.|Nosotros trabajábamos juntos.|The nosotros -aba form always takes a tilde on the first a: -ábamos.|We used to work together.|Nosotros trabajaba juntos./Nosotros trabajaban juntos.`, {
  gen: 'impReg',
  formula: '-ar → -aba, -abas, -aba, -ábamos, -aban  ·  -er/-ir → -ía, -ías, -ía, -íamos, -ían',
  hook: 'Yo and él/ella match identically in the imperfect (yo hablaba = él hablaba; yo comía = ella comía), so add the subject pronoun whenever context is not clear!',
  trap: 'Every -ía ending carries a tilde on the í, while -aba carries a tilde ONLY on nosotros (-ábamos).',
  tag: 'past',
});
P('pa9', 'past', 'A2', 'era, iba, veía', 'The only 3 irregular imperfect verbs',
  'Out of the entire Spanish language, *only three verbs* are irregular in the imperfect: *ser (era)*, *ir (iba)*, and *ver (veía)*. Every single other verb — even *tener, hacer, decir, estar* — is 100% regular!', `
ser (yo) = era / eraba / seraba|I used to be / was
ser (nosotros) = éramos / eramos / erábamos|we were
ser (ustedes) = eran / era / fueron|you all were
ir (yo) = iba / iría / ibo|I used to go / was going
ir (nosotros) = íbamos / ibamos / fuimos|we used to go
ir (ellos) = iban / iba / fueron|they used to go
ver (yo) = veía / vía / veaba|I used to see / was watching
ver (nosotros) = veíamos / veiamos / vimos|we used to watch
ver (ustedes) = veían / veía / vieron|you all used to watch
Cuando [era/fue] joven, [iba/fui] mucho al cine.|When I was young, I used to go to the movies a lot.
De niños [veíamos/vimos] caricaturas cada sábado.|As kids we used to watch cartoons every Saturday.
Antes [éramos/eramos] cinco en mi familia.|Before, there were five of us in my family.|Tilde on éramos!
Todos los domingos [íbamos/ibamos] a casa de mi abuela.|Every Sunday we went to my grandma's house.|Tilde on íbamos!
Mi barrio [era/estaba] muy tranquilo entonces.|My neighborhood was very quiet back then.
> Nosotros íbamos al_parque cada_tarde.|We used to go to the park every afternoon.|Cada tarde íbamos al parque.
! Yo vía televisión cada noche.|Yo veía televisión cada noche.|Keep the e from ver in the imperfect: veía.|I used to watch TV every night.|Yo veaba televisión./Yo vi televisión cada noche.`, {
  formula: 'ser: era, eras, era, éramos, eran  ·  ir: iba, ibas, iba, íbamos, iban  ·  ver: veía, veías, veía, veíamos, veían',
  hook: 'Only 3 irregulars in the whole language! Think of the movie trio: "It WAS (era) a trip I USED TO GO (iba) to WATCH (veía)."',
  trap: 'Do not forget the written accents on nosotros: éramos and íbamos! And keep the e in veía (never vía).',
  tag: 'past',
});
P('pa10', 'past', 'A2', 'dormía cuando sonó el teléfono', 'Preterite vs Imperfect (camera click vs movie scene)',
  'Think of a movie: *imperfect* is the ongoing scenery, habits, age, clock time, weather, and feelings. *Preterite* is the crisp *camera click* — a completed event or sudden interruption that moves the story forward.', `
[Eran/Fueron] las ocho cuando [llegó/llegaba] Marta.|It was eight o'clock when Marta arrived.|Clock time = imperfect; arrival = preterite!
Yo [dormía/dormí] cuando [sonó/sonaba] la alarma.|I was sleeping when the alarm went off.|Ongoing background interrupted by sudden click.
Mientras [caminábamos/caminamos], [empezó/empezaba] a llover.|While we were walking, it started to rain.|mientras + imperfect; sudden start = preterite.
Cuando [tenía/tuve] diez años, [vivía/viví] en Cali.|When I was ten, I lived in Cali.|Age and ongoing residence = imperfect.
Ayer [compré/compraba] un café y [salí/salía].|Yesterday I bought a coffee and left.|Sequence of completed steps = preterite.
Antes yo [fumaba/fumé], pero ya no.|I used to smoke, but not anymore.|Past habit = imperfect.
La casa [era/fue] vieja y [tenía/tuvo] un jardín grande.|The house was old and had a big garden.|Descriptions take imperfect.
El lunes [hizo/hacía] mucho calor en Monterrey.|On Monday it was very hot in Monterrey.|Defined single-day event = preterite.
De repente [se fue/se iba] la luz.|Suddenly the power went out.|de repente triggers preterite!
Ella [estaba/estuvo] feliz porque [ganó/ganaba] el premio.|She was happy because she won the prize.|Emotion = imperfect; completed win = preterite.
Estuve en Perú [tres semanas/todos los veranos].|I was in Peru for three weeks.|Bounded time span uses preterite (estuve).
Todos los viernes [comíamos/comimos] pizza.|Every Friday we used to eat pizza.|todos los + day signals habitual imperfect.
! Ayer estaba caminando cuando empezaba a llover.|Ayer estaba caminando cuando empezó a llover.|The sudden interruption (started to rain) takes preterite: empezó.|Yesterday I was walking when it started to rain.|Ayer caminé cuando empezó./Ayer caminaba cuando empieza.
! Cuando tuve ocho años, aprendí a nadar.|Cuando tenía ocho años, aprendí a nadar.|Age in the past always uses imperfect: tenía.|When I was eight, I learned to swim.|Cuando tenía ocho años, aprendía./Cuando tuve ocho años, aprendía.`, {
  formula: 'imperfect = background, habit, age, time, description  ·  preterite = completed action, interruption, chain of events',
  hook: 'Spot the trigger words! ayer / de repente / tres veces → preterite. siempre / antes / mientras / todos los días → imperfect.',
  trap: 'When telling a story, imperfect sets the stage ("it was raining, I was tired") and preterite pushes the plot forward ("the door opened, he entered").',
  tag: 'past',
});
P('pa11', 'past', 'B1', 'conocía vs conocí, sabía vs supe', 'Preterite vs Imperfect meaning changers',
  'Seven high-frequency verbs *shift meaning* between imperfect (state/background) and preterite (moment of change, success, or refusal): *conocer, saber, poder, no poder, querer, no querer,* and *tener*.', `
Ya [conocía/conocí] a tu primo desde niño.|I already knew your cousin since childhood.|conocía = knew (ongoing familiarity).
[Conocí/Conocía] a tu primo en la boda.|I met your cousin at the wedding.|conocí = met for the first time!
Todos [sabían/supieron] su secreto.|Everyone knew his secret.|sabían = knew (ongoing state).
Anoche [supe/sabía] que te mudas.|Last night I found out you are moving.|supe = found out!
Antes [podía/pude] correr diez kilómetros.|Before I used to be able to run 10 km.|podía = general past ability.
Al final [pude/podía] terminar el reporte.|In the end I managed to finish the report.|pude = succeeded in doing it!
Por la lluvia, no [pude/podía] llegar a tiempo.|Because of the rain, I failed to arrive on time.|no pude = tried and failed!
[Quería/Quise] descansar toda la tarde.|I wanted to rest all afternoon.|quería = background desire.
[Quise/Quería] llamarte, pero no había señal.|I tried to call you, but there was no signal.|quise = made an attempt.
Le ofrecí ayuda, pero no [quiso/quería].|I offered him help, but he refused.|no quiso = flatly refused!
De niña [tenía/tuve] un gato negro.|As a girl I had a black cat.|tenía = ongoing possession.
Ayer [tuve/tenía] una noticia inesperada.|Yesterday I got/received unexpected news.|tuve = got/received (event).
! Ayer sabía que cancelaron el vuelo.|Ayer supe que cancelaron el vuelo.|"Found out" at a specific moment uses preterite: supe.|Yesterday I found out they canceled the flight.|Ayer sabí que cancelaron./Ayer conocí que cancelaron.
! Lo invité, pero no quería venir.|Lo invité, pero no quiso venir.|Active refusal in the past uses preterite: no quiso.|I invited him, but he refused to come.|Lo invité, pero no quise venir./Lo invité, pero no quiero venir.`, {
  formula: 'conocía (knew) / conocí (met)  ·  sabía (knew) / supe (found out)  ·  pude (managed) / no pude (failed)  ·  quise (tried) / no quiso (refused)  ·  tenía (had) / tuve (got)',
  hook: 'Preterite puts a camera flash on the START or END of the state: knowing starts = met / found out; wanting acts = tried / refused; being able resolves = managed / failed.',
  trap: 'No quería just means "did not want to" (we do not even know if it happened); no quiso means "flatly refused"!',
  tag: 'past',
});
P('pa12', 'past', 'A2', 'he hecho, ha dicho, hemos visto', 'Present perfect and irregular participles',
  'Pair *haber* (*he, has, ha, hemos, han*) with a past participle (*-ado / -ido*) — which *never changes gender or number* after *haber*! Memorize the core irregular participles. Note: Latin America uses present perfect mainly for ongoing or very recent links to "now", preferring *preterite* for most finished events (*ayer fui*, NOT *ayer he ido*).', `
hacer → participio = hecho / hacido / hacho|done / made
decir → participio = dicho / decido / dijido|said / told
poner → participio = puesto / ponido / punido|put / placed
escribir → participio = escrito / escribido / escribo|written
ver → participio = visto / veído / vido|seen
volver → participio = vuelto / volvido / vuelvo|returned
abrir → participio = abierto / abrido / abro|opened
romper → participio = roto / rompido / rompo|broken
morir → participio = muerto / morido / moro|died / dead
cubrir → participio = cubierto / cubrido / cubro|covered
resolver → participio = resuelto / resolvido / resuelvo|solved
freír → participio = frito / freído / frio|fried
imprimir → participio = impreso / impresado / imprimo|printed
¿Ya [has visto/viste has] esa película?|Have you seen that movie yet?|Experiential "ever / yet" uses present perfect in LatAm!
Todavía no [hemos escrito/hemos escribido] el correo.|We still have not written the email.|Never split haber and the participle (no hemos todavía escrito).
Nunca [he comido/he comida] tamales tan ricos.|I have never eaten such tasty tamales.|Participle after haber is ALWAYS masculine singular (-o)!
Hoy no [ha llovido/he llovido/han llovido] todavía.|Today it has not rained yet.|Unfinished "today" links directly to now, and weather stays 3rd person singular.
! Yo he rompido la taza.|Yo he roto la taza.|Romper has an irregular participle: roto (never rompido).|I have broken the cup.|Yo he rota la taza./Yo rompió la taza.`, {
  formula: 'he, has, ha, hemos, han  +  participle (-ado / -ido, invariable!)  ·  13 key irregulars',
  hook: 'Whereas Spain uses he comido even for earlier today, Latin America leans heavily on the preterite (comí hoy) and saves he comido for life experience ("ever/never/still/not yet").',
  trap: 'NEVER wedge a word like no, ya, or nunca between haber and the participle: say ya he comido, NEVER he ya comido. And remember: imprimido exists alongside impreso, though impreso is standard.',
  tag: 'past',
});
P('pa13', 'past', 'B1', 'había salido, habían llegado', 'Pluperfect (the past before the past)',
  'Use *había, habías, había, habíamos, habían* + past participle for an action that had *already happened* before another past moment ("had done").', `
Cuando llegué, el tren ya [había salido/ha salido].|When I arrived, the train had already left.|Earlier past action takes había + participle.
Ella no quiso comer porque ya [había cenado/cenaba].|She did not want to eat because she had already eaten dinner.|Already completed before "did not want".
Nunca [habíamos visto/habíamos veído] nieve antes de ir a Chile.|We had never seen snow before going to Chile.|Prior life experience relative to past trip.
Me di cuenta de que [había olvidado/olvidé antes] mi pasaporte.|I realized that I had forgotten my passport.|Same irregulars apply as present perfect.
Cuando llamaste, ellos ya se [habían acostado/habían acostados].|When you called, they had already gone to bed.|Reflexive pronoun goes before había!
Yo [había hecho/había hacido] toda la tarea antes de las seis.|I had done all the homework before six.|Irregular: hecho.
¿Ya [habías estado/estabas] en Cartagena antes?|Had you already been to Cartagena before?|Asking about prior past visits.
Nos dijeron que la tienda [había cerrado/cerraba].|They told us the store had closed.|Reported past event.
A las ocho, todos [habían terminado/han terminado] el examen.|By eight, everyone had finished the exam.|Completed before past deadline.
Él [había puesto/había ponido] las llaves en la mesa.|He had put the keys on the table.|Irregular: puesto.
Antes del viaje, nunca [habíamos vuelto/habíamos volvido] a esa ciudad.|Before the trip, we had never returned to that city.|Irregular: vuelto.
> Cuando llegamos, ya habían abierto_la_puerta.|When we arrived, they had already opened the door.|Ya habían abierto la puerta cuando llegamos.
! Cuando llegué, ella ya se había ida.|Cuando llegué, ella ya se había ido.|Participles after haber NEVER agree with gender or number — always -o.|When I arrived, she had already left.|Cuando llegué, ella había se ido./Cuando llegué, se había idos.
! Ya había comido cuando me llamabas.|Ya había comido cuando me llamaste.|The later interrupting event takes preterite: llamaste.|I had already eaten when you called me.|Ya comí cuando me habías llamado./Ya había comido cuando me llamas.`, {
  formula: 'había, habías, había, habíamos, habían  +  past participle (invariable)',
  hook: 'Think of two dots on the past timeline: the earlier dot is había + participle ("had left"), the later dot is preterite ("arrived").',
  trap: 'Yo había and él/ella había are identical — and keep pronouns strictly BEFORE había (ya se había ido, NEVER había ya se ido).',
  tag: 'past',
});
P('pa14', 'past', 'B1', 'acabo de llegar, vuelvo a intentar', 'Time-framing verb phrases (hace, llevar, acabar de, volver a)',
  'Four ultra-native Spanish phrases replace whole sentences of English grammar: *hace + time + que* ("have been / ago"), *llevar + time + gerundio* ("have been doing"), *acabar de + inf* ("just did"), and *volver a + inf* ("do again").', `
[Acabo de llegar/Llegué acabo] a casa.|I just got home.|acabar de + inf = just did!
Ella [acababa de salir/acabó de salir] cuando llamaste.|She had just left when you called.|acababa de (imperfect!) = had just done!
[Vuelvo a intentar/Intento volver] mañana.|I will try again tomorrow.|volver a + inf = do something again.
No [vuelvas a decir/digas otra] eso.|Do not say that again.|Negative command with volver a.
[Llevo tres años viviendo/Llevo viviendo tres] en Lima.|I have been living in Lima for three years.|llevar + time + gerundio (no que needed!).
[Llevamos una hora esperando/Esperamos una hora llevando] el bus.|We have been waiting for the bus for an hour.|Negative uses sin + inf: llevo un mes sin fumar.
Llevo dos meses [sin tomar/no tomando] refresco.|I have gone two months without drinking soda.|llevar + time + sin + infinitive!
[Hace dos semanas que llegué/Llegué hace dos que].|I arrived two weeks ago.|hace + time + preterite = X time ago!
[Hace cinco años que vivo/Viví hace cinco años que] aquí.|I have lived here for five years.|hace + time + present = still true now!
Hacía una semana que no [dormía/dormí] bien.|I had not slept well for a week.|hacía + time + imperfect = past duration.
> Acabamos de comer en el_mercado.|We just ate at the market.|Acabamos de comer en el mercado hoy.
> Volvimos a ver esa película ayer.|We watched that movie again yesterday.|Ayer volvimos a ver esa película.
! Acabo llegar de México.|Acabo de llegar de México.|Never drop the de after acabar.|I just arrived from Mexico.|Acabo a llegar de México./Acabo llegando de México.
! Volví intentar el examen.|Volví a intentar el examen.|Volver requires a before the infinitive (volver a hacer).|I tried the exam again.|Volví de intentar el examen./Volví intentando el examen.`, {
  formula: 'acabar de + inf (just did)  ·  volver a + inf (do again)  ·  llevar + time + gerundio/sin+inf  ·  hace + time + que',
  hook: 'Upgrade "just" and "again" immediately: drop recién/otra vez when convenient and use acabo de + inf and vuelvo a + inf like a native.',
  trap: 'Watch the tense after hace + time + que: present = STILL happening (hace dos años que estudio = for 2 years); preterite = AGO (hace dos años que llegué = 2 years ago).',
  tag: 'past',
});

/* ---------- Future & Conditional ---------- */
P('fu1', 'future', 'A1', 'voy a viajar, va a llover', 'ir a + infinitivo (everyday Latin American future)',
  'Across all of Latin America, *ir a + infinitivo* is the default way to talk about the future — near OR far! Only switch to the simple future tense (*-é, -ás, -á*) for extra formality, promises, writing, or probability.', `
Mañana yo [voy a estudiar/estudio a] todo el día.|Tomorrow I am going to study all day.
¿Qué [vas a hacer/vas hacer] este fin de semana?|What are you going to do this weekend?
Creo que [va a llover/va llover] pronto.|I think it is going to rain soon.
Nosotros [vamos a comprar/vamos comprando] una casa el próximo año.|We are going to buy a house next year.|Even distant plans use ir a in LatAm!
Ustedes [van a disfrutar/van a disfrutan] mucho Cusco.|You all are going to enjoy Cusco a lot.
El avión [va a aterrizar/va a aterrizando] en diez minutos.|The plane is going to land in ten minutes.
¿A qué hora [vas a salir/vas saliendo] del trabajo?|What time are you going to leave work?
Ella no [va a poder/no podrá ir] venir hoy.|She is not going to be able to come today.
Nosotros [vamos a ir/vamos ir] a la fiesta juntos.|We are going to go to the party together.|vamos a ir is 100% natural!
¿[Vas a traer/Traes a] tu guitarra?|Are you going to bring your guitar?
Ellos [se van a casar/se van casar] en junio.|They are going to get married in June.|Pronoun can sit before ir (se van a casar) or attach (van a casarse).
> Mañana voy a_empezar mi curso_nuevo.|Tomorrow I am going to start my new course.|Voy a empezar mi curso nuevo mañana.
! Nosotros vamos comer tacos hoy.|Nosotros vamos a comer tacos hoy.|Never skip the preposition a between ir and the infinitive.|We are going to eat tacos today.|Nosotros vamos de comer tacos./Nosotros vamos comiendo tacos.`, {
  formula: 'voy / vas / va / vamos / van  +  a  +  infinitive',
  hook: 'In conversation from Mexico to Argentina, ir a + infinitive handles 90% of future statements — it is the fastest fluent habit you can build.',
  trap: 'Do NOT leave out the a (voy comer is wrong) and do NOT conjugate the second verb (voy a como is wrong).',
  tag: 'future',
});
P('fu2', 'future', 'A2', 'hablaré, comerás, vivirá', 'Simple future (one set of endings on the WHOLE infinitive)',
  'To form the simple future, *keep the entire infinitive* (*-ar, -er,* and *-ir* all share one table!) and snap on *-é, -ás, -á, -emos, -án*. Every ending except *nosotros (-emos)* takes a tilde!', `
hablar (yo) = hablaré / hable / hablaréa|I will speak
comer (tú) = comerás / comerá / comeras|you will eat
vivir (ella) = vivirá / vivira / viviré|she will live
viajar (nosotros) = viajaremos / viajarémos / viajarán|we will travel
llegar (ustedes) = llegarán / llegaran / llegará|you all will arrive
Mañana te [llamaré/llamaras] sin falta.|Tomorrow I will call you without fail.|Simple future adds firmness/promise.
Algún día [hablarás/hablaras] español con fluidez.|Someday you will speak Spanish fluently.
El museo [abrirá/abría] sus puertas en mayo.|The museum will open its doors in May.|Formal/written announcements prefer simple future.
Nosotros [estaremos/estarémos] allí a las cinco.|We will be there at five.|NO tilde on -emos!
Ellos [estudiarán/estudiaran] medicina.|They will study medicine.
Yo [descansaré/descansare] este domingo.|I will rest this Sunday.
¿[Trabajarán/Trabajaran] ustedes mañana?|Will you all work tomorrow?
> Nosotros llegaremos a tiempo al_aeropuerto.|We will arrive at the airport on time.|Llegaremos a tiempo al aeropuerto.
! Nosotros comerémos en casa.|Nosotros comeremos en casa.|The nosotros ending -emos NEVER takes a tilde in the future.|We will eat at home.|Nosotros comeremos ayer./Nosotros comeramos en casa.`, {
  gen: 'futReg',
  formula: 'WHOLE infinitive  +  -é, -ás, -á, -emos, -án  (no tilde on -emos!)',
  hook: 'Only ONE set of endings for -ar, -er, and -ir — and you do not even drop the ending first! Just glue -é, -ás, -á, -emos, -án onto the back.',
  trap: 'Without the tilde, hablará turns into hablara (imperfect subjunctive) and hablarán turns into hablaran — keep those accents sharp!',
  tag: 'future',
});
P('fu3', 'future', 'B1', 'tendré, saldré, haré, diré', 'Irregular future and conditional stems (the 12 rebels)',
  'Only *twelve verbs* modify their stem before the future (*-é, -ás, -á, -emos, -án*) and conditional (*-ía, -ías, -ía, -íamos, -ían*) endings. They group cleanly into three mini-families: **d-swap**, **vowel-drop**, and **shortened**!', `
tener (yo) = tendré / teneré / tenré|I will have
poner (tú) = pondrás / ponerás / ponrás|you will put
salir (nosotros) = saldremos / saliremos / salremos|we will leave
venir (ella) = vendrá / veniría / venrá|she will come
valer (eso) = valdrá / valerá / valrá|it will be worth
poder (yo) = podré / poderé / pudré|I will be able to
saber (tú) = sabrás / saberás / suprás|you will know
haber (eso) = habrá / haberá / habiará|there will be
querer (yo) = querré / quereré / queré|I will want
caber (eso) = cabrá / caberá / cuperá|it will fit
hacer (yo) = haré / haceré / hagaré|I will do / make
decir (ellos) = dirán / decirán / dijirán|they will say
En el futuro [habrá/haberá] más trenes rápidos.|In the future there will be more fast trains.|habrá = there will be (from haber).
¿[Querrás/Quererás] café más tarde?|Will you want coffee later?|Double r in querr-!
No creo que todo [cabrá/caberá] en la bolsa.|I do not think everything will fit in the bag.|caber → cabr-.
> Mañana saldremos temprano y haremos el_viaje.|Tomorrow we will leave early and make the trip.|Saldremos temprano mañana y haremos el viaje.
! Yo teneré mucho trabajo mañana.|Yo tendré mucho trabajo mañana.|Tener drops e and inserts d: tendr- (same stem for conditional tendría).|I will have a lot of work tomorrow.|Yo tenré mucho trabajo./Yo tuviera mucho trabajo.`, {
  formula: 'd-swap: tendr-, pondr-, saldr-, vendr-, valdr-  ·  drop e: podr-, sabr-, habr-, querr-, cabr-  ·  short: har-, dir-',
  hook: 'Learn these 12 stems ONCE and you automatically master BOTH the simple future AND the conditional!',
  trap: 'Watch querré (double r!) and remember the exact same endings still apply (-é, -ás, -á, -emos, -án / -ía, -ías…). Also note hacer compounds like deshacer follow har- (desharé).',
  tag: 'future',
});
P('fu4', 'future', 'B1', '¿qué hora será? serán las tres', 'Future of probability and conjecture',
  'Spanish uses the simple future to express *present guesswork* ("I wonder...", "must be", "probably"). And *future perfect* (*habrá + participio*) guesses about the recent past ("must have").', `
¿Qué hora [será/es seguro]? — [Serán/Son seguramente] las tres.|What time could it be? — It is probably three.|Present guess about clock time!
Juan no contesta; [estará/estuvo] ocupado.|Juan is not answering; he must be busy.|Guess about right now.
¿Quién [llamará/llama nunca] tan tarde?|Who could be calling so late?|Wondering aloud = future of conjecture.
[Tendrá/Tuvo] unos treinta años.|She is probably around thirty years old.|Estimating someone's age right now.
Mi celular no está; [estará/está seguro] en el carro.|My phone is missing; it is probably in the car.|Expressing mild certainty / conjecture.
¿Dónde [estarán/estuvieron] mis llaves?|Where on earth could my keys be?|Everyday LatAm wondering!
¿Qué [estará haciendo/hace ya] Mateo ahora?|What must Mateo be doing right now?|Future of estar + gerundio = conjecture about current action.
El paquete no ha llegado; [habrá habido/hay] retrasos.|The package has not arrived; there must have been delays.|Future perfect = guess about past!
¿Quién [habrá comido/comió probable] el último pastel?|Who could have eaten the last cake?|Wondering about a past event.
María [habrá llegado/llegará ya] a Madrid.|María must have arrived in Madrid by now.|Assumption about a completed trip.
Estarán [cansados/cansar] después del vuelo.|They must be tired after the flight.|Natural LatAm alternative to probablemente están.
> ¿Quién será a esta_hora de la_noche?|Who could that be at this hour of the night?
! Deben ser las cuatro probablemente.|Serán las cuatro.|The most natural LatAm way to say "It is probably four" is the future tense.|It must be four o'clock.|Estarán las cuatro./Fue las cuatro.`, {
  formula: 'future = "must be / probably / I wonder" (now)  ·  habrá + participio = "must have" (past)',
  hook: 'Whenever English says "I wonder where..." or "He must be...", skip translating it word for word — just conjugate the verb in the future!',
  trap: 'Context makes the difference: Estará en casa can mean "He will be home later" OR "He is probably home right now".',
  tag: 'future',
});
P('fu5', 'future', 'B1', 'hablaría, podría, me daría', 'Conditional tense (hypotheticals and polite requests)',
  'Take the *WHOLE infinitive* (or the same 12 irregular stems from future!) and add *-ía, -ías, -ía, -íamos, -ían*. Every single form carries a tilde on the *í*. Use it for *"would"* and *ultra-polite requests*.', `
hablar (yo) = hablaría / hablaria / hablaba|I would speak
comer (tú) = comerías / comerias / comías|you would eat
vivir (nosotros) = viviríamos / viviriamos / vivimos|we would live
poder (usted) = ¿podría? / ¿puede? / ¿podía?|could you? (polite)
dar (usted) = ¿me daría? / ¿me dio? / ¿me dará?|would you give me?
¿[Podría/Pueda] traer la cuenta, por favor?|Could you bring the check, please?|Polite restaurant staple!
Yo en tu lugar [aceptaría/aceptaré] el trabajo.|In your place, I would accept the job.|Hypothetical advice.
¿Me [daría/daba] un vaso de agua?|Would you give me a glass of water?|Very polite request.
Me [encantaría/encanto] ir al concierto contigo.|I would love to go to the concert with you.|Natural LatAm polite acceptance.
¿Te [importaría/importas] cerrar la ventana?|Would you mind closing the window?|Polite favor.
Nosotros [iríamos/fuimos], pero no tenemos tiempo.|We would go, but we do not have time.|Hypothetical blocked by reality.
Dijo que [llegaría/llegará] a las ocho.|He said he would arrive at eight.|Future-in-the-past after said/thought!
> A mí me_gustaría reservar una_mesa para_dos.|I would like to reserve a table for two.|Me gustaría reservar una mesa para dos.
! Yo me iré si tuviera dinero.|Yo me iría si tuviera dinero.|Pair si + imperfect subjunctive with conditional (-ía), not future.|I would go if I had money.|Yo me iba si tuviera dinero./Yo me fui si tuviera dinero.`, {
  gen: 'condReg',
  formula: 'WHOLE infinitive (or 12 irregular stems)  +  -ía, -ías, -ía, -íamos, -ían',
  hook: 'Upgrade blunt requests instantly: ¿Puede? → ¿Podría?, Quiero → Quisiera / Me gustaría, ¿Me da? → ¿Me daría?',
  trap: 'Do NOT confuse conditional (comería = "would eat") with imperfect (comía = "used to eat") — keep the full infinitive -er/-ir inside conditional!',
  tag: 'future',
});
P('fu6', 'future', 'B2', 'tendría veinte años, viajaría mañana', 'Conditional of probability and journalistic rumor',
  'Just as the future makes guesses about the *present*, the conditional makes guesses about the *past* (*Tendría unos veinte años* = "She was probably about twenty"). In Latin American *news reporting*, it also signals *unconfirmed rumor* ("is reportedly going to...").', `
Cuando lo conocí, [tendría/tendrá] unos veinte años.|When I met him, he was probably about twenty.|Guess about age/facts in the past!
¿Qué hora [sería/será] cuando llegó? — [Serían/Son] las dos.|What time was it probably when he arrived? — Probably two.|Past time conjecture.
Ayer no vinieron; [estarían/estarán] enfermos.|They did not come yesterday; they must have been sick.|Guessing a past reason.
Según el diario, el presidente [viajaría/viajó ya] mañana.|According to the paper, the president is reportedly traveling tomorrow.|Journalistic conditional = unconfirmed rumor!
Los equipos [llegarían/llegan] a un acuerdo esta semana.|The teams would reportedly reach a deal this week.|Headline rumor language.
En aquel entonces [costaría/costará] unos diez pesos.|Back then it probably cost about ten pesos.|Past price estimation.
La reunión [duraría/dura] como tres horas.|The meeting probably lasted about three hours.|Estimating past duration.
El jugador [firmaría/firmará seguro] con el club local.|The player is rumored to be signing with the local club.|Sports press staple!
Me llamó llorando; [habría perdido/pierde] el vuelo.|She called me crying; she must have missed the flight.|Conditional perfect = past conjecture before another past action.
Aquel verano [haría/hará] mucho calor.|That summer was probably very hot.|Past weather estimate.
Fuentes oficiales indican que se [abriría/abre seguro] una nueva línea.|Official sources indicate a new line would reportedly open.|Diplomatic hedge.
> El festival recibiría más de diez_mil personas.|The festival is reportedly expected to draw over ten thousand people.
! En 1990 él tendrá unos quince años.|En 1990 él tendría unos quince años.|Use conditional (not future) for conjecture about a past moment.|In 1990 he was probably about fifteen.|En 1990 él tenía seguro unos quince./En 1990 él tuvo quince.`, {
  formula: 'conditional = "was probably / must have been" (past guess)  ·  "is reportedly…" (news rumor)',
  hook: 'Future guesses NOW (serán las tres); conditional guesses THEN (serían las tres) — and newspapers love it to avoid swearing a rumor is fact!',
  trap: 'In English headlines "would travel" sounds hypothetical, but in Spanish news (el presidente viajaría mañana) it signals an unconfirmed report ("reportedly will travel").',
  tag: 'future',
});
P('fu7', 'future', 'B2', 'habré terminado, habría ido', 'Future perfect and conditional perfect',
  'Combine future or conditional of *haber* (*habré / habría*) with an invariable past participle (*-ado / -ido*): *habré terminado* = "will have finished" (or "must have finished"), *habría ido* = "would have gone".', `
Para el viernes ya [habré terminado/habría terminado] el proyecto.|By Friday I will have finished the project.|Completed before a future deadline.
Cuando llegues, nosotros ya [habremos comido/habremos comidos].|When you arrive, we will have already eaten.|Participle stays invariable (-o).
¿Habrás [recibido/recibiendo] el paquete antes de salir?|Will you have received the package before leaving?|Future deadline check.
Yo en tu lugar [habría dicho/habré dicho] la verdad.|In your place, I would have told the truth.|Past regret / advice.
Sin tu ayuda, no [habríamos llegado/habremos llegado] a tiempo.|Without your help, we would not have arrived on time.|Unreal past result.
Ya [habrá llegado/habría llegado] a Bogotá; salió hace horas.|He must have arrived in Bogotá by now; he left hours ago.|Conjecture about recent completed past!
Si hubiera sabido, [habría ido/habré ido] contigo.|If I had known, I would have gone with you.|Classic Type 3 conditional pairing.
Para el 2030, el metro ya [habrá abierto/habrá abrido] dos líneas.|By 2030, the subway will have opened two lines.|Irregular participle: abierto.
Ellos [habrían aceptado/habrían aceptada] la oferta.|They would have accepted the offer.|Never add plural -s or feminine -a to the participle.
No te preocupes, ya se lo [habrán explicado/habrán explicando].|Do not worry, they must have already explained it to him.|Pronouns go strictly before habrán!
Habría [sido/estando] mejor avisar antes.|It would have been better to warn earlier.|Useful everyday reflection.
> Para mañana ya habré leído todo el_libro.|By tomorrow I will have read the whole book.|Ya habré leído todo el libro para mañana.
! Para el lunes habré escribido el reporte.|Para el lunes habré escrito el reporte.|Escribir uses irregular participle escrito.|By Monday I will have written the report.|Para el lunes habré escriba el reporte./Habré escritó el reporte.`, {
  formula: 'habré/habrás/habrá/habremos/habrán + participle  ·  habría/habrías/habría/habríamos/habrían + participle',
  hook: 'Both perfects follow the exact same rule: haber carries ALL the tense, and the participle stays frozen in -ado / -ido (or irregular like hecho, visto, escrito).',
  trap: 'Watch English "must have done": Spanish translates it as future perfect (ya habrá llegado), not just debe haber — and never insert words between haber and the participle!',
  tag: 'future',
});
P('fu8', 'future', 'B1', 'antes jugaba / iría / no quiso', 'Three ways to express English "would"',
  'English uses one word — *"would"* — for three completely different Spanish tenses! Ask yourself: **habit in the past** (*imperfecto* or *solía*), **hypothetical or polite** (*condicional*), or **refusal in the past** (*no quiso*)?', `
De niño, siempre [jugaba/jugaría] en el río.|As a kid, I would always play by the river.|Past habit = imperfect (or solía jugar)!
Si tuviera dinero, [compraría/compraba] una casa.|If I had money, I would buy a house.|Hypothetical = conditional (-ía)!
Le pedí ayuda, pero no [quiso/querría] venir.|I asked him for help, but he would not come.|Past refusal = preterite no quiso!
Cada verano [solíamos/soleríamos] visitar a mi abuela.|Every summer we would visit my grandma.|solía + infinitive specifically means "used to / would".
Ayer el carro no [quiso/querría] arrancar.|Yesterday the car would not start!|Even machines "refuse" with no quiso in Spanish.
Prometió que [llamaría/llamaba] hoy.|He promised he would call today.|Future-in-the-past = conditional!
¿[Podrías/Podías] bajar el volumen?|Would you turn down the volume?|Polite request = conditional.
Antes él [leía/leería] el diario cada domingo.|Before, he would read the paper every Sunday.|Repeated past routine = imperfect.
Yo jamás [haría/hacía] eso.|I would never do that.|Hypothetical stance = conditional.
Se lo ofrecimos, pero no [quiso/quería] aceptar.|We offered it to him, but he would not accept.|Definite refusal = no quiso.
Cuando vivía en Salta, [caminaba/caminaría] al trabajo.|When I lived in Salta, I would walk to work.|Habitual past = imperfect.
! De pequeña, siempre leería cuentos antes de dormir.|De pequeña, siempre leía cuentos antes de dormir.|Repeated childhood habits use imperfect (or solía + inf), NEVER conditional.|As a little girl, I would always read stories before bed.|De pequeña, siempre leí cuentos./De pequeña, siempre leerá cuentos.
! Ayer mi carro no arrancaría.|Ayer mi carro no quiso arrancar.|"Wouldn't" meaning refused / failed to function uses no quiso + infinitive.|Yesterday my car would not start.|Ayer mi carro no querría arrancar./Ayer mi carro no quería arrancar nunca.`, {
  formula: 'past habit → imperfect / solía + inf  ·  hypothetical/polite → conditional  ·  refusal ("would not") → no quiso + inf',
  hook: 'Do a quick meaning swap on English "would": replace it with "used to" (imperfect), "hypothetically" (conditional), or "refused to" (no quiso)!',
  trap: 'Never use conditional for childhood habits ("I would go to the beach") — saying iría sounds like "I would go (if I could)" instead of iba ("I used to go").',
  tag: 'future',
});

/* ---------- Imperative (Commands) ---------- */
P('im1', 'imperative', 'A2', 'habla, come, ven, di, sal, haz', 'Affirmative tú commands and the 8 irregulars',
  'For regular *tú* affirmative commands, simply use the *él/ella/usted present-tense form* (*habla, come, vive*). Only *eight tiny verbs* break the rule: **ven, di, sal, haz, ten, ve, pon, sé**!', `
venir (tú!) = ven / viene / veni|come!
decir (tú!) = di / dice / dige|say / tell!
salir (tú!) = sal / sale / salga|leave / go out!
hacer (tú!) = haz / hace / hagas|do / make!
tener (tú!) = ten / tiene / tengo|have / take!
ir (tú!) = ve / va / vaya|go!
poner (tú!) = pon / pone / pongas|put!
ser (tú!) = sé / es / sea|be!
¡[Habla/Hablas] más despacio, por favor!|Speak more slowly, please!|Matches él/ella present: habla.
[Come/Comes] más verduras.|Eat more vegetables.|Matches él/ella present: come.
[Escribe/Escribes] tu nombre aquí.|Write your name here.|Matches él/ella present: escribe.
¡[Ven/Viene] rápido que ya empezamos!|Come fast, we are starting now!|Irregular: ven.
[Haz/Hace] la cama antes de salir.|Make the bed before leaving.|Irregular: haz.
[Pon/Pone] la mesa, por favor.|Set the table, please!|Irregular: pon.
¡[Sé/Se] paciente con tu hermano!|Be patient with your little brother!|Irregular sé takes a tilde (unlike pronoun se)!
¡[Ve/Va] a dormir que ya es tarde!|Go to sleep, it is late!|Both ir and ver share ve!
! ¡Hace tu tarea ahora!|¡Haz tu tarea ahora!|The affirmative tú command of hacer is irregular: haz.|Do your homework right now!|¡Hagas tu tarea ahora!/¡Haces tu tarea ahora!
! ¡Sale de ahí ahora mismo!|¡Sal de ahí ahora mismo!|Salir shortens to sal in the affirmative tú command.|Get out of there right now!|¡Salga de ahí ahora!/¡Sales de ahí ahora!`, {
  formula: 'regular = él/ella present (habla, come, vive)  ·  8 irregulars: ven, di, sal, haz, ten, ve, pon, sé',
  hook: 'Classic mnemonic phrase: "Vin Diesel has ten weapons, eh?" → Ven, Di, Sal, Haz, Ten, Ve, Pon, Sé!',
  trap: 'Watch sé (be!) with its accent mark — without it, se is just a pronoun. And remember: these 8 irregulars only apply to AFFIRMATIVE tú!',
  tag: 'command',
});
P('im2', 'imperative', 'A2', 'no hables, no comas, no vayas', 'Negative tú commands (swap the vowel + s!)',
  'To tell a friend *NOT* to do something, take the *yo present* form, drop *-o*, swap the vowel (*-ar → -es*, *-er/-ir → -as*) — this is the *tú present subjunctive*! Remember the 6 irregulars (DISHES): *no des, no vayas, no seas, no hagas* (regular from hago!), *no estés, no sepas*.', `
hablar (no tú!) = no hables / no habla / no hablas|do not speak!
comer (no tú!) = no comas / no come / no comes|do not eat!
ir (no tú!) = no vayas / no ve / no vas|do not go!
decir (no tú!) = no digas / no di / no dices|do not say!
ser (no tú!) = no seas / no sé / no eres|do not be!
dar (no tú!) = no des / no das / no da|do not give!
estar (no tú!) = no estés / no estás / no esta|do not be (state/location)!
¡No [hables/habla] tan fuerte!|Do not speak so loudly!|-ar swaps to -es.
No [comas/come] tantos dulces.|Do not eat so many sweets!|-er swaps to -as.
¡No [vayas/ve] solo por esa calle!|Do not go alone down that street!|Irregular: no vayas.
No le [digas/di] nada todavía.|Do not tell him/her anything yet!|From yo digo → no digas!
No [seas/sé] tímido; pregunta.|Do not be shy; ask!|Irregular: no seas.
No [estés/estás] triste.|Do not be sad!|Tilde on estés!
No [pongas/pon] el vaso ahí.|Do not put the glass there!|From yo pongo → no pongas!
No [llegues/llegas] tarde mañana.|Do not arrive late tomorrow!|-gar swaps to -gues to keep the hard g!
! ¡No ven tarde a la cena!|¡No vengas tarde a la cena!|Negative tú uses the subjunctive stem from yo vengo → no vengas.|Do not come late to dinner!|¡No viene tarde!/¡No vayas venir tarde!`, {
  formula: 'no + yo-stem + opposite vowel (-ar → -es, -er/-ir → -as)  ·  pronouns stay BEFORE the verb!',
  hook: 'Affirmative and negative tú DO NOT match! Say ven / no vengas, di / no digas, haz / no hagas, ve / no vayas, sé / no seas.',
  trap: 'Watch spelling shifts before -es: -car → -ques (no busques), -gar → -gues (no llegues), -zar → -ces (no empieces)!',
  tag: 'command',
});
P('im3', 'imperative', 'A2', 'hable, hablen, coman, vengan', 'usted and ustedes commands (Latin American daily bread)',
  'Because Latin America uses *ustedes* for every plural "you" group (friends AND strangers alike!), these commands are twice as important! Take *yo present*, drop *-o*, swap the vowel (*-ar → -e/-en*, *-er/-ir → -a/-an*). Affirmative and negative are identical!', `
hablar (usted!) = hable / habla / hablas|speak! (formal)
hablar (ustedes!) = hablen / hablan / hablad|speak! (you all)
comer (ustedes!) = coman / comen / comed|eat! (you all)
venir (ustedes!) = vengan / vienen / venid|come! (you all)
ir (ustedes!) = vayan / van / id|go! (you all)
[Pase/Pasa], por favor, adelante.|Come on in, please! (usted)|Classic LatAm polite greeting.
No [olviden/olvidan] sus pasaportes.|Do not forget your passports! (ustedes)|Same stem for affirmative & negative.
[Tomen/Toman] asiento, por favor.|Have a seat, please! (ustedes)|Everyday LatAm classroom/office command.
[Dígame/Dime], ¿en qué le ayudo?|Tell me, how can I help you? (usted)|Attached pronoun keeps tilde on dí-.
[Pongan/Ponen] los libros sobre la mesa.|Put the books on the table! (ustedes)|From yo pongo → pongan.
No [estén/están] nerviosos.|Do not be nervous! (ustedes)|esté / estén carry tildes!
[Sean/Son] puntuales mañana.|Be punctual tomorrow! (ustedes)|Irregular: sea / sean.
[Den/Dan] vuelta a la derecha.|Turn right! (ustedes)|Irregular: dé / den (tilde on singular dé!).
> Por_favor pasen y siéntense cómodos.|Please come in and sit down comfortably.|Pasen y siéntense cómodos, por favor.
! ¡Hablad más despacio, chicos!|¡Hablen más despacio, chicos!|Latin America uses ustedes commands (-en/-an), NEVER Peninsular vosotros (-ad/-ed/-id).|Speak more slowly, guys!|¡Habla más despacio, chicos!/¡Hablan más despacio, chicos!`, {
  formula: 'yo-stem + -e / -en (-ar)  or  -a / -an (-er/-ir)  ·  affirmative = negative!',
  hook: 'Good news: you get usted AND ustedes for the price of one — just slap an -n onto the usted command! (hable → hablen, venga → vengan).',
  trap: 'Never say hablad, comed, or venid in Latin America — those are Peninsular vosotros commands. Also remember singular dé (give!) takes a tilde to separate it from de ("of").',
  tag: 'command',
});
P('im4', 'imperative', 'B1', '¡vamos!, ¡vámonos!, ¡hagámoslo!', 'nosotros commands ("let us...")',
  'To say "let us do X", use the *opposite-vowel ending* *-emos / -amos* (*¡comamos!, ¡hablemos!, ¡hagamos!*). For "let us go", *vamos* replaces *vayamos* — except in the negative (*¡no nos vayamos!*). Crucial spelling rule: drop the final *-s* whenever you attach *nos* (*¡vámonos!*, *¡sentémonos!*).', `
¡[Vamos/Vayamos] al parque!|Let us go to the park!|Affirmative "let's go" uses ¡vamos!.
¡[Vámonos/Vámosnos] de aquí ya!|Let us get out of here now!|Drop the s before nos: vamos + nos = vámonos!
¡No [nos vayamos/nos vamos] todavía!|Let us not leave yet!|Negative uses subjunctive: vayamos.
¡[Hagámoslo/Hagamoslo] hoy mismo!|Let us do it today!|Attach lo → tilde on á (esdrújula).
¡[Comamos/Comemos] juntos este viernes!|Let us eat together this Friday!|-er swaps to -amos!
¡[Hablemos/Hablamos] con calma!|Let us talk calmly!|-ar swaps to -emos!
¡[Sentémonos/Sentémosnos] en la sombra!|Let us sit down in the shade!|Drop final s before nos: sentemos + nos = sentémonos.
¡[Lavémonos/Lavémosnos] las manos!|Let us wash our hands!|Drop s + add tilde on é.
¡[Comprémoslo/Compremoslo] entre todos!|Let us buy it together!|Tilde marks original stress on pré.
No [gastemos/gastamos] tanto dinero.|Let us not spend so much money.|Negative keeps pronouns before verb.
¡[Estemos/Estamos] listos a las siete!|Let us be ready at seven!|Irregular from estar.
¡[Seamos/Somos] sinceros!|Let us be honest!|Irregular from ser.
! ¡Vamosnos ya que es tarde!|¡Vámonos ya que es tarde!|Always drop the final -s of nosotros commands before attaching -nos (and add a tilde!).|Let us head out, it is getting late!|¡No nos vamos ya!/¡Vayámonos no!
! ¡Hagamoslo mañana!|¡Hagámoslo mañana!|Attaching a pronoun to a nosotros command creates an esdrújula — add the tilde!|Let us do it tomorrow!|¡Hagamosló mañana!/¡Lo hagamos mañana!`, {
  formula: 'yo-stem + -emos (-ar) / -amos (-er/-ir)  ·  ¡Vamos! / ¡Vámonos! / ¡No nos vayamos!  ·  drop -s before -nos!',
  hook: 'In everyday Latin American speech, ¡vamos a + infinitive! (¡Vamos a comer!) often substitutes naturally for ¡comamos! — know both!',
  trap: 'Every time -nos glues onto a nosotros command, drop the first s so you never hiss "-mosnos": vámonos, sentémonos, ayudémonos!',
  tag: 'command',
});
P('im5', 'imperative', 'B1', 'hablá, comé, viví, vení, andá', 'vos affirmative commands (Rioplatense, Central America, Paisa)',
  'Across Argentina, Uruguay, Central America, and parts of Colombia (Paisa/Medellín), speakers use *vos* for informal "you". Affirmative *vos* commands are delightfully *100% regular* except *ser (sé)* and *ir (andá)*: simply *drop the -r* from the infinitive and *stress the final vowel with a tilde*!', `
hablar (vos!) = hablá / habla / hables|speak!
comer (vos!) = comé / come / comas|eat!
vivir (vos!) = viví / vive / vivas|live!
venir (vos!) = vení / ven / vengas|come!
decir (vos!) = decí / di / digas|say / tell!
salir (vos!) = salí / sal / salgas|leave!
hacer (vos!) = hacé / haz / hagas|do / make!
tener (vos!) = tené / ten / tengas|have / hold!
ir (vos!) = andá / ve / andes|go! (in voseo regions!)
poner (vos!) = poné / pon / pongas|put!
ser (vos!) = sé / sos / sea|be!
¡[Sentate/Siéntate], por favor! (vos)|Have a seat, please!|Stress stays on ta: sen-TA-te → NO tilde!
¡[Decime/Dime] la verdad! (vos)|Tell me the truth!|Stress stays on ci: de-CI-me → NO tilde!
¡[Venite/Vente] mañana a tomar mate! (vos)|Come over tomorrow for mate!|Classic Rioplatense invitation!
¡[Mirá/Mira] qué lindo paisaje! (vos)|Look what a pretty view!|Drop -r, add tilde on final vowel.
! ¡Ven acá, che! (vos)|¡Vení acá, che!|Voseo keeps venir regular in affirmative commands: vení (no stem-change, final accent!).|Come over here, pal!|¡Viene acá, che!/¡Vengá acá, che!`, {
  formula: 'infinitive minus -r + tilde on final vowel  (hablá, comé, viví, vení, decí, hacé, tené, poné)  ·  ir → andá  ·  ser → sé',
  hook: 'Vos commands are actually EASIER than tú! Forget the 8 irregulars — just chop off the -r and hit the last vowel hard: decí, hacé, poné, salí, vení!',
  trap: 'Watch what happens when you attach ONE pronoun to a vos command: sentá + te = sentate, decí + me = decime, poné + lo = ponelo — the accent moves to the second-to-last syllable, so the tilde VANISHES!',
  tag: 'command',
});
P('im6', 'imperative', 'B1', 'dímelo, cuéntame, siéntate, no te vayas', 'Attached pronouns and accent marks on commands',
  'Glue pronouns onto the back of *affirmative* commands (*dímelo, siéntate, cállate*). Place them strictly *before* *negative* commands (*no te vayas, no lo hagas*). Count syllables back from the end: if the original stressed vowel is now 3rd- or 4th-from-last, *give it a tilde*!', `
¡[Dímelo/Dimelo/Me lo di] ahora mismo!|Tell it to me right now!|dí-me-lo (3rd from last) → tilde on í!
¡[Cuéntame/Cuentame] cómo te fue!|Tell me how it went!|cuén-ta-me → tilde on é!
¡[Siéntate/Sientate] aquí cerca!|Sit down right here!|sién-ta-te → tilde on é!
¡[Cállate/Callate], por favor!|Be quiet, please!|cá-lla-te → tilde on á!
¡[Escríbele/Escribele] un mensaje hoy!|Write him/her a message today!|es-crí-be-le → tilde on í!
¡[Dámelo/Damelo] con cuidado!|Give it to me carefully!|dá-me-lo → tilde on á!
No [te vayas/váyaste/te ve] todavía.|Do not leave yet!|Negative command: pronoun BEFORE verb!
No [lo hagas/hazlo no] tan rápido.|Do not do it so fast!|Negative command: pronoun BEFORE verb!
¡[Dime/Díme] la hora, por favor!|Tell me the time, please!|di-me is only 2 syllables ending in a vowel → NO tilde!
¡[Hazlo/Házlo] antes de salir!|Do it before leaving!|haz-lo is 2 syllables ending in a vowel → NO tilde!
¡[Póntelo/Pontelo] que hace viento!|Put it on, it is windy!|pón-te-lo → tilde on ó!
¡[Tráemelo/Traemelo] en cuanto puedas!|Bring it to me as soon as you can!|trá-e-me-lo (4th from last!) → tilde on á!
¡[Siéntense/Sientense], por favor! (ustedes)|Please sit down! (you all)|sién-ten-se → tilde on é!
¡[Díganos/Diganos] qué prefieren! (ustedes)|Tell us what you prefer!|dí-ga-nos → tilde on í!
! ¡Me lo da ahora!|¡Dámelo ahora!|Affirmative commands ALWAYS attach pronouns to the end — never put them in front.|Give it to me now!|¡Damelo ahora!/¡Me lo des ahora!
! ¡No dímelo todavía!|¡No me lo digas todavía!|Negative commands move pronouns to the front and use subjunctive (no me lo digas).|Do not tell me yet!|¡No dígamelo todavía!/¡No lo me digas todavía!`, {
  formula: 'AFFIRMATIVE: verb+pronouns (+ tilde if 3+ syllables back)  ·  NEGATIVE: no + pronouns + subjunctive',
  hook: 'Compare two siblings: ¡dime! (2 syllables, NO tilde) vs ¡dímelo! (3 syllables, TILDE!). Same with ¡dame! vs ¡dámelo! and ¡ponte! vs ¡póntelo!',
  trap: 'Never say ¡díme! or ¡dáme! with a tilde when only ONE syllable pronoun is attached — and never attach a pronoun to a negative command (no hazlo is always wrong; say no lo hagas).',
  tag: 'command',
});
