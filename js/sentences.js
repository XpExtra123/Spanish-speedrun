// Sentence practice. Four kinds of material, all plain text so it is easy to read and add to:
//   BEND_TEXT   one sentence, bent one part at a time:  German / other German that is also right = English ~ what changed and why
//   REAL_TEXT   what a textbook says and what people say:  id | level | textbook | real | English | why
//   REPLY_TEXT  something you hear, one reply that fits and two that don't
//   MAKE_TEXT   things to say in your own words, with one way a German might say it
// The parsing is at the end of the file. German is spoken German (hab, geh, was for etwas) until the literary families.

const BEND_TEXT = `
# zeit | A1 | Zeit haben
Ich hab heute keine Zeit. = I don't have time today.
Ich hab morgen Zeit. = I have time tomorrow. ~ keine Zeit is no time. Without keine you have some.
Hast du morgen Zeit? = Do you have time tomorrow? ~ A yes-or-no question starts with the verb.
Wann hast du Zeit? = When do you have time? ~ Question word first, verb second.
Ich hatte gestern keine Zeit. = I didn't have time yesterday. ~ For the past of haben, people simply say hatte.
Wir haben nie Zeit. / Wir haben niemals Zeit. = We never have time. ~ wir haben. nie already says no, so there is no keine.

# kaffee | A1 | Etwas bestellen
Ich möchte einen Kaffee, bitte. / Ich möchte bitte einen Kaffee. = I'd like a coffee, please.
Ich möchte einen Kaffee mit Milch. = I'd like a coffee with milk. ~ mit Milch goes behind the thing it belongs to.
Ich nehme einen Tee. = I'll have a tea. ~ Ordering is nehmen, to take. Both drinks are der, so both get einen.
Möchtest du auch einen Kaffee? = Would you like a coffee too? ~ Question: verb first. du takes -st.
Wir möchten zwei Kaffee, bitte. / Wir möchten bitte zwei Kaffee. = We'd like two coffees, please. ~ Drinks you order stay singular: zwei Kaffee, drei Bier.

# hause | A1 | nach Hause, zu Hause
Ich gehe jetzt nach Hause. = I'm going home now.
Gehst du schon nach Hause? = Are you going home already? ~ schon in a question means already.
Ich bin schon zu Hause. = I'm already at home. ~ nach Hause is the way there. zu Hause is being there.
Ich war gestern zu Hause. / Gestern war ich zu Hause. = I was at home yesterday. ~ For the past of sein, people simply say war.
Wann kommst du nach Hause? = When are you coming home? ~ A way again, so nach Hause.

# wohnen | A1 | Wo wohnst du?
Ich wohne in Berlin. = I live in Berlin.
Wo wohnst du? = Where do you live? ~ wo asks for a place. du takes -st.
Ich wohne seit drei Jahren hier. / Seit drei Jahren wohne ich hier. = I've lived here for three years. ~ It is still going on, so German uses the present with seit.
Meine Schwester wohnt auch hier. = My sister lives here too. ~ She: -t.
Früher hab ich in Köln gewohnt. / Ich hab früher in Köln gewohnt. = I used to live in Cologne. ~ früher plus the past is used to.

# woher | A1 | Woher kommst du?
Ich komme aus Spanien. = I'm from Spain.
Ich komme nicht aus Spanien. = I'm not from Spain. ~ nicht stands right before the part it cancels.
Kommst du auch aus Spanien? = Are you from Spain too? ~ Verb first.
Woher kommst du? = Where are you from? ~ woher is where from.
Sie kommt aus der Schweiz. = She's from Switzerland. ~ A few countries have an article. After aus, die turns into der.

# hunger | A1 | Hunger haben
Ich hab Hunger. = I'm hungry.
Ich hab großen Hunger. = I'm very hungry. ~ In German you have hunger, so it can be big. der Hunger: großen.
Hast du keinen Hunger? = Aren't you hungry? ~ der Hunger, and you have it: keinen.
Ich hab Durst. = I'm thirsty. ~ Thirst works the same way.
Ich hatte so Hunger! / Ich hatte solchen Hunger! = I was so hungry! ~ so on its own is how people say it.

# moegen | A1 | mögen
Ich mag Kaffee. = I like coffee.
Ich mag keinen Tee. = I don't like tea. ~ kein cancels a noun. der Tee: keinen.
Magst du Kaffee? = Do you like coffee? ~ ich mag, du magst.
Was magst du nicht? = What don't you like? ~ nicht goes to the end when it cancels the whole thing.
Er mag mich nicht. = He doesn't like me. ~ er mag has no ending. mich, because I am the one being liked.

# gern | A1 | gern, lieber, am liebsten
Ich koche gern. = I like cooking.
Ich koche nicht gern. = I don't like cooking. ~ Verb plus gern is how you like doing something.
Was machst du gern? = What do you like doing? ~ Question word, verb, person.
Ich lese lieber. = I'd rather read. ~ gern, lieber, am liebsten: like, rather, most of all.
Am liebsten bin ich zu Hause. / Ich bin am liebsten zu Hause. = I like being at home best. ~ am liebsten takes the first spot, so ich moves behind the verb.

# koennen | A1 | können
Ich kann heute nicht. = I can't today.
Kannst du mir helfen? = Can you help me? ~ helfen waits at the end. You help to someone: mir.
Kannst du mir mal helfen? = Can you give me a hand? ~ mal makes it light and friendly. People use it all the time.
Ich kann dich nicht hören. = I can't hear you. ~ kann second, hören last, nicht just before it.
Kannst du das noch mal sagen? = Can you say that again? ~ noch mal is once more.

# muessen | A1 | müssen
Ich muss heute arbeiten. / Heute muss ich arbeiten. = I have to work today.
Musst du morgen arbeiten? = Do you have to work tomorrow? ~ Verb first, the other verb last.
Ich muss heute nicht arbeiten. / Heute muss ich nicht arbeiten. = I don't have to work today. ~ muss nicht is don't have to. It never means must not.
Ich musste gestern arbeiten. / Gestern musste ich arbeiten. = I had to work yesterday. ~ The past loses its dots: musste.
Wir müssen los. = We have to go. ~ With a direction word you can drop the verb of going.

# wollen | A1 | wollen
Ich will ins Kino. / Ich will ins Kino gehen. = I want to go to the cinema.
Willst du mit ins Kino? / Willst du mit ins Kino kommen? = Do you want to come along to the cinema? ~ mit alone can mean come along.
Ich will nicht allein ins Kino. / Ich will nicht alleine ins Kino. / Ich will nicht allein ins Kino gehen. = I don't want to go to the cinema alone. ~ nicht cancels allein, so it stands right before it.
Wollen wir was essen? / Wollen wir etwas essen? = Shall we get something to eat? ~ Wollen wir …? is shall we. was is short for etwas.
Ich wollte dich was fragen. / Ich wollte dich etwas fragen. = I wanted to ask you something. ~ The soft way to start a question.

# gibt | A1 | es gibt
Gibt es hier einen Supermarkt? / Gibt's hier einen Supermarkt? = Is there a supermarket here?
Gibt es hier kein WLAN? / Gibt's hier kein WLAN? = Isn't there any wifi here? ~ das WLAN: kein without an ending.
Heute gibt es Pizza. / Heute gibt's Pizza. / Es gibt heute Pizza. = We're having pizza today. ~ es gibt is also what is for dinner. Heute goes first, the verb stays second.
Was gibt's heute zu essen? / Was gibt es heute zu essen? = What's for dinner today? ~ es shrinks to 's.
Was gibt's Neues? / Was gibt es Neues? = What's new? ~ A normal way to say hello to someone you know.

# wo | A1 | Wo ist …?
Wo ist der Bahnhof? = Where is the station?
Wo ist meine Jacke? = Where is my jacket? ~ die Jacke: meine.
Wo sind meine Schuhe? = Where are my shoes? ~ More than one: sind.
Wo warst du gestern? = Where were you yesterday? ~ war plus -st for du.
Weißt du, wo mein Handy ist? = Do you know where my phone is? ~ A question inside a question sends its verb to the end.

# gefallen | A1 | Das gefällt mir
Das gefällt mir. = I like that.
Gefällt dir die Stadt? = Do you like the city? ~ The city does the pleasing. You are the dir.
Die Stadt gefällt mir nicht. / Mir gefällt die Stadt nicht. = I don't like the city. ~ nicht at the end cancels the whole sentence.
Die Schuhe gefallen mir. / Mir gefallen die Schuhe. = I like the shoes. ~ The shoes do the pleasing, so the verb is plural.
Hat dir der Film gefallen? = Did you like the film? ~ Past with hat. gefallen looks the same.

# verstehen | A1 | verstehen
Ich verstehe dich nicht. = I don't understand you.
Verstehst du mich? = Do you understand me? ~ I am the one being understood: mich.
Ich hab das nicht verstanden. = I didn't understand that. ~ Past: hab in second place, verstanden at the end. ver- verbs take no ge-.
Hast du alles verstanden? = Did you understand everything? ~ Verb first.
Ich versteh nur Bahnhof. = It's all Greek to me. ~ Word for word: I only understand station. A favourite.

# gegessen | A1 | schon, noch nicht
Ich hab schon gegessen. = I've already eaten.
Hast du schon gegessen? = Have you eaten yet? ~ schon is already, and yet in a question.
Ich hab noch nichts gegessen. = I haven't eaten anything yet. ~ noch nichts is nothing yet.
Was hast du gegessen? = What did you eat? ~ The same past for have eaten and ate.
Wir haben zusammen gegessen. = We ate together. ~ Everything new goes between haben and gegessen.

# gemacht | A1 | Was machst du?
Was machst du am Wochenende? = What are you doing at the weekend?
Was macht ihr heute Abend? = What are you all doing tonight? ~ ihr is you for several people, with -t.
Was hast du am Wochenende gemacht? = What did you do at the weekend? ~ Same question, past: hast and gemacht around it.
Ich hab nichts gemacht. = I didn't do anything. ~ nichts already says no.
Hast du das selbst gemacht? / Hast du das selber gemacht? = Did you make that yourself? ~ selbst or selber, both are fine.

# kosten | A1 | Was kostet das?
Was kostet das? / Wie viel kostet das? = How much is that?
Was kosten die Schuhe? / Wie viel kosten die Schuhe? = How much are the shoes? ~ Plural shoes, plural verb.
Das ist mir zu teuer. = That's too expensive for me. ~ mir, for me: a small word that sounds very German.
Das hat nur fünf Euro gekostet. = It only cost five euros. ~ Euro stays singular after a number.
Hast du das im Angebot gekauft? = Did you buy it on offer? ~ im Angebot is on offer.

# brauchen | A1 | brauchen
Ich brauche eine Pause. = I need a break.
Brauchst du Hilfe? = Do you need help? ~ No article: any help at all.
Ich brauche keine Hilfe. = I don't need any help. ~ die Hilfe: keine.
Wir brauchen noch Milch. = We still need milk. ~ noch is still, or another.
Ich brauche dringend Urlaub. = I badly need a holiday. ~ dringend is urgently.

# aufstehen | A1 | aufstehen
Ich stehe um sieben auf. = I get up at seven.
Wann stehst du auf? = When do you get up? ~ auf breaks off and waits at the very end.
Ich muss morgen früh aufstehen. / Morgen muss ich früh aufstehen. = I have to get up early tomorrow. ~ After muss the verb is whole again, at the end.
Ich bin heute spät aufgestanden. / Heute bin ich spät aufgestanden. = I got up late today. ~ ge- slips in: auf-ge-standen. Getting up is a change, so bin.
Steh endlich auf! = Get up already! ~ A command to a friend is just the stem.

# anrufen | A1 | anrufen
Ich ruf dich später an. = I'll call you later.
Rufst du mich an? = Will you call me? ~ The present is enough for the future.
Ruf mich morgen an! = Call me tomorrow! ~ Command: just ruf, and an still goes to the end.
Ich hab dich gestern angerufen. = I called you yesterday. ~ an-ge-rufen.
Kannst du mich anrufen? = Can you call me? ~ After kannst it is one word again.

# gehts | A1 | Wie geht's?
Mir geht's gut. / Mir geht es gut. / Es geht mir gut. = I'm fine.
Wie geht's dir? / Wie geht es dir? = How are you? ~ Word for word: how goes it to you.
Mir geht's heute nicht so gut. / Mir geht es heute nicht so gut. = I'm not feeling so good today. ~ nicht so gut is the gentle way.
Wie geht's deiner Mutter? / Wie geht es deiner Mutter? = How is your mother? ~ It goes to her: deiner.
Uns geht's super. / Uns geht es super. = We're doing great. ~ uns, to us.

# kalt | A1 | Mir ist kalt
Heute ist es kalt. / Es ist heute kalt. = It's cold today.
Gestern war es warm. / Es war gestern warm. = It was warm yesterday. ~ ist, war.
Mir ist kalt. = I'm cold. ~ Never ich bin kalt. The cold comes to you.
Ist dir kalt? = Are you cold? ~ dir, with the verb first.
Es regnet schon wieder. = It's raining again. ~ schon wieder is again, with a sigh.

# bruder | A1 | mein, meinen, meinem
Das ist mein Bruder. = That's my brother.
Ich hab keinen Bruder. = I don't have a brother. ~ You have him: keinen.
Ich besuche meinen Bruder. = I'm visiting my brother. ~ He is visited: meinen.
Ich fahre zu meinem Bruder. = I'm going to my brother's. ~ zu always takes the dative: meinem.
Das ist das Auto von meinem Bruder. = That's my brother's car. ~ In speech, von does the job of 's.

# wissen | A1 | wissen
Ich weiß es nicht. / Das weiß ich nicht. / Ich weiß das nicht. = I don't know.
Das weiß ich schon. = I already know that. ~ das first is very normal. The verb stays second.
Woher weißt du das? = How do you know that? ~ German asks where from.
Ich weiß nicht, was das ist. = I don't know what that is. ~ Behind the comma the verb goes last.
Ich hab das nicht gewusst. / Das hab ich nicht gewusst. / Das wusste ich nicht. / Ich wusste das nicht. = I didn't know that. ~ Das wusste ich nicht is just as common.

# schreiben | A1 | Ich schreib dir
Ich schreib dir später. = I'll text you later.
Schreib mir morgen! = Text me tomorrow! ~ You write to someone: mir, dir.
Ich hab dir gestern geschrieben. / Gestern hab ich dir geschrieben. = I texted you yesterday. ~ dir comes before the time.
Warum hast du mir nicht geschrieben? = Why didn't you text me? ~ nicht right before the last verb.
Wem schreibst du? = Who are you texting? ~ wem is to whom.

# wollte | A2 | Ich wollte …
Ich wollte dich gestern anrufen. = I wanted to call you yesterday.
Eigentlich wollte ich früher kommen. / Ich wollte eigentlich früher kommen. = I actually meant to come earlier. ~ eigentlich in front: the plan was different. Verb second, ich third.
Ich wollte nur kurz Hallo sagen. = I just wanted to say hi. ~ nur kurz makes it small.
Was wolltest du mir sagen? = What did you want to tell me? ~ mir, because it is told to me.
Das wollte ich nicht. / Ich wollte das nicht. = I didn't mean to. ~ What you say when you broke something.

# weil | A2 | weil
Ich bleib zu Hause, weil ich krank bin. = I'm staying home because I'm ill.
Ich bleib zu Hause, weil es regnet. = I'm staying home because it's raining. ~ After weil the verb goes last.
Ich bleib zu Hause, weil ich arbeiten muss. = I'm staying home because I have to work. ~ Two verbs: the one that changes, muss, goes very last.
Ich bin zu Hause geblieben, weil ich müde war. = I stayed home because I was tired. ~ bleiben makes its past with bin.
Warum bist du nicht gekommen? = Why didn't you come? ~ kommen takes bist.

# wenn | A2 | wenn
Wenn du willst, komm ich mit. / Wenn du willst, komme ich mit. = If you like, I'll come along.
Wenn du Zeit hast, ruf mich an. = If you have time, call me. ~ The wenn part is slot one, so the next verb follows straight after the comma.
Ruf mich an, wenn du da bist. = Call me when you're there. ~ The same two parts, the other way round.
Sag Bescheid, wenn du fertig bist. / Sag mir Bescheid, wenn du fertig bist. = Let me know when you're done. ~ Bescheid sagen is let someone know.
Wenn es regnet, bleiben wir zu Hause. / Wenn's regnet, bleiben wir zu Hause. = If it rains, we'll stay home. ~ regnet, bleiben: two verbs touch at the comma.

# dass | A2 | dass
Ich glaube, er kommt nicht. / Ich glaub, er kommt nicht. = I don't think he's coming.
Ich glaube, dass er nicht kommt. = I think that he isn't coming. ~ With dass the verb goes last. Without it, normal order.
Ich hoffe, dass es dir gut geht. = I hope you're well. ~ es dir gut geht: verb last.
Ich wusste nicht, dass du hier bist. = I didn't know you were here. ~ German keeps the present for what is still true.
Schön, dass du da bist. = Good to have you here. ~ Schön, dass … works for anything nice.

# ob | A2 | ob
Weißt du, ob er kommt? = Do you know if he's coming?
Ich weiß nicht, ob ich Zeit hab. = I don't know if I have time. ~ ob is if in the sense of whether.
Ich weiß nicht, wann er kommt. = I don't know when he's coming. ~ With a question word there is no ob.
Frag ihn, ob er mitkommen will. = Ask him if he wants to come along. ~ will goes last, behind mitkommen.
Ich frag mich, ob das stimmt. = I wonder if that's true. ~ Word for word: I ask myself.

# freuen | A2 | sich freuen
Ich freu mich auf das Wochenende. / Ich freu mich aufs Wochenende. = I'm looking forward to the weekend.
Freust du dich auf den Urlaub? = Are you looking forward to the holiday? ~ auf looks ahead: den Urlaub.
Worauf freust du dich? / Auf was freust du dich? = What are you looking forward to? ~ wo(r) plus auf asks about a thing.
Ich hab mich über dein Geschenk gefreut. = I was happy about your present. ~ über looks at something you already have.
Ich freu mich, dich zu sehen. = I'm happy to see you. ~ Comma, then zu plus the verb at the end.

# vergessen | A2 | vergessen
Ich hab meinen Schlüssel vergessen. = I forgot my key.
Hast du was vergessen? / Hast du etwas vergessen? = Did you forget something? ~ was is short for etwas.
Vergiss deinen Schlüssel nicht! = Don't forget your key! ~ e turns into i in the command: vergiss.
Ich hab vergessen, dich anzurufen. = I forgot to call you. ~ zu slips inside: an-zu-rufen.
Das vergesse ich nie. / Das vergess ich nie. = I'll never forget that. ~ das first for weight.

# warten | A2 | warten auf
Ich warte auf den Bus. = I'm waiting for the bus.
Auf wen wartest du? = Who are you waiting for? ~ For a person: auf wen. For a thing: worauf.
Warte mal kurz! / Wart mal kurz! = Hang on a second! ~ mal and kurz turn an order into a request.
Ich hab eine Stunde auf dich gewartet. = I waited an hour for you. ~ auf dich stands just before gewartet.
Du musst nicht auf mich warten. = You don't have to wait for me. ~ muss nicht again: don't have to.

# lust | A2 | Lust haben
Ich hab Lust auf Pizza. = I feel like pizza.
Worauf hast du Lust? / Auf was hast du Lust? = What do you feel like? ~ worauf for a thing.
Ich hab keine Lust zu kochen. = I don't feel like cooking. ~ For an action: zu plus verb.
Hast du Lust, was zu essen? / Hast du Lust, etwas zu essen? = Do you feel like eating something? ~ The usual way to suggest something.
Hättest du Lust mitzukommen? / Hättest du Lust, mitzukommen? = Would you like to come along? ~ hättest is softer than hast. mit-zu-kommen.

# wuerde | A2 | würde, hätte
Ich würde gern mitkommen. / Ich würde gerne mitkommen. = I'd like to come along.
Würdest du mir helfen? = Would you help me? ~ würdest first, helfen last.
Das würde ich nicht machen. / Ich würde das nicht machen. = I wouldn't do that. ~ Good for advice.
Was würdest du machen? / Was würdest du tun? = What would you do? ~ Ask for advice.
Ich hätte gern noch einen Kaffee. / Ich hätte gerne noch einen Kaffee. = I'd like another coffee. ~ haben has its own form: hätte. noch einen is another one.

# besser | A2 | besser
Du sprichst gut Deutsch. = You speak good German.
Du sprichst besser Deutsch als ich. = You speak better German than I do. ~ Comparing always takes als.
Mein Deutsch wird langsam besser. = My German is slowly getting better. ~ wird is becomes, gets.
Heute geht's mir schon besser. / Heute geht es mir schon besser. / Mir geht's heute schon besser. = I'm already feeling better today. ~ Heute first, so geht's comes second.
Das ist das beste Eis der Stadt. = That's the best ice cream in town. ~ gut, besser, das beste.

# passiert | A2 | passieren
Was ist passiert? = What happened?
Es ist nichts passiert. / Nichts ist passiert. = Nothing happened. ~ passieren takes ist.
Wann ist das passiert? = When did that happen? ~ The person or thing always follows the verb in a question.
Mir ist was Blödes passiert. / Mir ist etwas Blödes passiert. = Something stupid happened to me. ~ After was, the adjective gets a capital and -es.
Was passiert, wenn ich hier drücke? = What happens if I press here? ~ drücke goes last after wenn.

# fahren | A2 | fahren
Ich fahre mit dem Zug nach Hamburg. = I'm taking the train to Hamburg.
Ich bin mit dem Zug nach Hamburg gefahren. = I took the train to Hamburg. ~ Movement from A to B takes bin.
Fährst du mit dem Auto? = Are you going by car? ~ a turns into ä for du and er.
Wir fahren am Freitag ans Meer. / Am Freitag fahren wir ans Meer. = We're going to the sea on Friday. ~ Time before place. an das is ans.
Wie lange fährt man nach Hamburg? = How long does it take to get to Hamburg? ~ man is you, people in general.

# kennen | A2 | kennen
Kennst du den Film schon? = Do you know the film already?
Ich kenne hier niemanden. / Ich kenn hier niemanden. = I don't know anyone here. ~ kennen for people and things, wissen for facts.
Woher kennt ihr euch? = How do you know each other? ~ euch is each other here.
Wir kennen uns seit der Schule. = We've known each other since school. ~ Still true, so present plus seit.
Wir haben uns auf einer Party kennengelernt. = We met at a party. ~ Meeting for the first time is kennenlernen.

# mehr | A2 | noch, schon, nicht mehr
Bist du schon fertig? = Are you done yet?
Ich bin noch nicht fertig. = I'm not done yet. ~ schon asks, noch nicht answers.
Ist noch Kaffee da? = Is there any coffee left? ~ noch … da is still there, so left.
Es ist kein Kaffee mehr da. = There's no coffee left. ~ The opposite of noch is kein … mehr.
Ich wohne nicht mehr dort. / Ich wohn nicht mehr dort. = I don't live there any more. ~ nicht mehr for verbs, kein … mehr for nouns.

# leid | A2 | Tut mir leid
Tut mir leid, ich hab's vergessen. / Tut mir leid, ich hab es vergessen. = Sorry, I forgot.
Das tut mir echt leid. = I'm really sorry about that. ~ echt is really, the way people say it.
Tut mir leid, dass ich zu spät komme. = Sorry I'm late. ~ In German you come too late.
Du musst dich nicht entschuldigen. = You don't have to apologise. ~ sich entschuldigen, to apologise.
Kein Problem, ist nicht schlimm. = No problem, it's not a big deal. ~ The das in front of ist is simply dropped.

# duerfen | A2 | dürfen
Darf ich dich was fragen? / Darf ich dich etwas fragen? = Can I ask you something?
Darf man hier rauchen? = Are you allowed to smoke here? ~ man for people in general.
Hier darf man nicht rauchen. / Man darf hier nicht rauchen. = You're not allowed to smoke here. ~ darf nicht is must not.
Als Kind durfte ich das nicht. = I wasn't allowed to do that as a child. ~ The past loses its dots: durfte.
Du darfst das niemandem sagen. = You mustn't tell anyone. ~ To nobody: niemandem.

# sollen | A2 | sollen
Soll ich dir helfen? = Shall I help you?
Was soll ich machen? / Was soll ich tun? = What should I do? ~ soll: what somebody else wants or thinks right.
Der Film soll gut sein. = The film is supposed to be good. ~ soll also means people say so.
Du solltest mehr schlafen. = You should sleep more. ~ solltest for friendly advice.
Ich soll dich von Lena grüßen. = Lena says hi. ~ Word for word: I am supposed to greet you from Lena.

# legen | A2 | legen, liegen, stellen, stehen
Leg das Buch auf den Tisch. / Leg das Buch auf den Tisch! = Put the book on the table.
Das Buch liegt auf dem Tisch. = The book is on the table. ~ Moving there: den. Being there: dem.
Stell die Milch in den Kühlschrank. / Stell die Milch in den Kühlschrank! = Put the milk in the fridge. ~ Things that stand upright are gestellt.
Die Milch steht im Kühlschrank. = The milk is in the fridge. ~ in dem is im.
Wo hast du den Schlüssel hingelegt? = Where did you put the key? ~ hin: towards somewhere.

# als | A2 | als, früher
Als ich klein war, hatten wir einen Hund. = When I was little, we had a dog.
Als ich nach Hause kam, war niemand da. = When I got home, nobody was there. ~ als for one time in the past. The verbs meet at the comma.
Wie alt warst du, als ihr umgezogen seid? = How old were you when you moved? ~ umziehen takes seid. It goes last.
Früher hab ich viel gelesen. / Ich hab früher viel gelesen. = I used to read a lot. ~ früher does the work of used to.
Früher war alles besser. = Everything was better in the old days. ~ A classic. People say it half joking.

# mitbringen | A2 | mitbringen
Kannst du mir was mitbringen? / Kannst du mir etwas mitbringen? = Can you bring me something?
Bringst du Brot mit? = Will you bring some bread? ~ mit waits at the end.
Soll ich was mitbringen? / Soll ich etwas mitbringen? = Shall I bring anything? ~ What you ask when you are invited.
Ich hab dir was mitgebracht. / Ich hab dir etwas mitgebracht. = I brought you something. ~ mit-ge-bracht, from bringen.
Ich bring dich zum Bahnhof. = I'll take you to the station. ~ bringen is also take someone somewhere.

# jemand | A2 | jemand, niemand
Da ist jemand an der Tür. = There's someone at the door.
Ist da jemand? = Is anyone there? ~ jemand is someone and anyone.
Da ist niemand. = There's nobody there. ~ niemand already says no.
Ich hab jemanden kennengelernt. = I've met someone. ~ jemand takes -en when you meet or see them.
Ich kenne jemanden, der dir helfen kann. / Ich kenn jemanden, der dir helfen kann. = I know someone who can help you. ~ der does the helping, so it is der. The verb goes last.

# finden | A2 | Wie findest du das?
Ich finde das gut. / Ich find das gut. / Das finde ich gut. / Das find ich gut. = I think that's good.
Wie findest du das? = What do you think of it? ~ German asks how, not what.
Ich find den Film langweilig. / Ich finde den Film langweilig. = I think the film is boring. ~ You find him so: den Film.
Ich finde, du hast recht. = I think you're right. ~ You have right in German.
Ich finde meine Brille nicht. / Ich find meine Brille nicht. = I can't find my glasses. ~ German doesn't need can here.

# nie | A2 | noch nie, schon mal
Ich war noch nie in Wien. = I've never been to Vienna.
Warst du schon mal in Wien? = Have you ever been to Vienna? ~ schon mal is ever. noch nie is never.
Ich war schon oft in Wien. = I've often been to Vienna. ~ schon oft, often already.
So was hab ich noch nie gegessen. / Ich hab so was noch nie gegessen. = I've never eaten anything like that. ~ so was is such a thing.
Nächstes Jahr fahren wir endlich hin. = Next year we're finally going there. ~ hin is there, with movement.

# obwohl | B1 | obwohl, trotzdem
Ich geh raus, obwohl es regnet. = I'm going out even though it's raining.
Es regnet, aber ich geh trotzdem raus. = It's raining, but I'm going out anyway. ~ trotzdem is a normal word in the middle. No verb at the end.
Obwohl ich müde war, konnte ich nicht schlafen. = Although I was tired, I couldn't sleep. ~ war, konnte: the verbs meet at the comma.
Er hat nichts gesagt, obwohl er es wusste. / Er hat nichts gesagt, obwohl er's wusste. = He said nothing even though he knew. ~ wusste goes last.
Ich mag ihn trotzdem. = I like him anyway. ~ One word, a whole although.

# haette | B1 | hätte … sollen
Ich hätte dich anrufen sollen. = I should have called you.
Du hättest was sagen sollen. / Du hättest etwas sagen sollen. = You should have said something. ~ hätte second, then verb plus sollen, both as they are in the dictionary.
Du hättest mich fragen können. = You could have asked me. ~ Swap sollen for können.
Das hätte ich nicht gedacht. = I wouldn't have thought that. ~ One verb only: hätte plus gedacht.
Wenn ich das gewusst hätte, wäre ich gekommen. = If I had known that, I would have come. ~ hätte, wäre meet at the comma.
An deiner Stelle würde ich warten. = If I were you, I'd wait. ~ Word for word: in your place.

# der_typ | B1 | der, den, dem
Das ist der Typ, der nebenan wohnt. = That's the guy who lives next door.
Das ist der Typ, den ich gestern getroffen hab. = That's the guy I met yesterday. ~ He is met: den. You can never leave it out.
Das ist der Typ, dem das Café gehört. = That's the guy who owns the café. ~ It belongs to him: dem.
Das ist die Frau, mit der ich arbeite. = That's the woman I work with. ~ mit moves to the front of the clause, and die turns into der.
Das ist das Beste, was mir passiert ist. = That's the best thing that has happened to me. ~ After das Beste, alles, nichts comes was.

# umzu | B1 | um … zu
Ich lerne Deutsch, um Kafka zu lesen. = I'm learning German to read Kafka.
Ich bin hier, um dir zu helfen. = I'm here to help you. ~ um opens, zu plus verb closes.
Er ist gegangen, ohne was zu sagen. / Er ist gegangen, ohne etwas zu sagen. = He left without saying anything. ~ ohne … zu is without …ing.
Statt zu lernen, hab ich geschlafen. = Instead of studying, I slept. ~ Slot one is the whole statt part.
Ich lerne Deutsch, damit ich euch verstehe. = I'm learning German so that I can understand you all. ~ damit takes a person and sends the verb to the end.

# werden | B1 | werden
Es wird langsam dunkel. = It's slowly getting dark.
Mir wird schlecht. = I'm starting to feel sick. ~ mir, as in mir ist kalt.
Das Haus wird gerade gebaut. = The house is being built right now. ~ werden plus gebaut: something is done to it.
Das Haus wurde 1920 gebaut. = The house was built in 1920. ~ Past: wurde.
Das wird schon. = It'll be fine. ~ Three words that comfort half of Germany.

# lassen | B1 | lassen
Lass mich in Ruhe! = Leave me alone!
Lass uns was essen. / Lass uns etwas essen. / Lass uns was essen! = Let's eat something. ~ lass uns is let's.
Ich lass mir die Haare schneiden. / Ich lasse mir die Haare schneiden. = I'm getting my hair cut. ~ Someone else does it: lassen. For myself: mir.
Ich hab mein Handy im Auto gelassen. = I left my phone in the car. ~ On its own, lassen is leave.
Das lässt sich nicht ändern. = That can't be changed. ~ lässt sich is can be.

# gewoehnen | B1 | sich gewöhnen an
Ich hab mich an die Kälte gewöhnt. = I've got used to the cold.
Man gewöhnt sich an alles. = You get used to everything. ~ man goes with sich.
Daran muss ich mich erst gewöhnen. / Ich muss mich erst daran gewöhnen. = I'll have to get used to that first. ~ da(r) plus an points back to it.
Hast du dich schon an den neuen Job gewöhnt? = Have you got used to the new job yet? ~ an den: a direction in the mind.
Ich bin das nicht gewohnt. = I'm not used to that. ~ gewohnt without dots, with bin.

# scheinen | B1 | scheint, als ob
Er scheint nett zu sein. = He seems to be nice.
Es scheint zu funktionieren. = It seems to work. ~ scheint … zu.
Anscheinend hat er's vergessen. / Anscheinend hat er es vergessen. = Apparently he forgot. ~ One word in slot one does the same job.
Er tut so, als ob er schläft. / Er tut so, als ob er schlafen würde. = He's pretending to be asleep. ~ so tun, als ob is pretend.
Es sieht so aus, als würde es regnen. = It looks like it's going to rain. ~ als without ob: the verb follows at once.

# bescheid | B1 | Bescheid
Sag mir Bescheid, wenn du da bist. / Sag Bescheid, wenn du da bist. = Let me know when you're there.
Ich geb dir morgen Bescheid. / Ich sag dir morgen Bescheid. = I'll let you know tomorrow. ~ Bescheid sagen and Bescheid geben are the same.
Hast du ihm schon Bescheid gesagt? = Have you told him yet? ~ To him: ihm.
Wissen alle Bescheid? = Does everyone know? ~ Bescheid wissen is be in the know.
Ich hätte dir früher Bescheid sagen sollen. = I should have let you know earlier. ~ hätte … sollen around it.

# reden | B1 | reden über
Worüber redet ihr? / Über was redet ihr? = What are you talking about?
Wir haben über dich geredet. = We were talking about you. ~ For a person: über dich.
Können wir darüber reden? = Can we talk about it? ~ For a thing: darüber.
Er redet nie darüber, was passiert ist. = He never talks about what happened. ~ darüber announces the whole clause.
Lass uns morgen darüber reden. / Lass uns morgen darüber reden! = Let's talk about it tomorrow. ~ Time comes first.

# erinnern | B1 | sich erinnern an
Erinnerst du dich an den Sommer? = Do you remember the summer?
Ich kann mich nicht daran erinnern. / Daran kann ich mich nicht erinnern. = I can't remember it. ~ mich comes straight after the verb.
Das erinnert mich an früher. = That reminds me of the old days. ~ Without sich it is remind.
Erinner mich bitte daran! / Erinnere mich bitte daran! = Please remind me of it! ~ An order: erinner mich.
Ich erinnere mich, dass es geschneit hat. / Ich erinner mich, dass es geschneit hat. = I remember that it snowed. ~ hat goes last.

# hoeflich | B1 | Höflich fragen
Könnten Sie mir bitte helfen? = Could you help me, please?
Könnten Sie das bitte wiederholen? = Could you repeat that, please? ~ könnten is softer than können.
Könnten Sie mir sagen, wo das Bad ist? = Could you tell me where the bathroom is? ~ ist goes last in the inner question.
Dürfte ich Sie kurz stören? = May I disturb you for a moment? ~ dürfte is the politest may I.
Ich hätte da mal eine Frage. = I have a quick question. ~ hätte, da, mal: three small cushions.

# kommt | B1 | Es kommt drauf an
Das kommt drauf an. / Das kommt darauf an. / Es kommt drauf an. / Es kommt darauf an. = That depends.
Es kommt drauf an, wie viel es kostet. / Es kommt darauf an, wie viel es kostet. / Das kommt drauf an, wie viel es kostet. = It depends how much it costs. ~ Verb last after wie viel.
Das kommt mir komisch vor. / Mir kommt das komisch vor. = That seems strange to me. ~ vorkommen: to seem to someone.
Wie kommst du darauf? / Wie kommst du drauf? = What makes you think that? ~ Word for word: how do you come onto that.
Das kommt nicht in Frage. / Das kommt nicht infrage. = That's out of the question. ~ A firm no.

# jedesto | B1 | je … desto
Je länger ich warte, desto nervöser werde ich. / Je länger ich warte, desto nervöser werd ich. = The longer I wait, the more nervous I get.
Je mehr ich lese, desto mehr verstehe ich. = The more I read, the more I understand. ~ After je the verb goes last, after desto it comes straight behind.
Je früher, desto besser. = The earlier, the better. ~ It works without any verb.
Je öfter du es sagst, desto leichter wird es. / Je öfter du es sagst, desto leichter wird's. = The more often you say it, the easier it gets. ~ desto leichter, then the verb.

# nachdem | B1 | bevor, nachdem, seit
Bevor du gehst, muss ich dir was sagen. / Bevor du gehst, muss ich dir etwas sagen. = Before you go, I have to tell you something.
Nachdem wir gegessen hatten, gingen wir spazieren. = After we had eaten, we went for a walk. ~ The earlier step takes hatten.
Als ich ankam, war der Zug schon weg. = When I arrived, the train was already gone. ~ als for one moment in the past.
Seit ich hier wohne, schlafe ich besser. / Seitdem ich hier wohne, schlafe ich besser. = I've slept better since I've lived here. ~ Still true: both verbs in the present.
Bleib hier, bis ich zurück bin. / Bleib hier, bis ich zurück bin! = Stay here until I'm back. ~ bis sends bin to the end.

# erzaehlen | B2 | Erzählen wie im Buch
Er öffnete die Tür und trat ein. = He opened the door and went in.
Er blieb stehen und sah sie an. = He stopped and looked at her. ~ Books tell stories in the simple past. blieb from bleiben, sah from sehen.
Niemand sagte ein Wort. = Nobody said a word. ~ sagte: regular verbs just add -te.
Als er aufwachte, lag er auf dem Boden. = When he woke up, he was lying on the floor. ~ lag from liegen. The verbs meet at the comma.
Es war einmal ein König, der hatte drei Töchter. = Once upon a time there was a king who had three daughters. ~ Fairy tales keep hatte in second place.

# sei | B2 | Er sagt, er sei …
Er sagt, er habe keine Zeit. = He says he has no time.
Sie sagte, sie sei krank. = She said she was ill. ~ sei and habe report what someone else said. The news and Kafka are full of them.
Er fragte, ob sie ihn verstehe. = He asked whether she understood him. ~ er versteht becomes er verstehe: the t is gone.
Man sagt, er sei sehr reich gewesen. = They say he was very rich. ~ Past: sei plus gewesen.
Er behauptet, das nie gesagt zu haben. = He claims never to have said that. ~ gesagt zu haben: to have said.

# alsob | B2 | als wäre, als hätte
Er tat, als hätte er nichts gehört. = He acted as if he had heard nothing.
Sie sah mich an, als wäre ich verrückt. = She looked at me as if I were mad. ~ After this als the verb comes at once.
Es war, als wäre die Zeit stehen geblieben. / Es war, als wäre die Zeit stehengeblieben. = It was as if time had stopped. ~ bleiben takes wäre.
Er lief, als ginge es um sein Leben. = He ran as if his life depended on it. ~ ginge from gehen. es geht um is it is about.
Er sprach, als ob er alles wüsste. = He spoke as if he knew everything. ~ With ob the verb goes last: wüsste.

# kaum | B2 | kaum
Ich konnte es kaum glauben. = I could hardly believe it.
Kaum jemand hat es bemerkt. = Hardly anyone noticed. ~ kaum jemand is hardly anyone.
Er hatte kaum Zeit, sich umzusehen. = He hardly had time to look around. ~ um-zu-sehen.
Kaum war ich eingeschlafen, klingelte das Telefon. = I had only just fallen asleep when the phone rang. ~ kaum in slot one: no sooner … than.
Man konnte sie kaum verstehen. = You could hardly understand her. ~ kaum sits where nicht would.

# genitiv | B2 | des, der
Trotz des Regens gingen wir weiter. = Despite the rain we walked on.
Während des Essens sprach niemand. = Nobody spoke during the meal. ~ der and das become des, and the noun gets -s.
Am Ende des Tages war er müde. = At the end of the day he was tired. ~ des Tages: short nouns like -es.
Das Zimmer seiner Schwester lag nebenan. = His sister's room was next door. ~ die becomes der, so seine becomes seiner. The noun stays.
Wegen des Wetters blieben alle zu Hause. = Everyone stayed home because of the weather. ~ In speech you will also hear wegen dem Wetter.

# ohnedass | B2 | ohne dass, bis, als zu
Er ging, ohne dass es jemand bemerkte. = He left without anyone noticing.
Es dauerte lange, bis er es verstand. = It took him a long time to understand it. ~ Word for word: it lasted long until.
Er war zu müde, um noch zu sprechen. = He was too tired to speak any more. ~ zu … um … zu.
Ihm blieb nichts anderes übrig, als zu warten. / Es blieb ihm nichts anderes übrig, als zu warten. = He had no choice but to wait. ~ Nothing else was left to him: ihm.
Er konnte nicht anders, als zu lachen. = He couldn't help laughing. ~ nicht anders können, als zu.

# paare | B2 | Doppelte Verbindungen
Er kann weder kochen noch putzen. = He can neither cook nor clean.
Sie ist nicht nur klug, sondern auch witzig. = She's not only clever but also funny. ~ nicht nur calls for sondern auch.
Entweder du kommst mit, oder du bleibst hier. / Entweder kommst du mit, oder du bleibst hier. = Either you come along or you stay here. ~ After entweder both orders are fine.
Einerseits will ich gehen, andererseits hab ich Angst. = On the one hand I want to go, on the other hand I'm scared. ~ Each half counts as slot one.
Ich mag sowohl den Winter als auch den Sommer. = I like both winter and summer. ~ sowohl … als auch, a tidy both.

# partizip | C1 | Adjektive aus Verben
Der schlafende Hund bewegte sich nicht. = The sleeping dog did not move.
Die geschlossene Tür machte ihn nervös. = The closed door made him nervous. ~ -end for what is doing it, the past form for what was done to it.
Zitternd stand er am Fenster. = Trembling, he stood at the window. ~ -end can also describe how.
Die am Tisch sitzenden Männer schwiegen. = The men sitting at the table were silent. ~ Everything between die and Männer is one long adjective. Kafka loves this.
Das von ihm geschriebene Buch kennt niemand. = Nobody knows the book he wrote. ~ das … Buch, with von ihm geschriebene packed inside.
`;

const REAL_TEXT = `
bock | A1 | Ich habe keine Lust. | Kein Bock. | I don't feel like it. | Bock is a word among friends. Hast du Bock? is do you fancy it?
ahnung | A1 | Das weiß ich nicht. | Keine Ahnung. | No idea. | You will hear it ten times a day. In texts it is ka.
passt | A1 | Das ist in Ordnung für mich. | Passt. | That works for me. | One word for fine, agreed, no worries.
na | A1 | Hallo, wie geht es dir? | Na, wie geht's? | Hey, how's it going? | Na? on its own is a whole greeting. You can answer: Na?
hab | A1 | Ich habe es nicht. | Ich hab's nicht. | I don't have it. | In speech ich drops its -e and es shrinks to 's.
nee | A1 | Nein, danke. | Nee, danke. | No thanks. | nee is nein between friends. In the north also nö.
genau | A1 | Ja, das ist richtig. | Ja, genau. | Yes, exactly. | People say genau all the time, often just to show they are listening.
was | A1 | Möchtest du etwas trinken? | Willst du was trinken? | Do you want something to drink? | etwas becomes was. Between friends willst is not rude.
echt | A1 | Ist das wahr? | Echt jetzt? | Seriously? | echt is real. Echt? alone is really?
bis | A1 | Auf Wiedersehen, bis morgen. | Tschüss, bis morgen! | Bye, see you tomorrow! | Auf Wiedersehen is for shops, offices and strangers.
los | A1 | Wir müssen jetzt gehen. | Wir müssen los. | We have to go. | los is off, away. No verb of going needed.
mal | A1 | Zeige mir das, bitte. | Zeig mal! | Show me! | mal turns an order into something friendly.
quatsch | A2 | Das ist nicht richtig. | So ein Quatsch! | What nonsense! | Quatsch is nonsense, and not really rude. Quatsch! alone works too.
doch | A2 | Natürlich habe ich das gemacht. | Doch, hab ich! | Yes, I did! | doch says yes against a no: Du hast es vergessen! Doch, hab ich gemacht.
komm | A2 | Bitte komm mit uns mit. | Komm doch mit! | Why don't you come along! | doch makes it an invitation instead of an order.
eh | A2 | Das ist sowieso egal. | Ist eh egal. | It doesn't matter anyway. | eh is anyway. The das at the front is dropped.
halt | A2 | So ist es nun einmal. | Ist halt so. | It is what it is. | halt is a shrug. In the south also eben.
wolltest | A2 | Wie war dein Name, bitte? | Wie heißt du noch mal? | What was your name again? | noch mal in a question means again, I forgot. No need to be embarrassed.
ach | A2 | Ich verstehe. | Ach so! | Oh, I see! | The sound of something falling into place. One of the most used phrases there is.
laeuft | A2 | Es geht mir gut, alles klappt. | Läuft bei mir. | Things are going well. | läuft, it runs: all good.
viel | A2 | Ich habe sehr viel zu tun. | Ich hab voll viel zu tun. | I've got loads to do. | voll is totally: voll gut, voll müde.
lecker | A2 | Das Essen schmeckt sehr gut. | Boah, ist das lecker! | Wow, this is tasty! | Boah is wow. The verb jumps in front when you exclaim.
nerven | A2 | Das ist sehr ärgerlich. | Das nervt. | That's annoying. | nerven is get on someone's nerves. Du nervst! is you're annoying.
fertig | A2 | Ich bin sehr müde. | Ich bin total fertig. | I'm exhausted. | fertig is finished, for tasks and for people.
moment | A2 | Bitte warte einen Moment. | Warte mal kurz. | Hang on a second. | mal and kurz make it light.
ruhig | A2 | Du darfst gern Platz nehmen. | Setz dich ruhig. | Go ahead, have a seat. | ruhig in a command is feel free, not quietly.
gerade | A2 | Ich koche in diesem Moment. | Ich bin gerade am Kochen. | I'm just cooking. | am plus a verb is German's -ing. You hear it everywhere, and hardly see it in textbooks.
nen | A2 | Ich brauche einen Kaffee. | Ich brauch nen Kaffee. | I need a coffee. | einen shrinks to nen, eine to ne, ein to n.
sone | A2 | Ich hätte gern eine solche Jacke. | So ne Jacke will ich auch. | I want a jacket like that too. | so ne, so ein: such a.
denn | A2 | Was machst du da? | Was machst du denn da? | What are you up to? | denn makes a question sound interested instead of like an interview.
schonmal | A2 | Hast du jemals Sushi gegessen? | Hast du schon mal Sushi gegessen? | Have you ever had sushi? | jemals is rare in speech. schon mal is the normal ever.
geil | A2 | Das ist wunderbar. | Wie geil ist das denn! | How cool is that! | geil is strong and young. Fine with friends, not with your landlady.
schade | A2 | Es ist traurig, dass du nicht kommst. | Schade, dass du nicht kommst. | Shame you're not coming. | Schade! alone is what a pity!
wehe | B1 | Bitte sage es nicht den anderen. | Aber sag's keinem, ja? | But don't tell anyone, okay? | keinem for niemandem, and ja? at the end asks for a nod.
eigentlich | B1 | Ich möchte es, aber ich zögere. | Eigentlich schon, aber … | I do, sort of, but … | A very German half yes.
stress | B1 | Reg dich bitte nicht auf. | Mach dir keinen Stress. | Don't stress about it. | You make yourself no stress: dir.
gucken | B1 | Lass uns einen Film ansehen. | Lass mal nen Film gucken. | Let's watch a film. | gucken for sehen. In the north it sounds like kucken.
kriegen | B1 | Ich habe ein Paket bekommen. | Ich hab ein Paket gekriegt. | I got a parcel. | kriegen is the everyday bekommen.
hin | B1 | Wie erreichst du das? | Wie kriegst du das hin? | How do you manage that? | hinkriegen is get something done, make it work.
schaffen | B1 | Ich habe nicht genug Zeit dafür. | Das schaff ich heute nicht mehr. | I won't manage that today. | schaffen is manage. nicht mehr: the day is too short.
wegen | B1 | Wegen des Wetters bleiben wir hier. | Wegen dem Wetter bleiben wir hier. | We're staying here because of the weather. | Books write wegen des Wetters. In speech the dative is normal.
weilhaupt | B1 | Ich gehe nicht mit, denn ich bin müde. | Ich komm nicht mit, bin zu müde. | I'm not coming, I'm too tired. | Spoken German often just drops the connector and the ich.
einfach | B1 | Es wäre am besten, wenn du sie fragst. | Frag sie doch einfach. | Just ask her. | doch einfach: it is easier than you think.
keineahnung | B1 | Ich habe keine Kenntnisse davon. | Davon hab ich keinen Plan. | I have no clue about that. | keinen Plan is keine Ahnung with a wink.
sache | B1 | Das geht dich nichts an. | Das ist doch meine Sache. | That's my business. | doch here is a mild protest: you should know that.
kopf | B1 | Sei nicht traurig. | Kopf hoch! | Chin up! | Head up. You say it, you text it, you mean it.
drauf | B1 | Er hat heute schlechte Laune. | Der ist heute schlecht drauf. | He's in a bad mood today. | der for er is normal among friends. gut drauf is in a good mood.
klar | B1 | Selbstverständlich helfe ich dir. | Klar helf ich dir. | Of course I'll help you. | klar takes slot one, so the verb comes straight after.
ma | B1 | Wir werden sehen. | Mal gucken. | We'll see. | Often a friendly no. Mal sehen works the same way.
egal | B1 | Es ist mir gleichgültig. | Ist mir egal. | I don't care. | Harmless about pizza, harsh about people. Ist mir wurst is the funny version.
sparen | B1 | Diesen Kommentar brauchst du nicht zu machen. | Das kannst du dir sparen. | You can save your breath. | sich etwas sparen is spare oneself something.
muede | B1 | Ich habe letzte Nacht nicht geschlafen. | Ich hab kein Auge zugemacht. | I didn't sleep a wink. | I didn't close an eye.
irgendwie | B2 | Ich kann es nicht genau erklären, aber es ist seltsam. | Das ist irgendwie komisch. | That's kind of weird. | irgendwie is the German kind of, sort of.
versteckt | B2 | Du hättest mich informieren müssen. | Hättest ja mal was sagen können. | You could have said something, you know. | ja mal softens a complaint, and du is simply gone.
sowas | B2 | Das ist mir noch nie zuvor geschehen. | So was ist mir echt noch nie passiert. | Nothing like that has ever happened to me. | geschehen is for books, passieren is for life.
gegend | B2 | Er spricht ohne Pause. | Der redet ohne Punkt und Komma. | He never stops talking. | Without full stop and comma. Exactly what it sounds like.
faden | B2 | Ich habe vergessen, was ich sagen wollte. | Jetzt hab ich den Faden verloren. | Now I've lost my train of thought. | Lost the thread. Works in a chat and in a meeting.
`;

const REPLY_TEXT = `
# weekend | A1 | A friend on Monday
> Na, wie war dein Wochenende? = So, how was your weekend?
+ Schön, ich war viel draußen. = Nice, I was outside a lot.
- Ja, gern. Um acht? = Yes, I'd love to. At eight? ~ That answers an invitation. The question was how it was.
- Am Samstag und am Sonntag. = On Saturday and Sunday. ~ wie asks how, not when.

# drink | A1 | You are visiting someone
> Willst du was trinken? = Do you want something to drink?
+ Ein Wasser wär super, danke. = A water would be great, thanks.
- Danke, ich hab schon gegessen. = Thanks, I've already eaten. ~ trinken is drink. That would answer Willst du was essen?
- Ja, ich trinke. = Yes, I drink. ~ The words are right, but it sounds like a confession. Say what you would like.

# where | A1 | On the phone
> Hey, wo bist du gerade? = Hey, where are you right now?
+ Noch zu Hause, ich geh gleich los. = Still at home, I'm leaving in a minute.
- Ich komme aus Berlin. = I'm from Berlin. ~ That answers woher. wo asks where you are.
- So gegen sieben. = Around seven. ~ That is a time. wo asks for a place.

# hungry | A1 | At noon
> Hast du schon gegessen? = Have you eaten yet?
+ Nee, noch nicht. Du? = No, not yet. You?
- Ja, ich esse gern Pizza. = Yes, I like eating pizza. ~ gegessen is past: did you eat already.
- Nein, ich hab keinen Durst. = No, I'm not thirsty. ~ That is about drinking.

# time | A1 | Making plans
> Wann hast du morgen Zeit? = When do you have time tomorrow?
+ Ab fünf hab ich frei. = I'm free from five.
- Es ist halb fünf. = It's half past four. ~ That is the time now. wann hast du Zeit asks when you are free.
- Ich hatte gestern Zeit. = I had time yesterday. ~ morgen is tomorrow. gestern is yesterday.

# checkout | A1 | At the supermarket
> Brauchen Sie eine Tüte? = Do you need a bag?
+ Nein, danke, ich hab eine dabei. = No thanks, I have one with me.
- Mit Karte, bitte. = By card, please. ~ That comes next. First they ask about the bag.
- Ja, ich brauche Milch. = Yes, I need milk. ~ eine Tüte is a bag.

# card | A1 | At the till
> Zahlen Sie bar oder mit Karte? = Are you paying cash or by card?
+ Mit Karte, bitte. = By card, please.
- Ja, bitte. = Yes, please. ~ It is an either-or question, so ja does not answer it.
- Ich nehme die Speisekarte. = I'll have the menu. ~ Karte can be a menu too, but here you are paying.

# sorry | A1 | Someone bumps into you
> Oh, Entschuldigung! Alles okay? = Oh, sorry! Are you okay?
+ Ja, kein Problem, alles gut. = Yes, no problem, all good.
- Entschuldigung, wo ist der Bahnhof? = Excuse me, where is the station? ~ They said sorry. It is your turn to say it is fine.
- Bitte schön. = Here you go. ~ That is for handing something over or answering danke.

# late | A2 | A text you hear read out
> Ich komm ein bisschen später, sorry! = I'll be a bit late, sorry!
+ Kein Stress, ich bin auch noch nicht da. = No stress, I'm not there yet either.
- Ja, gestern war es spät. = Yes, it was late yesterday. ~ später is about today: they are running late.
- Dann bis gestern! = See you yesterday! ~ gestern is yesterday.

# invite | A2 | A friend calls
> Wir gehen heute Abend was trinken. Kommst du mit? = We're going for a drink tonight. Are you coming?
+ Klar, wo trefft ihr euch? = Sure, where are you meeting?
- Ja, ich war auch dabei. = Yes, I was there too. ~ It has not happened yet: heute Abend.
- Nein, ich komme nicht aus Köln. = No, I'm not from Cologne. ~ mitkommen is come along, not come from.

# newjob | A2 | An old friend
> Und, wie läuft's im neuen Job? = So, how's the new job going?
+ Ganz gut, die Leute sind echt nett. = Pretty good, the people are really nice.
- Ich laufe jeden Morgen. = I run every morning. ~ Wie läuft's? is how is it going, not about running.
- Ich suche einen neuen Job. = I'm looking for a new job. ~ They know you already have one: im neuen Job.

# film | A2 | After the cinema
> Und, wie fandst du den Film? = So, what did you think of the film?
+ Der Anfang war gut, aber das Ende … naja. = The beginning was good, but the ending … meh.
- Im Kino am Markt. = At the cinema on the market square. ~ finden here is think of, not find.
- Ich hab ihn nicht gefunden. = I didn't find him. ~ The same trap: wie fandst du asks for your opinion.

# sick | A2 | A colleague looks at you
> Du siehst müde aus. Ist alles in Ordnung? = You look tired. Is everything okay?
+ Ich hab nur schlecht geschlafen, geht schon. = I just slept badly, I'm fine.
- Ja, ich sehe dich. = Yes, I can see you. ~ aussehen is look, as in look tired.
- In welcher Ordnung? = In what order? ~ in Ordnung is okay, all right.

# window | A2 | On the train
> Ist hier noch frei? = Is this seat taken?
+ Ja klar, setzen Sie sich. = No, go ahead, sit down.
- Nein, das kostet zwanzig Euro. = No, it costs twenty euros. ~ frei here is not taken, not free of charge.
- Ja, ich hab heute frei. = Yes, I've got the day off. ~ They mean the seat.

# help | A2 | A friend is moving house
> Kannst du mir am Samstag beim Umzug helfen? = Can you help me move on Saturday?
+ Am Samstag geht's leider nicht, aber Sonntag schon. = Saturday doesn't work, unfortunately, but Sunday does.
- Ja, mir hat jemand geholfen. = Yes, somebody helped me. ~ They are asking for your help.
- Ich ziehe eine Jacke an. = I'm putting on a jacket. ~ umziehen is move house. anziehen is put on.

# neighbour | A2 | In the stairwell
> Könnten Sie vielleicht ein Paket für mich annehmen? = Could you take in a parcel for me, maybe?
+ Ja, kein Problem, ich bin den ganzen Tag da. = Yes, no problem, I'm in all day.
- Danke, das ist sehr nett von Ihnen. = Thank you, that's very kind of you. ~ They want something from you. The thanks will come from them.
- Ja, ich hab Ihr Paket verloren. = Yes, I lost your parcel. ~ annehmen is take in, accept.

# doctor | A2 | At the doctor's
> Seit wann haben Sie die Schmerzen? = How long have you had the pain?
+ Seit drei Tagen ungefähr. = For about three days.
- In drei Tagen. = In three days. ~ seit wann looks back: since when.
- Hier oben, am Rücken. = Up here, on my back. ~ That answers wo.

# remember | A2 | A friend is annoyed
> Du hast schon wieder vergessen, mir zu schreiben! = You forgot to text me again!
+ Oh nein, tut mir echt leid. = Oh no, I'm really sorry.
- Gern geschehen. = You're welcome. ~ That answers danke, and this was not a thank-you.
- Ja, ich schreibe gern. = Yes, I like writing. ~ They are upset. This would make it worse.

# order | A2 | At a bakery
> Darf's sonst noch was sein? = Anything else?
+ Nein danke, das ist alles. = No thanks, that's all.
- Ja, das darf sein. = Yes, that may be. ~ It is a fixed shop phrase: anything else?
- Sonst geht's mir gut. = Otherwise I'm fine. ~ sonst noch is else.

# notyet | A2 | Ready to leave
> Bist du immer noch nicht fertig? = Are you still not ready?
+ Doch, ich zieh nur schnell die Schuhe an. = Yes I am, I'm just putting on my shoes.
- Ja, ich bin immer fertig. = Yes, I'm always ready. ~ immer noch is still. And to a not question, yes is doch.
- Nein, ich war schon immer müde. = No, I've always been tired. ~ schon immer is always. immer noch is still.

# plans | B1 | Friday afternoon
> Hast du am Wochenende schon was vor? = Do you have plans for the weekend yet?
+ Noch nichts Festes. Warum, was hast du im Kopf? = Nothing definite. Why, what do you have in mind?
- Ja, davor war ich müde. = Yes, I was tired before that. ~ etwas vorhaben is have plans.
- Vor dem Wochenende arbeite ich. = I work before the weekend. ~ Here vor belongs to the verb: vorhaben.

# opinion | B1 | In a discussion
> Ich finde, man sollte das ganz abschaffen. = I think it should be scrapped altogether.
+ Meinst du? Ich seh das ein bisschen anders. = You think so? I see it a bit differently.
- Das schaffst du bestimmt! = I'm sure you'll manage it! ~ schaffen is manage. abschaffen is get rid of.
- Ich hab es auch nicht gefunden. = I didn't find it either. ~ Ich finde here is I think.

# gossip | B1 | A friend leans over
> Hast du mitgekriegt, was gestern bei Jana los war? = Did you hear what happened at Jana's yesterday?
+ Nein, erzähl! Was ist passiert? = No, tell me! What happened?
- Ja, ich hab ein Geschenk gekriegt. = Yes, I got a present. ~ mitkriegen is hear about, notice.
- Nein, ich bin nicht losgegangen. = No, I didn't set off. ~ Was war los? is what was going on.

# delay | B1 | At the station
> Der Zug fällt heute leider aus. = Unfortunately the train is cancelled today.
+ Echt jetzt? Und wann fährt der nächste? = Seriously? And when is the next one?
- Hat sich jemand verletzt? = Did anyone get hurt? ~ ausfallen is be cancelled, not fall out.
- Schön, dann steig ich hier aus. = Nice, then I'll get off here. ~ aussteigen is get off. This train is not coming at all.

# annoyed | B1 | At home
> Kannst du bitte mal die Musik leiser machen? = Can you turn the music down, please?
+ Klar, sorry, ich wusste nicht, dass du schläfst. = Sure, sorry, I didn't know you were asleep.
- Ja, ich mag leise Musik. = Yes, I like quiet music. ~ It is a request: turn it down.
- Nein, ich mache keine Musik. = No, I don't make music. ~ leiser machen is turn down.

# compliment | B1 | Someone hears you speak
> Dein Deutsch ist ja richtig gut geworden! = Your German has got really good!
+ Danke, das freut mich. Ich üb gerade viel. = Thanks, that makes me happy. I'm practising a lot at the moment.
- Ja, das ist richtig. = Yes, that is correct. ~ richtig gut is really good. It was a compliment.
- Nein, ich werde Lehrer. = No, I'm going to be a teacher. ~ ist geworden is has become.

# advice | B1 | A friend has a problem
> Was würdest du an meiner Stelle machen? = What would you do in my place?
+ Ich würd noch mal in Ruhe mit ihm reden. = I'd talk to him again calmly.
- Ich hab die Stelle nicht bekommen. = I didn't get the job. ~ Stelle can be a job, but an meiner Stelle is if you were me.
- Ich mache gerade nichts. = I'm not doing anything right now. ~ würdest asks what you would do.

# misunderstanding | B1 | The mood is tense
> Das hab ich nicht so gemeint. = I didn't mean it like that.
+ Schon gut. Ich war auch ein bisschen empfindlich. = It's all right. I was a bit sensitive too.
- Das ist auch meine Meinung. = That's my opinion too. ~ meinen here is mean. They are apologising.
- Doch, es ist gemein. = Yes, it is mean. ~ gemein is mean, nasty. gemeint is meant.

# landlord | B1 | Your landlord calls
> Der Handwerker kommt morgen zwischen acht und zwölf. = The repairman is coming tomorrow between eight and twelve.
+ Morgen Vormittag passt leider nicht. Geht auch Donnerstag? = Tomorrow morning doesn't work, unfortunately. Would Thursday be possible?
- Gut, dann bis morgen Abend. = Good, see you tomorrow evening then. ~ zwischen acht und zwölf is the morning.
- Ja, ich bin Handwerker. = Yes, I'm a repairman. ~ He is announcing one for you.

# irony | B2 | It is pouring with rain
> Na toll, das hat uns gerade noch gefehlt. = Oh great, that's all we needed.
+ Komm, wir stellen uns da vorne unter. = Come on, let's take shelter over there.
- Was fehlt dir denn? = What's wrong with you? ~ It is a fixed line and it is ironic: just what we needed.
- Ja, das ist wirklich toll. = Yes, it really is great. ~ toll is meant ironically here.

# meeting | B2 | At work
> Können wir das auf nächste Woche verschieben? = Can we move this to next week?
+ Von mir aus gern. Dienstag oder Mittwoch? = Fine by me. Tuesday or Wednesday?
- Ja, schieben Sie bitte fest. = Yes, push hard, please. ~ verschieben is postpone.
- Nächste Woche war ich krank. = Next week I was ill. ~ nächste Woche has not happened yet.

# hint | B2 | It is late, you are the guest
> So, ich muss dann morgen auch wieder früh raus. = Right, I have to be up early again tomorrow.
+ Oh, schon so spät! Dann mach ich mich mal auf den Weg. = Oh, it's late already! I'd better be going then.
- Schön, dann nehm ich noch ein Bier. = Nice, then I'll have another beer. ~ It is the polite German way to say: time to go home.
- Wo gehst du denn morgen hin? = Where are you going tomorrow? ~ früh raus müssen is have to get up early.
`;

const MAKE_TEXT = `
today | A1 | Say what you did today. | Ich hab gearbeitet und dann eingekauft. | I worked and then went shopping.
hungry | A1 | Tell a friend you're hungry and suggest something. | Ich hab Hunger. Wollen wir was essen? | I'm hungry. Shall we eat something?
cancel | A1 | You can't come tonight. Text your friend and say why. | Ich kann heute leider nicht kommen, ich bin krank. | I can't come today, unfortunately, I'm ill.
order | A1 | Order something to eat and drink in a café. | Ich nehme ein Stück Kuchen und einen Kaffee, bitte. | I'll have a piece of cake and a coffee, please.
morning | A1 | Describe your morning. When do you get up? What do you do first? | Ich stehe um sieben auf und trinke zuerst einen Kaffee. | I get up at seven and drink a coffee first.
like | A1 | Name one thing you like doing and one thing you don't. | Ich lese gern, aber ich koche nicht gern. | I like reading, but I don't like cooking.
family | A1 | Say something about one person in your family. | Meine Schwester wohnt in Köln und hat zwei Katzen. | My sister lives in Cologne and has two cats.
weather | A1 | What's the weather like today, and how do you feel about it? | Heute ist es kalt, aber ich mag den Winter. | It's cold today, but I like winter.
weekend | A1 | Ask a friend about their weekend and say something about yours. | Wie war dein Wochenende? Ich war viel zu Hause. | How was your weekend? I was at home a lot.
where | A1 | Ask a stranger for the way to the station. | Entschuldigung, wie komme ich zum Bahnhof? | Excuse me, how do I get to the station?
room | A1 | Describe the room you're in right now. | Ich sitze am Tisch. Neben mir steht eine Lampe. | I'm sitting at the table. There's a lamp next to me.
tomorrow | A1 | Say what you have to do tomorrow. | Morgen muss ich früh aufstehen und arbeiten. | Tomorrow I have to get up early and work.
meet | A1 | Suggest a day and a time to meet. | Hast du am Freitag um sieben Zeit? | Do you have time on Friday at seven?
thanks | A1 | Thank someone for something they did for you. | Danke, dass du mir geholfen hast. Das war total lieb. | Thanks for helping me. That was so sweet.
food | A1 | What did you eat yesterday? Was it good? | Gestern hab ich Nudeln gegessen. Die waren richtig lecker. | I had pasta yesterday. It was really tasty.
late | A2 | You're running late. Say why and when you'll be there. | Sorry, ich hab den Bus verpasst. Ich bin in zehn Minuten da. | Sorry, I missed the bus. I'll be there in ten minutes.
because | A2 | Say why you're learning German. Use weil. | Ich lerne Deutsch, weil ich deutsche Bücher lesen will. | I'm learning German because I want to read German books.
film | A2 | Recommend a film or a series and say why. | Du musst die Serie unbedingt gucken, die ist total spannend. | You absolutely have to watch the series, it's really gripping.
child | A2 | Something you used to do as a child. | Als Kind hab ich jeden Tag draußen gespielt. | As a child I played outside every day.
help | A2 | Ask a neighbour politely for a favour. | Könnten Sie vielleicht meine Blumen gießen, wenn ich weg bin? | Could you maybe water my plants while I'm away?
trip | A2 | Tell someone about a trip. How did you get there, and what did you do? | Wir sind mit dem Zug nach Wien gefahren und viel spazieren gegangen. | We took the train to Vienna and walked around a lot.
if | A2 | What will you do if it rains at the weekend? | Wenn es regnet, bleib ich zu Hause und lese. | If it rains, I'll stay at home and read.
opinion | A2 | Say what you think of your town. | Ich finde meine Stadt schön, aber ein bisschen langweilig. | I think my town is nice, but a bit boring.
problem | A2 | Something at home is broken. Tell your landlord. | Guten Tag, die Heizung im Bad ist seit gestern kaputt. | Hello, the heating in the bathroom has been broken since yesterday.
compare | A2 | Compare two things, places or people. | Der Sommer ist mir zu heiß, der Herbst ist viel schöner. | Summer is too hot for me, autumn is much nicer.
mood | A2 | How do you feel right now, and why? | Ich bin ein bisschen müde, weil ich schlecht geschlafen hab. | I'm a bit tired because I slept badly.
forgot | A2 | You forgot something important. Apologise and make up for it. | Tut mir leid, ich hab deinen Geburtstag vergessen. Ich lad dich zum Essen ein. | I'm sorry, I forgot your birthday. I'll take you out for a meal.
never | A2 | Something you've never done but would like to. | Ich bin noch nie geflogen, aber ich würde gern mal nach Island. | I've never flown, but I'd like to go to Iceland some time.
invite | A2 | Invite people to dinner and say what they can bring. | Ich koche am Samstag. Kommt ihr? Ihr könnt was zu trinken mitbringen. | I'm cooking on Saturday. Are you coming? You can bring something to drink.
photo | A2 | Describe a photo you remember. | Auf dem Foto sitzt meine Oma im Garten und lacht. | In the photo my gran is sitting in the garden and laughing.
wouldyou | B1 | You win a lot of money. What would you do? | Ich würde weniger arbeiten und erst mal eine lange Reise machen. | I'd work less and start with a long trip.
regret | B1 | Something you should have done differently. Use hätte. | Ich hätte früher mit Deutsch anfangen sollen. | I should have started German earlier.
although | B1 | Something you do even though you shouldn't. Use obwohl. | Ich trinke abends Kaffee, obwohl ich dann nicht schlafen kann. | I drink coffee in the evening even though I can't sleep then.
person | B1 | Describe someone who matters to you, with one sentence that uses der, die or das to link. | Mein bester Freund ist jemand, der immer zuhört. | My best friend is someone who always listens.
story | B1 | Tell something odd that happened to you, in three sentences. | Gestern hat mich eine Frau im Bus begrüßt. Ich kannte sie nicht. Am Ende haben wir zusammen Kaffee getrunken. | Yesterday a woman greeted me on the bus. I didn't know her. In the end we had coffee together.
advice | B1 | A friend can't sleep. Give some advice. | An deiner Stelle würde ich abends das Handy weglegen. | If I were you, I'd put the phone away in the evening.
change | B1 | What has changed in your life in the last few years? | Früher war ich jedes Wochenende unterwegs, heute bin ich lieber zu Hause. | I used to be out every weekend, now I prefer being at home.
book | B1 | What is the book or film you last enjoyed about? | Es geht um einen Mann, der eines Morgens als Käfer aufwacht. | It's about a man who wakes up as a beetle one morning.
disagree | B1 | Someone says texting is worse than talking. Disagree politely. | Das seh ich ein bisschen anders. Beim Schreiben kann man besser nachdenken. | I see that a bit differently. When you write you can think better.
complain | B1 | Your food arrives cold. Say something, politely. | Entschuldigung, die Suppe ist leider kalt. Könnten Sie sie noch mal warm machen? | Excuse me, the soup is cold, I'm afraid. Could you warm it up again?
dream | B2 | Describe a dream, as if telling a story in a book. Use the simple past. | Ich ging durch ein leeres Haus. Hinter jeder Tür war noch eine Tür. | I walked through an empty house. Behind every door was another door.
letter | B2 | Write the first two sentences of a letter to someone you haven't seen for years. | Wir haben uns ewig nicht gesehen, und trotzdem denke ich oft an dich. Wie geht es dir? | We haven't seen each other for ages, and still I often think of you. How are you?
scene | B2 | Someone enters a dark room. Write what happens, in two sentences. | Langsam öffnete sie die Tür. Im Zimmer war es still, nur eine Uhr tickte. | Slowly she opened the door. The room was silent, only a clock was ticking.
argue | B2 | Should people work only four days a week? Say what you think and give a reason. | Ich bin dafür, denn wer ausgeruht ist, arbeitet besser. | I'm in favour, because people who are rested work better.
kafka | B2 | Finish this: Als er eines Morgens erwachte, … | Als er eines Morgens erwachte, war die Stadt verschwunden. | When he woke up one morning, the city had disappeared.
`;

/* ---------- Turn the text into lists ---------- */
const SENT_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const _blocks = t => t.trim().split(/\n\s*\n/).map(b => b.trim().split('\n').map(l => l.trim()).filter(Boolean));
const BENDS = _blocks(BEND_TEXT).map(([head, ...lines]) => {
  const [id, level, title] = head.slice(2).split('|').map(s => s.trim());
  return { id, level, title, steps: lines.map(l => {
    const eq = l.indexOf(' = '), [en, why = ''] = l.slice(eq + 3).split(' ~ ').map(s => s.trim()), forms = l.slice(0, eq).split(' / ').map(s => s.trim());
    return { de: forms[0], also: forms.slice(1), en, why };
  }) };
});
const REALS = REAL_TEXT.trim().split('\n').map(l => { const [id, level, book, real, en, why] = l.split('|').map(s => s.trim()); return { id, level, book, real, en, why }; });
const REPLIES = _blocks(REPLY_TEXT).map(([head, ...lines]) => {
  const [id, level, scene] = head.slice(2).split('|').map(s => s.trim()), part = l => { const [de, rest] = l.slice(2).split(' = '), [en, why = ''] = rest.split(' ~ ').map(s => s.trim()); return { de: de.trim(), en, why }; };
  return { id, level, scene, hear: part(lines[0]), good: part(lines.find(l => l[0] === '+')), bad: lines.filter(l => l[0] === '-').map(part) };
});
const MAKES = MAKE_TEXT.trim().split('\n').map(l => { const [id, level, task, de, en] = l.split('|').map(s => s.trim()); return { id, level, task, de, en }; });
