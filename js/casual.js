// The Casual page: short chats between two people, then every casual theme from words.js.
// Lines: [speaker, German, English]. Speaker 1 is "you", on the right. 0 has a woman's voice and 1 a man's, so keep "du Arme", "der Letzte" and the like to match.
// A fourth part, the line written out, is only for text threads with abbreviations: shown under the line and read aloud.
const CHATS = [
  { id: 't-wmds', kind: 'text', name: 'What are you up to?', level: 'A1', lines: [
    [0, 'heyy wmds?', 'heyy, what are you up to?', 'Hey, was machst du so?'],
    [1, 'nix, lieg noch im Bett haha. und du?', 'nothing, still lying in bed haha. and you?', 'Nichts, ich liege noch im Bett. Und du?'],
    [0, 'bin auf Arbeit. voll langweilig', "at work. so boring", 'Ich bin auf der Arbeit. Es ist total langweilig.'],
    [1, 'oh je. wann hast du Feierabend?', 'oh dear. when do you finish?'],
    [0, 'um 5. hast du we schon was vor?', 'at 5. do you have plans for the weekend yet?', 'Um fünf. Hast du am Wochenende schon was vor?'],
    [1, 'nee, noch nix. idee?', 'nah, nothing yet. any ideas?', 'Nein, noch nichts. Hast du eine Idee?'],
    [0, 'vllt Kino?', 'maybe the cinema?', 'Vielleicht Kino?'],
    [1, 'jaaa! schreib dir nachher, hdl', "yesss! I'll text you later, luv u", 'Ja! Ich schreibe dir nachher, hab dich lieb.'],
  ] },
  { id: 't-flirt', kind: 'text', name: 'Flirting by text', level: 'A2', lines: [
    [1, 'Na du? Musste gerade an dich denken', 'Hey you. Was just thinking about you'],
    [0, 'Ach ja? Was genau denn?', 'Oh yeah? What exactly?'],
    [1, 'Dass dein Lachen echt süß ist', 'That your laugh is really cute'],
    [0, 'Hör auf, ich grins schon mein Handy an', "Stop it, I'm already grinning at my phone"],
    [1, 'Ziel erreicht. Wann seh ich dich wieder?', 'Mission accomplished. When do I see you again?'],
    [0, 'Kommt drauf an, was du vorhast', 'Depends what you have in mind'],
    [1, 'Ich koch für dich. Freitag?', "I'll cook for you. Friday?"],
    [0, 'Du kannst kochen?! Okay, jetzt bin ich gespannt', 'You can cook?! OK, now I’m curious'],
    [1, 'Nudeln zählen, oder?', 'Pasta counts, right?'],
  ] },
  { id: 't-abk', kind: 'text', name: 'Abbreviation overload', level: 'B1', lines: [
    [0, 'hast du iwie Zeit am we?', 'are you kinda free at the weekend?', 'Hast du irgendwie Zeit am Wochenende?'],
    [1, 'ka, wsl schon. wieso?', "dunno, probably yes. why?", 'Keine Ahnung, wahrscheinlich schon. Wieso?'],
    [0, 'wollen wir zsm was essen?', 'shall we get food together?', 'Wollen wir zusammen was essen?'],
    [1, 'eig gern, aber hab jz nd so viel Geld', "would love to actually, but I don't have that much money right now", 'Eigentlich gern, aber ich habe jetzt nicht so viel Geld.'],
    [0, 'kp, ich lad dich ein', "no problem, it's on me", 'Kein Problem, ich lade dich ein.'],
    [1, 'omg ild', 'omg ily', 'Oh mein Gott, ich liebe dich.'],
    [0, 'haha ich weiß. sa um 7?', 'haha I know. Sat at 7?', 'Ich weiß. Samstag um sieben?'],
    [1, 'passt. bb, hdgdl', 'works. ttyl, luv u loads', 'Passt. Bis bald, hab dich ganz doll lieb.'],
  ] },
  { id: 't-spaet', kind: 'text', name: 'Running late', level: 'A2', lines: [
    [0, 'Wo bleibst du? Ich steh am Eingang', "Where are you? I'm standing at the entrance"],
    [1, 'Sorry!! Hab den Bus verpasst', 'Sorry!! Missed the bus'],
    [0, 'Schon wieder?', 'Again?'],
    [1, 'Bin in zehn Minuten da, versprochen', "I'll be there in ten minutes, promise"],
    [0, 'Das heißt also zwanzig', 'So that means twenty'],
    [1, 'Du kennst mich zu gut. Geh schon mal rein', 'You know me too well. Go on in'],
    [0, 'Okay, ich halt dir einen Platz frei', "OK, I'll save you a seat"],
    [1, 'Du bist die Beste!', "You're the best!"],
  ] },
  { id: 't-einkauf', kind: 'text', name: 'From the supermarket', level: 'A2', lines: [
    [1, 'Bin im Supermarkt. Brauchen wir noch was?', "I'm in the supermarket. Do we need anything else?"],
    [0, 'Milch, Brot und Klopapier', 'Milk, bread and toilet paper'],
    [1, 'Welches Brot?', 'Which bread?'],
    [0, 'Das normale', 'The normal one'],
    [1, 'Schatz, hier gibt es vierzig Sorten', 'Darling, there are forty kinds here'],
    [0, 'Schick ein Foto', 'Send a photo'],
    [1, 'Zu spät, ich hab Kuchen gekauft', 'Too late, I bought cake'],
    [0, 'Heirate mich', 'Marry me'],
    [1, 'Sind wir schon, seit drei Jahren', 'We already are, for three years now'],
  ] },
  { id: 't-gelesen', kind: 'text', name: 'Left on read', level: 'B1', lines: [
    [0, 'Hast du meine Nachricht bekommen?', 'Did you get my message?'],
    [0, 'Blaue Haken, aber keine Antwort. Cool', 'Blue ticks but no answer. Cool'],
    [1, 'Sorry, war viel los heute', 'Sorry, it was busy today'],
    [0, 'Okay.', 'OK.'],
    [1, 'Oh nein. Okay mit Punkt. Bist du sauer?', 'Oh no. OK with a full stop. Are you mad?'],
    [0, 'Ein bisschen. Du warst die ganze Zeit online', 'A bit. You were online the whole time'],
    [1, 'Du hast recht, ich hätte kurz schreiben können. Tut mir leid', "You're right, I could have sent a quick text. I'm sorry"],
    [0, 'Danke. Ich hab mir halt Sorgen gemacht', 'Thanks. I was just worried'],
    [1, 'Darf ich dich anrufen? Per Text klingt alles härter', 'Can I call you? Everything sounds harsher by text'],
  ] },
  { id: 't-absage', kind: 'text', name: 'Cancelling plans', level: 'A2', lines: [
    [1, 'Du, ich muss leider für heute absagen', 'Hey, I have to cancel today, sorry'],
    [0, 'Oh nein, ist was passiert?', 'Oh no, did something happen?'],
    [1, 'Nee, mir geht’s nur nicht so gut. Hab Kopfweh', "No, I just don't feel so good. I have a headache"],
    [0, 'Kein Stress! Leg dich hin und trink einen Tee', 'No stress! Lie down and have a tea'],
    [1, 'Danke für dein Verständnis. Holen wir das nach?', "Thanks for understanding. Shall we make up for it?"],
    [0, 'Klar. Nächste Woche?', 'Sure. Next week?'],
    [1, 'Ja, ich geb dir morgen Bescheid', "Yes, I'll let you know tomorrow"],
    [0, 'Perfekt. Gute Besserung!', 'Perfect. Get well soon!'],
  ] },
  { id: 't-sprachi', kind: 'text', name: 'The endless voice note', level: 'B1', lines: [
    [0, 'Hab dir eine Sprachi geschickt', 'Sent you a voice note'],
    [1, 'Neun Minuten?! Das ist ein Podcast', "Nine minutes?! That's a podcast"],
    [0, 'Es ist halt viel passiert', 'A lot happened, OK'],
    [1, 'Kann gerade nicht hören. Fass mal zusammen', "Can't listen right now. Sum it up for me"],
    [0, 'Lisa und Tom sind wieder zusammen', 'Lisa and Tom are back together'],
    [1, 'WAS. Nicht dein Ernst', 'WHAT. You’re not serious'],
    [0, 'Doch. Aber sag’s keinem weiter', "I am. But don't tell anyone"],
    [1, 'Warte, ich such meine Kopfhörer', "Wait, I'm looking for my headphones"],
  ] },
  { id: 't-falsch', kind: 'text', name: 'Wrong chat', level: 'B1', lines: [
    [1, 'Ich glaub, ich hab mich in Julia verliebt', "I think I've fallen in love with Julia"],
    [0, 'Äh. Hier ist Julia', 'Um. This is Julia'],
    [1, 'Oh Gott. Falscher Chat. Das war nicht für dich bestimmt', "Oh God. Wrong chat. That wasn't meant for you"],
    [0, 'Zu spät, hab’s schon gelesen', 'Too late, already read it'],
    [1, 'Ich wandere aus. Tschüss', "I'm leaving the country. Bye"],
    [0, 'Bleib mal hier. Ich mag dich nämlich auch', 'Stay here. Because I like you too'],
    [1, 'Im Ernst?', 'Seriously?'],
    [0, 'Im Ernst. Kaffee morgen?', 'Seriously. Coffee tomorrow?'],
  ] },
  { id: 't-geburtstag', kind: 'text', name: 'Birthday text', level: 'A2', lines: [
    [0, 'Alles Liebe zum Geburtstag, mein Herz!', 'Lots of love on your birthday, sweetheart!'],
    [1, 'Awww danke! Du bist die Erste', "Awww thanks! You're the first"],
    [0, 'Natürlich. Ich hab extra bis Mitternacht gewartet', 'Of course. I stayed up until midnight specially'],
    [1, 'Du bist so süß. Feiern wir heute Abend?', "You're so sweet. Are we celebrating tonight?"],
    [0, 'Klar. Zieh was Schönes an, mehr verrat ich nicht', "Sure. Put on something nice, that's all I'm saying"],
    [1, 'Eine Überraschung?!', 'A surprise?!'],
    [0, 'Vielleicht. Und jetzt schlaf, du alter Mensch', 'Maybe. Now go to sleep, you old person'],
    [1, 'Frech. Ich hab dich lieb', 'Cheeky. Love you'],
  ] },
  { id: 't-kleinanzeigen', kind: 'text', name: 'Selling a sofa online', level: 'B1', lines: [
    [0, 'Ist das noch zu haben?', 'Is this still available?'],
    [1, 'Hallo, ja, das Sofa ist noch da.', 'Hello, yes, the sofa is still here.'],
    [0, 'Was letzte Preis?', 'What lowest price?', 'Was ist der letzte Preis?'],
    [1, 'Achtzig Euro, wie in der Anzeige.', 'Eighty euros, as in the ad.'],
    [0, 'Fünfzig und ich hol es heute ab', "Fifty and I'll pick it up today"],
    [1, 'Siebzig, und ich helfe Ihnen beim Tragen.', "Seventy, and I'll help you carry it."],
    [0, 'Deal. Passt Ihnen 18 Uhr?', 'Deal. Does 6 pm suit you?'],
    [1, 'Ja, gern. Bis nachher, viele Grüße', 'Yes, gladly. See you later, best regards'],
  ] },
  { id: 't-nacht', kind: 'text', name: 'Who falls asleep first', level: 'A2', lines: [
    [1, 'Ich muss langsam ins Bett', 'I should be getting to bed'],
    [0, 'Das hast du vor einer Stunde gesagt', 'You said that an hour ago'],
    [1, 'Mit dir zu schreiben ist halt schöner als schlafen', 'Texting you is just nicer than sleeping'],
    [0, 'Schleimer. Aber süß', 'Suck-up. But cute'],
    [1, 'Noch fünf Minuten?', 'Five more minutes?'],
    [0, 'Na gut. Erzähl mir was Schönes', 'All right. Tell me something nice'],
    [1, 'Morgen sehen wir uns', "We're seeing each other tomorrow"],
    [0, 'Das war schön. Gute Nacht, du', 'That was nice. Good night, you'],
    [1, 'gn8, träum von mir', 'gn, dream of me', 'Gute Nacht, träum von mir.'],
  ] },
  { id: 'morgen', name: 'Good morning text', level: 'A1', lines: [
    [0, 'Guten Morgen, mein Schatz!', 'Good morning, my darling!'],
    [1, 'Morgen! Hast du gut geschlafen?', 'Morning! Did you sleep well?'],
    [0, 'Geht so. Ohne dich ist das Bett so leer.', 'So-so. The bed is so empty without you.'],
    [1, 'Ach, wie süß. Du fehlst mir auch.', 'Aw, how sweet. I miss you too.'],
    [0, 'Was machst du heute?', 'What are you doing today?'],
    [1, 'Muss arbeiten. Aber heute Abend hab ich Zeit.', 'Have to work. But I have time this evening.'],
    [0, 'Perfekt. Ich ruf dich nach dem Essen an.', "Perfect. I'll call you after dinner."],
    [1, 'Ich freu mich drauf. Hab einen schönen Tag!', 'Looking forward to it. Have a nice day!'],
  ] },
  { id: 'date', name: 'Asking someone out', level: 'A2', lines: [
    [1, 'Na, was machst du so am Wochenende?', 'Hey, what are you up to at the weekend?'],
    [0, 'Noch nix geplant. Und du?', 'Nothing planned yet. And you?'],
    [1, 'Hast du Lust, was trinken zu gehen?', 'Do you feel like going for a drink?'],
    [0, 'Ja, voll gern! Wann denn?', 'Yes, I’d love to! When?'],
    [1, 'Wie wär’s mit Samstag, so um acht?', 'How about Saturday, around eight?'],
    [0, 'Passt mir gut. Wo treffen wir uns?', 'That suits me. Where are we meeting?'],
    [1, 'Ich hol dich ab, wenn du magst.', "I'll pick you up, if you like."],
    [0, 'Oh, sehr charmant. Dann bis Samstag!', 'Ooh, very charming. See you Saturday then!'],
  ] },
  { id: 'nach-dem-date', name: 'After the first date', level: 'A2', lines: [
    [0, 'Bist du gut nach Hause gekommen?', 'Did you get home OK?'],
    [1, 'Ja, bin gerade rein. War echt schön mit dir.', 'Yes, just got in. It was really nice with you.'],
    [0, 'Fand ich auch. Ich hab die ganze Zeit gegrinst.', 'I thought so too. I was grinning the whole time.'],
    [1, 'Haha, ich hab’s gemerkt. Du hast ein schönes Lächeln.', 'Haha, I noticed. You have a lovely smile.'],
    [0, 'Hör auf, ich werd rot.', "Stop it, I'm blushing."],
    [1, 'Sehen wir uns wieder?', 'Will I see you again?'],
    [0, 'Auf jeden Fall. Am liebsten schon morgen.', 'Definitely. Tomorrow already, ideally.'],
    [1, 'Abgemacht. Schlaf gut und träum was Schönes!', "It's a deal. Sleep well and sweet dreams!"],
  ] },
  { id: 'essen', name: 'What are we eating?', level: 'A2', lines: [
    [0, 'Ich sterbe vor Hunger. Was essen wir heute?', "I'm starving. What are we eating today?"],
    [1, 'Keine Ahnung. Worauf hast du Lust?', 'No idea. What are you in the mood for?'],
    [0, 'Mir egal, entscheid du.', "Don't mind, you decide."],
    [1, 'Das sagst du immer! Pizza?', 'You always say that! Pizza?'],
    [0, 'Nee, hatten wir doch erst gestern.', 'Nah, we only just had that yesterday.'],
    [1, 'Siehst du, ist dir doch nicht egal.', 'See, you do mind.'],
    [0, 'Na gut. Nudeln? Ich koch, du spülst.', 'All right. Pasta? I cook, you wash up.'],
    [1, 'Deal. Dafür gucken wir danach meine Serie.', 'Deal. But then we watch my series afterwards.'],
  ] },
  { id: 'couch', name: 'On the sofa', level: 'A2', lines: [
    [1, 'Rutsch mal rüber, ich will kuscheln.', 'Scoot over, I want to cuddle.'],
    [0, 'Komm her. Boah, du hast kalte Füße!', 'Come here. Whoa, your feet are freezing!'],
    [1, 'Dafür hab ich ja dich.', "That's what I've got you for."],
    [0, 'Noch eine Folge?', 'One more episode?'],
    [1, 'Eine noch. Aber nicht wieder einschlafen!', "One more. But don't fall asleep again!"],
    [0, 'Ich schlaf nie ein. Ich ruh nur meine Augen aus.', "I never fall asleep. I'm just resting my eyes."],
    [1, 'Klar, und du schnarchst auch nie.', 'Sure, and you never snore either.'],
    [0, 'Genau. Krieg ich einen Kuss?', 'Exactly. Do I get a kiss?'],
  ] },
  { id: 'streit', name: 'A small fight', level: 'B1', lines: [
    [1, 'Was ist los? Bist du sauer auf mich?', "What's wrong? Are you mad at me?"],
    [0, 'Nein. Alles gut.', "No. It's fine."],
    [1, 'Das klingt aber nicht so.', "It doesn't sound like it."],
    [0, 'Du hast gesagt, du meldest dich. Ich hab den ganzen Abend gewartet.', "You said you'd get in touch. I waited all evening."],
    [1, 'Oh Mist. Tut mir echt leid, das hab ich total vergessen.', "Oh damn. I'm really sorry, I completely forgot."],
    [0, 'Das hat mir schon wehgetan.', 'That did hurt me.'],
    [1, 'Das versteh ich. War nicht so gemeint. Verzeihst du mir?', "I understand. I didn't mean it like that. Do you forgive me?"],
    [0, 'Na gut. Aber du schuldest mir ein Eis.', 'All right. But you owe me an ice cream.'],
    [1, 'Zwei. Mit Sahne.', 'Two. With whipped cream.'],
  ] },
  { id: 'trost', name: 'A bad day', level: 'B1', lines: [
    [0, 'Heute war echt ein Scheißtag.', 'Today was a really shitty day.'],
    [1, 'Oh nein, was ist passiert? Willst du drüber reden?', 'Oh no, what happened? Do you want to talk about it?'],
    [0, 'Stress auf der Arbeit. Ich kann nicht mehr.', "Stress at work. I can't take any more."],
    [1, 'Du Arme. Komm, ich nehm dich in den Arm.', 'You poor thing. Come on, let me give you a hug.'],
    [0, 'Und morgen geht’s genauso weiter.', 'And tomorrow it carries on just the same.'],
    [1, 'Das wird schon. Du schaffst das, ich glaub an dich.', "It'll work out. You can do it, I believe in you."],
    [0, 'Danke. Was würde ich ohne dich machen?', 'Thanks. What would I do without you?'],
    [1, 'Wahrscheinlich kalte Pizza essen. Soll ich dir was kochen?', 'Probably eat cold pizza. Shall I cook you something?'],
  ] },
  { id: 'fern', name: 'Long distance', level: 'B1', lines: [
    [1, 'Noch drei Tage, dann bin ich endlich bei dir!', "Three more days, then I'll finally be with you!"],
    [0, 'Ich zähl schon die Stunden.', "I'm already counting the hours."],
    [1, 'Holst du mich vom Bahnhof ab?', 'Will you pick me up from the station?'],
    [0, 'Na klar. Wann kommt dein Zug an?', 'Of course. When does your train get in?'],
    [1, 'Um halb sieben, wenn die Bahn ausnahmsweise pünktlich ist.', 'At half past six, if the train is on time for once.'],
    [0, 'Also um acht. Ich warte auf dich, egal wie lange.', "So eight o'clock. I'll wait for you, however long it takes."],
    [1, 'Ich hab dich so lieb. Ich lass dich nie wieder los.', "I love you so much. I'm never letting you go again."],
    [0, 'Das will ich hoffen.', 'I should hope so.'],
  ] },
  { id: 'freunde', name: 'Going out with friends', level: 'B1', lines: [
    [0, 'Digga, was geht heute Abend?', "Dude, what's happening tonight?"],
    [1, 'Nicht viel. Hast du Bock auf Kneipe?', 'Not much. Are you up for the pub?'],
    [0, 'Auf jeden! Wer kommt noch?', 'Definitely! Who else is coming?'],
    [1, 'Lena und Max. Lena bringt noch wen mit.', "Lena and Max. Lena's bringing someone else along."],
    [0, 'Läuft. Um neun am Späti?', 'Sweet. Nine at the late shop?'],
    [1, 'Passt. Aber ich bleib nicht lang, ich bin voll platt.', "Works. But I won't stay long, I'm totally knackered."],
    [0, 'Das sagst du jedes Mal, und dann bist du der Letzte, der geht.', "You say that every time, and then you're the last to leave."],
    [1, 'Erwischt. Ich geb die erste Runde aus.', 'Caught me. The first round is on me.'],
  ] },
  { id: 'zusammenziehen', name: 'Moving in together', level: 'B1', lines: [
    [0, 'Du, ich wollte dich mal was fragen.', 'Hey, I wanted to ask you something.'],
    [1, 'Oh je. Was Schlimmes?', 'Uh-oh. Something bad?'],
    [0, 'Nee, was Schönes. Wollen wir zusammenziehen?', 'No, something nice. Shall we move in together?'],
    [1, 'Im Ernst? Ich dachte schon, du fragst nie!', "Seriously? I thought you'd never ask!"],
    [0, 'Heißt das ja?', 'Does that mean yes?'],
    [1, 'Na klar heißt das ja! Aber ich krieg die Seite am Fenster.', 'Of course it means yes! But I get the side by the window.'],
    [0, 'Und ich muss nie wieder den Müll rausbringen?', 'And I never have to take the rubbish out again?'],
    [1, 'Träum weiter, Schatz.', 'Dream on, darling.'],
  ] },
  { id: 'gute-nacht', name: 'Good night', level: 'A1', lines: [
    [0, 'Bist du noch wach?', 'Are you still awake?'],
    [1, 'Ja, aber ich bin schon im Bett.', "Yes, but I'm already in bed."],
    [0, 'Ich auch. Ich kann nicht schlafen.', "Me too. I can't sleep."],
    [1, 'Denkst du an mich?', 'Are you thinking of me?'],
    [0, 'Immer.', 'Always.'],
    [1, 'Ich denk auch an dich. Bis morgen, ja?', "I'm thinking of you too. See you tomorrow, yeah?"],
    [0, 'Bis morgen. Ich liebe dich.', 'See you tomorrow. I love you.'],
    [1, 'Ich dich auch. Träum süß!', 'Love you too. Sweet dreams!'],
  ] },
];

const CASUAL_GROUPS = [
  ['text', 'Texting', ['Texting', 'Text abbreviations', 'Texting sounds and reactions', 'Starting a chat', 'Keeping the chat going', 'Flirty texts', 'Couple texts', 'Sweet longer messages', 'Late replies and excuses', 'Left on read', 'Meeting up by text', 'Inviting and cancelling', 'Group chats', 'Voice notes, photos, calls', 'Online life', 'Emojis in words', 'Birthday and congratulation texts', 'Ending a chat', 'Polite texts']],
  ['love', 'Love', ['Sweet talk', 'Pet names', 'Good morning, good night', 'Affection', 'Flirting and dating', 'Compliments', 'Missing you', 'Living together', 'Arguing and making up', 'Relationship talk', 'Being there for someone', 'Meeting the family', 'A trip together', 'Sick day']],
  ['talk', 'Everyday talk', ['Saying hi and bye', 'Spoken shortcuts', 'Reactions', 'Filler words', 'Everyday one-liners', 'Going out', 'Making plans', 'Mood and body', 'Small talk', 'Saying what you think', 'Cooking and cravings', 'Gossip', 'Pets']],
  ['slang', 'Slang and sayings', ['Good, bad, weird', 'Youth slang', 'Teasing', 'Complaining and swearing', 'Casual verbs', 'Casual nouns', 'Sayings people really use', 'Around the country', 'Making it stronger', 'More slang', 'Gaming', 'More sayings']],
];
const groupWords = id => CASUAL_GROUPS.find(g => g[0] === id)[2].flatMap(n => THEMES.find(t => t.name === n).words);
const CHAT_KINDS = [['text', 'Text threads'], ['talk', 'Conversations']], kindOf = c => c.kind || 'talk';
const casualView = { chat: 't-wmds', group: 'text', en: true, play: null };

function stopChat() {
  if (!casualView.play) return;
  casualView.play = null;
  window.speechSynthesis?.cancel();
  document.querySelectorAll('.bub.speaking').forEach(b => b.classList.remove('speaking'));
  const p = document.getElementById('chat-play'); if (p) p.textContent = 'Play the chat';
}

/* ui: the handful of app.js helpers this page needs */
function drawCasual(ui) {
  const { $, speak, getVoice, voices, volume, known, wrow, drill, toast } = ui, v = casualView, chatVoice = me => castVoice(me ? 'm' : 'f', voices(), getVoice());
  stopChat();
  const chat = CHATS.find(c => c.id === v.chat) || CHATS[0], group = CASUAL_GROUPS.find(g => g[0] === v.group) || CASUAL_GROUPS[0];
  $('casual-sum').textContent = `${CASUAL.length.toLocaleString('en')} words and phrases people really say, from sweet talk to swearing. You know ${CASUAL.filter(known).length}. Tap one to hear it.`;
  $('chat-kinds').innerHTML = CHAT_KINDS.map(([id, name]) => `<button type="button" class="pill ${id === kindOf(chat) ? 'on' : ''}" aria-pressed="${id === kindOf(chat)}" data-kind="${id}">${name}</button>`).join('');
  $('chat-tabs').innerHTML = CHATS.filter(c => kindOf(c) === kindOf(chat)).map(c => `<button type="button" class="pill ${c === chat ? 'on' : ''}" aria-pressed="${c === chat}" data-chat="${c.id}">${esc(c.name)}</button>`).join('');
  $('chat').innerHTML = chat.lines.map(([me, de, en, long], i) => `<button type="button" class="bub ${me ? 'me' : ''}" data-line="${i}"><b lang="de">${esc(de)}</b>${long ? `<i lang="de">${esc(long)}</i>` : ''}<span ${v.en ? '' : 'hidden'}>${esc(en)}</span></button>`).join('');
  $('chat-en').textContent = v.en ? 'Hide English' : 'Show English';
  $('casual-tabs').innerHTML = CASUAL_GROUPS.map(([id, name]) => `<button type="button" class="pill ${id === group[0] ? 'on' : ''}" aria-pressed="${id === group[0]}" data-cg="${id}">${esc(name)}</button>`).join('');
  const list = $('casual-list'), same = list.dataset.group === group[0];
  const open = same ? new Set([...list.querySelectorAll('details[open]')].map(d => +d.dataset.t)) : new Set([THEMES.findIndex(t => t.name === group[2][0])]);
  list.dataset.group = group[0];
  list.innerHTML = group[2].map(name => {
    const i = THEMES.findIndex(t => t.name === name), t = THEMES[i], n = t.words.filter(known).length;
    return `<details class="theme" data-t="${i}" ${open.has(i) ? 'open' : ''}><summary><b>${esc(t.name)}</b><span>${t.level}</span><span class="bar" aria-hidden="true"><i style="width:${n / t.words.length * 100}%"></i></span><span>${n} of ${t.words.length}</span></summary><button class="plain" type="button" data-drill="${i}">Drill these</button><div class="wl">${open.has(i) ? t.words.map(wrow).join('') : ''}</div></details>`;
  }).join('');
  list.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => { const l = d.querySelector('.wl'); if (d.open && !l.children.length) l.innerHTML = THEMES[d.dataset.t].words.map(wrow).join(''); }));

  $('chat-kinds').onclick = e => { const b = e.target.closest('[data-kind]'); if (b) { v.chat = CHATS.find(c => kindOf(c) === b.dataset.kind).id; drawCasual(ui); $('chat-kinds').querySelector('.on').focus({ preventScroll: true }); $('chat-tabs').scrollLeft = 0; } };
  $('chat-tabs').onclick = e => { const b = e.target.closest('[data-chat]'); if (b) { v.chat = b.dataset.chat; drawCasual(ui); $('chat-tabs').querySelector('.on').focus({ preventScroll: true }); } };
  $('casual-tabs').onclick = e => { const b = e.target.closest('[data-cg]'); if (b) { v.group = b.dataset.cg; drawCasual(ui); $('casual-tabs').querySelector('.on').focus({ preventScroll: true }); } };
  $('chat-en').onclick = () => { v.en = !v.en; $('chat').querySelectorAll('span').forEach(s => s.hidden = !v.en); $('chat-en').textContent = v.en ? 'Hide English' : 'Show English'; };
  $('chat').onclick = e => { const b = e.target.closest('[data-line]'); if (!b) return; stopChat(); b.querySelector('span').hidden = false; const [me, de, , long] = chat.lines[b.dataset.line]; speak(long || de, true, null, chatVoice(me)); };
  $('chat-play').onclick = async () => {
    if (v.play) return stopChat();
    for (let i = 0; i < 15 && !getVoice(); i++) await new Promise(r => setTimeout(r, 100)); // voices load a moment after the page
    if (v.play || $('v-casual').hidden) return;
    if (!getVoice()) return toast('No German voice is installed on this device.');
    speechSynthesis.cancel();
    const token = v.play = {}; let i = 0;
    $('chat-play').textContent = 'Stop';
    const step = () => {
      if (v.play !== token) return;
      document.querySelectorAll('.bub.speaking').forEach(b => b.classList.remove('speaking'));
      if (i >= chat.lines.length) return stopChat();
      const [me, de, , long] = chat.lines[i], b = $('chat').children[i], u = new SpeechSynthesisUtterance(long || de), as = chatVoice(me);
      b.classList.add('speaking'); b.scrollIntoView({ block: 'nearest' });
      u.voice = as.voice; u.lang = u.voice.lang; u.rate = .95; u.pitch = as.pitch; u.volume = volume();
      i++; u.onend = step; u.onerror = () => { if (v.play === token) stopChat(); };
      speechSynthesis.speak(u);
    };
    step();
  };
  list.onclick = e => { const w = e.target.closest('[data-w],[data-wsay]'), d = e.target.closest('[data-drill]'); if (w) { stopChat(); speak(sayOf(WORD[w.dataset.w || w.dataset.wsay]), true); } if (d) drill('t:' + d.dataset.drill); };
  $('drill-casual').onclick = () => drill('casual');
  $('drill-group').textContent = `Drill all of ${group[1]}`;
  $('drill-group').onclick = () => drill('cg:' + group[0]);
}
