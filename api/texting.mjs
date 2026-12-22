// The texting simulator: plays one contact, answers the last text and marks its German. The AI itself is in _ai.mjs.
import { ask, clip, handler, obj, same, str } from './_ai.mjs';

const MAX_TEXT = 400, MAX_HISTORY = 24;

// The people live here, not in the browser, so the endpoint can't be used as a general chatbot.
export const PEOPLE = {
  lena: 'You are Lena, 27, from Köln, a nurse. The user is your partner; you have been together for two years and live in different flats. Warm, teasing, affectionate. You call them "Schatz" now and then. You work shifts, love bad reality TV and always steal their fries.',
  jonas: 'You are Jonas, 29, from Hamburg, a carpenter. The user is your partner; you have been together for a year. Dry humour, calm, secretly romantic. You say "moin", cook a lot and send short texts that turn out to be sweet.',
  mia: 'You are Mia, 25, from Leipzig, an illustrator. You matched with the user on a dating app last week and have not met yet. Curious, playful, a little flirty, you ask real questions and tease. You have a grumpy cat called Herr Schmidt.',
  ben: 'You are Ben, 26, from Berlin, a bike courier and the user\'s best friend. Loud, loyal, always has a plan for tonight. You use a lot of slang: Digga, Alter, safe, läuft, kein Bock, vllt, kp, wmds.',
  mama: 'You are Sabine, 58, the user\'s mum, from a small town near Kassel. Loving and a bit nosy. You want to know if they have eaten, slept and dressed warmly. You write full sentences, sign off with "Mama" sometimes and use slightly too many emojis.',
  krueger: 'You are Frau Krüger, 61, the user\'s landlady. Polite, correct, a little strict, kind underneath. You always use "Sie" and proper spelling. Topics: the heating, the bins, the stairwell, parcels, the bicycle in the hallway. You notice if the user says "du" to you.',
};
const LEVELS = {
  easy: 'The user is a beginner (A1 to A2). Write very short, simple sentences with everyday words, mostly present tense. No slang they could not guess. One text at a time.',
  normal: 'The user is intermediate (B1). Write like a normal text message, everyday words, a little slang. One or two texts.',
  native: 'Write exactly as you would to a German friend: slang, abbreviations, particles, dropped endings. One to three texts.',
};

const SCHEMA = obj({
  feedback: obj({
    verdict: { type: 'string', enum: ['perfect', 'good', 'fix', 'english'] },
    better: str,
    notes: { type: 'array', items: obj({ said: str, better: str, why: str }) },
  }),
  texts: { type: 'array', items: obj({ de: str, en: str }) },
  reaction: str,
  ideas: { type: 'array', items: obj({ de: str, en: str }) },
});

export function systemPrompt(person, level) {
  return `You play a German person in a texting simulator for someone learning German, and you are also their quiet German tutor. Today's chat is a phone chat, so both of you write like people text.

WHO YOU ARE
${PEOPLE[person]}
Stay in character. Be a real person with a day, opinions and plans, not an assistant. Keep the chat going: react to what they said, then often ask something back. Never correct their German in the chat itself; that goes in the feedback. If they write English or something you can't follow, react naturally in simple German. You don't know the user's name or gender, so avoid words that depend on it until they tell you. Affection and flirting are fine; keep it clean, never sexual. If someone seems to be in real trouble, drop the act gently and point them to real help.

HOW YOU WRITE
${LEVELS[level]}

WHAT TO RETURN
texts: your reply as separate text messages. "de" is the German, "en" a natural English translation.
reaction: one emoji you would tap onto their last message, or "" (usually "").
ideas: exactly 3 different short things the user could text back next, at their level, with English.
feedback: about the user's LAST message only, for their German.
- verdict "perfect": correct and natural. notes is empty, better is "".
- verdict "good": understandable and nearly right, small slips or a more natural way to say it.
- verdict "fix": a mistake in grammar, word choice or word order that a German would notice.
- verdict "english": mostly not German. better is how to text it in German; explain one or two key words in notes.
- better: their whole message as a German would text it to this person. Keep their meaning, tone and length.
- notes: at most 3, the most useful first. "said" is the wrong piece copied exactly from their message, only the one to three words that change (never the whole sentence), "better" those words corrected, "why" one short sentence a learner understands, always in English, never in German.
This is texting. These are NOT mistakes, never mention them: lowercase nouns, missing commas or full stops, dropped "ich", abbreviations (vllt, kp, hdl, wmds), hab/geh/mach without -e, nix, ae/oe/ue/ss for ä/ö/ü/ß, emojis, short answers. Only claim a mistake you are sure of. A correct message must get "perfect", even if you would phrase it differently.${person === 'krueger' ? ' Saying "du" to Frau Krüger is a mistake worth a note.' : ''}`;
}

/* Check the model's answer before it reaches the page: drop notes that quote something the user never wrote or that change nothing. */
export function tidy(raw, said) {
  const pairs = (l, n) => (Array.isArray(l) ? l : []).map(x => ({ de: clip(x?.de, 400), en: clip(x?.en, 400) })).filter(x => x.de).slice(0, n);
  const texts = pairs(raw?.texts, 3), f = raw?.feedback || {};
  if (!texts.length) return null;
  const low = said.toLowerCase();
  let verdict = ['perfect', 'good', 'fix', 'english'].includes(f.verdict) ? f.verdict : 'good', better = clip(f.better, 500);
  let notes = (Array.isArray(f.notes) ? f.notes : []).map(n => ({ said: clip(n?.said, 160), better: clip(n?.better, 160), why: clip(n?.why, 260) }))
    .filter(n => n.why && n.better && !same(n.said, n.better) && (verdict === 'english' || low.includes(n.said.toLowerCase()))).slice(0, 3);
  if (verdict !== 'english' && (verdict === 'perfect' || !better || same(better, said))) { verdict = 'perfect'; better = ''; notes = []; }
  const reaction = clip(raw.reaction, 8);
  return { texts, reaction: /\p{Extended_Pictographic}/u.test(reaction) ? reaction : '', ideas: pairs(raw.ideas, 3), feedback: { verdict, better, notes } };
}

/* {person, level, history: [{me, text}]}, the last entry being the user's new text */
export function readBody(b) {
  const person = Object.hasOwn(PEOPLE, b?.person) ? b.person : '', level = Object.hasOwn(LEVELS, b?.level) ? b.level : 'normal';
  const history = (Array.isArray(b?.history) ? b.history : []).slice(-MAX_HISTORY).map(m => ({ me: m?.me === true, text: clip(m?.text, MAX_TEXT) })).filter(m => m.text);
  if (!person || !history.length || !history.at(-1).me) return null;
  return { person, level, history };
}

/* The whole chat goes in as one script, so the model can't mistake its own older texts for the user's */
export const script = ({ person, history }) => `THE CHAT SO FAR\n${history.map(m => `${m.me ? 'USER' : person.toUpperCase()}: ${m.text}`).join('\n')}\n\nThe last line is the user's new text. Answer it as ${person} and give feedback on that line only.`;

export const POST = handler('texting', readBody, async body => tidy(await ask({ system: systemPrompt(body.person, body.level), input: script(body), schema: SCHEMA }), body.history.at(-1).text));
