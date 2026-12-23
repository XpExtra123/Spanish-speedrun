// Sentence practice for Camino Español (Latin American Spanish, A0–C2).
// Four kinds of material, all plain text so it is easy to read and add to:
//   BEND_TEXT   one sentence, bent one part at a time:  Spanish / other right Spanish = English ~ what changed and why
//   REAL_TEXT   what a textbook says and what people say:  id | level | textbook | real | English | why
//   REPLY_TEXT  something you hear, one natural reply and two awkward/wrong ones
//   MAKE_TEXT   open writing prompts, with one natural Latin American Spanish sample answer
// The parsing is at the end of the file.

const BEND_TEXT = `
# hola | A0 | Saludar y presentarse
Hola, ¿cómo estás? = Hi, how are you?
Hola, ¿cómo está usted? = Hello, how are you? ~ usted is polite for strangers, elders, or formal settings.
Muy bien, gracias. ¿Y tú? = Very well, thanks. And you? ~ Flip the question back with ¿Y tú? or ¿Y usted?
Mucho gusto, me llamo Ana. = Nice to meet you, my name is Ana. ~ me llamo literally means I call myself.
El gusto es mío. = The pleasure is mine. ~ A warm, polite answer to Mucho gusto.
Hasta luego, nos vemos mañana. = See you later, see you tomorrow. ~ nos vemos is the everyday see you.

# tiempo | A1 | Tener tiempo
Hoy no tengo tiempo. = I don't have time today.
Mañana tengo tiempo. = I have time tomorrow. ~ Drop no and you have time again.
¿Tienes tiempo mañana? = Do you have time tomorrow? ~ Just raise your voice. Spanish needs no do.
¿Cuándo tienes tiempo? = When do you have time? ~ Question word first, then the verb.
Ayer no tuve tiempo. = Yesterday I didn't have time. ~ Past of tener for I is tuve.
Nunca tenemos tiempo. = We never have time. ~ When nunca goes before the verb, drop no.

# cafe | A1 | Pedir un café
Quiero un café, por favor. / Quisiera un café, por favor. = I'd like a coffee, please.
Quiero un café con leche. = I want a coffee with milk. ~ con leche goes right after the noun.
¿Tienen café descafeinado? = Do you have decaf coffee? ~ Latin American ustedes: ¿tienen?
¿Cuánto cuesta un café? = How much does a coffee cost? ~ cuesta is singular for one item.
Lo quiero para llevar, por favor. = I want it to go, please. ~ para llevar means to take away.
Queremos dos cafés, por favor. / Dos cafés, por favor. = We'd like two coffees, please. ~ Drinks take the plural in Spanish: dos cafés.

# casa | A1 | Ir a casa y estar en casa
Ahora voy a casa. = I'm going home now.
¿Ya te vas a casa? = Are you heading home already? ~ ya in a question means already.
Ya estoy en casa. = I'm already at home. ~ ir a casa is moving there. estar en casa is being there.
Ayer estuve en casa. = Yesterday I was at home. ~ Past of estar for I is estuve.
¿Cuándo llegas a casa? = When do you get home? ~ llegar a is arriving at a destination.

# vivir | A1 | ¿Dónde vives?
Vivo en Bogotá. = I live in Bogotá.
¿Dónde vives? = Where do you live? ~ dónde asks for a place. tú takes -es.
Llevo tres años viviendo aquí. = I've lived here for three years. ~ llevar plus time and -ndo means still going.
Mi hermana también vive aquí. = My sister lives here too. ~ She takes -e.
Antes vivía en Lima. = I used to live in Lima. ~ antes plus imperfect -ía means used to.

# origen | A1 | ¿De dónde eres?
Soy de México. = I'm from Mexico.
No soy de México. = I'm not from Mexico. ~ no goes right before the verb.
¿Eres de México también? = Are you from Mexico too? ~ Just flip your intonation for a yes-or-no question.
¿De dónde es ella? = Where is she from? ~ de goes before dónde in Spanish.
Venimos de Perú. = We come from Peru. ~ ser de says origin. venir de says traveling from.

# hambre | A1 | Tener hambre y sed
Tengo hambre. = I'm hungry.
Tengo mucha hambre. = I'm very hungry. ~ You have hunger, so use mucha, not muy.
¿No tienes hambre? = Aren't you hungry? ~ Put no before the verb to ask a negative question.
Tengo sed. = I'm thirsty. ~ Thirst also uses tener in Spanish.
Tenía tanta sed ayer. = I was so thirsty yesterday. ~ Imperfect tenía describes how you felt.

# donde | A1 | ¿Dónde está?
¿Dónde está la estación? = Where is the station?
¿Dónde está mi chaqueta? = Where is my jacket? ~ Location always uses estar, never ser.
¿Dónde están mis llaves? = Where are my keys? ~ Plural noun, so están.
¿Dónde estuviste ayer? = Where were you yesterday? ~ Past location for tú uses estuviste.
¿Sabes dónde está mi celular? = Do you know where my phone is? ~ Word order stays straight inside the question.

# precio | A1 | Preguntar el precio
¿Cuánto cuesta esto? = How much is this?
¿Cuánto cuestan esos zapatos? = How much are those shoes? ~ Plural things use cuestan.
Está un poco caro. = It's a bit expensive. ~ Use está for a price that feels high today.
¿Tiene algún descuento? = Does it have any discount? ~ Polite usted: ¿tiene?
Está bien, me lo llevo. = Okay, I'll take it. ~ llevarse means to take an item with you.

# querer | A1 | Querer
Quiero ir al cine. = I want to go to the cinema.
¿Quieres venir al cine? = Do you want to come to the cinema? ~ Verb stem changes e to ie in quieres.
No quiero ir solo. = I don't want to go alone. ~ Put no right before quiero.
¿Qué quieren comer hoy? = What do you all want to eat today? ~ Latin America always uses ustedes: quieren.
Quería preguntarte algo. = I wanted to ask you something. ~ Imperfect quería softens a request.
Quisiera una mesa para dos. = I'd like a table for two. ~ quisiera is extra polite for restaurants.

# tener | A1 | Expresiones con tener
Tengo frío. = I'm cold.
Tengo mucho calor. = I'm very hot. ~ Physical feelings use tener, so mucho agrees with calor.
¿Tienes sueño? = Are you sleepy? ~ Literally: do you have sleep?
No tengas miedo. = Don't be afraid. ~ Negative tú command flips to tengas.
Tenemos mucha prisa hoy. = We're in a big hurry today. ~ prisa is feminine, so mucha.
Creo que tienes razón. = I think you're right. ~ tener razón is to be right.

# serestar | A1 | Ser y estar
Él es muy listo. = He is very smart.
Él está listo para salir. = He is ready to leave. ~ listo means smart with ser, ready with estar.
La clase es aburrida. = The class is boring. ~ ser describes a lasting trait.
Hoy estoy aburrido. = I'm bored today. ~ estar describes a temporary state.
La sopa está fría. = The soup is cold. ~ Temperature of food today takes estar.
La fiesta es en mi casa. = The party is at my house. ~ Events taking place always use ser.

# hayestar | A1 | Hay y está
Hay un banco aquí cerca. = There's a bank nearby.
¿Hay wifi en este café? = Is there wifi in this café? ~ hay never changes for singular or plural.
No hay pan hoy. = There's no bread today. ~ Drop any article after no hay.
¿Dónde hay una farmacia? = Where is there a pharmacy? ~ Use hay with un or una for an unknown place.
La farmacia está en la esquina. = The pharmacy is on the corner. ~ Use estar with la or el for a known place.
En la mesa hay dos libros. = There are two books on the table. ~ hay introduces what exists.

# nunca | A1 | Negación doble
No tomo café por la noche. = I don't drink coffee at night.
Nunca tomo café por la noche. = I never drink coffee at night. ~ Before the verb, nunca stands alone.
No tomo café nunca. = I never drink coffee. ~ After the verb, Spanish needs no too.
No conozco a nadie aquí. = I don't know anyone here. ~ Double negative is required and correct.
No tengo nada que hacer. = I have nothing to do. ~ no plus nada is normal Spanish.
Yo tampoco voy mañana. = I'm not going tomorrow either. ~ tampoco means neither or not either.

# ropa | A1 | Ropa y concordancia
Busco una camisa blanca. = I'm looking for a white shirt.
Prefiero unos zapatos negros. = I prefer black shoes. ~ Plural masculine noun takes negros.
Esa falda nueva te queda bien. = That new skirt looks good on you. ~ quedar bien means it suits you.
Esos pantalones están muy caros. = Those pants are very expensive. ~ pantalones is plural in Spanish.
Esta chaqueta me queda grande. = This jacket is too big on me. ~ Adjectives match gender and number.

# clima | A1 | El clima
Hoy hace calor. = It's hot today.
En julio hace mucho frío aquí. = In July it's very cold here. ~ Weather uses hacer, literally it makes cold.
Hace mucho viento esta tarde. = It's very windy this afternoon. ~ Wind also uses hacer.
Afuera está lloviendo fuerte. = Outside it's raining hard. ~ Ongoing weather uses estar plus -ndo.
Mañana va a llover toda la tarde. = Tomorrow it's going to rain all afternoon. ~ Near future with ir a plus infinitive.

# saber | A2 | Saber y conocer
Sé tu número de memoria. = I know your number by heart.
No sé nadar muy bien. = I don't know how to swim very well. ~ saber plus infinitive means knowing how.
¿Sabes qué hora es? = Do you know what time it is? ~ Facts always use saber.
Conozco a tu hermano. = I know your brother. ~ People take conocer plus personal a.
¿Conoces Bogotá? = Have you been to Bogotá? ~ Knowing a place uses conocer.
Lo conozco desde niño. = I've known him since childhood. ~ Familiar person: conocer with lo.

# mejor | A2 | Comparar y preferir
El metro es más rápido que el bus. = The subway is faster than the bus.
Esta opción es menos cara. = This option is less expensive. ~ menos plus adjective means less.
Mi hermano es tan alto como tú. = My brother is as tall as you. ~ tan ... como is as ... as.
Este café es mejor que el otro. = This coffee is better than the other. ~ Never say más bueno, say mejor.
El tráfico está peor hoy. = Traffic is worse today. ~ Never say más malo, say peor.
Lo que más me gusta es bailar. = What I like most is dancing. ~ lo que means what in a statement.

# gustar | A2 | Gustar y encantar
Me gusta el café negro. = I like black coffee.
¿Te gusta esta ciudad? = Do you like this city? ~ The city does the pleasing, you are te.
A él no le gusta el frío. = He doesn't like the cold. ~ Put no before the pronoun le.
Me gustan los zapatos rojos. = I like the red shoes. ~ Plural thing makes the verb gustan.
Nos encantó la película. = We loved the movie. ~ Past singular verb matches la película.
A mi mamá le encanta cocinar. = My mom loves cooking. ~ Add a mi mamá to clarify who le is.

# doler | A2 | Me duele
Me duele la cabeza. = My head hurts.
Me duelen los pies. = My feet hurt. ~ Plural body parts make it duelen.
¿Te duele la garganta? = Does your throat hurt? ~ Spanish uses la, not mi, for body parts.
Ayer me dolía la espalda. = Yesterday my back was hurting. ~ Imperfect dolía for ongoing pain.
Hoy ya me siento mucho mejor. = Today I already feel much better. ~ sentirse describes how your body feels.

# poder | A2 | Poder
Hoy no puedo salir. = I can't go out today.
¿Puedes ayudarme un segundo? = Can you help me for a second? ~ Attach me straight to the infinitive.
¿Me puedes repetir eso? = Can you repeat that for me? ~ Or put me before the verb poder.
No te escucho bien. = I can't hear you well. ~ te stands right before escucho.
¿Podemos pasar por la tarde? = Can we drop by in the afternoon? ~ pasar por means stop by.
¿Podría pagar con tarjeta? = Could I pay by card? ~ Conditional podría is polite and soft.

# deber | A2 | Tener que y deber
Tengo que trabajar hoy. = I have to work today.
¿Tienes que salir temprano? = Do you have to leave early? ~ tener que expresses practical obligation.
No tienes que venir si estás cansado. = You don't have to come if you're tired. ~ no tener que means no obligation.
Debemos llegar puntuales. = We should arrive on time. ~ deber gives advice or mild duty.
Ayer tuve que cancelar todo. = Yesterday I had to cancel everything. ~ Preterite tuve que for one completed event.

# futuro_ir | A2 | Ir a + infinitivo
Voy a estudiar esta noche. = I'm going to study tonight.
¿Vas a cocinar hoy? = Are you going to cook today? ~ Spoken Spanish prefers ir a over the simple future.
Parece que va a llover. = It looks like it's going to rain. ~ va a for clear signs of the near future.
Vamos a salir a cenar. = We're going to go out for dinner. ~ vamos a means let's or we are going to.
Al final no iban a venir. = In the end they weren't going to come. ~ Imperfect iba a means was going to.
¿Qué van a pedir ustedes? = What are you all going to order? ~ Latin America uses ustedes: van.

# personal_a | A2 | La a personal
Veo la casa desde aquí. = I see the house from here.
Veo a mi amiga en el parque. = I see my friend in the park. ~ Add a before a specific person object.
Siempre llamo a mi mamá los domingos. = I always call my mom on Sundays. ~ Calling a person requires a.
¿Conoces a alguien en esta ciudad? = Do you know anyone in this city? ~ Even alguien and nadie take personal a.
Esperamos al doctor afuera. = We're waiting for the doctor outside. ~ a plus el always fuses into al.

# pedir | A2 | Pedir y preguntar
Ahora pido la cuenta. = I'll ask for the bill now.
Te quiero pedir un favor. = I want to ask you a favor. ~ pedir is asking for a thing or action.
Voy a preguntar la hora. = I'm going to ask the time. ~ preguntar is asking for information.
Nos pidieron mucha paciencia. = They asked us for a lot of patience. ~ Stem change e to i in pidieron.
Pregúntale a Ana si viene. = Ask Ana if she's coming. ~ Always pair pregunta with le plus a Ana.

# falta | A2 | Hacer falta y quedar
Me falta tiempo para terminar. = I'm short on time to finish.
Nos faltan huevos y leche. = We're out of eggs and milk. ~ Plural missing items use faltan.
No hace falta que traigas nada. = You don't need to bring anything. ~ no hace falta is unnecessary.
Solo quedan dos boletos. = Only two tickets are left. ~ quedar tells what remains.
Ya casi queda lista la cena. = Dinner is almost ready. ~ quedar also means to turn out.

# ayer | A2 | Pretérito ayer
Ayer compré pan en la esquina. = Yesterday I bought bread on the corner.
¿Trabajaste mucho ayer? = Did you work a lot yesterday? ~ tú preterite ends in -aste, never add s.
Comimos juntos el sábado. = We ate together on Saturday. ~ For -ir and -ar verbs, we matches present.
Él llegó tarde a la junta. = He arrived late to the meeting. ~ Completed event uses preterite llegó.
Anoche no dormí nada bien. = Last night I didn't sleep well at all. ~ anoche means last night.
¿Qué hiciste el fin de semana? = What did you do over the weekend? ~ Irregular preterite of hacer is hiciste.

# fui | A2 | Fui y estuve
Ayer fui al cine con Marcos. = Yesterday I went to the movies with Marcos.
Todo el domingo estuve en casa. = All Sunday I was at home. ~ fui means went or was. estuve means stayed in a place.
Fue un día muy largo. = It was a very long day. ~ Judging a whole event uses fue.
¿Cómo te fue en la entrevista? = How did the interview go for you? ~ ¿Cómo te fue? is essential daily Spanish.
Mis padres fueron al mercado. = My parents went to the market. ~ They went: fueron.

# antes | A2 | Imperfecto habitual
Antes vivía en Guadalajara. = I used to live in Guadalajara.
De niño jugábamos afuera todo el día. = As a child we played outside all day. ~ Repeated past habits take imperfect.
¿Ibas a la escuela en bus? = Did you use to go to school by bus? ~ ir is irregular in imperfect: iba, ibas.
Mi abuelo era muy callado. = My grandpa was very quiet. ~ ser is irregular in imperfect: era.
Siempre llegaba temprano. = I always used to arrive early. ~ Trigger words like siempre point to imperfect.
Antes fumaba, pero ya no. = I used to smoke, but not anymore. ~ ya no means no longer.

# mientras | B1 | Mientras y cuando
Mientras cocinaba, sonó el teléfono. = While I was cooking, the phone rang.
Cuando entré, ella dormía. = When I walked in, she was sleeping. ~ Background action uses imperfect, interruption uses preterite.
Llovía fuerte cuando salimos. = It was raining hard when we left. ~ Weather background stays in imperfect.
Veía tele y se fue la luz. = I was watching TV and the power went out. ~ se fue la luz is a sudden break.
Al llegar, ya estaban cenando. = When I arrived, they were already eating dinner. ~ al plus infinitive means upon doing.
Estaba leyendo cuando me llamó. = I was reading when she called me. ~ estaba plus -ndo highlights right in the middle.

# supe | B1 | Verbos que cambian en pretérito
Ayer no pude ir a clase. = Yesterday I couldn't go to class.
Yo ya sabía toda la verdad. = I already knew the whole truth. ~ Imperfect sabía means knew in general.
Ayer supe toda la verdad. = Yesterday I found out the whole truth. ~ Preterite supe means found out.
Él no quiso entrar. = He refused to come in. ~ Negative preterite no quiso means refused.
Tuve que salir corriendo. = I had to run out. ~ tuve que means had to and actually did.
Allí conocí a tu primo. = There I met your cousin. ~ Preterite conocí means met for the first time.

# hecho | B1 | Pretérito perfecto
Hoy he comido muy bien. = Today I've eaten very well.
¿Ya has probado este plato? = Have you tried this dish yet? ~ haber plus past participle forms the perfect.
Todavía no he visto esa serie. = I still haven't seen that series. ~ todavía no means not yet.
Lo hemos hecho entre todos. = We've done it together. ~ hacer has the irregular participle hecho.
Nunca he estado en Perú. = I've never been to Peru. ~ Life experience uses he estado.

# llevo | B1 | Llevar y hacer + tiempo
Llevo dos años en esta ciudad. = I've been in this city for two years.
Llevo un mes estudiando español. = I've been studying Spanish for a month. ~ Add -ndo for an ongoing activity.
Llevamos una hora esperando. = We've been waiting for an hour. ~ Never use English present perfect here.
Hace años que no voy allá. = I haven't gone there in years. ~ hace plus time plus que no means haven't done.
¿Cuánto llevas viviendo aquí? = How long have you been living here? ~ ¿Cuánto llevas…? is the natural way.
Salió hace cinco minutos. = She left five minutes ago. ~ hace plus time after a preterite means ago.

# acabo | B1 | Acabar de y seguir
Acabo de llegar a casa. = I just got home.
Acababa de salir cuando llamaste. = I had just left when you called. ~ Imperfect acababa de means had just.
Acaban de avisar del retraso. = They just announced the delay. ~ acabar de always uses the infinitive.
Todavía sigo esperando respuesta. = I'm still waiting for a reply. ~ seguir plus -ndo means keep doing.
Siguió lloviendo toda la noche. = It kept raining all night. ~ Preterite siguió for continuing through the night.

# directo | B1 | Pronombres directos
Lo compro mañana. = I'll buy it tomorrow.
La veo esta tarde. = I'll see her this afternoon. ~ lo for masculine, la for feminine.
¿Los encontraste en la mesa? = Did you find them on the table? ~ Plural masculine things use los.
No las tengo todavía. = I don't have them yet. ~ Place direct pronouns right before the verb.
Lo estoy haciendo ahora mismo. = I'm doing it right now. ~ Either before estar or attached to haciendo.
Voy a llamarla más tarde. = I'm going to call her later. ~ Attaching la to the infinitive is very natural.

# selo | B1 | Pronombres dobles
Te lo doy mañana. = I'll give it to you tomorrow.
¿Me la mandas por mensaje? = Will you send it to me by text? ~ Person always comes before thing.
Ya se lo dije ayer. = I already told him yesterday. ~ le turns into se before lo, la, los, las.
Se las presté a mis primas. = I lent them to my cousins. ~ Keep a mis primas so se stays clear.
¿Me lo puedes repetir despacio? = Can you repeat it slowly for me? ~ Both pronouns travel together as a pair.
Dáselo ahora mismo. = Give it to him right now. ~ On positive commands, attach both and add an accent.

# olvide | B1 | Se accidental
Se me olvidó la cita. = I forgot the appointment.
Se me olvidaron las llaves. = I accidentally left the keys behind. ~ Plural llaves makes the verb olvidaron.
Se le cayó el celular. = Their phone slipped and fell. ~ This softens blame: it happened to them.
Se nos rompió un vaso. = A glass broke on us. ~ se plus indirect pronoun plus verb.
Se me pasó la hora. = I lost track of time. ~ Very common everyday expression.
¿Se te perdió la cartera? = Did you lose your wallet? ~ Ask gently without blaming them.

# porpara | B1 | Por y para
Este regalo es para ti. = This gift is for you.
Lo necesito para mañana. = I need it by tomorrow. ~ Deadlines and recipients take para.
Estudia para médico. = She's studying to be a doctor. ~ Goals and purposes take para.
Gracias por venir hoy. = Thanks for coming today. ~ Reasons and thanks take por.
Pasamos por tu casa luego. = We'll stop by your place later. ~ Moving through or past takes por.
Lo cambié por otro color. = I exchanged it for another color. ~ Trades and prices take por.

# devenir | B2 | Ponerse, volverse, quedarse, hacerse
Se puso muy nervioso. = He got very nervous.
Se volvió famoso de golpe. = She became famous overnight. ~ volverse signals a lasting, dramatic change.
Todos se quedaron callados. = Everyone stayed silent. ~ quedarse describes a state left behind.
Ya se hizo muy tarde. = It got really late already. ~ hacerse works for time and earned changes.
Me quedé dormido en el bus. = I fell asleep on the bus. ~ quedarte dormido is accidentally falling asleep.
De repente se puso a llover. = Suddenly it started raining. ~ ponerse a plus infinitive means start suddenly.

# voseo | B1 | Voseo rioplatense
Vos sos de acá, ¿no? = You're from here, right?
¿Cómo andás vos hoy? = How are you doing today? ~ Argentina and Uruguay replace tú with vos.
Vení para acá un segundo. = Come over here for a second. ~ Drop -d and stress the end: vení.
Decime la verdad, dale. = Come on, tell me the truth. ~ Stress the last vowel in voseo commands.
Si querés, vamos mañana. = If you want, we'll go tomorrow. ~ Present voseo rarely changes the stem: querés.

# imperativo | B1 | Imperativo tú y usted
Habla más despacio, por favor. = Speak more slowly, please.
No hables tan rápido. = Don't speak so fast. ~ Negative tú commands switch to subjunctive -es.
Ven acá un momento. = Come here for a moment. ~ Short irregular tú command: ven.
No vayas solo de noche. = Don't go alone at night. ~ Negative command of ir is no vayas.
Dime qué te pasa. = Tell me what's going on. ~ Attach me to positive commands: dime.
Pase adelante y siéntese. = Come on in and have a seat. ~ Formal usted command uses the subjunctive form.

# espero | B1 | Espero que y dudo que
Espero que vengas mañana. = I hope you come tomorrow.
No creo que llegue temprano. = I don't think he'll arrive early. ~ Doubt and disbelief trigger subjunctive.
Dudo que ella sepa eso. = I doubt she knows that. ~ saber becomes sepa in subjunctive.
Quiero que descanses bien. = I want you to rest well. ~ Wish plus new subject needs subjunctive.
Es bueno que practiques diario. = It's good that you practice daily. ~ Value judgments trigger subjunctive.
Me alegra que estés aquí. = I'm glad you're here. ~ Emotions about someone else use subjunctive.

# ojala | B1 | Ojalá
Ojalá haga buen tiempo mañana. = I hope the weather is nice tomorrow.
Ojalá nos veamos pronto. = Hopefully we'll see each other soon. ~ ojalá always triggers subjunctive.
Ojalá tengas mucha suerte. = I hope you have great luck. ~ In everyday speech you skip que after ojalá.
Ojalá no llueva esta noche. = Hopefully it doesn't rain tonight. ~ Drop the o and flip vowel: llueva.
Ojalá pudiera ir con ustedes. = I wish I could go with you all. ~ Imperfect subjunctive makes it an unreal wish.

# busco | B2 | Subjuntivo en relativas
Busco un departamento que tenga luz. = I'm looking for an apartment that has light.
Tengo un departamento que tiene luz. = I have an apartment that has light. ~ Known thing uses tiene. Unknown uses tenga.
¿Conoces a alguien que hable inglés? = Do you know anyone who speaks English? ~ Uncertain whether they exist: subjunctive.
No hay nadie que sepa eso. = There's nobody who knows that. ~ Negative antecedent always needs subjunctive.
Necesito algo que funcione bien. = I need something that works well. ~ Unspecified item takes subjunctive.
Compra el que más te guste. = Buy whichever one you like best. ~ Whichever leaves the choice open: guste.

# cuando | B2 | Cuando, apenas y hasta que
Llámame cuando llegues. = Call me when you arrive.
Avísame apenas salgas de clase. = Let me know as soon as you leave class. ~ Future time clauses trigger subjunctive.
Espera hasta que termine. = Wait until it finishes. ~ hasta que plus future event uses subjunctive.
En cuanto pueda, te escribo. = As soon as I can, I'll text you. ~ en cuanto means as soon as.
Cuando llego, siempre cocino. = When I get home, I always cook. ~ Habitual present uses indicative llego.
Cómpralo antes de que se acabe. = Buy it before it runs out. ~ antes de que always takes subjunctive.

# paraque | B2 | Para que y sin que
Te lo explico para que entiendas. = I explain it so that you understand.
Baja la voz para que duerma. = Lower your voice so she can sleep. ~ Two different subjects require para que.
Se fue sin que lo vieran. = He left without them seeing him. ~ sin que always triggers subjunctive.
No entro a menos que me llamen. = I won't go in unless they call me. ~ a menos que means unless.
Te lo presto con tal de que lo cuides. = I'll lend it as long as you take care of it. ~ Condition with subjunctive.
Lo digo antes de que sea tarde. = I'm saying it before it's too late. ~ Use sea after antes de que.

# sitengo | B1 | Si real
Si tengo tiempo, voy. = If I have time, I'll go.
Si llueve, nos quedamos en casa. = If it rains, we'll stay home. ~ Never put present subjunctive after si.
Si estudias bien, apruebas. = If you study well, you pass. ~ Real, likely cause and effect.
Si te llama, dile la verdad. = If she calls you, tell her the truth. ~ Pair si plus present with a command.
Si no llegas, avísame. = If you can't make it, let me know. ~ Natural everyday condition.

# sitener | B2 | Si hipotético
Si tuviera tiempo, viajaría más. = If I had time, I'd travel more.
Si pudiera, cambiaría eso. = If I could, I'd change that. ~ Imperfect subjunctive plus conditional.
Si fuera tú, hablaría con él. = If I were you, I'd talk to him. ~ Always use fuera, never sería, after si.
Si supiera, te lo diría. = If I knew, I'd tell you. ~ Both verbs shift into hypothetical mode.
Si viviéramos cerca, iríamos diario. = If we lived close, we'd go daily. ~ Latin America strongly prefers -ra over -se.
Si no lloviera, saldríamos ya. = If it weren't raining, we'd head out now. ~ Present unreal condition.

# sihubiera | C1 | Si contrafactual
Si hubiera sabido, habría ido. = If I'd known, I would have gone.
Si hubieras venido, te habrías reído. = If you'd come, you would have laughed. ~ Unreal past pairs hubiera with habría.
Si no hubiera llovido, salíamos. = If it hadn't rained, we'd have gone out. ~ Spoken LatAm often uses imperfect salíamos.
De haberlo sabido, no firmaba. = Had I known, I wouldn't have signed. ~ de haber plus participle is crisp C1 style.
Habría sido mejor esperar. = It would have been better to wait. ~ Smooth way to review a past mistake.
Ojalá lo hubiera dicho antes. = I wish I had said it earlier. ~ Regret about the past with hubiera.

# comosi | C1 | Como si y dudas pasadas
Habla como si supiera todo. = He talks as if he knew everything.
Actuó como si no hubiera pasado nada. = She acted as if nothing had happened. ~ como si always takes imperfect or pluperfect subjunctive.
Me miró como si estuviera loco. = He looked at me as if I were crazy. ~ Never use present tense after como si.
Dudaba que viniera tan tarde. = I doubted she'd come so late. ~ Past main verb pulls subjunctive to -ra.
Esperaba que me llamaras ayer. = I was hoping you'd call me yesterday. ~ Sequence of tenses in the past.
No pensé que fuera así. = I didn't think it would be like that. ~ Very common C1 reaction phrase.

# aunque | C1 | Aunque y concesivas
Aunque llueve, salgo igual. = Even though it's raining, I'm going out anyway.
Aunque llueva, salgo igual. = Even if it rains, I'll go out anyway. ~ Indicative is a fact. Subjunctive is hypothetical.
Aunque esté cansado, iré contigo. = Even if I'm tired, I'll go with you. ~ Unconfirmed or conceded future state.
Si bien es cierto, falta mucho. = While it's true, there's still a lot to do. ~ si bien adds polished C1 nuance.
Aun cuando duela, dilo. = Even when it hurts, say it. ~ aun cuando without accent is formal even if.
A pesar de que tardó, vino. = Despite being late, she came. ~ a pesar de que takes indicative for facts.

# pormas | C2 | Por más que y fórmulas C2
Por más que intento, no sale. = No matter how hard I try, it won't work.
Por más difícil que parezca, sigue adelante. = No matter how hard it seems, keep going. ~ por más adjective que takes subjunctive.
Cueste lo que cueste, lo termino. = Whatever it takes, I'll finish it. ~ Double subjunctive frame for resolve.
Sea como sea, ya decidimos. = Be that as it may, we already decided. ~ Handy C2 connector to close debate.
Digan lo que digan, no importa. = No matter what they say, it doesn't matter. ~ Classic idiomatic doubling.
No es que dude, sino que prefiero ver. = It's not that I doubt, rather I prefer to see. ~ C2 diplomatic contrast with subjunctive.
`;

const REAL_TEXT = `
greet_how | A1 | ¿Cómo está usted? | ¿Qué onda? | What's up? | Mexico everyday greeting among friends.
greet_col | A1 | ¿Cómo está? | ¿Cómo vas? | How's it going? | Everyday Colombian warm greeting.
greet_arg | A1 | ¿Cómo estás? | ¿Cómo andás? | How are you doing? | Argentine voseo greeting.
greet_car | A1 | ¿Qué tal está? | ¿Todo bien? | Everything good? | Universal casual Latin American check-in.
greet_all | A1 | ¿Cómo les va a ustedes? | ¿Cómo andan? | How are you all doing? | Quick plural greeting across LatAm.
bye_ok | A1 | Adiós, hasta pronto. | Nos vemos, cuídate. | See you, take care. | Way warmer than textbook adiós.
bye_short | A1 | Me voy ahora. | Ya me voy. | I'm heading out. | Adding ya makes it sound natural right now.
thanks_big | A1 | Muchas gracias. | Mil gracias. | Thanks a million. | Super common heartfelt Latin American thanks.
welcome_col | A1 | De nada. | Con mucho gusto. | My pleasure. | Standard polite reply in Colombia and Central America.
welcome_gen | A1 | De nada. | No hay de qué. | Don't mention it. | Friendly everyday alternative to de nada.
sorry_gen | A1 | Discúlpeme. | Perdón, ¿sí? | Sorry, excuse me? | Quick softener in crowds or doorways.
sorry_col | A1 | Qué lástima molestarlo. | ¡Qué pena! | I'm so sorry to bother you! | Colombia's signature polite apology.
please_short | A1 | Por favor. | Porfa. | Please. | Spoken shorthand among friends and peers.
yes_ok | A1 | De acuerdo. | Dale. | Sounds good. | Argentina and wide LatAm go-to agreement word.
yes_mex | A1 | Está bien. | Órale. | Alright, sounds good! | Everyday Mexican agreement or surprise.
yes_col | A1 | Hagámoslo. | Hágale. | Go for it. | Colombian encouraging green light.
yes_chl | A1 | Sí, claro. | Ya po. | Yeah, sure. | Chilean casual filler meaning okay then.
wait_sec | A1 | Espere un momento, por favor. | Dame un segundo. | Give me a second. | Casual way to ask someone to hold on.
wait_mex | A1 | Ahora mismo regreso. | Ahorita vuelvo. | I'll be right back. | Mexican ahorita can mean now or soon.
now_arg | A1 | Ahora mismo. | Ya mismo. | Right this second. | Stronger urgency than solo ahora.
cafe_col | A1 | Deseo un café negro. | ¿Me regala un tinto? | Could I get a black coffee? | Colombian tinto is coffee, regalar is polite give.
cafe_ask | A1 | Quisiera una cerveza. | ¿Me trae una fría? | Can you bring me a cold one? | Natural bar order across LatAm.
bill_ask | A1 | Deseo pagar la cuenta. | La cuenta, porfa. | The check, please. | Direct, warm, and universally understood.
what_mex | A1 | ¿Puede repetir? | ¿Mande? | Pardon? | Polite Mexican reflex when you didn't catch it.
what_gen | A1 | ¿Qué dijo? | ¿Cómo dijo? | Sorry, what was that? | Far politer than ¿qué? with strangers.
no_prob | A1 | No hay problema. | No pasa nada. | No worries. | Universal casual reassurance.
no_prob_arg | A1 | No se preocupe. | Tranqui. | Take it easy, no worries. | Short for tranquilo, heard everywhere now.
good_latam | A1 | Eso es estupendo. | ¡Qué chévere! | How cool! | Popular in Colombia, Venezuela, Ecuador, Caribbean.
good_mex | A1 | Eso es excelente. | ¡Qué padre! | That's awesome! | Classic Mexican positive reaction.
good_arg | A1 | Esto es excelente. | ¡Está bárbaro! | That's awesome! | Everyday Argentine praise.
good_chl | A1 | Eso está muy bien. | ¡Qué bacán! | That's super cool! | Everyday Chilean enthusiastic praise.
true_mex | A2 | ¿Es verdad? | ¿Neta? | Really, for real? | Mexican everyday check for truth.
true_arg | A2 | ¿En serio? | ¿Posta? | Seriously? | Argentine slang for for real.
wow_mex | A2 | No puedo creerlo. | ¡No manches! | No way! | Polite Mexican exclamation of disbelief.
wow_peru | A2 | ¡Qué sorpresa! | ¡Asu mare! | Whoa! | Everyday Peruvian expression of awe or shock.
hurry_fast | A2 | Rápidamente. | Al toque. | Right away. | Peru and Southern Cone for immediately.
hurry_chl | A2 | Inmediatamente. | Al tiro. | Right away. | Signature Chilean expression for at once.
job_mex | A2 | Mi trabajo. | Mi chamba. | My job. | Everyday word in Mexico, Peru, and Central America.
friend_col | A2 | Mi amigo. | Mi parce. | My friend. | Warm Colombian slang, short for parcero.
friend_per | A2 | Mi amigo. | Mi pata. | My buddy. | Everyday Peruvian word for close friend.
bus_arg | A2 | El autobús. | El bondi. | The bus. | Argentine everyday word for city bus.
money_mex | A2 | Dinero. | Lana. | Cash, money. | Common Mexican casual word for money.
money_arg | A2 | Dinero. | Guita. | Cash, money. | Argentine everyday word for money.
money_col | A2 | Dinero. | Plata. | Money. | Used across Colombia, Peru, Argentina, and Chile.
little_car | A2 | Un poco. | Un chin. | A tiny bit. | Dominican and Caribbean everyday quantifier.
bore_chl | A2 | Esto es aburrido. | Qué fome. | How boring. | Classic Chilean adjective for dull or lame.
lot_chl | A2 | Bastante. | Caleta. | A ton, loads. | Chilean casual intensifier.
know_chl | A2 | ¿Entiendes? | ¿Cachái? | You know what I mean? | Iconic Chilean conversation check.
check_col | A2 | Muy bien, acepto. | De una. | Count me in. | Colombian quick enthusiastic yes.
like_it | A2 | Me gusta eso. | Me late. | I'm into it. | Mexican natural way to say it vibes with me.
tired_gen | A2 | Estoy muy cansado. | Estoy muerto. | I'm wiped out. | Vivid everyday way to express exhaustion.
hungry_gen | A2 | Tengo mucha hambre. | Me muero de hambre. | I'm starving. | Everyday exaggeration used across LatAm.
late_gen | A2 | Voy a llegar tarde. | Voy en camino, ya llego. | On my way, almost there. | Optimistic classic Latin American text.
call_back | A2 | Le llamaré después. | Te marco al rato. | I'll call you in a bit. | marcar is everyday for calling in Mexico.
text_me | A2 | Envíeme un mensaje. | Escríbeme cuando llegues. | Text me when you get there. | Natural casual wording to friends.
price_ask | A2 | ¿Cuál es el precio de esto? | ¿A cómo tiene esto? | How much do you sell this for? | Authentic market question across LatAm.
change_ok | A2 | No tengo cambio pequeño. | No traigo sencillo. | I don't have small change. | traer and sencillo sound genuinely local.
drive_ok | A2 | Conduce con cuidado. | Maneja con cuidado. | Drive safely. | Latin America strongly prefers manejar over conducir.
park_ok | A2 | Voy a aparcar el coche. | Voy a estacionar el carro. | I'm going to park the car. | Pure LatAm vocabulary: estacionar el carro.
take_car | A2 | Tome el autobús. | Agarra el bus. | Catch the bus. | agarrar is everyday LatAm for catching transport.
turn_on | A2 | Encienda la luz. | Prende la luz. | Turn on the light. | prender beats encender in everyday LatAm.
turn_off | A2 | Apaga la computadora. | Apaga la compu. | Turn off the laptop. | Everyday spoken clip across the region.
forget_soft | B1 | Olvidé las llaves. | Se me olvidaron las llaves. | I forgot my keys. | Accidental se shifts blame off you.
drop_soft | B1 | Rompí tu vaso. | Se me cayó y se rompió. | It slipped and broke on me. | Natural polite framing of an accident.
care_not | B1 | No me importa. | Me da igual. | It's all the same to me. | Softer and more natural than no me importa.
how_doing | B1 | Sobrevivo bastante bien. | Ahí la llevo. | Hanging in there, doing alright. | Warm realistic reply to ¿cómo vas?
go_bad | B1 | Eso es difícil. | Está cañón. | That's intense or tough. | Widely used Mexican casual expression.
shame_per | B1 | Siento vergüenza. | Qué palta. | How awkward or embarrassing. | Peruvian slang, palta also means avocado.
work_hard | B1 | Voy a esforzarme en esto. | Voy a bregar con esto. | I'll deal with it. | Caribbean workhorse verb for tackling stuff.
make_sense | B1 | Ahora lo comprendo. | Ya me cayó el veinte. | It just clicked for me. | Mexican idiom from old coin payphones.
deal_done | B1 | No hay acuerdo todavía. | Quedó en veremos. | It's up in the air. | Classic LatAm phrase for undecided plans.
no_doubt | B1 | Sin duda alguna. | Ni hablar. | No question about it. | Context decides: also means no way.
never_way | B1 | De ninguna manera. | Ni loco. | Not in a million years. | Punchy everyday refusal.
calm_down | B1 | No exageres la situación. | No es para tanto. | It's not that big a deal. | Super natural de-escalator.
just_case | B1 | Por precaución. | Por si las moscas. | Just in case. | Playful LatAm idiom literally for the flies.
help_hand | B1 | ¿Puede ayudarme? | ¿Me echas una mano? | Can you give me a hand? | Warm idiomatic favor request.
mess_up | B1 | Cometí un error grave. | Metí la pata. | I put my foot in it. | Universal Spanish idiom for messing up.
distract | B1 | Estoy distraído hoy. | Ando en las nubes. | My head's in the clouds. | andar replaces estar across casual LatAm.
super_easy | B1 | Es fácil de encontrar. | No tiene pierde. | You can't miss it. | Classic LatAm direction closer.
very_good | B1 | Me parece muy bien. | Me parece re bien. | Sounds awesome to me. | Southern Cone intensifier re.
leave_now | B2 | Es hora de marcharse. | Mejor le caemos ya. | We'd better head out now. | Natural casual group departure in Mexico.
honest_say | B2 | Para ser honesto contigo. | A decir verdad. | To tell the truth. | Clean B2–C1 discourse opener.
end_day | B2 | Finalmente, eso importa. | A fin de cuentas. | At the end of the day. | Natural summing-up connector.
straight_up | B2 | Habla directamente. | Sin rodeos. | Without beating around the bush. | Crisp phrase for direct talk.
tease_me | B2 | Estás bromeando conmigo. | Me estás tomando el pelo. | You're pulling my leg. | Universal idiom for teasing.
hit_nail | B2 | Acertaste con exactitud. | Diste en el clavo. | You hit the nail on the head. | Idiomatic agreement with sharp insight.
wish_luck | B2 | Me gustaría tener eso. | Ya quisiera yo. | I wish! | Wry, friendly everyday envy.
of_course | B2 | Por supuesto, ayudo. | Faltaba más. | Of course, happy to. | Warm courteous agreement.
latest_by | B2 | Como fecha límite el lunes. | A más tardar el lunes. | By Monday at the latest. | Crisp workplace phrasing.
just_lest | B2 | Evitemos que llueva. | No vaya a ser que llueva. | Just in case it rains. | High-frequency idiomatic subjunctive hedge.
sudden_act | C1 | Repentinamente cambió todo. | De buenas a primeras cambió todo. | Out of nowhere everything changed. | Natural C1 idiom for abruptly.
irrelevant | C1 | Eso no es pertinente aquí. | Eso no viene al caso. | That's beside the point. | Sharp, calm debate redirection.
by_the_way | C1 | Como comentario adicional. | Dicho sea de paso. | Incidentally, by the way. | Polished spoken and written connector.
summary_c1 | C1 | Para resumir brevemente. | En resumidas cuentas. | All things considered, in short. | Classic C1 synthesis marker.
no_need_say | C1 | No es necesario decirlo. | Sobra decirlo. | It goes without saying. | Clean, natural Latin American phrasing.
near_ex | C1 | Por citar un caso próximo. | Sin ir más lejos. | Look no further than. | Natural argumentative anchor.
accept_it | C1 | Resígnate a la idea. | Hágase a la idea. | Wrap your head around it. | Formal persuasive Spanish.
agree_all | C2 | Coincido plenamente contigo. | Suscribo cada palabra. | I second every word. | High-register C2 endorsement.
doubt_dipl | C2 | Su premisa parece dudosa. | No sé hasta qué punto eso se sostiene. | I'm not sure how far that holds up. | Tactful C2 academic disagreement.
irony_ok | C2 | Qué situación tan inconveniente. | Solo nos faltaba eso. | That's just what we needed. | Deadpan irony heard across Latin America.
`;

const REPLY_TEXT = `
# A1 | Café in Bogotá | ¿Algo más para usted? | Anything else for you?
+ No, solo la cuenta, por favor. | No, just the check, please.
- Sí, ayer compré café. | Answers about yesterday instead of the current order.
- La cuenta es muy cara. | Sounds rude and avoids answering yes or no.

# A1 | Morning greeting | Buenos días, ¿cómo amaneció? | Good morning, how did you wake up?
+ Muy bien, gracias, ¿y usted? | Very well, thanks, and you?
- Yo no me llamo así. | Misunderstands amaneció as a name.
- Hasta mañana. | Says goodbye when someone just greeted you.

# A1 | Store checkout | ¿Efectivo o tarjeta? | Cash or card?
+ Con tarjeta, por favor. | By card, please.
- Sí, me gusta el efectivo. | Doesn't choose a payment method.
- La tarjeta está en mi casa. | Leaves the cashier stuck without saying how you'll pay.

# A1 | Asking directions | Disculpe, ¿dónde queda el metro? | Excuse me, where is the subway?
+ Siga derecho dos cuadras y doble a la izquierda. | Go straight two blocks and turn left.
- El metro es rápido. | Comments on speed instead of giving the location.
- Sí, vivo cerca. | Doesn't tell them where the station is.

# A1 | Meeting someone | Mucho gusto, soy Mateo. | Nice to meet you, I'm Mateo.
+ El gusto es mío, soy Sofía. | The pleasure is mine, I'm Sofía.
- Gracias por el gusto. | Unnatural literal translation of the phrase.
- De nada, Mateo. | Used after thanks, not after an introduction.

# A1 | Restaurant host | ¿Mesa para cuántos? | Table for how many?
+ Para dos, por favor. | For two, please.
- Son las ocho. | Answers the time instead of the party size.
- Sí, hay una mesa. | Doesn't tell the host how many people.

# A1 | Offering food | ¿Quieres más arroz? | Do you want more rice?
+ Sí, un poquito más, gracias. | Yes, a little more, thanks.
- Sí, como ayer. | Nonsensical reply to a serving offer.
- No tengo arroz en casa. | Misses that they are offering food right now.

# A1 | Small bump | Perdón, no te vi. | Sorry, I didn't see you.
+ No pasa nada, tranqui. | No worries, all good.
- Sí, te veo mañana. | Treats apology as a farewell plan.
- No, no soy ciego. | Unnecessarily hostile over a tiny bump.

# A1 | Price check | ¿Cuánto cuestan los mangos? | How much are the mangoes?
+ Están a tres mil pesos el kilo. | They're three thousand pesos a kilo.
- Sí, los mangos están ricos. | Doesn't give the price.
- Compré mangos ayer. | Ignores the customer's question.

# A1 | Phone check | ¿Aló, con quién hablo? | Hello, who am I speaking with?
+ Hola, habla Carlos, ¿está Laura? | Hi, this is Carlos, is Laura there?
- Hablo español muy bien. | Confuses who is speaking with what language.
- Sí, aló buenas tardes. | Repeats the greeting without identifying yourself.

# A1 | Friend greeting | ¿Qué onda, cómo estás? | What's up, how are you?
+ Todo bien, ¿y tú qué tal? | All good, and how about you?
- No hay olas aquí. | Takes onda literally as wave.
- Perdón, no tengo tiempo para ondas. | Sounds unnatural and rude.

# A1 | Weather talk | Hoy hace un calor terrible. | It's terribly hot today.
+ Sí, vamos a comprar algo frío. | Yeah, let's buy something cold.
- Sí, tengo un calor grande. | Clunky textbook phrasing instead of agreeing naturally.
- No, hoy es lunes. | Completely off topic.

# A1 | Table service | ¡Buen provecho! | Enjoy your meal!
+ Gracias, igualmente. | Thanks, same to you.
- Sí, aprovecho la silla. | Takes provecho literally wrong.
- De nada, está rico. | You thank them, not say de nada.

# A1 | Late arrival | Perdón por llegar tarde. | Sorry for being late.
+ No te preocupes, apenas acabo de llegar. | Don't worry, I just got here too.
- Gracias por la hora. | Wrong politeness formula.
- Sí, es muy temprano. | Contradicts their apology strangely.

# A1 | Mexico shop | ¿Mande? | Pardon?
+ Le preguntaba si tienen pan fresco. | I was asking if you have fresh bread.
- No mando nada, soy cliente. | Takes Mexican polite ¿mande? literally as command.
- Adiós, gracias. | Walks away from a simple request to repeat.

# A2 | Bus seat | ¿Está ocupado este asiento? | Is this seat taken?
+ No, adelante, siéntate. | No, go ahead, sit down.
- Sí, estoy muy ocupado hoy. | Confuses ocupado for a seat with being busy.
- El asiento es azul. | Doesn't answer whether someone is sitting there.

# A2 | Colombia café | ¿Le provoca un tintico? | Do you feel like a little black coffee?
+ Sí, con mucho gusto, gracias. | Yes, gladly, thank you.
- No, no pinto nada hoy. | Confuses Colombian tinto with paint or wine.
- No me provoques. | Misreads Colombian provoca as provoke.

# A2 | Argentina plans | Che, ¿nos vemos el sábado? | Hey, shall we meet Saturday?
+ ¡Dale, bárbaro! ¿A qué hora? | Sure, awesome! What time?
- Sí, voy a darle un libro. | Confuses dale agreement with give him.
- El sábado fue divertido. | Uses past tense for a future plan.

# A2 | Texting friend | Avísame cuando llegues. | Let me know when you arrive.
+ Claro, apenas entre te escribo. | Sure, as soon as I get in I'll text you.
- Sí, aviso ayer por la noche. | Wrong tense for a future arrival.
- No tengo aviso en la puerta. | Takes avisar literally as a paper notice.

# A2 | Ordering food | ¿Cómo quiere su carne? | How would you like your meat cooked?
+ Bien cocida, por favor. | Well done, please.
- La quiero con tenedor. | Doesn't specify how it should be cooked.
- Sí, es carne de res. | States the meat type instead of doneness.

# A2 | Mexico timing | Ahorita te mando el archivo. | I'll send you the file shortly.
+ Perfecto, aquí quedo pendiente. | Great, I'll keep an eye out.
- No quiero ir a hora. | Misses that ahorita means soon or right now.
- Qué lástima que no puedas. | Misreads ahorita as a refusal.

# A2 | Borrowing | ¿Me prestas tu cargador un rato? | Can I borrow your charger for a bit?
+ Claro, ahí está encima de la mesa. | Sure, it's right there on the table.
- Sí, lo presto en la tienda. | Awkward and doesn't offer the charger.
- No, no cargo nada. | Confuses cargador with carrying weight.

# A2 | Missed call | Perdón, no alcancé a contestar. | Sorry, I didn't manage to answer in time.
+ Tranqui, te escribí un mensaje mejor. | No worries, I sent you a text instead.
- Sí, corriste muy rápido. | Misreads alcanzar as running.
- De nada, contestaré ayer. | Wrong tense and wrong reply formula.

# A2 | Feeling sick | Amanecí con dolor de garganta. | I woke up with a sore throat.
+ Qué mal, toma agua tibia con limón. | That sucks, drink warm water with lemon.
- ¡Qué bueno! ¡Buen provecho! | Celebrates someone feeling sick.
- Yo también tengo garganta. | Misses that it hurts and offers no empathy.

# A2 | Invitation | ¿Te apuntas para el cine hoy? | Are you in for the movies today?
+ ¡De una! ¿En qué cine es? | Count me in! Which theater?
- No tengo pluma para apuntar. | Takes apuntarse literally as writing notes.
- Sí, el cine cerró ayer. | Doesn't say whether you want to join.

# A2 | Taxi drop-off | Me deja en la próxima esquina, por favor. | Drop me off at the next corner, please.
+ Listo, aquí le bajo la velocidad. | Got it, slowing down here.
- No, no dejo mi carro. | Misreads dejar as abandoning a car.
- La esquina es blanca. | Irrelevant description.

# A2 | Pharmacy | ¿Necesita receta para esto? | Do you need a prescription for this?
+ No, es de venta libre. | No, it's over the counter.
- Sí, la receta es de arroz. | Confuses medical prescription with cooking recipe.
- La farmacia abre a las nueve. | Doesn't answer whether a prescription is required.

# A2 | Weekend recap | ¿Cómo te fue el fin de semana? | How did your weekend go?
+ Súper bien, salí con unos amigos. | Really well, I went out with some friends.
- Fui en autobús. | Confuses ¿cómo te fue? with how you traveled.
- El domingo voy a salir. | Future tense instead of talking about the past weekend.

# A2 | Laundry / fit | ¿Qué tal me queda esta camisa? | How does this shirt look on me?
+ Te queda genial, ese color te va súper bien. | It looks great on you, that color really suits you.
- Sí, te quedas aquí mañana. | Confuses quedar bien with staying somewhere.
- La camisa cuesta mucho. | Avoids commenting on the fit.

# A2 | Favor check | ¿Te molesta si abro la ventana? | Do you mind if I open the window?
+ Para nada, ábrela tranquilo. | Not at all, go ahead and open it.
- Sí, gracias, ábrela. | Contradictory: sí means yes, it does bother me.
- La ventana está cerrada. | States the obvious without answering.

# B1 | Colombian apology | ¡Qué pena contigo, se me hizo tarde! | So sorry to keep you waiting, I ran late!
+ No hay lío, también acabo de llegar. | No problem, I just got here too.
- ¿Por qué tienes tristeza? | Misreads Colombian ¡qué pena! as sadness.
- Qué bueno que llegaste tarde. | Sounds sarcastic or rude.

# B1 | Accident | Se me cayó tu taza, lo siento muchísimo. | I dropped your mug, I'm so sorry.
+ No pasa nada, era una taza vieja. | No worries, it was an old mug.
- ¿Dónde la dejaste caer? | Focuses coldly on details without reassurance.
- Sí, te la caíste tú solo. | Ungrammatical and unnecessarily harsh.

# B1 | Compliment | ¡Qué bien hablas español ya! | You speak Spanish so well already!
+ Gracias, me alegra, llevo practicando mucho. | Thanks, I'm glad, I've been practicing a lot.
- Sí, mi idioma es correcto. | Sounds stiff and slightly arrogant.
- No, hablo muy lento hoy. | Brushes off a genuine compliment awkwardly.

# B1 | Doctor visit | ¿Desde cuándo siente este dolor? | How long have you felt this pain?
+ Desde el martes por la noche. | Since Tuesday night.
- Siento mucho el dolor. | Confuses sentir pain with apologizing.
- Me duele la tienda. | Makes no sense in a clinic.

# B1 | Asking advice | ¿Qué harías tú en mi lugar? | What would you do in my place?
+ Yo hablaría primero con ella con calma. | I'd talk to her calmly first.
- Yo vivo en otro lugar. | Takes en mi lugar literally as address.
- Ayer no hice nada. | Ignores the hypothetical question.

# B1 | Misunderstanding | Oye, no lo dije con mala intención. | Hey, I didn't mean it in a bad way.
+ Tranqui, ya entendí, sigamos bien. | It's fine, I get it, we're good.
- Sí, tu intención era la mesa. | Nonsensical response.
- Lo dijiste con buena voz. | Misses the emotional repair attempt.

# B1 | Landlord call | El técnico pasa mañana entre ocho y doce. | The technician is stopping by tomorrow between eight and twelve.
+ En la mañana se me complica, ¿podría ser el jueves? | Morning is tough for me, could we do Thursday?
- Gracias, nos vemos en la noche. | Misreads the morning window as evening.
- Yo no soy técnico. | Thinks the landlord expects you to repair it.

# B1 | Work reschedule | ¿Te parece si lo corremos para el viernes? | How about we push it to Friday?
+ Sí, perfecto, el viernes a las diez me sirve. | Yeah, perfect, Friday at ten works for me.
- No quiero correr hasta el viernes. | Takes correr literally as jogging.
- El viernes ya pasó. | Confuses upcoming Friday with past Friday.

# B1 | Chile check | ¿Cachái lo que te digo? | Do you get what I'm saying?
+ Sí, clarísimo, tiene todo el sentido. | Yeah, totally clear, makes complete sense.
- No, no cacho la pelota. | Takes Chilean cachar literally as catching a ball.
- Sí, mañana te digo. | Misses the comprehension check.

# B1 | Job interview | Hábleme de un reto que haya superado. | Tell me about a challenge you overcame.
+ En mi último empleo reorganicé los turnos del equipo. | At my last job I reorganized the team's shifts.
- Mi reto es llegar tarde. | Describes a weakness rather than a solved challenge.
- Nunca he tenido problemas en mi vida. | Sounds evasive and unrealistic in an interview.

# B1 | Splitting the bill | ¿Pagamos por separado o todo junto? | Are we paying separately or all together?
+ Mejor por separado, yo pagué lo mío con tarjeta. | Better separately, I'll pay mine by card.
- Sí, pagamos juntos y separados. | Contradictory answer.
- La cuenta está bien hecha. | Avoids choosing how to split it.

# B1 | Neighbor request | ¿Podrías bajarle un poquito a la música? | Could you turn the music down a little?
+ Claro, disculpa, ya le bajo. | Sure, sorry, turning it down now.
- Sí, me gusta mucho la música baja. | Misses the polite request to act right now.
- No la tengo arriba. | Takes bajarle literally as carrying it downstairs.

# B1 | Street help | Oye, ¿me echas un ojo a la mochila un segundo? | Hey, can you keep an eye on my backpack a second?
+ Claro, aquí te la cuido tranquilo. | Sure, I'll watch it for you, no problem.
- ¿Cómo te voy a echar un ojo? | Takes the idiom literally.
- No quiero comprar tu mochila. | Completely misunderstands the favor.

# B1 | Running out | Se me pasó la hora y ya salió el bus. | I lost track of time and the bus already left.
+ Qué mala suerte, ¿cuándo pasa el siguiente? | Tough luck, when does the next one come?
- Sí, pásame la hora. | Confuses se me pasó la hora with asking the time.
- Toma el mismo bus ahora. | Impossible since it already left.

# B1 | Dinner offer | ¿No gustas pasar a cenar? | Wouldn't you like to come in for dinner?
+ Muchas gracias, pero ya cené, me quedo un café. | Thanks so much, I already ate, I'll stay for coffee.
- No me gusta la cena nunca. | Sounds blunt and rude to a generous host.
- Sí, me gusta pasar por la calle. | Misses the warm invitation inside.

# B2 | Heavy rain irony | Qué maravilla, empezó a diluviar sin paraguas. | Just wonderful, it started pouring without an umbrella.
+ Corre, vamos a meternos bajo ese techo. | Run, let's get under that awning.
- Sí, qué hermoso día hace hoy. | Misses the clear irony of pouring rain.
- No me gustan las maravillas. | Takes the ironic cue literally and weirdly.

# B2 | Leaving politely | Bueno, mañana me toca madrugar otra vez. | Well, I have to get up early again tomorrow.
+ Uy, qué tarde es, ya mejor me voy despidiendo. | Oh, look how late it is, I'd better head out.
- Qué bien, sírveme otro trago. | Ignores the polite host hint to wrap up the night.
- ¿A dónde madrugas tú? | Misses that the host is wrapping up the visit.

# B2 | Workplace pushback | Creo que nos estamos adelantando un poco. | I think we're getting a bit ahead of ourselves.
+ Tiene razón, mejor cerremos primero el presupuesto. | You're right, let's lock in the budget first.
- Sí, caminemos más rápido. | Takes adelantarse literally as walking faster.
- Siempre llegamos adelantados. | Confuses rushing decisions with arriving early.

# B2 | Doubtful news | ¿En serio crees que aprueben esa ley? | Do you really think they'll pass that law?
+ La verdad lo dudo, falta mucho consenso. | Honestly I doubt it, there's a lot of consensus missing.
- Sí, la ley siempre aprobó ayer. | Nonsensical tense and grammar.
- No leo leyes, gracias. | Dismisses the debate rather than engaging.

# B2 | Job salary | ¿Cuáles son sus expectativas salariales? | What are your salary expectations?
+ Según el mercado, busco un rango entre dos mil y dos mil quinientos. | Based on market rates, I'm aiming for 2,000 to 2,500.
- Lo que usted quiera pagarme, jefe. | Weakens your position immediately in an interview.
- Espero trabajar gratis para aprender. | Sounds unrealistic and unprofessional.

# B2 | Argument repair | Siento si te sonó muy brusco lo que dije. | I'm sorry if what I said came off too blunt.
+ Aprecio que lo digas, sigamos conversando tranquilos. | I appreciate you saying that, let's keep talking calmly.
- Sí, tienes voz muy brusca. | Turns apology into a personal insult.
- No pasó nada nunca jamás. | Dismisses the tension artificially instead of repairing it.

# B2 | Emergency help | ¡Rápido, este señor se desmayó! | Quick, this gentleman fainted!
+ Ya llamo a la ambulancia, ¿alguien sabe primeros auxilios? | Calling the ambulance now, does anyone know first aid?
- ¿Cuánto cuesta desmayarse? | Absurd reply in an emergency.
- Qué sueño tiene el señor. | Dangerously downplays a medical emergency.

# B2 | Airline delay | Su vuelo presenta una demora de tres horas. | Your flight has a three-hour delay.
+ ¿Me pueden reubicar en el siguiente vuelo disponible? | Can you rebook me on the next available flight?
- Gracias, me encanta esperar en el aeropuerto. | Sounds sarcastic and solves nothing.
- Sí, el vuelo ya demoró ayer. | Wrong tense and misses the desk action.

# B2 | Politely declining | ¿Nos acompañas al asado el domingo? | Are you joining us for the barbecue Sunday?
+ Me encantaría, pero ya tengo un compromiso, ¡la próxima! | I'd love to, I already have a plan, next time!
- No quiero ver tu carne. | Blunt and unintentionally awkward phrasing.
- El domingo voy a decir no. | Unnatural and cold.

# B2 | Regret talk | Si hubiera estudiado antes, ahora estaría tranquila. | If I'd studied earlier, I'd be relaxed now.
+ Ya no te castigues, organiza hoy lo que falta. | Don't beat yourself up, organize what's left today.
- Sí, estudias mañana con calma. | Misses the past regret completely.
- Ojalá no estudies nunca. | Nonsensical unsupportive reply.

# B2 | Subtle refusal | Lo vemos y cualquier cosa te aviso. | We'll look into it and I'll let you know if anything comes up.
+ Perfecto, quedo atento, gracias por el espacio. | Great, I'll stay tuned, thanks for the time.
- ¿A qué hora exacta me contratan? | Misreads a polite soft maybe as a confirmed offer.
- No quiero ver nada. | Takes lo vemos literally and sounds rude.

# B2 | Caribbean chat | ¿Y qué lo qué, mano? ¿Cómo va todo? | What's going on, bro? How's everything?
+ Todo tranquilo, echándole ganas, ¿y tú? | All good, pushing forward, and you?
- ¿Qué cosa es qué? | Freezes on the casual Caribbean greeting.
- No soy tu mano. | Takes mano (short for hermano) literally.

# B2 | Mexican idiom | Ahí nos estamos poniendo al corriente. | We're catching up little by little.
+ Claro, cuando gustes nos tomamos un café y platicamos. | Sure, whenever you want let's grab coffee and catch up.
- ¿Tienen electricidad ahora? | Takes corriente literally as electric current.
- Yo no corro mucho. | Confuses corriente with running.

# B2 | Formal bank | Necesito verificar su identidad antes de continuar. | I need to verify your identity before continuing.
+ Claro, aquí tiene mi identificación oficial. | Of course, here is my official ID.
- Ya sabe cómo me llamo por mi cara. | Uncooperative against standard verification.
- No traigo identidad hoy. | Weird phrasing instead of saying no traigo identificación.

# C1 | Diplomatic debate | No es que descarte tu idea, pero falta evidencia. | It's not that I'm dismissing your idea, but evidence is lacking.
+ Buen punto, voy a traer los datos del trimestre para respaldarla. | Good point, I'll bring this quarter's data to back it up.
- Entonces sí la descartas por completo. | Escalates defensively instead of addressing evidence.
- Las ideas nunca tienen evidencia. | Dismisses reasonable rigor.

# C1 | Nuanced praise | Diría que el proyecto quedó bastante encaminado. | I'd say the project is pretty well on track.
+ Me alegra oírlo, ahora toca afinar los últimos detalles. | Glad to hear it, now we just need to polish the final details.
- ¿En qué camino se perdió? | Takes encaminado literally as lost on a road.
- Entonces fracasó. | Totally misreads a positive status update.

# C1 | Family dinner toast | Por los que están y por los que nos hacen falta. | To those here and to those we miss.
+ ¡Salud, siempre presentes en la mesa! | Cheers, always with us at the table!
- ¿Por qué falta comida hoy? | Takes hacer falta literally as missing groceries.
- Salud, estoy enfermo. | Confuses toast salud with complaining about health.

# C1 | Meeting boundary | Si me permite, retomo ese punto en un momento. | If you allow me, I'll come back to that point shortly.
+ Adelante, concluya su idea y luego volvemos a eso. | Go ahead, finish your point and we'll return to that.
- No le permito hablar más. | Hostile misread of a courteous meeting turn.
- Retómalo ayer mejor. | Grammatically broken tense.

# C1 | Subtle critique | Resulta curioso que no mencionaran el costo final. | It's curious they didn't mention the final cost.
+ Tienes razón, conviene preguntarlo abiertamente antes de firmar. | You're right, we should ask openly before signing.
- ¡Qué divertido chiste! | Misses that curioso here means suspicious, not funny.
- No sé qué es curiosidad. | Evades the obvious strategic concern.

# C1 | Executive alignment | En aras de avanzar, propongo cerrar hoy los objetivos. | In order to move forward, I propose we finalize the goals today.
+ Suscribo la propuesta, así el equipo arranca el lunes claro. | I endorse the proposal so the team starts Monday with clarity.
- No hay aras en esta oficina. | Completely misunderstands en aras de.
- Mejor dejemos todo abierto otro año. | Derails consensus without proposing a concrete alternative.

# C1 | Regional nuance | Al final quedó en veremos lo del viaje. | In the end the trip stayed up in the air.
+ Qué lástima, ojalá se concrete antes de diciembre. | What a shame, hopefully it comes together before December.
- ¿Cuándo nos vemos en el viaje? | Assumes the trip is confirmed when it's paused.
- Qué bien que ya compraron los boletos. | Opposite of what quedó en veremos means.

# C1 | Irony at work | Brillante idea programar la reunión a las siete de la noche. | Brilliant idea scheduling the meeting at seven at night.
+ Ni que lo digas, a ver si logramos moverla a mañana. | Tell me about it, let's see if we can move it to tomorrow.
- Muchas gracias, la hice con mucho amor. | Misses the dry sarcasm completely.
- Las siete es mediodía. | Factual error and tone deaf.

# C1 | Concession | Si bien la propuesta es sólida, el plazo me parece inviable. | While the proposal is solid, the deadline seems unworkable.
+ Entiendo la preocupación, ¿te sirve extenderlo dos semanas? | I understand the concern, would extending it two weeks work?
- Qué bueno que ya aprobaste el plazo. | Ignores the main objection after si bien.
- Entonces es una propuesta terrible. | Misreads nuanced concession as total rejection.

# C1 | Formal press question | ¿A qué atribuye la caída repentina de la confianza? | What do you attribute the sudden drop in trust to?
+ A la falta de transparencia en los anuncios recientes. | To the lack of transparency in the recent announcements.
- Sí, ayer caí en la escalera. | Takes caída de la confianza literally as tripping.
- Atribuyo muy bien los martes. | Nonsensical evasive grammar.

# C2 | Subtle disagreement | No sé hasta qué punto esa lectura hace justicia al texto. | I'm not sure how far that reading does justice to the text.
+ Es justo el matiz, ¿qué pasaje consideras que la contradice? | That's a fair nuance, which passage do you feel contradicts it?
- La justicia es un tribunal, no un libro. | Pedantic misread of hacer justicia.
- Claro que sí, leí el título. | Shallow response to a serious textual critique.

# C2 | Literary reflection | Lo no dicho pesa a veces más que la frase entera. | What goes unsaid sometimes weighs more than the whole sentence.
+ Totalmente, el silencio revela el subtexto de la escena. | Totally, silence reveals the subtext of the scene.
- Hay que usar una balanza más grande. | Takes pesar literally in a figurative discussion.
- Si no se dice, no existe. | Flatly misses the literary observation.

# C2 | Understated praise | No deja de tener cierto mérito haber llegado tan lejos. | It's not without a certain merit to have come this far.
+ Se agradece el reconocimiento, costó bastante esfuerzo. | I appreciate the recognition, it took real effort.
- Entonces dices que no tuvo ningún mérito. | Misreads double-litotes understatement as negation.
- ¿Cómo que dejó de tener mérito? | Confuses no deja de tener with stopping.

# C2 | Cultural poise | Aquí las críticas suelen envolverse en diminutivos y humor. | Around here criticism tends to come wrapped in diminutives and humor.
+ Exacto, hay que leer el tono para no perder el fondo. | Exactly, you have to read the tone so you don't miss the substance.
- Qué bueno que solo hablan en chiquito. | Reduces pragmatic courtesy to a joke.
- Entonces nadie critica jamás. | Misses how indirect critique actually works.

# C2 | Counterfactual diplomacy | De haber contado con ese dato, nuestra postura habría variado. | Had we had that data, our stance would have shifted.
+ Tomo nota para compartir los informes preliminares desde el inicio. | Noted, I'll share preliminary reports from the start.
- Así que ya lo sabían todo. | Reads the exact opposite of the counterfactual.
- La postura se cura haciendo yoga. | Confuses stance with spine posture.

# C2 | High-register closing | Cueste lo que cueste, urge recomponer el diálogo civil. | Whatever it takes, restoring civil dialogue is urgent.
+ Coincido plenamente, sin escucha mutua no habrá salida duradera. | I fully agree, without mutual listening there's no lasting way out.
- ¿Cuánto cuesta exactamente un diálogo? | Takes the C2 idiom literally.
- Bueno, lo dejamos para otra década. | Dismisses the urgency completely.
`;

const MAKE_TEXT = `
hello | A0 | Greet someone politely and say your name. | Hola, mucho gusto, me llamo Diego. | Hi, nice to meet you, my name is Diego.
drink | A0 | Ask for a coffee and water in a café. | Un café y un vaso de agua, por favor. | A coffee and a glass of water, please.
from | A0 | Say where you are from and where you live now. | Soy de Canadá, pero vivo en México. | I'm from Canada, but I live in Mexico.
price | A0 | Ask how much something costs in a store. | Disculpe, ¿cuánto cuesta esto? | Excuse me, how much does this cost?
today | A1 | Say what you did today. | Hoy trabajé y después fui al mercado. | Today I worked and then went to the market.
hungry | A1 | Tell a friend you're hungry and suggest eating. | Tengo mucha hambre, ¿vamos a comer tacos? | I'm really hungry, shall we go eat tacos?
cancel | A1 | Text a friend that you can't come tonight and say why. | Perdón, hoy no puedo ir porque estoy enfermo. | Sorry, I can't go tonight because I'm sick.
order | A1 | Order food and a drink at a restaurant. | Quiero una sopa y un jugo de naranja, por favor. | I'd like a soup and an orange juice, please.
morning | A1 | Describe your morning routine in two sentences. | Me levanto a las siete. Primero preparo un café bien caliente. | I get up at seven. First I make a very hot coffee.
like | A1 | Name one thing you like doing and one you don't. | Me gusta leer en casa, pero no me gusta madrugar. | I like reading at home, but I don't like waking up early.
family | A1 | Say two facts about someone in your family. | Mi hermana vive en Lima y tiene dos gatos. | My sister lives in Lima and has two cats.
weather | A1 | Say what the weather is like today and how you feel about it. | Hoy hace mucho calor, pero me encanta el verano. | Today it's very hot, but I love summer.
weekend | A1 | Ask a friend about their weekend and share yours. | ¿Cómo te fue el fin de semana? Yo estuve en casa descansando. | How was your weekend? I stayed home resting.
directions | A1 | Ask a stranger how to get to the nearest bus stop. | Disculpe, ¿sabe dónde queda la parada del bus más cercana? | Excuse me, do you know where the nearest bus stop is?
room | A2 | Describe the room you're in right now. | Estoy en la sala junto a la ventana y hay una lámpara pequeña. | I'm in the living room by the window and there's a small lamp.
tomorrow | A2 | Say what you have to do tomorrow. | Mañana tengo que salir temprano para llegar a tiempo al trabajo. | Tomorrow I have to leave early to get to work on time.
meet | A2 | Suggest a day and time to meet a friend. | ¿Tienes tiempo el viernes a las seis para un café? | Are you free Friday at six for coffee?
thanks | A2 | Thank someone warmly for helping you. | Mil gracias por echarme una mano, me salvaste. | Thanks a million for giving me a hand, you saved me.
late | A2 | You're running late. Say why and when you'll arrive. | Perdón, perdí el bus, llego en diez minutos. | Sorry, I missed the bus, I'll be there in ten minutes.
because | A2 | Say why you're learning Spanish. | Estudio español porque quiero conversar con amigos de América Latina. | I study Spanish because I want to talk with friends from Latin America.
film | A2 | Recommend a movie or series and say why. | Tienes que ver esa serie, está súper interesante desde el principio. | You have to watch that series, it's super gripping from the start.
child | A2 | Describe something you used to do as a child. | Cuando era niño, jugaba fútbol en la calle todos los días. | When I was a kid, I used to play soccer in the street every day.
help | A2 | Ask a neighbor politely for a favor. | Disculpe, ¿me podría regar las plantas mientras viajo? | Excuse me, could you water my plants while I'm away?
trip | A2 | Tell a friend about a trip you took. | Fuimos en bus a la playa y comimos pescado fresco. | We took the bus to the beach and ate fresh fish.
if_rain | A2 | Say what you'll do if it rains this weekend. | Si llueve este fin de semana, me quedo en casa viendo películas. | If it rains this weekend, I'll stay home watching movies.
opinion | A2 | Say what you think of your city or town. | Mi ciudad es muy tranquila, aunque a veces hace demasiado tráfico. | My city is very calm, though sometimes there's too much traffic.
broken | A2 | Tell your landlord something in your home broke. | Hola, la regadera del baño no funciona desde ayer en la noche. | Hi, the bathroom shower hasn't worked since last night.
compare | A2 | Compare two seasons, foods, or cities. | El otoño es mucho más agradable que el verano para caminar. | Autumn is much nicer than summer for walking.
accident | B1 | Explain an accident using accidental se. | Perdón, se me olvidaron las llaves encima de la mesa. | Sorry, I accidentally left my keys on the table.
invite | B1 | Invite friends for dinner and say what to bring. | El sábado hago carne asada. ¿Se apuntan? Traigan algo para tomar. | Saturday I'm grilling. Are you in? Bring something to drink.
wouldyou | B1 | Say what you would do if you won a lot of money. | Si ganara mucho dinero, trabajaría menos y viajaría por Sudamérica. | If I won a lot of money, I'd work less and travel through South America.
advice | B1 | Give calm advice to a friend who can't sleep. | Yo en tu lugar dejaría el celular lejos antes de acostarme. | If I were you, I'd leave my phone far away before bed.
regret | B1 | Share something you wish you had done earlier. | Ojalá hubiera empezado a practicar español en voz alta mucho antes. | I wish I had started practicing Spanish out loud much earlier.
although | B1 | Admit a habit you keep even though you shouldn't. | Tomo café por la noche aunque después me cueste dormir. | I drink coffee at night even though I struggle to sleep afterward.
person | B1 | Describe someone important to you using que. | Mi mejor amiga es alguien que siempre escucha sin juzgar. | My best friend is someone who always listens without judging.
story | B1 | Tell a short odd event in three crisp sentences. | Ayer me saludó una señora en el bus. No la conocía. Al final resultó ser mi nueva vecina. | Yesterday a woman greeted me on the bus. I didn't know her. She turned out to be my new neighbor.
change | B1 | Describe what has changed in your life lately. | Antes salía cada fin de semana, pero ahora prefiero descansar en casa. | I used to go out every weekend, now I prefer resting at home.
disagree | B1 | Politely disagree with someone who hates texting. | Lo veo un poco distinto, porque escribir te permite pensar mejor. | I see it a bit differently, since writing lets you think better.
complain | B2 | Politely tell a waiter your soup arrived cold. | Disculpe, la sopa está un poco fría, ¿me la podrían calentar? | Excuse me, the soup is a bit cold, could you warm it up?
dream | B2 | Describe a strange dream using the past tenses. | Caminaba por una casa vacía y detrás de cada puerta había otra ciudad. | I walked through an empty house and behind every door there was another city.
letter | B2 | Write two opening lines to an old friend you haven't seen. | Hace siglos que no hablamos y todavía me acuerdo mucho de ti. ¿Cómo has estado? | It's been ages since we spoke and I still think of you a lot. How have you been?
argue | B2 | Argue for or against a four-day work week. | Estoy a favor porque quien descansa mejor trabaja con mayor enfoque. | I'm in favor because whoever rests better works with sharper focus.
subj_job | B2 | Say what kind of job or apartment you're looking for. | Busco un apartamento que tenga mucha luz natural y esté cerca del parque. | I'm looking for an apartment that has lots of natural light and is near the park.
unless | B2 | Set a clear condition using a menos que. | No aceptaremos el acuerdo a menos que aclaren los plazos por escrito. | We won't accept the deal unless they clarify the deadlines in writing.
counter | B2 | Say how today would differ if you had made another choice. | Si hubiera estudiado música, quizá viviría ahora en otra ciudad. | If I had studied music, maybe I'd live in another city now.
even_if | C1 | Defend a decision using por más que. | Por más difícil que parezca, vale la pena sostener el proyecto. | No matter how hard it seems, it's worth keeping the project going.
nuance | C1 | Disagree diplomatically using si bien and no obstante. | Si bien el diagnóstico acierta, no obstante el plan subestima el tiempo. | While the diagnosis is right, nevertheless the plan underestimates the time.
as_if | C1 | Describe someone's calm reaction using como si. | Respondió con tanta serenidad como si no hubiera ocurrido nada grave. | She replied with such calm as if nothing serious had happened.
register | C1 | Ask a colleague to switch smoothly to a formal deadline update. | A fin de coordinar al equipo, ¿podría confirmar la entrega a más tardar el lunes? | So we can align the team, could you confirm delivery by Monday at the latest?
rhetoric | C2 | Write one refined sentence about irony or silence in Latin American speech. | En no pocas ocasiones, la cortesía indirecta dice mucho más que cualquier reproche explícito. | On more than a few occasions, indirect politeness says far more than any explicit reproach.
essay | C2 | Close a reflection using cueste lo que cueste or sea como sea. | Sea como sea, el diálogo genuino exige escuchar incluso cuando incomoda. | Be that as it may, genuine dialogue demands listening even when it makes us uncomfortable.
`;

/* ---------- Turn the text into lists ---------- */
const SENT_LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const _blocks = t => t.trim().split(/\n\s*\n/).map(b => b.trim().split('\n').map(l => l.trim()).filter(Boolean));
const _slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

const BENDS = _blocks(BEND_TEXT).map(([head, ...lines]) => {
  const [id, level, title] = head.slice(2).split('|').map(s => s.trim());
  return {
    id, level, title,
    steps: lines.map(l => {
      const eq = l.indexOf(' = ');
      const [en, why = ''] = l.slice(eq + 3).split(' ~ ').map(s => s.trim());
      const forms = l.slice(0, eq).split(' / ').map(s => s.trim());
      return { es: forms[0], also: forms.slice(1), en, why };
    }),
  };
});

const REALS = REAL_TEXT.trim().split('\n').filter(l => l.trim()).map(l => {
  const [id, level, book, real, en, why] = l.split('|').map(s => s.trim());
  return { id, level, book, real, en, why };
});

const _repIds = new Set();
const REPLIES = _blocks(REPLY_TEXT).map(([head, ...lines], idx) => {
  const [level, scene, hearEs, hearEn] = head.slice(2).split('|').map(s => s.trim());
  let id = _slug(scene) || `rep_${idx + 1}`;
  if (_repIds.has(id)) id = `${id}_${idx + 1}`;
  _repIds.add(id);
  const goodLine = lines.find(l => l.startsWith('+'));
  const [goodEs, goodEn] = goodLine.slice(1).split('|').map(s => s.trim());
  const bad = lines.filter(l => l.startsWith('-')).map(l => {
    const [es, why] = l.slice(1).split('|').map(s => s.trim());
    return { es, why };
  });
  return { id, level, scene, hear: { es: hearEs, en: hearEn }, good: { es: goodEs, en: goodEn }, bad };
});

const MAKES = MAKE_TEXT.trim().split('\n').filter(l => l.trim()).map(l => {
  const [id, level, task, es, en] = l.split('|').map(s => s.trim());
  return { id, level, task, es, en };
});
