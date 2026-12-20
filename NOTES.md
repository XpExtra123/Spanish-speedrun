# German Speedrun

Learn German from A1 to C1 by spotting patterns. Guess first, and the rule appears once you crack it. Every right answer prints one colour of a German landscape.

- **Live URL**: https://german-speedrun.vercel.app

## What's in it

- **126 grammar patterns** across 10 worlds (Decoder, Gender, Plurals, Present, Cases, Past, Word order, Word building, Numbers & time, Advanced), A1 to C1 — every pattern includes a visual **Formula**, **Memory Hook**, and **Watch Out trap**.
- **6,241 words and phrases** across 150 themes (A1–C1), introduced level by level.
- **Casual German** (`#casual`): 1,896 of those are texting, sweet talk, slang and everyday lines, with notes on literal meaning and tone, plus 12 text threads and 11 spoken chats. Text abbreviations (`hdl`, `vllt`) are read aloud in full, taken from a note that starts "Short for".
- **129 strong & irregular verbs** grouped by vowel family.
- **16 graded interactive stories** (A1–C1) in **Read** with live **Grammar Lens** toggles (Genders, Verbs, Cases, Connectors, English, Listen First), clickable words, audio, linked patterns, and comprehension checks.
- **6 landscapes** (*Die Alpen*, *Altstadt*, *Schwarzwald*, *Nordsee*, *Der Viadukt*, *Berliner Nacht*), 20 colours each. Finished ones hang under Progress and can be downloaded.
- **Interactive Grammar Labs** in **Tables**: live **Declension Builder** and **Verb Lab + Sentence Slot Diagram**, plus click-to-highlight reference tables.
- **Texting simulator** (`#texting`): a phone with six people who answer whatever you type, with feedback on your German beside it. Replies come from an AI model through `api/texting.mjs`; chats stay in the browser.
- **13 Blitz decks** (60-second runs racing your ghost best score).
- **Fixed colours**: blue = der, pink = die, yellow = das, green = right, red = wrong.
- **Volume slider** (0–100%) in the header and Settings controlling both chimes and German speech.
- **Automatic Cloud Save**: Automatically saves your personal progress privately to **Vercel Blob** via `/api/progress` (no accounts or sync keys needed — wherever you open the site, your progress is already there, and concurrent devices merge cleanly).

## How Play picks cards

- After the first meeting, most word cards are **whole sentences** made from the word's example: build it from tiles, hear it and pick the meaning, hear it and type it, or fill the gap.
- The **Decoder** sound shifts (th = d, d = t...) crack after 3 right in a row. Once 3 are cracked, the route skips the rest (spelling rules and false friends stay), and they no longer come back as random revisits.
- A level's grammar opens once 40% of the level below's words are known, **capped at 120 words**.
- Listening cards show nothing but the play button: no English, no hint.

## Shortcuts

`1–4` answer / tile · `Space` / `Enter` next · `H` progressive hint (twice for full rule) · `E` pattern dossier · `R` hear audio · `S` slow audio · `Backspace` undo tile · `?` shortcuts guide

## Phone app

- Up to 820px wide (and phones on their side) the site is an app shell: `css/site.css` after "Phone app shell", and `js/shell.js`. The page never scrolls. Each view is a pane, and anything long scrolls inside its own `.box`.
- Swipe left or right to change tab. Leaving Play keeps the card you were on. Swiping is off during a Blitz run.
- Long views are split with `.segs` sub-tabs: a host has `data-at`, buttons `data-go`, parts `data-seg`. On a wide screen every part shows at once.
- A new view needs: a `.box` around its long part, a place in `TABS` in `js/shell.js`, and `setSeg()` after a redraw if it has sub-tabs.

## Look

- **Which way a card goes**: `dir` on a card (`de-en`, `en-de`, `de-no`, `no-de`) draws the German/English tag. German is always the filled block and always in Vollkorn; English is in Fira Sans.
- The page takes its ink from the landscape on the press: `drawPrint()` in `js/app.js` sets `--night` and `--sun`, and every neutral in `css/site.css` is mixed from them.
- Two typefaces: Vollkorn for German and titles, Fira Sans for everything else. One corner shape, `--cut`. Solid blocks, no outlines.
- A colour you have not earned is drawn in the print's own dark ink, so a picture always looks finished.
- `test/prints.html` shows every print at 20, 9 and 0 colours, and as wide strips. `test/phone.html?v=play,read` shows phone sizes.

## Files

- `api/progress.mjs`: Vercel serverless function for private Blob cloud sync (`GET` / `PUT` / `POST`)
- `js/prints.js`: the six landscapes, their inks, and the SVG renderer
- `js/patterns-1.js`, `js/patterns-2.js`, `js/patterns-3.js`: pattern content, `ROUTE`, and `STRONG` verbs
- `js/words.js`: all vocabulary. `| casual` on a theme puts it on the Casual page; `~ note` adds a note to a word
- `js/casual.js`: the Casual page and its chats
- `js/texting.js`, `css/texting.css`: the phone in the texting simulator
- `api/texting.mjs`: plays the contacts and marks the user's German. Uses Vercel AI Gateway with the project's own sign-in, so there is no key. Set `TEXTING_MODEL` to change the model. `node test/texting.mjs` checks it without spending credit
- `js/stories.js`: 16 graded stories with Grammar Lens annotations & quizzes. `cast` names each speaker, and `by` on a line says who speaks it; `castVoice()` in `js/engine.js` finds them a man's or woman's voice
- `js/shell.js`: the phone app shell (panes, swiping, sub-tabs, keyboard, bottom sheets)
- `js/engine.js`: card factory, generators, diagnostics, hints, labs, and placement (DOM-free)
- `js/app.js`: UI, volume control, SRS scheduling, Read Studio, Labs, and cloud sync
- `test/check.js`: run `node test/check.js` after any content or engine change
