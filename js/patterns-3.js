// Pattern content (part 3 of 3): Subjunctive, Prepositions & Verbs, Numbers & Time, LatAm, Advanced, ROUTE, and STRONG_ES.
// Line formats are explained at the top of patterns-1.js.

/* ---------- Subjunctive (El subjuntivo) ---------- */
P('sb1', 'subjunctive', 'B1', 'hable, coma, viva, piense, duerma', 'Present subjunctive: take yo, drop -o, flip the vowel',
  'Start from the *yo* present indicative, drop *-o*, and flip the theme vowel: *-ar* verbs take *-e* endings, and *-er/-ir* verbs take *-a* endings. Stem-changers keep their boot shift, and *-ir* stem-changers also shift *e→i* or *o→u* in *nosotros*. *-car/-gar/-zar* spell-change to protect the sound.', `
hablar = hable / habla / hablo|to speak (yo/él/ella)|-ar verbs flip to -e endings
comer = coma / come / como|to eat (yo/él/ella)|-er verbs flip to -a endings
vivir = viva / vive / vivo|to live (yo/él/ella)|-ir verbs flip to -a endings
tener = tenga / tiene / tengo|to have (yo/él/ella)|yo tengo → drop -o → tenga
hacer = haga / hace / hago|to do, make (yo/él/ella)|yo hago → drop -o → haga
poner = ponga / pone / pongo|to put (yo/él/ella)|yo pongo → drop -o → ponga
salir = salga / sale / salgo|to leave (yo/él/ella)|yo salgo → drop -o → salga
venir = venga / viene / vengo|to come (yo/él/ella)|yo vengo → drop -o → venga
decir = diga / dice / digo|to say (yo/él/ella)|yo digo → drop -o → diga
conocer = conozca / conoce / conozco|to know (yo/él/ella)|yo conozco → conozca
buscar = busque / busce / busca|to look for (yo/él/ella)|-car changes to -que before e
llegar = llegue / llege / llega|to arrive (yo/él/ella)|-gar changes to -gue before e
empezar = empiece / empieze / empieza|to start (yo/él/ella)|-zar changes to -ce plus e→ie boot
pensar = pensemos / piensemos / pensamos|to think (nosotros)|-ar stem-changers stay regular in nosotros
dormir = durmamos / dormamos / duermamos|to sleep (nosotros)|-ir o→ue verbs take u in nosotros
sentir = sintamos / sentamos / sientamos|to feel (nosotros)|-ir e→ie verbs take i in nosotros
pedir = pidamos / pedamos / pidemos|to ask for (nosotros)|-ir e→i verbs keep i in nosotros`, {
  gen: 'subjPres',
  formula: 'yo present − o  +  -ar → -e / -er,-ir → -a',
  hook: 'Yo is the secret launchpad: if yo is weird (tengo, pongo, conozco, traigo), the entire subjunctive keeps that stem!',
  trap: 'Watch -ir stem-changers in nosotros: durmamos and sintamos change vowel, unlike -ar pensemos and -er volvamos.',
  tag: 'subj',
});

P('sb2', 'subjunctive', 'B1', 'dé, vaya, sepa, haya, esté, sea', 'DISHES: the six irregular present subjunctives',
  'Only six verbs cannot follow the yo-drop-o rule because their *yo* form does not end in *-o* (or they shift unpredictably). Remember *DISHES*: *Dar, Ir, Saber, Haber, Estar, Ser*.', `
dar = dé / de / da|to give (yo/él/ella)|accent on dé distinguishes it from "of"
ir = vaya / va / voy|to go (yo/él/ella)|completely irregular stem vay-
saber = sepa / sabe / sé|to know (yo/él/ella)|from old Latin root; never "saba"
haber = haya / hay / ha|there to be / aux. (él/ella)|watch spelling: y, not ll
estar = esté / este / está|to be (yo/él/ella)|accent marks: esté, estés, estén
ser = sea / es / soy|to be (yo/él/ella)|all forms keep se-
Ojalá [dé/de] tiempo para terminar.|I hope there is time to finish.|dé carries a written accent
Espero que ustedes [vayan/van] al concierto.|I hope you all go to the concert.|ustedes uses vayan
No creo que él [sepa/sabe] la respuesta.|I do not think he knows the answer.|saber becomes sepa
Dudo que [haya/haiga] tráfico a esta hora.|I doubt there is traffic at this hour.|haiga is nonstandard; use haya
Quiero que [estén/esten] cómodos aquí.|I want you all to be comfortable here.|estén needs the accent mark
Es mejor que [seamos/somos] honestos.|It is better that we be honest.|ser becomes seamos for nosotros
! Espero que él este bien mañana.|Espero que él esté bien mañana.|Esté needs an accent in the subjunctive.|I hope he is well tomorrow.|Espero que él está bien mañana./Espero que él sea bien mañana.
! Ojalá haiga café en la oficina.|Ojalá haya café en la oficina.|Standard subjunctive of haber is haya.|I hope there is coffee in the office.|Ojalá hay café en la oficina./Ojalá hallo café en la oficina.
> Ojalá que ustedes sean muy felices.|I hope you all are very happy.`, {
  formula: 'D dar→dé · I ir→vaya · S saber→sepa · H haber→haya · E estar→esté · S ser→sea',
  hook: 'None of these six has a regular yo ending in -o (doy, voy, sé, he, estoy, soy), so all six get a bespoke DISHES stem.',
  trap: 'In casual speech you might hear haiga, and beginners write este without an accent — stick to haya and esté (and dé with an accent in yo/él/ella/usted).',
  tag: 'subj',
});

P('sb3', 'subjunctive', 'B1', 'Quiero que vengas / Quiero venir', 'WEIRDO — wishes, requests and influence',
  'When one person wants, asks, advises, forbids or lets *someone else* do something, Spanish switches to *que + subjunctive*. When the subject stays the *same*, drop *que* and use the *infinitive*.', `
Quiero que [vengas/vienes] a la cena.|I want you to come to dinner.|two subjects (yo → tú) trigger subjunctive
Quiero [ir/vaya] a la cena contigo.|I want to go to dinner with you.|same subject uses infinitive, never que
Espero que ustedes [tengan/tienen] buen viaje.|I hope you all have a good trip.|esperar que takes subjunctive
Prefiero que [salgamos/salimos] temprano.|I prefer that we leave early.|preferir que takes subjunctive
Te pido que me [ayudes/ayudas] con esto.|I am asking you to help me with this.|pedir que takes subjunctive
El médico aconseja que [duermas/duermes] más.|The doctor advises you to sleep more.|aconsejar que takes subjunctive
Exigen que [entreguemos/entregamos] el informe hoy.|They demand we submit the report today.|exigir que takes subjunctive
Te recomiendo que [pruebes/pruebas] los tacos.|I recommend you try the tacos.|recomendar que takes subjunctive
Sugiero que [pidamos/pedimos] un Uber.|I suggest we order an Uber.|sugerir que takes subjunctive
Déjame que te [explique/explico] lo que pasó.|Let me explain to you what happened.|dejar que triggers subjunctive
No permito que [hablen/hablan] así en clase.|I do not allow them to talk like that in class.|permitir que triggers subjunctive
! Quiero que yo puedo dormir más.|Quiero poder dormir más.|Same subject uses infinitive without que.|I want to be able to sleep more.|Quiero que yo pueda dormir más./Quiero pudiendo dormir más.
! Mis papás quieren que estudio medicina.|Mis papás quieren que estudie medicina.|Two subjects require the subjunctive.|My parents want me to study medicine.|Mis papás quieren estudiar medicina./Mis papás quieren que estudié medicina.
> Te pido que me digas la verdad.|I ask you to tell me the truth.
> Espero que lleguen bien a casa.|I hope you all arrive home safely.
Te ruego que no [llegues/llegas] tarde.|I beg you not to arrive late.|rogar que takes subjunctive`, {
  formula: 'Subject 1 + wish/request verb + que + Subject 2 + subjunctive',
  hook: 'Think of que as a bridge between two people: I want THAT you go. One person? No bridge, just infinitive (Quiero ir).',
  trap: 'English says "I want you to come" (infinitive). Spanish never says Te quiero venir — it insists on Quiero que vengas.',
  tag: 'subj',
});

P('sb4', 'subjunctive', 'B1', 'Me alegra que estés, Es importante que vengas', 'WEIRDO — emotions and impersonal judgments',
  'After feelings (*me alegra que, qué bueno que, temo que*) or value judgments (*es importante que, es necesario que, es una lástima que, más vale que*), Spanish uses the *subjunctive* even when the event is a real fact.', `
Me alegra que [estés/estás] aquí.|I am glad you are here.|emotion triggers subjunctive even for real facts
Qué bueno que [puedas/puedes] venir hoy.|How great that you can come today.|qué bueno que triggers subjunctive in standard LatAm
Es importante que [practiques/practicas] todos los días.|It is important that you practice every day.|impersonal judgment takes subjunctive
Es necesario que ustedes [traigan/traen] pasaporte.|It is necessary that you all bring a passport.|impersonal necessity takes subjunctive
Es una lástima que [llueva/llueve] hoy.|It is a shame it is raining today.|value judgment takes subjunctive
Más vale que [salgas/sales] ahora mismo.|You had better leave right now.|más vale que takes subjunctive
Basta que [firmes/firmas] aquí abajo.|It is enough that you sign down here.|basta que takes subjunctive
Me molesta que no [contesten/contestan] el teléfono.|It bothers me that they do not answer the phone.|emotion takes subjunctive
Temo que [lleguemos/llegamos] tarde al vuelo.|I fear we will arrive late to the flight.|fear takes subjunctive
Me sorprende que [hablen/hablan] tan rápido.|It surprises me that they speak so fast.|surprise takes subjunctive
Es lógico que [tengas/tienes] miedo al principio.|It is logical that you are scared at first.|value reaction takes subjunctive
Ojalá no [sea/es] nada grave.|I hope it is nothing serious.|wish/emotion takes subjunctive
Es mejor [hablar/hables] claro desde el inicio.|It is better to speak clearly from the start.|no specific subject takes infinitive
! Es importante que comes más verduras.|Es importante que comas más verduras.|Impersonal expressions take subjunctive.|It is important that you eat more vegetables.|Es importante que comiste más verduras./Es importante comer más verduras tú.
! Me alegra mucho que tú tienes trabajo.|Me alegra mucho que tú tengas trabajo.|Emotions take subjunctive even when true.|I am very glad you have a job.|Me alegra mucho que tú tienes un trabajo./Me alegra mucho tener tú trabajo.
> Es una lástima que no vengas.|It is a shame you are not coming.`, {
  formula: 'Emotion / Es + adjective + que + subjunctive',
  hook: 'Subjunctive here does NOT mean "maybe" — it means "my heart or my opinion is reacting to this".',
  trap: 'With qué bueno que or qué lástima que, LatAm speakers often slip into indicative in casual chat for facts (Qué bueno que viniste), while subjunctive remains standard with present/future reactions.',
  tag: 'subj',
});

P('sb5', 'subjunctive', 'B1', 'Dudo que venga / Creo que viene', 'WEIRDO — doubt, denial and ojalá',
  'The trigger is *uncertainty*: *dudar que, no creer que, no pensar que, negar que, no es cierto que* and *ojalá* take the *subjunctive*. Certainty (*creo que, pienso que, es verdad que, no dudo que*) stays in the *indicative*.', `
Dudo que [venga/viene] a la reunión.|I doubt he is coming to the meeting.|dudar que expresses doubt
No creo que [llueva/llueve] esta tarde.|I do not think it will rain this afternoon.|negated belief triggers subjunctive
Creo que [va/vaya] a llover esta tarde.|I think it is going to rain this afternoon.|positive belief stays indicative
No pienso que [sea/es] una mala idea.|I do not think it is a bad idea.|negated opinion triggers subjunctive
Pienso que [es/sea] una excelente idea.|I think it is an excellent idea.|affirmative opinion stays indicative
Niegan que [haya/hay] problemas con el pago.|They deny there are problems with the payment.|denial takes subjunctive
No es cierto que [cierren/cierran] el metro.|It is not true that they are closing the subway.|negated truth takes subjunctive
Es verdad que [cuesta/cueste] más ahora.|It is true that it costs more now.|affirmed truth stays indicative
No dudo que [tienes/tengas] razón.|I do not doubt that you are right.|no dudo = certainty → indicative
Ojalá [tengamos/tenemos] suerte mañana.|I hope we have luck tomorrow.|ojalá always takes subjunctive
Es probable que [cambien/cambian] el horario.|It is likely they will change the schedule.|probability takes subjunctive
No estoy seguro de que [sepa/sabe] llegar.|I am not sure he knows how to get there.|uncertainty takes subjunctive
Estoy seguro de que [llega/llegue] pronto.|I am sure he is arriving soon.|certainty takes indicative
! No creo que tiene tiempo hoy.|No creo que tenga tiempo hoy.|No creer que requires the subjunctive.|I do not think he has time today.|No creo que tuvo tiempo hoy./No creo tener él tiempo hoy.
! Es obvio que sea el mejor jugador.|Es obvio que es el mejor jugador.|Obvious certainty takes indicative.|It is obvious he is the best player.|Es obvio que fuera el mejor jugador./Es obvio que esté el mejor jugador.
> Ojalá podamos vernos la próxima semana.|I hope we can see each other next week.`, {
  formula: 'Doubt / Negated belief / Ojalá → subjunctive ; Belief / Truth → indicative',
  hook: 'Ojalá comes from Arabic inshallah (God willing) — it ALWAYS fires the subjunctive, no que needed.',
  trap: 'Watch the flip when you remove no: Creo que viene (indicative), No creo que venga (subjunctive), ¿Crees que venga? (often subjunctive in LatAm when genuinely unsure!).',
  tag: 'subj',
});

P('sb6', 'subjunctive', 'B2', 'Busco un depto que tenga... / Tengo un depto que tiene...', 'Adjective clauses: known vs unknown or nonexistent',
  'When describing a noun that *definitely exists and is known*, use the *indicative*. When the noun is *unspecified, sought-after, or nonexistent* (*nadie, ninguno, nada*), switch to the *subjunctive*.', `
Busco un depto que [tenga/tiene] balcón.|I am looking for an apartment that has a balcony.|any apartment that qualifies (unknown)
Vivo en un depto que [tiene/tenga] balcón.|I live in an apartment that has a balcony.|one specific known apartment
No conozco a nadie que [hable/habla] japonés.|I do not know anyone who speaks Japanese.|nonexistent antecedent (nadie)
Conozco a alguien que [habla/hable] japonés.|I know someone who speaks Japanese.|specific known person (alguien)
¿Hay alguien aquí que [sepa/sabe] arreglar esto?|Is there anyone here who knows how to fix this?|open question about existence
Necesito una app que [funcione/funciona] sin internet.|I need an app that works without internet.|unspecified requirement
Tengo una app que [funciona/funcione] sin internet.|I have an app that works without internet.|specific app already owned
No hay nada que me [moleste/molesta] más.|There is nothing that bothers me more.|negative antecedent (nada)
Quiero un trabajo que me [permita/permite] viajar.|I want a job that lets me travel.|dream job not yet found
No existe una solución que [sea/es] perfecta.|No solution exists that is perfect.|nonexistent antecedent
¿Conoces algún café que [abra/abre] temprano?|Do you know any cafe that opens early?|unknown whether one exists
Compré el libro que [tiene/tenga] la portada azul.|I bought the book that has the blue cover.|specific known book
! No hay nadie que puede hacerlo hoy.|No hay nadie que pueda hacerlo hoy.|Negative antecedent nadie takes subjunctive.|There is nobody who can do it today.|No hay nadie que puede hacer hoy./No hay nadie que pudo hacerlo hoy.
! Busco un novio que me entiende bien.|Busco un novio que me entienda bien.|Unspecified sought partner takes subjunctive.|I am looking for a boyfriend who understands me well.|Busco un novio que me entendió bien./Busco a un novio que me entienda bien.
> No encuentro ningún lugar que venda café bueno.|I cannot find any place that sells good coffee.`, {
  formula: 'Known / specific noun + que + indicative ; Unknown / nobody / nothing + que + subjunctive',
  hook: 'Notice the personal a disappears too when the person is hypothetical: Busco una asistente que hable inglés (no a), vs Busco a la asistente que habla inglés (I know her!).',
  trap: 'Don’t trigger subjunctive blindly after buscar or querer — if you already have a specific thing in mind (Busco el libro que tiene fotos), keep the indicative!',
  tag: 'subj',
});

P('sb7', 'subjunctive', 'B2', 'para que, antes de que, sin que, a menos que', 'ESCAPA: clauses that always take subjunctive',
  'Six connectors *always* demand the subjunctive because they frame an outcome, condition or obstacle that has not necessarily happened: *En caso de que, Sin que, Con tal de que, Antes de que, Para que, A menos que* (plus *a fin de que*).', `
Te mando la dirección para que [llegues/llegas] bien.|I am sending you the address so you arrive fine.|para que always takes subjunctive
Llámanos antes de que [salgan/salen] de casa.|Call us before you all leave home.|antes de que always takes subjunctive
Se fue sin que nadie lo [viera/vio].|He left without anyone seeing him.|sin que always takes subjunctive
Te presto el carro con tal de que lo [cuides/cuidas].|I will lend you the car provided you take care of it.|con tal de que always takes subjunctive
Lleva paraguas en caso de que [llueva/llueve].|Take an umbrella in case it rains.|en caso de que always takes subjunctive
No vamos a ir a menos que [deje/deja] de llover.|We are not going unless it stops raining.|a menos que always takes subjunctive
A fin de que [quede/queda] claro, lo repito.|So that it stays clear, I will repeat it.|a fin de que always takes subjunctive
Hablo despacio para que me [entiendan/entienden].|I speak slowly so that you all understand me.|para que takes subjunctive
Estudio ahora para [aprobar/apruebe] el examen.|I study now in order to pass the exam.|same subject drops que and uses infinitive
Guarda el ticket por si acaso [necesitas/necesites] cambiarlo.|Save the receipt in case you need to exchange it.|por si acaso takes indicative in present and future
No entres sin que te [inviten/invitan].|Do not go in without being invited.|sin que always takes subjunctive
Antes de [salir/salgas], apaga las luces.|Before leaving, turn off the lights.|same subject uses antes de + infinitive
! Te llamo antes de que sales.|Te llamo antes de que salgas.|Antes de que always triggers subjunctive.|I will call you before you leave.|Te llamo antes de salir tú./Te llamo antes que sales.
! Lo hago para que estás tranquilo.|Lo hago para que estés tranquilo.|Para que always requires subjunctive.|I am doing it so you feel calm.|Lo hago para que eres tranquilo./Lo hago para estar tú tranquilo.
> Avísame en caso de que cambie el plan.|Let me know in case the plan changes.`, {
  formula: 'E en caso de que · S sin que · C con tal de que · A antes de que · P para que · A a menos que',
  hook: 'Memorize ESCAPA (he escapes!): if there is a que, the verb right after MUST be subjunctive. If no que (same subject), drop que and use the infinitive (para ir, sin hablar, antes de salir).',
  trap: 'Por si / por si acaso is a classic exception: in present/future it takes indicative (por si necesitas, por si llueve), NOT present subjunctive!',
  tag: 'subj',
});

P('sb8', 'subjunctive', 'B1', 'Cuando llegues... vs Cuando llegas...', 'Time clauses: future triggers subjunctive, habit stays indicative',
  'After *cuando, hasta que, en cuanto, tan pronto como, después de que* and *mientras*, use the *subjunctive* whenever you refer to an uncompleted *future* event or command. Use the *indicative* for habits, present facts, and completed past events.', `
Llámame cuando [llegues/llegas] a tu casa.|Call me when you get home.|future command → subjunctive
Siempre me llama cuando [llega/llegue] a su casa.|He always calls me when he gets home.|habitual action → indicative
Ayer me llamó cuando [llegó/llegue] a su casa.|Yesterday he called me when he got home.|past completed → indicative
Te espero aquí hasta que [salgas/sales].|I will wait here until you come out.|pending future event → subjunctive
Ayer esperé hasta que [salió/salga].|Yesterday I waited until he came out.|past completed → indicative
En cuanto [sepa/sé] algo, te escribo.|As soon as I know anything, I will text you.|pending future → subjunctive
Tan pronto como [empiece/empieza] la película, callamos.|As soon as the movie starts, we quiet down.|future → subjunctive
Después de que [comamos/comemos], salimos a caminar.|After we eat, we will go out for a walk.|future → subjunctive
Todos los días, después de que [comemos/comamos], caminamos.|Every day, after we eat, we walk.|habit → indicative
Mientras [estés/estás] en Bogotá, visita Monserrate.|While you are in Bogota, visit Monserrate.|future/command → subjunctive
Mientras [trabajo/trabaje], no reviso el celular.|While I work, I do not check my phone.|general habit → indicative
¿Cuándo [llegas/llegues] mañana?|When do you arrive tomorrow?|direct question ¿cuándo? takes indicative!
! Cuando tengo tiempo mañana, te llamo.|Cuando tenga tiempo mañana, te llamo.|Pending future event after cuando uses subjunctive.|When I have time tomorrow, I will call you.|Cuando tendré tiempo mañana, te llamo./Cuando tuve tiempo mañana, te llamo.
! En cuanto voy a llegar, te aviso.|En cuanto llegue, te aviso.|Spanish uses present subjunctive, never future or ir a, after en cuanto.|As soon as I arrive, I will let you know.|En cuanto llegaré, te aviso./En cuanto llegas, te aviso.
> Cuando termine el proyecto nos vamos de viaje.|When the project finishes we are going on a trip.`, {
  formula: 'cuando / hasta que / en cuanto / mientras + future → subjunctive ; habit / past → indicative',
  hook: 'Never put future tense right after cuando: Cuando vendré is ungrammatical. Spanish puts the "futureness" into the subjunctive (Cuando venga).',
  trap: 'Questions with ¿cuándo? ALWAYS stay indicative (¿Cuándo llegas?), because ¿cuándo? is asking a direct question rather than setting a time clause.',
  tag: 'subj',
});

P('sb9', 'subjunctive', 'B2', 'hablara, comiera, tuviera, fuera, dijera', 'Imperfect subjunctive: take ellos preterite, swap -ron for -ra',
  'To form the imperfect subjunctive for *every* verb in Spanish — zero irregular exceptions — take the *ellos* preterite, drop *-ron*, and add *-ra, -ras, -ra, -ramos, -ran*. The *-se* set (*hablase, tuviese*) means the exact same thing and appears in writing and formal speech.', `
hablar = hablara / hablo / hablaría|to speak (yo/él/ella)|ellos hablaron → hablara
comer = comiera / comía / comería|to eat (yo/él/ella)|ellos comieron → comiera
tener = tuviera / tenía / tendría|to have (yo/él/ella)|ellos tuvieron → tuviera
ser / ir = fuera / era / sería|to be / go (yo/él/ella)|ellos fueron → fuera
estar = estuviera / estaba / estaría|to be (yo/él/ella)|ellos estuvieron → estuviera
poder = pudiera / podía / podría|to be able (yo/él/ella)|ellos pudieron → pudiera
saber = supiera / sabía / sabría|to know (yo/él/ella)|ellos supieron → supiera
hacer = hiciera / hacía / haría|to do, make (yo/él/ella)|ellos hicieron → hiciera
decir = dijera / decía / diría|to say (yo/él/ella)|ellos dijeron → dijera (no i!)
traer = trajera / traía / traería|to bring (yo/él/ella)|ellos trajeron → trajera (no i!)
haber = hubiera / había / habría|aux. haber (yo/él/ella)|ellos hubieron → hubiera
dormir = durmiera / dormía / dormiría|to sleep (yo/él/ella)|ellos durmieron → durmiera
pedir = pidiera / pedía / pediría|to ask for (yo/él/ella)|ellos pidieron → pidiera
hablar (nosotros) = habláramos / hablaramos / hablaríamos|to speak (nosotros)|accent always falls on vowel before -ramos
tener (nosotros) = tuviéramos / tuvieramos / tendríamos|to have (nosotros)|accent on é before -ramos
ser (reconocimiento -se) = fuese / fuera de / sería|to be (-se formal variant)|-ra and -se are interchangeable in clauses
! Quería que tú vienes ayer.|Quería que tú vinieras ayer.|Past main verb triggers imperfect subjunctive.|I wanted you to come yesterday.|Quería que tú vengas ayer./Quería que tú veniste ayer.`, {
  gen: 'impSubj',
  formula: 'ellos preterite − ron  +  -ra / -ras / -ra / -́ramos / -ran  (alt: -se)',
  hook: 'Learn the ellos preterite and you get the entire imperfect subjunctive for free: dijeron → dijera, durmieron → durmiera, fueron → fuera.',
  trap: 'In nosotros, NEVER forget the accent mark before -ramos (habláramos, tuviéramos, fuéramos), and in Latin America -ra is ~90% of everyday speech.',
  tag: 'subj',
});

P('sb10', 'subjunctive', 'B2', 'Si llueve... / Si lloviera... / Si hubiera llovido...', 'Si clauses: real, hypothetical and counterfactual',
  'Spanish *si* clauses come in three clean pairs: *Real* (*si + present → present/future/command*), *Hypothetical* (*si + imperfect subj. → conditional*), and *Counterfactual past* (*si + pluperfect subj. → conditional perfect*).', `
Si [tienes/tengas] tiempo, llámame hoy.|If you have time, call me today.|Type 1 real: never present subjunctive after si
Si llueve mañana, nos [quedamos/quedaríamos] en casa.|If it rains tomorrow, we will stay home.|Type 1 real uses present or future
Si [tuviera/tendría] más dinero, viajaría por todo el mundo.|If I had more money, I would travel the world.|Type 2: never conditional after si
Si [fuera/soy] tú, aceptaría esa oferta.|If I were you, I would accept that offer.|Type 2 hypothetical advice
Si no [estuviera/estaría] tan cansado, saldría contigo.|If I were not so tired, I would go out with you.|Type 2 uses imp. subj. after si
¿Qué [harías/hicieras] si ganaras la lotería?|What would you do if you won the lottery?|conditional in main clause, imp. subj. after si
Si [hubiera sabido/habría sabido], habría venido antes.|If I had known, I would have come earlier.|Type 3: pluperfect subj. after si
Si hubieras estudiado más, habrías [aprobado/aprobar].|If you had studied more, you would have passed.|Type 3 result: conditional perfect
Si hubiéramos salido temprano, no [habríamos perdido/perdemos] el vuelo.|If we had left early, we would not have missed the flight.|Type 3 counterfactual past
Si hubiera tomado ese trabajo, hoy [viviría/viviera] en Lima.|If I had taken that job, today I would live in Lima.|mixed Type 3 → Type 2 result now
Si me [hubieras dicho/dices] ayer, te habría ayudado.|If you had told me yesterday, I would have helped you.|Type 3 counterfactual past
! Si tendría un millón, compraría una casa.|Si tuviera un millón, compraría una casa.|Never put conditional after si — use tuviera.|If I had a million, I would buy a house.|Si tengo un millón, compraría una casa./Si tenía un millón, compraría una casa.
! Si tenga frío, ponte una chamarra.|Si tienes frío, ponte una chamarra.|Real si never takes present subjunctive.|If you are cold, put on a jacket.|Si tuvieras frío, ponte una chamarra./Si tendrás frío, ponte una chamarra.
> Si pudiera volar, iría a Patagonia.|If I could fly, I would go to Patagonia.
> Si hubiera llovido, nos habríamos quedado.|If it had rained, we would have stayed.`, {
  formula: '1) si + pres → pres/fut/imp  ·  2) si + -ra → -ría  ·  3) si + hubiera -do → habría -do',
  hook: 'One golden rule: -ría (conditional) and present subjunctive NEVER stand right after si in standard Spanish.',
  trap: 'In relaxed LatAm speech you sometimes hear Si tuviera, fuera (using -ra in both halves) — understand it, and use Si tuviera, iría yourself. In Type 3, hubiera in both clauses is also widespread in speech.',
  tag: 'subj',
});

P('sb11', 'subjunctive', 'B2', 'haya hecho, hubiera llegado', 'Compound subjunctive: present perfect and pluperfect',
  'Combine subjunctive *haber* with the past participle to talk about *completed* actions inside a subjunctive frame: *haya + participio* for actions completed before now/future, and *hubiera/hubiese + participio* for unrealized or earlier past actions.', `
Espero que ya [hayas llegado/has llegado] bien.|I hope you have already arrived safely.|completed action, present trigger → haya
Dudo que [hayan terminado/han terminado] tan pronto.|I doubt they have finished so soon.|doubt about completed past → hayan
Me alegra que te [haya gustado/ha gustado] la película.|I am glad you liked the movie.|emotion about completed action → haya
Es una lástima que no [hayamos podido/hemos podido] vernos.|It is a shame we could not meet up.|value reaction to recent past → hayamos
No creo que [haya dicho/ha dicho] eso en serio.|I do not think he said that seriously.|negated belief → haya
Ojalá [haya salido/ha salido] el sol en la playa.|I hope the sun has come out at the beach.|ojalá + completed event → haya
Ojalá [hubiera estudiado/haya estudiado] francés.|I wish I had studied French.|past regret → ojalá + hubiera
Me sorprendió que no [hubiera venido/ha venido] nadie.|It surprised me that nobody had come.|past trigger → pluperfect subjunctive
Dudaba que lo [hubieran resuelto/hayan resuelto] a tiempo.|I doubted they had solved it in time.|past doubt → hubieran
Si [hubiera visto/haya visto] tu mensaje, habría respondido.|If I had seen your message, I would have replied.|counterfactual past condition → hubiera
Avísame en cuanto [hayas enviado/envías] el correo.|Let me know as soon as you have sent the email.|future completion → present perfect subj.
! Espero que ya has comido.|Espero que ya hayas comido.|Esperar que triggers haya, not ha/has.|I hope you have already eaten.|Espero que ya comiste./Espero que ya hubieras comido.
! Ojalá habría sabido antes.|Ojalá hubiera sabido antes.|Hubiera expresses a counterfactual regret.|I wish I had known earlier.|Ojalá sé antes./Ojalá haya sabido antes.
> Qué bueno que hayan llegado a tiempo.|How great that you all arrived on time.
> No creo que haya sido un accidente.|I do not think it was an accident.`, {
  formula: 'haya / hayas / haya / hayamos / hayan + -do  ;  hubiera / hubieras / hubiéramos / hubieran + -do',
  hook: 'Think of haya + -do as "hope/doubt it already happened", and hubiera + -do as "wish it had happened (too late now)".',
  trap: 'Ojalá hubiera ido laments something that did NOT happen, whereas Ojalá haya ido hopes he actually went (you don’t know yet!).',
  tag: 'subj',
});

P('sb12', 'subjunctive', 'C1', 'Quería que vinieras / Dudaba que hubiera ido', 'Sequence of tenses (concordancia temporal)',
  'The tense of the *main verb* shifts the subjunctive backward: present/future/command triggers *present* or *present perfect* subjunctive, while past or conditional (*quise, quería, había pedido, querría*) pulls the clause into *imperfect* or *pluperfect* subjunctive.', `
Me pidió que le [prestara/preste] mis apuntes.|He asked me to lend him my notes.|past main verb → imperfect subjunctive
Me pide que le [preste/prestara] mis apuntes.|He asks me to lend him my notes.|present main verb → present subjunctive
Quería que todos [estuviéramos/estemos] presentes.|I wanted all of us to be present.|imperfect main verb → imperfect subjunctive
Me encantaría que [pudieras/puedas] conocer Oaxaca.|I would love for you to visit Oaxaca.|conditional main verb → imp. subjunctive
No pensé que [fuera/sea] tan complicado.|I did not think it would be so complicated.|preterite negation → imperfect subjunctive
Era necesario que [tomaran/tomen] una decisión.|It was necessary that they make a decision.|imperfect main verb → imperfect subjunctive
Había pedido que no lo [molestaran/molesten].|He had asked not to be bothered.|pluperfect main verb → imperfect subjunctive
Me alegró mucho que [hubieras conseguido/hayas conseguido] la beca.|I was thrilled you had won the scholarship.|earlier than past verb → pluperfect subj.
Tenía miedo de que se [hubieran perdido/hayan perdido].|I was afraid they had gotten lost.|earlier than past fear → pluperfect subj.
Te recomendé ayer que [fueras/vayas] temprano.|Yesterday I recommended you go early.|past recommendation → imp. subj.
Dijo que esperaría hasta que [termináramos/terminemos].|He said he would wait until we finished.|past frame → imperfect subjunctive
Le dije que me llamara en cuanto [aterrizara/aterrice].|I told him to call me as soon as he landed.|past indirect command → imp. subj.
! Ayer me dijo que quería que venga.|Ayer me dijo que quería que viniera.|Past trigger quería pulls venga to viniera.|Yesterday he told me he wanted me to come.|Ayer me dijo que quería que vengo./Ayer me dijo que quería que vendría.
! No creía que sea verdad.|No creía que fuera verdad.|Past doubt creía requires fuera.|I did not believe it was true.|No creía que era verdad./No creía que sería verdad.
> Me gustaría que habláramos de esto con calma.|I would like us to talk about this calmly.`, {
  formula: 'Pres / Fut / Imp → pres. or pres. perf. subj.  ;  Past / Cond → imp. or plup. subj.',
  hook: 'Imagine two time zones: present anchors stay upstairs (venga, haya venido); past and conditional anchors pull everything downstairs (viniera, hubiera venido).',
  trap: 'In modern spoken LatAm Spanish you occasionally hear Me pidió que venga when the action is still pending right now — recognize it, and keep concordancia tight in C1 writing and exams.',
  tag: 'subj',
});

P('sb13', 'subjunctive', 'C1', 'aunque, como si, por más que, el hecho de que', 'Subtle C1 triggers: fact vs hypothesis and concession',
  'At C1, mood carries *nuance* rather than rules. *Aunque, el hecho de que, quizás/tal vez* and *por más que* switch between *indicative* (declared fact) and *subjunctive* (hypothetical, conceded or backgrounded). *Como si* always takes *imperfect/pluperfect subjunctive*, and *no es que..., sino que...* contrasts a rejected cause with the real one.', `
Aunque [está/esté] lloviendo, igual salgo a correr.|Even though it is raining, I am still going running.|known current fact → indicative
Aunque [llueva/llueve] mañana, igual salimos.|Even if it rains tomorrow, we are still going out.|hypothetical/future → subjunctive
Habla español como si [fuera/es] nativo.|He speaks Spanish as if he were native.|como si ALWAYS takes past subjunctive
Actuó como si no [hubiera pasado/ha pasado] nada.|He acted as if nothing had happened.|como si + earlier past → pluperfect subj.
Por más que [intente/intentó], no logra convencerlos.|No matter how hard he tries, he cannot convince them.|concessive hypothetical → subjunctive
Tal vez [tengas/tienes] razón en este punto.|Maybe you are right on this point.|tal vez before verb often takes subjunctive
Quizás [vaya/fue] a llover esta tarde.|Maybe it is going to rain this afternoon.|quizás before a verb strongly favors subjunctive
El hecho de que [sepa/sabe] tres idiomas ayuda mucho.|The fact that he knows three languages helps a lot.|evaluating a shared fact → subjunctive
No es que no me [importe/importa], sino que no tengo tiempo.|It is not that I do not care, it is that I have no time.|no es que rejects a claim → subjunctive
Sino que realmente [tengo/tenga] muchísimo trabajo.|But rather I really have tons of work.|sino que states the true reason → indicative
Acaso [sea/es] mejor esperar hasta el lunes.|Perhaps it is better to wait until Monday.|literary acaso takes subjunctive
Aun cuando [tuviera/tiene] dinero, no lo compraría.|Even if he had money, he would not buy it.|hypothetical aun cuando → imp. subj.
! Habla como si es el jefe.|Habla como si fuera el jefe.|Como si never takes indicative or present subjunctive.|He talks as if he were the boss.|Habla como si sea el jefe./Habla como si será el jefe.
! No es que no quiero ir, es que estoy enfermo.|No es que no quiera ir, sino que estoy enfermo.|No es que triggers subjunctive; sino que pairs with it.|It is not that I do not want to go, it is that I am sick.|No es que no quiero ir, sino que esté enfermo./No es que no quiera ir, pero que estoy enfermo.
> Aunque sea difícil, vale la pena intentarlo.|Even though it may be hard, it is worth trying.`, {
  formula: 'aunque (fact→ind, hyp→subj) · como si + -ra/-se · no es que + subj, sino que + ind',
  hook: 'Compare Aunque llueve (look out the window — it IS raining) vs Aunque llueva (even if it happens to rain). One vowel changes what you know.',
  trap: 'With quizás/tal vez, position matters: BEFORE the verb it loves subjunctive (Quizás venga); AFTER the verb it stays indicative (Vendrá, quizás).',
  tag: 'subj',
});

P('sb14', 'subjunctive', 'C2', 'Donde fueres... / Diga lo que diga / ¡Que te vaya bien!', 'C2 mastery: future subjunctive, reduplication and independent mood',
  'At C2 you recognize the archaic *future subjunctive* preserved in proverbs and legal contracts (*donde fueres, si hubiere*), wield *reduplicative concessives* (*diga lo que diga, sea como sea*), and drop natural *independent subjunctives* (*¡que te vaya bien!, ¡ni que fuera...!*) without a main verb.', `
Donde [fueres/vayas], haz lo que vieres.|Wherever you go, do as you see (proverb).|classic future subjunctive fossil (ir/ver)
Si [hubiere/habría] incumplimiento, se cancelará el contrato.|Should there be a breach, the contract will be canceled.|legal future subjunctive of haber
Sea como [sea/es], mañana cerramos el trato.|Be that as it may, we close the deal tomorrow.|reduplicative concessive: sea como sea
[Diga/Dice] lo que diga la gente, sigue tu camino.|Say what people may, follow your own path.|reduplicative: V(subj) lo que V(subj)
Cueste lo que [cueste/cuesta], lo vamos a lograr.|Whatever it costs, we are going to achieve it.|reduplicative concessive
Pase lo que [pase/pasa], cuenta conmigo.|No matter what happens, count on me.|reduplicative concessive
Vaya donde [vaya/va], siempre extraña su tierra.|Wherever he goes, he always misses his homeland.|reduplicative concessive
¡Que te [vaya/va] muy bien en la entrevista!|I hope it goes really well for you in the interview!|independent wish without "espero"
¡Que [aprovechen/aprovechan]!|Enjoy your meal! (to a group)|independent courtesy wish
¡Ni que [fuera/es] para tanto!|As if it were such a big deal!|indignant exclamation with ni que + imp. subj.
¡Quién [pudiera/puede] vivir frente al mar!|Oh, to be able to live facing the sea!|wistful exclamation: quién + imp. subj.
Que yo [sepa/sé], todavía no han respondido.|As far as I know, they have not answered yet.|hedging formula: que yo sepa
Al que le [quepa/cabe] el guante, que se lo ponga.|If the shoe fits, wear it (lit. the glove).|proverbial independent subjunctive
¡Así se [haga/hace] justicia!|May justice be done!|optative wish with así
> Haga lo que haga, nunca queda conforme.|No matter what he does, he is never satisfied.
> Sea quien sea, no abras la puerta.|Whoever it is, do not open the door.`, {
  formula: 'V(subj) lo que V(subj) · ¡Que + subj! · ¡Ni que fuera...! · Legal -re/-iere (recognition)',
  hook: 'Reduplicating any verb in the subjunctive (diga lo que diga, piensen lo que piensen, venga quien venga) is instant C2 power: "no matter what/who".',
  trap: 'Never invent future subjunctives (si lloviere) in normal speech — recognize them in proverbs, Cervantes and legal clauses, and use si llueve or si lloviera yourself.',
  tag: 'subj',
});

/* ---------- Prepositions & contrast verbs ---------- */
P('pp1', 'preps', 'A2', 'por la calle vs para mañana', 'por vs para I: the cause-vs-goal mental model',
  'Imagine a timeline: *por* looks *behind* or *through* (reason, exchange, duration, path, means, on behalf of). *Para* looks *ahead* at a *target* (purpose, recipient, deadline, destination, opinion, comparison).', `
Estudio español [por/para] mi trabajo en México.|because of my job (reason/motive)|por = cause looking backward
Estudio español [para/por] conseguir un mejor puesto.|in order to get a better position (goal)|para = purpose looking forward
Este regalo es [para/por] mi hermana.|This gift is for my sister.|para = recipient
Pagué veinte dólares [por/para] esta camisa.|I paid twenty dollars for this shirt.|por = price / exchange
El informe es [para/por] el lunes a primera hora.|The report is due Monday first thing.|para = deadline
Caminamos [por/para] el parque toda la tarde.|We walked through the park all afternoon.|por = movement through/along
El vuelo sale [para/por] Buenos Aires a las ocho.|The flight leaves for Buenos Aires at eight.|para = destination
Trabajé aquí [por/para] tres años.|I worked here for three years.|por = duration
Te llamo [por/para] teléfono en diez minutos.|I will call you by phone in ten minutes.|por = means of communication
Lo hice [por/para] ti, porque estabas enfermo.|I did it on your behalf, because you were sick.|por = on behalf of (vs para ti = gift for you)
[Para/Por] mí, esa serie es buenísima.|In my opinion, that series is great.|para = point of view
Habla muy bien [para/por] ser principiante.|He speaks very well for a beginner.|para = comparison to a norm
Gracias [por/para] ayudarme con la mudanza.|Thanks for helping me with the move.|por = cause of gratitude
! Te lo compré por tu cumpleaños (as a gift for you).|Te lo compré para tu cumpleaños.|Destination/purpose/occasion uses para.|I bought it for your birthday.|Te lo compré hacia tu cumpleaños./Te lo compré desde tu cumpleaños.
! Necesito el proyecto por el viernes.|Necesito el proyecto para el viernes.|Deadlines always take para.|I need the project by Friday.|Necesito el proyecto en el viernes./Necesito el proyecto de el viernes.
> Voy al súper por leche y pan.|I am going to the store for milk and bread.`, {
  formula: 'POR = cause · exchange · duration · through · means ; PARA = goal · recipient · deadline · destination · opinion',
  hook: 'One arrow fixes 85% of cases: ← POR (push from behind: reason, price, means), → PARA (aim forward: goal, recipient, deadline).',
  trap: 'Watch ir por leche (fetch something — classic LatAm por) vs trabajar por ti (cover your shift) vs trabajar para ti (you are my boss).',
  tag: 'prep',
});

P('pp2', 'preps', 'B2', 'por si acaso, para colmo, estar por vs estar para', 'por vs para II: essential idioms and contrasts',
  'Native fluency locks in dozens of fixed *por* and *para* expressions — plus subtle verb shifts like *estar por* (about to / leaning toward) vs *estar para* (in the mood for / cut out for) and *por qué* vs *porque* vs *para qué*.', `
por si acaso|just in case|fixed por idiom
por lo menos|at least|fixed por idiom
por supuesto|of course|fixed por idiom
por cierto|by the way|fixed por idiom
por fin|finally, at last|fixed por idiom
para colmo|to top it all off|fixed para idiom
no es para tanto|it is not that big of a deal|fixed para idiom
no estoy para bromas|I am not in the mood for jokes|estar para = in the mood for
por otro lado|on the other hand|fixed contrast marker
por lo general|generally, usually|fixed por idiom
por lo visto|apparently, seemingly|fixed por idiom
por poco|almost, nearly|por poco me caigo
¿[Para qué/Por qué] quieres esa llave?|What do you want that key for?|para qué asks purpose
¿[Por qué/Para qué] no viniste ayer?|Why did you not come yesterday?|por qué asks reason
Ya estamos [por/para] salir de la casa.|We are just about to leave the house.|estar por = about to (also in favor of)
Este cuarto no está [para/por] recibir visitas.|This room is not fit to receive guests.|estar para = ready/suitable for
! Por colmo, empezó a llover fuerte.|Para colmo, empezó a llover fuerte.|The fixed idiom is para colmo.|To top it all off, it started raining hard.|Por colmos, empezó a llover fuerte./Para encima, empezó a llover fuerte.
> Lleva suéter por si acaso hace frío.|Take a sweater just in case it gets cold.`, {
  formula: 'Fixed idioms: por si acaso · por cierto · por fin · para colmo · no es para tanto',
  hook: 'In Latin America, estar por + infinitive means "about to" (Estoy por salir) and estar en favor de ("Estoy por ir"), while no estoy para... means "I am not in the mood for...".',
  trap: 'Do not confuse ¿por qué? (two words, accent = why), porque (one word = because), el porqué (noun = the reason), and ¿para qué? (what for / to what purpose).',
  tag: 'prep',
});

P('pp3', 'preps', 'A1', 'Veo a María / Veo la mesa', 'The personal a: tag specific human direct objects',
  'Whenever a direct object is a *specific person* (or a beloved pet), Spanish puts *a* in front of it. Things, places, and unspecified people after *tener* or *hay* take *no a*.', `
Veo [a/—] María en la esquina.|I see Maria on the corner.|specific person → personal a
Veo [—/a] la mesa en la esquina.|I see the table on the corner.|thing → NO personal a
Busco [a/—] mi perro por todo el barrio.|I am looking for my dog all over the neighborhood.|beloved pet → personal a
No conozco [a/—] nadie en esta ciudad.|I do not know anyone in this city.|nadie / alguien always take personal a
¿[A quién/Quién] viste en el concierto?|Whom did you see at the concert?|direct object person question takes a
Llamé [a/—] mi mamá esta mañana.|I called my mom this morning.|specific person → personal a
Tengo [—/a] dos hermanos mayores.|I have two older brothers.|tener normally skips personal a
Hay [—/a] mucha gente en la plaza.|There are many people in the square.|haber (hay) never takes personal a
Invitamos [a/—] todos nuestros amigos.|We invited all our friends.|group of known people → personal a
Respeto [a/—] la profesora nueva.|I respect the new teacher.|a + la stays separate
Saludos [al/a el] director de tu parte.|Greetings to the director from you.|a + el contracts to al
Busco [—/a] un mecánico bueno en el barrio.|I am looking for a good mechanic (any).|unspecified person → omit a
! Conozco muy bien tu hermana.|Conozco muy bien a tu hermana.|Specific person as direct object needs a.|I know your sister very well.|Conozco muy bien de tu hermana./Conozco muy bien al tu hermana.
! Amo a el café colombiano.|Amo el café colombiano.|Coffee is a thing: no personal a.|I love Colombian coffee.|Amo al café colombiano./Amo a café colombiano.
> Ayer visitamos a mis abuelos.|Yesterday we visited my grandparents.`, {
  formula: 'verb + a + specific person / pet / alguien / nadie   (skip after tener & haber)',
  hook: 'Personal a solves Spanish’s flexible word order: A Juan lo vio María still clearly tells you María did the seeing!',
  trap: 'Do NOT translate personal a as English "to" — it is invisible in English (Escucho a la cantante = I listen to the singer; Veo a la cantante = I see the singer). And watch a + el = al!',
  tag: 'prep',
});

P('pp4', 'preps', 'A1', 'en casa, a pie, hablar de, salir con', 'Core prepositions: a, en, de, con and sin',
  'Five tiny prepositions drive most daily Spanish: *a* (to, at time, motion), *en* (in, on, at location, transport), *de* (of, from, possession, material), *con* (with), and *sin* (without). Watch where Spanish disagrees with English *at/on/by*.', `
Estoy [en/a] casa descansando.|I am at home resting.|static location = en (NOT a)
Voy [a/en] casa después del trabajo.|I am going home after work.|movement toward = a
Viajamos [en/por] avión hasta Cusco.|We are traveling by plane to Cusco.|modes of transport take en
Fuimos [a/en] pie hasta el mirador.|We went on foot to the viewpoint.|fixed phrase: a pie
El cuaderno está [en/de] la mesa.|The notebook is on the table.|en covers in, on and at
El vaso es [de/en] vidrio reciclado.|The glass is made of recycled glass.|material uses de
Hablamos [de/sobre de] la película nueva.|We talked about the new movie.|hablar de = talk about
Salgo [con/sin] mis amigos el viernes.|I am going out with my friends on Friday.|con = with
Prefiero el café [sin/con] azúcar.|I prefer coffee without sugar.|sin = without
Vengo [de/en] Guadalajara.|I come from Guadalajara.|origin uses de
A las seis [de/en] la tarde nos vemos.|We will see each other at six in the afternoon.|time of day uses de
La estación queda [a/en] dos cuadras de aquí.|The station is two blocks from here.|distance uses a
Vete [conmigo/con mí] al mercado.|Come with me to the market.|con + mí merges into conmigo
No puedo ir [contigo/con ti] hoy.|I cannot go with you today.|con + ti merges into contigo
! Voy en la escuela todos los días.|Voy a la escuela todos los días.|Motion toward a destination takes a.|I go to school every day.|Voy de la escuela todos los días./Voy con la escuela todos los días.
! Estoy a la oficina ahora mismo.|Estoy en la oficina ahora mismo.|Static location takes en.|I am at the office right now.|Estoy de la oficina ahora mismo./Estoy por la oficina ahora mismo.`, {
  formula: 'a (to/at time/a pie) · en (in/on/at place/en tren) · de (of/from/made of) · con (conmigo/contigo) · sin',
  hook: 'Spanish en covers THREE English prepositions (in, on, at): en la caja, en la mesa, en casa — and de turns nouns into adjectives (jugo de naranja, clase de yoga).',
  trap: 'Never say con mí or con ti — they fuse into conmigo and contigo. And a + el = al, de + el = del.',
  tag: 'prep',
});

P('pp5', 'preps', 'B1', 'hacia, hasta, desde, entre, según, mediante', 'Directional and framing prepositions',
  'Move beyond the big five with prepositions that pin down *direction* (*hacia*), *endpoints* (*desde... hasta*), *position/choice* (*entre, bajo, tras, ante, contra*), *topic/source* (*sobre, según*), and *method* (*mediante*).', `
Caminamos [hacia/hasta] el norte al amanecer.|We walked toward the north at dawn.|hacia = direction without implying arrival
La tienda abre [desde/entre] las nueve hasta las ocho.|The store opens from nine until eight.|desde... hasta = time span
El café está [entre/tras] el banco y la farmacia.|The cafe is between the bank and the pharmacy.|entre = between / among
[Según/Sobre] el pronóstico, mañana despeja.|According to the forecast, it clears up tomorrow.|según = according to
Enviaron el documento [mediante/contra] correo.|They sent the document by means of email.|mediante = formal "by means of"
El partido es México [contra/ante] Argentina.|The match is Mexico versus Argentina.|contra = against
Estamos [bajo/tras] mucha presión esta semana.|We are under a lot of pressure this week.|bajo = under (literal or figurative)
[Tras/Según] años de estudio, por fin se graduó.|After years of study, he finally graduated.|tras = after / behind
Se presentó [ante/bajo] el jurado sin nervios.|He appeared before the jury without nerves.|ante = before / in front of
Un libro [sobre/según] la historia del jazz.|A book about the history of jazz.|sobre = about / on top of
Entre tú y [yo/mí], creo que exagera.|Between you and me, I think he is exaggerating.|entre takes subject pronouns tú y yo!
Vive aquí [desde/hacia] hace cinco años.|He has lived here for five years.|desde hace = since ... ago / for
! Entre tú y mí, no me gusta el plan.|Entre tú y yo, no me gusta el plan.|Entre always takes tú y yo, not mí.|Between you and me, I do not like the plan.|Entre ti y yo, no me gusta el plan./Entre ti y mí, no me gusta el plan.
> El tren va hacia la costa.|The train is heading toward the coast.
> No se sabe nada hasta el lunes.|Nothing will be known until Monday.`, {
  formula: 'hacia (toward) · desde...hasta (from...until) · entre tú y yo · según (according to) · mediante (via)',
  hook: 'Compare hacia (facing/heading toward) with hasta (all the way up to): Voy hacia el centro vs Voy hasta el centro.',
  trap: 'Two sneaky pronouns: entre tú y yo and según tú / según yo use subject pronouns (yo, tú), NOT mí or ti!',
  tag: 'prep',
});

P('pp6', 'preps', 'A2', 'pero vs sino vs sino que', 'Three ways to say "but": contrast vs replacement',
  'Use *pero* when the second idea *adds or qualifies* without erasing the first. After a *negative* first clause, use *sino* to replace a noun/adjective/phrase, and *sino que* to replace a *full conjugated verb*.', `
Es caro, [pero/sino] dura muchísimos años.|It is expensive, but it lasts many years.|qualifies without canceling → pero
No es caro, [sino/pero] baratísimo.|It is not expensive, but rather super cheap.|replaces negative adjective → sino
No quiero té, [sino/pero] café bien cargado.|I do not want tea, but rather strong coffee.|replaces negative noun → sino
No solo habla inglés, [sino que/sino] también habla quechua.|He does not just speak English, he also speaks Quechua.|conjugated verb follows → sino que
No compró pan, [sino que/sino] lo horneó en casa.|He did not buy bread, he baked it at home.|conjugated verb follows → sino que
No tengo dinero, [pero/sino] tengo muchas ganas.|I do not have money, but I am very eager.|does not replace money → pero
No fui al cine, [sino/pero] al teatro.|I did not go to the cinema, I went to the theater.|parallel phrase, no new verb → sino
No vino ayer, [sino/pero] el martes.|He did not come yesterday, but on Tuesday.|replaces negative time → sino
Quería salir, [pero/sino] empezó a llover.|I wanted to go out, but it started to rain.|affirmative first clause → pero
No es que no sepa, [sino que/sino] le da pena.|It is not that he does not know, he is just shy.|conjugated verb le da → sino que
No solo es rápida, [sino/pero] también precisa.|She is not only fast, but also precise.|adjective follows → sino (no que)
! No bebe vino, pero cerveza.|No bebe vino, sino cerveza.|Replacing a negated noun requires sino.|He does not drink wine, but beer.|No bebe vino, sino que cerveza./No bebe vino, aunque cerveza.
! No solo corre, sino cocina muy bien.|No solo corre, sino que cocina muy bien.|Before a conjugated verb use sino que.|He does not just run, he cooks very well.|No solo corre, pero cocina muy bien./No solo corre, sino a cocina muy bien.
> No vivimos en Madrid, sino en Medellín.|We do not live in Madrid, but in Medellin.`, {
  formula: 'pero (nevertheless) ; no X, sino Y (noun/adj/phrase) ; no X, sino que + verb',
  hook: 'Read sino as "but rather" — if "but rather" sounds wrong in English, you want pero!',
  trap: 'Sino requires a negative in the first half AND a replacement in the second. If you keep both ideas (No tengo carro, pero camino feliz), stick to pero.',
  tag: 'prep',
});

P('pp7', 'preps', 'B2', 'ponerse, volverse, hacerse, convertirse en, llegar a ser, quedarse', 'Six verbs of becoming: speed, effort and permanence',
  'Spanish has no single "to become". Pick the verb that matches *how* the change happened: sudden mood (*ponerse*), involuntary personality shift (*volverse*), chosen role/effort (*hacerse*), transformation into a noun (*convertirse en*), slow climb to success (*llegar a ser*), or a lingering aftermath (*quedarse*).', `
Se [puso/hizo] muy nerviosa antes del examen.|She got very nervous before the exam.|ponerse + emotion/color/mood (temporary)
Se [puso/volvió] rojo como un tomate.|He turned red as a tomato.|ponerse + physical state/color
Se [volvió/puso] muy desconfiado después del robo.|He became very distrustful after the robbery.|volverse + lasting involuntary trait
Con el tiempo, el tráfico se [volvió/quedó] insoportable.|Over time, traffic became unbearable.|volverse + dramatic lasting change
Se [hizo/puso] abogada a los veintiséis años.|She became a lawyer at age twenty-six.|hacerse + profession/religion/ideology (effort)
El grupo se [hizo/volvió] famoso en redes.|The group became famous on social media.|hacerse + status (also hacerse tarde)
Se [convirtió en/se hizo] el mejor café del barrio.|It turned into the best cafe in the neighborhood.|convertirse en + noun (major transformation)
La oruga se [convirtió en/se puso] mariposa.|The caterpillar turned into a butterfly.|convertirse en + noun
Después de años, [llegó a ser/se puso] directora.|After years, she became director.|llegar a ser = gradual climb / achievement
Se [quedó/volvió] sin palabras con la noticia.|He was left speechless by the news.|quedarse + state left behind
Se [quedó/hizo] dormido en el sillón.|He fell asleep on the couch.|quedarse dormido / ciego / mudo / solo
Se [puso/quedó] a llover justo al salir.|It started to rain right as we left.|ponerse a + infinitive = start suddenly
¡Ya se [hizo/puso] tardísimo!|It has gotten super late already!|fixed: hacerse tarde / de noche
! Mi hermano se puso ingeniero.|Mi hermano se hizo ingeniero.|Professions achieved by effort use hacerse.|My brother became an engineer.|Mi hermano se volvió ingeniero./Mi hermano se quedó ingeniero.
! La ciudad se convirtió muy peligrosa.|La ciudad se volvió muy peligrosa.|Convertirse en needs a noun; adjectives use volverse.|The city became very dangerous.|La ciudad se hizo muy peligrosa de repente./La ciudad se quedó muy peligrosa.
> Se quedó sorprendida cuando abrimos la puerta.|She was left surprised when we opened the door.`, {
  formula: 'ponerse (mood) · volverse (trait) · hacerse (role/effort) · convertirse en (noun) · llegar a ser (climb) · quedarse (aftermath)',
  hook: 'Watch ponerse rojo (blush for a minute) vs volverse loco (lose your mind) vs hacerse millonario (earn/become one) vs convertirse en leyenda (transform into a noun).',
  trap: 'Convertirse en always needs en + noun — never put a bare adjective after it! And ponerse + bien/enfermo/triste/contento is your workhorse for daily moods.',
  tag: 'prep',
});

P('pp8', 'preps', 'B1', 'soñar con, pensar en, depender de, contar con', 'Verbs with fixed prepositions I: the daily ten',
  'Many high-frequency Spanish verbs marry a specific preposition that does *not* match English: *dream WITH*, *think IN*, *depend OF*, *count WITH*. Learn the verb and its preposition as one fused chunk.', `
Anoche soñé [con/de] mi abuela.|Last night I dreamed about my grandmother.|soñar con (never de/sobre)
Siempre pienso [en/de] ese viaje a Perú.|I always think about that trip to Peru.|pensar en (pensar de = ask an opinion)
¿Qué piensas [de/en] este diseño?|What do you think of this design?|pensar de = opinion
Todo depende [de/en] cómo salga la prueba.|Everything depends on how the test goes.|depender de
Se enamoró [de/con] la música andina.|She fell in love with Andean music.|enamorarse de
No me acuerdo [de/en] su apellido.|I do not remember her last name.|acordarse de (recordar takes NO de)
Me olvidé [de/en] apagar el horno.|I forgot to turn off the oven.|olvidarse de (olvidar takes NO de)
Fíjate [en/de] ese detalle al final.|Notice that detail at the end.|fijarse en
Insistió [en/de] pagar la cuenta él solo.|He insisted on paying the bill himself.|insistir en
El taller consiste [en/de] tres módulos prácticos.|The workshop consists of three practical modules.|consistir en
Puedes contar [con/de] mi apoyo siempre.|You can always count on my support.|contar con
Me alegro [de/por] que estés mejor.|I am glad you are better.|alegrarse de
! Sueño de vivir cerca de la playa.|Sueño con vivir cerca de la playa.|Soñar always pairs with con.|I dream of living near the beach.|Sueño en vivir cerca de la playa./Sueño a vivir cerca de la playa.
! Depende en el clima mañana.|Depende del clima mañana.|Depender pairs with de (de + el = del).|It depends on the weather tomorrow.|Depende al clima mañana./Depende con el clima mañana.
> Acuérdate de traer el cargador.|Remember to bring the charger.`, {
  formula: 'soñar con · pensar en · depender de · enamorarse de · acordarse de · olvidarse de · fijarse en · insistir en · consistir en · contar con',
  hook: 'Drill them in pairs with the preposition stuck on like glue — say dependerde, soñarcon, fijarseen aloud until the wrong preposition sounds jarring.',
  trap: 'Watch acordarse de vs recordar: Me acuerdo de ti (needs de), Te recuerdo (no de!). Never blend them into recordar de!',
  tag: 'prep',
});

P('pp9', 'preps', 'B2', 'atreverse a, dejar de, volver a, dar con', 'Verbs with fixed prepositions II: action & aspect',
  'Spanish uses preposition-locked verbs to express *starting, stopping, repeating, daring, refusing, regretting* and *managing*. Several replace English adverbs like "again" (*volver a*) or "finally" (*acabar por*).', `
No me atrevo [a/de] probar el chile habanero.|I do not dare try the habanero pepper.|atreverse a + inf
Se negó [a/de] firmar el documento.|He refused to sign the document.|negarse a + inf
Por fin dejé [de/a] fumar hace un año.|I finally quit smoking a year ago.|dejar de + inf = stop doing
Vamos a volver [a/de] ver esa película.|We are going to watch that movie again.|volver a + inf = do again
El paquete tardó [en/de] llegar una semana.|The package took a week to arrive.|tardar en + inf
Me arrepiento [de/en] no haber estudiado más.|I regret not having studied more.|arrepentirse de
¿Quién se encarga [de/en] reservar la mesa?|Who is in charge of booking the table?|encargarse de
Se dedica [a/en] diseñar aplicaciones móviles.|She works at designing mobile apps.|dedicarse a
Quedamos [en/a] vernos a las siete.|We agreed to meet at seven.|quedar en = agree on
Por fin dimos [con/en] la solución correcta.|We finally hit upon the right solution.|dar con = find/come across
Acabó [por/de] aceptar nuestra propuesta.|He ended up accepting our proposal.|acabar por + inf = end up (LatAm also acabó aceptando)
Aprendí [a/en] bailar salsa en Cali.|I learned to dance salsa in Cali.|aprender a + inf
! Volví ver a mi primo ayer.|Volví a ver a mi primo ayer.|Volver always requires a before an infinitive.|I saw my cousin again yesterday.|Volví de ver a mi primo ayer./Volví en ver a mi primo ayer.
! Deja en preocuparte tanto.|Deja de preocuparte tanto.|Dejar de means to stop doing something.|Stop worrying so much.|Deja a preocuparte tanto./Deja por preocuparte tanto.
> Me alegro de haber vuelto a intentar.|I am glad I tried again.`, {
  formula: 'atreverse a · negarse a · dejar de · volver a · tardar en · arrepentirse de · encargarse de · dedicarse a · quedar en · dar con · acabar por',
  hook: 'Two superpowers for instant fluency: volver a + verb replaces "again" (Vuelve a leerlo), and dejar de + verb replaces "stop" (Deja de gritar).',
  trap: 'Don’t confuse quedar en (agree to meet/do: Quedamos en salir) with quedarse en (stay at a place: Me quedo en casa)!',
  tag: 'prep',
});

P('pp10', 'preps', 'A2', 'pedir vs preguntar, llevar vs traer, quedar vs quedarse', 'High-frequency contrast verbs English collapses',
  'One English verb often splits into two or three sharp Spanish verbs: *ask* (*pedir* vs *preguntar*), *take/bring* (*llevar, traer, tomar*), *stay/meet* (*quedar* vs *quedarse*), and *return* (*volver, regresar, devolver*).', `
Quiero [pedir/preguntar] un café con leche.|I want to order / ask for a latte.|pedir = ask FOR / order
Quiero [preguntar/pedir] a qué hora abren.|I want to ask what time they open.|preguntar = ask a QUESTION
¿Me [traes/llevas] agua cuando vengas?|Can you bring me water when you come?|traer = toward the speaker
¿Me [llevas/traes] al aeropuerto mañana?|Can you take me to the airport tomorrow?|llevar = away from here (also wear!)
Voy a [tomar/llevar] el autobús de las ocho.|I am going to take the eight o'clock bus.|tomar = take transport/drink/photo
No olvides [devolver/volver] el libro a la biblioteca.|Do not forget to return the book to the library.|devolver = return an item
Voy a [volver/devolver] a Lima en diciembre.|I am going back to Lima in December.|volver = return oneself
[Regresamos/Devolvemos] tarde de la fiesta.|We got back late from the party.|regresar = everyday LatAm for return
[Quedamos/Nos quedamos] a las cinco en el zócalo.|We agreed to meet at five in the square.|quedar = arrange a meetup / fit / remain
Me [quedo/quedo a] en casa porque estoy agotado.|I am staying home because I am exhausted.|quedarse = stay behind / remain in place
Esta camisa te [queda/se queda] perfecta.|This shirt fits you perfectly.|quedar bien/mal = fit/suit
Me [pedí/pregunté] un plato de ceviche.|I ordered myself a plate of ceviche.|pedir = order food
! Le pedí dónde queda el museo.|Le pregunté dónde queda el museo.|Asking a question uses preguntar, not pedir.|I asked him where the museum is.|Le pedí adónde queda el museo./Le volví dónde queda el museo.
! Mañana voy a devolver a mi país.|Mañana voy a regresar a mi país.|Returning yourself uses volver or regresar.|Tomorrow I am going back to my country.|Mañana voy a devolverme a mi país./Mañana voy a tomar a mi país.
> Trae tu abrigo y nos vamos en el carro.|Bring your coat and let us go in the car.`, {
  formula: 'pedir (request/order) vs preguntar (question)  ·  llevar (away/wear) vs traer (here) vs tomar (drink/ride)  ·  devolver (item) vs volver/regresar (self)',
  hook: 'Imagine yourself standing on a stage: anything moving toward you is traer; anything moving away is llevar; anything you swallow or board is tomar.',
  trap: 'In LatAm Spanish, regresar is often more common than volver for going back, agarrar sometimes substitutes for tomar a bus/taxi, and devolver can mean "give back" — never use it to say "I returned home"!',
  tag: 'prep',
});

/* ---------- Numbers & time ---------- */
P('nm1', 'numbers', 'A0', 'cero, diez, dieciséis, veintiuno, veintiséis', 'Numbers 0 to 29: glued teens and twenties',
  'Learn 0–15 cleanly, then notice 16–19 fuse *diez y* into *dieci-* and 21–29 fuse *veinte y* into *veinti-*. Four numbers earn accent marks because they end in *-s*: *dieciséis, veintidós, veintitrés, veintiséis*.', `
cero, uno, dos, tres, cuatro|0, 1, 2, 3, 4|uno shortens to un before a masc. noun
cinco, seis, siete, ocho, nueve|5, 6, 7, 8, 9|check spelling: siete (ie), nueve (ue)
diez, once, doce, trece, catorce, quince|10, 11, 12, 13, 14, 15|catorce has no u!
16 = dieciséis / diez y seis / dieciseis|sixteen|one word with accent on é
17 = diecisiete / diez y siete / diesisiete|seventeen|one word, no accent
18 = dieciocho / diez y ocho / diesiocho|eighteen|one word, no accent
19 = diecinueve / diez y nueve / diesinueve|nineteen|one word, no accent
20 = veinte / viente / veinti|twenty|ei, never ie
21 = veintiuno / veinteuno / veinte y uno|twenty-one|becomes veintiún before masc. noun
22 = veintidós / veintidos / veinte y dos|twenty-two|accent on ó
23 = veintitrés / veintitres / veinte y tres|twenty-three|accent on é
24 = veinticuatro / veintecuatro / veinte y cuatro|twenty-four|one word
26 = veintiséis / veintiseis / veinte y seis|twenty-six|accent on é
29 = veintinueve / veintinove / veinte y nueve|twenty-nine|one word
Tengo [veintiún/veintiuno] años.|I am twenty-one years old.|un/veintiún before masculine singular noun
! Tengo diez y seis años.|Tengo dieciséis años.|Modern Spanish glues 16-29 into one word with accents.|I am sixteen years old.|Tengo diesiséis años./Tengo dieciseis años.`, {
  gen: 'numA',
  formula: '16–19: dieci- + digit   ·   21–29: veinti- + digit   (accents: 16, 22, 23, 26)',
  hook: 'Say diez y seis fast three times and you literally hear dieciséis appear — same with veinte y dos → veintidós.',
  trap: 'Watch veintiún before masculine nouns (veintiún días), veintiuna before feminine nouns (veintiuna páginas), and never spell catorce like English "quatorce".',
  tag: 'num',
});

P('nm2', 'numbers', 'A1', 'treinta y uno, cien vs ciento, quinientos, novecientos', 'Numbers 30 to 999: y, cien and the three odd hundreds',
  'From 31 to 99, split into *three words* with *y* (*treinta y uno, cuarenta y cinco*). Say *cien* for exact 100 (and before *mil/millones*), *ciento* for 101–199. Watch the three irregular hundreds: *quinientos (500), setecientos (700), novecientos (900)*.', `
30, 40, 50 = treinta, cuarenta, cincuenta / treenta, quarenta, cinquenta / trienta, cuarenta, cincuenta|30, 40, 50|cuarenta has ua, cincuenta has cu
60, 70, 80, 90|sesenta, setenta, ochenta, noventa|sesenta (60) vs setenta (70) — crisp consonant!
31 = treinta y uno / treintiuno / treinta uno|thirty-one|three words with y from 31–99
45 = cuarenta y cinco / cuarenta cinco / cuarenticinco|forty-five|three words
68 = sesenta y ocho / setenta y ocho / sesenta ocho|sixty-eight|sesenta = 60
79 = setenta y nueve / sesenta y nueve / setentinueve|seventy-nine|setenta = 70
100 = cien / ciento / cieno|one hundred exact|cien alone or before mil/millones
105 = ciento cinco / cien cinco / cien y cinco|one hundred five|no "y" between hundreds and tens/ones!
200 = doscientos / docientos / dos cientos|two hundred|keep the s before c: doscientos
300 = trescientos / trecientos / tres cientos|three hundred|keep sc: trescientos
500 = quinientos / cincocientos / quincientos|five hundred|irregular!
600 = seiscientos / secientos / seis cientos|six hundred|keep sc: seiscientos
700 = setecientos / sietecientos / setencientos|seven hundred|drops the i of siete
900 = novecientos / nuevecientos / novocientos|nine hundred|uses nov-, not nuev-
Compré [doscientas/doscientos] flores rojas.|I bought two hundred red flowers.|hundreds agree in gender with the noun!
! El boleto cuesta ciento y veinte pesos.|El boleto cuesta ciento veinte pesos.|Never put y between hundreds and tens.|The ticket costs one hundred twenty pesos.|El boleto cuesta cien veinte pesos./El boleto cuesta ciento veinti pesos.`, {
  gen: 'numB',
  formula: '31–99: tens + y + digit  ·  100 = cien  ·  101–199 = ciento  ·  500 quinientos · 700 setecientos · 900 novecientos',
  hook: 'In Spanish you only use y right before the last single digit (31–99): ciento cuarenta y dos (no y after ciento!).',
  trap: 'Hundreds agree in gender! Say quinientas casas, doscientas personas, trescientos dólares. And do not drop the s in doscientos / trescientos / seiscientos.',
  tag: 'num',
});

P('nm3', 'numbers', 'A2', 'mil, un millón de, mil millones', 'Thousands, millions, billions and LatAm formatting',
  '*Mil* never takes *un* or a plural *-s* for exact numbers (*mil, dos mil*). *Millón* is a noun: it needs *un* and takes *de* right before a counted noun. Crucial false friend: Spanish *mil millones* equals English *one billion* (*un billón* = one trillion!).', `
1.000 = mil / un mil / miles|one thousand|never say un mil in standard Spanish
2.500 = dos mil quinientos / dos miles quinientos / dos mil cinco cientos|two thousand five hundred|mil never pluralizes
100.000 = cien mil / ciento mil / cien miles|one hundred thousand|cien before mil
1.000.000 = un millón / un milón / millón|one million|millón always needs un
Necesito un millón [de/—] pesos.|I need a million pesos.|de joins millón to a noun
Hay ocho millones [de/—] habitantes.|There are eight million inhabitants.|plural millones + de + noun
un millón [—/de] quinientos mil|1,500,000 (not directly before a noun)|skip de when more numbers follow
1.000.000.000 = mil millones / un billón / cien millones|one English billion (10^9)|billion = mil millones!
1.000.000.000.000 = un billón / un trillón / mil millones|one trillion (10^12)|long scale in Spanish
miles de personas|thousands of people|miles means "thousands of" in general
en el año dos mil veintiséis|in the year 2026|years are read as full thousands, never 20-26!
US/MX/PE format: 1,500.50|AR/CO/CL format: 1.500,50|punctuation varies across Latin America!
! La ciudad tiene tres millón habitantes.|La ciudad tiene tres millones de habitantes.|Plural millones requires de before nouns.|The city has three million inhabitants.|La ciudad tiene tres millones habitantes./La ciudad tiene tres millón de habitantes.
! Nací en diecinueve ochenta y cinco.|Nací en mil novecientos ochenta y cinco.|Never split years into pairs like English.|I was born in 1985.|Nací en uno mil novecientos ochenta y cinco./Nací en diecinueve ciento ochenta y cinco.
> Esta casa vale dos millones de dólares.|This house is worth two million dollars.`, {
  formula: 'mil (no un, no -s) · un millón de + noun · 1 billion = mil millones · years = full number',
  hook: 'Think of un millón de like una docena de (a dozen of): it is a counting noun, so it demands de before what you count.',
  trap: 'Reading a news headline about "un billón de dólares"? Multiply English intuition by 1,000 — it is a trillion! And remember Mexico/Central America use comma thousands (`1,500.50`), while Argentina/Colombia/Chile often use dots (`1.500,50`).',
  tag: 'num',
});

P('nm4', 'numbers', 'A1', 'Es la una / Son las dos / un cuarto para las cuatro', 'Telling time the Latin American way',
  'Use singular *Es la una* for 1:00 and plural *Son las...* for all other hours. Add minutes with *y* up to *y media* (:30). After :30, Latin America loves *faltan X para las...* or *un cuarto para las cuatro* (3:45), while *menos cuarto* is also understood everywhere.', `
1:00 = Es la una / Son las una / Es el uno|it is one o'clock|la una is feminine singular
2:00 = Son las dos / Es las dos / Son los dos|it is two o'clock|all hours 2–12 use son las
3:15 = Son las tres y cuarto / Son las tres y cuatro / Son las tres quince|it is 3:15|cuarto = quarter (NOT cuatro!)
6:30 = Son las seis y media / Son las seis y medio / Son las seis treinta|it is 6:30|media is feminine (agrees with hora)
3:45 (LatAm) = Un cuarto para las cuatro / Son las cuatro menos cuatro / Son las tres menos cuarto|it is 3:45|common LatAm phrasing: X para las Y
3:45 (also) = Son las cuatro menos cuarto / Son las cuatro menos cuatro / Son las tres menos cuarto|it is 3:45|pan-Hispanic alternative
4:50 (LatAm) = Faltan diez para las cinco / Son las cinco con diez / Faltan cinco para las diez|it is 4:50|faltar agrees: falta 1 / faltan 10
12:00 = Es mediodía / Son las doce de la tarde / Es medianoche|it is noon|mediodía (noon) / medianoche (midnight)
8:00 a.m. = las ocho de la mañana / las ocho en la mañana / las ocho por la mañana|8 in the morning|use de la mañana when giving exact time
3:00 p.m. = las tres de la tarde / las tres en la tarde / las tres por la tarde|3 in the afternoon|tarde covers roughly noon to sunset
10:00 p.m. = las diez de la noche / las diez en la noche / las diez por la noche|10 at night|use de la noche
La clase empieza [a la/en la] una en punto.|The class starts at one o'clock sharp.|at + time uses a la / a las
El vuelo sale [a las/en las] siete y veinte.|The flight leaves at 7:20.|a las + hour
¿[Qué hora es/Qué horas es]?|What time is it?|universal singular question ¿Qué hora es?
! El tren sale en las cinco y media.|El tren sale a las cinco y media.|Use a las, never en las, for at a clock time.|The train leaves at 5:30.|El tren sale a la cinco y media./El tren sale por las cinco y media.
> Nos vemos a un cuarto para las ocho.|See you at 7:45.`, {
  gen: 'time',
  formula: 'Es la una / Son las 2–12  ·  + y cuarto / y media  ·  − falta(n) X para las ... (or menos X)',
  hook: 'In Mexico, Colombia and Central America, diez para las cuatro (3:50) and un cuarto para las cinco (4:45) are the everyday heartbeat of telling time!',
  trap: 'Watch two tiny pitfalls: cuarto (quarter) vs cuatro (four), and at 2:00 is a las dos, NEVER en las dos.',
  tag: 'num',
});

P('nm5', 'numbers', 'A2', 'las catorce treinta, a las dieciocho horas', '24-hour clock and schedules',
  'Airports, flights, buses, theaters and formal announcements across Latin America use the *24-hour clock*: read the hour (0–23), skip *y*, and read the minutes straight through — often closing with *horas* in official notices.', `
13:00 = las trece horas / la una de la noche / las doce y una|1:00 p.m. (official)|13 − 12 = 1 p.m.
14:30 = las catorce treinta / las catorce y media / las doce treinta|2:30 p.m. (official)|read hour then minutes cleanly
15:45 = las quince cuarenta y cinco / las tres y media / las quince menos cuarto|3:45 p.m. (official)|15 − 12 = 3 p.m.
16:05 = las dieciséis cero cinco / las dieciséis cinco horas / las cuatro quince|4:05 p.m. (official)|read the zero aloud on boards
17:20 = las diecisiete veinte / las cinco veinte horas / las dieciocho veinte|5:20 p.m. (official)|17 − 12 = 5 p.m.
18:00 = las dieciocho horas / las seis de la mañana / las dieciocho en punto de la tarde|6:00 p.m. (official)|never combine 18 with de la tarde!
19:15 = las diecinueve quince / las nueve quince / las siete y cuarto de la mañana|7:15 p.m. (official)|19 − 12 = 7 p.m.
20:40 = las veinte cuarenta / las ocho cuarenta de la mañana / las veintiuna cuarenta|8:40 p.m. (official)|20 − 12 = 8 p.m.
21:00 = las veintiuna horas / las veintiuno horas / las nueve de la mañana|9:00 p.m. (official)|veintiuna (fem. agrees with horas)
22:50 = las veintidós cincuenta / las diez cincuenta de la mañana / las veintitrés cincuenta|10:50 p.m. (official)|22 − 12 = 10 p.m.
23:10 = las veintitrés diez / las once diez de la mañana / las trece diez|11:10 p.m. (official)|23 − 12 = 11 p.m.
00:30 = las cero treinta / las doce treinta del día / la una treinta|12:30 a.m. (official)|00 = midnight hour
El abordaje cierra a las [diecinueve quince/siete quince de la noche].|Boarding closes at 19:15.|formal 24-hour style skips de la tarde/noche
La función comienza a las [veintiuna/veintiuno] horas.|The show begins at 21:00.|veintiuna agrees with feminine horas
> El bus sale a las dieciséis cuarenta y cinco.|The bus departs at 16:45.`, {
  gen: 'clock24',
  formula: '13–23 = minus 12 for p.m.  ·  21 = veintiuna horas  ·  read hour + minutes (never "de la tarde")',
  hook: 'Shortcut for p.m.: subtract 2 and ignore the 1 — 17:00 → 7 − 2 = 5 p.m., 19:00 → 9 − 2 = 7 p.m., 22:00 → 22 − 12 = 10 p.m.!',
  trap: 'Never mix both systems (las dieciocho horas de la tarde sounds redundant), and notice 21:00 takes feminine las veintiuna (never veintiuno).',
  tag: 'num',
});

P('nm6', 'numbers', 'A1', 'el primero de mayo, lunes, primer piso, décimo', 'Dates, lowercase days and months, and ordinals',
  'Dates run *day + de + month (+ de + year)*, using *el primero* for the 1st across Latin America and cardinal numbers for 2–31. Days and months are *never capitalized*. Ordinals *primero* and *tercero* drop *-o* before masculine singular nouns (*primer piso, tercer día*).', `
el primero de mayo|May 1st|LatAm prefers el primero for the 1st
el dos de octubre|October 2nd|use cardinal numbers for 2–31
el quince de septiembre|September 15th|months are always lowercase
el lunes, el martes, el miércoles|Monday, Tuesday, Wednesday|days are lowercase and masculine
jueves, viernes, sábado, domingo|Thursday, Friday, Saturday, Sunday|no capitalization unless starting a sentence
el [lunes/en lunes] tengo cita con el dentista.|On Monday I have a dentist appointment.|"on Monday" = el lunes (never en lunes!)
Los [viernes/vierneses] salimos temprano.|On Fridays we leave early.|plural days stay los + invariable word
enero, febrero, marzo, abril|January, February, March, April|lowercase
mayo, junio, julio, agosto|May, June, July, August|lowercase
septiembre, octubre, noviembre, diciembre|September, October, November, December|lowercase
el [primer/primero] piso del edificio|the first floor of the building|apocopation: primero → primer
el [tercer/tercero] día del viaje|the third day of the trip|apocopation: tercero → tercer
la [primera/primer] vez que visito Chile|the first time I visit Chile|feminine keeps -a: primera / tercera
séptimo, octavo, noveno, décimo|7th, 8th, 9th, 10th|above 10th Spanish normally switches to cardinals
! Mi cumpleaños es en el 4 de julio.|Mi cumpleaños es el cuatro de julio.|No en for dates; use el + number + de + month.|My birthday is on July 4th.|Mi cumpleaños es el cuatro julio./Mi cumpleaños es en cuatro de julio.
! Vivo en el primero piso.|Vivo en el primer piso.|Drop -o in primero/tercero before masc. singular nouns.|I live on the first floor.|Vivo en el primer pisos./Vivo en el primera piso.`, {
  formula: 'el + day + de + month (+ de + year)  ·  1st = primero  ·  primer/tercer + masc. sg. noun',
  hook: 'Spanish puts en with months and years (en julio, en 2026), and el (never en!) with days and full dates (el martes, el 5 de mayo).',
  trap: 'Two constant English habits to unlearn: days/months start lowercase (lunes, enero), and los lunes stays invariable for "on Mondays" — never say en lunes!',
  tag: 'num',
});

/* ---------- Latin American Spanish ---------- */
P('la1', 'latam', 'A1', 'ustedes hablan (no vosotros)', 'Ustedes: the pan-Latin American baseline',
  'Across *all* of Latin America — over 450 million speakers — *ustedes* is the only plural "you", whether talking to best friends or a board of directors. Learn to *recognize* Spain’s *vosotros* endings (*-áis/-éis/-ís, -ad/-ed/-id, os, vuestro*) so you can follow Spanish shows and books effortlessly.', `
¿Ustedes [quieren/queréis] café o té?|Do you all want coffee or tea?|LatAm universal plural "you"
Chicos, [siéntense/sentaos] por favor.|Kids, sit down please.|ustedes command (even to kids!)
¡[Diviértanse/Divertíos] mucho en la fiesta!|Have lots of fun at the party!|ustedes subjunctive command
A ustedes les [gusta/gustáis] bailar salsa.|You all like dancing salsa.|les/sus/suyos pair with ustedes
¿Dónde está [su/vuestra] maleta, chicos?|Where is your suitcase, guys?|possessive for ustedes is su/sus
[Los/Os] veo mañana a las ocho.|I will see you all tomorrow at eight.|object pronoun = los/las (never os)
Ustedes [son/sois] muy amables.|You all are very kind.|ustedes shares verb forms with ellos/ellas
Spain note: vosotros habláis|LatAm: ustedes hablan|passive recognition for Spanish media
Spain note: vosotros coméis|LatAm: ustedes comen|passive recognition
Spain note: vosotros vivís|LatAm: ustedes viven|passive recognition
Spain note: vosotros sois|LatAm: ustedes son|passive recognition
Spain note: vosotros tenéis|LatAm: ustedes tienen|passive recognition
Spain note: vuestro / vuestra|LatAm: su / sus (de ustedes)|de ustedes clarifies ambiguity when needed
> Ustedes tienen que probar este ceviche.|You all have to try this ceviche.
> ¿A qué hora salen ustedes mañana?|What time do you all leave tomorrow?`, {
  formula: 'LatAm plural "you" = ustedes + ellos verb + su/sus + les/los/las/se',
  hook: 'Huge speedrun bonus: skipping vosotros slashes one full conjugation slot out of every single tense in the entire language — and ustedes covers 100% of Latin America!',
  trap: 'Because su means his/her/their/your (sg. formal)/your (pl.), add de ustedes when context is fuzzy (¿Es el carro de ustedes?). In Spain, ¿Queréis...? / Os veo / Vuestra casa is simply the regional equivalent.',
  tag: 'latam',
});

P('la2', 'latam', 'B1', 'vos hablás, comés, vivís, sos, tenés', 'Voseo: how millions say "you" with vos',
  'Across Argentina, Uruguay, Paraguay, much of Central America (Costa Rica, Guatemala, El Salvador, Nicaragua, Honduras), and parts of Colombia (Medellín/Paisa), *vos* replaces *tú*. In the present indicative, *vos* shifts the stress to the *last syllable* and *never stem-changes*! Commands drop the final *-d/-r* stress to the end (*hablá, comé, vení*).', `
vos hablás|you speak (hablar)|stress on final -ás
vos comés|you eat (comer)|stress on final -és
vos vivís|you live (vivir)|stress on final -ís
vos [sos/eres/es] de Buenos Aires|you are from Buenos Aires (ser)|iconic voseo form: vos sos
vos [tenés/tienés/tienes] razón|you are right (tener)|NO stem change in vos!
vos [podés/puedés/puedes] venir hoy|you can come today (poder)|NO stem change in vos!
vos [sabés/sabes/sabe] mucho|you know a lot (saber)|stress on final -és
vos [querés/quierés/quieres] mate|you want mate (querer)|NO stem change in vos!
vos [decís/dicís/dices] la verdad|you tell the truth (decir)|NO stem change in vos!
vos [venís/vienís/vienes] mañana|you are coming tomorrow (venir)|NO stem change in vos!
¿Cómo te [llamás/llamas/llamáis]?|What is your name? (vos)|pronoun te stays the same as tú!
¡[Vení/Ven/Vené] para acá un segundo!|Come over here a second! (vos cmd)|vos command of venir
¡[Contame/Cuéntame] todo lo que pasó!|Tell me everything that happened! (vos cmd)|contá + me = contame (no accent!)
¡[Andá/Anda] con cuidado!|Be careful / Go ahead! (vos cmd)|vos command of ir: andá
¡[Quedate/Quédate] tranquilo, ya se arregla!|Stay calm, it will get sorted out! (vos cmd)|quedá + te = quedate
> ¿Vos querés tomar un café conmigo?|Do you want to have a coffee with me?`, {
  formula: 'Present: -ás / -és / -ís (NO stem change!) · ser → vos sos · Cmd: hablá / comé / viví / vení',
  hook: 'Voseo is actually easier than tú: zero boot-verb stem changes (pensás, volvés, dormís, pedís) and te/tu stay completely unchanged!',
  trap: 'Watch accents on vos commands with pronouns: contame, miralo, quedate, decime are stressed on the next-to-last syllable, so they carry NO written accent (unlike tú cuéntame, quédate).',
  tag: 'latam',
});

P('la3', 'latam', 'B1', 'ahorita, ¿mande?, chido, qué onda, órale', 'Mexican Spanish: warmth, diminutives and daily slang',
  'Mexican Spanish is the largest dialect in the world. Expect warm politeness (*¿mande?* instead of *¿qué?*), elastic time (*ahorita* = right now, in a bit, or never!), friendly fillers (*órale, no manches, qué onda*), and Aztec-rooted everyday nouns (*popote, jitomate, chamaco*).', `
ahorita|right now / in a minute / later|depends entirely on tone and context!
¿mande?|pardon? / yes? (polite)|never blunt ¿qué? in Mexico
chido / padre|cool, awesome|¡qué padre! / está bien chido
¿qué onda?|what's up? / how's it going?|universal Mexican greeting
órale|alright / come on / wow|the Swiss-army knife of Mexican speech
¡no manches!|no way! / come on!|polite everyday version of strong slang
platicar|to chat, talk|replaces charlar / conversar
lana|money, cash|no traigo lana
popote|drinking straw|from Nahuatl popotl
jitomate|red tomato|in central Mexico (tomate = green tomatillo)
alberca|swimming pool|elsewhere in LatAm: piscina / pileta
camión|city bus|in Mexico (also truck!)
chamaco / chavo|kid / guy|very common friendly terms
chamba|job, work|andar en la chamba
¿me da para llevar?|can I get it to go?|classic food order phrase
> Ahorita te caigo a tu casa, qué onda.|I will drop by your house shortly, what's up.`, {
  formula: 'ahorita (elastic time) · ¿mande? (pardon?) · platicar · popote · alberca · camión · chamba',
  hook: 'Mexico kept dozens of Nahuatl words ending in -te (aguacate, chocolate, tomate, popote, elote, cuate) — once you spot that rhythm, Mexican vocabulary feels like music.',
  trap: 'Ahorita rarely means "literally this second" — listen for ahorita mismo if it is urgent, and don’t mistake camión (bus in Mexico) for a pickup or semi-truck in conversation!',
  tag: 'latam',
});

P('la4', 'latam', 'B1', 'parce, chévere, tinto, qué pena, ¡hágale!', 'Colombian Spanish: warmth, courtesy and su merced',
  'Colombian Spanish is beloved across Latin America for its crisp pronunciation and warm courtesy. Expect *qué pena* (polite "excuse me/sorry"), *tinto* (small black coffee, NOT red wine!), *¡hágale!* (go for it!), and affectionate *usted* used even between close friends and family in Bogotá and the Andes.', `
parce / parcero|buddy, close friend|originally Medellín, now nationwide
chévere / bacano|cool, great|¡qué bacano! / muy chévere
tinto|small black coffee|in Colombia (NOT red wine — that is vino tinto!)
qué pena (con usted)|sorry / excuse me (polite)|replaces disculpe in everyday courtesy
¡hágale!|go for it! / sure, do it!|quintessential Colombian green light
juicio / juicioso|discipline / well-behaved, diligent|¡pórtese juicioso!
trancón|heavy traffic jam|also presa (CR), taco (CL)
maleta|backpack (as well as suitcase)|in Colombia daily school bag = maleta
plata|money|used across Colombia & South America
¿me regala un tinto?|may I have a black coffee?|regalar softens requests (you still pay!)
estar amañado|to feel right at home / settled|warm Colombian favorite
de una|right away / count me in|¡de una, nos vemos allá!
chino / china|kid (warm Bogotá usage)|regional affection; also pelado on the coast
¡qué nota!|how awesome!|upbeat approval
> Qué pena molestarlo, ¿me regala un vaso de agua?|Excuse me for bothering you, could I get a glass of water?`, {
  formula: 'parce · bacano · tinto (black coffee) · qué pena · ¡hágale! · de una · usted warmth',
  hook: 'In Bogotá and inland Colombia, usted isn’t stiff or distant — parents say usted to kids, couples to each other, and best friends while laughing over a tinto.',
  trap: 'If a Colombian server asks ¿Le provoca un tinto?, they are offering a hot black coffee — never expect a glass of Cabernet unless someone says vino tinto!',
  tag: 'latam',
});

P('la5', 'latam', 'B1', 'che, dale, re-, bondi, laburo, sheísmo', 'Rioplatense: Argentina and Uruguay',
  'Argentina and Uruguay blend Spanish with Italian melody (*lunfardo* slang), universal *voseo*, and *sheísmo/zheísmo*: *ll* and *y* sound like English *"sh"* (*calle → CA-she, yo → sho*). Expect *che* (hey), *dale* (sure/okay), *re-* (super-), *bondi* (bus), and *laburo* (job).', `
che|hey! / dude (attention-getter)|¡Che, mirá esto!
dale|okay, sure, let's go!|universal agreement in AR/UY
re- (recansado, rebueno)|super, really (intensifier)|¡está relindo! / me re gustó
bondi / colectivo|city bus|bondi = slang, colectivo = standard AR
laburo / laburar|job / to work|from Italian lavorare
pibe / piba|kid, guy, girl|everyday friendly word
bárbaro|great, fantastic|¡qué bárbaro!
quilombo|mess, chaos, drama|¡qué quilombo hay en el centro!
mate / cebar mate|herbal tea / to prepare & pour mate|iconic cultural ritual
asado|barbecue / social gathering|el asado del domingo
boludo / boluda|dude, buddy (with close friends!)|friendly with pals, insulting with strangers
yo me llamo|pronunciation: sho me SHA-mo|sheísmo turns y/ll into sh
en la calle|pronunciation: en la CA-she|signature Buenos Aires sound
posta|for real? / seriously|¿posta me decís?
> Che, dale, hoy nos juntamos a tomar mate.|Hey, sure, today we are getting together to drink mate.`, {
  formula: 'll / y → "sh" (sheísmo) · vos + che + dale + re- + Italian-rooted slang (laburo, pibe, birra)',
  hook: 'Listen to one Buenos Aires speaker for ten seconds and you hear Italian singing inside Spanish grammar — chau, laburo, birra, nono, pibe all crossed the Atlantic with Italian immigrants.',
  trap: 'Boludo swings wildly by relationship: warm "bro" among friends (Che, boludo, ¿venís?), sharp insult toward a stranger. Wait until a local calls you one first — stick to che!',
  tag: 'latam',
});

P('la6', 'latam', 'B1', 'guagua, pana, brutal, qué bolá, ¡wepa!, chin', 'Caribbean Spanish: Cuba, Puerto Rico and Dominican Republic',
  'Caribbean Spanish rides a brisk musical rhythm: final *-s* softens into an airy *h* (*estás → ehtáh*), syllable-final *-r* often shifts toward *-l* (*puerta → puelta* in PR/DR), and vocabulary sparkles with Taíno, African and playful slang (*guagua, pana, chin, janguear, coroto*).', `
guagua|city bus|in CU, PR, DR (in Andes, guagua = baby!)
pana|close friend, buddy|PR, VE, EC favorite
brutal|awesome, amazing|¡eso está brutal!
¿qué bolá? (CU)|what's up? (Cuba)|warm Havana greeting
¡wepa! (PR)|yay! / awesome! / watch out!|Puerto Rican burst of joy
un chin (DR)|a little bit (Dominican Republic)|dame un chin de café
janguear (PR)|to hang out|playfully adapted from "hang out"
bregar (PR)|to deal with / handle / work at|vamos a bregar con esto
coroto|thing, gadget, stuff|recoge esos corotos
asere (CU)|bro, buddy (Cuba)|¿qué bolá, asere?
chévere / bacano|great, cool|shared across Caribbean and Colombia
¿cómo tú estás?|Caribbean question word order!|subject often sits BEFORE the verb in questions
¿qué tú dices?|what are you saying? (Caribbean)|normal everyday rhythm in CU/PR/DR
estás / puerta (sound)|sounds like ehtáh / puelta|aspirated -s and r→l melody
> Oye pana, espera un chin que ya bajo.|Hey buddy, wait a tiny bit, I am coming right down.`, {
  formula: 'final -s → soft h · final -r → l (PR/DR) · ¿cómo tú estás? (pronoun before verb)',
  hook: 'That famous Caribbean question order (¿Qué tú quieres? ¿Dónde tú vives?) stays totally grammatical regionally because it keeps dropped -s subjects unmistakably clear!',
  trap: 'Watch guagua across continents: if you ask for a guagua in Havana you get a bus; if you ask in Quito, Lima or Santiago, people think you mean a baby!',
  tag: 'latam',
});

P('la7', 'latam', 'B2', 'cachai, po, fome, bacán, al tiro, ¿me regala...?', 'Andes and Chile: lightning rhythm and gentle courtesy',
  'Chilean Spanish speeds past with *po* (*pues*), *cachai* ("you get it?"), *al tiro* (immediately) and soft final *-s*. Meanwhile the Andes (Peru, Ecuador, Bolivia, Andean Colombia) preserve crystal-clear consonants, soft courtesy (*¿me regala...?*, *nomás*), and Quechua treasures (*palta, choclo, guagua, cancha*).', `
¿cachai? (CL)|you know? / got it?|Chilean signature tag question
po (CL)|then / of course (from pues)|sí, po / ya, po
fome (CL)|boring, dull|esta película está refome
bacán (CL/PE/EC)|awesome, cool|¡qué bacán tu polera!
al tiro (CL)|right away, immediately|voy al tiro
pololo / polola (CL)|boyfriend / girlfriend|Chilean unique word
carrete (CL)|party, night out|vamos al carrete hoy
palta (CL/PE/AR/UY)|avocado|from Quechua (aguacate in MX/CO/Caribbean)
choclo (CL/PE/AR/CO)|corn on the cob|from Quechua chuqllu
guagua (EC/PE/BO/CL)|baby, toddler|Quechua wawa (vs bus in Caribbean!)
cancha (Andes→all)|sports field / toasted corn (PE)|Quechua kancha
¿me regala un agua? (Andes)|may I please have a water?|polite request — NOT asking for free!
pasa nomás (PE/BO/AR)|go right ahead / just come in|softening Quechua-flavored nomás
pata / causa (PE)|close buddy (Peru)|¡habla, causa!
> Ya po, vamos al tiro antes de que empiece.|Alright then, let us go right away before it starts.`, {
  formula: 'Chile: cachai · po · al tiro · fome · pololo ; Andes: palta · choclo · guagua · nomás · ¿me regala...?',
  hook: 'Quechua gave South America words you already love: palta, choclo, cancha, llama, puma, quinoa, carpa (tent) and guagua (baby)!',
  trap: 'In Peru, Ecuador and Colombia, ¿me regala...? never implies you want something free — it is simply softer and warmer than dame ("give me").',
  tag: 'latam',
});

P('la8', 'latam', 'A2', 'carro/auto, celular, depto, palta/aguacate, piña/ananá', 'Pan-LatAm vocabulary matrix: one meaning, many words',
  'Grammar across Latin America is ~98% shared — it is *everyday nouns* that swap hats by border (and split from Spain). Know the core LatAm defaults plus the biggest regional swaps so you are understood from Tijuana to Tierra del Fuego.', `
car (MX/CO/CA/PR/VE)|carro (AR/CL/UY: auto · ES: coche)|everyday default varies North vs South
computer|computadora (MX/CO/CA) / computador (CL/CO) · ES: ordenador|never say ordenador in LatAm
cell phone|celular (universal LatAm) · ES: móvil|100% safe across LatAm
apartment|apartamento / depto (MX/AR/CL) · ES: piso|piso means "floor" in most of LatAm!
pen|pluma (MX) · lapicero (PE/CO/CA) · esfero (CO) · birome (AR/UY)|ES: bolígrafo
strawberry|fresa (MX/CO/CA/PE) · frutilla (AR/CL/UY)|classic North/South fruit split
pineapple|piña (most of LatAm/ES) · ananá (AR/UY)|easy to remember!
avocado|aguacate (MX/CO/CA/PR) · palta (AR/CL/PE/UY)|same fruit, two hemispheres
bus|camión (MX) · bus (CO/PE) · bondi (AR) · guagua (CU/PR/DR) · micro (CL)|wildest word map in Spanish!
juice|jugo (universal LatAm) · ES: zumo|jugo de naranja everywhere in Americas
glasses|lentes (MX/PE/AR/CL) · gafas (CO/ES) · anteojos (AR/UY)|lentes works almost everywhere
cool / awesome|chido (MX) · bacano (CO) · bárbaro (AR) · bacán (CL/PE) · brutal (PR)|pick the local flavor!
potato|papa (universal LatAm) · ES: patata|papas fritas across the Americas
peach|durazno (universal LatAm) · ES: melocotón|very clean split
> Voy en el carro con mi celular y unos lentes.|I am going in the car with my cell phone and sunglasses.`, {
  formula: 'LatAm defaults: celular · computadora · jugo · papa · durazno · lentes · apartamento/depto',
  hook: 'Notice the smooth North/South divide: Mexico-Caribbean-Colombia often share aguacate, fresa, piña, carro, while the Southern Cone (AR/UY/CL) clusters around palta, frutilla, ananá, auto.',
  trap: 'Watch piso (means "floor/story" in LatAm, "apartment" in Spain), coger (harmless "take" in Spain, vulgar "have sex" in Mexico/Argentina/Colombia — use tomar or agarrar in LatAm!), and manejar ("drive" in LatAm vs conducir in Spain).',
  tag: 'latam',
});

P('la9', 'latam', 'B1', 'pues, o sea, bueno, fíjate, es que, ni modo', 'Everyday discourse fillers and softeners',
  'Textbooks teach grammar; *fillers and softeners* make you breathe like a native. Drop in *bueno, o sea, entonces, es que, fíjate, la verdad, de hecho, menos mal, ni modo* and *¿verdad? / ¿no?* to buy thinking time and soften blunt statements.', `
pues / po (CL)|well, then (smooth linker)|pues la verdad no sé
entonces|so, then|entonces, ¿qué hacemos?
o sea|I mean / in other words|no viene, o sea, se canceló
bueno|well / alright (reset topic)|bueno, vámonos ya
mira / oye|look / listen (get attention)|oye, ¿viste esto?
fíjate (que)|just imagine / look (you won't believe)|fíjate que se fue sin avisar
¿verdad? / ¿no?|right? (tag question)|está frío hoy, ¿verdad?
este...|um... / uh... (LatAm thinking pause)|pues, este... mañana te aviso
es que...|the thing is... (soft excuse)|es que se me hizo tarde
la verdad|honestly / to be honest|la verdad, me encantó
de hecho|in fact / actually|de hecho, ya lo terminé
menos mal|thank goodness!|menos mal que trajiste paraguas
ni modo|oh well / nothing we can do|ya cerró, ni modo
por lo visto|apparently|por lo visto nadie llegó
> O sea, la verdad es que llegamos tarde, ni modo.|I mean, honestly the thing is we arrived late, oh well.`, {
  formula: 'Buy time: bueno · pues · este... ; Reframe: o sea · es que · la verdad · de hecho ; React: menos mal · ni modo',
  hook: 'Saying No puedo ir sounds abrupt. Soften it with two words — Es que no puedo ir, fíjate — and suddenly you sound warm and native.',
  trap: 'In LatAm, este... replaces English "um..." (eh... is common in Argentina/Spain). Never confuse de hecho ("in fact") with actualmente (which means "currently", NOT "actually"!).',
  tag: 'latam',
});

/* ---------- Advanced (B2–C2) ---------- */
P('av1', 'adv', 'B2', 'que, quien, el que, lo que, el cual, cuyo', 'Relative pronouns: weaving clauses cleanly',
  'Use *que* as your workhorse for people and things. Switch to *quien/quienes* for people after prepositions or in commas, *el/la/los/las que* after longer prepositions or with "the one who", *lo que* for "what / that which" (whole ideas), and *cuyo/a/os/as* for "whose" (agrees with the *owned* noun, never the owner!).', `
El café [que/quien] probamos ayer estaba increíble.|The cafe that we tried yesterday was incredible.|que = everyday workhorse
La amiga con [quien/que] viajé vive en Quito.|The friend with whom I traveled lives in Quito.|person after preposition → quien
[Quien/Que] madruga, Dios lo ayuda.|The early bird gets the worm (whoever wakes early).|standalone "he who" = quien
No entiendo [lo que/que] me estás diciendo.|I do not understand what you are telling me.|"what" = entire idea → lo que
Llegó tarde, [lo cual/lo que] sorprendió a todos.|He arrived late, which surprised everyone.|lo que / lo cual refer to the whole clause
Es la escritora [cuyos/cuya] libros me fascinan.|She is the writer whose books fascinate me.|cuyos agrees with libros (masc. pl.), NOT escritora!
La ciudad en [la que/que] nací queda en la sierra.|The city in which I was born is in the mountains.|after en/con/por/sin use el/la que
Las personas a [las que/que] invité ya llegaron.|The people whom I invited already arrived.|feminine plural matches personas
El motivo por [el cual/lo cual] te llamo es urgente.|The reason for which I am calling you is urgent.|formal el cual matches el motivo
[La que/Lo que] habla ahora es la arquitecta.|The one speaking now is the architect.|la que = the woman who
Todo [lo que/que] brilla no es oro.|All that glitters is not gold.|todo + lo que
Me encanta tu idea, [lo que/que] nos ahorra tiempo.|I love your idea, which saves us time.|comma + lo que sums up prior clause
! No sé qué dijiste (meaning "I do not know the thing you said").|No sé lo que dijiste.|Relative "what" without a question is lo que, not qué.|I do not know what you said.|No sé que dijiste./No sé cual dijiste.
! El autor cuya libros ganaron.|El autor cuyos libros ganaron.|Cuyo agrees with the following possessed noun.|The author whose books won.|El autor cuyos libro ganaron./El autor que sus libros ganaron.
> La casa en la que crecí sigue ahí.|The house in which I grew up is still there.`, {
  formula: 'que (default) · prep + quien (people) · prep + el/la que · lo que (what/whole idea) · cuyo/a/os/as (+ owned noun)',
  hook: 'Two instant upgrades: todo lo que ("everything that") and cuyo agreeing forward (la mujer cuyo hijo, el autor cuya novela).',
  trap: 'Never drop the relative pronoun like English does! "The movie I saw" MUST keep que: La película que vi, never La película vi.',
  tag: 'order',
});

P('av2', 'adv', 'B2', 'fue escrito vs está escrito vs se habla', 'Passive voice: action, result and why Spanish loves se',
  'Spanish distinguishes *action passive* (*ser + participle*, focuses on who did it) from *result state* (*estar + participle*, describes how something stands now). In everyday speech, Spanish strongly prefers *passive se* (*Se habla español, Se venden casas*) or an active verb over stiff *ser + participle*.', `
El puente [fue/estuvo] construido en 1920.|The bridge was built in 1920.|ser + participle = action/event
El puente [está/es] cerrado por reparación.|The bridge is closed for repairs.|estar + participle = resulting state
La carta [fue/estuvo] firmada por la directora.|The letter was signed by the director.|by + agent (por) takes ser
La carta ya [está/es] firmada y lista.|The letter is already signed and ready.|result state takes estar
Aquí se [habla/hablan] español todo el tiempo.|Spanish is spoken here all the time.|singular noun español takes singular habla
Aquí se [venden/vende] flores frescas.|Fresh flowers are sold here.|plural subject flores → venden!
Se [necesita/necesitan] un diseñador con experiencia.|An experienced designer is needed.|singular noun → necesita
Se [buscan/busca] voluntarios para el sábado.|Volunteers are wanted for Saturday.|plural voluntarios → buscan
En esa tienda se [repara/reparan] celulares.|Cell phones are repaired at that shop.|check agreement: celulares → reparan!
En esa época se [vivía/vivían] muy tranquilo.|In that era people lived very peacefully.|impersonal se + sg. verb
El libro fue [traducido/traducidos] a diez idiomas.|The book was translated into ten languages.|participle agrees with el libro
Las ventanas están [abiertas/abiertos] desde temprano.|The windows have been open since early.|participle agrees with las ventanas
! La puerta es cerrada cuando llegué.|La puerta estaba cerrada cuando llegué.|Describing a state uses estar + participle.|The door was closed when I arrived.|La puerta fue cerrada cuando llegué./La puerta está cerrado cuando llegué.
! Se vende libros usados aquí.|Se venden libros usados aquí.|Passive se agrees with plural noun libros.|Used books are sold here.|Se vendió libros usados aquí./Se vender libros usados aquí.
> La cena ya está servida en la mesa.|Dinner is already served on the table.`, {
  formula: 'ser + -do (event/action)  ·  estar + -do (resulting state)  ·  se + verb (matches noun number!)',
  hook: 'Compare La puerta fue abierta a las ocho (camera filming someone opening it) vs La puerta estaba abierta a las ocho (snapshot of an open door).',
  trap: 'In signs, natives sometimes slip and write Se vende casas — standard Spanish ALWAYS agrees passive se with the plural noun: Se venden casas, Se alquilan deptos!',
  tag: 'style',
});

P('av3', 'adv', 'B2', 'Dijo que vendría / Preguntó si había llegado', 'Reported speech: shifting tenses backward',
  'When reporting what someone *said in the past* (*dijo que, comentó que, preguntó si*), pull every tense one step back: *present → imperfect*, *preterite / present perfect → pluperfect*, *future → conditional*, and *imperative → imperfect subjunctive*. Shift time words too (*hoy → ese día, mañana → al día siguiente*).', `
"Tengo hambre" → Dijo que [tenía/tiene] hambre.|"I am hungry" → He said he was hungry.|present shifts to imperfect
"Voy a llegar tarde" → Dijo que [iba/va] a llegar tarde.|"I am going to be late" → She said she was going to be late.|ir a present → ir a imperfect
"Vendré mañana" → Prometió que [vendría/vendrá] al día siguiente.|"I will come tomorrow" → He promised he would come the next day.|future → conditional
"Ya terminé" → Comentó que ya [había terminado/terminó].|"I already finished" → She mentioned she had finished.|pret/perf → pluperfect
"He perdido las llaves" → Dijo que [había perdido/ha perdido] las llaves.|"I have lost the keys" → He said he had lost the keys.|pres. perf. → pluperfect
"¿Vienes a la cena?" → Me preguntó [si/que] iba a la cena.|"Are you coming?" → She asked IF I was coming.|yes/no questions use si (never que!)
"¿Dónde vives?" → Preguntó [dónde/que dónde] vivía.|"Where do you live?" → He asked where I lived.|keep accented wh-word
"¡Ven pronto!" → Me dijo que [viniera/venga] pronto.|"Come soon!" → She told me to come soon.|command → imperfect subjunctive
"No te preocupes" → Me pidió que no me [preocupara/preocupe].|"Do not worry" → He asked me not to worry.|negative command → imp. subj.
"Estudio aquí" (still true today!) → Dice que [estudia/estudiaba] aquí.|Present reporting verb keeps original tense!|dice que needs NO backshift
"mañana" (reported later)|al día siguiente|time anchor shifts backward
"ayer" (reported later)|el día anterior|time anchor shifts backward
! Me preguntó que si tenía tiempo.|Me preguntó si tenía tiempo.|Prefer preguntar si directly without redundant que.|He asked me if I had time.|Me preguntó que tenía tiempo./Me preguntó si tengo tiempo.
! Dijo: "Salgan" → Dijo que salen.|Dijo que salieran.|Commands backshift to imperfect subjunctive.|He told them to leave.|Dijo que salgan./Dijo que salieron.
> Prometió que me llamaría al día siguiente.|He promised he would call me the next day.`, {
  formula: 'dijo que: pres→impf · pret/perf→plup · fut→cond · cmd→imp. subj. ; yes/no → preguntó si',
  hook: 'Think of reported speech as viewing a quote through a rear-view mirror — everything steps back one notch, and commands turn into que + -ra!',
  trap: 'Watch two giveaways of a B2 speaker: use si (no accent) for yes/no questions (preguntó si vendría), and keep the accent on embedded question words (preguntó cuándo llegaba).',
  tag: 'style',
});

P('av4', 'adv', 'B2', 'Nadar es bueno / al llegar / sin hablar', 'Gerund and participle traps: -ndo is NOT an English -ing noun',
  'English uses *-ing* for everything (noun, adjective, preposition object, verb). Spanish *-ndo* (*hablando, comiendo*) is strictly an *adverbial verb form* (how/while/simultaneously). Use the *infinitive* for nouns, after *prepositions*, and *al + inf* for "upon doing"!', `
[Nadar/Nadando] es buenísimo para la espalda.|Swimming is great for your back.|subject noun = infinitive, NEVER -ndo!
Me encanta [leer/leyendo] antes de dormir.|I love reading before going to sleep.|noun object = infinitive
Salió sin [decir/diciendo] una sola palabra.|He left without saying a single word.|after prepositions → infinitive!
Antes de [salir/saliendo], revisa las ventanas.|Before leaving, check the windows.|antes de / después de / para + infinitive
Al [llegar/llegando] a casa, me puse cómodo.|Upon arriving home, I got comfortable.|al + infinitive = when/upon doing
Aprendí mucho [escuchando/escuchar] pódcasts.|I learned a lot by listening to podcasts.|means/how = gerund -ndo!
Entró a la sala [cantando/cantar] bajito.|She entered the room singing softly.|simultaneous manner = gerund -ndo
Una caja [que contiene/conteniendo] libros antiguos.|A box containing old books.|relative clause, NOT -ndo adjective!
El agua [hirviendo/hirviente] — exception!|boiling water (rare fixed idiom)|only hirviendo and ardiendo act as adj.!
Llevo dos horas [esperando/esperar] el bus.|I have been waiting two hours for the bus.|llevar + time + gerund
Seguimos [trabajando/trabajar] en el prototipo.|We keep working on the prototype.|seguir / continuar + gerund
Salió [corriendo/correr] en cuanto sonó el timbre.|He ran out as soon as the bell rang.|motion verbs use gerund cleanly
! Fumando hace daño a la salud.|Fumar hace daño a la salud.|Use the infinitive as a sentence subject.|Smoking harms health.|El fumando hace daño a la salud./Fumado hace daño a la salud.
! Gracias por ayudándome ayer.|Gracias por ayudarme ayer.|Prepositions (por, sin, de, para) take infinitive.|Thanks for helping me yesterday.|Gracias por ayudado ayer./Gracias por ayudar mí ayer.
> Estudiando un poco cada día avanzas rápido.|By studying a little each day you advance fast.`, {
  formula: 'Noun / after prep / al = INFINITIVE (-ar/-er/-ir) ; How / simultaneous / seguir = GERUND (-ndo)',
  hook: 'If you can swap "-ing" for "the act of...", use the infinitive (Leer es vivir). Only use -ndo when it answers how? or while doing what?.',
  trap: 'Avoid translating English adjectives or post-noun participles into -ndo (una ley prohibiendo fumar is Anglicized — write una ley que prohíbe fumar!).',
  tag: 'style',
});

P('av5', 'adv', 'B2', 'A mí me encanta / Lo que necesito es / Fue ayer cuando', 'Word order, topicalization and cleft sentences',
  'Spanish puts *known context first* and *new punchline last*. You can front objects (and echo them with *lo/la/les*), open with *lo que* clefts (*Lo que quiero es...*), invert subject and verb freely (*Llegó tu hermana*), and use *fue... cuando/quien/donde* to spotlight one exact piece.', `
A mí me [encanta/encanto] este barrio.|As for me, I love this neighborhood.|fronting a mí adds contrast/emphasis
Ese libro ya lo [leí/leílo] el verano pasado.|That book, I already read it last summer.|fronted direct object MUST echo lo/la!
A Marta la [vimos/vimo] ayer en el mercado.|Marta, we saw her yesterday at the market.|fronted person echoes la/lo
[Lo que/El que] necesito ahora es un buen descanso.|What I need right now is a good rest.|cleft sentence: lo que + V + es
[Lo que/Que] más me gusta es la comida.|What I like most is the food.|topicalized focus
[Fue/Era] ayer cuando me enteré de la noticia.|It was yesterday that I found out the news.|time cleft: fue + time + cuando
Fue María [quien/que] organizó todo el viaje.|It was Maria who organized the whole trip.|person cleft: quien (also la que)
Fue en Cusco [donde/que] probé la quinoa.|It was in Cusco where I tried quinoa.|place cleft: donde
¡Ya [llegó el tren/el tren llegó]!|The train has arrived!|Spanish naturally puts new subjects after verb
Se me [cayó la taza/la taza cayó] sin querer.|I accidentally dropped the mug.|subject follows verb naturally
No vino [nadie/nadie no vino] a la oficina hoy.|Nobody came to the office today.|double negative or preposed nadie (no "no")
¡Qué calor [hace/es] hoy en Monterrey!|How hot it is today in Monterrey!|exclamative inversion
! Este café ya probé ayer.|Este café ya lo probé ayer.|A fronted direct object requires a matching echo pronoun.|This coffee I already tried yesterday.|Este café ya la probé ayer./Este café ya le probé ayer.
! Fue ayer que te vi.|Fue ayer cuando te vi.|Standard cleft matches time with cuando (though que is heard).|It was yesterday that I saw you.|Fue ayer donde te vi./Fue ayer quien te vi.
> Lo que importa es que todos estén bien.|What matters is that everyone is well.`, {
  formula: 'Fronted object + lo/la/los/las  ·  Lo que + V + ser  ·  Fue + X + quien/donde/cuando',
  hook: 'Think like a spotlight operator: push whatever you want to emphasize to the very end (Llegó tu mamá) or trap it inside a cleft (Fue ayer cuando...).',
  trap: 'Every time you move a specific direct object before the verb (A mi jefe, lo vi), you MUST place its echo pronoun (lo, la, los, las) right before the verb!',
  tag: 'order',
});

P('av6', 'adv', 'C1', '¡Que tengas suerte! / ¿Que no vienes? / Que yo sepa', 'Ten native uses of que beyond "that"',
  'In native Spanish, *que* acts like Swiss-army duct tape. It launches wishes (*¡Que descanses!*), incredulous echoes (*¿Que ya te vas?*), soft reasons (*Abrígate, que hace frío*), obligation (*tengo que*), hedges (*que yo sepa*), comparisons, and biting sarcasm (*¡Ni que fuera...!*) — far beyond mere "that".', `
¡Que tengas mucha suerte!|Good luck! (implicit wish)|optative que + subjunctive
¿Que ya te vas tan temprano?|Wait, you are leaving already?|echoing disbelief / confirmation
Abrígate, que hace muchísimo frío.|Bundle up, because it is freezing.|soft conversational "because"
Que yo sepa, la reunión sigue en pie.|As far as I know, the meeting is still on.|epistemic hedge + subjunctive
Es que no me alcanzó el tiempo.|It is just that I ran out of time.|gentle framing/excuse
Tenemos que salir en cinco minutos.|We have to leave in five minutes.|tener que = obligation
¡Qué buena idea tuviste!|What a great idea you had!|exclamative qué (accented!)
Más vale tarde que nunca.|Better late than never.|comparison connector
¡Ni que fuera tan difícil!|As if it were that hard!|sarcastic disbelief + imp. subj.
Uno que otro día descanso.|Every once in a while I rest.|fixed phrase uno que otro
Que sí, que ya lo entendí.|Yes, yes, I got it already!|emphatic insistence (que sí / que no)
Corre, que se nos va el tren.|Hurry, or we will miss the train!|urgent conversational que
No hay mal que por bien no venga.|Every cloud has a silver lining.|proverbial relative + subjunctive
Dile que me llame cuando pueda.|Tell him to call me when he can.|indirect command connector
> Ponte suéter, que va a refrescar.|Put on a sweater, because it is going to cool down.`, {
  formula: '¡Que + subj! (wish) · ¿Que + ind? (echo) · , que (because) · que yo sepa · ¡Ni que fuera...!',
  hook: 'Whenever a native says , que... mid-sentence with a comma, try hearing it as a cozy conversational "because / since" — Come, que se enfría (Eat, it’s getting cold!).',
  trap: 'Do NOT put an accent on que in wishes (¡Que te vaya bien!) or disbelief (¿Que no vienes?). Only exclamative/interrogative ¡Qué! / ¿Qué? gets the accent (¡Qué calor! ¿Qué quieres?).',
  tag: 'style',
});

P('av7', 'adv', 'C1', 'sin embargo, no obstante, por lo tanto, si bien, aun cuando', 'C1 discourse connectors: argue with flow and precision',
  'Upgrade past *pero, porque* and *entonces*. Native essays, talks and sharp debates weave logic with *contrast* (*sin embargo, no obstante, en cambio, a pesar de que*), *cause* (*dado que, puesto que*), *consequence* (*por lo tanto, de ahí que*), and *nuanced concession* (*si bien, aun cuando*).', `
Es un plan arriesgado; [sin embargo/por lo tanto], vale la pena.|It is a risky plan; however, it is worth it.|contrast transition
No contamos con mucho tiempo; [no obstante/puesto que], lo lograremos.|We do not have much time; nevertheless, we will pull it off.|formal contrast
El tráfico colapsó; [por lo tanto/en cambio], llegamos tarde.|Traffic collapsed; therefore, we arrived late.|logical consequence
[Dado que/Sin embargo] nadie objetó, aprobamos la propuesta.|Given that nobody objected, we approved the proposal.|formal cause: dado que
[Puesto que/A pesar de que] ya pagaste, puedes entrar directo.|Since you already paid, you can go straight in.|known premise: puesto que
A mí me encanta la lluvia; [en cambio/por lo tanto], él la detesta.|I love rain; by contrast, he hates it.|sharp contrast between two subjects
[A pesar de que/Por lo tanto] estaba lloviendo, salieron.|Despite the fact that it was raining, they went out.|concession (fact → ind; hyp → subj)
[Si bien/Dado que] el método funciona, resulta costoso.|While/Although the method works, it turns out costly.|literary/academic concession (+ indicative!)
[Aun cuando/Puesto que] lo intentaran, no llegarían.|Even if they tried, they would not make it.|aun cuando (NO accent!) = even if
[Con respecto a/A fin de que] tu pregunta, te respondo mañana.|With respect to your question, I will answer tomorrow.|topic opener
[Cabe destacar que/De ahí que] la tasa bajó un diez por ciento.|It is worth highlighting that the rate fell ten percent.|C1 presentation frame
De ahí que [tengamos/tenemos] que actuar rápido.|Hence we have to act quickly.|de ahí que triggers subjunctive!
! Sin embargo que era tarde, llegó.|A pesar de que era tarde, llegó.|Sin embargo never takes que — use a pesar de que.|Even though it was late, he arrived.|No obstante que era tarde, llegó./Por lo tanto que era tarde, llegó.
> Si bien no es perfecto, el avance es notable.|While it is not perfect, the progress is notable.`, {
  formula: 'Contrast: sin embargo · no obstante · en cambio ; Cause: dado que · puesto que ; Concession: a pesar de que · si bien · aun cuando',
  hook: 'Two elite C1 moves: si bien ("admittedly, while") takes the indicative to concede a true point, and de ahí que ("hence") always triggers the subjunctive!',
  trap: 'Watch aun (no accent = even: aun cuando) vs aún (accent = still/yet: aún no llega). And never follow sin embargo with que!',
  tag: 'style',
});

P('av8', 'adv', 'C1', 'se ruega, cabe señalar, llevar a cabo, poner de manifiesto', 'Nominalization, impersonal frames and formal register',
  'Formal Spanish compresses verbs into crisp nouns (*llevar a cabo la revisión* vs *revisar*), hides the speaker behind impersonal frames (*se ruega, cabe señalar, es menester, procede*), and uses lofty connectors (*en aras de, a raíz de*). Master it to read contracts, press releases and essays smoothly.', `
se ruega (no fumar)|it is kindly requested (not to smoke)|official signage and polite notices
cabe señalar que...|it is worth pointing out that...|classic formal essay/report opener
es menester (+ inf.)|it is necessary / imperative|high formal register (also hace falta)
en aras de (la transparencia)|for the sake of (transparency)|elevated purpose phrase
llevar a cabo|to carry out, execute|replaces hacer in formal prose
poner de manifiesto|to highlight, make evident|formal synonym for mostrar
dar lugar a|to give rise to, lead to|formal causal phrase
a raíz de (la reforma)|as a result of, following (the reform)|very common in Latin American journalism
tener lugar|to take place|el evento tendrá lugar el lunes
hacer hincapié en|to emphasize, stress|hacer hincapié en la educación
de conformidad con|in accordance with|legal and institutional Spanish
en virtud de|by virtue of, pursuant to|legal and formal prose
se procedió a (la firma)|they proceeded to (the signing)|impersonal formal narration
la puesta en marcha|the launch / implementation|nominalized verb phrase
> Cabe señalar que la reforma se llevó a cabo en aras de la equidad.|It is worth noting that the reform was carried out for the sake of fairness.`, {
  formula: 'se ruega / cabe señalar + que  ·  llevar a cabo · poner de manifiesto · a raíz de · en aras de',
  hook: 'Spot the "formal verb + abstract noun" engine: realizar una investigación, efectuar un pago, llevar a cabo una evaluación — crisp, objective and zero yo.',
  trap: 'Keep this register for journalism, legal texts and business memos — saying Es menester ir por tacos to a friend is pure comedy (unless you are joking on purpose!).',
  tag: 'style',
});

P('av9', 'adv', 'B2', 'tomar el pelo, meter la pata, ser pan comido, ponerse las pilas', 'Latin American idioms and proverbs that light up speech',
  'Literal translation fails miserably on idioms — *tomar el pelo* is not hairdressing, and *ser pan comido* is not bakery advice! Learn these vibrant everyday sayings heard across Latin America to catch jokes, warmth and street wisdom.', `
tomar el pelo|to pull someone's leg|¡me estás tomando el pelo!
meter la pata|to put your foot in your mouth / mess up|metí la pata con ese comentario
no tener pelos en la lengua|to not mince words, be blunt|ella no tiene pelos en la lengua
dar en el clavo|to hit the nail on the head|diste en el clavo con el diagnóstico
costar un ojo de la cara|to cost an arm and a leg|el boleto me costó un ojo de la cara
estar en las nubes|to have your head in the clouds|hoy estás en las nubes
ser pan comido|to be a piece of cake|el examen fue pan comido
a mal tiempo, buena cara|make the best of a bad situation|classic resilient proverb
camarón que se duerme se lo lleva la corriente|you snooze, you lose|beloved Latin American proverb
no dar pie con bola|to not get anything right today|no doy pie con bola esta semana
llover sobre mojado|when it rains, it pours (trouble on trouble)|otro problema: llueve sobre mojado
buscarle tres pies al gato|to overcomplicate / split hairs|no le busques tres pies al gato
tirar la toalla|to throw in the towel, give up|no vayas a tirar la toalla todavía
ponerse las pilas|to get your act together / hustle|¡ponte las pilas que ya es tarde!
hablar hasta por los codos|to talk nonstop, talk someone's ear off|mi tío habla hasta por los codos
> Ponte las pilas, que camarón que se duerme se lo lleva la corriente.|Get moving — you snooze, you lose!`, {
  formula: 'Fixed imagery: never swap the noun or verb inside an idiom',
  hook: 'Notice how vividly physical Spanish idioms are: meter la pata (stick a paw in), ponerse las pilas (put your batteries in), no tener pelos en la lengua (no hairs on the tongue!).',
  trap: 'Watch tomar el pelo takes an indirect object (Me estás tomando el pelo, NOT estás tomando mi pelo), and ponerse las pilas is reflexive!',
  tag: 'vocab',
});

P('av10', 'adv', 'B2', 'buscar (no por), tener sentido, pasarla bien, mudarse', 'Spanglish and English-interference traps to drop now',
  'Because Spanish and English share so many roots, learners unconsciously copy English prepositions, calques and false friends. Catching these twelve classic English echoes instantly jumps your Spanish up a full CEFR band.', `
! Estoy buscando por mis llaves.|Estoy buscando mis llaves.|Buscar already means "look for" — drop por.|I am looking for my keys.|Estoy buscando para mis llaves./Estoy buscando de mis llaves.
! Estoy esperando por el bus.|Estoy esperando el bus.|Esperar already includes "for" — drop por.|I am waiting for the bus.|Estoy esperando para el bus./Estoy esperando al bus.
! Pedí por un café.|Pedí un café.|Pedir already means "ask for" — drop por.|I ordered a coffee.|Pedí para un café./Pedí de un café.
! Eso hace sentido.|Eso tiene sentido.|Spanish "has sense", never "makes sense".|That makes sense.|Eso da sentido./Eso pone sentido.
! Tuvimos un buen tiempo en Lima.|La pasamos muy bien en Lima.|"Have a good time" = pasarla bien (LatAm).|We had a great time in Lima.|Tuvimos un tiempo bueno en Lima./Hicimos un buen tiempo en Lima.
! Te llamo para atrás mañana.|Te devuelvo la llamada mañana.|Literal "call back" calque; use devolver la llamada.|I will call you back tomorrow.|Te llamo atrás mañana./Te regreso la llamada mañana.
! Nos movemos a un depto nuevo.|Nos mudamos a un depto nuevo.|Moving house uses mudarse, not moverse.|We are moving to a new apartment.|Nos cambiamos de cuerpo a un depto./Nos caminamos a un depto nuevo.
! En adición, falta firmar aquí.|Además, falta firmar aquí.|"In addition" is además, not en adición.|In addition, it still needs a signature here.|En suma de, falta firmar aquí./Por adición, falta firmar aquí.
! Finalmente realicé mi error.|Finalmente me di cuenta de mi error.|Realizar means "carry out"; "realize" is darse cuenta de.|I finally realized my mistake.|Finalmente hice cuenta mi error./Finalmente entendí de mi error.
! Estoy muy excitado por el viaje.|Estoy muy emocionado por el viaje.|Excitado sounds sexual — use emocionado!|I am very excited about the trip.|Estoy muy emocionando por el viaje./Estoy muy excitante por el viaje.
! Actualmente, no hablo francés.|En realidad, no hablo francés.|Actualmente = currently; "actually" = en realidad / de hecho.|Actually, I do not speak French.|Actualmente sí no hablo francés./Activamente, no hablo francés.
! Voy a atender la conferencia.|Voy a asistir a la conferencia.|Atender = serve/pay attention; attend an event = asistir a.|I am going to attend the conference.|Voy a atender a la conferencia./Voy a escuchar la conferencia.
! Compré un libro en la biblioteca.|Compré un libro en la librería.|Biblioteca = library (borrow); librería = bookstore (buy)!|I bought a book at the bookstore.|Compré un libro en el librero./Compré un libro en la biblia.
> La pasamos genial y, además, todo tuvo sentido.|We had an awesome time and, in addition, everything made sense.`, {
  formula: 'buscar/esperar/pedir + NO por  ·  tener sentido · pasarla bien · devolver la llamada · mudarse · además · darse cuenta de',
  hook: 'Remember la pasé bien / la pasamos bien (LatAm la, Spain lo) — it is the single friendliest instant de-Anglicizer in everyday Spanish!',
  trap: 'False-friend danger zone: excitado (aroused — say emocionado), embarazada (pregnant — say avergonzada / apenada), actualmente (currently — say en realidad), and realizar (accomplish — say darse cuenta de).',
  tag: 'style',
});

P('av11', 'adv', 'C2', 'hallar vs encontrar, aguardar vs esperar, mirar vs ver vs observar', 'C2 nuanced synonym pairs and register shades',
  'Native C2 control lives in subtle lexical choices: picking *hallar* over *encontrar* in analysis, *aguardar* over *esperar* in suspense, *sentir* (feel an emotion/sense) vs *sentirse* (feel a state), *realizar* vs *darse cuenta*, and *mirar / ver / observar*.', `
encontrar vs hallar|everyday finding vs formal discovery|hallaron un patrón en los datos
quedar (location)|to be located (LatAm)|el café queda a dos cuadras
[Siento/Me siento] un frío terrible esta mañana.|feel a direct object (noun)|sentir + noun
[Me siento/Siento] mucho más tranquilo hoy.|feel an emotional or physical state|sentirse + adjective or adverb
esperar vs aguardar|everyday waiting vs suspenseful/formal waiting|aguardo su respuesta con interés
esperar (double duty)|to wait for AND to hope|espero el tren / espero que vengas
no me di cuenta de que...|I did not realize that... (mental)|darse cuenta de = realize
la empresa realizó una auditoría|the company carried out an audit|realizar = accomplish or execute
[tomar/llevar] en cuenta el contexto|to take the context into account|tomar en cuenta (or tener en cuenta)
[sacar/tomar] dinero del cajero|to withdraw money from the ATM|sacar = withdraw, extract, earn a grade
opinar vs creer|hold a reasoned viewpoint vs believe/guess|a mi modo de ver, opino que...
pensar vs opinar|general thought/plan vs evaluative stance|pienso salir temprano / opino que es justo
mirar vs ver|aim eyes actively vs perceive/watch whole|mira qué atardecer / ¿viste el mensaje?
observar vs ver|study closely for detail vs see casually|observar el comportamiento del grupo
> Me siento agotado, pero siento una calma inmensa.|I feel exhausted, yet I feel an immense calm.`, {
  formula: 'sentir + noun vs sentirse + adj · encontrar (daily) vs hallar (formal) · esperar vs aguardar · mirar (aim) vs ver (perceive) vs observar (study)',
  hook: 'Compare Siento pena (noun: I feel sorrow) with Me siento mal (adjective: I feel unwell) — one tiny me decides whether the next word is a thing or a state!',
  trap: 'Use sacar for taking a photo (sacar una foto — tomar also works), getting money out (sacar plata), and earning a grade (sacar un diez), never tomar for withdrawing cash!',
  tag: 'vocab',
});

P('av12', 'adv', 'C2', 'diría que, distar mucho de, no dejar de, huelga decir', 'C2 hedging, diplomacy and literary precision',
  'C2 Spanish softens bold claims, builds understated irony and reads literary elegance effortlessly: *diría que, cabría pensar, bien podría ser, distar mucho de, no dejar de, lejos de, a decir verdad, huelga decir* and *en última instancia*.', `
[Diría/Digo] que conviene esperar una semana.|I would say it is wise to wait a week.|conditional of courtesy/hedge
[Cabría/Cabe] pensar que hubo un malentendido.|One might reasonably suppose there was a misunderstanding.|cabría = ultra-diplomatic hypothesis
Bien [podría/puede] ser que cambien las condiciones.|It could very well be that conditions change.|bien podría = plausible hedge
La propuesta [dista mucho de/está lejos de no] ser definitiva.|The proposal is far from being final.|distar mucho de + inf or noun
Su postura no [deja de/para de] sorprenderme.|His stance never ceases to surprise me.|no dejar de + inf = still / nonetheless
[Lejos de/A pesar de] resolver el problema, lo agravó.|Far from solving the problem, it worsened it.|lejos de + inf (contrastive critique)
[A decir verdad/Para decir verdad], no me convence el diseño.|To tell the truth, the design does not convince me.|a decir verdad = candid softener
[Huelga decir/No hace decir] que cuenta con nuestro respaldo.|Needless to say, you have our backing.|huelga decir = elevated "goes without saying"
[En última instancia/En el último minuto], la decisión es suya.|Ultimately, the decision is yours.|en última instancia = final analysis
No [cabe duda de que/cabe duda que] avanzamos.|There is no doubt that we are making progress.|formal de que: una duda DE algo
[Si mal no recuerdo/Si no mal recuerdo], cerró el jueves.|If I remember correctly, it closed Thursday.|si mal no recuerdo (mal BEFORE no!)
[A juzgar por/Juzgando por] los resultados, funcionó.|Judging by the results, it worked.|a juzgar por
Cabe la posibilidad de que [resulte/resulta] insuficiente.|There is a possibility that it turns out insufficient.|possibility triggers subjunctive
> A decir verdad, el proyecto dista mucho de estar listo, aunque no deja de ser prometedor.|To tell the truth, the project is far from ready, though it never ceases to be promising.`, {
  formula: 'diría que · cabría pensar · distar mucho de · no dejar de · lejos de · a decir verdad · huelga decir · en última instancia',
  hook: 'Notice no dejar de + inf flips meaning by tone: No deja de llover (it won’t stop raining) vs No deja de ser curioso (it is still/nonetheless curious!).',
  trap: 'Watch two C2 gems: si mal no recuerdo puts mal BEFORE no (never si no mal recuerdo), and no cabe duda de que KEEPS de because duda owns it (una duda de algo)!',
  tag: 'style',
});

// The route through the game: all 151 canonical IDs interleaved smoothly A0 → A1 → A2 → B1 → B2 → C1 → C2.
const ROUTE = `sn1 sn2 sn3 sn4 sn5 cg1 cg2 cg3 gn1 gn2 gn3 gn4 ar1 ar2 pl1 pl2 nm1 pr1 pr2 pr3 pr4 pr5 la1 gn5 gn6 ar3 ar4 ad1 ad2 ad3 pr6 pr7 pr8 nm2 nm4 nm6 pp3 pp4 po1 po2 po3 sn6 sn7 cg4 cg5 pr9 pr10
sn8 sn9 cg6 cg7 gn7 gn8 ad4 ad5 ad6 pr11 pr12 pr13 pr14 po4 po5 dim1 pp1 pp6 pp10 nm3 nm5 la8 pa1 pa2 pa3 pa4 fu1 fu2 im1 im2 po6 pr15 pr16 sn10 cg8 cg9
ad7 ad8 pr17 po7 po8 dim2 pa5 pa6 pa7 pa8 pa9 pa10 fu3 fu4 fu5 im3 im4 pp5 pp8 la2 la3 la4 la5 la6 la9 sb1 sb2 sb3 sb4 sb5 sb8
ad9 ad10 po9 pa11 pa12 pa13 fu6 fu7 im5 sb6 sb7 sb9 sb10 sb11 pp2 pp7 pp9 la7 av1 av2 av3 av4 av5 av9 av10
ad11 pa14 fu8 im6 sb12 sb13 av6 av7 av8 sb14 av11 av12`.trim().split(/\s+/);

/* ---------- Strong / irregular Spanish verbs: cls | inf | stem (3sg pres) | pret (1sg) | part | fut (1sg) | subj (1/3sg pres) | en ---------- */
const STRONG_ES = `
ser-ir|ser|es|fui|sido|seré|sea|to be (essence)
ser-ir|ir|va|fui|ido|iré|vaya|to go
x|estar|está|estuve|estado|estaré|esté|to be (state/place)
u|haber|ha|hube|habido|habré|haya|to have (aux.)
uv|tener|tiene|tuve|tenido|tendré|tenga|to have
i|hacer|hace|hice|hecho|haré|haga|to do, make
u|poder|puede|pude|podido|podré|pueda|to be able to, can
u|poner|pone|puse|puesto|pondré|ponga|to put, place
u|saber|sabe|supe|sabido|sabré|sepa|to know (fact)
i|venir|viene|vine|venido|vendré|venga|to come
i|querer|quiere|quise|querido|querré|quiera|to want, love
j|decir|dice|dije|dicho|diré|diga|to say, tell
j|traer|trae|traje|traído|traeré|traiga|to bring
x|dar|da|di|dado|daré|dé|to give
x|ver|ve|vi|visto|veré|vea|to see
go|oír|oye|oí|oído|oiré|oiga|to hear
go|salir|sale|salí|salido|saldré|salga|to leave, go out
go|valer|vale|valí|valido|valdré|valga|to be worth
go|caer|cae|caí|caído|caeré|caiga|to fall
u|caber|cabe|cupe|cabido|cabré|quepa|to fit
uv|andar|anda|anduve|andado|andaré|ande|to walk, go about
j|conducir|conduce|conduje|conducido|conduciré|conduzca|to drive
j|traducir|traduce|traduje|traducido|traduciré|traduzca|to translate
j|producir|produce|produje|producido|produciré|produzca|to produce
j|reducir|reduce|reduje|reducido|reduciré|reduzca|to reduce
zco|conocer|conoce|conocí|conocido|conoceré|conozca|to know (person/place)
zco|parecer|parece|parecí|parecido|pareceré|parezca|to seem
zco|ofrecer|ofrece|ofrecí|ofrecido|ofreceré|ofrezca|to offer
sandal|dormir|duerme|dormí|dormido|dormiré|duerma|to sleep
sandal|morir|muere|morí|muerto|moriré|muera|to die
sandal|pedir|pide|pedí|pedido|pediré|pida|to ask for, order
sandal|servir|sirve|serví|servido|serviré|sirva|to serve
sandal|seguir|sigue|seguí|seguido|seguiré|siga|to follow, continue
sandal|repetir|repite|repetí|repetido|repetiré|repita|to repeat
sandal|sentir|siente|sentí|sentido|sentiré|sienta|to feel
sandal|preferir|prefiere|preferí|preferido|preferiré|prefiera|to prefer
sandal|mentir|miente|mentí|mentido|mentiré|mienta|to lie
sandal|elegir|elige|elegí|elegido|elegiré|elija|to choose
sandal|corregir|corrige|corregí|corregido|corregiré|corrija|to correct
sandal|sonreír|sonríe|sonreí|sonreído|sonreiré|sonría|to smile
sandal|reír|ríe|reí|reído|reiré|ría|to laugh
y|leer|lee|leí|leído|leeré|lea|to read
y|construir|construye|construí|construido|construiré|construya|to build
y|destruir|destruye|destruí|destruido|destruiré|destruya|to destroy
y|huir|huye|huí|huido|huiré|huya|to flee
y|incluir|incluye|incluí|incluido|incluiré|incluya|to include
u-ue|jugar|juega|jugué|jugado|jugaré|juegue|to play
o-ue|volver|vuelve|volví|vuelto|volveré|vuelva|to return
o-ue|resolver|resuelve|resolví|resuelto|resolveré|resuelva|to solve
o-ue|devolver|devuelve|devolví|devuelto|devolveré|devuelva|to give back
x|abrir|abre|abrí|abierto|abriré|abra|to open
x|escribir|escribe|escribí|escrito|escribiré|escriba|to write
x|romper|rompe|rompí|roto|romperé|rompa|to break
x|cubrir|cubre|cubrí|cubierto|cubriré|cubra|to cover
x|descubrir|descubre|descubrí|descubierto|descubriré|descubra|to discover
e-ie|despertar|despierta|desperté|despertado|despertaré|despierte|to wake up
e-ie|empezar|empieza|empecé|empezado|empezaré|empiece|to begin
e-ie|pensar|piensa|pensé|pensado|pensaré|piense|to think
e-ie|entender|entiende|entendí|entendido|entenderé|entienda|to understand
e-ie|perder|pierde|perdí|perdido|perderé|pierda|to lose
e-ie|cerrar|cierra|cerré|cerrado|cerraré|cierre|to close
o-ue|contar|cuenta|conté|contado|contaré|cuente|to count, tell
o-ue|encontrar|encuentra|encontré|encontrado|encontraré|encuentre|to find
o-ue|recordar|recuerda|recordé|recordado|recordaré|recuerde|to remember
o-ue|costar|cuesta|costé|costado|costaré|cueste|to cost
o-ue|mostrar|muestra|mostré|mostrado|mostraré|muestre|to show
o-ue|probar|prueba|probé|probado|probaré|pruebe|to try, taste
o-ue|volar|vuela|volé|volado|volaré|vuele|to fly
o-ue|soler|suele|solí|solido|soleré|suela|to usually do
o-ue|mover|mueve|moví|movido|moveré|mueva|to move
o-ue|oler|huele|olí|olido|oleré|huela|to smell
e-ie|errar|yerra|erré|errado|erraré|yerre|to err, miss
x|yacer|yace|yací|yacido|yaceré|yazca|to lie (rest)
i|satisfacer|satisface|satisfice|satisfecho|satisfaré|satisfaga|to satisfy
j|bendecir|bendice|bendije|bendecido|bendeciré|bendiga|to bless
j|maldecir|maldice|maldije|maldecido|maldeciré|maldiga|to curse
j|predecir|predice|predije|predicho|predeciré|prediga|to predict
j|contradecir|contradice|contradije|contradicho|contradeciré|contradiga|to contradict
u|componer|compone|compuse|compuesto|compondré|componga|to compose, fix
u|proponer|propone|propuse|propuesto|propondré|proponga|to propose
u|suponer|supone|supuse|supuesto|supondré|suponga|to suppose
uv|obtener|obtiene|obtuve|obtenido|obtendré|obtenga|to obtain
uv|mantener|mantiene|mantuve|mantenido|mantendré|mantenga|to maintain
uv|sostener|sostiene|sostuve|sostenido|sostendré|sostenga|to hold, sustain
uv|detener|detiene|detuve|detenido|detendré|detenga|to stop, detain
uv|contener|contiene|contuve|contenido|contendré|contenga|to contain
uv|entretener|entretiene|entretuve|entretenido|entretendré|entretenga|to entertain
i|rehacer|rehace|rehice|rehecho|reharé|rehaga|to redo
i|deshacer|deshace|deshice|deshecho|desharé|deshaga|to undo
j|atraer|atrae|atraje|atraído|atraeré|atraiga|to attract
j|distraer|distrae|distraje|distraído|distraeré|distraiga|to distract
i|prevenir|previene|previne|prevenido|prevendré|prevenga|to prevent
i|convenir|conviene|convine|convenido|convendré|convenga|to be suitable
i|intervenir|interviene|intervine|intervenido|intervendré|intervenga|to intervene
sandal|advertir|advierte|advertí|advertido|advertiré|advierta|to warn
sandal|divertir|divierte|divertí|divertido|divertiré|divierta|to amuse
sandal|convertir|convierte|convertí|convertido|convertiré|convierta|to convert
sandal|sugerir|sugiere|sugerí|sugerido|sugeriré|sugiera|to suggest
sandal|requerir|requiere|requerí|requerido|requeriré|requiera|to require
sandal|hervir|hierve|herví|hervido|herviré|hierva|to boil
sandal|conseguir|consigue|conseguí|conseguido|conseguiré|consiga|to get, achieve
sandal|perseguir|persigue|perseguí|perseguido|perseguiré|persiga|to chase, pursue
x|distinguir|distingue|distinguí|distinguido|distinguiré|distinga|to distinguish
x|recoger|recoge|recogí|recogido|recogeré|recoja|to pick up
x|escoger|escoge|escogí|escogido|escogeré|escoja|to choose
x|proteger|protege|protegí|protegido|protegeré|proteja|to protect
x|dirigir|dirige|dirigí|dirigido|dirigiré|dirija|to direct, lead
x|exigir|exige|exigí|exigido|exigiré|exija|to demand`.trim().split('\n').map(l => {
  const [cls, inf, stem, pret, part, fut, subj, en] = l.split('|');
  return { cls, inf, stem, pret, part, fut, subj, en };
});
