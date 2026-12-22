# German Speedrun

Learn German from A1 to C1 by spotting patterns, then by using whole sentences. The aim is to read German literature, write, speak and follow everyday talk. Guess first, and the rule appears once you crack it. Right answers print a German landscape, colour by colour.

- **Live URL**: https://german-speedrun.vercel.app

## What's in it

- **126 grammar patterns** across 10 worlds (Decoder, Gender, Plurals, Present, Cases, Past, Word order, Word building, Numbers & time, Advanced), A1 to C1 — every pattern includes a visual **Formula**, **Memory Hook**, and **Watch Out trap**.
- **6,241 words and phrases** across 150 themes (A1–C1), introduced level by level.
- **Casual German** (`#casual`): 1,896 of those are texting, sweet talk, slang and everyday lines, with notes on literal meaning and tone, plus 12 text threads and 11 spoken chats. Text abbreviations (`hdl`, `vllt`) are read aloud in full, taken from a note that starts "Short for".
- **129 strong & irregular verbs** grouped by vowel family.
- **The daily run is built around sentences**: about two thirds of its cards are whole sentences, the rest single words and grammar. It ends with your own writing and a story or a page of a real book.
- **15 real books** in **Read**, open from day one: eleven pieces by Kafka, with all of *Die Verwandlung*, and four Grimm tales, in the original German. Every word explains itself, every sentence has its English.
- **28 graded interactive stories** (A1–C1, 5 to 22 sentences, longer as you go) in **Read** with live **Grammar Lens** toggles (Genders, Verbs, Cases, Connectors, English, Listen First), clickable words, audio, linked patterns, and comprehension checks.
- **8 landscapes** (*Die Alpen*, *Altstadt*, *Schwarzwald*, *Nordsee*, *Der Viadukt*, *Berliner Nacht*, *Weihnachtsmarkt*, *Neuschwanstein*) in three editions each, 20 colours each. The Christmas market opens at 8 cracked patterns, Neuschwanstein at 14. Finished ones hang under Progress and can be downloaded.
- **Interactive Grammar Labs** in **Tables**: live **Declension Builder** and **Verb Lab + Sentence Slot Diagram**, plus click-to-highlight reference tables.
- **Texting simulator** (`#texting`): a phone with six people who answer whatever you type, with feedback on your German beside it. Replies come from an AI model through `api/texting.mjs`; chats stay in the browser.
- **14 Blitz decks** (60-second runs racing your ghost best score). On a wide screen Play and a Blitz run fit the window: the page does not scroll, and the verdict covers the foot of the column so nothing moves. The clock only runs while a question is open: every answer waits for you, and a miss costs three seconds.
- **You set the pace**: every answer stays until you press Continue, `Space` or `Enter`. "Next card: by itself" in the settings moves on after a right answer, once there was time to read it and the voice has finished.
- **Fixed colours**: blue = der, pink = die, yellow = das, green = right, red = wrong.
- **Volume slider** (0–100%) in the header and Settings controlling both chimes and German speech.
- **Automatic Cloud Save**: Automatically saves your personal progress privately to **Vercel Blob** via `/api/progress` (no accounts or sync keys needed — wherever you open the site, your progress is already there, and concurrent devices merge cleanly).

## How it decides what you learn (`js/learn.js`)

- **Memory**: every word has its own strength (days until it starts to fade) and difficulty, updated with FSRS-5. It comes back when the chance of remembering it drops to 87%. A saved word is `[box, due, last, misses, strength, difficulty]`; the box is only for show and for picking card types.
- **Grades** come from correctness, speed and help: missed, slow or helped, good, quick. Picking from a list proves less than recalling, so it moves a word less.
- **Your own memory** (`S.fit`, 1 = average) stretches or shrinks every gap as real reviews beat or miss the prediction.
- **New words per day** is `Auto` by default (5 to 20 from your recent hit rate, fewer when reviews pile up). A fixed number can be set under Progress.
- **Patterns** crack at 5 of 5, at 7 of the last 8, or sooner with quick answers. The first cards of a pattern show solved examples to work the rule out from, one of them from a `RIVALS` pattern when you have met one.
- **Sentences** (`js/sentences.js`) are remembered like words, in `S.s`: `[box, due, last, misses, strength, difficulty, steps seen]`.
- **Weak spots**: the tag you miss most (gender, cases...) gets up to a quarter of the cards in Mix.
- **Ink**, counted in half colours: picking prints half a colour, recalling a whole one, recalling a word after three days half more, cracking a pattern two more. A spare half waits in `S.ink`.

## How Play picks cards

- After the first meeting, most word cards are **whole sentences** made from the word's example: build it from tiles, hear it and pick the meaning, hear it and type it, or fill the gap.
- The **Decoder** sound shifts (th = d, d = t...) crack after 3 right in a row. Once 3 are cracked, the route skips the rest (spelling rules and false friends stay), and they no longer come back as random revisits.
- A level's grammar opens once 40% of the level below's words are known, **capped at 120 words**.
- Listening cards show nothing but the play button: no English, no hint.

## The daily run

1. **Review**: due words, patterns and sentences, as before.
2. **Meet**: new words arrive inside a sentence written for them (`js/meet.js`), never on their own.
3. **Talk**: everyday German. **Bend** keeps one sentence and changes one thing at a time, so the pattern shows itself; **Make** asks for a sentence in German; **Reply** asks for an answer to what someone says.
4. **Write**: a few sentences of your own, corrected by the model (`api/tutor.mjs`, job `check`).
5. **Read**: the next story at your level, or a page of a book (`S.set.dailyBook`).

## Real books (`js/books.js`, `books/`)

- `books/<id>.json` holds the text: `de` one line per sentence, `en` the same lines in English (translated for this app), `p` where paragraphs start, `ch` where chapters start. A file loads when its book is opened, and the service worker keeps them all for offline.
- `books/words.json` explains every word form the app's own dictionary does not know: `form: [base, gender, English]`. `node test/check.js` fails if one word anywhere has no meaning.
- Kafka and the Grimm tales are out of copyright. Kafka is as printed (daß, Türe); the Grimm spelling is modern.
- To add a book: write the two files' worth of lines, add it to `BOOKS` and to `ASSETS` in `sw.js`, and run the tests.
- `lookupIn(word, line, n, story)` in `js/engine.js` says what a word means **in its sentence**: "macht … auf" is aufmachen, "Sie" in mid-sentence is the polite you. `SEP_EN` lists the prefixed verbs whose meaning you cannot guess from the parts.

## Shortcuts

`1–4` answer / tile · `Space` / `Enter` next · `H` progressive hint (twice for full rule) · `E` pattern dossier · `R` hear audio · `S` slow audio · `Backspace` undo tile · `←` `→` turn the page in a book · `?` shortcuts guide

## Phone app

- Up to 820px wide (and phones on their side) the site is an app shell: `css/site.css` after "Phone app shell", and `js/shell.js`. The page never scrolls. Each view is a pane, and anything long scrolls inside its own `.box`.
- Swipe left or right to change tab. Leaving Play keeps the card you were on. Swiping is off during a Blitz run.
- Long views are split with `.segs` sub-tabs: a host has `data-at`, buttons `data-go`, parts `data-seg`. On a wide screen every part shows at once.
- The menu has five places, some with two pages: `GROUPS` in `js/shell.js`. `TABS` (the swipe order) is made from it.
- A new view needs: a `.box` around its long part, a place in `GROUPS`, and `setSeg()` after a redraw if it has sub-tabs.

## Look

- **Which way a card goes**: `dir` on a card (`de-en`, `en-de`, `de-no`, `no-de`) draws the German/English tag. German is always the filled block and always in Vollkorn; English is in Fira Sans.
- The page takes its ink from the landscape on the press: `drawPrint()` in `js/app.js` sets `--night` and `--sun`, and every neutral in `css/site.css` is mixed from them.
- Two typefaces: Vollkorn for German and titles, Fira Sans for everything else. One corner shape, `--cut`. Solid blocks, no outlines.
- A colour you have not earned is drawn in the print's own dark ink, so a picture always looks finished.
- `test/prints.html` shows every print at 20, 9 and 0 colours, as wide strips, and in its other editions. `test/phone.html?v=play,read` shows phone sizes.

## Teaching the meaning, not just the translation (`js/literal.js`)

- Every phrase has a meaning **for each German word**, in the same order ("es tut mir leid": it, does, to me, sorrow), and an idea when that is not enough. Compounds and prefixed verbs are split the same way (Hand, schuh: hand, shoe).
- A new phrase or word shows its parts **with the question**, so the meaning is worked out before it is told. After that they come with the answer, and in the word's details.
- Every pattern has a `why`: shown when it is cracked and on its page.
- Under an answer, the words of a German sentence can be tapped (`meaningIn`).
- A new phrase in `js/words.js` needs a line in `LIT_PHRASES`: `node test/check.js` fails without it.

## Files

- `api/progress.mjs`: Vercel serverless function for private Blob cloud sync (`GET` / `PUT` / `POST`)
- `js/learn.js`: memory, pace, rival patterns, ink, unlocks, cold-probe calibration and checkup nudges (DOM-free)
- `js/checkups.js`, `js/assess.js`: offline Checkup suite — 15 C-Tests (20 gaps each, A1–C1), 36 Pienemann-staged Audio EIT sentences (S1–S6, Forms A & B), `BEND_STAGE` mapping, offline Cold Transfer Audit, Adaptive Placement & CEFR Boss Exams (DOM-free)
- `js/fluency.js`: 4/3/2 (`90s → 60s → 45s`) and Quick Retell (`60s → 40s`) sprints with speak/type modes + Nation's 4-Strand weekly balance tracker
- `js/prints.js`: the landscapes, their inks and editions, and the SVG renderer. Each has exactly 20 layers. Use only the print's own inks, or `blend()` of them: a fixed colour would show before it is printed. Print numbers count through all 8 landscapes, then their second and third editions, so new ones go at the end of `PRINTS`, and older saves need renumbering (`moveSeed` in `js/app.js`)
- `js/patterns-1.js`, `js/patterns-2.js`, `js/patterns-3.js`: pattern content, `ROUTE`, and `STRONG` verbs
- `js/words.js`: all vocabulary. `| casual` on a theme puts it on the Casual page; `~ note` adds a note to a word
- `js/casual.js`: the Casual page and its chats
- `js/texting.js`, `css/texting.css`: the phone in the texting simulator
- `api/texting.mjs`: plays the contacts and marks the user's German. `node test/texting.mjs` checks it without calling anyone
- `api/tutor.mjs`: corrects your sentences (`check`), judges an answer that differs from the model answer (`same`) and takes a sentence apart (`explain`)
- `api/_ai.mjs`: what both share: the free Gemini API with `GEMINI_API_KEY` (set in Vercel, Production only). Google may read what is sent on the free tier, and the app says so where you type. `node test/ai.mjs` checks it with a pretend Google
- `js/literal.js`: literal meanings and the reasons behind the patterns
- `js/meet.js`: a sentence for each new word. `js/sentences.js`: the bends, everyday lines and replies. `js/drills.js`: the cards made from them
- `js/stories.js`: 28 graded stories with Grammar Lens annotations & quizzes. `cast` names each speaker, and `by` on a line says who speaks it; `castVoice()` in `js/engine.js` finds them a man's or woman's voice
- `js/shell.js`: the phone app shell (panes, swiping, sub-tabs, keyboard, bottom sheets)
- `js/engine.js`: card factory, generators, diagnostics, hints, labs, and placement (DOM-free)
- `js/fixes.js`: says what is wrong with **this very answer**. `diagnose(card, said)` lines the answer up with the closest right one and gives the reason: gender, case, person, verb position, a missing word. It may only state a reason it can derive. When it can't, it sets `sure: false`, the pattern's own rule is shown and the button offers the tutor ("Explain my mistake"). `isFormSlip` keeps *kein* for *keine* from passing as a typo, and `turned` accepts "Heute hab ich …" next to "Ich hab heute …".
- `js/app.js`: UI, volume control, Read Studio, Labs, and cloud sync
- `test/check.js`: run `node test/check.js` after any content or engine change
