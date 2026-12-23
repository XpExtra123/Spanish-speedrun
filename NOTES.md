# Camino Español

Comprehensive **zero-to-C2 (A0–C2) Latin American Spanish** mastery platform. Learn by spotting patterns, hearing real Latin American speech, using whole sentences, exploring regional dialects (*ustedes*, *voseo*, Mexico, Colombia, Argentina/Uruguay, Caribbean, Andes/Chile), reading graded stories and classic literature, and printing eight Latin American woodblock landscapes colour by colour.

## What's Inside

- **Zero-to-C2 Guided Course (`#course`) — 10 Units, 45 Full Interactive Lessons (`A0`–`C2`)**: learn from absolute zero *before* touching a flashcard. 349 teaching blocks, clickable pronunciation soundboards, conjugation & comparison tables, 45 voice-casted dialogues with toggleable English & cultural notes, 171 inline quick-checks, and 576 lesson glossary items — synthesized from FSI Spanish Basic Course, StudySpanish.com, Language Transfer Complete Spanish, and Instituto Cervantes CEFR `A0`–`C2` pedagogy directly inside the app.
- **151 grammar patterns across 14 worlds (`A0`–`C2`)**: Sounds & spelling, Cognate decoder, Gender/plurals/articles, Adjectives & agreement, Present tense, Pronouns & *se*, Past tenses, Future & conditional, Commands, Subjunctive mastery, Prepositions & connectors, Numbers & time, Latin American Spanish, and Rhetoric & C1/C2 mastery — each with Formula, Memory Hook, Watch Out trap, and plain-English `why`.
- **4,551 words & phrases across 128 themes (`A0`–`C2`)**, including **524+ casual/slang & regional entries** across Mexico, Colombia, Argentina/Uruguay (*voseo*), Caribbean (Cuba/PR/DR), and Andes/Chile.
- **108 irregular/strong Spanish verbs** (`STRONG_ES`) + live full-tense **Verb Lab** (Present, *vos*, Preterite, Imperfect, Future, Conditional, Present & Imperfect Subjunctive, Imperative, Gerund, Participle).
- **Agreement & Pronoun Stack Labs**: interactive `el agua fría` / meaning-shifting adjective builder and live `le lo → se lo` + attached-pronoun tilde builder.
- **Regional Latin American Atlas**: side-by-side pronunciation, pronouns, grammar, slang, and everyday vocabulary comparison across Mexico, Colombia, Argentina/Uruguay, Caribbean, Andes/Chile, and Spain (passive reference).
- **35 graded interactive stories (`A0`–`C2`)** with Grammar Lens toggles (**Gender**, **Verbs**, **Subjunctive**, **Pronouns**, **Connectors**, **Regional**, **English**, **Listen First**), clickable words, speaker-cast voices, and quizzes.
- **10 literary & folktale texts (`books/`)**: 4 public-domain poems verified via Wikisource (José Martí ×2, Amado Nervo, Rubén Darío), 3 traditional Latin American legends/fables, and 3 original Camino Español literary pieces (`B2`–`C2`).
- **Casual Spanish (`#casual`)**: 14 text threads + 10 spoken conversations from across Latin America, with abbreviation expansion for TTS.
- **Texting Simulator (`#texting`)**: 8 Latin American contacts (Camila CDMX, Mateo Buenos Aires *vos*, Valentina Medellín, Diego Guadalajara, Sofía San Juan, Sebastián Santiago, Mamá Lima, Don Carlos Bogotá *usted*) powered by `/api/texting` (free Gemini API).
- **8 Latin American woodblock prints** (20 ink layers × 3 editions = 24 editions): *Machu Picchu*, *Oaxaca*, *Cartagena*, *Torres del Paine*, *Salar de Uyuni*, *Iguazú*, *El Malecón* (unlocks at 8 patterns), and *Ciudad de México* (unlocks at 14 patterns).
- **16 Blitz decks** (60-second runs racing your best score), **FSRS-5 spaced repetition**, **Pienemann/SLA 7-stage Audio EIT (42 items)**, **18 C-Tests (`A1`–`C2`)**, **4/3/2 Fluency Sprints**, **Nation's 4-Strand weekly tracker**, and private **Vercel Blob cloud sync** (`/api/progress`).

## Shortcuts

`1–4` answer / tile · `Space` / `Enter` next · `H` hint · `E` pattern rule · `B` save/bookmark · `R` hear audio · `S` slow audio · `Backspace` undo tile · `?` shortcuts guide

## Verification

- `node test/check.js` — checks all 151 patterns, 4,551 words, 108 strong verbs, 35 stories, 10 books, 8 prints, 18 C-Tests, 42 EIT sentences, 52 bend families, 18 fluency prompts, diagnostics, and 90-day FSRS-5 simulations.
- `node test/ai.mjs` — tests `/api/_ai.mjs` & `/api/tutor.mjs` offline.
- `node test/texting.mjs` — tests `/api/texting.mjs` & `js/texting.js` offline.
